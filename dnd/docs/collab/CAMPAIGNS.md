# 要新写的六个剧本

每个剧本的规模和 s1447《盟主》相同：3 个出身，3 个阵营，4 个同伴，三幕加终章约 100 个场景，外加凡人和神两条改写线。结构见 `TASKS.md` 的卡 B。

下面“已知”一栏的内容来自本项目存的 Anbennar 维基导出，只是起点，**都要由卡 R 的资料员对照模组文本核对**。剧本 id（`s` 加开局年份）、标题和改写方向，等资料出来以后由 Claude 在 `dnd/docs/design/<id>/design.md` 里定。

译名照 `dnd/docs/research/11_zh_glossary.json`。表里没有的先保留原文，由资料员定名。

| 序号 | 工作名 | 年代 | 资料文件 | 现在能不能开工 |
|---|---|---|---|---|
| 1 | 贾赫大征服 | 约 1000 年到 1127 年 | `14_jaher_conquest.md` | 能 |
| 2 | 凤凰帝国的崩解 | 1127 年到约 1140 年以后 | `15_phoenix_collapse.md` | 能 |
| 3 | 贾达尔军团与贾德教 | 1247 年到 1563 年 | `16_jaddari_jadd.md` | 能 |
| 4 | 烟州灵乱（诸界撕裂） | 约 1751 年到 1783 年 | `17_rending_of_realms.md` | **先做这一个**，见 `PILOT.md` |
| 5 | 埃纳尔内战 | 约 1553 年到 1630 年 | `18_aelnar_rianvisa.md` | 能 |
| 6 | 东洲公司 | 待查，约 16 到 19 世纪 | `19_haless_companies.md` | 能，以洛伦特东洲公司为主 |

资料文件都放在 `dnd/docs/research/` 下。

---

## 1. 贾赫大征服

**已知**

- 太阳精灵贾赫（Jaher ta'Diranhriá）带族人南下布勒瓦尔（Bulwar），用 21 年征服并整合了这一地区，建立凤凰帝国（Phoenix Empire）。
- 日升战争（Sunrise War）里他替布勒瓦尔各族解除了豺狼人的威胁，被布勒瓦尔太阳崇拜奉为太阳神苏雷尔（Surael）再世。
- 他的军团没有停在布勒瓦尔，往南打过阳洲（Sarhal）其余的地方，往东打过东洲（Haless）的大半。
- 贾赫东征（Jaherian Eastern Campaigns）从 1038 年打到 1127 年。1079 到 1082 年入侵盖邦（Thidinkai），以一场大会战告终。1086 到 1090 年军团在盖邦和仙界（Xianjie）的营地休整。
- 1127 年征服烟州（Yanshen）以后贾赫去世。传说他走到世界尽头的海边才停下。

**待查**

- 剧本写哪一段：平定布勒瓦尔，还是东征。各段的对手是谁，凭什么强。
- 军团的编制、兵种、军纪。贾赫身边的人（维基有 Jaherian Companions、Jaherian Harem、Litany of Jaher 几页）。
- 被征服的各族怎么看他：布勒瓦尔人、豺狼人、罗祆（Rahen）的虎人、仙界的门派、烟州各国。
- 贾赫到达布勒瓦尔的年份，日升战争的起止年份。

---

## 2. 凤凰帝国的崩解

**已知**

- 贾赫死后，继承人 Jaerel Jaherzuir 即位，帝国一度维持，征服停了下来。
- 十年后 Jaerel 遇刺，死因可疑。不久帝国的领土四分五裂。
- 日落战争（The Sunset Wars）和罗祆、东洲各地的起义，使帝国失去了东方，罗祆回到军阀割据。
- 烟州的精灵多数乘船逃走，没有走敌意重重的仙界。大部分回了布勒瓦尔，一部分留下，成了 Arawkelin 的军事贵族。

**已定**：这个剧本写的是贾赫去世、继承人遇刺、帝国崩解这一段，项目主人已经确认。维基的说法是贾赫本人在东征的终点去世，遇刺的是继承人 Jaerel。资料员要对照模组文本写清楚：哪一年，在哪里，嫌疑落在谁身上。

**待查**

- 帝国怎么分的：贾赫的子女（Jexis、Elizar 等）各得了什么，各军团去了哪里。
- 最后一位凤凰女皇是谁，凤凰帝国后来怎样“重新统一”（维基提到过一句）。
- 这一段和后面贾达尔军团的衔接：贾赫系和杰西丝系的军团兵是怎么流落到沙漠里的。

---

## 3. 贾达尔军团与贾德教

**已知**

- 贾达尔·杰西丝祖尔（Jaddar Jexiszuir）是沙漠精灵（Desert Elf），1161 年生，1563 年卒，活了 402 岁。他自称是末代凤凰女皇唯一的继承人。
- 他的监护人、军团统领 Erelessa 在卡利布分治（Partition of Kalib）里没能保住布勒瓦尔。此后他在马什恩希赫人（Mašnsih）和杰西丝系的军团兵当中长大。
- 1247 年他接手沙漠军团，把贾赫系和杰西丝系的军团兵合并成贾达尔军团（Jaddari Legion），盟友有马什恩希赫人和鹰身女妖。
- 贾德教（The Jadd）约 1333 年诞生在军团里，贾达尔是创立者，头衔是“苏雷尔的使者”。
- EU4 模组 1444 年开局时，贾达尔军团是一个可玩的国家，它的任务树讲的就是此后的征服。噬日者佐迦（Zokka Devourer-of-Suns，1407 年生）这时还是一个豺狼人部落的首领。贾达尔在单挑中击败他、拿下萨拉哈德沙漠（The Salahad），是 1444 年以后的事。
- 1444 年以后的大事：1462 年取金堡（Verkal Gulan），1491 年萨马塔尔惨案（Tragedy of Samartal），晚年征服萨雷扬德（Sareyand），在罗祆海岸设据点。
- 1562 年他和军团建立贾德帝国（Jadd Empire），都城在罗祆的提尼禅娑罗（Dhenijansar）。次年他去世。
- 本项目已有的资料在 `dnd/docs/research/04_era1444_bulwar_sarhal.md` 的第 2.8 节，那份档案还没有逐条核查。

**待查**

- 贾德教的教义，它和布勒瓦尔太阳崇拜、和贾赫崇拜的关系，它怎么对待别的种族和信仰。
- 1444 到 1562 年间军团逐年征服了哪些地方，打败了谁。贾德内战（Jadd Civil War）是怎么回事。
- 时间跨度三百多年，剧本多半取 1444 年以后的某一段。照卡 R 的办法先交候选时段。

---

## 4. 烟州灵乱（诸界撕裂）

项目主人把这件事叫“灵乱”，原文是 Rending of Realms，词表里的译名是“诸界撕裂”。剧本里以“灵乱”为通称，“诸界撕裂”作史书上的正式名称。

**试水的剧本**：六个里先做这一个，剧本 id 定为 `s1751`，步骤见 `PILOT.md`。

**时段已定**：1750 年到 1762 年，从天楼的高庙被洗劫的前夜，到隐泉一方把龙令打回汊津。资料的第 2 到 6 节只写这一段，时间表细到月份。1762 年以后的事放进第 1 节的概述和第 9 节。

**模组里的相关文件**（EU4 模组仓库）

- `localisation/anb_rending_l_english.yml`：灵乱的全部事件文本，最要紧。
- `events/RendingMA.txt`、`decisions/RendingDecisions.txt`、`customizable_localization/anb_rending_localization.txt`、`customizable_localization/anb_rending_appeasement.txt`。
- `localisation/anb_spirits_l_english.yml`：灵和大灵。
- 隐泉、灵域、鬼居三国的任务和事件：`missions/Yinquan_Missions.txt`、`missions/Lingyuk_Missions.txt`、`missions/Azjakuma_Missions.txt`，`events/Flavour_Yinquan_Y26.txt`、`events/Flavour_Lingyuk_R86.txt`、`events/Flavour_Azjakuma_Y01.txt`，以及对应的 `localisation/Flavour_*_l_english.yml`。

**维基上的相关页**：Rending of Realms、High Temples、Great Spirits、Spirits、Spirit Realm、Korashi Drill、Indiboddo Jonesonn、Azjakuma、Horned Ogre、Republic of Tianlou、Tianlou、Republic of Yinquan、The Command、Grand Republic of Bhuvauri。

**已知**

- 这是一场波及整个东洲的灵界灾变，约 1751 年到 1783 年。
- 东洲各地的高庙（High Temples）是先驱精灵建的，用来压制东洲的灵，尤其是大灵（Great Spirits）。这一点原先没有人知道。各庙的结界连成一张网，三个角是巨港城（Sramaya，维基的这一页写作 Smaraya）、天楼（Tianlou）和都伽耶娑（Tughayasa）。
- 毁掉这张网的是两拨人。鬼居（Azjakuma）的有角食人魔（Oni）替命令秩序“照看”高庙，实际在暗中腐化庙心，抽取灵的力量。坎诺来的冒险者用寇拉希钻（Korashi Drill，1675 年发明，钻头镶黑魔晶）钻开内墙，把庙心的魔晶挖出来卖掉，有名的一个叫 Indiboddo Jonesonn。
- 巨港城的高庙在 1699 到 1700 年的“碎瓶台风”（Typhoon of Broken Vases）里陷落。1751 年，命令秩序和天楼在圣岛（Shengdao，是城名，不是岛）和谈期间，一个赌光了家产的富家子雇了一队人、一台钻机，洗劫了天楼的高庙。都伽耶娑随后被炸开，整张网垮了。
- 网一垮，东洲各地地动，大灵显形，带着成群的小灵四处为害。1759 年烟河大水，死了四百多万人。命令秩序的地盘上没有一座完好的庙，受害最重。1762 年，隐泉（Yinquan）一方把龙令打回了汊津（Chatzin）的军营。
- 各方的应对有三种。庙还没毁尽的地方修庙，或者养“猎灵人”。信密契（Mystic Accord）的人主张同灵共处，同大灵立约，隐泉就归到大灵 Huszien 之下，改称灵域（Lingyuk）。有角食人魔和噬道（Devouring Path）的信徒继续腐化剩下的庙，想把大灵本身收为己用。
- EU4 模组把它做成终局事件：对每一位大灵，选择安抚还是压服，结局有“彻底压服”和“永久撕裂”，还有“四君”叛军（青龙、玄武、朱雀、白虎）。出处是 `localisation/anb_rending_l_english.yml`。
- 本项目已有的资料在 `dnd/docs/research/05_era1444_haless_aelantir_plains.md` 的 A12 小节。插图 `load_23` 画的就是这件事。

**待查**

- 烟州在这三十多年里逐年发生了什么：哪些城毁了，哪些大灵在哪里显形，各国各派怎么应对。
- 可以当面击败或者当面立约的对手：鬼居的有角食人魔首领，某一位大灵，还是挖庙心的冒险者和他们背后的公司。
- 高庙、庙心、结界的运作方式，修一座庙要什么。猎灵人怎么干活。
- 这个剧本和第 6 个剧本（东洲公司）时代相接，人物和势力有重叠。两份资料要对得上。

---

## 5. 埃纳尔内战

**已知**

- 维奈尔（Venáil）的精灵在 1550 年代（洛伦特的年表作 1553 年）由 Aldarian Seawatcher 宣布建立埃纳尔帝国（Empire of Aelnar），地点在阿伦蒂尔（Aelantir）。
- 1564 年 Aldarian 遇刺，几个人同时称帝，内战爆发，史称 Rianvisa，精灵语的意思是“启蒙”。各派的首领有 Calassandur Seawatcher、Kayd Obaith、Dahvar Siltar、莉希尔·守誓者（Lithiel Oathkeeper）等人。
- 同一年，解放者布拉马什（Bramash the Liberator）在恩德拉利安德（Endralliande）领导兽人奴隶起义，打到 1570 年。洛伦特在 1567 年出兵，占住了这座岛，获得自由的兽人渡海而去。
- 内战打了几十年，最后占上风的是莉希尔。她原是冒险者，也是强大的法师。内战的创伤使她发了疯，她改名 Elissa，计划“净化”整个北阿伦蒂尔。
- 1615 年这个计划被人泄露，巨魔湾协约（Trollsbay Concord）和各地的遗民联手打了联军战争，洛伦特从海上进攻。到 1630 年埃纳尔覆灭，Elissa 带着会飞的都城 Estadaran 逃走。
- **称呼要注意**：内战期间这些精灵仍然自称月精灵，“星精灵”是战后才有的自称。正史线里写内战时期的人，不要让他们自称星精灵。
- 本项目已有的资料在 `dnd/docs/research/06_timeline_1444_1836.md` 的第 3.2 节，先读它再查。

**待查**

- 各派各自主张什么，地盘在哪里，兵力多少。“启蒙”这个名字的来历。
- 帝国的制度：奴隶制，对别的种族的态度。
- 剧本取哪一段：1564 年起的内战，还是 1615 年以后的联军战争。照卡 R 的办法先交候选时段。
- 可以做出身的人群：各派的精灵，兽人奴隶，洛伦特的殖民者，当地的遗民。

---

## 6. 东洲公司

**已知**

- 布西拉尔的船队在 1569 年绕过阳洲到达东洲。坎诺人 1574 年到了天楼（Tianlou）。侏儒随后跟来，学会了寇拉希的用法，在 1675 年发明了寇拉希钻。
- 洛伦特东洲公司（Lorentish Haless Company，简称 LHC）总部在洛伦特的洛伦泰内（Lorentainé）。维基说，它在灵乱期间吞并了部缚乌离大共和国（Grand Republic of Bhuvauri），成了洛伦特属罗祆的公司政府，控制着巨港城（Sramaya）一带。
- 布西拉尔东洲公司（Busilari Haless Company，简称 BHC）总部在布西拉尔的哈派内（Hapainé），是布西拉尔在帆达陇（Vimdatrong）的公司政府。它起初做当地的木材生意，后来改种橡胶。
- **两家公司的据点都不在烟州**，一家在罗祆，一家在帆达陇。
- 烟州同一时期的大事，可以作背景：1646 年命令秩序入侵烟州协约（Yanshen Concord），1650 年围困天楼。1751 年起是灵乱，见第 4 节。天楼后来有过共和国，还有一个坚墙（Jiantsiang）独裁政权。
- 本项目已有的资料：`dnd/docs/research/07_era1836_vic3.md` 里洛伦特和布西拉尔两段，写了 1820 年前后两家公司的从属关系和据点。

**已定**：剧本以洛伦特东洲公司为主，地点在罗祆的巨港城一带，项目主人已经确认。布西拉尔东洲公司作配角或背景。

**待查**

- 两家公司的成立年份、特许状、军队，各自的做法有什么不同。
- 它们同当地各国、同命令秩序的关系。主要的贸易品。有没有殖民战争，结果如何。
- 剧本取哪几年。它和第 4 个剧本（灵乱，1751 年起）时代相接，洛伦特东洲公司正是在灵乱里坐大的。两份资料要对得上。
- 可以做出身的人群：公司的职员和士兵，当地的官员、商人和武人，买办，水手。
