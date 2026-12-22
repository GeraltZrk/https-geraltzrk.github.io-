// s1424 / enemies.js：本剧本专用的敌人和友军（ROUTES.md 第 8.1 节）。格式见 docs/DATA_GUIDE.md。
const S = (str, dex, con, int, wis, cha) => ({ str, dex, con, int, wis, cha });

export const ENEMIES = {
  warg: {
    id: 'warg', name: '座狼', en: 'Warg', type: 'beast', level: 2,
    desc: '兽人的坐骑，比狼大一圈，肩高到人的胸口。它们成群围猎，先把人扑倒，再咬喉咙。',
    hp: 22, ac: 13, init: 2, saves: S(3, 2, 2, -3, 1, -2), xp: 50, ai: 'cunning',
    traits: { packTactics: true },
    attacks: [
      { name: '撕咬', hit: 4, dmg: '2d4+2', type: 'piercing', weight: 3 },
      { name: '扑倒', hit: 4, dmg: '1d6+2', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 11 } }, weight: 2, text: '{name}整个身子撞了过来。' },
    ],
  },
  warg_rider: {
    id: 'warg_rider', name: '座狼骑手', en: 'Warg Rider', type: 'humanoid', level: 3,
    desc: '骑在座狼背上的兽人斥候，专咬掉队的人。狼听见你的铃会停一下，骑在上面的那个不会。',
    hp: 30, ac: 14, init: 3, saves: S(3, 2, 3, -1, 1, 0), xp: 100, ai: 'cunning',
    attacks: [
      { name: '骑枪冲刺', hit: 5, dmg: '1d10+3', type: 'piercing', extra: { dmg: '1d6', type: 'piercing' }, uses: 1, weight: 6, text: '{name}伏在座狼背上，平端骑枪冲了过来。' },
      { name: '弯刀', hit: 5, dmg: '1d8+3', type: 'slashing', weight: 3 },
      { name: '座狼撕咬', hit: 4, dmg: '1d6+2', type: 'piercing', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 12 } }, weight: 2 },
    ],
  },
  goblin_fodder: {
    id: 'goblin_fodder', name: '箭垛', en: 'Arrow-fodder', type: 'humanoid', level: 1,
    desc: '被兽人赶在阵前挡箭的洞穴地精奴隶，脖子上拴着铁链，手里只有削尖的木棍。他们往前冲，是因为后面有鞭子。哪天掉过头来，手里还是这根棍子。',
    hp: 5, ac: 11, init: 2, saves: S(-1, 2, 0, 0, -1, -1), xp: 10, ai: 'brute',
    attacks: [
      { name: '乱刺', hit: 3, dmg: '1d4+1', type: 'piercing' },
    ],
  },
  orc_sapper: {
    id: 'orc_sapper', name: '碎石者', en: 'Stonebreaker', type: 'humanoid', level: 3,
    desc: '兽人的坑道兵，背着镐和火油罐。城墙下面有响动，多半就是他们在挖。',
    hp: 28, ac: 13, init: 1, saves: S(4, 1, 3, 0, 0, -1), xp: 100, ai: 'cunning',
    attacks: [
      { name: '镐击', hit: 5, dmg: '1d8+3', type: 'piercing', apply: { cond: 'sundered', turns: 2, save: { abil: 'con', dc: 12 } }, weight: 3 },
      { name: '火油罐', dmg: '2d6', type: 'fire', aoe: { save: { abil: 'dex', dc: 12, half: true } }, recharge: 5, minRound: 2, text: '{name}点着了罐口的破布，把罐子扔了过来。' },
    ],
  },
  siegebreaker_guard: {
    id: 'siegebreaker_guard', name: '破围者亲卫', en: 'Siegebreaker Guard', type: 'humanoid', level: 4,
    desc: '古鲁克·破围者的黑皮兽人亲卫，穿重甲，持大盾。他们在狼门外面围了九年，站队列比东坎诺的骑士还齐，古鲁克不说话，他们也不动。',
    hp: 38, ac: 16, init: 0, saves: S(4, 0, 4, 0, 1, 0), xp: 150, ai: 'brute', condImmune: ['frightened'],
    attacks: [
      { name: '重斧', hit: 6, dmg: '1d8+3', type: 'slashing', multi: 2, weight: 3 },
      { name: '盾墙', buff: { cond: 'shielded', turns: 2, all: true }, uses: 1, text: '{name}把盾牌往地上一顿，旁边的人靠了过来。' },
    ],
  },
  hookpole_orc: {
    id: 'hookpole_orc', name: '钩锤手', en: 'Hook-hammer Orc', type: 'humanoid', level: 5,
    desc: '举着长杆钩锤的兽人步兵。长杆顶上一面是弯刃，一面是锤头，弯刃用来把骑士钩下马，锤头用来砸开落地的人的盔甲。',
    hp: 52, ac: 14, init: 1, saves: S(5, 1, 4, 0, 1, 0), xp: 250, ai: 'brute',
    attacks: [
      { name: '锤头重击', hit: 6, dmg: '2d6+3', type: 'bludgeoning', multi: 2, weight: 3 },
      { name: '钩拽', hit: 6, dmg: '1d10+3', type: 'slashing', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 14 } }, weight: 2, text: '{name}的弯刃钩住了对手，往自己身前一拽。' },
    ],
  },
  ikom: {
    id: 'ikom', name: '伊科姆', en: 'Ikom', type: 'humanoid', level: 3,
    desc: '被俘的年轻黑皮兽人斥候，在地牢里饿了几天。他不求活命，只求死在打斗里，所以出手不留余地，也不防守。',
    hp: 22, ac: 12, init: 1, saves: S(3, 1, 2, -1, 0, 0), xp: 100, ai: 'brute', condImmune: ['frightened'],
    attacks: [
      { name: '劈砍', hit: 4, dmg: '1d8+2', type: 'slashing', weight: 3 },
      { name: '不要命的猛攻', buff: { cond: 'reckless', turns: 2 }, uses: 2, text: '{name}放下了护着胸口的那只手。' },
    ],
  },
  khaara: {
    id: 'khaara', name: '卡拉·碎蹄', en: 'Khaara Hoofbreaker', type: 'humanoid', level: 8,
    desc: '座狼战帮的头领，四十岁，使一柄长杆钩锤，走到哪都跟着两只老狼。她吃一口，给狼一口。',
    hp: 170, ac: 17, init: 2, saves: S(7, 3, 6, 1, 3, 3), xp: 1800, ai: 'cunning',
    traits: { boss: true }, condImmune: ['frightened'],
    attacks: [
      { name: '锤头重击', hit: 8, dmg: '2d8+4', type: 'bludgeoning', multi: 2, weight: 3 },
      { name: '钩拽', hit: 8, dmg: '2d6+4', type: 'slashing', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 15 } }, weight: 2, text: '{name}的弯刃钩住了对手的腿。' },
      { name: '横扫', dmg: '3d8', type: 'slashing', aoe: { save: { abil: 'dex', dc: 15, half: true } }, recharge: 5, minRound: 2, text: '{name}握住杆尾，抡了一整圈。' },
      { name: '战吼', buff: { cond: 'emboldened', turns: 2, all: true }, uses: 1, text: '{name}用兽人的话喊了一句，她的战帮跟着吼了起来。' },
    ],
  },
  vanguard_chief: {
    id: 'vanguard_chief', name: '前锋头领', en: 'Vanguard Chief', type: 'humanoid', level: 8,
    desc: '追兵的头领，两手各提一把斧。他跑在最前面，是因为谁先砍到人，东西就归谁。',
    hp: 160, ac: 16, init: 1, saves: S(7, 1, 6, 0, 2, 2), xp: 1800, ai: 'brute',
    traits: { boss: true }, condImmune: ['frightened'],
    attacks: [
      { name: '双斧连击', hit: 8, dmg: '2d8+4', type: 'slashing', multi: 2, weight: 3 },
      { name: '冲撞', dmg: '2d10', type: 'bludgeoning', aoe: { save: { abil: 'str', dc: 15, half: true } }, recharge: 5, minRound: 2, text: '{name}低下肩膀，朝人堆里撞了过来。' },
      { name: '战吼', buff: { cond: 'emboldened', turns: 2, all: true }, uses: 1 },
    ],
  },
  dookan_zealot: {
    id: 'dookan_zealot', name: '求死的战士', en: 'Dookan Zealot', type: 'humanoid', level: 6,
    desc: '向神冲锋的兽人战士。大杜坎教义说，死在战场上的灵魂会转世，死在神手里是最好的死法，所以他不怕，也不躲。',
    hp: 58, ac: 14, init: 1, saves: S(5, 1, 4, -1, 1, 0), xp: 300, ai: 'brute', condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '战斧', hit: 6, dmg: '2d6+4', type: 'slashing', multi: 2, weight: 3 },
      { name: '舍身一击', hit: 7, dmg: '3d10+4', type: 'slashing', recharge: 4, text: '{name}扔掉盾牌，两手举斧扑了上来。' },
      { name: '不设防', buff: { cond: 'reckless', turns: 2 }, uses: 1 },
    ],
  },
  dwarf_guard: {
    id: 'dwarf_guard', name: '玛瑙之门守军', en: 'Khugdihr Hold-guard', type: 'humanoid', level: 2,
    desc: '玛瑙之门的守军，持盾，背重弩。围城九年，活下来的都是老兵。',
    hp: 24, ac: 16, init: 0, saves: S(2, 0, 3, 0, 1, 0), xp: 50, ai: 'brute',
    attacks: [
      { name: '重弩', hit: 5, dmg: '1d10+2', type: 'piercing', weight: 3 },
      { name: '盾击', hit: 4, dmg: '1d6+2', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 12 } }, weight: 2 },
    ],
  },
  levy_pikeman: {
    id: 'levy_pikeman', name: '征召长矛手', en: 'Levy Pikeman', type: 'humanoid', level: 3,
    desc: '卡斯泰利尔的征召兵，几个星期前还是农夫和学徒。他们的长处是肯站在一起。',
    hp: 26, ac: 14, init: 0, saves: S(2, 1, 2, 0, 0, 0), xp: 75, ai: 'brute',
    attacks: [
      { name: '长矛', hit: 5, dmg: '1d8+2', type: 'piercing', weight: 3 },
      { name: '矛阵', hit: 5, dmg: '2d8+2', type: 'piercing', recharge: 5, text: '几杆长矛同时放平，迎着冲上来的敌人。' },
    ],
  },
  korgus: {
    id: 'korgus', name: '科尔古斯·杜坎森', en: 'Korgus Dookanson', type: 'humanoid', level: 9,
    desc: '兽人的大酋长，不满二十四岁，比最高的骑士高两个头。不披甲，不带兵器，两只拳头上缠着一条铁链。一边打一边大声数数，没站稳的人他不打。',
    hp: 230, ac: 17, init: 3, saves: S(8, 3, 7, 1, 4, 4), xp: 2700, ai: 'brute',
    traits: { boss: true }, condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '缠链的拳头', hit: 9, dmg: '2d10+7', type: 'bludgeoning', multi: 3, weight: 4 },
      { name: '抓起来摔出去', hit: 8, dmg: '2d10+5', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 16 } }, weight: 2, text: '{name}一只手抓住对手的肩甲，把人抡过了头顶。' },
      { name: '砸地', dmg: '3d8', type: 'bludgeoning', aoe: { save: { abil: 'str', dc: 15, half: true } }, recharge: 5, minRound: 2, text: '{name}两拳一起砸在地上，圈里的人都站不稳了。' },
      { name: '杜坎的名字', buff: { cond: 'emboldened', turns: 2 }, uses: 1, text: '{name}朝着身后的几万人喊了一声杜坎，几万人跟着喊了回来。' },
    ],
  },
  brog_deadfang: {
    id: 'brog_deadfang', name: '布罗格·死齿', en: 'Brog Deadfang', type: 'humanoid', level: 7,
    desc: '古鲁克手下的头领，嗓门大，爱吹牛，镶着一颗金牙。脖子上的铁环换得最勤，因为他老是输给你。',
    hp: 150, ac: 16, init: 1, saves: S(6, 1, 6, 0, 2, 2), xp: 1500, ai: 'brute',
    traits: { boss: true }, condImmune: ['frightened'],
    attacks: [
      { name: '骨锤', hit: 7, dmg: '2d8+4', type: 'bludgeoning', multi: 2, weight: 3 },
      { name: '孢子囊', dmg: '3d6', type: 'poison', aoe: { save: { abil: 'con', dc: 14, half: true } }, recharge: 5, minRound: 2, text: '{name}捏破了挂在胸前的一只皮囊，灰绿色的粉扬了起来。' },
      { name: '战吼', buff: { cond: 'emboldened', turns: 2, all: true }, uses: 1, text: '{name}喊：就是那个响的！抢他的铃！' },
    ],
  },
  griffon_knight: {
    id: 'griffon_knight', name: '狮鹫骑士', en: 'Griffon Knight', type: 'humanoid', level: 5,
    desc: '马尔霍德王国的狮鹫骑士，骑着狮鹫从半空扎下来，捅一枪再拉起。老国王格里夫七世七十岁了，还骑在最前面。',
    hp: 48, ac: 15, init: 3, saves: S(4, 3, 3, 0, 1, 1), xp: 250, ai: 'cunning',
    attacks: [
      { name: '俯冲的骑枪', hit: 6, dmg: '2d8+3', type: 'piercing', extra: { dmg: '1d8', type: 'piercing' }, uses: 1, weight: 6, text: '{name}收拢狮鹫的翅膀，从半空直扎下来。' },
      { name: '狮鹫的喙和爪', hit: 6, dmg: '2d6+3', type: 'slashing', multi: 2, weight: 3 },
    ],
  },
  // ---- 第四版新加（ROUTES.md 第 8.1 节）
  flayer: {
    id: 'flayer', name: '剥皮的人', en: 'The Flayer', type: 'humanoid', level: 3,
    desc: '使一把薄刀，走路没有声音。他不要你的命，要你背上那块皮，所以专往背后绕。刀柄上裹着一条蓝布。',
    hp: 30, ac: 14, init: 4, saves: S(1, 4, 1, 1, 2, 0), xp: 100, ai: 'cunning',
    attacks: [
      { name: '背后一刀', hit: 7, dmg: '1d8+3', type: 'slashing', apply: { cond: 'bleeding', turns: 2, save: { abil: 'con', dc: 12 } }, uses: 1, weight: 8, text: '{name}已经绕到了背后，薄刀贴着背上的字削过去。' },
      { name: '薄刀', hit: 5, dmg: '1d6+3', type: 'slashing', multi: 2, weight: 3 },
      { name: '贴着墙走', buff: { cond: 'blurred', turns: 1 }, recharge: 5, minRound: 2, text: '{name}往暗处一退，只听得见刀刮墙皮的声音。' },
    ],
  },
  rot_chief: {
    id: 'rot_chief', name: '战帮头领', en: 'Warband Chief', type: 'humanoid', level: 4,
    desc: '脖子上戴着一只铁环，抢来的，照兽人的规矩就归他。打死他容易，他一死，手下的人就要出事。',
    hp: 55, ac: 14, init: 1, saves: S(5, 1, 4, 0, 1, 2), xp: 300, ai: 'brute',
    traits: { boss: true }, condImmune: ['frightened'],
    attacks: [
      { name: '大斧', hit: 6, dmg: '1d12+3', type: 'slashing', weight: 3 },
      { name: '拿头撞', hit: 6, dmg: '1d8+3', type: 'bludgeoning', apply: { cond: 'dazed', turns: 1, save: { abil: 'con', dc: 12 } }, weight: 2, text: '{name}揪住对手的领子，一头撞了上去。' },
      { name: '叫人', buff: { cond: 'emboldened', turns: 2, all: true }, uses: 1, text: '{name}拍着脖子上的铁环吼了一声，周围的人全站了起来。' },
    ],
  },
  mad_orc: {
    id: 'mad_orc', name: '疯了的兽人', en: 'Maddened Orc', type: 'humanoid', level: 3,
    desc: '两眼通红，见活的就砍，砍自己人也不停手。不躲，不喊疼，叫名字也不应。只有听见铃响，他会愣一下。',
    hp: 34, ac: 11, init: 2, saves: S(4, 0, 4, -4, -3, -3), xp: 100, ai: 'brute', condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '乱砍', hit: 7, dmg: '1d10+3', type: 'slashing', weight: 3 },
      { name: '扑上来咬', hit: 6, dmg: '1d8+3', type: 'piercing', apply: { cond: 'bleeding', turns: 2, save: { abil: 'con', dc: 12 } }, weight: 2, text: '{name}连斧子都忘了，张嘴咬了上来。' },
    ],
  },
  caero_duel: {
    id: 'caero_duel', name: '斗枪郡的凯罗', en: 'Caero of Jousting', type: 'humanoid', level: 5,
    desc: '阿德尼卡的骑士，二十二岁，脸涨得通红。照比武场的规矩，他先敬礼，再捅你。',
    hp: 72, ac: 17, init: 2, saves: S(5, 2, 4, 0, 1, 3), xp: 600, ai: 'cunning',
    traits: { boss: true },
    attacks: [
      { name: '长剑', hit: 6, dmg: '1d8+4', type: 'slashing', multi: 2, weight: 3 },
      { name: '敬礼，然后突刺', hit: 8, dmg: '2d8+4', type: 'piercing', recharge: 5, weight: 5, text: '{name}把剑竖在脸前敬了个礼，礼没有收完，剑尖已经到了。' },
      { name: '盾撞', hit: 6, dmg: '1d6+4', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 13 } }, weight: 2 },
    ],
  },
  korgus_play: {
    id: 'korgus_play', name: '科尔古斯·杜坎森', en: 'Korgus Dookanson', type: 'humanoid', level: 6,
    desc: '兽人的大酋长。他收着力气打，一边打一边大声数数。你倒了他就停手，等你站稳了再来。',
    hp: 180, ac: 15, init: 2, saves: S(8, 3, 7, 1, 4, 4), xp: 900, ai: 'brute',
    traits: { boss: true }, condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '数着打的一拳', hit: 6, dmg: '2d8+3', type: 'bludgeoning', weight: 4, text: '{name}大声报了个数，一拳砸过来。' },
      { name: '拎起来，放下', hit: 6, dmg: '1d8+3', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 13 } }, minRound: 2, recharge: 5, text: '{name}揪住对手的领子拎离了地面，想了想，又扔了回去。' },
    ],
  },
  korgus_full: {
    id: 'korgus_full', name: '科尔古斯，红了眼', en: 'Korgus, Red-Eyed', type: 'humanoid', level: 11,
    desc: '兽人的大酋长，两只眼睛都红了。他不再收力，也不再笑。他嘴里还在数数，数得越来越乱。',
    hp: 280, ac: 17, init: 4, saves: S(9, 3, 8, 0, 3, 4), xp: 4500, ai: 'brute',
    traits: { boss: true }, condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '缠链的拳头', hit: 9, dmg: '2d8+6', type: 'bludgeoning', multi: 2, weight: 4 },
      { name: '抡起来砸地', hit: 9, dmg: '2d10+6', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 16 } }, weight: 2, text: '{name}把对手整个抡起来，朝地上砸。' },
      { name: '它在喊', dmg: '2d6', type: 'psychic', aoe: { save: { abil: 'wis', dc: 15, half: true } }, apply: { cond: 'dazed', turns: 1 }, recharge: 5, minRound: 3, text: '{name}抱住脑袋吼了一声。吼的不是他自己的话，十万个兽人跟着一起吼。' },
    ],
  },
  korgus_free: {
    id: 'korgus_free', name: '科尔古斯，自己跟你打', en: 'Korgus, Himself', type: 'humanoid', level: 10,
    desc: '他耳朵里从来没有这么安静过。这一拳没有人叫他打，是他自己想打。他每次出拳前都先笑。',
    hp: 170, ac: 16, init: 3, saves: S(8, 3, 7, 1, 5, 5), xp: 3300, ai: 'brute',
    traits: { boss: true }, condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '出拳', hit: 8, dmg: '3d8+5', type: 'bludgeoning', weight: 1, text: '{name}先咧开嘴笑了，然后一拳打了过来。' },
    ],
  },
  gurukk: {
    id: 'gurukk', name: '古鲁克·破围者', en: 'Gurukk Siegebreaker', type: 'humanoid', level: 10,
    desc: '攻破狼门的黑皮兽人将军，五十岁上下，瘦，一只眼睛是灰的。他使一杆长矛，不喊，不吼，专打你露出来的地方。',
    hp: 210, ac: 18, init: 3, saves: S(6, 4, 6, 4, 6, 4), xp: 3300, ai: 'cunning',
    traits: { boss: true }, condImmune: ['frightened'],
    attacks: [
      { name: '一矛', hit: 9, dmg: '2d8+5', type: 'piercing', multi: 2, weight: 4 },
      { name: '绊', hit: 9, dmg: '1d10+5', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'dex', dc: 15 } }, weight: 2, text: '{name}的矛杆贴着地面一扫。' },
      { name: '“你想清楚了没有”', hit: 9, dmg: '1d6+3', type: 'piercing', apply: { cond: 'exposed', turns: 2, save: { abil: 'wis', dc: 15 } }, recharge: 5, minRound: 2, weight: 4, text: '{name}停下来问：你想清楚了没有？你一张嘴，矛尖就到了。' },
      { name: '叫亲卫上前', buff: { cond: 'shielded', turns: 2, all: true }, uses: 1, minRound: 2, text: '{name}抬了一下手，黑甲的亲卫朝前走了一步。' },
    ],
  },
  gurukk_last: {
    id: 'gurukk_last', name: '古鲁克，四个儿子都没了', en: 'Gurukk, Childless', type: 'humanoid', level: 8,
    desc: '他把头盔摘了，盾也扔了，只剩一杆矛。他不护自己，也不看你的刀，他在等你往前走一步。',
    hp: 90, ac: 13, init: 1, saves: S(5, 2, 4, 3, 2, 1), xp: 1500, ai: 'brute',
    traits: { boss: true }, condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '不留后手的一矛', hit: 8, dmg: '3d8+4', type: 'piercing', weight: 3 },
      { name: '不设防', buff: { cond: 'reckless', turns: 2 }, uses: 2, text: '{name}把护着胸口的那只手放了下来。' },
    ],
  },
  coralinde: {
    id: 'coralinde', name: '科拉琳德', en: 'Coralinde', type: 'humanoid', level: 9,
    desc: '蓝宝石之眼的见证长，五十岁，右手少一根小指。空手，袖子里一把短刀。你会的每一招都是她教的，她知道你下一步往哪边闪。',
    hp: 180, ac: 17, init: 4, saves: S(3, 6, 4, 4, 6, 5), xp: 2700, ai: 'cunning',
    traits: { boss: true }, condImmune: ['frightened'],
    attacks: [
      { name: '反手刀', hit: 8, dmg: '2d6+5', type: 'slashing', multi: 2, weight: 4 },
      { name: '摔', hit: 8, dmg: '2d8+3', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'dex', dc: 15 } }, weight: 2, text: '{name}抓住对手的手腕一转身，人就到了地上。' },
      { name: '“这招我教过你”', buff: { cond: 'shielded', turns: 1 }, recharge: 5, minRound: 2, text: '{name}侧了侧身，刀从她肩膀旁边滑了过去。她说：这招我教过你。' },
    ],
  },
  bell_gang: {
    id: 'bell_gang', name: '铃营的人', en: 'Bell Camp Hand', type: 'humanoid', level: 2,
    desc: '震聋了的狼门守门兵，手里是菜刀和扫帚，脖子上是铃。打人不行，吵架第一，因为谁骂他们都听不见。',
    hp: 22, ac: 13, init: 0, saves: S(2, 0, 3, 0, 2, 0), xp: 50, ai: 'brute',
    attacks: [
      { name: '菜刀', hit: 4, dmg: '1d6+2', type: 'slashing', weight: 3 },
      { name: '拿铃砸', hit: 4, dmg: '1d6+2', type: 'bludgeoning', apply: { cond: 'dazed', turns: 1, save: { abil: 'con', dc: 11 } }, weight: 2, text: '{name}抡起自己的铃，照着脑门就是一下。' },
    ],
  },
  gurad: {
    id: 'gurad', name: '古拉德·碎心者', en: 'Gurad Heartbreaker', type: 'humanoid', level: 8,
    desc: '科尔古斯手下最能打的大头领。龙炉那夜他扔了斧子，再也没有捡回来，现在他空着两只手打。',
    hp: 150, ac: 15, init: 1, saves: S(7, 1, 6, 0, 3, 2), xp: 1800, ai: 'brute',
    condImmune: ['frightened'],
    attacks: [
      { name: '巴掌', hit: 8, dmg: '2d6+5', type: 'bludgeoning', multi: 2, weight: 3 },
      { name: '抱住不放', hit: 8, dmg: '2d8+5', type: 'bludgeoning', apply: { cond: 'restrained', turns: 2, save: { abil: 'str', dc: 15 } }, weight: 2, text: '{name}张开两条胳膊把人箍住，嘴里说：别动，我不想砍你。' },
    ],
  },
  gurukk_ally: {
    id: 'gurukk_ally', name: '古鲁克，守着下门', en: 'Gurukk at the Low Gate', type: 'humanoid', level: 9,
    desc: '他背靠着狼门最深处那扇铁门，儿子在门后面。谁想过去，得先从他身上踩过去。',
    hp: 170, ac: 18, init: 3, saves: S(6, 4, 6, 4, 6, 4), xp: 2700, ai: 'cunning',
    condImmune: ['frightened'],
    attacks: [
      { name: '一矛', hit: 9, dmg: '2d8+5', type: 'piercing', multi: 2, weight: 4 },
      { name: '绊', hit: 9, dmg: '1d10+5', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'dex', dc: 15 } }, weight: 2 },
    ],
  },
  ricain_ally: {
    id: 'ricain_ally', name: '里凯恩', en: 'Ricain', type: 'humanoid', level: 6,
    desc: '卡斯泰利尔的前元帅。他这辈子第一次听别人的命令冲锋。',
    hp: 80, ac: 18, init: 1, saves: S(5, 1, 4, 1, 1, 3), xp: 450, ai: 'brute',
    attacks: [
      { name: '长剑', hit: 7, dmg: '1d8+5', type: 'slashing', multi: 2, weight: 3 },
      { name: '骑枪冲锋', hit: 7, dmg: '2d10+5', type: 'piercing', uses: 1, weight: 6, text: '{name}喊了半句口号，又咽了回去，平端骑枪冲了过去。' },
    ],
  },

  // ---- 序章和第一幕开头用的弱一档：主角一个人，1 到 2 级
  orc_looter: {
    id: 'orc_looter', name: '抢东西的兽人', en: 'Orc Looter', type: 'humanoid', level: 1,
    desc: '落在大队后面的兽人，忙着翻死人的口袋。他急着去抢下一家，没有把你当回事。',
    hp: 10, ac: 12, init: 0, saves: S(2, 0, 2, -2, -1, -1), xp: 25, ai: 'brute',
    attacks: [
      { name: '短斧', hit: 3, dmg: '1d6+1', type: 'slashing', weight: 3 },
    ],
  },
  shield_orc: {
    id: 'shield_orc', name: '黑皮亲卫', en: 'Shield-bearer', type: 'humanoid', level: 2,
    desc: '古鲁克的重甲亲卫，举着一人高的大盾。他今天只管堵桥，懒得追人。',
    hp: 14, ac: 14, init: -1, saves: S(3, -1, 3, 0, 1, 0), xp: 50, ai: 'brute',
    attacks: [
      { name: '拿大盾撞', hit: 4, dmg: '1d6+2', type: 'bludgeoning', weight: 3 },
    ],
  },
  wolf_scout: {
    id: 'wolf_scout', name: '骑狼的兽人', en: 'Wolf Scout', type: 'humanoid', level: 1,
    desc: '走在大队前面的兽人斥候，骑一头瘦座狼。将军叫他别弄死蓝眼睛的人，他打起来有点放不开手。',
    hp: 14, ac: 12, init: 2, saves: S(2, 2, 2, -1, 1, 0), xp: 50, ai: 'brute',
    attacks: [
      { name: '弯刀', hit: 3, dmg: '1d6+2', type: 'slashing', weight: 3 },
      { name: '座狼撕咬', hit: 3, dmg: '1d6+1', type: 'piercing', weight: 2 },
    ],
  },
  lean_warg: {
    id: 'lean_warg', name: '瘦座狼', en: 'Lean Warg', type: 'beast', level: 1,
    desc: '主人冲进屋里抢东西去了，它自己在院子里找吃的。肋骨一根一根看得见，见肉就咬。',
    hp: 8, ac: 12, init: 2, saves: S(2, 2, 1, -3, 1, -2), xp: 25, ai: 'brute',
    attacks: [
      { name: '撕咬', hit: 3, dmg: '1d6+1', type: 'piercing', weight: 3 },
    ],
  },
  bench_brawler: {
    id: 'bench_brawler', name: '抡板凳的聋兵', en: 'Bench Brawler', type: 'humanoid', level: 1,
    desc: '震聋了的守门兵，手里一条板凳。他们没有恶意，就是看不惯狗腿子。',
    hp: 10, ac: 11, init: 0, saves: S(2, 0, 2, 0, 1, 0), xp: 25, ai: 'brute',
    attacks: [
      { name: '抡起来就打', hit: 3, dmg: '1d6+1', type: 'bludgeoning', weight: 3 },
    ],
  },
};

// ---- 第二幕往后的老兵：名字、来历跟上面一样，本事高一截。文字里认不出差别，打起来认得出。
const vet = (id, from, over) => { ENEMIES[id] = { ...from, ...over, id }; };
const hits = (from, first) => [{ ...from.attacks[0], ...first }, ...from.attacks.slice(1)];

vet('siegebreaker_vet', ENEMIES.siegebreaker_guard, { level: 6, hp: 58, saves: S(6, 0, 5, 0, 2, 1), xp: 250, attacks: hits(ENEMIES.siegebreaker_guard, { hit: 7, dmg: '2d6+4' }) });
vet('siegebreaker_elite', ENEMIES.siegebreaker_guard, { level: 8, hp: 80, ac: 17, saves: S(7, 1, 6, 0, 3, 1), xp: 450, attacks: hits(ENEMIES.siegebreaker_guard, { hit: 8, dmg: '2d8+5' }) });
vet('hookpole_vet', ENEMIES.hookpole_orc, { level: 6, hp: 62, saves: S(6, 1, 5, 0, 1, 0), xp: 300, attacks: hits(ENEMIES.hookpole_orc, { hit: 7, dmg: '2d6+5' }) });
vet('warg_vet', ENEMIES.warg_rider, {
  level: 6, hp: 52, ac: 15, saves: S(5, 3, 4, -1, 2, 0), xp: 250,
  attacks: [
    { name: '骑枪冲刺', hit: 7, dmg: '2d10+4', type: 'piercing', extra: { dmg: '1d6', type: 'piercing' }, uses: 1, weight: 6, text: '{name}伏在座狼背上，平端骑枪冲了过来。' },
    { name: '弯刀', hit: 7, dmg: '1d8+4', type: 'slashing', multi: 2, weight: 3 },
    { name: '座狼撕咬', hit: 7, dmg: '2d6+4', type: 'piercing', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 14 } }, weight: 2 },
  ],
});
vet('mad_orc_vet', ENEMIES.mad_orc, { level: 6, hp: 55, ac: 12, saves: S(6, 0, 6, -4, -2, -2), xp: 250, attacks: hits(ENEMIES.mad_orc, { hit: 8, dmg: '1d10+5', multi: 2 }) });
vet('orc_vet', {
  id: '', name: '兽人劫掠者', en: 'Orc Raider', type: 'humanoid', ai: 'brute', init: 1,
  desc: '跟着科尔古斯一路打过来的老兵，獠牙上套着铜环，斧刃上全是豁口。',
  attacks: [
    { name: '大斧', hit: 6, dmg: '1d12+4', type: 'slashing', multi: 2, weight: 3 },
    { name: '冲锋', hit: 6, dmg: '1d8+4', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 13 } }, recharge: 5 },
  ],
}, { level: 5, hp: 42, ac: 14, saves: S(5, 1, 4, -1, 1, 0), xp: 200 });
vet('knight_vet', {
  id: '', name: '骑士', en: 'Knight', type: 'humanoid', ai: 'brute', init: 1, condImmune: ['frightened'],
  desc: '打过仗的骑士，板甲上全是坑。他听惯了命令，叫他冲他就冲。',
  attacks: [
    { name: '长剑', hit: 8, dmg: '1d10+5', type: 'slashing', multi: 2, weight: 3 },
    { name: '盾猛击', hit: 8, dmg: '2d6+5', type: 'bludgeoning', apply: { cond: 'dazed', turns: 1, save: { abil: 'con', dc: 14 } }, recharge: 5 },
  ],
}, { level: 7, hp: 66, ac: 18, saves: S(6, 1, 5, 0, 2, 3), xp: 400 });
vet('guardsman_vet', {
  id: '', name: '武装扈兵', en: 'Man-at-Arms', type: 'humanoid', ai: 'brute', init: 0,
  desc: '领主家养的兵，锁子甲擦过油。他们不问对错，只看旗子。',
  attacks: [
    { name: '单手剑', hit: 6, dmg: '1d8+3', type: 'slashing', multi: 2, weight: 3 },
    { name: '盾击', hit: 6, dmg: '1d6+3', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 13 } }, recharge: 5 },
  ],
}, { level: 4, hp: 36, ac: 16, saves: S(4, 1, 3, 0, 1, 0), xp: 150 });

// 头目的最后一仗：跟他们第一次交手时不是一个打法
vet('caero_vet', ENEMIES.caero_duel, { level: 7, hp: 95, attacks: hits(ENEMIES.caero_duel, { hit: 8, dmg: '1d8+6', multi: 3 }) });
vet('brog_vet', ENEMIES.brog_deadfang, { level: 9, hp: 170, attacks: hits(ENEMIES.brog_deadfang, { hit: 8, dmg: '2d8+5', multi: 3 }) });
vet('coralinde_last', ENEMIES.coralinde, { level: 11, hp: 250, ac: 18, attacks: hits(ENEMIES.coralinde, { hit: 11, dmg: '3d8+9', multi: 3 }) });
vet('gurukk_bridge', ENEMIES.gurukk, { level: 11, hp: 240, attacks: hits(ENEMIES.gurukk, { hit: 11, dmg: '2d10+8', multi: 3 }) });
