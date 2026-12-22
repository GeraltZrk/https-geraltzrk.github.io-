#!/bin/bash
# usage: patch_ship.sh <campaign id> "<commit message>"   publish small corrections of a campaign that is already online
S=/tmp/claude-0/-home-user-https-geraltzrk-github-io-/0ae42f4c-18a4-5527-aaa7-3ab22a420127/scratchpad
R=/home/user/https-geraltzrk.github.io-; W=$S/wtx; id=$1; msg=$2; [ -n "$id" ] && [ -n "$msg" ] || exit 2
exec 9>$S/ship.lock; flock 9
[ -z "$(git -C $R status --porcelain)" ] || { echo "main checkout is not clean, nothing done"; exit 1; }
src=$W/dnd/js/data/scenarios/$id; dst=$R/dnd/js/data/scenarios/$id
python3 -I $S/stamp_rev.py $src/meta.js 4 || exit 1
rm -rf "$dst" && cp -a "$src" "$dst" || exit 1
[ -f $src/card.json ] && node $S/registry_update.mjs $R/dnd/js/data/scenarios/index.js $id $src/card.json
cd $R/dnd || exit 1
node tools/validate.mjs $id 2>&1 | grep "== $id" | cut -c1-90 | tee $S/patch_$id.log; grep -q "== $id: 0 error" $S/patch_$id.log || { echo "VALIDATE FAILED, nothing committed"; git -C $R checkout -q -- dnd; exit 1; }
p=$(node tools/autoplay.mjs $id --runs=60 2>&1 | grep "problems:"); echo "$p"; echo "$p" | grep -q "problems: 0" || { echo "AUTOPLAY FOUND PROBLEMS, nothing committed"; git -C $R checkout -q -- dnd; exit 1; }
node tools/build-offline.mjs | tail -1
cd $R && git add -A dnd/js/data/scenarios/$id dnd/js/data/scenarios/index.js dnd/offline-manifest.json
git commit -q -m "$msg" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JPUSACE9VeRmCeLqUaeHXT" || { echo "nothing to commit"; exit 0; }
git log --oneline -1; git show --stat --format= HEAD | tail -4
git push -q -u origin claude/anbennar-dnd-simulator-cqjo5l && echo pushed
[ -e $S/HOLD_SITE ] && { NO_SITE=1; echo "site update held back on purpose (HOLD_SITE): the owner is downloading"; }
if [ -z "$NO_SITE" ]; then git push -q origin HEAD:refs/heads/main && echo "site updated" || echo "WARNING: site not updated"; fi
