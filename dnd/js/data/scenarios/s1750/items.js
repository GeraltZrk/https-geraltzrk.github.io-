// s1750《玫瑰航路》：本剧专属纯数据。
export const ITEMS = {
  tide_chart: {
    id: 'tide_chart',
    name: '河口潮图',
    desc: '由船员不断修订的实测潮图，标着长归号熟悉的浅滩。',
    value: 0,
    quest: true
  },
  pilot_whistle: {
    id: 'pilot_whistle',
    name: '引水哨',
    desc: '河口船户用来传递接应信号的旧哨。',
    value: 0,
    quest: true
  },
  company_token: {
    id: 'company_token',
    name: '随船雇员牌',
    desc: '公司随船人员的身份证明，不代表拥有命令居民的权力。',
    value: 0,
    quest: true
  },
  dry_powder: {
    id: 'dry_powder',
    name: '岸防干火药',
    desc: '共同护港的火药储备，只作任务道具，不可出售或当无限弹药使用。',
    value: 0,
    quest: true
  },
  copper_coupler: {
    id: 'copper_coupler',
    name: '铜接环',
    desc: '多林修过的连接件，便于解释受力与维护。',
    value: 0,
    quest: true
  },
  salve_case: {
    id: 'salve_case',
    name: '船医药匣',
    desc: '可在战斗内外为一名同伴恢复2d4+2生命的药膏。',
    value: 30,
    use: {
      target: 'ally',
      heal: '2d4+2',
      combat: true,
      outside: true
    }
  },
  ship_saber: {
    id: 'ship_saber',
    name: '船上佩刀',
    desc: '保养良好的船用佩刀，命中和伤害均提高1。',
    value: 90,
    weapon: {
      dmg: '1d8',
      type: 'slashing',
      props: [
        'finesse'
      ],
      bonus: 1
    }
  },
  reef_musket: {
    id: 'reef_musket',
    name: '护岸火枪',
    desc: '供岸防使用的双手远程火枪，命中和伤害均提高1。',
    value: 130,
    weapon: {
      dmg: '1d12',
      type: 'piercing',
      props: [
        'ranged',
        'two_handed'
      ],
      bonus: 1
    }
  },
  river_ward: {
    id: 'river_ward',
    name: '通水护符',
    desc: '小庙的护符，佩戴时获得寒冷伤害抗性。',
    value: 70,
    slot: 'trinket',
    passives: {
      resist: [
        'cold'
      ]
    }
  }
};
