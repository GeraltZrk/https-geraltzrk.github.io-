#!/bin/bash
# usage: ship.sh <campaign id>   copy one finished campaign into the main checkout, validate, commit, push
S=/tmp/claude-0/-home-user-https-geraltzrk-github-io-/0ae42f4c-18a4-5527-aaa7-3ab22a420127/scratchpad
R=/home/user/https-geraltzrk.github.io-; W=$S/wtx; id=$1; [ -n "$id" ] || exit 2
exec 9>$S/ship.lock; flock 9
src=$W/dnd/js/data/scenarios/$id; dst=$R/dnd/js/data/scenarios/$id
[ -f $src/index.js ] || { echo "no campaign $id"; exit 2; }
python3 -I $S/stamp_rev.py $src/meta.js 4 || echo "WARNING: rev stamp failed"
grep -q "rev: 4," $src/meta.js || echo "WARNING: rev stamp missing in meta.js"
rm -rf "$dst" && cp -a "$src" "$dst" || exit 1
mkdir -p $R/dnd/docs/design/$id && cp -a $W/dnd/docs/design/$id/. $R/dnd/docs/design/$id/ 2>/dev/null
[ -f $src/card.json ] && node $S/registry_update.mjs $R/dnd/js/data/scenarios/index.js $id $src/card.json
cd $R/dnd || exit 1
v=$(node tools/validate.mjs $id 2>&1); echo "$v" | grep "== $id" ; echo "$v" | grep -q "== $id: 0 error" || { echo "VALIDATE FAILED in main checkout, nothing committed"; git -C $R checkout -q -- dnd; git -C $R clean -fdq dnd/js/data/scenarios/$id; exit 1; }
node tools/build-offline.mjs | tail -1
cd $R && git add -A dnd/js/data/scenarios/$id dnd/docs/design/$id dnd/js/data/scenarios/index.js dnd/offline-manifest.json
git commit -q -m "Rewrite $id to the v4 drama standard: three routes, new plot" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JPUSACE9VeRmCeLqUaeHXT" || { echo "nothing to commit"; exit 0; }
git log --oneline -1
for i in 1 2 3 4; do git push -q -u origin claude/anbennar-dnd-simulator-cqjo5l && { echo pushed; break; } || sleep $((2**i)); done
git status -sb | head -1
# the installable offline version is served from main: move it forward only, never rewrite it
[ -e $S/HOLD_SITE ] && { NO_SITE=1; echo "site update held back on purpose (HOLD_SITE): the owner is downloading"; }
if [ -z "$NO_SITE" ]; then git push -q origin HEAD:refs/heads/main && echo "site updated" || echo "WARNING: site not updated"; fi
