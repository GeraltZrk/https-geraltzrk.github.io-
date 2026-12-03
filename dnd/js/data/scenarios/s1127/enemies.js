// s1127《余日》：本剧专属纯数据。
export const ENEMIES = {
  s1127_private_guard: {
    id: 's1127_private_guard',
    name: '私人宿卫与夺权武装',
    type: 'humanoid',
    level: 6,
    hp: 46,
    ac: 14,
    init: 2,
    saves: {
      str: 3,
      dex: 2,
      con: 2,
      wis: 1
    },
    desc: '受私饷或地方军头控制的持械者，利用狭路、仓门与家属限制对手。具体单位与人数为本作虚构。',
    ai: 'cunning',
    xp: 240,
    attacks: [
      {
        name: '盾后突刺',
        hit: 5,
        dmg: '1d8+3',
        type: 'piercing',
        multi: 2,
        weight: 3,
        text: '{name}从盾旁刺出长矛，逼你退离门口。'
      }
    ]
  }
};
