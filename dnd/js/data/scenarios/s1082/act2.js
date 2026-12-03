// s1082 / act2.js: scene data.
export const SCENES = {
  a2_01: {
    id: 'a2_01',
    title: '船坞入口',
    loc: '鸦老克林 · 新船坞',
    date: '1086年冬',
    text: [
      '沈莲在船坞入口迎你，身后是等着接活的学徒。这个在盖邦长大的烟州船匠想让工匠拥有自己做出的船坞，军需官却只准备按交船数量付钱，地和屋都算军产。',
      '她愿意同行参与港口的谈判，平时仍由老师阿努查照看作坊。阿努查让你先去看潮水和居住的地方，说这两样出了错，再好的新船也留不住做船的人。'
    ],
    choices: [
      {
        text: '吃过热饭，休息到下一班起身',
        once: true,
        effects: [
          'rest long'
        ],
        result: '值夜的人接过你的工作，厨房把热饭留到你醒来。你重新包好伤处，带着恢复体力的队伍出发。'
      },
      {
        text: '带沈莲同行，先查建港用地',
        goto: 'a2_02',
        effects: [
          'quest q_shenlian stage 1',
          'gold +20'
        ]
      }
    ],
    chapter: '第二幕 · 船坞与大道',
    enter: [
      'codex shenlian',
      'codex sea_supply',
      'item +healing_potion 2',
      {
        if: '!party.shenlian && !flag.shenlian_left',
        then: [
          'companion +shenlian',
          'flag met_shenlian',
          'quest q_shenlian start'
        ]
      }
    ],
    shop: {
      name: '鸦老克林港市',
      blurb: '可以买药物、箭矢和常用防具，也可以出售不再需要的装备。',
      stock: [
        'healing_potion',
        'greater_healing_potion',
        'bandage',
        'antidote',
        'shield',
        'chain_shirt',
        'longbow',
        'longsword'
      ],
      markup: 1
    },
    art: 'ev_treasure_fleet_ship'
  },
  a2_02: {
    id: 'a2_02',
    title: '屋前的潮线',
    loc: '鸦老克林旧居区',
    date: '1087年春',
    text: [
      '谢祯带你丈量新的仓区，图上的笔线穿过渔户的院子。他说迁到高处对住户更好，屋主却请你看高处没有井的地，那里每天都得回来挑水。',
      '潮水开始上涨，沈莲让测量员先把临时木桩钉好。军需官希望尽快定线，住户则要求先证明新地方能住人。你可以重测高地的水源，也可以把仓区缩小，保留现有的井和路。',
      {
        if: 'flag.p_river_roofs',
        text: '沈莲提起你在榕湾拒绝拆住屋的梁，请这里的屋主也亲口说明自己要留下什么。'
      }
    ],
    choices: [
      {
        text: '查清高地水源，再安排住户选择',
        check: {
          skill: 'nature',
          dc: 13
        },
        ok: {
          text: '你找到能供水的地方，愿迁的住户接受新屋，不愿迁的也保有通路。',
          effects: [
            'flag a2_water_site',
            'world folk +1'
          ],
          goto: 'a2_03'
        },
        fail: {
          text: '试挖的坑涌出苦水，你们改用更远的水源，多花了运水费用。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'a2_03'
        }
      },
      {
        text: '缩小军仓，保留旧井与住户道路',
        goto: 'a2_03',
        effects: [
          'world supply -1',
          'world folk +1'
        ],
        result: '谢祯少租出一块地，住户保住取水路。军仓需要分散建设，涅拉尔要求你协调搬运。'
      }
    ],
    art: 'ev_treasure_fleet_ship'
  },
  a2_03: {
    id: 'a2_03',
    title: '向海的推车',
    loc: '建港石料道',
    date: '1087年夏',
    text: [
      '运石车在坡道上失控，受雇来驱赶旧住户的打手趁乱挡住了工匠的去路。他们想借乱推倒围栏，使军仓的线能再向村里移一段。',
      '沈莲看见阿努查挡在门前，赶去扶住老人的肩。你必须把打手从坡道赶开，或带着住户另找安全处，再请军官处理这笔征地。无论怎样，推车都不能继续压向屋子。',
      {
        if: 'flag.a1_rank',
        text: '工匠认得你的独立领队身份，要求你亲自对被强迁的住户负责。'
      },
      '车轮碾过散落的碎石，门边的人已经来不及搬走整张工作台。'
    ],
    choices: [
      {
        text: '挡住打手，守住村屋与石料道',
        combat: {
          title: 'a2_stone',
          intro: '对手占住通路，向先走近的人发起攻击。你必须亲自打开缺口，才能让身后的人继续行动。',
          enemies: [
            {
              id: 'thug',
              n: 3
            }
          ],
          fleeable: true,
          reward: [
            'gold +15',
            'item +healing_potion'
          ],
          win: {
            effects: [
              'world folk +1',
              'flag a2_stone_won'
            ],
            goto: 'a2_04'
          },
          lose: {
            effects: [
              'gold -10',
              'flag a2_stone_lost'
            ],
            goto: 'a2_04'
          },
          fled: {
            effects: [
              'gold -10',
              'flag a2_stone_lost'
            ],
            goto: 'a2_04'
          }
        }
      },
      {
        text: '带住户暂避，向军需官追讨搬迁费',
        goto: 'a2_04',
        effects: [
          'world folk -1',
          'rep crown +1'
        ],
        result: '住户平安离开，围栏仍被推倒。涅拉尔答应扣除雇人的承包款支付临时安置。'
      }
    ],
    art: 'ev_treasure_fleet_ship'
  },
  a2_04: {
    id: 'a2_04',
    title: '老师留下的工具',
    loc: '鸦老克林工匠棚',
    date: '1087年秋',
    text: [
      {
        if: 'flag.a2_stone_won',
        text: '打手离开石料道，村民守住自己的门，沈莲扶着阿努查回到工棚。'
      },
      {
        if: 'flag.a2_stone_lost',
        text: '你没能赶走打手，沈莲带住户从屋后撤走。围栏被推倒，涅拉尔接手临时安置，你也承担了一部分费用。'
      },
      '阿努查把磨损的工具摆给涅拉尔看，要求验收时也计算工匠维修和学徒学习的时间。沈莲说船坞若永远赶下一条船，年轻人只会搬木料，不会学着造船。',
      '涅拉尔愿意把一部分军款改作教学费用，但船坞须在军事订单之外接受本地船只修理。谢祯怕竞争，主张把所有学徒编入自己掌握的工队。',
      {
        if: 'flag.p_river_free',
        text: '有从榕湾同行的工匠认出你，他们仍保留当年自愿加入的约定，请新学徒也先看清楚条件。'
      },
      '旁边的学徒拿着尚未磨好的刨刀，等候大人如何安排他的时间。'
    ],
    choices: [
      {
        text: '询问沈莲想把船坞交给谁',
        once: true,
        if: 'party.shenlian',
        effects: [
          'approval shenlian +1'
        ],
        result: '沈莲说先让做船的人有自己的份额，再谈谁当领工。她想带学徒看看完工的船驶出海，不想让他们只记得军官催交货的声音。'
      },
      {
        text: '让工匠自行收徒，也为本地船只修理',
        goto: 'a2_05',
        effects: [
          'flag shenlian_school',
          'quest q_shenlian stage 2',
          'world accord +1'
        ],
        result: '阿努查挑出还能教人的工具，沈莲邀请愿意留下的学徒。谢祯失去独揽工队的权力。'
      },
      {
        text: '把教学交给军中工队，优先保证订单',
        goto: 'a2_05',
        effects: [
          'world supply +2',
          'approval shenlian -1'
        ],
        result: '军中拨来更多木料，学徒按军令排班。沈莲继续教他们，却要求以后仍有离开工队的机会。'
      }
    ],
    art: 'ev_treasure_fleet_ship'
  },
  a2_05: {
    id: 'a2_05',
    title: '能通船的湾口',
    loc: '鸦老克林湾口',
    date: '1088年春',
    text: [
      '帝国准备把更大的补给船驶入湾口，旧水尺却只量过本地小船。船主坚持自己来过许多次，沈莲指着刚被海浪搬动的沙脊，请他再看一次入口。',
      '多伦多尔派来的测量员愿听你的实测，谢祯则催着先让船进港，免得货主改去别处。满载的船已经在湾外等潮，测错一次会毁掉工匠几个月的劳动。',
      '等潮的船员攀在舷边，看不清水下的沙，只能等待岸上的判断。'
    ],
    choices: [
      {
        text: '用职业所学检查安全安排',
        once: true,
        tag: '职业',
        if: "class == 'ranger'",
        effects: [
          'world folk +1'
        ],
        result: '你把沿岸所学用于现场检查，指出普通人不容易发现的危险，再教负责的人怎样避开。'
      },
      {
        text: '凭出身经验补充现场安排',
        once: true,
        tag: '出身',
        if: "origin == 'river'",
        effects: [
          'world supply +1'
        ],
        result: '你向船夫解释自己见过的载重变化，大家按实际吃水调整货物。'
      },
      {
        text: '扶正触礁的补给船，将船员送回甲板',
        tag: '神',
        if: 'is.god && !flag.gd_a2_ship',
        once: true,
        effects: [
          'flag gd_a2_ship',
          'world folk +1'
        ],
        result: [
          '湾外一条船已碰上沙脊，船员抓着倾斜的桅杆呼救。你踏着海面走到船边，托起船腹，把裂口合拢，再将落水的人送回甲板。',
          '船主亲自试过舵，沿你让出的深水驶进港口。沈莲接住船员扔来的缆绳，码头工匠看见自己造的船和驾船的人一起平安回来。'
        ]
      },
      {
        text: '乘小舟重测湾口，重新标定航道',
        check: {
          skill: 'survival',
          dc: 14
        },
        ok: {
          text: '你避开新沙脊，大船沿标定的水道入港。',
          effects: [
            'flag a2_soundings',
            'world supply +1'
          ],
          goto: 'a2_06'
        },
        fail: {
          text: '小舟擦上沙脊，你们换到另一侧测量，多等了一次涨潮。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'a2_06'
        }
      },
      {
        text: '让大船卸载一部分，再由浅水船转运',
        goto: 'a2_06',
        effects: [
          'world supply +1'
        ],
        result: '船队减轻载重后安全入港，转运工得到额外工钱。谢祯抱怨利润变薄，却不能否认货已送到。',
        cost: {
          gold: 15
        }
      }
    ],
    art: 'ev_treasure_fleet_ship'
  },
  a2_06: {
    id: 'a2_06',
    title: '太阳下的讲席',
    loc: '鸦老克林军民讲席',
    date: '1088年夏',
    text: [
      '军中神职讲述贾赫解放布勒瓦尔的战争，当地听众则问帝国为何仍要向他们征服。贾埃雷尔让翻译把问题说完，随后承认讲道不能替双方解决征地的争议。',
      '伐鲁纳在席后摆出几本教孩子认字的书，提出开一间军人子女和本地孩子都能来的学舍。有人愿意送孩子，也有人怕名字从学册转进军中的征发名单。',
      {
        if: 'flag.gd_a2_ship',
        text: '获救的船长把第一船货送到讲席旁，船员仍是那批亲手试过舵与缆绳的人。他们确认船底没有再漏水。'
      }
    ],
    choices: [
      {
        text: '以自己的经历补充双方忽略的顾虑',
        once: true,
        tag: '种族',
        if: "race == 'harimari'",
        effects: [
          'world accord +1'
        ],
        result: '你说起自己与其他族群共处的经历，请双方把眼前的人当作可以直接询问的人。翻译将你的话照原意说完，会谈继续进行。'
      },
      {
        text: '要求学册只用于教学，禁止移作征发',
        goto: 'a2_07',
        effects: [
          'flag a2_school_right',
          'world accord +1'
        ],
        result: '皇子同意把学舍和征发分开，家长愿意先来看看课。伐鲁纳请他们自己选出能旁听的人。'
      },
      {
        text: '让家长轮流旁听，以亲眼看见换信任',
        goto: 'a2_07',
        effects: [
          'world folk +1',
          'rep commons +1'
        ],
        result: '家长跟孩子一起坐进讲席，军中教师也留下接受询问。学舍从一堂公开课开始。'
      }
    ],
    enter: [
      'codex sun_cult'
    ],
    art: 'ev_sun_cult_debate'
  },
  a2_07: {
    id: 'a2_07',
    title: '同一间学舍',
    loc: '鸦老克林新学舍',
    date: '1088年秋',
    text: [
      '学舍里缺桌椅，军营愿捐出旧家具，条件是在墙上挂皇帝的肖像。本地家长怕孩子先学会向画像行礼，太阳精灵家长则担心自己的孩子被叫作侵略者。',
      '伐鲁纳请你看孩子们正在地上写的字，问能否先让他们共同决定第一堂学什么。教室确实需要桌子，但如何收下桌子，会影响家长是否还愿送人来。'
    ],
    choices: [
      {
        text: '询问伐鲁纳是否相信皇帝会停下来',
        once: true,
        if: 'party.varuna',
        effects: [
          'approval varuna +1'
        ],
        result: '伐鲁纳说贾埃雷尔愿意倾听，不等于贾赫放弃征服。他仍想办学，是因为孩子下一年就要长大，不能等统治者先成为理想中的人。'
      },
      {
        text: '接受桌椅，把各家语言都放进课程',
        goto: 'a2_08',
        effects: [
          'flag varuna_school',
          'quest q_varuna stage 1',
          'world accord +1'
        ],
        result: '家长共同选出教师，画像与本地字帖挂在不同墙上。孩子们坐到桌前，争着教彼此写名字。'
      },
      {
        text: '用自己的奖钱买桌，保留家长办学权',
        goto: 'a2_08',
        effects: [
          'flag varuna_school',
          'quest q_varuna stage 1',
          'world folk +1'
        ],
        result: '木匠送来新桌，军营不再以捐赠要求控制讲席。伐鲁纳请军人的孩子也留下来上课。',
        cost: {
          gold: 20
        }
      }
    ],
    art: 'ev_treasure_fleet_ship'
  },
  a2_08: {
    id: 'a2_08',
    title: '失火的木场',
    loc: '鸦老克林军用木场',
    date: '1089年春',
    text: [
      '木场夜里起火，几名趁乱抢木料的人把守夜工匠围在仓门前。他们受谢祯的竞争者雇用，想让帝国撤掉现有工匠，换自己承包建港。',
      '沈莲要带人打开另一扇门，维利斯准备挡住拿兵器的人。火还没烧到主梁，你可以击退抢夺者，也能先把守夜工匠带走，让木料随火烧掉。',
      '火借着干木屑越烧越快，里面的人用湿布塞住门缝，仍被烟呛得咳嗽。'
    ],
    choices: [
      {
        text: '压住抢夺者，给工匠打开仓门',
        combat: {
          title: 'a2_timber',
          intro: '对手占住通路，向先走近的人发起攻击。你必须亲自打开缺口，才能让身后的人继续行动。',
          enemies: [
            {
              id: 'thug',
              n: 3
            }
          ],
          fleeable: true,
          reward: [
            'gold +15',
            'item +healing_potion'
          ],
          win: {
            effects: [
              'flag a2_timber_saved',
              'world supply +1',
              'flag a2_timber_won'
            ],
            goto: 'a2_09'
          },
          lose: {
            effects: [
              'gold -10',
              'flag a2_timber_lost'
            ],
            goto: 'a2_09'
          },
          fled: {
            effects: [
              'gold -10',
              'flag a2_timber_lost'
            ],
            goto: 'a2_09'
          }
        }
      },
      {
        text: '带走守夜工匠，放弃危险的木料',
        goto: 'a2_09',
        effects: [
          'world supply -2',
          'world folk +1',
          'flag a2_workers_withdrawn'
        ],
        result: '工匠从后门离开，主梁随后倒下。抢夺者也被火逼走，造船须重新采购木料。'
      }
    ],
    art: 'ev_treasure_fleet_ship'
  },
  a2_09: {
    id: 'a2_09',
    title: '归谁负责的火',
    loc: '鸦老克林军需院',
    date: '1089年春',
    text: [
      {
        if: 'flag.a2_workers_withdrawn',
        text: '你从后门带出的守夜工匠一起到军需院作证，衣袖上还沾着木场的灰。人都回来了，烧毁的木料却得重新购置，他们请你先替受伤的人争取工钱。'
      },
      {
        if: 'flag.a2_timber_won',
        text: '你把抢夺者赶出木场，工匠来得及开门灭火，主要木料仍能使用。'
      },
      {
        if: 'flag.a2_timber_lost',
        text: '抢夺者把你逼出仓门，工匠从后门逃走，木场却被烧坏。你损失的物资也列入这次追讨。'
      },
      '谢祯把纵火全归给外来的竞争者，请你替他保住承包权。涅拉尔指出他的管事明知门闩坏了仍不肯换，工匠也曾要求夜间留出逃生的出口。',
      '谢祯想把全部赔款都推给纵火者，涅拉尔却把工匠早先请求修门的证言递到你面前。阿努查摊开烧坏的工具：“追人要多久，我不知道。明天不能开工的人，还领不领得到工钱？”',
      '工匠将烧弯的门闩放在桌上，让在场的人都能摸到断裂处。'
    ],
    choices: [
      {
        text: '复原烧坏的工具与屋舍',
        tag: '神',
        if: 'is.god && !flag.gd_a2_tools',
        once: true,
        effects: [
          'flag gd_a2_tools',
          'world folk +1'
        ],
        result: [
          '工匠把熔坏的铁锯摊在院里，阿努查试着握住残缺的柄，手指被毛边划破。你把工具一件件递回他们手中，铁恢复刃口，木柄也恢复完好。',
          '远处的工棚重新立起屋架，工匠赶回去查看，发现各人的床铺和炉灶仍在。涅拉尔保留对纵火者的赔偿要求，损失被修复不等于罪责消失。'
        ]
      },
      {
        text: '让雇主与失职者分别承担赔偿',
        check: {
          skill: 'investigation',
          dc: 14
        },
        ok: {
          text: '两方分别赔付工钱与工具，伤者得到持续照料。',
          effects: [
            'flag a2_compensation',
            'world folk +1'
          ],
          goto: 'a2_10'
        },
        fail: {
          text: '一名管事逃走，你先扣住可用的承包款，自己补足急用的药费。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'a2_10'
        }
      },
      {
        text: '先扣下承包款，给伤者与工匠补偿',
        goto: 'a2_10',
        effects: [
          'rep ports -1',
          'world folk +1',
          'flag a2_compensation'
        ],
        result: '涅拉尔封存未付的承包款，工匠领到新工具。谢祯不满，却仍需要你的船队完成订单。'
      }
    ],
    art: 'ev_treasure_fleet_ship'
  },
  a2_10: {
    id: 'a2_10',
    title: '终于兑现的田',
    loc: '鸦老克林郊外授地',
    date: '1089年夏',
    text: [
      '维利斯拿到答应给服役者的土地，走到田边才发现谷子已经长高。种田的人拿出自己的使用凭据，说军吏只来量过地，从未说要他们搬走。',
      '涅拉尔请你查清两份承诺，愿意找别的地方，却担心先改给伤兵会引起整个军团的不满。维利斯把授地文书交给你，请你别用赶人给他安排余生。',
      {
        if: 'flag.gd_a2_tools',
        text: '阿努查派学徒送来新磨的锄头，锄刃由你修复的旧炉打成。工匠已经回到完好的棚屋，不必再拿赔款先付租屋钱。'
      },
      {
        if: 'flag.a1_seed_saved',
        text: '保住种子的农户已有收成，得知你来查授地，愿意带路说明原来的田界。'
      },
      {
        if: 'flag.a1_grant_limited',
        text: '军吏找出你已经接受的有限授地条件，不能再说所有受赏者都同意随意赶走住户。'
      },
      '田埂上还放着农户今天要用的工具，没有哪一件是在等待接收。'
    ],
    choices: [
      {
        text: '查明原住户权利，寻找可共同经营的地',
        check: {
          skill: 'investigation',
          dc: 14
        },
        ok: {
          text: '你找到可扩灌的荒地，原住户保有原田，伤兵可以参与新渠与新田。',
          effects: [
            'flag velis_land_checked',
            'quest q_velis stage 2'
          ],
          goto: 'a2_11'
        },
        fail: {
          text: '旧界石已损，你请来乡邻核验，再用军中补助租地安置伤兵。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'a2_11'
        }
      },
      {
        text: '公开承认住户权利，要求军中另行安置',
        goto: 'a2_11',
        effects: [
          'flag velis_land_checked',
          'rep legion -1'
        ],
        result: '军吏接受重办授地，维利斯失去立即入住的机会，却不必把别人的谷子收进自己仓里。'
      }
    ],
    enter: [
      'item +s1082_grant',
      'quest q_velis stage 1'
    ],
    art: 'ev_treasure_fleet_ship'
  },
  a2_11: {
    id: 'a2_11',
    title: '两家人的渠',
    loc: '鸦老克林新灌渠',
    date: '1089年秋',
    text: [
      '伤兵和农户站在待修的渠旁，彼此都怕自己先出力，最后却没有收成。维利斯把工具插进土里，愿意先挖渠，但请你说清不能下田的人如何分到粮。',
      '原住户愿教新来的人耕作，却不肯把祖辈耕种的田一起交给军吏。涅拉尔提出由军中统一管粮，伤兵可以按月领取，维利斯便追问：“下个月换了军需官，我们还要从头求他吗？”渠边的人等着你决定，开出的新田由谁处置，不能下田的人又靠什么生活。',
      '几个腿伤未愈的老兵坐在渠旁，听着两边谈到自己能做的事。'
    ],
    choices: [
      {
        text: '问维利斯是否后悔参军',
        once: true,
        if: 'party.velis',
        effects: [
          'approval velis +1'
        ],
        result: '维利斯说他曾救过人，也参与过让人失去家园的战争，不能用一件事擦掉另一件。他愿意留下修渠，因为今天确实有人要靠这条渠吃饭。'
      },
      {
        text: '保留原田，按共同修渠分配新田收益',
        goto: 'a2_12',
        effects: [
          'flag velis_task_done',
          'quest q_velis done',
          'world folk +1'
        ],
        result: '原住户保有原田，伤兵从新田和军中给养获得生活。维利斯第一次把自己的工具留在田边。'
      },
      {
        text: '设军中农庄，统一照顾伤兵',
        goto: 'a2_12',
        effects: [
          'world supply +2',
          'approval velis -1',
          'flag velis_army_farm',
          'quest q_velis stage 3'
        ],
        result: '农庄开始按月分粮，却仍由军吏决定每家的份额。维利斯接过锄头，说明先让伤兵吃饭不等于已经拿到自己的地，这件事他仍要继续争取。'
      }
    ],
    art: 'ev_treasure_fleet_ship',
    enter: [
      'level 5'
    ]
  },
  a2_12: {
    id: 'a2_12',
    title: '航路在谁手里',
    loc: '鸦老克林船主会谈',
    date: '1090年春',
    text: [
      '军队休整结束，海上的船也准备向烟州推进。谢祯愿给你完整的航路图，条件是你保证战争期间仍有船运居民粮食，不能让所有船只只听帝国的封锁命令。',
      '沈莲把沿线工匠的联络一并交来，说明船主有图还不够，坏船要有人修，停泊要有人让位。你若承担这些义务，军方就会少得到随时征用全体船只的便利。'
    ],
    choices: [
      {
        text: '保留居民航路，接下船主共同调船的责任',
        goto: 'a2_13',
        effects: [
          'flag sea_route',
          'item +s1082_route',
          'quest q_compact start',
          'quest q_compact stage 2',
          'world advance -1',
          'world accord +1'
        ],
        result: '船主交出共同确认的航路，工匠答应维修按约调来的船。军需官接受给居民留下固定运力。'
      },
      {
        text: '把优先调船权留给军团',
        goto: 'a2_13',
        effects: [
          'rep legion +1',
          'world advance +1'
        ],
        result: '军方继续掌握大部分船只，谢祯只给你普通通行的位置。居民船仍可出海，却没有联防调度的约定。'
      }
    ],
    enter: [
      'codex golden_highway'
    ],
    art: 'ev_treasure_fleet_ship'
  },
  a2_13: {
    id: 'a2_13',
    title: '陆路上的关卡',
    loc: '烟州上游大道',
    date: '1090年夏',
    text: [
      '陆军沿大道进入烟州上游，挡路的地方武装收取越来越高的过路费。陶敏的粮车被扣在关卡，她向你求助，说帝国若能保证安全，自己愿意继续供粮。',
      '维利斯提醒你守关的人也需要吃饭，伐鲁纳却发现他们已经把商人的车夫锁在棚里，准备让下一支队伍替他们付赎金。这里的争执已经越过普通税费。'
    ],
    choices: [
      {
        text: '夺取关卡，释放被扣的车夫',
        combat: {
          title: 'a2_gate',
          intro: '对手占住通路，向先走近的人发起攻击。你必须亲自打开缺口，才能让身后的人继续行动。',
          enemies: [
            {
              id: 's1082_local_guard',
              n: 2
            }
          ],
          fleeable: true,
          reward: [
            'gold +15',
            'item +healing_potion'
          ],
          win: {
            effects: [
              'world advance +1',
              'rep river +1',
              'flag a2_gate_won'
            ],
            goto: 'a2_14'
          },
          lose: {
            effects: [
              'gold -10',
              'flag a2_gate_lost'
            ],
            goto: 'a2_14'
          },
          fled: {
            effects: [
              'gold -10',
              'flag a2_gate_lost'
            ],
            goto: 'a2_14'
          }
        }
      },
      {
        text: '付出赎金，带车夫与粮车离开',
        goto: 'a2_14',
        effects: [
          'world supply +1',
          'flag a2_drivers_ransomed'
        ],
        result: '守关者收钱放人，陶敏带粮车继续走。路仍被他们控制，后来的商队还要另找护卫。',
        cost: {
          gold: 20
        }
      }
    ],
    art: 'ev_treasure_fleet_ship'
  },
  a2_14: {
    id: 'a2_14',
    title: '不该交出的名字',
    loc: '鸦老克林学舍来信处',
    date: '1091年春',
    text: [
      {
        if: 'flag.a2_drivers_ransomed',
        text: '陶敏带着赎回的车夫赶到学舍来信处，将粮车停在你看得见的地方。车夫已经自由，关卡仍在那支武装手里，她另雇了护卫，往后的运费也因此涨了。'
      },
      {
        if: 'flag.a2_gate_won',
        text: '被扣车夫从你夺下的关卡出来，粮车沿恢复的道路驶向下游。'
      },
      {
        if: 'flag.a2_gate_lost',
        text: '你未能夺下关卡，陶敏拿出一部分粮换车夫离开。大家继续走路，那个关口仍没有真正解决。'
      },
      '易青收到溪梁院的急信，驻军要求学舍提供所有曾在军中工队做过事的弟子名单，声称只是核对欠工。信里还附着新学生写的字，请她回来看看他们。',
      '交出名单会让军方容易找人，也可能把已回学舍的孩子重新带走。易青请你用已经争取的收徒权拒绝，明确说若你愿意把人交回去，她就得离开队伍回山保护他们。',
      {
        if: 'flag.yiqing_found',
        text: '信末有你从旧磨坊带回的弟子签名，他已经能自己写完一封信，却仍怕军吏再次来找。'
      }
    ],
    choices: [
      {
        text: '陪易青核对孩子寄来的课程',
        once: true,
        if: 'party.yiqing',
        effects: [
          'approval yiqing +1'
        ],
        result: '易青说孩子开始自己给伤者读药方，她要把容易混淆的字再教一遍。她不希望学会写字的第一件事是签一份不能拒绝的军令。'
      },
      {
        text: '拒绝交名单，保障学舍独立医治和收徒',
        goto: 'a2_15',
        effects: [
          'flag yiqing_task_done',
          'quest q_yiqing done',
          'world folk +1',
          'rep legion -1'
        ],
        result: '驻军接受由家长当面核验的方式，不能直接带走弟子。易青给学舍送回肯定的答复。'
      },
      {
        text: '交出藏人名单，换取军方全面支持',
        goto: 'a2_15',
        effects: [
          'flag yiqing_left',
          'companion -yiqing',
          'world advance +2',
          'rep legion +1'
        ],
        result: '名单交给军吏，易青带上药箱回山。她请你以后不要把她的医治说成对这次决定的赞同。'
      }
    ],
    art: 'ev_treasure_fleet_ship'
  },
  a2_15: {
    id: 'a2_15',
    title: '彼此提防的城',
    loc: '烟河中游会谈馆',
    date: '1092年春',
    text: [
      '沿河城市开始分别向帝国谈判，有人想保住港税，有人愿意提供粮船换免驻军。贾埃雷尔请各家把要求摆在同一张桌上，许多代表却怕邻城听见自己的底价。',
      '郑雍从天楼来旁听，提醒他们帝国若控制全部航路，一份优厚的单城条款也很难长久。陶敏反问他，天楼从前收的过路费为什么就值得信任。'
    ],
    choices: [
      {
        text: '按自己的主张承担额外协调',
        once: true,
        tag: '阵营',
        if: "faction == 'compact'",
        effects: [
          'world accord +1'
        ],
        result: '你先让自己的船与粮参加共同承担，代表们愿意继续谈各自的份额。'
      },
      {
        text: '让被扣的粮船平安抵达各城',
        tag: '神',
        if: 'is.god && !flag.gd_a2_grain',
        once: true,
        effects: [
          'flag gd_a2_grain',
          'world folk +1'
        ],
        result: [
          '有代表指着空仓，说谈判期间粮船被关卡扣住，居民已经在减食。你站到馆外河岸，让所有受扣的粮船沿水道来到各自约定的码头。',
          '船夫带着完整货物上岸，扣船的锁落在空空的木桩旁。各城的回报接连送到会馆，陶敏把给军中准备的粮也按公开价卖给居民，关卡再不能用饥饿替人谈条件。'
        ]
      },
      {
        text: '让各城先公开实际能提供的粮与船',
        check: {
          skill: 'insight',
          dc: 14
        },
        ok: {
          text: '代表们承认各自的困难，开始讨论哪些责任能够共同承担。',
          effects: [
            'world accord +1'
          ],
          goto: 'a2_16'
        },
        fail: {
          text: '互疑没有消失，你先以自己的船队作示范，承担一批额外运输。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'a2_16'
        }
      },
      {
        text: '承认旧日不公，要求天楼一起承担减费',
        goto: 'a2_16',
        effects: [
          'rep river +1',
          'rep crown -1'
        ],
        result: '郑雍同意把天楼的费用也放上桌谈，陶敏愿意继续留下。帝国使节发现各城不再只向自己讨价。'
      }
    ],
    enter: [
      'codex yanhe_cities',
      'codex tianlou'
    ],
    art: 'ev_treasure_fleet_ship'
  },
  a2_16: {
    id: 'a2_16',
    title: '桥柱下的孩子',
    loc: '烟河运输桥',
    date: '1092年夏',
    text: [
      '一群孩子在桥柱旁捡落下的木料，桥面上的军车却把旧接头压出裂缝。你听见木钉断裂，车夫还以为只是车轮碰到凹处，催后面的车跟上。',
      '沈莲冲到桥边叫孩子们离开，军士需要立刻知道该把车往哪退。松开的缆索扫过你面前，抓住它就能给倒车争取时间。重车下方的浅滩已经露出泥面，割断那一段桥板也能卸去重量，车上的货物却保不住了。',
      {
        if: 'flag.gd_a2_grain',
        text: '沿河传来各城粮船到达的回报，码头上重新有人装卸居民口粮。陶敏把原定涨价的告示收起，按会谈时的价钱交货。'
      },
      '孩子抱起木片往岸上挪，头顶的轮轴却仍在缓缓向前转。'
    ],
    choices: [
      {
        text: '稳住缆索，指挥车队逐辆退回',
        check: {
          skill: 'athletics',
          dc: 14
        },
        ok: {
          text: '车队退出危险桥面，孩子和车夫都到了岸上。',
          effects: [
            'world folk +1',
            'flag a2_bridge_safe'
          ],
          goto: 'a2_17'
        },
        fail: {
          text: '缆索擦伤你的手，你放掉货车的重载，才把人接回岸边。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'a2_17'
        }
      },
      {
        text: '放弃重车，拆开桥板救人',
        goto: 'a2_17',
        effects: [
          'world supply -1',
          'world folk +1'
        ],
        result: '货车滑入浅滩，桥面不再承受重压。孩子们从桥柱旁跑开，车夫抱着备用缆索回到岸上。'
      }
    ],
    art: 'ev_treasure_fleet_ship'
  },
  a2_17: {
    id: 'a2_17',
    title: '烟河共约',
    loc: '烟河中游会谈馆',
    date: '1093年春',
    text: [
      '各城最后谈到最难的一项：若帝国违约封锁其中一城，其他城市是否仍送粮。代表们都希望得到保障，却不愿先把自己的船置于军队的威胁下。',
      '郑雍愿拿出天楼的泊位，陶敏愿用长期生意担保粮源，还需要一个敢亲自组织第一批运输的人。你手里的航路与山中联络，有多少都可以用在这里，但今天的责任必须由你明确认下。'
    ],
    choices: [
      {
        text: '承担第一批送粮，促成城市共同守约',
        goto: 'a2_18',
        effects: [
          'flag river_pact',
          'item +s1082_charter',
          'quest q_compact start',
          'quest q_compact stage 3',
          'world supply -1',
          'world accord +2'
        ],
        result: '代表们按可承担的份额出船出粮，居民也能知道谁违约。郑雍把共同的停泊安排交到你手中。'
      },
      {
        text: '只担保自己带来的商队',
        goto: 'a2_18',
        effects: [
          'gold +20',
          'rep crown +1'
        ],
        result: '各城继续分别谈判，你保住自己商队的生意。郑雍承认这是有效的私人担保，却不足以组织联合行动。'
      }
    ],
    art: 'ev_treasure_fleet_ship'
  },
  a2_18: {
    id: 'a2_18',
    title: '可以走另一条路',
    loc: '烟河会谈馆外码头',
    date: '1093年夏',
    text: [
      '军方催你继续参加沿河接收，郑雍却把天楼的海图摊在码头上。多数城市已经接受帝国条件，只有让仙界援力、沿海船队与河上粮源同时行动，才能避免天楼被单独包围。',
      '军中的传令兵递来下一段行程，郑雍则按住海图，指着粮船需要停靠的地方：“一城出兵，邻城就得送粮。若还各谈各的，皇帝只要等我们饿散。”你得亲口决定是接过军令，还是把这些分散的承诺接成能挡住东征的力量。'
    ],
    choices: [
      {
        text: '走到皇帝面前，亲手终止东征',
        tag: '神',
        if: 'is.god',
        goto: 'gd_01',
        effects: [
          'unflag gd_from_a1',
          'unflag gd_from_a2',
          'unflag gd_from_a3',
          'unflag gd_from_f',
          'flag gd_from_a2'
        ]
      },
      {
        text: '召集三方，截住皇帝的东征',
        req: 'flag.xia_signal && flag.sea_route && flag.river_pact',
        reqText: '需要仙界信号、沿海航路和烟河共约',
        goto: 'rw_01',
        effects: [
          'flag rw_committed',
          'flag rw_from_a2_18'
        ]
      },
      {
        text: '继续随军，准备天楼方向的任务',
        goto: 'a2_19',
        effects: [
          'rep legion +1'
        ]
      }
    ],
    art: 'ev_treasure_fleet_ship'
  },
  a2_19: {
    id: 'a2_19',
    title: '沿河交接',
    loc: '烟河下游城门',
    date: '1093年秋',
    text: [
      '沿河城门按谈定的条件打开，军官接收守备位置，地方执政者继续处理市场和田地。陶敏终于能让粮车不受层层勒索地通行，邀请你看她新租的仓房。',
      '仓外也有人收拾包袱，不愿在帝国驻军旁生活。贾埃雷尔没有命令他们留下，请你保障离开的人带走自己的物品。统一给一批人新机会，也迫使另一批人重新选择家。'
    ],
    choices: [
      {
        text: '监督离开者取回物品与工钱',
        goto: 'a2_20',
        effects: [
          'flag a2_departure_right',
          'world folk +1'
        ],
        result: '离开的人带着工具和工钱上船，留在城里的商人继续开门。陶敏把第一批粮按约送往军营。'
      },
      {
        text: '优先稳定城内供应，安排之后分批离开',
        goto: 'a2_20',
        effects: [
          'world supply +1',
          'rep crown +1'
        ],
        result: '粮食先卸进城仓，离开的人等到下一班船。你派人守住他们留下的行李，不许军士擅自拿走。'
      }
    ],
    art: 'ev_treasure_fleet_ship'
  },
  a2_20: {
    id: 'a2_20',
    title: '谁愿意留下',
    loc: '烟河下游驿站',
    date: '1093年冬',
    text: [
      {
        if: 'flag.velis_army_farm && !flag.velis_task_done',
        text: '鸦老克林送来农庄的消息，伤兵按月领到了粮，开出的田仍归军中处置。维利斯请带信的人转告他们，别把分粮凭据当作田契，退役后的安置还没有谈完。'
      },
      '你在驿站读到来自傲山与海港的回信。有人把军中订单做成了自己的作坊，有人仍等着返回原来的田，几年来的承诺已经变成各人的日常生活。',
      '维利斯和伐鲁纳围着炉火核对下一段路，沈莲请船夫检修要去天楼的船。帝国离东海越来越近，你也不再是刚拿通行令时那个只能替别人传一句话的人。'
    ],
    choices: [
      {
        text: '询问沈莲的新船坞还缺什么',
        once: true,
        if: 'party.shenlian',
        effects: [
          'approval shenlian +1'
        ],
        result: '沈莲说缺能安心过冬的屋，也缺让工匠离开以后还能回来的门。她愿意继续造船，希望这些船也会载人回家。'
      },
      {
        text: '请伐鲁纳读一封学生来信',
        once: true,
        if: 'party.varuna',
        effects: [
          'approval varuna +1'
        ],
        result: '学生把军中的词和本地的词混在一页上，问哪一个更好。伐鲁纳笑着说他准备回信，先问他们每个词要对谁说。'
      },
      {
        text: '询问易青收到怎样的学舍消息',
        once: true,
        if: 'party.yiqing',
        effects: [
          'approval yiqing +1'
        ],
        result: '易青说学舍又收了新学生，先生把医治和识字一起教。她想下次回去时带一本完整的书，让那些孩子不必再靠捡来的残页学习。'
      },
      {
        text: '休整以后，亲自检查赴天楼的船',
        goto: 'a2_21',
        effects: [
          'rest long',
          'item +healing_potion',
          'gold +20'
        ]
      }
    ],
    art: 'ev_treasure_fleet_ship'
  },
  a2_21: {
    id: 'a2_21',
    title: '不能只会攻城',
    loc: '赴天楼的补给路',
    date: '1093年冬',
    text: [
      '多伦多尔检查下一段补给，说城墙再高也要靠河与海维持，帝国的军队同样如此。他要求你选定备用粮点，不许把整个军团都压在一条船路上。',
      '你已经亲自见过船坞、农田与市集，可以把分散的关系变成军略。郑雍的使者也在远处等候，想知道这些安排将来会用来围城，还是用来阻止封锁。',
      '备用地点需要有人愿意开仓，也需要船员知道怎样在夜里找到。'
    ],
    choices: [
      {
        text: '让荒废的粮田重新结出可收的谷物',
        tag: '神',
        if: 'is.god && !flag.gd_a2_harvest',
        once: true,
        effects: [
          'flag gd_a2_harvest',
          'world folk +1'
        ],
        result: [
          '农户站在荒田边，说劳力被抽走以后种子一直没能下土。你走过旧田埂，沟里恢复流水，谷苗从泥中长起，直到穗子沉下，足够他们亲手收割。',
          '农户带工具下田，军士也被叫来帮忙。你让收下的粮先装进各家仓里，剩余的才由军需官按公开价购买，来年的种子被农户自己留下。'
        ]
      },
      {
        text: '安排分散粮点，使居民与军队都能取粮',
        check: {
          skill: 'survival',
          dc: 14
        },
        ok: {
          text: '粮点彼此接续，少一条路也不会立即断粮。',
          effects: [
            'world supply +2'
          ],
          goto: 'a2_22'
        },
        fail: {
          text: '一处旧仓已经漏雨，你们改用更远的市集，增加了护送费用。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'a2_22'
        }
      },
      {
        text: '先保留居民粮船，再安排军中余量',
        goto: 'a2_22',
        effects: [
          'world advance -1',
          'world folk +1'
        ],
        result: '居民的运粮船保留航期，军队需等下一批补给。涅拉尔确认这是你的明确安排。'
      }
    ],
    art: 'ev_treasure_fleet_ship'
  },
  a2_22: {
    id: 'a2_22',
    title: '天楼的海风',
    loc: '北渡港方向海面',
    date: '1094年春',
    text: [
      '船队驶向烟河入海口，天楼高庙的轮廓在远处陆地上升起。北渡港已经选择接受贾赫，愿意帮助帝国对付这座长期与自己竞争的港城，海上的局势因此改变。',
      '郑雍请你入城，亲眼看一看守军的打算，泰伦则催你回营领下一场进攻。你熟悉的船与工匠都在这条海路上，围城不再只是图纸上的一圈线。',
      {
        if: 'flag.gd_a2_harvest',
        text: '农户送来收成后的种子袋，请船队替他们带给仍缺种的村子。田里已经有人准备下一季，他们不再等军粮吃剩的部分。'
      },
      '船员开始收起不必用的帆，争论声也随着越来越近的岸线停了。'
    ],
    choices: [
      {
        text: '进入围城地带，先查居民仓区与水门',
        goto: 'a3_01',
        effects: [
          'level 6',
          'rest long',
          'quest q_campaign stage 3'
        ]
      }
    ],
    enter: [
      'codex beikdugang',
      'codex siege_tianlou'
    ],
    art: 'ev_treasure_fleet_ship'
  }
};
