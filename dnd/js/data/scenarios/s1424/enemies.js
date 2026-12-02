// s1424 / enemies.js：本剧本专用的敌人和友军（圣经第 14.1 节）。格式见 docs/DATA_GUIDE.md。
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
    desc: '骑在座狼背上的兽人斥候，替大队探路、咬住溃兵的队尾。他们打一下就走，绕一圈再回来。',
    hp: 30, ac: 14, init: 3, saves: S(3, 2, 3, -1, 1, 0), xp: 100, ai: 'cunning',
    attacks: [
      { name: '骑枪冲刺', hit: 5, dmg: '1d10+3', type: 'piercing', extra: { dmg: '1d6', type: 'piercing' }, uses: 1, weight: 6, text: '{name}伏在座狼背上，平端骑枪冲了过来。' },
      { name: '弯刀', hit: 5, dmg: '1d8+3', type: 'slashing', weight: 3 },
      { name: '座狼撕咬', hit: 4, dmg: '1d6+2', type: 'piercing', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 12 } }, weight: 2 },
    ],
  },
  goblin_fodder: {
    id: 'goblin_fodder', name: '箭垛', en: 'Arrow-fodder', type: 'humanoid', level: 1,
    desc: '被兽人赶在阵前挡箭的洞穴地精奴隶，脖子上套着铁环，手里只有削尖的木棍。他们往前冲，是因为后面有鞭子。',
    hp: 5, ac: 11, init: 2, saves: S(-1, 2, 0, 0, -1, -1), xp: 10, ai: 'brute',
    attacks: [
      { name: '乱刺', hit: 3, dmg: '1d4+1', type: 'piercing' },
    ],
  },
  orc_sapper: {
    id: 'orc_sapper', name: '碎石者', en: 'Stonebreaker', type: 'humanoid', level: 3,
    desc: '兽人的坑道兵，背着镐和火油罐。玛瑙之门的外门就是他们从地下挖穿的。',
    hp: 28, ac: 13, init: 1, saves: S(4, 1, 3, 0, 0, -1), xp: 100, ai: 'cunning',
    attacks: [
      { name: '镐击', hit: 5, dmg: '1d8+3', type: 'piercing', apply: { cond: 'sundered', turns: 2, save: { abil: 'con', dc: 12 } }, weight: 3 },
      { name: '火油罐', dmg: '2d6', type: 'fire', aoe: { save: { abil: 'dex', dc: 12, half: true } }, recharge: 5, minRound: 2, text: '{name}点着了罐口的破布，把罐子扔了过来。' },
    ],
  },
  siegebreaker_guard: {
    id: 'siegebreaker_guard', name: '破围者亲卫', en: 'Siegebreaker Guard', type: 'humanoid', level: 4,
    desc: '古鲁克·破围者的黑皮兽人亲卫，穿重甲，持大盾。他们在玛瑙之门外打了九年围城，站队列比东坎诺的骑士还齐。',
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
    desc: '座狼战帮的头领，四十岁上下，脸上的疤割成了整齐的纹样，使一柄长杆钩锤。她守兽人的规矩，也只守兽人的规矩。',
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
    desc: '最后一拨追兵的头领，两手各提一把斧。没有人知道他的名字，他是来抢在别人前面的。',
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
  // ---- 改写线（docs/design/s1424/rewrite.md 第 6 节）
  korgus: {
    id: 'korgus', name: '科尔古斯·杜坎森', en: 'Korgus Dookanson', type: 'humanoid', level: 9,
    desc: '兽人的大酋长，不满二十四岁，通过了杜坎森七试的第一个兽人。他不用兵器，两只拳头上缠着铁链。他空手捏碎过一个巫妖的头骨，也用这双手砸断过石像。',
    hp: 230, ac: 17, init: 3, saves: S(8, 3, 7, 1, 4, 4), xp: 2700, ai: 'brute',
    traits: { boss: true }, condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '缠链的拳头', hit: 8, dmg: '2d8+5', type: 'bludgeoning', multi: 2, weight: 4 },
      { name: '抓起来摔出去', hit: 8, dmg: '2d10+5', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 16 } }, weight: 2, text: '{name}一只手抓住对手的肩甲，把人抡过了头顶。' },
      { name: '砸地', dmg: '3d8', type: 'bludgeoning', aoe: { save: { abil: 'str', dc: 15, half: true } }, recharge: 5, minRound: 2, text: '{name}两拳一起砸在地上，圈里的人都站不稳了。' },
      { name: '杜坎的名字', buff: { cond: 'emboldened', turns: 2 }, uses: 1, text: '{name}朝着身后的几万人喊了一声杜坎，几万人跟着喊了回来。' },
    ],
  },
  brog_deadfang: {
    id: 'brog_deadfang', name: '布罗格·死齿', en: 'Brog Deadfang', type: 'humanoid', level: 7,
    desc: '死齿氏族的头领，二十五岁。他的氏族靠拷问亡魂问事，上阵前嚼一种让人不知道疼的蘑菇。杜坎森输了夺斗，他不肯认。',
    hp: 150, ac: 16, init: 1, saves: S(6, 1, 6, 0, 2, 2), xp: 1500, ai: 'brute',
    traits: { boss: true }, condImmune: ['frightened'],
    attacks: [
      { name: '骨锤', hit: 7, dmg: '2d8+4', type: 'bludgeoning', multi: 2, weight: 3 },
      { name: '孢子囊', dmg: '3d6', type: 'poison', aoe: { save: { abil: 'con', dc: 14, half: true } }, recharge: 5, minRound: 2, text: '{name}捏破了挂在胸前的一只皮囊，灰绿色的粉扬了起来。' },
      { name: '战吼', buff: { cond: 'emboldened', turns: 2, all: true }, uses: 1, text: '{name}喊的是杜坎森的名号。跟着他的人还肯应这个名号。' },
    ],
  },
  griffon_knight: {
    id: 'griffon_knight', name: '狮鹫骑士', en: 'Griffon Knight', type: 'humanoid', level: 5,
    desc: '友军。马尔霍德王国的狮鹫骑士，骑在狮鹫背上，从半空俯冲下来再拉起。兽人在山里没有见过这种打法。',
    hp: 48, ac: 15, init: 3, saves: S(4, 3, 3, 0, 1, 1), xp: 250, ai: 'cunning',
    attacks: [
      { name: '俯冲的骑枪', hit: 6, dmg: '2d8+3', type: 'piercing', extra: { dmg: '1d8', type: 'piercing' }, uses: 1, weight: 6, text: '{name}收拢狮鹫的翅膀，从半空直扎下来。' },
      { name: '狮鹫的喙和爪', hit: 6, dmg: '2d6+3', type: 'slashing', multi: 2, weight: 3 },
    ],
  },
};
