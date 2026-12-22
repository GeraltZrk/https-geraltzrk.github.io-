# put a pointer to the closing notes at the top of ROUTES.md, so that writers cannot miss them
import sys, re
base=sys.argv[1]
for cid in sys.argv[2:]:
    p=f'{base}/js/data/scenarios/{cid}/ROUTES.md'
    s=open(p,encoding='utf-8').read()
    tails=[m.group(1).strip() for m in re.finditer(r'^## (?!\d)(.+)$', s, re.M)]
    want=[t for t in tails if '骨架' in t or '必看' in t]
    if not want: print(cid,'no closing notes', tails[-3:]); continue
    line='> 动笔之前先翻到本文件最后，读：'+'，'.join(f'《{t}》' for t in want)+'。那里写着搭骨架和验证时改过的地方，以那里为准。\n'
    if '动笔之前先翻到本文件最后' in s: print(cid,'already there'); continue
    i=s.index('\n')+1
    s=s[:i]+'\n'+line+s[i:]
    open(p,'w',encoding='utf-8').write(s)
    print(cid,'pointer added', want)
