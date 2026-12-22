// s1687《八席》/ items.js：本剧本专用的物品（ROUTES.md 第 8.2 节）。格式见 docs/DATA_GUIDE.md。
export const ITEMS = {
  candidate_sigil: {
    id: 'candidate_sigil', name: '候补徽记', relic: true, value: 0,
    desc: '王家巫师发给候补的银徽，背面刻着师父的名字：阿尔瓦里昂。你给他守了六年门，这枚徽记是他扔给你的，不是递给你的。',
  },
  liaison_commission: {
    id: 'liaison_commission', name: '联络官委任状', relic: true, value: 0,
    desc: '安卡迪亚军官议会开给你的委任状，总队长亨里克签的字。凭它可以在议会里发言。你投过亨里克一票。',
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
    desc: '老国王里凯恩的遗诏，封蜡是旧议会的样式。上面有一条，叫九岁的里卡德进寝殿陪他过夜。',
  },
  throwstone: {
    id: 'throwstone', name: '掷石', relic: true, value: 0,
    desc: '卡斯托纳斯的孩子玩掷石游戏用的石子，一面磨得很光。一人扔，一人挡，早一瞬抬手也算输。',
  },
  verindir_draft: {
    id: 'verindir_draft', name: '约章草稿', relic: true, value: 0,
    desc: '席主维林迪尔写了两年的约章手稿，页边有他改过的字。第一条写的是：坐这把椅子的人，下雨天不许叫别人替。',
  },
  frederic_sword: {
    id: 'frederic_sword', name: '弗雷德里克的咒刃', relic: true, value: 0,
    weapon: { dmg: '1d8', type: 'slashing', props: ['versatile', 'casting'], bonus: 1 },
    desc: '第四席弗雷德里克用了三十年的咒刃长剑，剑身不亮。命中和伤害 +1，可以当施法器用。',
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
  // ---- 新剧情的物品
  preceptor_ring: {
    id: 'preceptor_ring', name: '首座的戒指', slot: 'trinket', relic: true, value: 0,
    passives: { saveBonus: 1 },
    desc: '王家巫师首座阿尔瓦里昂戴了一辈子的银戒指，内圈刻着一个名字：梅塔。佩戴时所有豁免 +1。',
  },
  parasol: {
    id: 'parasol', name: '茜比拉的黑伞', relic: true, value: 0,
    desc: '女伯爵茜比拉从不离手的黑伞，伞骨是银的，伞面缝过两次。她让你举过很多次，伞下面只许站她一个人。',
  },
  camir_cape: {
    id: 'camir_cape', name: '国王的披风', slot: 'trinket', relic: true, value: 0,
    passives: { skill: { persuasion: 1, intimidation: 1 } },
    desc: '卡米尔从自己肩上解下来给你披的披风，深蓝呢子，领口有一圈水渍。他披的时候说：井底冷。佩戴时说服和威吓检定 +1。',
  },
  camir_dagger: {
    id: 'camir_dagger', name: '国王送的刀', relic: true, value: 0,
    weapon: { dmg: '1d4', type: 'piercing', props: ['finesse', 'light', 'thrown'], bonus: 1 },
    desc: '卡米尔拉你出水牢那天塞给你的短刀。他说：想杀我，就用这个。命中和伤害 +1。',
  },
  bullet_named: {
    id: 'bullet_named', name: '刻了你名字的子弹', relic: true, value: 0,
    desc: '伊迪丝单独收着的一颗铅弹，弹头上用刀尖刻着你的名字。她天天擦它，天天盼着用不上。现在它归你了。',
  },
  straw_wine: {
    id: 'straw_wine', name: '飞龙之息', value: 80,
    desc: '飞龙心的烈酒，点着了，用麦秆喝，喝慢了烧嘴。扔出去以后，一个敌人受到 2d6 火焰伤害并持续燃烧。',
    use: { target: 'enemy', dmg: '2d6', dmgType: 'fire', apply: { cond: 'burning', turns: 3 }, outside: false },
  },
  thousand_names: {
    id: 'thousand_names', name: '一沓名字', relic: true, value: 0,
    desc: '一沓写满名字的纸，每个名字后面跟着年纪和住处，有几张被水泡皱了。',
  },
  home_letters: {
    id: 'home_letters', name: '一沓口信', relic: true, value: 0,
    desc: '各乡的人托你捎给当兵的亲人的话。多半只有一句，写的是家里几时开饭，门上换没换锁。',
  },
};
