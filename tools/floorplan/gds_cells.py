import struct,sys,json
data=open(sys.argv[1],'rb').read();i=0
structs={};cur=None;el=None;srefs=[];top=None
while i<len(data):
    n,rt=struct.unpack('>HB',data[i:i+3]);b=data[i+4:i+n]
    if n==0:break
    if rt==0x06: cur=b.rstrip(b'\0').decode(); structs[cur]={'bb':None,'pr':None}
    elif rt==0x08: el={'t':'B'}
    elif rt==0x0A: el={'t':'S','tr':0,'ang':0}
    elif rt==0x0D and el: el['layer']=struct.unpack('>h',b[:2])[0]
    elif rt==0x0E and el: el['dt']=struct.unpack('>h',b[:2])[0]
    elif rt==0x12 and el: el['s']=b.rstrip(b'\0').decode()
    elif rt==0x1A and el: el['tr']=struct.unpack('>H',b[:2])[0]
    elif rt==0x1C and el:
        # 8-byte GDS real
        e=b[0]&0x7f; m=int.from_bytes(b[1:8],'big'); s=-1 if b[0]&0x80 else 1
        el['ang']=s*m/2**56*16**(e-64)
    elif rt==0x10 and el:
        pts=struct.unpack('>%di'%(len(b)//4),b); el['xy']=list(zip(pts[::2],pts[1::2]))
    elif rt==0x2C and el: el['n']=b.rstrip(b'\0').decode()
    elif rt==0x11 and el:
        if el['t']=='B' and 'xy' in el:
            xs=[p[0] for p in el['xy']];ys=[p[1] for p in el['xy']];bb=[min(xs),min(ys),max(xs),max(ys)]
            key='pr' if el.get('layer')==235 else 'bb'
            o=structs[cur][key]; structs[cur][key]=bb if o is None else [min(o[0],bb[0]),min(o[1],bb[1]),max(o[2],bb[2]),max(o[3],bb[3])]
        elif el['t']=='S': el['in']=cur; srefs.append(el)
        el=None
    i+=n
out=[]
for r in srefs:
    if 'n' not in r: continue
    st=structs.get(r['s']); bb=(st['pr'] or st['bb'])
    x0,y0,x1,y1=bb; pts=[(x0,y0),(x1,y1)]
    tp=[]
    for x,y in pts:
        if r['tr']&0x8000: y=-y
        a=round(r['ang'])%360
        if a==90: x,y=-y,x
        elif a==180: x,y=-x,-y
        elif a==270: x,y=y,-x
        tp.append((x+r['xy'][0][0],y+r['xy'][0][1]))
    X0,X1=sorted([tp[0][0],tp[1][0]]);Y0,Y1=sorted([tp[0][1],tp[1][1]])
    out.append([r['n'],r['s'].split('__')[-1],X0,Y0,X1-X0,Y1-Y0])
json.dump(out,open(sys.argv[2],'w'))
xs=[o[2]+o[4] for o in out];ys=[o[3]+o[5] for o in out]
print(len(out),max(xs),max(ys),out[:3])
