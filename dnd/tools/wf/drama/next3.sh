#!/bin/bash
# usage: next3.sh <campaign id> <run id of round 2>   before round 3: the readers' voices, can every game be played, the comparison point
S=/tmp/claude-0/-home-user-https-geraltzrk-github-io-/0ae42f4c-18a4-5527-aaa7-3ab22a420127/scratchpad; J=/root/.claude/projects/-home-user-https-geraltzrk-github-io-/0ae42f4c-18a4-5527-aaa7-3ab22a420127/subagents/workflows
id=$1; run=$2; cd $S/wtx/dnd || exit 1; mkdir -p $S/tr/$id; python3 -I $S/voices.py $J/$run/journal.jsonl $S/tr/$id/voices2.md $id
node -e "
const fs=require('fs');const body=fs.readFileSync('$S/wf_payoff.js','utf8').replace(/^export const meta/m,'const meta');
new Function('args','agent','parallel','pipeline','phase','log','return (async()=>{'+body.replace(\"phase('Payoff')\",\"return RUNS.map(r=>r.cmd)\")+'})()')({id:'$id',base:'x',round:3}).then(l=>console.log(l.join('\n')))" | sed 's/--out=[^ ]*/--out=\/dev\/null/' | xargs -P 4 -I{} sh -c 'timeout 100 {} 2>&1 | tail -1 | cut -c1-150'
git -C $S/wtx add -A dnd/js/data/scenarios/$id; git -C $S/wtx commit -q -m "Checkpoint before round 3 of $id" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JPUSACE9VeRmCeLqUaeHXT" -- dnd/js/data/scenarios/$id; echo "base $id $(git -C $S/wtx rev-parse --short HEAD)"
