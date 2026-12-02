// s1447《盟主》/ enemies.js：本剧本专用的敌人和友军（圣经第 14.1 节）。格式见 docs/DATA_GUIDE.md。
// 沿用的现成敌人不在这里：hobgoblin_legionary（正文叫“步军老兵”）、hobgoblin_banneret（旗官）、
// harimari_duelist、goblin_skirmisher、village_militia、crossbowman。
const S = (str, dex, con, int, wis, cha) => ({ str, dex, con, int, wis, cha });

export const ENEMIES = {
  command_footman: {
    id: 'command_footman', name: '步军什卒', en: 'Command Footman', type: 'humanoid', level: 2,
    desc: '命令秩序的普通步兵，持盾和矛，穿铁片甲。十个人编成一什，进退都听队正的哨子，身边的人倒了就由后排补上。',
    hp: 16, ac: 14, init: 1, saves: S(2, 1, 2, 0, 1, -1), xp: 50, ai: 'brute',
    traits: { packTactics: true },
    attacks: [
      { name: '矛刺', hit: 4, dmg: '1d6+2', type: 'piercing', weight: 3 },
      { name: '盾墙', buff: { cond: 'shielded', turns: 2, all: true }, uses: 1, text: '{name}把盾沿搭上了旁边那面盾。' },
    ],
  },
  command_sergeant: {
    id: 'command_sergeant', name: '队正', en: 'Band Sergeant', type: 'humanoid', level: 3,
    desc: '管三个什的军士，腰上挂着一只铜哨。他吹一声，手下三十个人就换一个阵。',
    hp: 30, ac: 15, init: 1, saves: S(3, 1, 3, 1, 2, 1), xp: 100, ai: 'cunning',
    traits: { packTactics: true }, condImmune: ['frightened'],
    attacks: [
      { name: '横刀', hit: 5, dmg: '1d8+3', type: 'slashing', weight: 3 },
      { name: '吹哨换阵', buff: { cond: 'emboldened', turns: 2, all: true }, recharge: 5, text: '铜哨响了两声，{name}身边的人同时往前上了一步。' },
    ],
  },
  command_scout: {
    id: 'command_scout', name: '狼令斥候', en: 'Wolf Command Scout', type: 'humanoid', level: 2,
    desc: '狼令的探子，轻装，牵着座狼探路，随身带着绳尺和画了一半的地图。他们的差事是看清楚了回去报告，不是打仗。',
    hp: 14, ac: 13, init: 3, saves: S(0, 3, 1, 1, 2, 0), xp: 50, ai: 'cunning',
    attacks: [
      { name: '短弓', hit: 4, dmg: '1d6+2', type: 'piercing', weight: 3 },
      { name: '绊索', hit: 4, dmg: '1d4+1', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'dex', dc: 11 } }, weight: 2, text: '{name}把一截绳子甩到了对手的脚下。' },
    ],
  },
  worg: {
    id: 'worg', name: '座狼', en: 'Worg', type: 'beast', level: 2,
    desc: '大地精的坐骑，比狼大一圈，肩高到人的胸口。它们成群行动，先把人扑倒，再下口。',
    hp: 22, ac: 13, init: 2, saves: S(3, 2, 2, -3, 1, -2), xp: 50, ai: 'cunning',
    traits: { packTactics: true },
    attacks: [
      { name: '撕咬', hit: 4, dmg: '2d4+2', type: 'piercing', weight: 3 },
      { name: '扑倒', hit: 4, dmg: '1d6+2', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 11 } }, weight: 2, text: '{name}整个身子撞了过来。' },
    ],
  },
  worg_rider: {
    id: 'worg_rider', name: '狼骑', en: 'Worg Rider', type: 'humanoid', level: 4,
    desc: '骑座狼的大地精骑军。他们不同人缠斗，从侧翼冲进来刺一枪就走，绕一圈再回来。',
    hp: 34, ac: 14, init: 3, saves: S(3, 3, 3, 0, 1, 0), xp: 150, ai: 'cunning',
    traits: { packTactics: true },
    attacks: [
      { name: '骑枪冲刺', hit: 5, dmg: '1d10+3', type: 'piercing', extra: { dmg: '1d6', type: 'piercing' }, uses: 1, weight: 6, text: '{name}伏在座狼背上，平端骑枪冲了过来。' },
      { name: '弯刀', hit: 5, dmg: '1d8+3', type: 'slashing', weight: 3 },
      { name: '座狼撕咬', hit: 5, dmg: '1d6+3', type: 'piercing', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 12 } }, weight: 2 },
    ],
  },
  boar_rider: {
    id: 'boar_rider', name: '猪骑', en: 'Boar Rider', type: 'humanoid', level: 5,
    desc: '猪令的重骑，人和战猪都披铁甲。他们只做一件事：对着阵线最厚的地方撞进去。',
    hp: 58, ac: 16, init: 0, saves: S(5, 0, 4, 0, 1, 0), xp: 250, ai: 'brute',
    traits: { packTactics: true }, condImmune: ['frightened'],
    attacks: [
      { name: '长柄斧', hit: 6, dmg: '2d6+3', type: 'slashing', multi: 2, weight: 3 },
      { name: '冲撞', dmg: '2d8', type: 'bludgeoning', aoe: { save: { abil: 'str', dc: 14, half: true } }, apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 14 } }, recharge: 5, text: '{name}压低身子，战猪朝人堆里撞了过来。' },
    ],
  },
  sunyanin_sapper: {
    id: 'sunyanin_sapper', name: '工兵', en: 'Sunyanin Sapper', type: 'humanoid', level: 3,
    desc: '工兵营的兵，多半是女兵，背着绳尺、镐和火油罐。筑堤、架砲、挖壕都是她们的事，打起来也不退。',
    hp: 26, ac: 13, init: 1, saves: S(3, 1, 3, 2, 1, 0), xp: 100, ai: 'cunning',
    traits: { packTactics: true },
    attacks: [
      { name: '镐击', hit: 5, dmg: '1d8+3', type: 'piercing', weight: 3 },
      { name: '火油罐', dmg: '2d6', type: 'fire', aoe: { save: { abil: 'dex', dc: 12, half: true } }, recharge: 5, minRound: 2, text: '{name}点着了罐口的布条，把罐子扔了过来。' },
    ],
  },
  chained_mage: {
    id: 'chained_mage', name: '戴镣法师', en: 'Chained Mage', type: 'humanoid', level: 5,
    desc: '大地精把会法术的人都叫作萨满，用黑魔晶打的镣铐锁着。上阵时解开一环，身后站着拿钥匙的兵。镣环一合上，法术就放不出来。',
    hp: 32, ac: 12, init: 1, saves: S(-1, 1, 1, 3, 2, 2), xp: 250, ai: 'caster',
    attacks: [
      { name: '火焰喷流', dmg: '4d6', type: 'fire', aoe: { save: { abil: 'dex', dc: 14, half: true } }, recharge: 4, text: '看守松开了一环镣，{name}抬起了手。' },
      { name: '火星', hit: 6, dmg: '2d6+2', type: 'fire', weight: 2 },
      { name: '镣环', hit: 3, dmg: '1d4', type: 'bludgeoning', weight: 2, text: '看守把镣环合上了。{name}只能抡起手上的铁链。' },
    ],
  },
  wudik_archer: {
    id: 'wudik_archer', name: '舞镝门弓手', en: 'Wudikmen Archer', type: 'humanoid', level: 4,
    desc: '舞镝门修正矢道的弓手，掌门尚真的人。他们从不抢着放箭，瞄准了才撒手。',
    hp: 30, ac: 14, init: 3, saves: S(1, 4, 2, 1, 3, 0), xp: 150, ai: 'cunning',
    attacks: [
      { name: '连珠箭', hit: 6, dmg: '1d8+3', type: 'piercing', multi: 2, weight: 3 },
      { name: '瞄准', buff: { cond: 'focused', turns: 2 }, recharge: 5, text: '{name}把弓拉满，停住了。' },
      { name: '透甲箭', hit: 7, dmg: '2d8+3', type: 'piercing', recharge: 5, minRound: 2 },
    ],
  },
  bloodsong_reaver: {
    id: 'bloodsong_reaver', name: '血歌掠兵', en: 'Bloodsong Reaver', type: 'humanoid', level: 2,
    desc: '血歌氏族的棕皮兽人。他们是命令秩序的奴兵，每一仗都被派去打头阵，活下来的才有饭吃。',
    hp: 18, ac: 12, init: 1, saves: S(3, 1, 2, -1, 0, 0), xp: 50, ai: 'brute',
    attacks: [
      { name: '重斧', hit: 4, dmg: '1d10+2', type: 'slashing', weight: 3 },
      { name: '不要命', buff: { cond: 'reckless', turns: 2 }, uses: 1, text: '{name}把盾扔了，两手握住斧柄。' },
    ],
  },
  bloodsong_champion: {
    id: 'bloodsong_champion', name: '血歌先登', en: 'Bloodsong First-Over', type: 'humanoid', level: 6,
    desc: '血歌氏族里每次第一个上墙的勇士，两手各提一把斧。他敬重打得好的对手，也盼着死在这样的人手里。',
    hp: 120, ac: 15, init: 2, saves: S(6, 2, 5, 0, 2, 2), xp: 900, ai: 'brute',
    traits: { boss: true }, condImmune: ['frightened'],
    attacks: [
      { name: '双斧连击', hit: 7, dmg: '2d6+4', type: 'slashing', multi: 2, weight: 3 },
      { name: '撞开', dmg: '2d8', type: 'bludgeoning', aoe: { save: { abil: 'str', dc: 14, half: true } }, apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 14 } }, recharge: 5, minRound: 2, text: '{name}低下肩膀，朝人堆里撞了过来。' },
      { name: '战吼', buff: { cond: 'emboldened', turns: 2, all: true }, recharge: 5, text: '{name}吼了一声，后面的兽人跟着吼了起来。' },
    ],
  },
  command_guard: {
    id: 'command_guard', name: '亲军甲士', en: 'Ninyu Guardsman', type: 'humanoid', level: 7,
    desc: '大元帅亲军的重甲兵，使长戟，腰上挂着寇拉希的粉囊。寇拉希是黑魔晶，粉末撒开，法术和外放的气都使不出来。',
    hp: 84, ac: 17, init: 1, saves: S(6, 1, 5, 1, 3, 1), xp: 600, ai: 'cunning',
    traits: { packTactics: true }, condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '重戟', hit: 7, dmg: '2d8+4', type: 'slashing', multi: 2, weight: 3 },
      { name: '撒寇拉希粉', dmg: '1d6', type: 'necrotic', aoe: { save: { abil: 'con', dc: 15, half: true } }, apply: { cond: 'weakened', turns: 2, save: { abil: 'con', dc: 15 } }, recharge: 5, minRound: 2, text: '{name}扯开粉囊，一把黑灰迎面撒了过来。' },
    ],
  },
  oni_mistdrinker: {
    id: 'oni_mistdrinker', name: '饮雾的鬼', en: 'Mist-drinking Oni', type: 'giant', level: 9,
    desc: '魔岭鬼居来的有角食人魔，三米高，提一根铁棒。他们靠吸食别人的气活着。这一个是来把灵泉里的气喝干的。',
    hp: 250, ac: 17, init: 1, saves: S(8, 1, 7, 3, 4, 4), xp: 3600, ai: 'cunning',
    traits: { boss: true, regen: 5 }, condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '铁棒', hit: 9, dmg: '2d10+5', type: 'bludgeoning', multi: 2, weight: 3 },
      { name: '吸气', hit: 9, dmg: '3d8+4', type: 'necrotic', lifesteal: true, apply: { cond: 'weakened', turns: 2, save: { abil: 'con', dc: 16 } }, weight: 2, text: '{name}张开嘴，对手身上的热气被一口吸了过去。' },
      { name: '铁棒横扫', dmg: '4d8', type: 'bludgeoning', aoe: { save: { abil: 'dex', dc: 16, half: true } }, recharge: 5, minRound: 2, text: '{name}握住棒尾，抡了一整圈。' },
      { name: '吼', dmg: '2d6', type: 'thunder', aoe: { save: { abil: 'wis', dc: 15, half: true } }, apply: { cond: 'frightened', turns: 2, save: { abil: 'wis', dc: 15 } }, recharge: 6, minRound: 3 },
    ],
  },

  // ---- 友军
  chai_woodcutter: {
    id: 'chai_woodcutter', name: '柴门弟子', en: 'Chaimen Woodcutter', type: 'humanoid', level: 2,
    desc: '斧柯山柴门的弟子，使一把樵斧。他们没有同人交过几次手，可是每天劈一千斧，耐打，也站得住。',
    hp: 22, ac: 13, init: 0, saves: S(3, 0, 3, 0, 1, 0), xp: 50, ai: 'brute',
    attacks: [
      { name: '劈砍', hit: 4, dmg: '1d8+2', type: 'slashing', weight: 3 },
      { name: '顶住', buff: { cond: 'shielded', turns: 2, all: true }, uses: 1, text: '{name}横过斧柄，挡在了旁边的人身前。' },
    ],
  },
  xia_disciple: {
    id: 'xia_disciple', name: '各派弟子', en: 'Xia Disciple', type: 'humanoid', level: 3,
    desc: '侠客是仙界修正道的各门各派。这是其中一派的弟子，兵器各不相同，一对一很少吃亏，不习惯同别人并肩站着打。',
    hp: 26, ac: 14, init: 3, saves: S(2, 3, 2, 0, 2, 0), xp: 75, ai: 'cunning',
    attacks: [
      { name: '快击', hit: 5, dmg: '1d6+3', type: 'bludgeoning', multi: 2, weight: 3 },
      { name: '闪身', buff: { cond: 'blurred', turns: 2 }, uses: 1, text: '{name}脚下一错，人已经不在原地。' },
    ],
  },
  sir_veteran: {
    id: 'sir_veteran', name: '室利老兵', en: 'Sir Veteran', type: 'humanoid', level: 3,
    desc: '北方之乱里活下来的室利步兵，持盾和短矛。他们同大地精打了两年，知道队列不能散。',
    hp: 28, ac: 15, init: 0, saves: S(3, 1, 3, 0, 1, 0), xp: 75, ai: 'brute',
    attacks: [
      { name: '矛刺', hit: 5, dmg: '1d8+2', type: 'piercing', weight: 3 },
      { name: '盾列', buff: { cond: 'shielded', turns: 2, all: true }, uses: 1, text: '{name}喊了一声口令，几面盾并到了一起。' },
    ],
  },
  // ---- 改写线（docs/design/s1447/rewrite.md 第 6 节）。莫古翁只在凡人改写线的公斗里当敌人，基托坎只在神的改写线里当敌人。
  moguwon: {
    id: 'moguwon', name: '莫古翁·狼裔', en: 'Moguwon Wolfborn', type: 'humanoid', level: 10,
    desc: '命令秩序的大元帅，人称黑狼，1452 年五十六岁。三十一年前，他带着狼令的精兵闯进猪令元帅的大营，当面打服了对方，才坐上这个位子。他出手不多，专看对手的肩膀，夺兵器比杀人熟练。',
    hp: 220, ac: 18, init: 3, saves: S(7, 4, 7, 5, 6, 5), xp: 5000, ai: 'cunning',
    traits: { boss: true }, condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '横刀', hit: 9, dmg: '2d8+5', type: 'slashing', multi: 2, weight: 3 },
      { name: '夺兵', hit: 9, dmg: '1d8+5', type: 'bludgeoning', apply: { cond: 'weakened', turns: 2, save: { abil: 'str', dc: 16 } }, weight: 2, text: '{name}的左手搭上了对手的兵器，往外一拧。' },
      { name: '军中的摔法', hit: 9, dmg: '2d6+5', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'dex', dc: 16 } }, recharge: 5, minRound: 2, text: '{name}矮身抢进一步，肩膀顶住了对手的胸口。' },
      { name: '一步不退', buff: { cond: 'shielded', turns: 2 }, uses: 1, text: '{name}把刀横在身前，两只脚像钉在了堤石上。' },
    ],
  },
  kitokan: {
    id: 'kitokan', name: '基托坎·猪裔', en: 'Kitokan Boarborn', type: 'humanoid', level: 9,
    desc: '猪令的元帅，管着命令秩序的步卒和先锋，广室城的北墙就是他的兵攻破的。他骑一头披甲的战猪，使长柄斧，从来不受降，也从来不降。',
    hp: 230, ac: 18, init: 1, saves: S(8, 1, 7, 2, 4, 3), xp: 3600, ai: 'brute',
    traits: { boss: true, packTactics: true }, condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '长柄斧', hit: 8, dmg: '2d10+5', type: 'slashing', multi: 2, weight: 3 },
      { name: '战猪冲撞', dmg: '3d8', type: 'bludgeoning', aoe: { save: { abil: 'str', dc: 16, half: true } }, apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 16 } }, recharge: 5, minRound: 2, text: '{name}伏低身子，披甲的战猪直撞过来。' },
      { name: '帅哨', buff: { cond: 'emboldened', turns: 2, all: true }, recharge: 5, text: '{name}吹了一声长哨，身后的盾同时往前压了一步。' },
    ],
  },
  xia_master: {
    id: 'xia_master', name: '各派掌门', en: 'Xia Master', type: 'humanoid', level: 8,
    desc: '友军。仙界一派的掌门，功夫练了几十年，一对一没有输过几次。用的时候写上名字，比如戟林的朱掌门、御犛门的陆真。',
    hp: 85, ac: 16, init: 4, saves: S(4, 6, 4, 2, 5, 2), xp: 600, ai: 'cunning',
    attacks: [
      { name: '连击', hit: 7, dmg: '2d8+4', type: 'piercing', multi: 2, weight: 3 },
      { name: '闪身', buff: { cond: 'blurred', turns: 2 }, uses: 1, text: '{name}脚下一错，人已经不在原地。' },
      { name: '看家的一招', hit: 8, dmg: '3d8+4', type: 'piercing', recharge: 5, minRound: 2, text: '{name}使出了本门压箱底的那一招。' },
    ],
  },
};
