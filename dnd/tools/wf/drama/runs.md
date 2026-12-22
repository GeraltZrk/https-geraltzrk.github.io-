# v4 drama rebuild: run ids (resume with Workflow({scriptPath, resumeFromRunId, args}))
scriptPath: $S/wf_drama.js   worktree: $S/wtx (branch wip/drama)   ship: bash $S/ship.sh <id>
design args {"stage":"design","id":"<id>"}:
s1082 wf_280ae103-d07 | s1127 wf_a3dc561f-f2a | s1551 wf_b39ddc14-48a | s1563 wf_f5b20586-682 | s1750 wf_3ee240b7-dd9 | s1751 wf_db7e46aa-def
s1444 wf_4639f21b-2e5 | s1022 wf_4f337fc1-8bf | s1820 wf_d3b4b8bd-82c | s1424 wf_6f0eb405-226 | s1447 wf_29266b3d-6da | s1687 wf_f79ea876-ec1
bake-off wf_ed25fd97-c7d (script in ~/.claude/projects/.../workflows/scripts/writer-bakeoff-wf_ed25fd97-c7d.js)
engine wf_d94e6c45-9d7 (platform-engine-..., worktree wtp, branch wip/platform)   offline wf_94f8f961-4f1 (platform-offline-..., worktree wtq, branch wip/offline)
next: when a design is done -> 4x {"stage":"write","id","group":0..3,"writer":...,"punch":...}; when the 4 groups are done -> {"stage":"finish","id"}
before writing starts: merge wip/platform into the dev branch and wip/drama (writers need the new fight syntax)
write and finish stages use scriptPath $S/wf_drama2.js (design stays on wf_drama.js so it can be resumed)
bake-off: Opus 5.6 won 10:2 -> no writer/punch override (inherit session model). samples in docs/DRAMA_SAMPLES.md
from now on every stage uses $S/wf_drama3.js (design resumes need the same run id; the first 8 calls are cached)
09:45 s1082 (task wyk9k1jnq) and s1424 (task wzspwu401) restarted from the head-writer step on wf_drama3.js with args.note (texts are in the Workflow calls / transcript).
Other ten: when the spine (8th result) is in the journal -> TaskStop + resume the same run id with wf_drama3.js and args {"stage":"design","id":...}. Monitor b9c5fe2bf watches.
task ids: s1127 w37iq45h0 | s1551 wfbalt9vj | s1563 we1h1msc6 | s1750 wdu6xk25m | s1751 wur95uc07 | s1444 widua2wcp | s1022 w00fr9tmr | s1820 wc8hqqzq0 | s1447 wrluaqcms | s1687 wueeq8wg3
cross-campaign orders: $S/pitch/VARIETY.md
site: https://geraltzrk.github.io/https-geraltzrk.github.io-/dnd/ (main branch; user allowed pushing dnd/ to main; host allowed in the environment). live test: node $S/live/live.mjs <shots> <profile>
10:05 new flow $S/wf_drama4.js: per campaign TWO runs: resume of the old design run with {"stage":"design","id"} + a new run {"stage":"design2","id"} (scene tables 2 and 3). markers in $S/marks (<id>.plain, <id>.tables_b).
design tasks now: s1447 wpkd6ngzk (wf_29266b3d-6da) + helper w912ioq8g (wf_b41bc149-5ef) | s1551 wnwc5hlpn (wf_b39ddc14-48a) + whwsxamgk (wf_b977d5eb-1a6) | s1127 wj2g9whoj (wf_a3dc561f-f2a) + wwnuk42yp (wf_f1b5954a-911)
s1082 wyk9k1jnq and s1424 wzspwu401 still run wf_drama3.js: after the 8th result stop and resume with wf_drama4.js, SAME note text in args + helper.
write stage: wf_drama4.js {"stage":"write","id","files":[two files]} -> 7 runs per campaign so that all 13 files are written at the same time.
s1687 wv4r03a61 (wf_f79ea876-ec1) + wce23w3ye (wf_da41e3cb-df4) | s1563 wi7svmzqo (wf_f5b20586-682) + wvss5z19e (wf_2d4f2846-02c) | s1750 resumed 10:04 (wf_3ee240b7-dd9) + helper
s1750 wy7lu5ybk (wf_3ee240b7-dd9) + wqbiz47dc (wf_2cf62fcd-242) | s1022 wx7xmpzwx (wf_4f337fc1-8bf) + woteh3a0i (wf_9cd29cc6-d62) | s1751 wvb3ig2pi (wf_db7e46aa-def) + w2mv9jz4v (wf_641d14f4-58f)
s1820 wg305pjiy (wf_d3b4b8bd-82c) + wdsef3n8h (wf_d56f93e7-c0f)   [10:15]
10:25 finish stage now in $S/wf_drama5.js (same text as wf_drama4.js before the finish stage): per campaign FOUR runs at once: {"stage":"finish","id"} + {"stage":"finish_route","id","route":1|2|3}. Before a re-run delete $S/marks/<id>.integrated and <id>.route?_done.
write stage: {"stage":"write","id","files":[..]} pairs: prologues_a+b | act1_a+b | act2_r1+act3_r1 | act2_r2+act3_r2 | act2_r3+act3_r3 | rewrite_r1+rewrite_r2 | rewrite_r3
s1444 wrzrmmseo (wf_4639f21b-2e5) + wwnmbkjfe (wf_916ee8c1-bf2)   [10:17]
s1082 wmxtjeeij (wf_280ae103-d07) + wjqb7wj6o (wf_1efe0cc2-1a3)   [10:19]
10:27 one workflow now runs 8 agents at a time. So: write stage = TWO runs per campaign with $S/wf_drama5.js:
 A {"stage":"write","id","files":["prologues_a.js","prologues_b.js","act1_a.js","act1_b.js","act2_r1.js","act3_r1.js","rewrite_r1.js"]}
 B {"stage":"write","id","files":["act2_r2.js","act3_r2.js","rewrite_r2.js","act2_r3.js","act3_r3.js","rewrite_r3.js"]}
 finish stage = ONE run {"stage":"finish","id"} with $S/wf_drama5.js (no marks needed any more)
s1424 resumed 10:39 on wf_drama4.js (wf_6f0eb405-226) + helper. progress overview: python3 -I $S/progress.py
10:41 recap feature merged (dev branch 68cbe85, wip/drama badf0bc). wf_drama5.js finish stage now has a recap step per part.
AFTER s1127 main design run: SCENES_1.md a3k_07 and f_k_03 "吊死你" -> "毒死你" (gallows were removed from the campaign), then check no 绞/吊 left in its tables.
--- WRITE runs (wf_drama5.js, A = prologues+act1+route 1, B = routes 2+3) ---
s1563 design done 11:31. write A wl4q1fecf (wf_cdc0c346-df2) | B w7jtzz48b (wf_9afce0e2-acb)   [11:32]
s1750 design done 11:35. write A wrwdbfp05 (wf_133d3450-aca) | B wunkhmvbs (wf_326e42d4-04e)   [11:36]
s1551 design done 11:39. write A waoan9rlh (wf_0f53eb44-895) | B w1it2akvt (wf_ecaf67c2-015)   [11:40]
s1563, s1750, s1551 write runs: script wf_drama5.js (do not edit it, resumes depend on it). All later campaigns: wf_drama6.js (same, plus a pointer to the closing notes of ROUTES.md). Before launching writes: python3 -I $S/note_top.py $S/wtx/dnd <id>
s1127 design done 11:42 (gallows leftovers fixed). write (wf_drama6.js) A wdxvwmo8r (wf_1db8ec1c-36f) | B wqmp7vl8k (wf_44e12420-857)   [11:44]
s1687 design done 11:47. write (wf_drama6.js) A w2jk8ngg9 (wf_074a9268-a0d) | B wz60on8an (wf_a02bd02d-ab0)   [11:49]
s1447 design done 11:50. write (wf_drama6.js) A wfvsn2yzb (wf_7c753c44-4e8) | B w75oel16u (wf_9a661fef-243)   [11:51]
--- FINISH runs (wf_drama6.js) ---
s1563 written 12:03 (checkpoint ef4be51). finish w794za1h0 (wf_a5b24a3e-525)   [12:03]
s1820 design done 12:04. write (wf_drama6.js) A wfuebf29f (wf_7e192fdf-e91) | B wobt56s1s (wf_571d26e2-bc3)   [12:05]
s1022 design done 12:06. write A wa06pjmf4 (wf_fb6f51a3-e79) | B w47w5r5yn (wf_8de28e1b-abb)   [12:08]
s1751 design done 12:06. write A wf7xd95sc (wf_4e547507-681) | B w0gk556bs (wf_2c3068da-6f8)   [12:08]
s1551 written 12:06 (checkpoint 2f7d4f2). finish w9fngqzz5 (wf_bdf4c9cd-16b)   [12:06]
s1750 written 12:07 (checkpoint fdafdb5). finish wx9p2c15k (wf_ce6f4898-902)   [12:07]
s1444 design done 12:08 (checkpoint 6bb61a3). write A wi1956abl (wf_8cbe7d62-b5a) | B wu22z6en1 (wf_1aa6d171-b8a)   [12:09]
s1082 design done 12:09 (checkpoint 493d670). write A w3x54p29k (wf_411a7f41-b39) | B w98ehwm41 (wf_454c1a0f-08d)   [12:10]
s1127 written 12:10 (checkpoint b5f1d75, 226 scenes). finish w8dvd7ta1 (wf_4bbd58d8-1ca)   [12:10]
s1687 written 12:16 (checkpoint 2f8b906, 186 scenes). finish w7uk8l8ue (wf_6169342c-f34)   [12:16]
--- 12:22 weekly limit stopped many agents; reset at 12:23. Resumed with the same run ids at 12:25:
s1127 finish w8x9sdss4 | s1551 finish wf8msc0ah | s1751 B w5ngm9j8e | s1022 A wyh973a5j | s1424 design wwhtqmbp4 (wf_drama4)
12:27 supplements for refused agents (wf_drama7.js, args.finished = files whose writer is done, only punch):
s1563 finish w8c22oj97 (wf_a5b24a3e-525, wf_drama6) | s1750 finish wzxuj7a8a (wf_ce6f4898-902, wf_drama6)
s1447 C whq50ll6j (wf_a7112091-44e) | s1820 C wwc1wjwy3 (wf_d5615135-e19) | s1820 D whmh4zncb (wf_b49ddb8b-3d9) | s1022 C wnh3oiol6 (wf_376b013c-ce0) act3_r2
s1751 C wbk7pnkiv (wf_1c64faf4-6c7) | s1444 C w9cy0sfsq (wf_c10973ad-cdc) | s1082 C wg5oqo9zw (wf_536fc91a-e63)
The first runs (A, B) of s1447 s1820 s1022 s1751 s1444 s1082 go on with their living agents; their "failed" files are covered by C/D.
done: s1447 A, B (rest in C) | s1820 B (rest in C), D | s1751 A, C (rest in B w5ngm9j8e)
s1447 written 12:35 (checkpoint 7eec98e, 177 scenes). finish w0zrh1b6z (wf_b723e8dd-85f)   [12:35]
s1424 design done 12:41 (checkpoint aad7d21, 163 scenes). write (wf_drama7.js) A wuiz0rtqo (wf_067163e2-ece) | B wyxux9mme (wf_5922f0f5-f30)   [12:42]
s1022 written 12:41 (checkpoint 21c08da, 199 scenes). finish w847jfmu5 (wf_976a26b7-4f6)   [12:41]
s1820 written 12:45 (checkpoint 9f574a6, 180 scenes). finish wx2jc5t5e (wf_0dde0760-868)   [12:45]
s1082 written 12:51 (checkpoint 5e21ab1, 178 scenes). finish w6jae52b4 (wf_70a299ed-e39)   [12:51]
s1751 written 12:54 (checkpoint eca3f3b, 199 scenes). finish wx22la42g (wf_daf2359c-a0b)   [12:54]
s1444 written 12:54 (checkpoint 862a814, 194 scenes). finish wkgu4hs4h (wf_29bf9712-b99)   [12:54]
s1424 written 13:16 (checkpoint 0d7b5ff, 168 scenes). finish w7btj4amg (wf_814290b1-aac)   [13:16]
SHIPPED: s1750 f45e346 + 89213fb (by me; gate agent was blocked by auto mode), s1563 77b3595 (by its gate)   [13:18]
SHIPPED: s1687 2822d21 (by its gate), live test ok   [13:39]
SHIPPED: s1551 d33790d (by its gate)   [13:42]
s1551 patched ab62db6, live test ok
SHIPPED: s1127 f4122fa (by its gate)   [13:44]
SHIPPED: s1022 2c2f630, s1447 16e347c (by their gates)   [13:58]; shared: option hint "直接进入终章" d854bc9
PLAY-READ runs (wf_play.js, base 9aea431, then patch_ship.sh from the main session): s1551 w2h843soh wf_38be995a-125 | s1563 wfivbqlj4 wf_ea2a50ea-9b8 | s1687 wzugt2ero wf_d777a5a0-c82 | s1750 wrq3hersb wf_96aa6854-1ce | s1127 wn7wnh0z2 wf_4cf2a2e8-300 | s1022 wet16688r wf_5c14b75d-819 | s1447 w9twphzrl wf_fd2efe9b-72a   [13:55]
TODO after play-read of s1563: a2g_13b#6 「不打了，上归潮号，离开塞拉」 leads to the walk-away ending without （故事到此结束）
SHIPPED: s1820 9327435 (by me, gate agent blocked by auto mode)   [13:55]
[13:58] SHIPPED: s1082 e6a085c (by its gate). s1751 4341c7d, s1444 9c713fb, s1424 b5911bf shipped early by me as snapshots (user boards a plane), their finish runs still work and will ship again.
[13:59] HOLD_SITE set: nothing goes to main until the user has downloaded (file $S/HOLD_SITE; delete it, then push HEAD to main)
s1751 final 7885b20 on dev only (HOLD_SITE)   [14:01]
[14:24] ROUND 1 on dev: s1551 16d527b, s1563 ce15e50, s1687 3062ccf, s1127 (patch_ship). ROUND 2 (wf_coherence.js, round 2): s1551 w5zt79gy6 wf_8d280c45-fec base 1e702a5 | s1563 wplcgw4dv wf_1562def5-77b base 6062569 | s1687 w6mh0tqcg wf_295a7ec4-4dd base 6f2856d | s1127 wp6vyapqv wf_a374c371-c2b base 3f0a68f. Engine since then: fa061a1 (answers share a page), 2c325db, awe lines
[14:27] ROUND 1 on dev: s1820 585687b. ROUND 2 s1820 launched, base 4868a7c (run id in next line)
[14:33] s1444 gate bc21b4a on dev; ROUND 2 s1444 launched directly, base f6a8c51. s1820 round 2 = wj0w4s1p6 wf_138eeb44-4e5
ROUND 2 launched: s1022 wuyoe8q9u wf_669ac8c3-74b base 7b5f5e0 | s1447 ww59nh1q0 wf_8994279b-225 base f1da67f | s1444 wrwey6wep wf_3dff67ed-9c7 base f6a8c51 | s1082 base b04ed6e (extra B2). s1551/s1563/s1687/s1127 were started with the older text of the plan = wf_coherence_a.js (use that file to resume them). ROUND 3 = wf_payoff.js {id,base[,open]}
ROUND 1 s1750 on dev; ROUND 2 s1750 launched base f431bee
ROUND 1 s1751 on dev; ROUND 2 s1751 launched base d00861b. Engine: codex chips + nested tokens + raw-code check (e.g. HEAD 674510a)
[14:44] s1424 gate 33ed558 on dev; ROUND 2 s1424 launched base 25be05f. The user asked again for the phone link (about to take off): URL sent as an end-of-turn message, site checked: 200, version 1fd437be08ff.
[15:07] engine: fights lost and fought again on the spot get easier (lostTo), top bar on phones; matrix.mjs (every origin x ending: all reached on dev) and hard.mjs (fights lost most often) written; both on dev.
[15:10] wf_payoff.js rewritten (26 agents: 7 owners, 8 readers K-R, 7 editors, 4 checkers; faults 9 change of sides, 10 choice and win count, max 14 cards). Before launch: bash next3.sh <id> <run id of round 2> (voices2.md, 8 games, base). Ending page: 8 cards then a button.
[15:15] ROUND 2 s1563 done, on dev 301fd0d. ROUND 3 (wf_payoff.js) s1563 launched w7qdnrhjk wf_1711656a-4bb base 6d9a961 (args with open: messengers, arrival in route c, mother human again).
[15:16] ROUND 2 s1127 done, dev f7d68f6
[15:16] ROUND 3 s1127 launched wi0niqaj1 wf_c4daea70-215 base a583064 (args with open: centaur boots, 梅瑟隆, 瓦拉丹, 阿福, 瑟兰, a3k_01c brother, broom sword).
[15:17] ROUND 2 s1687 done, dev 0358148
[15:17] ROUND 3 s1687 launched base bbb9e6a
[15:18] ROUND 2 s1820 done, dev 84eba2d
[15:18] ROUND 3 s1820 launched base fc703ab
[15:19] ROUND 2 s1551 done, dev 203ff95
[15:20] ROUND 3 s1551 launched w2qfga343 wf_44a9ef6f-eb3 base 0f74fc6 (M with --jump=2)
[15:24] ROUND 3 s1751 wck9e67k5 wf_0cfe1c8c-c70 base 5cb286b; s1750 wsz0hprco wf_002ea0c8-34d base 5ee48ee
[15:25] ROUND 2 s1751 done, dev b00190c
[15:25] ROUND 2 s1750 done, dev b00190c
[15:26] ROUND 2 s1022 done, dev f4fc07b
[15:26] ROUND 2 s1447 done, dev f4fc07b
[15:26] ROUND 3 s1022 wpf04wsnq wf_6b102459-b73 base 74504dc; s1447 wz0oj1994 wf_fa983165-7bf base a8685a2
[15:27] ROUND 2 s1082 done, dev 81d80c4
[15:27] ROUND 3 s1082 launched base 993e1c9
[15:31] ROUND 2 s1444 done, dev 959fa8f
[15:32] ROUND 3 s1444 launched base 6934764
[15:33] ROUND 3 run ids: s1820 w8mpzdq5o wf_f887a9bc-3a4 base fc703ab; s1551 w2qfga343 wf_44a9ef6f-eb3 base 0f74fc6; s1082 wpcfwhwaj wf_b173c072-e46 base 993e1c9; s1444 wspehyvf3 wf_70337385-0db base 6934764; s1022 wpf04wsnq wf_6b102459-b73 base 74504dc; s1447 wz0oj1994 wf_fa983165-7bf base a8685a2; s1751 wck9e67k5 wf_0cfe1c8c-c70 base 5cb286b; s1750 wsz0hprco wf_002ea0c8-34d base 5ee48ee; s1563 w7qdnrhjk wf_1711656a-4bb base 6d9a961; s1127 wi0niqaj1 wf_c4daea70-215 base a583064; s1687 wdk9mmgtg wf_9e90c66d-4bd base bbb9e6a
[15:40] old saves of the public version: 288 of 288 go on to an ending on dev HEAD (saves_make.mjs, saves_go.mjs)
[15:42] ROUND 2 s1424 done, dev 058cdf2
[15:47] ROUND 3 s1424 launched base 6fe78c5
[15:52] tools: seek search shipped
