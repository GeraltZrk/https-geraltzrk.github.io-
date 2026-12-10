// s1447《盟主》/ act2.js：第二幕《孤城》（1450 年 3 月至 1452 年 6 月，4 级到 6 级）。
//
// 提纲（对照 BIBLE.md 11.3、15、16.2）：
// a2_01 两年        时间跳跃：北边各派陷落，七千人进了江流堡。按第一幕的标记读出这两年。永生的段落。→ 02
// a2_02 堡里的规矩  分墙、分粮、谁说了算。耆婆补入队。设 time=4、grain。主角表一次态。→ 03
// a2_03 石堤        对岸筑堤架砲。雅泽出笼或回笼（设 yaze_vouched / yaze_refused），估算工期（设 knows_two_years）。→ 04
// a2_04 西墙（枢纽）六件事办四件：05–10。库僧的店，长休一次，同伴闲谈。入冬 → 11
// a2_05 梯田与口粮  ration_fighters / ration_equal（济世专属不减结盟）。帮高首座照看梯田（grain+1）。[神] 让稻子一夜抽穗（grain+2）。
// a2_06 箭书        东仓起火，grain−1。验箭（clue_arrow）、问守仓人（clue_ledger）、替同伴担保。
// a2_07 木场        潜行检定后开战。胜 → 07b（yard_burned；带不带走同门 yard_kin_freed；雪耻专属 frames_burned）。败 → 07c。[神] 一个人烧光木场，把被征的六百人全带回来。
// a2_08 军法        law_harsh / law_lenient（可能 raghu_resigned）。劝掌门认罚。
// a2_09 夜船        运粮（grain+1）或运孩子（children_out）。留意水门的灯（clue_watergate）。
// a2_10 俘虏        prisoners_killed（耆婆离队）/ prisoners_kept / prisoners_exchanged。大地精专属。
// a2_11 再等等      裴仲明进堡。秘笈、弩手、带话三选一。5 级。室利出身专属。→ 12
// a2_12 谁去        突围求援，西墙交给罗怙或柳蘅。→ 13
// a2_13 夜渡        战斗（闭气潜过铁索）。→ 13b 甩掉座狼 → 14
// a2_14 南边        傲山求援：south_volunteers / south_grain。筹备：同权掌门约举火（rw_beacon_pact）。施法者、武僧、虎人专属。→ 15
// a2_15 回堡        远望莫古翁巡堤。带人和粮进水门（convoy_half）。→ 16
// a2_16 堤头        战斗：血歌涉水抢石滩。带哪一路援手下去。胜设 shoal_held。→ 16b 石滩之后（筹备：数桩 rw_piles）→ 17
// a2_17 内奸        尚真。处死、驱逐、反用（检定）、或者查不出来。四种结果必设其一。[神] 当着三百弓手问他一句话。→ 18
// a2_18 换人        巴鲁吉的木牌：交回雅泽／卡祖，或五十名弟子，换六百老弱出堡。济世专属用俘虏换。→ 19
// a2_19 大砲        高首座问墙塌那天首座该做什么：gao_plan_escape / stand / yield。守山专属保管印。短休。凡人改写线入口 → rw_01。[神] 入口 → gd_01。→ 20
// a2_20 城破        战斗：北墙缺口。带哪一路人上去。凡人改写线入口 → rw_01。[神] 入口 → gd_01。高首座的下场在胜败里定。→ 20b（山门、军令在这里结算）→ 21
// a2_21 静思堂      莫古翁的宣告。柳蘅要上。主角自己上 → 21c（三招）。[神] 入口 → gd_01。→ 21b 跪或不跪 → 22
// a2_22 走          夜里的船。6 级。→ a3_01
//
// 本文件自设自读的标记：a2_jivaka_joins、a2_masters_agree、a2_banner_talk、a2_lost_two、a2_saw_blade、a2_pushed_hands、
// a2_tiger_kin、a2_liuheng_held、a2_zhu_fought、a2_r1、a2_r2、a2_god_rice。
// 自检：node tools/check-part.mjs s1447 act2.js

// ───────── 几场战斗共用的数据（同一场仗按带去的援手分成几个选项） ─────────
const YARD_FIGHT = {
  title: '北岸的木场',
  intro: '座狼从料垛后面蹿了出来。两名工兵扔下绳尺，抄起了镐和火油罐。',
  enemies: [{ id: 'sunyanin_sapper', n: 2 }, { id: 'hobgoblin_legionary', name: '步军老兵' }, { id: 'worg' }],
  noAwe: true,
  specials: [
    {
      id: 'shavings', name: '点燃刨花堆',
      desc: '把火种扔进锯台下面的刨花堆。成功时，所有敌人受到 2d6 点火焰伤害。失败时，行动者受到 1d4 点火焰伤害。',
      check: { skill: 'survival', dc: 12, alt: ['sleight'] },
      success: { text: '刨花堆轰的一声烧了起来，火顺着满地的木屑扑到了看守的脚下，又爬上了最近的一垛大料。', dmgAll: '2d6', type: 'fire' },
      fail: { text: '夜里下过露水，面上那层刨花是潮的。火种只燎着了你自己的袖口。', selfDmg: '1d4', type: 'fire' },
    },
    {
      id: 'stack', name: '砍断料垛的绑绳',
      desc: '让一垛栗木大料滚向看守。成功时，所有敌人受到 2d6 点钝击伤害并倒地 1 回合。失败时无事发生。',
      check: { skill: 'athletics', dc: 13, mods: [{ if: "origin == 'sect'", n: 2, why: '你码过十几年柴垛' }] },
      success: { text: '绑绳一断，整垛大料顺着坡滚了下去。看守被撞得东倒西歪，座狼夹着尾巴跳开了。', dmgAll: '2d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
      fail: { text: '绑绳是浸过桐油的三股麻绳，一下砍不断。' },
    },
  ],
  win: { effects: ['flag yard_burned', 'world order -1', 'xp 150'], goto: 'a2_07b' },
  lose: { effects: ['hp 1'], goto: 'a2_07c' },
  fled: { goto: 'a2_07c' },
};

const CHAIN_SPECIAL_CHECK = {
  id: 'chain', name: '闭气潜过铁索',
  desc: '从水下摸过铁索，绕到巡哨背后。成功时，所有敌人陷入「破绽」，持续 2 回合。失败时，行动者受到 1d6 点钝击伤害。',
  check: { skill: 'athletics', dc: 13 },
  success: { text: '你贴着江底摸过了铁索，从巡哨背后的芦苇里站了起来。他们的盾都朝着江面。', applyAll: { cond: 'exposed', turns: 2 } },
  fail: { text: '你在铁索下面呛了一口水，浮上来的时候正撞在索上的铁刺上。', selfDmg: '1d6' },
};
const CHAIN_SPECIAL_EEL = {
  id: 'chain', name: '跟着柳蘅闭气潜过铁索',
  desc: '柳蘅用滑鳝道的闭气功在水下带路。不用检定。所有敌人陷入「破绽」，持续 2 回合。',
  success: { text: '柳蘅在水下拉着你的腰带，一口气摸过了铁索。你们从巡哨背后的芦苇里站起来的时候，他们的盾都朝着江面。', applyAll: { cond: 'exposed', turns: 2 } },
};
const WHISTLE_SPECIAL = {
  id: 'whistle', name: '学斥候吹一声换岗的短哨',
  desc: '让火堆旁的人以为来的是自己人。成功时，所有敌人陷入「晕眩」，持续 1 回合。失败时无事发生。',
  check: { skill: 'deception', dc: 13, alt: ['performance'], mods: [{ if: "origin == 'deserter'", n: 3, why: '这种哨音你吹了十几年' }, { if: 'party.raghu', n: 1, why: '罗怙背得出他们换阵的哨音' }] },
  success: { text: '两声短，一声长。火堆旁的步军放下了矛，斥候转过身来等口令。他们等来的是你们。', applyAll: { cond: 'dazed', turns: 1 } },
  fail: { text: '哨音吹岔了半拍。斥候立刻摘下了背上的弓。' },
};
const REEDS_FIGHT = {
  title: '南岸的芦苇荡',
  intro: '火堆旁的斥候站了起来，座狼的鼻子转向了你们藏身的那片芦苇。',
  enemies: [{ id: 'command_footman', n: 2 }, { id: 'command_scout' }, { id: 'worg', n: 2 }],
  noAwe: true,
  win: { effects: ['xp 150'], goto: 'a2_13b' },
  lose: { effects: ['hp 1', 'flag a2_lost_two'], goto: 'a2_13b' },
  fled: { effects: ['flag a2_lost_two'], goto: 'a2_13b' },
};

const SHOAL_FIGHT = {
  title: '北墙下的石滩',
  intro: '血歌的兽人踩着齐腰的江水冲上了石滩。打头的那个两手各提一把斧子，身上一片甲也没有。',
  enemies: [{ id: 'bloodsong_reaver', n: 3 }, { id: 'bloodsong_champion' }],
  noAwe: true,
  specials: [
    {
      id: 'piles', name: '撬掉堤头的木桩',
      desc: '堤头的碎石靠一排木桩拦着。成功时，所有敌人受到 2d8 点钝击伤害并倒地 1 回合。失败时，行动者受到 1d6 点钝击伤害。',
      check: { skill: 'athletics', dc: 14, mods: [{ if: 'flag.knows_two_years', n: 1, why: '你琢磨过这道堤是怎么筑的' }] },
      success: { text: '木桩一倒，堤头的碎石塌进了水里。正在涉水的兽人被石头砸倒，又被激起的浪推出去好几步。', dmgAll: '2d8', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
      fail: { text: '木桩打进江底足有一人深，撬杠先断了，断茬抽在你的肋上。', selfDmg: '1d6' },
    },
    {
      id: 'wetstone', name: '把他们引上长青苔的湿石',
      desc: '石滩靠墙的一片石头长满了青苔。成功时，所有敌人倒地 1 回合。失败时无事发生。',
      check: { skill: 'acrobatics', dc: 13, alt: ['survival'], mods: [{ if: 'party.liuheng', n: 2, why: '柳蘅教过你在湿泥上怎么站' }] },
      success: { text: '你退上了那片湿石。追上来的兽人脚下一滑，一个接一个摔在了石头上。', applyAll: { cond: 'prone', turns: 1 } },
      fail: { text: '他们没有跟上来。兽人在泥地和河滩上打了半辈子仗，认得这种石头。' },
    },
  ],
  win: { effects: ['flag shoal_held', 'xp 200'], goto: 'a2_16b' },
  lose: { effects: ['hp 1', 'world order +1'], goto: 'a2_16b' },
  fled: { effects: ['world order +1'], goto: 'a2_16b' },
};

// 城破那一仗的结算：高首座的下场按 a2_19 的打算和这一仗的胜败定，三个标记必设其一。
const GAO_IF_HELD = [
  'flag breach_held',
  { if: 'flag.gao_plan_yield',
    then: ['flag gao_chained', { if: 'flag.civilians_out', then: ['world folk +1'] }],
    else: [{ if: 'flag.gao_plan_escape', then: ['flag gao_escaped'], else: ['flag gao_dead'] }] },
];
const GAO_IF_LOST = [
  { if: 'flag.gao_plan_yield',
    then: ['flag gao_chained', { if: 'flag.civilians_out', then: ['world folk +1'] }],
    else: ['flag gao_dead'] },
];
const BREACH_FOES = [{ id: 'hobgoblin_legionary', n: 2, name: '步军老兵' }, { id: 'hobgoblin_banneret', name: '旗官' }, { id: 'chained_mage' }];
const BREACH_FOES_GATE = [...BREACH_FOES, { id: 'wudik_archer' }];
const BREACH_FIGHT = {
  title: '北墙的缺口',
  intro: '盾墙踩着碎石上来了。盾后面有人拧开了法师颈上的一环镣，火从盾缝里喷了出来。',
  enemies: BREACH_FOES,
  allies: [{ id: 'xia_disciple', n: 2 }],
  noAwe: true,
  specials: [
    {
      id: 'terrace', name: '推倒梯田的石堰',
      desc: '缺口上方就是最下面一层梯田。成功时，所有敌人受到 3d6 点钝击伤害。失败时，行动者受到 1d6 点钝击伤害。',
      check: { skill: 'athletics', dc: 14, mods: [
        { if: 'flag.law_harsh', n: 2, why: '两侧的人没有一个擅自离位' },
        { if: 'flag.law_lenient', n: -1, why: '左边那一段的人去帮自己门派了' },
      ] },
      success: { text: '石堰塌了。两年的泥土、秧苗和垒堰的石头一起冲进缺口，砸在盾墙上。', dmgAll: '3d6', type: 'bludgeoning' },
      fail: { text: '石堰只塌了一角，滚下来的石头先砸中了你自己的小腿。', selfDmg: '1d6' },
    },
    {
      id: 'key', name: '打落管镣的兵手里的钥匙',
      desc: '法师身后站着拿镣钥的兵。成功时，法师的火失了准头，所有敌人受到 2d6 点火焰伤害。失败时无事发生。',
      check: { skill: 'sleight', dc: 14, alt: ['acrobatics'], mods: [{ if: 'flag.law_harsh', n: 2, why: '两侧的人替你压住了盾墙' }] },
      success: { text: '钥匙飞进了碎石堆。管镣的兵扑过去找，法师转过身，下一道火落在了盾墙的背后。', dmgAll: '2d6', type: 'fire' },
      fail: { text: '一面盾横过来挡在了你和那个兵之间。' },
    },
  ],
  win: { effects: [...GAO_IF_HELD, 'xp 250'], goto: 'a2_20b' },
  lose: { effects: [...GAO_IF_LOST, 'hp 1'], goto: 'a2_20b' },
  fled: { effects: [...GAO_IF_LOST], goto: 'a2_20b' },
};
const BREACH_START = [{ if: 'flag.ration_fighters', then: ['heal 1d8'] }];

export const SCENES = {
  a2_01: {
    id: 'a2_01',
    title: '两年',
    chapter: '第二幕 · 孤城',
    art: 'load_26',
    text: [
      '鳝鱼田那一仗过去两年了。仙界是东洲中部一片多雾的山地，山里修正道的各门各派统称侠客。两年前，侠客在鳝鱼田的水田里迎战命令秩序，大败。命令秩序是大地精的军国，由狼、猪、狮三令合成，不拜神，也不给不肯服从的人留位置。',
      '战后他们没有直接来打侠岛，而是一座山门一座山门地收拾北边。千丝庙和千蹴门登了记，缴了兵器。御犛门的本山旧牛宫去年陷落，掌门陆真带着残部退到了这里。云雾师门养的雾让他们折了不止一队步军，又拖住了一年。',
      '今年开春，大元帅莫古翁的黑狼旗到了游侠河北岸。侠岛上的镇子烧了，能走的人都进了江流堡。这座堡建在江心的石岛上，是高首座那一派的本山。高首座是当今的武林首座，也就是各派名义上的共主，各派立过誓，侠岛有难必来救。如今堡里有三千能打的，四千老弱，四面是水，水的外面是三万大军。',
      { if: 'flag.home_stayed', text: '斧柯山被划进了工兵营木场的地界。柴门当年没有下山打仗，山门保住了，门里的人却被征去砍自家的栗树。砍下来的大料顺水运到了北岸。' },
      { if: 'flag.home_marched && !flag.home_band_lost', text: '柴门当年下山的二十几个人跟着你进了堡，斧子都还在手里。' },
      { if: 'flag.home_band_lost', text: '柴门在堡里只有六个人。两年前下山的二十几个，从鳝鱼田回来的就是这六个。' },
      { if: 'flag.saved_eel_disciples', text: '鳝鱼田还有四十个人，是你从田埂上接应出来的。他们现在听柳蘅的。' },
      { if: 'flag.saved_wounded', text: '那年用义贼坞的船运走的伤员，有一半养好了伤，回到了墙上。' },
      { if: 'flag.terms_asked', text: '傲山的权掌门回了南边。你替他送过一封信，问命令秩序要什么，回信只有一行：登记，缴械，点名。他带着那封信走了，走之前没有劝任何人跟他走。' },
      { if: 'is.immortal', text: '堡里人人瘦了一圈。陆真的手上多了三道疤，高首座的头发白了。你没有变。鳝鱼田那天划破的衣服，补丁已经洗旧了，补丁下面的皮肉却是当晚就长好的。' },
    ],
    first: ['world gates -1', 'world folk -1', 'world order +1', 'date 1450年3月', 'loc 侠岛 · 江流堡', 'codex jiangliubao'],
    next: 'a2_02',
  },

  a2_02: {
    id: 'a2_02',
    title: '堡里的规矩',
    loc: '江流堡 · 斋堂',
    text: [
      '江流堡的斋堂原本坐得下三百个僧人，现在挤着十几派的人。各派分桌吃饭，守墙也是各守一段。高首座把掌门们召到这里议事。他五十多岁，是个只会侍弄土和草木的法师，当上首座靠的是辈分。今天要定三件事：墙归谁管，粮归谁管，谁说了算。',
      { if: 'flag.leader_zhu', text: '戟林的朱掌门仍是盟主，也就是战时号令各派的人。她的枪法是当今第一，可鳝鱼田那一仗是她领着打输的，如今肯听她调遣的不到一半。' },
      { if: 'flag.leader_gao', text: '高首座兼着盟主，也就是战时号令各派的人。他清楚自己不会打仗，把调度交给了肯干的人，自己去管梯田。' },
      { if: '!flag.leader_zhu && !flag.leader_gao', text: '两年前的大会没有立盟主。如今仍然没有人能号令各派，各段墙各管各的。' },
      '议到最后，墙是这样分的：朱掌门的戟林守北墙，陆真的御犛门守南坡，舞镝门掌门尚真的三百弓手守东墙和水门，室利遗民的首领摩尼迦带着她的六百人作预备。柴门人少，分到了西墙最矮的一段。',
      { if: 'flag.raghu_marshal', text: '罗怙被推为城防的调度。提名的是摩尼迦，附议的是陆真。陆真说，各打各的亏，她在旧牛宫已经吃够了。' },
      { if: 'party.liuheng', speaker: '柳蘅', text: '鳝鱼田的人跟柴门守一段。西墙矮，矮墙要用不怕近身的人。这件事我定了，你不用谢我。' },
      { if: 'party.raghu', speaker: '罗怙', text: '我要南坡下面那块空地当校场。三千人敲三种锣，吹五种哨。夜里墙上出了事，没有人分得清该往哪边跑。' },
      { if: 'flag.a2_jivaka_joins', text: '散会时，一个背着藤药箱的虎人僧医在门口等你。他叫耆婆，是个行脚僧，修的一路叫谦仆道，这一路的规矩是替人做事，不问对方是谁。堡里的伤棚这两年一直是他在管。' },
      { if: 'party.jivaka', speaker: '耆婆', text: '西墙最矮，伤的人会最多。我把药箱搬过去，省得你们抬着人满堡找我。' },
    ],
    first: [
      'var time =4', 'var grain =2',
      { if: 'flag.boats_grain', then: ['var grain +1'] },
      { if: 'flag.raghu_marshal', then: ['world league +1'] },
      { if: '!party.jivaka && !flag.jivaka_left', then: ['flag a2_jivaka_joins', 'companion +jivaka', 'quest q_jivaka start', 'codex jivaka'] },
    ],
    choices: [
      {
        text: '提议各段墙听同一种锣，夜里由一处调度',
        effects: ['rep sects -1', { if: 'party.raghu', then: ['approval raghu +1'] }],
        result: '斋堂里静了一下。尚真说，舞镝门的弓手只认舞镝门的锣。朱掌门说可以试，但戟林的人不归别人点名。这件事没有议成，可是散会以后，有三派的管事来问你那种锣怎么敲。',
        goto: 'a2_03',
      },
      {
        text: '接下西墙，请各派照老规矩各守各的一段',
        effects: ['rep sects +1'],
        result: '掌门们都松了一口气，这是他们听得惯的话。陆真拍了拍你的肩，说矮墙交给柴门，她放心，砍柴的人知道哪里该下斧子。',
        goto: 'a2_03',
      },
      {
        text: '先问粮账：七千张嘴，存粮够吃多久',
        effects: ['rep commons +1'],
        result: '管粮账的是义贼坞的坞主萧英。她说省着吃，能吃到明年夏天，再往后要看首座的梯田一年能收几季。{?flag.boats_grain:她朝你点了点头：当年你让她把船拿来运粮，仓里因此多出一季的谷子。|}坐在后排的老弱里有人小声说，总算有人先问这个。',
        goto: 'a2_03',
      },
    ],
  },

  a2_03: {
    id: 'a2_03',
    title: '石堤',
    loc: '江流堡 · 北墙',
    text: [
      '从北墙的垛口望出去，对岸的工地看得清清楚楚。命令秩序的工兵营正从岸边往江里筑一道石堤，一筐一筐的碎石倒进水里，堤已经伸出了几十步。堤后的木场上立着几副巨大的木架，比寻常的砲高出三倍。',
      '江流堡在江心，寻常的砲从岸上打不到。他们的办法是把堤筑过来，把砲架到堤头上。堤筑到哪一天，砲立起来是哪一天，堡破就在那一天前后。墙上的人都想知道这个日子。',
      { if: "origin != 'deserter' && !party.yaze && !flag.yaze_refused && !flag.yaze_vouched", text: '高首座让人把后院竹笼里的雅泽提到了墙上。她是狼令工兵营的队正，大地精，锋爪部陷落后自己走到哨卡前投降，一直关到今天。她扶着垛口看了一刻钟，然后报了数。' },
      { if: "origin != 'deserter' && !flag.yaze_refused && (party.yaze || !flag.yaze_vouched)", speaker: '雅泽', text: '石堤每天进四尺。砲架用栗木，大料要干透，不然一发力就裂。木场上晾的料够做五架。两年，前后差不出三个月。' },
      { if: "origin != 'deserter' && !party.yaze && !flag.yaze_refused && !flag.yaze_vouched", text: '陆真说，这个大地精算得再准，也该关回笼子里去。高首座看着你。三年前没有人替她作保，今天要不要她，由你定。' },
      { if: "origin == 'deserter'", text: '堤头上有个女军官在看图样，身后跟着两名拿绳尺的兵。那是狼令工兵营的队正雅泽，卡祖的姐姐。当年照军法亲手把弟弟交出去上镣的就是她。这道堤是她那个营的活。' },
      { if: "origin == 'deserter' && party.kazu", speaker: '卡祖', text: '她走路还是先迈左脚。你同墙上的人说一声，别朝她射箭，行吗。我知道射不到，可我还是想请你说一声。' },
    ],
    first: ['codex siege_engines'],
    choices: [
      {
        text: '放雅泽出笼，由你作保，归你看管',
        if: "origin != 'deserter' && !party.yaze && !flag.yaze_refused && !flag.yaze_vouched",
        effects: ['flag yaze_vouched', 'flag knows_two_years', 'companion +yaze', 'quest q_yaze start', 'codex yaze', 'rep sects -1', { if: 'party.liuheng', then: ['approval liuheng -1'] }],
        result: '笼门是你亲手开的。雅泽在笼里关得太久，站直了以后先扶了一下墙。她没有道谢，问的是另一件事：你们这边替人作保，被保的人出了事，是保人一个人受罚，还是连坐。她要先弄清楚自己会连累谁。',
        goto: 'a2_04',
      },
      {
        text: '送她回笼子，堡里用不着大地精',
        if: "origin != 'deserter' && !party.yaze && !flag.yaze_refused && !flag.yaze_vouched",
        effects: ['flag yaze_refused', 'flag knows_two_years', 'rep sects +1'],
        result: '雅泽自己转过身，走在押她的两名弟子前面。下墙以前她回头又看了一眼石堤，说了最后一句：洪根统领不赶工，也不误工，你们不用盼她出错。她报的数，墙上的人都记住了。',
        goto: 'a2_04',
      },
      {
        text: '自己估算：石堤和砲架还要多久',
        once: true,
        check: {
          skill: 'investigation', dc: 13, alt: ['nature'], party: true,
          mods: [
            { if: 'flag.knows_timber', n: 2, why: '你见过他们在斧柯山量大料' },
            { if: "origin == 'deserter'", n: 1, why: '你在军中见过工兵营干活' },
          ],
        },
        ok: {
          text: '你盯着堤头看了三个早晨，记下每天多出来的那一截，又数了木场上晾着的料垛。堤每天往前长的那一截几乎一样长，湿栗木要晾两年才撑得住砲的力道。照这个算法，堡还有两年。',
          effects: ['flag knows_two_years'],
        },
        fail: {
          text: '你看得出堤在一天一天往前长，却算不出它哪一天到。江面有多宽，水有多深，砲要多粗的料，这些数目你一样也没有。',
        },
      },
      {
        text: '下墙，回柴门守的西墙',
        if: "!(origin != 'deserter' && !party.yaze && !flag.yaze_refused && !flag.yaze_vouched)",
        effects: [{ if: 'party.yaze', then: ['flag knows_two_years'] }],
        goto: 'a2_04',
      },
    ],
  },

  a2_04: {
    id: 'a2_04',
    title: '西墙',
    loc: '江流堡 · 柴门守的西墙',
    date: '1450年',
    text: [
      '柴门守的是西墙最矮的一段，墙根下就是江水。围城的第一年，对岸没有攻过一次城。他们只做一件事：筑堤。每天清早，你在墙上都能看见那道石堤比昨天又长出一截。',
      { if: 'var.time >= 1', text: '堡里要办的事有六件，每一件都有人来找你。人手和日子只够办四件，顾不上的只能由它去。' },
      { if: 'var.time <= 0', text: '江上起了冬雾，对岸的石堤已经伸到了江心。今年能办的事都办完了。斋堂的钟在召各派议事。' },
      '钟楼下面支着一张长案，江流寺的库僧坐在案后。各派用不上的兵器、甲胄和从墙下缴来的东西都在他那里登记、调换。',
    ],
    shop: {
      name: '江流寺的库僧',
      blurb: '堡里的兵器、甲胄和药都归他登记，缴获的东西他也收。',
      stock: ['healing_potion', 'greater_healing_potion', 'bandage', 'antidote', 'alchemist_fire', 'chain_shirt', 'scale', 'shield', 'longbow', 'heavy_crossbow', 'command_halberd'],
      markup: 1.2,
    },
    choices: [
      { text: '去南坡的梯田，定下口粮怎么分', if: 'var.time >= 1', once: true, goto: 'a2_05' },
      { text: '去东仓，查夜里的火和那支箭书', if: 'var.time >= 1', once: true, goto: 'a2_06' },
      { text: '带人泅过江，夜袭北岸的木场', if: 'var.time >= 1', once: true, goto: 'a2_07' },
      { text: '去校场，处置擅离岗位去比武的弟子', if: 'var.time >= 1', once: true, goto: 'a2_08' },
      { text: '去水门，押一趟义贼坞的夜船', if: 'var.time >= 1', once: true, goto: 'a2_09' },
      { text: '去地牢，定下四十名俘虏的处置', if: 'var.time >= 1', once: true, goto: 'a2_10' },
      {
        text: '在墙根下的窝棚里睡足一夜',
        once: true,
        effects: ['rest long'],
        result: '柴门的人替你值了一夜的岗。你醒来的时候天已经大亮，对岸倒石头的声音隔着江传过来，同每天一样。',
      },
      {
        text: '询问柳蘅：鳝鱼田的人守矮墙是否习惯',
        if: 'party.liuheng', once: true,
        effects: ['approval liuheng +1'],
        result: '柳蘅说鳝鱼田的人是在泥里练出来的，脚下是湿石头反而站得稳。她停了停，又说这两年她常去校场旁边看罗怙操练，只看，不下场。队列她看懂了。师父要是早几年看懂，田埂上不会只剩十几个人。她让你别把这句话告诉别人。',
      },
      {
        text: '询问罗怙：广室城当年怎样守了五个月',
        if: 'party.raghu', once: true,
        effects: ['approval raghu +1'],
        result: '罗怙说守城的道理只有三条：水，粮，换岗。广室城的井在内城，粮吃到第五个月才断，换岗的锣从头到尾没有乱过，城最后是饿破的。他说这座堡不缺水，粮有首座的梯田，他放心不下的是第三条。',
      },
      {
        text: '替耆婆去库房领药和干净的布',
        if: 'party.jivaka', once: true,
        effects: ['approval jivaka +1', 'item +bandage'],
        result: '库僧起初不肯多给，说伤棚上个月领的还没有用完。你把耆婆列的单子念了一遍：四十个俘虏，三百多个孩子，墙上每天抬下来的人。库僧照单发了。耆婆点过数，分给你一卷，说西墙用得上。',
      },
      {
        text: '询问雅泽：对岸筑堤的人她认不认识',
        if: 'party.yaze', once: true,
        effects: ['approval yaze +1'],
        result: '雅泽说领头的是工兵营统领洪根，五十岁，教过她算土方。洪根每天进四尺，下雨进四尺，死了人也进四尺。她说堡里的人天天盼对岸出错，那还不如盼江里发大水。说完她接着去修西墙上那架坏了的弩。',
      },
      {
        text: '教卡祖认各派的旗，看墙上的岗哨',
        if: 'party.kazu', once: true,
        effects: ['approval kazu +1'],
        result: '卡祖学得很认真，每认一面旗，都要问这一派的规矩是什么。认到舞镝门的箭旗时，他说东墙的弓手夜里换岗比别的墙勤。他没有别的意思，只是照你教的办法数了数。',
      },
      { text: '入冬了，回斋堂议事', goto: 'a2_11' },
    ],
  },

  a2_05: {
    id: 'a2_05',
    title: '梯田与口粮',
    loc: '江流堡 · 南坡的梯田',
    text: [
      '江流堡的南坡凿着一层层梯田，从墙根一直排到坡顶的寺院。高首座挽着裤腿站在水田里。他是个法师，天赋只在土和草木上，念不顺一句打仗的口诀，却能让稻子在石缝里一年收三季。七千张嘴靠这几十层田多撑了一年。',
      '粮还是不够。管船和粮账的是义贼坞的坞主萧英，六十多岁，她那一坞人几代都在替百姓偷运粮食。她把账摊在田埂上：照现在的吃法，存粮撑不到后年开春。要么守墙的三千人多吃一份，老弱减半。要么人人一样，守墙的人饿着肚子上墙。',
      { speaker: '高首座', text: '我会种菜。堡里七千张嘴，我能让他们多吃一年。怎么分，我定不了。两本账我都看过，哪一本我都下不了手。' },
      { speaker: '萧英', text: '饿着的兵守不住墙，墙破了，老弱一样活不成。可是先饿死的要是孩子，墙上的人守的又是什么。两句都是实话，你挑一句。' },
      { if: 'is.god && !flag.a2_god_rice', text: '田埂外面排起了队。堡里的老弱捧着谷种，请你摸一摸。高首座从田里直起腰，笑着问你能不能让稻子长得快一点。他种了三十年地，一年收三季，已经是他那句口诀的尽头。' },
      { if: 'flag.a2_god_rice', text: '南坡的田这个月收了两次。萧英说粮够吃到后年秋天了，分法还是得定：定下来的是规矩，往后各派都要照着办。' },
    ],
    first: ['var time -1', 'codex gao'],
    choices: [
      {
        text: '把手按进田里，试试让稻子今晚就抽穗',
        if: 'is.god', tag: '神', once: true,
        effects: ['flag a2_god_rice', 'flag god_revealed', 'var grain +2', 'world folk +2', 'rep commons +1'],
        result: [
          '萧英的账就摊在田埂上，算到后年开春，后面是空的。高首座问那句话的时候是笑着问的，他没有指望你答应。你卷起裤腿下了田，把一只手按进泥里，试了试。泥是凉的。你直起腰，说明天早上再看。',
          '第二天清早，守夜的僧人把斋堂的钟敲乱了。最下面三层田的稻子一夜之间抽了穗，穗头把稻秆压得弯到了水面上，昨天傍晚它们还是刚分的秧。排队的老弱挤在田埂上，没有一个人敢下去碰。高首座蹲在田边看了很久，掐下一粒放进嘴里嚼了嚼。他说他种了三十年，没有见过这样不讲道理的。然后他问你，坡顶那几层能不能也按一下。',
          '你顺着田埂一层一层按了上去。那个月堡里收了两次稻子，斋堂的粥立得住筷子。萧英把粮账从头重算了一遍，算完把“后年开春”那一行划掉，在旁边写了一个新的年份。她说她偷运了五十年粮，第一次看见粮食自己往仓里走。',
        ],
      },
      {
        text: '下田帮高首座照看秧苗，多抢一季收成',
        once: true,
        check: {
          skill: 'nature', dc: 13, alt: ['arcana'], party: true,
          mods: [
            { if: "is.caster || class == 'druid'", n: 2, why: '高首座教了你一句唤醒种子的口诀' },
            { if: "bg == 'laborer' || bg == 'hunter'", n: 1, why: '你干惯了地里的活' },
          ],
        },
        ok: {
          text: '你跟着高首座在田里泡了一个月，补田埂，分秧，夜里守着水口。坡顶那几层从来没有收过第三季的田，今年收了。萧英在账上添了一仓谷子。',
          effects: ['var grain +1'],
        },
        fail: {
          text: '你插的秧没有活过半个月。高首座没有怪你，自己把那两层田重新种了一遍，只是说这件事急不来，草木不听号令。',
        },
      },
      {
        text: '定下：守墙的人每天多吃一份',
        effects: ['flag ration_fighters', 'world league +1', 'world folk -1', { if: 'party.raghu', then: ['approval raghu +1'] }, { if: 'party.jivaka', then: ['approval jivaka -1'] }],
        result: '各派的掌门都点了头，这是两年里他们第一次没有争。守墙的人碗里多了一勺干的。{?flag.a2_god_rice:仓里有新谷，老弱的粥也是稠的，只是少一勺。萧英照你说的记了账。|老弱的粥稀得照得见人影，领粥的队伍一天比一天安静。萧英照你说的记了账，记完把笔搁下，很久没有再拿起来。}',
        goto: 'a2_04',
      },
      {
        text: '定下：老弱同守墙的人吃一样的定量',
        if: "faction != 'people'",
        effects: ['flag ration_equal', 'world folk +1', 'world league -1', { if: 'party.jivaka', then: ['approval jivaka +1'] }],
        result: '斋堂里的粥从此只有一种稠度。孩子们的脸色好了一些。墙上的怨言也多了：戟林的人说他们扛着枪站一夜，吃的同坐着念经的一样。有两派的管事开始私下替自家弟子留粮。',
        goto: 'a2_04',
      },
      {
        text: '让出自己那一份，带头吃老弱的定量',
        if: "faction == 'people'", tag: '济世',
        effects: ['flag ration_equal', 'world folk +1', { if: 'party.jivaka', then: ['approval jivaka +1'] }],
        result: '你定下人人一样，然后当着各派的面把自己的碗换成了老弱用的小碗。柴门的人第二天也换了，再过几天，鳝鱼田和室利遗民的桌上也都是小碗。墙上有人饿得发牢骚，可是没有人好意思去找掌门告状。',
        goto: 'a2_04',
      },
    ],
  },

  a2_06: {
    id: 'a2_06',
    title: '箭书',
    loc: '江流堡 · 东仓',
    text: [
      '东仓在夜里起了火，等到扑灭，半仓谷子已经烧成了炭。守仓的僧人说门锁完好，火是从里面点着的。第二天清早，有人在东墙的墙根下捡到一支箭，箭杆上缠着一张纸，纸上写着各段墙的人数和换岗的时辰。这支箭没有射出去，是失手掉在那里的。',
      '堡里有人在向对岸递消息。斋堂里马上有人说，这是大地精干的。',
      { if: "origin == 'deserter'", text: '他们说的是你。你是从命令秩序那边逃过来的兵，在堡里住了两年多，仍然有人隔着桌子叫你“那边来的”。{?party.kazu:卡祖坐在你旁边，把两只手都缩进了袖子。|}' },
      { if: "origin != 'deserter' && party.yaze", text: '他们说的是雅泽。{?flag.yaze_vouched:替她作保的是你，矛头也就指着你。|}' },
      { if: "origin != 'deserter' && !party.yaze", text: '他们说的是后院竹笼里那个大地精女军官，尽管她两年多没有出过笼门。' },
      '舞镝门的掌门尚真主张把堡里的外人先关起来，室利人和南边来的行脚僧都算。舞镝门修正矢道，是东边以弓箭闻名的一派，他的三百弓手守着东墙和水门。萧英说关人容易，可要是关错了，真递消息的那个只会更放心。',
      { if: 'party.yaze', speaker: '雅泽', text: '要是我写，不会用纸。纸在江上受潮，字会花。军中递这种消息，用的是刻了道的竹片。' },
    ],
    first: ['var time -1', 'var grain -1'],
    choices: [
      {
        text: '查验那支箭：箭杆、箭羽、粘法',
        once: true,
        check: {
          skill: 'investigation', dc: 13, alt: ['perception'], party: true,
          mods: [
            { if: "class == 'ranger' || bg == 'hunter'", n: 2, why: '你自己粘过箭羽' },
          ],
        },
        ok: {
          text: '箭羽是三片鹅翎斜着粘的，粘口上压了一道细丝线。你把各派的箭一支一支借来比过，整个堡里只有一派这样粘：舞镝门。这支箭也可能是别人拾去用的，但它至少是从东墙的箭囊里出来的。',
          effects: ['flag clue_arrow'],
        },
        fail: {
          text: '你在各派的箭囊里翻了一个上午，看不出这支箭同别的有什么两样，倒是得罪了不少人。戟林的一个管事说，砍柴的查起弓箭来了。',
          effects: ['rep sects -1'],
        },
      },
      {
        text: '盘问守仓的人：起火那一夜谁来过',
        once: true,
        check: {
          skill: 'insight', dc: 13, alt: ['persuasion'],
          mods: [
            { if: 'flag.saw_red_hand', n: 2, why: '你记得三年前那只红色的手' },
          ],
        },
        ok: {
          text: '守仓的僧人起初只说没有外人来过。你换了个问法：那一夜墙上有什么同平常不一样。他想起来了，起火的那一更，东墙的岗哨换过一次，比平常早，值更的簿子上没有记。东墙是舞镝门的。',
          effects: ['flag clue_ledger'],
        },
        fail: {
          text: '守仓的僧人被你问急了，说他守了十一年仓，从来没有丢过一粒米，如今倒成了被审的人。他去找高首座哭了一场。你什么也没有问出来。',
          effects: ['rep commons -1'],
        },
      },
      {
        text: '当众担保：要查就照证据查，不照出身查',
        if: 'party.yaze || party.kazu', once: true,
        effects: ['rep sects -1', { if: 'party.yaze', then: ['approval yaze +1'] }, { if: 'party.kazu', then: ['approval kazu +1'] }],
        result: '你在斋堂里站起来，说了这句话。尚真看了你一眼，说砍柴的倒是护短。没有人再提关人的事，可也没有人过来同你坐一桌。{?party.yaze:雅泽等到众人散去才开口，她说照条令，作保的人不必替被保的人说话，你多做了一步。|}{?party.kazu:卡祖把手从袖子里拿了出来。|}',
      },
      { text: '把查到的记在心里，回西墙', goto: 'a2_04' },
    ],
  },

  a2_07: {
    id: 'a2_07',
    title: '木场',
    art: 'ev_fireball',
    loc: '游侠河北岸 · 木场',
    text: [
      '北岸的木场堆着做砲架的栗木大料，一垛一垛码在棚子下面晾着。这样粗的料要晾两年才能上架。烧掉它，对岸的砲就得从砍树重新等起。你带着一队水性好的人，在没有月亮的夜里泅过了游侠河。',
      '木场里干活的不全是大地精。拉锯、扛料的是人，是北边登了记的各派弟子，被征来服役，夜里就睡在料垛旁边的草棚里。看守他们的是工兵营的兵和一头座狼。座狼是大地精的坐骑，比狼大一圈，鼻子很灵。',
      { if: 'flag.home_stayed', text: '草棚里有柴门的人。{?flag.fengchun_alive:领着他们拉锯的是大师兄冯椿，他瘦了一圈，肩上磨出了厚茧。|你认得其中两个人落斧的架势，那是斧柯山上教出来的。}' },
      { if: 'party.kazu', speaker: '卡祖', text: '营里那一排灯，左数第三顶是姐姐的帐子。她睡得晚，灯也灭得晚。我们别从那一侧走。' },
      { if: 'is.god', text: '你其实用不着带这一队人。江水、看守和座狼都拦不住你，烧掉一座木场，是你一个人一刻钟的事。' },
    ],
    first: ['var time -1'],
    choices: [
      {
        text: '带队贴着料垛摸进去，先解决看守',
        check: {
          skill: 'stealth', dc: 13, party: true,
          mods: [
            { if: "origin == 'deserter'", n: 1, why: '你知道工兵营怎样排夜哨' },
            { if: 'flag.knows_timber', n: 1, why: '你见过他们的木场怎么布置' },
          ],
        },
        ok: {
          text: '你们踩着锯末走到了离看守十步远的地方，座狼才抬起头。',
          combat: YARD_FIGHT,
        },
        fail: {
          text: '风向变了。座狼先闻到了你们，一声长嚎，草棚和营房都亮起了灯。一只火油罐砸在你脚边，溅起来的火烧着了你的裤腿。',
          effects: ['damage 1d6'],
          combat: YARD_FIGHT,
        },
      },
      {
        text: '让别人留在南岸，一个人过江，把木场里被征的人全带回来',
        if: 'is.god', tag: '神',
        effects: ['flag god_burned_yard', 'flag yard_burned', 'flag frames_burned', 'flag yard_kin_freed', 'flag god_revealed', 'world order -2', 'world league +1', 'rep home +2'],
        result: [
          '看守木场的是工兵营的一个团，一千来人，四角有哨楼。被征来拉锯的各派弟子有六百多，名字都写在木场的名册上，逃走一个，他的山门就照军法连坐。同来的人说，能烧掉一垛料就算没有白来。你让他们留在南岸，自己走过了江面。',
          '栅门口的哨兵喊了口令，你没有答。他的矛刺在你胸口上，矛杆断成了两截。座狼咬住你的小腿，又松了口，夹着尾巴退到了围栏边。你走到料棚下面，把晾了一年多的栗木大料一垛一垛点着，又把立着的两副砲架推倒，拖进了火里。工兵团的旗官照条令吹了集合。一千人在火光里列好了队，哨子又响了一遍，没有一个人往前走。',
          '你进了账房，把木场的名册扔进最近的一垛火，然后走到草棚前面，说船在江边。{?flag.home_stayed && origin == \'sect\':草棚里有人先认出了你手里那把樵斧，然后才认出你。|}{?flag.home_stayed && flag.fengchun_alive:柴门的大师兄冯椿放下了锯子。他说他这两年每天都在想怎样把这座木场点了，没想到是这么个点法。|}六百多人踩着料垛的灰走到江边，列着队的工兵给他们让出了一条路。萧英的船接了三趟。',
          '火烧了一夜，堡里的人都上了北墙看。名册没有了，军法要照名字办事，斧柯山和别的登了记的山门没有一座被连坐。对岸备了两年的砲料一根也没有剩下。带回来的六百多人第二天就上了墙。',
        ],
        goto: 'a2_04',
      },
    ],
  },

  a2_07b: {
    id: 'a2_07b',
    title: '火',
    text: [
      '刨花堆的火窜上了料棚。晾了一年多的栗木烧起来几乎没有烟，只有一片白亮的火，隔着江都看得见。营里的锣响了，赶来的兵还要一会儿才到。草棚里服役的人都跑了出来，站在火光里看着你们，没有一个人去提水。',
      { if: 'flag.home_stayed', text: '柴门的人围了过来。{?origin == \'sect\':他们先认出的是你手里那把樵斧，然后才认出你。|}{?flag.fengchun_alive:冯椿|领头的师兄}说，名册上有他们每个人的名字，他们一走，斧柯山上剩下的人要照军法连坐。年轻的几个想跟你走。他自己不走。' },
      { if: "faction == 'vengeance'", text: '木场尽头立着两副已经上了横梁的砲架，离火头还有五十步。营里来的兵正朝这边跑。' },
    ],
    choices: [
      {
        text: '多留一刻，把那两副砲架也点着',
        if: "faction == 'vengeance' && !flag.frames_burned", tag: '雪耻', once: true,
        check: {
          skill: 'athletics', dc: 14, alt: ['acrobatics'],
          mods: [{ if: 'is.martial', n: 1, why: '你扛得动整桶火油' }],
        },
        ok: {
          text: '你扛着一桶火油爬上了第一副砲架的横梁，把油从上往下浇，又跳到第二副上。两副架子烧成了两支火把。赶来的兵离你只剩二十步时，你从架子上跳进了江里。',
          effects: ['flag frames_burned', 'world order -1'],
        },
        fail: {
          text: '你只来得及把油泼上第一副架子的底座，一排弩箭就到了。一支钉进了你的肩膀。火在湿木头上烧了一会儿，自己灭了。',
          effects: ['hp -8'],
        },
      },
      {
        text: '带愿意走的柴门同门一起泅回堡里',
        if: 'flag.home_stayed',
        effects: ['flag yard_kin_freed', 'rep home +1'],
        result: '七个年轻的跟着你下了水。{?flag.fengchun_alive:冯椿|那位师兄}站在岸上，替他们把留下的斧子一把一把收起来。他说山上的事他去顶，让你回去告诉师弟们，劈柴的时候腰别塌。',
        goto: 'a2_04',
      },
      {
        text: '把同门留下，不让斧柯山上的人受连坐',
        if: 'flag.home_stayed',
        effects: ['item +bandage', { if: 'party.raghu', then: ['approval raghu +1'] }, { if: 'party.liuheng', then: ['approval liuheng -1'] }],
        result: '你没有带走任何人。{?flag.fengchun_alive:冯椿|那位师兄}把草棚里攒下的一卷干净布塞给你，说墙上用得着。年轻的几个看着你下水，有一个追到了水边，被他拽了回去。',
        goto: 'a2_04',
      },
      {
        text: '趁营里的兵赶到以前，撤回江里',
        if: '!flag.home_stayed',
        goto: 'a2_04',
      },
    ],
  },

  a2_07c: {
    id: 'a2_07c',
    title: '被赶回江里',
    text: [
      '你们只点着了最外面的一垛。营里的兵来得比预想的快，一排盾把你们从料棚前面一步一步推回了江里。你是被同去的人拖着游回南岸的，回头看时，那一垛火已经被沙土压灭了。',
      '第二天，木场四周多了一圈木栅，夜哨加了一倍。这条路走不通了。',
    ],
    next: 'a2_04',
  },

  a2_08: {
    id: 'a2_08',
    title: '军法',
    loc: '江流堡 · 校场',
    text: [
      '南坡下的校场上，室利的老校尉罗怙每天教各派的人做三件事：轮岗，换防，听同一种锣。{?flag.raghu_marshal:他是各派推出来的城防调度，这是他分内的事。|他没有名分，肯来的人是冲着鳝鱼田的教训来的。}昨夜出了事。戟林的一名弟子同御犛门的人有旧怨，两人约在北墙下比武，各自离了岗，那一段墙空了半个时辰。',
      '对岸没有趁机上来，这一次没有。今天两个人被带到校场中间，一个额角青了，一个嘴唇破了，都站得笔直，都不认为自己有错。照仙界的规矩，有怨当面了断，是正大光明的事。',
      '罗怙同大地精打了四十年仗，他要求照军法办。朱掌门和陆真都在场，两位掌门难得意见一致：这是江湖恩怨，各派的弟子由各派的师父管，轮不到外人动棍子。',
      { speaker: '罗怙', text: '我不管他们谁有理。墙上少一个人，旁边的人就要多看一段。昨夜对面要是上来了，先死的是旁边的人。' },
      { speaker: '朱掌门', text: '戟林的弟子犯了错，我回去让他跪三天。当众打四十棍，打的是戟林的脸。往后谁还肯把人交给校场。' },
    ],
    first: ['var time -1', { if: 'party.raghu', then: ['quest q_raghu stage 3'] }],
    choices: [
      {
        text: '劝两位掌门：由她们自己开口认罚',
        once: true,
        check: {
          skill: 'persuasion', dc: 14, alt: ['insight'],
          mods: [
            { if: 'rep.sects >= 3', n: 2, why: '各派敬你几分' },
            { if: 'flag.zhu_backed', n: 1, why: '朱掌门记得你替她说过话' },
            { if: 'is.martial', n: 1, why: '你自己也是练武的人，知道面子的分量' },
          ],
        },
        ok: {
          text: '你没有讲军法，讲的是面子：外人动棍子是伤掌门的脸面，掌门自己下令，是治家严。朱掌门想了一会儿，对陆真说，要打就一起打，谁也别说谁护短。陆真答应了。',
          effects: ['flag a2_masters_agree'],
        },
        fail: {
          text: '陆真听了一半就打断了你。她说，一个守矮墙的，管得未免太宽。朱掌门没有她那么直，只说这件事不劳柴门费心。',
        },
      },
      {
        text: '照军法办：当众各打四十棍，撤下墙去挑水',
        effects: [
          'flag law_harsh', 'world league +1',
          { if: '!flag.a2_masters_agree', then: ['rep sects -1'] },
          { if: 'party.raghu', then: ['approval raghu +1'] },
          { if: 'party.liuheng', then: ['approval liuheng -1'] },
        ],
        result: '{?flag.a2_masters_agree:棍子是两位掌门自己下令打的。|棍子是罗怙的人打的，两位掌门背过了身。}四十棍打完，两个人被扶下去，第二天起在南坡挑水。从那以后，夜里的墙上没有再空过一段。{?party.liuheng:柳蘅说有怨当面了断是侠客的本分，为这个挨棍子，她看不下去。可她也承认，那两个人不该挑自己当值守墙的时辰去比武。|}',
        goto: 'a2_04',
      },
      {
        text: '交还各自的掌门，按门规管教',
        effects: [
          'flag law_lenient', 'rep sects +1',
          { if: 'party.raghu', then: ['approval raghu -1', { if: 'approval.raghu <= 0', then: ['flag raghu_resigned', 'world league -1'] }] },
        ],
        result: '两位掌门各自把人领了回去。戟林的那个跪了三天，御犛门的那个被罚去磨了半个月的刀。{?flag.raghu_resigned:罗怙当天把校场的锣交还给了高首座。他说，军法管不到的队伍他教不了，他还留在西墙，只是不再教了。|罗怙照常在校场敲锣，来的人比从前少了两成。他说，下一次空出来的那段墙，对面未必还会放过。}',
        goto: 'a2_04',
      },
    ],
  },

  a2_09: {
    id: 'a2_09',
    title: '夜船',
    loc: '江流堡 · 水门',
    text: [
      '水门开在堡的东南角，门洞里只容得下一条小船。义贼坞的船工能在没有月亮的夜里贴着南岸的芦苇把船撑进来。命令秩序在江上拉了铁索，放了巡船，每个月只有两三夜走得通。',
      '今夜走得通。坞主萧英蹲在门洞的石阶上，身边泊着六条空船。船小，一趟只能办一样：要么去下游把藏在芦苇荡里的粮运进来，要么把堡里的孩子运出去。堡里有三百多个孩子，最小的还抱在怀里。船工说，孩子不能出声，出了声，一船人都回不来。',
      '守水门的是舞镝门的弓手。门洞上方的箭楼里点着一盏遮了三面的灯，是给船工认门用的。',
      { speaker: '萧英', text: '粮进来，七千人多吃半个月。孩子出去，往后堡里少三百张嘴，墙塌的那天也少三百个跑不动的。我只管撑船，装什么你说。' },
    ],
    first: ['var time -1'],
    choices: [
      {
        text: '开船以前，留意水门的岗哨和箭楼的灯',
        once: true,
        check: {
          skill: 'perception', dc: 14, alt: ['investigation'], party: true,
          mods: [
            { if: 'flag.clue_ledger', n: 2, why: '你知道东墙的岗换得蹊跷' },
            { if: 'flag.saw_red_hand', n: 1, why: '你一直记着那只红色的手' },
          ],
        },
        ok: {
          text: '你同船工对了一遍这几个月的日子。上个月有一夜，箭楼的灯比约定的时辰早熄了一刻，那一夜江上的巡船正好不在。船工以为是弓手打了瞌睡，没有声张。可是巡船不在的夜晚，对岸的人比堡里的人知道得更早。',
          effects: ['flag clue_watergate'],
        },
        fail: {
          text: '箭楼上的弓手照规矩同你对了口令，灯也亮得好好的。你没有看出什么不对。',
        },
      },
      {
        text: '押船去下游，把芦苇荡里的粮运进来',
        check: {
          skill: 'stealth', dc: 13, alt: ['athletics'], party: true,
          mods: [{ if: 'flag.boats_grain', n: 2, why: '船工走熟了这条粮路' }],
        },
        ok: {
          text: '六条船贴着芦苇去，压着水线回。天亮以前，最后一袋谷子扛进了水门。萧英在门洞里数完了袋子，才把一直攥着的篙放下。',
          effects: ['var grain +1'],
          goto: 'a2_04',
        },
        fail: {
          text: '回程时巡船提前折了回来。走在最后的一条船被火箭射中，连人带粮沉在铁索外面。别的船为了走得快，把一半的粮袋推下了江。运进来的只够补上路上的消耗，你的手臂上多了一道箭伤。',
          effects: ['hp -4'],
          goto: 'a2_04',
        },
      },
      {
        text: '押船把堡里的孩子送出去',
        check: {
          skill: 'stealth', dc: 13, alt: ['athletics'], party: true,
          mods: [{ if: 'flag.boats_villages', n: 2, why: '下游的村子备着接人的船' }],
        },
        ok: {
          text: '孩子们嘴里都含着一小块饴糖，是高首座用最后一点麦芽熬的。六条船来回走了三趟，没有一个孩子出声。最后一船离开门洞时，墙上站满了人，也没有一个人出声。',
          effects: ['flag children_out', 'world folk +1', 'rep commons +1', { if: 'party.jivaka', then: ['approval jivaka +1'] }],
          goto: 'a2_04',
        },
        fail: {
          text: '第二趟出了事。一个孩子在铁索旁边哭了出来，巡船的灯立刻转了过来。你跳下水，把那条船推进了芦苇，自己挨了一篙。走成的只有一半，剩下的孩子被领回了斋堂。船工说这条水路还能再试，只是要等下个月。',
          effects: ['flag children_out', 'hp -4'],
          goto: 'a2_04',
        },
      },
    ],
  },

  a2_10: {
    id: 'a2_10',
    title: '俘虏',
    loc: '江流堡 · 地牢',
    text: [
      '江流堡的地牢凿在石岛的根上，潮气很重。里面关着四十来个俘虏，有大地精的步军，也有血歌的兽人。血歌是命令秩序的奴隶氏族，每次攻城都被赶在最前面。这些人一多半带着伤，是两年里陆续从墙下拖回来的。',
      '他们每天吃掉的粮够二十个孩子吃。御犛门的掌门陆真站在牢门口。她的山门去年陷落，门下的弟子死了七成，她的话说得很直。',
      { speaker: '陆真', text: '杀了，尸首扔到对岸去，让他们看看。我的人在旧牛宫被俘的，一个也没有回来。粮是给活人吃的，给自己人吃的。' },
      '{?party.jivaka:耆婆|伤棚的虎人僧医耆婆}正蹲在牢里替一个兽人换药。陆真的话他都听见了，手上没有停。靠墙坐着一名断了腿的大地精旗官，旗官管着八队兵，是这些俘虏里军阶最高的。他看着你，等你开口。',
      { if: 'party.jivaka', speaker: '耆婆', text: '这一个的腿再有十天就能下地。你们定你们的。定下来以前，我先把这一圈布缠完。' },
    ],
    first: ['var time -1'],
    choices: [
      {
        text: '用军中的话同那名断腿的旗官交谈',
        if: 'is.hobgoblin', tag: '大地精', once: true,
        effects: ['flag a2_banner_talk', 'rep command +1'],
        result: '旗官听见你的口音，背挺直了一些。他问你，侠客这边的操典是不是真的那么乱：各派敲各派的锣，掌门说了话弟子可以不听。你说是。他想了一会儿，说这样的队伍照理撑不过一个月，他想不通这两年是怎么撑下来的。然后他告诉你，过江谈换俘该找哪一位军官。',
      },
      {
        text: '下令处决全部俘虏，尸首送还对岸',
        effects: [
          'flag prisoners_killed', 'var grain +1', 'rep command -2', 'rep sects +1',
          { if: 'party.yaze', then: ['approval yaze -2'] },
          { if: 'party.kazu', then: ['approval kazu -1'] },
          { if: 'party.jivaka', then: ['flag jivaka_left', 'companion -jivaka', 'quest q_jivaka fail'] },
        ],
        result: '陆真的人当夜动的手。四十来具尸首装了两条船，顺水漂到了石堤下面。对岸没有任何动静，第二天石堤照常往前筑。{?flag.jivaka_left:耆婆把药箱放在牢门口，说他不跟你走了。他没有离开堡，他回了伤棚，从此你去，他只同你抬来的伤者说话。|伤棚的耆婆从此不再同你说话。}',
        goto: 'a2_04',
      },
      {
        text: '留下俘虏，照常给粮给药',
        effects: [
          'flag prisoners_kept', 'var grain -1',
          { if: 'party.jivaka', then: ['approval jivaka +2', 'quest q_jivaka stage 2'] },
          { if: 'party.yaze', then: ['approval yaze +1'] },
        ],
        result: '陆真的脸沉了下来。她说你这是拿孩子的粮喂狼，然后带着人走了。那名旗官用仙界的话说了一句“记下了”，发音很生。{?party.jivaka:耆婆缠完了那一圈布，抬头对你说，往后牢里用的药，他省下自己的口粮去换，不让你为难。|}',
        goto: 'a2_04',
      },
      {
        text: '派人过江，谈用俘虏换回被俘的侠客',
        check: {
          skill: 'persuasion', dc: 14, alt: ['deception'],
          mods: [
            { if: 'flag.knows_command_way', n: 2, why: '你清楚他们的军阶和条令' },
            { if: 'flag.a2_banner_talk', n: 2, why: '旗官告诉了你该找哪一位军官' },
          ],
        },
        ok: {
          text: '对岸答应得很快。命令秩序的条令里有赎还这一条：一名旗官抵十人，伤兵一个抵一个。三天后，二十名被俘的侠客在水门下了船，都瘦得脱了形，都还活着。牢里剩下的俘虏照常给粮。',
          effects: ['flag prisoners_exchanged', 'flag prisoners_kept', 'rep command +1', 'rep sects +1', { if: 'party.jivaka', then: ['approval jivaka +1', 'quest q_jivaka stage 2'] }],
          goto: 'a2_04',
        },
        fail: {
          text: '你派去的人没有找对军官。对岸只肯照最低的价换：重伤的换重伤的，一个抵一个，旗官不在其内。换回来的六个人都抬不上墙。牢里的俘虏还剩三十多个，照常给粮。',
          effects: ['flag prisoners_kept', { if: 'party.jivaka', then: ['quest q_jivaka stage 2'] }],
          goto: 'a2_04',
        },
      },
    ],
  },

  a2_11: {
    id: 'a2_11',
    title: '再等等',
    loc: '江流堡 · 斋堂',
    date: '1450年冬',
    text: [
      '入冬的一个雾夜，义贼坞的船送进来一位客人：边方的使者裴仲明。边方是仙界东边的军国，烟州最能打的一家，国王自称烟州的守护者。三年前在侠岛的大会上，就是这位使者带来了二十车弩和一句“再等等”。',
      '这一次他带来三百支弩箭和另一句话。他站在斋堂中间，对着各派的掌门念完了国书，又用自己的话说了一遍。他四十岁上下，是个文官，袍角还在滴水。',
      { speaker: '裴仲明', text: '王上的兵正在汊津同禁丘对峙。明年开春，禁丘的事一了，王上就发兵西来。我只能把这句话原样带给各位，我没有别的话可带。' },
      '舞镝门的尚真冷笑了一声。镝岔原是舞镝门的地界，二十六年前被边方出兵夺走，至今没有还。高首座谢过了使者，请他坐下喝一碗热粥。满堂的人都在心里算同一件事：明年开春，石堤筑到哪里了。',
      { if: 'flag.god_revealed', text: '国书的末尾比三年前多了一句，裴仲明是看着你念的：王上想请仙人到边方的都城坐一坐，愿以镝岔为礼。尚真的冷笑收了回去，手里的粥碗停在了半空。' },
      { if: 'party.raghu', speaker: '罗怙', text: '我只问一件事。十六年前在吉罗补罗渡口，一万四千边方军先过了河，把室利丢在了对岸。贵国的兵这一次过了河，还回不回头。' },
    ],
    first: ['level 5'],
    choices: [
      {
        text: '当面讲出吉罗补罗渡口那一天的事',
        if: "origin == 'sir'", tag: '室利', once: true,
        effects: ['rep sir +1'],
        result: '你讲了那一天：室利的军队在西岸列阵等友军，等来的是东岸收起的浮桥。裴仲明听完，起身向你行了一礼。他说那年他二十四岁，在渡口的东岸替军官牵马，看见了对岸的烟，没有人告诉他那是什么。他没有替边方辩解一个字。',
      },
      {
        text: '托他把各派的秘笈带去边方保管，以防堡破后失传',
        effects: ['flag manuals_to_bianfang', 'rep bianfang +1', 'rep sects -1'],
        result: '十几派的拳谱、枪谱和心法抄本装了两只樟木箱，封条上盖着首座的印。有几位掌门是红着眼睛把抄本交出来的，戟林的枪谱朱掌门没有交。裴仲明写了收据，一式两份。他说，这两只箱子他会当成国书一样护送。',
        goto: 'a2_12',
      },
      {
        text: '请他留下随行的二十名边方弩手',
        check: {
          skill: 'persuasion', dc: 15,
          mods: [
            { if: 'flag.bianfang_pledge', n: 2, why: '你手里有他盖过印的承诺' },
            { if: 'rep.bianfang >= 2', n: 2, why: '边方的人记得你的好处' },
            { if: 'flag.took_crossbows', n: 1, why: '当年是你出面收下了他的弩' },
          ],
        },
        ok: {
          text: '裴仲明先是摇头，想了想又改了口。他说，弩手是王上的兵，他无权调遣，可是使者有权留下护卫看守国礼。三百支弩箭就是国礼。二十名弩手留在了堡里，他一个人坐船走了。',
          effects: ['flag bianfang_crossbows', 'rep bianfang +1'],
          goto: 'a2_12',
        },
        fail: {
          text: '裴仲明摇了头。弩手是王上的兵，少一个回去，他都交代不了。他把自己的斗篷留给了斋堂里一个发抖的孩子，这是他能做主的东西。',
          goto: 'a2_12',
        },
      },
      {
        text: '请他带话：明年开春不来，就不必来了',
        effects: ['rep bianfang -1', 'world league +1'],
        result: '斋堂里静了片刻，然后陆真带头拍了桌子，十几派的人跟着拍。裴仲明等声音落下去，说这句话他会一个字不改地带到。那天夜里各派没有分桌，把粥锅抬到了一处。',
        goto: 'a2_12',
      },
    ],
  },

  a2_12: {
    id: 'a2_12',
    title: '谁去',
    loc: '江流堡 · 议事的石室',
    date: '1451年春',
    text: [
      '开春了，边方没有来。石堤过了江心，站在北墙上已经看得清堤头工兵的脸。议事的石室里只点了一盏灯，高首座、朱掌门、陆真和萧英都在。他们定下了一件事：派人突围，去南边求援。',
      '仙界南边的剑虚寺、傲山、金虎寺离战火最远，那里的人还没有见过一个大地精，手里有人，也有粮。去的人要认得路，说得动人，还得回得来。朱掌门说她走不开：{?flag.leader_zhu:她是盟主，盟主出了堡，墙上的人会以为她逃了|北墙离石堤最近，她一走，戟林的人没有人压得住}。高首座看着你。',
      { speaker: '高首座', text: '你见过他们怎样打仗，也在堡里饿过这一年。南边的人不信我们的信，他们得亲眼看见一个从这里出去的人。' },
      '这一去少说三个月。你走以后，西墙要交到一个人手里。',
    ],
    choices: [
      {
        text: '把西墙交给罗怙，请他照军中的办法守',
        effects: ['flag wall_raghu', { if: 'party.raghu', then: ['approval raghu +1'] }],
        result: '罗怙绕着西墙走了一圈，用脚步量了垛口的间距。他说，你回来的时候，这段墙会比现在高三尺。人他不敢保证一个不少，他只保证每一个都死在自己的位置上。',
        goto: 'a2_13',
      },
      {
        text: '把西墙交给柳蘅和鳝鱼田的四十个人',
        if: 'party.liuheng',
        effects: ['flag wall_liuheng', 'approval liuheng +1'],
        result: '柳蘅本来要跟你出堡，滑鳝道的闭气功过铁索最合用。她想了想，把短矛往垛口上一靠，说矮墙归她。她叫你早去早回，回来的时候别走西墙：她的人夜里看见水里有影子，是先扎了再问的。',
        goto: 'a2_13',
      },
    ],
  },

  a2_13: {
    id: 'a2_13',
    title: '夜渡',
    loc: '游侠河 · 南岸的芦苇荡',
    text: [
      '你带着八个水性好的人，在没有月亮的夜里从水门下了江，贴着南岸的芦苇往下游泅。江面上横着命令秩序拉的铁索，索上挂着铜铃和铁刺。岸上是狼骑的巡哨，隔一百步一堆火，每堆火旁都有步军、斥候和座狼。',
      '座狼是大地精的坐骑，比狼大一圈，隔着半条江也闻得见人的气味。铁索正对着一堆火。要过去，就得先放倒火旁的这几个，不能让他们吹响哨子。从水下摸过铁索，能绕到他们背后。',
      { if: 'party.liuheng && !flag.wall_liuheng', speaker: '柳蘅', text: '铁索下面有三尺空当。你们抓着我的腰带，憋住气，别蹬水。在鳝鱼田，这是入门第一年练的东西。' },
    ],
    choices: [
      {
        text: '让柳蘅带路潜过铁索，从背后动手',
        if: 'party.liuheng && !flag.wall_liuheng',
        effects: ['approval liuheng +1'],
        combat: { ...REEDS_FIGHT, specials: [CHAIN_SPECIAL_EEL, WHISTLE_SPECIAL] },
      },
      {
        text: '趁巡哨换岗，摸向最近的那堆火',
        combat: { ...REEDS_FIGHT, specials: [CHAIN_SPECIAL_CHECK, WHISTLE_SPECIAL] },
      },
    ],
  },

  a2_13b: {
    id: 'a2_13b',
    title: '座狼',
    text: [
      '{?flag.a2_lost_two:你们过了江，可是少了两个人。一个被座狼拖进了芦苇，一个中了箭，沉在铁索下面，没有再浮上来。|你们过了江，八个人一个不少。}身后的哨子终究还是响了。',
      '南岸是连绵的丘陵，再往南走十天才是傲山。天亮以前，后面传来了座狼的嚎声，它们咬住了你们的气味。狼骑不会追进深山，可是在丘陵里，人跑不过四条腿的东西。',
    ],
    choices: [
      {
        text: '带队蹚着溪水走，断掉座狼追的气味',
        check: {
          skill: 'survival', dc: 13, alt: ['nature'], party: true,
          mods: [
            { if: "class == 'ranger' || bg == 'hunter'", n: 2, why: '你知道猎物怎样甩掉猎犬' },
            { if: "origin == 'sect'", n: 1, why: '这样的山沟你从小走惯了' },
          ],
        },
        ok: {
          text: '你们在一条山溪里逆水走了半夜，又踩着一片野蒜地穿了出去。座狼的嚎声在溪口转了几圈，往东去了。十天以后，你们看见了傲山的石峰。',
          goto: 'a2_14',
        },
        fail: {
          text: '座狼没有被溪水骗过去。你们被追着在丘陵里兜了两天的圈子，干粮丢了一半，最后是靠一场雨才脱了身。到傲山的时候，每个人的脚都是烂的。',
          effects: ['hp -5'],
          goto: 'a2_14',
        },
      },
    ],
  },

  a2_14: {
    id: 'a2_14',
    title: '南边',
    art: 'ev_oni_fortress',
    loc: '仙界南部 · 傲山',
    text: [
      '傲山的寺院修在几根石柱一样的山峰顶上，峰与峰之间只有索桥相连。这一派修晴空宗，把谈话看得同练武一样重，在这里谈了几百年天。仙界南边几派的头面人物都被请来了：傲山的权掌门，剑虚寺守剑会的雍会首，金虎寺的一位虎人长老。',
      '雍会首背着一把用黑布裹着的剑。那是空刃，一把能斩断法术的剑，守剑会世世代代只做一件事，就是守着它。他们请你坐下，听你讲完了江流堡的事：石堤，梯田，七千张嘴{?flag.a2_lost_two:，还有沉在铁索下面的两个人|}。没有人打断你。',
      '然后权掌门替大家答了话。南边不打算北上。',
      { speaker: '权掌门', text: '南边的人不会排着队去江心送死。等他们进了山，我们一个一个地同他们打，那是我们会的打法。你们守了一年，我敬重。可我不能拿这份敬重去换弟子的命。' },
      { speaker: '雍会首', text: '剑不离山。这是守剑会的第一条规矩，比首座的印还要老。' },
    ],
    first: ['codex kongren'],
    choices: [
      {
        text: '同权掌门立约：堡里立了盟主就举三堆火，南边出人',
        once: true,
        effects: ['flag rw_beacon_pact'],
        result: '权掌门想了想，答应了。他说三百年没有立成的东西，他不信这两年立得成，所以这句话他答应得起。雍会首替他补了一句：南边三派在游侠河南岸的丘陵里有三座空着的下院，离江流堡两天的路，今年入冬起会有人住。那些人是去看北边的墙哪一天塌的。看见三堆火，他们就到南岸。',
      },
      {
        text: '请雍会首解开黑布，让你看一眼空刃',
        if: 'is.caster', tag: '施法者', once: true,
        effects: ['flag a2_saw_blade'],
        result: '他解开了黑布的一角。剑身是黑的，不反光。离剑三步，你身上的法术一下子没了着落，口诀念得出来，却什么也接不上，同泼了水的炭火一样。雍会首把布重新裹好。他说大地精的镣是同一种东西做的，他们打听这把剑已经不是一年两年了。',
      },
      {
        text: '应权掌门之邀，同他推一次手',
        if: "class == 'monk'", tag: '武僧', once: true,
        effects: ['flag a2_pushed_hands'],
        result: '晴空宗的推手不较力，只听对方的劲往哪里去。你们的手腕搭在一起转了十几圈，谁也没有把谁推出去。权掌门收了手，说你的劲里有饿出来的急，也有守出来的稳，这两样南边的弟子都没有。他说他想让他们见一见。',
      },
      {
        text: '照虎人的礼数，向金虎寺的长老问候',
        if: "race == 'harimari'", tag: '虎人', once: true,
        effects: ['flag a2_tiger_kin'],
        result: '你低下头，让长老闻了闻你的额角，这是虎人之间认亲的礼数。长老问起北边的锋爪部，问那些幼徒还剩多少。你照实说了。他的耳朵往后贴了一下，说金虎寺同锋爪部分家一千年，到底是一窝里出来的。',
      },
      {
        text: '恳求南边各派：给江流堡人，也给粮',
        check: {
          skill: 'persuasion', dc: 15,
          mods: [
            { if: 'world.league >= 4', n: 2, why: '堡里的各派如今肯听同一个号令' },
            { if: 'rep.sects >= 3', n: 2, why: '各派的掌门敬你几分' },
            { if: 'flag.bianfang_pledge', n: 2, why: '那张盖印的纸就是等别人的下场' },
            { if: 'flag.a2_pushed_hands', n: 2, why: '权掌门同你推过手' },
            { if: 'flag.a2_saw_blade', n: 1, why: '雍会首把你当成懂行的人' },
            { if: 'flag.a2_tiger_kin', n: 1, why: '金虎寺的长老替你说了话' },
          ],
        },
        ok: {
          text: '{?flag.bianfang_pledge:你把边方那张盖了印的承诺拍在桌上，说这就是等别人的下场。|你没有再求他们。你只说，江流堡破了以后，下一道墙就是他们的山门。}权掌门没有改口，可是他转过身，问堂下的弟子有没有人愿意去。站起来的有二百人，三派的都有，都很年轻。雍会首拨了三十担粮。',
          effects: ['flag south_volunteers', 'rep sects +1'],
          goto: 'a2_15',
        },
        fail: {
          text: '权掌门听你说完，让人抬出了三十担粮。他说这是南边三派凑的，人他一个也不能给。堂下有几个年轻弟子站了起来，被各自的师父看了一眼，又坐下了。雍会首送你过索桥，一路没有再开口，到桥头才说了一句：粮吃完以前，想好往哪里退。',
          effects: ['flag south_grain'],
          goto: 'a2_15',
        },
      },
    ],
  },

  a2_15: {
    id: 'a2_15',
    title: '回堡',
    loc: '游侠河南岸的山脊',
    date: '1451年夏',
    text: [
      '回程走了一个月。{?flag.south_volunteers:二百名南边的年轻弟子跟在你身后，每人背着一袋谷子。他们一路上话很多，到了游侠河南岸的山脊上，都安静了。|南边给的粮由挑夫挑着，押粮的只有你们几个。到了游侠河南岸的山脊上，挑夫们放下了担子。}从这里看得见江流堡。',
      '石堤已经伸到离堡一箭远的地方。堤面上有一小队骑座狼的人在慢慢地走，领头的穿一身黑甲，发髻梳得一丝不乱。他走几步就停下来，同身边的女军官说几句话，女军官指着堤头的木桩回答他。',
      '那是命令秩序的大元帅莫古翁，人称黑狼。他来看他的堤。隔得太远，你听不见他说什么，只看见他下了座狼，蹲下去用手按了按堤面的石头，然后朝江流堡的北墙看了很久。',
      '天黑以后，义贼坞的船在芦苇里接应。人和粮要分几趟送进水门。铁索还在，巡船也还在。',
    ],
    choices: [
      {
        text: '分三趟，趁巡船掉头的空当送人和粮进水门',
        check: {
          skill: 'stealth', dc: 14, alt: ['survival'], party: true,
          mods: [
            { if: 'flag.children_out', n: 1, why: '船工送孩子时走熟了这条水路' },
            { if: 'flag.boats_grain', n: 1, why: '义贼坞的船一直在往堡里运粮' },
          ],
        },
        ok: {
          text: [
            '三趟都走成了。最后一袋谷子扛进门洞的时候，东边的天刚发白。{?flag.south_volunteers:南边来的二百个人站在斋堂前面，堡里的人围着他们看，像看一样已经忘了的东西：没有挨过饿的人。|}',
            '{?flag.wall_liuheng:柳蘅在水门里接你，手上缠着布。这几个月西墙挨了两次夜袭，都是从水里摸上来的，鳝鱼田的人在湿石头上把他们一个一个扎了回去。她说墙没有丢，人少了五个。|}{?flag.wall_raghu:罗怙在水门里接你。西墙加高了三尺，垛口改成了室利的样式，一个人能看住两个人的宽度。这几个月的事他报得很简短：夜袭一次，打退了。墙上饿死过人，这件事他也没有瞒你。|}',
          ],
          effects: ['var grain +1', { if: 'flag.south_grain', then: ['var grain +1'] }],
          goto: 'a2_16',
        },
        fail: {
          text: [
            '第二趟被巡船撞见了。火箭落在粮船上，船工砍断了缆绳，一半的粮沉进了江里。{?flag.south_volunteers:南边来的弟子不熟水路，在铁索旁边乱了队，折了三成。活着进了水门的人，有好几个当夜就坐在墙根下发呆。|}',
            '{?flag.wall_liuheng:柳蘅在水门里接你，手上缠着布。她说西墙挨了两次夜袭，墙没有丢，人少了五个。她看了看你带回来的东西，没有问另一半在哪里。|}{?flag.wall_raghu:罗怙在水门里接你。他说西墙加高了三尺，夜袭一次，打退了。他看了看进门的人和粮，说少了也得守，转身去找萧英重排口粮。|}',
          ],
          effects: ['flag convoy_half', 'hp -4'],
          goto: 'a2_16',
        },
      },
    ],
  },

  a2_16: {
    id: 'a2_16',
    title: '堤头',
    loc: '江流堡 · 北墙下的石滩',
    date: '1451年秋',
    text: [
      '秋天水浅，江心露出了大片石滩。石堤的堤头离北墙只剩四十步，中间的水最深处才到腰。这天清早，血歌的兽人从堤头下了水。血歌是命令秩序的奴隶氏族，棕皮的兽人，每一仗都被赶在最前面。他们要在北墙下面抢一块立足的地方，好让后面的人架梯子。',
      '血歌的酋长布罗瓦格抱着胳膊站在堤上，没有下来。堤后面是排得整整齐齐的大地精步军，一个也没有动。守北墙的戟林昨夜刚打退一次佯攻，朱掌门派人到西墙来借人。你得带人下到石滩上去。',
      { if: 'party.raghu', speaker: '罗怙', text: '看清楚，下水的全是兽人。兽人死多少，大地精都不心疼。这笔账他们算得过来，我们算不过来。' },
      { if: 'is.greenskin', text: '布罗瓦格在堤上认出了你。他用拳头捶了一下自己的胸口，这是兽人向值得一打的对手行的礼。{?is.hobgoblin:一个大地精站在侠客那一边，他显然觉得这件事很有意思。|}' },
    ],
    choices: [
      {
        text: '照兽人的礼数，捶胸向布罗瓦格回礼',
        if: 'is.greenskin', tag: '绿皮', once: true,
        effects: ['rep command +1', 'rep sects -1'],
        result: '你捶了一下胸口。堤上的兽人吼了一声，下水的那些也跟着吼。墙上的侠客不懂这是什么意思，有人以为你在同对面打暗号。布罗瓦格朝石滩抬了抬下巴：礼行过了，打吧。',
      },
      {
        text: '带柴门和鳝鱼田的人下石滩',
        if: '!(flag.south_volunteers && !flag.convoy_half) && !flag.bianfang_crossbows && rep.sir < 2',
        combat: { ...SHOAL_FIGHT, allies: [{ id: 'xia_disciple', n: 2 }] },
      },
      {
        text: '叫上南边来的弟子，一起下石滩',
        if: 'flag.south_volunteers && !flag.convoy_half',
        combat: { ...SHOAL_FIGHT, allies: [{ id: 'xia_disciple', n: 3 }] },
      },
      {
        text: '让边方弩手在墙上压住堤头，再下石滩',
        if: 'flag.bianfang_crossbows',
        combat: { ...SHOAL_FIGHT, allies: [{ id: 'xia_disciple', n: 2 }, { id: 'crossbowman', n: 2, name: '边方弩手' }] },
      },
      {
        text: '请摩尼迦的室利老兵在石滩上列盾',
        if: 'rep.sir >= 2',
        combat: { ...SHOAL_FIGHT, allies: [{ id: 'xia_disciple', n: 2 }, { id: 'sir_veteran' }] },
      },
    ],
  },

  a2_16b: {
    id: 'a2_16b',
    title: '石滩之后',
    text: [
      '{?flag.shoal_held:石滩守住了。兽人退回了堤上，浅水里漂着他们留下的人。布罗瓦格朝石滩这边看了一会儿，转身走了。|石滩丢了。兽人在墙根下垒起了一道齐胸高的石垒，你是被人架着从软梯撤回墙上的。布罗瓦格下了堤，站到了石垒后面。}堤后面的大地精步军从头到尾没有动过。',
      { if: 'flag.shoal_held', text: '伤棚的虎人僧医耆婆背着药箱下到了水边。他先把自己人一个一个翻过来看，然后走向那些还在动的兽人，抓住其中一个的胳膊往回拖。墙上有人骂了起来。' },
      { if: 'flag.shoal_held', speaker: '耆婆', text: '这三个还有气。肠子没有破，能活。你们要骂就骂，骂完了下来一个人，替我抬脚。' },
      { if: '!flag.shoal_held', text: '石滩上躺着没来得及撤上来的人，有侠客，也有兽人。入夜以后，兽人把两边的尸首分开摆好，自己人的抬回了堤上，侠客的留在墙根下，身上的东西一样没有动。' },
    ],
    choices: [
      {
        text: '趁枯水带柴门的人摸到堤下，数清拦石的木桩',
        once: true,
        check: {
          skill: 'stealth', dc: 13, alt: ['athletics'], party: true,
          mods: [
            { if: "origin == 'sect'", n: 2, why: '栗木桩怎么打，你最清楚' },
            { if: 'party.yaze', n: 1, why: '雅泽知道工兵营怎样排桩' },
          ],
        },
        ok: {
          text: '石堤是碎石垒的，两侧各靠一排栗木桩拦着，桩是斧柯山的料。中段有三十丈压在江底的淤泥上，桩打得最密，吃的力也最重。你们数清了桩，又把高首座给的一袋葛藤种塞进了桩缝里。他说过，这东西在石头里也长。',
          effects: ['flag rw_piles', 'xp 50'],
        },
        fail: {
          text: '你们数清了中段的桩，也把高首座给的那袋葛藤种塞进了桩缝。回来的路上被堤上的哨兵听见了动静，一排弩箭扫过水面，你的背上擦了一道。',
          effects: ['flag rw_piles', 'hp -4'],
        },
      },
      {
        text: '下去搭把手，把还有气的兽人抬进伤棚',
        if: 'flag.shoal_held',
        effects: ['rep sects -1', 'rep commons +1', { if: 'party.jivaka', then: ['approval jivaka +1'] }, { if: 'party.yaze', then: ['approval yaze +1'] }],
        result: '你抬着兽人的脚走上软梯，戟林的人把脸转了过去。三个兽人里活下来两个。其中一个醒来以后说，血歌总是先上，先上的人死得多，也先看见好对手。他问耆婆，今天在石滩上领着侠客守滩的那个人叫什么名字。他问的是你。',
        goto: 'a2_17',
      },
      {
        text: '只抬自己人，兽人的伤者留在石滩上',
        if: 'flag.shoal_held',
        effects: ['rep sects +1', { if: 'party.jivaka', then: ['approval jivaka -1'] }],
        result: '你叫人收了软梯。耆婆一个人拖不动三个，他拖回来一个，另外两个天黑以前断了气。他没有同你争，回伤棚的路上从你身边走过去，药箱的带子勒进了肩膀的毛里。',
        goto: 'a2_17',
      },
      {
        text: '夜里缒下墙，把自己人的尸首收回来',
        if: '!flag.shoal_held',
        check: { skill: 'stealth', dc: 13, alt: ['athletics'], party: true },
        ok: {
          text: '你们缒下去四个人，一趟一趟把尸首捆在绳上吊回墙头。石垒后面的兽人听见了动静，有一个站起来看了看，又坐下了。天亮前，十一个人都回到了墙里。',
          effects: ['rep sects +1'],
          goto: 'a2_17',
        },
        fail: {
          text: '绳子磨断了一根，摔下去的声音惊动了堤上的大地精哨兵。一排弩箭扫过墙根，你的腿上中了一支。尸首只收回来一半。',
          effects: ['hp -5'],
          goto: 'a2_17',
        },
      },
      {
        text: '封死北墙通往石滩的便门，从此不再下石滩',
        if: '!flag.shoal_held',
        effects: [{ if: 'party.raghu', then: ['approval raghu +1'] }, { if: 'party.liuheng', then: ['approval liuheng -1'] }],
        result: '北墙根上有一道小门，守墙的人平时从那里下石滩。这道便门用条石砌死了。{?party.raghu:罗怙说这是对的，丢了的地方不要再拿人去填。|}墙根下的尸首在那里躺了三天，后来是兽人挖坑埋的。',
        goto: 'a2_17',
      },
    ],
  },

  a2_17: {
    id: 'a2_17',
    title: '内奸',
    loc: '江流堡 · 东墙的箭楼',
    text: [
      { if: 'flag.clue_arrow || flag.clue_ledger || flag.clue_watergate || flag.suspect_east_wing', text: '你手里的线索指向同一个地方。{?flag.clue_arrow:那支箭书的箭羽是舞镝门的粘法。|}{?flag.clue_ledger:东仓起火的那一更，东墙的岗换过一次，没有记档。|}{?flag.clue_watergate:水门的灯有一夜提前熄了，那一夜巡船正好不在。|}{?flag.suspect_east_wing:1447 年在侠岛，你亲眼看见那个裹着破布、露出一只红色的手的大地精说客从舞镝门住的院子里出来。|}守东墙和水门的正是舞镝门。你上了东墙的箭楼，去见掌门尚真。' },
      { if: 'flag.clue_arrow || flag.clue_ledger || flag.clue_watergate || flag.suspect_east_wing', text: '尚真五十多岁，正在灯下给一张弓上弦。他听你说完，没有否认，也没有叫人。他说 1447 年春天，狮令的说客就来过了，许的是一句话：舞镝门不动手，山门不动。鳝鱼田那天撤走侧翼弓手的是他，烧东仓、递箭书的也是他。' },
      { if: 'flag.clue_arrow || flag.clue_ledger || flag.clue_watergate || flag.suspect_east_wing', speaker: '尚真', text: '二十七年前边方抢我的镝岔，四十派里没有一派替舞镝门说过一句话。我不欠你们的。我保住了舞镝门的山门和三百个人。你呢，你保住了谁。' },
      { if: 'is.god && (flag.clue_arrow || flag.clue_ledger || flag.clue_watergate || flag.suspect_east_wing)', speaker: '尚真', text: '堡里有仙人坐镇，我照样递了两年的消息。仙人看得住一段墙，看不住三百个人夜里各自在想什么。' },
      { if: 'flag.clue_arrow || flag.clue_ledger || flag.clue_watergate || flag.suspect_east_wing', text: '箭楼下面就是他的三百弓手，东墙和水门都在他们手里。这件事怎样了结，要在天亮以前定下来。' },
      { if: '!(flag.clue_arrow || flag.clue_ledger || flag.clue_watergate || flag.suspect_east_wing)', text: '东仓又起火了。这一次烧掉的是南边运来的谷子和最后一批干菜。守仓的僧人被人从背后打晕，什么也没有看见。上一次的火没有查出结果，这一次也没有。' },
      { if: '!(flag.clue_arrow || flag.clue_ledger || flag.clue_watergate || flag.suspect_east_wing)', text: '各派互相猜疑。戟林说是室利人，室利人说是守东墙的舞镝门，舞镝门的掌门尚真说，早就该把外人都关起来。堡里有人在向对岸递消息，这一点已经没有人怀疑，可是没有一样东西指得出是谁。' },
    ],
    first: [{ if: 'flag.clue_arrow || flag.clue_ledger || flag.clue_watergate || flag.suspect_east_wing', then: ['codex shangzhen'] }],
    choices: [
      {
        text: '带他走上东墙，当着三百弓手问他一句话',
        if: 'is.god && (flag.clue_arrow || flag.clue_ledger || flag.clue_watergate || flag.suspect_east_wing)', tag: '神',
        effects: ['flag traitor_executed', 'flag rw_archers', 'flag god_revealed', 'world league +2', 'world order -1', 'rep sects +1'],
        result: [
          '尚真把话说完了。两年里他递出去的每一份消息都到了对岸，三百弓手夜里各自在想什么，堡里确实没有人清楚。你请他把弓放下，陪你到东墙上走一趟。他笑了笑，跟着你下了箭楼。箭楼下面站的都是他的人。',
          '三百弓手在东墙上站成了两排。你把他做过的事当着他们说了一遍：鳝鱼田那天撤走侧翼的弓手，烧东仓，往对岸射箭书。然后你只问了尚真一句话：这些事是三百个人议过的，还是他一个人定的。',
          '尚真没有答。他看着自己的弟子，等他们像这两年一样替他把话接过去。没有人接。前排有一个人把弓放到了地上，过了一会儿又捡起来，搭上一支箭，对准的是自己的掌门。第二张弓跟着抬了起来，然后是一整排，没有人下令。你伸出手，站在尚真身后的弟子解下一根弓弦递给了你。你亲手把他的两只手绑在了背后，三百个人里没有一个上来拦。',
          '你把他押下东墙，交给各派公议。公议只用了一顿饭的时间。尚真在堡里的校场上死于自己门派的一张弓，这是他自己挑的死法。舞镝门没有因此缴弓罢守，三百弓手一个也没有走，当天夜里就回到了东墙上，把水门的灯重新排了班。从那以后，东墙和水门是堡里守得最严的两处，对岸再没有收到过一个字。',
        ],
        goto: 'a2_18',
      },
      {
        text: '把尚真交给各派公议，当众处死',
        if: 'flag.clue_arrow || flag.clue_ledger || flag.clue_watergate || flag.suspect_east_wing',
        effects: ['flag traitor_executed', 'rep sects +1', 'world league -1'],
        result: '公议只用了一顿饭的时间。尚真在校场上被自己门派的一张弓射死，这是他自己挑的死法。舞镝门的三百弓手当天缴了弓，坐在东墙下面，不肯再为堡里放一支箭。东墙换上了别派的人，没有一个会用箭楼里的床弩。',
        goto: 'a2_18',
      },
      {
        text: '连人带三百弓手，一起赶出水门',
        if: 'flag.clue_arrow || flag.clue_ledger || flag.clue_watergate || flag.suspect_east_wing',
        effects: ['flag traitor_expelled', 'world league +1', 'world order +1'],
        result: '舞镝门的人是排着队走出水门的，弓都带着。墙上的各派看着他们上了对岸的船，没有人放箭，也没有人骂。那天以后，剩下的十几派之间再没有人提“外人”两个字。只是哪一段墙后面有人、哪一段是空的，对岸从此一清二楚。',
        goto: 'a2_18',
      },
      {
        text: '留着他，逼他照你写的往对岸递假消息',
        if: 'flag.clue_arrow || flag.clue_ledger || flag.clue_watergate || flag.suspect_east_wing',
        check: {
          skill: 'deception', dc: 15, alt: ['intimidation'], party: true,
          mods: [
            { if: 'party.yaze', n: 2, why: '雅泽知道军中怎样验消息的真假' },
            { if: 'flag.clue_arrow && flag.clue_ledger', n: 1, why: '你手里的证据不止一样' },
            { if: 'flag.clue_watergate', n: 1, why: '你知道他同对岸怎样约时辰' },
          ],
        },
        ok: {
          text: '你把证据一样一样摆在他的弓旁边，然后说了条件：消息照递，字由你来写。尚真放下了手里的弓，说你比他想的更像他。此后半年，对岸收到的墙防图每一张都差着两段。有两次夜袭扑向了守得最密的地方。',
          effects: ['flag traitor_turned', 'world order -1'],
          goto: 'a2_18',
        },
        fail: {
          text: '尚真答应了。他照你写的递了三次，第四次，他的一名弟子从水门另递了一份真的，连同你逼他的事一起。等你发觉，舞镝门的人已经把证据烧干净了。当着各派的面，你再也指不出他是谁。',
          effects: ['flag traitor_unfound', 'world order +1'],
          goto: 'a2_18',
        },
      },
      {
        text: '加派人手守住剩下的粮仓，这件事只能搁下',
        if: '!(flag.clue_arrow || flag.clue_ledger || flag.clue_watergate || flag.suspect_east_wing)',
        effects: ['flag traitor_unfound', 'var grain -1', 'world order +1'],
        result: '柴门分出四个人去守西仓，别的派也各自守起了各自的粮。从那以后，各派的粮不再入公仓。递消息的人没有再放火，他用不着了。',
        goto: 'a2_18',
      },
    ],
  },

  a2_18: {
    id: 'a2_18',
    title: '换人',
    loc: '江流堡 · 北墙',
    date: '1452年1月',
    text: [
      '围城的第二个冬天。石堤的堤头已经顶到了北墙外的浅滩，堤上的砲架立起了三副。',
      { if: 'var.grain <= 1', text: '堡里的存粮见了底，斋堂开始煮皮带和树皮。{?flag.ration_equal:老弱碗里的东西同守墙的人一样，没有谁比谁先饿倒。|先倒下的是老人和孩子。}' },
      { if: 'var.grain >= 2', text: '堡里的粮还够吃到开春，每人每天两碗稀的。' },
      '这天中午，对岸划过来一条小船，船头站着一名狮令的传令官，举着一块木牌。狮令管着命令秩序的外交和招降。木牌上是狮令元帅巴鲁吉的话：堡里的老弱可以出来六百人，走官道往南，沿途不加害。条件是交回一个人。',
      { if: 'flag.prisoners_killed', text: '木牌的背面多了一行小字：杀俘的人不在赦免之列。' },
      { if: 'party.yaze', text: '要交回的是逃官雅泽。她的旧上司、工兵营统领洪根点名要她。照军法，逃官要押回本营受审。' },
      { if: 'party.yaze', speaker: '雅泽', text: '条令上这叫赎还。一个队正换六百个平民，这个价开得很高，他们会守信。我去。受审是我该受的，我走出军营的那天就清楚。' },
      { if: 'party.kazu', text: '要交回的是萨满卡祖，还有带走他的那个逃兵，也就是你。萨满是大地精对一切施法者的叫法，照军法要锁上寇拉希的镣。寇拉希是一种黑魔晶，能让法术失效。{?origin == \'deserter\':隔着江传话的是雅泽本人。她站在堤头，看了弟弟很久。|}' },
      { if: 'party.kazu', speaker: '卡祖', text: '我去。镣我戴过，我清楚那是什么样。你不用去。我同姐姐说，他们要的是会放火的那个，不是你。' },
      { if: '!party.yaze && !party.kazu', text: '你身边没有他们要的人。传令官把木牌翻过来，念了另一个价：堡里出五十名有名有姓的弟子，放下兵器过江登记，换六百名老弱出堡。' },
    ],
    first: [
      { if: 'var.grain <= 1 && !flag.ration_equal', then: ['world folk -1'] },
      { if: 'party.yaze', then: ['quest q_yaze stage 2'] },
      { if: 'party.kazu', then: ['quest q_kazu stage 3'] },
    ],
    choices: [
      {
        text: '提出用牢里的俘虏换老弱，不交自己人',
        if: "faction == 'people' && flag.prisoners_kept", tag: '济世', once: true,
        check: {
          skill: 'persuasion', dc: 13,
          mods: [
            { if: 'flag.prisoners_exchanged', n: 2, why: '你同他们换过一次俘，没有失信' },
            { if: 'rep.command >= 1', n: 1, why: '对面把你当成可以谈的人' },
          ],
        },
        ok: {
          text: '传令官带着你的话回去了。第二天他又来了，木牌换了一块：俘虏照赎还的条令折算，三十多名俘虏抵六百名老弱，旗官另算。老弱出堡那天，牢里的人也上了船。那名断腿的旗官被抬过你身边时，抬手碰了一下额头。',
          effects: ['flag civilians_out', 'world folk +2', 'rep command +1', { if: 'party.yaze', then: ['approval yaze +1'] }, { if: 'party.kazu', then: ['approval kazu +1'] }, { if: 'party.jivaka', then: ['approval jivaka +1'] }],
          goto: 'a2_19',
        },
        fail: {
          text: '传令官说，木牌上写的条件他无权更改，俘虏的赎还归另一位军官管，要另行报批，报批要一个月。堡里的老弱等不了一个月。木牌上的条件还在那里。',
          effects: ['rep command -1'],
        },
      },
      {
        text: '让雅泽回去，换六百名老弱出堡',
        if: 'party.yaze',
        effects: ['flag yaze_traded', 'flag civilians_out', 'companion -yaze', 'quest q_yaze fail', 'world folk +2', 'rep commons +1'],
        result: '雅泽把修到一半的弩交给了柴门的一个弟子，告诉他还差哪两个零件。她过江那天，六百名老弱从水门上了船，对岸的步军让出了官道，没有一个人伸手。她在堤头回了一次头，朝西墙看的。',
        goto: 'a2_19',
      },
      {
        text: '准卡祖回去，换六百名老弱出堡',
        if: 'party.kazu',
        effects: ['flag kazu_returned', 'flag civilians_out', 'companion -kazu', 'quest q_kazu fail', 'world folk +2', 'rep commons +1'],
        result: '卡祖是自己走上小船的。他在船上把两只手并在一起伸了出去，对岸的兵替他上了镣，只收了他一个，没有再提你。六百名老弱当天出了水门，走官道往南去了。船走远了，他还朝墙上挥了一下戴镣的手。',
        goto: 'a2_19',
      },
      {
        text: '点五十名弟子过江登记，换老弱出堡',
        if: '!party.yaze && !party.kazu',
        effects: ['flag civilians_out', 'world folk +2', 'world league -1'],
        result: '五十个人是各派抽签抽出来的。他们在水门口放下兵器，一个一个上了对岸的船。六百名老弱当天出了堡。墙上的人看着那五十个背影，各派之间好几天没有人说话：谁家抽中的多，谁家抽中的少，各派都记着，只是谁也不肯先提。',
        goto: 'a2_19',
      },
      {
        text: '不换，把木牌原样退回去',
        effects: ['world folk -1', { if: 'party.yaze', then: ['approval yaze +1'] }, { if: 'party.kazu', then: ['approval kazu +1'] }],
        result: '传令官接回木牌，没有多说，照规矩把条件又念了一遍，然后掉转了船头。{?party.yaze:雅泽说你不该为她一个人放弃六百个人。她说完，把那架弩接着修了下去。|}{?party.kazu:卡祖低着头走开了。夜里他问你，那六百个人里要是有人熬不过这个冬天，算不算是他害的。|}那个冬天，斋堂后面的坡上添了很多新坟。',
        goto: 'a2_19',
      },
    ],
  },

  a2_19: {
    id: 'a2_19',
    title: '大砲',
    art: 'load_26',
    loc: '江流堡 · 南坡的梯田',
    date: '1452年4月',
    text: [
      '{?flag.frames_burned:三架大砲在堤头立起来了，另外两副架子当年被烧掉，至今没有补上。|五架大砲在堤头立起来了。}第一块石头有碾盘那么大，落在北墙的墙根上，整座石岛都跟着一震。此后每隔一顿饭的时间就落下一块，白天黑夜不停。',
      { if: 'flag.god_burned_yard', text: '木场那一夜以后，对岸只能用石料场旁边现伐的湿料，这三架砲放不了几天就要换一次轴。从木场带回来的六百人，这一年半都在墙上。' },
      { if: 'flag.yard_burned && !flag.god_burned_yard', text: '木场那一把火逼得他们重新备了一次料，砲比原定的日子晚了四个月。这四个月里，堡里多收了一季稻子，也多埋了一批人。' },
      { if: 'flag.knows_two_years', text: '当年在北墙上算出的工期是两年。大砲真正立起来的日子，同那个算法前后只差了几个月。' },
      { if: 'flag.shoal_held', text: '北墙下的石滩还在自己人手里。砲只能从堤上往墙身打，打不到墙根后面的人。' },
      { if: 'party.liuheng', speaker: '柳蘅', text: '我把名册又包了一层油布。墙塌的时候我要是不在西墙，你记住，它在我怀里，靠左边。' },
      { if: 'party.raghu', speaker: '罗怙', text: '这是我第三次等墙塌。前两次我学到一件事：墙塌的时候最吵，吵过以后，人只听得见离自己最近的那个声音。你得是那个声音。' },
      { if: 'party.jivaka && !is.god', speaker: '耆婆', text: '干净的布快用完了。照这几天抬下来的人数，撑不过十天。布用完以后，我拆被面。' },
      { if: 'party.jivaka && is.god', speaker: '耆婆', text: '你昨晚在伤棚里走了一圈，今天早上我那里空了一半的铺。干净的布第一次有得剩。你几时再来，先说一声，我把重伤的排在门口。' },
      { if: 'party.yaze && !is.god', speaker: '雅泽', text: '几架砲是轮着放的。两块石头之间的空当，够墙上的人搬三块条石。我教他们踩着这个空当修垛口。' },
      { if: 'party.yaze && is.god', speaker: '雅泽', text: '条令里没有给你预备的条目。我替他们想过该怎么写，写不出来。我背了三十年条令，这是第一件让我觉得痛快的事。' },
      { if: 'party.kazu && !is.god', speaker: '卡祖', text: '那声音我听得出是哪一架。左数第二架的绞盘松，放出来的石头总是偏西。偏西就是我们这一段。' },
      { if: 'party.kazu && is.god', speaker: '卡祖', text: '砲石砸在你身上，你连晃都不晃。我想问一件事：我的火要是再练十年，能不能替你挡一块小的。' },
      '墙撑不过这个月。夜里，高首座在南坡的梯田上找到了你。他手里拿着锄头，脚上全是泥。首座是武林名义上的共主，静思堂里那方旧印传了一千多年。照仙界的规矩，谁胜了首座，谁就是新的首座。他问你：墙塌的那天，首座该做什么。',
      { speaker: '高首座', text: '我想了三条路。带着印走，名分就还没有交出去。留下，同这座堡死在一处。或者我自己走出去投降，换堡里的人活命。我是法师，出去以后他们给我戴什么，我清楚。你替我看看，哪一条对得起这七千人。' },
    ],
    first: ['rest short'],
    choices: [
      {
        text: '提出第四条路：不等墙塌，今夜就立盟主，打出堡去',
        req: "is.god || (world.league >= 6 && (flag.south_volunteers || flag.rw_beacon_pact) && (flag.shoal_held || flag.rw_piles))",
        reqText: '需要三样：结盟达到 6。南边有人接应（在傲山求到了志愿弟子，或同权掌门约过举火为号）。摸清了石堤的木桩（守住过北墙下的石滩，或枯水时下去数过桩）',
        effects: [{ if: 'party.raghu', then: ['approval raghu +1'] }, { if: 'party.liuheng', then: ['approval liuheng +1'] }],
        result: '你说还有第四条路。他们围了两年，等的就是墙塌的那一天，那就不让他们等到。高首座听完，把锄头靠在田埂上，在裤腿上擦了擦手。他说这句话他等了五年。他让人去敲斋堂的钟。',
        goto: 'rw_01',
      },
      {
        text: '告诉高首座：墙不会塌，你现在就过江去见大元帅',
        if: 'is.god', tag: '神',
        effects: ['flag gd_siege', 'flag god_revealed'],
        result: '高首座握着锄头看了你一会儿。他说那他今晚不用想那三条路了，田里还有两层稻子要收。他又问你要不要带点干粮。你说不用，天亮以前就回来。',
        goto: 'gd_01',
      },
      {
        text: '劝他带着印走，印先由你替他保管',
        if: "faction == 'mountain'", tag: '守山',
        req: 'flag.children_out || flag.boats_villages', reqText: '需要出堡的船路：夜船送过孩子，或义贼坞备着撤村的船',
        effects: ['flag gao_plan_escape', 'flag seal_kept', 'item +first_seal'],
        result: '你说，山门在，师承就在，印在，首座就在。高首座听完，从怀里摸出一方用旧布包着的石印，放进了你手里。他说他一个种菜的，路上带着这东西反倒招眼。印很凉，比看上去沉。他说墙塌那天他坐萧英的船走，在那以前，田里还有两层稻子要收。',
        goto: 'a2_20',
      },
      {
        text: '劝他带着印走：印在人在，名分就没有交出去',
        if: "faction != 'mountain'",
        req: 'flag.children_out || flag.boats_villages', reqText: '需要出堡的船路：夜船送过孩子，或义贼坞备着撤村的船',
        check: {
          skill: 'persuasion', dc: 14,
          mods: [
            { if: 'rep.sects >= 3', n: 2, why: '各派的掌门敬你几分' },
            { if: 'flag.leader_gao', n: 1, why: '当年是你推他当的盟主' },
            { if: 'world.league >= 5', n: 1, why: '堡里的各派如今肯听同一个号令' },
          ],
        },
        ok: {
          text: '你说，他们围了两年，要的就是静思堂里那个名分。人和印都不在，他们拿到的只是一座空堡。高首座蹲在田埂上想了很久，最后说，那就走。墙塌那天他坐萧英的船，印系在腰上。',
          effects: ['flag gao_plan_escape'],
          goto: 'a2_20',
        },
        fail: {
          text: '高首座听完，摇了头。他说七千人走不了，首座一个人走了，往后这方印盖在哪里都没有人认。他留下。说完他弯下腰，接着去扶那一行被砲声震歪的秧苗。',
          effects: ['flag gao_plan_stand'],
          goto: 'a2_20',
        },
      },
      {
        text: '劝他留下，同江流堡在一起',
        effects: ['flag gao_plan_stand', { if: 'party.liuheng', then: ['approval liuheng +1'] }],
        result: '高首座点了点头，看上去松了一口气。他说他也是这么想的，只是不敢自己说出来，怕别人以为他是走不动。他说墙塌那天他就在这片田里，哪里也不去，这片田他种了三十年。',
        goto: 'a2_20',
      },
      {
        text: '赞成他出去投降，换堡里的人活命',
        effects: ['flag gao_plan_yield', { if: 'party.jivaka', then: ['approval jivaka +1'] }, { if: 'party.liuheng', then: ['approval liuheng -1'] }],
        result: '高首座把锄头靠在田埂上，在裤腿上擦了擦手。他说，镣一戴上，他同草木就再也说不上话了，这件事他怕了两年。可是比起七千人，这笔账不难算。他请你到时候别拦着各派的人骂他，骂一骂，他们心里好过些。',
        goto: 'a2_20',
      },
    ],
  },

  a2_20: {
    id: 'a2_20',
    title: '城破',
    art: 'ev_fireball',
    loc: '江流堡 · 北墙的缺口',
    date: '1452年5月',
    text: [
      '大砲打了二十多天。五月里的一个清早，北墙塌了一段，足有三丈宽，碎石一直滚到江里。烟尘还没有散，对岸的鼓就响了。命令秩序的步军举着盾，踩着碎石往缺口上走，十面盾合成一堵墙，一步不乱。',
      '盾墙后面跟着戴镣的法师。大地精把施法者一律叫作萨满，用寇拉希的镣锁着。寇拉希是黑魔晶，能让法术失效。只有到了攻城的时候，管镣的兵才替他们拧开一环，让火放得出来。',
      { if: 'flag.traitor_unfound', text: '就在这时，东边的水门从里面打开了。舞镝门的弓手掉转了方向，箭从你们的侧后方射了过来。' },
      { if: 'flag.traitor_expelled', text: '对面清楚哪一段墙后面是空的。尚真带过江的那张墙防图，今天用上了。' },
      { if: 'flag.law_lenient', text: '缺口左边那一段墙上的人不见了。那是戟林的弟子，他们去北墙的另一头帮自己的掌门了。' },
      { if: 'flag.ration_fighters', text: '守墙的人这两年每天多吃一份，今天还抡得动兵器。' },
      '缺口后面是南坡最下面的一层梯田，再往后就是斋堂和水门。{?flag.gao_plan_escape:高首座的船泊在水门里，要等天黑才走得成。|}{?flag.gao_plan_yield:高首座说过，等缺口稳住，他就自己走出去。|}缺口守到天黑，水门的船能多走两趟。你站上了碎石堆。',
      { if: 'is.god', text: '三丈宽的口子，你站在哪里，哪里就过不来人。你也可以不站在这里：对岸三万人的大营，你一个人走得过去。' },
    ],
    choices: [
      {
        text: '带柴门和鳝鱼田的人堵住缺口',
        if: '!flag.traitor_unfound && !(flag.raghu_marshal && !flag.raghu_resigned) && !flag.bianfang_crossbows && !flag.prisoners_exchanged',
        effects: BREACH_START,
        combat: BREACH_FIGHT,
      },
      {
        text: '带柴门和鳝鱼田的人堵住缺口，分人盯住水门',
        if: 'flag.traitor_unfound && !(flag.raghu_marshal && !flag.raghu_resigned) && !flag.bianfang_crossbows && !flag.prisoners_exchanged',
        effects: BREACH_START,
        combat: { ...BREACH_FIGHT, enemies: BREACH_FOES_GATE },
      },
      {
        text: '请罗怙调室利老兵上来，在缺口列盾',
        if: '!flag.traitor_unfound && flag.raghu_marshal && !flag.raghu_resigned',
        effects: BREACH_START,
        combat: { ...BREACH_FIGHT, allies: [{ id: 'xia_disciple', n: 2 }, { id: 'sir_veteran', n: 2 }] },
      },
      {
        text: '请罗怙调室利老兵列盾，背后防着水门的箭',
        if: 'flag.traitor_unfound && flag.raghu_marshal && !flag.raghu_resigned',
        effects: BREACH_START,
        combat: { ...BREACH_FIGHT, enemies: BREACH_FOES_GATE, allies: [{ id: 'xia_disciple', n: 2 }, { id: 'sir_veteran', n: 2 }] },
      },
      {
        text: '让边方弩手上两侧的残墙，往缺口里射',
        if: '!flag.traitor_unfound && flag.bianfang_crossbows',
        effects: BREACH_START,
        combat: { ...BREACH_FIGHT, allies: [{ id: 'xia_disciple', n: 2 }, { id: 'crossbowman', n: 2, name: '边方弩手' }] },
      },
      {
        text: '让边方弩手上残墙，先压住水门的弓手',
        if: 'flag.traitor_unfound && flag.bianfang_crossbows',
        effects: BREACH_START,
        combat: { ...BREACH_FIGHT, enemies: BREACH_FOES_GATE, allies: [{ id: 'xia_disciple', n: 2 }, { id: 'crossbowman', n: 2, name: '边方弩手' }] },
      },
      {
        text: '带上换俘换回来的那二十个人，一起上缺口',
        if: '!flag.traitor_unfound && flag.prisoners_exchanged',
        effects: BREACH_START,
        combat: { ...BREACH_FIGHT, allies: [{ id: 'xia_disciple', n: 3 }] },
      },
      {
        text: '带上换回来的那二十个人，背靠背守缺口',
        if: 'flag.traitor_unfound && flag.prisoners_exchanged',
        effects: BREACH_START,
        combat: { ...BREACH_FIGHT, enemies: BREACH_FOES_GATE, allies: [{ id: 'xia_disciple', n: 3 }] },
      },
      {
        text: '不守这道缺口：召齐各派，从缺口打出去，直取堤头',
        req: "is.god || (world.league >= 6 && (flag.south_volunteers || flag.rw_beacon_pact) && (flag.shoal_held || flag.rw_piles))",
        reqText: '需要三样：结盟达到 6。南边有人接应（在傲山求到了志愿弟子，或同权掌门约过举火为号）。摸清了石堤的木桩（守住过北墙下的石滩，或枯水时下去数过桩）',
        effects: ['flag rw_late'],
        result: '你没有往碎石堆上站。你让人去敲钟，敲的是召集各派的那一种。高首座提着锄头从梯田上跑下来，听你说完，只问了一句：你要什么。你说，要所有人今天听同一个号令。',
        goto: 'rw_01',
      },
      {
        text: '走出缺口，踩着石堤过江，一个人去对岸的大营',
        if: 'is.god', tag: '神',
        effects: ['flag gd_siege', 'flag god_revealed'],
        result: '你让身边的人把兵器放下歇一歇。你走下碎石堆，迎着盾墙走过去。最前面的十面盾合成了一堵墙，你从墙中间走了过去，盾还合着。你上了石堤。',
        goto: 'gd_01',
      },
    ],
  },

  a2_20b: {
    id: 'a2_20b',
    title: '黑狼旗',
    loc: '江流堡 · 南坡',
    text: [
      '{?flag.breach_held:缺口守到了天黑。盾墙三次上来，三次被推了下去，碎石堆上分不清是谁的血。|缺口没有守住。盾墙漫过碎石堆的时候，塌下来的半截垛口把你压在了下面。你醒来时，两只手已经被麻绳捆在身后。}{?flag.breach_held:可是堡还是破了。|堡破了。}{?flag.traitor_unfound:水门是从里面开的，东墙一箭未放。|}入夜以后，黑狼旗插上了斋堂的屋顶。',
      { if: 'is.god && flag.breach_held', text: '你今天只守了这一道缺口，别的三面你留给了各派。这是你自己选的：往后的盟约，要靠各派自己打过的仗才立得住。' },
      { if: 'flag.gao_escaped', text: '高首座是天黑以后走的。萧英亲自撑的船，船舱里铺着稻草。{?flag.seal_kept:首座的印在你怀里，他只带走了一包稻种。|首座的印用油布裹着，系在他腰上。}上船以前他回头看了一眼南坡，说那几层田再有半个月就该收了。' },
      { if: 'flag.gao_dead', text: '{?flag.gao_plan_escape:高首座没有走成。缺口丢得太早，船没来得及离开水门。|}高首座死在南坡的梯田上。步军上坡的时候，他拿着锄头站在最下面一层田里，念了他这辈子念得最顺的一句口诀。田里的稻子转眼抽了穗，缠住了第一排兵的脚。第二排兵的矛把他钉在了田里，锄头还握在他手上。' },
      { if: 'flag.gao_chained', text: '高首座是自己走出去的。他穿着种田的短褂，在碎石堆前面站住，把两只手伸了出去。管镣的兵替他锁上了寇拉希的镣。他的肩膀往下一沉，脚边石缝里的一丛草跟着蔫了。对面照约收了兵器，没有屠堡。{?flag.civilians_out:冬天出堡的那六百名老弱，官道上也没有人为难。|}' },
      '活下来的人被赶到一处，一个一个点过数，押上了去侠岛的船。',
    ],
    first: ['world gates -2', 'world order +2', 'codex fall_of_jiangliubao'],
    next: 'a2_21',
  },

  a2_21: {
    id: 'a2_21',
    title: '静思堂',
    loc: '侠岛 · 静思堂前',
    date: '1452年5月末',
    text: [
      '活着的人被带到了侠岛，站在静思堂前的石坪上。五年前，四十多派的掌门就是坐在这块石坪上争谁来当盟主的。静思堂是历代首座清修的地方。首座是武林名义上的共主，仙界的规矩是强者为尊：谁胜了首座，在静思堂住满一个月，谁就是新的首座。',
      '石坪四周站着亲军的甲士。石阶下面摆着一张长案，案后站着狮令元帅巴鲁吉，他面前是一本摊开的名册。{?flag.gao_chained:高首座戴着镣站在长案旁边，低着头。|}',
      '一个穿黑甲的人从石阶上走下来。他五十多岁，发髻梳得一丝不乱，身上没有带兵器。这是命令秩序的大元帅莫古翁，围了江流堡两年的人。他说的是仙界的话，说得很慢，每一个字都咬得很准。',
      { speaker: '莫古翁', text: '你们的规矩：胜了首座的人，在静思堂住满一个月，就是新的首座。我攻破了首座的堡。我今天住进去。我没有改你们一个字。' },
      { speaker: '莫古翁', text: '谁不服，照你们的规矩，现在来。' },
      '石坪上没有人出声。朱掌门握着枪，陆真的手按在斧柄上，两个人都没有动。照规矩，他说的每一句都挑不出错。',
      { if: 'party.liuheng && !is.god', speaker: '柳蘅', text: '他赢了首座，照规矩他就是首座。规矩是我们的。我想了两年，没想出该怎么驳他，那就只剩一个办法。让开，我上去。' },
      { if: 'party.liuheng && is.god', speaker: '柳蘅', text: '你上去。砲石都砸不动你，你怕他什么。你不上，我上。' },
    ],
    first: ['codex moguwon'],
    choices: [
      {
        text: '让柳蘅上去：这是她的本分',
        if: 'party.liuheng && !flag.a2_liuheng_held',
        effects: ['flag liuheng_maimed', 'approval liuheng +1', 'quest q_liuheng stage 3'],
        result: [
          '柳蘅提着短矛走上了石阶。第一招她扎的是咽喉，莫古翁侧了半个身子。第二招她换了水田里的矮步，矛尖从下往上挑，挑断了他胸甲上的一根系带。第三招没有使完。他的左手搭上矛杆，右手握住她的手腕，往外一拧。骨头断的声音，石坪上的人都听见了。',
          '他松开手，退后一步，等她自己站起来。柳蘅用左手捡起了矛，走回你身边，一路没有低头。',
        ],
        goto: 'a2_21b',
      },
      {
        text: '劝住柳蘅：鳝鱼田的名册还在她怀里',
        if: 'party.liuheng && !flag.a2_liuheng_held && approval.liuheng >= 3', once: true,
        effects: ['flag a2_liuheng_held', 'quest q_liuheng stage 3'],
        result: '你只说了一句：靳掌门把名册交给她，是要她带着它走出去的。她的手在矛杆上攥了很久，然后把迈出去的那只脚收了回来。她说这一次她听你的，只这一次。石阶上的人还在等。',
      },
      {
        text: '劝住柳蘅：鳝鱼田的名册还在她怀里',
        if: 'party.liuheng && !flag.a2_liuheng_held && approval.liuheng < 3', once: true,
        check: {
          skill: 'persuasion', dc: 14,
          mods: [
            { if: 'flag.saved_eel_disciples', n: 2, why: '鳝鱼田的四十个人是你接应出来的' },
            { if: 'flag.wall_liuheng', n: 1, why: '你把西墙托付给过她' },
          ],
        },
        ok: {
          text: '你说，靳掌门把名册交给她，是要她带着它走出去的。她瞪着你，胸口起伏了几下，把迈出去的那只脚收了回来。她说这一次她听你的，只这一次。石阶上的人还在等。',
          effects: ['flag a2_liuheng_held', 'quest q_liuheng stage 3'],
        },
        fail: {
          text: [
            '她甩开了你的手，说砍柴的管不到鳝鱼田的事。她提着短矛走上了石阶。第一招扎咽喉，莫古翁侧了半个身子。第二招她换了水田里的矮步，矛尖挑断了他胸甲上的一根系带。第三招没有使完，他握住她的右腕，往外一拧。骨头断的声音，石坪上的人都听见了。',
            '她用左手捡起矛，走了回来，没有看你。',
          ],
          effects: ['flag liuheng_maimed', 'approval liuheng -1', 'quest q_liuheng stage 3'],
          goto: 'a2_21b',
        },
      },
      {
        text: '叫人把柳蘅按在原地，不许她上去',
        if: 'party.liuheng && !flag.a2_liuheng_held', once: true,
        effects: ['flag a2_liuheng_held', 'flag liuheng_left', 'companion -liuheng', 'quest q_liuheng fail'],
        result: '你和柴门的两个人一起把她按住了。她挣了两下，不挣了，眼睛一直盯着石阶上的那个人。她没有上去，手腕保住了。从这时起她没有再同你说一句话。当天夜里，她带着名册一个人走了。',
      },
      {
        text: '自己走上石阶，接他三招',
        effects: [{ if: 'party.liuheng', then: ['quest q_liuheng stage 3'] }],
        goto: 'a2_21c',
      },
      {
        text: '站在原地，看还有谁会上去',
        if: '!party.liuheng || flag.a2_liuheng_held',
        effects: ['flag a2_zhu_fought'],
        result: '上去的是朱掌门。贯枪道的三枪，当今没有人接得全。莫古翁让过了两枪，第三枪到胸口时，他抓住了枪杆。枪杆在两个人手里弯成了一张弓，然后朱掌门松了手。她站了一会儿，说：我输了。',
        goto: 'a2_21b',
      },
      {
        text: '走上石阶应战：照莫古翁说的规矩，当场同他比出胜负',
        if: 'is.god', tag: '神',
        effects: ['flag gd_late', 'flag god_revealed', { if: 'party.liuheng', then: ['quest q_liuheng stage 3'] }],
        result: '你从队伍里走了出来。{?party.liuheng:柳蘅把迈出去的那只脚收了回去，说这一场她让给你，往后别说她没有让过。|}石坪上几百双眼睛跟着你上了石阶。',
        goto: 'gd_01',
      },
    ],
  },

  a2_21c: {
    id: 'a2_21c',
    title: '三招',
    text: [
      '你走上了石阶。莫古翁等你站定，才把两只手从背后放下来。他比你想的要矮一些，眼睛一直看着你的肩膀，不看你的兵器。巴鲁吉在阶下把名册翻过一页，等着。',
      '照侠客挑战首座的规矩，胜负以三招为限。石坪上没有人指望你赢。几百双眼睛看的是另一件事：有没有人能让这个人挪一挪脚。',
    ],
    choices: [
      {
        text: '第一招：抢中路，逼他让步',
        if: '!flag.a2_r1', once: true,
        check: {
          skill: 'athletics', dc: 16, alt: ['acrobatics'],
          mods: [
            { if: 'is.martial', n: 1, why: '你练了半辈子的就是这个' },
            { if: 'flag.summit_duel_won', n: 1, why: '五年前你在这块石坪上赢过公斗' },
          ],
        },
        ok: {
          text: '你抢到了他身前一步。他没有退，用小臂把你的兵器格向外侧，甲片上擦出一串火星。他的另一只手本来可以打你的肋，没有打。他在看你第二招怎么变。',
          effects: ['flag a2_r1'],
        },
        fail: {
          text: '你抢进去的时候，他已经不在原地了。一只手按在你的后颈上，往下一送，石阶迎面撞了上来。你再睁眼时已经躺在石坪上，柴门的人正把你往后拖。',
          effects: ['hp 1'],
          goto: 'a2_21b',
        },
      },
      {
        text: '第二招：变招，打他甲缝里的空当',
        if: 'flag.a2_r1 && !flag.a2_r2', once: true,
        check: {
          skill: 'acrobatics', dc: 17, alt: ['athletics'],
          mods: [
            { if: 'is.martial', n: 1, why: '你练了半辈子的就是这个' },
            { if: 'flag.knows_command_way', n: 1, why: '你清楚他们的甲哪里有缝' },
          ],
        },
        ok: {
          text: '你矮下身，兵器从他的肘下递了进去，在腋下的甲缝里划开了一道口子。血顺着他的黑甲流了下来。他低头看了一眼，点了一下头，那是军官看见部下把一件事做对了的神情。',
          effects: ['flag a2_r2'],
        },
        fail: {
          text: '他等的就是这一下变招。你的手腕被他夹在了肘下，接着是膝盖顶在胸口上的一记。你滚下了三级石阶，嘴里全是血。柴门的人上来把你抬了下去。',
          effects: ['hp 1'],
          goto: 'a2_21b',
        },
      },
      {
        text: '第三招：把剩下的力气全押上去',
        if: 'flag.a2_r2',
        check: {
          skill: 'athletics', dc: 19, alt: ['acrobatics'],
          mods: [
            { if: 'is.martial', n: 1, why: '你练了半辈子的就是这个' },
            { if: "origin == 'sect'", n: 1, why: '第一千斧里藏着的那一斧' },
          ],
        },
        ok: {
          text: '最后一招，你什么也没有留。他用两只手才接住，右脚往后挪了半步。他低头看了看自己的脚，又看了看你，说了两个字：可惜。然后他一掌把你推下了石阶，转身面向石坪，宣布结果不变：堡在他手里。石坪上有人哭出了声。',
          effects: ['flag drew_half_step', 'rep sects +2', 'rep command +1', 'hp -6'],
          goto: 'a2_21b',
        },
        fail: {
          text: '最后一招，你什么也没有留，他也没有再让。你的兵器脱了手，人被他提起来，平着放在了石阶上，同放下一件东西一样。他没有再看你，转身面向石坪，宣布结果不变：堡在他手里。',
          effects: ['hp 1', 'rep sects +1'],
          goto: 'a2_21b',
        },
      },
    ],
  },

  a2_21b: {
    id: 'a2_21b',
    title: '名册',
    text: [
      '{?flag.a2_zhu_fought:朱掌门把枪平放在石阶上|朱掌门看完了这一场，把枪平放在石阶上}，第一个走到长案前，跪下，报了戟林的名号和弟子的人数。巴鲁吉写完，把一块木牌推到她手边。',
      { speaker: '巴鲁吉', text: '登记，缴械，每旬点名。做到这三样，你的山门照常开。我说的话写在木牌上，挂在你们的山门口。不登记的人，日落以后不在赦免之列。' },
      { if: 'flag.drew_half_step', text: '石坪上的人还在小声说你那三招，说他的右脚确实往后挪了。这半步改不了今天的结果。可是石坪上几百个人亲眼看见了：他是会退的。' },
      { if: 'flag.liuheng_maimed && party.liuheng', text: '柳蘅坐在石坪的边沿，{?party.jivaka:耆婆|一个懂医的僧人}正用两片竹板夹住她的右腕。她看着长案前排起来的队，一个一个认那些人的脸。' },
      { if: 'flag.gao_chained', text: '高首座是第一个被登记的。名册上没有写“首座”，写的是“萨满一名”。' },
      { if: '!flag.traitor_executed', text: '舞镝门的尚真不用排队。他的名字五年前就写在狮令的另一本册子上，今天只是抄过来。' },
      { if: "origin == 'deserter'", text: '轮到你时，巴鲁吉翻到了名册后面的某一页。他抬头看着你，念出了你的旧军阶和你那一什的番号。他说逃兵照军法另有处置，可是大元帅今天说了，照这里的规矩办：跪下登记的，旧账另议。' },
      '莫古翁已经转身上了石阶。静思堂的门开着，里面有人替他支好了一张行军的窄床。队伍排到了你面前。巴鲁吉提起笔，等你开口。',
    ],
    choices: [
      {
        text: '跪下，报上名号，登记',
        effects: ['flag pc_knelt', 'rep command +2', 'rep sects -1', 'world order +1', { if: 'party.liuheng', then: ['approval liuheng -1'] }, { if: 'party.raghu', then: ['approval raghu -1'] }],
        result: '膝盖碰到石板的时候，你听见身后有人吸了一口凉气。巴鲁吉问了三件事：名号，人数，山门在哪里。他写得很快，写完把一块木牌推过来，同给朱掌门的那块一模一样。排在你后面的人跟着跪下了，比先前快了一些。',
        goto: 'a2_22',
      },
      {
        text: '不跪，转身走出队伍',
        effects: ['flag pc_refused', 'rep sects +1'],
        result: '你转过身，从队伍旁边走了出去。亲军的甲士没有拦，没有人给他们下过这道命令。巴鲁吉在名册上空了一行，接着叫下一个。陆真跟在你后面走了出来，然后是御犛门剩下的人，然后是摩尼迦。',
        goto: 'a2_22',
      },
      {
        text: '当众说一句话，再转身走',
        if: "faction == 'vengeance'", tag: '雪耻',
        effects: ['flag pc_refused', 'rep sects +1', 'world league +1'],
        result: '你朝着石阶上那个背影说：规矩是活人守的，不是墙塌了就归你的。莫古翁在门口停了一步，没有回头，进去了。你转身走出了队伍。排在后面的人里有十几个跟着走了出来，其中有几个，原本已经解下了兵器。',
        goto: 'a2_22',
      },
    ],
  },

  a2_22: {
    id: 'a2_22',
    title: '走',
    loc: '游侠河 · 侠岛以南的水道',
    text: [
      { if: 'flag.pc_knelt', text: '你领到了一块木牌，凭它可以走官道，回北边登了记的山门。你没有往北走。入夜以后，你顺着芦苇荡找到了义贼坞的船。朱掌门托人带来一句话：她留下，总得有人留下。' },
      { if: '!flag.pc_knelt', text: '不跪的人当夜就得走。日落以后，亲军开始逐屋点人。义贼坞的船等在侠岛以南的芦苇荡里，御犛门的陆真和她的人已经在船上了。她往旁边挪了挪，给你腾出一块船板。' },
      '船离了岸。侠岛的方向只亮着一处灯，是静思堂。莫古翁今夜睡在里面，还要睡满一个月。江流堡的方向没有灯。',
      { if: 'flag.breach_held', text: '缺口守到了天黑，水门因此多走了两船人。他们现在就坐在后面那条船上，有人在小声哄孩子。' },
      '你清点了带出来的东西。{?flag.seal_kept:首座的印在你怀里，隔着衣服硌着肋骨。|}{?item.eel_roster >= 1:鳝鱼田的名册还裹在油布里。|}{?flag.manuals_to_bianfang:各派的秘笈一年半以前就去了边方，但愿那两只樟木箱还在。|}{?flag.gao_escaped:高首座走的是另一条水路，去了南边。|}剩下的，就是船上这些人。',
      { if: 'party.liuheng && flag.liuheng_maimed', speaker: '柳蘅', text: '他没有用兵器，三招。我练了十九年。名册还在，我用左手也翻得开。矛，我从明天起用左手重新练。' },
      { if: 'party.liuheng && !flag.liuheng_maimed', speaker: '柳蘅', text: '往后我得想明白一件事。规矩是我们的，为什么用起来最顺手的人是他。想不明白以前，我跟着你。' },
      { if: 'flag.liuheng_left', text: '柳蘅没有上这条船。有人看见她背着名册，一个人往北去了。' },
      { if: 'party.raghu', speaker: '罗怙', text: '三次了。广室城两次，这里一次。这一次墙塌的时候我没有站在墙上，我说不好这算好还是算坏。有一件事算好：今天各派的人是排着队上船的，没有人抢。' },
      { if: 'party.jivaka', speaker: '耆婆', text: '船上有七个带伤的，两个在发热。到了岸上先找水，要烧开的。别的事你们慢慢议。' },
      { if: 'party.yaze', speaker: '雅泽', text: '三个月以内，他们会在侠岛设一个管登记的衙门。登过记的山门每旬点名，名册一式三份。我说这些，是让你们清楚往后要躲的是什么。' },
      { if: 'party.kazu', speaker: '卡祖', text: '我们现在去哪里。你说一个地方就行，远一点也行。' },
      '船工把篙点进水里，船往南去。南边的山里还有没登记的山门，还有没见过大地精的人。',
    ],
    first: ['level 6', 'quest q_main stage 4', { if: 'flag.breach_held', then: ['world folk +1'] }],
    next: 'a3_01',
  },
};
