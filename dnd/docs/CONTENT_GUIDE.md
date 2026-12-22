# 内容编写规范（剧本数据格式）

剧本是纯数据：一个 JS 模块导出一个对象，引擎照着走。写完必须跑：

```
node tools/validate.mjs <剧本id>     # 结构、引用、条件、文风
node tools/autoplay.mjs <剧本id>     # 随机试玩，查卡死和崩溃
```

两个都要 0 error / 0 problem 才算完成。文风 warning 也要清掉（改写句子，不要绕过检查）。

## 0. 文件布局（多人并行写作）

每个剧本一个目录 `js/data/scenarios/<id>/`，参考 `demo/`：

| 文件 | 内容 | 导出 |
|---|---|---|
| `BIBLE.md` | 剧本圣经：主线、人物、译名表、分幕场景表、标记表 | — |
| `meta.js` | 除场景以外的全部定义（见第 1 节的字段，不含 `scenes` 和 `codex`） | `export const META = { … }` |
| `codex.js` | 图鉴条目全文 | `export const CODEX = { … }` |
| `enemies.js` `items.js` | 本剧本专用的敌人、物品 | `export const ENEMIES` / `export const ITEMS` |
| `plan.json` | 全部场景 id、每个文件负责哪些 id、各文件的入口场景、进入时的等级、全部标记名 | `{ scenes, parts, entry, levels, flags }` |
| `prologues_a.js` `prologues_b.js` `act1.js` … `act4.js` `finale.js` | 场景，每个文件一段 | `export const SCENES = { id: Scene, … }` |
| `index.js` | 把上面这些拼成剧本包 | `export default { …META, codex, enemies, items, scenes }` |

写某一段的人**只改自己的那个文件**。自检用：

```
node tools/check-part.mjs <剧本id> act2.js
```

它只加载 `meta.js`、`plan.json` 和你这个文件，把别人负责的场景当成出口，然后做结构校验、文风检查，并从本段入口随机试玩几十遍（凡人和神各走一些）。必须 0 error、0 problem，`never reached` 的场景要么确实只有特定出身/阵营才到得了，要么就是写漏了路。

你负责的场景 id 以 `plan.json` 里 `parts["你的文件"]` 为准，一个都不能少；可以加小场景（如 `a2_07b`），前缀跟本段一致即可。通往别的段的 `goto` 只能指向 `plan.json` 里列出的场景。标记只用 `plan.json` 的 `flags` 里有的；要新增标记，写在本文件内自己设置、自己读取。

## 1. 剧本包

`js/data/scenarios/<id>/index.js` 默认导出：

```js
export default {
  rev: 2,                                    // 剧情版本号，不写 = 0。推倒重写后加 1，旧存档会提示重新开始，不会接到新剧情里
  id: 's1444', era: 1444, title: '……', coin: '金冠',
  startDate: '1444年11月11日',
  intro: ['出身选择页顶部的两三段引子'],
  tracks: [ { key, name, desc, start, min, max, labels: ['最低档', …, '最高档'] } ],   // 世界局势
  reputations: [ { key, name, desc, start } ],                                         // 各方声望
  origins: [ { id, name, region, flag, blurb, tags: [], nationName, startScene, start: { rep:{}, world:{}, flags:[], items:{}, gold } } ],
  factions: [ { id, name, motto, blurb, tags: [], art, origins?: [originId…], start: { rep:{}, world:{}, flags:[] } } ],
  premades: [ { id, name, gender:'m'|'f', race, subrace?, cls, subclass?, background, abil:{str,dex,con,int,wis,cha}（最终值，已含种族加值）, profs:[技能id], portrait, blurb, bio, tags: [], origins?: [] } ],
  races?: [允许的种族id], classes?: [允许的职业id], backgrounds?: [允许的背景id],   // 不写 = 全部
  companions: { id: { id, name, gender, race, subrace?, cls, subclass?, abil, profs, equip:{weapon,armor,offhand,trinket}, portrait, blurb } },
  enemies: { … }, items: { … },                 // 本剧本专用的敌人和物品（格式见 DATA_GUIDE.md）
  quests: { id: { title, desc, stages: ['第1阶段提示', '第2阶段提示'], doneText } },
  codex: { id: { title, group: '历史|地理|人物|势力|种族|信仰|魔法|怪物', short, text: ['段落'], art? } },   // text 和场景正文一样：认 {pc} {god} {?条件:甲|乙}，也认 { if, text } 段落
  chapters: [ { title, note, scene, if?, effects? } ],     // 作弊菜单“跳到章节”用；effects 用来补齐该章需要的等级/同伴/标记
  flagNotes: { flag名: '给玩家看的中文说明' },             // 作弊菜单里显示
  scenes: { id: Scene },
  recap: { 场景id: '你念了那句口令，四百三十二个兵淹死了。' },   // 前情提要，每场一句大白话，见第 2 节末尾
  endings: { id: { title, subtitle, art?, text: [] } },
  endingScenes: { endingId: sceneId },                     // 每个结局对应的终幕场景
  epilogues: [ { if?, title, art?, text: [] } ],           // 结局后的“后日谈”卡片，按条件和这里的先后显示。先出 8 张，其余折在按钮后面：要紧的写在前面，一局最多 14 张
};
```

场景可以拆成多个文件（`act1.js` 导出 `{ id: Scene }`，在 index 里 `Object.assign` 合并）。**场景 id 全剧本唯一**，统一前缀：`序章 p_<出身>_NN`，`第N幕 aN_NN`，`终章 f_NN`，结局 `end_<id>`。

## 2. 场景

```js
a1_010: {
  id: 'a1_010',
  title: '事件窗口标题（可省）',
  chapter: '第一幕 · 灰烬之路',        // 只在每幕第一个场景写。第一次进入时显示成整行的大标题，最后一个“·”后面的字最大
  art: '美术key',                      // 见 js/data/art.js；没有合适的就不写
  loc: '东坎诺 · 卡斯托纳斯', date: '1444年11月12日',   // 变了才写
  text: [
    '普通段落。',
    { speaker: '科琳', text: '带说话人的台词，不要再加引号。' },
    { if: "race == 'elf'", text: '满足条件才出现的段落。' },
    { text: '旁白式的小字。', cls: 'aside' },          // cls: aside | letter | blow | reveal
    { text: '门从里面锁上了。', cls: 'blow' },         // 一击：单独一行的大字，只写一句短话
    { text: '信是你父亲写的。', cls: 'reveal' },       // 揭秘：带框的卡片，相邻的几段会合成一张
  ],
  first: ['只在第一次进入时执行的效果'],
  enter: ['每次进入都执行的效果'],
  choices: [ Choice… ],                // 或者 next: '场景id'（只有“继续”按钮）
  // combat: Encounter                 // 这个场景是开战前的铺垫：显示正文和“战斗！”按钮
  // ending: '结局id'                  // 终幕场景
}
```

`blow` 用在一下子的冲击上，24 字以内，一场最多一次。`reveal` 只用来揭开玩家一直想知道的事，一幕一两张就够。两种都可以带 `speaker` 和 `if`，在选项结果、战斗余波和中途节拍里也能用。

每个场景必须有出口：`choices` / `next` / `combat` / `ending` 之一。

**先执行效果，再显示文字。** 进入场景时，引擎先执行 `first`（只在第一次进入时）和 `enter` 的效果，然后才显示正文。选项也一样，先执行 `effects`，再显示 `result` 或者检定成败的文字。所以正文和结果里的条件，读到的是效果执行以后的状态。例如在 `first` 里让同伴入队，同一场里用 `!party.xxx` 写的入队介绍就不会显示。要写“这件事刚刚发生”的段落，另设一个事件标记来判断，或者把效果放到下一个场景的 `first` 里。

**文字和数据要一致。** 文字说同伴留下了、走了，就用 `companion -id` 让他离队，否则他照样参加后面的检定和战斗。文字说一件东西交出去了，就用 `item` 效果把它拿走。

### 前情提要

`recap` 给每一场配一句大白话。玩家离开这一场以后，这句话会出现在“任务”页下面的“前情提要”里，读档回来时最近三句会显示成“上回说到”。

- 一句说清谁对谁做了什么，20 到 50 字，当成已经发生的事来写。不留悬念，不抒情，也不写“你得去做什么”。
- 玩家不管怎么选，这句话都得是真的。选择会改变事情的，写成 `[{ if: 'flag.spared', text: '……' }, { if: '!flag.spared', text: '……' }]`。
- 玩家在这一场还不知道的事，一个字也不要提。
- 一句话说不清的场，是那一场没写明白，回去改那一场。

### 文本里的记号

- `{pc}` 主角名；`{ta}` 他/她；`{m:小伙子|f:姑娘}` 按性别取词；`{race}` `{cls}` `{origin}`。
- `{?条件:成立时的字|不成立时的字}` 行内条件，例：`{?flag.knows_truth:你早就知道了。|你吃了一惊。}`。两边可以放 `{pc}`、`{ta}`、`{m:甲|f:乙}`，也可以再套一层条件。超过一层就拆成 `{ if, text }` 段落，不然没有人看得懂
- 图鉴提示：`codex x` 记进图鉴，页面上只在这一页真的提到这个词时才出提示，玩家点一下就能看那一条。写 `codex x` 的那一场，正文里要把这个词说出来
- `**加粗**` `*强调*`。

## 3. 选项

```js
// 普通选项
{ text: '按钮上的字（≤40字）', goto: '场景id', effects: [...], result: '点了之后先显示的一小段结果（可省）' }

// 条件
{ text, if: "flag.x",            // 不满足就不显示
        req: "gold >= 50", reqText: '需要 50 金冠',   // 不满足显示为灰色并写明原因
        tag: '法师',             // 显示成 [法师] 前缀，用于职业/种族/背景专属选项
        once: true,              // 选过一次就消失（用于“营地/大厅”式的枢纽场景）
        cost: { gold: 20 } }     // 自动扣钱

// 检定
{ text: '说服守门人',
  check: { skill: 'persuasion', dc: 14,
           alt: ['deception'],            // 取加值高的那个
           party: true,                   // 让队里最擅长的人来（默认只算主角）
           adv: "flag.has_letter",        // 优势条件；dis: 劣势条件
           mods: [ { if: "rep.empire >= 3", n: 2, why: '帝国的名声' } ] },
  ok:   { text: '成功后的描写', effects: [...], goto: '…' },
  fail: { text: '失败后的描写', effects: [...], goto: '…' },
  crit: { … }, fumble: { … } }           // 可选：天然 20 / 天然 1 的特别结果

// 直接开打
{ text: '拔剑', combat: Encounter }
```

没有 `goto` 的选项会留在当前场景（枢纽）。这种选项必须 `once: true`，否则会无限刷。`goto` 写成本场景自己的 id，效果也一样。

**留在当前场景时，同一段话不会放第二遍。** 选项的 `result`（或检定的 `ok.text`、`fail.text`）和剩下的选项显示在同一页，中间不用再点“继续”。正文里玩家读过的段落会收成一行“重看这一场前面的经过”，只有新出现的段落才接着往下显示。隔不久再回到同一个场景（中间不超过十二个场景），规则一样。所以：

- 答案说完以后局面变了，就在正文里加一段 `{ if: 'flag.x', text: … }`，它会紧跟在答案后面出现。
- 正文开头不用再写 `!flag.x` 来躲开重放。只有内容已经不成立的段落（人走了，门关了）才需要这个条件。
- 新段落要接得上答案，不能假设玩家刚刚又看了一遍开头。

**检定失败不能是死路。** 失败要么换一条更糟的路继续，要么付出代价（受伤、声望、钱、同伴好感、世界局势），不能只是“再试一次”。

技能 id：`athletics acrobatics sleight stealth arcana history investigation nature religion animal insight medicine perception survival deception intimidation performance persuasion`。
不带技能的属性检定用 `check: { abil: 'con', dc: 13 }`，掷的是属性调整值。要掷豁免时再加 `save: true`，写成 `check: { abil: 'con', dc: 13, save: true }`，这时用的是豁免加值，界面上显示“体质豁免”。两种不要混用。

DC 参考：简单 8–10，一般 12–13，难 15–16，很难 18–19，离谱 21+。序章和第一幕以 10–14 为主，终章 15–19。

## 4. 条件表达式

字符串，支持 `&& || ! == != < > <= >= in + - ()`，字符串用单引号。

| 写法 | 含义 |
|---|---|
| `flag.x` | 剧情标记 |
| `var.x` | 计数器 |
| `rep.x` `world.x` | 声望、世界局势数值 |
| `class` `race` `subrace` `subclass` `origin` `faction` `gender` `bg` | 当前主角的选择，例 `class in ['wizard','sorcerer']` |
| `level` `gold` `hp` `partysize` | 数值 |
| `stat.str` `mod.str` `skill.arcana` `prof.arcana` | 属性值、调整值、技能加值、是否熟练 |
| `item.x` | 背包里的数量 |
| `party.x` `met.x` `approval.x` | 同伴是否在队、是否认识、好感 |
| `quest.x` `done.x` `failed.x` | 任务阶段、是否完成/失败 |
| `visited.场景id` | 去过某场景 |
| `is.标签` | 角色标签（职业/种族/背景定义的 tags，如 `is.caster` `is.elf` `is.noble`） |

半人马（`race == 'centaur'`）没有靴子和裤子，也不骑马。引擎会在显示的时候自动换掉主角身上的这些词（你的靴子换成蹄铁，靴筒换成鞍袋，裤脚换成尾巴，翻身上马换成撒开四蹄，规则在 `js/core/body.js`），正文照常按两条腿的人写就行。只有身体真的影响情节的地方才需要另写一句，比如钻车底、被人扛起来、叫别人骑到他背上。想看效果可以跑 `node tools/transcript.mjs <剧本id> --race=centaur`。

## 5. 效果

```
flag x            unflag x           var x +1 / var x =3
rep 键 +1         world 键 -1
gold +50          xp 150             level 4        （里程碑：保证至少 4 级）
hp -5             hp full            heal 2d4+2     damage 1d6
item +id 2        item -id           equip id
companion +id     companion -id      approval id +1
codex id          quest id start | quest id stage 2 | quest id done | quest id fail
date 1444年12月1日  loc 地点名        rest short | rest long
learn 能力id      log 一句话记录      toast 一句话提示     ending 结局id
```

条件效果：`{ if: "flag.x", then: ['gold +10'], else: ['rep empire -1'] }`。

## 6. 战斗

```js
combat: {
  title: '桥头伏击',
  intro: '开战时战报里的第一句描写。',              // 也可以写成段落数组，这时会先弹出一张卡片
  enemies: [ { id: 'orc_raider', n: 3 }, { id: 'orc_chief', name: '裂牙' } ],
  allies: [ { id: 'militia', n: 2 } ],            // 可省：站在我方的 NPC
  specials: [ { id: 'rope', name: '砍断吊桥绳索', desc: '让桥上的敌人掉下去',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '……', dmgAll: '3d6', type: 'bludgeoning' },   // 还可用 applyAll:{cond,turns} / effects / end:'win'
                fail: { text: '……', selfDmg: '1d6' } } ],
  fleeable: true,                                   // 默认可逃
  win:  { effects: ['xp 100'], goto: '…' },         // 必须有 goto
  lose: { effects: [...], goto: '…' },              // 不写 = 全灭游戏结束。主线战斗尽量写 lose：被俘、被救、丢东西
  fled: { goto: '…' },                              // 不写则用 lose
  // win、lose、fled 都可以加 text：打完以后先显示这段文字，再去 goto
  beats: [ Beat… ],                                 // 可省：打到一半发生的事，见下
  reward: ['gold +30', 'item +healing_potion'],
}
```

输了以后留在原地重打（`lose` 的 `goto` 又回到同一场）时，对手会带着上一场的伤：每输一次少两成血，最多少六成，战报里有一句说明。不用自己写。

### 战斗余波

`win`、`lose`、`fled` 里的 `text` 可以是一句话，也可以是段落数组，格式和场景正文一样（`speaker`、`if`、`cls`、`{…}` 记号都能用）。先执行 `effects`，再显示文字。写了 `text` 就必须写 `goto`。

### 中途节拍

`beats` 里每一条只触发一次。触发时战斗停下来，弹出一张卡片，玩家点一下继续，战报里也会留下这些话。

`when` 的写法：

| 写法 | 什么时候触发 |
|---|---|
| `'round 3'` | 第 3 轮开始 |
| `'foe 50%'` | 第一个敌人（一般是头目）的生命降到 50% 或更低 |
| `'foe:orc_shaman 50%'` | 指定 id 的敌人降到 50% 或更低 |
| `'hero 30%'` | 主角的生命降到 30% 或更低 |
| `'foes 1'` | 敌人倒下或逃走后，只剩 1 个 |
| `'ally down'` | 有同伴倒下 |

触发以后可以做这些事，都可省，从上到下依次执行：

| 字段 | 作用 |
|---|---|
| `effects` | 和别处的效果一样，先于文字执行 |
| `text` | 段落，格式同正文。不写就不弹卡片 |
| `healFoe: '2d8'` | 第一个敌人回血 |
| `dmgFoes` `dmgParty` | 对全体敌人或我方造成伤害，写 `'2d6'` 或 `'2d6 fire'`，不写类型算钝击 |
| `summon: [{ id, n, name? }]` | 敌方增援，排在这一轮最后行动 |
| `applyFoes` `applyParty` | 施加状态，写 `{ cond, turns }` |
| `end: 'win'`（或 `'lose'` `'fled'`） | 立刻结束战斗，走对应的结局 |

一刀砍过几个血线，就从高到低依次触发。一刀直接砍死，血线节拍不再触发，除非写了 `even_if_dead: true`。`{ when: 'foe 0%', even_if_dead: true, healFoe: '40' }` 可以让头目倒下后再站起来，进入第二阶段。

头目战的例子：

```js
combat: {
  title: '断桥',
  enemies: [ { id: 'orc_warlord', name: '裂牙' } ],
  intro: [ '吊桥在你脚下晃。', { speaker: '裂牙', text: '过桥要留下一只手。左手右手，你自己挑。' } ],
  beats: [
    { when: 'foe 60%', text: [ '他看了看腰上的血，把盾扔进了河里。', { speaker: '裂牙', text: '那就两只手都留下。' } ],
      applyFoes: { cond: 'emboldened', turns: 3 } },
    { when: 'foe 25%', effects: ['flag bridge_cut'], dmgParty: '1d6', summon: [ { id: 'goblin', n: 2 } ],
      text: [ { text: '桥断了。', cls: 'blow' }, { if: 'party.ilse', speaker: '伊尔瑟', text: '抓住绳子！' } ] },
  ],
  win:  { effects: ['xp 200'], goto: 'a1_12',
          text: [ '裂牙跪在桥头，盯着你的刀。', { text: '刀柄上刻的是他弟弟的名字。', cls: 'reveal' } ] },
  lose: { effects: ['item -longsword'], goto: 'a1_12b', text: '你在河滩上醒来，刀不见了。' },
}
```

每场战斗最好配一两个 `specials`（利用场景做点什么），这是“跑团感”的来源。敌人数量：序章 2–3 个弱敌；之后大致等于队伍人数，Boss 带 1–3 个帮手。

## 7. 节奏与数值

- 等级里程碑：序章结束 2 级，第一幕结束 4 级，第二幕 6 级，第三幕 8 级，终章前 10 级。用 `level N` 效果写在每幕收尾场景的 `first` 里。
- 每幕给 1 次长休（`rest long`）和 1–2 次短休的机会。
- 钱：序章手里几十，中期几百。治疗药水 50 一瓶是参考价。
- 同伴 2–4 人，分别在序章末、第一幕、第二幕入队；每人至少 3 处插话、1 个个人抉择。
- 世界局势条目 4–6 条，每幕至少有 2 次选择会推动它们，结局和后日谈按它们的值分支。
- 每个场景正文 120–450 字，3 段左右。一幕 16–24 个场景。
- 每幕至少：2 场战斗、6 次检定、1 处职业专属选项、1 处种族/出身专属选项、1 个没有正确答案的抉择。

## 8. 写之前先看

- `docs/STYLE_GUIDE.md`：文风，必须照做。
- 剧本圣经（各剧本目录下的 `BIBLE.md`）：主线、人物、标记表、译名表。**专有名词只用译名表里的写法。**

## 9. 商店

场景里加 `shop`，选项上方会多出一个“看看某某的货”按钮，玩家可以买卖。

```js
shop: { name: '行脚商老何', blurb: '一句话介绍', stock: ['healing_potion', { id: 'longsword', price: 20 }, { id: 'holy_water', if: "rep.temple >= 1" }],
        markup: 1.2,      // 价格倍率（默认 1，按物品的 value）
        buyback: 0.5,     // 收购折价（默认五折）；sell: false = 不收东西
        if: "flag.x" }    // 可选：满足条件才有这个商人
```

每幕放 1–2 个商人：一个卖补给（药水、绷带、解毒剂），一个卖这一幕等级段的武器护甲。圣物（relic）和任务物品卖不掉。

## 10. 神格线（“升神”作弊）

玩家可以在作弊菜单里让主角**升神**（永生、无敌、检定必成），也可以只开**永生**。剧情必须跟着变，这是硬要求。写法以 `docs/design/REWRITE_HISTORY.md` 为准：**神出手就是赢，而且赢得痛快，赢了就算数。**

- **神的身体**：标题页答应过玩家“你不会老死或受伤”。所以对 `is.god`，刀枪到了皮上就停住、卷刃或者折断，毒药、迷药、水火和严寒放不倒他，没有人能打晕他、打败他，除非他自己愿意，也没有人绑得走他。战斗里时间到了判负的规则，引擎对神改判为胜。写战斗、受伤、喝药、上绳子的地方，都要给神另写一句。真有一样东西伤得了他，就早早用大白话说清楚，全剧只有这一样。
- 条件：`is.god`（主角是神）、`is.immortal`（神，或者只开了永生）、`is.mortal`（两样都没有）。
- 文本记号 `{god}`：主角的神号，例如“战争之神”“灰烬行者”。
- 玩家可能在任何时候升神，也可能中途褪去神性。所以神格内容一律是**加在旁边的**：`{ if: "is.god", text: … }` 的段落、`if: "is.god"` 的选项和分支。同一个场景，凡人和神都得走得通；主线标记不能只在神格分支里设置。

每一幕至少 4 个场景要对神格有反应，其中必须有：

1. **一个只有神才有的选项**（`tag: '神'`，`if: "is.god"`）。按“铺垫、出手、反应、收获”四拍写：先用事实写出对面有多强、旁人有多不信；出手只用一两句；再写在场的人各自怎么反应；最后给实打实的战果（人救下了、城保住了、敌将死了、军队归你），局势条一次动 2 到 4 格，并设标记让后面的场景认账。**不许打折**：不写“可是他们绕开了你”“你一次只能在一个地方”这类把战果收回去的话。
2. **一处旁人的反应**。跪的、怕的、不信的、讨价还价的、想利用你的、想试试神会不会流血的。农民、教士、法师、国王各不相同。
3. **一句同伴的话**。以服气、骄傲、打趣、死心塌地为主，可以有敬畏。不写“你让我害怕，所以我要走”。
4. **一个“现在就去了结”的入口**：`if: "is.god"` 的选项，直接通向神的改写线（`rewrite_god.js` 的 `gd_01`），让神可以不等剧情，亲自去把这个时代的大祸了结。

神的改写线要分清两件事：主角现在是不是神，以及主角已经做成了哪些神迹。玩家可能在路线中途褪去神性，所以：

- 第一、二幕里直接 `goto` 到 `gd_` 场景的选项，界面会自动在下面加一行小字“直接进入终章，中间几幕不再发生”。选项文字里不用再写。
- `gd_01` 检查 `is.god`。不是神的话，给一段兜底的文字和一个回到主线的出口。
- 决定性的那件事做成的时候，设一个完成标记（例如 `gd_won`）。从这以后，这条线上的场景、选项、结局正文和后日谈卡片一律读这个标记，不再读 `is.god`。这样中途褪神的玩家仍然看得到完整的结局。
- 每件神迹各用各的标记。局部的事（救出一棚子的人）和全局的事（废除全境的镣）不共用一个标记。

另外：

- **时间跳跃**的场景要写永生（`is.immortal`）：别人老了、死了，你没变。
- 每个剧本有 **1 个神格专属结局**（`endings` 里标 `divine: true`，只对 `is.god` 开放）。它必须是全胜，并且彻底改写历史：正史里的大祸没有发生，或者被翻了过来。外加至少 **4 张**神的改写线专属的后日谈卡片和 1 张 `is.immortal` 的，卡片写几十年后那个不一样的世界。神的改写线的卡片读路线的完成标记（例如 `flag.gd_won`），不读 `is.god`，这样做成以后褪去神性的玩家仍然看得到它们。
- 每个剧本还有 **1 条凡人改写线**（`rewrite_mortal.js`）：不升神也能彻底改写历史，见 `docs/design/REWRITE_HISTORY.md` 第 3 节。
- 战斗引擎已经处理了神威（开战时杂兵可能直接逃跑）和不死，不用在场景里重复写。需要不受神威影响的战斗（比如对手也是神、是没有心智的造物）在 encounter 里写 `noAwe: true`。

怎么写才合设定：在安本纳尔，封神有先例。科琳死后被奉为战神；穆纳斯被第七次万神会议封神；奥西是月神的化身；凯伦被认作阿德安的化身。摄政王庭的神位是万神会议一票一票投出来的。所以世人对“一个活着的神”的反应很具体：

- 教士要开会，要你显神迹，要把你排进神系。
- 1444 年之后的科琳教徒会问你和科琳是什么关系。
- 揭秘教（1638 年之后）会说你只是“天赋异禀的法师”，或者“独一神的一个面相”，直到他们亲眼看见。
- 法师想研究你，君主想让你给他加冕，穷人想让你治病，敌人里总有人想弑神，试过以后就没有人再试。

文风：神也说人话，而且话少。不要让主角一成神就打官腔、浑身发光、张口“凡人”。痛快来自情节和旁人的反应：看不起你的人把话说完了，事实替你回答。不用网文套话（逆天、打脸、碾压、秒杀、蝼蚁、恐怖如斯），不堆感叹号。
