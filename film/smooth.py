"""Rendered pictures -> a steady film with twice as many steps. python smooth.py <in> <count> <folder with rendered in-between pictures> <out folder for png>
1. Every picture is compared with its neighbours along the movement, which removes the flicker of the render.
2. Between every two there is one more picture, so the steps are half as big. Where parts fly in it is rendered, elsewhere it is made along the movement."""
import cv2, sys, os, numpy as np
from grade import grade
src,n,odd,out=sys.argv[1],int(sys.argv[2]),sys.argv[3],sys.argv[4]; os.makedirs(out,exist_ok=True)
D=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
g=lambda i:cv2.cvtColor(i,cv2.COLOR_BGR2GRAY)
def flow(a,b): return D.calc(g(a),g(b),None)
def warp(im,f,k,grid):
    m=grid+f*k; return cv2.remap(im,m[...,0],m[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
raw={2*i:cv2.imread(f'{src}/{i:03d}.png') for i in range(n)}
for f in sorted(os.listdir(odd)) if os.path.isdir(odd) else []:
    if f.endswith('.png') and 'part' not in f: raw[int(f[:3])]=cv2.imread(f'{odd}/{f}')
h,w=raw[0].shape[:2]; y,x=np.mgrid[0:h,0:w].astype(np.float32); grid=np.dstack([x,y]); keys=sorted(raw); clean={}
for q,i in enumerate(keys):
    c=raw[i].astype(np.float32); total=c.copy(); weight=np.ones((h,w,1),np.float32)
    for j in keys[max(0,q-1):q]+keys[q+1:q+2]:
        o=warp(raw[j],flow(raw[i],raw[j]),1,grid).astype(np.float32); d=cv2.GaussianBlur(np.abs(o-c).max(2),(0,0),1.5); k=np.clip(1-(d-5)/12,0,1)[...,None]*.9; total+=o*k; weight+=k
    clean[i]=np.clip(total/weight+.5,0,255).astype(np.uint8)
for i in range(2*n-1):
    im=clean.get(i)
    if im is None:
        a,b=clean[i-1],clean[i+1]; fab,fba=flow(a,b),flow(b,a); im=cv2.addWeighted(warp(a,fba,.5,grid),.5,warp(b,fab,.5,grid),.5,0)
    cv2.imwrite(f'{out}/{i:03d}.png',grade(im,0))
print('ok',2*n-1,'rendered',len(raw))
