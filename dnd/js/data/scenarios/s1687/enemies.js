// s1687《八席》/ enemies.js：本剧本专用的敌人和友军（ROUTES.md 第 8.1 节，旧条目全部保留）。格式见 docs/DATA_GUIDE.md。
// 摄政有两个条目（regent_spent、regent），照正常场次打不完：配 rounds、友军或 hpMult: 0.6，最后一下留给场景选项。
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
  old_servant: {
    id: 'old_servant', name: '伯爵家的家丁', en: 'Old Family Servant', type: 'humanoid', level: 1,
    desc: '老伯爵家里的旧家丁，工钱欠了半年。他们从小看着你长大，棍子抡得很响，落下来总要收几分力。',
    hp: 5, ac: 11, init: 0, saves: S(1, 0, 1, 0, 0, 0), xp: 25, ai: 'brute',
    attacks: [
      { name: '棍子', hit: 2, dmg: '1d4', type: 'bludgeoning', weight: 3 },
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
    desc: '飞龙心军中没有名分的小法师，一手拿魔杖，一手拿短枪。他们小时候都在大雨天差点淹死过，当兵是唯一肯收他们的地方。',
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
      { name: '马刀', hit: 5, dmg: '1d10+3', type: 'slashing', multi: 2, weight: 3 },
      { name: '短枪齐射', hit: 5, dmg: '2d10+3', type: 'piercing', recharge: 5, weight: 4, text: '{name}抽出短枪，贴着马脖子开了火。' },
    ],
  },
  burnblood: {
    id: 'burnblood', name: '烧血人', en: 'Burnblood', type: 'monstrosity', level: 4,
    desc: '飞龙心的法师和奇械师造出来的东西。它们从前是人，如今四肢着地跑，能像人一样站起来，血里有毒。子弹打进去它们不大在乎，要用刺刀。',
    hp: 38, ac: 13, init: 3, saves: S(4, 3, 4, -2, 1, -2), xp: 150, ai: 'brute',
    resist: ['fire', 'poison'], condImmune: ['poisoned', 'frightened'],
    attacks: [
      { name: '撕咬', hit: 5, dmg: '2d8+5', type: 'piercing', multi: 2, weight: 3 },
      { name: '毒血', hit: 5, dmg: '1d6+3', type: 'slashing', extra: { dmg: '1d6', type: 'poison' }, apply: { cond: 'poisoned', turns: 2, save: { abil: 'con', dc: 13 } }, recharge: 4, weight: 4, text: '{name}撞了上来，伤口里的血溅了人一身。' },
    ],
  },
  wyvern_outrider: {
    id: 'wyvern_outrider', name: '飞龙前哨', en: 'Wyvern Outrider', type: 'humanoid', level: 4,
    desc: '骑着半大双足飞龙的斥候。飞龙还没长到能驮重甲，骑手只带一支短骑枪，靠的是从天上扑下来的那一下。',
    hp: 36, ac: 14, init: 4, saves: S(3, 3, 3, 0, 1, 0), xp: 150, ai: 'cunning',
    attacks: [
      { name: '俯冲', hit: 6, dmg: '2d10+4', type: 'piercing', extra: { dmg: '1d8', type: 'piercing' }, recharge: 4, weight: 8, text: '飞龙收起翅膀，{name}压低了枪尖。' },
      { name: '短骑枪', hit: 5, dmg: '1d10+4', type: 'piercing', multi: 3, weight: 3 },
      { name: '尾刺', hit: 5, dmg: '1d6+3', type: 'piercing', apply: { cond: 'poisoned', turns: 2, save: { abil: 'con', dc: 13 } }, weight: 2 },
    ],
  },
  tristan: {
    id: 'tristan', name: '心岭的特里斯坦', en: 'Tristan of Heartsridge', type: 'humanoid', level: 5,
    desc: '飞龙心的飞龙骑手，三十出头。贵族断了摄政的粮，他是少数还肯替摄政卖命的军官，带着骑枪和手枪摸黑来了。',
    hp: 60, ac: 15, init: 3, saves: S(4, 3, 3, 1, 2, 3), xp: 300, ai: 'cunning',
    attacks: [
      { name: '骑枪突刺', hit: 6, dmg: '3d8+4', type: 'piercing', multi: 3, weight: 3 },
      { name: '手枪', hit: 6, dmg: '3d10+4', type: 'piercing', recharge: 5, weight: 3 },
      { name: '号令', buff: { cond: 'emboldened', turns: 2, all: true }, uses: 1, text: '{name}喊了一句弗恩话，他的人往前压了一步。' },
    ],
  },
  regent_spent: {
    id: 'regent_spent', name: '力竭的摄政', en: 'The Regent, Spent', type: 'humanoid', level: 8,
    desc: '飞龙心摄政，全坎诺最强的战斗法师。他饿了一个月，身后还有两千个兵，每出一击都先分出一半力气罩住他们。',
    hp: 900, ac: 17, init: 4, saves: S(3, 5, 8, 8, 7, 6), xp: 700, ai: 'caster',
    traits: { boss: true }, condImmune: ['frightened', 'charmed', 'asleep', 'stunned', 'paralyzed'], resist: ['fire', 'cold', 'force'],
    attacks: [
      { name: '一指', hit: 8, dmg: '3d8+6', type: 'force', multi: 4, weight: 3, text: '{name}朝这边看了一眼，抬了一根手指。' },
      { name: '地火', dmg: '5d6', type: 'fire', aoe: { save: { abil: 'dex', dc: 15, half: true } }, recharge: 5, minRound: 2, weight: 5, text: '火从泥水下面翻了上来。' },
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
    desc: '王军的火枪兵。跟他们连着心的法师军官一乱，他们也跟着乱，见人就刺，自己挨了打也不知道疼。',
    hp: 34, ac: 13, init: 1, saves: S(3, 1, 3, 0, 0, 0), xp: 150, ai: 'brute', condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '刺刀猛刺', hit: 6, dmg: '1d10+5', type: 'piercing', multi: 2, weight: 3 },
      { name: '不要命', buff: { cond: 'reckless', turns: 1 }, recharge: 4, weight: 2, text: '{name}喊着一个不在场的人的名字冲了上来。' },
    ],
  },
  black_acolyte: {
    id: 'black_acolyte', name: '玛丽尔德的侍从', en: "Marilde's Acolyte", type: 'humanoid', level: 7,
    desc: '死灵席主玛丽尔德的门人，战斗法师。他们相信死人能替活人干活，活人就不必再替谁去死。',
    hp: 78, ac: 15, init: 3, saves: S(1, 3, 4, 6, 4, 3), xp: 550, ai: 'caster', resist: ['necrotic'],
    attacks: [
      { name: '骨矛', hit: 7, dmg: '3d10+5', type: 'piercing', multi: 3, weight: 3 },
      { name: '枯萎之触', hit: 7, dmg: '4d8+6', type: 'necrotic', lifesteal: true, recharge: 4, weight: 4 },
      { name: '瞬盾', buff: { cond: 'arcane_shield', turns: 1 }, uses: 1, weight: 2, text: '{name}身前亮了一下。' },
      { name: '唤起', buff: { cond: 'emboldened', turns: 2, all: true }, uses: 1, text: '{name}念了一句，倒在地上的同伴又动了。' },
    ],
  },
  thal: {
    id: 'thal', name: '塔尔', en: 'Thal', type: 'humanoid', level: 8,
    desc: '玛丽尔德的大弟子，二十二岁。老师教他把死人叫醒，他学得比谁都快，嗓门也比谁都大。',
    hp: 128, ac: 16, init: 4, saves: S(1, 4, 5, 7, 5, 4), xp: 900, ai: 'caster',
    traits: { boss: true }, resist: ['necrotic'], condImmune: ['frightened'],
    attacks: [
      { name: '骨矛', hit: 8, dmg: '3d8+5', type: 'piercing', multi: 3, weight: 3 },
      { name: '惧咒', dmg: '3d8', type: 'psychic', aoe: { save: { abil: 'wis', dc: 15, half: true } }, apply: { cond: 'frightened', turns: 2, save: { abil: 'wis', dc: 15 } }, recharge: 5, minRound: 2, weight: 6, text: '{name}喊出了老师的名字，在场的人同时往后退。' },
      { name: '黑军', heal: '3d8+6', recharge: 6, minRound: 3, weight: 3, text: '{name}脚下的石缝里伸出几只白骨的手，替他挡在前面。' },
    ],
  },
  regent: {
    id: 'regent', name: '飞龙心摄政', en: 'The Regent of Wyvernheart', type: 'humanoid', level: 12,
    desc: '飞龙心摄政，五十岁上下，头发剪得很短，全坎诺最强的战斗法师。他从不抬高嗓门，抬一根手指就够了。',
    hp: 2400, ac: 19, init: 6, saves: S(4, 7, 10, 10, 9, 8), xp: 5400, ai: 'caster',
    traits: { boss: true }, condImmune: ['frightened', 'charmed', 'asleep', 'stunned', 'paralyzed', 'poisoned'], resist: ['fire', 'cold', 'force', 'necrotic'],
    attacks: [
      { name: '一指', hit: 10, dmg: '2d10+5', type: 'force', multi: 3, weight: 3, text: '{name}没有站起来，只抬了一下手。' },
      { name: '溺', dmg: '3d8', type: 'cold', aoe: { save: { abil: 'con', dc: 17, half: true } }, apply: { cond: 'withering', turns: 3, save: { abil: 'con', dc: 17 } }, recharge: 5, minRound: 2, weight: 6, text: '在场的人同时咳了起来，咳出来的是水。' },
      { name: '地火', dmg: '4d6', type: 'fire', aoe: { save: { abil: 'dex', dc: 17, half: true } }, recharge: 5, weight: 4 },
      { name: '法师之死', hit: 11, dmg: '6d10+10', type: 'force', recharge: 6, minRound: 2, weight: 5, text: '{name}看准了一个人。' },
    ],
  },

  // ---- 连心的王军
  link_officer: {
    id: 'link_officer', name: '连心军官', en: 'Covenant Officer', type: 'humanoid', level: 6,
    desc: '王军的法师军官，穿秘银胸甲的洪裔。全团的心神接在他身上，他的心神接在国王身上。他一乱，身边的兵跟着乱。',
    hp: 62, ac: 15, init: 3, saves: S(1, 3, 4, 6, 5, 4), xp: 450, ai: 'caster',
    attacks: [
      { name: '塑能一击', hit: 7, dmg: '2d10+5', type: 'force', multi: 2, weight: 4 },
      { name: '瞬盾', buff: { cond: 'arcane_shield', turns: 1, all: true }, recharge: 5, weight: 3, text: '{name}身前的盾亮了一下就灭了，只朝着打过来的方向。' },
      { name: '稳住', dmg: '1d6', type: 'psychic', apply: { cond: 'dazed', turns: 1, save: { abil: 'wis', dc: 14 } }, recharge: 4, minRound: 2, weight: 3, text: '{name}看了过来。你的手慢了半拍，像是有人替你犹豫了一下。' },
    ],
  },
  linked_grenadier: {
    id: 'linked_grenadier', name: '连心掷弹兵', en: 'Covenant Grenadier', type: 'humanoid', level: 5,
    desc: '王军右翼的掷弹兵，同本团的法师军官连着心。装弹、举枪、上刺刀，一个排像一个人，脸上看不出怕。',
    hp: 46, ac: 15, init: 2, saves: S(4, 2, 4, 0, 2, 0), xp: 250, ai: 'brute',
    attacks: [
      { name: '齐射', hit: 6, dmg: '2d12+3', type: 'piercing', recharge: 4, weight: 5, text: '一排枪同时放平，同时打响。' },
      { name: '刺刀', hit: 6, dmg: '1d10+5', type: 'piercing', multi: 2, weight: 3 },
    ],
  },

  // ---- 第三幕和改写线里的老兵（等级 6 到 11 的队伍才碰得上）
  link_officer_vet: {
    id: 'link_officer_vet', name: '连心军官', en: 'Veteran Covenant Officer', type: 'humanoid', level: 9,
    desc: '国王最信得过的一批法师军官，白墙那一仗活下来的。他们身边的兵跟着他们一起举枪，一起躲。',
    hp: 95, ac: 16, init: 4, saves: S(2, 4, 6, 8, 7, 6), xp: 600, ai: 'caster',
    attacks: [
      { name: '塑能一击', hit: 9, dmg: '3d8+5', type: 'force', multi: 2, weight: 4 },
      { name: '塑能炸裂', dmg: '6d6', type: 'force', aoe: { save: { abil: 'dex', dc: 16, half: true } }, recharge: 5, minRound: 2, weight: 5, text: '{name}把两只手一合，脚下的石板碎成一片，全朝你们飞过来。' },
      { name: '瞬盾', buff: { cond: 'arcane_shield', turns: 1, all: true }, recharge: 5, weight: 3, text: '{name}身前的盾亮了一下就灭了，只朝着打过来的方向。' },
    ],
  },
  royal_fusilier_vet: {
    id: 'royal_fusilier_vet', name: '王家火枪兵', en: 'Veteran Royal Fusilier', type: 'humanoid', level: 6,
    desc: '在白墙上打过仗的王军老兵，装弹比新兵快一倍，挨了打也不退。',
    hp: 52, ac: 15, init: 2, saves: S(4, 2, 4, 0, 2, 0), xp: 200, ai: 'brute',
    attacks: [
      { name: '齐射', hit: 8, dmg: '3d10+4', type: 'piercing', recharge: 4, weight: 5 },
      { name: '刺刀', hit: 8, dmg: '1d10+5', type: 'piercing', multi: 2, weight: 3 },
    ],
  },
  linked_grenadier_vet: {
    id: 'linked_grenadier_vet', name: '连心掷弹兵', en: 'Veteran Covenant Grenadier', type: 'humanoid', level: 8,
    desc: '王军右翼的老掷弹兵，个个比常人高一头。装弹、举枪、上刺刀，一个排像一个人。',
    hp: 85, ac: 16, init: 2, saves: S(6, 2, 6, 0, 3, 0), xp: 400, ai: 'brute',
    attacks: [
      { name: '齐射', hit: 9, dmg: '4d10+4', type: 'piercing', recharge: 4, weight: 5, text: '一排枪同时放平，同时打响。' },
      { name: '刺刀', hit: 9, dmg: '2d8+5', type: 'piercing', multi: 2, weight: 3 },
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
      { name: '塑能一击', hit: 8, dmg: '2d8+4', type: 'force', multi: 2, weight: 3 },
      { name: '瞬盾', buff: { cond: 'arcane_shield', turns: 1, all: true }, recharge: 5, weight: 3, text: '{name}身前的盾亮了一下就灭了。' },
    ],
  },
  compact_volunteer: {
    id: 'compact_volunteer', name: '街坊志愿兵', en: 'Street Volunteer', type: 'humanoid', level: 3,
    desc: '王都各街凑出来的志愿兵，印坊的学徒、退伍的老兵、卖鱼的儿子。没有人跟他们连心，他们是自己站在这里的。',
    hp: 26, ac: 13, init: 1, saves: S(2, 1, 2, 0, 1, 0), xp: 100, ai: 'brute',
    attacks: [
      { name: '火枪', hit: 5, dmg: '1d10+2', type: 'piercing', recharge: 4, weight: 4 },
      { name: '刺刀', hit: 5, dmg: '1d8+2', type: 'piercing', weight: 3 },
    ],
  },

  // ---- 新剧情的头目（ROUTES.md 第 8.1 节）
  camir: {
    id: 'camir', name: '卡米尔·西尔穆纳', en: 'Camir Silmuna', type: 'humanoid', level: 10,
    desc: '努尔塞斯提尔的国王，二十七岁，个子不高。他的法术没了，只剩一把剑，剑很快。他叫得出对面每个人的名字，叫一声，手上的剑就到了。',
    hp: 230, ac: 18, init: 6, saves: S(4, 9, 6, 4, 6, 8), xp: 4200, ai: 'cunning',
    traits: { boss: true }, condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '连刺两剑', hit: 10, dmg: '5d10+8', type: 'piercing', multi: 2, weight: 4, text: '{name}往前跨了半步，第一剑还没收回去，第二剑已经到了。' },
      { name: '叫名字', dmg: '1d8', type: 'psychic', apply: { cond: 'stunned', turns: 1, save: { abil: 'wis', dc: 16 } }, recharge: 5, weight: 5, text: '{name}叫了一声对面那个人的名字，像在营火旁边打招呼。' },
      { name: '格挡反击', buff: { cond: 'shielded', turns: 2 }, recharge: 4, weight: 3, text: '{name}把剑横过来，等着你先动手。' },
      { name: '横扫', dmg: '5d8', type: 'slashing', aoe: { save: { abil: 'dex', dc: 16, half: true } }, recharge: 5, minRound: 2, weight: 5, text: '{name}踩着积水转了一圈，剑尖带起一道水。' },
      { name: '呛着水打', buff: { cond: 'reckless', turns: 2 }, uses: 1, minRound: 4, weight: 6, text: '{name}咳出一口水，拿袖子擦了嘴，不再防了，只管往前刺。' },
    ],
  },
  erelorna: {
    id: 'erelorna', name: '埃蕾洛娜', en: 'Erelorna', type: 'humanoid', level: 8,
    desc: '国王的徒弟，半精灵，二十九岁，会牵人的心，也会使刀。她从不正面站着。她怕水，谁手里端着一碗水，她就离谁远一点。',
    hp: 165, ac: 17, init: 6, saves: S(1, 7, 3, 5, 7, 8), xp: 2100, ai: 'cunning',
    traits: { boss: true }, condImmune: ['charmed'],
    attacks: [
      { name: '反手刀', hit: 8, dmg: '3d8+6', type: 'slashing', multi: 3, weight: 4, text: '{name}从你看不见的那一边递过来一刀。' },
      { name: '牵心术', dmg: '2d6', type: 'psychic', apply: { cond: 'stunned', turns: 1, save: { abil: 'wis', dc: 15 } }, recharge: 5, weight: 5, text: '{name}轻轻勾了一下手指，你的胳膊自己放了下来。' },
      { name: '幻影', buff: { cond: 'blurred', turns: 2 }, recharge: 4, weight: 4, text: '{name}往旁边一让，屋里同时站了三个她。' },
      { name: '满屋的刀', dmg: '5d6', type: 'psychic', aoe: { save: { abil: 'wis', dc: 15, half: true } }, recharge: 5, minRound: 2, weight: 5, text: '三个{name}一起抬手，你分不清哪一把刀是真的。' },
    ],
  },
  marilde: {
    id: 'marilde', name: '玛丽尔德', en: 'Marilde', type: 'humanoid', level: 7,
    desc: '王家巫师第五席，死灵法师，四十八岁，讲着话就能把人埋了。她给死人披大衣，记得住他们每一个的名字。',
    hp: 100, ac: 15, init: 3, saves: S(0, 3, 6, 7, 7, 4), xp: 900, ai: 'caster',
    traits: { boss: true }, resist: ['necrotic', 'cold'], condImmune: ['frightened', 'poisoned'],
    attacks: [
      { name: '骨矛', hit: 7, dmg: '2d8+4', type: 'piercing', multi: 3, weight: 3 },
      { name: '枯萎之触', hit: 7, dmg: '3d8+4', type: 'necrotic', lifesteal: true, recharge: 4, weight: 5, text: '{name}握住你的手腕，像大夫号脉。那只手一下子老了十岁。' },
      { name: '叫醒', buff: { cond: 'emboldened', turns: 3, all: true }, uses: 1, weight: 6, text: '{name}拍了拍地面，像叫孩子起床：“替我的都已经死过了。起来吧。”' },
      { name: '地里的手', dmg: '3d8', type: 'necrotic', aoe: { save: { abil: 'con', dc: 15, half: true } }, apply: { cond: 'restrained', turns: 1, save: { abil: 'str', dc: 15 } }, recharge: 5, minRound: 2, weight: 5, text: '石板缝里伸出一排手，攥住了所有人的脚脖子。' },
    ],
  },
  emil: {
    id: 'emil', name: '埃米尔', en: 'Emil', type: 'humanoid', level: 8,
    desc: '王家巫师第三席，管粮管账，圆胖，爱笑。他一边打一边讲价，身边谁站得近，他就把谁拉到自己前面。',
    hp: 160, ac: 16, init: 2, saves: S(2, 2, 7, 8, 5, 6), xp: 2100, ai: 'caster',
    traits: { boss: true },
    attacks: [
      { name: '金冠雨', hit: 8, dmg: '4d8+6', type: 'force', multi: 3, weight: 4, text: '{name}往空中撒了一把金冠，每一枚都朝你脸上飞。' },
      { name: '塌桥', dmg: '5d6', type: 'bludgeoning', aoe: { save: { abil: 'dex', dc: 15, half: true } }, apply: { cond: 'prone', turns: 1, save: { abil: 'dex', dc: 15 } }, recharge: 5, weight: 6, text: '{name}跺了一脚，所有人脚下的地面一起陷了下去。' },
      { name: '拿自己人挡', buff: { cond: 'shielded', turns: 2 }, recharge: 4, weight: 4, text: '{name}一把拽过离得最近的人，躲到他后面：“对不住，回头加钱。”' },
      { name: '讲价', heal: '3d8+6', uses: 1, minRound: 3, weight: 5, text: '{name}摸出一瓶药灌下去：“别打了，开个价。你要多少？”' },
    ],
  },
  ludan: {
    id: 'ludan', name: '鲁丹', en: 'Captain Ludan', type: 'humanoid', level: 8,
    desc: '连心卫队长，四十岁，从你进宫第一天起就拦在你前面。他忠心，不坏，下雨天嘴唇总是发青，还照样站在门口。',
    hp: 175, ac: 18, init: 2, saves: S(8, 2, 7, 0, 5, 3), xp: 2100, ai: 'brute',
    traits: { boss: true }, condImmune: ['frightened'],
    attacks: [
      { name: '长剑', hit: 9, dmg: '4d10+8', type: 'slashing', multi: 3, weight: 4 },
      { name: '盾撞', hit: 9, dmg: '4d6+6', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 15 } }, recharge: 4, weight: 4, text: '{name}把盾往前一顶，整个人压了上来。' },
      { name: '盾墙', buff: { cond: 'shielded', turns: 2, all: true }, recharge: 5, weight: 4, text: '{name}喊了一声“并排”，他的人把盾扣成了一堵墙。' },
      { name: '还站着', heal: '3d8+6', uses: 1, minRound: 3, weight: 5, text: '{name}嘴唇青得发紫，吐了一口水，把盾重新举了起来。' },
    ],
  },
  calas: {
    id: 'calas', name: '卡拉斯·西尔·塔纳伦', en: 'Count Calas síl Tanaren', type: 'humanoid', level: 6,
    desc: '飞龙心的伯爵，穿着晚礼服打仗，手枪镶了银。他打枪很准，挨打的时候一定有一个仆人站在他前面。',
    hp: 120, ac: 15, init: 5, saves: S(1, 6, 3, 4, 2, 6), xp: 1400, ai: 'cunning',
    traits: { boss: true },
    attacks: [
      { name: '手枪两发', hit: 7, dmg: '3d8+6', type: 'piercing', multi: 2, weight: 4, text: '{name}两只手各拿一支手枪，左边一枪，右边一枪。' },
      { name: '躲到仆人后面', buff: { cond: 'shielded', turns: 2 }, recharge: 4, weight: 4, text: '{name}蹲了下去，把端盘子的仆人往前一推。' },
      { name: '喊卫兵', buff: { cond: 'emboldened', turns: 2, all: true }, uses: 2, weight: 5, text: '{name}扯着嗓子喊：“谁打死他，我赏一座庄子！”' },
      { name: '掀桌子', dmg: '5d6', type: 'fire', aoe: { save: { abil: 'dex', dc: 14, half: true } }, uses: 1, minRound: 2, weight: 5, text: '{name}把满桌点着的酒一起掀了过来。' },
    ],
  },
  zathra_foe: {
    id: 'zathra_foe', name: '扎斯拉·碎剑者', en: 'Zathra Swordbreaker', type: 'humanoid', level: 5,
    desc: '林木之墙的兽人队长，三十四岁，信科琳。他不想跟你打，也不肯让开。他每一斧都收着半分力，那半分他自己也知道。',
    hp: 105, ac: 17, init: 0, saves: S(7, 0, 5, 0, 4, 5), xp: 900, ai: 'brute',
    traits: { boss: true },
    attacks: [
      { name: '重斧', hit: 7, dmg: '1d8+5', type: 'slashing', multi: 2, extra: { dmg: '1d6', type: 'radiant' }, weight: 4 },
      { name: '圣光', heal: '2d8+5', uses: 2, minRound: 2, weight: 4, text: '{name}把手按在自己胸口，念了一句科琳。伤口合上了，人没有抬头。' },
      { name: '撞开', hit: 7, dmg: '2d6+4', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 14 } }, recharge: 4, weight: 4, text: '{name}拿肩膀撞了过来：“让开。求你了。”' },
    ],
  },
  steward_guard: {
    id: 'steward_guard', name: '总管的门房', en: "Steward's Doorman", type: 'humanoid', level: 6,
    desc: '替长者郡总管守了三十年宫门的老兵，穿软底鞋，走屋顶像走平地。腰上挂着全宫的钥匙，急了就拿钥匙砸人。',
    hp: 68, ac: 15, init: 4, saves: S(5, 4, 4, 0, 3, 0), xp: 450, ai: 'cunning',
    attacks: [
      { name: '长戟', hit: 7, dmg: '2d8+5', type: 'slashing', multi: 2, weight: 3 },
      { name: '钩人', hit: 7, dmg: '1d8+4', type: 'piercing', apply: { cond: 'prone', turns: 1, save: { abil: 'dex', dc: 14 } }, recharge: 4, weight: 4, text: '{name}拿戟钩住了你的脚踝，往屋檐那边一拖。' },
      { name: '抛钥匙', hit: 6, dmg: '2d4+3', type: 'bludgeoning', apply: { cond: 'dazed', turns: 1, save: { abil: 'con', dc: 13 } }, uses: 1, weight: 5, text: '{name}解下那一大串钥匙，抡圆了砸过来。' },
    ],
  },
  adean_marshal: {
    id: 'adean_marshal', name: '帝国元帅', en: 'Imperial Marshal', type: 'humanoid', level: 10,
    desc: '安本纳尔皇帝加利恩三世派来的先锋，七十岁，打了五十年仗，没有退过一步。他的炮手都是他孙子辈的人。',
    hp: 250, ac: 18, init: 3, saves: S(8, 2, 8, 5, 6, 7), xp: 4200, ai: 'brute',
    traits: { boss: true }, condImmune: ['frightened'],
    attacks: [
      { name: '军刀', hit: 10, dmg: '4d10+8', type: 'slashing', multi: 3, weight: 4 },
      { name: '炮火齐放', dmg: '6d8', type: 'fire', aoe: { save: { abil: 'dex', dc: 16, half: true } }, recharge: 5, weight: 6, text: '{name}放下胳膊，河对岸三十门炮一起响了。' },
      { name: '老兵阵', buff: { cond: 'shielded', turns: 2, all: true }, recharge: 5, weight: 4, text: '{name}敲了两下刀鞘，他的老兵不用口令就靠拢了。' },
      { name: '死战', buff: { cond: 'raging', turns: 3 }, uses: 1, minRound: 3, weight: 6, text: '{name}摘了帽子递给副官：“这一顶替我收好。”' },
    ],
  },
};
