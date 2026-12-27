# Friläggar föremål och strutsen ur bilder/ och skriver src/bilder.js: BILD[namn]=[webp, ox, oy] och bakgrunderna.
import io,base64,json,os,numpy as np
from PIL import Image,ImageOps
from scipy import ndimage as nd
from figs import dela,hitta,packa,ram
ROT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC=os.path.join(ROT,'bilder','')
def key(a,k):
 r,g,b=[a[...,i].astype(float) for i in range(3)]
 sp=(g-np.maximum(r,b)) if k=='g' else np.minimum(r,b)-g
 al=np.clip(1-(sp-30)/95,0,1);o=a.astype(float);e=np.clip(sp,0,None);near=nd.binary_dilation(al<.5,iterations=3)
 if k=='g':o[...,1]-=e*near
 else:o[...,0]-=e*near;o[...,2]-=e*near
 return o,al
def cut(f,k,cols,rows,names,feet=None):
 a=np.array(Image.open(SRC+f+'.jpg').convert('RGB'));h,w=a.shape[:2];o,al=key(a,k);fg=al>.35;l,c=nd.label(nd.binary_dilation(fg,iterations=4));cm=nd.center_of_mass(fg,l,range(1,c+1));sz=nd.sum(fg,l,range(1,c+1));out={}
 for j,n in enumerate(names):
  if not n:continue
  m=np.zeros_like(fg)
  for i in range(c):
   if sz[i]>25 and int(cm[i][0]//(h/rows))*cols+int(cm[i][1]//(w/cols))==j:m|=l==i+1
  ys,xs=np.where(m&fg);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
  im=np.dstack([o,al*255*m]).clip(0,255).astype('uint8')[y0:y1,x0:x1];im=Image.fromarray(im);ox,oy=(x1-x0)/2,(y1-y0)/2
  if feet=='blue':
   q=o[y0:y1,x0:x1];b=(q[...,2]>q[...,0]+30)&m[y0:y1,x0:x1];ox=np.where(b)[1].mean();oy=y1-y0
  if feet=='bot':oy=y1-y0
  if n=='krok':im=ImageOps.mirror(im);oy=y1-y0;ox=(x1-x0)*.27
  if n=='bomb':
   q=np.array(im);r_=(q[...,3]>90);wd=r_.sum(1);oy=int(np.argmax(wd));xs=np.where(r_[oy])[0];ox=(xs[0]+xs[-1])/2
  b=io.BytesIO();im.save(b,'WEBP',quality=88,method=6,exact=False);out[n]=[base64.b64encode(b.getvalue()).decode(),round(float(ox),1),round(float(oy),1)];print(n,im.size,out[n][1:],len(out[n][0]))
 return out
B={}
B|=cut('djur_struts_ny','g',3,1,['struts_ner','struts_upp','struts_vakna'],'blue')
B|=cut('djur_struts_1','g',3,1,[None,None,'struts_jagar'],'blue')
if hitta('spring_struts'):  # strutsens springsteg, sex rutor, lika stor kropp som när hon står
 bla=lambda q,m:np.sqrt(((q[...,2]>q[...,0]+30)&m).sum())
 std=np.array(Image.open(io.BytesIO(base64.b64decode(B['struts_upp'][0]))).convert('RGBA')).astype(float)
 farg,tack,masker=dela(hitta('spring_struts'),'g');R=[ram(m) for m in masker]
 z=bla(std,std[...,3]>128)/np.mean([bla(farg,m) for m in masker])
 for j,(y0,y1,x0,x1) in enumerate(R):
  mark=max(R[j//3*3][1],R[j//3*3+1][1]);ox=np.where((farg[...,2]>farg[...,0]+30)&masker[j])[1].mean()
  B[f'struts_run{j}']=packa(np.dstack([farg,tack*255*masker[j]])[y0:y1,x0:x1],ox-x0,mark-y0,z)[:3];print(f'struts_run{j}',B[f'struts_run{j}'][1:],round(z,2))
B|=cut('saker_aventyr_1','m',3,2,['bo','agg','krok','skarm','kokos','bomb'])
B|=cut('saker_mullvad','g',3,2,['mull','guldmull','igel',None,None,None],'bot')
B|=cut('saker_mullvad','g',3,2,[None,None,None,'stjarna','mask','skatt'])
B|=cut('saker_extra','m',3,2,['stock','plan','ranka','bambu','planka','mal'])
for n in('falt','bro','flod','dag','solnedgang','natt','storm','tempel','skattkammare','strand'):
 p=SRC+f'bg_{n}.jpg'
 if os.path.exists(p):
  im=Image.open(p).convert('RGB')
  if n=='natt':  # stjärnor i månens mörka del
   for x,y,r in((1005,101,5),(1029,102,4),(1057,94,4)):im.paste(im.crop((1010,80,1010+2*r,80+2*r)),(x-r,y-r))
  b=io.BytesIO();im.save(b,'WEBP',quality=82,method=6);B['bg_'+n]=[base64.b64encode(b.getvalue()).decode(),0,0];print('bg_'+n,im.size,len(b.getvalue()))
open(os.path.join(ROT,'src','bilder.js'),'w').write('const BILD='+json.dumps(B)+';')
