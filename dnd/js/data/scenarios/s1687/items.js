// s1687《八席》/ items.js：本剧本专用的剧情物品（圣经第 14.2 节）。格式见 docs/DATA_GUIDE.md。
export const ITEMS = {
  candidate_sigil: {
    id: 'candidate_sigil', name: '候补徽记', relic: true, value: 0,
    desc: '王家巫师发给候补的银徽，背面刻着带你的那位席主的名字。你这一枚刻的是已故首座阿尔瓦里昂。',
  },
  liaison_commission: {
    id: 'liaison_commission', name: '联络官委任状', relic: true, value: 0,
    desc: '安卡迪亚军官议会开给你的委任状，总队长亨里克签的字。凭它可以在议会里发言，也能证明你是替一个共和国来的。',
  },
  court_mask: {
    id: 'court_mask', name: '华庭假面', slot: 'trinket', relic: true, value: 0,
    passives: { skill: { deception: 1, performance: 1 } },
    desc: '华庭的客厅游戏和假面舞会上戴的半脸面具，漆成银色。佩戴时欺瞒和表演检定 +1。',
  },
  lung_draught: {
    id: 'lung_draught', name: '定肺剂', value: 40,
    desc: '洪裔济院配的药，味道很苦。溺亡发作时喝下去，能把涌进肺里的水压住一阵。恢复 1d8+2 点生命，并解除中毒、冻僵和虚弱。',
    use: { target: 'ally', heal: '1d8+2', cleanse: ['poisoned', 'chilled', 'weakened'] },
  },
  sealed_will: {
    id: 'sealed_will', name: '封缄的遗诏', relic: true, value: 0,
    desc: '老国王里凯恩的遗诏，封蜡是旧议会的样式，没有拆过。推举那天它没有被宣读。',
  },
  tribunal_record: {
    id: 'tribunal_record', name: '八席裁断录', relic: true, value: 0,
    desc: '下士托曼一案的裁断抄本，维林迪尔让书记抄给你的。法师杀了平民该怎么判，眼下没有成文的法，只有这一张纸可以照。',
  },
  royal_commission: {
    id: 'royal_commission', name: '御前差遣状', relic: true, value: 0,
    desc: '国王卡米尔给你的差遣状，准你以他的名义办差。王军的军官和各地的官吏见了它要回话。',
  },
  black_pamphlet: {
    id: 'black_pamphlet', name: '《黑色教义》小册子', relic: true, value: 0,
    desc: '从王军营房里搜出来的印本，十二页。它讲一个不拜神的法师国：最强的法师坐在骷髅王座上，八位侍从辅佐，死人替活人打仗。',
  },
  ungul_writ: {
    id: 'ungul_writ', name: '国王的许诺书', relic: true, value: 0,
    desc: '国王盖了印的字据：战事了结之日，恢复林木之墙君主的王号，被掳走的林墙兽人造册放还。扎斯拉要的就是这张纸。',
  },
  throwstone: {
    id: 'throwstone', name: '掷石', relic: true, value: 0,
    desc: '卡斯托纳斯的孩子玩掷石游戏用的石子，一面磨得很光。这一枚是飞龙心摄政在焦塔里给你的。',
  },
  verindir_draft: {
    id: 'verindir_draft', name: '约章草稿', relic: true, value: 0,
    desc: '维林迪尔写了两年的《法师约章》手稿，一共四条，页边有他改过的字。',
  },
  frederic_sword: {
    id: 'frederic_sword', name: '弗雷德里克的咒刃', relic: true, value: 0,
    weapon: { dmg: '1d8', type: 'slashing', props: ['versatile', 'casting'], bonus: 1 },
    desc: '席主弗雷德里克用了三十年的咒刃长剑，剑身不亮。命中和伤害 +1，可以当施法器用。',
  },
  ancardi_rifle: {
    id: 'ancardi_rifle', name: '军校造步枪', value: 260,
    weapon: { dmg: '1d12', type: 'piercing', props: ['ranged', 'two_handed'], bonus: 1 },
    desc: '安卡德军校的枪坊造的线膛步枪，装填比燧发步枪快，打得也准。命中和伤害 +1。',
  },
  otash_flask: {
    id: 'otash_flask', name: '林墙火油', value: 90,
    desc: '林墙火兵用的火油罐。扔出去以后，所有敌人受到 2d6 火焰伤害，敏捷豁免成功则减半，失败的还会着火。',
    use: { target: 'enemies', dmg: '2d6', dmgType: 'fire', save: { abil: 'dex', dc: 13, half: true }, apply: { cond: 'burning', turns: 2 }, outside: false },
  },
  // ---- 改写线（docs/design/s1687/rewrite.md 第 6 节）
  compact_draft: {
    id: 'compact_draft', name: '《约法》草本', relic: true, value: 0,
    desc: '七条。前四条是维林迪尔的《法师约章》，后三条是你加的：元首先向约法起誓，各邦照订约时的条件并入，加税和出兵过白墙要经会议表决。',
  },
  compact_seal: {
    id: 'compact_seal', name: '约法之印', slot: 'trinket', relic: true, value: 0,
    passives: { skill: { persuasion: 1, insight: 1 } },
    desc: '努尔塞德的约法会议当场刻给你的印，铜的，印面是一本摊开的书。佩戴时说服和察言观色检定 +1。',
  },
  regicide_list: {
    id: 'regicide_list', name: '弑君名单', relic: true, value: 0,
    desc: '飞龙心摄政在焦塔里报给你的十一个名字，领头的是卡拉斯·西尔·塔纳伦伯爵。他说别的人没有动手，只是没有拦。',
  },
  rione_knight: {
    id: 'rione_knight', name: '里奥内的棋子', relic: true, value: 0,
    desc: '一枚木头刻的马，飞龙心的少年国王托你带给他舅舅的。他下棋开局总是先动马。',
  },
  camir_wand: {
    id: 'camir_wand', name: '卡米尔的手杖', relic: true, value: 0,
    weapon: { dmg: '1d6', type: 'bludgeoning', props: ['casting'], bonus: 1 },
    desc: '卡米尔用了十年的手杖，白蜡木的，握手的地方磨得发亮。他在纸坊原上把它放在了约法上。命中和伤害 +1，可以当施法器用。',
  },
};
