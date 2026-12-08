import re,json,sys
vcd=open(sys.argv[1]).read().split('\n')
scope=[];ids={};i=0
while i<len(vcd):
    l=vcd[i].split()
    if l[:1]==['$scope']: scope.append(l[2])
    elif l[:1]==['$upscope']: scope.pop()
    elif l[:1]==['$var']: ids.setdefault(l[3],[]).append('.'.join(scope+[l[4]]))
    elif l[:1]==['$enddefinitions']: break
    i+=1
want={}
C='tb.user_project.gpu_inst.cores[0].u.core_inst.'
G='tb.user_project.gpu_inst.'
sig={'cs':C+'scheduler_inst.core_state','fs':C+'fetcher_inst.fetcher_state','pc':C+'scheduler_inst.current_pc',
 'ins':C+'fetcher_inst.instruction','tc':G+'dispatcher_inst.thread_count','bid':G+'dispatcher_inst.core_block_id',
 'dr':G+'data_mem_controller.mem_read_valid','dw':G+'data_mem_controller.mem_write_valid','pr':G+'program_mem_controller.mem_read_valid',
 'clk':'tb.clk','bd':G+'dispatcher_inst.blocks_done','tt':G+'dispatcher_inst.total_blocks'}
for t in range(4): sig[f'l{t}']=C+f'thread[{t}].lsu_inst.lsu_state'
rev={}
for k,p in sig.items():
    hit=[i for i,ps in ids.items() if p in ps]
    assert hit,p; rev[hit[0]]=rev.get(hit[0],[])+[k]
# core thread_count (threads in this block)
ctc=[i for i,ps in ids.items() if C+'thread_count' in ps]
if ctc: rev[ctc[0]]=rev.get(ctc[0],[])+['ctc']
val={k:0 for k in list(sig)+['ctc']};rows=[]
def setv(i,v):
    for k in rev.get(i,[]):
        val[k]=int(v,2) if set(v)<=set('01') else 0
        if k=='clk' and val['clk']==1: rows.append(dict(prev))
prev=dict(val)
for l in vcd[i:]:
    if not l or l[0] in '$': 
        continue
    if l[0]=='#': prev=dict(val); continue
    if l[0]=='b': v,iid=l[1:].split(); setv(iid,v)
    elif l[0] in '01xz': setv(l[1:],l[0] if l[0] in '01' else '0')
print(len(rows))
json.dump(rows,open(sys.argv[2],'w'))
