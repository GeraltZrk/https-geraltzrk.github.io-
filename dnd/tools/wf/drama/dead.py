# which agents were refused by the weekly limit and which are alive, per unfinished run: name each by its label
import os,json,time,glob,sys
J='/root/.claude/projects/-home-user-https-geraltzrk-github-io-/0ae42f4c-18a4-5527-aaa7-3ab22a420127/subagents/workflows'
now=time.time()
runs={'s1563 fin':'wf_a5b24a3e-525','s1750 fin':'wf_ce6f4898-902','s1687 fin':'wf_6169342c-f34','s1447 A':'wf_7c753c44-4e8','s1447 B':'wf_9a661fef-243','s1820 A':'wf_7e192fdf-e91','s1820 B':'wf_571d26e2-bc3','s1022 B':'wf_8de28e1b-abb','s1751 A':'wf_4e547507-681','s1444 A':'wf_8cbe7d62-b5a','s1444 B':'wf_1aa6d171-b8a','s1082 A':'wf_411a7f41-b39','s1082 B':'wf_454c1a0f-08d'}
for name,r in runs.items():
    d=os.path.join(J,r); st={}; done=set()
    for l in open(d+'/journal.jsonl',encoding='utf-8'):
        try:o=json.loads(l)
        except Exception: continue
        if o.get('type')=='started': st[o['agentId']]=o.get('label') or ''
        if o.get('type')=='result': done.add(o['agentId'])
    dead=[];alive=[]
    for a,v in st.items():
        if a in done: continue
        fs=glob.glob(f'{d}/agent-{a}.jsonl'); 
        if not fs: alive.append(v+'(nofile)'); continue
        age=int(now-os.path.getmtime(fs[0])); tail=open(fs[0],'rb').read()[-3000:].decode('utf-8','ignore')
        (dead if 'weekly limit' in tail else alive).append(v.replace(':'+name[:5],'')+('' if 'weekly limit' in tail else f'({age}s)'))
    print(name,'done',len(done),'\n   dead:',' '.join(dead),'\n   alive:',' '.join(alive))
