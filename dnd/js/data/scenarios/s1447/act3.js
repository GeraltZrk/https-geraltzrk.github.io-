// s1447《盟主》/ act3.js：第三幕《十年》（1452 年 7 月至 1461 年 9 月，6 级到 8 级）。
//
// 提纲（对照 BIBLE.md 11.4、15、16.2）：
// a3_01 宣告        消息传到南边：莫古翁成了首座，北边三十一派登记。按第二幕的标记读出各人下落。→ 02
// a3_02 木牌        巴鲁吉的章程。柴门登记／搬进后山／自己烧（gate_* 必设其一）。守山专属多报名字。[神] 不许钉牌。→ 03
// a3_03 官道        扮成贩炭的北上，过关卡（检定，跪过的、绿皮直接过）。→ 03b
// a3_03b 晒场       血歌鞭打里正。可选战斗（flogging_stopped）、替村里补粮钱、走开。→ 04
// a3_04 斧柯山      按 gate_* 分三种写法。藏后山的路（hidden_ok）、缴斧、摘匾。→ 04b
// a3_04b 斧谱       常洛交斧谱（axe_manual），他的生死读 hidden_ok（changluo_alive）。门派专属一千斧。→ 05
// a3_05 营地（枢纽）陆真的溶洞营地。商店、长休、萧英（ferry_talked）、朱的信（zhu_letter）、夜课（night_school）、
//                   守山专属收孤儿（orphans_enrolled）、同伴闲谈。→ 06
// a3_06 白龙的招兵  裴仲明来招兵。看穿他（knows_no_help）。放人／不许／谈放船（bianfang_passage）。室利专属。→ 07
// a3_07 三年        时间跳跃。剑虚寺，守剑会带空刃走。战斗：藤桥断后。游侠、德鲁伊专属。→ 07b
// a3_07b 只够一件事 抢剑谱（sword_texts_saved）或带矿工家眷（miners_led_out）。→ 08
// a3_08 黑矿        劫矿（mine_raided）或摸清运镣路线（chain_route_known）。施法者、逃兵专属，卡祖。→ 09
// a3_09 灵泉        战斗：饮雾的鬼。虎人、武僧、鱼鳔面罩各一种打法。胜设 spring_saved。→ 09b → 10
// a3_10 屯垦村      烧（settlers_burned，雅泽离队）／赶人只烧屋（检定）／不许动。雪耻、逃兵专属。7 级。→ 11
// a3_11 疫          护送耆婆进疫区（→ 11b）／趁疫攻寨（耆婆离队）／不管。济世专属。[神] 一夜治好。→ 12
// a3_11b 病棚       医术检定，或者只做挑水埋人的事。→ 12
// a3_12 西边        时间跳跃。罗怙去留（raghu_west / raghu_stayed 必设其一）。室利专属。→ 12b
// a3_12b 空当       四件大事选一件（op_* 必设其一）。→ 13
// a3_13 一件大事    粮台、护送、夜课各一场战斗。谈判 → 13p（三轮检定，barugi_met）。→ 13b
// a3_13b 入冬       按结果写后果。→ 14
// a3_14 望江渡      同北渡港的船帮谈（ferry_route），或者买通。→ 14b 第一条船带什么。→ 15
// a3_15 协理        朱掌门的账，巴鲁吉的位子（barugi_offer）。雅泽、卡祖。神：那副镣。→ 16
// a3_16 收网        时间跳跃。最后的南征，同伴各一段。歇半天，或者连夜去占窄口。→ 17
// a3_17 断后        战斗：断云岭的窄口，滚木。胜设 rearguard_won。→ 18
// a3_18 断云寨      清点带上山的东西。8 级。→ f_01
//
// 本文件自设自读的标记：a3_luzhen_answered、a3_bridge_held、a3_knows_quota、a3_early、a3_jivaka_walked、
// a3_god_well（神站着让鬼喝，没有打）、a3_god_village（神一个人缴了屯垦村那一队兵的械），计数器 a3_talk。
// 神的改写线入口：a3_01、a3_15（都设 gd_late，通向 gd_01）。
// 自检：node tools/check-part.mjs s1447 act3.js

// ───────── 战斗数据（同一场仗按主角的本事分成几个选项时共用） ─────────
const FLOG_FIGHT = {
  title: '村口的晒场',
  intro: '你撞开了举鞭的那只手。队正把铜哨塞进嘴里，两名兽人扔下鞭子，从碾子旁边抄起了斧子。',
  enemies: [{ id: 'bloodsong_reaver', n: 2 }, { id: 'command_sergeant', name: '队正' }],
  noAwe: true,
  specials: [
    {
      id: 'rack', name: '推倒晒场边的谷架',
      desc: '一人多高的谷架上晾着今年的稻子。成功时，所有敌人受到 2d6 点钝击伤害并倒地 1 回合。失败时无事发生。',
      check: { skill: 'athletics', dc: 13 },
      success: { text: '谷架连着上面的稻捆一起倒了下去，把两名兽人压在了下面。队正被横木扫中了膝盖。', dmgAll: '2d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
      fail: { text: '谷架的四条腿埋在土里，晃了两晃，没有倒。' },
    },
    {
      id: 'whistle', name: '打掉队正嘴里的铜哨',
      desc: '兽人听哨音进退。成功时，所有敌人陷入「晕眩」，持续 1 回合。失败时，行动者受到 1d6 点挥砍伤害。',
      check: { skill: 'sleight', dc: 14, alt: ['acrobatics'], mods: [{ if: "origin == 'deserter'", n: 2, why: '你清楚哨子挂在哪一边' }] },
      success: { text: '铜哨飞进了谷堆里。两名兽人回头去看队正，等一声没有吹出来的哨。', applyAll: { cond: 'dazed', turns: 1 } },
      fail: { text: '队正偏了一下头，横刀顺势在你的小臂上拉开了一道口子。', selfDmg: '1d6', type: 'slashing' },
    },
  ],
  win: { effects: ['flag flogging_stopped', 'rep commons +1', 'world order -1', 'world folk -1', 'xp 150'], goto: 'a3_04' },
  lose: { effects: ['hp 1'], goto: 'a3_04' },
  fled: { goto: 'a3_04' },
};

const BRIDGE_FOES = [{ id: 'worg_rider', n: 2 }, { id: 'hobgoblin_legionary', n: 2, name: '步军老兵' }];
const BRIDGE_ALLIES = [{ id: 'xia_disciple', n: 2, name: '守剑僧' }];
const BRIDGE_SCARE = {
  id: 'scare', name: '迎着座狼的鼻子泼一罐药酒',
  desc: '守剑僧的药酒气味冲鼻。成功时，所有敌人陷入「恐慌」，持续 1 回合。失败时无事发生。',
  check: { skill: 'animal', dc: 13, alt: ['intimidation'], mods: [{ if: "race == 'harimari'", n: 2, why: '座狼本来就怕虎人的气味' }] },
  success: { text: '药酒泼了座狼一脸。两头座狼打着喷嚏往后缩，把背上的骑手和身后的步军挤成了一团。', applyAll: { cond: 'frightened', turns: 1 } },
  fail: { text: '风向不对，药酒的气味全吹回了桥头这一边。' },
};
const BRIDGE_CUT = {
  id: 'vines', name: '砍断藤桥的主藤',
  desc: '趁他们挤在桥上时动手。成功时，所有敌人受到 3d6 点钝击伤害并倒地 1 回合。失败时，行动者受到 1d6 点钝击伤害。',
  check: { skill: 'athletics', dc: 14, mods: [{ if: "origin == 'sect'", n: 2, why: '你砍了十几年比这更粗的东西' }] },
  success: { text: '主藤一断，桥面往一侧翻了过去。走在最前面的骑手连人带狼滑下了深涧，剩下的抱着藤条爬回了桥头，兵器丢了一半。', dmgAll: '3d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
  fail: { text: '你砍的是一根副藤。它绷断时抽了回来，正打在你的肩上。', selfDmg: '1d6' },
};
const BRIDGE_CUT_SURE = {
  id: 'vines', name: '砍断你认出来的那根主藤',
  desc: '你看得出这座桥是顺着哪一根老藤搭的。不用检定。所有敌人受到 3d6 点钝击伤害并倒地 1 回合。',
  success: { text: '你只砍了一斧，砍在老藤分杈的地方。桥面往一侧翻了过去，走在最前面的骑手连人带狼滑下了深涧，剩下的抱着藤条爬回了桥头。', dmgAll: '3d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
};
const BRIDGE_FIGHT = {
  title: '剑虚寺前的藤桥',
  intro: '狼骑的前锋上了桥。桥面只容一骑，座狼的爪子在藤条上打滑，步军举着盾跟在后面。',
  enemies: BRIDGE_FOES,
  allies: BRIDGE_ALLIES,
  noAwe: true,
  specials: [BRIDGE_CUT, BRIDGE_SCARE],
  win: { effects: ['flag a3_bridge_held', 'rep sects +1', 'xp 200'], goto: 'a3_07b' },
  lose: { effects: ['hp 1'], goto: 'a3_07b' },
  fled: { goto: 'a3_07b' },
};

const SPRING_STEP = {
  id: 'spring', name: '引它踩进泉眼',
  desc: '泉眼里的气比雾里浓得多。成功时，所有敌人倒地，持续 2 回合。失败时，行动者受到 1d8 点钝击伤害。',
  check: { skill: 'acrobatics', dc: 14, alt: ['deception'] },
  success: { text: '它追着你一脚踩进了泉眼。泉里的气顺着它的腿冲了上去，它跪倒在水里，两手撑着地。涌出来的雾把两名步军也裹了进去。', applyAll: { cond: 'prone', turns: 2 } },
  fail: { text: '它没有上当，铁棒贴着地面扫了过来，你只躲开了一半。', selfDmg: '1d8' },
};
const SPRING_SCENT = {
  id: 'scent', name: '迎着它的气味抢先扑上去',
  desc: '你在雾里比别人早闻到了它。不用检定。所有敌人陷入「破绽」，持续 2 回合。',
  success: { text: '它身上有一股陈年的血腥气。雾还没有散开，你已经扑到了它的膝弯后面。它转身的时候，背全亮给了泉边的人。', applyAll: { cond: 'exposed', turns: 2 } },
};
const SPRING_SEE = {
  id: 'see', name: '看准它吸气的空当出手',
  desc: '你看得见它怎样把气从人身上抽走。不用检定。所有敌人陷入「破绽」，持续 2 回合。',
  success: { text: '它张口吸气以前，胸口要先瘪下去一下。你等的就是这一下，侧身让过那股吸力，一掌打在它瘪下去的肋上。', applyAll: { cond: 'exposed', turns: 2 } },
};
const SPRING_MASK = {
  id: 'mask', name: '戴上鱼鳔面罩，冲进最浓的雾',
  desc: '面罩让你在雾里看得清路。不用检定。所有敌人陷入「目盲」，持续 1 回合。',
  success: { text: '你蒙上面罩，钻进了泉眼上方最浓的那一团雾。步军的矛扎进雾里，什么也没有扎到。你从他们背后出来了。', applyAll: { cond: 'blinded', turns: 1 } },
};
const SPRING_FIGHT = {
  title: '云雾师门的灵泉',
  intro: '雾里先出来的是一根铁棒，然后是它的角。两名步军举着盾跟在它的腿边，矛尖朝外。',
  enemies: [{ id: 'oni_mistdrinker', name: '饮雾的鬼' }, { id: 'command_footman', n: 2 }],
  allies: [{ id: 'xia_disciple', n: 1, name: '云雾师门弟子' }],
  noAwe: true,
  specials: [SPRING_STEP],
  win: { effects: ['flag spring_saved', 'world order -1', 'world gates +1', 'xp 300'], goto: 'a3_09b' },
  lose: { effects: ['world order +1', 'hp 1'], goto: 'a3_09b' },
  fled: { effects: ['world order +1'], goto: 'a3_09b' },
};

const DEPOT_FIRE = {
  id: 'tarp', name: '点燃粮垛上的油布',
  desc: '粮垛用浸过桐油的布盖着。成功时，所有敌人受到 2d6 点火焰伤害。失败时，行动者受到 1d4 点火焰伤害。',
  check: { skill: 'survival', dc: 13, alt: ['sleight'] },
  success: { text: '油布从一角烧了起来，火顺着绑绳蹿上了旁边的三垛。守粮的兵要救火，又要挡你们，阵脚乱了。', dmgAll: '2d6', type: 'fire' },
  fail: { text: '夜里有霜，油布一时点不着，火折子先烫了你的手。', selfDmg: '1d4', type: 'fire' },
};
const DEPOT_DUST = {
  id: 'dust', name: '砸开镣箱，把寇拉希粉扬过去',
  desc: '粮台旁边停着运镣的车。成功时，法师的火放不出来，所有敌人陷入「虚弱」，持续 2 回合。失败时无事发生。',
  check: { skill: 'athletics', dc: 14, alt: ['arcana'] },
  success: { text: '箱板裂开，黑色的粉末顺着风扑向了对面。戴镣的法师张着嘴，手上的火苗灭了。盾后面的兵咳成了一片。', applyAll: { cond: 'weakened', turns: 2 } },
  fail: { text: '箱子是铁皮包角的，一下砸不开。' },
};
const DEPOT_DUST_SURE = {
  id: 'dust', name: '找到那辆运镣的车，扬出寇拉希粉',
  desc: '你摸清过运镣的路线，知道哪一辆车装的是碾剩的粉。不用检定。所有敌人陷入「虚弱」，持续 2 回合。',
  success: { text: '第三辆车，左边的箱子，封条上盖着矿场的印。你一刀挑开箱盖，黑色的粉末顺着风扑向了对面。法师手上的火苗灭了。', applyAll: { cond: 'weakened', turns: 2 } },
};
const DEPOT_FIGHT = {
  title: '侠岛北岸的粮台',
  intro: '更鼓刚敲过三下，你们翻进了木栅。旗官从账房里出来，身后的兵已经举起了盾，管镣的兵在替法师拧开颈上的一环。',
  enemies: [{ id: 'hobgoblin_banneret', name: '旗官' }, { id: 'hobgoblin_legionary', n: 2, name: '步军老兵' }, { id: 'chained_mage' }],
  noAwe: true,
  specials: [DEPOT_FIRE, DEPOT_DUST],
  win: { effects: ['flag depot_burned', 'world order -1', 'world league +1', 'rep command -1', 'xp 300'], goto: 'a3_13b' },
  lose: { effects: ['hp 1'], goto: 'a3_13b' },
  fled: { goto: 'a3_13b' },
};
const CONVOY_FIGHT = {
  title: '去望江渡的山路',
  intro: '队尾的人喊了起来。两骑座狼从山坡上斜插下来，后面跟着一头披甲的战猪，直冲着走得最慢的那一段。',
  enemies: [{ id: 'worg_rider', n: 2 }, { id: 'boar_rider' }],
  allies: [{ id: 'xia_disciple', n: 2 }],
  noAwe: true,
  specials: [
    {
      id: 'scree', name: '把狼骑引上碎石坡',
      desc: '路旁有一片松动的碎石坡。成功时，所有敌人倒地 1 回合。失败时，行动者受到 1d6 点钝击伤害。',
      check: { skill: 'survival', dc: 14, alt: ['acrobatics'] },
      success: { text: '你往坡上跑，座狼追了上来。碎石在它们爪下成片地往下淌，两骑一起滑到了坡底，把冲上来的战猪也绊倒了。', applyAll: { cond: 'prone', turns: 1 } },
      fail: { text: '先滑下去的是你自己，膝盖磕在了石头上。', selfDmg: '1d6' },
    },
    {
      id: 'deadwood', name: '砍倒路边的枯树，拦住猪骑',
      desc: '成功时，所有敌人受到 2d6 点钝击伤害。失败时无事发生。',
      check: { skill: 'athletics', dc: 13, mods: [{ if: 'item.axe_manual >= 1', n: 2, why: '樵道教的就是让树往哪边倒' }] },
      success: { text: '枯树照着你要的方向倒了下去，横在路上。战猪收不住脚，一头撞了上去，把背上的骑手甩过了树干。', dmgAll: '2d6', type: 'bludgeoning' },
      fail: { text: '树倒偏了，滚进了路旁的沟里。' },
    },
  ],
  win: { effects: ['flag convoy_through', 'world folk +1', 'xp 300'], goto: 'a3_13b' },
  lose: { effects: ['hp 1'], goto: 'a3_13b' },
  fled: { goto: 'a3_13b' },
};
const SCHOOL_FIGHT = {
  title: '夜课的柴房',
  intro: '门被一脚踹开了。队正提着灯站在门口，两名血歌的兽人从他身边挤了进来。孩子们手里还握着练功用的木棍。',
  enemies: [{ id: 'bloodsong_reaver', n: 2 }, { id: 'command_sergeant', name: '巡查的队正' }],
  noAwe: true,
  specials: [
    {
      id: 'lamp', name: '打灭他手里的灯',
      desc: '这间柴房，练功的人闭着眼也走得熟。成功时，所有敌人陷入「目盲」，持续 2 回合。失败时无事发生。',
      check: { skill: 'sleight', dc: 13, alt: ['stealth'] },
      success: { text: '灯灭了。兽人的斧子砍进了柴垛里，拔不出来。屋里的人不用看，也知道对方站在哪一块地板上。', applyAll: { cond: 'blinded', turns: 2 } },
      fail: { text: '灯晃了一下，没有灭。队正把它举得更高了。' },
    },
    {
      id: 'stack', name: '抽掉柴垛最下面的一根',
      desc: '成功时，所有敌人受到 2d6 点钝击伤害并倒地 1 回合。失败时无事发生。',
      check: { skill: 'athletics', dc: 13, alt: ['survival'] },
      success: { text: '半屋子的劈柴塌了下去，把门口的三个人埋到了腰。', dmgAll: '2d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
      fail: { text: '这垛柴码得太实，抽不动。' },
    },
  ],
  win: { effects: ['flag schools_open', 'world gates +1', 'xp 300'], goto: 'a3_13b' },
  lose: { effects: ['hp 1'], goto: 'a3_13b' },
  fled: { goto: 'a3_13b' },
};

const PASS_FOES = [{ id: 'boar_rider', n: 2 }, { id: 'hobgoblin_banneret', name: '旗官' }, { id: 'chained_mage' }];
const PASS_ALLIES = [{ id: 'xia_disciple', n: 2 }];
const PASS_ALLIES_RAGHU = [{ id: 'xia_disciple', n: 2 }, { id: 'sir_veteran', n: 1, name: '罗怙带出来的老兵' }];
const PASS_TORCH = {
  id: 'torch', name: '把火把扔到战猪的蹄下',
  desc: '山道窄，战猪掉不了头。成功时，所有敌人陷入「恐慌」，持续 1 回合。失败时无事发生。',
  check: { skill: 'animal', dc: 14, alt: ['intimidation'] },
  success: { text: '打头的战猪人立起来，往后一退，撞在了第二头身上。两头猪在崖边挤成一堆，旗官的号令被猪的嚎叫盖住了。', applyAll: { cond: 'frightened', turns: 1 } },
  fail: { text: '战猪的眼睛上蒙着皮罩，踩着火把就过来了。' },
};
const PASS_LOGS = {
  id: 'logs', name: '砍断绳子，放滚木',
  desc: '窄口上方的坡上码着滚木。成功时，所有敌人受到 3d6 点钝击伤害。失败时，行动者受到 1d6 点钝击伤害。',
  check: { skill: 'athletics', dc: 14, mods: [{ if: 'flag.a3_early', n: 2, why: '你们连夜赶到，把木头码好了' }] },
  success: { text: '滚木顺着陡坡砸进了山道。窄口里没有地方躲，战猪和盾墙一起被推到了崖边。', dmgAll: '3d6', type: 'bludgeoning' },
  fail: { text: '绳子断了，第一根木头却卡在了石缝里，后面的全堵住了。你上去撬的时候被压了一下。', selfDmg: '1d6' },
};
const PASS_LOGS_SURE = {
  id: 'logs', name: '招呼柴门的人放滚木',
  desc: '柴门的人砍了一夜树，滚木备了双份，木楔是照斧谱上的法子打的。不用检定。所有敌人受到 3d6 点钝击伤害。',
  success: { text: '你喊了一声，坡上的柴门弟子同时敲掉了木楔。两排滚木一先一后砸进山道，战猪和盾墙一起被推到了崖边。', dmgAll: '3d6', type: 'bludgeoning' },
};
const PASS_WIN = { effects: ['flag rearguard_won', 'xp 350'], goto: 'a3_18' };
const PASS_LOSE = { effects: ['world folk -1', 'hp 1'], goto: 'a3_18' };
const PASS_FLED = { effects: ['world folk -1'], goto: 'a3_18' };
const PASS_INTRO = '战猪转过了山嘴。披甲的猪头低着，獠牙上包着铁。猪骑后面是旗官的盾墙，盾墙后面有人在拧法师颈上的镣环。';

const LEAVE_YAZE = { if: 'party.yaze', then: ['flag yaze_left', 'companion -yaze', 'quest q_yaze fail'] };
const LEAVE_JIVAKA = { if: 'party.jivaka', then: ['flag jivaka_left', 'flag a3_jivaka_walked', 'companion -jivaka', 'quest q_jivaka fail'] };
const RAGHU_GOES = ['flag raghu_west', 'companion -raghu', 'quest q_raghu done', 'rep sir +1', 'item +drill_manual'];

export const SCENES = {
  a3_01: {
    id: 'a3_01',
    title: '宣告',
    chapter: '第三幕 · 十年',
    loc: '仙界南部 · 傲山脚下',
    date: '1452年7月',
    text: [
      '消息是一个月以后才传到南边的。你们落脚在傲山脚下的一个村子里，傲山是仙界南部的大山，山上是晴空宗的寺院。一个从北边逃来的船工站在井台边，把话说完了：命令秩序宣布仙界之战得胜。命令秩序是大地精的军国，五年前从北边打进来的就是他们。',
      '他们的大元帅莫古翁在侠岛的静思堂住满了一个月。照侠客的规矩，也就是仙界各门各派守了几百年的规矩，胜了首座又在静思堂清修一个月的人，就是新的首座，武林名义上的共主。他出来那天，三首旗升上了静思堂的屋脊。',
      '北边四十多派，到狮令的长案前登记的有三十一派。戟林的朱掌门当了侠岛的协理，协理是替命令秩序管事的本地人，她管的是各派的名册。南边没有一派去登记。',
      { if: 'flag.gao_escaped', text: '原先的首座高掌门带着印走脱了，有人说在更南边的一座小庙里见过一个种菜的老和尚。' },
      { if: 'flag.gao_chained', text: '原先的首座高掌门被锁上了寇拉希的镣，押上了去诸圣城的船。寇拉希是一种黑魔晶，能让法术和外放的气失效。诸圣城是命令秩序的都城。' },
      { if: 'flag.gao_dead', text: '原先的首座高掌门埋在江流堡的梯田里。船工说，那片田今年照样有人去收了稻子。' },
      { if: 'flag.pc_knelt', text: '你怀里还揣着在静思堂前领的那块木牌。村里没有人问起，你也没有拿出来过。' },
      { if: 'flag.drew_half_step', text: '石坪上那半步已经在南边传开了，传得比实际大。井台边有人说大元帅被打退了三步，还有人说他吐了血。你没有去纠正。' },
      { if: 'flag.liuheng_left', text: '船工说他在北边的登记处见过一个使短矛的女人，背着一卷油布包的东西，排在鳝鱼田那一队的最前面。那是柳蘅。' },
      '傲山晴空宗的权掌门坐在村口的槐树下听完了。他六十四岁，一向主张能谈就谈。这一个月里他的弟子有一半进了山，要跟着不肯登记的人去打，他没有拦。御犛门的掌门陆真蹲在井台另一边磨斧子，她的山门三年前就丢了。',
      { speaker: '权掌门', text: '我没有拦他们，也没有送。风还没有停。我只是不知道，现在该劝哪一边弯腰了。' },
      { speaker: '陆真', text: '他住他的静思堂。南边的山，他一座也没有住过。' },
      { if: 'party.liuheng && flag.liuheng_maimed', text: '柳蘅坐在门槛上吃饭。她的右腕接上了，握不住东西，这一个月她在学用左手拿筷子，夹三次掉两次，不许别人帮。' },
      { if: 'party.liuheng', speaker: '柳蘅', text: '他赢了首座，照规矩他就是首座。这句话我想了一个月，还是没有想出该怎么驳。你要是想出来了，告诉我。' },
    ],
    first: ['world order +1', 'quest q_main stage 5'],
    choices: [
      {
        text: '回答柳蘅：驳不倒就先不驳，先把人带好',
        if: 'party.liuheng', once: true,
        effects: ['approval liuheng +1'],
        result: '柳蘅把筷子放下，想了一会儿。她说这不算回答，可是比她自己想出来的那些都强。鳝鱼田还有四十个人跟着她，她说她先把这四十个人的饭和铺安排好，规矩的事留到夜里再想。',
      },
      {
        text: '询问权掌门：傲山登不登记',
        once: true,
        effects: ['rep sects +1'],
        result: '权掌门说傲山不登记，也不下山去打。寺门照常开，早晚的课照常上，他们来烧，就让他们烧。他说他劝了一辈子别人弯腰，轮到自己才发现腰已经硬了。进山去打的弟子他不拦，那是他们自己商量以后定下的。',
      },
      {
        text: '询问陆真：她打算在南边怎么打',
        once: true,
        effects: ['rep sects +1'],
        result: '陆真试了试斧刃，说她不会再同他们排开了打，鳝鱼田和江流堡已经教过她两次。她要打哨卡，打粮车，打落单的巡队，打完就散进山里。她问你来不来。没等你回答，她又说不急，南边的山够大，你想清楚了再来找她。',
      },
      {
        text: '回侠岛去找莫古翁：他刚出静思堂，三万大军还没有散',
        if: 'is.god', tag: '神',
        effects: ['flag gd_late', 'flag god_revealed'],
        result: '你把船工的话听完，站起来掸了掸裤腿上的土。陆真停下磨斧子的手，问你去哪里。你说去侠岛找莫古翁，一个人去，她的斧子先磨着，用得上用不上都不耽误。',
        goto: 'gd_01',
      },
      { text: '等到第三天，去村口看命令秩序新挂出的木牌', goto: 'a3_02' },
    ],
  },

  a3_02: {
    id: 'a3_02',
    title: '木牌',
    loc: '傲山脚下 · 村口',
    text: [
      '第三天，村口的告示栏上多了一块新刨的木牌，傲山脚下每个村子都挂了一块。牌上抄的是狮令元帅巴鲁吉的章程。狮令是命令秩序三令里管外交和招降的一支，在静思堂前替各派登记的就是巴鲁吉。',
      { cls: 'letter', text: '各派登记弟子名册。缴出兵器。每旬点名。寺院照常开，须教授操典。会法术者上镣。做到的，山门不动。逾期不登记的，烧。' },
      '当天下午，一个柴门的弟子找到了你，脚上的草鞋磨穿了底。柴门是北边斧柯山上砍柴卖炭的小门派，四十来口人，也是你在仙界的家，那座山现在是命令秩序的地界。他带来了一封信：柴门的期限是今年冬至。{?flag.fengchun_alive:信是大师兄冯椿写的，末尾一句是掌门常洛的原话|信是掌门常洛口述、弟子代笔的，只有一句}：你在外面看得多，你说怎么办。',
      '路有三条。登记，山门保得住，斧子要缴，孩子要学命令秩序的操典。把人和东西搬进后山，山门留给他们烧，功夫藏得住，被搜出来就是死罪。还有一条是自己动手烧掉山门，一根梁也不留给他们，柴门从此没有山门。送信的弟子等着你的回话。',
      { if: 'is.god', text: '还有一条路只有你走得通。你可以回去，站在山门口。只要你站在那里，就没有人钉得上那块牌子。' },
    ],
    first: ['codex barugi', 'quest q_home stage 2'],
    choices: [
      {
        text: '回信：登记，保住山门和山上的人',
        effects: ['flag gate_registered', 'rep command +1', { if: 'party.liuheng', then: ['approval liuheng -1'] }],
        result: '你写了两个字：登记。送信的弟子看了很久，把信折好塞进怀里。他说山上有几个师兄已经把斧子埋了，问你要不要挖出来缴。你说等你回去再定。',
        goto: 'a3_03',
      },
      {
        text: '回信：登记，名册多报一倍，死人和孩子都写上',
        if: "faction == 'mountain'", tag: '守山',
        effects: ['flag gate_registered', 'flag roster_padded', 'rep command +1', 'rep home +1', { if: 'party.liuheng', then: ['approval liuheng -1'] }],
        result: '你写的是登记，后面另附了一张名单：四十个活人，再加四十个名字，一半是后山坟里的师叔师伯，一半是还没有断奶的孩子。名册上的人多，往后山上多出几张生面孔，点名的人不会起疑。送信的弟子把名单背了一遍，把纸烧了。',
        goto: 'a3_03',
      },
      {
        text: '回信：人和东西搬进后山，山门留给他们烧',
        effects: ['flag gate_hidden', 'rep home +1', { if: 'party.raghu', then: ['approval raghu +1'] }],
        result: '你写的是：搬。粮、斧子、树种、斧谱，能背的都背进后山的石洞，山门原样留着。送信的弟子问师父年纪大了，洞里潮，住不住得惯。你说你会赶在冬至前回去，路由你来藏。',
        goto: 'a3_03',
      },
      {
        text: '回信：自己烧，一根梁也不留给他们',
        effects: ['flag gate_burned', 'rep sects +1', 'rep home -1', { if: 'party.liuheng', then: ['approval liuheng +1'] }],
        result: '你写的是：烧，等我回去点火。送信的弟子念了两遍，眼圈红了。他十岁上山，那三间木屋的梁是他师父那一辈人砍的。他把信收好，说话会带到，至于山上的人肯不肯，他不敢替他们答应。',
        goto: 'a3_03',
      },
      {
        text: '回斧柯山，站在山门口：这块牌子钉不上去',
        if: 'is.god', tag: '神',
        effects: ['flag god_guarded_gate', 'flag gate_hidden', 'flag hidden_ok', 'flag changluo_alive', 'flag god_revealed', 'world gates +2', 'world order -2', 'rep home +2'],
        result: [
          '章程上写得明白：逾期不登记的，烧。命令秩序打进仙界五年，写在木牌上的话还没有一句落过空，送信的弟子说，山上已经有师兄在捆行李了。你让他先回去，告诉师父不用搬，不用烧，也不用按手印。冬至那天你会站在山门口。',
          '冬至那天的事，后来整个北边都知道。旗官带着书办和一队步军上了山，书办背着木牌、锤子和一袋钉子。山门口只站着你一个人，手里没有拿斧子。旗官在二十步外站住，让书办上前钉牌。书办把木牌按在门柱上，一锤下去，钉子弯了。他换了一根，又弯了。弯到第六根，他回头去看旗官，你一直站在原地没有动。',
          '旗官让书办量了山门到你脚下的步数，把木牌和剩下的钉子原样背下了山。他回去呈报的是：该处无法施行。照条令，无法施行的事要上报，不算他抗命，报上去以后也没有人再来。消息传开，斧柯山周围六座不肯登记的小山门都没有等到烧山的人。柴门不登记，不搬，不烧，常洛照常带着四十口人做早课，南坡的栗树从这年起没有再少一棵。',
        ],
        goto: 'a3_03',
      },
    ],
  },

  a3_03: {
    id: 'a3_03',
    title: '官道',
    art: 'load_13',
    loc: '仙界北部 · 官道',
    date: '1452年秋',
    text: [
      '回斧柯山要穿过整个北边。你扮成贩炭的，挑着两筐炭上了官道。命令秩序把官道修宽了，每三十里设一道关卡，查木牌，也查手：握了多年兵器的人，虎口和掌根的茧同握锄头的不一样。',
      '北边变了样子。鳝鱼田的水田有人在种，种田的是从室利迁来的人，室利是北边被命令秩序灭掉的国。路边新盖了一排有窗的木屋。一个大地精军官站在门口，教他的孩子怎样顺着毛给座狼刷背，孩子够不着，他把孩子举了起来。',
      { if: "origin == 'deserter'", text: '那个军官你认识。他当年在你隔壁的那一什，夜里借过你的磨石。你挑着炭从他面前走了过去，他看了你一眼，接着教孩子刷毛。他没有认出你。' },
      { if: 'party.raghu', speaker: '罗怙', text: '守广室城的时候，我没有想过他们也会盖房子。盖了房子的人是不打算走的。' },
      { if: 'party.yaze', speaker: '雅泽', text: '那排屋子是给迁上地面的家眷盖的，按军功排号。我家也排过这个号，排了四年。' },
      '前面就是关卡。两名步军站在拒马两边，一个地精书办坐在案后，面前摊着一本册子。排在你前面的人一个一个伸出手去。',
    ],
    choices: [
      {
        text: '递上你在静思堂前领的那块木牌',
        if: 'flag.pc_knelt',
        result: '书办把木牌翻过来，对了对背面的烙印，在册子上画了一笔，摆手让你过去。他没有查你的手。登过记的人，手上有什么茧，是侠岛的名册要管的事。',
        effects: ['rep command +1'],
        goto: 'a3_03b',
      },
      {
        text: '照军中的步子走过去，冲书办点一下头',
        if: 'is.greenskin', tag: '大地精、地精、兽人',
        result: '步军看了看你的脸，又看了看你的炭筐，往旁边让了半步。书办头也没有抬。查手查的是本地人，这条章程里没有写你这样的人该怎么查。',
        effects: ['xp 60'],
        goto: 'a3_03b',
      },
      {
        text: '伸出手，谎称是给北边营寨送炭的',
        check: {
          skill: 'deception', dc: 14, alt: ['stealth'], party: true,
          mods: [
            { if: "origin == 'sect'", n: 2, why: '你真的卖过十几年炭' },
            { if: "origin == 'deserter'", n: 1, why: '你知道营寨的伙房几时收炭' },
          ],
        },
        ok: {
          text: '你把两只手摊开，掌心朝上，满手是炭灰。书办拿笔杆拨了拨你的虎口，问炭是什么木头烧的，你答栗木，耐烧，营里的伙房点名要的。他闻了闻筐里的炭，放你过去了。',
          effects: ['xp 80'],
          goto: 'a3_03b',
        },
        fail: {
          text: '书办捏住你的虎口，用指甲刮了刮那层茧，抬头看了你一眼。他没有喊人。他把册子合上一半，压低声音报了个数：四十钱，他就当今天没有摸过这只手。你付了。',
          effects: ['gold -40'],
          goto: 'a3_03b',
        },
      },
    ],
  },

  a3_03b: {
    id: 'a3_03b',
    title: '晒场',
    loc: '仙界北部 · 官道旁的村子',
    text: [
      '过了关卡十里，路边一个村子的晒场上围着人。一个上了年纪的里正被绑在石碾上，两名血歌的兽人轮流抽鞭子。血歌是替大地精打头阵的兽人奴隶氏族，仗打完了被安置在新占的村子里，催粮和弹压都是他们的差事。',
      '一名队正站在旁边报数，队正是管三十个兵的军士。村里今年的粮差了三成，照章程，里正替全村受四十鞭。他报到了十一。围着的村民没有一个抬头，里正的孙女被人捂着嘴按在人堆里。',
      { if: 'party.raghu', speaker: '罗怙', text: '拦下来不难，三个人。难的是三天以后。那时我们不在这里，他们还在，村子也还在。' },
      { if: 'party.jivaka', speaker: '耆婆', text: '四十鞭，照这个打法，他这个年纪撑不到三十。' },
    ],
    choices: [
      { text: '冲进晒场，拦下鞭子', combat: FLOG_FIGHT },
      {
        text: '替村里补上欠粮的钱，换他少挨几鞭',
        req: 'gold >= 60', reqText: '需要 60 钱', cost: { gold: 60 },
        effects: ['rep commons +1', { if: 'party.jivaka', then: ['approval jivaka +1'] }],
        result: '队正掂了掂钱袋，翻开本子看了一条，说折粮的钱可以抵一半的罚。鞭子在第二十下停了。里正被解下来的时候还能自己站着。队正当着你的面把钱点清封好，写了一张收条，盖上营里的印：这笔钱是入公账的。',
        goto: 'a3_04',
      },
      {
        text: '低下头，挑着炭从晒场旁边走过去',
        effects: [{ if: 'party.raghu', then: ['approval raghu +1'] }, { if: 'party.jivaka', then: ['approval jivaka -1'] }, 'xp 40'],
        result: '你走过去了。身后的报数一直报到四十，鞭子停了，然后是泼水的声音。有人把里正从石碾上解下来，抬回了村里。走出二里地，你才发现扁担在肩上压出了一道血印，一路上你没有换过肩。',
        goto: 'a3_04',
      },
    ],
  },

  a3_04: {
    id: 'a3_04',
    title: '斧柯山',
    art: 'ev_feyforest',
    loc: '斧柯山 · 柴门',
    date: '1452年冬',
    text: [
      { if: 'flag.flogging_stopped', text: '你离开那个村子的第三天，消息追了上来。打伤军士的人没有抓到，账记在了村子头上：全村罚双倍的粮，限一个月缴清。里正保住了命，他的村子今年冬天要饿肚子。' },
      '冬至前，你回到了斧柯山。南坡的栗树砍掉了一半，山坡上是一排排齐膝高的树桩，江流堡外那几架大砲的砲架用的就是这里的木头。柴门的山门还在：三间木屋，一座柴棚，门前一只劈柴用的老木墩。掌门常洛七十六岁了，坐在木墩旁边等你。',
      { if: 'flag.yard_kin_freed', text: '山上的人比你记得的少。当年你从北岸木场带走的那几个同门，是在命令秩序的征夫册上有名字的。人跑了，账记在山上，柴门被拉走了五个人顶数，没有回来。' },
      { if: 'flag.gate_registered', text: '腊月初，一名旗官带着书办上了山。书办把狮令的木牌钉在山门的门柱上，摊开名册，常洛亲手按了手印。{?flag.roster_padded:名册上写了八十个名字。书办数了数屋里的铺位，又看了看后山那片坟，没有上去点。|}接下来要缴斧子：柴门有多少把，照数缴，留下砍柴用的由书办烙上编号。' },
      { if: 'flag.gate_hidden && !flag.god_guarded_gate', text: '你带着人把粮、斧子和树种背进了后山的石洞，山门原样留着，等他们来烧。要紧的是进洞的那条路。开春以后狼骑会来巡山，座狼的鼻子比人灵，四十口人半年踩出来的路，得在下雪以前藏好。' },
      { if: 'flag.god_guarded_gate', text: '冬至那天你站在山门口。旗官带着书办上了山，在二十步外站住，书办的钉子在门柱上弯了六根，木牌原样背下了山。到了腊月，山下樵溪集的集市搬到了山脚，赶集的人说在这里做买卖不用看木牌。' },
      { if: 'flag.gate_burned', text: '弟子们已经把能带走的东西捆好了。柴棚的檐下堆着干透的松枝，是他们自己码的。常洛坐在木墩上，看着你手里的火把，没有拦，也没有催。他只问了一句：门上那块匾，你打算怎么办。那是二百年前开山的人用斧子刻的。' },
    ],
    choices: [
      {
        text: '把六把好斧子藏进柴垛，只缴旧的',
        if: 'flag.gate_registered',
        check: { skill: 'deception', dc: 13, alt: ['sleight'], party: true, mods: [{ if: 'flag.roster_padded', n: -1, why: '名册同铺位对不上，书办留了心' }, { if: 'flag.manual_hidden', n: 1, why: '后山早就有一处藏东西的石洞' }] },
        ok: {
          text: '书办点了三十一把斧子，烙了十二把留用，其余的装了筐。他在柴棚里转了一圈，拿脚踢了踢柴垛，走了。最好的六把还在柴垛里，斧刃上抹着猪油。',
          effects: ['world gates +1', 'rep home +1'],
          goto: 'a3_04b',
        },
        fail: {
          text: '书办一脚踢在柴垛上，听出了声音不对。六把斧子被翻了出来。旗官没有发火，照章程办：隐匿兵器，罚粮三石，留用的斧子从十二把减到六把。柴门今年冬天要少烧一半的炭。',
          effects: ['world gates +1', 'rep home -1', 'rep command -1'],
          goto: 'a3_04b',
        },
      },
      {
        text: '照数缴清，一把也不藏',
        if: 'flag.gate_registered',
        effects: ['world gates +1', 'rep command +1'],
        result: '三十一把斧子在山门前排成一排。书办烙了十二把留用，其余的装了筐。旗官临走时对常洛说，照数缴清的山门他今年见得不多，往后每旬点名，柴门不用全员下山，派两个人到营寨报数就行。山门保住了，早课的时候，十二把斧子四十个人轮着用。',
        goto: 'a3_04b',
      },
      {
        text: '赶在下雪前，把进洞的路藏好',
        if: 'flag.gate_hidden && !flag.hidden_ok',
        check: { skill: 'survival', dc: 14, alt: ['stealth'], party: true, mods: [{ if: 'flag.manual_hidden', n: 2, why: '这条路你五年前就藏过一次' }, { if: "origin == 'sect'", n: 1, why: '这座山你闭着眼也走得出来' }] },
        ok: {
          text: '你让人改走溪水，进洞的最后半里全在水里。旧路上移栽了刺藤，又赶了两头野猪去拱了几天。开春，狼骑上了山，烧了三间木屋和柴棚，在后山转了两天，下去了。洞口离他们最近的时候不到四十步。',
          effects: ['flag hidden_ok', 'world gates +1', 'xp 120'],
          goto: 'a3_04b',
        },
        fail: {
          text: '雪下早了。雪地上的脚印盖不住，你们只好提前封了两个洞口。开春，巡山的狼骑还是找到了最外面的一处洞，里面住着七个人。山门烧了，洞里的七个人没有回来，余下的搬到了更深的地方。',
          effects: ['rep home -1'],
          goto: 'a3_04b',
        },
      },
      {
        text: '花钱请山下的猎户另开一条兽径进洞',
        if: 'flag.gate_hidden && !flag.hidden_ok',
        req: 'gold >= 80', reqText: '需要 80 钱', cost: { gold: 80 },
        effects: ['flag hidden_ok', 'world gates +1'],
        result: '樵溪集的老猎户收了钱，带你们走了一条只有麂子走的路，从山背后绕进洞去，旧路用刺藤封死。开春，狼骑上了山，烧了三间木屋和柴棚，在后山转了两天，什么也没有找到。',
        goto: 'a3_04b',
      },
      {
        text: '到山脚的集市走一圈，再上山见师父',
        if: 'flag.gate_hidden && flag.hidden_ok',
        effects: ['rep home +1'],
        result: '卖炭的、卖栗子的、修斧柄的都在，摊位一直摆到了山道的第一个弯。没有人查木牌，也没有人查手。有个卖炭的认出了你，往你怀里塞了两个烤栗子，不肯收钱。回到山上，常洛还住在木屋里，早课照常。他没有问你冬至那天的事，只问栗子是哪一家的，说那一家的火候一向烤得过头。',
        goto: 'a3_04b',
      },
      {
        text: '摘下山门的匾，带进山里，再点火',
        if: 'flag.gate_burned',
        effects: ['rep home +1'],
        result: '你搬来梯子，把匾摘了下来，两尺长的一块栗木，背面还留着斧子的砍痕。然后你把火把伸到了柴棚的檐下。松枝烧得很快，三间木屋的梁是最后塌的。弟子们站在雪地里看到天亮，匾由最小的那个孩子背着。',
        goto: 'a3_04b',
      },
      {
        text: '连匾一起烧，什么也不留',
        if: 'flag.gate_burned',
        effects: ['rep sects +1'],
        result: '你说匾也是木头。常洛点了点头，说开山的人刻它的时候，本来也没有想过要它传二百年。你把火把伸到了柴棚的檐下。三间木屋的梁是最后塌的。这件事后来传到了南边，传的人说柴门是自己烧的，连一块匾也没有留给大地精。',
        goto: 'a3_04b',
      },
    ],
  },

  a3_04b: {
    id: 'a3_04b',
    title: '斧谱',
    text: [
      '这年冬天，常洛把斧谱交给了你。斧谱是柴门二百年的功夫，用炭画在一张张栗树皮上，拿麻绳穿着，卷起来有一抱粗。他是在劈柴的木墩前交给你的，交的时候另一只手还扶着斧子。',
      { speaker: '常洛', text: '柴砍得好，冬天不冷。别的我没有教过你，也教不了你。这卷东西你带着走。你走得动，山走不动。' },
      { if: "origin == 'sect' && !flag.fengchun_alive", text: '从这天起，你是柴门的掌门。弟子们在雪地里给你行了礼，行完礼，各人回去接着劈自己那一堆柴。' },
      { if: "origin == 'sect' && flag.fengchun_alive", text: '掌门的位子由大师兄冯椿接了，他留在山上管四十口人的吃穿。斧谱跟着你，因为你常年在山外走，万一山上出事，功夫不至于一起丢掉。' },
      { if: "origin != 'sect' && flag.fengchun_alive", text: '掌门的位子由大弟子冯椿接了。他当着全山的人认你作师弟，说柴门的门槛低，砍过柴的都算。斧谱跟着你，因为你常年在山外走。' },
      { if: "origin != 'sect' && !flag.fengchun_alive", text: '柴门的大弟子冯椿五年前死在了锋爪部。常洛把山门托给了你这个外人。他说柴门的门槛低，替柴门挑过担子的都算自己人，没有弟子出声反对。' },
      { if: 'flag.hidden_ok && !flag.god_guarded_gate', text: '常洛跟着弟子们进了后山。洞里潮，他每天还是起来劈柴，劈得慢了，一早上只劈得完一小堆。他在洞里又活了几年。' },
      { if: 'flag.god_guarded_gate', text: '常洛问你还觉不觉得饿。你说不觉得。他说那就好，省一口粮，然后照常叫你去早课。门柱上那六个钉眼他不许弟子补，说留给上山的人看。他每天还是起来劈柴，又活了很多年。' },
      { if: '!flag.hidden_ok', text: '他没有过完这个冬天。腊月二十三，早课的时候他没有出来。弟子们用他自己劈的柴烧了水，替他擦了身，葬在后山，面朝着那片砍了一半的栗树林。' },
    ],
    first: ['item +axe_manual', 'quest q_home stage 3', { if: 'flag.hidden_ok', then: ['flag changluo_alive'] }],
    choices: [
      {
        text: '在师父的木墩前，劈完一千斧',
        if: "origin == 'sect'", tag: '柴门弟子', once: true,
        effects: ['xp 150', 'rep home +1', { if: 'flag.s_thousand_cuts', then: ['heal 2d6'] }],
        result: '你从天亮劈到天黑。柴门的早课就是这个，一千斧，一斧一斧地数。{?flag.s_thousand_cuts:五年前下山那天，你也劈完过一千斧。劈到最后几斧，斧子落下去不再用得着手腕催，木头是自己顺着纹裂开的。师父说过，谱上只有三斧，第四斧藏在第一千斧里，要自己砍到了才知道。你停下来，把那一下的分寸记在了手上。|劈到七百多斧，你的虎口裂了，血把斧柄染黑了一截。你劈完了。师父说过，谱上只有三斧，第四斧藏在第一千斧里，要自己砍到了才知道。你今天没有找到，手却比早上稳。}',
      },
      {
        text: '替师父守完头七再下山',
        if: '!flag.hidden_ok', once: true,
        effects: ['rep home +2'],
        result: '你在坟前搭了一个草棚，守了七天。仙界的百姓相信，人死了要好好埋，有人守着过了头七，气才不会散。每天早上，弟子们把早课挪到了坟前，一千斧，斧声在砍秃了的山坡上传得很远。',
      },
      {
        text: '询问常洛：斧谱最后一页为什么是空的',
        if: 'flag.hidden_ok', once: true,
        effects: ['rep home +1', 'xp 80'],
        result: '常洛说那一页是留给拿斧谱的人自己画的，前面十一代掌门，每人只画了一页。他那一页画的是怎样劈湿栗木。他说你不用急，他是六十岁以后才想好要画什么的。',
      },
      { text: '背上斧谱下山，回南边去', goto: 'a3_05' },
    ],
  },

  a3_05: {
    id: 'a3_05',
    title: '山里的营地',
    art: 'ev_cave',
    loc: '仙界南部 · 陆真的营地',
    date: '1453年春',
    text: [
      '开春以后，你回到了南边。御犛门的掌门陆真在傲山以南的溶洞里扎了营，不肯登记的人陆续来投，如今有三百多。她打的是大地精最不擅长的仗：三五个人摸一处哨，打完就散进山里，从不排开了打。',
      '南边几派的人、从北边逃来的人都在这里碰头。义贼坞是南边一个替百姓偷运粮和人的门派，坞主萧英七十一岁，她的船就泊在洞外的暗河上。{?flag.gate_registered:你在北边有一座登了记的山门|你在北边的山上还有四十口人}，在这里有一张铺。',
      '洞口支着货郎的担子，卖的是缴来的甲和南边打的兵器。旁边坐着一个药僧，面前摆着一排陶罐。',
      { if: 'party.jivaka', text: '耆婆在营地旁边另搭了一座伤棚。山里的人抬来过，山下村子的人抬来过，有一次夜里，两个血歌的兽人把一个断了腿的同伴放在棚口就走了。他都收。' },
      { if: 'party.kazu', text: '卡祖每天清早跟着傲山的僧人打坐。他学不会运气，大地精的法术走的是另一条路。可是他坐得住了，一坐就是半个时辰，手不再去摸腕上的疤。' },
      { if: '!flag.a3_luzhen_answered', speaker: '陆真', text: '你在北边有山门，在我这里有铺。我只问一句：你打不打。' },
    ],
    shop: {
      name: '营地的货郎和药僧',
      blurb: '货郎收缴获的东西，也卖。药僧的药是照傲山的方子配的。',
      stock: ['healing_potion', 'greater_healing_potion', 'superior_healing_potion', 'antidote', 'alchemist_fire', 'studded', 'scale', 'breastplate', 'command_scale', 'longbow', 'halberd', 'mist_mask'],
      markup: 1.2,
    },
    choices: [
      {
        text: '回答陆真：打',
        if: '!flag.a3_luzhen_answered', once: true,
        effects: ['flag a3_luzhen_answered', 'rep sects +1'],
        result: '陆真点了一下头，把下个月要摸的三处哨卡画在地上给你看。她说她不要你带多少人来，她要你走北边那条官道时多看两眼：哪一道关卡换了人，哪一座粮仓新添了哨。',
      },
      {
        text: '回答陆真：看情形，你在北边还有一座山要顾',
        if: '!flag.a3_luzhen_answered', once: true,
        effects: ['flag a3_luzhen_answered', 'rep home +1'],
        result: '陆真说南边没有“情形”，南边只有打和不打。说完她看了看你背上那卷树皮，又说算了，旧牛宫丢的时候她什么也没有带出来，你有东西要顾，她不拦。铺给你留着。',
      },
      {
        text: '询问萧英：往烟州运人的船缺什么',
        once: true,
        effects: ['flag ferry_talked', 'rep commons +1'],
        result: '萧英说船不缺，撑船的人也不缺。烟州是仙界以东的大河平原，那里没有大地精，她的船已经往那边运了大半年人。缺的是下游的码头肯不肯收：零星的手艺人好办，成群带兵器的和尚，衙门不让上岸。她说这件事得有人去谈，她记下了你的名字。',
      },
      {
        text: '拆开朱掌门托人带来的信',
        if: 'flag.zhu_backed', once: true,
        effects: ['flag zhu_letter'],
        result: '信很短。朱掌门说她记得六年前你在大会上替她说过话。协理的位子上缺一个知道山里事的人，章程是死的，执行章程的人可以是活的。她问你肯不肯回侠岛去，哪怕只是去看一看。信末没有落款，盖的是戟林的旧印。',
      },
      {
        text: '夜里挑几个孩子，照斧谱教樵道',
        if: 'item.axe_manual >= 1', once: true,
        effects: ['flag night_school', 'rep home +1'],
        result: '你挑了五个孩子，最小的九岁，都是在逃难路上没了师父的。没有那么多斧子，你让他们先用木棍劈，一晚上三百下。别派的人看了几天，说这算什么功夫。孩子们没有理会，他们数数数得很认真。',
      },
      {
        text: '把别派失了山门的孤儿记在柴门名下',
        if: "faction == 'mountain' && (flag.gate_registered || flag.hidden_ok)", tag: '守山', once: true,
        effects: ['flag orphans_enrolled', 'world gates +1', 'rep sects +1'],
        result: '营地里有十一个孩子，师门没了，师父死了。你把他们的名字一个一个写下来，各人原先是哪一派的，学到了哪一步，也都记上，托人送回了斧柯山。{?flag.gate_registered:柴门的名册上本来就留着空，他们顶着柴门弟子的名字，点名的时候站在后排。|后山的洞里添了十一张铺。}他们的旧功夫各练各的，没有人逼他们改。',
      },
      {
        text: '收下里正托人送来的那袋盐',
        if: 'flag.flogging_stopped', once: true,
        effects: ['rep commons +1', 'item +bandage'],
        result: '送盐的是里正的孙女，走了十来天山路。她说村里去年冬天饿死了两个老人，爷爷让她带一句话：鞭子他宁可挨完，可是那天有人肯站出来，全村人都看见了。盐你分给了伤棚，她带来的一卷干净的布你留下了。',
      },
      {
        text: '陪柳蘅练矛，喂她一百招',
        if: 'party.liuheng', once: true,
        effects: ['approval liuheng +1'],
        result: '{?flag.liuheng_maimed:柳蘅用的是左手。头三十招她的矛尖总是偏出去两寸，她一声不响，退回原地再来。到第一百招，她扎中了你胸口的护心镜，力道不大，位置分毫不差。|柳蘅的矛比在堡里的时候更快了。}她收了矛，说这些年她只在擂台上同一个人打，现在她得学怎样带着四十个人打，这个靳掌门没有教过她。',
      },
      {
        text: '看罗怙教三百人排岗换哨',
        if: 'party.raghu', once: true,
        effects: ['approval raghu +1'],
        result: '罗怙不教他们站盾列，溶洞里排不开。他教的是换哨：谁接谁的岗，口令一夜换几次，哨位上的人倒了，下一个人从哪条路补上去。他说陆真的打法是对的，可是三五个人出去摸哨，也得有人知道他们几时该回来。',
      },
      {
        text: '替耆婆按住一个要锯腿的伤者',
        if: 'party.jivaka', once: true,
        effects: ['approval jivaka +1'],
        result: '伤者是山下的一个樵夫，腿是被捕兽夹打烂的，同打仗没有关系。耆婆锯得很快，一边锯一边同那人说话，问他家里几口人，柴卖到哪个集上。锯完了，他洗着手对你说，这座棚子里十个人有六个不是打仗伤的，仗打不打，人都要治。',
      },
      {
        text: '询问雅泽：这座溶洞营地哪里守不住',
        if: 'party.yaze', once: true,
        effects: ['approval yaze +1'],
        result: '雅泽说了三处：暗河的出口没有设栅，洞顶有两个天窗可以垂绳，存粮全堆在一个地方。她说工兵营要拿下这里用不了两天。说完她去找了陆真。陆真骂了一句，第二天照她说的把粮分成了四处。',
      },
      {
        text: '陪卡祖打坐，听他问气和法术的分别',
        if: 'party.kazu', once: true,
        effects: ['approval kazu +1'],
        result: '卡祖问你，侠客的气是一天一天养出来的，他的法术是生下来就有的，为什么养出来的没有人管，生下来的要上镣。你答不上来。他说没关系，他只是想把问题先问出来，免得自己以为已经有了答案。',
      },
      {
        text: '在洞里睡足一夜',
        once: true,
        effects: ['rest long'],
        result: '溶洞深处冬暖夏凉，听不见外面的风。你醒来的时候，洞口已经有人在磨斧子，暗河上的船又走了一条。',
      },
      { text: '去洞口：边方来人了', goto: 'a3_06' },
    ],
  },

  a3_06: {
    id: 'a3_06',
    title: '白龙的招兵',
    date: '1453年夏',
    text: [
      '入夏，边方的使者裴仲明又到了溶洞营地的洞口。边方是仙界以东的军国，国王龙新竹人称西方白龙，自居烟州的守护者。六年里裴仲明来过三次，带来的是几车弩和同一句话：再等等。这次他没有带弩。',
      '他带来的是一道招兵的文书。边方王发兵打禁城了，禁城是烟州中部禁丘的都城。边方要招三百名能打的侠客编进军里，给饷，给路引，家眷可以迁到边方的地界上去住。他把文书念完，又添了一句。',
      { speaker: '裴仲明', text: '王上说，禁丘一平，西边就是下一个。我带来的只有这一句，同以前一样，我没有别的话可带。' },
      '洞里的人都听出了这句话的另一层意思：边方要等命令秩序打到自己门口，才会动手。仙界的仗，他们不来。',
      { speaker: '陆真', text: '滚。带着你的路引滚。我的人死，也死在仙界。' },
      { if: 'party.raghu', speaker: '罗怙', text: '饷是按月发，还是按人数一次发清。家眷的地，给的是田契，还是只给住处。陆掌门，你先别瞪我。这里有人该走，走的人得知道自己卖了多少钱。' },
    ],
    first: ['codex bianfang'],
    choices: [
      {
        text: '盯着裴仲明看：他自己还信不信这句话',
        once: true,
        check: { skill: 'insight', dc: 13, mods: [{ if: 'flag.bianfang_pledge', n: 2, why: '你见过他盖印时的样子' }] },
        ok: {
          text: '他念“西边就是下一个”的时候，眼睛看的是文书，那上面没有这一句。他自己已经不信了。他这次来，是替洞里这些人找一条活路：编进边方的军里，至少有饷，有地，家眷不用躲在山里。援兵不会来了，他比你们早知道。',
          effects: ['flag knows_no_help', 'xp 100'],
        },
        fail: {
          text: '他的脸上什么也看不出来。四十多岁的文官，在边方的朝堂上站了半辈子，练的就是这个。你盯得太久，他把文书卷了起来，往后退了半步。',
          effects: ['rep bianfang -1'],
        },
      },
      {
        text: '告诉他：你见过边方的兵先过河是什么样子',
        if: "origin == 'sir'", tag: '室利遗民', once: true,
        effects: ['rep sir +1', 'rep bianfang -1'],
        result: '你说的是十九年前的吉罗补罗渡口。一万四千边方军先渡了河，把室利丢在了对岸。你说这一次不管有谁跟他去边方，你都会替这些人盯着：哪一天边方的兵又先过了河，把他们丢在对岸，你会让仙界每一座山都知道。裴仲明低下了头。他说那一年他还没有入仕，可是那条河他后来去看过。',
      },
      {
        text: '放愿意去的人跟他走',
        effects: ['flag sent_to_bianfang', 'flag bianfang_passage', 'rep bianfang +2', 'world league -1', { if: 'party.raghu', then: ['approval raghu +1'] }],
        result: '你说愿意去的不拦。当天夜里走了四十几个，后来陆陆续续凑到了二百出头，多半是拖着家眷的。陆真没有同他们告别。裴仲明临走时留下了一块过境的令牌，说凭它，往后山里的船可以走边方的水道。',
        goto: 'a3_07',
      },
      {
        text: '不许他在营地里招人',
        effects: ['rep bianfang -1', 'rep sects +1'],
        result: '你说营地里的人不卖。裴仲明把文书收进了袖子，朝你和陆真各行了一礼，一个人下山去了。陆真看着他的背影说，六年了，这是他最像样的一次：至少没有再让大家等。',
        goto: 'a3_07',
      },
      {
        text: '同他谈另一笔买卖：边方不出兵，放船过境',
        check: {
          skill: 'persuasion', dc: 14,
          mods: [
            { if: 'flag.bianfang_pledge || flag.r_bianfang_token', n: 2, why: '你手里有边方自己给的凭据' },
            { if: 'flag.knows_no_help', n: 1, why: '你清楚他是来找活路的' },
            { if: 'flag.ferry_talked', n: 1, why: '萧英的船路你问清楚了' },
          ],
        },
        ok: {
          text: '你说人不卖，路可以谈：义贼坞的船往烟州运老弱，要借边方的水道，边方不收税，不扣人。裴仲明想了很久，说这件事他做得了主，因为它不用王上出一个兵。他写了一张过境的凭条，盖了自己的私印。',
          effects: ['flag bianfang_passage', 'rep bianfang +1', 'xp 120'],
          goto: 'a3_07',
        },
        fail: {
          text: '裴仲明说水道的事归边方的水师管，他一个使者做不了主，只能把话带回去。他下山的那天夜里，营地里有十几个人悄悄跟着他走了。陆真第二天清点人数，没有派人去追。',
          effects: ['world league -1'],
          goto: 'a3_07',
        },
      },
    ],
  },

  a3_07: {
    id: 'a3_07',
    title: '三年',
    art: 'ev_dark_forest',
    loc: '仙界南部 · 剑虚寺',
    date: '1455年',
    text: [
      '三年过去了。陆真的鬓角白了，她今年三十七岁。傲山的权掌门去年死在寺里，是老死的，晴空宗的弟子把他葬在了朝北的山坡上。北边登了记的山门里，开始有孩子把盾列操得比拳好。',
      { if: 'is.immortal', text: '{?party.raghu:罗怙开始拄拐了。|营地里的老人一年比一年少。}你还是鳝鱼田那天的样子，连那年留下的一道疤都没有变浅。新来的孩子以为你同他们差不多大，喊你的时候不带称呼。' },
      '今年命令秩序的大军进了南边，冲的是剑虚寺。寺后的矿是东洲最大的魔晶矿。魔晶里有一种黑的，东洲人叫它寇拉希，能让法术和外放的气失效，大地精锁法师的镣铐就是用它打的。大元帅还想要寺里的一把剑：空刃，一把能斩断法术的黑剑，由守剑会世代看守。',
      '剑虚寺修在一道深涧的南岸，从官道过来只有一座藤桥。守剑会的雍会首背着一只长木匣，正带人往寺后的丛林撤。三年前他说过，剑不离山是守剑会的第一条规矩。今天他亲手破了它。狼骑的前锋已经到了桥北，得有人在桥头挡一阵。',
      { speaker: '雍会首', text: '剑在，守剑会就在。寺可以再修。桥头替我守两刻钟，两刻钟以后你们自己走，不要等我们。' },
      { if: 'party.liuheng', speaker: '柳蘅', text: '守剑会带着剑跑，鳝鱼田守着田死。我想了七年，还是不知道哪个对。{?flag.liuheng_maimed:不过我左手的矛现在不慢了，桥头算我一个。|桥头算我一个。}' },
    ],
    first: ['codex kongren', 'codex jianxusi'],
    choices: [
      { text: '守住桥头，替守剑会断后', combat: BRIDGE_FIGHT },
      {
        text: '守住桥头，先找出藤桥是顺着哪一根老藤搭的',
        if: "class in ['ranger', 'druid']", tag: '游侠、德鲁伊',
        combat: { ...BRIDGE_FIGHT, specials: [BRIDGE_CUT_SURE, BRIDGE_SCARE] },
      },
    ],
  },

  a3_07b: {
    id: 'a3_07b',
    title: '只够一件事',
    text: [
      { if: 'flag.a3_bridge_held', text: '桥头守住了。对岸的大队没有桥可走，要绕到下游的浅滩，来回是大半天的路。守剑会的人进了丛林，那只长木匣没有落到命令秩序手里。' },
      { if: '!flag.a3_bridge_held', text: '你是被守剑僧拖进寺里才醒过来的。桥头丢了，狼骑过了涧，正在前院逐屋搜。守剑会的人还是走脱了，他们比你们早走了两刻钟，那只长木匣已经进了丛林。' },
      '剩下的时间只够做一件事。藏经阁里有守剑会三百年的剑谱，装在一只樟木匣里，雍会首只带得走剑。寺后的工棚里还住着两百多口人，都是矿工的家眷。大军一到，男人照样下矿，女人和孩子要被编去洗矿、背石头。',
      '留下来的一个老守剑僧把藏经阁的钥匙放在你手里。他说两边他都去不了，他的腿只够走到山门口。',
    ],
    choices: [
      {
        text: '去藏经阁，抢出那一匣剑谱',
        effects: ['flag sword_texts_saved', 'world gates +1', 'rep sects +1'],
        result: '樟木匣比你想的沉，里面是三百年里每一代会首手抄的剑谱。你背着它从后墙翻了出去。山下的工棚里已经响起了哨子和哭声。守剑会往后在哪里重立山门，都有东西可以教。那两百多口人，你没有带出来。',
        goto: 'a3_08',
      },
      {
        text: '去工棚，领矿工的家眷从后山走',
        effects: ['flag miners_led_out', 'world folk +1', 'rep commons +1'],
        result: '两百多口人，一半是孩子。你让他们一个拉着一个的衣角，顺着后山的水沟往下走，天黑前进了丛林。回头看的时候，藏经阁的方向起了烟。大地精不烧书，那是老守剑僧自己点的火。',
        goto: 'a3_08',
      },
    ],
  },

  a3_08: {
    id: 'a3_08',
    title: '黑矿',
    loc: '剑虚寺后山 · 矿场',
    date: '1455年冬',
    text: [
      '入冬，你带着几个人摸回了剑虚寺。寺现在是狼令的营房，狼令是命令秩序里管后勤和占领地的一支。后山的矿场围了两道木栅。矿工是抓来的本地人和戴镣的法师，挖出来的黑魔晶就地碾碎、熔铸，打成寇拉希的镣环，装箱运往北边室利的作坊。',
      { if: 'flag.miners_led_out', text: '矿上少了一批熟手。当年被你领走的那两百多口人里，有不少是从小在矿边长大的。新抓来的人不会看矿脉，出矿比从前慢了三成，监工的鞭子也比从前勤。' },
      '栅栏外的茶棚里坐着一个地精书办，他出身被盗宝石氏族，那是替大地精做杂役的地精奴隶氏族，他在矿上管记数。他肯卖消息，价钱是半袋盐：守矿的有两队兵，每月十五有一趟车把镣箱运走。',
      '你要定的是做哪一件。劫矿，能把栅栏里的人放出来，矿上很快会换一批人接着挖。不动手，跟着运镣的车把整条路线摸清，留到更大的事上用，栅栏里的人今年冬天还得下矿。',
      { if: 'party.kazu', speaker: '卡祖', text: '我手腕上的疤，就是这种石头磨出来的。我想到坑边去，看看它在地里是什么样子。行不行。' },
    ],
    first: [{ if: 'party.kazu', then: ['quest q_kazu stage 4'] }, 'codex korashi'],
    choices: [
      {
        text: '带卡祖到矿坑边去看',
        if: 'party.kazu', once: true,
        effects: ['approval kazu +1'],
        result: '卡祖在坑边蹲了很久。矿脉露在外面的一段是哑黑的，不反光。他伸手去摸，指尖离石头还有一寸的时候缩了回来，脸色发白。他说他原以为镣是人造出来害人的东西。它本来就在地里，长了不知道多少年，是有人把它挖出来，量了他手腕的尺寸。',
      },
      {
        text: '走近矿口，试试自己的法术还在不在',
        if: 'is.caster', tag: '施法者', once: true,
        effects: ['hp -4', 'xp 120'],
        result: '离矿口还有二十步，你的头就疼了起来，疼得很具体，是有人拿凿子在太阳穴里一下一下地凿。口诀念得出来，后面什么也接不上。你退回来，蹲在地上缓了很久。茶棚里的书办说，这一坑的石头，够打三万副镣。',
      },
      {
        text: '用军中的话同书办多聊几句',
        if: "origin == 'deserter'", tag: '逃兵', once: true,
        effects: ['flag a3_knows_quota', 'xp 100'],
        result: '书办听出了你的口音，是营房里长大的人才有的那种。他朝四周看了看，多说了一句：室利的作坊今年在加夜班，上面下来的镣数是照整个仙界的丁口册备的，一户一副，只多不少。他说他只是记数的，数是多少，他就记多少。',
      },
      {
        text: '夜里劫矿，砸开栅栏放人',
        check: {
          skill: 'stealth', dc: 14, alt: ['athletics'], party: true,
          mods: [
            { if: 'flag.miners_led_out', n: 1, why: '看守的新手多，夜里巡得稀' },
            { if: 'party.kazu', n: 1, why: '卡祖认得管镣的兵把钥匙挂在哪里' },
          ],
        },
        ok: {
          text: '你们从排水的暗沟摸了进去，砸开了三处栅门，烧了碾房。四百多个矿工跑进了山里，十几个戴镣的法师是被人背出来的。不到一个月，矿上换了一批人接着挖，附近三个村子被抽了丁。山里的人说起这一夜，说的是栅门开的时候，里面的人没有一个出声。',
          effects: ['flag mine_raided', 'world order -1', 'world folk -1', 'rep commons +1', 'xp 200'],
          goto: 'a3_09',
        },
        fail: {
          text: '第二道栅栏上挂着铃。铃一响，两队兵都出来了。你们只砸开了一处栅门，跑出来几十个人，自己折了两个。不到一个月，矿上补齐了人，附近三个村子被抽了丁。碾房一天也没有停过。',
          effects: ['world folk -1', 'hp -8', 'rep sects -1'],
          goto: 'a3_09',
        },
      },
      {
        text: '不动手，跟着运镣的车把路线摸清',
        effects: ['flag chain_route_known', 'xp 150'],
        result: '你们跟着那趟车走了十来天。镣箱出了矿场走官道，在侠岛北岸的粮台歇两夜，同军粮一起装船北上。押车的是一队步军和一个戴镣的法师，每到一处关卡换一次封条。你把每一站都记了下来。栅栏里的人，这个冬天还在下矿。',
        goto: 'a3_09',
      },
    ],
  },

  a3_09: {
    id: 'a3_09',
    title: '灵泉',
    art: 'ev_oni_fortress',
    loc: '仙界西部 · 云雾师门的山谷',
    date: '1456年',
    text: [
      '仙界的雾不全是天生的。西边的云雾师门修深雾宗，掌门阿婆娑罗守着山谷里的几处灵泉，借泉里的气养雾。气是人人都能靠吐纳和练武养出来的那股力，泉里的气是从灵界渗出来的，比人身上的浓得多。雾里的路只有云雾师门的人认得，大地精的步军在这里整队整队地失踪过。',
      '今年命令秩序请来了帮手。西边魔岭的鬼居里住着有角食人魔，东洲人叫他们鬼：三米高，头上长角，靠吸食别人的气活着。一个鬼带着两什步军进了山谷，要把泉喝干。泉一干，这条山谷的雾三天就散。',
      { speaker: '阿婆娑罗', text: '泉眼只有一丈见方。它要喝，就得跪下来，那是它最矮的时候。我的弟子只剩九个了，所以我请了你们。' },
      { if: 'party.jivaka', speaker: '耆婆', text: '被吸干了气的人我治过。身上没有伤，先是不想吃饭，然后是不想活。我治好的不到一半。别让它的嘴对着你。' },
      { if: 'is.god', text: '那个鬼从雾里走了出来，没有看泉。跟来的两什步军落在它身后十步远，行军的时候他们一向躲着它走。它抬起头闻了闻，转过身，朝你走了过来，步子越来越快。它说的是东洲话，说得很慢：你是东洲最大的一口井。' },
    ],
    first: ['codex oni', 'codex mist'],
    choices: [
      { text: '守在泉眼旁边，等它过来', combat: SPRING_FIGHT },
      {
        text: '站着不动，让它喝',
        if: 'is.god', tag: '神',
        effects: ['flag spring_saved', 'flag a3_god_well', 'world order -2', 'world gates +1', 'rep sects +1', 'xp 300'],
        result: [
          '那个鬼三米高，手里的铁棒有阿婆娑罗两个人长。守泉的九个弟子摆好了阵，它看也没有看，从阵旁边绕了过去，在你面前跪了下来，这是它最矮的时候。阿婆娑罗喊你躲开。你站着没有动。',
          '它张开嘴吸了一口，停住了。它又吸了一口，铁棒从手里滑下去，砸在了石头上。然后它抱着肚子弯下腰，额头抵着地，同吃撑了的人一样，两只角在泥里划出了两道沟。两名步军照条令上前扶它，一边一个架住胳膊，扶不动，又上来四个，还是扶不动。',
          '带队的什长看了看泉，又看了看你，下令收队。他们砍了两棵树扎成拖架，十几个人把它拖出了山谷，雾在他们身后合上了。泉眼里的水一滴没有少。阿婆娑罗最小的那个弟子蹲在泉边看了很久，回头问师父：它刚才喝的到底是哪一口井。',
        ],
        goto: 'a3_09b',
      },
      {
        text: '循着气味，在雾里先找到它',
        if: "race == 'harimari'", tag: '虎人',
        combat: { ...SPRING_FIGHT, specials: [SPRING_STEP, SPRING_SCENT] },
      },
      {
        text: '盯住它吸气的动静，再守泉眼',
        if: "class == 'monk'", tag: '武僧',
        combat: { ...SPRING_FIGHT, specials: [SPRING_STEP, SPRING_SEE] },
      },
      {
        text: '戴上鱼鳔面罩，守进雾最浓的地方',
        if: 'item.mist_mask >= 1',
        combat: { ...SPRING_FIGHT, specials: [SPRING_STEP, SPRING_MASK] },
      },
    ],
  },

  a3_09b: {
    id: 'a3_09b',
    title: '泉边',
    text: [
      { if: 'flag.a3_god_well', text: '鬼被拖出山谷的时候还抱着肚子，铁棒是另外四个兵抬走的。阿婆娑罗让弟子把泉眼周围踩乱的石头一块一块摆回原处，这件事做了一整夜。' },
      { if: 'flag.spring_saved && !flag.a3_god_well', text: '鬼倒在泉边，角断了一根。剩下的步军退出了山谷，雾在他们身后合上了。阿婆娑罗让弟子把泉眼周围踩乱的石头一块一块摆回原处，这件事做了一整夜。' },
      { if: '!flag.spring_saved', text: '你醒来的时候躺在谷口的石头上，是云雾师门的弟子把你背出来的。鬼在泉边跪了一个时辰，站起来时泉眼已经见了底。三天以后，这条山谷的雾散了，对面山坡上的树看得一清二楚。阿婆娑罗带着剩下的弟子去守下一处泉。' },
      { if: 'flag.spring_saved && is.god', speaker: '阿婆娑罗', text: '它不是冲着泉来的，它是冲着你来的。现在它知道了。它回去会告诉鬼居，东边这口井喝不得。往后一百年，魔岭的鬼不会再往东看。' },
      { if: 'flag.spring_saved', text: '阿婆娑罗要谢你们。云雾师门拿得出手的只有两样：雾里的走法，和认得这些走法的人。' },
      { if: '!flag.spring_saved', text: '走之前她问你，云雾师门只剩六个人了，有什么是她还能替山里做的。' },
    ],
    choices: [
      {
        text: '请她派弟子替山里各路人马传信',
        effects: ['world league +1', 'rep sects +1'],
        result: '阿婆娑罗答应了。{?flag.spring_saved:从这年起，云雾师门的弟子顺着雾走，把陆真的营地、北边藏着的山门和西边的几处寨子连了起来。|没有雾，她的弟子走的是夜路。}一封信从南到北要走二十天，可是各路人马第一次知道了别人还在不在。',
        goto: 'a3_10',
      },
      {
        text: '向她讨雾里的走法和一只鱼鳔面罩',
        effects: ['item +mist_mask', 'xp 150'],
        result: '她给了你一只浸过药的鱼鳔面罩，又让一个弟子带你在雾里走了三天。{?flag.spring_saved:三天里你学会了怎样在看不见自己脚的地方认路。|雾虽然散了，认路的法子在别的山谷照样用得上。}她说这东西救不了一座山门，只救得了戴它的人。',
        goto: 'a3_10',
      },
    ],
  },

  a3_10: {
    id: 'a3_10',
    title: '屯垦村',
    loc: '仙界北部 · 新开的山谷',
    date: '1457年',
    text: [
      '北边清出来的一条山谷里盖起了屯垦村。六十户，全是大地精的家眷，从蛇脊山脉下面的矿都迁上地面的：有老人，有孩子，有一块种了两年的田，田埂修得笔直。村里只驻着一队兵，三十个人。',
      '陆真带着四十个人伏在山梁上，你在她旁边。天快黑了，村里的烟囱一家一家冒了烟，有人在喊孩子回去吃饭。',
      { speaker: '陆真', text: '他们住下来，就再也赶不走了。再过十年，这条谷里长大的孩子会说这里是他们的老家。趁现在，烧。' },
      '山梁上没有人说得出她哪里错了。也没有人说得出，下面那些屋子里有谁拿过兵器。',
      { if: "origin == 'deserter'", text: '村口第三户的门牌你认得那个姓。那是贝南的妹妹，贝南是你当年那一什的副手。{?flag.d_killed_benan:她哥哥死在你手里。她不知道你是谁。|她多半听说过，她哥哥那一什出过一个逃兵。}' },
      { if: 'party.yaze && !is.god', speaker: '雅泽', text: '里面的人同山下种田的人一样，没有拿过兵器。你们不归条令管，也不归我管，我拦不住你们。可是你要是烧，我今晚就走。' },
      { if: 'party.yaze && is.god', speaker: '雅泽', text: '你要是自己下去，一个人就够了，用不着他们动手。我想知道你下不下去。你要是烧，我今晚就走。' },
      { if: 'party.kazu && !is.god', speaker: '卡祖', text: '那些孩子算不算兵。你们的规矩里，几岁开始算。' },
      { if: 'party.kazu && is.god', speaker: '卡祖', text: '村里要是也有一个像我那样的孩子呢。他们还没有发现他，你也看不出来。' },
    ],
    first: ['level 7', { if: 'party.yaze', then: ['quest q_yaze stage 3'] }],
    choices: [
      {
        text: '点头：烧',
        effects: ['flag settlers_burned', 'world order -1', 'world folk -2', 'rep command -2', 'rep sects +1', LEAVE_YAZE, { if: 'party.kazu', then: ['approval kazu -2'] }, { if: 'party.jivaka', then: ['approval jivaka -1'] }],
        result: [
          '火是从粮仓点起来的。那一队兵守到了最后一个人，六十户里跑出来的不到一半。陆真的人天亮前撤回了山里，没有一个回头看。{?party.kazu:卡祖三天没有同任何人说话。|}',
          '一个月以后，报复来了。山下三个村子，男女老少，一个没有留。命令秩序的告示贴在烧剩的村口：屯垦村一户，抵本地人一村。{?flag.yaze_left:雅泽是放火的当晚走的，只带了自己的绳尺。|}',
        ],
        goto: 'a3_11',
      },
      {
        text: '下令烧，当众说明：这是你的令，账记在你头上',
        if: "faction == 'vengeance'", tag: '雪耻',
        effects: ['flag settlers_burned', 'world order -1', 'world folk -2', 'world league +1', 'rep command -2', 'rep sects +1', LEAVE_YAZE, { if: 'party.kazu', then: ['approval kazu -2'] }, { if: 'party.jivaka', then: ['approval jivaka -1'] }],
        result: [
          '动手以前，你站起来对山梁上的四十个人说：今晚的令是你下的，往后有人来算这笔账，让他来找你，不要找陆掌门，也不要找各人的师门。然后你第一个下了山梁。那一队兵守到了最后一个人，六十户里跑出来的不到一半。',
          '一个月以后，山下三个村子被屠了。命令秩序的告示上写着你的名字。山里各路人马听说了那晚的话，往后肯听同一个号令的人多了一些。{?flag.yaze_left:雅泽是放火的当晚走的，只带了自己的绳尺。|}',
        ],
        goto: 'a3_11',
      },
      {
        text: '夜里围住村子，把人赶出去，只烧屋和粮',
        check: {
          skill: 'intimidation', dc: 15, alt: ['persuasion'], party: true,
          mods: [
            { if: 'is.hobgoblin', n: 2, why: '你喊的是他们听得懂的口令' },
            { if: 'party.yaze', n: 2, why: '雅泽用军中的话替你喊' },
            { if: 'party.kazu', n: 1, why: '卡祖用乡音喊孩子先出来' },
          ],
        },
        ok: {
          text: '你们在四面山坡上同时点了火把，让村里的人以为来的有几百个。喊话喊了三遍：只要屋，不要人，一炷香以内出村的不追。那一队兵护着家眷退出了谷口，一箭没有放。屋和粮烧到了天亮。陆真说这等于什么也没有做，可是她的人里没有一个反驳你。',
          effects: ['flag settlers_spared', 'flag settlers_driven', 'world order -1', 'xp 200', { if: 'party.yaze', then: ['approval yaze +1'] }, { if: 'party.kazu', then: ['approval kazu +1'] }],
          goto: 'a3_11',
        },
        fail: {
          text: '喊到第二遍，村里的队正吹了哨。三十个兵结了阵，把家眷护在中间往外冲，黑夜里两边都看不清对面是谁。打完清点，陆真的人折了四个，对面躺下的十几个里有两个老人。村子烧了，人大半走脱了。没有人觉得这一夜办成了什么。',
          effects: ['flag settlers_spared', 'world folk -1', 'hp -6'],
          goto: 'a3_11',
        },
      },
      {
        text: '一个人下去，把那一队兵缴了械，村子留着',
        if: 'is.god', tag: '神',
        effects: ['flag settlers_spared', 'flag a3_god_village', 'flag god_revealed', 'world order -2', 'world folk +1', 'rep command +1', { if: 'party.yaze', then: ['approval yaze +2'] }, { if: 'party.kazu', then: ['approval kazu +1'] }],
        result: [
          '陆真说下面是三十个会结阵的兵，她的四十个人摸黑冲下去，少说要折一半，所以只能放火。你让她的人把火把收起来，自己下了山梁。村口的哨兵看见一个人空着手走过来，喝问了三遍。问到第三遍，他的矛已经在你手里了。',
          '那一队兵在晒场上结了阵，三十支矛一齐刺了过来。你一支一支接住，接满一抱就放到地上，最后用他们自己的捆矛绳扎成了一捆。队正要吹哨求援，手摸到胸前，哨子不在了，在你手里。他站得笔直，报了自己的营号和姓名，等你发落。六十户人家都关着门，有个孩子扒着窗缝看你，被大人一把拽了回去。',
          '你把哨子还给了队正，三十个人空着手回营寨去报到，那捆矛由你扛上了山梁。村子留着，一间屋没有烧，谷里谷外没有死一个人。一个月以后也没有报复：条令里“萨满袭村”的处置是加哨，不是屠村，山下的三个村子照常过了年。陆真看着那捆矛说，她打了九年仗，没见过不烧屋也算打下来的村子。{?party.yaze:雅泽在坡上看完了全程。她把三十支矛点了一遍，说数目对，今晚她不走了。|}{?party.kazu:卡祖问你，那个扒窗缝的孩子往后会不会记得今晚。他说他希望那孩子记得。|}',
        ],
        goto: 'a3_11',
      },
      {
        text: '按住陆真的斧子：这个村子不许动',
        effects: ['flag settlers_spared', 'world league -1', 'rep sects -1', { if: 'party.yaze', then: ['approval yaze +1'] }, { if: 'party.kazu', then: ['approval kazu +1'] }],
        result: '陆真看了你很久，把斧子从你手下抽了回去。她说好，这一次听你的，十年以后这条谷里全是大地精的时候，你自己来同他们讲道理。她带着人撤了。往后半年，她没有同你说过一句话，营地里有一半的人跟着她不同你说话。',
        goto: 'a3_11',
      },
    ],
  },

  a3_11: {
    id: 'a3_11',
    title: '疫',
    loc: '仙界北部 · 鳝鱼田旧地',
    date: '1458年夏',
    text: [
      '这年夏天，鳝鱼田的旧地闹了热病。这片水田十年前属于北方的大派鳝鱼田，如今种田的是迁来的室利人，看守他们的是大地精，驻在村里催粮的是血歌的兽人。病不分这些，三种人都在死。',
      '营寨的军医是个年轻的大地精。他托一个卖草药的带话进山：听说山里有个虎人大夫，他不问来历。{?party.jivaka:耆婆当晚就收拾好了药箱。|营地里几个懂医的僧人当晚就收拾了药箱。}',
      '陆真的副手带来了另一个消息。营寨里现在能站着的兵不到一半，寨门夜里只有两个哨。他说这是十年里最好的机会，错过了不会再有。',
      { if: 'party.jivaka', speaker: '耆婆', text: '热病要水，要盐，要有人守着擦身。里面躺着三百多个，我一个人擦不过来。我明早走。你们谁跟我去，现在说。' },
      { if: 'is.god', text: '你用不着药箱。三百多个人，你一夜就能让他们全站起来。' },
    ],
    choices: [
      {
        text: '护送耆婆进疫区治病',
        if: 'party.jivaka',
        effects: ['flag plague_helped', 'world folk +1', 'rep commons +1', 'rep command +1', 'quest q_jivaka stage 3', 'approval jivaka +1'],
        goto: 'a3_11b',
      },
      {
        text: '护送营地里懂医的僧人进疫区治病',
        if: '!party.jivaka',
        effects: ['flag plague_helped', 'world folk +1', 'rep commons +1', 'rep command +1'],
        goto: 'a3_11b',
      },
      {
        text: '护送进去，并以你的名字向军医作保，开官仓',
        if: "faction == 'people'", tag: '济世',
        effects: ['flag plague_helped', 'world folk +2', 'rep commons +1', 'rep command +1', { if: 'party.jivaka', then: ['quest q_jivaka stage 3', 'approval jivaka +1'] }],
        result: '军医说药和粮都在官仓里，动用要有人具名担保。你报了自己的名字，真名。他写下来，按了手印，开了仓。往后这张纸会留在命令秩序的档里：某年某月，山里的某人替三个村子的病人担保过官粮。',
        goto: 'a3_11b',
      },
      {
        text: '趁营寨病倒一半，夜里打下它',
        effects: ['flag plague_raid', 'world order -1', 'world folk -1', 'rep sects +1', LEAVE_JIVAKA],
        result: '寨门是从里面打开的，守门的两个哨烧得站不住。这一仗没有费什么事。陆真的人烧了寨子，带走了兵器和粮，没有人去碰病棚。热病在没有大夫的村子里又走了一个月。{?flag.a3_jivaka_walked:耆婆没有跟你们一起去。那天夜里他一个人背着药箱进了村，后来没有再回营地。|}',
        goto: 'a3_12',
      },
      {
        text: '两样都不做：不许人下山，等病自己过去',
        effects: ['rep commons -1', { if: 'party.jivaka', then: ['approval jivaka -2'] }],
        result: '你说山里的人一个也不许下去，治病的不许，摸营的也不许。热病拖到入秋才过去，三个村子埋了四百多人。{?party.jivaka:耆婆在营地的伤棚里照常裹伤，同你说话只说伤者的事。|}陆真的副手说，十年里最好的机会，就这样看着它过去了。',
        goto: 'a3_12',
      },
      {
        text: '一个人走进病棚，一夜之间把病治好',
        if: 'is.god', tag: '神',
        effects: ['flag god_healed_plague', 'flag plague_helped', 'flag god_revealed', 'rep commons +2', 'rep command +1', 'world folk +2', 'world order -1', { if: 'party.jivaka', then: ['quest q_jivaka stage 3', 'approval jivaka +1'] }],
        result: [
          '病棚里躺着三百多个人，室利人、大地精和兽人挤在同一排草席上。年轻的军医三天没有合眼，他说照这个死法，药和人手再多一倍，到入秋也要埋掉四百个。{?party.jivaka:耆婆背着药箱走到了棚口。你让他把箱子放下，今晚用不上。|}你一个人走了进去，从第一张席子走到最后一张，在每个人的额头上按了一下。',
          '天亮的时候，三百多个人都退了烧。有个兽人坐起来要水喝，喝完才发现自己是坐着的。室利人跪在田埂上。军医把病人的额头挨个摸了一遍，回去照条令写了呈报：萨满施术于军。他写完，把呈报压在了药箱的最下面一层，没有递。这一营兵此后三年没有往山里放过一箭。',
          '消息传开以后，三百里内的人把病人往这里抬，走得动的走，走不动的用门板抬。你又治了三天，抬来的都治了，没有一个是抬回去埋的。这一年的热病没有走出鳝鱼田。{?party.jivaka:耆婆说十年来他第一次睡了一个整觉。醒来以后，他把你治过的人挨个摸了一遍脉，说没有一个是糊弄的。|}',
        ],
        goto: 'a3_12',
      },
    ],
  },

  a3_11b: {
    id: 'a3_11b',
    title: '病棚',
    text: [
      '病棚是用晒谷的席子搭的，一共四座。室利人、大地精和兽人躺在同样的草铺上，中间只隔一道绳子。军医二十出头，眼睛熬得通红。他把仅有的两个帮手指给你们看，说他从军医营里学的是治刀伤，热病他只在书上读到过。',
      { if: 'party.jivaka', speaker: '耆婆', text: '先分棚。烧得说胡话的放一棚，还能喝水的放一棚。井水全部烧开。你带来的人，手洗干净了再进来。' },
      { if: '!party.jivaka', text: '带头的老僧让人先分棚：烧得说胡话的放一棚，还能喝水的放一棚，井水全部烧开。他说话慢，军医拿着本子一条一条记。' },
      '棚里的人手不够。你可以进去帮着治，也可以留在外面，做那些没有人愿意做的事。',
    ],
    choices: [
      {
        text: '进病棚，帮着喂药、擦身、守夜',
        check: {
          skill: 'medicine', dc: 15, party: true,
          mods: [
            { if: "faction == 'people'", n: 1, why: '官仓的药和盐管够' },
            { if: 'is.caster', n: 1, why: '你有退热的小法术，背着人用' },
          ],
        },
        ok: {
          text: '你们在棚里守了十九天。最重的那一棚，抬进来四十个，走出去二十七个。军医说照他原先的估计，这一棚能活下来的不到十个。临走那天，一个兽人把自己的骨头项链挂在了棚门上，室利人送来了一篮新米。',
          effects: ['rep commons +1', 'rep sir +1', 'xp 200', { if: 'party.jivaka', then: ['approval jivaka +1'] }],
          goto: 'a3_12',
        },
        fail: {
          text: '第六天，你自己烧了起来。往后十几天，你躺在还能喝水的那一棚里，左边是一个室利的织工，右边是一个大地精的伙夫，三个人轮着替对方递水。病是治住了，死的人没有比别处少多少。你下床的时候，腿软得走不了山路。',
          effects: ['hp -10', 'xp 80'],
          goto: 'a3_12',
        },
      },
      {
        text: '留在棚外，带人挑水、烧水、埋人',
        effects: ['rep sir +1', 'xp 100'],
        result: '你们挑了十九天水，埋了一百多个人。室利人照他们的规矩要火化，大地精的兵要把名牌寄回家，兽人只要一个朝北的坑。你一样一样照办了。军医每天傍晚出来，同你核对一遍当天埋的人数，核完了再回棚里去守夜。',
        goto: 'a3_12',
      },
    ],
  },

  a3_12: {
    id: 'a3_12',
    title: '西边',
    art: 'ev_war_elephant',
    loc: '仙界南部 · 陆真的营地',
    date: '1459年',
    text: [
      '又是一年。消息从西边来：命令秩序发兵攻打沙摩朅剩下的废墟诸国，那是室利以西还没有被征服的几个小国。三令的主力调了回去，仙界各处的营寨抽走了三成的兵。',
      '营地里的室利遗民坐不住了。他们的首领摩尼迦·科提安是北方之乱首领蒂摩的孙女，十二年前带着六百人逃进仙界，如今活着的还有四百。她要带他们回西边去，那里有他们自己的仗。',
      { if: 'flag.god_healed_plague', text: '鳝鱼田旧地的那一营没有被抽走。他们守着那三个村子，从去年夏天到现在没有往山里放过一箭，卖草药的照常替两边带话。' },
      { if: 'party.raghu', text: '罗怙今年七十岁。他是室利的老校尉，守过两次广室城，这十二年在仙界教人站队列。他把自己的东西收拾成了一个包袱，放在铺上，然后来找你。' },
      { if: 'party.raghu && is.immortal', speaker: '罗怙', text: '我这辈子见过的人里，只有你一年比一年显得年轻。后来我想通了，是别人老了。' },
      { if: 'party.raghu', speaker: '罗怙', text: '我的国在西边又有仗打了。我七十了，这一次不回去，就只能死在别人的山里。我想走。你要是有话，现在说，我听。' },
      { if: '!party.raghu', text: '摩尼迦来向你辞行。她说室利人欠仙界一块落脚的地方，这十二年还了多少，她不敢算。' },
    ],
    choices: [
      {
        text: '送罗怙走：他该回自己的国去',
        if: 'party.raghu',
        effects: RAGHU_GOES,
        result: '你说该走。罗怙点了点头，从包袱里取出一本手抄的册子放在你手里：命令秩序的操典，他抄了十二年，页边是他的批注，哪一条能学，哪一条有空当。他说他在仙界教会了大概两百个人往前走一步，这两百个人，他留给你。',
        goto: 'a3_12b',
      },
      {
        text: '劝罗怙留下：他教出来的队伍还没有打完',
        if: 'party.raghu && approval.raghu >= 4',
        effects: ['flag raghu_stayed', 'quest q_raghu stage 4', 'approval raghu +1'],
        result: '你说，他在西边是第三次守一座会破的城，在这里是第一次带一支不散的队伍。罗怙坐了很久。他说广室城他守过两次，都破了，他一直以为自己欠那座城一条命。他把包袱解开了。摩尼迦走的那天，他送到了山口，把缺了半只的左耳朝着西边站了一个时辰。',
        goto: 'a3_12b',
      },
      {
        text: '劝罗怙留下：他教出来的队伍还没有打完',
        if: 'party.raghu && approval.raghu < 4',
        effects: RAGHU_GOES,
        result: '罗怙听你说完了，一句也没有打断。他说你讲的都对，可是这十二年里，你下的令有一半他是不赞成的，他留下来，只会再不赞成十二年。他把一本手抄的操典放在你手里，页边全是他的批注。第二天一早，他跟着摩尼迦的队伍走了。',
        goto: 'a3_12b',
      },
      {
        text: '回答摩尼迦：你不走，仙界的仗你要打完',
        if: "origin == 'sir'", tag: '室利遗民', once: true,
        effects: ['rep sir +2', 'xp 100'],
        result: '摩尼迦问你走不走，那边是你自己的国。你说你已经丢过一个国，不想再半路丢下第二个。她没有劝。她从营旗上撕下一角，蓝底，绣着半朵织工的梭花，塞进你的手里。她说旗在西边，这一角在东边，往后室利人提起来，两边都有人。',
      },
      {
        text: '送摩尼迦和四百遗民出山',
        if: '!party.raghu',
        effects: ['flag raghu_west', 'rep sir +1'],
        result: '你送到了西边的山口。四百个人排着队走，队列是罗怙当年教的。摩尼迦说，老校尉要是还在，会嫌他们的间距太宽。她朝你行了一个室利的军礼，转身追上了队伍。',
        goto: 'a3_12b',
      },
    ],
  },

  a3_12b: {
    id: 'a3_12b',
    title: '空当',
    text: [
      '敌人抽了兵。陆真说十二年里只有这一次空当，等西边的仗打完，兵回来，就再也没有了。山里各路人马凑得出来的人手，只够办一件大事。当晚，四件事摆在了火堆旁边。',
      '第一件：侠岛北岸的粮台囤着整个仙界驻军一冬的粮，烧了它，今年冬天他们得缩回城里。第二件：山里还有两千个老弱，趁关卡空虚，护送他们走四百里山路到望江渡，从那里上船去烟州。',
      '第三件：北边三十一座登了记的山门，白天教的是命令秩序的操典。趁巡查的人少，一座一座走过去，让他们夜里把旧功夫重新教起来。第四件：朱掌门递过话，狮令元帅巴鲁吉肯见山里的人。去侠岛，当面同他谈。',
      { speaker: '陆真', text: '我选第一件，这你们都知道。可是人是各路凑的，不是我一个人的。你来定。定了，我的人跟着去。' },
    ],
    choices: [
      { text: '打粮台：烧掉驻军一冬的粮', effects: ['flag op_strike', 'rep sects +1'], goto: 'a3_13' },
      { text: '护送两千老弱走山路去望江渡', effects: ['flag op_convoy', 'rep commons +1'], goto: 'a3_13' },
      { text: '走遍北边的山门，让他们夜里重新开课', effects: ['flag op_schools', 'rep home +1'], goto: 'a3_13' },
      { text: '拿朱掌门的条子进侠岛，同巴鲁吉谈', effects: ['flag op_parley', 'rep command +1', 'rep sects -1'], goto: 'a3_13' },
    ],
  },

  a3_13: {
    id: 'a3_13',
    title: '一件大事',
    art: 'ev_goblin_ambush',
    date: '1459年秋',
    text: [
      '事情定下来以后，各路人马用了一个月凑人手。御犛门的、傲山的、云雾师门的，还有北边偷偷南下的，第一次不问门派地编在了一起。入秋，你们动了身。',
      { if: 'flag.op_strike', text: '侠岛北岸的粮台是一圈木栅围着的四十垛粮，整个仙界的驻军靠它过冬。义贼坞的船趁夜把你们送到了芦苇荡里。守粮台的本来是一个团，如今抽得只剩一名旗官带的两队兵，外加一个戴镣的法师。大地精把施法者锁着用，打仗时才拧开一环镣。' },
      { if: 'flag.op_strike && flag.chain_route_known', text: '木栅旁边停着三辆蒙油布的车。四年前你跟过这趟车：运镣的车队每月在粮台歇两夜，车上除了打好的镣，还有碾剩的寇拉希粉，那东西沾上谁，谁的法术就放不出来。' },
      { if: 'flag.op_convoy', text: '两千个老弱，要走四百里山路到望江渡，官道一步也不能沾。队伍拉了三里长，一天走不到三十里，夜里不敢生火。走到第九天，离渡口只剩两天的路，队尾出了事：一支巡山的骑队咬了上来，两骑座狼，一头披甲的战猪。' },
      { if: 'flag.op_schools', text: '你又挑起了炭筐，一座一座山门走过去。白天，登了记的弟子在晒场上操盾列，口令喊的是大地精的话。夜里，你去敲那些老师父的门。肯开门的不到一半。到第七座山门，一间柴房里点着灯，一位老师父正带着十几个孩子练旧功夫。巡查的队正就是这时候到的。' },
      { if: 'flag.op_parley', text: '你拿着朱掌门的条子，一个人进了侠岛。静思堂的屋脊上飘着三首旗，石坪上那张登记的长案还摆在原处。一个书办领着你绕过正堂，进了东边的偏院。巴鲁吉在里面等你。' },
    ],
    choices: [
      { text: '翻过木栅，烧粮台', if: 'flag.op_strike && !flag.chain_route_known', combat: DEPOT_FIGHT },
      { text: '翻过木栅，先奔那几辆运镣的车', if: 'flag.op_strike && flag.chain_route_known', combat: { ...DEPOT_FIGHT, specials: [DEPOT_FIRE, DEPOT_DUST_SURE] } },
      { text: '带人赶到队尾，挡住骑队', if: 'flag.op_convoy', combat: CONVOY_FIGHT },
      { text: '挡在孩子们前面，把巡查的人留在这间屋里', if: 'flag.op_schools', combat: SCHOOL_FIGHT },
      { text: '走进偏院，在巴鲁吉对面坐下', if: 'flag.op_parley', goto: 'a3_13p' },
    ],
  },

  a3_13p: {
    id: 'a3_13p',
    title: '偏院',
    loc: '侠岛 · 静思堂的偏院',
    text: [
      '偏院里只有一张矮桌，一壶茶，两只杯子。屋里没有甲士。狮令元帅巴鲁吉七十多岁，穿的是便服，他是命令秩序里主持招降的人，仙界每个村口木牌上的章程都出自他手。他替你倒了茶，自己先喝了一口。',
      { speaker: '巴鲁吉', text: '你们打了七年，我挂了七年木牌。今天我想听山里的人自己说，你们要什么。说得出来的，我去查条令里有没有。条令里没有的，我不许诺。' },
      { if: "origin == 'deserter' && flag.d_team_warned", text: '谈正事以前，他先说了另一件事。你当年那一什的案子是他复核的：什副事先举报，全什免于连坐，各降一等，十个人都活着，有三个已经迁上了地面。他说完看着你，等你自己决定要不要道谢。' },
      { if: "origin == 'deserter' && !flag.d_team_warned", text: '谈正事以前，他先说了另一件事。你当年那一什的案子是他复核的：什长逃亡，全什连坐，什副处死，其余各降两等。他说得很平，同念一行账目一样。他说这件事你应当知道。' },
      '他肯见你，是因为西边的仗抽走了他的兵。这个下午能谈出多少，要看你说的话有几句能落进他的条令里。',
    ],
    first: ['var a3_talk =0'],
    choices: [
      {
        text: '开口：山里的人要的是藏着的山门不再被烧',
        once: true,
        check: { skill: 'persuasion', dc: 14, mods: [
          { if: 'flag.pc_knelt', n: 2, why: '你的名字在他的名册上' },
          { if: 'rep.command >= 2', n: 2, why: '他听说过你办事有分寸' },
          { if: 'flag.plague_helped', n: 2, why: '军医的呈报里有你的名字' },
          { if: 'flag.settlers_burned', n: -4, why: '屯垦村的六十户是你们烧的' },
        ] },
        ok: {
          text: '你没有讲道理，只报了数：七年里烧掉的山门有几座，烧一座，进山的人多几十个。巴鲁吉让书办把这几个数记了下来。他说烧是条令，可条令没有规定期限，期限是他定的。南边还没有烧的几座，他可以往后压一压。',
          effects: ['var a3_talk +1', 'xp 100'],
        },
        fail: {
          text: '你讲了山门对侠客意味着什么。巴鲁吉听完，说他理解，可是“意味着什么”写不进条令里。他要的是数，你给他的是话。他替你把茶续上了。',
          effects: ['rep command -1'],
        },
      },
      {
        text: '听他说话，分辨他哪一条真的能让',
        once: true,
        check: { skill: 'insight', dc: 15, mods: [
          { if: 'flag.pc_knelt', n: 2, why: '你听过他在长案后面怎样开价' },
          { if: 'rep.command >= 2', n: 2, why: '他对你说话比对别人直' },
          { if: 'flag.plague_helped', n: 2, why: '他提起那场热病时语气不同' },
          { if: 'flag.settlers_burned', n: -4, why: '他每句话都绕着屯垦村' },
        ] },
        ok: {
          text: '他说了很多条，语气都一样平。只有说到“充军的名额”和“点名的间隔”这两样时，他的手指在桌上点了一下。那是他职权以内、不用上报军议的事。你把话头引到了这两样上，他没有躲。',
          effects: ['var a3_talk +1', 'xp 100'],
        },
        fail: {
          text: '他说的每一条听起来都能谈，每一条谈到最后都要“报军议定夺”。军议是三位元帅关起门来议事的地方，离这里一千多里。你绕了一个下午，没有找到他自己能做主的那一条。',
          effects: ['rep command -1'],
        },
      },
      {
        text: '援引旧例：三百年前贾赫也没有拆过山门',
        once: true,
        check: { skill: 'history', dc: 15, mods: [
          { if: 'flag.pc_knelt', n: 2, why: '你是以登记过的人的身份说这话' },
          { if: 'rep.command >= 2', n: 2, why: '他愿意把你的话听完' },
          { if: 'flag.plague_helped', n: 2, why: '你替他的兵担过保' },
          { if: 'flag.settlers_burned', n: -4, why: '他说贾赫的家眷没有被人烧过' },
        ] },
        ok: {
          text: '你说的是贾赫东征。那个精灵征服者打下了整个东洲，没有拆过仙界一座山门，他的帝国垮了以后，山门还在。巴鲁吉说这段史他读过，命令秩序不打算垮。他想了想又说，不过贾赫有一件事做对了：他让本地人管本地的事。他让书办把这句话也记上了。',
          effects: ['var a3_talk +1', 'xp 100'],
        },
        fail: {
          text: '你把年份说错了五十年。巴鲁吉替你纠正了，顺口背出了贾赫进仙界那年各派的掌门是谁。莫古翁研究过侠客的规矩，他手下的元帅研究的是侠客的史。',
          effects: ['rep command -1'],
        },
      },
      {
        text: '起身告辞：该说的都说到了',
        if: 'var.a3_talk >= 2',
        effects: ['flag barugi_met', 'rep command +2'],
        result: '巴鲁吉送你到偏院门口。他说今天谈的事他不写进木牌，也不会不认。他又说，山里有你这样能坐下来的人，他这边的事好办得多，往后朱掌门的条子，你随时可以用。',
        goto: 'a3_13b',
      },
      {
        text: '起身告辞：今天谈不出什么了',
        if: 'var.a3_talk < 2',
        effects: ['rep sects -1'],
        result: '巴鲁吉没有留你。他说等山里安静一些，可以再来。你走出侠岛的时候，没有人拦，也没有人送。消息比你先回了山里，有人说你是去讨官的，空着手回来了。',
        goto: 'a3_13b',
      },
    ],
  },

  a3_13b: {
    id: 'a3_13b',
    title: '入冬',
    date: '1459年冬',
    text: [
      { if: 'flag.depot_burned', text: '粮台烧了三天，隔着江都看得见火光。这个冬天，北边七处营寨缩回了城里，官道以外的哨撤掉了一半。侠岛贴出了告示，悬赏捉拿纵火的人，赏格是二十石粮。山里各路人马第一次合在一起打成了一仗，回来的路上，没有人再问身边的人是哪一派的。' },
      { if: 'flag.op_strike && !flag.depot_burned', text: '你是被陆真的人从木栅下面拖出来的。粮台只烧了两垛，天亮前就被扑灭了。这个冬天，侠岛周围的哨加了一倍。合在一起的各路人马回到山里，又各自散回了原来的营地。' },
      { if: 'flag.convoy_through', text: '两千个人到了望江渡。路上有十来个人病死，过了骑队那一关以后，队伍没有再折人。萧英的船分四趟把他们送过了江口。最后一条船离岸时，船上有个老妇人朝岸上磕了一个头，岸上的人谁也不认识她。' },
      { if: 'flag.op_convoy && !flag.convoy_through', text: '你是被人抬着走完最后两天的。队尾丢了：走在最后的三百多人被骑队截住，押回了北边。到望江渡的是一千六百多人。萧英的船把他们送过了江口，她没有问另外那些人去了哪里。' },
      { if: 'flag.schools_open', text: '那一夜没有一个巡查的人走出柴房。消息顺着炭贩子的路传开了：夜课撞上了巡查，也是有办法的。入冬以前，北边有十九座登了记的山门在夜里重新开了课。白天有人问起，他们说那是砍柴、挑水、插秧。' },
      { if: 'flag.op_schools && !flag.schools_open', text: '你是被那位老师父的弟子从后窗背出去的。柴房被封了，老师父被带去了侠岛，孩子们罚去营寨里挑了一个月的水。消息传开以后，别的山门夜里不再点灯。' },
      { if: 'flag.barugi_met', text: '你回到山里以后，南边三座过了期限的山门一直没有人来烧。没有人明说这同偏院里的那个下午有关。营地里有人说你是去讨官的，也有人说，谈得下来的事，本来就不该拿命去换。' },
      { if: 'flag.op_parley && !flag.barugi_met', text: '偏院里的那个下午什么也没有换来。南边过了期限的山门，照章程一座一座烧了。' },
      '入冬以后，西边的仗还在打，抽走的兵没有回来。陆真说这样的日子最多还有一两年。萧英托人带来了口信，让你开春去一趟望江渡，她有事要交给你。',
    ],
    next: 'a3_14',
  },

  a3_14: {
    id: 'a3_14',
    title: '望江渡',
    art: 'ev_treasure_fleet_ship',
    loc: '游侠河下游 · 望江渡',
    date: '1460年',
    text: [
      '望江渡是游侠河汇入烟河的地方，过了渡口往东就是烟州，仙界以东的大河平原，那里还没有大地精。义贼坞的坞主萧英今年七十八岁，坐在码头的缆桩上看船。她的船往烟州运了七年人。',
      '难处在下游。北渡港是烟州接船的口岸，那里的船帮和衙门肯收会手艺的，不肯收带兵器的和尚。零星捎几个人可以，要把一个门派连人带名册整个搬过去，得有人去同他们谈定：谁担保，抽几成，上了岸归谁管。',
      { speaker: '萧英', text: '我这把骨头谈不动了，你去。谈成了，往后山里的人多一条路。谈不成，我的船照样一趟一趟捎，捎到我死的那天。' },
      { if: 'flag.knows_no_help', text: '北渡港的人问起边方肯不肯出面担保。你没有提边方的兵，也没有提“再等等”。那句话你七年前就听懂了。' },
      { if: 'party.liuheng', speaker: '柳蘅', text: '我问你一件事。鳝鱼田的名册到了烟州，还算不算鳝鱼田的。田不在那边，泥也不在那边。' },
    ],
    choices: [
      {
        text: '回答柳蘅：名册在谁手里，鳝鱼田就在哪里',
        if: 'party.liuheng', once: true,
        effects: ['approval liuheng +1'],
        result: '柳蘅说这话靳掌门不会同意，师父认的是田。她看着江面想了一会儿，又说师父认的那片田，现在是室利人在种。她把怀里的油布包往里掖了掖，说这件事她到时候自己定，不用你替她定，可是你的话她记下了。',
      },
      {
        text: '去北渡港，同船帮和衙门谈定这条船路',
        check: {
          skill: 'persuasion', dc: 14, party: true,
          mods: [
            { if: 'flag.convoy_through', n: 2, why: '去年那两千人，他们亲眼看见是怎么到的' },
            { if: 'flag.bianfang_passage', n: 2, why: '你手里有边方放行的凭条' },
            { if: 'flag.children_out || flag.boats_villages', n: 1, why: '义贼坞的船工替你说话' },
            { if: 'flag.ferry_talked', n: 1, why: '萧英七年前就同你讲过那边的规矩' },
          ],
        },
        ok: {
          text: '你在北渡港住了一个月，天天陪船帮的把头喝酒，又到衙门的偏厅里同书吏一条一条地磨。谈定的是：每月两条船，船帮抽一成，上岸的人由义贼坞具保，兵器一律说成农具和柴刀。把头在契上按了手印。',
          effects: ['flag ferry_route', 'rep commons +1', 'xp 200'],
          goto: 'a3_14b',
        },
        fail: {
          text: '船帮的把头收了你的见面礼，酒也喝了，话始终不肯说死。衙门的书吏说得更直：一船带刀的和尚上了岸，出了事，他的饭碗就没了。谈到最后，他们只肯照老样子，零星捎人，一次不过十个。',
          effects: ['gold -50'],
          goto: 'a3_14b',
        },
      },
      {
        text: '拿二百钱直接买通把头和书吏',
        req: 'gold >= 200', reqText: '需要 200 钱', cost: { gold: 200 },
        effects: ['flag ferry_route'],
        result: '把头数了钱，分出一份给衙门的书吏，剩下的揣了起来。他说钱到了，话就好说：每月两条船，上岸的人算他船帮雇的脚夫，兵器说成柴刀。他在契上按了手印，按完又说，明年的价钱明年再谈。',
        goto: 'a3_14b',
      },
    ],
  },

  a3_14b: {
    id: 'a3_14b',
    title: '第一条船',
    text: [
      { if: 'flag.ferry_route', text: '船路谈定了。你回到望江渡的那天，码头上正泊着第一条照新契走的船，三道桅，吃水很深。萧英让人把她的缆桩搬到了跳板旁边。' },
      { if: '!flag.ferry_route', text: '船路没有谈下来。你回到望江渡的那天，码头上泊着一条肯捎人的货船，船主只肯腾出半个舱。萧英听你说完，摆了摆手，说捎一个算一个。' },
      '舱位只装得下一样。码头的棚子里堆着十几只箱子，是各派托人送来的秘笈和名册的抄本，原本大半已经丢了，这些抄本是凭着老人的记性一页一页补出来的。棚子外面坐着六十多个孩子，最大的十二岁，是各处山寨里送出来的，每人胸口缝着一块写了名字的布。',
      { speaker: '萧英', text: '下一条船什么时候有，我说不准。这一条带什么走，你定。我撑了一辈子船，这种事从来没有定对过。' },
    ],
    choices: [
      {
        text: '装箱子：让各派的功夫先过江',
        effects: ['rep sects +1', 'world gates +1'],
        result: '十几只箱子抬上了船，用油布盖了三层。孩子们被领回了山里，等下一条船。萧英说她年轻时也会这样选，书比人轻，书不会哭。船走了以后，棚子外面的地上落了一块写着名字的布，你捡了起来。',
        goto: 'a3_15',
      },
      {
        text: '让孩子上船：书可以再抄',
        effects: ['world folk +1', 'rep commons +1'],
        result: '六十多个孩子一个接一个走过跳板，大的牵着小的。箱子留在了棚子里，等下一条船。有两派的人当场同你红了脸，说那是他们师门三百年的东西。萧英替你挡了回去：三百年的东西，总得有人活着去学。',
        goto: 'a3_15',
      },
    ],
  },

  a3_15: {
    id: 'a3_15',
    title: '协理',
    loc: '侠岛 · 静思堂的偏院',
    date: '1460年冬',
    text: [
      '这年冬天，你拿着朱掌门托人送来的木牌进了侠岛。戟林的朱掌门当了八年协理，协理是替命令秩序管事的本地人。她在静思堂的偏院里办事，人胖了，那杆枪挂在墙上，枪缨上落着灰。八年前，她的枪法是武林第一。',
      '她把账摊开给你看。三十一座登记的山门，一座没有烧。每年被拉去充军的弟子，她从三百人谈到了一百二十人。寺里教的是命令秩序的操典，可是站在前面教的，还是原来那些师父。',
      { speaker: '朱掌门', text: '骂我的人，我个个认得。他们的名字我留着，没有交上去。你出去以后可以问，哪一座登了记的山门是在我手里烧的。' },
      { if: 'flag.barugi_met', text: '里间的帘子掀开了，狮令元帅巴鲁吉走了出来。他记得去年偏院里的那个下午，同你打招呼时叫的是你的名字。' },
      { if: '!flag.barugi_met', text: '里间坐着狮令元帅巴鲁吉，命令秩序里主持招降的人，每个村口木牌上的章程都是他写的。朱掌门说，他今天肯见你一面。' },
      { if: 'flag.settlers_driven', text: '巴鲁吉提了一句三年前那个被赶空的屯垦村。屋和粮烧了，六十户一个人没有死。他说，没有死人的事，他可以不记。' },
      { if: 'flag.a3_god_village', text: '巴鲁吉提了一句三年前那个屯垦村。一队兵被缴了械，六十户没有少一个人，一间屋也没有烧。他说那三十支矛该记在哪一栏，他翻了三年条令，没有翻到。' },
      { if: 'party.yaze', speaker: '巴鲁吉', text: '狼令工兵营的队正，雅泽·狼裔，你的营号我记得。逃官自首，照条令是降三等，不是死。这一条我替你查过。' },
      { if: 'party.kazu', text: '巴鲁吉的眼睛在卡祖的手腕上停了一下，那两圈疤是什么磨出来的，他认得。他把目光移开，转头问朱掌门茶是不是凉了。卡祖把手背到了身后。' },
      { if: 'is.god && flag.god_revealed', text: '巴鲁吉让人抬出一只木箱。里面是一副寇拉希的镣，比寻常的重三倍，照你的尺寸打的，十年前就打好了，一直没有用上。他说条令里没有你的位置，他可以替你写一条：登记，每旬点名，不出斧柯山。他不是在说笑。' },
      '巴鲁吉的话很短：山里再打下去只有一个结果，他缺的是一个山里人信得过、又看得懂条令的人。位子有没有，要看你怎么同他谈。',
    ],
    first: ['codex zhu', 'codex barugi'],
    choices: [
      {
        text: '挡在卡祖身前，把话头接过去',
        if: 'party.kazu', once: true,
        effects: ['approval kazu +1'],
        result: '你往前站了半步，问巴鲁吉充军的名额明年是多少。他顺着你的话答了。出了偏院，卡祖说他刚才不是怕，他是在想，那个人一眼就认出了疤，却没有问镣在哪里。他说他宁可对方问一句。',
      },
      {
        text: '询问雅泽：降三等回去，她肯不肯',
        if: 'party.yaze', once: true,
        effects: ['approval yaze +1'],
        result: '雅泽说降三等是从队正降成什卒，重新从抬木头做起，四十四岁的人同十八岁的新兵睡一个通铺。她说她不怕这个。她没想明白的是另一件事：条令给她留了一条回去的路，可是当年她照军法亲手把会法术的弟弟交出去上了镣，这个弟弟却没有哪一条能还给她。她说现在不答，到了非答不可的那天再答。',
      },
      {
        text: '同巴鲁吉谈：山里要一个说得上话的位子',
        check: {
          skill: 'persuasion', dc: 15,
          mods: [
            { if: 'flag.barugi_met', n: 2, why: '去年你同他谈成过' },
            { if: 'rep.command >= 2', n: 2, why: '他的册子里你是可以谈的人' },
            { if: 'flag.zhu_letter', n: 1, why: '朱掌门七年前就举荐过你' },
            { if: 'is.hobgoblin', n: 2, why: '你清楚条令做得到哪一步' },
            { if: 'flag.a3_knows_quota', n: 1, why: '你报得出镣的数目是照丁口备的' },
          ],
        },
        ok: {
          text: '{?is.hobgoblin:巴鲁吉改用军中的话同你说：你知道条令能做到哪一步，也知道它做不到哪一步，这样的人他缺。|巴鲁吉听完，说你讲的每一条都在条令以内，这很少见。}他开了价：北边七座山门的登记和点名归你管，条令以内的事你说了算，条令以外的事你报给他。这个位子他给你留着，你哪天下山，哪天算数。',
          effects: ['flag barugi_offer', 'rep command +1', 'xp 200'],
          goto: 'a3_16',
        },
        fail: {
          text: '巴鲁吉说你要的比你拿得出来的多。山里还在打，他没有理由把七座山门交给一个明天可能就回去放火的人。等山里安静了，再来谈。你进过侠岛的事还是传开了，营地里有人说你去讨过官。',
          effects: ['rep sects -1'],
          goto: 'a3_16',
        },
      },
      {
        text: '不谈位子，只请朱掌门把南边三座山门的烧期往后压',
        effects: ['rep sects +1', 'rep commons +1'],
        result: '朱掌门翻了翻册子，说压一年她做得到，再多要巴鲁吉点头。巴鲁吉在旁边喝茶，没有摇头。临走时朱掌门送你到院门口，说你不要位子，她不意外。她又说，她当年也以为自己只当三年。',
        goto: 'a3_16',
      },
      {
        text: '把那副镣掰成两截，放回箱子里',
        if: 'is.god && flag.god_revealed', tag: '神',
        effects: ['flag god_broke_box', 'flag barugi_offer', 'world gates +1', 'world order -1', 'rep command +2'],
        result: [
          '那副镣要两名步军才抬得出箱子，搁到案上的时候，案板往下沉了一沉。巴鲁吉说，寻常的镣锁得住仙界任何一个法师，这一副用了三倍的料，是照最坏的估计打的。你把它拿起来看了看，两只手一分，掰成了两截，放回了箱子里。',
          '朱掌门的茶碗停在了嘴边。两名步军看着巴鲁吉，等他下令，条令里没有这种情形。巴鲁吉看着箱子里的两截镣，看了很久，然后叫书办把章程拿来，当场添了一行：斧柯山及周围七座山门，免登记。他说条令里无法施行的事，他有权改写施行的办法。',
          '他把添好的章程推到你面前，请你过目。位子的事他说仍然作数，那七座山门归你管，你哪天来，哪天算。朱掌门送你到院门口，回头看了一眼墙上那杆落灰的枪。她说她当了八年协理，把充军的人数从三百谈到一百二，今天才知道章程上的字还可以这样添。',
        ],
        goto: 'a3_16',
      },
      {
        text: '合上箱盖，请巴鲁吉带路：你要见大元帅',
        if: 'is.god && flag.god_revealed', tag: '神',
        effects: ['flag gd_late', 'flag god_revealed'],
        result: '你把箱盖合上了。巴鲁吉看了你一会儿，把茶碗放下。他说大元帅莫古翁此刻就在隔壁静思堂的正堂里：每年入冬，大元帅都照首座的规矩回来清修一个月，今年是第八年。巴鲁吉站起来替你掀了帘子，说这算照条令引见，别的他不敢担保。',
        goto: 'gd_01',
      },
      {
        text: '放下茶碗，请巴鲁吉带路：你要见大元帅',
        if: 'is.god && !flag.god_revealed', tag: '神',
        effects: ['flag gd_late', 'flag god_revealed'],
        result: '你说位子的事不用谈了，你要见大元帅。巴鲁吉看了你一会儿，把茶碗放下。他说大元帅莫古翁此刻就在隔壁静思堂的正堂里：每年入冬，大元帅都照首座的规矩回来清修一个月，今年是第八年。巴鲁吉站起来替你掀了帘子，说这算照条令引见，别的他不敢担保。',
        goto: 'gd_01',
      },
    ],
  },

  a3_16: {
    id: 'a3_16',
    title: '收网',
    loc: '仙界南部 · 溶洞营地',
    date: '1461年夏',
    text: [
      '西边的仗打得差不多了，抽走的兵回来了。今年是鳝鱼田之败以后的第十三年。命令秩序发动了最后一次南征：金虎寺陷落，傲山的寺院被拆了当采石场，权掌门坟前的碑也在里面。',
      { if: 'is.immortal', text: '十三年里，你身边的人老的老，死的死。你没有变，营地里新来的少年还是把你当成同辈。' },
      '陆真四十三岁，左眼看不见了，是去年一支流矢留下的。她的三百人剩下不到一半。溶洞营地守不住了，能走的路只剩一条：往南，去断云岭上的寨子。那是仙界最南端的一道山梁，再往南就出了仙界。',
      { if: 'flag.gate_registered && !flag.god_broke_box', text: '北边来的消息说，柴门还在点名，每旬一次，一次不缺。{?flag.schools_open:夜里柴棚的灯还亮着。|}' },
      { if: 'flag.gate_hidden && !flag.god_guarded_gate && !flag.god_broke_box', text: '北边来的消息说，斧柯山的后山今年又搜了一次。{?flag.hidden_ok:洞没有被找到。|又封掉了一处洞。}' },
      { if: 'flag.god_guarded_gate && !flag.god_broke_box', text: '北边来的消息说，斧柯山今年照样没有人来搜。山脚的集市开到了第九年，周围六座不肯登记的小山门也都还开着。' },
      { if: 'flag.god_broke_box', text: '北边来的消息说，巴鲁吉添在章程上的那一行还在。今年的南征没有碰斧柯山和周围那七座山门，点名的军官从去年冬天起没有再上过山。' },
      { if: 'flag.schools_open && !flag.gate_registered', text: '北边来的消息说，开了夜课的山门今年被查封了两座，其余的还在教。' },
      { if: 'flag.night_school', text: '你八年前教过樵道的那五个孩子，如今有三个在陆真的队里，使的是斧子。' },
      { if: 'flag.mine_raided', text: '剑虚寺的矿今年又出了事，有人照着你们当年走的那条暗沟摸进去，放了一把火。' },
      { if: 'party.liuheng', speaker: '柳蘅', text: '这十三年，擂台以外的仗我一场也没有打赢过。可是我现在知道怎样带四十个人撤下来，一个不丢。师父没有教过这个，这是我自己学的。' },
      { if: 'party.liuheng && is.god', speaker: '柳蘅', text: '十三年前我想让你去把那个人打死。你一直没有去，后来我不问了。你哪天想去，叫上我，我替你拿着名册在旁边看。' },
      { if: 'party.raghu', speaker: '罗怙', text: '我七十二了，走不快，驴归我。到了窄的地方把我放下来，号我还喊得动。' },
      { if: 'party.jivaka', speaker: '耆婆', text: '走不动的有六十一个，担架我扎了四十副，不够。这只药箱是第三只了，前两只都背烂了。谁空着手，过来找我。' },
      { if: 'party.yaze', speaker: '雅泽', text: '对面带兵的旗官是我当年的什长。他追人从不贪快，一天四十里，一里不多。照这个算，我们比他早到两天，够把寨墙补一遍。' },
      { if: 'party.kazu', text: '卡祖今年三十岁，比你第一次见他时高出一个头。他没有来问你他该站在哪里。' },
      { if: 'party.kazu', speaker: '卡祖', text: '我走最后。雾我放得出来，放多大，放在哪里，我自己定。' },
      { speaker: '陆真', text: '老弱先走，能打的跟我殿后。山道上有一处窄口，得有人先去占住。到了断云寨，再说谁听谁的。' },
    ],
    first: ['world gates -1', 'quest q_main stage 6'],
    choices: [
      {
        text: '连夜带人先走，赶去占住窄口，码好滚木',
        effects: ['flag a3_early', 'rep sects +1'],
        result: '你点了二十个人，没有等天亮。两天两夜的山路，到窄口的时候，追兵的蹄声还没有进山谷。你们砍了一夜树，在窄口上方的陡坡上码起了滚木，木楔打得很牢。天亮的时候，人人的手都在抖，没有一个人睡过。',
        goto: 'a3_17',
      },
      {
        text: '让大家歇半天，裹好伤、吃一顿热饭再走',
        effects: ['rest short', 'rep commons +1'],
        result: '陆真骂了一句，没有拦。营地里最后一次生了大灶，把带不走的粮全煮了。走不动的人被扶上了担架，孩子们在洞口睡了一个时辰。动身的时候，队伍比你预想的整齐，有人还把灶台拆了，石头一块一块推进了暗河。',
        goto: 'a3_17',
      },
    ],
  },

  a3_17: {
    id: 'a3_17',
    title: '断后',
    loc: '断云岭 · 山道',
    date: '1461年9月',
    text: [
      '往断云寨的山道只有一条，贴着崖壁走，最窄的地方两个人并排走不开。九百个老弱走在前面，走得很慢，队尾还在窄口这一边。追兵的前锋是猪令的猪骑。猪令是命令秩序三令里管步卒和先锋的一支，猪骑是骑着披甲战猪的重骑，蹄声已经进了山谷。',
      '得有人在窄口挡一阵，挡到最后一副担架过了山梁。陆真带人去了更高处搬石头，窄口交给了你。',
      { if: 'flag.a3_early', text: '你们是提前两天到的。窄口上方的陡坡上，滚木码了三层，拦木的绳子系在一棵老松上。' },
      { if: '!flag.a3_early', text: '窄口上方的陡坡上有一堆滚木，是昨天夜里匆忙砍的，码得不齐，只用一根绳子拦着。' },
      { if: 'item.axe_manual >= 1', text: '柴门的人听说斧谱在窄口，从队伍里折了回来，一共九个。他们没有多话，上了坡，把滚木重新码了一遍，木楔换成了斧谱上画的那一种，一斧就能敲掉。' },
      { if: 'flag.raghu_stayed && party.raghu', text: '罗怙从驴上下来，带着三个室利老兵站到了窄口的第二排。他把拐杖插在地上，当成了队列的基准。' },
    ],
    choices: [
      {
        text: '守住窄口',
        if: 'item.axe_manual < 1 && !(flag.raghu_stayed && party.raghu)',
        combat: { title: '断云岭的窄口', intro: PASS_INTRO, enemies: PASS_FOES, allies: PASS_ALLIES, noAwe: true, specials: [PASS_LOGS, PASS_TORCH], win: PASS_WIN, lose: PASS_LOSE, fled: PASS_FLED },
      },
      {
        text: '守住窄口，罗怙的老兵站第二排',
        if: 'item.axe_manual < 1 && flag.raghu_stayed && party.raghu',
        combat: { title: '断云岭的窄口', intro: PASS_INTRO, enemies: PASS_FOES, allies: PASS_ALLIES_RAGHU, noAwe: true, specials: [PASS_LOGS, PASS_TORCH], win: PASS_WIN, lose: PASS_LOSE, fled: PASS_FLED },
      },
      {
        text: '守住窄口，滚木交给柴门的人',
        if: 'item.axe_manual >= 1 && !(flag.raghu_stayed && party.raghu)',
        combat: { title: '断云岭的窄口', intro: PASS_INTRO, enemies: PASS_FOES, allies: PASS_ALLIES, noAwe: true, specials: [PASS_LOGS_SURE, PASS_TORCH], win: PASS_WIN, lose: PASS_LOSE, fled: PASS_FLED },
      },
      {
        text: '守住窄口，滚木交给柴门，罗怙的老兵站第二排',
        if: 'item.axe_manual >= 1 && flag.raghu_stayed && party.raghu',
        combat: { title: '断云岭的窄口', intro: PASS_INTRO, enemies: PASS_FOES, allies: PASS_ALLIES_RAGHU, noAwe: true, specials: [PASS_LOGS_SURE, PASS_TORCH], win: PASS_WIN, lose: PASS_LOSE, fled: PASS_FLED },
      },
    ],
  },

  a3_18: {
    id: 'a3_18',
    title: '断云寨',
    loc: '断云岭 · 断云寨',
    date: '1461年9月末',
    text: [
      { if: 'flag.rearguard_won', text: '窄口守住了。最后一副担架过山梁的时候，追兵的前锋还堵在滚木后面。九百个老弱，一个不少地进了寨。' },
      { if: '!flag.rearguard_won', text: '窄口丢得早了。你是被人架着走完最后一段山道的。队尾有四十多个人没有跟上来，都是走不快的，寨门关上的时候，他们的家人还站在门里往山下看。' },
      '断云寨修在一道山梁上，三面是崖，背后有一条小路通向茫檀的河谷，茫檀在仙界以南，已经是别人的地方。寨里各派能打的合起来有三百来个，老弱九百上下。御犛门、鳝鱼田、傲山、云雾师门、室利的遗民，还有柴门，各派的人都有。这是仙界最后一处没有登记的地方。',
      '义贼坞的萧英是被人用竹椅抬上来的，她七十九岁了。陆真站在寨墙上，用剩下的那只眼睛看山下。十四年前在侠岛开会的四十多派掌门，今天在这道山梁上的，连她们在内只有四个。',
      '你把带上山的东西清点了一遍。{?item.axe_manual >= 1:柴门的斧谱，一抱粗的一卷栗树皮。|}{?item.eel_roster >= 1:鳝鱼田的名册，二百年的名字，裹在油布里。|}{?flag.seal_kept:首座的印，九年来一直贴身带着。|}',
      '{?flag.sword_texts_saved:守剑会的一匣剑谱。|}{?item.drill_manual >= 1:罗怙手抄的操典，页边全是批注。|}{?item.sir_banner >= 1:室利的丝旗，叠得很小。|}剩下的，就是寨里这一千二百来个人。',
      { speaker: '萧英', text: '我数过了，各派带上来的东西，加在一起装不满一条船。人倒是还有一千二上下。先睡觉，明天的事明天说。' },
    ],
    first: ['level 8', 'codex duanyun'],
    choices: [
      {
        text: '去伤棚裹伤，在寨里睡一夜',
        once: true,
        effects: ['rest short'],
        result: '伤棚搭在寨子背风的一面。有人替你换了药，又递来一碗稠粥。你睡下的时候，寨墙上换哨的口令一声接一声传过去，各派的口音都有，喊的是同一句话。',
      },
      { text: '登上寨墙，看山下的动静', goto: 'f_01' },
    ],
  },
};
