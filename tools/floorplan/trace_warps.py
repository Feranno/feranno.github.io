# Per-cycle states of the two-warp chip from its matadd waveform. Usage: trace_warps.py tb.fst rows.json
import json,sys
vcd=open(sys.argv[1]).read().split('\n')
scope=[];ids={};i=0
while i<len(vcd):
    l=vcd[i].split()
    if l[:1]==['$scope']: scope.append(l[2])
    elif l[:1]==['$upscope']: scope.pop()
    elif l[:1]==['$var']: ids.setdefault(l[3],[]).append('.'.join(scope+[l[4]]))
    elif l[:1]==['$enddefinitions']: break
    i+=1
G='tb.user_project.gpu_inst.';C=G+'core_inst.'
sig={'clk':'tb.clk','busy':C+'busy','fv':C+'f_valid','hits':C+'hits','x':C+'x',
     'pr':G+'program_mem_controller.mem_read_valid','dr':G+'data_mem_controller.mem_read_valid','dw':G+'data_mem_controller.mem_write_valid',
     'bid':C+'block_id','tc':C+'thread_count'}
for w in range(2):
    P=C+f'warp[{w}].'
    sig.update({f'cs{w}':P+'core_state',f'pc{w}':P+'current_pc',f'fs{w}':P+'fetcher_inst.fetcher_state',f'pf{w}':P+'pf_state',f'live{w}':P+'live'})
    for t in range(4): sig[f'l{w}{t}']=P+f'thread[{t}].lsu_inst.lsu_state'
rev={}
for k,p in sig.items():
    hit=[i for i,ps in ids.items() if p in ps]
    assert hit,p; rev.setdefault(hit[0],[]).append(k)
val={k:0 for k in sig};rows=[];prev=dict(val)
def setv(i,v):
    for k in rev.get(i,[]):
        val[k]=int(v,2) if set(v)<=set('01') else 0
        if k=='clk' and val['clk']==1: rows.append(dict(prev))
for l in vcd[i:]:
    if not l or l[0]=='$': continue
    if l[0]=='#': prev=dict(val); continue
    if l[0]=='b': v,iid=l[1:].split(); setv(iid,v)
    elif l[0] in '01xz': setv(l[1:],l[0] if l[0] in '01' else '0')
print(len(rows)); json.dump(rows,open(sys.argv[2],'w'))
