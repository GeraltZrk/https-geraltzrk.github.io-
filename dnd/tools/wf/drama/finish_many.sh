#!/bin/bash
# usage: finish_many.sh <id> <run id of round 2> [<id> <run id> ...]   like finish2.sh for several campaigns: the pushes one after the other, the preparations side by side
S=/tmp/claude-0/-home-user-https-geraltzrk-github-io-/0ae42f4c-18a4-5527-aaa7-3ab22a420127/scratchpad; J=/root/.claude/projects/-home-user-https-geraltzrk-github-io-/0ae42f4c-18a4-5527-aaa7-3ab22a420127/subagents/workflows
all=("$@")
for ((i=0;i<${#all[@]};i+=2)); do id=${all[i]}; run=${all[i+1]}; echo "######## $id"
python3 -I - "$J/$run/journal.jsonl" <<'PY'
import json,sys
lab={}
for l in open(sys.argv[1],encoding='utf-8'):
    o=json.loads(l)
    if o['type']=='started': lab[o['agentId']]=o.get('label') or ''
    if o['type']=='result' and lab.get(o['agentId'],'').startswith('check'): print('CHECK:',str(o['result'])[:2200])
PY
done
( for ((i=0;i<${#all[@]};i+=2)); do id=${all[i]}; timeout 700 bash $S/patch_ship.sh $id "The story remembers what the player did, on every way through it ($id)" 2>&1 | grep -v "scenarios/" | tail -6 > $S/mx/ship_$id.txt; done
  if [ -n "$COMMON" ]; then timeout 400 bash $S/ship_common.sh "$COMMON_MSG" $COMMON 2>&1 | tail -5 > $S/mx/ship_common.txt; fi ) &
for ((i=0;i<${#all[@]};i+=2)); do id=${all[i]}; run=${all[i+1]}; (sleep $((i*4+4)); timeout 300 bash $S/next3.sh $id $run 2>&1 | sed -E 's/ class=.*characters=/ characters=/' > $S/mx/next_$id.txt) & done
wait
for ((i=0;i<${#all[@]};i+=2)); do id=${all[i]}; echo "######## $id"; cat $S/mx/ship_$id.txt $S/mx/next_$id.txt; echo "[$(date -u +%H:%M)] ROUND 2 $id done, dev $(git -C /home/user/https-geraltzrk.github.io- rev-parse --short HEAD)" >> $S/runs.md; done
[ -n "$COMMON" ] && { echo "######## shared files"; cat $S/mx/ship_common.txt; }
git -C /home/user/https-geraltzrk.github.io- status --short | head -3
