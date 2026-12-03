// s1082 / act3.js: scene data.
export const SCENES = {
  a3_01: {
    id: 'a3_01',
    title: '城外的两封信',
    loc: '天楼外营',
    date: '1094年夏',
    text: [
      '天楼的水门仍通着河，陆上的围营已经连成一片。泰伦给你送来进攻的任命，郑雍则请你查居民仓区，说城里的严肃将军准备在城破时焚仓，阻止粮食落入帝国手中。',
      '两封信都把你当作能办成事情的人，也都想让你先承担风险。你在营中补齐药物，派人确认城内通路，决定先把已经答应过的联络接好。'
    ],
    choices: [
      {
        text: '询问维利斯对围城还有什么担心',
        once: true,
        if: 'party.velis',
        effects: [
          'approval velis +1'
        ],
        result: '维利斯担心年轻士兵把城破当成一切都会结束的日子。他请你把收俘与接伤者的人先安排好，别等胜利以后再找。'
      },
      {
        text: '吃过热饭，休息到下一班起身',
        once: true,
        effects: [
          'rest long'
        ],
        result: '值夜的人接过你的工作，厨房把热饭留到你醒来。你重新包好伤处，带着恢复体力的队伍出发。'
      },
      {
        text: '补齐药物，确认山门、船队与城市的答复',
        goto: 'a3_02',
        effects: [
          'item +healing_potion 2',
          'gold +30'
        ]
      }
    ],
    chapter: '第三幕 · 围住天楼',
    shop: {
      name: '天楼外营军市',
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
    art: 'load_12'
  },
  a3_02: {
    id: 'a3_02',
    title: '仍可承担的责任',
    loc: '天楼外营联络棚',
    date: '1094年夏',
    text: [
      '宁照的门人、船主和烟河代表都在联络棚里，愿意再给未成的约定一次机会。他们没有忘记过去的选择，也不要求你假装从未拒绝，只要这次公开承担相应责任。',
      '仙界要你承认求援权，船主需要居民航路，沿河城需要第一批送粮。办妥的事无需重来，尚未办妥的必须从军中权力与现有供给里拿出实际的一份，才能让对方信任。'
    ],
    choices: [
      {
        text: '公开承认山民求援权，补接信号旗',
        once: true,
        if: '!flag.xia_signal',
        effects: [
          'flag xia_signal',
          'item +s1082_signal',
          'rep legion -2',
          'world accord +1'
        ],
        result: '门人接受你这次的公开承诺，把信号旗交来。军中听见以后减少了对你的优待。'
      },
      {
        text: '保留居民运力，取得沿海共同航路',
        once: true,
        if: '!flag.sea_route',
        effects: [
          'flag sea_route',
          'item +s1082_route',
          'world advance -1',
          'world accord +1'
        ],
        result: '船主确认固定留给居民的运力，把联络与维修地点一并交来。'
      },
      {
        text: '承担第一批送粮，补成烟河共约',
        once: true,
        if: '!flag.river_pact',
        effects: [
          'flag river_pact',
          'item +s1082_charter',
          'world supply -1',
          'world accord +1'
        ],
        result: '各城看见你的粮船先出发，按约派出自己的船与护卫。共同守约有了可以核验的行动。'
      },
      {
        text: '确认已有约定，带答复去码头',
        goto: 'a3_03'
      }
    ],
    art: 'load_12'
  },
  a3_03: {
    id: 'a3_03',
    title: '面对皇帝之前',
    loc: '天楼城外码头',
    date: '1094年秋',
    text: [
      '帝国的围城船驶过码头，岸上可以看见各方旗号。郑雍请你把天楼与北渡港的宿怨放到一旁，说现在必须决定大家是否愿意共同阻止下一次封锁。',
      '泰伦派来的传令兵等着你回营，承诺进攻得手便给你更高的职位。另一条路已经有具体的人与船在等，是否走过去，要由你亲口说明，不能让他们猜你今天跟着哪面旗。'
    ],
    choices: [
      {
        text: '召集三方，截住皇帝的东征',
        req: 'flag.xia_signal && flag.sea_route && flag.river_pact',
        reqText: '需要仙界信号、沿海航路和烟河共约',
        goto: 'rw_01',
        effects: [
          'flag rw_committed',
          'flag rw_from_a3_03'
        ],
        result: '你请传令兵带回拒绝，留下来组织共同守备。此后两年，你往返山路和海港，安排轮换、运粮与训练，直到1096年夏，三方终于能在同一天合围皇帝的军营。'
      },
      {
        text: '先入城查清水门与仓区，继续正史进程',
        goto: 'a3_04',
        effects: [
          'rep legion +1'
        ]
      }
    ],
    art: 'load_12'
  },
  a3_04: {
    id: 'a3_04',
    title: '守城者的火种',
    loc: '天楼水门内',
    date: '1094年秋',
    text: [
      '严肃将军把油坛放进仓区，准备在帝国突入时点燃。他认为烧掉粮能逼军团撤退，郑雍指出住在仓边的人会先无家可归，严肃却要他们自己证明愿意守城。',
      '你获准检查仓区，看到火绳已经穿过民居后墙。士兵信任将军的决心，居民只知道下一次警钟响起便必须逃走。你要让他们看见另一种确实能阻敌的办法。'
    ],
    choices: [
      {
        text: '询问易青医棚应设在哪里',
        once: true,
        if: 'party.yiqing',
        effects: [
          'approval yiqing +1'
        ],
        result: '易青要离水门近，也要避开油坛。她愿照顾两边的伤者，拒绝让任何一边把医棚当作挡箭的东西。'
      },
      {
        text: '提出封住水门而不焚烧居民仓的方案',
        check: {
          skill: 'persuasion',
          dc: 15
        },
        ok: {
          text: '严肃同意先加固水门，撤走穿过民居的火绳。',
          effects: [
            'flag a3_no_city_fire',
            'world folk +1'
          ],
          goto: 'a3_05'
        },
        fail: {
          text: '他只肯让你先拆民居附近的火绳，其余油坛仍留着，你多留人看守。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'a3_05'
        }
      },
      {
        text: '亲自拆走民居火绳，承担军法风险',
        goto: 'a3_05',
        effects: [
          'flag a3_no_city_fire',
          'rep river -1',
          'world folk +1'
        ],
        result: '士兵把你带去问话，郑雍到场证明居民确实受威胁。严肃保留对你的不满，却不能再立刻焚烧整片街区。'
      }
    ],
    art: 'load_12'
  },
  a3_05: {
    id: 'a3_05',
    title: '夜探水门',
    loc: '天楼旧水道',
    date: '1094年冬',
    text: [
      '水门下有一条旧检修道，涨潮以后只剩贴墙的一线能走。沈莲认出旧木闸的受力方式，请你先去查接头，免得守军用力封门时把整座闸压坏。',
      '外面的帝国船也在测这条水路，火把隔着水面移动。你必须在两边互相发现以前完成检查，或者放弃近路，回到明处请守军安排安全检修。',
      '墙缝里不断渗出冷水，检修道尽头的铁环还在轻轻晃动。'
    ],
    choices: [
      {
        text: '凭出身经验补充现场安排',
        once: true,
        tag: '出身',
        if: "origin == 'xia'",
        effects: [
          'world supply +1'
        ],
        result: '你请同乡说明旧道的日常用法，工匠得以避开最危险的接头。'
      },
      {
        text: '扶住裂开的水闸，让检修者安全离开',
        tag: '神',
        if: 'is.god && !flag.gd_a3_gate',
        once: true,
        effects: [
          'flag gd_a3_gate',
          'world folk +1'
        ],
        result: [
          '闸板忽然偏向一侧，正在接头旁的工匠来不及收工具。你让水停在闸外，伸手扶正整片闸板，石槽里的裂口重新合拢。',
          '工匠摸过固定的接头，带着工具从干燥的检修道退出。你放开河水，水门按他们的操作开合，守军再不用把工匠拴在绳上放进急流。'
        ]
      },
      {
        text: '沿旧道检查接头，替双方留住控水能力',
        check: {
          skill: 'acrobatics',
          dc: 15
        },
        ok: {
          text: '你找出松裂的接头，水门可以开关，不必靠炸断或烧毁来阻敌。',
          effects: [
            'flag a3_gate_known',
            'world supply +1'
          ],
          goto: 'a3_06'
        },
        fail: {
          text: '潮水把你撞到石壁，你改从内侧拆开盖板，终于找到裂处。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'a3_06'
        }
      },
      {
        text: '回城请求正式检修，接受军士全程看守',
        goto: 'a3_06',
        effects: [
          'rep river +1',
          'world advance -1'
        ],
        result: '工匠由守军护送检修，行动慢下来，却没有人因偷入旧道被误杀。'
      }
    ],
    art: 'load_12'
  },
  a3_06: {
    id: 'a3_06',
    title: '仓区的争夺',
    loc: '天楼外仓',
    date: '1095年春',
    text: [
      '帝国前锋发现了你检查过的外仓，泰伦命一队兵先抢占它，守军又准备在撤离时点火。搬粮的人夹在中间，既不敢向帝国跑，也不敢回到持火把的守军身后。',
      '你已经认得仓门内的通路，可以带队夺下最危险的位置，把两边的人隔开。也可以只带搬粮者离开，留下粮食与军队互相争夺。',
      {
        if: 'flag.gd_a3_gate',
        text: '修闸工匠从完整的检修道回到仓区，严肃亲自试过水门开合。控水仍掌握在人手里，没有因为你离开便再次失灵。'
      },
      '一个搬粮者把空车推到孩子身前，挡住他们望向火把的视线。'
    ],
    choices: [
      {
        text: '夺住仓门，制止两边向搬粮者动手',
        combat: {
          title: 'a3_warehouse',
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
              'flag a3_warehouse_saved',
              'world folk +1',
              'flag a3_warehouse_won'
            ],
            goto: 'a3_07'
          },
          lose: {
            effects: [
              'gold -10',
              'flag a3_warehouse_lost'
            ],
            goto: 'a3_07'
          },
          fled: {
            effects: [
              'gold -10',
              'flag a3_warehouse_lost'
            ],
            goto: 'a3_07'
          }
        }
      },
      {
        text: '带搬粮者走检修道，放弃外仓',
        goto: 'a3_07',
        effects: [
          'world supply -2',
          'world folk +1'
        ],
        result: '搬粮者离开战场，外仓被争夺双方烧坏。郑雍为他们在城内找临时住处。'
      }
    ],
    art: 'load_12'
  },
  a3_07: {
    id: 'a3_07',
    title: '不肯白送的船',
    loc: '天楼围城外海',
    date: '1095年春',
    text: [
      {
        if: 'flag.a3_warehouse_won',
        text: '仓门由你的队伍控制，搬粮者有时间离开交锋处，粮袋也没有随火烧掉。'
      },
      {
        if: 'flag.a3_warehouse_lost',
        text: '你带搬粮者退入检修道，双方随后烧坏了外仓。居民活着离开，粮食的损失仍须另想办法。'
      },
      '北渡港的船主愿配合帝国封锁，要求战后优先取得天楼的贸易。谢祯从中看见大笔利润，想让你把熟悉的居民航路也交给他们控制。',
      '沈莲指出这会使所有小港都要向一家讨通行，陶敏则担心自己盼来的安全道路又换成另一种勒索。你不是两城的君主，却可以决定自己掌握的航路与船队怎样参与。',
      {
        if: 'flag.a2_soundings',
        text: '你重新测过的航段仍能使用，小船可以绕开新沙脊，船主无法谎称居民只有一条路可走。'
      },
      {
        if: 'flag.a2_departure_right',
        text: '曾获准带走工具的人已经在小港重新开工，愿意替居民船免费修补最急用的船板。'
      }
    ],
    choices: [
      {
        text: '询问沈莲对封锁的看法',
        once: true,
        if: 'party.shenlian',
        effects: [
          'approval shenlian +1'
        ],
        result: '沈莲说大船可以绕路，住在小港的人不行。她要求居民航段里也有维修点，否则所谓放行只会让坏船困在海上。'
      },
      {
        text: '以自己的经历补充双方忽略的顾虑',
        once: true,
        tag: '种族',
        if: "race == 'human'",
        effects: [
          'world accord +1'
        ],
        result: '你说起自己与其他族群共处的经历，请双方把眼前的人当作可以直接询问的人。翻译将你的话照原意说完，会谈继续进行。'
      },
      {
        text: '只提供军用航段，保留居民自主通行',
        goto: 'a3_08',
        effects: [
          'flag a3_civilian_route',
          'world folk +1',
          'rep ports -1'
        ],
        result: '北渡港船主少得一部分独占权，你的船队保留居民航段。谢祯放弃了这笔额外分成。'
      },
      {
        text: '说服船主以公开收费换长期贸易',
        check: {
          skill: 'persuasion',
          dc: 15
        },
        ok: {
          text: '各家接受公开收费，居民船不再被任意加价。',
          effects: [
            'flag a3_civilian_route',
            'world accord +1'
          ],
          goto: 'a3_08'
        },
        fail: {
          text: '一部分船主退出，你用自己船队补上必要运输。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'a3_08'
        }
      }
    ],
    art: 'load_12'
  },
  a3_08: {
    id: 'a3_08',
    title: '军队要的孩子',
    loc: '围城临时学舍',
    date: '1095年夏',
    text: [
      '混合学舍随人迁到围城附近，孩子们听得见夜里搬石的声音。军官要求把本地孩子和太阳精灵孩子分开，说这样双方家长就不敢袭击对方驻地，伐鲁纳立刻站到门口。',
      '他请你看孩子们没有收起的作业，上面还在互相改字。所谓相互担保会把学舍变成人质营，拒绝则意味着你得另找能实际保护这里的办法。',
      {
        if: 'flag.varuna_school',
        text: '有孩子认出你曾替学舍争取桌椅，请你坐到同一张桌旁，听他们说明不想分开的理由。'
      }
    ],
    choices: [
      {
        text: '请伐鲁纳讲孩子怎样看待围城',
        once: true,
        if: 'party.varuna',
        effects: [
          'approval varuna +1'
        ],
        result: '伐鲁纳说他们先担心明天有没有课，才问自己的父母站在哪边。他想让第一件事能够确定，别再让孩子替父母的旗受罚。'
      },
      {
        text: '用职业所学检查安全安排',
        once: true,
        tag: '职业',
        if: "class == 'wizard'",
        effects: [
          'world folk +1'
        ],
        result: '你把法术所学用于现场检查，指出普通人不容易发现的危险，再教负责的人怎样避开。'
      },
      {
        text: '安排双方家长共同守护，撤去扣人的理由',
        check: {
          skill: 'insight',
          dc: 15
        },
        ok: {
          text: '家长愿意轮班守门，军官承认可以不拆散孩子。',
          effects: [
            'flag a3_school_watch',
            'world accord +1'
          ],
          goto: 'a3_09'
        },
        fail: {
          text: '第一次会谈争吵起来，你留在门外守夜，等家长重新分好班。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'a3_09'
        }
      },
      {
        text: '亲自承担护校责任，不许军官带走孩子',
        goto: 'a3_09',
        effects: [
          'flag a3_school_watch',
          'rep legion -1'
        ],
        result: '你把自己的守卫安排在校门，军官暂时退开。伐鲁纳请家长一起确认守卫不能随意带人离开。'
      }
    ],
    art: 'load_12'
  },
  a3_09: {
    id: 'a3_09',
    title: '学舍里的最后决定',
    loc: '临时学舍门口',
    date: '1095年夏',
    text: [
      '军官带来正式命令，再次要求分开孩子，声称原先的口头安排无效。贾埃雷尔的使者尚未赶到，伐鲁纳请你现在作答，不要让孩子在门前等一个可能迟来的好消息。',
      '你有权以自身的职务与担保挡下命令，也可以接受扣留换取军团支持。伐鲁纳明确说，若你把学生交作人质，他就留下保护他们，不再随队前进。',
      {
        if: 'flag.a1_petitions',
        text: '地方代表按固定会面日赶来，他们要求军官受理申诉，不接受只有军中人可以解释命令。'
      },
      {
        if: 'flag.a2_school_right',
        text: '原先获准不用于征发的学册仍在，伐鲁纳把皇子的承诺当面读给军官听。'
      },
      {
        if: 'flag.a3_school_watch',
        text: '家长已经排好共同守门的班次，军官无法再说这里完全没有可靠的保护。'
      }
    ],
    choices: [
      {
        text: '拒绝人质命令，维持家长共同守护',
        goto: 'a3_10',
        effects: [
          'flag varuna_task_done',
          'quest q_varuna done',
          'rep crown -1',
          'world folk +1'
        ],
        result: '军官退回请示，学舍继续上课。伐鲁纳请家长坐在教室后面，亲眼看见自己的孩子仍能自由进出。'
      },
      {
        text: '按军令分开孩子，换取进攻支持',
        goto: 'a3_10',
        effects: [
          'flag varuna_left',
          'companion -varuna',
          'world advance +2'
        ],
        result: '孩子被带到分开的营区，伐鲁纳随他们离开。他要求军官留下探视通路，没有再把书放回你的车。'
      }
    ],
    art: 'load_12'
  },
  a3_10: {
    id: 'a3_10',
    title: '围城的代价',
    loc: '天楼东部前锋阵地',
    date: '1095年秋',
    text: [
      '泰伦的前锋占住一座临时堡垒，向水门不断推进。你去制止擅自征用居民粮船的军士，执勤的攻城法师却认为你越过军令，命护卫把你挡在阵前。',
      '涅拉尔的许可仍能让粮船通行，但必须有人把它送进阵地。你可以亲自击开护卫，迫使军官听令，也能用军中供给交换放行，让今天的居民船先走。',
      '船上的粮袋已经受潮，等待的人每隔一会儿便要换一次覆盖布。'
    ],
    choices: [
      {
        text: '突破护卫，把放行命令送到军官面前',
        combat: {
          title: 'a3_siege',
          intro: '对手占住通路，向先走近的人发起攻击。你必须亲自打开缺口，才能让身后的人继续行动。',
          enemies: [
            {
              id: 's1082_siege_mage',
              n: 1
            },
            {
              id: 's1082_guard',
              n: 1
            }
          ],
          fleeable: true,
          reward: [
            'gold +15',
            'item +healing_potion'
          ],
          win: {
            effects: [
              'flag a3_boats_released',
              'world folk +1',
              'flag a3_siege_won'
            ],
            goto: 'a3_11'
          },
          lose: {
            effects: [
              'gold -10',
              'flag a3_siege_lost'
            ],
            goto: 'a3_11'
          },
          fled: {
            effects: [
              'gold -10',
              'flag a3_siege_lost'
            ],
            goto: 'a3_11'
          }
        }
      },
      {
        text: '让出军中粮份，交换居民粮船通行',
        goto: 'a3_11',
        effects: [
          'world supply -2',
          'world folk +1'
        ],
        result: '阵地接收军粮，居民船获准驶出。你回营补办交换，涅拉尔确认这笔损失由自己负责的军仓承担。'
      }
    ],
    art: 'load_12',
    enter: [
      'level 7'
    ]
  },
  a3_11: {
    id: 'a3_11',
    title: '投降以后的人',
    loc: '前锋阵地医棚',
    date: '1095年秋',
    text: [
      {
        if: 'flag.a3_siege_won',
        text: '你打退阵地护卫，军官读过涅拉尔的许可，放行了被扣的居民粮船。'
      },
      {
        if: 'flag.a3_siege_lost',
        text: '你未能突破护卫，改把许可送到另一处接防军官手里，付出个人财物补足延迟的运输。粮船终于放行，你的伤还没有好。'
      },
      '守军伤者被带进医棚，有军官要求处死他们，理由是城墙上的抵抗让自己的部下死得太多。维利斯认出其中一个昨天已经放下兵器，把盾移到担架前。',
      '处决能换来前锋军的认同，却会毁掉你一直让人相信的投降条件。维利斯直说，他不能跟随向伤者动手的指挥者，哪怕这人曾替自己争取过土地。'
    ],
    choices: [
      {
        text: '请维利斯说明收俘的办法',
        once: true,
        if: 'party.velis',
        effects: [
          'approval velis +1'
        ],
        result: '维利斯把放械、清点伤者和通知家属分开安排，说每一步都能有人亲眼确认，军官就不容易再把失踪推成逃跑。'
      },
      {
        text: '保护已经投降的伤者，要求按约收治',
        goto: 'a3_12',
        effects: [
          'flag a3_captives_safe',
          'world folk +1',
          'rep legion -1'
        ],
        result: '军官交出伤者，由医棚继续治疗。维利斯把盾放回背后，帮最重的伤者调好担架。'
      },
      {
        text: '准许处决，把前锋军的报复当作奖赏',
        goto: 'a3_12',
        effects: [
          'flag velis_left',
          'companion -velis',
          'rep legion +2',
          'world folk -2'
        ],
        result: '军士把伤者带走，维利斯留下自己的军中通行牌，要求退出你的队伍。他带未被扣下的伤兵离开前营。'
      }
    ],
    art: 'load_12'
  },
  a3_12: {
    id: 'a3_12',
    title: '给养的分配',
    loc: '围城总粮仓',
    date: '1095年冬',
    text: [
      '围城拖到冬季，粮仓必须同时供应士兵、工匠和获准留在营区的居民。陶敏带来最后一批秋粮，希望军中先付欠款，否则她没有钱收下一季的粮。',
      '涅拉尔愿把军官的宴饮改成普通饭食，泰伦却说士气也需要奖赏。你可以核出真正急需的部分，也可以直接削去自己的奖钱，让供粮的人不必继续赊欠。'
    ],
    choices: [
      {
        text: '替易青把伤者需要的粮先送过去',
        once: true,
        if: 'party.yiqing',
        effects: [
          'approval yiqing +1'
        ],
        result: '易青给重伤者留了容易咽下的粥，谢你没有等整场争论结束。她说病人不用懂得谁赢了辩论，也应当有饭吃。'
      },
      {
        text: '按自己的主张承担额外协调',
        once: true,
        tag: '阵营',
        if: "faction == 'shelter'",
        effects: [
          'world accord +1'
        ],
        result: '你让队伍先照看没有亲属的伤者，给养者也把这部分需要单独留出。'
      },
      {
        text: '让粮仓恢复足够过冬的粮食',
        tag: '神',
        if: 'is.god && !flag.gd_a3_store',
        once: true,
        effects: [
          'flag gd_a3_store',
          'world folk +1'
        ],
        result: [
          '粮仓的秤停在最后一袋上，领粮的人还排在门外。你打开空仓，让成熟的谷物从仓底升起，直到守仓人按实际人口量出够过冬的份额。',
          '军士把秤搬到门前公开分粮，陶敏不再需要用新欠款垫付旧欠款。居民把自己的口粮带回住处，工匠也能让孩子吃饱以后再去上工。'
        ]
      },
      {
        text: '按人数和实际劳动重排粮份',
        check: {
          skill: 'investigation',
          dc: 15
        },
        ok: {
          text: '重复的领粮被撤掉，供应者拿回欠款，普通军士的饭量没有减少。',
          effects: [
            'world supply +1',
            'world folk +1'
          ],
          goto: 'a3_13'
        },
        fail: {
          text: '漏报的工队多于预想，你用自己的储备补足，才避免让居民断粮。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'a3_13'
        }
      },
      {
        text: '放弃个人军功金，先付粮商欠款',
        goto: 'a3_13',
        effects: [
          'world supply +1'
        ],
        result: '陶敏收到款后继续收粮，营地暂时不必减食。军官的宴席被你改成与士兵同样的饭菜。',
        cost: {
          gold: 20
        }
      }
    ],
    art: 'load_12'
  },
  a3_13: {
    id: 'a3_13',
    title: '船可以交，人呢',
    loc: '围城补给码头',
    date: '1096年春',
    text: [
      '泰伦要求把船与造船工匠一起划入军团，说战后还要继续向别处用兵。沈莲拿出当年的交船约定，指出上面买的是船，并没有买下造船者的余生。',
      '有学徒愿参军，有人只想回鸦老克林。你能要求军团重新询问每个人，也可以为了保住带队职位接受强制调遣。沈莲说若工匠不能选择，她会陪被带走的人讨回自由，不再同行。',
      {
        if: 'flag.gd_a3_store',
        text: '粮仓按人口发下了过冬的份额，工匠把家人的口粮装进返港的船。涅拉尔确认军中也有足够食物，无须把他们扣作交换。'
      },
      {
        if: 'flag.shenlian_school',
        text: '曾在共同教学中学会造船的工匠也来说明，他们愿接订单，却没有答应成为军团的附属。'
      },
      {
        if: 'flag.a2_compensation',
        text: '阿努查带着赔付后重新购置的工具来接工匠，返港的人至少不必空着手重新开始。'
      }
    ],
    choices: [
      {
        text: '请沈莲安排愿回港工匠的船',
        once: true,
        if: 'party.shenlian',
        effects: [
          'approval shenlian +1'
        ],
        result: '沈莲先问每个人要带哪些工具，再按实际人数排船。她说这样就能看清到底在送谁回家，不能只算腾出了多少工位。'
      },
      {
        text: '逐人询问去留，保留工匠的工具与份额',
        goto: 'a3_14',
        effects: [
          'flag shenlian_task_done',
          'quest q_shenlian done',
          'world folk +1',
          'rep legion -1'
        ],
        result: '愿参军的人自行报到，其他工匠领回工具和船坞份额。沈莲安排返港的船，再回到你的队伍。'
      },
      {
        text: '将工匠随船交给军团，完成征发',
        goto: 'a3_14',
        effects: [
          'flag shenlian_left',
          'companion -shenlian',
          'world advance +2'
        ],
        result: '军方接收工匠，沈莲跟着他们去营中申诉。她把留在船坞的钥匙托给阿努查，没有继续为你带路。'
      }
    ],
    art: 'load_12'
  },
  a3_14: {
    id: 'a3_14',
    title: '城下的挑战',
    loc: '天楼外门阵地',
    date: '1096年春',
    text: [
      '守军在外门前重新立起拒马，阻止帝国把攻城器械推近。泰伦要你领队争这段地，贾赫也来到阵前观看，他愿意亲自奖赏带兵夺阵的人。',
      '你已经从这一条路走过许多次，知道拒马后有能让平民离开的空隙。若选择进攻，必须自己控制先头队，不许他们顺着缺口追进居民屋。',
      '居民的门还半开着，有人隔着门缝观察先头军队会朝哪里走。'
    ],
    choices: [
      {
        text: '亲自夺阵，命部下止步于居民区前',
        combat: {
          title: 'a3_outergate',
          intro: '对手占住通路，向先走近的人发起攻击。你必须亲自打开缺口，才能让身后的人继续行动。',
          enemies: [
            {
              id: 's1082_local_guard',
              n: 2
            },
            {
              id: 'thug',
              n: 1
            }
          ],
          fleeable: true,
          reward: [
            'gold +15',
            'item +healing_potion'
          ],
          win: {
            effects: [
              'flag a3_gate_taken',
              'rep crown +2',
              'flag a3_outergate_won'
            ],
            goto: 'a3_15'
          },
          lose: {
            effects: [
              'gold -10',
              'flag a3_outergate_lost'
            ],
            goto: 'a3_15'
          },
          fled: {
            effects: [
              'gold -10',
              'flag a3_outergate_lost'
            ],
            goto: 'a3_15'
          }
        }
      },
      {
        text: '拒绝强攻，承担围住阵地的守夜任务',
        goto: 'a3_15',
        effects: [
          'world advance -1',
          'hp -2',
          'rep commons +1'
        ],
        result: '你带人守住两侧，留出居民通路。帝国推进得慢了，出城的人却没有被追兵截住。'
      }
    ],
    art: 'load_12'
  },
  a3_15: {
    id: 'a3_15',
    title: '皇帝与征服者',
    loc: '天楼外阵高地',
    date: '1096年夏',
    text: [
      {
        if: 'flag.a3_outergate_won',
        text: '你亲自夺下外门阵地，部下按你的命令在居民区前止步，贾赫看见了整个过程。'
      },
      {
        if: 'flag.a3_outergate_lost',
        text: '强攻没有得手，你带队撤出箭下，留下侧路让居民离开。贾赫知道你在阵前受挫，仍要求你说明接下来的办法。'
      },
      '贾赫站在能望见海面的高地，谈起从布勒瓦尔一路修来的道路。他愿意让有功的人分享新都的荣誉，也要求所有受降者承认他的统治，不接受把独立当成一项地方优惠。',
      '你可以把自己的军略直接说给他听，他会认真问细节。城里的火绳、伤兵与工匠也都是细节，皇帝是否愿听它们，要看你肯在奖赏之前为谁开口。'
    ],
    choices: [
      {
        text: '询问伐鲁纳还愿不愿替朝廷翻译',
        once: true,
        if: 'party.varuna',
        effects: [
          'approval varuna +1'
        ],
        result: '伐鲁纳愿意把难听的话也译给朝廷，只要朝廷肯听。他不愿把孩子的恐惧删成一个礼貌的问候。'
      },
      {
        text: '当众解除前锋的纵火器具',
        tag: '神',
        if: 'is.god && !flag.gd_a3_firepots',
        once: true,
        effects: [
          'flag gd_a3_firepots',
          'world folk +1'
        ],
        result: [
          '泰伦的军士抬着密封油坛经过高地，说这些只是进攻所需。你让坛口自己打开，里面的火油化成无害的清水，暗藏的引火物也失去燃性。',
          '军士只能把准备烧仓的器具放在众人面前，皇帝命人重新检查前锋任务。郑雍带来的居民亲眼看见油坛被倒空，今晚少了一处能把家烧掉的火源。'
        ]
      },
      {
        text: '呈上止损的入城安排，要求约束前锋',
        goto: 'a3_16',
        effects: [
          'flag a3_limits',
          'rep crown -1',
          'world folk +1'
        ],
        result: '贾赫允许你监督部分入城行动，提醒你也要保证军队安全。泰伦得知以后，开始另找绕过你的办法。'
      },
      {
        text: '接受新都职位，承诺亲自管好自己的辖地',
        goto: 'a3_16',
        effects: [
          'flag a3_office',
          'gold +30',
          'rep crown +2'
        ],
        result: '皇帝准你在城破后受任，你接下维护辖地的责任。郑雍请你在入城前再看一次居民仓区。'
      }
    ],
    enter: [
      'codex companions_guard'
    ],
    art: 'load_12'
  },
  a3_16: {
    id: 'a3_16',
    title: '最后的攻城图',
    loc: '天楼外营主帐',
    date: '1096年夏',
    text: [
      '多伦多尔把最后的攻城图交给你，水门、外堡和海上封锁已经彼此呼应。他不轻视守军，要求每个进攻方向都有接应，否则城门破开也可能变成困住前队的陷阱。',
      '泰伦坚持夺仓可以结束抵抗，你却发现他的图绕过了已经谈好的居民通路。要制止焚仓，必须先弄清他会从哪里进，再把自己的力量放到真正来得及的位置。',
      {
        if: 'flag.gd_a3_firepots',
        text: '泰伦重新申请引火物被皇帝的随员拦下，原先的油坛里仍是清水。多伦多尔要求他说明为何进攻图里还画着焚仓的方向。'
      }
    ],
    choices: [
      {
        text: '推演泰伦的路线，提前控制仓区通道',
        check: {
          skill: 'history',
          dc: 15
        },
        ok: {
          text: '你从调兵与补给看出他的真实方向，安排人守住居民通路。',
          effects: [
            'flag a3_teren_route',
            'world supply +1'
          ],
          goto: 'a3_17'
        },
        fail: {
          text: '佯动耗去你半天，你赶到时前锋已经接近仓区，只能把人手放到最近的门口。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'a3_17'
        }
      },
      {
        text: '亲自守在仓门，放弃其他进攻的军功',
        goto: 'a3_17',
        effects: [
          'flag a3_teren_route',
          'rep crown -1',
          'world folk +1'
        ],
        result: '你把队伍移到居民通路，留在能直接看见仓门的地方。别处的战旗向前推进，你守住自己的承诺。'
      }
    ],
    art: 'load_12'
  },
  a3_17: {
    id: 'a3_17',
    title: '日落以前',
    loc: '天楼最后一道外门',
    date: '1096年夏',
    text: [
      '帝国准备发动最后的进攻，城里的钟声让临时集市全部关门。宁照的信使与沿海船主仍在等待你的答复，已经立下的共约还来得及转成共同阻止征服的行动。',
      '泰伦则要求你按时让开仓道，说城门一破便没有再谈的机会。你站在门外，能看见双方都还握着自己的兵器，下一步必须亲手做，不能把决定留给迟来的命令。'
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
          'flag gd_from_a3'
        ]
      },
      {
        text: '召集三方，截住皇帝的东征',
        req: 'flag.xia_signal && flag.sea_route && flag.river_pact',
        reqText: '需要仙界信号、沿海航路和烟河共约',
        goto: 'rw_01',
        effects: [
          'flag rw_committed',
          'flag rw_from_a3_17'
        ]
      },
      {
        text: '继续阻止焚仓，进入正史线最后的攻城',
        goto: 'a3_18',
        effects: [
          'flag canon_committed'
        ]
      }
    ],
    art: 'load_12'
  },
  a3_18: {
    id: 'a3_18',
    title: '破门的号角',
    loc: '天楼外城',
    date: '1096年秋',
    text: [
      '号角响起，凤凰军团越过天楼外门，守军向内城退去。{?flag.a3_teren_route:你先前控制的仓道仍能通行，|你留在最近门口的人守着一条窄路，}居民抱着装有工具和食物的包袱往安全处走，争夺并没有随着一道门倒下结束。',
      '泰伦的军旗转向粮仓，严肃的人还守着内侧水门。你已经掌握能阻止两边焚毁街区的位置，必须赶在他们把互相报复变成一场大火以前到场。'
    ],
    choices: [
      {
        text: '带队赶往仓区，阻止两边纵火',
        goto: 'f_01',
        effects: [
          'level 8',
          'rest long',
          'quest q_campaign stage 4'
        ]
      }
    ],
    art: 'load_12'
  }
};
