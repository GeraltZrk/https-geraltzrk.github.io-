// s1563《裂冠》：正文、效果及引用详见 BIBLE.md。
export const ENEMIES = {
  s1563_feeder: {
    id: 's1563_feeder',
    name: '饮血者',
    en: 'Bloodfeeder',
    type: 'monstrosity',
    level: 3,
    desc: '从血林受损林道逼近居民的饮血者，吸食树汁与活物鲜血。',
    hp: 25,
    ac: 13,
    init: 2,
    saves: {
      str: 3,
      dex: 2,
      con: 3,
      int: 0,
      wis: 1,
      cha: 0
    },
    xp: 100,
    ai: 'brute',
    resist: [],
    immune: [],
    traits: {},
    attacks: [
      {
        name: '利爪',
        hit: 4,
        dmg: '1d8+3',
        type: 'slashing',
        multi: 1,
        weight: 3
      }
    ]
  },
  s1563_frenzied: {
    id: 's1563_frenzied',
    name: '血狂饮血者',
    en: 'Bloodfrenzied Feeder',
    type: 'monstrosity',
    level: 6,
    desc: '冬季被红汁和伤者吸引，攻击更加激烈的饮血者。',
    hp: 60,
    ac: 15,
    init: 2,
    saves: {
      str: 3,
      dex: 2,
      con: 3,
      int: 0,
      wis: 1,
      cha: 0
    },
    xp: 350,
    ai: 'brute',
    resist: [],
    immune: [],
    traits: {},
    attacks: [
      {
        name: '利爪',
        hit: 6,
        dmg: '2d6+3',
        type: 'slashing',
        multi: 2,
        weight: 3
      }
    ]
  },
  s1563_river_guard: {
    id: 's1563_river_guard',
    name: '王朝河防队长',
    en: 'Royal River Guard',
    type: 'humanoid',
    level: 5,
    desc: '把民船扣在封锁线外的亲兵队长，熟悉浮桥和绞盘。',
    hp: 55,
    ac: 15,
    init: 2,
    saves: {
      str: 3,
      dex: 2,
      con: 3,
      int: 0,
      wis: 1,
      cha: 0
    },
    xp: 300,
    ai: 'brute',
    resist: [],
    immune: [],
    traits: {},
    attacks: [
      {
        name: '长枪',
        hit: 6,
        dmg: '2d6+3',
        type: 'piercing',
        multi: 2,
        weight: 3
      }
    ]
  },
  s1563_gate_guard: {
    id: 's1563_gate_guard',
    name: '王宫桥头卫士',
    en: 'Palace Bridge Guard',
    type: 'humanoid',
    level: 8,
    desc: '凯德麾下的老兵，以长枪和盾阵封锁通向塞拉的桥头。',
    hp: 90,
    ac: 16,
    init: 2,
    saves: {
      str: 3,
      dex: 2,
      con: 3,
      int: 0,
      wis: 1,
      cha: 0
    },
    xp: 600,
    ai: 'brute',
    resist: [],
    immune: [],
    traits: {},
    attacks: [
      {
        name: '长枪',
        hit: 7,
        dmg: '2d8+4',
        type: 'piercing',
        multi: 2,
        weight: 3
      }
    ]
  },
  s1563_hired_thug: {
    id: 's1563_hired_thug',
    name: '打手',
    type: 'humanoid',
    level: 1,
    hp: 13,
    ac: 12,
    init: 2,
    saves: { str: 3, dex: 3, con: 3, int: 1, wis: 1, cha: 0 },
    ai: 'brute',
    desc: '受雇看货、堵路的打手，举棍就打，却不肯为雇主拼命。',
    xp: 50,
    attacks: [{ name: '棍击', hit: 3, dmg: '1d6+2', type: 'bludgeoning', multi: 1, weight: 3 }]
  },
  s1563_yard_guard: {
    id: 's1563_yard_guard',
    name: '料场卫兵',
    type: 'humanoid',
    level: 1,
    hp: 13,
    ac: 12,
    init: 2,
    saves: { str: 3, dex: 3, con: 3, int: 1, wis: 1, cha: 0 },
    ai: 'brute',
    desc: '守料场的卫兵，只管按时开工，不愿为几根木料送命。',
    xp: 50,
    attacks: [{ name: '矛刺', hit: 3, dmg: '1d6+2', type: 'piercing', multi: 1, weight: 3 }]
  }
};
