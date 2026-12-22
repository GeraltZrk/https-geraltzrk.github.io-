// s1751《庙心》专用敌人。格式见 docs/DATA_GUIDE.md，名单见 ROUTES.md 第 8.1 节。
// 前十一种是旧文件留下的，其中 mistling、blood_priest、risen、bound_spirit、horned_guard 这五种本作不用。
const S = (str, dex, con, int, wis, cha) => ({ str, dex, con, int, wis, cha });

export const ENEMIES = {
  s1751_mistling: {
    id: 's1751_mistling', name: '蓝雾小灵', en: 'Blue Mistling', type: 'elemental', level: 1,
    desc: '卫星庙失守以后从结界缝里漏出来的小灵，一团贴着地走的蓝雾。它碰到哪里，哪里就结一层白霜。刀砍得散它。',
    hp: 7, ac: 13, init: -1, saves: S(-1, -2, 0, -2, 1, 0), xp: 25, ai: 'cunning',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '冷雾触碰', hit: 3, dmg: '1d3', type: 'cold', multi: 1, weight: 3, text: '{name}贴着地面卷了过来。' },
    ],
  },
  s1751_ward_echo: {
    id: 's1751_ward_echo', name: '高庙机关', en: 'Ward Echo', type: 'construct', level: 2,
    desc: '高庙里坏了一半的旧机关，还在一下一下地往外弹。它认不出人，谁撞上去谁挨震。',
    hp: 15, ac: 13, init: 0, saves: S(1, 0, 2, -2, 0, -2), xp: 50, ai: 'brute',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '震击', hit: 4, dmg: '1d6+2', type: 'force', multi: 1, weight: 3, text: '空气里嗡的一声，{name}弹了一下。' },
      { name: '回震', dmg: '1d6+2', type: 'force', aoe: { save: { abil: 'con', dc: 12, half: true } }, recharge: 5, minRound: 2, text: '{name}整片抖了一下，震波朝四面推开。' },
    ],
  },
  s1751_drill_hireling: {
    id: 's1751_drill_hireling', name: '钻队雇工', en: 'Drill Crew Hireling', type: 'humanoid', level: 3,
    desc: '盗庙团按天雇来搬货、挖土的人，手里拿的是撬棍。他们多半不知道要钻的是什么地方。',
    hp: 30, ac: 13, init: 1, saves: S(2, 1, 2, 0, 0, 0), xp: 75, ai: 'cunning',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '撬棍', hit: 6, dmg: '1d8+3', type: 'bludgeoning', multi: 2, weight: 3 },
    ],
  },
  s1751_chamber_guard: {
    id: 's1751_chamber_guard', name: '残缺庙卫', en: 'Broken Temple Guardian', type: 'construct', level: 3,
    desc: '守庙的石像，缺了一条腿的轴，只剩一条石臂还转得动。它认不出来人是谁，只知道有人靠近。',
    hp: 35, ac: 14, init: 0, saves: S(3, 0, 3, -2, 0, -2), xp: 100, ai: 'brute',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '石臂', hit: 6, dmg: '1d10+4', type: 'bludgeoning', multi: 2, weight: 3, text: '{name}的残轴咯吱响了一声，石臂抡了过来。' },
      { name: '残轴横扫', dmg: '3d6+2', type: 'bludgeoning', aoe: { save: { abil: 'dex', dc: 12, half: true } }, recharge: 5, minRound: 2, text: '{name}的上半身整个转了一圈。' },
    ],
  },
  s1751_drill_raider: {
    id: 's1751_drill_raider', name: '盗庙团枪手', en: 'Temple Raider Gunman', type: 'humanoid', level: 4,
    desc: '盗庙团里拿火绳枪的人，替钻机守路。离得远就开枪，凑近了拔短刃。',
    hp: 35, ac: 15, init: 2, saves: S(1, 3, 2, 1, 1, 0), xp: 150, ai: 'cunning',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '火绳枪', hit: 6, dmg: '1d10+4', type: 'piercing', multi: 2, weight: 3, text: '{name}吹了吹火绳，端起枪来。' },
      { name: '近身短刃', hit: 5, dmg: '1d6+2', type: 'slashing', multi: 2, weight: 2 },
      { name: '霰弹', dmg: '3d6', type: 'piercing', aoe: { save: { abil: 'dex', dc: 12, half: true } }, recharge: 6, minRound: 2, text: '{name}往枪管里塞了一把碎铁，朝人堆放了一枪。' },
    ],
  },
  s1751_chain_acolyte: {
    id: 's1751_chain_acolyte', name: '守灯的信徒', en: 'Blood-Chain Acolyte', type: 'humanoid', level: 5,
    desc: '在庙里看守灯座的人，袖子里缠着一截嵌了黑魔晶的锁链。锁链勒上谁，谁的力气就顺着链子流到他身上。',
    hp: 65, ac: 15, init: 1, saves: S(2, 1, 3, 1, 3, 1), xp: 300, ai: 'caster',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '血索', hit: 6, dmg: '2d6+3', type: 'necrotic', multi: 1, lifesteal: true, weight: 2, text: '{name}甩出锁链，链节一下子红了。' },
      { name: '锁链抽打', hit: 7, dmg: '2d8+4', type: 'bludgeoning', multi: 2, weight: 3 },
      { name: '收链', dmg: '2d6', type: 'necrotic', aoe: { save: { abil: 'con', dc: 13, half: true } }, recharge: 5, minRound: 2, text: '{name}把锁链往回一收，近处的人都觉得身上一冷。' },
    ],
  },
  s1751_liho_guard: {
    id: 's1751_liho_guard', name: '护阵兵', en: 'Pear Blossom Guard', type: 'humanoid', level: 6,
    desc: '梨花巫女练出来的兵，持长矛结阵，守着木林的狐祠。他们多半是附近的庄稼人，巫女叫打谁就打谁。',
    hp: 60, ac: 15, init: 2, saves: S(2, 3, 3, 1, 3, 1), xp: 300, ai: 'cunning',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '长矛', hit: 7, dmg: '2d8+4', type: 'piercing', multi: 2, weight: 3 },
    ],
  },
  s1751_blood_priest: {
    id: 's1751_blood_priest', name: '抽气祭司', en: 'Breath-Draining Priest', type: 'humanoid', level: 7,
    desc: '庙祝手下管抽气的祭司。他用锁索把别人的气抽出来存进盏里，存满了就点成灵焰。',
    hp: 80, ac: 15, init: 1, saves: S(2, 2, 4, 3, 4, 2), xp: 500, ai: 'caster',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '抽气索', hit: 7, dmg: '2d8+4', type: 'necrotic', multi: 2, lifesteal: true, weight: 3, text: '{name}把锁索一收，对手身上的热气顺着索子走了。' },
      { name: '灵焰', dmg: '3d6', type: 'fire', aoe: { save: { abil: 'dex', dc: 14, half: true } }, recharge: 5, minRound: 2, text: '{name}打翻了一盏存气的灯，青白的火铺了开来。' },
    ],
  },
  s1751_risen: {
    id: 's1751_risen', name: '灵域起兵亡灵', en: 'Risen of Lingyuk', type: 'undead', level: 7,
    desc: '被引灵旗唤起来的旧兵尸骨，还套着旧军装，提着生锈的长戟。旗绳一断，它们就散了。',
    hp: 75, ac: 15, init: 0, saves: S(4, 0, 4, -2, 1, -2), xp: 500, ai: 'brute',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '旧军戟', hit: 7, dmg: '2d8+4', type: 'piercing', multi: 2, weight: 3 },
    ],
  },
  s1751_bound_spirit: {
    id: 's1751_bound_spirit', name: '被抽气的灵', en: 'Bound Spirit', type: 'elemental', level: 8,
    desc: '被血锁拴住、气被抽了一半的灵。它疼得认不清人，谁靠近就抽谁。砸掉锁上的石楔，它就能走。',
    hp: 90, ac: 15, init: 3, saves: S(1, 4, 4, 1, 3, 2), xp: 600, ai: 'cunning',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '灵鞭', hit: 7, dmg: '2d8+4', type: 'force', multi: 2, weight: 3 },
      { name: '哀鸣', dmg: '3d6', type: 'psychic', aoe: { save: { abil: 'wis', dc: 14, half: true } }, recharge: 5, minRound: 2, text: '{name}叫了一声，那声音直接钻进了脑子里。' },
    ],
  },
  s1751_horned_guard: {
    id: 's1751_horned_guard', name: '鬼居护锁武士', en: 'Azjakuma Chain Warden', type: 'giant', level: 8,
    desc: '鬼居派来看庙的随员，长着角，提一把重刃，奉命守在血锁的支架旁边。他听庙祝的，不归龙令管。',
    hp: 200, ac: 17, init: 1, saves: S(5, 1, 5, 0, 2, 1), xp: 1800, ai: 'brute',
    resist: [], immune: [], traits: { boss: true }, condImmune: ['frightened'],
    attacks: [
      { name: '重刃', hit: 8, dmg: '2d8+4', type: 'slashing', multi: 2, weight: 3, text: '{name}双手握住刀柄，横着劈了过来。' },
      { name: '横扫', dmg: '4d8', type: 'slashing', aoe: { save: { abil: 'dex', dc: 15, half: true } }, recharge: 5, minRound: 2, text: '{name}抡开重刃，在身前扫出一整圈。' },
      { name: '压刃', hit: 8, dmg: '3d8+4', type: 'slashing', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 15 } }, recharge: 5, weight: 2, text: '{name}把全身的分量压在刀背上，一刀砸了下来。' },
      { name: '守锁', buff: { cond: 'emboldened', turns: 2, all: true }, uses: 1, weight: 1, text: '{name}退到支架前面，用刀柄敲了三下锁链。' },
    ],
  },
  // ---- 新本子的杂兵（ROUTES.md 第 8.1 节）
  s1751_temple_guard: {
    id: 's1751_temple_guard', name: '庙丁', en: 'Temple Bailiff', type: 'humanoid', level: 1,
    desc: '天楼高庙看门抓人的差役，铁盔短刀，见钱办事。抓不到人回去要挨板子，所以追得很紧。',
    hp: 11, ac: 12, init: 1, saves: S(2, 1, 1, 0, 0, 0), xp: 30, ai: 'cunning',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '短刀', hit: 3, dmg: '1d6+1', type: 'slashing', multi: 1, weight: 3, text: '{name}矮着身子，一刀朝腿上砍来。' },
      { name: '甩绳套', hit: 3, dmg: '1d3', type: 'bludgeoning', apply: { cond: 'restrained', turns: 1, save: { abil: 'str', dc: 11 } }, recharge: 5, weight: 1, text: '{name}甩出套人的绳圈。' },
    ],
  },
  s1751_provost: {
    id: 's1751_provost', name: '宪兵', en: 'Camp Provost', type: 'humanoid', level: 1,
    desc: '龙令大营里管抓人的兵。平时抓醉鬼，今晚奉命抓教过自己的老兵。',
    hp: 12, ac: 12, init: 1, saves: S(2, 1, 1, 0, 0, 0), xp: 30, ai: 'brute',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '腰刀', hit: 3, dmg: '1d6+1', type: 'slashing', multi: 1, weight: 3, text: '{name}把刀举过头顶，劈了下来。' },
      { name: '盾牌拍人', hit: 3, dmg: '1d4', type: 'bludgeoning', recharge: 5, weight: 1, text: '{name}拿盾牌往前一拍。' },
    ],
  },
  s1751_knifeman: {
    id: 's1751_knifeman', name: '刀手', en: 'Hired Knifeman', type: 'humanoid', level: 1,
    desc: '陆承礼花钱雇的人，在饭铺里装吃面的客人。',
    hp: 14, ac: 12, init: 1, saves: S(2, 1, 1, 0, 0, 0), xp: 40, ai: 'brute',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '短刀', hit: 4, dmg: '1d6+1', type: 'slashing', multi: 1, weight: 3, text: '{name}踩着凳子扑过来，一刀砍下。' },
    ],
  },
  s1751_knife_waiter: {
    id: 's1751_knife_waiter', name: '跑堂的', en: 'The Waiter with a Knife', type: 'humanoid', level: 2,
    desc: '陆承礼派来的刺客头子，搭着抹布，袖子里藏着刀。',
    hp: 28, ac: 13, init: 3, saves: S(1, 3, 1, 1, 1, 0), xp: 100, ai: 'cunning',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '袖里刀', hit: 4, dmg: '1d6+2', type: 'piercing', multi: 1, weight: 3, text: '{name}抹布一甩，刀从袖子里滑了出来。' },
      { name: '捅后腰', hit: 4, dmg: '2d6+2', type: 'piercing', recharge: 6, minRound: 2, weight: 2, text: '{name}矮身绕到背后，照着后腰就是一刀。' },
    ],
  },
  s1751_cen_ally: {
    id: 's1751_cen_ally', name: '岑九', en: 'Cen Jiu', type: 'humanoid', level: 5,
    desc: '你师父，高庙刻字的石匠。他空着手打，两下就能放倒一个人，刀砍在身上，他连眉头都不皱。',
    hp: 62, ac: 14, init: 3, saves: S(4, 2, 4, 1, 2, 2), xp: 0, ai: 'brute',
    resist: ['slashing', 'piercing'], immune: [], traits: {},
    attacks: [
      { name: '空手重击', hit: 6, dmg: '2d6+3', type: 'bludgeoning', multi: 2, weight: 3, text: '{name}迎着刀走上去，一拳砸了下来。' },
    ],
  },
  s1751_temple_soldier: {
    id: 's1751_temple_soldier', name: '庙兵', en: 'Temple Soldier', type: 'humanoid', level: 4,
    desc: '高庙新练出来的兵，照古法排成一排往前推，倒一个补一个。练他们的人是谁，他们自己也说不清。',
    hp: 32, ac: 14, init: 1, saves: S(3, 1, 2, 0, 1, 0), xp: 150, ai: 'brute',
    resist: [], immune: [], traits: { packTactics: true },
    attacks: [
      { name: '长矛', hit: 6, dmg: '1d8+4', type: 'piercing', multi: 1, weight: 3, text: '{name}跟着旁边的人一起迈步，长矛捅了过来。' },
      { name: '盾撞', hit: 6, dmg: '1d8+3', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 12 } }, recharge: 5, weight: 1, text: '{name}把盾往前一顶。' },
    ],
  },
  s1751_temple_veteran: {
    id: 's1751_temple_veteran', name: '老庙兵', en: 'Veteran Temple Soldier', type: 'humanoid', level: 6,
    desc: '陆承礼从九座庙里挑出来的老兵，专守天楼高庙，下手比一般庙兵狠得多。',
    hp: 50, ac: 15, init: 2, saves: S(4, 2, 3, 0, 1, 0), xp: 250, ai: 'brute',
    resist: [], immune: [], traits: { packTactics: true },
    attacks: [
      { name: '长矛', hit: 7, dmg: '1d10+4', type: 'piercing', multi: 2, weight: 3, text: '{name}不喊不叫，跟旁边的人一起迈步，长矛捅了过来。' },
      { name: '盾撞', hit: 7, dmg: '2d6+3', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 14 } }, recharge: 5, weight: 1, text: '{name}把盾往前一顶。' },
    ],
  },
  s1751_dragon_cavalry: {
    id: 's1751_dragon_cavalry', name: '龙令马队', en: 'Command Cavalry', type: 'humanoid', level: 8,
    desc: '诺里科身边的精锐，跟她打了二十年仗，到今天也没有想过军令可以不照办。',
    hp: 85, ac: 17, init: 2, saves: S(4, 2, 4, 1, 2, 1), xp: 500, ai: 'brute',
    resist: [], immune: [], traits: { packTactics: true },
    attacks: [
      { name: '马刀', hit: 8, dmg: '2d8+5', type: 'slashing', multi: 2, weight: 3, text: '{name}催马冲到跟前，马刀从上往下劈。' },
      { name: '纵马撞人', dmg: '4d6', type: 'bludgeoning', aoe: { save: { abil: 'dex', dc: 14, half: true } }, recharge: 6, minRound: 2, text: '{name}一夹马肚子，连人带马撞了过来。' },
    ],
  },
  s1751_temple_captain: {
    id: 's1751_temple_captain', name: '庙丁统领', en: 'Temple Captain', type: 'humanoid', level: 4,
    desc: '管着天楼全部庙丁的大嗓门，使一把大刀。打急了他就喊人敲钟。',
    hp: 35, ac: 14, init: 1, saves: S(4, 1, 3, 0, 1, 2), xp: 150, ai: 'brute',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '大刀', hit: 6, dmg: '1d10+4', type: 'slashing', multi: 2, weight: 3, text: '{name}吼了一声，抡圆了大刀。' },
      { name: '喊人敲钟', buff: { cond: 'emboldened', turns: 2, all: true }, uses: 1, minRound: 2, weight: 2, text: '{name}扯着嗓子喊：敲钟！都给我上来！' },
    ],
  },
  s1751_faceless: {
    id: 's1751_faceless', name: '无面者', en: 'Faceless Night Watch', type: 'humanoid', level: 5,
    desc: '陆承礼养的夜巡，戴着没有五官的面具，从不说话。手里的灯笼嵌着黑魔晶，灯笼跟前法术用不出来。',
    hp: 50, ac: 15, init: 3, saves: S(1, 4, 2, 2, 2, 0), xp: 250, ai: 'cunning',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '窄刀', hit: 6, dmg: '2d6+3', type: 'slashing', multi: 2, weight: 3, text: '{name}没有出声，刀已经到了。' },
      { name: '黑石灯笼', dmg: '3d6', type: 'necrotic', aoe: { save: { abil: 'con', dc: 13, half: true } }, apply: { cond: 'dazed', turns: 1 }, recharge: 5, minRound: 2, text: '{name}举起灯笼，灯是黑的，照到的人胸口都闷了一下。' },
    ],
  },
  s1751_tomb_tiger: {
    id: 's1751_tomb_tiger', name: '坚墙石虎', en: 'Stone Tomb Tiger', type: 'construct', level: 6,
    desc: '守在坚墙迷阵里的石像，谁进来就咬谁，连它自己的主人也咬。墙一转，它就从墙后面扑出来。',
    hp: 65, ac: 15, init: 2, saves: S(4, 2, 4, -3, 1, -2), xp: 350, ai: 'brute',
    resist: ['slashing'], immune: ['poison'], traits: {}, condImmune: ['frightened', 'poisoned'],
    attacks: [
      { name: '石爪', hit: 7, dmg: '2d6+4', type: 'slashing', multi: 3, weight: 3, text: '{name}的爪子在地砖上刮出四道沟。' },
      { name: '借墙一扑', hit: 6, dmg: '3d6+3', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 14 } }, recharge: 5, weight: 2, text: '墙转了过来，{name}从墙后面扑出来。' },
    ],
  },
  s1751_korashi_drill: {
    id: 's1751_korashi_drill', name: '寇拉希钻', en: 'Korashi Drill', type: 'construct', level: 6,
    desc: '一台钻庙用的大钻机，钻头是黑魔晶磨的。它一转起来，三步以内的法术全都失灵。它只会往前走，不会拐弯。',
    hp: 65, ac: 15, init: -1, saves: S(5, -2, 4, -4, 0, -4), xp: 350, ai: 'brute',
    resist: ['slashing', 'piercing'], immune: ['poison', 'psychic'], traits: {}, condImmune: ['frightened', 'poisoned', 'charmed'],
    attacks: [
      { name: '钻头', hit: 6, dmg: '3d6+3', type: 'piercing', multi: 1, weight: 3, text: '{name}轰隆隆地往前拱，钻头直直顶了过来。' },
      { name: '黑晶粉尘', dmg: '3d6', type: 'necrotic', aoe: { save: { abil: 'con', dc: 13, half: true } }, recharge: 5, minRound: 2, text: '{name}猛地加快，黑魔晶的粉末喷了一地。' },
    ],
  },
  s1751_oni_thrall: {
    id: 's1751_oni_thrall', name: '有角食人魔', en: 'Bound Horned Ogre', type: 'giant', level: 7,
    desc: '鬼居来的大个子，奉命来打你。他下手很重，一边打一边说对不住。打够了他就坐下，不肯再站起来。',
    hp: 85, ac: 15, init: 0, saves: S(5, 0, 4, 0, 1, 1), xp: 500, ai: 'brute',
    resist: [], immune: [], traits: {},
    attacks: [
      { name: '拳头', hit: 8, dmg: '2d10+5', type: 'bludgeoning', multi: 2, weight: 3, text: '{name}说了声对不住，一拳砸下来。' },
      { name: '跺脚', dmg: '3d6', type: 'bludgeoning', aoe: { save: { abil: 'dex', dc: 14, half: true } }, recharge: 6, minRound: 2, text: '{name}喊了一声“您站稳”，一脚跺在地上。' },
    ],
  },
  s1751_ninyu: {
    id: 's1751_ninyu', name: '亲军', en: 'Command Guard', type: 'humanoid', level: 8,
    desc: '命令秩序最好的兵，黑旗黑甲，从京里来。他们脖子上也有锁。',
    hp: 90, ac: 16, init: 2, saves: S(4, 2, 4, 1, 2, 1), xp: 600, ai: 'cunning',
    resist: [], immune: [], traits: { packTactics: true },
    attacks: [
      { name: '长枪', hit: 8, dmg: '2d8+5', type: 'piercing', multi: 3, weight: 3, text: '{name}一声不响地刺了过来。' },
      { name: '排枪', dmg: '3d6', type: 'piercing', aoe: { save: { abil: 'dex', dc: 14, half: true } }, recharge: 6, minRound: 2, text: '{name}举手，身后的人放了一排枪。' },
    ],
  },

  // ---- 新本子有名有姓的首领
  s1751_boxiu: {
    id: 's1751_boxiu', name: '波休·猪裔', en: 'Boxiu Boarborn', type: 'humanoid', level: 5,
    desc: '龙令的副帅，带着一千人占了黑石岭的十二门炮。他一直在笑，流血也笑，打急了连自己脚下都敢轰。',
    hp: 100, ac: 16, init: 2, saves: S(4, 2, 4, 1, 1, 3), xp: 900, ai: 'brute',
    resist: [], immune: [], traits: { boss: true },
    attacks: [
      { name: '炮刷和弯刀', hit: 7, dmg: '2d6+3', type: 'slashing', multi: 2, weight: 3, text: '{name}哈哈笑着，左手炮刷右手弯刀，一起招呼过来。' },
      { name: '点炮轰脚下', dmg: '4d6', type: 'fire', aoe: { save: { abil: 'dex', dc: 13, half: true } }, recharge: 5, minRound: 2, text: '{name}把火绳往身边那门炮上一按：“都别站着！”' },
      { name: '笑着骂阵', buff: { cond: 'emboldened', turns: 2, all: true }, uses: 1, weight: 1, text: '{name}冲手下喊：“谁先趴下，谁给我洗袜子！”' },
    ],
  },
  s1751_harimar_host: {
    id: 's1751_harimar_host', name: '借身的诃利秣', en: 'Harimar in a Borrowed Body', type: 'humanoid', level: 6,
    desc: '开国的老虎皇帝诃利秣穿着别人的身子。他不知道疼，招式全是教过你的那几招。把他打出去，那个人就能醒。',
    hp: 150, ac: 16, init: 4, saves: S(4, 4, 5, 3, 3, 4), xp: 1000, ai: 'cunning',
    resist: [], immune: [], traits: { boss: true }, condImmune: ['frightened', 'poisoned', 'bleeding'],
    attacks: [
      { name: '教过你的那一剑', hit: 9, dmg: '3d6+6', type: 'slashing', multi: 3, weight: 3, text: '{name}歪着头，只用右眼看着你，照教你的样子刺了一剑。' },
      { name: '掐脖子', hit: 8, dmg: '4d6+5', type: 'bludgeoning', apply: { cond: 'restrained', turns: 1, save: { abil: 'str', dc: 14 } }, recharge: 5, weight: 2, text: '{name}丢了剑，伸手来掐喉咙。' },
      { name: '喊死人的名字', dmg: '6d6', type: 'psychic', aoe: { save: { abil: 'wis', dc: 14, half: true } }, recharge: 5, minRound: 2, text: '{name}用你认识的人的嗓子，叫了一声你的名字。' },
    ],
  },
  s1751_guard_general: {
    id: 's1751_guard_general', name: '索曾·狮裔', en: 'Sozeng Lionborn', type: 'humanoid', level: 8,
    desc: '京里亲军的统领。铠甲穿得整整齐齐，里面的人烂了一个月。诃利秣还穿着他，使一杆长枪。',
    hp: 210, ac: 17, init: 2, saves: S(5, 2, 5, 2, 2, 3), xp: 1800, ai: 'brute',
    resist: ['necrotic'], immune: ['poison'], traits: { boss: true }, condImmune: ['frightened', 'poisoned', 'bleeding'],
    attacks: [
      { name: '长枪', hit: 8, dmg: '2d8+4', type: 'piercing', multi: 3, weight: 3, text: '{name}的胳膊发出不对劲的响声，枪尖还是稳稳到了。' },
      { name: '枪杆横扫', dmg: '4d8', type: 'bludgeoning', aoe: { save: { abil: 'dex', dc: 15, half: true } }, recharge: 5, minRound: 2, text: '{name}抡开枪杆扫了一圈，掉下来两片甲。' },
      { name: '捡起胳膊接着打', heal: '3d8+4', uses: 1, minRound: 3, weight: 2, text: '{name}弯腰捡起自己的左胳膊，按回了肩膀上。' },
    ],
  },
  s1751_kasira: {
    id: 's1751_kasira', name: '希纳加·卡西拉', en: 'Shinaga Kasira', type: 'giant', level: 8,
    desc: '鬼居派来看庙的有角食人魔，三米高，说话客客气气。他一只手就能把你按在地上，按之前会先说对不住。',
    hp: 200, ac: 17, init: 1, saves: S(6, 1, 5, 2, 3, 2), xp: 1800, ai: 'brute',
    resist: [], immune: [], traits: { boss: true }, condImmune: ['frightened'],
    attacks: [
      { name: '一只手按住', hit: 8, dmg: '2d8+5', type: 'bludgeoning', multi: 2, weight: 3, text: '{name}说：“对不住，您别动。”手掌盖了下来。' },
      { name: '掀桌子', dmg: '4d8', type: 'bludgeoning', aoe: { save: { abil: 'dex', dc: 15, half: true } }, recharge: 5, minRound: 2, text: '{name}抓住石桌的一条腿，把整张桌子抡了起来。' },
      { name: '抽气', hit: 8, dmg: '3d8+4', type: 'necrotic', lifesteal: true, recharge: 5, weight: 2, text: '{name}凑过来深深吸了一口气，你手脚一下子软了。' },
    ],
  },
  s1751_noriko: {
    id: 's1751_noriko', name: '诺里科·龙裔', en: 'Noriko Dragonborn', type: 'humanoid', level: 8,
    desc: '龙令的元帅，六十来岁的大地精，使一把单刀。她每一刀都省力气，打得过就停手，鼻子里总在流血。',
    hp: 180, ac: 17, init: 4, saves: S(4, 5, 3, 3, 4, 4), xp: 1800, ai: 'cunning',
    resist: [], immune: [], traits: { boss: true }, condImmune: ['frightened'],
    attacks: [
      { name: '单刀', hit: 8, dmg: '2d8+4', type: 'slashing', multi: 2, weight: 3, text: '{name}往前迈了半步，刀已经收回去了。' },
      { name: '看你的左边', hit: 9, dmg: '3d8+4', type: 'slashing', apply: { cond: 'exposed', turns: 1 }, recharge: 5, weight: 2, text: '{name}说：“左边空了。”刀背抽在你左边肋骨上。' },
      { name: '一人扫一圈', dmg: '4d8', type: 'slashing', aoe: { save: { abil: 'dex', dc: 15, half: true } }, recharge: 6, minRound: 2, text: '{name}踩着碎步转了一圈，每个人身上都添了一道口子。' },
    ],
  },
  s1751_harimar: {
    id: 's1751_harimar', name: '诃利秣', en: 'Harimar', type: 'undead', level: 10,
    desc: '烟州的开国皇帝，三米高的老虎，左眼是空的。他在自己的椅子上坐了一千六百年，靠吃守灯人的命活着。他最怕的就是死。',
    hp: 360, ac: 18, init: 3, saves: S(7, 3, 7, 5, 4, 6), xp: 3600, ai: 'brute',
    resist: ['necrotic', 'cold'], immune: ['poison'], traits: { boss: true }, condImmune: ['frightened', 'poisoned', 'charmed'],
    attacks: [
      { name: '虎爪', hit: 9, dmg: '2d10+5', type: 'slashing', multi: 3, weight: 3, text: '{name}一爪拍下来，石板裂成了两半。' },
      { name: '点名', dmg: '5d8', type: 'psychic', aoe: { save: { abil: 'int', dc: 16, half: true } }, apply: { cond: 'dazed', turns: 1 }, recharge: 5, minRound: 2, text: '{name}挨个叫你们的名字：“到了没有？”没忍住答应的人，手脚就不听自己的了。' },
      { name: '再给朕一年', hit: 9, dmg: '4d10+5', type: 'necrotic', lifesteal: true, recharge: 5, minRound: 2, weight: 2, text: '{name}抓住你的胳膊不放：“就一年。你给朕一年。”' },
    ],
  },
  s1751_kasira_river: {
    id: 's1751_kasira_river', name: '吞了烟河的希纳加', en: 'Kasira Who Drank the River', type: 'giant', level: 10,
    desc: '希纳加把整条烟河的龙吞进了肚子，长到五丈高。炮弹打进去，跟着水一起从他身上漏出来。',
    hp: 380, ac: 17, init: 0, saves: S(9, 0, 8, 3, 4, 5), xp: 3600, ai: 'brute',
    resist: ['bludgeoning', 'cold'], immune: [], traits: { boss: true }, condImmune: ['frightened', 'prone'],
    attacks: [
      { name: '一脚踩下来', hit: 9, dmg: '2d10+5', type: 'bludgeoning', multi: 3, weight: 3, text: '{name}抬起脚，天黑了一下。' },
      { name: '跪下', dmg: '4d8', type: 'psychic', aoe: { save: { abil: 'str', dc: 16, half: true } }, apply: { cond: 'prone', turns: 1 }, recharge: 5, minRound: 2, text: '{name}说：“跪下。”两边河岸上的人全跪了，你的膝盖也在往下弯。' },
      { name: '合嘴一咬', hit: 9, dmg: '4d10+5', type: 'piercing', recharge: 5, minRound: 2, weight: 2, text: '{name}低下头，两排牙合了下来。' },
    ],
  },
  s1751_hekong: {
    id: 's1751_hekong', name: '赫孔·象裔', en: 'Hekong Elephantborn', type: 'humanoid', level: 10,
    desc: '大元帅派来的特使，骑在战象上喝茶，枪打得极准。他腰上挂着血锁的总钥匙，拧一下，一里地以内戴锁的人全倒。',
    hp: 300, ac: 18, init: 3, saves: S(5, 4, 6, 4, 4, 4), xp: 3600, ai: 'cunning',
    resist: [], immune: [], traits: { boss: true }, condImmune: ['frightened', 'prone'],
    attacks: [
      { name: '长管火枪', hit: 10, dmg: '2d10+6', type: 'piercing', multi: 3, weight: 3, text: '{name}放下茶杯，瞄了瞄，扣了扳机。又一面旗掉了下来。' },
      { name: '战象冲撞', dmg: '6d8', type: 'bludgeoning', aoe: { save: { abil: 'dex', dc: 16, half: true } }, recharge: 5, minRound: 2, text: '{name}拿脚后跟磕了磕，战象低着头冲了过来。' },
      { name: '拧一下钥匙', hit: 9, dmg: '2d10', type: 'necrotic', apply: { cond: 'prone', turns: 1, save: { abil: 'con', dc: 16 } }, recharge: 5, weight: 2, text: '{name}摸出总钥匙，拧了半圈，满地都是铁箍收紧的声音。' },
    ],
  },
};
