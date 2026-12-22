export const meta = {
  name: 'campaign-coherence',
  description: 'Second round for one campaign: the story remembers what the player did, on every way through it. Owners per route check changed sides, early god endings and old choices, five new games are read, repaired and checked',
  phases: [
    { title: 'Remember', detail: 'one owner per part follows every choice with consequences and every way into the part' },
    { title: 'Play', detail: 'five new whole playthroughs, one reader each' },
    { title: 'Repair', detail: 'one editor per part of the campaign' },
    { title: 'Check', detail: 'every changed passage read again, tests' },
  ],
}
const W = '/tmp/claude-0/-home-user-https-geraltzrk-github-io-/0ae42f4c-18a4-5527-aaa7-3ab22a420127/scratchpad'
const G = `${W}/wtx/dnd`
// title, route letters, origins, endings of route 1, 2, 3: [history books, mortal rewrite, god]
const GAMES = {
  s1022: ['无冕之年', 'sct', ['dameria', 'lorent', 'ebonmarck', 'ibevar', 'wex'], [['homebound', 'meltdown', 'all_awake'], ['cold_march', 'fifty_fourth', 'so_be_it'], ['high_hopes', 'early_empire', 'your_nod']]],
  s1082: ['日尽之城', 'ksh', ['legion', 'xia', 'river'], [['thirty_one', 'own_name', 'no_sunset'], ['my_gate', 'stop_at_sea', 'walking_wall'], ['evening_sea', 'enough', 'real_dark']]],
  s1127: ['余日', 'kbh', ['gate', 'court', 'river'], [['second_death', 'sunrise', 'nineteenth'], ['phoenix_falls', 'counter_march', 'phoenix_flown'], ['two_gates', 'one_banner', 'war_unarrived']]],
  s1424: ['潮信', 'kml', ['march', 'gate', 'eye'], [['lonefort', 'gatefight', 'wallturn'], ['bridgebell', 'ringeach', 'allcomers'], ['emptyforge', 'birdsong', 'newword']]],
  s1444: ['送神', 'htc', ['corintar', 'sons', 'wex', 'grudge', 'tide'], [['elderlan', 'father_of_clans', 'chainbreaker'], ['north_citadel', 'castan_again', 'king_of_gods'], ['unclaimed', 'empty_chair', 'send_off']]],
  s1447: ['盟主', 'gpv', ['sect', 'sir', 'deserter'], [['duanyun', 'duandi', 'putuan'], ['kongshan', 'manjiang', 'huanqi'], ['heilang', 'guiju', 'shengling']]],
  s1551: ['同日之下', 'lhd', ['book', 'clerk', 'convert'], [['closed_eyes', 'all_peoples', 'high_noon'], ['till_dawn', 'who_ate_whom', 'unmasked'], ['never_woke', 'place_names', 'fall_in']]],
  s1563: ['裂冠', 'bcg', ['craft', 'chain', 'coast'], [['glove', 'own_hand', 'who_spoke'], ['half', 'one_for_all', 'still_enter'], ['closed_woods', 'snow_stopped', 'trees_home']]],
  s1687: ['八席', 'klh', ['wand', 'musket', 'court'], [['end_k', 'rw_k', 'gd_k'], ['end_l', 'rw_l', 'gd_l'], ['end_h', 'rw_h', 'gd_h']]],
  s1750: ['玫瑰航路', 'csw', ['company', 'estuary', 'tea'], [['director', 'shareholders', 'windwriter'], ['clothesline', 'wedding', 'clear_day'], ['black_sail', 'tenfold', 'fair_wind']]],
  s1751: ['庙心', 'krs', ['keeper', 'hunter', 'wuhyun'], [['twelve_years', 'his_turn', 'nine_stars'], ['the_ferry', 'river_returned', 'ten_thousand_doors'], ['chatzin_1783', 'article_ten', 'hand_over_keys']]],
  s1820: ['泪尽', 'dyt', ['anbennar', 'lorent', 'concord', 'unowned', 'karshyr'], [['end_d', 'rw_d_end', 'gd_d_end'], ['end_y', 'rw_y_end', 'gd_y_end'], ['end_t', 'rw_t_end', 'gd_t_end']]],
}
const ID = args.id, BASE = args.base, ROUND = args.round || 2
const [TITLE, LETTERS, ORIGINS, ENDS] = GAMES[ID]
const DIR = `${G}/js/data/scenarios/${ID}`
const o = (i) => ORIGINS[i % ORIGINS.length]
// Games nobody has read yet: other pairs of origin and route than in the round before, with and without a change of sides, a god who ends it in act 2
const GAMESETS = {
  2: [
    { key: 'F', route: 3, origin: o(1), ending: ENDS[2][0], flags: '--cross=no' },
    { key: 'G', route: 3, origin: o(3), ending: ENDS[2][1], flags: '--cross=yes' },
    { key: 'H', route: 1, origin: o(4), ending: ENDS[0][2], flags: '--god --jump=2' },
    { key: 'I', route: 2, origin: o(2), ending: ENDS[1][0], flags: '--cross=yes' },
    { key: 'J', route: 1, origin: o(1), ending: ENDS[0][1], flags: '--cross=no' },
  ],
  3: [
    { key: 'K', route: 1, origin: o(2), ending: ENDS[0][0], flags: '--cross=yes' },
    { key: 'L', route: 2, origin: o(0), ending: ENDS[1][1], flags: '--cross=yes' },
    { key: 'M', route: 3, origin: o(4), ending: ENDS[2][2], flags: '--god --early' },
    { key: 'N', route: 2, origin: o(1), ending: ENDS[1][0], flags: '--cross=no' },
    { key: 'O', route: 3, origin: o(3), ending: ENDS[2][1], flags: '--cross=no' },
  ],
}
const RUNS = [...GAMESETS[ROUND], ...(args.extra || [])].map((r) => ({ ...r, file: `${W}/tr/${ID}/${r.key}.txt`, cmd: `node tools/transcript.mjs ${ID} --origin=${r.origin} --ending=${r.ending} ${r.flags} --start=${ROUND * 300} --out=${W}/tr/${ID}/${r.key}.txt` }))

const FINDING = { type: 'object', properties: {
  scene: { type: 'string', description: 'scene id from the 〔…〕 after the scene title, or the ending or card title' },
  kind: { type: 'string', enum: ['看不懂', '矛盾', '接不上', '被牵着走', '谜语或说教', '重复', '乏味', '错字病句', '数值或提示'] },
  quote: { type: 'string', description: 'the exact words from the record, 10 to 60 characters' },
  problem: { type: 'string', description: 'one or two plain sentences; for a contradiction name both scenes and quote both sides' },
  fix: { type: 'string', description: 'what it should say or what should happen instead, in Chinese' },
  weight: { type: 'number', description: '3 = breaks the story, 2 = a player notices, 1 = polish' } }, required: ['scene', 'kind', 'quote', 'problem', 'fix', 'weight'] }
const REPORT = { type: 'object', properties: {
  retold: { type: 'string', description: 'the story you played, retold to a friend in 8 to 14 short plain Chinese sentences: who, what, why, how it ended' },
  acts: { type: 'array', items: { type: 'object', properties: { act: { type: 'string' }, score: { type: 'number' }, why: { type: 'string' } }, required: ['act', 'score', 'why'] } },
  findings: { type: 'array', items: FINDING },
  dull: { type: 'array', items: { type: 'object', properties: { scene: { type: 'string' }, why: { type: 'string' }, instead: { type: 'string' } }, required: ['scene', 'why', 'instead'] } },
  best: { type: 'array', items: { type: 'string' } } }, required: ['retold', 'acts', 'findings', 'dull', 'best'] }

const CONTEXT = `
PROJECT. A Chinese-language tabletop-style narrative RPG for the browser, played mostly on a phone; campaigns are plain JS data modules without functions. Your checkout is ${G}. Use absolute paths and start every shell command with "cd ${G} &&". Other agents work on other campaigns in the same checkout: touch only ${DIR}, never run git commands that change anything, and never run a validator without the campaign id.
Campaign "${ID}" 《${TITLE}》 lives in ${DIR}: prologues_a.js, prologues_b.js, act1_a.js, act1_b.js, then per route n (letters ${LETTERS.split('').join(', ')}): act2_rn.js, act3_rn.js, rewrite_rn.js (the mortal rewrite line rw_* and the god line gd_*); meta.js (origins, factions, companions, endings and their after-story cards), recap_0.js to recap_3.js (one line per scene for the 前情 page). It is finished and online. The owner wants gripping events in plain speech: "剧情太平淡" and "不要那种复杂的ai谜语人写法" are the two verdicts to avoid.
READ FIRST: ${G}/docs/DRAMA_STANDARD.md (binding, section 五之二 above all), ${G}/docs/CONTENT_GUIDE.md (scene format, conditions, effects), the banned words and punctuation rules of ${G}/docs/STYLE_GUIDE.md, ${DIR}/PLAIN.md and ${DIR}/ROUTES.md (what the story is).
Tools: node ${W}/flagmap.mjs ${G} ${ID} [part of a name] (every flag, which option sets it, which scenes read it) ; node ${W}/who_leads.mjs ${G} ${ID} <scene> (which options lead to a scene) ; node ${W}/crossings.mjs ${G} ${ID} (every option that changes sides) ; node ${W}/strangers.mjs ${G} ${ID} [route letter] (people named in a route whom a player who changed sides, or a god who comes straight from act 1, has never heard of) ; node ${W}/godbody.mjs ${G} ${ID} [start of a scene id] (lines a god reads in which his body is hurt, tied, drugged or beaten; a rough search, many hits are harmless) ; node ${W}/dates.mjs ${G} ${ID} [start of a scene id] (date and place in the page header of each scene next to the words for time and age in its text) ; node tools/transcript.mjs ${ID} --origin=<id> --ending=<id> [--god [--early | --jump=2]] [--cross=yes|no] [--start=<n>] --out=<file under ${W}/tr/${ID}/> (one whole game as the player sees it) ; node tools/validate.mjs ${ID} ; node tools/check-part.mjs ${ID} <file>.js --runs=40 ; node tools/autoplay.mjs ${ID} --runs=200 ; node ${W}/lint5.mjs <files> (style) ; node tools/reach.mjs (see its header).
NEW IN THE PAGE since yesterday: a player who stays in a scene (option without goto, or goto back to the same scene) reads the answer and the remaining options on ONE page, and paragraphs he has already read are folded away, also when he comes back to a scene soon. So nothing is replayed any more, a paragraph that must appear after an option needs { if: 'flag.x' }, and it follows directly on the answer. A god never loses a fight, not even one the clock ends.
Text conditions: { if: 'flag.x', text: '…' } paragraphs, {?flag.x:a|b} inside a sentence (does not nest), visited.<scene id>, is.god, is.f, origin and party tests, see CONTENT_GUIDE.md.

THE BODY OF A GOD, the same in all campaigns. The title page promises him: 你不会老死或受伤. So for is.god no mortal weapon draws blood (the blade stops at the skin, bends or breaks), poison, drugs, water, fire and cold do nothing to him, nobody knocks him out, paralyses him or beats him in a fight (the engine lets him win every fight), and he is only tied or carried where he lets them. He can feel grief, anger and fear for others: the danger is for the people around him. Section 10 of CONTENT_GUIDE.md stands: when a god acts he wins, and the win counts. If this campaign has one thing that can hurt even a god, it is named plainly once, early, and stays the same.
`
const MEMORY = `
THE FAULT TO HUNT. Whole games were read in playing order. The scenes are strong, but the story forgets or misremembers what this player did: someone he drowned walks in alive, someone he saved is mourned, a thing he told a person is news to her two acts later, a fight he won is remembered as lost, a vow he made is never heard of again. Each one kills the belief in the game.
HOW TO REPAIR, in this order of preference:
1. Pay it off: remember it with one short concrete line for each outcome ({ if, text } or {?…:…|…}). A remembered deed is the best reward a player can get. If the option sets no flag yet, add one (effects 'flag x', and declare it in plan.json like the others).
2. Make the general sentence true for everybody, when the matter is small.
3. Cut the sentence.
The earlier event wins over the later mention. Keep ids, exits, gates and flags working. Do not blow scenes up: a variant replaces a line, it does not add three. New text follows DRAMA_STANDARD.md: short plain sentences, events, no semicolons, no riddles, no lecture. Check the recap line of every scene you change.${args.open ? '\nSTILL OPEN from the round before (repair what falls into your files): ' + args.open : ''}`

phase('Remember')
const route = (n) => {
  const L = LETTERS[n - 1], others = LETTERS.split('').filter((x) => x !== L)
  return agent(`${CONTEXT}${MEMORY}
YOU OWN route ${n} (letter ${L}): act3_r${n}.js, rewrite_r${n}.js, in meta.js the endings and cards of this route, and in act2_r${n}.js whatever the points below need. Three others work on the other files at this moment: never edit theirs.
Go through your scenes from the first of act 3 to the last ending card, once for each kind of player who can stand there, and make every sentence true for him:
A. He played this route from the start. List first, from the prologues, act 1 and act2_r${n}.js, every option whose outcome is a FACT somebody would remember: who died, was saved, was let go, was told a secret, was humiliated, kissed, robbed; what was burnt, given, sworn, written; who won a duel and how. Then check every later mention in your files against each outcome. The flags that flagmap marks with NOWHERE are deeds nobody ever remembers: let the ones worth it pay off in one line of your route.
B. He CHANGED SIDES at the end of act 2 (flag.crossed; which side he came from: flags or visited.a2${others[0]}_01 and visited.a2${others[1]}_01). He never lived through act2_r${n}.js. Whatever your scenes take from it (people he has not met, wounds he does not have, promises he never made, a hideout he does not know) needs one line of introduction or another wording for him. strangers.mjs lists the names: go through that list completely. What he did in the act 2 that he DID play must not be contradicted: enemies he made there, friends who came along, people who died there. The people he left behind and the ones he joins must say something about it. Read act2_r${LETTERS.indexOf(others[0]) + 1}.js and act2_r${LETTERS.indexOf(others[1]) + 1}.js for that.
C. He is a god who ends the story early: into the gd_${L}_ line from act 1, from act 2, from act 3 or the finale (who_leads shows the doors). Coming from act 1 he knows nobody from acts 2 and 3 (strangers.mjs has this list too): introduce in half a sentence whoever appears, and let the endings and cards not speak of what never happened. Also check places and times of day from one gd scene to the next, and go through godbody.mjs for all scenes of your route: a god who plays every act gets another wording wherever the scene hurts, ties, drugs or beats him.
D. Each mystery act 1 plants for this route (who was meant in the letter, who burnt the house) is answered aloud on this route on every way through, and each vow or nemesis gets its last scene. Where the text blames the hero for a deed, it was his own choice on every way through: if the story made him do it, give him the option or take the blame out.
E. The page itself: date and place in the header (fields date and loc) have to fit the text, also inside the rw_ and gd_ lines, where many scenes still carry the header of the scene before although a night, three days or a year have passed: go through dates.mjs for your route and set date and loc. People grow older when years pass. Notices (someone joins, an item, a quest done, a track changes) must not come before the event: move such effects from 'first' to the option or the later scene where it happens, and a track that jumps by 3 or more needs a sentence in the text that says why.
Print two games of your own with the transcript tool (one with --cross=yes, one with --god --early), read them completely, repair what you find.
Finish: check-part for every file you touched, validate ${ID} (0 errors, no scene without a recap line), lint5 on your files (0 hard hits).
Return under 200 words: what you repaired under A to E (numbers and the three most important), and what must be repaired in a file that is not yours (scene, quote, fix).`, { effort: 'high', label: `route${n}:${ID}`, phase: 'Remember' })
}
const opening = () => agent(`${CONTEXT}${MEMORY}
YOU OWN prologues_a.js, prologues_b.js, act1_a.js and act1_b.js. Three others work on the route files at this moment: never edit theirs.
Go through every prologue and act 1 once for each kind of player and make every sentence true for him:
A. List every option in the prologues and act 1 whose outcome is a FACT somebody would remember (who died, was saved, was let go, learnt a secret, was humiliated; what was burnt, given, sworn; who won and how). Check every later mention inside your files against each outcome, and make sure that each such option sets a flag which later acts can read: add missing flags, and write the list of all of them with one plain Chinese line each into ${DIR}/FACTS.md (flag, what happened, where), because the route owners and later editors work from it.
B. The hero is a god from the first page (is.god): apply THE BODY OF A GOD to every fight, wound, cup of poison and rope of your files (go through godbody.mjs for p_ and a1_ completely), and write the rule in one line at the top of FACTS.md.
C. All origins are played into the same act 1: each mention of the hero's past, family, former masters and reputation has to fit all of them, or gets its variant.
D. The seven or so mysteries and vows act 1 plants: list them at the end of FACTS.md with the scene, so that every route can answer them. Say in the text plainly what the hero knows at the end of act 1 and what he wants to find out.
E. Days, hours, distances, ages and head counts from scene to scene (dates.mjs for p_ and a1_): the header (fields date and loc) has to fit the text. Notices (someone joins, an item, a quest done) must not come before the event: move such effects from 'first' to the option or the later scene where it happens.
Print three games of your own with the transcript tool (different origins, one with --god), read their prologue and act 1 completely, repair what you find.
Finish: check-part for every file you touched, validate ${ID} (0 errors, no scene without a recap line), lint5 on your files (0 hard hits).
Return under 200 words: what you repaired (numbers and the five most important), and what must be repaired in a route file (scene, quote, fix).`, { effort: 'high', label: `opening:${ID}`, phase: 'Remember' })
const owners = await parallel([opening, () => route(1), () => route(2), () => route(3)])
const handover = owners.map((t, i) => t && `${i ? `Route ${i}` : 'Prologues and act 1'}: ${t}`).filter(Boolean).join('\n\n')

phase('Play')
const readPrompt = (run) => `You ordered this game and have been disappointed by it twice. Tonight you play the campaign 《${TITLE}》 on your phone, from the first line to the ending. Do not open the game's source files, design documents or any other record: a player has none of them.
First print your game with this one command: cd ${G} && ${run.cmd}
Then read ${run.file} completely and in order, in several pieces. It holds exactly what stood on the screen: line 2 says who your hero is; 【scene title】 place and date 〔scene id〕, the paragraphs, 可选 = the options you were shown, ▶ = the one you took, the text that answered it, the dice result, the story lines inside fights, the small notices of the page, the ending and the after-story cards. The options were picked at random, so your hero may be brave in one scene and greedy in the next. The story still has to hold together, and every answer still has to fit the option that was taken.${/--god/.test(run.flags) ? '\nYou started this game as a god (an option of the title page).' : ''}${/early|jump/.test(run.flags) ? ' The god settles everything early, so later acts never happen: whatever the closing chapter mentions must have been told before, or it is a mistake.' : ''}${/cross=yes/.test(run.flags) ? '\nIn this game your hero changes sides at the end of act 2. From then on watch with special care whether people know him, blame him or thank him for what he really did, and whether strangers are introduced.' : ''}

Read like a player who wants to be gripped, and note while reading:
- 矛盾: it contradicts something that this record said earlier: who is dead or alive, who knows what, wounds, gifts, promises, numbers, dates, distances, who stands where, who holds what, how a fight ended. Check these with care, they are the most valuable finds: keep a list of facts while you read.
- 接不上: the answer does not fit the option you took, or the next scene ignores what you just did, or something you did is never remembered although it should be.
- 看不懂: you had to read it twice; a person, thing or place that nobody has explained yet in this record; a "he" or "it" that could be two people; you do not know what you are supposed to do now or why.
- 被牵着走: you chose a side or a deed and the story made you do the opposite, talked you out of it, or took the win away in the next paragraph.
- 谜语或说教, 重复, 乏味, 错字病句, 数值或提示 (notices, gold, dates or places of the page that do not match the text). After reading you may run "python3 -I ${W}/repeats.py ${run.file}": it lists phrases that come back in many scenes. Names and short reminders of who somebody is are fine, tics are not.
Quote exact words. Report real problems only, at most 35, the heaviest first. An honest short list is worth more than a padded one, and praise is worth nothing here except in "best" (the three scenes you would tell a friend about). In "dull" name up to three scenes of this game that were the least gripping, each with a concrete stronger event that could happen there instead. Score each act from 1 to 10 without kindness.`
const readGame = (run, again) => agent(readPrompt(run), { effort: 'high', label: `play${run.key}${again || ''}:${ID}`, phase: 'Play', schema: REPORT })
// a reader who hands in an empty sheet is replaced once
const reports = (await parallel(RUNS.map((run) => () => readGame(run)
  .then((r) => (r && r.acts.length ? r : readGame(run, '_2')))
  .then((r) => r && r.acts.length && { run, r })))).filter(Boolean)
const heavy = reports.reduce((n, x) => n + x.r.findings.filter((f) => f.weight >= 3).length, 0)
log(`${ID}: ${reports.length} games read, ${reports.reduce((n, x) => n + x.r.findings.length, 0)} findings, ${heavy} of them heavy`)

const partOf = (scene, run) => {
  const s = (String(scene || '').match(/(?:p_|a1|a2|a3|f_|rw_|gd_|end_)[a-z0-9_]*/) || [''])[0]
  if (/^(p_|a1)/.test(s)) return 0
  const m = s.match(/^(?:a2|a3|f_|rw_|gd_|end_)_?([a-z])/)
  if (m && LETTERS.includes(m[1])) return LETTERS.indexOf(m[1]) + 1
  return run.route
}
const jobs = [0, 1, 2, 3].map((n) => ({ n, list: [], dull: [] }))
for (const { run, r } of reports) {
  for (const f of r.findings) jobs[partOf(f.scene, run)].list.push({ ...f, run: run.key })
  for (const d of r.dull) jobs[partOf(d.scene, run)].dull.push({ ...d, run: run.key })
}
const PARTS = ['prologues_a.js, prologues_b.js, act1_a.js, act1_b.js', 'act2_r1.js, act3_r1.js, rewrite_r1.js', 'act2_r2.js, act3_r2.js, rewrite_r2.js', 'act2_r3.js, act3_r3.js, rewrite_r3.js']
phase('Repair')
const edits = await parallel(jobs.map((j) => () => agent(`${CONTEXT}${MEMORY}
YOUR JOB: ${reports.length} people each played one whole game and wrote down what tripped them. Repair everything of theirs that is real in YOUR files: ${PARTS[j.n]}${j.n ? ', and in meta.js only the endings and after-story cards of this route' : ''}. Three other editors repair the other parts at the same time: never edit their files. If a finding can only be repaired in a file that is not yours, say so in your report.
The records of the games, for looking up what the player saw before a place: ${RUNS.map((r) => `${r.key} = ${r.file}`).join(' ; ')}. ${DIR}/FACTS.md lists the choices the story has to remember and the flags for them.
1. Take the findings one by one. Look at the scene in the source and at the place in the record. Decide: real or not. A reader can be wrong. When something was explained in a branch he did not take, the reader of THIS branch still lacked it: make sure that every branch explains it. Do not "repair" what is right.
2. For each real one look for its brothers: the same wrong assumption elsewhere in your files, for other outcomes, other origins, a god, a player who changed sides.
3. 看不懂: say it plainly: name the person, the thing, the reason. Shorter is better than longer. 重复: change the later occurrences to something this person would do in this place.
4. 被牵着走: what the player chose happens, and what he won stays won. A passed check, a won fight or a sacrifice may cost something else, but the next paragraph never takes its fruit away, talks him out of it or makes the hero do the opposite. When a later scene needs the other outcome, let somebody else bring it about, and say why. A deed the story blames him for must have been his choice.
5. The dull scenes: give each at least one new concrete event, reversal or hard choice, in the space it has now.
Then check-part for every file you touched, validate ${ID} (0 errors, no scene without a recap line), lint5 on your files (0 hard hits).

FINDINGS (weight 3 = breaks the story, 2 = noticeable, 1 = polish)
${j.list.sort((a, b) => b.weight - a.weight).map((f, i) => `${i + 1}. [${f.weight}] ${f.scene} (game ${f.run}, ${f.kind}) 「${f.quote}」 ${f.problem} 建议：${f.fix}`).join('\n') || 'none'}

DULL SCENES
${j.dull.map((d) => `- ${d.scene} (game ${d.run}): ${d.why} 建议：${d.instead}`).join('\n') || 'none'}

HANDED OVER by the owners who worked before the games were played (do what falls into your files and is not done yet)
${handover}

Return under 200 words: number of findings repaired, the ones you rejected with the reason in a few words each, and what must be repaired in a file that is not yours (scene, quote, fix).`, { effort: 'high', label: `repair${j.n}:${ID}`, phase: 'Repair' }).then((t) => t && `Editor ${j.n} (${PARTS[j.n]}): ${t}`)))

phase('Check')
const check = await agent(`${CONTEXT}
YOUR JOB: four owners and then four editors have just worked on this campaign. You are the last reader before it goes online. "git -C ${W}/wtx diff ${BASE} -- dnd/js/data/scenarios/${ID}" shows every change since the last published version (read-only, long: write it to a file under ${W}/tr/${ID}/ and read all of it in pieces).
1. Read every changed passage in its scene and check: is it true for every branch that leads here, does it agree with the changes of the other editors, is it plain and alive, is the grammar right, is a condition or flag misspelt or never set (flagmap shows it), does a paragraph appear twice for some player?
2. Do what the editors could not do in files that were not theirs (see their reports).
3. Repair directly, with targeted edits. Do not rewrite what is good.
4. Run: validate ${ID} (0 errors, no scene without a recap line), autoplay ${ID} --runs=200 (0 problems, every scene and ending reached), lint5 on all files of the campaign (0 hard hits). Do not copy anything to the main checkout and do not ship: that is done elsewhere.
REPORTS OF THE EDITORS
${edits.filter(Boolean).join('\n\n') || 'none'}
Return under 200 words: the numbers of the three checks, what you repaired, what is still open.`, { effort: 'high', label: `check:${ID}`, phase: 'Check' })
return { id: ID, round: ROUND, heavy, scores: reports.map(({ run, r }) => `${run.key}: ${r.acts.map((a) => `${a.act} ${a.score}`).join(', ')}`), findings: jobs.map((j) => j.list.length), heavyList: reports.flatMap(({ run, r }) => r.findings.filter((f) => f.weight >= 3).map((f) => `${run.key} ${f.scene}: ${f.problem.slice(0, 140)}`)).slice(0, 40), best: reports.flatMap(({ r }) => r.best).slice(0, 15), owners: owners.filter(Boolean).map((t) => t.slice(0, 900)), edits: edits.filter(Boolean).map((t) => t.slice(0, 900)), check }
