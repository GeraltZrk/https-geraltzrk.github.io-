export const meta = {
  name: 'campaign-payoff',
  description: 'Third round for one campaign: the last third has to pay off. Two dramatists per route play out what is only reported, make changed sides, choices and wins count and give everybody a last scene, then eight new games are read, repaired and checked',
  phases: [
    { title: 'Payoff', detail: 'per route one dramatist on acts 2, 3 and the finale and one on the rewrite, the god line and the cards, one on the opening' },
    { title: 'Play', detail: 'eight new whole playthroughs, one reader each' },
    { title: 'Repair', detail: 'one editor per part of the campaign' },
    { title: 'Check', detail: 'every changed passage read again per part, tests' },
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
const ID = args.id, BASE = args.base, ROUND = args.round || 3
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
    { key: 'M', route: 3, origin: o(4), ending: ENDS[2][2], flags: ID === 's1551' ? '--god --jump=2' : '--god --early' },
    { key: 'N', route: 2, origin: o(1), ending: ENDS[1][0], flags: '--cross=no' },
    { key: 'O', route: 3, origin: o(3), ending: ENDS[2][1], flags: '--cross=no' },
    { key: 'P', route: 1, origin: o(0), ending: ENDS[0][1], flags: '--cross=no' },
    { key: 'Q', route: 2, origin: o(2), ending: ENDS[1][2], flags: '--god' },
    { key: 'R', route: 3, origin: o(0), ending: ENDS[2][0], flags: '--cross=yes' },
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
READ FIRST: ${G}/docs/DRAMA_STANDARD.md (binding, section 五之二 above all; ${G}/docs/DRAMA_SAMPLES.md shows how such a scene reads), ${G}/docs/CONTENT_GUIDE.md (scene format, conditions, effects), the banned words and punctuation rules of ${G}/docs/STYLE_GUIDE.md, ${DIR}/PLAIN.md and ${DIR}/ROUTES.md (what the story is).
Tools: node ${W}/flagmap.mjs ${G} ${ID} [part of a name] (every flag, which option sets it, which scenes read it) ; node ${W}/who_leads.mjs ${G} ${ID} <scene> (which options lead to a scene) ; node ${W}/crossings.mjs ${G} ${ID} (every option that changes sides) ; node ${W}/strangers.mjs ${G} ${ID} [route letter] (people named in a route whom a player who changed sides, or a god who comes straight from act 1, has never heard of) ; node ${W}/godbody.mjs ${G} ${ID} [start of a scene id] (lines a god reads in which his body is hurt, tied, drugged or beaten; a rough search, many hits are harmless) ; node ${W}/dates.mjs ${G} ${ID} [start of a scene id] (date and place in the page header of each scene next to the words for time and age in its text) ; node tools/transcript.mjs ${ID} --origin=<id> --ending=<id> [--god [--early | --jump=2]] [--cross=yes|no] [--start=<n>] --out=<file under ${W}/tr/${ID}/> (one whole game as the player sees it) ; node tools/validate.mjs ${ID} ; node tools/check-part.mjs ${ID} <file>.js --runs=40 ; node tools/autoplay.mjs ${ID} --runs=200 ; node ${W}/lint5.mjs <files> (style) ; node tools/reach.mjs (see its header).
NEW IN THE PAGE since yesterday: a player who stays in a scene (option without goto, or goto back to the same scene) reads the answer and the remaining options on ONE page, and paragraphs he has already read are folded away, also when he comes back to a scene soon. So nothing is replayed any more, a paragraph that must appear after an option needs { if: 'flag.x' }, and it follows directly on the answer. A god never loses a fight, not even one the clock ends.
Text conditions: { if: 'flag.x', text: '…' } paragraphs, {?flag.x:a|b} inside a sentence (one level of nesting works, names and {ta} inside it too), visited.<scene id>, is.god, is.f, origin and party tests, see CONTENT_GUIDE.md.

THE BODY OF A GOD, the same in all campaigns. The title page promises him: 你不会老死或受伤. So for is.god no mortal weapon draws blood (the blade stops at the skin, bends or breaks), poison, drugs, water, fire and cold do nothing to him, nobody knocks him out, paralyses him or beats him in a fight (the engine lets him win every fight), and he is only tied or carried where he lets them. He can feel grief, anger and fear for others: the danger is for the people around him. Section 10 of CONTENT_GUIDE.md stands: when a god acts he wins, and the win counts. If this campaign has one thing that can hurt even a god, it is named plainly once, early, and stays the same.
`
const MEMORY = `
THE FAULT TO HUNT. Whole games were read in playing order. The scenes are strong, but the story forgets or misremembers what this player did: someone he drowned walks in alive, someone he saved is mourned, a thing he told a person is news to her two acts later, a fight he won is remembered as lost, a vow he made is never heard of again. Each one kills the belief in the game.
HOW TO REPAIR, in this order of preference:
1. Pay it off: remember it with one short concrete line for each outcome ({ if, text } or {?…:…|…}). A remembered deed is the best reward a player can get. If the option sets no flag yet, add one (effects 'flag x', and declare it in plan.json like the others).
2. Make the general sentence true for everybody, when the matter is small.
3. Cut the sentence.
The earlier event wins over the later mention. Keep ids, exits, gates and flags working. Do not blow scenes up: a variant replaces a line, it does not add three. New text follows DRAMA_STANDARD.md: short plain sentences, events, no semicolons, no riddles, no lecture. Check the recap line of every scene you change.${args.open ? '\nSTILL OPEN from the round before (repair what falls into your files): ' + args.open : ''}`

phase('Payoff')
const VOICES = `${W}/tr/${ID}/voices2.md`
const FAULTS = (L) => `
Two rounds have repaired contradictions. The readers of whole games give the prologues 8, act 1 about 7, act 2 just under 7, but the third acts, god lines and rewrites only about 6. READ ${VOICES} FIRST: the readers of the last round, act by act, with scores, what bored them and what they loved. The contradictions they name have been repaired since, their judgement of the drama stands. Hunt each of these faults:
1. TOLD INSTEAD OF PLAYED. The greatest truth of the story (who the old man is, who killed them, who the mother is) arrives in one sentence of narration. Play it: the person it is about stands there, somebody says it aloud at the worst moment, somebody reacts with a deed, and the player can do something about it. The same for a betrayal, a capture, a march, a siege or a victory that happened between two scenes: bring it on stage or let the player choose it. A jump over months opens with what they have done to the people he knows, not with a summary.
2. THE GREATEST DECISION IS NOT HIS. The deed that turns history (tear the city out of the ground, crown somebody, break the dam) is an option the player clicks, and its first result is seen at once, in people and things. Not a line of narration, not an idea of somebody else.
3. ANNOUNCED AND FORGOTTEN. What was promised with a day, a number or a threat (the third of March, seven rings of fire, the red button, the new lock, "on the 29th I eat a dragon") arrives on screen, on that day, and is used. List all of them from the opening on (FACTS.md helps) and tick them off for every way through your scenes.
4. OLD NEWS. A secret this player already knows is revealed to him again as if it were new. Let somebody else learn it now, with a consequence, or cut it.
5. NO RESISTANCE. Opponents give up after three sentences, or a god settles everything with one. Each line needs at least one clever counter-move that hurts, and one moment when it looks lost. The last opponent is somebody the player has known since act 1 or 2, never a newcomer, and the villain of the opening is there. A god cannot be hurt: his danger is somebody he can lose, two places at once, a price he has to name aloud, a person who says no to him and is right.
6. NOBODY LEFT BEHIND. Make a table for yourself: every person with a name the player cared about or hated (villain, traitor, companion, family of each origin) against the lines (history, rw_${L}_, gd_${L}_). Where is the last moment of each? Missing ones get a short one, in a scene where they belong or as a card with the right condition.
7. CARDS THAT LIE, AND TOO MANY OF THEM. An after-story card speaks only of what this player did and of people he met. Wrong or missing conditions are repaired, a card nobody can earn is cut. The page shows the first eight cards at once and the others behind a button, so the order counts: first what became of the great matter of this line, then the people closest to him, then the villain, then the small and funny ones. One game shows at most 14 cards (15 to 24 now): merge or cut the weakest. "node ${W}/card_count.mjs ${G} ${ID} 10" counts them.
8. THE LAST DECISION of each line is hard: both sides cost something the player has come to love, the text says plainly what, and the next screen shows it. After the climax there is at most one more scene. The last picture is a concrete thing or a plain sentence somebody says.
9. THE CHANGE OF SIDES IS A STORY OF ITS OWN. Every reader who changed sides after act 2 says that the story falls apart there: no reason, no way there, old friends and enemies treat him like a stranger, nobody asks what he did. crossings.mjs shows who arrives in a route and from where. He needs: his reason, in the option he clicks or in its answer; the way there and how long it took; a price the new side puts on his trust and he has to pay himself (a name, a weapon, a person, a deed); once somebody he left behind, face to face or by a thing sent after him; and his old deeds for or against this side answered within the next two scenes. His own paragraphs and one own option in the first scene of act 3 are usually enough ({ if: 'flag.crossed && …' }), one short bridge scene is allowed (declare it in plan.json, give it a line in the recap file).
10. CHOICE AND WIN COUNT. What the player chose happens, and what he won stays won. Readers wrote: "选了弟弟，下一段就替我还了回去", "选什么都是被抓", "夺枪成功照样死皇帝", "我的选择第二天就作废". Go through every option with a check, a fight or a sacrifice. A passed check may cost something else, but the next paragraph never takes its fruit away, talks him out of it or makes the hero do or say the opposite. When a later scene needs the other outcome, somebody else brings it about and the text says why. An offer that is refused stays refused.
HOW. Plan first: write your list of repairs with scene ids into the file named below, then write. Scenes keep their length (what is played replaces what was told), ids, exits, gates and flags go on working, a new option may set a new flag (declare it in plan.json). Leave alone what is gripping already. Every scene stays true for the player who came straight, the one who changed sides, each origin and the god (a deed is remembered, see above). Plain speech, short sentences, people who want something and do something, jokes where people would joke.`
const FINISH = `Finish: check-part for every file you touched, validate ${ID} (0 errors, no scene without a recap line), autoplay ${ID} --runs=40 (0 problems), lint5 on your files (0 hard hits). Seven people work on this campaign at the same time: if a test fails in a file that is not yours, wait a minute and repeat it, never repair it yourself.`
const history = (n) => {
  const L = LETTERS[n - 1]
  return agent(`${CONTEXT}${MEMORY}
YOU OWN act2_r${n}.js and act3_r${n}.js: acts 2 and 3 and the finale (f_${L}_) of route ${n} (letter ${L}). At this moment a colleague works on rewrite_r${n}.js (the rw_${L}_ and gd_${L}_ lines) and on the endings and cards of this route in meta.js, others work on the opening and on the other routes: never edit their files.
YOU ARE THE DRAMATIST OF THE LAST THIRD.${FAULTS(L)}
Your plan goes to ${W}/tr/${ID}/payoff_r${n}a.md. Rewrite up to seven scenes: the arrival of a player who changed sides (fault 9) comes first, then act 3 and the finale, then the one or two weakest scenes of act 2.
Then print two games of your own with the transcript tool (--ending=${ENDS[n - 1][0]}, one with --cross=no, one with --cross=yes, two different origins), read them completely from act 2 on, and repair what still falls flat.
${FINISH}
Return under 250 words: which faults you found where and what you did, what the last decision of the history line is now, and what must be repaired in a file that is not yours (scene, quote, fix).`, { effort: 'high', label: `payoff${n}a:${ID}`, phase: 'Payoff' })
}
const legend = (n) => {
  const L = LETTERS[n - 1]
  return agent(`${CONTEXT}${MEMORY}
YOU OWN rewrite_r${n}.js (the mortal rewrite rw_${L}_ and the god line gd_${L}_ of route ${n}, letter ${L}) and in meta.js the endings and after-story cards of this route. At this moment a colleague works on act2_r${n}.js and act3_r${n}.js (acts 2, 3 and the finale f_${L}_), others work on the opening and on the other routes: never edit their files.
YOU ARE THE DRAMATIST OF THE LINES WHERE HISTORY TURNS. The owner of the game asked for exactly this: a mortal and a god who really change the course of history, and it has to feel great.${FAULTS(L)}
Your plan goes to ${W}/tr/${ID}/payoff_r${n}b.md. Rewrite up to seven scenes: the greatest deed of each of the two lines comes first, then the resistance against it, then the last decision, then the endings and cards (order, conditions, number).
A god arrives here from act 1, act 2 or act 3 (who_leads shows it): what the line mentions must have been told on each of these ways, or it is told here in one sentence.
Then print two games of your own with the transcript tool (one with --ending=${ENDS[n - 1][1]}, one with --god --ending=${ENDS[n - 1][2]}), read them completely from act 2 on, and repair what still falls flat in your scenes and cards.
${FINISH}
Return under 250 words: which faults you found where and what you did, what the last decision of each of the two lines is now, and what must be repaired in a file that is not yours (scene, quote, fix).`, { effort: 'high', label: `payoff${n}b:${ID}`, phase: 'Payoff' })
}
const opening = () => agent(`${CONTEXT}${MEMORY}
YOU OWN prologues_a.js, prologues_b.js, act1_a.js, act1_b.js and in meta.js the after-story cards that belong to no single route. Six dramatists work on the route files at this moment: never edit theirs.
The prologues are the best part of this campaign, act 1 is good, and one or two scenes of it are only errands. READ ${VOICES} FIRST: the readers of the last round, act by act, with scores, what bored them and what they loved (the contradictions they name have been repaired since). Your job:
1. WIN AND CHOICE COUNT. Go through every option of your files with a check, a fight or a sacrifice. What the player chose happens, and what he won stays won: the next paragraph never takes its fruit away, talks him out of it or makes the hero do the opposite. When a later scene needs the other outcome, somebody else brings it about, and the text says why. Every deed the story blames him for was an option he clicked, on every way through and for a god as well.
2. PLANT WHAT THE LAST THIRD NEEDS. Read the finales and the rw_ and gd_ lines of the three routes. Every person, thing, rule or debt they build on is seen once in act 1 or a prologue, plainly, in half a sentence, for every origin. Every threat with a day or a number that you plant is written into ${DIR}/FACTS.md.
3. THE THREE WEAKEST SCENES of act 1: find them (walks, meetings, explanations), and give each a real event: somebody wants something now, somebody pays for it, the player decides. Keep their length, exits and flags.
4. The end of act 1 sends the player off with a question he wants answered and three sides he can really choose: check that each side has a good reason, said by a person he likes, and that nobody pushes him.
5. The shared cards: they speak only of what this player did and of people he met, and one game shows at most 14 cards in all (15 to 24 now, "node ${W}/card_count.mjs ${G} ${ID} 10" counts them): cut or merge the weakest shared ones, and put the shared ones that stay behind those of the routes. The page shows the first eight at once and the rest behind a button.
Print three games of your own with the transcript tool (different origins and routes, one with --god), read their prologue and act 1 completely, repair what falls flat.
${FINISH}
Return under 200 words: what you changed (the five most important), and what must be repaired in a route file (scene, quote, fix).`, { effort: 'high', label: `opening:${ID}`, phase: 'Payoff' })
const PARTS = [{ name: 'prologues and act 1', files: 'prologues_a.js, prologues_b.js, act1_a.js, act1_b.js, and in meta.js only the after-story cards that belong to no single route' },
  ...[1, 2, 3].flatMap((n) => [{ name: `route ${n}, acts 2 and 3 and the finale`, files: `act2_r${n}.js, act3_r${n}.js` }, { name: `route ${n}, rewrite, god line, endings and cards`, files: `rewrite_r${n}.js, and in meta.js only the endings and after-story cards of route ${n} (letter ${LETTERS[n - 1]})` }])]
const owners = await parallel([opening, ...[1, 2, 3].flatMap((n) => [() => history(n), () => legend(n)])])
const handover = owners.map((t, i) => t && `${PARTS[i].name}: ${t}`).filter(Boolean).join('\n\n')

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
  const m = s.match(/^(a2|a3|f_|rw_|gd_|end_)_?([a-z])/)
  const r = m && LETTERS.includes(m[2]) ? LETTERS.indexOf(m[2]) + 1 : run.route
  return m && /^(a2|a3|f_)/.test(m[1]) ? 2 * r - 1 : 2 * r   // no scene id: the title of an ending or a card
}
const jobs = PARTS.map((part, n) => ({ n, part, list: [], dull: [] }))
for (const { run, r } of reports) {
  for (const f of r.findings) jobs[partOf(f.scene, run)].list.push({ ...f, run: run.key })
  for (const d of r.dull) jobs[partOf(d.scene, run)].dull.push({ ...d, run: run.key })
}
phase('Repair')
const edits = await parallel(jobs.map((j) => () => agent(`${CONTEXT}${MEMORY}
YOUR JOB: ${reports.length} people each played one whole game and wrote down what tripped them. Repair everything of theirs that is real in YOUR files: ${j.part.files}. Six other editors repair the other parts at the same time: never edit their files. If a finding can only be repaired in a file that is not yours, say so in your report.
The records of the games, for looking up what the player saw before a place: ${RUNS.map((r) => `${r.key} = ${r.file}`).join(' ; ')}. ${DIR}/FACTS.md lists the choices the story has to remember and the flags for them.
1. Take the findings one by one. Look at the scene in the source and at the place in the record. Decide: real or not. A reader can be wrong. When something was explained in a branch he did not take, the reader of THIS branch still lacked it: make sure that every branch explains it. Do not "repair" what is right.
2. For each real one look for its brothers: the same wrong assumption elsewhere in your files, for other outcomes, other origins, a god, a player who changed sides.
3. 看不懂: say it plainly: name the person, the thing, the reason. Shorter is better than longer. 重复: change the later occurrences to something this person would do in this place.
4. 被牵着走: what the player chose happens, and what he won stays won. A passed check, a won fight or a sacrifice may cost something else, but the next paragraph never takes its fruit away, talks him out of it or makes the hero do the opposite. When a later scene needs the other outcome, let somebody else bring it about, and say why. A deed the story blames him for must have been his choice.
5. The dull scenes: give each at least one new concrete event, reversal or hard choice, in the space it has now.
6. The after-story cards: at most 14 in one game, the weighty ones first, none that speaks of something this player did not do.
Then check-part for every file you touched, validate ${ID} (0 errors, no scene without a recap line), lint5 on your files (0 hard hits). If a test fails in a file that is not yours, wait a minute and repeat it.

FINDINGS (weight 3 = breaks the story, 2 = noticeable, 1 = polish)
${j.list.sort((a, b) => b.weight - a.weight).map((f, i) => `${i + 1}. [${f.weight}] ${f.scene} (game ${f.run}, ${f.kind}) 「${f.quote}」 ${f.problem} 建议：${f.fix}`).join('\n') || 'none'}

DULL SCENES
${j.dull.map((d) => `- ${d.scene} (game ${d.run}): ${d.why} 建议：${d.instead}`).join('\n') || 'none'}

HANDED OVER by the owners who worked before the games were played (do what falls into your files and is not done yet)
${handover}

Return under 200 words: number of findings repaired, the ones you rejected with the reason in a few words each, and what must be repaired in a file that is not yours (scene, quote, fix).`, { effort: 'high', label: `repair${j.n}:${ID}`, phase: 'Repair' }).then((t) => t && `Editor of ${j.part.name}: ${t}`)))

phase('Check')
const F = (n) => (n ? [`act2_r${n}.js`, `act3_r${n}.js`, `rewrite_r${n}.js`] : ['prologues_a.js', 'prologues_b.js', 'act1_a.js', 'act1_b.js'])
const editorsSaid = edits.filter(Boolean).join('\n\n') || 'none'
const checks = await parallel([0, 1, 2, 3].map((n) => () => agent(`${CONTEXT}
YOUR JOB: seven owners and then seven editors have just worked on this campaign. You are the last reader before it goes online for ${n ? `route ${n} (letter ${LETTERS[n - 1]}): ${F(n).join(', ')}, and the endings and after-story cards of this route in meta.js` : `the opening: ${F(0).join(', ')}, the shared after-story cards and everything else in meta.js, plan.json and FACTS.md`}. Three colleagues check the other parts at the same time: edit only your files.
"git -C ${W}/wtx diff ${BASE} -- ${F(n).map((f) => `dnd/js/data/scenarios/${ID}/${f}`).join(' ')} dnd/js/data/scenarios/${ID}/meta.js" shows every change since the last published version (read-only, long: write it to a file under ${W}/tr/${ID}/ and read all of it in pieces, of meta.js only what belongs to you).
1. Read every changed passage in its scene and check: is it true for every branch that leads here (straight, changed sides, each origin, god), does it agree with the changes of the other editors and with the scenes before and after it, is it plain and alive, is the grammar right, is a condition or flag misspelt or never set (flagmap shows it), does a paragraph appear twice for some player?
2. Do what the editors could not do in files that were not theirs but are yours (see their reports).
3. Repair directly, with targeted edits. Do not rewrite what is good.
4. Run: check-part for your files, validate ${ID} (0 errors, no scene without a recap line), autoplay ${ID} --runs=100 (0 problems${n ? '' : ', every scene and ending reached'}), lint5 on your files (0 hard hits). Do not copy anything to the main checkout and do not ship: that is done elsewhere.
REPORTS OF THE EDITORS
${editorsSaid}
Return under 200 words: the numbers of the checks, what you repaired, what is still open (scene, quote, fix).`, { effort: 'high', label: `check${n}:${ID}`, phase: 'Check' })))
return { id: ID, round: ROUND, heavy, scores: reports.map(({ run, r }) => `${run.key}: ${r.acts.map((a) => `${a.act} ${a.score}`).join(', ')}`), findings: jobs.map((j) => j.list.length), heavyList: reports.flatMap(({ run, r }) => r.findings.filter((f) => f.weight >= 3).map((f) => `${run.key} ${f.scene}: ${f.problem.slice(0, 140)}`)).slice(0, 40), best: reports.flatMap(({ r }) => r.best).slice(0, 15), owners: owners.filter(Boolean).map((t) => t.slice(0, 700)), edits: edits.filter(Boolean).map((t) => t.slice(0, 700)), checks: checks.map((t) => t && t.slice(0, 1300)) }
