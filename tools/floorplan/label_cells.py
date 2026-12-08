import re,json,collections,sys
v=open(sys.argv[1]).read()
inst=re.findall(r'(sky130_fd_sc_hd__\w+)\s+(\S+)\s*\((.*?)\);',v,re.S)
modcache={}
def mod(net):
    if net in modcache: return modcache[net]
    base=net.split(' ')[0]
    m=re.match(r'\\gpu_inst\.(\S+)\.[^.]+$',base); r=None
    if m:
        p=m.group(1).replace('cores[0].u.core_inst','core').replace('cores[0]','core')
        p=re.sub(r'thread\[(\d)\]\.(\w+)_inst',r'\2.t\1',p)
        r=p.replace('core.','').replace('_inst','') or None
        if r=='core': r='core glue'
    elif base.startswith('\\gpu_inst.'): r='gpu glue'
    modcache[net]=r; return r
OUT={'X','Y','Q','Q_N'}
outs={};sinks=collections.defaultdict(list);typ={}
for t,name,body in inst:
    typ[name]=t
    for p,n in re.findall(r'\.(\w+)\(([^()]*?)\)',body):
        n=n.strip()
        if p in OUT: outs.setdefault(name,[]).append(n)
        else: sinks[n].append(name)
label={}
for name in typ:
    frontier=set(outs.get(name,[])); seen=set(); 
    for depth in range(30):
        found=collections.Counter(mod(n) for n in frontier if mod(n))
        if found: label[name]=found.most_common(1)[0][0]; break
        seen|=frontier; nxt=set()
        for n in frontier:
            ss=sinks.get(n,[])
            if len(ss)>64: continue
            for s in ss: nxt.update(outs.get(s,[]))
        frontier=nxt-seen
        if not frontier: break
s=json.load(open('srefs.json'))
named=[x for x in s if x['n'] in typ and not re.search(r'__(decap|fill|tap|diode)',x['s'])]
c=collections.Counter(re.sub(r'\.t\d','',label.get(x['n'],'?')) for x in named)
print(len(named)); [print(n,k) for k,n in c.most_common()]
json.dump({x['n']:label.get(x['n']) for x in named},open(sys.argv[2],'w'))
