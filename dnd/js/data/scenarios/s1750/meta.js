// s1750《玫瑰航路》：本剧专属纯数据。
export const META = {
  id: 's1750',
  era: 1750,
  title: '玫瑰航路',
  coin: '金冠',
  startDate: '1750年8月12日',
  intro: [
    '洛伦特公司的商船来到罗祆湾，茶叶、火药和救命的药一起卸上码头。你刚刚救回一条遇险的船，还没来得及算清谁欠谁一个人情，新的护航协议便要求岸上的人交出更多权利。',
    '从巨港城到烟州海路，你与医者、引水师、船长和工匠同行。贸易让生活彼此相连，也让一支舰队有机会把整片海岸变成自己的命令。'
  ],
  tracks: [
    {
      key: 'trade',
      name: '航路',
      desc: '各港之间能够稳定通船、修船与补给的程度。',
      start: 4,
      min: 0,
      max: 10,
      labels: [
        '港道断绝',
        '勉强通船',
        '往来不稳',
        '商船复航',
        '四方通航'
      ]
    },
    {
      key: 'lives',
      name: '居民安危',
      desc: '居民能否得到住所、食物、救治与安全。',
      start: 6,
      min: 0,
      max: 10,
      labels: [
        '遍地死伤',
        '避难无门',
        '勉强维持',
        '有所庇护',
        '安居有望'
      ]
    },
    {
      key: 'liberty',
      name: '港口自主',
      desc: '居民与船员实际参与决定生活、拒绝强征的能力。',
      start: 6,
      min: 0,
      max: 10,
      labels: [
        '全由公司裁定',
        '地方受制',
        '彼此制衡',
        '港民能议事',
        '自主共治'
      ]
    },
    {
      key: 'pressure',
      name: '公司武力',
      desc: '公司通过舰炮、驻军与征用支配沿岸的程度，越低越好。',
      start: 2,
      min: 0,
      max: 10,
      labels: [
        '无力干预',
        '少量驻军',
        '控制要港',
        '军令及岸',
        '全面接管'
      ]
    }
  ],
  reputations: [
    {
      key: 'company',
      name: '洛伦特公司',
      desc: '公司军官、雇员与商站对你的看法。',
      start: 0
    },
    {
      key: 'council',
      name: '地方议事人',
      desc: '地方官员、议事代表与旧权势对你的态度。',
      start: 0
    },
    {
      key: 'dockworkers',
      name: '港口工人',
      desc: '搬运工、船匠与沿岸劳动者的信任。',
      start: 0
    },
    {
      key: 'seafarers',
      name: '独立船主',
      desc: '船员与独立航运伙伴的合作意愿。',
      start: 0
    },
    {
      key: 'temples',
      name: '庙社医者',
      desc: '本地庙社、诊所与救助网络的支持。',
      start: 0
    },
    {
      key: 'foreign',
      name: '外港商旅',
      desc: '烟州、鸦老克林与其他外港商旅的信用。',
      start: 0
    }
  ],
  origins: [
    {
      id: 'company',
      name: '公司随船人员',
      region: '洛伦特商船 · 巨港城外海',
      nationName: '罗祆湾与烟州海路',
      blurb: '你随公司的船来到东方，受雇提供可靠的护航与服务。第一次看见岸上的人时，他们也在衡量，你带来的是工作还是命令。',
      tags: [
        '雇佣',
        '远航',
        '责任'
      ],
      startScene: 'p_company_01',
      start: {
        gold: 50,
        rep: {
          company: 1
        },
        world: {},
        flags: [],
        items: {
          company_token: 1,
          healing_potion: 2,
          bandage: 2
        }
      }
    },
    {
      id: 'estuary',
      name: '河口居民',
      region: '巨港城 · 卡鲁尼亚纳河口',
      nationName: '罗祆湾与烟州海路',
      blurb: '你熟悉河口的潮水与邻居，知道外来的船能带来收入，也知道本地有些规矩早已让人无处可去。',
      tags: [
        '引水',
        '邻里',
        '故土'
      ],
      startScene: 'p_estuary_01',
      start: {
        gold: 25,
        rep: {
          dockworkers: 1,
          council: 1
        },
        world: {},
        flags: [],
        items: {
          pilot_whistle: 1,
          healing_potion: 2,
          bandage: 2
        }
      }
    },
    {
      id: 'tea',
      name: '烟州海商船员',
      region: '长归号 · 罗祆湾',
      nationName: '罗祆湾与烟州海路',
      blurb: '你跟随商船往来烟州与罗祆，货舱里装着生计，船员口袋里装着回家的信。危机到来时，两边的人都在等你的答复。',
      tags: [
        '茶路',
        '亲友',
        '往来'
      ],
      startScene: 'p_tea_01',
      start: {
        gold: 40,
        rep: {
          seafarers: 1,
          foreign: 1
        },
        world: {},
        flags: [],
        items: {
          tide_chart: 1,
          healing_potion: 2,
          bandage: 2
        }
      }
    }
  ],
  factions: [
    {
      id: 'charter',
      name: '稳航派',
      motto: '许下的服务要有人长期做到。',
      blurb: '你看重能够持续提供护航、工资与补给的组织，也要求它为自己的命令负责。',
      tags: [
        '稳航派'
      ],
      start: {
        rep: {
          company: 2
        },
        world: {
          trade: 1,
          pressure: 1
        },
        flags: []
      }
    },
    {
      id: 'shore',
      name: '护岸派',
      motto: '生活在岸上的人应当有自己的决定。',
      blurb: '你保护地方互助与居民选择，也不把旧权势的利益当成所有人的利益。',
      tags: [
        '护岸派'
      ],
      start: {
        rep: {
          dockworkers: 2
        },
        world: {
          liberty: 1
        },
        flags: []
      }
    },
    {
      id: 'sails',
      name: '共帆派',
      motto: '一条船走不远，就让愿意的人一起走。',
      blurb: '你依靠跨港往来建立互助，不愿把贸易和拒绝强迫的权利分开。',
      tags: [
        '共帆派'
      ],
      start: {
        rep: {
          seafarers: 2
        },
        world: {
          trade: 1
        },
        flags: []
      }
    }
  ],
  premades: [
    {
      id: 'lorent_guard',
      name: '洛朗·梅西耶',
      gender: 'm',
      race: 'human',
      subrace: 'lorentish',
      cls: 'fighter',
      subclass: 'fighter_company',
      background: 'soldier',
      abil: {
        str: 16,
        dex: 12,
        con: 15,
        int: 10,
        wis: 13,
        cha: 9
      },
      profs: [
        'athletics',
        'perception',
        'intimidation',
        'survival'
      ],
      origins: [
        'company'
      ],
      portrait: 'gen_human_knight_m',
      blurb: '知道一道命令会让谁受伤',
      bio: '拿过军饷，也送过伤员。你在本国见过军官为了面子迟迟不撤，因此珍惜一份写明职责的公司工作。到了巨港城，你希望先把该办的事办好，别人是否因此把你当成侵略者，会成为你不得不面对的新问题。',
      tags: [
        '航路',
        '本作虚构'
      ]
    },
    {
      id: 'lorent_voice',
      name: '奥莉安·潮声',
      gender: 'f',
      race: 'half_elf',
      cls: 'bard',
      subclass: 'bard_troubadour',
      background: 'merchant',
      abil: {
        str: 8,
        dex: 15,
        con: 12,
        int: 13,
        wis: 10,
        cha: 17
      },
      profs: [
        'persuasion',
        'insight',
        'performance',
        'deception'
      ],
      origins: [
        'company'
      ],
      portrait: 'gen_human_rogue_f',
      blurb: '替不同语言的人说清代价',
      bio: '可以在几种常用语之间谈价，也知道翻译不只是词语。你的半精灵家人靠长途交易积累了信任，尚未有足以免除风险的家产。公司需要你让陌生人达成一致，你则想知道这份一致是否给每个人留下拒绝的机会。',
      tags: [
        '航路',
        '本作虚构'
      ]
    },
    {
      id: 'river_scout',
      name: '达摩波罗·拘利',
      gender: 'm',
      race: 'human',
      subrace: 'raheni',
      cls: 'ranger',
      subclass: 'ranger_falah',
      background: 'sailor',
      abil: {
        str: 12,
        dex: 15,
        con: 14,
        int: 11,
        wis: 15,
        cha: 8
      },
      profs: [
        'survival',
        'perception',
        'athletics',
        'nature'
      ],
      origins: [
        'estuary'
      ],
      portrait: 'gen_human_rogue_m',
      blurb: '看得见水底，也认得岸上的人',
      bio: '你从小熟悉河口的潮滩，最近才愿意接受远洋商人的引水活。船带来的收入很好，别人为省一笔引水费便把工人送进险水的事也见过。你和阿蒂拉不是同一个人，没有相同的妹妹，只共享河上工作的专业经验。',
      tags: [
        '航路',
        '本作虚构'
      ]
    },
    {
      id: 'river_hand',
      name: '须尼多·跋多',
      gender: 'f',
      race: 'human',
      subrace: 'raheni',
      cls: 'monk',
      subclass: 'monk_steward',
      background: 'artisan',
      abil: {
        str: 12,
        dex: 15,
        con: 14,
        int: 9,
        wis: 15,
        cha: 10
      },
      profs: [
        'acrobatics',
        'insight',
        'athletics',
        'perception'
      ],
      origins: [
        'estuary'
      ],
      portrait: 'gen_human_knight_f',
      blurb: '用手艺和拳头护住自己的街',
      bio: '你在木工坊长大，以武僧训练锻炼身体和耐心。工匠行会保护过你的学徒资格，也曾用资格拦住没有门路的新人。你愿意保卫地方生活，却知道“以前的规矩”并不总让所有人活得好。',
      tags: [
        '航路',
        '本作虚构'
      ]
    },
    {
      id: 'tea_runner',
      name: '谢云让',
      gender: 'm',
      race: 'human',
      subrace: 'yan',
      cls: 'rogue',
      subclass: 'rogue_shadowhand',
      background: 'sailor',
      abil: {
        str: 8,
        dex: 16,
        con: 13,
        int: 15,
        wis: 13,
        cha: 10
      },
      profs: [
        'sleight',
        'stealth',
        'perception',
        'acrobatics'
      ],
      origins: [
        'tea'
      ],
      portrait: 'gen_human_rogue_m',
      blurb: '能爬上桅顶，也能走进陌生码头',
      bio: '你的工作是船上跑索、查货和在外港递信。你知道小小一包货可能装着一家的全部积蓄，也知道海关不会因为这份苦心就放行。你还没有决定要不要攒够钱自己做船主。',
      tags: [
        '航路',
        '本作虚构'
      ]
    },
    {
      id: 'tea_reader',
      name: '顾天慧',
      gender: 'f',
      race: 'human',
      subrace: 'yan',
      cls: 'wizard',
      subclass: 'wizard_council',
      background: 'scholar',
      abil: {
        str: 8,
        dex: 15,
        con: 13,
        int: 16,
        wis: 13,
        cha: 10
      },
      profs: [
        'arcana',
        'history',
        'investigation',
        'insight'
      ],
      origins: [
        'tea'
      ],
      portrait: 'gen_human_mage_f',
      blurb: '用法术验证海上传来的传闻',
      bio: '你在烟州学过法术，随商船远行是为了见到课堂上没有的世界。书上对灵的描述彼此冲突，你习惯先观察再作判断。你带着研究笔记，却不把同船者当成供你观察的材料。',
      tags: [
        '航路',
        '本作虚构'
      ]
    }
  ],
  companions: {
    celine: {
      id: 'celine',
      name: '塞莉娜·瓦尔泽',
      gender: 'f',
      race: 'human',
      subrace: 'lorentish',
      cls: 'cleric',
      subclass: 'cleric_regent',
      abil: {
        str: 9,
        dex: 12,
        con: 14,
        int: 10,
        wis: 15,
        cha: 15
      },
      profs: [
        'medicine',
        'insight',
        'religion',
        'persuasion'
      ],
      equip: {
        weapon: 'mace',
        armor: 'chain_shirt',
        offhand: 'shield',
        trinket: 'healers_satchel'
      },
      portrait: 'gen_human_mage_f',
      blurb: '公司船上的医者，希望药品能够稳定送到需要它的人手里。'
    },
    atila: {
      id: 'atila',
      name: '阿蒂拉',
      gender: 'm',
      race: 'human',
      subrace: 'raheni',
      cls: 'ranger',
      subclass: 'ranger_falah',
      abil: {
        str: 12,
        dex: 15,
        con: 14,
        int: 11,
        wis: 15,
        cha: 8
      },
      profs: [
        'survival',
        'perception',
        'athletics',
        'nature'
      ],
      equip: {
        weapon: 'spear',
        armor: 'leather',
        offhand: 'shield',
        trinket: 'halfling_luck_knot'
      },
      portrait: 'gen_human_rogue_m',
      blurb: '熟悉河口的引水师，要让妹妹和同行都能决定自己去哪里。'
    },
    wenlan: {
      id: 'wenlan',
      name: '闻澜',
      gender: 'f',
      race: 'human',
      subrace: 'yan',
      cls: 'fighter',
      subclass: 'fighter_company',
      abil: {
        str: 15,
        dex: 15,
        con: 13,
        int: 11,
        wis: 13,
        cha: 8
      },
      profs: [
        'athletics',
        'perception',
        'survival',
        'insight'
      ],
      equip: {
        weapon: 'saber',
        armor: 'breastplate',
        offhand: null,
        trinket: 'pocket_watch'
      },
      portrait: 'gen_human_knight_f',
      blurb: '与船员共同经营长归号的船长，在故乡和远方之间维持可靠的往来。'
    },
    dorin: {
      id: 'dorin',
      name: '多林·赤舷',
      gender: 'm',
      race: 'dwarf',
      subrace: 'remnant_dwarf',
      cls: 'artificer',
      subclass: 'artificer_inventor',
      abil: {
        str: 10,
        dex: 12,
        con: 16,
        int: 16,
        wis: 13,
        cha: 8
      },
      profs: [
        'arcana',
        'investigation',
        'athletics',
        'perception'
      ],
      equip: {
        weapon: 'light_crossbow',
        armor: 'chain_shirt',
        offhand: null,
        trinket: 'gnomish_spectacles'
      },
      portrait: 'dwarven_natural_scientist',
      blurb: '受雇不同商家的船匠，愿意让使用工具的人也有权拒绝工具被拿来伤人。'
    }
  },
  quests: {
    q_main: {
      title: '玫瑰航路',
      desc: '在贸易、灵乱与军事接管之间保护实际生活的人。',
      stages: [
        '完成出身地的救援。',
        '与其他船员汇合。',
        '应对灵乱初起后的变化。',
        '建立港口和船队之间的合作。',
        '前往外港寻找独立补给。',
        '面对武装封港，决定是否改写夺港。',
        '在新港务下兑现与同伴的承诺。',
        '阻止最后的炮击与强迁，决定自己的去向。'
      ],
      doneText: '你完成了选择的道路，留下真实可用的救助、航路与自由。'
    },
    q_fleet: {
      title: '船还要继续开',
      desc: '使独立船主能够在危机中继续往来。',
      stages: [
        '联络愿意合作的船员。',
        '建立货源与修船联系。',
        '形成接应与通行办法。',
        '让船队拥有可以长期维持的安排。'
      ],
      doneText: '独立往来有了可以执行的共同安排。'
    },
    q_celine: {
      title: '病床前的决定',
      desc: '帮助塞莉娜维护医治病人的责任。',
      stages: [
        '认识船医与药物的缺口。',
        '解决公共救护与公司药品分配。',
        '保护诊所按伤势救治的能力。',
        '拒绝把已稳定的病人交给强制征工队。'
      ],
      doneText: '诊所继续救人，不以被征走工作作为获得医治的条件。'
    },
    q_atila: {
      title: '妹妹的去向',
      desc: '帮助摩耶脱离役债，由她自己决定生活。',
      stages: [
        '听阿蒂拉说明摩耶的处境。',
        '找出缆场实际怎样控制人。',
        '为离开安排可靠接应。',
        '救出摩耶并承认她的独立选择。'
      ],
      doneText: '摩耶可以自由选择工作与住处。'
    },
    q_wenlan: {
      title: '有家可回的航次',
      desc: '让闻澜的船员与亲友保有自己的往来。',
      stages: [
        '与长归号建立合作。',
        '了解留在烟州的亲友。',
        '为家人安排补给或接驳。',
        '让船员与家属自主决定去留。'
      ],
      doneText: '长归号仍由愿意合作的船员决定航程。'
    },
    q_dorin: {
      title: '工匠的手',
      desc: '让多林的技术与工人的生活不被强征挟持。',
      stages: [
        '在船台一起修理船具。',
        '看清旧设计被怎样使用。',
        '保护工人与他们的家属。',
        '保留由工匠自己维护的生产与生活。'
      ],
      doneText: '工人不必拿家属作人质才有资格工作。'
    },
    q_spirits: {
      title: '给水留下路',
      desc: '寻找居民与地方灵体可以共同使用的空间。',
      stages: [
        '查看最初的通水争端。',
        '让旧水道重新通行。',
        '落实可长期维护的河岸安排。'
      ],
      doneText: '河道和住处有了各自的空间，维护由愿意承担的人继续。'
    }
  },
  chapters: [
    {
      title: '公司随船序章',
      scene: 'p_company_01',
      note: '章节入口补足这一时期的最低等级与历史状态，神线仍需自行启用神格。',
      effects: [
        'level 1',
        'gold +100'
      ]
    },
    {
      title: '河口居民序章',
      scene: 'p_estuary_01',
      note: '章节入口补足这一时期的最低等级与历史状态，神线仍需自行启用神格。',
      effects: [
        'level 1',
        'gold +100'
      ]
    },
    {
      title: '烟州海商序章',
      scene: 'p_tea_01',
      note: '章节入口补足这一时期的最低等级与历史状态，神线仍需自行启用神格。',
      effects: [
        'level 1',
        'gold +100'
      ]
    },
    {
      title: '第一幕 · 港口的来客',
      scene: 'a1_01',
      note: '章节入口补足这一时期的最低等级与历史状态，神线仍需自行启用神格。',
      effects: [
        'level 2',
        'gold +100'
      ]
    },
    {
      title: '第二幕 · 谁能封住海口',
      scene: 'a2_01',
      note: '章节入口补足这一时期的最低等级与历史状态，神线仍需自行启用神格。',
      effects: [
        'level 4',
        'gold +100',
        {
          if: '!party.celine && !flag.celine_left',
          then: [
            'companion +celine'
          ]
        },
        {
          if: '!party.atila && !flag.atila_left',
          then: [
            'companion +atila'
          ]
        },
        {
          if: '!party.wenlan && !flag.wenlan_left',
          then: [
            'companion +wenlan'
          ]
        }
      ]
    },
    {
      title: '第三幕 · 岸上的生活',
      scene: 'a3_01',
      note: '章节入口补足这一时期的最低等级与历史状态，神线仍需自行启用神格。',
      effects: [
        'level 6',
        'gold +100',
        'flag port_taken',
        'world pressure 7',
        {
          if: '!party.celine && !flag.celine_left',
          then: [
            'companion +celine'
          ]
        },
        {
          if: '!party.atila && !flag.atila_left',
          then: [
            'companion +atila'
          ]
        },
        {
          if: '!party.wenlan && !flag.wenlan_left',
          then: [
            'companion +wenlan'
          ]
        },
        {
          if: '!party.dorin && !flag.dorin_left',
          then: [
            'companion +dorin'
          ]
        }
      ]
    },
    {
      title: '终章 · 航路属于谁',
      scene: 'f_01',
      note: '章节入口补足这一时期的最低等级与历史状态，神线仍需自行启用神格。',
      effects: [
        'level 8',
        'gold +100',
        'flag port_taken',
        'world pressure 7',
        {
          if: '!party.celine && !flag.celine_left',
          then: [
            'companion +celine'
          ]
        },
        {
          if: '!party.atila && !flag.atila_left',
          then: [
            'companion +atila'
          ]
        },
        {
          if: '!party.wenlan && !flag.wenlan_left',
          then: [
            'companion +wenlan'
          ]
        },
        {
          if: '!party.dorin && !flag.dorin_left',
          then: [
            'companion +dorin'
          ]
        }
      ]
    },
    {
      title: '凡人改写 · 自由港',
      scene: 'rw_01',
      note: '章节入口补足这一时期的最低等级与历史状态，神线仍需自行启用神格。',
      effects: [
        'level 5',
        'gold +100',
        'flag rw_pilots',
        'flag rw_powder',
        'flag rw_channel',
        {
          if: '!party.celine && !flag.celine_left',
          then: [
            'companion +celine'
          ]
        },
        {
          if: '!party.atila && !flag.atila_left',
          then: [
            'companion +atila'
          ]
        },
        {
          if: '!party.wenlan && !flag.wenlan_left',
          then: [
            'companion +wenlan'
          ]
        },
        {
          if: '!party.dorin && !flag.dorin_left',
          then: [
            'companion +dorin'
          ]
        }
      ]
    },
    {
      title: '神的改写 · 开放的海',
      scene: 'gd_01',
      note: '章节入口补足这一时期的最低等级与历史状态，神线仍需自行启用神格。',
      effects: [
        'level 3',
        'gold +100',
        'flag gd_from_a1',
        {
          if: '!party.celine && !flag.celine_left',
          then: [
            'companion +celine'
          ]
        },
        {
          if: '!party.atila && !flag.atila_left',
          then: [
            'companion +atila'
          ]
        },
        {
          if: '!party.wenlan && !flag.wenlan_left',
          then: [
            'companion +wenlan'
          ]
        },
        'unflag gd_from_a2',
        'unflag gd_from_a3',
        'unflag gd_from_f'
      ]
    }
  ],
  endings: {
    haven: {
      title: '港口有灯',
      subtitle: '在公司统治下保住救助与议事的地方',
      text: [
        '公司仍掌握巨港城的海关与驻军，你阻止了总管继续炮击和强迁。旧仓街和诊所继续开门，居民参与救护和分配，病人不必拿自己以后的人生来换一张病床。',
        '你留下的不只是一批存粮，还有能相互核对、愿意承担责任的人。船工与医者会争论怎样用钱，也知道谁能在命令伤人时一起站出来。',
        '你把下一批伤药送进院门，听见里面有人正在教新来的孩子辨认药草。'
      ]
    },
    captain: {
      title: '自在之帆',
      subtitle: '把独立航路留给愿意合作的人',
      text: [
        '巨港城依然受公司管理，你和船主却保住了跨港往来与相互接应的能力。公司的许可影响停泊，却没有夺去所有人选择另一条航路的办法。',
        '船队由愿意同行的人组成，长归号也保留自己的船员决定。你承担联络、护航和救急，并不因为曾经帮过谁，就有权永久征用他们的生活。',
        '下一阵顺风到来时，你看着伙伴各自确认目的地，随后向等候的船员发出出航信号。'
      ],
      art: 'ev_treasure_fleet_ship'
    },
    hearth: {
      title: '岸上人家',
      subtitle: '从一条街继续做起',
      text: [
        '公司的旗仍在港口升起，宏大的制度没有因你守住一条街就全部改变。这条街上的家庭却真实保住了住处，人们能够在下一次征用来到时找到一起说话的人。',
        '你继续安排粮食、修理与诊疗，认识新来的人，也送别想去远方的人。你愿意在这里承担长期的生活，也让其他人能够认真安排自己的未来。',
        '傍晚有人喊你来帮忙搬桌子，邻居准备庆祝一场婚礼，你放下工具走过去。'
      ]
    },
    rose: {
      title: '玫瑰授剑',
      subtitle: '用取得的职位兑现自己的责任',
      text: [
        '你在公司中获得了职位，也明确记得自己亲手阻止过怎样的命令。巨港城的殖民行政仍在，受保护的居民却不能因为你换了一身衣服就被重新交出去。',
        '你把可执行的救助、发薪与申诉安排留在职责里，愿意为拒绝强征承担同僚的压力。职位能带来资源，也让每一次签署都更需要知道会落到谁身上。',
        '新的任命送来时，你先去看码头上的人，再决定这一回应该怎样使用手里的权力。'
      ],
      art: 'ev_multi_racial_merc'
    },
    freeport: {
      title: '自由的河口',
      subtitle: '洛伦特公司的吞并没有发生',
      text: [
        '你亲手在旗舰上击败雷诺，迫使舰队解除武装。部缚乌离的河口没有成为洛伦特公司殖民地，港口继续与世界做生意，却不再用军事服从换取通行。',
        '旧奴主也没能借你的胜利恢复对人的占有。获释工人可以拒绝雇佣、离开旧主，公共仓与自愿工作让这种自由不至于在第一夜饥饿里消失。',
        '几年之后，港务会仍要处理修船、发薪与巡航的分歧。这些问题由居民和船员自己参与决定，你已经为他们保住了拒绝武装强征的能力。',
        '几十年后的地图上，这片河口属于自主港邦。后来者会记得你怎样走到雷诺面前，也能从自己的生活里看见那一战为什么值得。'
      ]
    },
    open_sea: {
      title: '海天之间',
      subtitle: '罗祆河口不再服从殖民舰炮',
      divine: true,
      text: [
        '{?flag.port_taken:公司已经建立的统治被你解除，居民记得过去的强征，却不再受它决定未来。|公司尚未完成的吞并被你阻止，居民不必先失去自己的港口再等待后来人收复。}你同时解除了舰队武装、释放被奴役者，并给海湾留下长期安全。',
        '来往的商人仍可以提出自己的价格，岸上的人仍可以拒绝。贸易与信仰没有被强行统一，谁也不能因为不愿服从某个主人就失去住所和生计。',
        '神迹已经完成，之后是否继续施展神力由你决定。被打开的门不会重新锁上，安全的港湾也不会要求人们每天以新的屈服换取保护。',
        '许多年后，孩子们从不同的讲述里认识你，也从仍能自由出航的船上理解那段历史。你的胜利没有使他们免去劳动，却让劳动与生活终于属于自己。'
      ]
    }
  },
  endingScenes: {
    haven: 'end_haven',
    captain: 'end_captain',
    hearth: 'end_hearth',
    rose: 'end_rose',
    freeport: 'rw_end',
    open_sea: 'gd_end'
  },
  epilogues: [
    {
      if: '!flag.rw_won && !flag.gd_won',
      title: '1820 · 公司的港口',
      text: [
        '1820年，洛伦特公司的殖民行政仍存在，控制税收、贸易和军事安排。你保住的街区、诊所与船队在其中继续维护具体生活，局部成果没有被描述成从未发生的全面解放。'
      ]
    },
    {
      if: '!flag.rw_won && !flag.gd_won && flag.ending_haven',
      title: '1772 · 开着的门',
      text: [
        '医院与公共仓换过负责人，居民仍能参与用药与救济的安排。你当年阻止的强迁没有在十年后被悄悄补做。'
      ]
    },
    {
      if: '!flag.rw_won && !flag.gd_won && flag.ending_captain',
      title: '1772 · 下一次远航',
      text: [
        '独立船主仍要应付公司的收费，却能共同寻找替代港口。互助使单独一条船遇险时不必把全部未来抵给最强的商人。'
      ]
    },
    {
      if: '!flag.rw_won && !flag.gd_won && flag.ending_hearth',
      title: '1772 · 邻人的名字',
      text: [
        '街上有新生的孩子，也有人去世。你参与维护的日常让他们能认真生活，不必每年都从失去住处开始。'
      ]
    },
    {
      if: '!flag.rw_won && !flag.gd_won && flag.ending_rose',
      title: '1772 · 该拒绝的命令',
      text: [
        '你的职权仍在公司之内，也仍有它的局限。被你明确保护的居民可以援引已有安排，要求下一任官员继续负责。'
      ]
    },
    {
      if: '!flag.rw_won && !flag.gd_won && flag.celine_task_done && !flag.celine_left',
      title: '1772 · 医者的职责',
      text: [
        '塞莉娜五十四岁时仍在诊所看病，年轻医者负责更多夜间急诊。患者不因不能劳动失去病床，{?flag.celine_shared_medicine:早年两边医者按病情分药的做法也留了下来，|}她把这项原则教给后来的人。'
      ]
    },
    {
      if: '!flag.rw_won && !flag.gd_won && flag.celine_left',
      title: '1772 · 另一间诊所',
      text: [
        '塞莉娜在水渠边继续行医，没有忘记你把病人交给征工队的那次决定。她建立了自己的救助关系，拒绝并没有使她的人生停在那里。'
      ]
    },
    {
      if: '!flag.rw_won && !flag.gd_won && flag.maya_free && !flag.maya_returned',
      title: '1782 · 自由的手艺',
      text: [
        '摩耶经营自己选择的打索工作，教新人识别湿麻与受力。她可以拒绝一份不合适的雇约，别人介绍她时先说她会做什么，不再说她原属于谁。'
      ]
    },
    {
      if: '!flag.rw_won && !flag.gd_won && (!flag.maya_free || flag.maya_returned)',
      title: '1772 · 尚未结束的营救',
      text: [
        '摩耶的役债没有被你的行动解除，地方互助仍在寻找带她离开的机会。已经完成的其他善事不能替这段未完成的救援宣称成功。'
      ]
    },
    {
      if: '!flag.rw_won && !flag.gd_won && flag.wenlan_task_done && !flag.wenlan_left',
      title: '1782 · 海上的来信',
      text: [
        '闻澜把更多航次交给年轻船员，亲友仍能通过这条航路互通消息。烟河洪水造成的失去没有被倒转，活下来的人却有继续往来的选择。'
      ]
    },
    {
      if: '!flag.rw_won && !flag.gd_won && flag.wenlan_left',
      title: '1772 · 她自己的船',
      text: [
        '闻澜与船员另选航线，依靠自己的网络接应亲友。她不再为你的决定提供长归号，也没有因为这份拒绝受到故事额外的惩罚。'
      ]
    },
    {
      if: '!flag.rw_won && !flag.gd_won && flag.dorin_task_done && !flag.dorin_left',
      title: '1800 · 船台上的学徒',
      text: [
        '多林在一百四十岁时仍教人修船，要求学徒不仅会装上绞盘，也知道怎样安全拆开它。工具能由使用者维护，工人不必为了维修再交出家属。'
      ]
    },
    {
      if: '!flag.rw_won && !flag.gd_won && (flag.god_warehouse_saved || flag.warehouse_saved)',
      title: '1772 · 旧仓街',
      text: [
        '当年被保住的旧仓街仍有婚礼与丧事，有人把仓房改成教室，有人继续存茶。早年的救援留下了整条街可以继续生活的年月。'
      ]
    },
    {
      if: '!flag.rw_won && !flag.gd_won && flag.fleet_ready',
      title: '1782 · 同行的船',
      text: [
        '独立船主在公司统治下保留共同接应，知道谁能修桅、哪里能买粮。它不能替所有港口解除殖民统治，却能让遇险的人找到真正会来的伙伴。'
      ]
    },
    {
      if: 'flag.rw_won && !flag.gd_won',
      title: '1772 · 没有总督的海关',
      text: [
        '公司在这里仍可租仓与交易，却没有取得殖民主权。居民、船员与工人共同决定港务，不能用一支从洛伦特来的舰队结束争论。'
      ]
    },
    {
      if: 'flag.rw_won && !flag.gd_won',
      title: '1782 · 不能拿人抵债',
      text: [
        '获释工人的子女已经成年，可以选择自己的职业。摩耶仍能谈起自己怎样离开缆场，旧契约不能越过这段胜利重新占有她与后代。'
      ]
    },
    {
      if: 'flag.rw_won && !flag.gd_won',
      title: '1800 · 共同保养的航道',
      text: [
        '引水师、船匠与商人共同支付航道维护，外来的船照常抵达。{?flag.river_work_restored:支汊的水道也算在同一笔维护里，过水的宽度仍留着。|}独立没有被误解成闭港，繁荣也不再必须用军事服从来购买。'
      ]
    },
    {
      if: 'flag.rw_won && !flag.gd_won',
      title: '1820 · 另一张地图',
      text: [
        '在这条改写后的历史里，部缚乌离的河口由自主港邦管理。洛伦特公司的殖民行政没有在这里形成，世界其他地方仍有各自的冲突，不能抹掉这里已经获得的胜利。'
      ]
    },
    {
      if: 'flag.rw_won && !flag.gd_won && flag.rw_finish_blade',
      title: '高台上的剑',
      text: [
        '后来的守卫保存了雷诺被缴下的佩剑，讲述你怎样亲自接住攻击并将他制住。那一战使船与岸获得了不同的未来。'
      ]
    },
    {
      if: 'flag.rw_won && !flag.gd_won && flag.rw_finish_arcane',
      title: '破开的护幕',
      text: [
        '学徒们学习护幕的弱点时，也听到你怎样面对反冲仍将雷诺制住。知识在那一天成为主角亲手改变历史的力量。'
      ]
    },
    {
      if: 'flag.rw_won && !flag.gd_won && flag.rw_finish_rigging',
      title: '甲板上的货臂',
      text: [
        '新船员走过修复的货臂，会听见你如何抓住受力与回转的时机夺下发令权。那不是旁人替你按下机关的传说。'
      ]
    },
    {
      if: 'flag.gd_won',
      title: '1772 · 海岸重新决定',
      text: [
        '{?flag.port_taken:公司留下的旧营房被改作公共用途，人们仍记得曾经的占领。|原本可能成为殖民营房的地方始终由居民使用，吞并没有发生。}岸防听从共同议事，再无一名总管能靠换旗取回你的胜利。'
      ]
    },
    {
      if: 'flag.gd_won',
      title: '1782 · 自由不必赎买',
      text: [
        '当年所有获释者及其子女都能拒绝雇佣，旧债不得把人再次锁进仓场。贸易借款仍可能引发争执，却不能恢复对人的占有。'
      ]
    },
    {
      if: 'flag.gd_won',
      title: '1800 · 能够信任的海湾',
      text: [
        '港湾长期安全的保护仍在，风雨与灵体不再摧毁沿岸生活。远方烟河曾经受灾的人也在这里找到接应，这份帮助没有冒充外地灾难从未发生。'
      ]
    },
    {
      if: 'flag.gd_won',
      title: '1820 · 公司只是公司',
      text: [
        '洛伦特公司仍可参与生意，却不能在本剧河口持有殖民主权。下一代以普通谈判决定仓租与货价，听到军舰威胁时，知道那种权力早已被你解除。'
      ]
    },
    {
      if: 'flag.gd_won',
      title: '他们怎样记住你',
      text: [
        '庙社、海员和家属各用自己的传统讲述那次神迹。有人向你祈祷，有人只记得被打开的门，他们受到的保护并不因回答不同而减少。'
      ]
    },
    {
      if: '(flag.rw_won || flag.gd_won) && !flag.celine_left && party.celine',
      title: '医者与自由港',
      text: [
        '塞莉娜与本地医者共同安排药源，病床不以强制劳动偿还。她把你结束武装胁迫后的生活讲给新人，也继续做每一次需要耐心的诊疗。'
      ]
    },
    {
      if: '(flag.rw_won || flag.gd_won) && !flag.atila_left && party.atila',
      title: '妹妹自己选择',
      text: [
        '阿蒂拉继续引水，摩耶按自己的意愿选择工作和居所。兄妹可以互相帮助，也可以各自安排日子，获救不再意味着回到另一个人掌管的生活。'
      ]
    },
    {
      if: '(flag.rw_won || flag.gd_won) && !flag.wenlan_left && party.wenlan',
      title: '回家的航路',
      text: [
        '闻澜与船员共同安排接应烟州亲友的航次，承认洪灾已经造成的失去。{?flag.passengers_carried:当年同船接走的旅客，有人成了这条航线上最早的熟客。|}自由的河口给他们可靠的停泊，却没有把全世界的灾难写成从未发生。'
      ]
    },
    {
      if: '(flag.rw_won || flag.gd_won) && !flag.dorin_left && party.dorin',
      title: '属于工人的工具',
      text: [
        '多林把船台技术教给愿意学习的人，工匠有权拒绝把作品用于强迫他人的生活。{?flag.workers_saved:当年从囚车前带出来的工人里，有人留在他的船台学手艺。|}安全的港口给手艺留下了继续发展的时间。'
      ]
    },
    {
      if: 'flag.gd_won && flag.celine_left',
      title: '塞莉娜自己的后来',
      text: [
        '她在自己的诊所继续工作，后来能够承认你取得的解放，却不会因此假装当年的背叛没有发生。'
      ]
    },
    {
      if: 'flag.gd_won && flag.atila_left',
      title: '阿蒂拉自己的后来',
      text: [
        '他见到妹妹终于自由，仍记得你曾把她交还债主。你后来解除的束缚属于真实成果，两人之间的信任也仍需要真实的时间。'
      ]
    },
    {
      if: 'flag.gd_won && flag.wenlan_left',
      title: '闻澜自己的后来',
      text: [
        '她知道海湾已经自由，仍由自己的船员决定是否靠港。神迹没有把她拒绝过的强征改写成从未发生。'
      ]
    },
    {
      if: 'flag.gd_won && flag.dorin_left',
      title: '多林自己的后来',
      text: [
        '他继续在独立船台教授手艺，认可工人终于不再被挟持。离队后的生活与后来获得的解放能够同时成立。'
      ]
    },
    {
      if: 'flag.p_company_god_rescue',
      title: '最初获救的船',
      text: [
        '序章中被你救下的船员后来回乡、成家或继续远航，他们的生命没有因为更宏大的神迹出现就从故事里消失。'
      ]
    },
    {
      if: 'flag.p_estuary_god_rescue',
      title: '河口的家庭',
      text: [
        '最初获救的河口工人与家属继续生活，年长者把那一天讲给后来出生的人听，记得你具体保护过谁。'
      ]
    },
    {
      if: 'flag.p_tea_god_rescue',
      title: '长归号的那一天',
      text: [
        '长归号最初被保住的船员与货物成为后来航路的起点，船上的人没有在下一幕被假装从未得到援救。'
      ]
    },
    {
      if: 'flag.god_convoy_saved',
      title: '完整回港的船队',
      text: [
        '当年整支获救船队继续运送粮食和木料，船长各自走过了以后的人生。那次救援的范围清楚，成果也一直清楚。'
      ]
    },
    {
      if: 'flag.god_captives_saved',
      title: '走出囚室的人',
      text: [
        '那一批被你完整解放的人保有自由，不因新的行政安排被重新写回囚室。有人去了外港，有人留下，都能自己决定。'
      ]
    },
    {
      if: 'flag.god_hospital_saved',
      title: '平安的病房',
      text: [
        '终章被你护住的诊所与伤者没有遭到随后炮击，医者记得可以安心接诊的那个下午。已经做成的保护没有被悄悄收回。'
      ]
    },
    {
      if: '(flag.rw_won || flag.gd_won) && is.immortal',
      title: '1820 · 你仍能回来',
      text: [
        '许多最初同行的人已经年老或离世，{?party.dorin:多林仍在向新学徒讲解船具。|船台上换了新的学徒在讲解船具。}你走过熟悉的堤岸，身体没有随这些年月衰老，却能看见自己留下的自由怎样进入后来者的日常。'
      ]
    },
    {
      if: 'flag.marianne_advance',
      title: '旧商站的一次帮助',
      text: [
        {
          if: 'flag.marianne_favor_settled',
          text: '玛丽安记得你后来带工人卸粮、坚持先把工钱付清。你们可以在贸易上合作，也会继续争论公司的权力，那笔保证金没有替任何人买下日后的服从。'
        },
        {
          if: '!flag.marianne_favor_settled',
          text: '玛丽安当年代垫的保证金始终没有被拿来追索水手的人身。后来提起那艘伤船，她仍认为让人先离港是对的，你也没有因受过她的帮助便必须接受公司的每一道命令。'
        }
      ]
    }
  ],
  flagNotes: {
    p_tea_warned: '救援者与船主作证后抢货者主动退开',
    p_tea_cargo_lost: '抢货者带走一箱货，救援艇拦住后续登船者',
    p_estuary_witnessed: '邻居公开作证使摩耶获准离开仓门',
    p_estuary_escaped: '仓门冲突中先带摩耶脱身，持棍人仍占仓门',
    marianne_advance: '玛丽安曾代垫保证金，使长归号水手免遭扣押',
    marianne_favor_settled: '主角替玛丽安完成卸粮并保证工钱，具体回报代垫人情',
    gd_maya_already_free: '决定性神迹施展之前摩耶已获自由，后文不能将她重新当作人质'
  }
};
