# Module of each cell in the two-warp chip's gate-level netlist. Usage: label_warps.py netlist.v cells.json labels.json
# A cell takes the group of the first hierarchically named signals it drives (searching forward, as label_cells.py).
# The ALUs are combinational and their nets are unnamed after synthesis; their outputs land in each thread's
# `result` and `flags_in` registers, so cells that reach those first are counted as lane i's ALU.
import re,json,collections,sys
v=open(sys.argv[1]).read()
inst=re.findall(r'(sky130_fd_sc_hd__\w+)\s+(\S+)\s*\((.*?)\);',v,re.S)
RULES=[
 (r'core_inst\.warp\[(\d)\]\.thread\[(\d)\]\.registers_inst\.', lambda m:f'registers.w{m[1]}.t{m[2]}'),
 (r'core_inst\.warp\[(\d)\]\.thread\[(\d)\]\.lsu_inst\.',       lambda m:f'lsu.w{m[1]}.t{m[2]}'),
 (r'core_inst\.warp\[(\d)\]\.thread\[(\d)\]\.(result|flags_in)', lambda m:f'alu.t{m[2]}'),
 (r'core_inst\.warp\[(\d)\]\.(fetcher_inst|pf_|f_instr|use_pf|fa\b|fv)', lambda m:f'fetch.w{m[1]}'),
 (r'core_inst\.warp\[(\d)\]\.',                                 lambda m:f'control.w{m[1]}'),   # decoder, PCs, warp state
 (r'core_inst\.(line|tag|valid|busy|owner|cptr|f_data|f_ready|hits)', lambda m:'cache'),
 (r'core_inst\.(eptr|w_alu_op)',                                lambda m:'issue'),
 (r'gpu_inst\.program_mem_controller',                          lambda m:'program_mem_controller'),
 (r'gpu_inst\.data_mem_controller',                             lambda m:'data_mem_controller'),
 (r'gpu_inst\.(dispatcher_inst|dcr_inst)',                      lambda m:'dispatcher'),
]
cache={}
def mod(net):
    if net in cache: return cache[net]
    base=net.split(' ')[0]; r=None
    if base.startswith('\\gpu_inst.'):
        for pat,f in RULES:
            m=re.search(pat,base)
            if m: r=f(m); break
        else: r='glue'
    cache[net]=r; return r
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
    frontier=set(outs.get(name,[])); seen=set()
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
cells=json.load(open(sys.argv[2]))
named=[c for c in cells if c[0] in typ and not re.match(r'(decap|fill|tap|diode)',c[1])]
cnt=collections.Counter(re.sub(r'\.[wt]\d','',label.get(c[0],'?')) for c in named)
print(len(named)); [print(n,k) for k,n in cnt.most_common()]
json.dump({c[0]:label.get(c[0]) for c in named},open(sys.argv[3],'w'))
