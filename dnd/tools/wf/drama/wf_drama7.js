export const meta = {
  name: 'campaign-drama-rebuild',
  description: 'Rebuild one campaign to the v4 drama standard: story room, route design, skeleton, writing with punch-up, integration, route read-through, gate',
  phases: [
    { title: 'Room', detail: 'four independent pitches, three judges' },
    { title: 'Design', detail: 'spine, four scene tables, two audits' },
    { title: 'Scaffold', detail: 'data files, plan, stubs, verification' },
    { title: 'Write', detail: 'one writer per file, then a critic who rewrites the weakest third' },
    { title: 'Finish', detail: 'integration and reachability' },
    { title: 'Read', detail: 'one reader per route, endings and after-story, cold read' },
    { title: 'Gate', detail: 'all checks and shipping' },
  ],
}
const W = '/tmp/claude-0/-home-user-https-geraltzrk-github-io-/0ae42f4c-18a4-5527-aaa7-3ab22a420127/scratchpad'
const G = `${W}/wtx/dnd`
const ID = args.id, STAGE = args.stage
const DIR = `${G}/js/data/scenarios/${ID}`
const CARD = ['s1022', 's1082', 's1127', 's1424', 's1444', 's1447', 's1551', 's1563', 's1687', 's1750', 's1751', 's1820'].indexOf(ID)
const cut = (x, n) => (typeof x === 'string' ? x.slice(0, n) : x)
const WRITER = { effort: args.effort || 'high', ...(args.writer ? { model: args.writer } : {}) }
const PUNCH = { effort: args.effort || 'high', ...(args.punch ? { model: args.punch } : {}) }

// CONTEXT0 is the wording the finished pitch and head-writer calls were made with: keep it byte for byte, or resumed runs repeat them.
const CONTEXT0 = `
PROJECT. A Chinese-language tabletop-style narrative RPG for the browser (static site, campaigns are plain JS data modules without functions), set in the Anbennar world and played mostly on a phone. Your checkout is ${G}. Use absolute paths and start every shell command with "cd ${G} &&". Other agents are rebuilding other campaigns in the same checkout at this moment: touch only ${DIR} (plus files your task names), never run git commands that change anything, and never run a validator without the campaign id.
Campaign "${ID}" lives in ${DIR}.

WHY. The owner played all twelve campaigns and rejected them: the plots are bland, the hero is a clerk who runs errands, and whatever side he picks he is steered into one direction. He wants the highest standard there is. Cost does not matter. Correct but flat is failure.

AUTHORITY, highest first:
1. ${G}/docs/DRAMA_STANDARD.md, the drama standard. Read it twice before you start and once more before you hand in. Everything you produce is judged by it.
2. The ROUTE RULES below.
3. ${G}/docs/design/REWRITE_HISTORY.md: six tests for an ending that truly rewrites history.
4. ${G}/docs/CONTENT_GUIDE.md and ${G}/docs/DATA_GUIDE.md: formats (scenes, choices, checks, conditions, effects, fights, the god line, enemies, items).
5. ${G}/docs/STYLE_GUIDE.md: only its banned words, punctuation rules and name table. Its calls for restraint do not apply.
6. The old ${DIR}/BIBLE.md: setting research, the name table (译名表), voices worth keeping. Its plot, scene plan, faction goals and endings are void. The files are large: grep for the headings and read what you need.
Lore: ${W}/CORPUS.md is the guide to the source corpus, ${W}/research/ holds the dossiers. Canon is the stage, not a cage: secret history may be invented as long as it can sit beside the known facts, and the player may overturn canon.
Tools (local, free): node tools/validate.mjs ${ID} ; node tools/check-part.mjs ${ID} <file>.js --runs=40 ; node tools/autoplay.mjs ${ID} --runs=600 ; node tools/reach.mjs (see its header) ; node tools/wf/render.mjs ${ID} <outdir> (plain-text reading drafts) ; node ${W}/hz.mjs ${DIR}/<file>.js (scenes, Chinese characters, shortest scenes).

ROUTE RULES
R1. One route per faction. Each route has its own goal, people, nemesis, set pieces, dark night, comeback and endings. At least two routes are true opposites on the campaign's central conflict. The same person may be the nemesis on one route and a comrade on another.
R2. Shape. Prologues (one per origin, 5 to 7 scenes each, all origins in meta.js are kept) -> act 1, shared, 18 to 22 scenes, where every scene gives each direction a real option and nothing makes the player act against the side he chose -> the last scene of act 1 commits the route at a moment with blades out; the default follows the chosen faction, the player may openly take another at a price -> act 2 per route, 12 to 14 scenes -> act 3 per route, 8 to 10 -> finale per route, 3 to 4 -> endings. One crossing point at the end of act 2, carrying a flag that later scenes remember.
R3. Endings. Each route has (a) a normal ending: the outcome the history books know, seen from that side; (b) a MORTAL REWRITE ending through its own rw line (5 to 7 scenes) that changes history in THAT route's direction; (c) a GOD ending through its own gd line (5 to 7 scenes), total victory in that direction for a player who has ascended. One shared fallback ending serves a player who fails or walks away. About ten endings.
R4. No verdict against the player. The narrator, the endings and the after-story never punish, lecture or quietly undo the chosen direction. A companion who disagrees says so in his own voice and acts on it. Every route keeps at least two companions to the end.
R5. Origins matter after the prologue: any origin can take any route for a credible reason, and each origin has exclusive options in every act and an exclusive paragraph or card at every ending. The private matter of the origin is settled in the finale of every route.
R6. Size: 155 to 180 scenes, at least 160,000 Chinese characters when written.
R7. FILES, the same for every campaign: prologues_a.js and prologues_b.js (the origins' prologues), act1_a.js and act1_b.js (shared act 1), and for route n = 1, 2, 3 in the order of the factions in meta.js: act2_rN.js (act 2), act3_rN.js (act 3, finale and the scene of the normal ending), rewrite_rN.js (the route's mortal rewrite line and god line with their ending scenes). The shared fallback ending sits in act1_b.js. 10 to 15 scenes per file. Scene ids: p_<origin>_NN, a1_NN, then one letter per route (for example a2k_NN, a3k_NN, f_k_NN, rw_k_NN, gd_k_NN), ending scenes end_*, rw_*_end, gd_*_end.
`
const CONTEXT = `
PROJECT. A Chinese-language tabletop-style narrative RPG for the browser (static site, campaigns are plain JS data modules without functions), set in the Anbennar world and played mostly on a phone. Your checkout is ${G}. Use absolute paths and start every shell command with "cd ${G} &&". Other agents are rebuilding other campaigns in the same checkout at this moment: touch only ${DIR} (plus files your task names), never run git commands that change anything, and never run a validator without the campaign id.
Campaign "${ID}" lives in ${DIR}.

WHY. The owner played all twelve campaigns and rejected them: the plots are bland, the hero is a clerk who runs errands, and whatever side he picks he is steered into one direction. He wants the highest standard there is. Cost does not matter. Correct but flat is failure. His latest order: "不要那种复杂的ai谜语人写法", no convoluted AI riddler prose. Excitement comes from events, never from cryptic talk. After every scene a player must be able to say in one plain sentence what happened, who did it and what he has to do now. Section 五之二 of the standard is binding: name people and things, let secrets be spoken out plainly when they are unveiled (who, what, why), no oracular lines, no unexplained tokens, hooks are concrete facts.

AUTHORITY, highest first:
1. ${G}/docs/DRAMA_STANDARD.md, the drama standard. Read it twice before you start and once more before you hand in. Everything you produce is judged by it.
2. The ROUTE RULES below.
3. ${G}/docs/design/REWRITE_HISTORY.md: six tests for an ending that truly rewrites history.
4. ${G}/docs/CONTENT_GUIDE.md and ${G}/docs/DATA_GUIDE.md: formats (scenes, choices, checks, conditions, effects, fights, the god line, enemies, items).
5. ${G}/docs/STYLE_GUIDE.md: only its banned words, punctuation rules and name table. Its calls for restraint do not apply.
6. The old ${DIR}/BIBLE.md: setting research, the name table (译名表), voices worth keeping. Its plot, scene plan, faction goals and endings are void. The files are large: grep for the headings and read what you need.
Lore: ${W}/CORPUS.md is the guide to the source corpus, ${W}/research/ holds the dossiers. Canon is the stage, not a cage: secret history may be invented as long as it can sit beside the known facts, and the player may overturn canon.
Tools (local, free): node tools/validate.mjs ${ID} ; node tools/check-part.mjs ${ID} <file>.js --runs=40 ; node tools/autoplay.mjs ${ID} --runs=600 ; node tools/reach.mjs (see its header) ; node tools/wf/render.mjs ${ID} <outdir> (plain-text reading drafts) ; node ${W}/hz.mjs ${DIR}/<file>.js (scenes, Chinese characters, shortest scenes).

ROUTE RULES
R1. One route per faction. Each route has its own goal, people, nemesis, set pieces, dark night, comeback and endings. At least two routes are true opposites on the campaign's central conflict. The same person may be the nemesis on one route and a comrade on another.
R2. Shape. Prologues (one per origin, 5 to 7 scenes each, all origins in meta.js are kept) -> act 1, shared, 18 to 22 scenes, where every scene gives each direction a real option and nothing makes the player act against the side he chose -> the last scene of act 1 commits the route at a moment with blades out; the default follows the chosen faction, the player may openly take another at a price -> act 2 per route, 12 to 14 scenes -> act 3 per route, 8 to 10 -> finale per route, 3 to 4 -> endings. One crossing point at the end of act 2, carrying a flag that later scenes remember.
R3. Endings. Each route has (a) a normal ending: the outcome the history books know, seen from that side; (b) a MORTAL REWRITE ending through its own rw line (5 to 7 scenes) that changes history in THAT route's direction; (c) a GOD ending through its own gd line (5 to 7 scenes), total victory in that direction for a player who has ascended. One shared fallback ending serves a player who fails or walks away. About ten endings.
R4. No verdict against the player. The narrator, the endings and the after-story never punish, lecture or quietly undo the chosen direction. A companion who disagrees says so in his own voice and acts on it. Every route keeps at least two companions to the end.
R5. Origins matter after the prologue: any origin can take any route for a credible reason, and each origin has exclusive options in every act and an exclusive paragraph or card at every ending. The private matter of the origin is settled in the finale of every route.
R6. Size: 155 to 180 scenes, at least 160,000 Chinese characters when written.
R7. FILES, the same for every campaign: prologues_a.js and prologues_b.js (the origins' prologues), act1_a.js and act1_b.js (shared act 1), and for route n = 1, 2, 3 in the order of the factions in meta.js: act2_rN.js (act 2), act3_rN.js (act 3, finale and the scene of the normal ending), rewrite_rN.js (the route's mortal rewrite line and god line with their ending scenes). The shared fallback ending sits in act1_b.js. 10 to 15 scenes per file. Scene ids: p_<origin>_NN, a1_NN, then one letter per route (for example a2k_NN, a3k_NN, f_k_NN, rw_k_NN, gd_k_NN), ending scenes end_*, rw_*_end, gd_*_end.
`

const DESIGN_DOCS = `${DIR}/ROUTES.md (the spine) and ${DIR}/SCENES_0.md (prologues and act 1), SCENES_1.md, SCENES_2.md, SCENES_3.md (routes 1 to 3)`

// Two runs share the design of one campaign, because a run handles only two agents at a time: 'design' (main) and 'design2' (helper).
const mark = (k) => `${W}/marks/${ID}.${k}`
const setMark = (k) => agent(`Run this one command with the Bash tool, then return DONE. Do nothing else.\n\ntouch ${mark(k)}`, { model: 'sonnet', effort: 'low', label: `mark:${ID}:${k}`, phase: 'Design' })
const waitFor = (k) => agent(`Run this command with the Bash tool, timeout 600000. If it ends without printing READY, run it again, as often as needed, until it prints READY. Then return READY. Do nothing else.\n\ntimeout 580 bash -c 'until [ -f ${mark(k)} ]; do sleep 4; done; echo READY'`, { model: 'sonnet', effort: 'low', label: `wait:${ID}:${k}`, phase: 'Design' })
const TABLES = [
  ['SCENES_0.md', 'the prologues of every origin and act 1 (files prologues_a, prologues_b, act1_a, act1_b)'],
  ['SCENES_1.md', 'route 1 from its first act 2 scene to its three endings (files act2_r1, act3_r1, rewrite_r1)'],
  ['SCENES_2.md', 'route 2 from its first act 2 scene to its three endings (files act2_r2, act3_r2, rewrite_r2)'],
  ['SCENES_3.md', 'route 3 from its first act 2 scene to its three endings (files act2_r3, act3_r3, rewrite_r3)'],
]
const tablePrompt = (i) => `${CONTEXT}
YOUR JOB: you are the episode writer for ${TABLES[i][1]}. The story in plain words is ${DIR}/PLAIN.md: read it first and never drift from it. The head writer's document is ${DIR}/ROUTES.md: read all of it. Write ${DIR}/${TABLES[i][0]} in Chinese, in several steps. You may improve a beat as long as the joints (exits, flags, who is alive, who knows what) hold. If your idea needs a new flag, add it to section 6 of ROUTES.md with a small targeted edit (three other people are working from the same document).
One entry per scene, about 300 to 400 characters, in this form:
### <id> · 标题
- 大白话：one plain sentence a tired player would use the next day: who did what to whom here, and what the hero has to do now.
- 第一句：the actual opening sentence of the scene, in the middle of trouble.
- 谁要什么，谁拦着：
- 赌注：
- 翻转：what the player believes on entering, what is true on leaving.
- 选项：3 to 4, each a real fork: what the hero does or says -> what happens at once -> target scene id, the price, the check (skill and DC) if any, the gate if any. The decisive act belongs to the player.
- 旗标：读 / 设
- 战斗：if any: enemy ids and numbers for the party level, who speaks, what changes halfway, what winning and losing lead to.
- 专属：origin, class, race, companion and god hooks.
- 最后一句：the actual closing sentence, a hook.
- 味道：one word, never the same as the scene before.
Before you hand in, reread your table as the owner: cross out every scene you could skip without missing anything and replace it.
Return in Chinese, under 200 characters: the number of scenes and the three strongest moments.`
const auditPrompt = (i) => `${CONTEXT}
YOUR JOB: you are the owner, on your phone at eleven at night. You have rejected this team's work twice as bland, and your latest order is "不要那种复杂的ai谜语人写法". Read ${DIR}/PLAIN.md and ${DIR}/ROUTES.md, then ${DIR}/${TABLES[i][0]} (${TABLES[i][1]}) in play order, and after every scene decide honestly: 往下看, or 划走. Then you turn into the script doctor and FIX ${DIR}/${TABLES[i][0]} directly.
- Every scene marked 划走, and in any case the weakest quarter of its scenes, gets a new idea, not new adjectives: a different place, a different demand, a lie, a body, a clock, a person who should not be there.
- Read the 大白话 lines in a row, like a story told to a friend. Where the chain is confusing, or a scene needs a second sentence to be understood, simplify the scene. Secrets are spoken out plainly when they are unveiled: who, what, why. No scene may depend on an object, a phrase or a hint that is not explained in the same scene.
- ${i ? 'Check against section 2 of the standard: the nemesis of this route meets the player at least five times and wins early, six real reversals sit where they should, ten set pieces that do not repeat, a dark night with a real loss, a comeback, a payoff at least every four scenes, a clue trail that is fair, at least two companions left at the end.' : 'Check that every prologue hooks in its first line and ends in trouble that is personal, that act 1 brings all three nemeses on stage while they win, that every scene of act 1 gives each of the three directions a real option, and that the commit scene is the hardest choice so far.'}
- Check section 4 of the standard: no errands, lists, permits, terms, camp chatter or polite debates left anywhere.
- The hero does the decisive thing in every scene, and no two neighbouring scenes taste the same.
- Look at the 大白话 lines of the other SCENES files that already exist: if a set piece here mirrors one there, change this one. Obey the section "## ${ID}" in ${W}/pitch/VARIETY.md: nothing that belongs to another campaign may come back.
Keep ids, exits and flags intact, or change them everywhere they appear (this table and ROUTES.md sections 4 to 9, with small targeted edits, because other people work in ROUTES.md too). Do not edit the other SCENES files.
Return in Chinese, under 250 characters: how many scenes you replaced and the four biggest changes.`
const tableAndAudit = (nums) => pipeline(nums,
  (i) => agent(tablePrompt(i), { effort: 'xhigh', label: `table${i}:${ID}`, phase: 'Design' }),
  (r, i) => r && agent(auditPrompt(i), { effort: 'xhigh', label: `boredom${i}:${ID}`, phase: 'Design' }))

if (STAGE === 'design2') {
  phase('Design')
  await waitFor('plain')
  const out = await tableAndAudit([2, 3])
  if (out.filter(Boolean).length < 2) return { id: ID, failed: 'scene tables 2 and 3', out }
  await setMark('tables_b')
  return { id: ID, part: 'tables 2 and 3', out: out.map(x => cut(x, 500)) }
}

if (STAGE === 'design') {
  phase('Room')
  const LENSES = [
    { key: '秘密', m: {}, t: 'Build the story backwards from the secret. What does the whole world believe that is false? Who made it so, who has died to keep it, and why is the hero the one person who can prove it? Every act is a layer torn off.' },
    { key: '宿敌', m: { model: 'fable' }, t: 'Build the story from people. Who is the one enemy the player will talk about afterwards? What did he and the hero once mean to each other? Who among the companions will break, and what breaks him? The plot is what these people do to each other.' },
    { key: '奇观', m: { model: 'fable' }, t: 'Build the story from ten set pieces per route that nobody has seen before in a Chinese text game, each possible only in Anbennar and only in this place and year. Then find the characters who would be mad enough to cause them.' },
    { key: '痛快', m: {}, t: 'Build the story as a rise. The hero starts lower and more wronged than anyone in the room, and ends as the person whose word moves armies. Plan every humiliation and its repayment. The owner loves 爽文 and wants the player to turn history over with his own hands.' },
  ]
  const pitches = await parallel(LENSES.map((l) => () => agent(`${CONTEXT0}
YOUR JOB: you are one of four showrunners competing for campaign ${ID}. Only the most gripping pitch gets made. Your angle is 「${l.key}」. ${l.t}
Read DRAMA_STANDARD.md, the section for ${ID} in ${G}/docs/design/SEEDS_v4.md (the lead's starting point: use it or beat it), ${DIR}/meta.js (origins, factions, companions, current endings), and from BIBLE.md the parts on the setting, the people and the history of these years. Look into the research for one or two strange true facts of this world that nobody would invent.
Write the pitch in Chinese, 2000 to 3000 characters, no files, returned as your final text, with these headings: 一句话钩子 / 第一场戏（写出开头五句） / 各出身的私事 / 核心秘密和三次揭开 / 三条路线（每条：想要什么、宿敌、六次反转、最黑的一夜、怎么翻盘、三个结局） / 同伴（各自瞒着什么，谁会背叛，谁可能死） / 倒计时 / 十个最想截图的瞬间.
Be specific: names, places, who does what to whom. If a line could sit in another campaign, replace it.`, { ...l.m, effort: 'high', label: `pitch:${ID}:${l.key}`, phase: 'Room' })))
  const live = pitches.map((p, i) => ({ p, n: i + 1 })).filter(x => x.p)
  if (!live.length) return { id: ID, failed: 'no pitch' }
  const board = live.map(x => `=== 方案 ${x.n} ===\n${x.p}`).join('\n\n')
  const V = { type: 'object', properties: { ranking: { type: 'array', items: { type: 'number' } }, winner: { type: 'number' }, why: { type: 'string' }, grafts: { type: 'array', items: { type: 'string' } }, boring: { type: 'array', items: { type: 'string' } } }, required: ['ranking', 'winner', 'why', 'grafts', 'boring'] }
  const JUDGES = [
    ['玩家', 'You are the owner of this game: a Chinese player who loves Paradox grand strategy and 爽文, plays on the phone at night and has already rejected twelve campaigns as bland. Which one keeps you up until three in the morning? Say exactly where each pitch would make you put the phone down.'],
    ['连载主编', 'You are the chief editor of a Chinese serial-fiction platform with twenty years of hits behind you. Judge the hook, the nemesis, the spacing and force of the reversals, the dark night, the payoffs, and whether each route is a different story and not the same one with other flags.'],
    ['跑团主持人', 'You are a veteran game master and an Anbennar lore devotee. Judge whether the hero, not an NPC, does the decisive things, whether choices cut, whether the set pieces are playable as checks and fights, and whether the secret can sit beside canon.'],
  ]
  const verdicts = (await parallel(JUDGES.map(([k, who]) => () => agent(`${who}
Read ${G}/docs/DRAMA_STANDARD.md first. Below are ${live.length} competing pitches for one campaign (${ID}) of a text RPG with three routes. Rank them, name the winner, list the best ideas in the losing pitches that must be grafted onto the winner, and list everything that is boring, borrowed or already seen, with a sharper replacement for each. Answer in Chinese.

${board}`, { effort: 'medium', label: `judge:${ID}:${k}`, phase: 'Room', schema: V })))).filter(Boolean)

  phase('Design')
  const spine = await agent(`${CONTEXT0}
YOUR JOB: you are the head writer of campaign ${ID}. Four showrunners pitched, three judges ruled. Take the winning pitch, graft in the best of the others, throw out everything the judges called boring, and make the result better than any of them.${args.note ? `
THE LEAD EDITOR'S ORDER for this campaign, above the pitch and above the judges: ${args.note}` : ''}
Write ${DIR}/ROUTES.md (replace any existing one; read an existing one first if there is one, its id scheme and engine notes may be reusable), in Chinese, plain vivid prose, in several steps so that no single tool call is huge. Sections:
0 钩子和味道. The hook, the genre, what the player will remember.
1 核心秘密. The lie the world believes, the truth, the three unveilings, for each at least three visible clues and the scenes that plant them, and which side of the truth each route uncovers.
2 人物. The hero per origin (his private debt and how it ties into the secret), the nemesis of each route, the companions (want, fear, secret, breaking point, big scene, how he can leave, betray or die), the key NPCs. For each a voice note and two sample lines good enough to screenshot. Keep existing companions, premades and names where they serve, reinvent them where they are dull.
3 三条路线. For each: the goal in one sentence the player could shout, the nemesis arc with its five or more meetings and who wins each, the six or more reversals with the scene id where each falls, the ten or more set pieces, the dark night and what is lost, the comeback and what is repaid, the three endings with title and subtitle.
4 节拍表. Every scene id in play order grouped by the 13 files, one line each: what happens and what flips.
5 引擎落地. The exact flags (one per route set at the commit scene, one for crossing, nemesis and companion states), the exact condition and effect strings (syntax from CONTENT_GUIDE), the entry requirements of every rw and gd line in plain words for reqText, with at least one way to meet each that does not depend on dice, level milestones (level 2 after the prologue, then 4, 6, 8, 10), the clock and how it is shown.
6 旗标总表. Every flag: where set, where read, meaning.
7 结局和后日谈. For each ending: id, title, subtitle, first paragraph. For each rw and gd ending: the named historical event it overturns, the enemy who is present and how he is shown strong before he falls, at least four exclusive after-story cards. Then the general cards.
8 新增敌人、物品、百科条目. id, level, one line each. Named bosses for every nemesis.
9 分工. file -> scene ids, entry scenes, party level, and notes for that file's writer.
10 沿用. Which sections of BIBLE.md writers must still read, by heading.
The scene tables come next, written by four other people from your document, so the joints between files (exits, flags, who knows what when, who is alive) must be unambiguous.
JUDGES: ${JSON.stringify(verdicts)}

PITCHES:
${board}

Return in Chinese, under 500 characters: the hook, the secret, the three nemeses, the ten ending titles.`, { effort: 'xhigh', label: `spine:${ID}`, phase: 'Design' })
  if (!spine) return { id: ID, failed: 'no spine' }

  const plain = await agent(`${CONTEXT}
YOUR JOB: you are the story editor of campaign ${ID}. The head writer has just finished ${DIR}/ROUTES.md. Four people are waiting to write scene tables from it, so be quick and exact. FIX the document directly with targeted edits.
1. Variety. Read the section "## ${ID}" in ${W}/pitch/VARIETY.md. It holds orders that keep the twelve campaigns from repeating each other. Apply every order everywhere it touches ROUTES.md (hook, people, beats, flags, endings, sample lines), so that no trace of the replaced idea is left, and keep what the section says this campaign owns. If that file does not exist, skip this point and say so.
2. Clarity. The owner's latest order is "不要那种复杂的ai谜语人写法". Tell each route to a friend who has never heard of this world, in ten plain sentences: who wants what, who did what to whom, why, and what the player does about it. Where a step cannot be told in one plain sentence, the plot is too complicated: simplify it in ROUTES.md until it can (fewer hidden identities, fewer documents and codes, one motive per person, the shortest chain from clue to truth) without losing force. One core secret per campaign, at most two open questions at any time, every unveiling told in one sentence with who, what and why. Every named person gets a handle the player cannot forget (a trade, a look, a habit), and at most eight named people matter per act.
3. Write ${DIR}/PLAIN.md in Chinese: the hook in one sentence; the secret in one sentence; then for each route its ten sentences, numbered, each followed by the scene ids that carry it; then a cast list, one line per person: name, handle, what he wants, what he did to the hero. No riddles, no atmosphere, no poetry, no semicolons. Writers and readers use it as the backbone.
Return the complete text of PLAIN.md.`, { effort: 'high', label: `plain:${ID}`, phase: 'Design' })

  await setMark('plain')
  const tables = await tableAndAudit([0, 1])
  if (tables.filter(Boolean).length < 2) return { id: ID, failed: 'scene tables 0 and 1', tables: tables.map(t => !!t) }
  await waitFor('tables_b')

  await agent(`${CONTEXT}
YOUR JOB: you are the logic auditor of ${DESIGN_DOCS}. The drama is settled. Do not tame it. Make it hold together, FIXING the documents directly.
Write a small script in ${W} that parses the scene tables and checks: every exit points to an id that exists; every scene is entered from somewhere; 10 to 15 scenes per file and 155 to 180 in all; every flag read is set somewhere reachable on that path; the ids in the tables equal the beat list in ROUTES.md section 4.
Four people wrote and doctored the four tables in parallel: where two routes repeat the same set piece, trick or line, change one of them, and where the joints between act 1 and the routes disagree (who is alive, who knows what, what was promised), settle it in favour of the stronger scene.
Then trace on paper every origin x route path to its normal, rw and gd ending, the crossing point into each other route, and the fallback: is the player ever forced to act for another side with no alternative, are the gates satisfiable by a player who prepared, is someone dead on one page and speaking on the next, does anyone know a thing before he can, does each unveiling have its clues on every path that reaches it, do the origins' private matters get settled in every finale, do dates and distances work, are there at least two companions left on every route. Rewrite anything that breaks. Each rw and gd ending must pass the six tests of REWRITE_HISTORY.md.
Return in Chinese, under 200 characters: scenes per file and what you repaired.`, { effort: 'high', label: `logic-audit:${ID}`, phase: 'Design' })

  phase('Scaffold')
  await agent(`${CONTEXT}
YOUR JOB: build the code skeleton of the redesigned campaign from ${DESIGN_DOCS} so that writers can fill in 13 files in parallel. The old scene files are being replaced (git history keeps them).
In ${DIR}:
1. plan.json: { scenes: [every id in play order], parts: { file: [ids] }, entry: { file: [entry ids] }, levels: { file: party level }, flags: [every flag] }. Use the shape the tools expect (look at the current plan.json and at tools/check-part.mjs).
2. The 13 part files of rule R7, each "export const SCENES = { ... }" with a STUB per scene: { id, title, text: ['（待写）'] } plus choices or next that follow the exits of the tables, including the commit scene, the crossing point and the gated entries of the rw and gd lines with their reqText, so that the whole graph links from every origin's start to every ending. Delete old scene files that are not in rule R7's list. Keep BIBLE.md.
3. meta.js: rewrite intro (three short paragraphs that hook), origins (blurbs that promise trouble, startScene, start values), factions (names and blurbs that tell the player plainly and temptingly which direction each is), companions and premades (keep the mechanics, renew the blurbs and bios to the new story, add route companions), quests (one main quest per route with stages, one per origin's private matter), chapters (one entry per prologue, act 1, each route's act 2, act 3, rw and gd line: title, note, scene, effects that make the jump playable: level, companions, route flag, key flags), tracks and reputations (rename or replace the dull ones, one of them is the clock), flagNotes for every flag, endings (id -> { title, subtitle, text: one placeholder paragraph }, divine: true on god endings), endingScenes, epilogues (general cards; route cards come later).
4. enemies.js and items.js: everything section 8 of ROUTES.md lists, in DATA_GUIDE format, bosses with real numbers for their level and signature moves (compare similar entries; CONTENT_GUIDE section 6 describes mid-fight beats). codex.js: keep entries that still apply, add the new ones in an in-world voice, no talk about the game, routes or any wiki, and nothing that spoils a secret before the scene that unlocks it.
5. index.js: import META, CODEX, ENEMIES, ITEMS and the 13 part files, export default as now.
6. card.json: { "title", "tags": [3 short tags], "art": an existing art key, "blurb": two or three sentences in Chinese for the campaign picker that make a stranger tap it }.
Then "cd ${G} && node tools/validate.mjs ${ID}" must report 0 errors (warnings about stubs are expected), "node tools/autoplay.mjs ${ID} --runs=20" must reach endings from every origin without problems, and check-part must load every part file.
Where a table cannot be expressed by the engine, fix the table and note it at the end of ROUTES.md under 骨架说明.
Return one line: scenes per file, endings, flags.`, { effort: 'high', label: `scaffold:${ID}`, phase: 'Scaffold' })

  const check = await agent(`${CONTEXT}
YOUR JOB: independently verify the skeleton in ${DIR} against ${DESIGN_DOCS} before 13 files are written on top of it. Check and FIX directly: validate 0 errors, autoplay --runs=30 0 problems, check-part loads all 13 part files and each owns exactly its planned ids and entry scenes; plan.json equals the tables; from every origin each route can be committed, the crossing point works, and every normal, rw, gd and fallback ending is reachable (tools/reach.mjs); gated rw entries carry reqText and can be met without dice; meta.js is complete and its chapter jumps are playable; bosses are fightable at their level; names match the 译名表 and ROUTES.md; card.json exists and its art key is real.
Return the structured result, texts in Chinese and short.`, { effort: 'medium', label: `verify:${ID}`, phase: 'Scaffold', schema: { type: 'object', properties: { ok: { type: 'boolean' }, scenes: { type: 'number' }, files: { type: 'array', items: { type: 'string' } }, hook: { type: 'string' }, endings: { type: 'array', items: { type: 'string' } }, issues: { type: 'array', items: { type: 'string' } } }, required: ['ok', 'scenes', 'files', 'hook', 'endings', 'issues'] } })
  return { id: ID, plain: cut(plain, 2600), check }
}

if (STAGE === 'write') {
  phase('Write')
  const GROUPS = {
    0: ['prologues_a.js', 'prologues_b.js', 'act1_a.js', 'act1_b.js'],
    1: ['act2_r1.js', 'act3_r1.js', 'rewrite_r1.js'],
    2: ['act2_r2.js', 'act3_r2.js', 'rewrite_r2.js'],
    3: ['act2_r3.js', 'act3_r3.js', 'rewrite_r3.js'],
  }
  const files = args.files || GROUPS[args.group]
  const table = (f) => /prologues|act1/.test(f) ? 'SCENES_0.md' : `SCENES_${f.match(/r(\d)\.js/)[1]}.md`
  const RESUME = 'NOTE: an earlier attempt may have been cut off. If the file already holds finished scenes (not one-line stubs), keep the good ones and carry on from there.\n'
  // files whose writer had finished before the run was cut off go straight to the punch-up editor
  const PUNCH_ONLY = args.finished || []
  const out = await pipeline(files,
    (f) => PUNCH_ONLY.includes(f) ? 'The writer had finished this file. An earlier punch-up may have been cut off half way: some scenes may already be rewritten, keep those that are good and carry on.' : agent(`${CONTEXT}
YOUR JOB: you are the writer of ${DIR}/${f}. Write it, replacing its stubs. ${RESUME}
READ FIRST: DRAMA_STANDARD.md twice, then the two complete sample scenes in ${G}/docs/DRAMA_SAMPLES.md, which are the bar for every scene you write; CONTENT_GUIDE.md (format, fights with mid-fight beats and aftermath text, the god line); STYLE_GUIDE.md for its banned words; ${DIR}/PLAIN.md (the story in plain words, the backbone every scene serves); ${DIR}/ROUTES.md (first the notes at its very end, 骨架说明 and 动笔前必看, which correct everything before them, then sections 0 to 3, 5, 6, 8 and 9, and everything about your own files, skip the beat lists of other routes); ${DIR}/${table(f)} (your scenes), and the parts of the other tables that come right before yours; meta.js, plan.json, enemies.js, items.js, codex.js; the BIBLE.md sections that ROUTES.md section 10 names.

RULES
- Edit ONLY your own file: "export const SCENES = { ... }" with every id plan.json assigns to it. You may add small extra scenes (letter suffixes) when a branch needs room. Keep the exits, gates and flags of the tables.
- The table gives you the bones. Your job is the blood: the line that makes the player's stomach drop, the thing nobody expected him to say, the moment he has to put the phone down to breathe. Where you find something stronger than the table, take it, as long as the joints hold.
- Open every scene inside the trouble and close it on a hook. Short paragraphs, 20 to 80 characters, a blow on its own line. Speakers as { speaker, text } blocks, at most three sentences each, and people interrupt, lie, threaten, beg and joke.
- Length: 500 to 900 Chinese characters of narration and dialogue per scene, then 3 to 4 choices whose outcomes are two to four sentences in which something happens to somebody. The file must reach scenes x 1000 characters (node ${W}/hz.mjs). Length comes from events and exchanges, never from description or procedure.
- Choices are forks as section 6 of the standard says. Checks fail forward into worse and more interesting trouble. Mix skills, use mods and adv so that origin, faction, items and earlier flags pay off. DCs per CONTENT_GUIDE.
- Fights: enemies at the party's level, a level-1 hero alone faces ONE light enemy, a named foe who talks, a turn halfway, win and lose text, every story fight has a lose outcome that goes on.
- Engine facts: effects run before text; a choice without goto shows the same scene again and must be once: true; {?cond:a|b} cannot nest; a paragraph can be { if, text }; {m:a|f:b} picks by sex; cost: { gold }.
- Exclusives the table assigns: origins, class groups and races (grep the real tags first), companions with approval effects and their own voices, god paragraphs and [神] options that are decisive and in this route's direction.
- Bookkeeping: chapter on the first scene of an act or prologue; loc and date when they change; art keys from ${G}/docs/ART_GUIDE.md that really show the scene; first effects for quests, codex unlocks, companions joining, the level milestone.
- JavaScript: single-quoted strings, Chinese quotes inside, data only, nothing outside the object.
METHOD: write scene by scene. After each one ask: would the owner screenshot anything here, what flipped, what did it cost? If the answer is nothing, rewrite it at once. Then ask: could a tired player on a phone say in one plain sentence what just happened? If not, say it more plainly. Then run check-part --runs=40 until 0 errors, 0 problems, 0 warnings beginning with 文风, and every scene reached unless gated on purpose.
Return under 100 words: scenes, characters, the last line of check-part, any joint you had to change.`, { ...WRITER, label: `write:${ID}:${f}`, phase: 'Write' }),
    (r, f) => agent(`${CONTEXT}
YOUR JOB: you are the punch-up editor of ${DIR}/${f}, which another writer has just finished. You were hired because you are merciless and because you write better than he does. Read DRAMA_STANDARD.md twice and the two sample scenes in ${G}/docs/DRAMA_SAMPLES.md, then ${DIR}/PLAIN.md, ${DIR}/ROUTES.md and ${DIR}/${table(f)}, then the file from top to bottom the way a player goes through it on a phone.
1. Score every scene on the seven lines of section 9 of the standard. "Nothing wrong with it" is a 5.
2. Rewrite every scene with any line below 7 or an average below 8, and in any case the weakest third of the file. Rewriting means a new way through the scene: a harder opening, a person who wants something now, a reversal the player did not see coming, a line worth a screenshot, choices that cost blood, a last sentence that forces the thumb down.
3. Clarity comes first: section 五之二 of the standard. Every cryptic line, vague pronoun, unexplained object, half-said hint and wise-sounding sentence is replaced by the plain fact or cut. Everywhere: cut procedure, polite agreement, neutral detail, small gestures standing in for feeling, narrators who explain. Make voices different enough to recognise without the name. Vary rhythm. No AI phrasing, no pile of big adjectives.
4. Check that threads pay off: people saved, spared or cheated earlier come back where the tables say so, and origins, classes, companions and gods have their moments.
Keep ids, exits, gates and flags. Keep the length rule (scenes x 1000 characters, node ${W}/hz.mjs).
Finish with check-part --runs=40: 0 errors, 0 problems, 0 warnings beginning with 文风. If the writer's file is missing scenes or broken, repair it first.
Return under 80 words: average score before, scenes rewritten, characters, the last line of check-part.
Writer's note: ${cut(r, 400)}`, { ...PUNCH, label: `punch:${ID}:${f}`, phase: 'Write' }).then(e => ({ file: f, punch: cut(e, 260) })))
  return { id: ID, group: args.group, out: out.map((o, i) => o || { file: files[i], failed: true }) }
}

// The finish stage: integration, then the three routes, the opening and the endings at the same time, then the gate.
const COLD = { type: 'object', properties: { average: { type: 'number' }, weak: { type: 'array', items: { type: 'object', properties: { scene: { type: 'string' }, why: { type: 'string' }, idea: { type: 'string' } }, required: ['scene', 'why', 'idea'] } }, best: { type: 'array', items: { type: 'string' } }, unclear: { type: 'array', items: { type: 'string' } } }, required: ['average', 'weak', 'best', 'unclear'] }
const PARTS = [
  'the prologue of EVERY origin and act 1',
  'one prologue, act 1 quickly, and then with full attention route 1: act 2, act 3, the finale, the normal ending, the rw line and the gd line',
  'one prologue, act 1 quickly, and then with full attention route 2: act 2, act 3, the finale, the normal ending, the rw line and the gd line',
  'one prologue, act 1 quickly, and then with full attention route 3: act 2, act 3, the finale, the normal ending, the rw line and the gd line',
]
const FILES_OF = (n) => n ? `act2_r${n}.js, act3_r${n}.js and rewrite_r${n}.js` : 'prologues_a.js, prologues_b.js, act1_a.js and act1_b.js'
const coldRead = (n, round) => agent(`You have never seen this game. Read ${G}/docs/DRAMA_STANDARD.md and the sample scenes in ${G}/docs/DRAMA_SAMPLES.md, then make reading drafts ("cd ${G} && node tools/wf/render.mjs ${ID} ${W}/cold_${ID}_${n}_${round}") and read the way a stranger does who has just installed it on his phone: ${PARTS[n]}. Edit nothing. Score by section 9 of the standard, against its samples, with no kindness: the owner has rejected this team twice for blandness, hates riddles, and will read every line. Treat every passage you had to read twice, every riddle and every wise-sounding empty line as a failure of the scene.
Give the honest average of the scenes in ${FILES_OF(n)}. List the ${round > 1 ? 8 : 12} weakest scenes of those files by id, weakest first, each with the reason in one sentence and a concrete stronger idea in one or two sentences (Chinese). List the 3 best scenes, and up to 8 sentences you could not understand at once, quoted, with their scene id.`, { effort: 'high', label: `cold${round}:${ID}:${n}`, phase: 'Read', schema: COLD })
const rescue = async (cold, n, round) => {
  if (!cold || !cold.weak || !cold.weak.length) return 0
  const half = Math.ceil(cold.weak.length / 2)
  const done = await parallel([cold.weak.slice(0, half), cold.weak.slice(half)].filter(x => x.length).map((list, i) => () => agent(`${CONTEXT}
YOUR JOB: a stranger read the finished campaign cold and named the weakest scenes of ${FILES_OF(n)}. Rewrite the ones listed below in place so that they become scenes people talk about. The reader's idea is a suggestion, find a better one if you can. Read DRAMA_STANDARD.md twice and the samples, then ${DIR}/PLAIN.md, and for each scene its entry in the SCENES tables and the scenes before and after it. Keep ids, exits, gates and flags. Other editors are working on other scenes of the campaign at the same time: targeted edits only, re-read a scene right before editing it.
${list.map(x => `- ${x.scene}: ${x.why} 建议：${x.idea}`).join('\n')}${i || !cold.unclear || !cold.unclear.length ? '' : `\nThe reader did not understand these sentences at once. Say each one plainly, wherever it stands:\n${cold.unclear.map(x => `- ${x}`).join('\n')}`}
Then check-part for every file you touched and validate, all clean. Return under 40 words.`, { ...WRITER, label: `rescue${round}${i ? 'b' : 'a'}:${ID}:${n}`, phase: 'Read' })))
  return done.filter(Boolean).length
}
const recapOf = (n) => agent(`${CONTEXT}
YOUR JOB: write the story-so-far lines (前情提要, see that section in ${G}/docs/CONTENT_GUIDE.md) for every scene of ${FILES_OF(n)} into ${DIR}/recap_${n}.js: export const RECAP = { <scene id>: '…', … };
The player opens this page when he comes back after a week or has lost the thread, and it is the owner's insurance against 看不懂. One line per scene: one plain sentence of 20 to 50 characters, second person, told as something that has already happened: who did what to whom, and what it led to. Example: 埃米尔骗你念了一句放水的口令，四百三十二个兵淹死在大太阳底下。
- Work from the FINAL text of the scenes ("cd ${G} && node tools/wf/render.mjs ${ID} ${W}/recap_${ID}_${n}"). The 大白话 lines in the SCENES table are an early draft and may be wrong by now.
- The line has to be true whatever the player chose. Where a choice changes what happened, use [{ if: 'flag.x', text: '…' }, { if: '!flag.x', text: '…' }] with flags the scene really sets.
- Nothing the player has not been told by the end of that scene. No teasing, no mood, no question, no 你得去…. Ending scenes: how it ended.
- Read your lines in a row as a stranger: they must make a story he could retell. If you cannot say in one sentence what happens in a scene, the scene itself is unclear: repair the scene with a small targeted edit first, then write its line.
Edit only recap_${n}.js (and unclear scenes of ${FILES_OF(n)}). Finish with validate: 0 errors, and no scene of your files without a line.
Return under 40 words: lines written, scenes repaired.`, { effort: 'high', label: `recap:${ID}:${n}`, phase: 'Read' })
// cold read, rescue of the weakest scenes, and a second round by another stranger when the first average is below 8
const polish = async (n) => {
  const one = await coldRead(n, 1)
  await rescue(one, n, 1)
  let two = null
  if (one && one.average < 8) {
    two = await coldRead(n, 2)
    await rescue(two, n, 2)
  }
  await recapOf(n)
  return { part: n, first: one && one.average, second: two && two.average, best: (two || one || {}).best }
}

// one route: the owner's read-through, then the stranger's cold read with rescues
const playRoute = async (n) => {
  const read = await agent(`${CONTEXT}
YOUR JOB: you are the owner playing route ${n} (route number ${n} of ${DIR}/ROUTES.md) from the first line to all three of its endings. Read ${DIR}/PLAIN.md first: the finished text must tell that story just as plainly. Make reading drafts ("cd ${G} && node tools/wf/render.mjs ${ID} ${W}/read_${ID}_${n}") and read in play order: the prologue of the origin that leans to this route, act 1, act 2, act 3, finale and normal ending, the rw line, the gd line. Then the other prologues for how those origins enter this route.
Fix DIRECTLY in the scene files with targeted edits. ${FILES_OF(n)} are yours alone. The prologues and act 1 belong to another editor who works on them at the same time: there, fix only what is wrong for this route (continuity, the options of this direction), re-read a scene right before you edit it, and never rewrite a whole file. Leave meta.js alone, another writer is writing the endings in it: tell him nothing, but report what an ending must not forget.
1. Where would you put the phone down, or stop and think 看不懂, 他在说什么? Name those places and rewrite them by the drama standard, section 五之二 included: plain speech, no riddles, and once per act two or three lines that say where things stand and what comes next.
2. Is this YOUR side's story to the end: is the player ever pushed to serve another side, talked out of his goal, robbed of a win by the next paragraph?
3. Continuity: people introduced twice or never, dead people speaking, secrets known too early, injuries and gifts forgotten, days and distances that do not add up, an aftermath that ignores how the fight went.
4. The nemesis: does he grow from meeting to meeting, and is the last meeting the best scene of the route? If not, make it so.
5. The dark night must hurt and the comeback must feel like repayment. The rw and gd endings must pass the six tests of REWRITE_HISTORY.md.
6. Repetition across files: the same gesture, the same joke, the same kind of last line, the same sentence rhythm. Vary them.
After editing: check-part for every file you touched and validate, all clean.
Return under 200 words: your ten most important fixes, one line each, and what still falls short.`, { effort: 'high', label: `read:${ID}:r${n}`, phase: 'Read' })
  const polished = await polish(n)
  return { route: n, read: cut(read, 700), polished }
}

if (STAGE === 'finish') {
  phase('Finish')
  const finish = await agent(`${CONTEXT}
YOUR JOB: you are the integrator. Thirteen files were written separately and nobody has run the whole campaign. Work from tool output and open only what a problem points at. Do not tame the prose.
1. validate: fix every error and every warning beginning with 文风. Sync plan.json if writers added scenes.
2. autoplay --runs=600: fix every problem (crash, soft-lock, loop, fight without a way forward, scene never reached that is not gated on purpose).
3. Reachability: for every origin and every route show with tools/reach.mjs that the commit works and that the normal, rw and gd endings are reachable, plus the crossing and the fallback. Fix the chain where it breaks. reqText must say what is missing.
4. Seams between files (plan.json entry), and the chapters in meta.js: every jump lands in a playable state.
5. Fights: "cd ${G} && node ${W}/foes.mjs ${ID}". A level-1 hero alone faces one light enemy. Bosses are hard but winnable, autoplay's share of lost fights stays between 5 and 18 percent.
6. "node ${W}/effect_order.mjs ${DIR}": fix real contradictions between text and effects.
7. Story so far: create ${DIR}/recap_0.js, recap_1.js, recap_2.js and recap_3.js, each "export const RECAP = {};", and in index.js import the four and add "recap: { ...R0, ...R1, ...R2, ...R3 }" to the default export. Other editors fill them later, the warning about scenes without a line is expected until then.
Finish with validate 0 errors and autoplay --runs=600 0 problems, every scene and ending reached.
Return under 150 words: final lines of both tools, what you fixed, open issues.`, { effort: 'high', label: `finish:${ID}`, phase: 'Finish' })

  phase('Read')
  const endings = () => agent(`${CONTEXT}
YOUR JOB: write what the player reads last. In ${DIR}/meta.js write the text of every ending (4 to 6 short paragraphs, the first paragraph of every rw and gd ending says plainly how history changed, one paragraph per origin that settles his private matter) and the epilogues: at least 4 exclusive cards for each rw and gd ending, 2 or more for each normal ending and the fallback, cards for every companion by fate, for the nemeses by fate, for origins, for crossing sides, for people saved or betrayed along the way. First read the reading drafts of all finales, rw and gd lines so that the cards keep every promise the scenes made. These are the last words of a story somebody stayed up for: concrete people years later, a few that hurt, a few that make him grin, no summing up, no lesson, no verdict on the chosen side. Conditions must validate. Edit only meta.js. Then validate and autoplay --runs=60.
Return under 60 words: endings and cards written.`, { effort: 'high', label: `endings:${ID}`, phase: 'Read' })
  const [ends, opening, r1, r2, r3] = await parallel([endings, () => polish(0), () => playRoute(1), () => playRoute(2), () => playRoute(3)])

  phase('Gate')
  const gate = await agent(`${CONTEXT}
YOUR JOB: final gate and shipping. Do not rewrite prose, fix only mechanical failures. If something substantial fails, stop and report without shipping.
1. "cd ${G} && node tools/validate.mjs ${ID}" (0 errors, no scene without a recap line); "node tools/autoplay.mjs ${ID} --runs=600" (0 problems, every scene and every ending reached, note the share of lost fights); "node ${W}/lint5.mjs js/data/scenarios/${ID}/*.js" (0 hard style hits); "node ${W}/hz.mjs" per part file (total scenes and characters).
2. Browser: serve ${G} with "python3 -m http.server ${8800 + CARD} --bind 127.0.0.1" in the background and keep its process id. Run "node tools/e2e-smoke.mjs http://127.0.0.1:${8800 + CARD}/ ${W}/e2e_${ID} ${CARD} 40". If a label in that script no longer matches the page, run a corrected temporary copy named tools/_e2e_${ID}.mjs and delete it afterwards. Look at two of the phone screenshots yourself: text readable, nothing cut off, the right campaign. Stop your server by its process id.
3. Write ${G}/docs/design/${ID}/integration.md from scratch: plain modern Chinese, no semicolons, no AI model names, under 60 lines: the hook, the secret, the three routes and ten endings in a table, the numbers from step 1, known leftovers.
4. Ship: "bash ${W}/ship.sh ${ID}". It copies the campaign into the main checkout, updates the campaign picker from card.json, validates, commits and pushes. Report its output.
Return under 120 words: each check and its result, scenes, characters, the commit hash, open issues.`, { effort: 'medium', label: `gate:${ID}`, phase: 'Gate' })
  return { id: ID, finish: cut(finish, 500), endings: cut(ends, 200), opening, routes: [r1, r2, r3], gate: cut(gate, 900) }
}
return { error: 'unknown stage ' + STAGE }
