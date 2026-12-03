// s1447《盟主》/ rewrite_mortal.js：凡人改写线《石堤之战》（1452 年 4 月至 8 月，5 级进，8 级出）。
// 方案见 docs/design/s1447/rewrite.md 第 2 节，本文件的场景表在 2.3，结局要点在 2.4，口吻在第 7 节。
// 入口：a2_19（墙塌以前）和 a2_20（北墙刚塌，带 rw_late）。岔出去以后不回主线，一路走到 rw_end。
//
// 场景：
// rw_01 第四条路   各派推主角当盟主。朱掌门的三枪。设 rw_route、rw_leader（rw_zhu_sworn）。→ 02
// rw_02 三堆火     兑现堡外的人：南岸举火，南边的大队、义贼坞的船、木场里的柴门、室利遗民。→ 03
// rw_03 点兵       兑现堡里的人：罗怙编队，舞镝门和内奸（rw_archers、rw_feint），血歌（rw_brovag_word）。店，长休。→ 04
// rw_04 断堤       主角亲自带一路（rw_dived、rw_dike_clean）。→ 04b
// rw_04b 口诀      石堤中段塌进江里，大元帅被隔在堤头，他不回头，先下令搭浮桥。→ 05
// rw_05 堤头       拂晓出堡列阵，打亲军。战斗，胜设 rw_head_won，败也推进到黑狼旗下。7 级。→ 06
// rw_06 黑狼       莫古翁放倒朱掌门和陆真，提出公斗和赌注。三种打法加神的一种，都赢。
// rw_06a 一对一    硬碰硬的战斗（rw_duel_blade，败了是滚进江里的赢法，rw_scarred）。→ 07
// rw_06b 五年      三轮检定（rw_duel_craft）。→ 07
// rw_07 刀下       阵斩（rw_moguwon_slain）或生擒（rw_moguwon_taken）。→ 07b
// rw_07b 黑狼旗    两岸的反应。→ 08
// rw_08 江心之约   两位元帅过江，底约，检定。设 rw_won。→ 08b
// rw_08b 添上去的字 多争几条（rw_chains_off、rw_orcs_free、rw_grain_terms）。→ 08c
// rw_08c 拔营      三令撤军，余众的处置。→ 09
// rw_09 石坪       侠岛重开正道大会，石坪盟约，首座的印（rw_seal_taken）。8 级。→ 09b
// rw_09b 各自的路  同伴的去向，各任务收尾。→ end
// rw_end 盟主      ending: 'mengzhu'。
//
// 本文件自设自读的小标记：rw_called（当众把赌注叫响了）、rw_counted（雅泽算过桩）、rw_letter_out（半封信过了江）、
// rw_told_bianfang（给边方带过“不必来了”）、rw_split_law（印和盟主分开写进了盟约）、rw_terms2（多争到两条）、
// rw_c1 rw_c2（公斗的轮次）、rw_b_<同伴>（公斗时退到盾列后面的同伴），计数器 rw_miss、rw_picks。
//
// 自检：node tools/check-part.mjs s1447 rewrite_mortal.js

// ---- 堤头之战（rw_05）
const HEAD_FOES = [{ id: 'command_guard', n: 2 }, { id: 'hobgoblin_banneret', name: '亲军旗官' }, { id: 'chained_mage' }];
const HEAD_FOES_ORCS = [...HEAD_FOES, { id: 'bloodsong_champion', hpMult: 0.7, name: '血歌先登' }];
const KAZU_BACK = { if: 'flag.kazu_returned', then: ['companion +kazu'] };
const SP_WHISTLE = {
  id: 'whistle', name: '夺下旗官的帅哨',
  desc: '亲军进退都听旗官的哨。成功时，所有敌人晕眩 2 回合。失败时无事发生。',
  check: { skill: 'sleight', dc: 14, alt: ['athletics'], mods: [
    { if: 'flag.knows_command_way', n: 2, why: '你清楚他们哪一种哨管哪一件事' },
    { if: 'party.yaze', n: 1, why: '雅泽告诉过你哨子挂在哪一侧' },
  ] },
  success: { text: '铜哨到了你手里。你吹了一声“原地不动”，亲军的方阵停了一拍，前排的戟收了半尺。等他们明白吹哨的是谁，盾列已经撞了上去。', applyAll: { cond: 'dazed', turns: 2 } },
  fail: { text: '旗官侧了一下身，哨绳从你指缝里滑了出去。' },
};
const SP_KEY = {
  id: 'key', name: '打落管镣兵手里的钥匙',
  desc: '法师身后站着拿镣钥的兵。成功时，法师转过身，所有敌人受到 3d6 点火焰伤害。失败时无事发生。',
  check: { skill: 'sleight', dc: 14, alt: ['acrobatics'], mods: [
    { if: 'flag.bianfang_crossbows', n: 2, why: '边方弩手压住了管镣的兵' },
    { if: 'flag.kazu_returned', n: 4, why: '那个法师是卡祖，他认出了你' },
  ] },
  success: { text: '钥匙飞了出去，落在法师自己的脚边。他弯腰捡起来，看了你一眼，然后转过身，把憋了几年的火全放在了亲军的背后。', dmgAll: '3d6', type: 'fire' },
  fail: { text: '一杆重戟横过来，隔在了你和那个兵之间。' },
};
const SP_WINCH = {
  id: 'winch', name: '砍断砲架的绞索',
  desc: '堤头的大砲还吊着碾盘大的砲石。成功时，所有敌人受到 3d8 点钝击伤害。失败时，行动者受到 1d6 点钝击伤害。',
  check: { skill: 'athletics', dc: 15, mods: [
    { if: "origin == 'sect'", n: 2, why: '绞索怎么吃斧，你最清楚' },
    { if: 'flag.rw_archers', n: 2, why: '墙上的三百张弓压着砲位' },
  ] },
  success: { text: '绞索断了。吊在半空的砲石没有飞向北墙，直直地砸了下来，砲架的长臂横着扫过了亲军的方阵。', dmgAll: '3d8', type: 'bludgeoning' },
  fail: { text: '绞索只断了一股，反弹回来的那一股抽在了你的背上。', selfDmg: '1d6' },
};
const SP_BLADE = {
  id: 'voidblade', name: '请雍会首拔出空刃',
  desc: '空刃是寇拉希铸的剑，出鞘时法术失效。所有敌人虚弱 2 回合。',
  success: { text: '雍会首解开了黑布。剑不离山是守剑会的第一条规矩，他说比它更老的是各派立过的誓：侠岛有难，必来救。空刃出了鞘，法师手上的火灭了，亲军腰间的粉囊也成了废物。', applyAll: { cond: 'weakened', turns: 2 } },
};
const HEAD_SPECIALS = [SP_WHISTLE, SP_KEY, SP_WINCH];
const HEAD_FIGHT = {
  title: '堤头',
  intro: '盾列踩着石滩走上了堤头。亲军的方阵没有动，等你们走进二十步，一排重戟同时放平。',
  enemies: HEAD_FOES,
  noAwe: true,
  fleeable: false,
  specials: HEAD_SPECIALS,
  win: { effects: ['flag rw_head_won', 'world order -2', 'level 7', 'xp 600', KAZU_BACK], goto: 'rw_06' },
  lose: { effects: ['hp 1', 'world folk -1', 'level 7', KAZU_BACK], goto: 'rw_06' },
};
const HEAD_FIGHT_ORCS = {
  ...HEAD_FIGHT,
  intro: '盾列踩着石滩走上了堤头。血歌的先登扔了盾，第一个撞了上来。他身后，亲军的一排重戟同时放平。',
  enemies: HEAD_FOES_ORCS,
};
const AL_SHIELD = [{ id: 'sir_veteran', n: 2, name: '室利老兵' }, { id: 'xia_disciple', n: 2, name: '盾列弟子' }];
const AL_ZHU = [{ id: 'xia_master', name: '朱掌门' }, { id: 'xia_disciple', n: 2, name: '戟林弟子' }];
const AL_SOUTH_PACT = [{ id: 'xia_disciple', n: 3, name: '南边弟子' }, { id: 'xia_master', name: '雍会首' }];
const AL_SOUTH = [{ id: 'xia_disciple', n: 3, name: '南边弟子' }];
const AL_CHAI = [{ id: 'chai_woodcutter', n: 2 }, { id: 'xia_master', name: '陆真' }];

// ---- 公斗（rw_06a）
const DUEL_EDGE = {
  id: 'edge', name: '把他逼到断口的边缘',
  desc: '断口旁边的堤石是松的。成功时，他倒地 2 回合。失败时，行动者受到 1d8 点伤害。',
  check: { skill: 'athletics', dc: 15, mods: [
    { if: 'flag.rw_dived', n: 2, why: '这一段堤是你亲手砍松的' },
    { if: 'flag.rw_dike_clean', n: 1, why: '断口整齐，哪块石头虚你看得出来' },
  ] },
  success: { text: '你一刀一刀把他往断口那边赶。他的脚跟踩上了昨夜砍断了桩的那一段，碎石往江里滑，六十斤的黑甲带着他坐倒在堤边。', applyAll: { cond: 'prone', turns: 2 } },
  fail: { text: '他没有退。刀背横着抽在你的肋上，把你打回了堤心。', selfDmg: '1d8' },
};
const DUEL_HIGH = {
  id: 'high', name: '踩着倒下的砲架抢高处',
  desc: '塌了一半的砲架斜搭在堤头。成功时，他露出破绽 2 回合。失败时无事发生。',
  check: { skill: 'acrobatics', dc: 14, mods: [
    { if: 'flag.rw_head_won', n: 1, why: '堤头是你打下来的，哪根梁还结实你记得' },
    { if: 'flag.rw_called', n: 1, why: '对岸三万人在看，他不肯先退' },
  ] },
  success: { text: '你踩着砲架的长臂上了高处。他得仰着头接你的兵器，护颈和胸甲之间那一道缝第一次露在了外面。', applyAll: { cond: 'exposed', turns: 2 } },
  fail: { text: '长臂吃不住力，往下一沉。你跳回了堤面，什么也没有捞着。' },
};
const DUEL_SECT = {
  id: 'fourth', name: '第四斧',
  desc: '柴门的祖师说，第一千斧里藏着第四斧。他受到 6d8 点伤害。',
  success: { text: '柴门的斧法只有三斧：劈，砍，削。掌门常洛说过，劈满一千斧的人会劈出第四斧。你这一下没有招式，只是把五年里每一个早晨的力气一次还了出去。它落在他的横刀上，刀身弯了，他连人带刀退了两步。', dmgAll: '6d8', type: 'slashing' },
};
const DUEL_DESERTER = {
  id: 'topknot', name: '照营里决斗的老办法，抓他的发髻',
  desc: '全军没有人敢对大元帅用这一手。他晕眩 2 回合。',
  success: { text: '营里的决斗没有招式，只有老办法。你挨着他的刀背抢进去，一把抓住他的发髻往下拽。全军四十年没有人敢对他用这一手，所以他四十年没有防过。', applyAll: { cond: 'dazed', turns: 2 } },
};
const DUEL_SIR = {
  id: 'step', name: '迎着他的刀往前走一步',
  desc: '室利的步军只教一件事。他倒地 2 回合。',
  success: { text: '室利的步军只教一件事：前面的人倒了，后面的人往前走一步。今天你前面没有人。你把兵器横在身前，迎着他的刀走了一步，又走了一步，用肩膀把他撞倒在堤石上。', applyAll: { cond: 'prone', turns: 2 } },
};
const UNBENCH = [
  { if: 'flag.rw_b_liuheng', then: ['party +liuheng'] },
  { if: 'flag.rw_b_raghu', then: ['party +raghu'] },
  { if: 'flag.rw_b_jivaka', then: ['party +jivaka'] },
  { if: 'flag.rw_b_yaze', then: ['party +yaze'] },
  { if: 'flag.rw_b_kazu', then: ['party +kazu'] },
];
const DUEL_FIGHT = {
  title: '公斗',
  intro: '莫古翁等你走到十步以内，才把横刀从鞘里抽出来。黑狼旗在他身后，两岸三万多人在看。',
  enemies: [{ id: 'moguwon', hpMult: 0.4 }],
  noAwe: true,
  fleeable: false,
  pcMustStand: true,
  win: { effects: ['flag rw_duel_blade', 'xp 800', 'item +wolf_marshal_saber', ...UNBENCH], goto: 'rw_07' },
  lose: { effects: ['flag rw_duel_blade', 'flag rw_scarred', 'hp 1', 'xp 800', 'item +wolf_marshal_saber', ...UNBENCH], goto: 'rw_07' },
};
const DUEL_FIGHT_TIRED = { ...DUEL_FIGHT, enemies: [{ id: 'moguwon', hpMult: 0.32 }] };

// 公斗打赢以后的结算
const DUEL_CRAFT_WON = ['flag rw_duel_craft', 'xp 800', 'item +wolf_marshal_saber', { if: 'var.rw_miss >= 2', then: ['flag rw_scarred'] }];
const DUEL_FRIEND_WON = ['flag rw_duel_friend', 'xp 800', 'item +wolf_marshal_saber'];
const PICK_OK = 'var.rw_picks < 1 || (flag.rw_terms2 && var.rw_picks < 2)';

export const SCENES = {
  rw_01: {
    id: 'rw_01',
    title: '第四条路',
    chapter: '改写线 · 石堤之战',
    art: 'ev_multi_racial_merc',
    text: [
      { if: '!flag.rw_late', text: '半夜，江流堡斋堂的钟响了，敲的是召集各派的那一种。命令秩序是大地精的军国，三万人把这座江心的石堡围了两年，堤头的大砲再打几天，北墙就要塌。堡里十几派的掌门都到了。往常议事各派各坐各的桌子，今晚长凳拼成了一圈，没有人分桌。' },
      { if: '!flag.rw_late', text: '高首座站在圈子中间，裤腿上还沾着田里的泥。首座是武林名义上的共主，只管开会和调停。盟主是另一回事，那是战时能号令各派的人。三百多年里，仙界的侠客推出过挂名的盟主，真能调动各派的一个也没有立成。' },
      { if: '!flag.rw_late', speaker: '高首座', text: '印我带了三十年，会打仗的人我找了五年。今晚我把这句话说完：不是我。墙塌以前打出去，这是{pc}的主意。我推{ta}当盟主。' },
      { if: 'flag.rw_late', text: '北墙的缺口有三丈宽，碎石一直滚到江里。命令秩序是大地精的军国，把这座江心的石堡围了两年，此刻他们的盾墙正踩着碎石往上走。各派的人挤在缺口后面，眼睛都看着自己的掌门。钟敲的是召集各派的那一种，可是没有人来得及去斋堂。' },
      { if: 'flag.rw_late', text: '高首座提着锄头挤到了你身边。首座是武林名义上的共主，只管开会和调停。战时能号令各派的人叫盟主。三百多年里，仙界的侠客推出过挂名的盟主，真能调动各派的一个也没有立成。他从柴门的柴垛上抽出一截栗木，塞进了你手里。' },
      { if: 'flag.rw_late', speaker: '高首座', text: '印我带了三十年，会打仗的人我找了五年。不是我，是你。各派的掌门都在这道缺口后面，我一个一个问过了，没有人说不。你下令。' },
      { if: 'flag.leader_gao', text: '五年前各派推过高首座兼任盟主，各派只是口头上认。他说这个位子他坐了五年，没有下过一道管用的令，今天他让出来。' },
      { if: 'flag.leader_zhu', speaker: '朱掌门', text: '这五年的盟主是我。鳝鱼田那一仗是我带输的，一万二千人，我只会让最强的人冲在最前面。这个位子我坐不住，今天我自己让。' },
      { if: 'flag.leader_none', text: '五年前的大会吵了一个月，盟主的位子到散会还空着。它一直空到了今天。' },
      '在场的有御犛门的陆真，她的山门去年丢了，人最主战。有义贼坞管船的萧英，七十岁。还有室利遗民的首领摩尼迦，她的人是五年前从北边的败仗里退下来的。',
      { speaker: '陆真', text: '别议了。{ta}说打出去，我听着顺耳。谁不顺耳，先同我的斧子说。' },
      { speaker: '萧英', text: '我只问船。四十条够不够用，不够我今夜再去凑。' },
      { if: "origin == 'sect'", text: '五年前柴门在大会上连座位都没有，你是站在廊下作的证，别派的人管你们叫“那帮砍柴的”。今天被推出来的是你。' },
      { if: "origin == 'sir'", speaker: '摩尼迦', text: '广室城破的时候，六百个人替我们断后，没有一个活着出来。他们欠的那场胜仗，今天有人来讨了。室利的人听盟主调遣。' },
      { if: "origin == 'deserter'", speaker: '陆真', text: '五年前我在笼子前面要杀的那个大地精，今天我推{ta}当盟主。这件事我自己都想笑。' },
      { if: 'flag.traitor_turned && !flag.rw_late', text: '舞镝门的掌门尚真坐在角落里。他替对岸递过消息，被你们拿住以后改替堡里递假的。今晚没有人同他说话。' },
      { if: 'flag.traitor_unfound && !flag.rw_late', text: '舞镝门的掌门尚真也在座，守东墙和水门的三百弓手是他的人。他脸上看不出什么。' },
      { if: 'is.god', text: '掌门们推你的时候，有几个人的声音是抖的。他们见过砲石砸在你身上的样子。高首座替他们把话问了出来：盟主要管粮、管岗、管各派吵架，你肯不肯。你说肯。有人长长地出了一口气。' },
      { if: '!flag.rw_late', text: '只有戟林的朱掌门没有点头。她三十八岁，枪法是仙界第一。照老规矩，盟主是比出来的。她提着枪站到了圈子中间。' },
      { if: '!flag.rw_late', speaker: '朱掌门', text: '我带过一次，带输了，所以下一个我得亲手验一验。贯枪道三枪，你接。接不接得住，这个位子今晚都得有人坐。' },
      { if: 'flag.zhu_backed && !flag.rw_late', text: '出枪以前她朝你点了一下头。五年前复会的时候你替她说过话，她记得。' },
      { if: 'flag.rw_late && flag.traitor_unfound', text: '就在这时，东边的水门被人从里面打开了。开门的是舞镝门的掌门尚真，他暗中通敌，守东墙和水门的三百弓手是他的人，他要弓手掉过头来朝堡里放箭。你当即给柴门下了令：二十把斧子去水门。斧手赶到的时候，尚真已经被他自己的弟子按在了地上。三百张弓里有一多半没有听他的，此刻又对准了北边的敌人。' },
      { if: 'flag.rw_late', text: '朱掌门守在缺口左边，陆真守在右边。两个人都回头看了你一眼，等着。盾墙离碎石堆的顶只有十几步了。' },
    ],
    first: [
      'flag rw_route', 'flag rw_leader', 'level 6', 'world league +2', 'item +league_tally', 'codex mengzhu', 'codex gongdou',
      { if: 'flag.rw_late', then: ['date 1452年5月', 'loc 江流堡 · 北墙的缺口'], else: ['date 1452年4月27日', 'loc 江流堡 · 斋堂'] },
      { if: 'flag.rw_late && flag.traitor_unfound', then: ['flag rw_archers'] },
    ],
    choices: [
      {
        text: '先说清楚：山门还是各派的，盟主只管打仗',
        if: "faction == 'mountain'", tag: '守山', once: true,
        effects: ['rep sects +1', 'rep home +1'],
        result: '你说，盟主管的是仗。仗打完，各派的山门、师承和秘笈还是各派自己的，谁也不必把名册交上来。几个一直低着头的掌门抬起了头。这句话后来一个字没有改，刻在了盟约的最后一条。',
      },
      {
        text: '先说清楚：这一仗先算老弱怎么活，再算怎么赢',
        if: "faction == 'people'", tag: '济世', once: true,
        effects: ['rep commons +2'],
        result: '你说，堡里有四千老弱，出堡的每一队都得先知道他们在哪里、由谁护着。高首座当场拨了江流寺的一百个和尚，只管这一件事。围在外面听消息的人把这句话传了出去，传得比盟主是谁还快。',
      },
      {
        text: '先说清楚：这一仗不为突围，要把他们赶出仙界',
        if: "faction == 'vengeance'", tag: '雪耻', once: true,
        effects: ['rep sects +1', 'world league +1'],
        result: '你说，突围只是换一个地方接着被围。这一仗要打的是堤头那面黑狼旗，打完以后，命令秩序得退出仙界。没有人笑。陆真把斧子往地上一顿，说这句话她等了五年，才听见有人敢说。',
      },
      {
        text: '接朱掌门三枪：照老规矩，让她当众验一验',
        if: '!flag.rw_late',
        check: {
          skill: 'athletics', dc: 15, alt: ['acrobatics'],
          mods: [
            { if: 'is.martial', n: 1, why: '你练了半辈子的就是这个' },
            { if: 'flag.summit_duel_won', n: 1, why: '五年前你在大会的公斗里赢过' },
            { if: 'flag.zhu_backed', n: 1, why: '你见过她在戟林练枪' },
            { if: 'party.liuheng', n: 1, why: '柳蘅告诉过你第三枪从哪里来' },
          ],
        },
        ok: {
          text: '第一枪奔咽喉，你侧身让了。第二枪扎膝，你跳开了。第三枪是从第二枪里折回来的，贴着你的肋下往上挑。你没有再躲，一把抓住了枪杆。朱掌门抽了一下，没有抽动。她松开手，抱了拳，对满堂的人说：贯枪道三枪，当今接全的只有{pc}一个。这个盟主，戟林认。',
          effects: ['flag rw_zhu_sworn', 'rep sects +2', { if: 'party.liuheng', then: ['approval liuheng +1'] }],
          goto: 'rw_02',
        },
        fail: {
          text: '前两枪你都让开了。第三枪是从第二枪里折回来的，你看见它的时候，枪尖已经扎破衣服点在你的胸口上，停住了。朱掌门收了枪。她说：三枪你接了两枪半。鳝鱼田那天三枪都使得出来的是我，带输的也是我。我认你。',
          effects: ['hp -6', 'rep sects +1'],
          goto: 'rw_02',
        },
      },
      {
        text: '请罗怙把两年的岗表摆上桌，让各派自己看',
        if: '!flag.rw_late && party.raghu && (flag.drill_done || flag.raghu_marshal || flag.law_harsh)',
        effects: ['flag rw_zhu_sworn', 'world league +1', 'approval raghu +2'],
        result: '罗怙把两年的岗表摊在了桌上，一共四十几张，每一张都写着哪一段墙、哪一夜、谁当值、丢没丢过人。照你定的办法轮岗的那几段，两年里没有丢过一次。掌门们传着看，看到自己门派那一段的时候都没有出声。朱掌门看完最后一张，把枪靠在了墙上。她说比枪她在行，这个她不在行，她认。',
        goto: 'rw_02',
      },
      {
        text: '站着不动，请朱掌门只管出枪',
        if: 'is.god && !flag.rw_late', tag: '神',
        effects: ['flag rw_zhu_sworn', 'rep sects +2'],
        result: '你站着没有动。三枪都刺在你身上，第三枪她用上了全力，枪杆弯成了一张弓，又弹直了。斋堂里静了很久。朱掌门把枪头凑到灯下看了看，说这杆枪跟了她二十年，第一次卷刃。然后她抱了拳：这个盟主，她认得一点不冤。陆真在旁边笑出了声，被萧英瞪了一眼。',
        goto: 'rw_02',
      },
      {
        text: '站上碎石堆喊出号令：所有人听同一种哨',
        if: 'flag.rw_late',
        check: {
          skill: 'persuasion', dc: 15, alt: ['intimidation'],
          mods: [
            { if: 'flag.law_harsh', n: 2, why: '堡里的军法两年没有松过' },
            { if: 'party.raghu', n: 2, why: '罗怙教过他们听哨' },
          ],
        },
        ok: {
          text: '你站上碎石堆，喊的是罗怙教过的那一种哨令：一长两短，全体向缺口靠拢，盾在前。三千人里没有一个回头去看自己的掌门。戟林的枪、御犛门的斧和柴门的斧子第一次落在同一个拍子上，盾墙被顶下了碎石堆。朱掌门隔着半个缺口朝你举了一下枪。',
          effects: ['flag rw_zhu_sworn', 'rep sects +1'],
          goto: 'rw_02',
        },
        fail: {
          text: '你喊出了哨令，一长两短。有一半的人慢了一拍，先去看自己的掌门。缺口左边就在这一拍里丢了十步，一支矛擦过了你的肩。朱掌门回身吼了一声“听盟主的”，那十步又被顶了回去。三千人到底站成了一条线。',
          effects: ['hp -6'],
          goto: 'rw_02',
        },
      },
    ],
  },

  rw_02: {
    id: 'rw_02',
    title: '三堆火',
    art: 'ev_treasure_fleet_ship',
    text: [
      '{?flag.rw_late:缺口稳住以后，你下的第一道令是举火。|你当上盟主以后下的第一道令是举火。}江流堡的南坡顶上架起三堆柴，烧了一整夜，对岸的哨兵以为堡里在烧死人。这三堆火是烧给堡外的人看的。两年里答应过你的人、欠过你的人、被你救过的人，都在等这个信号。',
      { if: 'is.god', text: '火是你空手点的，三堆同时着了。各派的人来问，有你在，还用不用他们上阵。你说用，这是他们的仗，对面那一个人归你。来问的人回去以后，把刀又磨了一遍。' },
      '管船的是义贼坞的萧英，她在这条江上偷运了一辈子东西。接下来两天两夜，堡外的消息都是她的船工趁夜带回来的。',
      { speaker: '萧英', text: '我这辈子偷运过粮，偷运过人，没运过兵。道理一样，都是夜里走。' },
      { if: 'flag.rw_late', text: '这两天两夜是在缺口上守出来的。缺口用梯田的石堰堵着，各派排了班轮流上去，江流寺的和尚换下戟林的人，戟林的人换下柴门的人。堡里第一次有人替别派守墙。' },
      { if: 'flag.rw_beacon_pact', text: '第二夜，南岸的山脊上亮起了三堆回应的火。傲山、剑虚寺、金虎寺三派的一千二百人到了南岸，他们在两天路程外的三座下院里住了一个冬天。领头的权掌门六十四岁，是坐滑竿来的。' },
      { if: 'flag.rw_beacon_pact', text: '剑虚寺守剑会的雍会首也来了，背上用黑布裹着空刃。空刃是寇拉希铸的剑，寇拉希就是能让法术失效的黑魔晶，守剑会的第一条规矩是剑不离山。权掌门托船工带来一句话：“我答应过你，见火就带人来。答应的时候，我没想过这辈子真要兑现。现在我来兑现。”' },
      { if: 'flag.south_volunteers', text: '去年跟你进堡的{?flag.convoy_half:一百四十|二百}名南边弟子自己编成了一队。他们说自己是来打这一仗的，守了一年墙，等的就是出堡的这一天。{?flag.rw_beacon_pact:你派了其中十个人过江，给南岸的大队当向导。|}' },
      { if: 'flag.boats_grain', text: '萧英的四十条船这两年一直往堡里偷运粮食。水门外的每一处暗礁，船工闭着眼也绕得过去。' },
      { if: 'flag.boats_villages', text: '沿河的村子另外撑来了三十条渔船和竹筏。撑船的人说，当年是义贼坞的船把他们全村接走的，这次轮到他们来接人。' },
      { if: 'flag.children_out', text: '夜里送孩子出堡的那几趟，船工摸清了对岸拦江的铁索。哪一段没有挂铃，他们都记得。' },
      { if: 'flag.home_stayed', text: '对岸的木场里有被征去砍树的柴门同门。夜船带回来一截桩头，上面用炭画着石堤中段的桩位。{?flag.fengchun_alive:画的人是柴门的大师兄冯椿，他在那座木场里拉了两年锯。|}' },
      { if: 'flag.home_marched && !flag.home_band_lost', text: '柴门下山的二十几个人都在堡里。他们的斧子磨了一夜，西墙上的人说，那声音比砲还让人睡不着。' },
      { if: 'flag.home_band_lost', text: '柴门下山的人只剩六个。六个人都在磨斧子。' },
      { if: 'flag.yard_kin_freed', text: '当年从木场带回来的那几个柴门同门替对岸打过桩。每一根桩是哪片林子的料、打了多深，他们说得出来。' },
      '摩尼迦的室利遗民还有五百来人。她来请战，要的是最吃紧的位置：石堤断开以后，断口这一侧由室利人守，一步不退。',
      { if: 'flag.r_banner || item.sir_banner', text: '室利的丝旗升在了水门上。那面旗从广室城一路带到这里，五年没有打开过。' },
      { if: 'flag.bianfang_crossbows', text: '边方是东边的军国，答应了五年援兵，到堡里的只有二十名弩手。弩手的队正来问，这一仗他们算不算在内。你说算。他回去以后，二十张弩当夜都换了新弦。' },
    ],
    first: [{ if: 'flag.rw_late', then: [], else: ['date 1452年4月28日'] }, 'loc 江流堡 · 南坡顶和水门'],
    choices: [
      {
        text: '派陆真带三百人夜渡南岸，接应南边的大队',
        if: 'flag.rw_beacon_pact', once: true,
        effects: ['rep sects +1'],
        result: '陆真当夜就带人上了船。临走她问你，南岸的两座哨卡要不要留活口。你说要旗。第二天夜里，两面哨旗送进了水门，一千二百人已经藏进了南岸的芦苇荡，离江流堡只隔一道水。',
      },
      {
        text: '托船工给边方使者带一句话：不必来了',
        if: 'flag.bianfang_pledge || flag.took_crossbows || rep.bianfang >= 1', once: true,
        effects: ['rep bianfang -1', 'world league +1', 'flag rw_told_bianfang'],
        result: '话是这样带的：仙界的仗，仙界自己打完，边方的兵不必来了。这句话当夜传遍了全堡。等了五年援兵的人听完，没有人骂，都回去把兵器擦了一遍。',
      },
      {
        text: '先用夜船把剩下的老弱送到南岸，再打',
        if: "faction == 'people'", tag: '济世', once: true,
        effects: ['world folk +1', 'rep commons +1'],
        result: '萧英的船两夜走了六趟。上船的人不许点灯，不许带箱子，孩子嘴里都含着一块糖。留在堡里的，都是自己要留下来看这一仗的。伤棚因此腾出了一半的铺位。',
      },
      {
        text: '把各派的名册和秘笈装上一条船，交给萧英',
        if: "faction == 'mountain'", tag: '守山', once: true,
        effects: ['rep sects +1'],
        result: '你让各派把名册和秘笈封了箱，装上一条船，由萧英亲自看着，泊在水门里。这一仗就算输了，师承也断不了。箱子上船以后，几位掌门把一直留着看家的师叔和大弟子都交出来编了队。',
      },
      {
        text: '当众劈了巴鲁吉的招降木牌，拿去添火',
        if: "faction == 'vengeance'", tag: '雪耻', once: true,
        effects: ['world league +1'],
        result: '狮令元帅巴鲁吉管招降。两年里他往堡里射过十几块木牌，上面写着登记、缴械、每旬点名。你让人把它们都找出来，在校场上一斧一块劈了，扔进了坡顶的火堆。围着看的人起先不出声，后来你每劈开一块，他们就齐声叫一声好。',
      },
      { text: '都定下来了：去校场点兵', goto: 'rw_03' },
    ],
  },

  rw_03: {
    id: 'rw_03',
    title: '点兵',
    text: [
      '校场在南坡下面，原是晒谷的地方。罗怙是室利的步军老校尉，研究了十几年大地精的操典。他把堡里三千能打的人编成了十二队，每队二百四十人，同对面一旗的人数一样。盾在前面，各派的高手编成“矛头”，插在队和队之间。',
      '仙界的侠客从来是一个人上擂台，一派人守一座山。列着队出阵，这是第一次。明天夜里断堤，后天拂晓出堡，校场上只剩这两天可以练。',
      { if: 'flag.raghu_resigned', text: '军法那件事以后，罗怙辞掉了调度的差事。今天他自己把它捡了回来，没有人提旧事。' },
      { if: 'flag.wall_raghu', text: '西墙那三尺是罗怙带人加高的。现在他要把人从墙上带下去。' },
      { if: 'party.raghu', speaker: '罗怙', text: '墙塌我等过三次，前两次都等到了。这一次不等。十二队我只教一件事：前面的人倒了，后面的人往前走一步。两天够教这一件。' },
      { if: 'party.raghu && is.god', speaker: '罗怙', text: '你一个人就能把那道堤踩塌，这我清楚。你肯让他们自己列队去打，我替这三千人谢你。往后的仗，他们得靠这个活。' },
      { if: 'party.liuheng && flag.saved_eel_disciples', speaker: '柳蘅', text: '鳝鱼田还有四十个人，都会滑鳝道的闭气，一口气能在水下走三十丈。下水砍桩的事归我们。' },
      { if: 'party.liuheng && !flag.saved_eel_disciples', speaker: '柳蘅', text: '鳝鱼田在堡里只剩我一个。柴门的人我来教，闭气两天学不全，够他们砍完三十丈的桩。' },
      { if: 'party.jivaka', speaker: '耆婆', text: '伤棚我搬到水门口了。抬下来的人少走两百步，能多活几个。对面的伤兵抬过来，我也收。' },
      { if: 'party.yaze', speaker: '雅泽', text: '他们的一旗是二百四十人，你们的一队也是。差别在于他们练了三十年。后天早晨我只要求一件事：队形别散。' },
      { if: 'party.kazu', speaker: '卡祖', text: '我该站在哪里。这次我自己说：站在高首座旁边。火油罐来了，我比他看得见。' },
      { if: 'flag.kazu_returned', text: '卡祖不在堡里。冬天他自己走回了对岸，换老弱出堡，如今在堤头的镣队里，脖子上又锁上了寇拉希。' },
      { if: 'flag.yaze_traded', text: '雅泽也不在。她被交回了对岸的工兵营，换老弱出堡。石堤最后那一段，有她画的线。' },
      { if: 'flag.traitor_expelled && !flag.rw_late', text: '舞镝门的掌门尚真通敌，被你们赶出了水门。他带过江的那张墙防图是去年的，如今每一段墙都换了人，对岸照图排的砲位对着的是空垛口。' },
      { if: 'flag.prisoners_killed && !flag.rw_brovag_word', text: '地牢里的俘虏是你们杀的，对岸的兽人记得这件事。血歌氏族是给命令秩序当奴兵的兽人，每一仗都冲在最前面。后天在堤头，他们不会站着看。' },
      '钟楼下面，江流寺的库僧照常支着长案。他把库里压箱底的东西都搬了出来，说留到后天也没有用了。',
    ],
    first: [{ if: 'flag.rw_late', then: [], else: ['date 1452年4月29日'] }, 'loc 江流堡 · 校场'],
    shop: {
      name: '江流寺的库僧',
      blurb: '堡里的兵器、甲胄和药都归他登记，缴获的东西他也收。',
      stock: ['healing_potion', 'greater_healing_potion', 'bandage', 'antidote', 'alchemist_fire', 'chain_shirt', 'scale', 'shield', 'longbow', 'heavy_crossbow', 'command_halberd'],
      markup: 1.2,
    },
    choices: [
      {
        text: '让尚真再递最后一封信：明夜全堡从水门向南突围',
        if: 'flag.traitor_turned', once: true,
        effects: ['flag rw_feint'],
        result: '尚真是舞镝门的掌门，替对岸递过两年消息，被你们拿住以后改递假的。这封信他写得很用心，连各派上船的次序都编了出来。天亮以后，对岸的狼骑和猪骑拔了营，绕到下游渡江，去了南岸。尚真说：“这是我递过的最值钱的一封。你们赢了，记得舞镝门是站在墙上的。”',
      },
      {
        text: '盯住水门的灯，当场拿住递消息的人',
        if: 'flag.traitor_unfound && !flag.rw_late', once: true,
        check: {
          skill: 'perception', dc: 14, alt: ['insight'],
          mods: [
            { if: 'flag.clue_arrow', n: 1, why: '你验过那支箭书的箭羽' },
            { if: 'flag.clue_ledger', n: 1, why: '你知道东墙的岗哪一更换过' },
            { if: 'flag.clue_watergate', n: 1, why: '你见过水门的灯提前熄' },
            { if: 'flag.saw_red_hand', n: 2, why: '你认得那个红爪来客的同伙' },
          ],
        },
        ok: {
          text: '水门的灯在三更灭了一盏。你带人摸过去，按住了一个正往箭杆上绑纸卷的弓手，是舞镝门掌门尚真的亲传弟子。纸卷上写着明夜的口令和断堤的时辰。舞镝门的三百弓手听完，自己动手把掌门绑了，然后来问你，他们还能不能上墙。你说能。',
          effects: ['flag rw_archers', 'rep sects +1'],
        },
        fail: {
          text: '你拿住了人，是舞镝门掌门尚真的亲传弟子，可是晚了一步，半封信已经绑在箭上过了江。对岸知道了这两夜有事，只是不知道是什么事。舞镝门的三百弓手自己绑了掌门，当夜重新上了墙。',
          effects: ['flag rw_archers', 'flag rw_letter_out'],
        },
      },
      {
        text: '去东墙下，请缴了弓的三百弓手再上一次墙',
        if: 'flag.traitor_executed', once: true,
        check: {
          skill: 'persuasion', dc: 14,
          mods: [
            { if: 'rep.sects >= 3', n: 2, why: '各派的掌门敬你几分' },
            { if: 'flag.rw_zhu_sworn', n: 1, why: '朱掌门当众认过你' },
          ],
        },
        ok: {
          text: '舞镝门的掌门尚真通敌，是你们查出来处死的。他的三百名弟子从那天起缴了弓，住在东墙下面。你告诉他们，后天早晨墙上缺三百张弓，盟主的令不问谁的师父是谁。他们的大师兄第一个站起来，去库房领回了自己的弓。三百人都上了墙。',
          effects: ['flag rw_archers', 'rep sects +1'],
        },
        fail: {
          text: '舞镝门的掌门尚真通敌，是你们查出来处死的，他的三百名弟子从那天起缴了弓。你把话说完，站起来的只有一半。另一半坐着没有动，他们说师父死在这座堡里，他们不欠这座堡什么。上墙的一百五十张弓，当夜都换了新弦。',
          effects: ['flag rw_archers'],
        },
      },
      {
        text: '托伤棚里养好伤的兽人给布罗瓦格带一句话',
        if: 'flag.prisoners_kept || flag.orc_patient_saved || party.jivaka', once: true,
        effects: ['flag rw_brovag_word', { if: 'party.jivaka', then: ['approval jivaka +1'] }],
        result: '血歌是给命令秩序当奴兵的兽人氏族，每一仗都被赶在最前面，酋长叫布罗瓦格。伤棚里有一个养好了伤的血歌兽人，你放他泅回对岸，带的话是：后天堤头上是盟主同大元帅的事，血歌要是还想先看一眼好对手，就站着看。天亮以前，对岸传回来一声号角，只有一声。',
      },
      {
        text: '请雅泽算出石堤中段吃重的是哪几根桩',
        if: 'party.yaze', once: true,
        effects: ['flag rw_counted', 'approval yaze +1'],
        result: '雅泽在沙盘上画出了石堤的断面。她当过狼令工兵营的队正，这种堤她自己筑过。她说：“中段三十丈，吃重的桩是三十六根。砍北侧的，南侧的自己会倒。”柴门的人把这句话刻在了斧柄上。',
      },
      {
        text: '让全堡吃一顿饱饭，睡到入夜',
        once: true,
        effects: ['rest long'],
        result: '库里最后的腊肉都下了锅，守墙的和不守墙的吃的是同一锅。高首座说，这是他当首座三十年里批得最痛快的一张条子。',
      },
      { text: '入夜，下令断堤', goto: 'rw_04' },
    ],
  },

  rw_04: {
    id: 'rw_04',
    title: '断堤',
    art: 'ev_treants',
    text: [
      '石堤是命令秩序花了两年从北岸筑过来的，一里半长，三丈宽，碎石垒成，两侧各靠一排栗木桩拦着。堤头离北墙只有四十步，{?flag.frames_burned:三|五}架大砲就立在那里。{?flag.rw_piles:枯水的时候你带人下去数过桩。|北墙下的石滩在你们手里，堤下的桩早就摸清了。}中段有三十丈压在淤泥上，吃重的桩是三十六根。',
      '大元帅莫古翁每天日落以后上堤看砲，一直走到堤头，朝北墙看一刻钟，两年没有断过一天。他是命令秩序三令的统帅，人称黑狼，打下了半个沙摩朅和整个室利，出山二十一年没有输过一仗。今夜他照常上了堤，黑狼旗跟在身后。',
      '三件事要在同一个时辰里办成。柴门和鳝鱼田的人下水砍桩。义贼坞的船到下游去引开巡船。高首座站在北墙上等着念口诀，他是只会侍弄土和草木的法师，桩缝里塞的葛藤种要靠他唤醒。三路都有人带，你得亲自带其中一路。',
      { if: 'flag.rw_late', text: '堤上挤满了等着冲缺口的步军，火把从堤头一直排到北岸。' },
      { if: 'flag.rw_feint', text: '对岸的狼骑和猪骑都被尚真那封信调去了南岸。今夜北岸的营里，没有一支能马上过江的快兵。' },
      { if: 'party.liuheng', speaker: '柳蘅', text: '到了水下别睁眼找桩，用手摸。栗木泡了两年是滑的，斧子往桩根上送，别抡。你要是下水，跟在我后面。' },
      { if: 'party.yaze && flag.rw_counted', speaker: '雅泽', text: '三十六根，从上游数第九根起。巡哨每一刻钟走一趟，两趟之间够砍四根。数目我都报给他们了。' },
      { if: 'party.kazu', speaker: '卡祖', text: '高首座念口诀的时候不能有人碰他。碰一下，他就得从头念。我守着他的左边。' },
    ],
    first: [{ if: 'flag.rw_late', then: [], else: ['date 1452年4月30日夜'] }, 'loc 游侠河 · 石堤中段'],
    choices: [
      {
        text: '带柴门和鳝鱼田的人下水，去砍中段的木桩',
        check: {
          skill: 'athletics', dc: 15, alt: ['stealth'],
          mods: [
            { if: "origin == 'sect'", n: 2, why: '栗木怎么吃斧，你最清楚' },
            { if: 'party.liuheng', n: 2, why: '柳蘅教了你滑鳝道的闭气' },
            { if: 'flag.rw_counted', n: 2, why: '雅泽算出了吃重的三十六根' },
            { if: 'flag.home_stayed', n: 1, why: '木场里的同门递出过桩位' },
            { if: 'flag.s_thousand_cuts', n: 1, why: '你劈满过一千斧' },
          ],
        },
        ok: {
          text: '你含着一截芦苇管下了水。江水冷得咬人，栗木桩泡了两年，滑得抱不住。斧子在水下抡不开，只能对着桩根一下一下地送。你从上游一根一根摸过去，砍断一根，再摸下一根，柴门和鳝鱼田的人跟在你两侧。三十六根桩全断了。最后一根断开的时候，巡哨刚好从头顶走过去，火把的光在水面上晃了一下，没有停。',
          effects: ['flag rw_dived', 'flag rw_dike_clean', 'xp 200'],
          goto: 'rw_04b',
        },
        fail: {
          text: '你含着一截芦苇管下了水。最后几根桩是在巡哨的火把下面砍的，一排弩箭扫进水里，有一支钉进了你的肩膀。你咬着芦苇管没有出声，把那一斧送完了。三十六根桩都断了，只是断得急，有几根还连着皮。',
          effects: ['flag rw_dived', 'hp -6', 'xp 100'],
          goto: 'rw_04b',
        },
      },
      {
        text: '带义贼坞的船队到下游佯攻，把巡船引开',
        check: {
          skill: 'stealth', dc: 15, alt: ['deception'],
          mods: [
            { if: 'flag.boats_villages', n: 1, why: '沿河的渔船都来了，声势大' },
            { if: 'flag.children_out', n: 1, why: '船工认得哪一段铁索没有挂铃' },
            { if: 'flag.rw_feint', n: 2, why: '对岸正等着一支向南突围的船队' },
            { if: "origin == 'deserter'", n: 2, why: '他们的哨音你吹得出来' },
          ],
        },
        ok: {
          text: '你们在下游三里的地方点着了两条装满湿柴的空船，又敲了一通乱锣。对岸的巡船一条接一条顺水追了下去，石堤中段的江面空了整整半个时辰。等巡船发现烧的是空船，水下的三十六根桩已经全断了。',
          effects: ['flag rw_dike_clean', 'xp 200'],
          goto: 'rw_04b',
        },
        fail: {
          text: '巡船追得比你算的快。两条船被火箭点着了，你跳水的时候后背烫掉了一层皮。可是巡船到底都被引到了下游，水下的人抢在它们回头以前砍断了三十六根桩，只是砍得急，有几根还连着皮。',
          effects: ['hp -6', 'xp 100'],
          goto: 'rw_04b',
        },
      },
      {
        text: '守在北墙上，护着高首座把口诀念完',
        check: {
          skill: 'perception', dc: 15, alt: ['athletics'],
          mods: [
            { if: 'flag.bianfang_crossbows', n: 2, why: '边方弩手替你盯着堤头' },
            { if: 'flag.rw_archers', n: 2, why: '舞镝门的弓压着对面的弩' },
            { if: 'party.kazu', n: 1, why: '卡祖守着首座的另一侧' },
          ],
        },
        ok: {
          text: '堤头的哨兵看见了墙上那个不披甲的老和尚。第一支弩箭飞过来的时候，你已经把一扇门板竖在了他身前，接着是第二支、第三支。高首座闭着眼，一个字也没有念错。水下的人听着他的声音收了斧，三十六根桩断得整整齐齐。',
          effects: ['flag rw_dike_clean', 'xp 200'],
          goto: 'rw_04b',
        },
        fail: {
          text: '堤头的哨兵看见了墙上那个不披甲的老和尚。你来不及竖门板，用肩膀替他挡了一支弩箭。高首座的声音抖了一下，停了两句，又接上了。就在他停的那两句里，水下有几根桩砍得偏了，还连着皮。',
          effects: ['hp -8', 'xp 100'],
          goto: 'rw_04b',
        },
      },
      {
        text: '一个人下水，把三十六根桩一根一根拔出来',
        if: 'is.god', tag: '神',
        effects: ['flag rw_dived', 'flag rw_dike_clean', 'xp 200'],
        result: '你没有带斧子。栗木桩打进江底一丈多深，工兵营用夯锤砸了两年。你握住桩头往上一提，它就出来了，带着一团淤泥。柴门的人泡在水里看着你拔，没有人上去帮忙，也帮不上。有人小声数着数，数到三十六的时候他说了一句：我们砍了二百年柴，原来还可以这样。巡哨从头顶走过去两趟，听见的只有水声。',
        goto: 'rw_04b',
      },
    ],
  },

  rw_04b: {
    id: 'rw_04b',
    title: '口诀',
    text: [
      '高首座在北墙上念了口诀。打仗用的口诀他一句也念不顺，今夜念的是让种子醒过来的那一句，他这辈子念得最顺的一句。塞在堤脚石缝里的葛藤种一齐发了根。',
      '砍断了桩的那三十丈堤身从里面被撑开了。先是一阵石头互相碾磨的闷响，然后整段堤连同上面的{?flag.frames_burned:一|两}架大砲塌进了江里，水浪一直打到北墙的垛口上。{?flag.rw_late:挤在那一段上等着冲缺口的步军，有一整旗跟着下去了。|}',
      '断口北边是三万人。断口南边只剩堤头那一截，上面有大元帅、他的亲军两旗约五百人、工兵一旗和十二名戴镣的法师。亲军是大元帅自己带的黑甲兵，命令秩序最硬的一个团。{?flag.rw_brovag_word:血歌的四百名兽人先登也在堤头，他们收到了你的话，坐在堤边没有动。|血歌氏族的四百名兽人先登也在堤头，已经站了起来。}',
      '堤头没有乱。三声长哨，五百亲军在一盏茶的时间里列成了方阵，黑狼旗立在正中。莫古翁没有回头看断口。他对身边的工兵营统领洪根说了一句话，洪根朝北岸打了灯号。',
      { if: "party.yaze && origin != 'deserter'", speaker: '雅泽', text: '灯号是搭浮桥。打灯的是洪根，我的旧上司，这道堤是她筑的。她不赶工，也从不误工。' },
      { if: "origin == 'deserter'", text: '那灯号你读得出来，在营里你看过一千遍：搭浮桥。' },
      { if: "!party.yaze && origin != 'deserter'", text: '北岸的营里立刻亮起了一片火把，木料和船一起往断口这边运。他们在搭浮桥。' },
      { if: 'flag.rw_dike_clean', text: '断口断得干净，塌下去的桩木和碎石把两边的水道都堵死了，船靠不上来。浮桥最快也要到明天午后才通。你们有一整个上午。' },
      { if: '!flag.rw_dike_clean', text: '断口不算干净，水道还通着船。照工兵营的手脚，浮桥明天午前就能通。你们只有一个早晨。' },
      '西墙上，柴门的人看着自家山上的栗木一根一根从眼前漂过去。别派管他们叫了二百年“那帮砍柴的”。今夜堡里没有人这样叫。',
    ],
    next: 'rw_05',
  },

  rw_05: {
    id: 'rw_05',
    title: '堤头',
    art: 'ev_fireball',
    text: [
      '拂晓，江流堡的水门和北墙的便门同时开了。十二队人踩着石滩列阵，盾在前，各派的高手站在队缝里。墙上的老弱都挤到垛口来看。他们没有见过侠客这样出阵，侠客自己也没有见过。',
      '对面是堤头上的五百亲军，背后是江，退不了，也不打算退。命令秩序的战报里写过，侠客冲阵的时候，凡是落单对敌的大地精都成了尸首，所以他们从不落单。今天侠客也不落单。浮桥{?flag.rw_dike_clean:午后|午前}就通，在那以前，你得打到黑狼旗下。',
      { if: '!flag.shoal_held', text: '墙根下的石滩上还有兽人垒的一道石垒，那是去年丢的。第一队照你的令先去拔它，用了不到一刻钟。' },
      { if: 'flag.rw_letter_out', text: '那半封信过了江。堤头的亲军是披着甲过的夜，第一排弩早就上了弦。你出便门的时候，一支弩箭擦过了你的脖子。' },
      { if: 'flag.rw_archers', text: '东墙上，舞镝门的弓重新对准了北边。第一轮箭落下去，堤头的砲位上没有人敢直着腰走路。' },
      { if: 'flag.bianfang_crossbows', text: '边方的二十名弩手上了北墙的残垛。他们只射一种人：手里拿着镣钥的兵。' },
      { if: 'flag.kazu_returned', text: '堤头的镣队里有一个瘦小的身影，脖子上的镣比别人的新。那是卡祖。' },
      '摩尼迦带着室利的五百人守住了断口这一侧，背对着你们，面朝江。北岸要是有船硬闯，先得过他们。',
      { if: 'party.liuheng', speaker: '柳蘅', text: '我十九岁起就是一个人上擂台。今天左右两边都有人，脚下反倒不知道该怎么站。你走中间，我跟着你。' },
      { if: 'party.jivaka', speaker: '耆婆', text: '担架我备了六十副。你们少用几副，我不会不高兴。' },
      { if: 'is.god', text: '你走在盾列前面十步。亲军的重戟砍在你身上，卷了刃，砍你的那一排没有一个人后退，照条令换第二排上来。十二队人在你身后看着，第一次相信对面这支军队是真的不怕死，也第一次没有因此发慌。' },
    ],
    first: [
      { if: 'flag.rw_late', then: [], else: ['date 1452年5月1日拂晓'] }, 'loc 江流堡 · 北墙下的石滩和堤头',
      { if: 'flag.rw_letter_out', then: ['hp -5'] },
    ],
    choices: [
      {
        text: '让罗怙练出来的盾列顶在最前面，你走在盾后',
        if: '(party.raghu || flag.drill_done) && flag.rw_brovag_word',
        combat: { ...HEAD_FIGHT, allies: AL_SHIELD },
      },
      {
        text: '让罗怙练出来的盾列顶在最前面，先接住血歌',
        if: '(party.raghu || flag.drill_done) && !flag.rw_brovag_word',
        combat: { ...HEAD_FIGHT_ORCS, allies: AL_SHIELD },
      },
      {
        text: '让朱掌门的戟林做矛头，你跟着她的枪冲旗',
        if: 'flag.rw_zhu_sworn && flag.rw_brovag_word',
        combat: { ...HEAD_FIGHT, allies: AL_ZHU },
      },
      {
        text: '让朱掌门的戟林做矛头，先挑血歌的先登',
        if: 'flag.rw_zhu_sworn && !flag.rw_brovag_word',
        combat: { ...HEAD_FIGHT_ORCS, allies: AL_ZHU },
      },
      {
        text: '让南边三派打头阵，请雍会首带着空刃同去',
        if: 'flag.rw_beacon_pact && flag.rw_brovag_word',
        combat: { ...HEAD_FIGHT, allies: AL_SOUTH_PACT, specials: [...HEAD_SPECIALS, SP_BLADE] },
      },
      {
        text: '让南边三派打头阵，请雍会首带着空刃压住血歌',
        if: 'flag.rw_beacon_pact && !flag.rw_brovag_word',
        combat: { ...HEAD_FIGHT_ORCS, allies: AL_SOUTH_PACT, specials: [...HEAD_SPECIALS, SP_BLADE] },
      },
      {
        text: '让去年跟你进堡的南边弟子打头阵',
        if: 'flag.south_volunteers && !flag.rw_beacon_pact && flag.rw_brovag_word',
        combat: { ...HEAD_FIGHT, allies: AL_SOUTH },
      },
      {
        text: '让去年跟你进堡的南边弟子打头阵，顶住血歌',
        if: 'flag.south_volunteers && !flag.rw_beacon_pact && !flag.rw_brovag_word',
        combat: { ...HEAD_FIGHT_ORCS, allies: AL_SOUTH },
      },
      {
        text: '带柴门的斧手和陆真冲旗，直取堤头的砲位',
        if: 'flag.rw_brovag_word',
        combat: { ...HEAD_FIGHT, allies: AL_CHAI },
      },
      {
        text: '带柴门的斧手和陆真冲旗，从血歌中间劈过去',
        if: '!flag.rw_brovag_word',
        combat: { ...HEAD_FIGHT_ORCS, allies: AL_CHAI },
      },
    ],
  },

  rw_06: {
    id: 'rw_06',
    title: '黑狼',
    art: 'ev_oni_think_hobgoblin',
    text: [
      { if: 'flag.rw_head_won', text: '日出的时候，堤头打下来了。五百亲军剩下二百人，退到黑狼旗周围围成一圈，背后是江。十二队人的盾列推到了旗前三十步。' },
      { if: '!flag.rw_head_won', text: '你是在亲军的戟阵里倒下的，倒下以前，你已经把第一排重戟撞开了一道口子。盾列没有停，后排从那道口子里往前走了一步，把你护在了身后。你撑着兵器自己站了起来，带着一身血追上了队列。太阳出来的时候，你走在盾列最前面，把它带到了黑狼旗前三十步。五百亲军剩下二百人围着旗，背后是江。' },
      { if: 'party.raghu', speaker: '罗怙', text: '前面的人倒了，后面的人往前走了一步。我教了五年，今天第一次不是在断后的时候看见。' },
      { if: 'flag.kazu_returned', text: '管镣的兵倒下以后，卡祖自己走过了三十步的空地，站到了你身后。镣还在他脖子上，钥匙攥在他自己手里。' },
      '朱掌门第一个到了旗前。{?flag.rw_zhu_sworn:她是替你去试的。|}贯枪道的三枪是仙界最快的枪。莫古翁让过了两枪，第三枪用臂甲接了，枪杆断成两截，他的刀柄把她砸倒在堤石上。陆真的斧子紧跟着劈下去，被他左手一搭夺了过去，扔进了江里。',
      '仙界最能打的两个人前后倒下，他的脚没有离开旗杆三步。盾列停住了。没有人下令，是三千人自己停的。他这才开口，说的是仙界的话，很慢，每个字都咬得很准。',
      { speaker: '莫古翁', text: '你们的规矩我读了十年。两家有争，首座准许，当众比武，输的认账，叫公斗。你们现在有盟主了。让盟主来。' },
      { speaker: '莫古翁', text: '我的规矩也是一样。军议里争不下来的事，元帅对元帅。我赢，堡门今天开，首座和盟主都是我。我输，三令出仙界。这句话，我当着旗说。' },
      { if: 'is.god', speaker: '莫古翁', text: '你是什么，我的斥候五年前就报上来了。我照样立这个约。条令里没有一条说，对面站着神就可以不战。' },
      { if: 'party.raghu', speaker: '罗怙', text: '他在等浮桥。浮桥一通，北岸三万人就能过江，堤头上我们这三千人挡不住，到那时谁也逼不了他兑约。公斗拖得越久，他越合算。你得赶在浮桥搭通以前赢他。' },
      { if: '!party.raghu && party.yaze', speaker: '雅泽', text: '他在量浮桥的进度。照军议的规矩，公斗没有时限。拖到浮桥通，北岸三万人过了江，这个约就没有人逼得了他兑。你得赢得快。' },
      { if: '!party.raghu && !party.yaze', text: '他身后，北岸的浮桥正一节一节往断口这边伸。浮桥一通，三万人就能过江，堤头上的三千人挡不住，到那时谁也逼不了他兑约。公斗拖得越久，他越合算，你得赶在浮桥搭通以前赢他。' },
      '高首座被人扶到了石滩上。照侠客的规矩，公斗要首座准许。他看了看倒在堤石上的朱掌门，又看了看你，说了一个字：准。',
      { if: 'party.liuheng', speaker: '柳蘅', text: '强者为尊，这是我们的规矩，他拿来用了十年，用得比我们顺手。你去把它拿回来。' },
    ],
    first: [{ if: 'flag.rw_late', then: [], else: ['date 1452年5月1日日出'] }, 'loc 石堤 · 堤头的黑狼旗下'],
    choices: [
      {
        text: '用军中的话应他：照军议的规矩，请三令的掌旗隔江作证',
        if: "origin == 'deserter' || is.hobgoblin", once: true,
        effects: ['flag rw_called', 'rep command +1'],
        result: '你用大地精的话喊了一遍，喊的是军议的原文。北岸沉默了片刻，然后狼、猪、狮三令各有一面旗往前移了十步，掌旗的军官举起了右手。莫古翁看着你，点了一下头。从这时起，他立的约有三万人作证，谁也赖不掉。',
      },
      {
        text: '要他把赌注再说一遍，让对岸三万人都听见',
        if: "!(origin == 'deserter' || is.hobgoblin)", once: true,
        check: { skill: 'intimidation', dc: 14, alt: ['persuasion'], mods: [{ if: 'flag.rw_head_won', n: 2, why: '堤头是你刚打下来的' }] },
        ok: {
          text: '你说，三千人听见了不算，他的三万人也得听见。莫古翁没有推辞。他转过身，朝着北岸，用大地精的话把赌注一个字一个字喊了一遍。北岸有三面旗往前移了十步。从这时起，他立的约有三万人作证，谁也赖不掉。',
          effects: ['flag rw_called'],
        },
        fail: {
          text: '你要他再说一遍。他照说了，可是没有转身，声音也不高，只够堤头上的人听见。他说约立了就是立了，他不需要喊。',
        },
      },
      { text: '提着兵器走上去，同他一对一打到底', goto: 'rw_06a' },
      { text: '避开他的力气：把这五年学到的东西一样样用上', goto: 'rw_06b' },
      {
        text: '让柳蘅先上去走三招，你看他的脚',
        if: 'party.liuheng',
        check: { skill: 'athletics', dc: 14, alt: ['acrobatics'], adv: 'flag.rw_route' },
        ok: {
          text: '柳蘅提着短矛上去走了三招，第三招一沾就退，手腕好好的。她在你耳边说：他夺兵器用左手，夺的那一下，右脚是虚的。你走上去，把兵器直直地递了出去。他的左手果然搭了上来。你松了手，整个人撞在他的右腿上。大元帅倒下去的时候手里攥着你的兵器，他自己的横刀已经在你手里了。',
          effects: [...DUEL_FRIEND_WON, 'approval liuheng +2', 'quest q_liuheng stage 3'],
          goto: 'rw_07',
        },
        fail: {
          text: '柳蘅提着短矛上去走了三招，手腕好好地退了回来。她告诉你：他夺兵器用左手，夺的那一下，右脚是虚的。你照着做了，只是撞得偏了半尺。他倒下去以前，刀锋在你的右臂上拉开了一道见骨的口子。你用左手夺下了他的横刀，压在他的喉咙上，右臂的血顺着刀柄往下滴。',
          effects: [...DUEL_FRIEND_WON, 'flag rw_scarred', 'hp -8', 'approval liuheng +2', 'quest q_liuheng stage 3'],
          goto: 'rw_07',
        },
      },
      {
        text: '请罗怙在你动手时吹一声大地精换阵的短哨',
        if: 'party.raghu',
        check: { skill: 'athletics', dc: 14, alt: ['acrobatics'], adv: 'flag.rw_route' },
        ok: {
          text: '你走到他面前五步。身后，罗怙吹了一声大地精换阵的短哨，他研究了十二年才吹得这样像。莫古翁练了四十年操典，听见哨音，右肩先动了半寸，要给一个并不存在的同伴让出位置。你从那半寸里抢了进去，肩膀顶住他的胸甲，两只手扣住他握刀的手腕，把他掀翻在堤石上。横刀到了你手里。',
          effects: [...DUEL_FRIEND_WON, 'approval raghu +2'],
          goto: 'rw_07',
        },
        fail: {
          text: '罗怙的短哨响了。莫古翁的右肩只动了一下就收了回来，反手一刀砍在你的肩上。可是那一下已经够了：你人在刀圈以内，顶着他往后推了三步，推到了断口的边缘。他脚下一空，你把他按倒在堤石上，夺下了横刀。你肩上的血把他的黑甲染湿了一片。',
          effects: [...DUEL_FRIEND_WON, 'flag rw_scarred', 'hp -8', 'approval raghu +2'],
          goto: 'rw_07',
        },
      },
      {
        text: '问雅泽：那副黑甲最后系上的是哪一根带子',
        if: 'party.yaze',
        check: { skill: 'athletics', dc: 14, alt: ['acrobatics'], adv: 'flag.rw_route' },
        ok: {
          text: '雅泽说：左腋下那一根。狼令的制式甲，最后系上的是它，她在工兵营里替军官系过。你绕着他的左侧走，格了他两刀，第三次错身的时候，兵器从他的左腋下挑了过去。带子断了。六十斤的胸甲塌下半边，压住了他握刀的那条手臂。他第一次没能把刀举起来，你已经把它夺了过去。',
          effects: [...DUEL_FRIEND_WON, 'approval yaze +2'],
          goto: 'rw_07',
        },
        fail: {
          text: '雅泽说：左腋下那一根。你绕着他的左侧走，第三次错身的时候挑断了那根带子，他的刀同时落在了你的背上。胸甲塌下半边，压住了他握刀的手臂。你忍着背上的疼转过身，把横刀从他手里掰了下来。',
          effects: [...DUEL_FRIEND_WON, 'flag rw_scarred', 'hp -8', 'approval yaze +2'],
          goto: 'rw_07',
        },
      },
      {
        text: '问卡祖：他在亲军的镣棚里见过大元帅什么',
        if: 'party.kazu',
        check: { skill: 'athletics', dc: 14, alt: ['acrobatics'], adv: 'flag.rw_route' },
        ok: {
          text: '卡祖说，他在亲军的镣棚里看了大元帅三个月。大元帅上座狼只用右腿，左膝有旧伤，阴天要亲兵替他绑护膝。你没有去碰他的刀，三次都往他的左侧抢。第三次，你的兵器横着扫在他的左膝弯上。他单膝跪了下去，撑了一下，没有撑起来。你踩住他的刀，把它从他手里抽走了。',
          effects: [...DUEL_FRIEND_WON, 'approval kazu +2'],
          goto: 'rw_07',
        },
        fail: {
          text: '卡祖说，大元帅的左膝有旧伤。你三次都往他的左侧抢，前两次各挨了一刀背，第三次才扫中他的左膝弯。他单膝跪了下去，跪下去的同时一刀划开了你的大腿。你站不稳，就势压在了他握刀的手臂上，把横刀夺了过来。',
          effects: [...DUEL_FRIEND_WON, 'flag rw_scarred', 'hp -8', 'approval kazu +2'],
          goto: 'rw_07',
        },
      },
      {
        text: '把兵器放在地上，请他先出三招',
        if: 'is.god', tag: '神',
        effects: ['flag rw_duel_craft', 'xp 800', 'item +wolf_marshal_saber'],
        result: '你把兵器放在了堤石上。莫古翁没有客气，三招都用了全力：一刀劈颈，一刀扫腰，第三招是军中的摔法，矮身抢进来抱你的腿。刀砍在你身上卷了刃。他抱住你的腿，没能挪动你一寸。你弯下腰，把横刀从他手里拿了过来。他单膝跪在原地，喘了很久。北岸三万人里没有一声哨。墙上有个孩子笑了出来，接着是七千人的喊声。',
        goto: 'rw_07',
      },
    ],
  },

  rw_06a: {
    id: 'rw_06a',
    title: '一对一',
    text: [
      '你让同伴都退到了盾列后面。公斗是一对一，两边的规矩在这一条上一模一样。十二队人往后撤了十步，亲军也撤了十步，堤头空出了一块四十步见方的地方，一边是断口，一边是塌了一半的砲架。',
      '莫古翁五十六岁，身上是六十斤黑甲。三十一年前，他带着狼令的兵闯进猪令元帅自己的大营，当面打服了对方，才当上大元帅。从那以后，没有人在一对一里赢过他。刚才那两位掌门，他只用了一只手。',
      { if: "origin == 'sect'", text: '你握着的是五年前下山送炭时带的那一种斧子。柴门的人在西墙上看着，没有人出声。' },
      { if: "origin == 'sir'", text: '广室城破的那天，你隔着半座城见过这面黑狼旗。今天它离你只有十步。摩尼迦的五百人背对着江，都转过了身。' },
      { if: "origin == 'deserter'", text: '五年前你是他三万人里的一个，见了这面旗要单膝跪下。亲军里有人认出了你，没有人出声，条令不许。' },
      { if: 'is.god', text: '他清楚自己的刀伤不了你，照样把刀握得很稳。亲军的二百人看着他们的大元帅走向一个打不死的对手，没有一个人把眼睛移开。' },
    ],
    first: [
      'hp full',
      { if: 'party.liuheng', then: ['flag rw_b_liuheng', 'party -liuheng'] },
      { if: 'party.raghu', then: ['flag rw_b_raghu', 'party -raghu'] },
      { if: 'party.jivaka', then: ['flag rw_b_jivaka', 'party -jivaka'] },
      { if: 'party.yaze', then: ['flag rw_b_yaze', 'party -yaze'] },
      { if: 'party.kazu', then: ['flag rw_b_kazu', 'party -kazu'] },
    ],
    choices: [
      {
        text: '走上去同他一对一：把柴门的一千斧用在他身上',
        if: "origin == 'sect' && !flag.rw_head_won",
        combat: { ...DUEL_FIGHT, specials: [DUEL_EDGE, DUEL_HIGH, DUEL_SECT] },
      },
      {
        text: '走上去同他一对一：把柴门的一千斧用在他身上',
        if: "origin == 'sect' && flag.rw_head_won",
        combat: { ...DUEL_FIGHT_TIRED, specials: [DUEL_EDGE, DUEL_HIGH, DUEL_SECT] },
      },
      {
        text: '走上去同他一对一：替广室城讨回这一仗',
        if: "origin == 'sir' && !flag.rw_head_won",
        combat: { ...DUEL_FIGHT, specials: [DUEL_EDGE, DUEL_HIGH, DUEL_SIR] },
      },
      {
        text: '走上去同他一对一：替广室城讨回这一仗',
        if: "origin == 'sir' && flag.rw_head_won",
        combat: { ...DUEL_FIGHT_TIRED, specials: [DUEL_EDGE, DUEL_HIGH, DUEL_SIR] },
      },
      {
        text: '走上去同他一对一：照营里决斗的规矩来',
        if: "origin == 'deserter' && !flag.rw_head_won",
        combat: { ...DUEL_FIGHT, specials: [DUEL_EDGE, DUEL_HIGH, DUEL_DESERTER] },
      },
      {
        text: '走上去同他一对一：照营里决斗的规矩来',
        if: "origin == 'deserter' && flag.rw_head_won",
        combat: { ...DUEL_FIGHT_TIRED, specials: [DUEL_EDGE, DUEL_HIGH, DUEL_DESERTER] },
      },
    ],
  },

  rw_06b: {
    id: 'rw_06b',
    title: '五年',
    text: [
      '你没有举着兵器冲上去。莫古翁五十六岁，穿着六十斤黑甲，练了四十年操典。正面拼力气，仙界没有人拼得过他，朱掌门的断枪就躺在你脚边。',
      '你有的是另外一些东西。这五年里，你看过他的兵怎样打仗，听过他们的哨，{?flag.rw_dived:昨夜又亲手砍断了他脚下这道堤的桩|昨夜又带人断了他脚下这道堤}。他把横刀抽了出来，刀尖朝下，等你先动。两岸三万多人都在看。',
      { if: 'flag.rw_c1 && !flag.rw_c2', text: '第一合过去了。他换了握刀的手法，开始一步一步朝你压过来。' },
      { if: 'flag.rw_c2', text: '他背后是断口，右脚踩着的是昨夜松了的那一段堤。他的左手往腰间摸去，那里挂着寇拉希的粉囊。' },
      { if: 'is.god', text: '你本来可以站着让他砍。你没有。你照凡人的打法一步一步来，十二队人都看得懂，往后他们教徒弟，教的就是这三步。' },
    ],
    choices: [
      {
        text: '第一步：盯住他的肩，等他先出手',
        if: '!flag.rw_c1', once: true,
        check: {
          skill: 'insight', dc: 15, alt: ['perception'],
          mods: [
            { if: 'flag.knows_command_way', n: 1, why: '你弄清过他们的操典' },
            { if: 'party.raghu', n: 1, why: '罗怙给你讲过他们怎样起手' },
            { if: "origin == 'deserter'", n: 2, why: '这套操典你自己练过' },
          ],
        },
        ok: {
          text: '大地精的操典教人出手以前先沉肩，四十年练下来，连大元帅也改不掉。他的右肩沉了半寸，你已经让到了刀路外面。横刀劈在堤石上，溅起一串火星。他看了你一眼，把刀换了个握法。北岸有人吹了一声哨，立刻被军官喝住了。',
          effects: ['flag rw_c1'],
        },
        fail: {
          text: '你盯着他的肩，他偏偏没有沉肩。刀是平着扫过来的，你退得慢了半步，胸口被划开一道口子。他没有追，等你重新站稳。这一刀换来了一样东西：你看清了他每一刀都从右脚发力。',
          effects: ['flag rw_c1', 'hp -8', 'var rw_miss +1'],
        },
      },
      {
        text: '第二步：把他引到砍断了桩的那一段堤面上',
        if: 'flag.rw_c1 && !flag.rw_c2', once: true,
        check: {
          skill: 'athletics', dc: 16, alt: ['acrobatics', 'survival'],
          mods: [
            { if: "origin == 'sect'", n: 2, why: '哪一段的桩是柴门砍的，你记得' },
            { if: "class == 'monk'", n: 2, why: '你的脚认得出虚实' },
            { if: 'flag.rw_dived', n: 1, why: '这一段的桩是你亲手砍的' },
          ],
        },
        ok: {
          text: '你一步一步往断口那边退，他一步一步跟过来。堤边那一段的桩昨夜砍断了，碎石只是虚搭着。你踩的是你认得的石头，他踩的不是。他的右脚陷下去半尺，六十斤的甲带着他晃了一下。今天早晨，他的脚第一次没有听他的话。',
          effects: ['flag rw_c2'],
        },
        fail: {
          text: '你往断口那边退，他跟了两步就停住了，低头看了看脚下的碎石。他认得松了的石头，绕着走，顺手一刀背抽在你的腿上。可是绕完这半圈，他背后已经是江，右脚踩着的还是堤边的虚石，没有再退的地方了。',
          effects: ['flag rw_c2', 'hp -8', 'var rw_miss +1'],
        },
      },
      {
        text: '最后一击：抢在他扯开粉囊以前，用法术打他脚下的石头',
        if: 'flag.rw_c2 && is.caster',
        check: { skill: 'arcana', dc: 16, mods: [{ if: 'party.kazu', n: 1, why: '卡祖告诉过你粉囊撒开要多久' }] },
        ok: {
          text: '那只粉囊一撒，方圆十步的法术都得失效。你的法术比他的手快，而且没有冲着他去。他脚下那块堤石裂成了三瓣。他仰面倒下去，横刀脱了手。你一脚踩住刀身，把它捡了起来，刀尖点在他的喉结下面。',
          effects: DUEL_CRAFT_WON,
          goto: 'rw_07',
        },
        fail: {
          text: '他的手比你快，一把黑粉迎面撒了过来，你的法术散了一大半。剩下的那一点只够震松他脚下的石头。他晃了一下，你撞了上去，两个人一起摔在堤石上。爬起来的时候，他的横刀在你手里，你的额头在流血。',
          effects: ['hp -8', 'var rw_miss +1', ...DUEL_CRAFT_WON],
          goto: 'rw_07',
        },
      },
      {
        text: '最后一击：贴上去，割断他胸甲左腋下的系带',
        if: "flag.rw_c2 && !is.caster && class == 'rogue'",
        check: { skill: 'sleight', dc: 16, mods: [{ if: 'party.yaze', n: 1, why: '雅泽说过制式甲最后系哪一根' }] },
        ok: {
          text: '你从他陷住的右脚那一侧贴了进去，短刃在他左腋下一划。狼令的制式甲，最后系上的就是那一根带子。六十斤的胸甲塌了半边，压住了他握刀的手臂。他第二刀没能举起来，你已经把横刀从他手里摘了下来，横在他的喉咙上。',
          effects: DUEL_CRAFT_WON,
          goto: 'rw_07',
        },
        fail: {
          text: '你贴进去的时候挨了他一肘，肋骨响了一声。系带只割断了一半，另一半是他自己发力时挣断的。胸甲塌下来，压住了他握刀的手臂。你忍着疼把横刀从他手里摘了下来，横在他的喉咙上。',
          effects: ['hp -8', 'var rw_miss +1', ...DUEL_CRAFT_WON],
          goto: 'rw_07',
        },
      },
      {
        text: '最后一击：趁他右脚陷住，全力撞上去夺刀',
        if: "flag.rw_c2 && !is.caster && class != 'rogue'",
        check: { skill: 'athletics', dc: 17, alt: ['acrobatics'], mods: [{ if: 'is.martial', n: 1, why: '你练了半辈子的就是这个' }] },
        ok: {
          text: '他的右脚还没有拔出来，你已经撞进了他怀里，两只手扣住他握刀的手腕，借着他自己往回挣的力气一拧。横刀到了你手上。他仰面倒在堤石上，想起身，刀尖已经点在他的喉结下面。',
          effects: DUEL_CRAFT_WON,
          goto: 'rw_07',
        },
        fail: {
          text: '你撞上去的时候，他的刀柄砸在了你的后背上，一下，两下。你没有松手。第三下落下来以前，你把他握刀的手腕拧了过来，两个人一起倒在堤石上。压在上面的是你，横刀在你手上。',
          effects: ['hp -8', 'var rw_miss +1', ...DUEL_CRAFT_WON],
          goto: 'rw_07',
        },
      },
    ],
  },

  rw_07: {
    id: 'rw_07',
    title: '刀下',
    art: 'ev_excalibur',
    text: [
      { if: 'flag.rw_duel_blade && !flag.rw_scarred', text: '最后一下，你磕飞了他的横刀。他退了一步，那是今天早晨他第一次后退，脚跟踩空在断口的边缘，仰面摔在了堤石上。你捡起他的刀，压在了他的喉咙上。' },
      { if: 'flag.rw_duel_blade && flag.rw_scarred', text: '你撑不住了。倒下去的时候你抱住了他的腰，两个人一起从堤头滚进了江里。他身上是六十斤黑甲，你身上只有一件单衣。你把他从水里拖上石滩的时候，他已经握不住刀了。横刀在你手里，压着他的喉咙。' },
      '命令秩序的大元帅躺在{?flag.rw_duel_blade && flag.rw_scarred:石滩|堤石}上，他自己的刀在你手里。亲军的二百人没有一个动，因为没有命令。北岸的三万人隔着断口看着。浮桥上的工兵停了锤。堡墙上的七千人没有出声，都在等。',
      '莫古翁没有去看压在喉咙上的刀。他看着你身后那十二队人，看了很久。',
      { speaker: '莫古翁', text: '可惜。你们的规矩我读了十年，算准了你们各打各的，没有算到你们真能立起一个盟主。约是我立的，我说过的话不改。你动手，或者叫人拿绳子来。' },
      { if: 'is.god', speaker: '莫古翁', text: '我输在哪一样上，我想清楚了。你刀枪不入，这不要紧。要紧的是你肯同别人站在一个盾列里。早想到这一条，我五年前就不该过那道山口。' },
      { if: 'party.jivaka', text: '耆婆已经提着药箱站在了堤头。他先看了你的伤，又蹲下去看了大元帅的。' },
      { if: 'party.jivaka && flag.rw_scarred', speaker: '耆婆', text: '胳膊保得住。疤我不管，你自己留着看。' },
      { if: 'party.liuheng', speaker: '柳蘅', text: '照我们的规矩，赢的人说了算。照他们的规矩也是。你说。' },
    ],
    first: ['codex shidi_battle'],
    choices: [
      {
        text: '阵斩：当着两岸的人，在这里了结他',
        effects: [
          'flag rw_moguwon_slain', 'world order -3', 'rep sects +2', 'rep command -2',
          { if: 'party.liuheng', then: ['approval liuheng +1'] }, { if: 'party.jivaka', then: ['approval jivaka -1'] },
        ],
        goto: 'rw_07b',
      },
      {
        text: '生擒：叫人拿绳子来，这份约要他活着签',
        effects: [
          'flag rw_moguwon_taken', 'world order -3', 'rep sects +1', 'rep command +1',
          { if: 'party.jivaka', then: ['approval jivaka +1'] }, { if: 'party.raghu', then: ['approval raghu +1'] }, { if: 'party.yaze', then: ['approval yaze +1'] },
        ],
        goto: 'rw_07b',
      },
    ],
  },

  rw_07b: {
    id: 'rw_07b',
    title: '黑狼旗',
    text: [
      { if: 'flag.rw_moguwon_slain', text: '你没有让他等。莫古翁·狼裔死在了他自己筑的石堤上。他出山二十一年，这是他输的第一仗，也是最后一仗。黑狼旗倒了。北岸响了三声短哨，意思是原地不动。过了一阵，狮令的营里升起了一面白旗。' },
      { if: 'flag.rw_moguwon_taken', text: '你叫人拿来了绳子。莫古翁自己把两只手并在了一起，然后对亲军说了一个词。二百杆重戟同时放在了堤石上，声音很齐。出山二十一年没有输过一仗的大元帅，被一根捆柴的麻绳绑着，从十二队人中间走了过去。' },
      '亲军的旗官把黑狼旗卷起来，双手递给了你。工兵营的统领洪根朝北岸打了灯号：停工。浮桥上的锤声停了。',
      { if: 'flag.rw_brovag_word', text: '血歌的酋长布罗瓦格带着四百名先登在堤边坐了一个早晨。这时他站起来，捶了一下自己的胸口。' },
      { if: 'flag.rw_brovag_word', speaker: '布罗瓦格', text: '血歌没有山。血歌只有前面。今天前面是你们两个，轮不到我。这一场我等了十七年，没有白等。' },
      '墙上先是一个孩子喊了一声，然后是七千人。喊声传过江去，北岸的三万人站在原地听着。南岸的山脊上，有人把三堆火又点了起来。',
      '朱掌门坐在堤石上，鼻梁断了，用袖子捂着。她说这一场比她那三枪好看。陆真从地上爬起来，问有没有人看见她的斧子掉在哪一段江里。',
      { if: 'party.liuheng', speaker: '柳蘅', text: '规矩是我们的。这一次用得最顺手的，总算也是我们的人。' },
      { if: 'party.raghu', text: '罗怙把还站着的队数了一遍。十二队都在。' },
      { if: 'party.raghu', speaker: '罗怙', text: '城破我看过三次。对面降旗，我是第一次看。让我多看一会儿。' },
      { if: 'party.yaze', speaker: '雅泽', text: '条令第一条是服从。他服从了他自己立的约。这一条我从入营那天背起，今天才看见它用在该用的地方。' },
      { if: 'party.kazu', speaker: '卡祖', text: '我在镣棚里的时候，以为他是不会输的那一种东西。原来他同我一样，也有站错地方的一天。' },
      { if: 'is.god', text: '高首座问你，早有这个本事，这五年为什么不一个人把事情办了。你说，那样的话明年他们还是没有盟主。他想了想，说这个道理种菜的也懂：苗得自己长。' },
    ],
    first: ['item +black_wolf_banner'],
    next: 'rw_08',
  },

  rw_08: {
    id: 'rw_08',
    title: '江心之约',
    text: [
      '午前，一条小船从北岸划了过来，船头举着白旗。船上是命令秩序的另外两位元帅。狮令的巴鲁吉六十多岁，管外交和招降，开的价从不虚高。猪令的基托坎管步卒和先锋，从来不受降。两个人在断堤的堤头下了船，身后是三万人和一座搭了一半的浮桥。',
      { speaker: '基托坎', text: '三万人还在。输的是他一个，不是三令。浮桥只是停了工，我下一道令就能接着搭。搭通了，三万人过江，输的人立的约就不算数。' },
      { if: 'flag.rw_moguwon_taken', speaker: '莫古翁', text: '我说过的话，照原样写下来。公斗是他们的规矩，我照着用了十年，一个字没有改过。我自己立的约，我也不改。' },
      { if: 'flag.rw_moguwon_slain', speaker: '巴鲁吉', text: '大元帅当着旗立的约，军议认。军议是三令了断争执的地方，它的规矩比你我都老。基托坎，你要改这份约，先同我在这里比一场。' },
      '基托坎把长柄斧拄在堤石上，没有再开口。',
      { if: 'is.god', text: '基托坎后来只多说了一件事。他听说盟主刀枪不入，他不信，要试。你让他试了一斧。他把斧刃举到眼前，看了看上面的缺口，后来在约上签字的时候，三个人里数他下笔最重。' },
      '底约是巴鲁吉当场写的，一式两份，一份写仙界的字，一份写大地精的字。三令退出仙界，以最北边乌陀波那的废墟为界，立碑。归还俘虏和被征的人，包括在木场里砍了两年树的各派弟子。仙界的事不入军议，三令此后不再南下。一季之内撤完。',
      '四年前鳝鱼田战后，狮令的传令官隔着河对侠客喊过一句话：一季之内登记、缴械。今天这个“一季”是倒过来的。',
      { if: "faction == 'vengeance'", text: '你加了一句，巴鲁吉照写了：界碑上刻两种字，仙界的字刻在上面。' },
      { speaker: '巴鲁吉', text: '我写了十四年招降的木牌。受降的文书，这是我写的第一份。字我会写工整。' },
      '底约以外还有可争的东西。法师的镣、血歌的兽人、大营里的存粮，都不在大元帅立的赌注里，要靠谈。',
    ],
    first: [
      'flag rw_won', 'world order =0', 'world gates +3', 'world folk +1', 'item +river_oath', 'codex jiangxin_oath', 'codex kenu_ike', 'xp 500',
      { if: 'flag.rw_late', then: [], else: ['date 1452年5月3日'] }, 'loc 游侠河 · 断堤的堤头',
    ],
    choices: [
      {
        text: '同两位元帅谈底约以外的条款',
        check: {
          skill: 'persuasion', dc: 16, alt: ['insight', 'history'], party: true,
          mods: [
            { if: 'flag.rw_called', n: 2, why: '赌注是当着三万人喊过的' },
            { if: 'party.yaze', n: 2, why: '雅泽清楚他们的辎重要走多少天' },
            { if: "origin == 'deserter' || is.hobgoblin", n: 2, why: '你用他们的话同他们谈' },
            { if: 'rep.command >= 2', n: 1, why: '对面把你当成可以谈的人' },
            { if: 'flag.prisoners_kept || flag.prisoners_exchanged', n: 1, why: '你善待过他们的俘虏' },
            { if: 'flag.rw_dike_clean', n: 1, why: '浮桥离搭通还早' },
            { if: 'flag.rw_head_won', n: 1, why: '亲军是你正面打垮的' },
            { if: 'flag.prisoners_killed', n: -3, why: '地牢里的事他们记得' },
          ],
        },
        ok: {
          text: '巴鲁吉听你说完，同基托坎用大地精的话商量了几句。他说，大元帅的赌注里没有这些。可是三万人要在一季之内带着辎重走完六百里，他要这一路上没有人放冷箭。为此他可以让两条。',
          effects: ['flag rw_terms2'],
          goto: 'rw_08b',
        },
        fail: {
          text: '巴鲁吉听你说完，摇了头。他说赌注里没有的东西，照理他一条也不必给。基托坎在旁边哼了一声。最后巴鲁吉还是让了一步：三万人要平平安安走完六百里，为此他可以让一条，只有一条。',
          goto: 'rw_08b',
        },
      },
    ],
  },

  rw_08b: {
    id: 'rw_08b',
    title: '添上去的字',
    text: [
      '巴鲁吉提着笔等着。你可以往约上再添{?flag.rw_terms2:两|一}条，他照写，基托坎照签。',
      { if: "faction == 'mountain'", text: '镣的事不用占你的名额。各派的山门里都有会法术的弟子，朱掌门和雍会首站到了你身后，说这一条是堡里堡外各派一起要的。巴鲁吉看了看他们，把它算在了底约里。' },
      { if: "faction == 'people'", text: '粮的事不用占你的名额。堡里四千老弱饿了两年，高首座亲自开的口。巴鲁吉说，狮令管招降，老规矩是不抢种地人的口粮，这一条算在底约里。' },
      { if: 'party.kazu', speaker: '卡祖', text: '我不替你选。我只说一件事：堤头那十二个人，脖子上的东西同我当年的一样重。' },
      { if: 'party.jivaka', speaker: '耆婆', text: '血歌的伤兵，对岸从来不治，都是抬到我这里来的。他们要是肯留下，我的伤棚往后能少收一半人。' },
    ],
    choices: [
      {
        text: '写上镣：仙界境内的寇拉希镣全数打开，矿不许碰',
        if: "faction == 'mountain'", tag: '守山', once: true,
        effects: ['flag rw_chains_off', { if: 'party.kazu', then: ['approval kazu +1'] }, { if: 'party.yaze', then: ['approval yaze +1'] }],
        result: '巴鲁吉写了。仙界境内，命令秩序带来的寇拉希镣全数打开，剑虚寺后山那座出寇拉希的矿，三令不许碰。堤头那十二名戴镣的法师当场被解开了。其中一个老人盯着自己的手腕看了很久，然后让脚边石缝里的一丛草开了花。',
      },
      {
        text: '写上镣：仙界境内的寇拉希镣全数打开，矿不许碰',
        if: `faction != 'mountain' && (${PICK_OK})`, once: true,
        effects: ['flag rw_chains_off', 'var rw_picks +1', { if: 'party.kazu', then: ['approval kazu +1'] }, { if: 'party.yaze', then: ['approval yaze +1'] }],
        result: '巴鲁吉写了。仙界境内，命令秩序带来的寇拉希镣全数打开，剑虚寺后山那座出寇拉希的矿，三令不许碰。堤头那十二名戴镣的法师当场被解开了。其中一个老人盯着自己的手腕看了很久，然后让脚边石缝里的一丛草开了花。',
      },
      {
        text: '写上血歌：愿留的兽人留在北境开田，不再为奴',
        if: `flag.rw_brovag_word && (${PICK_OK})`, once: true,
        effects: ['flag rw_orcs_free', 'var rw_picks +1', { if: 'party.jivaka', then: ['approval jivaka +1'] }],
        result: '这一条巴鲁吉写得最慢。血歌是三令的奴兵，条令里没有“愿留”这两个字。他最后写的是：血歌氏族愿留仙界北境者，自约成之日起不属三令。布罗瓦格不识字，让人念了三遍，然后在约上按了一个手印，按得比谁的字都大。',
      },
      {
        text: '写上粮：攻城大营的存粮、木料和牛车都留下',
        if: "faction == 'people'", tag: '济世', once: true,
        effects: ['flag rw_grain_terms', 'world folk +2'],
        result: '攻城大营里囤着三万人半年的粮，还有做砲架剩下的大料和六百辆牛车。照大地精撤军的规矩，带不走的辎重一律烧掉。巴鲁吉在约上写的是：一粒不烧，全数留给江流堡。堡里饿了两年的人，这个夏天吃的是命令秩序的军粮。',
      },
      {
        text: '写上粮：攻城大营的存粮、木料和牛车都留下',
        if: `faction != 'people' && (${PICK_OK})`, once: true,
        effects: ['flag rw_grain_terms', 'var rw_picks +1', 'world folk +2'],
        result: '攻城大营里囤着三万人半年的粮，还有做砲架剩下的大料和六百辆牛车。照大地精撤军的规矩，带不走的辎重一律烧掉。巴鲁吉在约上写的是：一粒不烧，全数留给江流堡。堡里饿了两年的人，这个夏天吃的是命令秩序的军粮。',
      },
      {
        text: '在两份约上签字',
        if: 'var.rw_picks >= 1',
        result: '你签了字。{?flag.rw_moguwon_taken:莫古翁的手还绑着，他让人松开一只，签完又自己把手并了回去。|}巴鲁吉签得很工整，基托坎的名字把纸划破了一道。高首座盖了首座的印，印泥是他用梯田里的红土现调的。两份约一边一份，这就是后来人说的江心之约。',
        goto: 'rw_08c',
      },
    ],
  },

  rw_08c: {
    id: 'rw_08c',
    title: '拔营',
    text: [
      '黑狼旗降下来的当天，北岸的号角吹了一遍退兵令，从营头传到营尾，用了一顿饭的时间。三万人的大营开始拔营。大地精的兵不逃，他们是照条令认输的：元帅当着旗立的约，输了就照办，他那一令的人跟着照办。',
      { if: 'flag.rw_moguwon_taken', text: '亲军缴了戟。莫古翁照约留在侠岛的静思堂，住到最后一个团过了乌陀波那才放还。静思堂是首座清修的地方。照侠客的规矩，胜了首座的人要在里面住满一个月，才算新的首座。莫古翁要是赢了公斗，本来打算照这条规矩住进去。现在他在那间屋里住了三个月，身份是人质。' },
      { if: 'flag.rw_moguwon_slain', text: '你让人照大地精的礼数把他收殓了，黑甲擦过，空刀鞘放在胸前。亲军的二百人抬着他过了浮桥。北岸的三万人分开一条路，没有人出声。' },
      '北岸的营火三天里一格一格地熄了。工兵营的统领洪根来拆她自己搭的浮桥，拆得同搭的时候一样仔细，拆下来的木板一块一块码齐了才运走。',
      { if: 'party.yaze', text: '雅泽站在断口这一侧，洪根站在那一侧。两个人隔着水说了三句话。' },
      { if: 'party.yaze', speaker: '洪根', text: '桩是你算的。' },
      { if: 'party.yaze', speaker: '雅泽', text: '是。' },
      { if: 'party.yaze', speaker: '洪根', text: '算得对。' },
      { if: 'flag.yaze_traded', text: '逃官的名册上，雅泽的名字被划掉了。她自己从浮桥上走了过来，背着工兵的图筒，过了断口才回头看了一眼。' },
      { if: 'flag.kazu_returned', text: '卡祖脖子上的镣是巴鲁吉亲手开的。老元帅开锁的时候说，条令写的是法师要上镣，约上写了名字的人不在其内。卡祖摸了摸脖子，问他这一条是哪一年加的。巴鲁吉说，今天。' },
      { if: 'flag.home_stayed', text: '木场里砍了两年树的各派弟子放回来了。{?flag.fengchun_alive:走在最前面的是柴门的大师兄冯椿，瘦得你差点没有认出来。他说他每天都在想怎样把这道堤弄塌，想了两年，原来是从水下。|走在最前面的是柴门的人，两只手上全是锯茧。}' },
      { if: 'party.jivaka', text: '撤营那三天，对岸用门板抬过来四十几个重伤的兵，耆婆都收了。巴鲁吉派人来问诊金，耆婆让他留下了两箱干净的布。' },
      { if: 'is.god', text: '拔营的大地精路过断口，都要朝堡这边看一眼。军官不许他们议论，他们就不议论，只是看。后来命令秩序的新兵营里多了一个不许讲的故事，每一个新兵都听过。' },
      '第三天傍晚，北岸最后一顶帐篷收了。江面上漂着拆下来的浮桥板，石堤的断口敞着，水从中间流过去。堡里的人上了北墙。很多人是两年里第一次直着腰站在垛口后面。',
    ],
    first: [{ if: 'flag.yaze_traded', then: ['companion +yaze'] }],
    next: 'rw_09',
  },

  rw_09: {
    id: 'rw_09',
    title: '石坪',
    art: 'ev_multi_racial_merc',
    loc: '侠岛 · 静思堂前的石坪',
    date: '1452年8月',
    text: [
      '命令秩序的最后一个团是七月末过的乌陀波那。八月，正道大会在侠岛静思堂前的石坪上重开。五年前各派就是在这里吵了一个月，没有吵出一个各派都肯听的盟主。这次来了三十九派。北边登过记的千丝庙和千蹴门把狮令发的木牌带来了，当着大家的面劈成了柴。',
      '锋爪部的孙部主是虎人，他的山门在仙界最北边，五年前第一个丢。他带着幼徒来辞行，要回去重修山门。',
      { speaker: '孙部主', text: '我输给过他们全体。今天你们也是全体了。往后界碑那一头有什么动静，锋爪部第一个敲锣。' },
      '边方的使者裴仲明也赶到了，带着边方王的贺书。',
      { if: 'flag.rw_told_bianfang', speaker: '裴仲明', text: '“不必来了”那句话，王上收到了。贺书是真心的。兵也确实出发了，走到半路听说你们赢了。“已经在路上”这句话我带了五年，第一次是真的，也第一次用不上了。' },
      { if: '!flag.rw_told_bianfang', speaker: '裴仲明', text: '王上的兵已经在路上了。这句话我带了五年，第一次是真的，也第一次用不上了。贺书是真心的。' },
      '大会定的第一件事是把盟约刻在石坪上，叫石坪盟约。盟主战时号令各派，由大会公推。各派出人编成盟军，照罗怙留下的操典操练。一派有难，各派必救。山门仍是各派自己的。落款刻的是三十九派的名字，按到会的先后排。',
      '石坪上的蒲团添了一个，上面写着柴门。{?flag.home_stayed && flag.fengchun_alive:坐在上面的是冯椿，坐得很直。|}',
      { if: "origin == 'sect'", text: '柴门的掌门常洛七十六岁，没有来。他托人带来一捆柴和一句话：柴砍得好，冬天不冷。带话的人说，掌门讲的是石堤上那一仗：你打得好，斧柯山今年能过一个安稳的冬天。' },
      { if: "origin != 'sect'", text: '柴门把你记在了名下。掌门常洛七十六岁，没有来，托人带来一捆柴，说这是给自家人过冬的。' },
      { if: "faction == 'mountain'", text: '你对大会只说了一件事：盟约的最后一条不许改。山门是各派自己的，盟主管不着，下一任也管不着。' },
      { if: "faction == 'people'", text: '你对大会只说了一件事：盟军的粮从各派的田里出，不许向山下的村子摊派。先有种田的人，才有练武的人。' },
      { if: "faction == 'vengeance'", text: '你对大会只说了一件事：石堤的断口不许修。往后每一个进江流堡的人，都得先看见它。' },
      { if: 'is.god', text: '大会要给你立像，石匠连料都选好了。你说立一块碑就够了，碑上刻石堤上战死的三百多个人的名字。掌门们照办了，然后小声商量了很久，谁去同石匠说那块料不退。' },
      '第二件事是首座的印。{?flag.seal_kept:印从四月起就在你怀里，是高首座托你保管的。今天你当众把它取出来，放在了石碾上。|高首座把那方传了一千多年的旧印放在石碾上，看着你。}大会要你自己说，这方印往后归谁。',
    ],
    first: ['level 8', 'quest q_main done', 'quest q_home done'],
    choices: [
      {
        text: '接下首座的印：盟主和首座由你一个人当',
        effects: ['flag rw_seal_taken', { if: '!item.first_seal', then: ['item +first_seal'] }],
        result: '你把印拿了起来。照老规矩，首座要胜过上一任才当得上。高首座说这一条好办，他这辈子没有打赢过任何人，算他输。石坪上笑成一片。从这天起，开会和打仗归了同一个人，三十九派没有一家说不。',
        goto: 'rw_09b',
      },
      {
        text: '把印留给高首座：你管打仗，他管开会和种菜',
        effects: ['rep sects +1', { if: 'item.first_seal', then: ['item -first_seal'] }],
        result: '你把印推回了他手边。高首座拿起来，在袖子上擦了擦，说那他得再活二十年，不然对不起这一推。往后各派吵架找他，打仗找你，两件事分得清清楚楚。',
        goto: 'rw_09b',
      },
      {
        text: '请大会定下：印和盟主往后不许落在同一个人手里',
        effects: ['rep sects +1', 'flag rw_split_law', { if: 'item.first_seal', then: ['item -first_seal'] }],
        result: '你请大会把这一条写进盟约：号令各派的人和替各派主持公道的人，往后不许是同一个。朱掌门第一个举了手。她说她当过盟主，清楚这个位子坐久了会想要什么。石匠在盟约的末尾又添了一行，印仍旧归高首座。',
        goto: 'rw_09b',
      },
    ],
  },

  rw_09b: {
    id: 'rw_09b',
    title: '各自的路',
    text: [
      '大会散了三天，石坪上的人才走完。走以前，每一派的掌门都到你面前站了一下，有的抱拳，有的只点一点头。陆真往你怀里塞了一坛酒，说她的斧子捞上来了，在下游四里的地方。朱掌门的鼻梁接歪了，她说不碍事，使枪用不着鼻子。',
      { if: 'party.liuheng', text: '柳蘅要带鳝鱼田的人回北边，赶在秋天以前放水。擂台明年重开。她的右手握着那杆带倒钩的短矛，同五年前一样稳。' },
      { if: 'party.liuheng', speaker: '柳蘅', text: '鳝鱼田有一本擂台名册，只记在擂台上赢过掌门的人。擂台重开，名册上要添第一个新名字，照规矩得是赢过我的人，可你没有上过擂台。我改了规矩：在石堤上赢过的也算。你肯不肯把名字写上去。' },
      { if: 'party.raghu', text: '罗怙把操典的抄本交给了盟军，另抄了一份给你。摩尼迦要带室利遗民回西边去，来问他走不走。' },
      { if: 'party.raghu', speaker: '罗怙', text: '我再留一年。十二队现在只会往前走一步，还不会往旁边让一步，练成了我再走。城没有破的仗，我这辈子只打过这一场，得把它教完。' },
      { if: 'party.jivaka', text: '伤棚拆了。耆婆背起藤药箱往北走，那边刚撤了营，两边留下的病人都多。' },
      { if: 'party.jivaka', speaker: '耆婆', text: '你那一仗打得快，抬下来的人比我备的担架少一半。我在战场上走了十五年，第一次有布剩下来。剩下的我带走了，北边用得上。' },
      { if: 'party.yaze', text: '雅泽留在了盟军里，管工事和军法。' },
      { if: 'party.yaze', speaker: '雅泽', text: '条令我还背得出来，每一条。我替盟军另写一份，第一条已经想好了：一人犯法，罪止一人。连坐那一条，我不写。' },
      { if: 'party.kazu && flag.rw_chains_off', text: '卡祖要去剑虚寺，看着后山那座出寇拉希的矿封上。他二十一岁，手腕上的疤还在。' },
      { if: 'party.kazu && flag.rw_chains_off', speaker: '卡祖', text: '没有人派我去。我问了自己该站在哪里，答的是那座矿的洞口。' },
      { if: 'party.kazu && !flag.rw_chains_off', text: '卡祖留在了江流寺，跟着高首座学侍弄草木的口诀。他二十一岁，手腕上的疤还在。' },
      { if: 'party.kazu && !flag.rw_chains_off', speaker: '卡祖', text: '我该做什么，这次我没有问别人。他会种菜，我会放火。烧荒和种地原来是连着的两件事。' },
      '你把那截栗木令别在了腰上。上面有十几道刀痕，是推举那一夜各派掌门每人砍的一刀，朱掌门那一道最深。',
    ],
    first: [
      { if: 'party.liuheng', then: ['quest q_liuheng done'] },
      { if: 'party.raghu', then: ['quest q_raghu done', { if: '!item.drill_manual', then: ['item +drill_manual'] }] },
      { if: 'party.jivaka', then: ['quest q_jivaka done'] },
      { if: 'party.yaze', then: ['quest q_yaze done'] },
      { if: 'party.kazu', then: ['quest q_kazu done'] },
    ],
    next: 'rw_end',
  },

  rw_end: {
    id: 'rw_end',
    title: '盟主',
    art: 'ev_feyforest',
    text: [
      '1452 年，命令秩序在江流堡下输掉了仙界之战。大元帅莫古翁在断了的石堤上败给了各派公推的盟主，三支令军一季之内退过了乌陀波那，此后没有再南下。仙界没有亡。',
      '静思堂前没有摆过登记的长案。北边那两派劈了木牌以后，没有一座山门再挂过它，没有人缴过兵器，也没有人进山打九年的游击。1461 年是寻常的一年，那年秋天各处照常收稻子，鳝鱼田的擂台上有人打了三天，为的是一头牛。',
      '各派还是各守各的山门，还是为一句话就能在大会上动手。可是锣只有一种敲法了。锣声一响，十二队人半个时辰站得齐。{?flag.rw_moguwon_taken:莫古翁被放还以后守了一辈子约，军议里有一条是他亲口定的：仙界不议。|大元帅死后，三令为那个空位子争了十一年，没有一支兵顾得上往南看。}',
      { if: "faction == 'mountain'", text: '四十多派的师承一家也没有断。盟约的最后一条换过五任盟主，一个字没有动。' },
      { if: "faction == 'people'", text: '山下种田的人没有逃过一次荒。盟军的粮一直从各派自己的田里出。' },
      { if: "faction == 'vengeance'", text: '仙界没有一个人向黑狼旗跪过。石堤的断口一直没有修，进江流堡的人第一眼看见的就是它。' },
      { if: 'flag.rw_seal_taken', text: '首座的印和盟主的令在你一个人手里放了二十年。没有人说过你一句僭越，因为两样东西你都只在该用的时候用。' },
      '你当了二十年盟主。1472 年的大会上，你把那截栗木令放回了石碾上，大会推出了下一个。{?flag.rw_scarred:你的右臂阴雨天抬不高，那是公斗留下的，柴门的孩子都摸过那道疤。|}',
      { if: "origin == 'sect'", text: '你回了斧柯山。当年被砍去打桩的栗树都补种了回去{?flag.manual_hidden:，用的是藏进后山石洞的那袋树种|}，最早的一批已经有碗口粗。山下的人还管柴门叫“那帮砍柴的”，只是说的时候会把斗笠摘下来。' },
      { if: "origin == 'sir'", text: '{?flag.r_banner:你带了半辈子的那面丝旗|室利的丝旗}挂在江流堡的水门上，同各派的旗排在一起。摩尼迦带回西边的故事里，守住仙界的盟主是个室利人。你丢过一个国，第二个没有丢。' },
      { if: "origin == 'deserter'", text: '{?flag.d_team_warned:撤军那天，你当年带的那一什人从浮桥上走过。贝南认出了你，朝你行了一个军礼，队正没有管。|}命令秩序自己的书里也写了石堤之战，写到仙界的盟主，用的是“那个大地精盟主”。' },
      { if: 'is.immortal', text: '盟主换到了第五任，你还是 1447 年的样子。每次大会你都坐在廊下，当年柴门站着作证的那个位置。新来的弟子不认得你，老掌门们路过都要停一下。' },
      '斧柯山的晒柴场上，一个孩子劈完了他的第一千斧，跑来问你：柴门的斧法只有劈、砍、削三斧，祖师却说第一千斧里藏着第四斧，到底是哪一斧。{?origin == \'sect\' && flag.rw_duel_blade:你说你在石堤上砍过一次。|你说你也没有见过，只知道石堤上最后那一下用不着招式。}他等着你往下说。你把斧子递还给他，让他接着劈。山坡上又响起了斧声。',
    ],
    ending: 'mengzhu',
  },
};
