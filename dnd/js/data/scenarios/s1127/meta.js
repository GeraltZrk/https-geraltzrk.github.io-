// s1127《余日》：本剧专属纯数据。
export const META = {
  id: 's1127',
  era: 1127,
  title: '余日',
  coin: '银钱',
  startDate: '1127年12月',
  intro: [
    '皇帝已死，城门仍要有人开。贾赫遇刺以后，新皇贾埃雷尔试着让帝国容纳更多人的生活，你将走进这段十年的努力。',
    '军队、城市与亲人各有要保住的东西。第二次刺杀逼近时，你可以继续保护眼前的人，也可以亲自走进宫门，使这个时代不再沿原来的路崩塌。'
  ],
  tracks: [
    {
      key: 'livelihood',
      name: '民生',
      desc: '当地居民的食物、住处、生产与医疗。',
      start: 5,
      min: 0,
      max: 10,
      labels: [
        '断炊',
        '困顿',
        '维持',
        '安稳',
        '充裕'
      ]
    },
    {
      key: 'trust',
      name: '邻里互信',
      desc: '不同族属与政治立场的人能否共同生活。',
      start: 3,
      min: 0,
      max: 10,
      labels: [
        '仇视',
        '戒备',
        '试探',
        '相助',
        '共担'
      ]
    },
    {
      key: 'coercion',
      name: '军政强制',
      desc: '军队与地方权力任意征用、扣人与逐户的程度，越低越好。',
      start: 5,
      min: 0,
      max: 10,
      labels: [
        '宽缓',
        '有限',
        '频繁',
        '严厉',
        '窒息'
      ]
    },
    {
      key: 'compact',
      name: '共治根基',
      desc: '地方、守军与居民共同承担和约束权力的能力。',
      start: 2,
      min: 0,
      max: 10,
      labels: [
        '各自为政',
        '联络',
        '会商',
        '共守',
        '自治有序'
      ]
    }
  ],
  reputations: [
    {
      key: 'court',
      name: '新皇朝廷',
      desc: '贾埃雷尔与公开官署对你的信任。',
      start: 0
    },
    {
      key: 'legion',
      name: '帝国军团',
      desc: '士兵与军官对你承担共同职责的看法。',
      start: 0
    },
    {
      key: 'cities',
      name: '地方领袖',
      desc: '各城代表与地方执政者对你的态度。',
      start: 0
    },
    {
      key: 'commons',
      name: '居民',
      desc: '工人、住户与家属对你的信任。',
      start: 0
    },
    {
      key: 'guilds',
      name: '商旅行会',
      desc: '船主、车夫、商人与路务网络对你的评价。',
      start: 0
    },
    {
      key: 'west',
      name: '西方继承者',
      desc: '西方皇族使者与愿意西行者对你的看法。',
      start: 0
    }
  ],
  origins: [
    {
      id: 'gate',
      name: '宫门值守者',
      region: '天楼旭日殿外门',
      nationName: '凤凰帝国东部',
      blurb: '你曾相信只要守住门，门内的人就能维持秩序。皇帝死后，两道相反的命令同时来到你手中。',
      tags: [
        '宫门',
        '军令',
        '继承'
      ],
      startScene: 'p_gate_01',
      start: {
        rep: {
          court: 1,
          legion: 1
        },
        world: {},
        flags: [],
        items: {
          healing_potion: 2,
          bandage: 2
        },
        gold: 60
      }
    },
    {
      id: 'court',
      name: '巨港城调解人',
      region: '巨港城公共会厅',
      nationName: '凤凰帝国东部',
      blurb: '你帮街坊处理租约、工钱与家庭争执，新皇的使者突然要求你把这些麻烦带进朝廷。',
      tags: [
        '城市',
        '协商',
        '地方'
      ],
      startScene: 'p_court_01',
      start: {
        rep: {
          cities: 1,
          commons: 1
        },
        world: {},
        flags: [],
        items: {
          healing_potion: 2,
          bandage: 2
        },
        gold: 60
      }
    },
    {
      id: 'river',
      name: '沿河船户',
      region: '烟州河港',
      nationName: '凤凰帝国东部',
      blurb: '你的船装过军粮，也载过反对征粮的人。皇帝死后，沿河的人正在重新争夺允许谁通过的权力。',
      tags: [
        '河运',
        '亲邻',
        '去留'
      ],
      startScene: 'p_river_01',
      start: {
        rep: {
          guilds: 1,
          commons: 1
        },
        world: {},
        flags: [],
        items: {
          healing_potion: 2,
          bandage: 2
        },
        gold: 60
      }
    }
  ],
  factions: [
    {
      id: 'reform',
      name: '改革朝廷',
      motto: '让诺言成为能够约束发令人的规矩。',
      blurb: '你相信改革仍可从朝廷内部成立，要求权力履行自己的承诺。',
      tags: [
        '改革朝廷'
      ],
      start: {
        rep: {
          court: 1
        },
        world: {
          compact: 1
        },
        flags: []
      }
    },
    {
      id: 'cities',
      name: '地方共治派',
      motto: '地方应当决定守门人和城中的日子。',
      blurb: '你支持城市拥有实际决定权，也需要面对地方自身可能发生的夺权。',
      tags: [
        '地方共治派'
      ],
      start: {
        rep: {
          cities: 1
        },
        world: {
          coercion: -1
        },
        flags: []
      }
    },
    {
      id: 'neighbors',
      name: '道路与邻人',
      motto: '人能留下，也能带着家人离开。',
      blurb: '你先保护共同生活与去留选择，让彼此依赖的人拥有实际通路。',
      tags: [
        '道路与邻人'
      ],
      start: {
        rep: {
          commons: 1
        },
        world: {
          trust: 1
        },
        flags: []
      }
    }
  ],
  premades: [
    {
      id: 'tarim',
      name: '塔林',
      gender: 'm',
      race: 'human',
      subrace: 'bulwari',
      cls: 'fighter',
      subclass: 'fighter_company',
      background: 'soldier',
      abil: {
        str: 15,
        dex: 13,
        con: 14,
        int: 9,
        wis: 11,
        cha: 13
      },
      profs: [
        'athletics',
        'perception'
      ],
      portrait: 'gen_human_knight_m',
      blurb: '守过天楼宫门的老兵，知道忠诚必须回答它保护了谁。',
      bio: '你从小在军营长大，习惯把命令看作能让人活下去的秩序。一次搜查却使你看见相同制服怎样被用来夺走住户的家。贾赫遇刺以后，你仍愿意守门，只是开始追问门究竟为谁开。',
      tags: [
        '本作虚构'
      ],
      origins: [
        'gate'
      ]
    },
    {
      id: 'elenai',
      name: '艾莱奈',
      gender: 'f',
      race: 'elf',
      subrace: 'sun_elf',
      cls: 'wizard',
      subclass: 'wizard_council',
      background: 'scholar',
      abil: {
        str: 8,
        dex: 16,
        con: 13,
        int: 15,
        wis: 12,
        cha: 11
      },
      profs: [
        'arcana',
        'investigation'
      ],
      portrait: 'sun_elf_court_mage_f',
      blurb: '在宫门修理防护法阵的学者，愿让法术保护可自由离开的人。',
      bio: '你学过用于守护宫廷的法术，也见过它被拿来封住普通人的退路。父亲曾为远征骄傲，你却在天楼找到真正想留下的邻居。帝国开始更换主人时，你希望自己的知识不再只服务于最难进入的那一间屋。',
      tags: [
        '本作虚构'
      ],
      origins: [
        'gate'
      ]
    },
    {
      id: 'pravi',
      name: '普拉维',
      gender: 'f',
      race: 'harimari',
      subrace: 'royal_harimari',
      cls: 'wizard',
      subclass: 'wizard_council',
      background: 'scholar',
      abil: {
        str: 10,
        dex: 14,
        con: 13,
        int: 15,
        wis: 12,
        cha: 11
      },
      profs: [
        'history',
        'insight'
      ],
      portrait: 'harimari_theologian_f',
      blurb: '熟悉家族旧规的虎人调解者，开始要求规则先看见真正受影响的人。',
      bio: '你受过严谨的家学，能够解释很多为什么必须如此的说法。第一次替无地住户听诉时，你发现这些解释没有回答人们明天住在哪里。新皇愿意接见地方代表，你决定将那些不够体面的难题一起带进门。',
      tags: [
        '本作虚构'
      ],
      origins: [
        'court'
      ]
    },
    {
      id: 'samini',
      name: '莎米妮',
      gender: 'f',
      race: 'human',
      subrace: 'raheni',
      cls: 'bard',
      subclass: 'bard_troubadour',
      background: 'artisan',
      abil: {
        str: 8,
        dex: 14,
        con: 14,
        int: 11,
        wis: 13,
        cha: 15
      },
      profs: [
        'performance',
        'persuasion'
      ],
      portrait: 'gen_human_rogue_f',
      blurb: '把工人与住户的经历讲清楚的歌者，不让动听的话代替未付的工钱。',
      bio: '你在公共会厅帮忙传话，也替工坊写过招工说明。人们愿意听你的声音，你因而更知道一句漂亮承诺怎样使听者暂时忘记追问。前往新朝之前，你答应邻人带回能实际执行的回答。',
      tags: [
        '本作虚构'
      ],
      origins: [
        'court'
      ]
    },
    {
      id: 'xuyan',
      name: '许砚',
      gender: 'm',
      race: 'human',
      subrace: 'yan',
      cls: 'ranger',
      subclass: 'ranger_falah',
      background: 'sailor',
      abil: {
        str: 12,
        dex: 16,
        con: 14,
        int: 9,
        wis: 14,
        cha: 10
      },
      profs: [
        'survival',
        'perception'
      ],
      portrait: 'gen_human_rogue_m',
      blurb: '熟悉河流与堤岸的船户，愿让船载着人到达他们自己选择的岸。',
      bio: '你继承一条不大的船，认得许多路标，也记得谁家曾经帮助过遇险的乘客。城与城争执时，河水不会替任何人停下，你便学会先把人拉上来再问旗号。皇帝死去以后，你想守住的首先是这种顺序。',
      tags: [
        '本作虚构'
      ],
      origins: [
        'river'
      ]
    },
    {
      id: 'renya',
      name: '任雅',
      gender: 'f',
      race: 'human',
      subrace: 'yan',
      cls: 'monk',
      subclass: 'monk_xia',
      background: 'sailor',
      abil: {
        str: 12,
        dex: 16,
        con: 13,
        int: 9,
        wis: 15,
        cha: 10
      },
      profs: [
        'acrobatics',
        'athletics'
      ],
      portrait: 'gen_human_knight_f',
      blurb: '在甲板与河岸练成身手的船工，习惯用行动给惊慌的人留一处稳地。',
      bio: '你在一位行脚师父身边学过呼吸与步法，后来回到家中帮助运货。你不愿把师门名义变成别人必须服从的理由，宁可先展示怎样稳住一条将翻的船。当新的军官试图用家属担保航运时，你第一次准备离开熟悉的河埠去问个明白。',
      tags: [
        '本作虚构'
      ],
      origins: [
        'river'
      ]
    }
  ],
  companions: {
    seran: {
      id: 'seran',
      name: '瑟兰',
      gender: 'm',
      race: 'elf',
      subrace: 'sun_elf',
      cls: 'fighter',
      subclass: 'fighter_company',
      abil: {
        str: 15,
        dex: 14,
        con: 13,
        int: 10,
        wis: 8,
        cha: 15
      },
      profs: [
        'athletics',
        'intimidation',
        'perception'
      ],
      equip: {
        weapon: 'longsword',
        armor: 'chain_mail',
        offhand: 'shield',
        trinket: null
      },
      portrait: 'sun_elf_commandant',
      blurb: '愿意面对自己曾执行的旧军令，也相信新皇能接受真正约束的军官。'
    },
    vani: {
      id: 'vani',
      name: '瓦妮',
      gender: 'f',
      race: 'harimari',
      subrace: 'royal_harimari',
      cls: 'wizard',
      subclass: 'wizard_council',
      abil: {
        str: 10,
        dex: 14,
        con: 13,
        int: 15,
        wis: 12,
        cha: 11
      },
      profs: [
        'history',
        'investigation',
        'arcana'
      ],
      equip: {
        weapon: 'quarterstaff',
        armor: null,
        offhand: null,
        trinket: null
      },
      portrait: 'harimari_theologian_f',
      blurb: '坚持当事人先说明自己的意愿，不让家族与统治者替所有人开口的法学者。'
    },
    zhulin: {
      id: 'zhulin',
      name: '朱林',
      gender: 'm',
      race: 'human',
      subrace: 'yan',
      cls: 'ranger',
      subclass: 'ranger_falah',
      abil: {
        str: 12,
        dex: 16,
        con: 14,
        int: 9,
        wis: 14,
        cha: 10
      },
      profs: [
        'survival',
        'athletics',
        'perception'
      ],
      equip: {
        weapon: 'longbow',
        armor: 'leather',
        offhand: null,
        trinket: null
      },
      portrait: 'gen_human_rogue_m',
      blurb: '反对旧征服，也不肯用逐走邻人作为新自由证明的工头。'
    },
    maira: {
      id: 'maira',
      name: '迈拉',
      gender: 'f',
      race: 'elf',
      subrace: 'sun_elf',
      cls: 'bard',
      subclass: 'bard_troubadour',
      abil: {
        str: 8,
        dex: 16,
        con: 13,
        int: 12,
        wis: 10,
        cha: 16
      },
      profs: [
        'persuasion',
        'performance',
        'insight'
      ],
      equip: {
        weapon: 'rapier',
        armor: 'leather',
        offhand: null,
        trinket: null
      },
      portrait: 'sun_elf_artist_f',
      blurb: '往返东西两地的传令者，希望亲人不用变成人质才能支持彼此的选择。'
    }
  },
  quests: {
    q_main: {
      title: '余日',
      desc: '经历两次遇刺之间的改革与随后争权，决定自己的道路。',
      stages: [
        '处理第一次死讯中的出身事件。',
        '参加巨港城改革与听诉。',
        '建立跨城责任并追查私人宿卫。',
        '在第二次死讯后保护居民与道路。',
        '参加1140地方交接。',
        '决定留下、西行、护路或任职。'
      ],
      doneText: '你完成了自己的选择，亲手保护的人与权利将继续影响后来的日子。'
    },
    q_city: {
      title: '谁能开口',
      desc: '使新皇的接纳成为居民可以实际使用的权利。',
      stages: [
        '在会厅让当事人发言。',
        '处理工钱、居留与旧征粮。',
        '推动公开守卫与共同监督。'
      ],
      doneText: '公共会谈开始有了真正负责执行的人。'
    },
    q_compact: {
      title: '不依靠一张椅子',
      desc: '建立能够承担地方、粮仓与道路的共同关系。',
      stages: [
        '听取不同城市的具体条件。',
        '决定是否支持共同授权。',
        '在危机中保护能够接手的人。'
      ],
      doneText: '共同责任已经由具体的人接住。'
    },
    q_seran: {
      title: '照令做过的事',
      desc: '帮助瑟兰面对旧军令造成的损失。',
      stages: [
        '邀请他面对旧征粮问询。',
        '保护证人与公开陈述。',
        '拒绝用歉收掩盖真实责任。'
      ],
      doneText: '瑟兰承担了自己做过的事，村人得到不以改口为条件的补偿。'
    },
    q_vani: {
      title: '缇娜的染坊',
      desc: '保障缇娜自己决定经营、婚姻与住处。',
      stages: [
        '听取瓦妮与妹妹的情况。',
        '阻止先夺产再听诉。',
        '拒绝以家族看管换取归还财产。'
      ],
      doneText: '缇娜保住染坊，也能自己决定怎样生活。'
    },
    q_zhulin: {
      title: '邻人的门',
      desc: '不让自治变成集体驱逐的借口。',
      stages: [
        '与朱林认识工区的居民。',
        '保护混居街免于袭击。',
        '拒绝以临时迁出交换安静。'
      ],
      doneText: '街坊共同守住现有住户，不再用逐人证明自己的自由。'
    },
    q_maira: {
      title: '两封家书',
      desc: '让传令者与亲人自行选择去留。',
      stages: [
        '认识迈拉的两地亲属。',
        '分开军籍与家属居留。',
        '拒绝将伴侣扣作服役担保。'
      ],
      doneText: '迈拉与亲人能自己商量去留，不必拿自由抵在军令之下。'
    },
    q_rewrite: {
      title: '共治之日',
      desc: '在行刺前击败瓦拉丹并约束皇权与地方武力。',
      stages: [
        '集齐城军、代表与内廊准备。',
        '进入会见室亲自制止统领。',
        '落实皇帝与地方共同承担的安排。'
      ],
      doneText: '你亲手改变了1137年的刺杀与东部崩塌。'
    }
  },
  chapters: [
    {
      title: '宫门值守者',
      note: '章节进入补齐该时点的历史状态与等级，具体人物选择仍由玩家继续。',
      scene: 'p_gate_01',
      effects: [
        'level 1',
        'gold +150',
        'flag jaher_dead'
      ]
    },
    {
      title: '巨港城调解人',
      note: '章节进入补齐该时点的历史状态与等级，具体人物选择仍由玩家继续。',
      scene: 'p_court_01',
      effects: [
        'level 1',
        'gold +150',
        'flag jaher_dead'
      ]
    },
    {
      title: '沿河船户',
      note: '章节进入补齐该时点的历史状态与等级，具体人物选择仍由玩家继续。',
      scene: 'p_river_01',
      effects: [
        'level 1',
        'gold +150',
        'flag jaher_dead'
      ]
    },
    {
      title: '第一幕 · 谁能开口',
      note: '章节进入补齐该时点的历史状态与等级，具体人物选择仍由玩家继续。',
      scene: 'a1_01',
      effects: [
        'level 2',
        'gold +150',
        'flag jaher_dead'
      ]
    },
    {
      title: '第二幕 · 宫门之内',
      note: '章节进入补齐该时点的历史状态与等级，具体人物选择仍由玩家继续。',
      scene: 'a2_01',
      effects: [
        'level 4',
        'gold +150',
        'flag jaher_dead',
        {
          if: '!party.seran && !flag.seran_left',
          then: [
            'companion +seran'
          ]
        },
        {
          if: '!party.vani && !flag.vani_left',
          then: [
            'companion +vani'
          ]
        },
        {
          if: '!party.zhulin && !flag.zhulin_left',
          then: [
            'companion +zhulin'
          ]
        }
      ]
    },
    {
      title: '第三幕 · 没有同一个声音',
      note: '章节进入补齐该时点的历史状态与等级，具体人物选择仍由玩家继续。',
      scene: 'a3_01',
      effects: [
        'level 6',
        'gold +150',
        'flag jaher_dead',
        'flag jaerel_dead',
        {
          if: '!party.seran && !flag.seran_left',
          then: [
            'companion +seran'
          ]
        },
        {
          if: '!party.vani && !flag.vani_left',
          then: [
            'companion +vani'
          ]
        },
        {
          if: '!party.zhulin && !flag.zhulin_left',
          then: [
            'companion +zhulin'
          ]
        },
        {
          if: '!party.maira && !flag.maira_left',
          then: [
            'companion +maira'
          ]
        }
      ]
    },
    {
      title: '终章 · 余下的日子',
      note: '章节进入补齐该时点的历史状态与等级，具体人物选择仍由玩家继续。',
      scene: 'f_01',
      effects: [
        'level 8',
        'gold +150',
        'flag jaher_dead',
        'flag jaerel_dead',
        {
          if: '!party.seran && !flag.seran_left',
          then: [
            'companion +seran'
          ]
        },
        {
          if: '!party.vani && !flag.vani_left',
          then: [
            'companion +vani'
          ]
        },
        {
          if: '!party.zhulin && !flag.zhulin_left',
          then: [
            'companion +zhulin'
          ]
        },
        {
          if: '!party.maira && !flag.maira_left',
          then: [
            'companion +maira'
          ]
        }
      ]
    },
    {
      title: '凡人改写 · 共治之日',
      note: '章节进入补齐该时点的历史状态与等级，具体人物选择仍由玩家继续。',
      scene: 'rw_01',
      effects: [
        'level 5',
        'gold +150',
        'flag jaher_dead',
        'flag city_watch',
        'flag local_mandate',
        'flag inner_route',
        'flag sayi_family_safe',
        'flag rw_early',
        {
          if: '!party.seran && !flag.seran_left',
          then: [
            'companion +seran'
          ]
        },
        {
          if: '!party.vani && !flag.vani_left',
          then: [
            'companion +vani'
          ]
        },
        {
          if: '!party.zhulin && !flag.zhulin_left',
          then: [
            'companion +zhulin'
          ]
        },
        {
          if: '!party.maira && !flag.maira_left',
          then: [
            'companion +maira'
          ]
        }
      ]
    },
    {
      title: '神的改写 · 余日长明',
      note: '仍需启用神格。新皇未死时进入1131早期神线，已有死亡记录时保留事实并进入1140晚期复生线。',
      scene: 'gd_01',
      effects: [
        'unflag gd_from_a1',
        'unflag gd_from_a2',
        'unflag gd_from_a3',
        'unflag gd_from_f',
        'level 5',
        'gold +150',
        'flag jaher_dead',
        {
          if: '!party.seran && !flag.seran_left',
          then: [
            'companion +seran'
          ]
        },
        {
          if: '!party.vani && !flag.vani_left',
          then: [
            'companion +vani'
          ]
        },
        {
          if: '!party.zhulin && !flag.zhulin_left',
          then: [
            'companion +zhulin'
          ]
        },
        {
          if: 'flag.jaerel_dead && !party.maira && !flag.maira_left',
          then: [
            'companion +maira'
          ]
        },
        {
          if: 'flag.jaerel_dead',
          then: [
            'flag gd_from_f'
          ],
          else: [
            'flag gd_from_a1'
          ]
        }
      ]
    }
  ],
  endings: {
    home: {
      title: '留下的人',
      subtitle: '在帝国东部崩塌后守住共同生活',
      text: [
        '你留在巨港城，将最早的共同客舍扩成能接待失去住处者的地方。精灵木匠与本地工人一起修门，来者说明自己需要什么，不必先把整个家族的历史交出来受审。',
        '帝国东部已经散开，地方权力仍会提出新的要求。你与居民共同保留听诉、值守与接应，知道一扇能开门的屋要靠很多人轮流承担，不能只靠你的名声。',
        '清晨有人来问旧邻居是否还住在这里，你带他沿着修好的街道过去，敲门以前先说明自己是谁。'
      ],
      art: 'ev_anb_global_trade'
    },
    road: {
      title: '道路无冠',
      subtitle: '让往来不只依靠同一面军旗',
      text: [
        '你沿黄金大道与相连河网继续工作，把修桥、救援与护路拆成各地能够承担的责任。沿途仍有新的国号，货物也仍会被征税，但永久独占整条路的要求不再容易被当成唯一办法。',
        '车夫与船工知道怎样联系下一处可信的人，失去军籍的士兵能够在维护与护卫中重新谋生。你们没有恢复旧帝国全部威势，却让许多人不必因它崩塌便失去自己的生计。',
        '下一段桥面要换木板，工人招手叫你来搭把手，你放下行李，与他们一同抬起梁木。'
      ],
      art: 'ev_anb_global_trade'
    },
    west: {
      title: '西行的承诺',
      subtitle: '将东洲的教训带入仍有力量的新朝',
      text: [
        '你带着愿意同行的人前往西方，进入杰西丝统治下仍有力量的凤凰政权。新职位给你工具与资源，也让你必须面对自己参与的命令将走进谁的家门。',
        '东洲的十年没有被整理成只赞颂帝国的故事，你说明贾埃雷尔愿意接纳的努力，也说明私人武装与无法约束的权力怎样毁掉它。家属安置与退伍安排成为你任内不能轻易省掉的一部分。',
        '第一份要求加快征用的公文送来时，你先叫来实际执行的人，请他把将要经过的村庄讲清楚。'
      ],
      art: 'ev_anb_global_trade'
    },
    council: {
      title: '一城之责',
      subtitle: '接受权力，也接受居民的追问',
      text: [
        '你接下地方会厅的职务，开始处理那些过去能够向别人提出、如今必须由自己回答的问题。粮仓、修桥与守卫都有人等着决定，你不能再只以旁观者的清醒要求所有人同时满意。',
        '居民保留追问与替换负责人的办法，议事时也会有人指出你的判断有误。你让这种不舒服留在屋里，因为自己见过一个权力只肯听颂词时，门外会发生什么。',
        '一名年轻工匠带着受伤的同伴来问补偿，守门人让他们直接进来，你放下手里的事，先听清事故在哪里发生。'
      ],
      art: 'ev_anb_global_trade'
    },
    mortal: {
      title: '共治之日',
      subtitle: '你让那扇宫门没有关上',
      text: [
        '1137年12月21日，贾埃雷尔没有死在原本的行刺中。你在宫门内亲手击败瓦拉丹，拆掉私人军权的控制，并使皇帝与地方共同接受新的权力边界，原本接踵而来的东部全面崩塌没有发生。',
        '十年后，许多城市已经更换过负责道路、粮仓与守卫的人，有些人在公开问询中失去职位，也有人因做得可靠继续被推举。精灵与本地居民仍会争论，却能要求同一套权力说明为何要进入自己的家。',
        '三十年后，人们讲起那一夜，会讲城军为何没有被调走，代表为何没有离城，内廊又是怎样打开的，最后才讲你如何夺下统领的长枪。每一项准备都有人实际承担，胜利因此能被后来者学会。',
        '贾埃雷尔活过原本的死亡，仍会有犯错与衰老的日子。你改变的世界不靠他永远正确，更不靠他永远不死。屋里的椅子能够换人，门外的人仍有权要求回答。'
      ],
      art: 'ev_anb_global_trade'
    },
    divine: {
      title: '余日长明',
      subtitle: '让生活不再押在一位君主的呼吸上',
      text: [
        '你亲自解除借继承、谋杀与自治之名夺权的武装，使城市与居民能够决定自己的归属。贾埃雷尔在世，旧帝国却没有原样恢复，他与地方掌权者都受实际的共同责任约束，任何一方都不能再用强征与集体逐人夺走他人的生活。',
        {
          if: '!flag.jaerel_dead && flag.gd_from_a1',
          text: '你在1131年拆掉私人宿卫的控制与强制，后来原本会形成的内廊谋杀没有成形。贾埃雷尔活着参与共同安排，不必死一次才认识到，保护自己的力量也必须保护拒绝他的居民。你保住尚未失去的生命，也让新皇有足够时间学习怎样交出权力。'
        },
        {
          if: '!flag.jaerel_dead && !flag.gd_from_a1',
          text: '你在1137年的行刺发生以前解除私人武力，已经布置的伏手被直接制止，贾埃雷尔安全离开危险的会见安排。谋杀没有得逞，东部也没有因第二次失去皇帝而全面崩塌。新皇活着面对共同治理，获救不再成为恢复无限权力的借口。'
        },
        {
          if: 'flag.jaerel_dead && flag.jaerel_restored',
          text: '贾埃雷尔曾在1137年12月21日遇刺，你在后来介入的今日明确使他复生。死亡、悲痛与争权仍被所有人记得，受害者有权讲述自己经历过什么，你没有要求他们用失忆换取亲人重新活着。复生后的他承担新的责任，不能把自己不在时居民取得的权力重新收回。'
        },
        '十年、三十年以后，城市能够更换自己的负责者，道路由相连的地方共同维护，退伍者与留居者也能继续保有家。人们会争论新的问题，但不能再靠抬起一支私兵便让整个街区闭口。',
        '很多年后，一个孩子在会厅问为什么皇帝也要回答普通人的问题，老人把当年的事讲给他听。他先记住的，是那天所有武器真的停下，人们真的回到自己能够选择的生活里。'
      ],
      art: 'load_10',
      divine: true
    }
  },
  endingScenes: {
    home: 'end_home',
    road: 'end_road',
    west: 'end_west',
    council: 'end_council',
    mortal: 'rw_end',
    divine: 'gd_end'
  },
  epilogues: [
    {
      if: 'flag.canon_done && flag.jaerel_dead && !flag.rw_won && !flag.gd_won && flag.ending_home',
      title: '十年后的住户街',
      text: [
        '十年后，最早来求住处的孩子已经开始修屋。地方的旗号换过，客舍仍接待愿意共同守规矩的住户，不要求他们先替整个族群受审。'
      ]
    },
    {
      if: 'flag.canon_done && flag.jaerel_dead && !flag.rw_won && !flag.gd_won && flag.ending_road',
      title: '二十年后的路',
      text: [
        '二十年后，不同城市之间仍有税与争执，路务却能找到明确的负责者。你建立的联络让落水者与断桥前的车夫不必先问自己是否属于同一个王朝。'
      ]
    },
    {
      if: 'flag.canon_done && flag.jaerel_dead && !flag.rw_won && !flag.gd_won && flag.ending_west',
      title: '西方官署里的旧事',
      text: [
        '你在西方任职以后，将东洲的失败写进实际用兵与安置的讨论。新的皇权仍会要求扩张，你留下的条件不能保证永远不被挑战，却使参与命令的人必须回答家属与退伍者的问题。'
      ]
    },
    {
      if: 'flag.canon_done && flag.jaerel_dead && !flag.rw_won && !flag.gd_won && flag.ending_council',
      title: '能够撤换的椅子',
      text: [
        '后来有一次会谈否决了你的安排，你接受重议，也让负责者更换成为可以实际发生的事。城市没有因此失去所有秩序，年轻住户看见一把椅子换人以后，门仍可以打开。'
      ]
    },
    {
      if: 'flag.rw_won',
      title: '十年后的新皇',
      text: [
        '贾埃雷尔活过了原本的刺杀，继续面对地方拒绝他的某些安排。共同机构已经能够独立处理粮仓、道路与住户争议，他不用走进每一个院子，诺言才会有效。'
      ]
    },
    {
      if: 'flag.rw_won',
      title: '三十年后的城市',
      text: [
        '三十年后，不同城市更换过代表与守卫负责人。有人离职，有人被质问，也有人继续得到信任。权力变化不再必须从一场暗杀与一次仓促撤军开始。'
      ]
    },
    {
      if: 'flag.rw_won',
      title: '没有发生的崩塌',
      text: [
        '东部没有在1137年第二次失去皇帝后全面散入同样的争权。共同关系仍有松紧与变化，地方可以重新谈判，留居精灵与本地居民的生活却不再被一次宫门谋杀一并推翻。'
      ]
    },
    {
      if: 'flag.rw_won',
      title: '后来怎样讲那一夜',
      text: [
        '人们讲起你，既讲最后如何夺枪，也讲城军、代表与萨依为何愿意承担准备。后来者能从中学会共同组织与亲自行动，胜利没有被写成只有偶然好运才会发生的传说。'
      ]
    },
    {
      if: 'flag.gd_won',
      title: '十年后的公开会厅',
      text: [
        '十年后，皇帝与地方领袖都要回答居民提出的具体问题。你完整解除的强制没有借新名义回来，愿意合作的人能够在真实安全中讨论税、路与职责。'
      ]
    },
    {
      if: 'flag.gd_won',
      title: '三十年后的桥',
      text: [
        '三十年后，桥由相连城市维护，工人能停下危险施工，也能向共同机构追问欠薪。你一次出手恢复的道路继续被使用，不需要你的神性每天重新证明。'
      ]
    },
    {
      if: 'flag.gd_won',
      title: '能够留居的后来者',
      text: [
        '新的孩子在混居街长大，有人选择远行，有人留下照看亲人。旧征服与刺杀仍在历史里，他们可以听见不同讲述，却不必用赶走邻人证明自己属于哪个故事。'
      ]
    },
    {
      if: 'flag.gd_won',
      title: '胜利没有被收回',
      text: [
        '许多年后，有人问若你不再具有神性，已经赢得的一切是否会失效。公开会厅照常开门，复原的道路与住处仍在，居民用自己的生活回答：做成的事已经属于他们。'
      ]
    },
    {
      if: 'flag.gd_won && flag.gd_from_a1 && !flag.jaerel_dead',
      title: '1131年尚未失去的人',
      text: [
        '私人谋杀网络在完全布成以前就被你拆掉，贾埃雷尔活着走过本来危险的1137。人们记得你在1131年提前解除的强制，也记得改革终于不必等另一次死亡才往前走。'
      ]
    },
    {
      if: 'flag.gd_won && !flag.gd_from_a1 && !flag.jaerel_dead',
      title: '没有响起的弩声',
      text: [
        '你在行刺发生前解除伏手，新皇没有被谋杀。等待在外廊的人没有再一次收到父子相隔十年的死讯，而是看见掌权者活着承认自己必须受到约束。'
      ]
    },
    {
      if: 'flag.gd_won && flag.jaerel_dead && flag.jaerel_restored',
      title: '今日重新回来的生命',
      text: [
        '家属记得贾埃雷尔确曾死去，也记得你介入的今日使他复生。哀悼没有被说成误会，死后各自承担的选择仍有效，新皇先听完幸存者的经历，才参与新的日子。'
      ]
    },
    {
      if: 'flag.gd_won && is.immortal',
      title: '长久以后再来',
      text: [
        '很多年后你重回会厅，最初获救的孩子已经有了孙辈。你的面容或许未改，屋里的负责者却换了许多人，那些能够被普通人使用的权利仍在继续运作。'
      ]
    },
    {
      if: 'flag.p_gate_god',
      title: '木楼下的家',
      text: [
        '那次火灾中被完整救出的一家人继续在街上生活，没有被谣言再次赶出旧木楼。孩子长大后还记得，那夜邻人一起扶住了梯子。'
      ]
    },
    {
      if: 'flag.p_court_god',
      title: '水闸旁的学徒',
      text: [
        '学徒活过水闸的险境，后来教新人如何检查绳轮。他知道是谁停住水流，也知道日常检修与允许工人说危险同样需要有人坚持。'
      ]
    },
    {
      if: 'flag.p_river_god',
      title: '重新系紧的船',
      text: [
        '老人和女孩继续使用被你托回的小舟，断绳的事没有将他们永远赶出河港。后来系绳时，邻居会先伸手帮忙，而不只站在岸上看。'
      ]
    },
    {
      if: 'flag.f_god_homes',
      title: '整条街重新亮灯',
      text: [
        '由你完整归还的住处一直属于原来的居民，逐户者的武器没有换一面旗就再次夺门。入夜后整条街都有灯，人们能在自己的家里安排明天。'
      ]
    },
    {
      if: 'flag.council_limits',
      title: '权力有到期的时候',
      text: [
        '你坚持的复议与撤换安排后来真正被使用。执政者若想延长紧急权力，必须面对共同会厅，不能仅以自己宣布仍然紧急便继续发令。'
      ]
    },
    {
      if: 'flag.local_rights',
      title: '地方也要回答',
      text: [
        '地方掌权者公开承认保护现有住户的责任，后来再有人提议集体逐人，居民能够提出已经共同承担的义务，要求掌权者首先回答。'
      ]
    },
    {
      if: 'flag.neighbors_guarded',
      title: '共同守过的一条街',
      text: [
        '邻里曾共同值守的经验留下来，遇到新的恐惧时，人们先去找愿意一起听清事实的邻居。旧仇没有消失，新的家却不必每次都为它被拆掉。'
      ]
    },
    {
      if: 'flag.departure_choice',
      title: '不再同时处理的两个名字',
      text: [
        '军籍与家属居留被分开之后，一些人退伍留居，一些人自愿西行。亲属不必因一个人的军令就全部交出自己的住处，去留能够重新被讨论。'
      ]
    },
    {
      if: 'flag.handover_done',
      title: '你不在时的门',
      text: [
        '你最后交接的事务有了接手的人，后来来求助者不必等你回来。每次普通的领粮、申诉与修屋，都继续使用你们先前建立的关系。'
      ]
    },
    {
      if: 'flag.canon_done && flag.deputy_caught && !flag.rw_won && !flag.gd_won',
      title: '粮营的问询',
      text: [
        '被拘回的副官必须听完每一户的指认。村人追回了被他藏起的余粮，后来的卫队招募也要核问服役者是否参与过扣押，不再用一句奉命行事让全部责任落到无名士兵身上。'
      ]
    },
    {
      if: 'flag.canon_done && flag.deputy_barred && !flag.deputy_caught && !flag.rw_won && !flag.gd_won',
      title: '不能再用的军职',
      text: [
        '副官没有被拘回，撤职与禁用征发权的决定却传到了各村。他曾想投靠的新卫队拒绝收留，粮营家属后来遇见持旧令来索粮的人，能够请共同守卫直接逐走。尚未清偿的损失留在听诉中，失去的军权没有被悄悄还给他。'
      ]
    },
    {
      if: 'flag.canon_done && flag.jaerel_dead && !flag.rw_won && !flag.gd_won && flag.honsai_news',
      title: '远地消息继续传来',
      text: [
        '勒芒卡死后的争权还会带来新的消息与商旅变化，巨港城保留了接应与核实的办法，没有让每一则尚未确认的传闻都成为派兵夺粮的理由。'
      ]
    },
    {
      if: 'flag.canon_done && flag.jaerel_dead && !flag.rw_won && !flag.gd_won && flag.ending_west && flag.west_terms',
      title: '带进任职的条件',
      text: [
        '你西行前核清的家属与服役条件仍能被提出。使者的许诺不只留在一场告别里，后来愿意与你同行的人知道怎样为自己的生活追问实际责任。'
      ]
    },
    {
      if: 'party.seran && flag.seran_answered',
      title: '瑟兰的后来',
      text: [
        '瑟兰继续教士兵先问命令将伤害谁，也保留面对旧征粮受害者的责任。他没有把一次公开承认当成已经获得所有人的原谅。'
      ]
    },
    {
      if: 'flag.seran_left',
      title: '瑟兰留下的地方',
      text: [
        '瑟兰在那次具体的决定后留在需要继续保护的人身边。后来你们各自生活，新的胜利没有假装当时的分歧与离别从未发生。'
      ]
    },
    {
      if: 'party.vani && flag.vani_sister_free',
      title: '瓦妮与染坊',
      text: [
        '缇娜继续自己经营染坊，瓦妮将当事人先发言的办法带到更多地方。姐妹仍会争论，却不必再由家族看管来定义彼此的安全。'
      ]
    },
    {
      if: 'flag.vani_left',
      title: '瓦妮留下的地方',
      text: [
        '瓦妮在那次具体的决定后留在需要继续保护的人身边。后来你们各自生活，新的胜利没有假装当时的分歧与离别从未发生。'
      ]
    },
    {
      if: 'party.zhulin && flag.zhulin_neighborhood',
      title: '朱林守过的门',
      text: [
        '朱林回到工区，教新学徒修桥也教他们面对邻居。对旧征服的记忆留着，任何人都不能再轻易用它要求一整条街先失去家。'
      ]
    },
    {
      if: 'flag.zhulin_left',
      title: '朱林留下的地方',
      text: [
        '朱林在那次具体的决定后留在需要继续保护的人身边。后来你们各自生活，新的胜利没有假装当时的分歧与离别从未发生。'
      ]
    },
    {
      if: 'party.maira && flag.maira_choice',
      title: '迈拉的两封家书',
      text: [
        '迈拉继续给两地亲人写信，去留由她与他们自己商量。她可以走很远，也可以回来，亲人的自由不再是另一份军令的担保。'
      ]
    },
    {
      if: 'flag.maira_left',
      title: '迈拉留下的地方',
      text: [
        '迈拉在那次具体的决定后留在需要继续保护的人身边。后来你们各自生活，新的胜利没有假装当时的分歧与离别从未发生。'
      ]
    },
    {
      if: 'flag.rw_won && flag.rw_disarm',
      title: '柱前的夺枪',
      text: [
        '人们记得你贴近长枪，把统领的武器夺到自己手里。城军随后接住兵器，胜利有看得见的动作，也有之后能够接手的责任。'
      ]
    },
    {
      if: 'flag.rw_won && flag.rw_engine',
      title: '屏风倒下的时候',
      text: [
        '暗弩主索被你亲手切断，统领失去安排好的退路。后来检修内廊的人会讲起这次胜利，提醒同伴看清真正的危险怎样藏在普通设施里。'
      ]
    },
    {
      if: 'flag.rw_won && flag.rw_command',
      title: '被拒绝的私令',
      text: [
        '持盾者当众拒绝私人命令，你随即亲手夺枪制住统领。人们记住的是公开守约与行动相接的时刻，勇气不只属于最后站在屋中央的人。'
      ]
    },
    {
      if: 'flag.rw_won && flag.rw_magic',
      title: '定身之后的夺械',
      text: [
        '你用确已掌握的定身术制住统领，再亲手拆开机关与夺枪。胜利不只靠法术的威力，也靠此前已经辨清的通路与能接住后果的人。'
      ]
    },
    {
      if: 'flag.rw_won && flag.rw_service',
      title: '留下接受质问',
      text: [
        '你继续参与共同事务，也接受居民像质问旧官员一样质问自己。能被问到不舒服的问题，成为你留下保护的一部分日常。'
      ]
    },
    {
      if: 'flag.rw_won && flag.rw_roads',
      title: '把职位交出去以后',
      text: [
        '你把职位交给接任者，沿各城检查道路与听诉是否真正可用。共同机构经得起你离开，正说明那夜的胜利没有只换来另一个不可替代的人。'
      ]
    },
    {
      if: 'flag.gd_won && flag.gd_roads',
      title: '接手神迹的工人',
      text: [
        '工人接过足够的工具与明确职责，维护由你完整恢复的道路。没有人需要把日常劳动说成神迹尚未完成，既得的胜利与之后的负责能够同时成立。'
      ]
    },
    {
      if: 'flag.gd_won && flag.gd_homes',
      title: '回到能够谋生的街道',
      text: [
        '你优先帮助失去住处的人重新拥有工具与工作，街道开始响起做工的声音。家不是一次宣布归还便结束的地点，居民终于有能力继续留在那里。'
      ]
    },
    {
      if: 'flag.gd_won && flag.gd_stay',
      title: '一张留下的椅子',
      text: [
        '你留下与愿意留下的人生活，值夜、修屋与做饭仍由大家分担。神也能坐在一张普通的椅子上，不必让每一次相见都变成跪拜与请求。'
      ]
    },
    {
      if: 'flag.gd_won && flag.gd_travel',
      title: '离开以后仍亮着灯',
      text: [
        '你告别客舍继续远行，屋里的灯照常亮着。居民知道怎样接手自己的日子，已恢复的生活没有因为你走出视线便再次失去保障。'
      ]
    },
    {
      if: 'flag.jaher_dead',
      title: '没有复活的父亲',
      text: [
        '贾赫始终已经在1127遇刺。后来关于帝国、改革与共同生活的争论，都在这个已经发生的事实之后继续，没人需要靠把第一次死亡抹掉才能建立自己的未来。'
      ]
    }
  ],
  flagNotes: {
    a1_god_hostages: '第一幕家属院全部扣押者已被神力完整释放',
    a2_god_family: '第二幕萨依等宿卫家属已被神力完整救出',
    a3_god_granary: '第三幕粮仓与领粮者被神力完整保住',
    camp_broken: '瓦拉丹留下的私人粮营已被拆散，无法再继续勒索村庄',
    deputy_caught: '粮营副官已在1139年当场或1140年追索中被拘回，须接受家属与村民的公开问询',
    deputy_fled: '粮营副官曾趁救人空隙逃走，沿河报信在终章兑现，之后归案也保留逃亡事实',
    deputy_barred: '副官尚未归案时已被公开撤职并禁止征发，各村与卫队实际执行',
    camp_claim_tested: '旧营仍可用的事实削弱了必须征地建私人营地的说法',
    canon_done: '已完成四个正史生活结局之一',
    city_watch: '城军已接受共同供给与公开守约，不再服从私人借饷的随意调动',
    command_chain: '已追到钥匙船只与私人副官之间的实际传递关系',
    council_limits: '地方紧急权力具有到期复议及可撤换的约束',
    departure_choice: '军籍、退伍、居留与家属去留已被分开处理',
    ending_council: '正史结局选择在地方会厅承担可被质问的权力',
    ending_home: '正史结局选择留居巨港城守护共同住户',
    ending_road: '正史结局选择经营共同道路与河运',
    ending_west: '正史结局选择西行进入杰西丝政权任职',
    f_god_homes: '终章整条被逐街区的住处被神力完整归还',
    false_riot_seen: '已看见工区冒名袭击及宿卫装备线索',
    false_search_seen: '已看见针对地方代表的假搜查与拦截',
    forged_west: '冒用杰西丝名义的私令已被揭穿或保存供核实',
    gd_from_a1: '神线于1131改革阶段进入，贾埃雷尔活着，完整行刺网络尚未成形',
    gd_from_a2: '神线于1137行刺前进入，伏手已准备但新皇尚活',
    gd_from_a3: '神线于1138进入，贾埃雷尔已死，地方与退军正在争权',
    gd_from_f: '神线于1140交接进入，死亡与东部崩塌已发生',
    gd_homes: '神胜后优先安置被夺家屋与工作的居民',
    gd_roads: '神胜后优先让共同路务接手已经恢复的道路',
    gd_stay: '神胜后选择留下参与日常生活',
    gd_travel: '神胜后选择继续远行，地方自行接手',
    gd_won: '玩家已完成全局决定性神迹，解除夺权武力、恢复生活并在需要时复生新皇',
    grain_returned: '村庄已领回基本生活粮，家属不被军籍连坐',
    granary_kept: '中央粮仓未被私兵夺去，居民仍能领粮',
    handover_done: '未完成事务已交给实际愿意接手的人',
    highway_kept: '西路桥已获得实际加固与持续维护安排',
    homes_kept: '1140遭新卫队逐户的居民已保住或拿回住处',
    honsai_news: '已核实勒芒卡1140死讯与尚未确定的争权消息',
    hostages_seen: '已取得宿卫私人扣押家属的实际见证',
    inner_route: '萨依与可信宿卫已将内廊侧门和换岗交给公开保护安排',
    inquiry_open: '新皇已准许追查具体宿卫与借饷链条',
    jaerel_dead: '贾埃雷尔已于1137年12月21日遇刺，晚入神线也不清除此已发生事实',
    jaerel_restored: '玩家已在晚入神线的当前时刻明确复生贾埃雷尔，死亡记忆仍保留',
    jaher_dead: '贾赫已于1127年12月21日遇刺，全部路线保留这一历史事实',
    local_mandate: '各城已授权共同承担粮仓、道路与紧急治理，并承认对驻军的真实决定权',
    local_rights: '地方掌权者承认保护全部现有住户',
    maira_choice: '迈拉与伴侣不被人质担保限制，可自行决定去留',
    maira_left: '玩家接受军方扣留伴侣后迈拉留守申诉，永久离队',
    marriage_heard: '跨族伴侣已直接陈述自己希望保留的家庭与居留',
    neighbors_guarded: '街区居民已有共同值守与通报的实际安排',
    news_checked: '对勒芒卡称帝消息区分已确认事实与传闻',
    p_boat_saved: '被剪断系绳的小舟与船上家属已回岸',
    p_common_berth: '船户出身已找到各族乘客可共同下船的旧埠',
    p_court_god: '在调解人序章停住水与绳轮救学徒的局部神迹',
    p_gate_god: '在宫门序章完整救下木楼住户的局部神迹',
    p_house_saved: '天楼失火木楼的一家三口已获救',
    p_orders_known: '宫门出身已核实互相冲突的两道真实命令与作用对象',
    p_private_pay: '已注意私人借饷正在形成不同于公开军令的指挥链',
    p_river_god: '在船户序章托回小舟的局部神迹',
    p_settlers_known: '船户已促使村庄听见留居木匠的实际工作与共同责任',
    p_water_saved: '水闸里被绳轮困住的学徒已获救',
    p_workers_paid: '调解人出身已使染坊工人领到具体欠薪或当日生活粮',
    private_ranks_split: '私兵家属获退路，愿意退出者已离营',
    promises_kept: '已生效的补偿与权利有接手者继续履行',
    retreat_a1_03: '在军饷不能抢来战败或撤离后，实际由接应与撤救继续：达拉与清醒的士兵护住粮铺后门，你带住户离开持刀者，官署随后接管救济发放。',
    retreat_a1_11: '在不准开口的证人战败或撤离后，实际由接应与撤救继续：公开城兵赶来接住证人，你们退到问询院里，私兵仍控制外面的部分街道。',
    retreat_a1_18: '在试探公开守卫战败或撤离后，实际由接应与撤救继续：工人扑灭近处火势并救出住户，你们退回会厅，袭击者遗下的装备仍能供调查。',
    retreat_a2_05: '在河道拦截战败或撤离后，实际由接应与撤救继续：共同船工从侧舷接走代表，你们带伤退到旧埠，部分货物仍被拦截者拿走。',
    retreat_a2_11: '在染坊门口战败或撤离后，实际由接应与撤救继续：工人把缇娜和工资箱接进听诉室，你们守不住染坊门口，却保住当事人继续申诉的能力。',
    retreat_a2_16: '在留居街的夜晚战败或撤离后，实际由接应与撤救继续：邻居将受威胁的家庭接到共同院里，你们退出窄街，留居问题仍将在下一场听诉中继续。',
    retreat_a3_03: '在宫门外的夺粮者战败或撤离后，实际由接应与撤救继续：公开守卫从仓内接应，你们带住户退进后院，私兵没能夺走粮仓，外围摊棚却遭破坏。',
    retreat_a3_08: '在自己称作总督的人战败或撤离后，实际由接应与撤救继续：工人借你们拖住骑手的空隙走出便道，共同守卫从坡后接应。人和工具获救，关卡仍需地方后续拆除。',
    retreat_a3_16: '在结束一座私营战败或撤离后，公开守卫接走家属，私兵弃营，副官趁救人时逃走，去向由deputy_fled及终章追索分别记录',
    retreat_f_02: '在新卫队的旧办法战败或撤离后，实际由接应与撤救继续：居民共同占住会厅，地方领袖不得不叫停逐户，已夺钥匙被交还。你们没有赢下街战，却保住住户回家的结果。',
    retreat_p_court_05: '在会厅门外的刀战败或撤离后，实际由接应与撤救继续：朱林叫来工人隔开追兵，你带同伴脱离包围，会厅的裁决仍需继续争取执行。',
    retreat_p_gate_03: '在借搜查之名战败或撤离后，实际由接应与撤救继续：邻居与公开巡逻兵赶来，你们保住掌柜和孩子，冒名者带走部分财物后逃散。',
    retreat_p_river_04: '在桥边的旗战败或撤离后，实际由接应与撤救继续：老船工解开侧缆，带船与被威胁的船工转入支道，关卡收走了留在岸边的部分货物。',
    road_workers_free: '南路被扣工人与工具已经获救',
    roads_shared: '道路维修与永久独占已分开，共同维护开始',
    rw_command: '凡人决战使盾兵拒绝私令再亲手夺枪获胜',
    rw_disarm: '凡人决战以近身架枪夺械获胜',
    rw_early: '凡人改写由冬季筹备入口开始，有时间连续落实至12月21日',
    rw_engine: '凡人决战切断暗弩并亲手夺枪获胜',
    rw_last: '凡人改写由12月21日宫门关闭前开始，需立即使用已经完成的准备',
    rw_magic: '凡人决战用已会定身术制人再亲手拆弩夺枪获胜',
    rw_mechanism: '已辨明内廊暗弩主索，决战可亲手拆解',
    rw_range_read: '已看清统领长枪回收时的肩线与空隙',
    rw_roads: '凡人胜后选择交出职位并检查共同道路',
    rw_service: '凡人胜后选择留在共同治理中接受质问',
    rw_won: '玩家在行刺前亲自击败瓦拉丹并救下贾埃雷尔',
    safe_muster: '居民与公开守卫有明确安全集合处',
    sayi_family_safe: '萨依家属已离开扣押，具有真实安全退路',
    sayi_heard: '萨依已说明隐藏换岗与家属威胁',
    seran_answered: '瑟兰公开承担旧军令责任且村人不必改口也能得到补偿',
    seran_left: '玩家用歉收掩盖强征后瑟兰留在问询院，永久离队',
    stopwork_right: '工人与官署已试行危险施工可先停止再共同复核的办法',
    succession_verified: '已核对继承消息与当下命令，不凭名字交出仓库',
    vani_left: '玩家接受家族扣留缇娜后瓦妮留下争取自由，永久离队',
    vani_sister_free: '缇娜同时保住染坊与自行决定住处婚姻的自由',
    warning_given: '贾埃雷尔已当面听过对私人指挥链的警告',
    west_terms: '西行任职与家属安置的具体条件已经核问',
    witness_entered: '旧征粮证人已经安全进入公开问询院',
    zhulin_left: '玩家接受集体迁出后朱林陪住户离开，永久离队',
    zhulin_neighborhood: '混居街现有住户获准留下，各方共同守门'
  }
};
