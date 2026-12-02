// s1687《八席》/ act3.js：第三幕《华庭之夜》（1689年埃斯玛月9日至哈兰娜月，6 级进，8 级出）。
//
// 提纲（对照 BIBLE.md 11.4 和 16.2）
// a3_01   一年。飞龙心使团在华庭住了三个月，今晚受降。去焦塔听水声（tower_warned）。→ 02
// a3_02   舞会。讲清布局：银龙厅、长廊、西翼、东翼候补房、焦塔。[廷臣] 认楼梯（servant_stairs）。→ 03
// a3_03   塔空了。看守是替他溺死的。first：regent_free。→ 04
// a3_04   三扇门，只去得了一处，可以派同伴去另一处办成一半（half_gallery／half_candidates）。→ 05／06／07
// a3_05   长廊：卸门、喊话、乱兵之战 → 05b（saved_gallery）。→ 08
// a3_06   西翼：护卫逼你带路之战 → 06b 仆役楼梯（saved_envoys／envoys_lost）。→ 08
// a3_07   候补房：破门 → 07b 烧血人之战 → 07c 守着三个发作的孩子（saved_candidates）。→ 08
//         a3_04 和三扇门各有一个 [神] 选项，三处都救下（god_two_doors）。a3_01、a3_08、a3_16 的 [神] 入口通向 gd_01，a3_01 的凡人入口通向 rw_01（rw_late）。
// a3_08   摄政请降。四种进言（advised_*）。[神] 走下台阶（god_fought_regent）→ gd_01。→ 08b 国王收下。→ 09
// a3_09   天亮以后（枢纽、商店、长休）。同国王说话（camir_spoke）。→ 10
// a3_10   王军西进，第一座城堡。→ 11
// a3_11   带纹章的孩子（hid_heir／heir_listed）。→ 12
// a3_12   辅兵的命令（aux_refused／aux_obeyed，扎斯拉可能离队）→ 12b 飞龙骑手夜袭。→ 13
// a3_13   枢木林的奇械师（burnblood_culled／artificers_spared）→ 13b／13c 战斗 → 13d 收尾，短休。→ 14
// a3_14   最后一场胜仗。first：wyvernheart_fallen。→ 14b 火边同摄政说话。→ 15
// a3_15   八个人。托付草稿和剑。joined_eight／held_perimeter。→ 16
// a3_16   围杀。进圈子的打一场撑住的仗，守圈外的三次检定。带出一句遗言（words_*）。→ 17
// a3_17   五个。first：regent_dead、five_dead、tryan_dead、camir_trust。→ 18
// a3_18   回程。level 8。→ f_01
//
// 本文件自设自读的标记：a3_door、a3_calm、a3_trampled、a3_late、a3_beaten、a3_fred_saved、a3_terms_spoken、
// a3_watch、a3_camp_burned、a3_saw_ring、a3_woke_late。

const HORN_SPECIAL = {
  id: 'horn', name: '吹响栏边驯兽的号角', desc: '吹对了调子，烧血人会趴下两轮',
  check: { skill: 'investigation', dc: 13, mods: [
    { if: "is.gnome || class == 'artificer'", n: 8, why: '领头的奇械师把吹法告诉了你' },
    { if: 'party.tilda', n: 1, why: '蒂尔达看得懂号角上的刻度' },
  ] },
  success: { text: '号角上刻着三道指位。你照着从低到高吹了一遍，烧血人一头接一头贴着地趴了下去，喉咙里呜呜地响。', applyAll: { cond: 'prone', turns: 2 } },
  fail: { text: '你吹出来的调子不对。最近的那一头转过头来，朝你扑了一下。', selfDmg: '1d6', type: 'piercing' },
};

const VOLLEY_SPECIAL = {
  id: 'volley', name: '等飞龙俯冲的那一下齐射', desc: '飞龙压低时肚腹朝着枪口，命中则所有敌人受伤',
  check: { skill: 'perception', dc: 14, mods: [
    { if: 'flag.a3_watch', n: 2, why: '你亲手布置过夜哨' },
    { if: 'is.soldier', n: 1, why: '你喊过齐射的口令' },
    { if: 'party.zathra', n: 1, why: '扎斯拉的火兵听得懂你的手势' },
  ] },
  success: { text: '你等到它收拢翅膀往下压，才喊了放。一排铅弹全打进了它的肚腹，它带着骑手砸在拴马桩上，把后面的龙骑兵也扫倒了。', dmgAll: '3d8', type: 'piercing' },
  fail: { text: '你喊早了，齐射从它的肚皮下面穿了过去。它的尾刺扫过你身边，把你带倒在地。', selfDmg: '1d8', type: 'piercing' },
};

const STAMPEDE_SPECIAL = {
  id: 'horses', name: '砍断拴马的长绳，放惊马冲阵', desc: '让冲进营地的人站不住脚',
  check: { skill: 'animal', dc: 13, alt: ['athletics'] },
  success: { text: '三十多匹惊马顺着营道冲了出去，把下了马的龙骑兵撞得东倒西歪。', applyAll: { cond: 'prone', turns: 1 } },
  fail: { text: '绳子断了，马朝另一头跑了，有一匹的蹄子蹬在你腿上。', selfDmg: '1d6', type: 'bludgeoning' },
};

const NIGHT_RAID = {
  title: '夜袭',
  intro: '飞龙从河面上压着水飞过来，营地边缘的帐篷一顶接一顶着了火。',
  allies: [{ id: 'ungulan_aux', n: 2 }],
  specials: [VOLLEY_SPECIAL, STAMPEDE_SPECIAL],
  win: { effects: ['xp 350', 'rest short'], goto: 'a3_13' },
  lose: { effects: ['hp =1', 'flag a3_camp_burned', 'rest short'], goto: 'a3_13' },
};

const LAST_WORDS_MODS = [
  { if: 'is.caster', n: 2, why: '你自己也张得开一面盾' },
  { if: "origin == 'wand'", n: 1, why: '你同席主们一起练过掷石' },
  { if: 'flag.linked_once', n: 1, why: '你接过连心，知道他们下一步往哪里站' },
];
const LAST_WORDS_FAIL = { text: '你慢了半步。那一击擦着你过去，把你掀翻在卵石上。', selfDmg: '2d8', type: 'force' };

export const SCENES = {
  a3_01: {
    id: 'a3_01',
    title: '一年',
    chapter: '第三幕 · 华庭之夜',
    loc: '卡斯托纳斯 · 王宫',
    date: '1689年埃斯玛月9日',
    text: [
      '又过了一个冬天。1689年埃斯玛月初九，卡斯托纳斯城的雪刚化，王宫的屋檐整天滴水。东坎诺是坎诺大陆东部打了几十年仗的旧地，如今除了白墙以西的飞龙心王国，都已经归在国王卡米尔的名下。{?world.unity >= 8:各地的税和兵都照数送到了王都。|有几处只是换了一面旗，税和兵都要派人去催。}',
      '飞龙心也快了。去年冬天，那里的贵族杀了十五岁的少年国王里奥内，对外说是坠马，随后派卡拉斯伯爵带着使团来献国。使团在华庭住了三个月。华庭是翻修过的旧皇宫，也指住在里面的整个朝廷。今晚有舞会，国王要在舞会上正式受降。',
      '里奥内的舅舅还关在王宫北角的焦塔里。他是飞龙心的摄政，全坎诺最强的战斗法师，去年年初在雨雪里被国王擒住，到今天整整十三个月。{?flag.lied_to_regent:上次送饭时你瞒住了他外甥的死讯。三天前有个看守喝多了，在塔下说漏了嘴。|外甥的死讯他已经知道了。这一冬他很安静，送上去的饭都吃完。}',
      '今晚出席的还有王家巫师的八位席主。王家巫师是努尔塞斯提尔的法师团，一共八个席位，各掌一个学派，席主都是洪裔，也就是在雨天熬过了“溺亡”那场怪病的法师。秘银胸甲是他们的标志。',
      { if: 'flag.tryan_seated', text: '特里安去年冬天补上了第五席，是八个人里最年轻的。今晚他要第一次穿着秘银胸甲出席。' },
      { if: 'flag.cibilla_seated', text: '第五席去年给了女伯爵茜比拉。她的秘银胸甲是新打的，比别的席主的都亮，今晚她要穿着它进正殿。' },
      '离舞会还有两个时辰。',
    ],
    first: ['quest q_main stage 5'],
    choices: [
      {
        text: '去焦塔下看一眼今晚的岗，听听滴水声',
        once: true,
        check: { skill: 'perception', dc: 13, mods: [
          { if: 'flag.prison_surveyed', n: 2, why: '你帮阿莉亚量过这座塔' },
          { if: "origin == 'wand' && is.caster", n: 1, why: '洪裔对水声格外留心' },
        ] },
        ok: {
          text: '塔下的岗一个不少。你在蓄水池的泄水口旁边站了一会儿。牢房头顶常年滴水，这是第六席阿莉亚设计的，为的是让里面那个洪裔时时处在溺亡的边缘，把力气花在不让自己淹死上。今天的水声比你记得的密，好像下面已经没有人在挡它。你报给了阿莉亚，她换下了连值三夜的那一班岗，自己上了塔。',
          effects: ['flag tower_warned', 'rep wizards +1'],
        },
        fail: {
          text: '塔下的岗一个不少，口令也对。你在蓄水池的泄水口旁边站了一会儿，只听见滴水，听不出什么。带岗的军士嫌你碍事，说席主阁下的塔轮不到外人来查，这话当晚就传到了阿莉亚那里。',
          effects: ['rep wizards -1'],
        },
      },
      {
        text: '去营房找维林迪尔，问约章的进展',
        once: true,
        effects: ['xp 40'],
        result: '第八席维林迪尔是个精灵，国王在西边打仗时的副手。他在营房里改他的《法师约章》，那是他写了两年的草稿，要给法师立四条成文的规矩。{?var.clauses >= 1:他说已经有人肯在上面署名，等飞龙心的事了结，他就把它递到御前。|他说眼下还没有一条找得到肯署名的人，可他不打算再等，飞龙心的事一了结就递上去。}他问你今晚去不去舞会，又说他自己得去，第八席的椅子空着不好看。',
      },
      {
        text: '去找特里安，陪他等到开场',
        if: 'party.tryan',
        once: true,
        effects: ['approval tryan +1'],
        result: '{?flag.tryan_seated:特里安在房里对着镜子系胸甲的搭扣，系了几次都是歪的。他说胸甲比他想的轻，轻得让人不放心。|特里安在替师父弗雷德里克擦剑。他说今晚他站在候补那一排，用不着开口，这样很好。}他又问你，今晚受降的时候，塔里那个人听不听得见乐声。你说隔着御苑，听得见。他点了点头，没有再擦下去。',
      },
      {
        text: '去地图室见国王：今晚不许受这个降，先审弑君的人',
        req: "is.god || (world.consent >= 6 && (flag.anc_ally + flag.anc_parliament + flag.blade_compact + flag.ungul_writ + flag.marr_pact + flag.church_circle + flag.church_courts) >= 2 && (var.clauses >= 2 || flag.rw_printed))",
        reqText: '需要三样：民心达到 6。五处使命里至少两处是订约并进来的（盟约、留议会、称臣留剑、国王的字据、互不侵犯、教会自立或公断庭）。约章至少两条有人署名，或者草稿已经印发出去',
        effects: ['flag rw_late'],
        result: '你没有换礼服。地图室里，国王正让长者郡念今晚的座次。你把约章放在座次表上面，说今晚这个降不能受：使团在华庭住了三个月，杀那个孩子的人就在西翼二楼，先审他们。长者郡收起了座次表。国王让他出去，把门带上。',
        goto: 'rw_01',
      },
      {
        text: '上焦塔去：赶在今晚受降以前了结摄政的事',
        if: 'is.god',
        tag: '神',
        effects: ['flag god_revealed'],
        result: '你没有换礼服。塔下的岗看见是你，自己让开了。',
        goto: 'gd_01',
      },
      {
        text: '换上礼服，去银龙厅赴舞会',
        goto: 'a3_02',
      },
    ],
  },

  a3_02: {
    id: 'a3_02',
    title: '舞会',
    art: 'ev_diverse_court',
    loc: '华庭 · 银龙厅',
    text: [
      '银龙厅是王宫的正殿，加冕和推举都在这里。今晚厅里点了上千支蜡烛，乐师在廊台上奏着弗恩人的舞曲。飞龙心人的祖上来自帝国境内的弗恩公国，这支曲子是特意为使团挑的。国王卡米尔站在王座的台阶下同人说话，没有穿秘银胸甲。',
      '你把今晚的地方在心里过了一遍。银龙厅在正中。厅的北面连着长廊，长廊的另一头通御苑。今晚长廊里挤着三百来个仆役、乐师和进不了正殿的小贵族，两头的门都是朝里开的。焦塔在御苑的北角，离长廊那一头不到两百步。',
      '西翼是廷臣寓所，二楼住着飞龙心的使团。东翼是候补房，洪裔济院送来的二十三个孩子在里面等着引见。他们都是熬过了溺亡的小法师，照规矩，引见以前门要从外面闩上。',
      { if: 'party.edith', text: '伊迪丝没有进正殿。她站在长廊口，看守在那里的王军第二团怎样换岗。' },
      { if: 'party.tilda', text: '蒂尔达在东翼，替候补房的孩子们登记名字和年纪。' },
      { if: 'party.zathra', text: '扎斯拉穿着林墙辅兵的军礼服站在柱子旁边。没有人请一个兽人跳舞，他也不在意，他在看各家贵族带了多少护卫。' },
      { if: 'party.tryan', text: '特里安{?flag.tryan_seated:站在席主那一排的末尾，两只手不知道往哪里放|站在候补那一排}，眼睛一直看着御苑的方向。' },
    ],
    choices: [
      {
        text: '在厅里周旋，听清各家对受降的口风',
        once: true,
        check: { skill: 'insight', dc: 12, alt: ['performance'], mods: [
          { if: "origin == 'court'", n: 2, why: '这是你的本行' },
          { if: 'item.court_mask >= 1', n: 1, why: '你带着华庭的假面' },
        ] },
        ok: {
          text: '你跳了两支舞，换了三批人说话。贵族们对受降都很满意：不费一兵，白墙以西就归了华庭。只有一件事没有人肯提，就是那个少年国王是怎么死的。散开以前，有两位伯爵夫人托人来问你明天有没有空。',
          effects: ['rep nobles +1'],
        },
        fail: {
          text: '你跳了两支舞，踩错了一个拍子，又在不该笑的地方笑了。同你说话的人客气地换了话题，转身以后同旁人交换了一个眼色。你什么也没有听到。',
          effects: ['rep nobles -1'],
        },
      },
      {
        text: '去侧门后面，看仆役走的窄楼梯通不通',
        if: "origin == 'court'", tag: '廷臣',
        once: true,
        effects: ['flag servant_stairs'],
        result: '正殿的侧门后面有一道窄楼梯，是仆役端菜走的。往上通西翼的二楼，往下通酒窖和冰窖，再从冰窖通到宫墙外面。今晚楼梯上堆着空酒桶，你让人挪开了。住在楼上的客人多半一辈子没有走过这条路。',
      },
      {
        text: '同女伯爵茜比拉说话',
        once: true,
        effects: ['xp 30'],
        result: '茜比拉是华庭里天分最高的贵族法师。{?flag.cibilla_seated:她穿着新打的秘银胸甲，裙摆是照着胸甲的颜色配的。|第五席没有给她，今晚她照样穿得最讲究。}她说飞龙心的洪裔贵族比努尔塞斯提尔的多，归降以后华庭里会多出几十个会法术的世家。她认为这是好事，掌舵的人多了，船才稳。{?flag.m_demanded_tribunal:她没有忘记你告过她弟弟，话说得很客气，酒杯始终没有同你碰。|}',
      },
      {
        text: '同长者郡总管说话',
        once: true,
        effects: ['xp 30'],
        result: '宫务总管站在侧门旁边，手里是今晚的座次单。他出身长者郡，本名也叫弗雷德里克，同第四席的席主重名，宫里人就只拿地名叫他“长者郡”，免得把两个人弄混。他说受降的仪程是他一步一步排出来的：伯爵先行礼，国王后还礼，中间隔开的那几步就是两国的分寸。他还说今晚的岗比平日少，抽去的人在厨房帮忙。这是他的主意，客人多，菜不能凉。',
      },
      {
        text: '同卡拉斯伯爵说话',
        once: true,
        effects: ['xp 30'],
        result: '卡拉斯伯爵是飞龙心贵族的首领，使团是他带来的。他刚从西翼下来，领口还没有整好，心情很好。他说开春路干了就能回家，回去以后飞龙心的事照常由贵族会议来管，只是多挂一面旗。你提到里奥内，他叹了一声，说那孩子骑术一向不好。{?flag.wyv_pact_written:他压低声音提醒你，前年那张密约上有你的画押，大家是一条船上的人。|}',
      },
      {
        text: '厅里太闷，去御苑透一口气',
        goto: 'a3_03',
      },
    ],
  },

  a3_03: {
    id: 'a3_03',
    title: '塔空了',
    loc: '华庭 · 御苑',
    text: [
      '御苑里比厅里冷。喷泉旁边倒着一个人，是焦塔的看守。他仰面躺着，嘴里一股一股往外涌水，身上的军服却是干的。往前二十步又是一个，也是这样。',
      '这是溺亡。洪裔在雨天发作的那种病，肺里凭空灌满水，全凭自己熬。可这些看守没有一个是洪裔，今晚也没有下雨。塔里那个人停下了他挡了十三个月的事，让自己的肺灌满，再把这份溺亡推给了塔上塔下所有的人。',
      { if: 'flag.tower_warned', text: '焦塔的门开着。第六席阿莉亚倒在门口，她是造这座牢的人。今晚她听了你的话，亲自换过岗，死的是六个，她自己还能撑着墙坐起来。' },
      { if: '!flag.tower_warned && flag.cell_dry', text: '焦塔的门开着。当初为了守干牢多派的那一队岗也在里面，一共十四个，没有一个活的。第六席阿莉亚倒在门口，她是造这座牢的人，还有气。' },
      { if: '!flag.tower_warned && !flag.cell_dry', text: '焦塔的门开着，值夜的八个人全是这样死的。第六席阿莉亚倒在门口，她是造这座牢的人，还有气。' },
      '再往前，一个人正穿过御苑朝王宫走。瘦，头发全白了，走得不快，也不回头。',
      { if: 'party.tryan', speaker: '特里安', text: '他不再管自己淹不淹了。从前他要分出大半力气挡着那些水，所以塔关得住他。现在谁也拦不住他。' },
    ],
    first: ['flag regent_free'],
    choices: [
      {
        text: '跪下来，抢救还有气的那个看守',
        check: { skill: 'medicine', dc: 13, party: true },
        ok: {
          text: '你把他翻过来，压出了肺里的水。他咳了很久，抓着你的袖子说，那个人下塔的时候在他面前停了一步，说了一句对不住。说完这句他昏了过去，胸口还在动。',
          effects: ['xp 60', 'rep folk +1'], goto: 'a3_04',
        },
        fail: {
          text: '你压他的胸口，水越涌越多。你俯身的时候，自己的喉咙里也泛起了一股水腥。他在你手里断了气，眼睛还睁着。你的袖子和膝盖都湿透了。',
          effects: ['hp -4'], goto: 'a3_04',
        },
      },
      {
        text: '照入列礼的办法，替他把水一口一口压回去',
        if: "origin == 'wand' && is.caster", tag: '候补',
        effects: ['xp 60', 'rep folk +1', 'hp -4'],
        result: '你把手按在他的胸口，把心神沉了下去，像守夜的人对溺水的洪裔做的那样。水是别人的，冷得不讲道理，有一部分顺着你的手上来了。他咳出了最后一口，活了。他说那个人下塔的时候在他面前停了一步，说了一句对不住。',
        goto: 'a3_04',
      },
      {
        text: '去扶阿莉亚，问她塔里出了什么事',
        effects: ['rep wizards +1'],
        result: '阿莉亚的嘴唇是青的。她的预言术看的是东西的来历，焦塔的牢就是借了塔身对龙火的记性造的。她说摄政把自己的溺亡灌进了她的塔，塔上塔下的人就是这样淹死的。那座塔原本只记得龙火，从今晚起连这场溺亡也记住了，再拿它关他已经没有用。她推开你的手，让你别管她，去追。',
        goto: 'a3_04',
      },
    ],
  },

  a3_04: {
    id: 'a3_04',
    title: '三扇门',
    loc: '华庭 · 长廊口',
    text: [
      '你追到长廊口，前面已经起了火。摄政要去西翼找飞龙心的使团，杀他外甥的人今晚都住在那里。他走的是一条直线：穿过长廊，再穿过银龙厅的侧门。挡在这条线上的人，没有一个能活。',
      '{?is.god:换了别人，只来得及去一个地方。|你只来得及去一个地方。}长廊里的三百多人正堵在他要走的路上，两头的门朝里开，人全挤在门口，谁也拉不开。西翼的使者是弑君的人，可他们也是飞龙心归降的凭据，他们一死，这场受降就没有了对面。',
      '东翼的候补房不在他的路上。可是长廊那头的火已经烧了过去，二十三个孩子的门还从外面闩着。',
      '国王的徒弟埃蕾洛娜提着裙摆从你身边跑过去。她向来替国王办他不便开口的事。她没有停，只丢下两个字：西翼。',
      { if: 'party.edith', speaker: '伊迪丝', text: '去长廊。那里人最多，守门的兵又同他们的法师军官结着连心契，心神是连在一起的，军官一死他们就会乱。三百个人，没有人替他们开门。' },
      { if: 'party.tilda', speaker: '蒂尔达', text: '候补房的名单是我刚抄的。二十三个，最小的七岁。门闩在外面，他们自己出不来。' },
      { if: 'party.zathra', speaker: '扎斯拉', text: '使者杀了自己的国王，不值得你替他们跑这一趟。别的两处，你去哪里我跟到哪里。' },
      { if: 'is.god', text: '三处相隔不过几百步。旁人只来得及跑一处，你走得比火快，三扇门你今晚都赶得上。' },
    ],
    choices: [
      {
        text: '三处都去：先卸长廊的门，再开候补房，最后去西翼',
        if: 'is.god',
        tag: '神',
        effects: [
          'flag god_revealed', 'flag god_two_doors', 'flag saved_gallery', 'flag saved_candidates', 'flag saved_envoys',
          'world consent +2', 'rep folk +2', 'rep wizards +2', 'rep royal +1',
          { if: 'party.edith', then: ['approval edith +1'] }, { if: 'party.tilda', then: ['approval tilda +1'] },
        ],
        result: [
          '长廊的门朝里开，三百多人压在门板上，外面的四个卫兵拉了半天，只拉断了一只铜环。你让他们退开，抓住门框往外一带，两扇橡木门连着半堵墙的灰泥一起落在了御苑的草地上。挤在最前面的人摔出来，爬起身回头看那个门洞，后面的人推着他们往外走。',
          '东翼的火已经烧到候补房的门框。你抽掉门闩，火朝你这边扑了一下就低了下去。二十三个孩子挨着墙站成一排，最小的那个攥着你的袖子不放，你抱着他数完了人数，一个不少。赶来的嬷嬷接过孩子，张着嘴看那截还在冒烟的门闩，它在你手里是凉的。',
          '西翼二楼，卡拉斯伯爵的家臣拔了剑守在楼梯口，说谁也别想把伯爵交出去。走廊尽头的墙这时变红了，摄政走的是直线。家臣回头看了一眼，把剑扔了。你一手提起伯爵的后领，把十几个使者赶下仆役的楼梯，锁进了地下的冰窖。钥匙你交给了埃蕾洛娜。她跑到西翼时比你晚了一步，喘着气接过钥匙，把空了的二楼从头看到尾。她说使团一个不少，受降的凭据保住了，这些人明天她亲自来审。',
          '摄政穿过西翼的时候，二楼一个人也没有。他把每一间房都看了一遍，然后转身朝银龙厅去了。',
        ],
        goto: 'a3_08',
      },
      {
        text: '去长廊：替堵在门口的三百人开门',
        effects: [{ if: 'party.edith', then: ['approval edith +1'] }],
        goto: 'a3_05',
      },
      {
        text: '去长廊，让蒂尔达带人去拉开候补房的门闩',
        if: 'party.tilda',
        effects: ['flag half_candidates', 'approval tilda +1', { if: 'party.edith', then: ['approval edith +1'] }],
        result: '蒂尔达把名单塞进怀里，叫上两个端盘子的仆役往东翼跑。她腿短，跑得不快。',
        goto: 'a3_05',
      },
      {
        text: '去长廊，让特里安去拉开候补房的门闩',
        if: 'party.tryan && !party.tilda',
        effects: ['flag half_candidates', 'approval tryan +1', { if: 'party.edith', then: ['approval edith +1'] }],
        result: '特里安看了一眼那个白头发的背影，转身往东翼跑了。他在济院长大，知道那扇门里面是什么样子。',
        goto: 'a3_05',
      },
      {
        text: '去西翼：把飞龙心的使者带出去',
        effects: ['rep royal +1', { if: 'party.zathra', then: ['approval zathra -1'] }],
        goto: 'a3_06',
      },
      {
        text: '去西翼，让同伴带人去长廊卸门',
        if: 'partysize >= 2',
        effects: ['flag half_gallery', 'rep royal +1', { if: 'party.zathra', then: ['approval zathra -1'] }],
        result: '你的同伴带着几个还站得住的卫兵朝长廊去了。你跟着埃蕾洛娜的方向跑。',
        goto: 'a3_06',
      },
      {
        text: '去候补房：把闩在屋里的孩子放出来',
        effects: [{ if: 'party.tilda', then: ['approval tilda +1'] }],
        goto: 'a3_07',
      },
      {
        text: '去候补房，让伊迪丝带人去长廊卸门',
        if: 'party.edith',
        effects: ['flag half_gallery', { if: 'party.tilda', then: ['approval tilda +1'] }],
        result: '伊迪丝点了一下头，从倒在地上的卫兵手里拿过一支步枪，朝长廊去了。她边走边喊，让还站得住的人跟着她。',
        goto: 'a3_07',
      },
      {
        text: '去候补房，让扎斯拉带人去长廊卸门',
        if: 'party.zathra && !party.edith',
        effects: ['flag half_gallery', 'approval zathra +1', { if: 'party.tilda', then: ['approval tilda +1'] }],
        result: '扎斯拉解下军礼服的披肩扔在地上，朝长廊去了。门口的卫兵看见一个兽人冲过来，先让开了路。',
        goto: 'a3_07',
      },
    ],
  },

  a3_05: {
    id: 'a3_05',
    title: '长廊',
    loc: '华庭 · 长廊',
    text: [
      '长廊里的灯倒了一半，挂毯烧了起来。三百多人挤在通银龙厅的那扇门前。门朝里开，前面的人被后面的人压在门板上，拉不动。有人已经倒在地上，后面的人踩着他们往前涌。',
      '守这道门的是王军第二团的一个排。王军的兵都同自己的法师军官结着连心契：军官夜里走过他们的梦，上了阵用心念传令，全队进退如一人。这个排的军官刚才挡在了摄政的路上。他死前那一瞬的恐惧还留在契里，如今全排的人见谁刺谁，自己挨了打也不知道疼。',
      '摄政已经进了长廊的另一头。他贴着墙走，离人群还有几十步。',
      { if: 'party.edith', speaker: '伊迪丝', text: '第二团三营的。西门操演的时候我见过这个排，有几个人的名字我还记得。先让人散开，别往一处挤。那几个兵交给我来喊。' },
    ],
    choices: [
      {
        text: '把那扇朝里开的门从合页上卸下来',
        once: true,
        check: { skill: 'athletics', dc: 14, party: true, mods: [
          { if: 'flag.servant_stairs', n: 2, why: '你认得旁边仆役走的小门' },
        ] },
        ok: {
          text: '你同两个仆役用铁烛台撬断了下面的合页，门板朝外倒了下去。{?flag.servant_stairs:你又喊开了旁边仆役走的那道小门。|}压在最前面的人跌进了银龙厅，后面的人跟着涌了出去。',
          effects: ['flag a3_door', 'xp 60'],
        },
        fail: {
          text: '合页是铁铸的。你撬弯了一只烛台，门只歪开一道一人宽的缝。人一个一个往外挤，挤得很慢，有人的手肘撞在你的肋骨上。',
          effects: ['hp -5'],
        },
      },
      {
        text: '站上条案喊话：分两路走，别往一处挤',
        once: true,
        check: { skill: 'persuasion', dc: 13, alt: ['intimidation'], mods: [
          { if: 'is.soldier', n: 1, why: '你喊过队列' },
          { if: "origin == 'court'", n: 1, why: '仆役们认得你的脸' },
        ] },
        ok: {
          text: '你站上一张条案，一遍一遍喊同一句话：左边的走御苑，右边的等门。喊到后来嗓子哑了，人群从中间分开了。一个乐师抱着琴站在原地发抖，被旁边的人拉走了。',
          effects: ['flag a3_calm', 'xp 60'],
        },
        fail: {
          text: '你的声音被哭喊盖了过去。人群往门口又压了一步，把你从条案上撞了下来，有人从你的手上踩了过去。',
          effects: ['hp -4'],
        },
      },
      {
        text: '迎上那一排端着刺刀的乱兵',
        combat: {
          title: '长廊',
          intro: '那一排兵转过身来，刺刀是平端的。他们看着你，眼睛里认不出任何人。',
          enemies: [{ id: 'panicked_guard', n: 3 }],
          specials: [
            {
              id: 'cut', name: '找出还连着的那根线，把它掐断', desc: '连心契一断，这一排兵就会醒过来',
              check: { skill: 'arcana', dc: 14, mods: [
                { if: 'is.caster', n: 2, why: '你摸得到法术的线头' },
                { if: "origin == 'wand'", n: 2, why: '你同人结过连心契' },
              ] },
              success: { text: '线的那一头系在一个死人身上，还在往这边送他临死前的恐惧。你把它掐断了。三个兵同时松了手，枪掉在地上，有一个蹲下去哭了起来。', end: 'win' },
              fail: { text: '你摸到了那根线，那一头的恐惧顺着它涌了过来。你的手抖得握不住东西，膝盖也软了一下。', selfDmg: '1d6', type: 'force' },
            },
            {
              id: 'names', name: '照番号一个一个喊他们报数', desc: '让他们想起自己是谁，成功即停手',
              check: { skill: 'persuasion', dc: 13, mods: [
                { if: 'party.edith', n: 2, why: '伊迪丝记得这个排的名字' },
                { if: 'flag.a3_calm', n: 1, why: '人群已经散开了' },
                { if: 'is.soldier', n: 1, why: '你带过兵' },
              ] },
              success: { text: '第二团三营，报数。这句话喊到第三遍，有人答了一声到。刺刀一支接一支垂了下去。最年轻的那个兵看着自己枪尖上的血，问这是谁的。', end: 'win' },
              fail: { text: '他们听见了，可是那个死人的恐惧压过了你的声音。最近的一个朝你刺了过来。', selfDmg: '1d8', type: 'piercing' },
            },
          ],
          win: { effects: ['xp 300'], goto: 'a3_05b' },
          lose: { effects: ['hp =1', 'flag a3_trampled'], goto: 'a3_05b' },
        },
      },
    ],
  },

  a3_05b: {
    id: 'a3_05b',
    title: '他走了过去',
    text: [
      { if: '!flag.a3_trampled', text: '兵放下了枪，门口的人散开了。{?flag.a3_door:倒下的门板上全是鞋印。|}长廊里的人从两头往外走，有抬着的，有扶着的，也有自己爬的。地上留下来的人不到三十个。' },
      { if: 'flag.a3_trampled', text: '你倒下以后，人群从你身上踩了过去。等你撑着墙站起来，乱兵已经被后来的卫队缴了枪，长廊里只剩走不动的人和不会再动的人。逃出去的不到一半。' },
      '摄政从你身后三十步的地方走了过去。他贴着墙，绕开了地上的人，没有回头，也没有加快步子。长廊尽头的侧门在他面前开了，又在他身后合上。',
      { if: 'party.edith', speaker: '伊迪丝', text: '那个排的军官才二十出头，他就躺在那边的墙根下。他一个人的恐惧，差一点要了三百个人的命。这件事我会一字不改写进给议会的报告。' },
    ],
    choices: [
      {
        text: '把伤者交给仆役，立刻赶往银龙厅',
        effects: ['flag saved_gallery', 'world consent +1', { if: 'flag.a3_trampled', then: ['rep folk +1'], else: ['rep folk +2'] }],
        result: '你点了四个还站得稳的仆役，让他们拆门板当担架。然后你朝那扇侧门跑了过去。',
        goto: 'a3_08',
      },
      {
        text: '留下指挥抬人，等伤者都出了长廊再走',
        effects: ['flag saved_gallery', 'flag a3_late', 'world consent +1', 'rep folk +2', { if: 'party.edith', then: ['approval edith +1'] }],
        result: '你守着门口，看着最后一个伤者被抬出去，又让人把火踩灭了。被压在最下面的是膳房的一个帮工，十四岁，还活着。等你赶到银龙厅，里面的话已经说了一半。',
        goto: 'a3_08',
      },
      {
        text: '再赶去另外两处：开候补房的门闩，把使团带出西翼',
        if: 'is.god && !flag.god_two_doors', tag: '神',
        effects: ['flag god_revealed', 'flag god_two_doors', 'flag saved_gallery', 'flag saved_candidates', 'flag saved_envoys', 'world consent +2', 'rep folk +2', 'rep wizards +2', 'rep royal +1', { if: 'party.edith', then: ['approval edith +1'] }],
        result: [
          '长廊这一处已经用不着你。摄政走的是直线，要穿过银龙厅才到西翼，你绕东翼过去也比他先到。',
          '你到东翼的时候，火刚烧到候补房的门框。你抽掉门闩，火朝你扑了一下就低了下去。二十三个孩子挨着墙站成一排，你数完了人数，把最小的那个递给赶来的奥琪嬷嬷。她管着济院，带了三十年孩子，这时张着嘴看你手里那截还在冒烟的门闩。',
          '西翼二楼，卡拉斯伯爵的家臣拔了剑守在楼梯口，说谁也别想把伯爵交出去。走廊尽头的墙这时变红了。家臣回头看了一眼，把剑扔了。你一手提起伯爵的后领，把十几个使者赶下仆役的楼梯，锁进了地下的冰窖。摄政走上二楼的时候，那里一个人也没有。',
        ],
        goto: 'a3_08',
      },
    ],
  },

  a3_06: {
    id: 'a3_06',
    title: '西翼',
    loc: '华庭 · 廷臣寓所二楼',
    text: [
      '西翼的廷臣寓所里已经听得见长廊那边的喊声。飞龙心的使团住在二楼，十几个人，带着书记和护卫。他们从窗口看见了御苑里的尸首，都清楚是谁出来了。',
      '卡拉斯伯爵站在楼梯口，礼服只穿上一只袖子。他是使团的首领，也是策划弑君的人。两个龙骑兵和一个佩细剑的家臣把你堵在墙边，刀尖抵着你的胸口，要你带他们出宫。正门走不得，摄政正从那个方向来。',
      { if: 'flag.wyv_pact_written', speaker: '卡拉斯伯爵', text: '前年那张密约上有你的画押。我要是死在这里，它的抄本会送到安卡迪亚的军官议会去。你救我，也是救你自己。' },
      '他们怕得厉害，怕到不肯先听你把话说完。',
    ],
    choices: [
      {
        text: '报出侧门后面那道仆役楼梯，让伯爵自己掂量',
        if: 'flag.servant_stairs', tag: '廷臣',
        effects: ['xp 150'],
        result: '你没有动，只把那道楼梯说了一遍：侧门后面，往下是酒窖，再往下是冰窖，冰窖的小门开在宫墙外面，今晚你刚让人清过。伯爵在华庭住了三个月，从来不知道有这条路。他抬了抬手，三把刀都放了下去。',
        goto: 'a3_06b',
      },
      {
        text: '拨开抵在胸口的刀：要活命就听我的',
        combat: {
          title: '西翼的楼梯口',
          intro: '家臣的细剑先刺了过来。伯爵退到了龙骑兵身后，嘴里喊着留活口。',
          enemies: [{ id: 'wyv_dragoon', n: 2 }, { id: 'noble_duellist', name: '伯爵的家臣' }],
          specials: [
            {
              id: 'way', name: '喊明白：只有你认得出去的路', desc: '他们杀了你就出不了宫，听进去了就会停手',
              check: { skill: 'persuasion', dc: 13, mods: [
                { if: 'flag.servant_stairs', n: 2, why: '你说得出那道楼梯在哪里' },
                { if: "origin == 'court'", n: 1, why: '你在这座宫里住了多年' },
              ] },
              success: { text: '你报出了三条路：正门，他正从那里来。御苑，全是尸首。还有一条在侧门后面，只有你认得。伯爵喊了一声住手，三把刀停在半空。', end: 'win' },
              fail: { text: '没有人听。一个龙骑兵用枪托砸在你的肩膀上。', selfDmg: '1d6', type: 'bludgeoning' },
            },
            {
              id: 'lamp', name: '踢翻楼梯口的灯架', desc: '灯油泼在楼梯上，站在上面的人会滑倒',
              check: { skill: 'acrobatics', dc: 12, alt: ['athletics'] },
              success: { text: '灯架倒在楼梯口，灯油顺着台阶淌了下去。三个人脚下一滑，摔成了一堆。', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '灯架只晃了一下，热油溅在你的手背上。', selfDmg: '1d4', type: 'fire' },
            },
          ],
          win: { effects: ['xp 300'], goto: 'a3_06b' },
          lose: { effects: ['hp =1', 'flag a3_beaten'], goto: 'a3_06b' },
        },
      },
    ],
  },

  a3_06b: {
    id: 'a3_06b',
    title: '仆役的楼梯',
    text: [
      '{?flag.a3_beaten:他们把你打倒了，又把你拖了起来，因为除了你没有人认得路。|刀都收了回去。}使团的人挤在走廊里，十几双眼睛看着你。',
      '出去的路只有一条：正殿侧门后面那道仆役走的窄楼梯，下到酒窖，再从冰窖出宫墙。楼梯很陡，没有灯。楼下已经有了脚步声，是摄政，走得很慢，一步一步往上来。',
      '伯爵抓着你的袖子，说只要出了这座宫，飞龙心三成的岁入都是你的。他身后的两个书记抱着文书匣子，是使团里年纪最小的人，都不满二十岁。',
    ],
    choices: [
      {
        text: '带所有人摸黑下楼梯，藏进地窖',
        check: { skill: 'stealth', dc: 14, mods: [
          { if: 'flag.servant_stairs', n: 2, why: '你今晚刚清过这道楼梯' },
          { if: 'flag.a3_beaten', n: -2, why: '你刚挨过打，腿不听使唤' },
          { if: 'is.small', n: 1, why: '窄楼梯对你正合适' },
        ] },
        ok: {
          text: '你让他们脱了靴子，一个拉着一个的衣角摸黑下楼。脚步声从你们头顶的走廊上走了过去，在伯爵的房门口停了一会儿。你把十几个人全塞进了冰窖，从外面落了锁。伯爵隔着门说，这份情他记下了。',
          effects: ['flag saved_envoys', 'rep royal +1', 'xp 80'], goto: 'a3_08',
        },
        fail: {
          text: '有人碰倒了楼梯上的空酒桶，酒桶一路滚了下去。你推着最前面的两个书记进了酒窖，回头时摄政已经站在楼梯口。伯爵在他面前跪下，话只说了半句。你带出来的只有那两个书记。',
          effects: ['flag envoys_lost'], goto: 'a3_08',
        },
      },
      {
        text: '让伯爵走在最后，先带书记和随员下楼',
        effects: ['flag envoys_lost', 'rep royal -1', 'rep folk +1', { if: 'party.zathra', then: ['approval zathra +1'] }, { if: 'party.tryan', then: ['approval tryan -1'] }],
        result: '你对伯爵说楼梯太窄，他身份最重，得压在最后。他信了。你带着九个书记和随员下到酒窖，关上了门。楼上的事你没有看见，只听见有人喊了半声阁下，然后是什么东西滚下楼梯的声音。',
        goto: 'a3_08',
      },
      {
        text: '把他们锁进冰窖，再赶去长廊卸门、去候补房开闩',
        if: 'is.god && !flag.god_two_doors', tag: '神',
        effects: ['flag god_revealed', 'flag god_two_doors', 'flag saved_gallery', 'flag saved_candidates', 'flag saved_envoys', 'world consent +2', 'rep folk +2', 'rep wizards +2', 'rep royal +1'],
        result: [
          '伯爵还在说那三成岁入。你一只手提起他的后领下了楼，十几个人跟在后面，没有一个敢落下。你把他们锁进冰窖，钥匙揣进怀里。摄政的脚步声走到二楼，在一间一间空房门口停了又走。',
          '长廊那扇朝里开的门还关着，三百多人压在门板上，外面的四个卫兵只拉断了一只铜环。你抓住门框往外一带，两扇橡木门连着灰泥落在了御苑的草地上，人从你两边涌了出去。',
          '东翼的火刚烧到候补房的门框。你抽掉门闩，二十三个孩子挨着墙站成一排，一个不少。赶来的奥琪嬷嬷管着济院，她把孩子点了两遍，又回头把你打量了一遍，问你是从哪一头跑过来的。你说三头都去了。她没有再问，把最小的那个塞进你怀里，让你抱到御苑去。',
        ],
        goto: 'a3_08',
      },
    ],
  },

  a3_07: {
    id: 'a3_07',
    title: '候补房',
    loc: '华庭 · 东翼',
    text: [
      '东翼的走廊里全是烟。候补房是一间长屋，济院送来的孩子在这里等着引见。门从外面闩着，这是规矩，怕孩子们乱跑冲撞了客人。闩门的仆役已经跑了。火从长廊那头顺着挂毯烧了过来，门框在冒烟，门闩烫得握不住。',
      '里面有二十三个孩子，最小的七岁，都是洪裔。烟和怕都会把溺亡再引出来。门里有人在拍门，有人在咳，咳的声音里带着水。',
      { if: 'flag.w_saved_child', text: '有个女孩隔着门喊了你的名字。是济院那一夜你守着熬过来的那个孩子。' },
      { if: 'flag.w_child_died', text: '你想起济院的那一夜，那个没有熬过来的女孩。当时你也是隔着一扇门听见她咳的。' },
      { if: 'party.tryan', speaker: '特里安', text: '里面有人发作了，我听得出来。门一开就把他们交给我，我在济院守过夜。' },
    ],
    choices: [
      {
        text: '用肩膀撞断门闩',
        check: { skill: 'athletics', dc: 13, party: true },
        ok: { text: '第二下，门闩连着铁扣一起崩了出去。烟从门里倒灌出来，里面的孩子挤成一团，最大的那个把最小的挡在身后。', effects: ['xp 60'], goto: 'a3_07b' },
        fail: { text: '你撞了五六下，肩膀撞得没有了知觉，门闩才裂开。门里的咳嗽声比刚才少了，这让你更害怕。', effects: ['hp -5'], goto: 'a3_07b' },
      },
      {
        text: '裹上湿帷幔，顶着火去拉那根烫手的门闩',
        check: { abil: 'con', dc: 13, save: true },
        ok: { text: '你扯下一幅帷幔，在喷水的石盆里浸透了裹在手上。门闩拉开的时候帷幔已经干了，你的手没有事。', effects: ['xp 60'], goto: 'a3_07b' },
        fail: { text: '湿帷幔挡不住铁的热。门闩拉开了，你掌心的皮留在了上面。', effects: ['hp -6'], goto: 'a3_07b' },
      },
      {
        text: '先把门框上的火压下去，再拉门闩',
        if: 'is.caster', tag: '施法者',
        check: { skill: 'arcana', dc: 13, mods: [{ if: "origin == 'wand'", n: 1, why: '努尔塞斯提尔法式教过怎样收火' }] },
        ok: { text: '你把手掌贴近门框，把火往自己这边收。火矮了下去，缩成几点红。门闩凉得很快，你一把拉开了它。', effects: ['xp 60'], goto: 'a3_07b' },
        fail: { text: '火比你想的野，收到一半反扑上来，燎了你的袖子和半边眉毛。门闩还是拉开了。', effects: ['hp -4'], goto: 'a3_07b' },
      },
    ],
  },

  a3_07b: {
    id: 'a3_07b',
    title: '兽栏',
    text: [
      '门开了。孩子们还没来得及出来，走廊另一头传来木头断裂的声音。御苑的兽栏紧挨着东翼，里面养着一头烧血人，是当稀罕物给客人看的。烧血人是飞龙心的法师造出来的怪物，从前是人，如今四肢着地跑，血里有毒。',
      '兽栏烧塌了，它顺着走廊过来了。后面还跟着一个端着刺刀的兵，眼睛是直的。王军的兵都同法师军官连着心，他的军官刚死在长廊里，死前的恐惧全落在了他身上。',
      '孩子们就在你身后。走廊中段的拱顶上吊着一道防火的铁栅，绞盘在墙上。',
    ],
    combat: {
      title: '东翼的走廊',
      intro: '烧血人直起身来，比人高出一个头。它闻见了孩子。',
      enemies: [{ id: 'burnblood' }, { id: 'panicked_guard' }],
      specials: [
        {
          id: 'grate', name: '松开绞盘，放下防火的铁栅', desc: '铁栅砸下来，把走廊拦成两段',
          check: { skill: 'sleight', dc: 13, alt: ['athletics'] },
          success: { text: '铁栅带着铁链砸了下来，正落在它们中间。烧血人的一条前肢被压在了栅下，那个兵撞在铁条上，摔倒了。', dmgAll: '2d8', type: 'bludgeoning', applyAll: { cond: 'restrained', turns: 2 } },
          fail: { text: '绞盘锈住了。你扳到一半，铁链猛地一抽，带走了你手上的一块皮。', selfDmg: '1d6', type: 'slashing' },
        },
      ],
      win: { effects: ['xp 300'], goto: 'a3_07c' },
      lose: { effects: ['hp =1', 'flag a3_fred_saved'], goto: 'a3_07c' },
    },
  },

  a3_07c: {
    id: 'a3_07c',
    title: '二十三个',
    text: [
      { if: 'flag.a3_fred_saved', text: '烧血人把你扑倒的时候，一把长剑从你头顶削了过去。是第四席弗雷德里克，他正从银龙厅赶往西翼，路过这里。他一句话也没有多说，看了一眼门里的孩子，又看了你一眼，提着剑走了。' },
      '二十三个孩子都出来了。有三个在烟里溺亡发作，倒在走廊的石板上，嘴里往外涌水。洪裔自己的溺亡要靠自己熬过去，旁人能做的只是守着，按住他们的手，一遍一遍告诉他们往上走。',
      { if: 'party.tryan', text: '特里安跪在最小的那个孩子旁边，把他的头侧过来，一直同他说话，说的是他自己五岁那年倒在街上时想听的话。三个孩子都熬了过去。' },
      { if: '!party.tryan', text: '你一个人守着三个，从这个挪到那个。三个孩子都熬了过去。最小的那个醒来以后抓着你的手指，很久不肯松开。' },
      { if: '!is.god', text: '西边传来一阵很闷的响声，接着是长久的安静。长廊的方向已经没有人喊了。' },
      { if: 'is.god', text: '长廊的方向还有人在喊，门还没有开。西翼二楼的窗也还亮着。' },
    ],
    choices: [
      {
        text: '把孩子交给济院的嬷嬷，赶往银龙厅',
        effects: ['flag saved_candidates', 'rep wizards +2', { if: 'party.tryan', then: ['approval tryan +1'] }],
        result: '济院的奥琪嬷嬷带着人赶到了，她把孩子点了一遍，一个不少。你站起来的时候腿是麻的。',
        goto: 'a3_08',
      },
      {
        text: '把定肺剂分给发作的三个孩子，再赶往银龙厅',
        req: 'item.lung_draught >= 1', reqText: '需要一瓶定肺剂',
        effects: ['flag saved_candidates', 'item -lung_draught', 'rep wizards +2', 'rep folk +1', { if: 'party.tryan', then: ['approval tryan +1'] }],
        result: '定肺剂是洪裔熬过溺亡以后养肺的药。一瓶分成三份，每人只有一口，三个孩子的呼吸却都平了下来。济院的奥琪嬷嬷赶到时把空瓶子从你手里拿走了，说这一瓶济院会还你。',
        goto: 'a3_08',
      },
      {
        text: '再赶去另外两处：卸长廊的门，把使团带出西翼',
        if: 'is.god && !flag.god_two_doors', tag: '神',
        effects: ['flag god_revealed', 'flag god_two_doors', 'flag saved_gallery', 'flag saved_candidates', 'flag saved_envoys', 'world consent +2', 'rep folk +2', 'rep wizards +2', 'rep royal +1', { if: 'party.tryan', then: ['approval tryan +1'] }],
        result: [
          '你把孩子交给赶来的奥琪嬷嬷，转身去了长廊。那扇朝里开的门还关着，三百多人压在门板上，外面的四个卫兵只拉断了一只铜环。你抓住门框往外一带，两扇橡木门连着灰泥落在了御苑的草地上，人从你两边涌了出去。',
          '摄政这时刚穿过银龙厅。你从御苑抄过去，比他早到西翼二楼。卡拉斯伯爵的家臣拔了剑守在楼梯口，说谁也别想把伯爵交出去。走廊尽头的墙变红了，家臣回头看了一眼，把剑扔了。你一手提起伯爵的后领，把十几个使者赶下仆役的楼梯，锁进了地下的冰窖。',
          '摄政走上二楼的时候，那里一个人也没有。三扇门今晚都开了，开门的是同一个人。',
        ],
        goto: 'a3_08',
      },
    ],
  },

  a3_08: {
    id: 'a3_08',
    title: '他找到了卡米尔',
    art: 'ev_mages_estate_mad',
    loc: '华庭 · 银龙厅',
    text: [
      '银龙厅里的蜡烛还亮着一半。{?flag.god_two_doors:地上没有躺着人。长廊的门开得早，乐师和仆役都跑进了御苑，这时又有不少人挤回侧门口来看。|地上躺着没来得及跑的人：乐师，端酒的仆役，两个挡在侧门前的卫兵。}{?flag.saved_envoys:飞龙心的使团还锁在冰窖里。|}{?flag.envoys_lost:卡拉斯伯爵已经死在了西翼的楼梯口。|}',
      { if: '!flag.saved_envoys && !flag.envoys_lost', text: '西翼二楼的窗全黑了。飞龙心的使团一个也没有出来。' },
      '摄政走到了王座的台阶前，袖口是湿的。国王卡米尔站在台阶上，没有穿甲。他身后是三个人：第八席维林迪尔，徒弟埃蕾洛娜，还有半边脸烧伤过的第二席克雷戈尔。厅里所有还活着的人都在等摄政抬手。',
      '他跪下了。',
      { speaker: '摄政', text: '我一个人杀得完他们，占不住那块地。你占得住。放我回去，我把飞龙心的贵族替你杀干净。杀完了，这条命归你。' },
      { speaker: '维林迪尔', text: '现在就把他关回去，照法审。今晚死的人要有个说法，飞龙心的人也一样。陛下，不能用他。' },
      { speaker: '埃蕾洛娜', text: '收下。他要杀的那些人，本来就是我们迟早要对付的。' },
      { speaker: '克雷戈尔', text: '趁他累了，现在动手。' },
      '克雷戈尔说完，看了看另外两个人。三个人里没有一个有把握。',
      { if: 'flag.capture_clean', text: '摄政转过头，认出了你。去年的雨雪里，你站在擒他的阵心。' },
      { if: 'flag.capture_costly', speaker: '摄政', text: '我记得你。去年你倒下的时候没有叫。' },
      { if: 'is.god', speaker: '摄政', text: '照理我该向你请降，这间厅里数你最强。可你什么都不要，我拿不出东西同你换。他要飞龙心，所以我跪的是他。' },
      '国王转过头来看着你。他问：你怎么看。',
    ],
    choices: [
      {
        text: '走下台阶，告诉国王：摄政不由他收，由你处置',
        if: 'is.god', tag: '神',
        effects: ['flag god_revealed', 'flag god_fought_regent'],
        result: '国王问的是你怎么看。你没有答，从他身边走下台阶，站到了跪着的人面前，说这个人不由国王来收，由你来处置。国王没有说完的那半句话停在了嘴里。克雷戈尔的手离开了杖。摄政抬起头看着你，这一次他没有去看你身后的人。',
        goto: 'gd_01',
      },
      {
        text: '进言：收下他，飞龙心今年就能平定',
        if: "faction == 'crown'", tag: '一统',
        effects: ['flag advised_accept', 'rep royal +1', { if: 'party.tryan', then: ['approval tryan -2'] }, { if: 'party.edith', then: ['approval edith -1'] }],
        result: '你说东坎诺只差这最后一块。照法审他，飞龙心的贵族就会据城自守，那是三年的仗。用他，是一个春天。埃蕾洛娜看了你一眼，那是她第一次用看自己人的眼神看你。',
        goto: 'a3_08b',
      },
      {
        text: '进言：把他关回去，照法审今晚的事',
        if: "faction == 'law'", tag: '法度',
        effects: ['flag advised_refuse', 'rep royal -1', 'rep folk +1', { if: 'party.tryan', then: ['approval tryan +1'] }, { if: 'party.edith', then: ['approval edith +1'] }],
        result: '你说{?flag.god_two_doors:今晚死的十几个看守|今晚死了几百个人}，都是陛下的臣民。杀他们的人跪在这里开价，陛下要是接了，从此谁都可以先杀人再开价。维林迪尔在国王身后闭了一下眼睛。国王听完了，没有打断你。',
        goto: 'a3_08b',
      },
      {
        text: '进言：收下，只许杀弑君的人，王军随行监看',
        check: { skill: 'persuasion', dc: 14, mods: [
          { if: 'rep.royal >= 3', n: 2, why: '国王听得进你的话' },
          { if: 'flag.regent_kindness', n: 1, why: '摄政记得你给过他一条毯子' },
          { if: 'flag.a3_late', n: -1, why: '你来晚了，前面的话没有听全' },
        ] },
        ok: {
          text: '你把话说得很清楚：收下可以，要有约束。只杀参与弑君的人，王军跟在后面，一户一户核对。国王想了想，把这两条约束当着满厅的人对摄政说了一遍。摄政跪着听完，说了一声好。',
          effects: ['flag advised_terms', 'flag a3_terms_spoken', 'rep royal +1', 'rep folk +1'], goto: 'a3_08b',
        },
        fail: {
          text: '你想说收下可以、要有约束，话到嘴边却缠在了一起，先说了监看，又回头去说弑君。埃蕾洛娜替你把话截住了，说这些细处可以以后再议。国王没有再问。',
          effects: ['flag advised_terms'], goto: 'a3_08b',
        },
      },
      {
        text: '照实回答：你不知道',
        effects: ['flag advised_silent', { if: 'party.tryan', then: ['approval tryan +1'] }],
        result: '你说你不知道。你刚从死人堆里走过来，眼下说什么都是气话，陛下不该拿气话当进言。国王看了你一会儿，说这也是一句实话，他今晚听到的实话不多。',
        goto: 'a3_08b',
      },
    ],
  },

  a3_08b: {
    id: 'a3_08b',
    title: '收下',
    text: [
      '国王想的时间很短。他走下台阶，站在跪着的人面前。',
      { speaker: '卡米尔', text: '我收下。你回飞龙心去，王军跟在你后面。{?flag.a3_terms_spoken:方才那一条，你应过了。|}' },
      { if: 'flag.saved_envoys', text: '卡拉斯伯爵被人从冰窖里带了上来，礼服上全是霜。他看见跪着的那个人，腿软了下去。国王没有看他，只对摄政说：他是你的了。' },
      { if: 'flag.envoys_lost', text: '摄政的袖口上有血。卡拉斯伯爵已经死在西翼的楼梯口，国王没有问。' },
      { if: '!flag.saved_envoys && !flag.envoys_lost', text: '使团的人都死在了寓所里。国王没有问，摄政也没有提。' },
      { if: 'flag.regent_kindness || flag.told_regent_truth', text: '摄政起身的时候，朝你点了一下头。' },
      { if: '!flag.god_two_doors', text: '维林迪尔没有再争。他弯腰替地上的一个乐师合上了眼睛，然后去叫人抬担架。' },
      { if: 'flag.god_two_doors', text: '维林迪尔没有再争。他去了御苑，塔下那十几个看守还躺在草地上，得有人去收。' },
      { if: 'party.tryan && !flag.god_two_doors', speaker: '特里安', text: '他是从长廊那些人身上走过来的。这样的人，陛下竟然还是收下了。' },
      { if: 'party.tryan && flag.god_two_doors', speaker: '特里安', text: '今晚要不是你，长廊里的人、候补房的孩子，他都会从他们身上走过去。这样的人，陛下竟然还是收下了。' },
    ],
    choices: [
      {
        text: '{?flag.god_two_doors:去御苑，帮着把塔下的看守抬回来|留在厅里，帮着把死者抬出去}',
        effects: ['rep folk +1'],
        result: '{?flag.god_two_doors:塔下的看守一共十几个，都是最先倒下的。你同仆役把他们抬进了偏殿。仆役们一路上不住地回头看你，有一个膳房的帮工终于开了口，说长廊那扇门他这辈子忘不了。|}{?!flag.god_two_doors:你同仆役一起抬到了后半夜。死者里有一个端酒的少年，托盘还扣在他的胸口上，杯子一只都没有碎。|}',
        goto: 'a3_09',
      },
      {
        text: '跟着押送的席主，看摄政被带出宫门',
        effects: ['rep wizards +1'],
        result: '克雷戈尔和弗雷德里克一左一右押着他。走到宫门口，摄政停下来，抬头看了一眼焦塔，然后自己上了囚车。克雷戈尔对你说，今晚谁都没有把握，这是实话，实话说出来并不丢人。',
        goto: 'a3_09',
      },
      {
        text: '把特里安带出银龙厅',
        if: 'party.tryan',
        effects: ['approval tryan +1'],
        result: '你拉着他的胳膊走到了御苑里。他在喷泉旁边吐了，吐完用袖子擦了嘴，说他没有事。他说他一直以为陛下同那个人是两种人，他得重新想一想。',
        goto: 'a3_09',
      },
    ],
  },

  a3_09: {
    id: 'a3_09',
    title: '天亮以后',
    loc: '华庭',
    date: '1689年埃斯玛月10日',
    text: [
      { if: 'flag.god_two_doors', text: '天亮了。这一夜华庭死了不到二十人，都是御苑里最先倒下的看守。长廊的三百多人、候补房的二十三个孩子、西翼的使团，一个也没有少。' },
      { if: '!flag.god_two_doors', text: '天亮了。这一夜华庭死了{?flag.saved_gallery:两百出头|三百多人}。尸首在御苑的草地上排成几行，盖着从各处扯来的桌布和帷幔。{?flag.half_gallery:被你派去长廊的人卸下了半扇门，那里的人逃出去一半。|}{?flag.half_candidates:被你派去东翼的人拉开了门闩，孩子抱出来十一个。|}' },
      { if: '!flag.saved_gallery && !flag.half_gallery', text: '死得最多的是长廊。那扇门到最后也没有打开，仆役和乐师一层压着一层倒在门前。' },
      { if: '!flag.saved_candidates && !flag.half_candidates', text: '东翼的候补房烧塌了。二十三个孩子里，活着抬出来的只有四个。' },
      { if: '!flag.saved_envoys && !flag.envoys_lost', text: '西翼二楼的使团没有留下一个活口，飞龙心的降书还摊在伯爵的桌上，没有来得及用印。' },
      '长者郡总管站在银龙厅的侧门口，手里是一张新的座次单。他是宫务总管，华庭的典礼都归他排。',
      { if: '!flag.god_two_doors', speaker: '长者郡总管', text: '昨夜的事很不幸。今天的午宴照常，座次我重排过了，缺的人不会显出来。' },
      { if: 'flag.god_two_doors', speaker: '长者郡总管', text: '昨夜的事很不幸。今天的午宴照常，座次不必重排，席上一个人也不缺。只有阁下的位子我排不出来，典礼上没有先例。' },
      '国王已经下了令：王军下月初西进，跟在摄政身后接管飞龙心。出发以前你还有些时间。军械库开了门。揭秘教会的博里安院长带着药箱进了宫，这个新教会在下城办着医院，{?flag.god_two_doors:昨夜呛了烟、崴了脚的人都是他收的。|昨夜大半的伤者是他收的。}',
      { if: 'is.god && party.tilda', speaker: '蒂尔达', text: '我给您单开了一卷档。昨夜的事记在第二页。第一页我空着，您签不签名都可以，不签的话，我照实写“未署名”。' },
      { if: 'is.god && party.edith && flag.god_two_doors', speaker: '伊迪丝', text: '一夜跑三处，三处都没有丢一个人。我带了三十年兵，没有见过。给议会的报告里这一条我照实写，他们信不信，让他们自己来数人头。' },
      { if: 'is.god && party.edith && !flag.god_two_doors', speaker: '伊迪丝', text: '昨晚你守的那一处，人都活着出来了。另外两处你没有去，那是你自己选的走法。下一次你要是打算三处都走，叫上我，我跟在后面替你数人。' },
    ],
    first: ['world ruin +1', 'rest long', { if: 'flag.half_gallery', then: ['world consent +1'] }, { if: 'flag.half_candidates', then: ['rep wizards +1'] }],
    shop: {
      name: '王宫军械库和博里安院长的药箱',
      blurb: '军械官照价发卖库存。隔壁的长桌上摆着博里安院长的药，他说药钱都拿去给昨夜的伤者买绷带。',
      stock: ['breastplate', 'half_plate', 'musket', 'ancardi_rifle', 'saber', 'scroll_dispel', 'haste_potion', 'healing_potion', 'greater_healing_potion', 'superior_healing_potion', 'antidote', 'lung_draught'],
    },
    choices: [
      {
        text: '去看养伤的阿莉亚',
        once: true,
        effects: ['rep wizards +1'],
        result: '阿莉亚躺在济院借来的窄床上，{?flag.tower_warned:伤得不重。|肺里的水刚排干净。}十二岁的徒弟莉丝班守在旁边。她说牢是她造的，她借了那座塔的记性，却没有算到里面的人肯把自己淹死。这笔账记在她头上，不记在看守头上。她又说，下一次对他动手的时候，她要在场。',
      },
      {
        text: '同特里安说话',
        if: 'party.tryan',
        once: true,
        effects: ['approval tryan +1'],
        result: '特里安坐在候补房烧黑的门槛上。{?flag.advised_accept:他问你：要是连那个人都能用，我们同他差在哪里。你答了，他听得很认真，听完说他还得再想。|}{?flag.advised_silent:他说国王问话的时候，他自己也答不出来，所以他不怪你。|}他说他昨夜一直在看摄政的手。那双手从头到尾没有抖过。他想知道一个人要走到哪一步，杀人的时候手才不抖。',
      },
      {
        text: '同伊迪丝说话',
        if: 'party.edith',
        once: true,
        effects: ['approval edith +1'],
        result: '{?flag.god_two_doors:伊迪丝在御苑里帮人抬塔下的看守。|伊迪丝在御苑里帮人抬尸首，抬的是长廊里的仆役。}她说安卡迪亚的议会里也死过人，可是谁动的手，第二天全团都知道，他得自己站出来认。昨夜动手的人，下个月要走在王军的前面。她问你，这一条她该怎样往报告里写。',
      },
      {
        text: '同蒂尔达说话',
        if: 'party.tilda',
        once: true,
        effects: ['approval tilda +1'],
        result: '蒂尔达坐在一张搬到草地上的书桌前{?flag.god_two_doors:抄名单。死者只有十几个，一页就抄完了，后面三页是昨夜从长廊、候补房和冰窖里出来的人。|抄死者的名单，已经抄到第三页。}仆役多半只有名没有姓，她就在后面注上“膳房”“马厩”“乐班”。{?flag.god_two_doors:她说活下来的人也该上档，日后才有人说得清他们是怎么活下来的。|她说档上有名字的人，日后才有人问得起他是怎么死的。}{?flag.half_candidates:她的袖口烧掉了一截，手背上涂着药。|}',
      },
      {
        text: '同扎斯拉说话',
        if: 'party.zathra',
        once: true,
        effects: ['approval zathra +1'],
        result: '扎斯拉接到了随军西进的命令。林墙辅兵是林木之墙公国的兽人替王军出的兵，他是其中的火兵队长。命令上写的是“随行策应”。他指着这四个字说，背信战争开打以前，林墙人接到的命令也是这样含糊。他要你答应一件事：到了那边，命令是什么，由你当面告诉他。',
      },
      {
        text: '同维林迪尔说话',
        once: true,
        effects: ['xp 40'],
        result: '维林迪尔一夜没有睡，约章的草稿摊在膝盖上。他说这东西等不得了：昨夜一个法师{?flag.god_two_doors:越了狱，杀了十几个看守，要不是有人拦在前面，死的会是几百个|杀了几百个人}，今天早上他成了王军的前锋，这中间没有一张纸拦得住。他不怪陛下，陛下算的是东坎诺少打多少年仗。他说正因为陛下多半算得对，才更要有法。',
      },
      {
        text: '去地图室，同国王说话',
        req: 'rep.royal >= 3', reqText: '需要王家朝廷声望达到 3',
        once: true,
        effects: ['flag camir_spoke', 'xp 60'],
        result: '国王在地图室里，面前是飞龙心的地图。他没有等你问。他说他要飞龙心，不要飞龙心的贵族。这件事由他自己来做，要二十年和十场叛乱。交给摄政，只要一个春天，而且恨会落在一个死人身上。他说从答应的时候起，他就没有打算让那个人活过今年，这一点摄政自己也清楚。他问你还有没有要问的。',
      },
      {
        text: '同老伯爵阿德马尔说话',
        if: "origin == 'court'", tag: '廷臣',
        once: true,
        effects: ['rep nobles +1'],
        result: '老伯爵阿德马尔坐在御苑的石凳上，膝上盖着毯子。两年前推举那天，他是第一个站起来推举卡米尔的人。他说昨夜他躲在帷幔后面，看着那个人从面前走过去，连头都没有偏。当初他们怕的就是西边那个人，才推了眼前这一个，如今两个人站到了一起。他问你，那一票他投错了没有。',
      },
      {
        text: '替草地上的死者念一遍科琳的祷文',
        if: 'is.divine', tag: '神职',
        once: true,
        effects: ['rep folk +2'],
        result: '科琳是东坎诺人拜的战神，她生前也是替别人挡过刀的人。你从第一行走到最后一行，每到一具尸首前停一步。活着的仆役跟在你后面，有人小声替你补上死者的名字。博里安院长站在远处看着，摘了帽子。',
      },
      {
        text: '随王军出发，向西去飞龙心',
        goto: 'a3_10',
      },
    ],
  },

  a3_10: {
    id: 'a3_10',
    title: '放出去的人',
    loc: '白墙西门以西',
    date: '1689年花始月3日',
    text: [
      '花始月初三，王军出了白墙的西门。白墙是卡斯塔诺帝国留下的长墙，墙那边就是飞龙心。全军一万人，领军的是维林迪尔，监军的是埃蕾洛娜。摄政一个人走在前面，同大军隔着一天的路。',
      '过了墙是艾伦渡，前年摄政东进时第一个遭殃的镇子。{?flag.granary_burned:你下令烧掉的粮仓只剩地基，上面长了草。|}{?flag.town_evacuated:你当年撤走的人回来了一多半，屋顶上晾着被褥。|}{?flag.town_held:桥头有一片坟，埋的是你留下守桥的那个连。|}过了镇子就是飞龙心的地界。',
      '第一座城堡的门大开着。院子里有十几个人，倒在各自站着的地方，看上去是同一个时辰倒下的。马厩里的马还活着，在槽边嚼草。山下的村子没有事，炊烟照常升起来，只是没有人出门。',
      { if: 'flag.deserters_fed', text: '辎重队里有一批飞龙心人，是前年你收下的逃兵。他们回到了自己的村子，隔着门喊自家人的名字，替王军叫开了门。' },
      { if: 'is.god', text: '走在前面的那个人，你一个人就收得了。你没有动他，是要国王和席主们照自己定的办法把这件事办完。办成什么样，要付多少，他们会亲眼看见。' },
      { if: 'party.edith', speaker: '伊迪丝', text: '这不叫打仗。打仗是两边都有枪。我在这个院子里没有找到一个弹孔。' },
      { if: 'party.zathra', speaker: '扎斯拉', text: '这是清场。清完了，总要有人住进来。我想知道住进来的是谁，他们会不会也嫌林墙人碍事。' },
    ],
    choices: [
      {
        text: '查看院子里的死者，弄清他杀的是哪些人',
        check: { skill: 'investigation', dc: 13, party: true, mods: [{ if: 'is.noble', n: 1, why: '你认得纹章' }] },
        ok: {
          text: '倒下的人里，穿丝绒的胸前都别着纹章，穿号衣的手里都握着兵器。厨房里的人活着，躲在地窖里，问什么都点头。他只杀带纹章的人和挡路的人。你把这一条写成了告示，让前锋贴在沿路的村口，当天夜里就有村子开了门。',
          effects: ['xp 80', 'rep folk +1'], goto: 'a3_11',
        },
        fail: {
          text: '尸首身上没有伤，你看不出死因，也看不出他挑的是谁。夜里营中传开了，说前面那个人见人就杀。辎重队跑了二十多个民夫，军需官把这笔账算在了你头上。',
          effects: ['rep royal -1'], goto: 'a3_11',
        },
      },
      {
        text: '调安卡迪亚的观察队先进村，挨家安民',
        if: "origin == 'musket'", tag: '联络官',
        effects: ['world consent +1', 'rep ancardia +1', { if: 'party.edith', then: ['approval edith +1'] }],
        result: '安卡迪亚是西边的士兵共和国，这次派了四十个人随军观察，名义上归你调遣。他们的兵进村不拿东西是出了名的。你让他们卸了刺刀，挨家敲门，告诉村里人王军照价买粮。到傍晚，井边有了打水的人。',
        goto: 'a3_11',
      },
      {
        text: '留下一个排掩埋死者，再跟上大军',
        effects: ['rep realms +1', { if: 'party.zathra', then: ['approval zathra +1'] }],
        result: '你留下一个排掘了坑。没有人认得这些人，坟前只插了一块从大厅里拆下来的纹章木牌。飞龙心的农民站在坡上看，看完各自回了家。有个老人临走时朝你的兵点了一下头。',
        goto: 'a3_11',
      },
    ],
  },

  a3_11: {
    id: 'a3_11',
    title: '带纹章的孩子',
    loc: '飞龙心 · 一座烧过的庄园',
    date: '1689年花始月9日',
    text: [
      '花始月初九，你的队伍接管了一座庄园。主人一家昨天都死了，死法同那座城堡里一样。军需官查过他们的信件：这一家同弑君的事没有关系，去年冬天连王都也没有去过。',
      '你的兵在厨房的面缸里翻出了一个孩子。六岁，满头面粉，外衣的领口绣着家纹。厨娘跪在缸旁边，一只手还搭在缸沿上。',
      '埃蕾洛娜有令在先：飞龙心的贵族归摄政处置，王军不得庇护，查到的一律造册上报。册子每三天往前送一次，走在前面的摄政看得到。孩子一旦造了册，摄政就会回来杀他。',
      { if: 'party.tilda', speaker: '蒂尔达', text: '档上没有的人，就没有人来找。这句话我说了七十年，从前都是当坏事说的。' },
      { if: 'party.tryan', speaker: '特里安', text: '他六岁。我五岁那年倒在街上，要是那天济院的人也先去查册子，我今天不会站在这里。' },
    ],
    choices: [
      {
        text: '换掉他的衣服，让厨娘当自家孩子带走',
        check: { skill: 'deception', dc: 14, party: true, mods: [
          { if: "origin == 'court'", n: 1, why: '你知道册子上哪一栏有人细看' },
          { if: 'rep.wizards >= 3', n: 1, why: '查册的法师军官信得过你' },
        ] },
        ok: {
          text: '你烧了那件绣着家纹的外衣，给他套上厨娘儿子的旧褂子。册子上这一户写的是“无后”。厨娘牵着他从后门走了，孩子一路回头看那口面缸。',
          effects: ['flag hid_heir', 'xp 80', { if: 'party.tryan', then: ['approval tryan +1'] }], goto: 'a3_12',
        },
        fail: {
          text: '孩子跟厨娘走了。三天后埃蕾洛娜拿着册子来找你，她指着“无后”两个字，又指了指厨房里那口缸，缸沿上有一只小孩的手印。她看了你很久，把册子合上了，没有上报。她说这是她替你省下的一件事，不要有第二件。',
          effects: ['flag hid_heir', 'rep royal -1', 'rep wizards -1', { if: 'party.tryan', then: ['approval tryan +1'] }], goto: 'a3_12',
        },
      },
      {
        text: '照令造册，把孩子的名字和年纪写上去',
        effects: ['flag heir_listed', 'rep royal +1',
          { if: 'party.tryan', then: ['approval tryan -1'] }, { if: 'party.edith', then: ['approval edith -1'] },
          { if: 'party.tilda', then: ['approval tilda -1'] }, { if: 'party.zathra', then: ['approval zathra -1'] }],
        result: '你写下了他的名字和年纪。厨娘没有哭，她把孩子脸上的面粉擦干净，替他系好了领口。四天以后，摄政回来过一趟。你那天借故去了别处，回来时厨房里已经没有那个孩子了。',
        goto: 'a3_12',
      },
      {
        text: '派人送他过艾伦河，交给安卡迪亚',
        req: 'flag.anc_ally || flag.anc_parliament', reqText: '需要安卡迪亚是盟国，或者还留着议会',
        effects: ['flag hid_heir', 'rep ancardia +1', { if: 'party.edith', then: ['approval edith +1'] }],
        result: '安卡迪亚还有自己的议会，那边的户籍不归华庭查。你派了两个可靠的兵，夜里带着孩子和厨娘过了河。对岸的军户收下了他们，登记的是“战时遗孤”，没有问姓。',
        goto: 'a3_12',
      },
      {
        text: '给他一个本地的姓，写进村里的洗礼簿',
        if: "faction == 'home'", tag: '乡土',
        effects: ['flag hid_heir', 'rep realms +1', { if: 'party.tryan', then: ['approval tryan +1'] }],
        result: '村里的科琳教堂有一本洗礼簿。{?party.tilda:蒂尔达亲手添了一行，笔迹同前后几页一模一样。她说这是她第一次在簿子上写一件没有发生过的事，写完洗了很久的手。|你请老教士添了一行，他用的是簿子上原来的旧墨。}这孩子从今天起姓磨坊旁边那户人家的姓，生在本村，父亲是佃农。',
        goto: 'a3_12',
      },
    ],
  },

  a3_12: {
    id: 'a3_12',
    title: '跟在后面的人',
    loc: '飞龙心 · 艾伦河畔的营地',
    date: '1689年花始月20日',
    text: [
      '花始月二十，王军在艾伦河边扎了营。大营传来一道命令，是发给林墙辅兵的。林墙辅兵是林木之墙公国的兽人替王军出的兵，这些年努尔塞斯提尔的每一场仗他们都在。命令要他们去清剿摄政身后的残部，烧掉空下来的庄园，不留一堵可以据守的墙。',
      { if: 'party.zathra', text: '扎斯拉拿着命令来找你。他是辅兵的火兵队长，这支队伍眼下归你节制，命令要你副署才算数。' },
      { if: 'party.zathra', speaker: '扎斯拉', text: '背信战争里，三个人类王国就是这样对付林木之墙的：先杀头领，再烧空屋，让活着的人没有墙可以回去。我的族人挨过这一手，我不想让他们学会它。你副署，我照办。你不署，我带队去守下游的渡口，那里每天有逃难的人过河。' },
      { if: '!party.zathra', text: '命令没有经过你的手。林墙兵照办了，三天里烧了十一座庄园，沿河的村子夜里都看得见火。飞龙心的农民从此管王军叫放火的。' },
    ],
    first: ['quest q_zathra stage 3', { if: '!party.zathra', then: ['world consent -1'] }],
    choices: [
      {
        text: '不副署，准扎斯拉带队去守渡口',
        if: "party.zathra && race != 'orc' && race != 'half_orc'",
        effects: ['flag aux_refused', 'approval zathra +2', 'rep royal -2'],
        result: '你把命令原样退了回去，批的是“渡口吃紧，辅兵另有差遣”。扎斯拉当晚就带队走了。埃蕾洛娜派人来问这是谁的主意，你说是你的。来人把这句话记了下来。',
        goto: 'a3_12b',
      },
      {
        text: '以同族的身份，担下辅兵抗命的名头',
        if: "party.zathra && (race == 'orc' || race == 'half_orc')", tag: '兽人',
        effects: ['flag aux_refused', 'approval zathra +2', 'rep realms +1'],
        result: '你把辅兵的头目叫到一起，用林墙话说了一遍：这道命令你不署，账算在你头上。辅兵里没有人不认得你。扎斯拉当晚带队去了渡口。大营来问的人见抗命的是辅兵自己的人，又有你的名字压着，没有再追。',
        goto: 'a3_12b',
      },
      {
        text: '副署命令，命扎斯拉照办',
        if: 'party.zathra && (approval.zathra <= 1 || flag.ungul_pressed)',
        effects: ['flag aux_obeyed', 'world consent -1', 'companion -zathra', 'flag zathra_left', 'quest q_zathra fail'],
        result: '你签了字。扎斯拉看着那个签名，把命令折好，放回你的桌上。他说他替王军打了八年仗，这一仗他不打。天亮以前，他带着他的队伍拔了营，朝林木之墙的都城黄丘去了。别的辅兵队照办了命令，沿河的村子夜里都看得见火。',
        goto: 'a3_12b',
      },
      {
        text: '副署命令，命扎斯拉照办',
        if: 'party.zathra && approval.zathra > 1 && !flag.ungul_pressed',
        effects: ['flag aux_obeyed', 'world consent -1', 'approval zathra -2'],
        result: '你签了字。扎斯拉行了礼，说他照办。三天里他的队伍把沿河空下来的庄园都烧了，每烧一座，他都让人先把里面的佃户和牲口赶出来。回营以后他来复命，说火是他的人放的，命令是你签的，这一点他希望你记住。',
        goto: 'a3_12b',
      },
      {
        text: '拿出四十金冠，给失了屋的佃户买口粮',
        if: '!party.zathra',
        req: 'gold >= 40', reqText: '需要 40 金冠', cost: { gold: 40 },
        effects: ['world consent +1', 'rep folk +1'],
        result: '庄园烧了，住在庄园旁边的佃户也跟着没了屋顶。你自己掏钱从随军商贩手里买了两车黑麦，让人送到河边。领粮的人排着队，没有人道谢，也没有人不要。',
        goto: 'a3_12b',
      },
      {
        text: '回营亲自布置今晚的夜哨',
        if: '!party.zathra',
        effects: ['flag a3_watch'],
        result: '沿河都是火光，夜里不会太平。你把哨位往河岸推了一百步，又让火枪兵枕着枪睡。',
        goto: 'a3_12b',
      },
    ],
  },

  a3_12b: {
    id: 'a3_12b',
    title: '夜袭',
    text: [
      '半夜，哨兵敲响了警锣。来的是飞龙心最后一批飞龙骑手。双足飞龙是弗恩人驯的坐骑，翼展比一座帐篷还宽，尾刺有毒。他们的摄政不要他们了，贵族也快死光了，这些人没有地方可去，是来拼命的。',
      { if: 'flag.loyalist_hanged', text: '他们冲进营地的时候喊着一个名字：特里斯坦。那是去年被你绞死的飞龙骑手。' },
      { if: 'flag.loyalist_spared', text: '去年你留了飞龙骑手特里斯坦一命。他回去劝过这些人，有一半听了他的话，今夜没有来。' },
      '一头飞龙从河面上压着水飞过来，后面跟着下了马的龙骑兵。离你最近的是两个当值的林墙火兵，已经在往枪里装药。',
    ],
    choices: [
      {
        text: '吹哨集合，迎战飞龙骑手',
        if: '!flag.loyalist_spared',
        combat: { ...NIGHT_RAID, enemies: [{ id: 'wyvern_rider' }, { id: 'wyv_dragoon', n: 2 }] },
      },
      {
        text: '吹哨集合，迎战飞龙骑手',
        if: 'flag.loyalist_spared',
        combat: { ...NIGHT_RAID, enemies: [{ id: 'wyvern_rider' }, { id: 'wyv_dragoon' }] },
      },
    ],
  },

  a3_13: {
    id: 'a3_13',
    title: '枢木林',
    art: 'ev_artifice_gear',
    loc: '飞龙心 · 枢木林',
    date: '1689年银现月2日',
    text: [
      { if: 'flag.a3_camp_burned', text: '夜袭那一晚营地烧了一半。你是被人从着火的帐篷里拖出来的，养了十天才能骑马。' },
      '银现月初二，王军到了枢木林。林子里住着一伙奇械师。奇械师不会法术，靠图纸、齿轮和药剂做法师做的事，东坎诺的法师一向看不起他们。',
      '烧血人就是从这里出来的。那种四肢着地、血里有毒的怪物，最初是飞龙心的法师拿活人造的，十个里死九个。是这伙奇械师把它改成了可以成批养的东西，林子里眼下关着几百头。摄政从林边走了过去，没有理他们。',
      '他们派了一个人出林子来谈，{?is.gnome:是个侏儒，见了你先行了一个同族的礼。|是个系皮围裙的侏儒。}条件很简单：替王军造炮，换一条活路。烧血人可以关栏，可以照王军的意思处置。维林迪尔让你先拿主意，他只说了一句：这些东西吃过人。',
      { if: 'party.tilda', speaker: '蒂尔达', text: '这些人做的东西，是可以照着图纸再做一遍的。法师死了，他的本事就没有了，图纸不会死。这一点比法师强，也比法师吓人。' },
    ],
    first: ['codex artificery'],
    choices: [
      {
        text: '下令清剿：烧血人和造它的人都不留',
        effects: ['flag burnblood_culled', 'rep wizards +1', { if: 'party.tilda', then: ['approval tilda -1'] }],
        result: '你把来谈的人送回了林子，给了他们一个时辰。一个时辰以后王军从三面进了林。',
        goto: 'a3_13b',
      },
      {
        text: '替他们向维林迪尔说情：人收下，烧血人关栏',
        check: { skill: 'persuasion', dc: 13, party: true, mods: [
          { if: "is.gnome || class == 'artificer'", n: 2, why: '你说得清他们的图纸值多少' },
          { if: 'party.tilda', n: 1, why: '蒂尔达替你核过他们的名册' },
          { if: 'rep.wizards >= 3', n: 1, why: '维林迪尔信得过你' },
        ] },
        ok: {
          text: '你对维林迪尔说，这伙人会造炮，造出来的炮不用法师也打得响，王军的兵用得上。至于烧血人，关在栏里总比散在林子里好。维林迪尔想了很久，点了头。随军的法师军官们脸色都不好看。',
          effects: ['flag artificers_spared', 'rep wizards -1', { if: 'party.tilda', then: ['approval tilda +1'] }], goto: 'a3_13c',
        },
        fail: {
          text: '维林迪尔听完了，摇了头。他说他信你的话，可他带的是一万个人，不能让几百头吃过人的东西留在后路上，哪怕关着。他给了林子里的人一个时辰。',
          effects: ['flag burnblood_culled'], goto: 'a3_13b',
        },
      },
    ],
  },

  a3_13b: {
    id: 'a3_13b',
    title: '清剿',
    text: [
      '王军从三面进了林子。奇械师没有跑。他们打开了离营地最近的两栏，自己退进了工棚。',
      '两头烧血人从栏里出来，贴着地朝你们跑。后面的棚顶上站着一个背铜罐的工程师，手里的喷管对着林间的空地。栏边的木桩上挂着一只驯兽用的号角。',
    ],
    combat: {
      title: '枢木林的兽栏',
      intro: '烧血人直起身来。棚顶上的人拧开了铜罐的阀门。',
      enemies: [{ id: 'burnblood', n: 2 }, { id: 'artificer_engineer', name: '枢木林的工程师' }],
      specials: [HORN_SPECIAL],
      win: { effects: ['xp 350'], goto: 'a3_13d' },
      lose: { effects: ['hp =1'], goto: 'a3_13d' },
    },
  },

  a3_13c: {
    id: 'a3_13c',
    title: '第七栏',
    text: [
      '奇械师交出了栏钥匙和名册，王军开始一栏一栏地清点。清到第七栏的时候出了事：木栏朽了，三头烧血人撞了出来。',
      '栏边是没带枪的书记和两个奇械师的学徒，最近的火枪兵在五十步以外。木桩上挂着一只驯兽用的号角。',
    ],
    combat: {
      title: '枢木林的第七栏',
      intro: '三头烧血人贴着地散开了。学徒里有一个吓得坐在了地上。',
      enemies: [{ id: 'burnblood', n: 3 }],
      specials: [HORN_SPECIAL],
      win: { effects: ['xp 350'], goto: 'a3_13d' },
      lose: { effects: ['hp =1'], goto: 'a3_13d' },
    },
  },

  a3_13d: {
    id: 'a3_13d',
    title: '林子安静了',
    text: [
      { if: 'flag.burnblood_culled', text: '到傍晚，枢木林安静了。栏一座一座烧掉，烧血人的血有毒，尸首要深埋。工棚里的奇械师死了大半，活着的被押去了后营。工棚的长桌上留着成卷的图纸，有烧血人的，也有炮的。' },
      { if: 'flag.artificers_spared', text: '第七栏的三头都打死了，别的栏加了铁条。奇械师的头领亲自来赔罪，说木栏该在去年换的，飞龙心的贵族没有拨钱。他把造炮的图纸摊在你面前，说第一批四门，两个月交货。随军的法师军官从桌边走过，没有一个低头看。' },
      { if: 'party.tilda && flag.artificers_spared', speaker: '蒂尔达', text: '我同他们的书记对过账。每一头烧血人都有编号，哪一年造的，用的是谁，都写着。这本册子我要抄一份带回去，总有一天会有人来问那些人的名字。' },
      { if: 'party.tilda && flag.burnblood_culled', speaker: '蒂尔达', text: '图纸还在桌上。人可以杀，这些纸你打算怎么办？烧了它，下一个画出来的人不会知道前面死过多少人。' },
      '王军在林边休整一夜。再往西四天的路程就是炽心堡，飞龙心剩下的贵族都退到了那里。',
    ],
    choices: [
      {
        text: '把图纸和名册交给随军的档房封存',
        effects: ['rest short', 'rep royal +1', { if: 'party.tilda', then: ['approval tilda +1'] }],
        result: '你让人把桌上的纸一卷不少地装了箱，贴了封条，写明出处和日期。{?party.tilda:蒂尔达在封条上签了名。|}这一夜林子里没有声音，哨兵说这是他们进飞龙心以来睡得最踏实的一晚。',
        goto: 'a3_14',
      },
      {
        text: '把烧血人的图纸挑出来烧掉，只留造炮的',
        effects: ['rest short', 'rep wizards +1', 'rep folk +1', { if: 'party.tilda', then: ['approval tilda -1'] }],
        result: '你一卷一卷地看过去，把画着栏和针管的那些扔进了火里。随军的法师军官围在火边看，有人说早该如此。{?party.tilda:蒂尔达站得很远，没有过来。|}造炮的图纸装了箱，随辎重走。',
        goto: 'a3_14',
      },
    ],
  },

  a3_14: {
    id: 'a3_14',
    title: '最后一场胜仗',
    art: 'ev_fireball',
    loc: '飞龙心 · 炽心堡外',
    date: '1689年银现月29日',
    text: [
      '银现月二十九，炽心堡。飞龙心剩下的贵族都在这座城堡里，带着三千人和他们自己的洪裔法师。王军在东面的山梁上列了阵，一枪没有放。国王三天前到了营中，带来了其余的席主。',
      '摄政一个人走下山坡，用了一个下午。他抬一下手，城头的法师就倒下一个，一个接着一个，像一排灯被人依次掐灭。太阳落山的时候城门开了，里面没有人出来。飞龙心的贵族到今天一个不剩。',
      '傍晚他走回王军的营地，向伙夫要了一碗热汤，一个人坐在营地边缘的一堆火旁边。方圆五十步没有人。',
      { if: 'party.tryan', text: '特里安朝那堆火走了过去，在十步以外站住了，没有再往前。' },
      { if: 'party.tryan', speaker: '特里安', text: '我想问他一件事。走到这里又不想问了，我怕他答得出来。' },
    ],
    first: ['world ruin +2', 'world unity +1', 'flag wyvernheart_fallen'],
    choices: [
      {
        text: '端着自己的碗走过去，在火的另一边坐下',
        goto: 'a3_14b',
      },
      {
        text: '留在原地，陪特里安站到他把汤喝完',
        if: 'party.tryan',
        effects: ['approval tryan +1'],
        result: '你们站了很久。那个人喝汤喝得很慢，喝完把碗扣在石头上，朝西边坐着，那是炽心堡的方向。特里安说，他看上去只是一个累了的人。',
        goto: 'a3_15',
      },
      {
        text: '去山梁上，看王军怎样接管炽心堡',
        effects: ['rep royal +1'],
        result: '王军的书记带着册子进了城。城里的三千守军在院子里坐成几排，枪架在一边，没有人看管，也没有人跑。书记问一个，登一个，问的是籍贯和愿不愿意回家。城头的尸首到半夜才抬完。',
        goto: 'a3_15',
      },
    ],
  },

  a3_14b: {
    id: 'a3_14b',
    title: '火边',
    text: [
      '你在火的另一边坐下。他抬头看了你一眼，把自己那边的柴往中间拨了拨。他比在塔里的时候更瘦，手很稳。',
      { if: 'flag.told_regent_truth || item.throwstone >= 1', speaker: '摄政', text: '去年在塔里我给你的那枚掷石，你留着。那是孩子抛着玩的石子，里奥内小时候我教过他，他总是接不住第三下。' },
      { if: 'flag.lied_to_regent', speaker: '摄政', text: '那天在塔里你骗了我，说他还活着。骗得好，让我多过了三个月以为他还在的日子。' },
      { if: 'flag.deserters_refused', speaker: '摄政', text: '前年你们赶回来的那些逃兵，我没有罚。跑过一次的人，第二次多半站得住。' },
      { if: 'flag.a3_terms_spoken', speaker: '摄政', text: '你替我立过一条约束，我没有守。你不必往心里去。' },
      { if: 'is.god', speaker: '摄政', text: '今晚你别来。让他们来。这是法师的事。' },
      '远处席主们的营帐一顶接一顶亮起了灯。他也看见了。',
    ],
    choices: [
      {
        text: '询问摄政：当初为什么向国王请降',
        once: true,
        effects: ['xp 60'],
        result: '他说东坎诺总归要有一个人来坐。他自己坐不了，他只会让人怕。他见过卡米尔的军队怎样待自己的兵：法师替兵挡，兵替法师守，打输了有人收尸。他说那是他这辈子唯一佩服过的事。外甥的国交到这种人手里，比交给城堡里那些人强。',
      },
      {
        text: '询问摄政：知不知道今晚会来多少人',
        once: true,
        effects: ['xp 60'],
        result: '他说知道。来八个，少了不够，你们那位国王算得很准。他又说，要是你说得上话，让年纪小的站在后面。说完他把汤喝干净，把碗扣在了石头上。',
      },
      {
        text: '起身离开，不同他道别',
        goto: 'a3_15',
      },
    ],
  },

  a3_15: {
    id: 'a3_15',
    title: '八个人',
    loc: '飞龙心 · 王军大营',
    text: [
      '入夜以后，国王在大帐里召齐了八席。王家巫师的八位席主今晚都在：国王自己，第二席克雷戈尔，管粮道和架桥的第三席埃米尔，第四席弗雷德里克，第五席{?flag.tryan_seated:特里安|茜比拉}，带着伤的第六席阿莉亚，替华庭造景的第七席里安，还有第八席维林迪尔。',
      '国王的话很短。从在银龙厅答应那个人的时候起，他就定了今晚。八个人一齐去是算过的，少一个就没有把握。埃蕾洛娜和徒弟们留在圈外，不许跟。帐子里没有人问回不回得来。',
      '出发以前，有人把东西托了出去。',
      { if: 'flag.verindir_draft', text: '维林迪尔把一卷纸交到你手里，是《法师约章》的草稿，四条，页边全是改动。他说要是他回不来，这东西得在一个肯拿它去烦陛下的人手里。{?flag.advised_refuse:他又说，那天在银龙厅，只有你同他说的是一样的话。|}' },
      { if: '!flag.verindir_draft', text: '维林迪尔把一卷纸交给了{?party.tilda:蒂尔达|随军的档房}，是他那份《法师约章》的草稿。他朝你点了点头，转身进了帐子。' },
      { if: 'flag.sword_passed', text: '弗雷德里克解下那把咒刃长剑，连鞘递给了徒弟特里安。特里安两只手接着，说等您回来再还。弗雷德里克说，先拿着。' },
      { if: 'flag.tryan_seated', text: '弗雷德里克把咒刃长剑交给了营里一个叫奥斯汀的候补少年，那是他新收的徒弟。然后特里安来了，穿着秘银胸甲，搭扣系得很正。他是来同你告别的。' },
      { if: 'flag.tryan_seated', speaker: '特里安', text: '我怕的那件事，是有一天没有人管得了我。今晚我是去帮着管住一个这样的人。你说，这算不算。' },
      { if: 'party.tryan && !flag.tryan_seated', speaker: '特里安', text: '师父说剑先让我拿着。他从来不把剑交给别人，擦都是看着我擦。' },
      { if: "origin == 'wand'", text: '你怀里有已故首座留下的候补徽记。凭着它，你可以跟进八席的圈子，没有人会拦。' },
    ],
    first: [
      { if: "var.clauses >= 1 || faction == 'law' || rep.wizards >= 2 || flag.w_told_verindir", then: [{ if: 'item.verindir_draft < 1', then: ['item +verindir_draft'] }, 'flag verindir_draft'] },
      { if: 'flag.tryan_apprenticed', then: ['flag sword_passed'] },
      { if: 'flag.tryan_seated && party.tryan', then: ['companion -tryan'] },
    ],
    choices: [
      {
        text: '回答特里安：算。今晚有七个人同你一起管',
        if: 'flag.tryan_seated',
        once: true,
        effects: ['xp 40'],
        result: '他想了想，说七个人管一个，那就同弗雷德里克教的一样：谁也不要一个人站着。他把手套戴上，朝你行了一个席主对同僚的礼，这是他第一次对你行这个礼。然后他进了帐子。',
      },
      {
        text: '跟进圈子助战',
        req: "origin == 'wand' || rep.wizards >= 3 || flag.camir_spoke", reqText: '需要候补的徽记、王家巫师声望达到 3，或者国王同你交过底',
        effects: ['flag joined_eight'],
        result: '你跟在第八个人后面出了营。没有人回头问你凭什么来。国王在营门口看了你一眼，往旁边让出了半步。',
        goto: 'a3_16',
      },
      {
        text: '守在圈外，拦住想冲进去的人',
        effects: ['flag held_perimeter'],
        result: '你带着一个营守在河滩上方的土坡上。埃蕾洛娜站在你旁边，两只手交握着。她说今晚不管听见什么，谁也不许下去，这是陛下的原话。',
        goto: 'a3_16',
      },
    ],
  },

  a3_16: {
    id: 'a3_16',
    title: '围杀',
    loc: '炽心堡下的河滩',
    text: [
      '炽心堡下的河滩上只有他一个人。他面朝你们来的方向坐着，旁边是那只扣着的碗。月亮很亮，卵石是白的。',
      '八个人散开，围了上去，每人隔着二十步，国王在正东。他们用的是卡米尔军法里的打法：瞬盾只在法术打到面前的一瞬、只朝来的方向张开，一个人挡，旁边的人趁空还手，轮着来。卡斯托纳斯的孩子管这种轮流叫掷石。',
      { if: 'flag.joined_eight', text: '你站在维林迪尔和弗雷德里克之间靠后的位置。没有人指望你伤得了他。你要做的是撑到国王的盾从八面合拢，再在哪位席主接不住的时候，替他挡一下。' },
      { if: '!flag.joined_eight', text: '你守在河滩上方的土坡上，身后是埃蕾洛娜、徒弟们和王军的一个营。你的差事是不让任何人冲下去，再把抬上来的人接住。' },
      { if: 'is.god', text: '你可以走下去。这片河滩上没有一个人拦得住你，圈子里那个人也伤不了你。' },
      '摄政站了起来。他什么也没有问，先抬了手。',
    ],
    choices: [
      {
        text: '走进圈子，站到他和八个人中间',
        if: 'is.god', tag: '神',
        effects: ['flag god_revealed', 'flag god_at_killing'],
        result: '八面盾刚亮起来。{?flag.joined_eight:你从维林迪尔和弗雷德里克中间走了出去。|你从土坡上走了下去，埃蕾洛娜伸手拦你，没有拦住。}卵石在你脚下没有响。你走到圈子正中站定，背对着八位席主，面朝那个刚抬起手的人。国王在正东喊了你一声，问你知不知道自己站在哪里。你说知道。',
        goto: 'gd_01',
      },
      {
        text: '站进圈子里你的位置，接下第一轮',
        if: 'flag.joined_eight',
        combat: {
          title: '围杀',
          intro: '八面盾依次亮了起来。他的第一击朝着国王去，第二击朝着你左边。',
          noAwe: true,
          fleeable: false,
          rounds: 5,
          roundsOutcome: 'win',
          enemies: [{ id: 'regent' }],
          allies: [{ id: 'seat_wizard', n: 2 }],
          specials: [
            {
              id: 'verindir', name: '扑到维林迪尔身前，替他挡一下', desc: '救不了他，可是你会在他身边',
              check: { skill: 'athletics', dc: 15, alt: ['acrobatics'], mods: LAST_WORDS_MODS },
              success: { text: '你替维林迪尔接下了正面的一击。第二击是从侧面来的，你够不着。他倒在你身上，手抓着你的领口，把你拉近了些。国王的盾在这时从八面合拢了。', effects: ['flag words_verindir'], end: 'win' },
              fail: LAST_WORDS_FAIL,
            },
            {
              id: 'frederic', name: '扑到弗雷德里克身前，替他挡一下', desc: '救不了他，可是你会在他身边',
              check: { skill: 'athletics', dc: 15, alt: ['acrobatics'], mods: LAST_WORDS_MODS },
              success: { text: '你撞开了朝弗雷德里克去的那一击，自己滚出去很远。等你爬回来，他单膝跪着，剑插在卵石里，胸甲从中间裂开了。他看见是你，开了口。国王的盾在这时从八面合拢了。', effects: ['flag words_frederic'], end: 'win' },
              fail: LAST_WORDS_FAIL,
            },
            {
              id: 'cregor', name: '扑到克雷戈尔身前，替他挡一下', desc: '救不了他，可是你会在他身边',
              check: { skill: 'athletics', dc: 15, alt: ['acrobatics'], mods: LAST_WORDS_MODS },
              success: { text: '克雷戈尔的盾张得比谁都准，他已经替旁边的埃米尔多接了两轮。你替他挡下了第三轮，第四轮穿过了你们两个人。他坐在地上，烧伤过的半边脸朝着你，笑了一下。国王的盾在这时从八面合拢了。', effects: ['flag words_cregor'], end: 'win' },
              fail: LAST_WORDS_FAIL,
            },
            {
              id: 'emil', name: '扑到埃米尔身前，替他挡一下', desc: '救不了他，可是你会在他身边',
              check: { skill: 'athletics', dc: 15, alt: ['acrobatics'], mods: LAST_WORDS_MODS },
              success: { text: '埃米尔跑不快，他是八个人里最不像战斗法师的一个。你把他扑倒，头顶那一击过去了，地上的火没有过去。他躺在你旁边喘气，一只手在摸自己的左边口袋。国王的盾在这时从八面合拢了。', effects: ['flag words_emil'], end: 'win' },
              fail: LAST_WORDS_FAIL,
            },
          ],
          win: { effects: ['xp 500'], goto: 'a3_17' },
          lose: { effects: ['hp =1', 'flag a3_woke_late'], goto: 'a3_17' },
        },
      },
      {
        text: '盯住河滩，看清圈子里的每一轮',
        if: '!flag.joined_eight',
        once: true,
        check: { skill: 'perception', dc: 14, mods: [{ if: 'is.caster', n: 1, why: '你看得懂盾是替谁张的' }] },
        ok: {
          text: '盾一面接一面地亮，同操演时一样齐。第一个倒下的是克雷戈尔。他一辈子看不上瞬盾，今晚他的盾张得比谁都准，替身边的埃米尔多接了两轮。然后是埃米尔。每一个人倒下的时候，都正在替旁边的人挡。',
          effects: ['flag a3_saw_ring', 'xp 80'],
        },
        fail: {
          text: '河滩上的光太乱。你只看得见盾亮了又灭，人影一个一个矮下去，分不清倒下的是谁。一道偏出来的火擦过土坡，燎了你的半边身子。',
          effects: ['hp -5'],
        },
      },
      {
        text: '拦住要冲下河滩的特里安',
        if: '!flag.joined_eight && party.tryan',
        once: true,
        check: { skill: 'persuasion', dc: 13, alt: ['athletics'], mods: [{ if: 'approval.tryan >= 3', n: 2, why: '他肯听你的' }] },
        ok: {
          text: '你抓住了他的胳膊。他挣了一下，说师父在下面。你说你师父把剑给了你，就是不要你下去。他站住了，全身都在抖，攥着剑柄的手指节发白。',
          effects: ['approval tryan +1'],
        },
        fail: {
          text: '他甩开你冲了下去，没跑出三十步就被一道余波掀倒，左臂从肩到肘烧掉了一层皮。两个徒弟把他拖了回来。他醒来第一句话问的是师父。',
          effects: ['approval tryan -1'],
        },
      },
      {
        text: '抢救抬上土坡的维林迪尔',
        if: '!flag.joined_eight',
        check: { skill: 'medicine', dc: 14, party: true, mods: [{ if: 'flag.a3_saw_ring', n: 1, why: '你看清了他伤在哪里' }] },
        ok: { text: '你撕开他的甲带，按住了伤口。血止不住，你同他都清楚。他抓着你的手腕，把你拉近了些，说了一句话，说得很慢，怕你记错。', effects: ['flag words_verindir', 'xp 80'], goto: 'a3_17' },
        fail: { text: '他被抬上来的时候已经说不出话了。你按着他的伤口，直到有人把你的手拿开。', goto: 'a3_17' },
      },
      {
        text: '抢救抬上土坡的弗雷德里克',
        if: '!flag.joined_eight',
        check: { skill: 'medicine', dc: 14, party: true, mods: [{ if: 'flag.a3_saw_ring', n: 1, why: '你看清了他伤在哪里' }] },
        ok: { text: '他的胸甲从中间裂开了，你把它卸下来，才看见里面的伤。他一直很清醒，看了看土坡上的人，像是在找谁，然后对你说了一句话。', effects: ['flag words_frederic', 'xp 80'], goto: 'a3_17' },
        fail: { text: '他的胸甲从中间裂开了。你还没有把搭扣解完，他的手就从剑柄上滑了下去。', goto: 'a3_17' },
      },
      {
        text: '抢救抬上土坡的克雷戈尔',
        if: '!flag.joined_eight',
        check: { skill: 'medicine', dc: 14, party: true, mods: [{ if: 'flag.a3_saw_ring', n: 1, why: '你看清了他伤在哪里' }] },
        ok: { text: '克雷戈尔不让你碰他的伤，说烧过一次的人知道这次有多重。他让你把耳朵凑过去，说完那句话，又瞪了你一眼，要你记住后半句。', effects: ['flag words_cregor', 'xp 80'], goto: 'a3_17' },
        fail: { text: '克雷戈尔是第一个被抬上来的。你跪下去的时候，他烧伤过的那半边脸已经没有了血色。', goto: 'a3_17' },
      },
      {
        text: '抢救抬上土坡的埃米尔',
        if: '!flag.joined_eight',
        check: { skill: 'medicine', dc: 14, party: true, mods: [{ if: 'flag.a3_saw_ring', n: 1, why: '你看清了他伤在哪里' }] },
        ok: { text: '埃米尔喘得厉害，你把他扶起来靠在弹药箱上，他才说得出话。他一只手按着左边的口袋，把那句话说完，像交代了一件大事，松了一口气。', effects: ['flag words_emil', 'xp 80'], goto: 'a3_17' },
        fail: { text: '埃米尔喘得厉害，嘴唇一直在动，一只手按着左边的口袋。你没有听清一个字。', goto: 'a3_17' },
      },
    ],
  },

  a3_17: {
    id: 'a3_17',
    title: '五个',
    date: '1689年银现月30日',
    text: [
      { if: 'flag.a3_woke_late', text: '你醒来时已经结束了。有人把你拖到了土坡下面，你的耳朵里还在响。' },
      '天亮的时候，河滩上躺着六个人。摄政死了，脸朝着西边，死得很安静，身上看不出伤。那只碗还扣在他旁边的石头上。',
      '席主死了五个：克雷戈尔，埃米尔，弗雷德里克，维林迪尔，还有第五席的{?flag.tryan_seated:特里安|茜比拉}。五个人倒在五个地方，有两个到死还保持着张盾的姿势。站着的只有三个：国王，阿莉亚，里安。',
      '国王的半边身子烧伤了，手一直在抖，不肯让人扶。他把活着的人一个一个看过去，然后开了口。',
      { speaker: '卡米尔', text: '从今天起，东坎诺没有别的国了。' },
      { if: 'flag.words_verindir', text: '维林迪尔最后的话是对你说的：“草稿第二条，把‘士兵’改成‘任何人’。”' },
      { if: 'flag.words_frederic', text: '弗雷德里克最后的话是：“告诉他，剑不要擦得太亮。”' },
      { if: 'flag.words_cregor', text: '克雷戈尔最后的话是：“盾管用。别告诉他们是我说的。”' },
      { if: 'flag.words_emil', text: '埃米尔最后的话是：“桥的账在我左边口袋里，还没付。”' },
      { if: 'flag.tryan_seated', text: '特里安躺在圈子的西北角，是八个人里离摄政最近的一个。秘银胸甲还是新的，搭扣系得很正。他才十七岁，去年冬天刚补上这个席位。他怕了那么多年的那件事，到最后也没有发生。' },
      { if: 'party.tryan && !flag.tryan_seated', text: '特里安站在弗雷德里克的遗体旁边，手里是那把剑。他把师父的眼睛合上，又把师父握剑的那只手放平了。' },
      { if: 'is.god && party.tryan && !flag.tryan_seated', speaker: '特里安', text: '八个人去杀一个人，死了五个。你一个人就够了。你没有下去，是要他们自己把自己的事办完，这个我想通了。办完了是这个价钱。下一次，我请你下去。' },
    ],
    first: [
      'flag regent_dead', 'flag five_dead',
      { if: 'flag.tryan_seated', then: ['flag tryan_dead', 'quest q_tryan fail'], else: ['quest q_tryan done'] },
      { if: 'rep.royal >= 4 || flag.joined_eight', then: ['flag camir_trust'] },
    ],
    choices: [
      {
        text: '替五位席主收殓，把秘银胸甲一副一副解下来',
        effects: ['rep wizards +1'],
        result: '秘银胸甲要传给下一任席主，照规矩得由活着的人亲手解。阿莉亚的手使不上力，是你同里安解的。{?flag.tryan_seated:特里安的那一副最轻，里衬上还留着铺子的粉笔记号。|茜比拉的那一副最亮，里衬上绣着乌安塞德家的家纹。}五副胸甲并排放在军旗上，太阳出来以后晃得人睁不开眼。',
        goto: 'a3_18',
      },
      {
        text: '替摄政收殓，把那只碗同他埋在一起',
        effects: ['rep realms +1', 'rep wizards -1'],
        result: '没有人肯碰他。你同两个飞龙心的降兵在河滩上方掘了坑，没有立碑，把那只碗放在了他手边。{?item.throwstone >= 1:那枚掷石你想了想，没有放进去。|}你们走远以后，有几个本地人过来，在土堆上放了一顶旧军帽。',
        goto: 'a3_18',
      },
      {
        text: '走过去扶住国王',
        effects: ['rep royal +1'],
        result: '他让你扶了。他的手抖得厉害，隔着袖子都觉得出烫。他说五个人的家里今天就要去信，由他亲笔写，可他的右手眼下握不住东西，要你替他研墨、按住纸。第一封是写给克雷戈尔的女儿的。',
        goto: 'a3_18',
      },
    ],
  },

  a3_18: {
    id: 'a3_18',
    title: '回程',
    loc: '飞龙心到卡斯托纳斯的路上',
    date: '1689年哈兰娜月',
    text: [
      '哈兰娜月，王军往回走。飞龙心的农民站在路边看，没有人欢呼，也没有人躲。集市照常开，收税的换成了王军的书记，税额同去年一样。五副秘银胸甲装在一辆车上，盖着军旗，走在队伍中间。',
      { if: 'flag.words_cregor', text: '克雷戈尔的话你没有告诉任何人。军中的老兵说起他，还是说他一辈子看不上瞬盾。' },
      { if: 'flag.words_emil', text: '你从埃米尔左边的口袋里找到了那张账单，是艾伦河上一座浮桥的木料钱。你把它交给了军需官，军需官当天就付了。' },
      { if: 'flag.aux_refused', text: '路过下游的渡口时，村里人给守过渡口的林墙兵送来一筐鸡蛋。{?party.zathra:扎斯拉让人照价付了钱，蛋分给了伤兵。|}' },
      { if: 'flag.hid_heir', text: '你路过了那座庄园。厨娘在院子里晒面粉，一个孩子蹲在旁边赶麻雀。她看见你，把孩子往身后拉了拉。' },
      { if: 'flag.heir_listed', text: '你路过了那座庄园。大门钉死了，门上贴着王军的封条。' },
      { if: 'party.tryan', speaker: '特里安', text: '回去以后他们要我接师父的席。我还是怕，只是怕的东西换了。从前我怕没有人管我，现在管过我的人都躺在那辆车上。' },
      { if: 'party.edith', speaker: '伊迪丝', text: '我的报告写好了一半。他们的纪律是真的，五个人为它死在自己的阵位上，我亲眼看见了。另一半我还写不出来：下命令的那个人，谁来给他下命令。' },
      { if: 'party.tilda', speaker: '蒂尔达', text: '五位席主的卒年我都登了，是同一天。摄政那一栏没有名字可写，我写的是“飞龙心摄政，名讳不详”。飞龙心的贵族名册我也抄了一份，三百多户，后面都是同一个注。' },
      { if: 'party.zathra', speaker: '扎斯拉', text: '飞龙心空出来的地要有人种。陛下要是肯把河谷的荒地分给退伍的辅兵，我的人就没有白来。这话我会当面同他说，说的时候带着纸。' },
    ],
    first: ['level 8', 'quest q_main stage 6'],
    choices: [
      {
        text: '走在装胸甲的车旁边，护送它进城',
        effects: ['rep wizards +1'],
        result: '你跟着那辆车走完了全程。过白墙西门的时候，守门的兵认出了军旗下面的东西，一排人摘了帽子。卡斯托纳斯的城门已经看得见了，八席厅里有五把椅子在等人。',
        goto: 'f_01',
      },
      {
        text: '走在队尾，同遣散回乡的飞龙心降兵一路',
        effects: ['rep realms +1', 'rep folk +1'],
        result: '降兵沿路一批一批地离队，各回各的村子。有人问你，新国王收不收过路钱。你说不收，他们不大相信，说飞龙心收了一百年。过白墙西门的时候队尾只剩王军的人了，卡斯托纳斯的城门已经看得见。',
        goto: 'f_01',
      },
    ],
  },
};
