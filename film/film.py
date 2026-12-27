"""The film: a drawing becomes a finished tower. Usage: python film.py <wide|tall> <samples> <scale%> <frame,frame,...|a-b> <total> <outdir>"""
import bpy, math, random, sys, time, os
from mathutils import Vector, Matrix
SHAPE, SPP, SCALE, WHICH, TOTAL, OUT = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4], int(sys.argv[5]), sys.argv[6]
random.seed(11)
clamp=lambda x,a=0.,b=1.: max(a,min(b,x))
part=lambda t,a,b: clamp((t-a)/(b-a))
ease=lambda x: x*x*(3-2*x)
step=lambda t,a,b: ease(part(t,a,b))
mix=lambda a,b,k: a+(b-a)*k
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; COL=S.collection
S.render.engine='CYCLES'; cy=S.cycles; cy.device='CPU'; cy.samples=SPP; cy.use_denoising=True; cy.use_adaptive_sampling=True; cy.adaptive_threshold=0.03
cy.max_bounces=5; cy.diffuse_bounces=2; cy.glossy_bounces=3; cy.transmission_bounces=3; cy.transparent_max_bounces=8; cy.caustics_reflective=False; cy.caustics_refractive=False; cy.sample_clamp_indirect=4
S.render.use_persistent_data=True
S.render.resolution_x, S.render.resolution_y = (1600,900) if SHAPE=='wide' else (810,1440)
S.render.resolution_percentage=SCALE
S.render.image_settings.file_format='PNG'; S.render.image_settings.color_depth='8'; S.render.image_settings.compression=15
S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'

# ---------- materials ----------
def mat(name):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); out=nt.nodes.new('ShaderNodeOutputMaterial'); return m,nt,out
def principled(name,color,rough=.6,metal=0.,noise=0.,scale=1.,bump=0.,rough_noise=0.):
    m,nt,out=mat(name); n=nt.nodes; l=nt.links
    p=n.new('ShaderNodeBsdfPrincipled'); p.inputs['Base Color'].default_value=(*color,1); p.inputs['Roughness'].default_value=rough; p.inputs['Metallic'].default_value=metal
    if noise or bump or rough_noise:
        co=n.new('ShaderNodeTexCoord'); geo=n.new('ShaderNodeNewGeometry'); nz=n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=scale; nz.inputs['Detail'].default_value=6; l.new(geo.outputs['Position'],nz.inputs['Vector'])
        if noise:
            r=n.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value=.3; r.inputs['From Max'].default_value=.7; r.inputs['To Min'].default_value=1-noise; r.inputs['To Max'].default_value=1+noise*.6; l.new(nz.outputs[0],r.inputs[0])
            mx=n.new('ShaderNodeVectorMath'); mx.operation='SCALE'; mx.inputs[0].default_value=color; l.new(r.outputs[0],mx.inputs['Scale']); l.new(mx.outputs[0],p.inputs['Base Color'])
        if rough_noise:
            r2=n.new('ShaderNodeMapRange'); r2.inputs['From Min'].default_value=.35; r2.inputs['From Max'].default_value=.65; r2.inputs['To Min'].default_value=max(.03,rough-rough_noise); r2.inputs['To Max'].default_value=rough+rough_noise; l.new(nz.outputs[0],r2.inputs[0]); l.new(r2.outputs[0],p.inputs['Roughness'])
        if bump:
            b=n.new('ShaderNodeBump'); b.inputs['Strength'].default_value=bump; b.inputs['Distance'].default_value=.05; l.new(nz.outputs[0],b.inputs['Height']); l.new(b.outputs[0],p.inputs['Normal'])
    l.new(p.outputs[0],out.inputs[0]); return m
def glow(name,color,strength):
    m,nt,out=mat(name); e=nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=(*color,1); e.inputs[1].default_value=strength; nt.links.new(e.outputs[0],out.inputs[0]); return m,e.inputs[1]
STONE=principled('stone',(.60,.475,.33),.8,0,.16,.35,.25); CONC=principled('conc',(.36,.35,.33),.85,0,.2,.5,.3); BRONZE=principled('bronze',(.62,.40,.18),.28,1.)
WALL=principled('wall',(.62,.55,.45),.9); FLOOR=principled('floor',(.30,.22,.15),.5); CURT=principled('curtain',(.70,.62,.52),.95); METAL=principled('metal',(.75,.62,.38),.45,.4); ROOF=principled('roof',(.22,.22,.22),.9)
LEAF=principled('leaf',(.055,.10,.03),.6,0,.4,2.); TRUNK=principled('trunk',(.16,.10,.06),.95,0,.3,3.,.6)
# glass: a thin sheet, clear face on and a mirror at an angle
GLASS,nt,out=mat('glass'); n=nt.nodes;l=nt.links
tr=n.new('ShaderNodeBsdfTransparent'); tr.inputs[0].default_value=(.74,.82,.86,1); gl=n.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value=.015; gl.inputs[0].default_value=(.92,.96,1,1)
lw=n.new('ShaderNodeFresnel'); lw.inputs[0].default_value=1.9; mr=n.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=.06; mr.inputs['To Max'].default_value=1; l.new(lw.outputs[0],mr.inputs[0]); mxs=n.new('ShaderNodeMixShader'); l.new(mr.outputs[0],mxs.inputs[0]); l.new(tr.outputs[0],mxs.inputs[1]); l.new(gl.outputs[0],mxs.inputs[2]); l.new(mxs.outputs[0],out.inputs[0])
LIT=[glow('lit%d'%i,c,0) for i,c in enumerate([(1,.50,.18),(1,.62,.32),(1,.42,.12)])]; LITMAX=[4.6,2.8,7]
LOBBY,LOBBYS=glow('lobby',(1,.52,.20),0); GOLD,GOLDS=glow('gold',(1,.44,.10),1); PLANL,PLANS=glow('planline',(1,.44,.11),1); BACK,BACKS=glow('back',(1,.46,.14),0); ARTM,ARTS=glow('art',(1,.44,.13),0)
CARW,CARWS=glow('carw',(1,.80,.55),0); CARR,CARRS=glow('carr',(1,.10,.04),0); BEACON,BEACONS=glow('beacon',(1,.05,.02),30)
# plaza: large dark pavers, a little wet
PLAZA,nt,out=mat('plaza'); n=nt.nodes;l=nt.links; p=n.new('ShaderNodeBsdfPrincipled'); geo=n.new('ShaderNodeNewGeometry')
br=n.new('ShaderNodeTexBrick'); br.offset=0; br.inputs['Scale'].default_value=1; br.inputs['Mortar Size'].default_value=.012; br.inputs['Brick Width'].default_value=2; br.inputs['Row Height'].default_value=2; br.inputs[1].default_value=(.085,.085,.09,1); br.inputs[2].default_value=(.12,.115,.11,1); br.inputs[3].default_value=(.02,.02,.02,1); l.new(geo.outputs['Position'],br.inputs['Vector']); l.new(br.outputs[0],p.inputs['Base Color'])
nz=n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=.09; nz.inputs['Detail'].default_value=7; l.new(geo.outputs['Position'],nz.inputs['Vector']); r=n.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value=.38; r.inputs['From Max'].default_value=.62; r.inputs['To Min'].default_value=.07; r.inputs['To Max'].default_value=.48; l.new(nz.outputs[0],r.inputs[0]); l.new(r.outputs[0],p.inputs['Roughness'])
b=n.new('ShaderNodeBump'); b.inputs['Strength'].default_value=.35; b.inputs['Distance'].default_value=.02; b.invert=True; l.new(br.outputs[1],b.inputs['Height']); l.new(b.outputs[0],p.inputs['Normal']); l.new(p.outputs[0],out.inputs[0])
WATER,nt,out=mat('water'); n=nt.nodes;l=nt.links; g=n.new('ShaderNodeBsdfPrincipled'); g.inputs['Base Color'].default_value=(.006,.012,.018,1); g.inputs['Roughness'].default_value=.02; g.inputs['IOR'].default_value=1.6; geo=n.new('ShaderNodeNewGeometry'); nz=n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=1.6; nz.inputs['Detail'].default_value=3; l.new(geo.outputs['Position'],nz.inputs['Vector']); b=n.new('ShaderNodeBump'); b.inputs['Strength'].default_value=.10; b.inputs['Distance'].default_value=.05; l.new(nz.outputs[0],b.inputs['Height']); l.new(b.outputs[0],g.inputs['Normal']); l.new(g.outputs[0],out.inputs[0])
# distant city: boxes with windows, lost in the haze
CITY,nt,out=mat('city'); n=nt.nodes;l=nt.links; co=n.new('ShaderNodeTexCoord'); oi=n.new('ShaderNodeObjectInfo')
geo=n.new('ShaderNodeNewGeometry'); sep=n.new('ShaderNodeSeparateXYZ'); l.new(geo.outputs['Position'],sep.inputs[0]); add=n.new('ShaderNodeMath'); add.operation='ADD'; l.new(sep.outputs[0],add.inputs[0]); l.new(sep.outputs[1],add.inputs[1]); com=n.new('ShaderNodeCombineXYZ'); l.new(add.outputs[0],com.inputs[0]); l.new(sep.outputs[2],com.inputs[1]); l.new(oi.outputs['Random'],com.inputs[2])
sc=n.new('ShaderNodeVectorMath'); sc.operation='MULTIPLY'; sc.inputs[1].default_value=(.42,.30,50); l.new(com.outputs[0],sc.inputs[0]); fl=n.new('ShaderNodeVectorMath'); fl.operation='FLOOR'; l.new(sc.outputs[0],fl.inputs[0]); fr=n.new('ShaderNodeVectorMath'); fr.operation='FRACTION'; l.new(sc.outputs[0],fr.inputs[0]); wn=n.new('ShaderNodeTexWhiteNoise'); l.new(fl.outputs[0],wn.inputs[0]); sf=n.new('ShaderNodeSeparateXYZ'); l.new(fr.outputs[0],sf.inputs[0])
def math_(op,a,b_):
    m_=n.new('ShaderNodeMath'); m_.operation=op
    for i,x in enumerate((a,b_)):
        if isinstance(x,(int,float)): m_.inputs[i].default_value=x
        else: l.new(x,m_.inputs[i])
    return m_.outputs[0]
win=math_('MULTIPLY',math_('MULTIPLY',math_('MULTIPLY',math_('GREATER_THAN',wn.outputs[0],.74),wn.outputs[0]),math_('GREATER_THAN',sf.outputs[0],.52)),math_('GREATER_THAN',sf.outputs[1],.55)); CITYL=n.new('ShaderNodeValue'); em=n.new('ShaderNodeEmission'); em.inputs[0].default_value=(1,.50,.2,1); l.new(math_('MULTIPLY',win,CITYL.outputs[0]),em.inputs[1]); pd=n.new('ShaderNodeBsdfDiffuse'); pd.inputs[0].default_value=(.20,.16,.13,1); ad=n.new('ShaderNodeAddShader'); l.new(pd.outputs[0],ad.inputs[0]); l.new(em.outputs[0],ad.inputs[1])
cam=n.new('ShaderNodeCameraData'); hz=n.new('ShaderNodeMapRange'); hz.inputs['From Min'].default_value=150; hz.inputs['From Max'].default_value=780; hz.inputs['To Max'].default_value=.94; l.new(cam.outputs['View Distance'],hz.inputs[0]); HAZE=n.new('ShaderNodeEmission'); ms=n.new('ShaderNodeMixShader'); l.new(hz.outputs[0],ms.inputs[0]); l.new(ad.outputs[0],ms.inputs[1]); l.new(HAZE.outputs[0],ms.inputs[2]); l.new(ms.outputs[0],out.inputs[0])

FAR,nt,out=mat('far'); n=nt.nodes;l=nt.links; d_=n.new('ShaderNodeBsdfPrincipled'); d_.inputs['Base Color'].default_value=(.055,.048,.042,1); d_.inputs['Roughness'].default_value=.62; cam=n.new('ShaderNodeCameraData'); hz=n.new('ShaderNodeMapRange'); hz.inputs['From Min'].default_value=110; hz.inputs['From Max'].default_value=620; hz.inputs['To Max'].default_value=.96; l.new(cam.outputs['View Distance'],hz.inputs[0]); HAZE2=n.new('ShaderNodeEmission'); ms=n.new('ShaderNodeMixShader'); l.new(hz.outputs[0],ms.inputs[0]); l.new(d_.outputs[0],ms.inputs[1]); l.new(HAZE2.outputs[0],ms.inputs[2]); l.new(ms.outputs[0],out.inputs[0])
# ---------- shapes ----------
class Shape:
    def __init__(s): s.v=[];s.f=[];s.m=[];s.mats=[]
    def slot(s,m):
        if m not in s.mats: s.mats.append(m)
        return s.mats.index(m)
    def box(s,m,x0,y0,z0,x1,y1,z1):
        i=len(s.v); k=s.slot(m); s.v+=[(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]
        for q in ((0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)): s.f.append([i+j for j in q]); s.m.append(k)
    def quad(s,m,*p):
        i=len(s.v); s.v+=p; s.f.append(list(range(i,i+len(p)))); s.m.append(s.slot(m))
    def bar(s,m,a,b,w):
        a,b=Vector(a),Vector(b); d=(b-a).normalized(); u=d.cross(Vector((0,0,1)));
        if u.length<.01: u=d.cross(Vector((0,1,0)))
        u.normalize(); q=d.cross(u); w/=2; i=len(s.v); k=s.slot(m)
        for c in (a,b): s.v+=[tuple(c+u*x*w+q*y*w) for x,y in ((-1,-1),(1,-1),(1,1),(-1,1))]
        for q_ in ((0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(0,3,2,1),(4,5,6,7)): s.f.append([i+j for j in q_]); s.m.append(k)
    def mesh(s,name,bevel=0):
        me=bpy.data.meshes.new(name); me.from_pydata(s.v,[],s.f); [me.materials.append(m) for m in s.mats]; me.polygons.foreach_set('material_index',s.m); me.update(); return me
E=[]  # moving elements: object, birth, length, kind, place, turn
def put(me,loc=(0,0,0),rot=0,birth=None,dur=.06,kind='grow',away=(0,0,0)):
    o=bpy.data.objects.new(me.name,me); COL.objects.link(o); o.location=loc; o.rotation_euler=(0,0,rot)
    if birth is not None: E.append((o,birth,dur,kind,Vector(loc),Vector(away)))
    return o
N,FH,Z0=15,3.5,9.0; X,Y=16,8; TOP=Z0+N*FH
bf=lambda i: .13+.40*i/N       # structure of floor i
bc=lambda i: .34+.42*i/N       # facade of floor i
# facade unit, 8 wide: four bays, stone fins, bands, glass
def unit(name,w,h,screen=False):
    s=Shape(); n_=int(w/2)
    s.box(STONE,0,-.25,0,w,.12,.55); s.box(STONE,0,-.25,h-.12,w,.12,h)
    for i in range(n_): s.box(STONE,i*2+.0,-.85,0,i*2+.30,.12,h); s.box(BRONZE,i*2+1.13,-.02,.55,i*2+1.18,.1,h-.12)
    s.quad(GLASS,(0,.05,.55),(w,.05,.55),(w,.05,h-.12),(0,.05,h-.12))
    if screen:
        c=2/2; r=h/4
        for a in range(int(w/c)):
            for b in range(4):
                x,z=a*c,b*r; up=(a+b)%2==0
                s.bar(BRONZE,(x,-1.15,z if up else z+r),(x+c,-1.15,z+r if up else z),.09)
        for b in range(5): s.bar(BRONZE,(0,-1.15,b*r),(w,-1.15,b*r),.07)
    return s.mesh(name)
U=unit('unit',8,FH); US=unit('unitS',8,FH,True)
def room(kind):
    s=Shape(); w,d,h=4,4.2,FH-.35; s.quad(FLOOR,(0,.2,.02),(w,.2,.02),(w,d,.02),(0,d,.02)); s.quad(WALL,(0,d,0),(w,d,0),(w,d,h),(0,d,h)); s.quad(WALL,(0,.25,0),(0,d,0),(0,d,h),(0,.25,h)); s.quad(WALL,(0,.2,h),(w,.2,h),(w,d,h),(0,d,h))
    if kind<3: s.box(LIT[kind][0],.7,1.2,h-.08,3.3,2.9,h-.03); s.box(FLOOR,.5,2.4,0,2.3,4,.6); s.box(CURT,.6,2.5,.6,2.2,3.9,.75); s.box(LIT[2][0],2.75,3.6,.9,3.0,3.85,1.2)
    if kind in(1,4): s.box(CURT,.1,.22,.1,1.5,.3,h)
    if kind in(2,4): s.box(CURT,2.7,.22,.1,3.95,.3,h)
    return s.mesh('room%d'%kind)
R=[room(i) for i in range(5)]
slab=Shape(); slab.box(CONC,-X+.1,-Y+.15,-.35,X-.1,Y-.15,0); slab=slab.mesh('slab')
colm=Shape(); colm.box(CONC,-.35,-.35,0,.35,.35,FH-.35); colm=colm.mesh('col')
core=Shape(); core.box(CONC,-5,-1.5,0,5,4.5,FH); core=core.mesh('core')
for i in range(N):
    z=Z0+i*FH; b=bf(i)
    put(core,(0,0,z),birth=b-.035,dur=.05,kind='tall')
    for x in (-14.6,-7.6,0,7.6,14.6):
        for y in (-6.6,6.6): put(colm,(x,y,z),birth=b+random.random()*.012,dur=.03,kind='tall')
    put(slab,(0,0,z+FH),birth=b+.022,dur=.035,kind='drop',away=(0,0,5))
    for side in range(4):
        for j in range(4 if side<2 else 2):
            if side==0: loc,rot,out_=(-X+j*8,-Y,z),0,(0,-14,3)
            elif side==1: loc,rot,out_=(X-j*8,Y,z),math.pi,(0,14,3)
            elif side==2: loc,rot,out_=(-X,Y-j*8,z),-math.pi/2,(-14,0,3)
            else: loc,rot,out_=(X,-Y+j*8,z),math.pi/2,(14,0,3)
            t0=bc(i)+j*.012+(.01 if side>1 else 0)
            put(US if side==0 and j==2 else U,loc,rot,t0,.075,'fly',out_)
            for q in range(2):
                r_=random.random(); kd=0 if r_<.30 else 1 if r_<.52 else 2 if r_<.70 else 3 if r_<.85 else 4
                m=Matrix.Rotation(rot,4,'Z'); off=m@Vector((q*4,0,.0)); put(R[kd],(loc[0]+off.x,loc[1]+off.y,z),rot,t0+.05,.012,'show')
# crown
cr=Shape(); 
for a in range(16):
    for b in range(3):
        x=a*1.0; z=b*1.6; up=(a+b)%2==0; cr.bar(BRONZE,(x,0,z if up else z+1.6),(x+1,0,z+1.6 if up else z),.10)
for b in range(4): cr.bar(BRONZE,(0,0,b*1.6),(16,0,b*1.6),.11)
cr.box(BACK,0,.9,0,16,.95,.25); cr=cr.mesh('crown')
for loc,rot in (((-16,-8.1,TOP),0),((0,-8.1,TOP),0),((16,8.1,TOP),math.pi),((0,8.1,TOP),math.pi),((-16.1,8,TOP),-math.pi/2),((16.1,-8,TOP),math.pi/2)): put(cr,loc,rot,.79+random.random()*.03,.06,'fly',(0,0,12))
pl=Shape(); pl.box(ROOF,-9,-4,0,9,5,3.2); put(pl.mesh('plant'),(0,0,TOP),birth=.76,dur=.04,kind='tall')
# podium: tall stone frames and a glowing lobby
PX,PY,PH=27,15,8.6
ps=Shape(); ps.box(CONC,-PX,-PY,PH-.4,PX,PY,PH); ps.box(STONE,-PX-.5,-PY-.5,PH-.9,PX+.5,PY+.5,PH+.45); ps=ps.mesh('podslab'); put(ps,(0,0,0),birth=.115,dur=.05,kind='drop',away=(0,0,6))
pc=Shape(); pc.box(CONC,-.45,-.45,0,.45,.45,PH-.5); pc=pc.mesh('podcol')
for x in range(-24,25,8):
    for y in (-12,0,12): put(pc,(x,y,0),birth=.08+random.random()*.02,dur=.035,kind='tall')
pu=Shape(); pu.box(STONE,0,-.9,0,.55,.2,PH-.8); pu.bar(STONE,(.4,-.45,PH-3.4),(2.2,-.45,PH-.9),.34); pu.bar(STONE,(4.15,-.45,PH-3.4),(2.35,-.45,PH-.9),.34); pu.quad(GLASS,(.5,0,0),(4,0,0),(4,0,PH-.8),(.5,0,PH-.8)); pu.box(BRONZE,.5,-.06,3.2,4,.06,3.32); pu=pu.mesh('podunit')
def ring(px,py,w):
    r=[]; 
    for j in range(int(2*px/w)): r+=[((-px+j*w,-py,0),0),((px-j*w,py,0),math.pi)]
    for j in range(int(2*py/w)): r+=[((-px,py-j*w,0),-math.pi/2),((px,-py+j*w,0),math.pi/2)]
    return r
for loc,rot in ring(26,14,4): m=Matrix.Rotation(rot,4,'Z')@Vector((0,-9,0)); put(pu,loc,rot,.30+random.random()*.07,.06,'fly',(m.x,m.y,0))
lo=Shape(); lo.box(WALL,-22,3,0,22,3.3,PH-.6); lo.box(FLOOR,-25.5,-13.5,.0,25.5,13.5,.05)
for x in range(-22,23,4): lo.box(LOBBY,x-.12,-12.5,PH-1.1,x+.12,2,PH-1.0)
for x in range(-20,21,8): lo.box(ARTM,x-1.6,2.86,.6,x+1.6,2.95,5.4)
put(lo.mesh('lobbyin'),(0,0,0),birth=.36,dur=.01,kind='show')
ca=Shape(); ca.box(BRONZE,-7,-21,5.0,7,-14,5.28); [ca.box(BRONZE,x-.12,-20.6,0,x+.12,-20.36,5) for x in (-6.4,-2.2,2.2,6.4)]; [ca.box(LOBBY,x-.1,-20.5,4.94,x+.1,-14.4,4.99) for x in (-4,0,4)]; put(ca.mesh('canopy'),(0,0,0),birth=.72,dur=.05,kind='drop',away=(0,0,5))
# gold outline of the building that is still a drawing
gu=Shape(); 
for (x0,y0),(x1,y1) in (((-X,-Y),(X,-Y)),((X,-Y),(X,Y)),((X,Y),(-X,Y)),((-X,Y),(-X,-Y))): gu.bar(GOLD,(x0,y0,0),(x1,y1,0),.09)
for x in range(-16,17,8):
    for y in (-Y,Y): gu.bar(GOLD,(x,y,-FH),(x,y,0),.05)
gu=gu.mesh('guide'); GUIDE=[(put(gu,(0,0,Z0+(i+1)*FH)),.035+.10*i/N,bc(i)+.03) for i in range(N)]
gp=Shape()
for z in (0,PH):
    for (x0,y0),(x1,y1) in (((-PX,-PY),(PX,-PY)),((PX,-PY),(PX,PY)),((PX,PY),(-PX,PY)),((-PX,PY),(-PX,-PY))): gp.bar(GOLD,(x0,y0,z),(x1,y1,z),.10)
for x in (-PX,PX):
    for y in (-PY,PY): gp.bar(GOLD,(x,y,0),(x,y,PH),.07)
GUIDE.append((put(gp.mesh('guidep')),.02,.36))
# the drawing on the ground
dr=Shape(); z=.03
def ln(a,b,w=.12): dr.bar(PLANL,(*a,z),(*b,z),w)
def rect(x0,y0,x1,y1,w=.12): ln((x0,y0),(x1,y0),w);ln((x1,y0),(x1,y1),w);ln((x1,y1),(x0,y1),w);ln((x0,y1),(x0,y0),w)
rect(-PX,-PY,PX,PY,.22); rect(-PX+.7,-PY+.7,PX-.7,PY-.7,.08); rect(-X,-Y,X,Y,.12); rect(-5,-1.5,5,4.5,.16); ln((0,-1.5),(0,4.5)); ln((-2.5,-1.5),(-2.5,4.5)); ln((2.5,-1.5),(2.5,4.5))
for x in range(-24,25,8):
    ln((x,-PY-9),(x,PY+6),.045); 
    for k in range(20): a=k*math.tau/20; b_=(k+1)*math.tau/20; ln((x+1.3*math.cos(a),-PY-10.3+1.3*math.sin(a)),(x+1.3*math.cos(b_),-PY-10.3+1.3*math.sin(b_)),.09)
for y in (-12,0,12): ln((-PX-8,y),(PX+6,y),.045)
ln((-PX,-PY-5),(PX,-PY-5),.07); [ln((x-.6,-PY-5.6),(x+.6,-PY-4.4),.09) for x in range(-24,25,8)]
for x in (-20,-12,12,20): ln((x,-PY+.7),(x,-3)); 
ln((-PX+.7,-3),(-X,-3)); ln((X,-3),(PX-.7,-3)); ln((-PX+.7,5),(-X,5)); ln((X,5),(PX-.7,5)); ln((-20,5),(-20,PY-.7)); ln((20,5),(20,PY-.7))
for x in (-16,-8,8,16):
    for k in range(6): a=k*math.pi/12; b_=(k+1)*math.pi/12; ln((x+2.2*math.cos(a),-3-2.2*math.sin(a)),(x+2.2*math.cos(b_),-3-2.2*math.sin(b_)),.05)
for k in range(9): ln((5.6+k*.6,-1.4),(5.6+k*.6,2.2),.05)
DRAW=put(dr.mesh('plan'))
# crane
sec=Shape(); w=.9
for x in(-w,w):
    for y in(-w,w): sec.bar(METAL,(x,y,0),(x,y,4),.16)
for a,b_ in (((-w,-w),(w,-w)),((w,-w),(w,w)),((w,w),(-w,w)),((-w,w),(-w,-w))): sec.bar(METAL,(*a,0),(*b_,4),.09); sec.bar(METAL,(*a,4),(*b_,4),.09)
sec=sec.mesh('mast'); CX,CY=21.5,3.; MAST=[put(sec,(CX,CY,i*4)) for i in range(20)]
ji=Shape(); L=44
for y in(-.7,.7): ji.bar(METAL,(-14,y,1.4),(L,y,1.4),.14)
ji.bar(METAL,(0,0,3.0),(L-2,0,2.6),.14)
for i in range(22): x=i*2; ji.bar(METAL,(x,-.7,1.4),(x+1,0,2.9),.07); ji.bar(METAL,(x+1,0,2.9),(x+2,.7,1.4),.07); ji.bar(METAL,(x,.7,1.4),(x+1,0,2.9),.07); ji.bar(METAL,(x+1,0,2.9),(x+2,-.7,1.4),.07)
ji.bar(METAL,(0,0,1),(0,0,8),.3); ji.bar(METAL,(0,0,8),(L*.7,0,2.8),.06); ji.bar(METAL,(0,0,8),(-13,0,1.5),.06); ji.box(CONC,-14,-1,-.8,-10.5,1,1.4); ji.box(METAL,-1.3,-1.3,-1,1.3,1.3,1.2); ji.box(GLASS,1.2,-1.1,-.9,2.4,1.1,1.0); ji.box(BEACON,-.2,-.2,8,.2,.2,8.35); ji.box(BEACON,L-.3,-.15,2.6,L,.15,2.9)
JIB=put(ji.mesh('jib')); ho=Shape(); ho.bar(METAL,(0,0,0),(0,0,-1),.05); HOOK=put(ho.mesh('hook')); lo_=Shape(); lo_.box(STONE,-4,-.3,-3.5,4,.3,0); LOAD=put(lo_.mesh('load'))
# ground, pool, planting, streets
gr=Shape(); gr.quad(PLAZA,(-170,-150,0),(190,-150,0),(190,60,0),(-170,60,0)); gr.quad(FAR,(-1500,-400,-.06),(1500,-400,-.06),(1500,1600,-.06),(-1500,1600,-.06)); put(gr.mesh('ground'))
wa=Shape(); wa.quad(WATER,(-20,-46,.05),(48,-46,.05),(48,-26,.05),(-20,-26,.05)); 
for a in ((-20.5,-46.5,-20,-25.5),(48,-46.5,48.5,-25.5),(-20.5,-26,48.5,-25.5),(-20.5,-46.5,48.5,-46)): wa.box(STONE,a[0],a[1],0,a[2],a[3],.32)
POOL=put(wa.mesh('pool'))
def palm(seed):
    rnd=random.Random(seed); s=Shape(); h=rnd.uniform(7.5,10.5); pr=None; lean=rnd.uniform(-.6,.6)
    for k in range(10): z0,z1=h*k/10,h*(k+1)/10; r=.30-.10*k/10; s.bar(TRUNK,(lean*(k/10)**2,0,z0),(lean*((k+1)/10)**2,0,z1),2*r*(1.08 if k%2 else 1))
    for f in range(30):
        a=f*2.399+rnd.random()*.3; el=rnd.uniform(-.35,1.25); Lf=rnd.uniform(3.0,4.1); d=Vector((math.cos(a),math.sin(a),0)); side=Vector((-d.y,d.x,0)); p=Vector((lean,0,h)); pts=[p.copy()]
        for q in range(9): p=p+(d*math.cos(el)+Vector((0,0,math.sin(el))))*Lf/9; el-=.20; pts.append(p.copy())
        for q in range(1,9):
            for sg in (-1,1):
                for u in (0,.5):
                    c=pts[q].lerp(pts[q+1],u); lw_=.85*math.sin(math.pi*min(1,(q+u)/9*.9+.12)); tip=c+side*sg*lw_+d*.35+Vector((0,0,-.32*lw_)); s.quad(LEAF,tuple(c),tuple(c+d*.16),tuple(tip))
    return s.mesh('palm%d'%seed)
PM=[palm(i) for i in range(4)]
spots_=[(-34,-22),(-34,-34),(-34,-46),(-25,-22),(56,-24),(56,-36),(56,-48),(36,-20),(-42,-8),(-42,6),(44,-6),(46,8),(-14,-50),(2,-50),(18,-50),(34,-50),(-52,-30),(70,-30),(-60,-12),(66,-10)]
for i,(x,y) in enumerate(spots_): put(PM[i%4],(x+random.uniform(-.6,.6),y+random.uniform(-.6,.6),0),random.random()*6,.82+.10*random.random(),.06,'grow')
hd=Shape(); hd.box(LEAF,0,0,0,10,1.4,.9); hd=hd.mesh('hedge'); [put(hd,(x,y,0),0,.86,.05,'tall') for x,y in ((-40,-20.5),(28,-22),(38.5,-22))]
box=Shape(); box.box(CITY,-.5,-.5,0,.5,.5,1); box=box.mesh('citybox'); rc=random.Random(5)
for i in range(620):
    a=rc.uniform(-.25,math.pi+.25); d=rc.uniform(260,900); x,y=math.cos(a)*d,math.sin(a)*d*.9+30
    if y<20 and abs(x)<150: continue
    h=rc.choice([10,14,18,24,30])*rc.uniform(.7,1.3) if rc.random()<.93 else rc.uniform(50,120); o=put(box,(x,y,0),rc.random()*.4); o.scale=(rc.uniform(16,40) if h<45 else rc.uniform(16,26),rc.uniform(16,34) if h<45 else rc.uniform(16,24),h)
cars=[]
for k,(m,y,w_) in enumerate(((CARW,-59.5,.05),(CARW,-60.6,.035),(CARR,-64,.05),(CARR,-65.2,.035))):
    s=Shape(); pts=[(-260+i*10, y+3*math.sin(i*.12), .7) for i in range(54)]; [s.bar(m,pts[i],pts[i+1],w_) for i in range(53)]; cars.append(put(s.mesh('car%d'%k)))
# ---------- sky and lights ----------
W=bpy.data.worlds.new('sky'); S.world=W; W.use_nodes=True; n=W.node_tree.nodes; l=W.node_tree.links; bg=n['Background']
tc=n.new('ShaderNodeTexCoord'); sp=n.new('ShaderNodeSeparateXYZ'); l.new(tc.outputs['Generated'],sp.inputs[0])
def ramp(stops):
    r=n.new('ShaderNodeValToRGB'); r.color_ramp.interpolation='B_SPLINE'; e=r.color_ramp.elements
    while len(e)<len(stops): e.new(.5)
    for el,(p_,c) in zip(e,stops): el.position=p_; el.color=(*c,1)
    l.new(sp.outputs[2],r.inputs[0]); return r
day=ramp([(0,(1.0,.62,.34)),(.05,(1.0,.60,.33)),(.14,(.72,.52,.42)),(.32,(.30,.36,.46)),(1,(.07,.12,.22))]); dusk=ramp([(0,(1.0,.40,.14)),(.035,(.95,.36,.14)),(.10,(.46,.22,.18)),(.22,(.12,.115,.19)),(.45,(.026,.045,.10)),(1,(.008,.016,.042))])
# brighter on the side where the sun is
dot=n.new('ShaderNodeVectorMath'); dot.operation='DOT_PRODUCT'; l.new(tc.outputs['Generated'],dot.inputs[0]); dot.inputs[1].default_value=Vector((-.62,.78,.02)).normalized(); mr=n.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=-.6; mr.inputs['To Min'].default_value=.42; mr.inputs['To Max'].default_value=1.55; l.new(dot.outputs['Value'],mr.inputs[0])
SKYMIX=n.new('ShaderNodeMix'); SKYMIX.data_type='RGBA'; l.new(day.outputs[0],SKYMIX.inputs[6]); l.new(dusk.outputs[0],SKYMIX.inputs[7]); l.new(SKYMIX.outputs[2],bg.inputs[0]); mul=n.new('ShaderNodeMath'); mul.operation='MULTIPLY'; l.new(mr.outputs[0],mul.inputs[0]); l.new(mul.outputs[0],bg.inputs[1])
# thin clouds
cn=n.new('ShaderNodeTexNoise'); cn.inputs['Scale'].default_value=2.2; cn.inputs['Detail'].default_value=8; mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1,1,7); l.new(tc.outputs['Generated'],mp.inputs[0]); l.new(mp.outputs[0],cn.inputs['Vector']); cr_=n.new('ShaderNodeMapRange'); cr_.inputs['From Min'].default_value=.45; cr_.inputs['From Max'].default_value=.75; cr_.inputs['To Min'].default_value=.86; cr_.inputs['To Max'].default_value=1.7; l.new(cn.outputs[0],cr_.inputs[0]); mul2=n.new('ShaderNodeMath'); mul2.operation='MULTIPLY'; l.new(mul.outputs[0],mul2.inputs[0]); l.new(cr_.outputs[0],mul2.inputs[1]); l.new(mul2.outputs[0],bg.inputs[1])
sun=bpy.data.lights.new('sun','SUN'); sun.angle=.02; sun.color=(1,.62,.34); so=bpy.data.objects.new('sun',sun); COL.objects.link(so)
fill=bpy.data.lights.new('fill','AREA'); fill.size=60; fill.color=(.45,.6,1); fo=bpy.data.objects.new('fill',fill); COL.objects.link(fo); fo.location=(60,-90,70); fo.rotation_euler=(Vector((0,0,25))-fo.location).to_track_quat('-Z','Y').to_euler()
upl=[]
def spot(p,to,size,e,c=(1,.55,.24)):
    a=bpy.data.lights.new('up','SPOT'); a.spot_size=size; a.spot_blend=.9; a.color=c; a['m']=e; a.shadow_soft_size=.4; o=bpy.data.objects.new('up',a); COL.objects.link(o); o.location=p; o.rotation_euler=(Vector(to)-Vector(p)).to_track_quat('-Z','Y').to_euler(); upl.append(a)
for x in (-13,-4.5,4.5,13): spot((x,-14.4,PH+.8),(x,-8.4,50),.75,60000)
for y in (-5,5): spot((22.5,y,PH+.8),(16.4,y,50),.8,42000)
for x in (-22,-8,8,22): spot((x,-24,.3),(x*.95,-14.5,7),1.1,2600)
# ---------- camera ----------
cam=bpy.data.cameras.new('cam'); co=bpy.data.objects.new('cam',cam); COL.objects.link(co); S.camera=co; cam.clip_end=3000; cam.lens=31
KEYS=[(0,(-20,-46,50),(2,-3,0)),(.16,(-46,-56,40),(0,-2,10)),(.36,(-66,-66,26),(0,0,24)),(.58,(-52,-92,16),(0,0,31)),(.80,(-16,-112,10),(1,0,32)),(1,(27,-112,6.2),(3,0,30.5))]
def cat(ks,t):
    i=max(1,next((k for k,x in enumerate(ks) if x[0]>=t),len(ks)-1)); a,b=ks[i-1],ks[i]; p0=ks[max(0,i-2)]; p3=ks[min(len(ks)-1,i+1)]; u=clamp((t-a[0])/(b[0]-a[0])); r=[]
    for c in (1,2):
        P=[Vector(k[c]) for k in (p0,a,b,p3)]; m1=(P[2]-P[0])*((b[0]-a[0])/max(1e-6,b[0]-p0[0])); m2=(P[3]-P[1])*((b[0]-a[0])/max(1e-6,p3[0]-a[0])); r.append(P[1]*(2*u**3-3*u*u+1)+m1*(u**3-2*u*u+u)+P[2]*(-2*u**3+3*u*u)+m2*(u**3-u*u))
    return r
def setup(t):
    # One calm move: from above the drawing down to the street, always from the same side.
    c=.55*t+.45*ease(t); az_,el_,di=math.radians(mix(-104,-77.905,c)),math.radians(mix(42,-11.978,c)),mix(76,117.092,c); tgt=Vector((mix(1.5,3,c),mix(-3,0,c),mix(0,30.5,c**.85)))
    if SHAPE=='wide': di+=30*math.sin(math.pi*c); tgt.z=mix(0,30.5,c**.66)
    pos=tgt+Vector((math.cos(az_)*math.cos(el_),math.sin(az_)*math.cos(el_),math.sin(el_)))*di
    co.location=pos; co.rotation_euler=(tgt-pos).to_track_quat('-Z','Y').to_euler()
    if SHAPE=='wide': cam.shift_x=-.17; cam.shift_y=.0; cam.lens=30
    else: cam.shift_x=0; cam.shift_y=mix(-.10,-.13,t); cam.lens=mix(25,28,t)
    for o,b,d,kind,loc,away in E:
        k=part(t,b,min(b+d*(1.7 if kind=='fly' else 1.4),.985)); o.hide_render=k<=0
        if k<=0: continue
        e=ease(k); 
        if kind=='tall': o.scale=(1,1,max(.001,e)); 
        elif kind=='grow': o.scale=(max(.001,e),)*3
        elif kind in('drop','fly'): e=1-(1-k)**3; o.location=loc+away*(1-e)*(.45 if kind=='fly' else .7)
    for o,a,b in GUIDE: o.hide_render=not(a<t<b)
    GOLDS.default_value=mix(1.0,1.9,step(t,.0,.2))*(1-.4*step(t,.4,.7)); PLANS.default_value=mix(1.5,.0,step(t,.22,.55)); DRAW.hide_render=t>.55
    built=part(t,.10,.53)*N; h=max(20.,min(TOP+14,Z0+built*FH+16)); h*=step(t,.05,.13)*(1-step(t,.84,.95)); k=int(h//4)
    for i,o in enumerate(MAST): o.hide_render=i>=k; o.location.z=h-(i+1)*4 if i<k else 0
    vis=h>6; JIB.hide_render=HOOK.hide_render=not vis; ang=math.radians(200)+math.sin(t*4)*.5; JIB.location=(CX,CY,h); JIB.rotation_euler=(0,0,ang); r_=20+6*math.sin(t*5); hx,hy=CX+math.cos(ang)*r_,CY+math.sin(ang)*r_; dl=clamp(9+4*math.sin(t*7),5,13); HOOK.location=(hx,hy,h+1.4); HOOK.scale=(1,1,dl); LOAD.hide_render=not(vis and .2<t<.8); LOAD.location=(hx,hy,h+1.4-dl); LOAD.rotation_euler=(0,0,ang*.6)
    d=step(t,.62,.98); night=mix(.62,1,1-step(t,.0,.30)) 
    SKYMIX.inputs[0].default_value=max(d,1-step(t,.05,.34)); mul.inputs[1].default_value=mix(.55,1.05,step(t,.02,.34))*mix(1,.92,d)
    sun.energy=mix(.15,3.6,step(t,.08,.40))*(1-.8*step(t,.66,.95)); el=math.radians(mix(24,3,step(t,.45,.95))); az=math.radians(mix(-150,-205,t)); dv=Vector((math.cos(az)*math.cos(el),math.sin(az)*math.cos(el),math.sin(el))); so.rotation_euler=dv.to_track_quat('Z','Y').to_euler()
    fill.energy=mix(20000,12000,step(t,.1,.4))*mix(1,3.4,d)
    on=step(t,.74,.97)
    for (m,s_),mx_ in zip(LIT,LITMAX): s_.default_value=mx_*on
    LOBBYS.default_value=17*step(t,.68,.92); ARTS.default_value=1.1*step(t,.68,.92); BACKS.default_value=14*on; CITYL.outputs[0].default_value=mix(.25,1.5,max(d,1-step(t,.0,.3))); 
    for a in upl: a.energy=a['m']*on
    CARWS.default_value=5*step(t,.86,1); CARRS.default_value=6*step(t,.86,1)
    for c in cars: c.hide_render=t<.86
    POOL.hide_render=t<.5; POOL.scale=(1,1,1); POOL.location.z=-.4*(1-step(t,.5,.6))
    hc=mix(1,0,0); a_=Vector((1.0,.62,.38))*.75; b__=Vector((.62,.25,.14))*.62; c_=a_.lerp(b__,max(d,1-step(t,.05,.34))); 
    for h_ in (HAZE,HAZE2): h_.inputs[0].default_value=(*c_,1); h_.inputs[1].default_value=mul.inputs[1].default_value*.8
os.makedirs(OUT,exist_ok=True)
frames=range(int(WHICH.split('-')[0]),int(WHICH.split('-')[1])+1) if '-' in WHICH else [int(x) for x in WHICH.split(',')]
for f in frames:
    path=f'{OUT}/{f:03d}.png'
    if os.path.exists(path) and '-' in WHICH: continue
    t0=time.time(); setup(f/(TOTAL-1)); S.render.filepath=path+'.part.png'; bpy.ops.render.render(write_still=True); os.rename(path+'.part.png',path); print('FRAME',f,round(time.time()-t0,1),flush=True)
