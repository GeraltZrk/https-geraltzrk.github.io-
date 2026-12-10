// s1687《八席》/ enemies.js：本剧本专用的敌人和友军（圣经第 14.1 节）。格式见 docs/DATA_GUIDE.md。
// 摄政有两个条目（regent_spent、regent），生命都高到打不完：两场战斗靠特殊动作的 end:'win' 收场，encounter 里写 noAwe 和 fleeable:false。
const S = (str, dex, con, int, wis, cha) => ({ str, dex, con, int, wis, cha });

export const ENEMIES = {
  noble_retainer: {
    id: 'noble_retainer', name: '贵族家臣', en: 'Noble Retainer', type: 'humanoid', level: 1,
    desc: '华庭贵族养在府里的家丁，穿主人家的号衣，拿短剑和包了铁皮的棍子。打架是他们的本行，打仗不是。',
    hp: 13, ac: 12, init: 1, saves: S(2, 1, 1, 0, 0, 0), xp: 35, ai: 'brute',
    attacks: [
      { name: '短剑', hit: 4, dmg: '1d6+2', type: 'piercing', weight: 3 },
      { name: '抱摔', hit: 4, dmg: '1d4+2', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 11 } }, weight: 2, text: '{name}扔了棍子，拦腰抱了上来。' },
    ],
  },
  wyv_patrolman: {
    id: 'wyv_patrolman', name: '飞龙心巡逻兵', en: 'Wyvernheart Patrolman', type: 'humanoid', level: 1,
    desc: '替飞龙心王国守渡口、收过路钱的兵。枪是旧的，人也懒，对付带刀的客商足够了。',
    hp: 12, ac: 12, init: 1, saves: S(1, 1, 1, 0, 0, 0), xp: 35, ai: 'brute',
    attacks: [
      { name: '旧火枪', hit: 4, dmg: '1d10+1', type: 'piercing', recharge: 4, weight: 5, text: '{name}端起枪，火绳冒了一股烟。' },
      { name: '枪托', hit: 3, dmg: '1d6+1', type: 'bludgeoning', weight: 3 },
    ],
  },
  hedge_wand: {
    id: 'hedge_wand', name: '持杖兵', en: 'Hedge Wand', type: 'humanoid', level: 2,
    desc: '飞龙心军中没有名分的小法师，一手拿魔杖，一手拿短枪。他们多半是熬过了溺亡却没人肯收的洪裔，当兵是唯一的出路。',
    hp: 16, ac: 12, init: 2, saves: S(0, 2, 1, 2, 1, 1), xp: 50, ai: 'caster',
    attacks: [
      { name: '火弹', hit: 4, dmg: '1d8+2', type: 'fire', weight: 3 },
      { name: '水呛', hit: 4, dmg: '1d4+1', type: 'cold', apply: { cond: 'dazed', turns: 1, save: { abil: 'con', dc: 11 } }, recharge: 4, weight: 4, text: '{name}抬了一下魔杖，对面的人喉咙里涌上一口水。' },
    ],
  },
  wyv_dragoon: {
    id: 'wyv_dragoon', name: '飞龙心龙骑兵', en: 'Wyvernheart Dragoon', type: 'humanoid', level: 3,
    desc: '照弗恩人的样式练出来的骑马火枪兵，下了马也能打。他们是飞龙心军中少数拿足饷的人。',
    hp: 28, ac: 14, init: 2, saves: S(3, 2, 2, 0, 1, 0), xp: 100, ai: 'cunning',
    attacks: [
      { name: '马刀', hit: 5, dmg: '1d6+2', type: 'slashing', multi: 2, weight: 3 },
      { name: '短枪齐射', hit: 5, dmg: '2d6+2', type: 'piercing', recharge: 5, weight: 4, text: '{name}抽出短枪，贴着马脖子开了火。' },
    ],
  },
  burnblood: {
    id: 'burnblood', name: '烧血人', en: 'Burnblood', type: 'monstrosity', level: 4,
    desc: '飞龙心的法师和奇械师造出来的东西。它们从前是人，如今四肢着地跑，能像人一样站起来，血里有毒。子弹打进去它们不大在乎，要用刺刀。',
    hp: 38, ac: 13, init: 3, saves: S(4, 3, 4, -2, 1, -2), xp: 150, ai: 'brute',
    resist: ['fire', 'poison'], condImmune: ['poisoned', 'frightened'],
    attacks: [
      { name: '撕咬', hit: 5, dmg: '1d8+3', type: 'piercing', multi: 2, weight: 3 },
      { name: '毒血', hit: 5, dmg: '1d6+3', type: 'slashing', extra: { dmg: '1d6', type: 'poison' }, apply: { cond: 'poisoned', turns: 2, save: { abil: 'con', dc: 13 } }, recharge: 4, weight: 4, text: '{name}撞了上来，伤口里的血溅了人一身。' },
    ],
  },
  wyvern_outrider: {
    id: 'wyvern_outrider', name: '飞龙前哨', en: 'Wyvern Outrider', type: 'humanoid', level: 4,
    desc: '骑着半大双足飞龙的斥候。飞龙还没长到能驮重甲，骑手只带一支短骑枪，靠的是从天上扑下来的那一下。',
    hp: 36, ac: 14, init: 4, saves: S(3, 3, 3, 0, 1, 0), xp: 150, ai: 'cunning',
    attacks: [
      { name: '俯冲', hit: 6, dmg: '1d10+3', type: 'piercing', extra: { dmg: '1d8', type: 'piercing' }, uses: 1, weight: 8, text: '飞龙收起翅膀，{name}压低了枪尖。' },
      { name: '短骑枪', hit: 5, dmg: '1d8+3', type: 'piercing', weight: 3 },
      { name: '尾刺', hit: 5, dmg: '1d6+3', type: 'piercing', apply: { cond: 'poisoned', turns: 2, save: { abil: 'con', dc: 13 } }, weight: 2 },
    ],
  },
  tristan: {
    id: 'tristan', name: '心岭的特里斯坦', en: 'Tristan of Heartsridge', type: 'humanoid', level: 5,
    desc: '飞龙心的飞龙骑手，三十出头。贵族断了摄政的粮以后，他是少数还肯替摄政卖命的军官。今夜他没有骑飞龙，带着骑枪和手枪摸到了塔下。',
    hp: 60, ac: 15, init: 3, saves: S(4, 3, 3, 1, 2, 3), xp: 300, ai: 'cunning',
    attacks: [
      { name: '骑枪突刺', hit: 6, dmg: '2d6+3', type: 'piercing', multi: 2, weight: 3 },
      { name: '手枪', hit: 6, dmg: '2d8+3', type: 'piercing', recharge: 5, weight: 3 },
      { name: '号令', buff: { cond: 'emboldened', turns: 2, all: true }, uses: 1, text: '{name}喊了一句弗恩话，他的人往前压了一步。' },
    ],
  },
  regent_spent: {
    id: 'regent_spent', name: '力竭的摄政', en: 'The Regent, Spent', type: 'humanoid', level: 8,
    desc: '飞龙心摄政，全坎诺最强的战斗法师。他饿了一个月，身后还有两千个兵，每出一击都先分出一半力气罩住他们。就算这样，凭你也打不倒他。',
    hp: 900, ac: 17, init: 4, saves: S(3, 5, 8, 8, 7, 6), xp: 2100, ai: 'caster',
    traits: { boss: true }, condImmune: ['frightened', 'charmed', 'asleep', 'stunned', 'paralyzed'], resist: ['fire', 'cold', 'force'],
    attacks: [
      { name: '一指', hit: 8, dmg: '2d8+4', type: 'force', weight: 3, text: '{name}朝这边看了一眼，抬了一根手指。' },
      { name: '地火', dmg: '3d6', type: 'fire', aoe: { save: { abil: 'dex', dc: 15, half: true } }, recharge: 5, minRound: 2, weight: 5, text: '火从泥水下面翻了上来。' },
      { name: '替兵挡', buff: { cond: 'exposed', turns: 1 }, recharge: 4, weight: 4, text: '{name}转过半个身子，把一面盾张在了他的兵头顶上。' },
    ],
  },
  blind_master: {
    id: 'blind_master', name: '盲师', en: 'Blind Master', type: 'humanoid', level: 5,
    desc: '守刃会的武僧。他年轻时去拔圣剑卡林达尔，被剑光照瞎了，此后留在会里守剑。他靠听声辨位，出手比看得见的人还准。',
    hp: 56, ac: 16, init: 5, saves: S(2, 5, 3, 1, 5, 1), xp: 250, ai: 'cunning', condImmune: ['blinded', 'frightened'],
    attacks: [
      { name: '连打', hit: 7, dmg: '1d8+4', type: 'bludgeoning', multi: 2, weight: 3 },
      { name: '借力', hit: 7, dmg: '2d6+4', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'dex', dc: 14 } }, recharge: 4, weight: 4, text: '{name}顺着对手的来势带了一把。' },
    ],
  },
  shadowshot: {
    id: 'shadowshot', name: '影射手', en: 'Shadowshot', type: 'humanoid', level: 4,
    desc: '林墙兽人的伏击射手。他们的绿皮在林子里很难看见，打一枪就换一个地方。',
    hp: 32, ac: 14, init: 4, saves: S(2, 4, 2, 0, 2, 0), xp: 150, ai: 'cunning',
    attacks: [
      { name: '冷枪', hit: 6, dmg: '1d12+3', type: 'piercing', extra: { dmg: '1d6', type: 'piercing' }, uses: 1, weight: 8, text: '树影里响了一枪，过后才看见{name}。' },
      { name: '火枪', hit: 6, dmg: '1d12+3', type: 'piercing', weight: 3 },
      { name: '撤步', buff: { cond: 'blurred', turns: 2 }, recharge: 5, weight: 2, text: '{name}退进了树后面。' },
    ],
  },
  griffon_knight: {
    id: 'griffon_knight', name: '狮鹫骑士', en: 'Griffon Knight', type: 'humanoid', level: 6,
    desc: '马尔霍德的骑士和他的狮鹫。狮鹫是从蛋里养大的，只认一个主人。人用骑枪，狮鹫用喙和爪。',
    hp: 88, ac: 16, init: 3, saves: S(5, 3, 4, 0, 2, 1), xp: 400, ai: 'cunning',
    attacks: [
      { name: '骑枪与鹫喙', hit: 7, dmg: '2d6+4', type: 'piercing', multi: 2, weight: 3 },
      { name: '扑击', dmg: '3d6', type: 'bludgeoning', aoe: { save: { abil: 'str', dc: 14, half: true } }, apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 14 } }, recharge: 5, minRound: 2, weight: 5, text: '狮鹫张开翅膀，整个身子压了下来。' },
    ],
  },
  panicked_guard: {
    id: 'panicked_guard', name: '乱兵', en: 'Panicked Guardsman', type: 'humanoid', level: 4,
    desc: '王军的火枪兵。同他们连着心的法师军官刚刚死了，死前那一下的怕还留在连心契里。他们见人就刺，自己挨了打也不知道疼。',
    hp: 34, ac: 13, init: 1, saves: S(3, 1, 3, 0, 0, 0), xp: 150, ai: 'brute', condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '刺刀猛刺', hit: 6, dmg: '1d8+3', type: 'piercing', multi: 2, weight: 3 },
      { name: '不要命', buff: { cond: 'reckless', turns: 1 }, recharge: 4, weight: 2, text: '{name}喊着一个不在场的人的名字冲了上来。' },
    ],
  },
  black_acolyte: {
    id: 'black_acolyte', name: '黑色教义的侍从', en: 'Acolyte of the Black Doctrine', type: 'humanoid', level: 7,
    desc: '玛丽尔德的门人，洪裔战斗法师。他们照《黑色教义》互称侍从，认为最强的法师该坐上骷髅王座，不该被几张纸拴住。',
    hp: 78, ac: 15, init: 3, saves: S(1, 3, 4, 6, 4, 3), xp: 550, ai: 'caster', resist: ['necrotic'],
    attacks: [
      { name: '骨矛', hit: 7, dmg: '2d8+4', type: 'piercing', multi: 2, weight: 3 },
      { name: '枯萎之触', hit: 7, dmg: '3d6+4', type: 'necrotic', lifesteal: true, recharge: 4, weight: 4 },
      { name: '瞬盾', buff: { cond: 'arcane_shield', turns: 1 }, uses: 1, weight: 2, text: '{name}身前亮了一下。' },
      { name: '唤起', buff: { cond: 'emboldened', turns: 2, all: true }, uses: 1, text: '{name}念了一句，倒在地上的同伴又动了。' },
    ],
  },
  thal: {
    id: 'thal', name: '塔尔', en: 'Thal', type: 'humanoid', level: 8,
    desc: '玛丽尔德的大弟子，二十二岁，洪裔。老师死后他带着剩下的门人躲了一年。他要国王坐上骷髅王座，先得除掉站在国王身边拿纸的人。',
    hp: 170, ac: 16, init: 4, saves: S(1, 4, 5, 7, 5, 4), xp: 2000, ai: 'caster',
    traits: { boss: true }, resist: ['necrotic'], condImmune: ['frightened'],
    attacks: [
      { name: '骨矛', hit: 8, dmg: '2d8+4', type: 'piercing', multi: 2, weight: 3 },
      { name: '惧咒', dmg: '3d8', type: 'psychic', aoe: { save: { abil: 'wis', dc: 15, half: true } }, apply: { cond: 'frightened', turns: 2, save: { abil: 'wis', dc: 15 } }, recharge: 5, minRound: 2, weight: 6, text: '{name}喊出了老师的名字，广场上的人同时往后退。' },
      { name: '黑军', heal: '3d8+6', recharge: 6, minRound: 3, weight: 3, text: '{name}脚下的石缝里伸出几只白骨的手，替他挡在前面。' },
    ],
  },
  regent: {
    id: 'regent', name: '飞龙心摄政', en: 'The Regent of Wyvernheart', type: 'humanoid', level: 12,
    desc: '飞龙心摄政，全坎诺最强的战斗法师。他不再管自己淹不淹，所以谁也拦不住他。他不会死在你手里。',
    hp: 2400, ac: 19, init: 6, saves: S(4, 7, 10, 10, 9, 8), xp: 5400, ai: 'caster',
    traits: { boss: true }, condImmune: ['frightened', 'charmed', 'asleep', 'stunned', 'paralyzed', 'poisoned'], resist: ['fire', 'cold', 'force', 'necrotic'],
    attacks: [
      { name: '一指', hit: 10, dmg: '2d10+5', type: 'force', multi: 2, weight: 3, text: '{name}没有站起来，只抬了一下手。' },
      { name: '溺', dmg: '3d8', type: 'cold', aoe: { save: { abil: 'con', dc: 17, half: true } }, apply: { cond: 'withering', turns: 3, save: { abil: 'con', dc: 17 } }, recharge: 5, minRound: 2, weight: 6, text: '河滩上的人同时咳了起来，咳出来的是水。' },
      { name: '地火', dmg: '4d6', type: 'fire', aoe: { save: { abil: 'dex', dc: 17, half: true } }, recharge: 5, weight: 4 },
      { name: '法师之死', hit: 11, dmg: '6d10+10', type: 'force', recharge: 6, minRound: 2, weight: 5, text: '{name}看准了一个人。' },
    ],
  },

  // ---- 凡人改写线（rewrite_mortal.js 的 rw_06）。卡米尔和摄政在改写线里都不进战斗。
  link_officer: {
    id: 'link_officer', name: '连心军官', en: 'Covenant Officer', type: 'humanoid', level: 6,
    desc: '王军的法师军官，穿秘银胸甲的洪裔。全团的心神接在他身上，他的心神接在国王身上。他一乱，身边的兵跟着乱。',
    hp: 62, ac: 15, init: 3, saves: S(1, 3, 4, 6, 5, 4), xp: 450, ai: 'caster',
    attacks: [
      { name: '塑能一击', hit: 7, dmg: '2d8+4', type: 'force', weight: 4 },
      { name: '瞬盾', buff: { cond: 'arcane_shield', turns: 1, all: true }, recharge: 5, weight: 3, text: '{name}身前的盾亮了一下就灭了，只朝着打过来的方向。' },
      { name: '稳住', dmg: '1d6', type: 'psychic', apply: { cond: 'dazed', turns: 1, save: { abil: 'wis', dc: 14 } }, recharge: 4, minRound: 2, weight: 3, text: '{name}看了过来。你的手慢了半拍，像是有人替你犹豫了一下。' },
    ],
  },
  linked_grenadier: {
    id: 'linked_grenadier', name: '连心掷弹兵', en: 'Covenant Grenadier', type: 'humanoid', level: 5,
    desc: '王军右翼的掷弹兵，同本团的法师军官连着心。装弹、举枪、上刺刀，一个排像一个人，脸上看不出怕。',
    hp: 46, ac: 15, init: 2, saves: S(4, 2, 4, 0, 2, 0), xp: 250, ai: 'brute',
    attacks: [
      { name: '齐射', hit: 6, dmg: '1d12+3', type: 'piercing', recharge: 4, weight: 5, text: '一排枪同时放平，同时打响。' },
      { name: '刺刀', hit: 6, dmg: '1d8+4', type: 'piercing', weight: 3 },
    ],
  },

  // ---- 友军（写在 encounter 的 allies 里）
  royal_fusilier: {
    id: 'royal_fusilier', name: '王家火枪兵', en: 'Royal Fusilier', type: 'humanoid', level: 3,
    desc: '努尔塞斯提尔王军的步兵，同本团的法师军官连着心。装弹、举枪、上刺刀，一个排像一个人。',
    hp: 28, ac: 14, init: 1, saves: S(2, 1, 2, 0, 1, 0), xp: 100, ai: 'brute',
    attacks: [
      { name: '齐射', hit: 5, dmg: '1d12+2', type: 'piercing', recharge: 4, weight: 5 },
      { name: '刺刀', hit: 5, dmg: '1d8+2', type: 'piercing', weight: 3 },
    ],
  },
  ancardian_rifle: {
    id: 'ancardian_rifle', name: '安卡迪亚线列兵', en: 'Ancardian Line Rifleman', type: 'humanoid', level: 2,
    desc: '安卡迪亚的兵，照安卡德军校的操典装弹。他们没有法师替自己挡弹丸，靠的是装得快、站得住。',
    hp: 18, ac: 13, init: 1, saves: S(2, 1, 2, 0, 1, 0), xp: 50, ai: 'brute',
    attacks: [
      { name: '快装步枪', hit: 4, dmg: '1d10+2', type: 'piercing', weight: 4 },
      { name: '刺刀', hit: 4, dmg: '1d6+2', type: 'piercing', weight: 2 },
    ],
  },
  ungulan_aux: {
    id: 'ungulan_aux', name: '林墙辅兵', en: 'Ungulan Auxiliary', type: 'humanoid', level: 4,
    desc: '林木之墙派给王军的兽人火兵，用火枪，腰里别着战斧。他们的打法是精灵维林迪尔教的，站队列不比王军差。',
    hp: 40, ac: 14, init: 1, saves: S(4, 1, 3, 0, 1, 0), xp: 150, ai: 'brute',
    attacks: [
      { name: '排枪', hit: 6, dmg: '1d12+3', type: 'piercing', recharge: 4, weight: 5 },
      { name: '斧冲', hit: 6, dmg: '1d8+4', type: 'slashing', weight: 3 },
    ],
  },
  seat_wizard: {
    id: 'seat_wizard', name: '席主', en: 'Seat-holder', type: 'humanoid', level: 8,
    desc: '王家巫师的席主，穿秘银胸甲的洪裔。八个席位，各掌一个学派。',
    hp: 90, ac: 16, init: 3, saves: S(1, 3, 5, 7, 6, 4), xp: 700, ai: 'caster',
    attacks: [
      { name: '塑能一击', hit: 8, dmg: '3d8+4', type: 'force', weight: 3 },
      { name: '瞬盾', buff: { cond: 'arcane_shield', turns: 1, all: true }, recharge: 5, weight: 3, text: '{name}身前的盾亮了一下就灭了。' },
    ],
  },
  compact_volunteer: {
    id: 'compact_volunteer', name: '约法志愿兵', en: 'Compact Volunteer', type: 'humanoid', level: 3,
    desc: '努尔塞德和各城来的志愿兵，印坊的学徒、退伍的老兵、造纸坊的工人。枪是各家凑的，没有人同他们连心，他们是自己站在这里的。',
    hp: 26, ac: 13, init: 1, saves: S(2, 1, 2, 0, 1, 0), xp: 100, ai: 'brute',
    attacks: [
      { name: '火枪', hit: 5, dmg: '1d10+2', type: 'piercing', recharge: 4, weight: 4 },
      { name: '刺刀', hit: 5, dmg: '1d8+2', type: 'piercing', weight: 3 },
    ],
  },
};
