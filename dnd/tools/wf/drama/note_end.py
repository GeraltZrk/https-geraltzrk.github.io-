# usage: note_end.py <dnd dir> <id> < text   append the verifier's reminders to ROUTES.md once
import sys
p=f'{sys.argv[1]}/js/data/scenarios/{sys.argv[2]}/ROUTES.md'
s=open(p,encoding='utf-8').read()
if '## 动笔前必看' in s: print('already there'); raise SystemExit
s=s.rstrip('\n')+'\n\n## 动笔前必看：验证员的提醒\n\n'+sys.stdin.read().strip()+'\n'
open(p,'w',encoding='utf-8').write(s); print('notes added')
