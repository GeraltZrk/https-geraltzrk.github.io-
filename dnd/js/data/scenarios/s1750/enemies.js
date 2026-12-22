// s1750《玫瑰航路》：敌人和助战的人。
export const ENEMIES = {
  s1750_dock_thug: {
    id: 's1750_dock_thug', name: '码头打手', type: 'humanoid', level: 1,
    desc: '拿一天工钱挨一天打。手里是缆钩和木棍，欠着粥铺三碗粥。',
    hp: 13, ac: 12, init: 2, saves: { str: 3, dex: 3, con: 3, int: 1, wis: 1, cha: 0 }, ai: 'brute', xp: 50,
    attacks: [{ name: '抡缆钩', hit: 3, dmg: '1d6+2', type: 'slashing', multi: 1, weight: 3, text: '{name}抡起缆钩砸下来。' }],
  },
  s1750_hired_blade: {
    id: 's1750_hired_blade', name: '雇来的刀手', type: 'humanoid', level: 2,
    desc: '谁给钱替谁动手，先收一半，办完再收一半。',
    hp: 22, ac: 13, init: 2, saves: { str: 3, dex: 3, con: 3, int: 1, wis: 1, cha: 0 }, ai: 'cunning', xp: 50,
    attacks: [{ name: '弯刀', hit: 4, dmg: '1d8+2', type: 'slashing', multi: 1, weight: 3, text: '{name}的弯刀贴着人肋骨走。' }],
  },
  s1750_blade_vet: {
    id: 's1750_blade_vet', name: '雇来的刀手', type: 'humanoid', level: 7,
    desc: '谁给钱替谁动手，先收一半，办完再收一半。',
    hp: 64, ac: 16, init: 2, saves: { str: 3, dex: 3, con: 3, int: 1, wis: 1, cha: 0 }, ai: 'cunning', xp: 450,
    attacks: [{ name: '弯刀', hit: 8, dmg: '2d8+4', type: 'slashing', multi: 2, weight: 3, text: '{name}的弯刀贴着人肋骨走。' }],
  },
  s1750_mist_wisp: {
    id: 's1750_mist_wisp', name: '碎瓶风灵', type: 'elemental', level: 2,
    desc: '一只碎瓷瓶，里面有一小股风。它怕得发抖，见谁撞谁。好好跟它说话，它会停。',
    hp: 18, ac: 12, init: 2, saves: { str: 3, dex: 3, con: 3, int: 1, wis: 1, cha: 0 }, ai: 'brute', xp: 50,
    attacks: [{ name: '冷风', hit: 4, dmg: '1d6+2', type: 'cold', multi: 1, weight: 3, text: '{name}尖叫着撞过来，风里全是碎瓷。' }],
  },
  s1750_company_marine: {
    id: 's1750_company_marine', name: '公司陆战兵', type: 'humanoid', level: 3,
    desc: '洛伦特东洲公司的兵，一杆火枪一把刺刀，月钱六枚金冠，按时发。',
    hp: 30, ac: 14, init: 2, saves: { str: 3, dex: 3, con: 3, int: 1, wis: 1, cha: 0 }, ai: 'brute', xp: 150,
    attacks: [{ name: '刺刀', hit: 5, dmg: '1d8+3', type: 'piercing', multi: 1, weight: 3, text: '{name}挺着刺刀冲上来。' }],
  },
  s1750_marine_vet: {
    id: 's1750_marine_vet', name: '公司老兵', type: 'humanoid', level: 7,
    desc: '跟了公司十年的老兵，刺刀磨得比新兵的窄。月钱九枚金冠，也按时发。',
    hp: 66, ac: 16, init: 2, saves: { str: 3, dex: 3, con: 3, int: 1, wis: 1, cha: 0 }, ai: 'brute', xp: 450,
    attacks: [{ name: '刺刀', hit: 8, dmg: '2d8+5', type: 'piercing', multi: 2, weight: 3, text: '{name}挺着刺刀冲上来。' }],
  },
  s1750_storm_spirit: {
    id: 's1750_storm_spirit', name: '沉棺上的风', type: 'elemental', level: 4,
    desc: '棺材沉下去的地方，水面上立着的一股风。它一直绕着那一点打转，不肯走远。',
    hp: 40, ac: 14, init: 2, saves: { str: 3, dex: 3, con: 3, int: 1, wis: 1, cha: 0 }, ai: 'brute', xp: 150,
    attacks: [{ name: '横风', hit: 5, dmg: '1d8+3', type: 'thunder', multi: 2, weight: 3, text: '{name}横着抽过来，桅杆都弯了。' }],
  },
  s1750_deck_gunner: {
    id: 's1750_deck_gunner', name: '公司甲板炮手', type: 'humanoid', level: 5,
    desc: '管炮的老兵，耳朵早就震聋了，靠看手势开火。近身时抡推弹杆。',
    hp: 48, ac: 15, init: 2, saves: { str: 3, dex: 3, con: 3, int: 1, wis: 1, cha: 0 }, ai: 'brute', xp: 300,
    attacks: [{ name: '推弹杆', hit: 6, dmg: '1d8+3', type: 'bludgeoning', multi: 2, weight: 3, text: '{name}抡起推弹杆，一下接一下。' }],
  },
  s1750_gunner_vet: {
    id: 's1750_gunner_vet', name: '公司甲板炮手', type: 'humanoid', level: 8,
    desc: '管炮的老兵，耳朵早就震聋了，靠看手势开火。近身时抡推弹杆。',
    hp: 92, ac: 16, init: 2, saves: { str: 3, dex: 3, con: 3, int: 1, wis: 1, cha: 0 }, ai: 'brute', xp: 600,
    attacks: [{ name: '推弹杆', hit: 8, dmg: '2d8+6', type: 'bludgeoning', multi: 2, weight: 3, text: '{name}抡起推弹杆，一下接一下。' }],
  },
  s1750_bond_guard: {
    id: 's1750_bond_guard', name: '戴项圈的奴兵', type: 'humanoid', level: 5,
    desc: '共和国的兵，脖子上有铁项圈，卖身契在别人手里。他打你，是因为后面有人数着他打了几下。',
    hp: 50, ac: 14, init: 2, saves: { str: 3, dex: 3, con: 3, int: 1, wis: 1, cha: 0 }, ai: 'brute', xp: 300,
    attacks: [{ name: '长枪', hit: 6, dmg: '1d8+3', type: 'piercing', multi: 2, weight: 3, text: '{name}咬着牙把长枪捅过来。' }],
  },
  s1750_bond_vet: {
    id: 's1750_bond_vet', name: '戴项圈的奴兵', type: 'humanoid', level: 8,
    desc: '共和国的兵，脖子上有铁项圈，卖身契在别人手里。他打你，是因为后面有人数着他打了几下。',
    hp: 84, ac: 16, init: 2, saves: { str: 3, dex: 3, con: 3, int: 1, wis: 1, cha: 0 }, ai: 'brute', xp: 600,
    attacks: [{ name: '长枪', hit: 8, dmg: '2d8+5', type: 'piercing', multi: 2, weight: 3, text: '{name}咬着牙把长枪捅过来。' }],
  },
  s1750_ward_mage: {
    id: 's1750_ward_mage', name: '公司护瓶法师', type: 'humanoid', level: 6,
    desc: '替公司看管瓷器的法师，袖口沾着白粉，腰上挂一大串钥匙。',
    hp: 48, ac: 15, init: 2, saves: { str: 1, dex: 2, con: 3, int: 5, wis: 3, cha: 1 }, ai: 'caster', xp: 300,
    attacks: [{ name: '护盾猛撞', hit: 6, dmg: '2d6+3', type: 'force', multi: 1, weight: 3, text: '{name}推出一面透明的盾，把人撞飞出去。' }],
  },
  s1750_pirate: {
    id: 's1750_pirate', name: '鬼市来的海盗', type: 'humanoid', level: 4,
    desc: '嘴比刀快。动手以前先问你怕不怕，动手以后问你服不服。',
    hp: 34, ac: 14, init: 3, saves: { str: 3, dex: 4, con: 2, int: 0, wis: 1, cha: 3 }, ai: 'cunning', xp: 150,
    attacks: [
      { name: '短弯刀', hit: 5, dmg: '1d6+3', type: 'slashing', multi: 2, weight: 3, text: '{name}一边骂一边砍，两样都没停。' },
      { name: '朝脸上撒盐', hit: 5, dmg: '1d4', type: 'bludgeoning', uses: 1, weight: 2, apply: { cond: 'blinded', turns: 1, save: { abil: 'dex', dc: 13 } }, text: '{name}抓起一把盐，扬在人眼睛里。' },
    ],
  },
  s1750_harpy: {
    id: 's1750_harpy', name: '娜蕾妮的鹰身女妖', type: 'monstrosity', level: 4,
    desc: '收过路费的。交钱就放行，不交就把你从桅顶往下扔，扔完再问一遍。',
    hp: 34, ac: 14, init: 4, saves: { str: 2, dex: 5, con: 2, int: 0, wis: 2, cha: 2 }, ai: 'cunning', xp: 150,
    attacks: [
      { name: '利爪', hit: 5, dmg: '1d6+3', type: 'slashing', multi: 2, weight: 3, text: '{name}从帆后面俯冲下来，两只爪子一起到。' },
      { name: '从桅顶扔下来', hit: 5, dmg: '2d6+2', type: 'bludgeoning', recharge: 5, weight: 2, apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 13 } }, text: '{name}抓住人的衣领飞到桅顶，松了手。' },
    ],
  },
  s1750_drowned: {
    id: 's1750_drowned', name: '吓疯了的淹死人', type: 'undead', level: 5,
    desc: '他不是恶人。他在黑水里坐了太久，听见绞盘响就乱抓。抱住他，数几下，他会停。',
    hp: 46, ac: 12, init: 0, saves: { str: 4, dex: 0, con: 4, int: 0, wis: -1, cha: 0 }, resist: ['cold'], immune: ['poison'], condImmune: ['poisoned'], ai: 'brute', xp: 250,
    attacks: [{ name: '乱抓', hit: 6, dmg: '2d6+2', type: 'cold', multi: 1, weight: 3, apply: { cond: 'chilled', turns: 1, save: { abil: 'con', dc: 13 } }, text: '{name}闭着眼睛乱抓，手冷得像井水。' }],
  },
  s1750_royal_guard: {
    id: 's1750_royal_guard', name: '红宝石近卫', type: 'humanoid', level: 6,
    desc: '洛伦特王室的枪手，靴子擦得能照见人。开枪以前先把手套戴好。',
    hp: 56, ac: 15, init: 3, saves: { str: 3, dex: 4, con: 3, int: 1, wis: 2, cha: 2 }, ai: 'cunning', xp: 320,
    attacks: [
      { name: '王室火枪', hit: 6, dmg: '3d6+3', type: 'piercing', multi: 1, weight: 3, text: '{name}单膝跪下，瞄了半口气，开枪。' },
      { name: '佩剑', hit: 6, dmg: '1d10+3', type: 'piercing', multi: 2, weight: 2, text: '{name}的佩剑一进一出，两下都朝着心口。' },
    ],
  },
  s1750_royal_vet: {
    id: 's1750_royal_vet', name: '红宝石近卫', type: 'humanoid', level: 9,
    desc: '洛伦特王室的枪手，靴子擦得能照见人。开枪以前先把手套戴好。',
    hp: 92, ac: 17, init: 3, saves: { str: 3, dex: 4, con: 3, int: 1, wis: 2, cha: 2 }, ai: 'cunning', xp: 800,
    attacks: [
      { name: '王室火枪', hit: 9, dmg: '5d6+5', type: 'piercing', multi: 1, weight: 3, text: '{name}单膝跪下，瞄了半口气，开枪。' },
      { name: '佩剑', hit: 9, dmg: '2d10+5', type: 'piercing', multi: 2, weight: 2, text: '{name}的佩剑一进一出，两下都朝着心口。' },
    ],
  },
  s1750_maya: {
    id: 's1750_maya', name: '摩耶', type: 'humanoid', level: 6,
    desc: '共和国的奴兵，租给公司当副将。双刀，专挑人手腕。她说话像报数，动手也像。',
    hp: 96, ac: 16, init: 5, saves: { str: 2, dex: 6, con: 3, int: 2, wis: 3, cha: 1 }, ai: 'cunning', xp: 450,
    attacks: [
      { name: '双刀', hit: 7, dmg: '1d10+4', type: 'slashing', multi: 2, weight: 3, text: '{name}两把刀错开半拍，第二把才是真的。' },
      { name: '挑手腕', hit: 7, dmg: '1d6+4', type: 'slashing', recharge: 5, weight: 2, apply: { cond: 'weakened', turns: 2, save: { abil: 'dex', dc: 14 } }, text: '{name}刀尖往上一挑，手里的东西全掉了。' },
    ],
  },
  s1750_temple_guardian: {
    id: 's1750_temple_guardian', name: '高庙石像', type: 'construct', level: 7,
    desc: '守庙的石像，一人半高，眼睛还亮着。它守的那根柱子要是塌了，它也站不住。',
    hp: 85, ac: 16, init: -1, saves: { str: 7, dex: -1, con: 6, int: -2, wis: 1, cha: -2 }, resist: ['piercing', 'slashing'], immune: ['poison'], vuln: ['thunder'], condImmune: ['poisoned', 'frightened', 'charmed', 'asleep'], ai: 'brute', xp: 500,
    attacks: [
      { name: '石拳', hit: 7, dmg: '2d8+4', type: 'bludgeoning', multi: 1, weight: 3, text: '{name}抬起拳头，地上的瓷片跟着跳。' },
      { name: '跺地', dmg: '3d6', type: 'bludgeoning', aoe: { save: { abil: 'dex', dc: 14, half: true } }, recharge: 5, minRound: 2, text: '{name}一脚跺下去，整个地宫都在晃。' },
    ],
  },
  s1750_renaud: {
    id: 's1750_renaud', name: '雷诺·梅罗维克', type: 'humanoid', level: 8,
    desc: '公司舰队总管，四十八岁，腰板笔直，右手食指有一点抖。跟他学过剑的人都听他说过，没有人接得住第三剑。',
    hp: 290, ac: 17, init: 2, saves: { str: 3, dex: 3, con: 3, int: 1, wis: 1, cha: 0 }, ai: 'brute', xp: 1500, traits: { boss: true },
    attacks: [
      { name: '军刀', hit: 9, dmg: '4d8+7', type: 'slashing', multi: 2, weight: 3, text: '{name}只出两刀，说：“脚站稳。”' },
      { name: '第三剑', dmg: '9d6', type: 'slashing', aoe: { save: { abil: 'dex', dc: 15, half: true } }, recharge: 5, minRound: 2, text: '{name}把剑收回腰间，往前走了一步，剑光从所有人面前扫过去。' },
      { name: '缠上手帕', heal: '2d8+4', uses: 1, text: '{name}单手把手帕缠在伤口上，牙齿咬住一头，拉紧。' },
    ],
  },
  s1750_vell: {
    id: 's1750_vell', name: '炮长乔拉姆·维尔', type: 'humanoid', level: 8,
    desc: '点着烟数秒的炮长。烟烧完一根，正好够他轰平一座炮垒，他说十分钟就是十分钟。',
    hp: 330, ac: 16, init: 1, saves: { str: 4, dex: 2, con: 5, int: 3, wis: 2, cha: 1 }, resist: ['fire'], ai: 'cunning', xp: 1500, traits: { boss: true },
    attacks: [
      { name: '短管火枪', hit: 10, dmg: '4d10+7', type: 'piercing', multi: 2, weight: 3, text: '{name}叼着烟，两把短枪轮着响。' },
      { name: '数到零', dmg: '11d6', type: 'fire', aoe: { save: { abil: 'dex', dc: 16, half: true } }, recharge: 5, minRound: 2, text: '{name}看着烟头：“三，二，一。”炮弹落在正中间。' },
      { name: '再点一根', buff: { cond: 'steadfast', turns: 2 }, uses: 1, text: '烟烧完了。{name}愣了一下，低头又点了一根。' },
    ],
  },
  s1750_envoy: {
    id: 's1750_envoy', name: '钦差瓦朗', type: 'humanoid', level: 9,
    desc: '加斯帕尔·西尔·瓦朗，国王鲁本八世派来的人，王室决斗手。剑法漂亮，每一招都要摆好姿势，有人笑他，他就忘了下一招。',
    hp: 330, ac: 17, init: 5, saves: { str: 3, dex: 7, con: 4, int: 3, wis: 1, cha: 5 }, ai: 'cunning', xp: 2700, traits: { boss: true },
    attacks: [
      { name: '决斗剑', hit: 10, dmg: '3d8+8', type: 'piercing', multi: 3, weight: 3, text: '{name}先敬了个礼，礼没敬完，剑已经到了。' },
      { name: '红宝石花式', dmg: '7d8', type: 'slashing', aoe: { save: { abil: 'dex', dc: 16, half: true } }, recharge: 5, minRound: 2, text: '{name}转了三圈，披风扫过全场，剑在披风下面。' },
      { name: '朕的旗舰', hit: 8, dmg: '6d8+4', type: 'fire', uses: 1, minRound: 2, apply: { cond: 'dazed', turns: 1, save: { abil: 'con', dc: 15 } }, text: '{name}打了个响指，后甲板上的小炮朝你转了过来。' },
    ],
  },
  s1750_sinda: {
    id: 's1750_sinda', name: '婆薮提婆·辛陀', type: 'humanoid', level: 10,
    desc: '共和国元帅，七十岁，南码头铜像上的那个人。长枪使了五十年，枪尖停在哪里，全看他想不想让你活。',
    hp: 300, ac: 18, init: 3, saves: { str: 7, dex: 4, con: 6, int: 3, wis: 6, cha: 5 }, ai: 'cunning', xp: 3600, traits: { boss: true },
    attacks: [
      { name: '庙卫长枪', hit: 10, dmg: '3d10+6', type: 'piercing', multi: 2, weight: 3, text: '{name}说：“娃，看枪。”枪尖比话先到。' },
      { name: '扫膝盖', dmg: '7d8', type: 'bludgeoning', aoe: { save: { abil: 'str', dc: 16, half: true } }, recharge: 5, minRound: 2, text: '{name}枪杆贴着地扫了一圈，站着的没剩几个。' },
      { name: '钉在柱子上', hit: 9, dmg: '2d10+5', type: 'piercing', uses: 2, apply: { cond: 'restrained', turns: 1, save: { abil: 'str', dc: 16 } }, text: '{name}一枪穿过衣裳，把人钉在了柱子上。' },
    ],
  },
  s1750_marianne: {
    id: 's1750_marianne', name: '玛丽安·贝利耶', type: 'humanoid', level: 10,
    desc: '商站主管，公司的代总办。她不使刀，她使人。她记得你们每个人的价钱。',
    hp: 380, ac: 16, init: 4, saves: { str: 0, dex: 2, con: 4, int: 8, wis: 5, cha: 7 }, ai: 'caster', xp: 3600, traits: { boss: true },
    attacks: [
      { name: '翻到你那一页', hit: 10, dmg: '3d10+9', type: 'psychic', multi: 3, weight: 3, text: '{name}翻开账本，念了一条你最怕的事。' },
      { name: '请坐', hit: 9, dmg: '4d10', type: 'psychic', recharge: 5, weight: 2, apply: { cond: 'restrained', turns: 1, save: { abil: 'wis', dc: 16 } }, text: '{name}说：“请坐。”有人真的坐下了，站不起来。' },
      { name: '两枚金冠', hit: 9, dmg: '5d10', type: 'psychic', uses: 1, minRound: 2, apply: { cond: 'charmed', turns: 1, save: { abil: 'cha', dc: 16 } }, text: '{name}把两枚金冠放在桌上，推给你的同伴：“一轮，够不够？”' },
      { name: '记一笔', buff: { cond: 'empowered', turns: 2 }, uses: 2, text: '{name}低头写了一行：“这一下，下次一起算。”' },
      { name: '起风', dmg: '8d10', type: 'thunder', aoe: { save: { abil: 'con', dc: 16, half: true } }, recharge: 5, minRound: 2, text: '{name}手抖了一下，墨水洒在账上。屋里起了风。' },
    ],
  },
  s1750_ally_renaud: {
    id: 's1750_ally_renaud', name: '雷诺', type: 'humanoid', level: 5,
    desc: '他站在你左边，跟教你剑的时候一样，总比你快半步。',
    hp: 60, ac: 16, init: 3, saves: { str: 4, dex: 4, con: 4, int: 2, wis: 2, cha: 1 }, ai: 'cunning', xp: 0,
    attacks: [{ name: '军刀', hit: 7, dmg: '1d10+4', type: 'slashing', multi: 2, weight: 3, text: '{name}只说了一个字：“左。”刀已经从左边过去了。' }],
  },
  s1750_ally_sinda: {
    id: 's1750_ally_sinda', name: '辛陀', type: 'humanoid', level: 9,
    desc: '七十岁的元帅，长枪横在城门前面。这一次枪尖朝外。',
    hp: 120, ac: 17, init: 3, saves: { str: 6, dex: 4, con: 5, int: 3, wis: 5, cha: 4 }, ai: 'cunning', xp: 0,
    attacks: [{ name: '庙卫长枪', hit: 9, dmg: '2d8+5', type: 'piercing', multi: 2, weight: 3, text: '{name}枪杆一抖：“从我这边进来的，一个也别想过去。”' }],
  },
};
