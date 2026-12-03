// s1551《同日之下》：本剧专属纯数据。
export const ENEMIES = {
  s1551_plunderer: {
    id: 's1551_plunderer',
    name: '借军令劫掠的佣兵',
    type: 'humanoid',
    level: 6,
    hp: 46,
    ac: 14,
    init: 2,
    saves: {
      str: 3,
      dex: 3,
      con: 2,
      wis: 1
    },
    desc: '穿着借来的军袍，在军队交接与溃退中抢夺平民物资。',
    ai: 'cunning',
    xp: 250,
    attacks: [
      {
        name: '突击斩',
        hit: 5,
        dmg: '1d8+3',
        type: 'slashing',
        multi: 2,
        weight: 3,
        text: '{name}从侧面挥刀逼近。'
      }
    ]
  },
  s1551_rider: {
    id: 's1551_rider',
    name: '军团突击骑手',
    type: 'humanoid',
    level: 6,
    hp: 50,
    ac: 15,
    init: 2,
    saves: {
      str: 3,
      dex: 3,
      con: 2,
      wis: 1
    },
    desc: '凭借马速与侧击穿过战线，需要切断他的回转空间。',
    ai: 'cunning',
    xp: 250,
    attacks: [
      {
        name: '突击斩',
        hit: 6,
        dmg: '1d8+3',
        type: 'slashing',
        multi: 2,
        weight: 3,
        text: '{name}从侧面挥刀逼近。'
      }
    ]
  },
  s1551_street_thug: {
    id: 's1551_street_thug',
    name: '打手',
    type: 'humanoid',
    level: 1,
    hp: 13,
    ac: 12,
    init: 2,
    saves: { str: 3, dex: 3, con: 3, int: 1, wis: 1, cha: 0 },
    ai: 'brute',
    desc: '受雇来勒索、追债或放火的打手，下手狠，却不肯为雇主拼命。',
    xp: 50,
    attacks: [{ name: '棍击', hit: 3, dmg: '1d6+2', type: 'bludgeoning', multi: 1, weight: 3 }]
  }
};
