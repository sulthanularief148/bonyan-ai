"""Film look: glow round bright lights, soft vignette, gentle contrast, fine grain."""
import cv2, numpy as np, sys
def grade(im,seed=0):
    f=im.astype(np.float32)/255; h,w=f.shape[:2]
    q=cv2.resize(f,(w//4,h//4),interpolation=cv2.INTER_AREA); lum=q.max(2,keepdims=True); b=q*np.clip((lum-.62)/.38,0,1)**1.4
    g=sum(k*cv2.GaussianBlur(b,(0,0),s*w/1600) for k,s in ((.55,3),(.45,9),(.38,26))); f=1-(1-f)*(1-np.clip(cv2.resize(g,(w,h),interpolation=cv2.INTER_LINEAR),0,1)*np.array([.72,.9,1.05],np.float32))
    y,x=np.ogrid[-1:1:h*1j,-1:1:w*1j]; f*=(1-.20*np.clip(x*x*.8+y*y*.6-.25,0,1)).astype(np.float32)[...,None]
    f=np.clip(f,0,1); f=f+(f*f*(3-2*f)-f)*.22
    n=np.random.default_rng(seed).normal(0,.006,(h,w,1)).astype(np.float32); return (np.clip(f+n,0,1)*255+.5).astype(np.uint8)
if __name__=='__main__':
    for p in sys.argv[2:]: cv2.imwrite(sys.argv[1]+'/'+p.split('/')[-1].replace('.png','.jpg'),grade(cv2.imread(p)),[1,94])
