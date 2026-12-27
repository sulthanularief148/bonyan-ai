"""Finished frames -> website pictures. python export.py <public/film>"""
import cv2, sys, os
from grade import grade
out=sys.argv[1]
N={'wide':143,'tall':143}
os.makedirs(out,exist_ok=True)
def put(name,im,q): cv2.imwrite(f'{out}/{name}.webp',im,[cv2.IMWRITE_WEBP_QUALITY,q])
for shape in N:
    os.makedirs(f'{out}/{shape}',exist_ok=True)
    for i in range(N[shape]): put(f'{shape}/{i:03d}',cv2.imread(f'{shape}out/{i:03d}.png'),72 if shape=='wide' else 60)
# Sharper stills, rendered with: film.py wide 48 125 71 72 hiw, and film.py tall 48 130 0,24,42,59 60 hit
def still(folder,i): im=cv2.imread(f'{folder}/{i:03d}.png'); assert im is not None,(folder,i); return grade(im)
def crop(im,x0,y0,x1,y1): h,w=im.shape[:2]; return im[int(y0*h):int(y1*h),int(x0*w):int(x1*w)]
put('end-wide',still('hiw',71),80); put('end-tall',still('hit',59),80)
for name,i in (('offices',0),('contractors',24),('developers',42),('hotels',59)): put('who-'+name,cv2.resize(crop(still('hit',i),0,0,1,.92),(810,1325),interpolation=cv2.INTER_AREA),80)
put('after',cv2.resize(crop(still('hiw',71),.28,.12,1,.95),(1296,840),interpolation=cv2.INTER_AREA),80)
