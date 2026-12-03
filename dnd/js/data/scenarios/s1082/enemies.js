// s1082《日尽之城》；见 BIBLE.md 与 design.md。
export const ENEMIES = {
  s1082_guard: {
    id: 's1082_guard',
    name: '前锋精兵',
    type: 'humanoid',
    desc: '泰伦带来的军团老兵，靠长矛和盾墙控制狭路。',
    hp: 32,
    ac: 14,
    init: 2,
    level: 4,
    saves: {
      str: 4,
      dex: 2,
      con: 3,
      wis: 1
    },
    attacks: [
      {
        name: '长矛直刺',
        hit: 5,
        dmg: '1d8+3',
        type: 'piercing',
        multi: 2
      }
    ],
    xp: 100
  },
  s1082_siege_mage: {
    id: 's1082_siege_mage',
    name: '攻城法师',
    type: 'humanoid',
    desc: '为工程营破坏城防的施法者，依靠护卫争取施法时间。',
    hp: 54,
    ac: 14,
    init: 2,
    level: 6,
    ai: 'caster',
    saves: {
      int: 5,
      wis: 4,
      con: 3
    },
    attacks: [
      {
        name: '碎石术',
        hit: 6,
        dmg: '2d6+3',
        type: 'bludgeoning'
      },
      {
        name: '穿墙炎流',
        dmg: '3d6',
        type: 'fire',
        aoe: {
          save: {
            abil: 'dex',
            dc: 14,
            half: true
          }
        },
        recharge: 5,
        minRound: 2
      }
    ],
    xp: 250
  },
  s1082_teren: {
    id: 's1082_teren',
    name: '泰伦·灰槊',
    type: 'humanoid',
    desc: '前锋统领已经在一次次冲阵中证明自己的武艺，要靠实际夺下他的阵地才能制止焚仓。',
    hp: 135,
    ac: 17,
    init: 3,
    level: 8,
    traits: {
      boss: true
    },
    saves: {
      str: 6,
      dex: 4,
      con: 5,
      wis: 3
    },
    attacks: [
      {
        name: '灰槊突击',
        hit: 7,
        dmg: '2d8+4',
        type: 'piercing',
        multi: 2
      },
      {
        name: '号令护卫',
        buff: {
          cond: 'emboldened',
          turns: 2,
          all: true
        },
        uses: 1
      }
    ],
    xp: 800
  },
  s1082_jaher_guard: {
    id: 's1082_jaher_guard',
    name: '贾赫亲卫骑兵',
    type: 'humanoid',
    desc: '皇帝私人的精锐骑兵，守住旗门，不因被围便自行弃阵。',
    hp: 85,
    ac: 16,
    init: 4,
    level: 8,
    saves: {
      str: 6,
      dex: 4,
      con: 5,
      wis: 3
    },
    attacks: [
      {
        name: '骑枪压阵',
        hit: 7,
        dmg: '2d8+4',
        type: 'piercing',
        multi: 2
      }
    ],
    xp: 500
  },
  s1082_local_guard: {
    id: 's1082_local_guard',
    name: '地方武装守卫',
    type: 'humanoid',
    desc: '本作各地守关或守城的武装人员，善于凭借狭路与临时路障抵抗进攻。具体人物与编制均为虚构。',
    hp: 32,
    ac: 14,
    init: 2,
    level: 4,
    saves: {
      str: 4,
      dex: 2,
      con: 3,
      wis: 1
    },
    attacks: [
      {
        name: '长矛直刺',
        hit: 5,
        dmg: '1d8+3',
        type: 'piercing',
        multi: 2
      }
    ],
    xp: 100
  }
};
