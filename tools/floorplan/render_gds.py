# Top-down picture of a GDS (projects/beyond-tinygpu/chip-8x2.jpg). Usage: python3 render_gds.py chip.gds out.jpg WIDTH_PX
# Flattens the cell hierarchy and paints sky130 diff, poly, li1 and met1-met5 as translucent layers.
import struct,sys,math
import numpy as np
from PIL import Image
gds,out,W=sys.argv[1],sys.argv[2],int(sys.argv[3])
data=open(gds,'rb').read();i=0
S={};cur=None;el=None;order=[]
def real8(b):
    e=b[0]&0x7f;m=int.from_bytes(b[1:8],'big');return (-1 if b[0]&0x80 else 1)*m/2**56*16**(e-64)
while i<len(data):
    n,rt=struct.unpack('>HB',data[i:i+3]);b=data[i+4:i+n]
    if n==0:break
    if rt==0x06: cur=b.rstrip(b'\0').decode();S[cur]={'p':[],'r':[]};order.append(cur)
    elif rt in(0x08,0x09): el={'t':'B' if rt==0x08 else 'P','w':0}
    elif rt==0x0A: el={'t':'S','tr':0,'ang':0}
    elif rt==0x0B: el={'t':'A','tr':0,'ang':0}
    elif el is not None and rt==0x0D: el['l']=struct.unpack('>h',b[:2])[0]
    elif el is not None and rt==0x0E: el['dt']=struct.unpack('>h',b[:2])[0]
    elif el is not None and rt==0x0F: el['w']=struct.unpack('>i',b[:4])[0]
    elif el is not None and rt==0x12: el['s']=b.rstrip(b'\0').decode()
    elif el is not None and rt==0x1A: el['tr']=struct.unpack('>H',b[:2])[0]
    elif el is not None and rt==0x1C: el['ang']=real8(b)
    elif el is not None and rt==0x10:
        p=struct.unpack('>%di'%(len(b)//4),b);el['xy']=list(zip(p[::2],p[1::2]))
    elif rt==0x11 and el is not None:
        if el['t'] in 'BP' and 'xy' in el and el.get('dt',0) in (0,20) : S[cur]['p'].append(el)
        elif el['t']=='S': S[cur]['r'].append(el)
        el=None
    i+=n
top=order[-1]
for k in order:
    if any(r['s']==top for kk in order for r in S[kk]['r']): pass
# pick the struct not referenced by others
refd={r['s'] for k in order for r in S[k]['r']}
tops=[k for k in order if k not in refd and S[k]['p']+S[k]['r']]
top=max(tops,key=lambda k:len(S[k]['r']));print('top',top,len(S[top]['r']),'refs')
# extent
xs=[];ys=[]
for e in S[top]['p']:
    for x,y in e['xy']: xs.append(x);ys.append(y)
X0,Y0,X1,Y1=min(xs),min(ys),max(xs),max(ys);print('extent um',(X1-X0)/1000,(Y1-Y0)/1000)
sc=W/(X1-X0);H=int((Y1-Y0)*sc)+1
# layer -> (rgb, alpha); sky130: 65 diff 66 poly 67 li1 68 met1 69 met2 70 met3 71 met4 72 met5
COL={65:((40,150,60),.25),66:((200,60,60),.25),67:((120,90,190),.35),68:((70,110,220),.35),69:((220,120,180),.30),
     70:((90,200,210),.30),71:((230,90,160),.45),72:((240,160,90),.30)}
acc={l:np.zeros((H,W),np.float32) for l in COL}
def paint(l,x0,y0,x1,y1):
    if l not in acc: return
    a=int((x0-X0)*sc);c=int(math.ceil((x1-X0)*sc));b=int((Y1-y1)*sc);d=int(math.ceil((Y1-y0)*sc))
    a=max(a,0);b=max(b,0);c=min(max(c,a+1),W);d=min(max(d,b+1),H)
    # fractional coverage approx: area/pixels
    cov=min(1.0,((x1-x0)*(y1-y0)*sc*sc)/max(1,(c-a)*(d-b)))
    np.maximum(acc[l][b:d,a:c],cov,out=acc[l][b:d,a:c]) if cov>=1 else None
    if cov<1: acc[l][b:d,a:c]+=cov
def bbox(e):
    xs=[p[0] for p in e['xy']];ys=[p[1] for p in e['xy']];h=e['w']//2 if e['t']=='P' else 0
    return min(xs)-h,min(ys)-h,max(xs)+h,max(ys)+h
def rects(e):
    if e['t']=='P':
        h=e['w']//2;pts=e['xy']
        for (ax,ay),(bx,by) in zip(pts,pts[1:]): yield min(ax,bx)-h,min(ay,by)-h,max(ax,bx)+h,max(ay,by)+h
    else: yield bbox(e)
cache={}
def leaf(name):
    if name in cache: return cache[name]
    rs=[]
    for e in S[name]['p']:
        if e.get('l') in COL: rs+= [(e['l'],)+r for r in rects(e)]
    for r in S[name]['r']:
        for (l,a,b,c,d) in leaf(r['s']): rs.append(xf(r,l,a,b,c,d))
    cache[name]=rs;return rs
def xf(r,l,a,b,c,d):
    out=[]
    for x,y in ((a,b),(c,d)):
        if r['tr']&0x8000: y=-y
        g=round(r['ang'])%360
        if g==90:x,y=-y,x
        elif g==180:x,y=-x,-y
        elif g==270:x,y=y,-x
        out.append((x+r['xy'][0][0],y+r['xy'][0][1]))
    return (l,min(out[0][0],out[1][0]),min(out[0][1],out[1][1]),max(out[0][0],out[1][0]),max(out[0][1],out[1][1]))
n=0
for e in S[top]['p']:
    if e.get('l') in COL:
        for r in rects(e): paint(e['l'],*r);n+=1
for r in S[top]['r']:
    for t in leaf(r['s']): paint(*xf(r,*t));n+=1
print('rects',n)
img=np.full((H,W,3),(18,20,28),np.float32)
for l in sorted(COL):
    rgb,al=COL[l];m=np.clip(acc[l],0,1)[...,None]*al
    img=img*(1-m)+np.array(rgb,np.float32)*m
Image.fromarray(np.clip(img,0,255).astype(np.uint8)).save(out,quality=88)
print('size',W,H)
