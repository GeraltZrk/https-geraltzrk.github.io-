export const meta = {
  name: 'rewrite-history',
  description: 'Give one campaign a mortal route and a god route that overturn canon history, and rewrite its god options as decisive wins',
  phases: [
    { title: 'Plan', detail: 'lead designer writes the rewrite plan and prepares the skeleton' },
    { title: 'Write', detail: 'two route writers plus one editor per scene file' },
    { title: 'Integrate', detail: 'merge endings and epilogue cards, validate, prove the new endings reachable' },
    { title: 'Cold read', detail: 'first-time readers check clarity and that no victory is taken back', model: 'sonnet' },
    { title: 'Fix', detail: 'fix the valid findings and re-check' },
  ],
}
const G = '/home/user/https-geraltzrk.github.io-/dnd'
const S = '/tmp/claude-0/-home-user-https-geraltzrk-github-io-/0ae42f4c-18a4-5527-aaa7-3ab22a420127/scratchpad'
const ID = args.id
const YEAR = args.year
const TITLE = args.title
const DIVINE = args.divine
const STAGE = args.stage || 'all'
const GROUPS = args.groups
const DIR = `${G}/js/data/scenarios/${ID}`
const DD = `${G}/docs/design/${ID}`
const PLANF = `${DD}/rewrite.md`
const PLANJ = `${DD}/rewrite.json`
const DIRECTIVE = `${G}/docs/design/REWRITE_HISTORY.md`
const BR = 'claude/anbennar-dnd-simulator-cqjo5l'
const cut = (x, n) => (typeof x === 'string' ? x.slice(0, n) : x == null ? 'FAILED' : JSON.stringify(x).slice(0, n))
const save = (paths, msg) => `SAVE YOUR WORK when everything above is done (other people are committing to the same repository at the same time, so add only your own paths; if git reports an index lock or the push is rejected, wait ten seconds and try again; never use reset, checkout, stash, rebase or force): cd /home/user/https-geraltzrk.github.io- && git add ${paths} && git commit -q -m "${YEAR} rewrite: ${msg}

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JPUSACE9VeRmCeLqUaeHXT" ; git push -q origin ${BR}`

const COMMISSION = `PROJECT. A Chinese-language tabletop-style ("跑团") narrative RPG for the browser, set in the world of Anbennar, in ${G}. The player picks a campaign, an origin, a faction and a character, then plays a branching story told by a narrator, with d20 checks, turn-based fights, companions, reputations and world-state tracks. A cheat menu lets the player become a god (condition is.god: immortal, invincible, every check succeeds). There are six campaigns; each is a folder ${G}/js/data/scenarios/<id>/ (meta.js, codex.js, enemies.js, items.js, plan.json, index.js, the design bible BIBLE.md and the scene files).

THE COMMISSION. The owner has played the campaigns and wrote (translated from Chinese): "The plots of all six campaigns need changing. The protagonist's power to affect the world is far too small, and the endings are basically canon history. The options you get as a god in particular must read exactly like a power-fantasy web novel (爽文). God or not, there must be routes that truly guarantee history is completely rewritten — for example, in the Greentide campaign you single-handedly stop the Greentide invasion; in the Command campaign you stop the Command outright and Xianjie stays independent. Endings that completely change the course of history."
The binding answer to that is the directive ${DIRECTIVE}. It overrides every "canon floor" (史实底线) and every older god-line rule you may find in a bible or a design file. This job applies it to campaign ${ID} 《${TITLE}》 (${YEAR} AA).

The owner has also rejected this game's text three times for being unclear or "reading like an AI". The style guide ${G}/docs/STYLE_GUIDE.md (third edition) is binding for every Chinese sentence: clarity first (a scene's first two paragraphs say where we are, what is happening, who is in front of us and what is at stake; a proper noun gets half a sentence of explanation when it first appears), modern standard written Chinese with the feel of a good fantasy-novel translation, no storyteller dialect, no semicolons, no deadpan gimmicks, no stock phrases. The thrill of a power fantasy must come from what happens and from how people react, never from adjectives or web-novel clichés.`

// ---------- 1. plan ----------
const PLAN_PROMPT = `${COMMISSION}

YOUR JOB: you are the lead designer of the rewrite of ${ID}. Design the two history-rewriting routes and the overhaul of every god option, write the plan that the writers will work from, and prepare the code skeleton so that they can work in parallel.

READ, in this order:
1. ${DIRECTIVE} — all of it. Its section 8 gives the approved direction for this campaign: you may adjust details and aim higher, never lower.
2. ${G}/docs/STYLE_GUIDE.md and ${G}/docs/CONTENT_GUIDE.md — all of both (scene format, req / reqText, conditions, effects, fights, chapters, endings and epilogues; §10 is the new god line).
3. The campaign's design: ${args.design} (short). Then ${DIR}/BIBLE.md, sparingly: it is very large and partly out of date (the scene files are the truth for names and events). List its headings (grep -n '^## ') and read only the overview with the timeline, the companions, the main NPCs and the endings — at most about 40,000 characters of it in total; grep it for anything else.
4. ${DIR}/meta.js — all of it — and ${DIR}/plan.json.
5. Every god option as it stands: cd ${G} && node tools/list-god.mjs ${ID} (compact; add --full and a file name for detail).
6. The story as it plays: cd ${G} && node tools/outline.mjs ${ID} prints every scene in play order with its first line, and every option with its target, flags and track changes (about 100,000 characters; read all of it — it replaces reading the scene files). Then read in full only the scenes you need (grep the scene id in its file and read from that line): the scenes you intend to branch from or add an option to, the scenes in which the main antagonist appears, and the scenes that route to the endings. Do not read scene files from top to bottom.
7. Lore, so that the new history is specific and plausible: the dossiers in ${G}/docs/research/ and the wiki dump ${S}/wiki/pages/<Title>.wiki (grep it). Name real places and people, and decide what the map looks like ten and fifty years on.

LESSONS from the two campaigns already rewritten this way (s1424 and s1447; ${G}/docs/design/s1447/rewrite.md shows the plan format — look at its headings and one or two subsections, do not read it through, and write yours more tightly):
- Companions always join a fight, so a one-on-one duel must be played as options and checks; stage a fight only where the party fights together.
- A scene's first effects run on entry even when the player then takes the new entry option. If the scene you branch from records a great loss in its first effects, move those effects to the scene that follows, on the canon line only.
- Every canon-line epilogue card must be gated so that it does not appear after a rewrite ending (for example !flag.rw_line && !flag.gd_line, with the first scene of each route setting its flag), and the fixed last card needs a variant for the rewritten world.
- The reach tool can prove one particular entry: node tools/reach.mjs ${ID} <ending> --god --via=gd_01 --at=<entry scene>.

WHAT TO DESIGN
A. The mortal route (directive §3). Decide:
 - where it leaves the main line (scene id and the exact new option) and the threshold: two or three conditions built from tracks, flags and companions that already exist wherever possible. Check in the scene files where those flags are set and make sure every origin and every faction can meet the threshold. If the campaign lacks a suitable preparation, add at most three new preparation options to existing scenes in acts 1 and 2 (scene id, option text, effects). A god meets the threshold automatically (write the condition as "is.god || (…)").
 - a second, later entry if the story allows one.
 - 8 to 10 scenes rw_01 … rw_end: for each one its title, place and date, art key, who is present, what happens, the options and their consequences (flags, tracks, reputations, approvals, where they lead), checks, fights, which earlier flags are paid off and how, and what changes when a god walks this route. The decisive deed must be the player's own act in a scene they play, offered in at least three ways (for example by fighting, by a skill or a class, with a companion's help) that all succeed and differ in cost and flavour.
 - the new ending: id, title, subtitle, art, what its text must say; and at least four epilogue cards exclusive to it (title, one line of content, condition).
B. The god route (directive §4): the entry option in each act — place each one at the moment just before that act's great loss, so that a god is never made to watch a defeat he could have prevented (when the player declines, the god-only text of the following scenes should say that he held back by choice); 4 to 6 scenes gd_01 … gd_end, with variants for arriving early (the disaster prevented) and late (the disaster reversed) keyed on flags you name; the rewritten divine ending (it keeps the id "${DIVINE}"; new title, subtitle and text as needed); at least four is.god epilogue cards and one is.immortal card.
C. Every existing god option and god-only paragraph (from list-god): what it becomes under directive §5. An option that already is a clean win may stay with small changes. Every option whose outcome is taken back, taxed or soured must be redesigned: the new option text, the four beats in two or three lines, the effects (tracks move 2 to 4 steps; flags), and which later scenes in the same file need a variant so that the win stays won. A local win must not contradict the main line that follows it: scope it to something the later scenes can live with (these people saved, this enemy champion dead, this place held until everyone is out), and send the wins that would end the war to gd_01 instead.
D. The existing endings (directive §6): for each canon-line ending and epilogue card, list the sentences that say the protagonist changed nothing, and what they should say instead.
E. The meta entries, codex entries, foes and items the routes need, and the two chapters entries for the cheat menu's jump (title, note, scene, and effects that make the jump playable: level, companions, flags; the god route's note tells the player to ascend in the cheat menu first).

DELIVERABLE 1 — the plan, in Chinese, at ${PLANF}. It must be self-sufficient: the writers will read the plan and their own scenes, not the bible. Keep it dense, at most about 60,000 Chinese characters: outlines and exact data (ids, conditions, effects, numbers, names, what each scene must make happen), not finished prose — the writers write the prose. Write it to the file in pieces of at most about 5,000 characters per tool call (create the file with section 1, then append section by section), and never spend more than about four minutes on a single step: after five idle minutes everything you have read is dropped from the cache and has to be paid for again. Sections:
 1 改写目标（正史怎样，改写后怎样，几十年后的世界：地图、人、后人的叫法）
 2 凡人改写线（2.1 入口与门槛 · 2.2 筹备标记：每个标记在哪个场景的哪个选项设置 · 2.3 场景表 · 2.4 结局正文要点与后日谈卡片）
 3 神的改写线（3.1 各幕入口 · 3.2 场景表，含早到和晚到的变体 · 3.3 神格结局正文要点与后日谈卡片）
 4 逐文件修改单（每个场景文件一小节：${GROUPS.flat().join('、')}。每个 [神] 选项和神格段落怎么改。要加的入口选项，写出完整的 text、if、req、reqText、effects、goto。要加的筹备选项。哪些后续场景要加变体。finale.js 另写：删除原神格结局场景，原先通向它的选项改通向 gd_01，正史线结局场景里要改的句子）
 5 meta.js 修改单（新结局条目、endingScenes、flagNotes、chapters、正史线结局和卡片里要改的句子、要删掉的旧神格卡片）
 6 图鉴、敌人、物品（新条目的 id 和要点）
 7 人物口吻备忘（改写线里出场的每个人：立场、说话的分寸、一句示范台词。对手要写出他凭什么强）
 8 可达性走法（两个新结局各一条明确的走法：出身、阵营、关键选项）
 9 交接须知（两条线和各幕文件必须一致的事实：人名、地名、日期、兵力数字、标记名）
DELIVERABLE 2 — ${PLANJ}: { "mortalEnding": "<id>", "divineEnding": "${DIVINE}", "mortalEntries": ["<scene id>"], "godEntries": ["<scene id>"], "prepFlags": ["<flag>"], "premise": "<两三句中文，告诉没读过设定的读者：哪一年、在哪里、出了什么事、玩家是谁，以及两条改写线各自要做成什么>", "cast": "<一行中文，不超过 350 字：改写线里出场的人物，各用几个字说明是谁>", "reachMortal": "node tools/reach.mjs ${ID} <id> --mortal --via=rw_01 --want=<flags,comma separated> --up=<tracks> --down=<tracks>", "reachGod": "node tools/reach.mjs ${ID} ${DIVINE} --god --via=gd_01" }
DELIVERABLE 3 — the skeleton:
 a. ${DIR}/plan.json: add the parts "rewrite_mortal.js" and "rewrite_god.js" with their scene ids, add those ids to "scenes", add "entry" (["rw_01"] and ["gd_01"]) and "levels" for both, add every new flag to "flags"; remove the old divine ending scene's id from "scenes" and from its part.
 b. ${DIR}/rewrite_mortal.js and ${DIR}/rewrite_god.js: export const SCENES = { … } with a stub for each scene ({ id, title, text: ['（待写）'], next }, and ending: '<endingId>' on the two end scenes) so that the graph links.
 c. ${DIR}/index.js: import both files and spread them into scenes.
 d. ${DIR}/meta.js: add the new ending with title, subtitle, art and text ['（待写）']; point endingScenes at rw_end and gd_end; add flagNotes for every new flag; add the two chapters entries. Leave the final ending texts and the epilogue cards to the route writers.
 e. ${DIR}/enemies.js and ${DIR}/items.js: the new foes and items, with numbers right for their level.
 Do not edit the existing scene files: their editors will.
Verify and fix: cd ${G} && node tools/validate.mjs ${ID} loads with 0 errors (warnings about the stubs, and about the old divine ending scene until its editor removes it, are expected); node tools/check-part.mjs ${ID} rewrite_mortal.js and node tools/check-part.mjs ${ID} rewrite_god.js both run.
Before you finish, test the plan against directive §2 point by point, and against this question: would the owner, reading only the two ending texts and the two route outlines, say "yes, this time I really changed history, and it felt great"? Fix what fails.
${save(`dnd/docs/design/${ID} dnd/js/data/scenarios/${ID}`, 'plan and skeleton')}
Return a plain-text summary under 150 words: each route in one sentence, the threshold, the entries, and anything the writers must watch.`

if (STAGE !== 'build') {
  phase('Plan')
  const plan = await agent(PLAN_PROMPT, { label: `plan:${ID}`, phase: 'Plan', effort: 'high' })
  if (!plan) return { id: ID, failed: 'plan' }
  log(`${ID} plan done`)
  if (STAGE === 'plan') return { id: ID, plan: cut(plan, 1100) }
}

// ---------- 2. writers and editors ----------
const WCTX = `${COMMISSION}

READ FIRST, in this order:
1. ${DIRECTIVE} — all of it.
2. ${G}/docs/STYLE_GUIDE.md — all of it, including the examples.
3. The rewrite plan for this campaign, ${PLANF}, and ${PLANJ}. It is your brief (YOUR JOB below says which sections you need). Where it disagrees with an older design file, the plan wins.
4. ${G}/docs/CONTENT_GUIDE.md — the scene format: §2 scenes, §3 options and checks (req / reqText), §4 conditions, §5 effects, §6 fights, §10 the god line.
5. For exact keys grep ${DIR}/meta.js (tracks, reputations, companions, quests, flagNotes) and ${DIR}/plan.json. Foes are in ${DIR}/enemies.js and ${G}/js/data/enemies_core.js, items in ${DIR}/items.js, art keys in ${G}/docs/ART_GUIDE.md.
You do not need to read the bible (${DIR}/BIBLE.md is very large): grep it when you need a fact. Use only the proper-noun spellings already used in this campaign's scene files and in the plan.
THE STANDARD. Two campaigns have already been rewritten this way and approved. Before you write, read three of their scenes to see the standard (grep the scene id, read from that line), and do not copy their content: in ${G}/js/data/scenarios/s1424/rewrite_god.js the scenes gd_03 and gd_03b (a god's confrontation: set-up, an understated act, reactions, a counted gain), and in ${G}/js/data/scenarios/s1447/rewrite_mortal.js the scene rw_06 (a mortal's duel offered in many ways that all succeed).

WORK IN PIECES. Never write more than about 4,000 Chinese characters in one tool call: create a long file with its first two or three scenes and append the rest two or three scenes at a time; make edits one scene at a time. A single step that runs longer than about four minutes drops everything you have read from the cache, and it must then be paid for again.

AN EARLIER ATTEMPT MAY HAVE BEEN INTERRUPTED. Before you write, look at what your file or files already hold: scenes or edits left by an interrupted attempt are kept. Check them against the plan and these rules, fix what falls short, and carry on from where they stop; whatever the plan lists and the file lacks is yours to write. The same goes for the JSON file you are asked to write.`

const ROUTE_RULES = `
RULES
- These are the scenes the owner will read first. Each scene: 250 to 600 Chinese characters of narration in three to five paragraphs (a decisive scene may run longer; if one grows past 900 characters, split it into two scenes with a suffix letter), every paragraph under 200 characters, speech as { speaker, text } blocks without quotation marks, then the options.
- Directive §2 is the acceptance test. The antagonist's strength is shown by facts before he falls. Nothing takes the victory back, and nobody else does the deed for the protagonist.
- Options start with a verb and say what you do, to whom and why, in at most 40 characters. Every option does something (a track, a reputation, an approval, a flag, an item, hit points, or a different scene). An outcome's first sentence is the direct consequence.
- Companions who can be in the party each speak at least twice ({ if: 'party.<id>' }), from their own stance, with approval effects where they would care.
- Bookkeeping: chapter on the first scene, loc and date when they change, first effects for the level milestone, quest updates and codex unlocks the plan names. Use only flags listed in plan.json.
- JavaScript data only, no functions; single-quoted strings in a new file; never an ASCII quote inside a string (use “ ” in narration).`

const MORTAL = `${WCTX}

YOUR JOB: write the mortal route (plan §2): the file ${DIR}/rewrite_mortal.js, replacing every stub, plus its ending text and epilogue cards. Read the whole plan except the per-file change lists of §4, which you only need to skim for the entry options.
Before writing, read in the scene files (grep the scene id, then read from that line): the scene or scenes the route branches from, so that rw_01 picks up exactly where they leave off; and three or four scenes in which the companions and the antagonist speak, to match their voices.
${ROUTE_RULES}
- Directive §3 applies. The decisive deed is the player's own act, offered in at least three ways that all succeed. Every preparation flag in the plan is paid off as a visible force in the battle: { if: 'flag.x' } paragraphs, extra options, check mods with a short why.
- Checks fail forward and change only cost and detail. Fights: foes from the data files at the level plan.json gives for this part; a story fight has a lose outcome that still moves forward, or enough allies; win always has a goto.
- A god may walk this route too: at least three { if: 'is.god' } paragraphs or lines in which people react to that. No separate path.
- The end scene rw_end carries ending: '<the new ending id>'.
ALSO WRITE ${DD}/rw_mortal_meta.json: { "ending": { "id", "title", "subtitle", "art", "text": [ … ] }, "epilogues": [ … ] }. The ending text is three or four paragraphs and its first paragraph says outright how history changed; use { "if", "text" } variants where the plan asks. The epilogue cards are every card the plan lists for this ending (at least four), in exactly the shape of the cards in meta.js's epilogues array: open meta.js and study three existing cards, and how cards are conditioned on an ending, first. They describe the world ten and fifty years on: the map, who lived, what never happened, what people call the deed and the protagonist.
CHECK: cd ${G} && node tools/check-part.mjs ${ID} rewrite_mortal.js until it reports 0 errors, 0 problems and no warning that begins with 文风; and the JSON file must parse. Then reread your decisive scene and your ending text as the owner would, and rewrite whatever is flat, unclear or hedged.
${save(`dnd/js/data/scenarios/${ID}/rewrite_mortal.js dnd/docs/design/${ID}/rw_mortal_meta.json`, 'mortal route written')}
Return under 80 words: scene count, total characters, fights, checks, and the last summary line of check-part.`

const GOD = `${WCTX}

YOUR JOB: write the god route (plan §3): the file ${DIR}/rewrite_god.js, replacing every stub, plus the rewritten divine ending and its epilogue cards. Read the whole plan except the per-file change lists of §4, which you only need to skim for the entry options. This is the part of the commission the owner cares about most: "the options you get as a god must read exactly like a power-fantasy web novel".
Before writing, read in the scene files (grep the scene id, then read from that line): every scene that holds an entry to gd_01, so that gd_01 works whichever act the god comes from; and three or four scenes in which the companions and the antagonist speak, to match their voices.
${ROUTE_RULES}
- Directive §4 and §5 apply. The beats of every scene: the set-up (how strong the enemy is, how little anyone expects of one person), the act (a line or two, understated), the reactions (the enemy, your own side, the great man who talked big, a companion: one or two concrete lines each), the gain (concrete and counted). The scale grows from scene to scene. The god speaks plainly and little.
- Write the early-arrival and late-arrival variants the plan names with { if: 'flag.x' } paragraphs. Both are total victories.
- The god is invincible, so a fight is spectacle: prefer writing the confrontation as narration and options; if you do stage a fight, give it noAwe only where the plan says the foe is beyond awe.
- gd_01 must be enterable only by a god, but give it a fallback paragraph and exit in case godhood was removed mid-route, as the plan specifies.
- The end scene gd_end carries ending: '${DIVINE}'.
ALSO WRITE ${DD}/rw_god_meta.json: { "ending": { "id": "${DIVINE}", "title", "subtitle", "art", "divine": true, "text": [ … ] }, "epilogues": [ … ] }. The ending text is three or four paragraphs and its first paragraph says outright how history changed. The epilogue cards: at least four conditioned on is.god and one on is.immortal, as the plan lists them, in exactly the shape of the cards in meta.js's epilogues array (open meta.js and study three existing cards first). They describe the world ten and fifty years on, and how the world lives with a god who won.
CHECK: cd ${G} && node tools/check-part.mjs ${ID} rewrite_god.js until it reports 0 errors, 0 problems and no warning that begins with 文风; and the JSON file must parse. Then reread the whole route as the owner would. Wherever a victory is hedged, taxed or explained away, cut the hedge. Wherever it comes too cheaply to be felt, add the set-up and the reactions.
${save(`dnd/js/data/scenarios/${ID}/rewrite_god.js dnd/docs/design/${ID}/rw_god_meta.json`, 'god route written')}
Return under 80 words: scene count, total characters, and the last summary line of check-part.`

const editorPrompt = (files) => {
  const fin = files.includes('finale.js')
  return `${WCTX}

YOUR JOB: you are the editor of ${files.join(' and ')} in ${DIR}/. Of the plan, read in full sections 1, 7 and 9 and the subsection${files.length > 1 ? 's' : ''} of section 4 for your file${files.length > 1 ? 's' : ''} (find them with grep -n '^##' and read by line range); from sections 2 and 3 you only need the entry options, thresholds and flags that touch your file${files.length > 1 ? 's' : ''}. Apply the plan's §4 for your file${files.length > 1 ? 's' : ''}, and nothing else:
1. Rewrite every god option and god-only paragraph the way the plan and directive §5 say. List them with: cd ${G} && node tools/list-god.mjs ${ID} ${files.join(' ')} --full. For each option, read the whole scene and the scene it leads to, then rewrite the option text (verb first, at most 40 characters), the outcome (the four beats; a big moment gets two to four paragraphs), and the effects (tracks move 2 to 4 steps; the flags the plan names), and add { if: 'flag.x' } variants to the later scenes of your file so that the win stays won. God-only paragraphs and companion lines that take a win back, fret, or say the god's power changes nothing are rewritten in the new spirit; neutral reactions may stay.
2. Add the route entries the plan assigns to your file, exactly as specified (text, if, req, reqText, effects, goto): the [神] option that leads to gd_01, and the mortal entry that leads to rw_01.
3. Add the preparation options and flags the plan assigns to your file.${fin ? `
4. finale.js: delete the old divine ending scene, point the options that led to it at gd_01, and change the sentences the plan lists in the canon-line ending scenes (directive §6).` : ''}
Work scene by scene with grep and offset reads; you do not need to read a file from top to bottom. Do not restyle text you were not asked to touch, and keep scene ids, joints and all other options as they are. If the plan's instruction for a scene cannot work as written (a flag that does not exist, a scene that reads differently from what the plan assumed), do what serves the directive and say so in your report.
New text follows the style guide. JavaScript data only; keep the quoting style the file already uses (some campaigns' files are written as JSON with double-quoted keys and strings); never put an ASCII quote inside a string (use “ ” in narration).
CHECK, for each of your files: cd ${G} && node tools/check-part.mjs ${ID} <file> must report 0 errors, 0 problems and no warning beginning with 文风 in text you wrote.
${save(files.map((f) => `dnd/js/data/scenarios/${ID}/${f}`).join(' '), `god options and route entries in ${files.join(', ')}`)}
Return under 80 words: how many god options and paragraphs you rewrote, which entries and preparation options you added, any departure from the plan.`
}

phase('Write')
const jobs = [
  { label: 'mortal-route', prompt: MORTAL },
  { label: 'god-route', prompt: GOD },
  ...GROUPS.map((files) => ({ label: `edit:${files.join('+')}`, prompt: editorPrompt(files) })),
]
const written = await parallel(jobs.map((j) => async () => {
  let r = null
  try { r = await agent(j.prompt, { label: `${j.label}:${ID}`, phase: 'Write', effort: 'medium' }) } catch (e) { r = null }
  if (r == null) {
    try { r = await agent(j.prompt, { label: `${j.label}:${ID}:retry`, phase: 'Write', effort: 'medium' }) } catch (e) { r = null }
  }
  return `${j.label}: ${cut(r, 220)}`
}))
if (written.some((x) => x == null || /: FAILED$/.test(x))) {
  log(`${ID}: some writers failed, stopping before integration`)
  return { id: ID, failed: 'write', written }
}
log(`${ID} routes written and god options rewritten`)

// ---------- 3. integrate ----------
phase('Integrate')
const integrate = await agent(`${COMMISSION}

The rewrite of ${ID} has just been written by several people in parallel: ${DIR}/rewrite_mortal.js and ${DIR}/rewrite_god.js are new, and ${GROUPS.flat().join(', ')} were edited. The plan they worked from is ${PLANF} with ${PLANJ}. You are the integrator: make the whole campaign run, merge the endings, and prove the new endings can be reached. Work from tool output and open only what a problem points at; do not rewrite prose for taste. Formats: ${G}/docs/CONTENT_GUIDE.md. Any text you write follows ${G}/docs/STYLE_GUIDE.md and ${DIRECTIVE}.
DO, in order:
1. If a rewrite file still holds stub scenes (text '（待写）'), write them from the plan in the manner of the finished scenes around them.
2. Merge ${DD}/rw_mortal_meta.json and ${DD}/rw_god_meta.json into ${DIR}/meta.js: the new ending's entry replaces its placeholder, the divine ending "${DIVINE}" is replaced by the rewritten one (keep divine: true), the epilogue cards are added to the epilogues array (before the final fixed card if the array ends with one), and the old god cards the plan's §5 marks for deletion are removed. If one of the JSON files is missing, write that content yourself from the plan.
3. Apply the rest of the plan's §5 to meta.js (sentences to change in the canon-line endings and cards, chapters, flagNotes) and add the codex entries of §6 to ${DIR}/codex.js in the shape of the existing ones.
4. cd ${G} && node tools/validate.mjs ${ID}: fix every error and every warning that begins with 文风 (rewrite only that sentence).
5. node tools/autoplay.mjs ${ID} --runs=40: fix every problem (crash, soft-lock, loop, unwinnable fight). The old endings must still be reached.
6. Prove the new endings reachable with tools/reach.mjs (read its header for the options). Run the two commands in ${PLANJ} (reachMortal and reachGod, with --trace when you need to see the path). Required: the mortal ending is REACHED by a mortal through rw_01 from at least two different origins (--origin=<id>) and once from each scene in mortalEntries (--at=<entry scene>); the divine ending is REACHED by a god through gd_01 once for each entry scene in godEntries (--via=gd_01 --at=<entry scene>: with --at the walk takes the route only from that scene); and node tools/reach.mjs ${ID} ${DIVINE} --mortal --tries=300 reports NOT REACHED. If the mortal ending is not reached in 3000 tries, a flag chain is broken or the threshold is too hard for some origin: trace it and fix the chain; lower the threshold only as a last resort and record the change at the end of the plan under "## 10 整合说明".
7. The two new chapters entries in meta.js must work: find in ${G}/js/core how the cheat menu applies a chapter (grep for chapters), and with a small node script apply each of the two, random-walk from there (tools/lib-play.mjs shows how to drive the engine), and confirm the route's ending is reached with no problem.
8. mkdir -p ${S}/${ID}/render && node ${G}/tools/wf/render.mjs ${ID} ${S}/${ID}/render — it prints a style summary and writes a reading copy of each part. Fix every line it lists as a hard hit in the source (it names the scene and the word) and run it again until it prints "strings with hard hits 0". Then: node tools/list-god.mjs ${ID} --full > ${S}/${ID}/render/god_options.txt
9. Final: node tools/validate.mjs (all campaigns) 0 errors; node tools/autoplay.mjs ${ID} --runs=40 0 problems; node tools/test-core.mjs passes.
${save(`dnd/js/data/scenarios/${ID} dnd/docs/design/${ID}`, 'integrated, new endings reachable')}
Return a plain-text report under 170 words: the final validate and autoplay summary lines, the REACHED lines (origin and try number), what you fixed, anything you could not fix.`, { label: `integrate:${ID}`, phase: 'Integrate', effort: 'medium' })
if (!integrate) return { id: ID, failed: 'integrate', written }
log(`${ID} integrated`)

// ---------- 4. cold read + fix ----------
const FINDINGS = { type: 'object', properties: { findings: { type: 'array', items: { type: 'object', properties: { scene: { type: 'string' }, cat: { type: 'string' }, quote: { type: 'string' }, note: { type: 'string' } }, required: ['scene', 'cat', 'quote', 'note'] } } }, required: ['findings'] }
const READS = [
  { key: 'rewrite_mortal', zh: '凡人改写线：主角不靠神力，亲手改写历史的一条新路线', file: `${S}/${ID}/render/rewrite_mortal.txt`, src: [`${DIR}/rewrite_mortal.js`], route: true },
  { key: 'rewrite_god', zh: '神的改写线：主角成神以后，亲自去把这场大祸了结的一条新路线', file: `${S}/${ID}/render/rewrite_god.txt`, src: [`${DIR}/rewrite_god.js`], route: true },
  { key: 'god_options', zh: '全剧所有只有神才有的选项和段落', file: `${S}/${ID}/render/god_options.txt`, src: GROUPS.flat().map((f) => `${DIR}/${f}`), route: false },
]
const CATS = `A 看不懂：读完不知道谁对谁做了什么，或指代不明，或话只说一半让人猜。
B 没交代：一个场景的头两段读完，仍不知道在哪里、出了什么事、眼前是谁。或者某个专名第一次出现却毫无说明，影响理解。
C 选项不明：选项看不出要做什么、对谁、图什么。或者选项和它的结果对不上。
D 语言问题：不通顺，有语病，翻译腔，套话，网文腔，口语土话，半文半白，连着好几个过碎的短句，一逗到底的长句。
E 套路：拿记账、报数、“没说话”收尾抖机灵，没有意义的精确数字，同一句口头禅反复出现。
F 前后矛盾：称呼、名词、事实前后不一致。
G 泄气：胜利被打折、被收回，或者被写成“其实没什么用”。主角站在一边看，事情是别人替他做成的。
H 没分量：对手有多强还没写出来他就败了，或者一件大事一句话带过，在场的人没有反应。`
const readerPrompt = (r) => `你是一位中文读者，第一次玩这个奇幻文字冒险游戏，没读过任何设定。
先用 Read 读 ${PLANJ}：其中 premise 是故事背景，cast 是前面已经出场、交代过身份的人物（他们不算没交代）。
再用 Read 读这个文件：${r.file}
它是游戏里剧本《${TITLE}》的一部分：${r.zh}。${r.route ? `格式：“=== 场景id《标题》 地点 日期”是一个场景的开头。下面每行是一条文字，方括号里是类别：旁白、台词/条件段（后面跟说话人）、选项N、结果N、成功N、失败N、理由N（检定加减值的理由）等，N 相同的属于同一个选项。带“?条件”的只在该条件下出现，同一处的几条变体是互斥的，不算重复。is.god 表示玩家成了神。花括号里的东西是程序记号，不用管。` : `格式：“##### 文件名”是一个场景文件的开头，“=== 场景id《标题》”是一个场景。“[段落 if 条件]”是只有神才看得到的一段话。“[选项]”后面是一个 JSON 对象：text 是选项的文字，result、success、fail 是选了以后的结果，effects、goto、if 之类是程序用的，不用管。这些选项散在全剧各处，彼此不连着，所以不要挑“没交代”的毛病，只看每一条本身。`}

这部分文字的要求是：主角亲手改变大局，写得痛快，赢了就算数，同时要让第一次玩的人看得明白。
通读之后，只挑确实有问题的地方，分这几类：
${CATS}
不要挑个人风格偏好，不要重写全文。每条问题给出：场景 id、类别字母、原文里有问题的那几个字到十几个字（照抄，方便定位）、一句话说明。最多 25 条，最严重的排前面。没有问题就返回空列表。`
const fixerPrompt = (r, findings) => `你是一位资深的中文小说译者兼游戏文字编辑。一个中文奇幻文字冒险游戏的剧本《${TITLE}》（灰元 ${YEAR} 年）刚加了新内容：${r.zh}。一位没读过设定的读者通读以后提了下面这些问题，请你处理。

先读：
1. 文风规范：${G}/docs/STYLE_GUIDE.md（第三版，必须遵守）
2. 这次改写的总纲：${G}/docs/design/REWRITE_HISTORY.md（尤其第 2、5 节），以及本剧本的方案 ${PLANF}（需要时查）
3. 场景文件（JS 数据文件，格式见 ${G}/docs/CONTENT_GUIDE.md 第 2、3 节，只在需要时查）：${r.src.join('、')}。用 Grep 按场景 id 定位，不必通读。

读者的问题（JSON：scene 场景 id，cat 类别，quote 原文片段，note 说明）。类别：
${CATS}
${JSON.stringify(findings)}

逐条判断。成立的就在文件里改掉那一处（用 Edit）：把话说全、补半句交代、指明代词、理顺句子、把套路换成人物合乎情境的反应。G、H 两类成立的，可以改写那一段：删掉折扣，把对手的强、主角亲手做的事和旁人的反应补出来。不成立的跳过，比如读者要的信息同一场景前文其实已有，或者照改会违背方案。只改文字，不动场景 id、条件、效果、标记、跳转和数值，不改变情节走向。读者没提到的地方不用通改。
改完运行：cd ${G} && node tools/validate.mjs ${ID}，必须 0 errors，新写的文字没有以“文风”开头的 warning。
然后保存：cd /home/user/https-geraltzrk.github.io- && git add dnd/js/data/scenarios/${ID} && git commit -q -m "${YEAR} rewrite: reader fixes (${r.key})

Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JPUSACE9VeRmCeLqUaeHXT" ; git push -q origin ${BR}（遇到 index lock 或推送被拒就等十秒重试，不要用 reset、checkout、stash、rebase、force）。
最后只回复一行：成立并改掉几条，跳过几条。`

const qa = await pipeline(
  READS,
  async (r) => {
    const out = await agent(readerPrompt(r), { label: `read:${ID}:${r.key}`, phase: 'Cold read', model: 'sonnet', effort: 'low', schema: FINDINGS })
    return (out && out.findings) || []
  },
  async (findings, r) => {
    if (!findings.length) return `${r.key}: no findings`
    const out = await agent(fixerPrompt(r, findings), { label: `fix:${ID}:${r.key}`, phase: 'Fix', effort: 'medium' })
    return `${r.key}: ${findings.length} findings; ${cut(out, 60)}`
  },
)
return { id: ID, written, integrate: cut(integrate, 900), qa }
