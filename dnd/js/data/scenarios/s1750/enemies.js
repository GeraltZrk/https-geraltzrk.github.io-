// s1750《玫瑰航路》：本剧专属纯数据。
export const ENEMIES = {
  s1750_dock_thug: {
    id: 's1750_dock_thug',
    name: '码头打手',
    type: 'humanoid',
    level: 1,
    hp: 13,
    ac: 12,
    init: 2,
    saves: {
      str: 3,
      dex: 3,
      con: 3,
      int: 1,
      wis: 1,
      cha: 0
    },
    ai: 'brute',
    desc: '受雇夺货的打手，熟悉狭窄码头。',
    xp: 50,
    attacks: [
      {
        name: '挥击',
        hit: 3,
        dmg: '1d6+2',
        type: 'slashing',
        multi: 1,
        weight: 3
      }
    ]
  },
  s1750_hired_blade: {
    id: 's1750_hired_blade',
    name: '受雇剑士',
    type: 'humanoid',
    level: 2,
    hp: 22,
    ac: 13,
    init: 2,
    saves: {
      str: 3,
      dex: 3,
      con: 3,
      int: 1,
      wis: 1,
      cha: 0
    },
    ai: 'brute',
    desc: '靠护卫与抢夺谋生的武装人员。',
    xp: 50,
    attacks: [
      {
        name: '挥击',
        hit: 4,
        dmg: '1d8+2',
        type: 'slashing',
        multi: 1,
        weight: 3
      }
    ]
  },
  s1750_mist_wisp: {
    id: 's1750_mist_wisp',
    name: '冷雾灵体',
    type: 'elemental',
    level: 2,
    hp: 18,
    ac: 12,
    init: 2,
    saves: {
      str: 3,
      dex: 3,
      con: 3,
      int: 1,
      wis: 1,
      cha: 0
    },
    ai: 'brute',
    desc: '受阻的水雾凝成的地方灵体，并非大灵本身。',
    xp: 50,
    attacks: [
      {
        name: '冷雾',
        hit: 4,
        dmg: '1d6+2',
        type: 'cold',
        multi: 1,
        weight: 3
      }
    ]
  },
  s1750_company_marine: {
    id: 's1750_company_marine',
    name: '公司陆战兵',
    type: 'humanoid',
    level: 3,
    hp: 30,
    ac: 14,
    init: 2,
    saves: {
      str: 3,
      dex: 3,
      con: 3,
      int: 1,
      wis: 1,
      cha: 0
    },
    ai: 'brute',
    desc: '接受公司训练与军饷的水兵，能以步枪和刺刀作战。',
    xp: 150,
    attacks: [
      {
        name: '挥击',
        hit: 5,
        dmg: '1d8+3',
        type: 'slashing',
        multi: 1,
        weight: 3
      }
    ]
  },
  s1750_storm_spirit: {
    id: 's1750_storm_spirit',
    name: '回旋风灵',
    type: 'elemental',
    level: 4,
    hp: 40,
    ac: 14,
    init: 2,
    saves: {
      str: 3,
      dex: 3,
      con: 3,
      int: 1,
      wis: 1,
      cha: 0
    },
    ai: 'brute',
    desc: '在船体与风帆间盘旋的地方灵体。',
    xp: 150,
    attacks: [
      {
        name: '回旋风击',
        hit: 5,
        dmg: '1d8+3',
        type: 'thunder',
        multi: 2,
        weight: 3
      }
    ]
  },
  s1750_deck_gunner: {
    id: 's1750_deck_gunner',
    name: '旗舰炮组卫兵',
    type: 'humanoid',
    level: 5,
    hp: 48,
    ac: 15,
    init: 2,
    saves: {
      str: 3,
      dex: 3,
      con: 3,
      int: 1,
      wis: 1,
      cha: 0
    },
    ai: 'brute',
    desc: '护卫舰炮与发令台的老练士兵。',
    xp: 300,
    attacks: [
      {
        name: '挥击',
        hit: 6,
        dmg: '1d8+3',
        type: 'slashing',
        multi: 2,
        weight: 3
      }
    ]
  },
  s1750_bond_guard: {
    id: 's1750_bond_guard',
    name: '债务守卫',
    type: 'humanoid',
    level: 5,
    hp: 50,
    ac: 14,
    init: 2,
    saves: {
      str: 3,
      dex: 3,
      con: 3,
      int: 1,
      wis: 1,
      cha: 0
    },
    ai: 'brute',
    desc: '替债主强行控制劳工的守卫。',
    xp: 300,
    attacks: [
      {
        name: '挥击',
        hit: 6,
        dmg: '1d8+3',
        type: 'slashing',
        multi: 2,
        weight: 3
      }
    ]
  },
  s1750_ward_mage: {
    id: 's1750_ward_mage',
    name: '舰队护幕法师',
    type: 'humanoid',
    level: 6,
    hp: 48,
    ac: 15,
    init: 2,
    saves: {
      str: 3,
      dex: 3,
      con: 3,
      int: 1,
      wis: 1,
      cha: 0
    },
    ai: 'caster',
    desc: '维持舰上防护术的受雇法师。',
    xp: 300,
    attacks: [
      {
        name: '护幕冲击',
        hit: 6,
        dmg: '2d6+3',
        type: 'force',
        multi: 1,
        weight: 3
      }
    ]
  },
  s1750_renaud: {
    id: 's1750_renaud',
    name: '雷诺·梅罗维克',
    type: 'humanoid',
    level: 8,
    hp: 140,
    ac: 17,
    init: 2,
    saves: {
      str: 3,
      dex: 3,
      con: 3,
      int: 1,
      wis: 1,
      cha: 0
    },
    ai: 'brute',
    desc: '洛伦特公司的舰队总管，以剑术和护幕维持发令台的控制。',
    xp: 1500,
    attacks: [
      {
        name: '挥击',
        hit: 7,
        dmg: '2d8+4',
        type: 'slashing',
        multi: 2,
        weight: 3
      },
      {
        name: '护幕反冲',
        dmg: '3d6',
        type: 'force',
        aoe: {
          save: {
            abil: 'dex',
            dc: 15,
            half: true
          }
        },
        recharge: 5,
        minRound: 2
      },
      {
        name: '收束护幕',
        heal: '2d8+4',
        uses: 1
      }
    ],
    traits: {
      boss: true
    }
  }
};
