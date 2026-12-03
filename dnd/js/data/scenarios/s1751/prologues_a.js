// 这是骨架。带“（待写”的文字都要换成正文，检定和战斗的占位要换成真正的 check 和 combat。
// 骨架和大纲不一致的地方以大纲为准，并写进交付说明。
// 范围：BIBLE.md §11.1 守庙人序章（p_keeper_01—08）、§11.2 猎灵人序章（p_hunter_01—08）。大纲里的 hp 增减骨架没有写，注在选项上一行，写正文时补上 hp 效果。

export const SCENES = {
  // ======================== §11.1 守庙人序章：不许下去的门 ========================

  p_keeper_01: {
    id: 'p_keeper_01',
    title: '第三颗黑下去',
    chapter: '序章 · 守庙人',
    loc: '天楼高庙外殿', date: '1750年12月12日夜',
    text: ['（待写）一句话提要：石龙右爪九槽只剩六点亮光，殿外人群以为龙像要倒，主角先清出殿门。书记请主角在仍写七颗的旧巡查表上签名，签了当场领十钱夜值奖金，拒签则另写六颗并署名、给值班添事。签名的意思是承认自己亲眼看过什么。'],
    first: ['quest q_main start', 'codex tianlou', 'codex high_temples', 'codex temple_heart'],
    choices: [
      // 签表标记供 p_keeper_02 与 a2_03 读取（a2_03 公开勘误，乡民声望-1，钥匙照发）
      { text: '（待写）签下旧表，让这班值守按时交差', effects: ['flag p_keeper_register_signed', 'gold +10', 'rep tianlou +1'], goto: 'p_keeper_02' },
      // 不设签表标记，不领十钱。a2_03 用当夜原件证明首次报告准确，天楼声望+1
      { text: '（待写）拒签旧数，另写六颗并署自己的名', effects: ['rep tianlou -1'], goto: 'p_keeper_02' },
    ],
  },

  p_keeper_02: {
    id: 'p_keeper_02',
    title: '换过的封泥',
    loc: '天楼高庙库房门外', date: '1750年12月13日',
    text: ['（待写）一句话提要：签过旧表时日班已把七改成六，主角的旧签名却没撤下，拒签者的六颗记录连同退回的旧表一起归档（读 flag.p_keeper_register_signed）。库房门上的封泥有两层颜色，下层沾黑砂、上层仍软。值库老人肯交钥匙核对，主角决定亲手揭封泥还是请老人当面重封作见证。'],
    first: ['codex high_philosophy'],
    choices: [
      // 检定：investigation DC10
      { text: '（待写·检定成功）沿裂口揭下两层封泥', effects: ['flag p_keeper_seal_saved'], goto: 'p_keeper_03' },
      // 失败：大纲写 hp-2，正文补上
      { text: '（待写·检定失败）沿裂口揭下两层封泥', goto: 'p_keeper_03' },
      { text: '（待写）请老人当面重封并写下时刻', effects: ['rep tianlou +1'], goto: 'p_keeper_03' },
    ],
  },

  p_keeper_03: {
    id: 'p_keeper_03',
    title: '石板下面的人',
    loc: '天楼高庙外层检修廊', date: '1750年12月14日',
    text: ['（待写）一句话提要：检修廊的旧盖板压住搬灰工人的小腿，工头先要搬走印库号的袋子。主角决定自己垫腿抬人，还是花钱借支架叫齐人手。有完整封泥时一并当众登记（读 flag.p_keeper_seal_saved）。'],
    first: ['codex ward_network'],
    choices: [
      // 大纲写 hp-2，正文补上
      { text: '（待写）先用自己的外衣垫住他的腿', effects: ['rep commons +1', 'flag p_keeper_worker_saved'], goto: 'p_keeper_04' },
      { text: '（待写）叫齐搬灰工再抬盖板', effects: ['gold -6', 'flag p_keeper_worker_saved'], goto: 'p_keeper_04' },
    ],
  },

  p_keeper_04: {
    id: 'p_keeper_04',
    title: '守住一盏灯',
    loc: '天楼高庙检修廊口', date: '1750年12月15日夜',
    text: ['（待写）一句话提要：伤工的妹妹来送粥，伤工说墙缝里有灯油味。廊顶落砂，几名工人困在门槛内，主角要决定怎样把人带出来。认出伤工的段落读 flag.p_keeper_worker_saved。'],
    choices: [
      // 大纲写 hp-2，正文补上
      { text: '（待写）用撑木顶住门楣', effects: ['rep commons +1'], goto: 'p_keeper_05' },
      { text: '（待写）拆下外库门做滑板', effects: ['rep tianlou -1'], goto: 'p_keeper_05' },
      { text: '（待写·神）让石与伤处归位', tag: '神', if: 'is.god', once: true, effects: ['flag p_keeper_god_shelter', 'world folk +2'], goto: 'p_keeper_05' },
    ],
  },

  p_keeper_05: {
    id: 'p_keeper_05',
    title: '雾里的拾灰人',
    loc: '天楼高庙灰房', date: '1750年12月16日',
    text: ['（待写）一句话提要：缠着蓝雾的小灵在灰房扑向灯火，工人急着封门，主角还在门内。主角决定护灯驱灵，还是掀帘随工人退出。本场只到灰房，未抵达封着庙心的内室。'],
    choices: [
      // 战斗：s1751_mistling×1（§16.3），一级。special「掀开排水盖」athletics DC10，成功积水带小灵退出、end:win，失败自身受1d4钝击
      { text: '（待写·战斗胜）护住灯，赶它离开灰房', effects: ['rep commons +1'], goto: 'p_keeper_06' },
      // 败或逃：损失绷带1份，没有绷带则 hp-2（hp 正文补上）
      { text: '（待写·战斗败）护住灯，赶它离开灰房', effects: [{ if: 'item.bandage >= 1', then: ['item -bandage'] }], goto: 'p_keeper_06' },
      // 不战：大纲写 hp-3，正文补上
      { text: '（待写）掀掉灰帘，随工人退出去', effects: ['gold -5'], goto: 'p_keeper_06' },
    ],
  },

  p_keeper_06: {
    id: 'p_keeper_06',
    title: '门外的三个名字',
    loc: '天楼高庙外门', date: '1750年12月19日午后',
    text: ['（待写）一句话提要：停火使团进城，差役陪三米高的鬼居随员到高庙外门，说明名单准他进城、不准他走近高庙。来客在门槛外报名希纳加·卡西拉，自称替龙令看庙，隔着关着的门念出大矛宫、坚墙、剑虚寺，三颗熄灭的宝石一颗不差，只问名字是否记对。他始终由差役陪同，未跨门槛。神迹线读 flag.p_keeper_god_shelter，原伤工自行走来关上侧门，已不再跛行。'],
    first: ['codex azjakuma', 'codex devouring_path', 'codex genchu', 'codex korashi'],
    choices: [
      { text: '（待写）请差役当众说清他不能跨哪道门', effects: ['rep tianlou +1'], goto: 'p_keeper_07' },
      { text: '（待写）逐座问他为何知道那三颗已经熄灭', effects: ['rep dragon +1'], goto: 'p_keeper_07' },
    ],
  },

  p_keeper_07: {
    id: 'p_keeper_07',
    title: '墙里的回声',
    loc: '天楼高庙地下检修廊', date: '1750年12月19日夜',
    text: ['（待写）一句话提要：主角换班下到地下检修廊，循敲墙声找到拿木柄击墙、贴耳听石的搬运工，铜尺夹在袖口，身上没有当夜工班号牌。尺上刻的是墙厚与回声间隔，料具借用单领用人一栏仍空着。保住封泥时补封时刻与他声称的进廊时间冲突（读 flag.p_keeper_seal_saved），仍不给第二幕的买主或钻道标记。无论主角怎样追问，他都借口叫领班，趁主角回头招呼守卫时溜上楼梯。'],
    choices: [
      // 检定：investigation DC11。成败都写他借口叫领班、趁主角招呼守卫溜上楼梯
      { text: '（待写·检定成功）拿借用单对照他尺上的刻痕', effects: ['rep cannorians +1'], goto: 'p_keeper_08' },
      { text: '（待写·检定失败）拿借用单对照他尺上的刻痕', effects: ['rep tianlou -1'], goto: 'p_keeper_08' },
      { text: '（待写）叫当值工头下来认他属于哪一班', effects: ['gold -6'], goto: 'p_keeper_08' },
    ],
  },

  p_keeper_08: {
    id: 'p_keeper_08',
    title: '往城里去',
    loc: '天楼高庙山门', date: '1750年12月20日清晨',
    text: ['（待写）一句话提要：昨夜从检修廊溜走的搬运者躲到天亮，趁晨班换岗混到山门，带着行囊上了空车，混进运粮车队，只留下门槛上的铜尺。伤工来送行（神迹线读 flag.p_keeper_god_shelter，自己提工具箱），主角决定先去学士坊还是随工人的车进城。'],
    first: ['level 2'],
    choices: [
      { text: '（待写）带着铜尺去找学士坊', effects: ['rep tianlou +1'], goto: 'a1_01' },
      { text: '（待写）先随工人的车进城', effects: ['rep commons +1'], goto: 'a1_01' },
    ],
  },

  // ======================== §11.2 猎灵人序章：雾从田的另一边来 ========================

  p_hunter_01: {
    id: 'p_hunter_01',
    title: '霜下的稻茬',
    chapter: '序章 · 猎灵人',
    loc: '坚墙高庙附近村舍', date: '1750年12月12日',
    text: ['（待写）一句话提要：雇主摊开一捏就碎的稻茬，约定完工付十二钱（本场不发）。田沟结着蓝雾，孩子说碗底有人说话。主角先讲清能做到什么，再决定先查田仓还是先问屋里的小灵。'],
    first: ['quest q_main start', 'codex spirit_hunters'],
    choices: [
      { text: '（待写）先清点受害的田与仓', effects: ['rep commons +1'], goto: 'p_hunter_02' },
      { text: '（待写）先请屋里说话的小灵回答', effects: ['rep spirits +1'], goto: 'p_hunter_02' },
    ],
  },

  p_hunter_02: {
    id: 'p_hunter_02',
    title: '沟底的蓝痕',
    loc: '坚墙庙外田沟', date: '1750年12月12日上午',
    text: ['（待写）一句话提要：主角沿田沟向坚墙走，小灵把农具推到脚边像在搬家。旧石道只通到堵死的外墙排水口。主角决定自己辨雾的来路，还是付钱请修渠的人带路。'],
    first: ['codex temple_jiantsiang'],
    choices: [
      // 检定：survival DC10，狗头人 +2
      { text: '（待写·检定成功）沿湿痕辨出雾的来路', effects: ['flag p_hunter_blue_trace', 'rep spirits +1'], goto: 'p_hunter_03' },
      // 失败：大纲写 hp-2，正文补上
      { text: '（待写·检定失败）沿湿痕辨出雾的来路', goto: 'p_hunter_03' },
      { text: '（待写）请村里修渠的人带路', effects: ['gold -6', 'flag p_hunter_blue_trace'], goto: 'p_hunter_03' },
    ],
  },

  p_hunter_03: {
    id: 'p_hunter_03',
    title: '半颗星',
    loc: '坚墙高庙前院', date: '1750年12月12日中午',
    text: ['（待写）一句话提要：守外院的虎人是希纳加的下属，查过主角受雇的缘由后领人看外院沟口，说庙祝明日回来会亲自掌灯带路。他无权撤最底层的军封，但不封主庙、不要求军书。上场未确认雾源时（读 !flag.p_hunter_blue_trace），主角在外院沟口亲见蓝雾从内廊排水缝流出。希纳加尚未出场。主角决定请看庙人替村里留记录，还是临摹壁画上被送进庙的形体。'],
    first: ['codex high_temples', 'codex dragon_command'],
    choices: [
      { text: '（待写）请看庙人替村里留一份记录', effects: ['flag p_hunter_blue_trace', 'rep commons +1'], goto: 'p_hunter_04' },
      { text: '（待写）把送入庙中的形体逐个描下来', effects: ['flag p_hunter_blue_trace', 'rep spirits +1'], goto: 'p_hunter_04' },
    ],
  },

  p_hunter_04: {
    id: 'p_hunter_04',
    title: '粮仓门口的供饭',
    loc: '坚墙庙外村仓', date: '1750年12月12日傍晚',
    text: ['（待写）一句话提要：小灵闻到守门军士腰间的寇拉希便退到碗后，不肯穿过围住仓门的人群。供饭老人过冬只剩两袋米，请主角别让它再进粮仓。村外有间废窑可借，要主角自费修门铺草，也要雇主接受它住在村边。主角决定驱走它按原约交差，还是租窑安置。决定在下一场惊乱后落实。'],
    choices: [
      // 不设安置标记。雇主给介绍信，a1_04 首次到场乡民声望+1（a1_04 读 !flag.p_hunter_spirit_sheltered）
      { text: '（待写）把小灵赶出粮仓，按原约办完这件事', effects: ['rep commons +1'], goto: 'p_hunter_05' },
      // 安置标记供 p_hunter_05、p_hunter_07、a1_04 读取，白苇入队时好感+1（a1_shelter_credited 防重）
      { text: '（待写）租下废窑，替它铺一处避冬的地方', effects: ['gold -8', 'rep spirits +1', 'flag p_hunter_spirit_sheltered'], goto: 'p_hunter_05' },
      // 神迹只补这户冬食，留在本场，仍须选驱离或安置
      { text: '（待写·神）让这户的稻粒重新结米', tag: '神', if: 'is.god', once: true, effects: ['flag p_hunter_god_grain', 'world folk +2', 'rep spirits +1'] },
    ],
  },

  p_hunter_05: {
    id: 'p_hunter_05',
    title: '受惊的小灵',
    loc: '坚墙庙外村仓后墙', date: '1750年12月13日清晨',
    text: ['（待写）一句话提要：缠着蓝雾的小灵从仓后扑来，雇主来不及撤走。主角决定守住后门让雇主撤出，还是背起雇主翻墙。胜败都让它退进仓后空陶罐，随后兑现上一场的处置：有安置标记把陶罐与干草送到废窑，没有则把它赶到村外沟地（读 flag.p_hunter_spirit_sheltered）。战斗与退避都不改变蓝痕标记，也不更换已选的安置决定。'],
    choices: [
      // 战斗：s1751_mistling×1（§16.3），一级。special「撒开香灰」religion DC10，成功全敌1d6光耀，失败自身1d4寒冷
      { text: '（待写·战斗胜）守住后门，给雇主撤出去', effects: ['rep commons +1'], goto: 'p_hunter_06' },
      // 败或逃：村民帮着关门，从本次报酬扣10钱补粮
      { text: '（待写·战斗败）守住后门，给雇主撤出去', effects: ['flag p_hunter_pay_reduced'], goto: 'p_hunter_06' },
      // 不战：大纲写 hp-3，正文补上
      { text: '（待写）背起雇主翻过低墙', effects: ['world folk -1'], goto: 'p_hunter_06' },
    ],
  },

  p_hunter_06: {
    id: 'p_hunter_06',
    title: '掌灯的人',
    loc: '坚墙高庙上层至军封前', date: '1750年12月13日午后',
    text: ['（待写）一句话提要：希纳加·卡西拉回到坚墙，听虎人报告后先问主角吃过饭没有，亲自提灯带看自己看管的上两层，库室、回廊、排水槽都不遮掩。主角看见蓝雾从通往下层的石缝挤出（读 flag.p_hunter_blue_trace 指出同一雾源）。到最下层台阶他停在龙令军封前，只准站在封条外看，同时主动借两名军士去修村仓。他今晚离开坚墙，后日到剑虚寺。'],
    // 仍缺蓝痕标记时在上层石缝无骰补设（§14.4 兜底）
    first: ['codex genchu', 'codex azjakuma', 'codex devouring_path', 'codex korashi', 'flag p_hunter_blue_trace'],
    choices: [
      { text: '（待写）当场记下封条编号，请他见证雾从哪里来', effects: ['rep tianlou +1'], goto: 'p_hunter_07' },
      { text: '（待写）问最底层装的是什么，请他先补救村仓', effects: ['rep commons +1'], goto: 'p_hunter_07' },
    ],
  },

  p_hunter_07: {
    id: 'p_hunter_07',
    title: '该收多少工钱',
    loc: '坚墙庙外雇主家', date: '1750年12月14日清晨',
    text: ['（待写）一句话提要：军士把仓门补好，田沟里的雾还在。有安置标记时主角先看见废窑门里晾出的干草，驱离路线由雇主确认小灵昨夜没再进仓（读 flag.p_hunter_spirit_sheltered）。雇主把十二钱放在桌上，旁边是孩子过冬的米。主角决定照约收足还是只收六钱。村仓战败时先扣补粮款（读 flag.p_hunter_pay_reduced），神补过冬米时先端出新米饭（读 flag.p_hunter_god_grain）。'],
    choices: [
      // 检定：persuasion DC10。扣补粮款时毛额12钱实际到账2钱
      { text: '（待写·检定成功）照约收足，再教他们避开雾沟', effects: [{ if: 'flag.p_hunter_pay_reduced', then: ['gold +2'], else: ['gold +12'] }, 'flag p_hunter_villagers_paid', 'rep commons +1'], goto: 'p_hunter_08' },
      { text: '（待写·检定失败）照约收足，再教他们避开雾沟', effects: [{ if: 'flag.p_hunter_pay_reduced', then: ['gold +2'], else: ['gold +12'] }, 'flag p_hunter_villagers_paid', 'rep commons -1'], goto: 'p_hunter_08' },
      // 扣补粮款时6钱全用于补粮，实际到账0钱。不足的4钱不记欠款，以后也不追（二-19）
      { text: '（待写）只收六钱，余下留作看沟的灯油', effects: [{ if: '!flag.p_hunter_pay_reduced', then: ['gold +6'] }, 'rep commons +1'], goto: 'p_hunter_08' },
    ],
  },

  p_hunter_08: {
    id: 'p_hunter_08',
    title: '带去天楼的一句话',
    loc: '坚墙至天楼官道', date: '1750年12月14日启程，19日抵达',
    text: ['（待写）一句话提要：主角随运菜的车往天楼，沿途在三个驿村歇脚，12月19日晚抵达，次日才去学士坊。雇主追到村口把稻茬包好交给主角。车上的人说起石龙有三颗宝石黑了，坚墙是其中一颗。足额收款与减半收款各得一句叮嘱（读 flag.p_hunter_villagers_paid）。主角决定先去高庙问讯还是先在市口找同业。'],
    first: ['level 2'],
    choices: [
      { text: '（待写）请车夫带自己去高庙问讯', effects: ['rep tianlou +1'], goto: 'a1_01' },
      { text: '（待写）先在市口找同业打听', effects: ['rep spirits +1'], goto: 'a1_01' },
    ],
  },
};
