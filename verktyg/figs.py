# Friläggar posarken (3 x 2) och skriver src/figs.js med en liten WebP per pose.
import sys,io,base64,json,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
ROT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC=os.path.join(ROT,'bilder','')
UT=os.path.join(ROT,'src','figs.js')
F=[('rut','g'),('beep','m'),('uffe','m'),('nova','g'),('gosta','m'),('bubu','m'),('klant','g'),('micke','m')]
FEET={'happy':('rut','beep','uffe','gosta')}
POS=['idle','happy','sad','hold','jolt','run']
def key(a,k):
 r,g,b=[a[...,i].astype(float) for i in range(3)]
 sp=(g-np.maximum(r,b)) if k=='g' else np.minimum(r,b)-g
 al=np.clip(1-(sp-30)/95,0,1);o=a.astype(float);e=np.clip(sp,0,None)
 near=nd.binary_dilation(al<.5,iterations=3)
 if k=='g':o[...,1]-=e*near
 else:o[...,0]-=e*near;o[...,2]-=e*near
 return o,al
out=[]
for fi,(n,k) in enumerate(F):
 p=next((SRC+f'figur_{n}{e}' for e in('.jpg','.png') if os.path.exists(SRC+f'figur_{n}{e}')),None);d={}
 assert p,f'figur_{n} saknas i bilder/'
 if p:
  a=np.array(Image.open(p).convert('RGB'));h,w=a.shape[:2];o,al=key(a,k);fg=al>.35
  l,c=nd.label(nd.binary_dilation(fg,iterations=2));cm=nd.center_of_mass(fg,l,range(1,c+1));sz=nd.sum(fg,l,range(1,c+1))
  M=[np.zeros_like(fg) for _ in POS];big=[(z,i) for i,z in enumerate(sz) if z>20000]
  assert len(big)==6,(n,sorted(sz)[-8:])
  bc={i:int(cm[i][0]//(h/2))*3+int(cm[i][1]//(w/3)) for _,i in big};assert sorted(bc.values())==list(range(6)),n
  for i in range(c):
   if sz[i]<25:continue
   j=bc.get(i)
   if j is None:q=min(bc,key=lambda b:np.min(np.hypot(*(np.argwhere((l==b+1)[::4,::4])*4-np.array(cm[i])).T)));j=bc[q]
   M[j]|=(l==i+1)
  bot=[np.where((m&fg).any(1))[0].max() for m in M]
  for j,ps in enumerate(POS):
   m=M[j]&fg;ys,xs=np.where(m);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
   base=bot[0]+1 if j<3 else bot[3]+1
   feet=ps in('idle','sad','hold') or n in FEET.get(ps,())
   fx=xs[ys>y1-40] if feet else xs;ox=(fx.min()+fx.max())/2 if feet else fx.mean()
   d[ps]=(np.dstack([o,al*255*M[j]])[y0:y1,x0:x1],ox-x0,base-y0,1)
 e={}
 for j,ps in enumerate(POS):
  if ps not in d:continue
  im,ox,oy,_=d[ps];im=Image.fromarray(im.clip(0,255).astype('uint8'),'RGBA');b=io.BytesIO();im.save(b,'WEBP',quality=86,alpha_quality=90,method=6)
  a=np.array(im)[...,3]>110;cx=int(ox);col=a[:,max(0,cx-45):cx+45].any(1);e[ps]=[base64.b64encode(b.getvalue()).decode(),round(float(ox),1),int(oy),int(oy-np.argmax(col))]
 out.append(e);print(n,{q:v[1:] for q,v in e.items()})
open(UT,'w').write('const FIGS='+json.dumps(out,separators=(',',':'))+';\n');print(os.path.getsize(UT))
