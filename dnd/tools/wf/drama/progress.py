import json,os,sys
S='/tmp/claude-0/-home-user-https-geraltzrk-github-io-/0ae42f4c-18a4-5527-aaa7-3ab22a420127/scratchpad'
J='/root/.claude/projects/-home-user-https-geraltzrk-github-io-/0ae42f4c-18a4-5527-aaa7-3ab22a420127/subagents/workflows'
# newest first: every run whose journal changed in the last 90 minutes, what finished and what is running
import time,re
now=time.time(); rows={}
for r in os.listdir(J):
    p=f'{J}/{r}/journal.jsonl'
    if not os.path.exists(p): continue
    st={};done={}
    for l in open(p):
        try:o=json.loads(l)
        except Exception: continue
        if o.get('type')=='started': st[o['agentId']]=o.get('label') or ''
        if o.get('type')=='result': done[o['agentId']]=1
    labs=[v for v in st.values() if v]
    m=[re.search(r's1\d\d\d',x) for x in labs]; ids={x.group(0) for x in m if x}
    if len(ids)!=1: continue
    i=ids.pop()
    d=f'{J}/{r}'
    live=[]
    for a,v in st.items():
        if a in done: continue
        f=f'{d}/agent-{a}.jsonl'
        age=now-os.path.getmtime(f) if os.path.exists(f) else 99999
        if age<900: live.append(f"{v.replace(':'+i,'').replace(i+':','')}({int(age)}s)")
    if live: rows.setdefault(i,[]).append(f"{r[-3:]} done {len(done)}: "+' '.join(live))
for i in sorted(rows): print(i,' || '.join(rows[i]))
