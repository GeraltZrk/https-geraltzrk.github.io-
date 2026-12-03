// s1082 / act1.js: scene data.
export const SCENES = {
  a1_01: {
    id: 'a1_01',
    title: '换一条进山的路',
    loc: '多伦多尔前营',
    date: '1082年3月',
    text: [
      '多伦多尔把仙界北面的道路铺在桌上。这位太阳精灵工程将领曾见过帝国在山林中失利，不打算让士兵沿旧路再走一遍。他请你先查桥与水源，答应把做成的事算作你的军功。',
      '涅拉尔给来营的人补足行粮，帐外可以换药和买护具。宁照也到了，只愿讨论本地山民的处境。军官和掌院都在等同一份实地回报，想从中得到的答案却不同。'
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
        text: '领补给，去见护送工兵的老兵',
        goto: 'a1_02',
        effects: [
          'quest q_campaign stage 1',
          'item +healing_potion',
          'gold +20'
        ]
      }
    ],
    chapter: '第一幕 · 山门与军旗',
    enter: [
      'codex eastern_campaigns',
      'codex dorendor',
      'codex phoenix_empire',
      'codex first_raj'
    ],
    shop: {
      name: '前营补给商',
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
    }
  },
  a1_02: {
    id: 'a1_02',
    title: '愿意同行的人',
    loc: '前营工兵棚',
    date: '1082年3月',
    text: [
      '维利斯把断掉的矛杆削成撑棚的木桩，见你到来，先问伤者的地方是否够住。他曾随军渡过许多河，第一次见到能够把工兵、村民和军吏叫到一起的人。',
      '他提出跟你走这一程，负责带路和护住队伍，也要亲眼看看下一次胜利给服役的人留下什么。你替他把备用盾放进车里，随后一起去检查入山的桥。',
      {
        if: 'flag.p_legion_wounded',
        text: '维利斯记得你把位置留给伤者，临行前特意把备用盾擦净，放在车上最顺手的地方。'
      }
    ],
    choices: [
      {
        text: '询问维利斯想用军功换什么',
        once: true,
        if: 'party.velis',
        effects: [
          'approval velis +1'
        ],
        result: '维利斯说他想要一块能亲手耕作的田，伤兵也该分到足够生活的份额。他请你以后见到授地令时先看土地，再看印章。'
      },
      {
        text: '答应互相照应，一起去查桥',
        goto: 'a1_03',
        effects: [
          'rep legion +1'
        ]
      }
    ],
    enter: [
      'codex velis',
      {
        if: '!party.velis && !flag.velis_left',
        then: [
          'companion +velis',
          'flag met_velis',
          'quest q_velis start'
        ]
      }
    ]
  },
  a1_03: {
    id: 'a1_03',
    title: '先修哪座桥',
    loc: '仙界北缘山道',
    date: '1082年夏',
    text: [
      '山道分成两条，一条近却穿过村中水田，一条沿乱石坡绕行。军中的测量员只把路长标出来，村民请你看被近路截住的灌渠，说桥一修好，水便进不了下游田。',
      '多伦多尔愿意听新的图，但需要有人承担延迟。你可以亲自测出绕行的办法，也可以明确让军队在这里多等一天，让原来的渠保持通水。',
      '下游田里还有人等水，他们站在渠边看着测量员移动木桩。'
    ],
    choices: [
      {
        text: '凭出身经验补充现场安排',
        once: true,
        tag: '出身',
        if: "origin == 'legion'",
        effects: [
          'world supply +1'
        ],
        result: '你按军中交接习惯分清每班责任，接手的人能立即找到前一班。'
      },
      {
        text: '重测石坡，给工兵找出可行的绕路',
        check: {
          skill: 'survival',
          dc: 12
        },
        ok: {
          text: '你标出能支架的岩面，绕行的桥也能运送重车。',
          effects: [
            'flag a1_slope_route',
            'world folk +1'
          ],
          goto: 'a1_04'
        },
        fail: {
          text: '一段岩面松动，你付出修整时间才找到安全落脚处。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'a1_04'
        }
      },
      {
        text: '保留灌渠，让军团延迟一天',
        goto: 'a1_04',
        effects: [
          'world advance -1',
          'world folk +1'
        ],
        result: '军队在山道口多等了一天，村民守着仍有水流的渠，借出驮兽帮助搬料。'
      }
    ]
  },
  a1_04: {
    id: 'a1_04',
    title: '桥头的伏兵',
    loc: '北缘新桥',
    date: '1082年夏',
    text: [
      '对面山坡的武装乡兵趁工兵上桥时冲来，想烧掉尚未钉牢的桥板。他们认为只要桥不能用，帝国便会离开，桥上的工匠却已来不及退回。',
      '维利斯举盾站到第一根桥柱前，等你决定怎样让工匠脱身。你能正面夺回桥头，也可以放弃这一段新桥，把人接走以后另找路。',
      '桥柱上的绳索还够接人，工兵正等你指出应该退向哪一岸。'
    ],
    choices: [
      {
        text: '带头夺回桥头，让工兵退到身后',
        combat: {
          title: 'a1_bridge',
          intro: '对手占住通路，向先走近的人发起攻击。你必须亲自打开缺口，才能让身后的人继续行动。',
          enemies: [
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
              'world advance +1',
              'flag a1_bridge_won'
            ],
            goto: 'a1_05'
          },
          lose: {
            effects: [
              'gold -10',
              'flag a1_bridge_lost'
            ],
            goto: 'a1_05'
          },
          fled: {
            effects: [
              'gold -10',
              'flag a1_bridge_lost'
            ],
            goto: 'a1_05'
          }
        }
      },
      {
        text: '拆开桥中段，先救回工匠',
        goto: 'a1_05',
        effects: [
          'world advance -1',
          'world folk +1'
        ],
        result: '你从己岸拆开桥板，乡兵无法追过来，工匠抓着绳索回到岸上。新桥须重新修建。'
      }
    ]
  },
  a1_05: {
    id: 'a1_05',
    title: '两边的伤者',
    loc: '北缘临时医棚',
    date: '1082年秋',
    text: [
      {
        if: 'flag.a1_bridge_won',
        text: '新桥头已经被你夺回，工兵把受伤的双方一起送到医棚。'
      },
      {
        if: 'flag.a1_bridge_lost',
        text: '你带工兵退回己岸，留下的新桥被乡兵拆去。军队另找渡点，伤者先到医棚安顿。'
      },
      '易青在临时医棚里给乡兵和军团士兵一起换药。有人要求先医治军中伤者，她把刚拆开的血布给他看，请他说明谁的伤口能再等一夜。',
      '她是溪梁院的行医弟子，愿意随你往北走，寻找没有返回山门的孩子。你给她留出不受军士盘问的看诊位置，她才把药箱放上同行的车。',
      {
        if: 'flag.p_xia_healed',
        text: '被你带去包扎的帝国伤兵请人送来干净布料，易青把它留给刚送到的乡兵。'
      },
      '医棚里的年轻军士主动搬来清水，没有再追问每个人的来历。'
    ],
    choices: [
      {
        text: '询问易青为何不留在山门',
        once: true,
        if: 'party.yiqing',
        effects: [
          'approval yiqing +1'
        ],
        result: '易青说山门里有人照看病人，失散的弟子却还在军队经过的路上。她愿意照顾士兵，也请你别拿她会医治当成愿意替军队找人的证据。'
      },
      {
        text: '承认医治不按军旗分先后',
        goto: 'a1_06',
        effects: [
          'world folk +1'
        ]
      }
    ],
    enter: [
      'codex yiqing',
      'codex xianjie',
      {
        if: '!party.yiqing && !flag.yiqing_left',
        then: [
          'companion +yiqing',
          'flag met_yiqing',
          'quest q_yiqing start'
        ]
      }
    ]
  },
  a1_06: {
    id: 'a1_06',
    title: '围营里的雨水',
    loc: '仙界北部围营',
    date: '1083年春',
    text: [
      '围营下雨后积满泥水，士兵想从村井取水，村民担心井被用干。多伦多尔要求先挖排水沟，再把取水时辰分开，说军队要在这里留很久，靠抢一口井走不远。',
      '测量员请你找出沟该通往哪里。挖错方向会淹掉低处农舍，拖延则让伤员继续睡在湿地上。易青把病人的草席挪到坡上，等你给出能实行的办法。',
      {
        if: 'flag.gd_a1_water',
        text: '积水已经引向石滩，井水重新变清。剩下的是沟要怎样修整，才能让这一排屋舍长久不再受淹。'
      }
    ],
    choices: [
      {
        text: '让积水绕开屋舍，恢复干净井水',
        tag: '神',
        if: 'is.god && !flag.gd_a1_water',
        once: true,
        effects: [
          'flag gd_a1_water',
          'world folk +1'
        ],
        result: [
          '村民把最后一桶清水抬上坡，医棚下的雨水还在上涨。你走到沟边，伸手把混浊的积水引到无人耕种的石滩，井里的污泥随之离开。',
          '易青让病人先喝水，村民下来确认屋里没有再进泥。多伦多尔亲自看过新开的水道，命令军士保留村人的取水时辰。'
        ]
      },
      {
        text: '查明水流，挖沟避开农舍',
        check: {
          skill: 'nature',
          dc: 12
        },
        ok: {
          text: '沟水沿旧溪流出去，军营与农舍都不再积水。',
          effects: [
            'world supply +1',
            'flag a1_drainage'
          ],
          goto: 'a1_07'
        },
        fail: {
          text: '雨水先涌进一间空棚，你们拆去侧墙才及时导走。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'a1_07'
        }
      },
      {
        text: '雇村民按旧水道开沟',
        goto: 'a1_07',
        effects: [
          'world supply +1',
          'flag a1_drainage'
        ],
        result: '熟悉水道的人带着工兵挖通沟底，村民获得工钱，军营也能晾干被褥。',
        cost: {
          gold: 10
        }
      }
    ]
  },
  a1_07: {
    id: 'a1_07',
    title: '新的军功',
    loc: '围营指挥棚',
    date: '1083年夏',
    text: [
      '泰伦·灰槊带来一面夺下的敌旗，士兵围着他看矛上的缺口。他把旗交给将领，随即邀你带小队攻击一座外堡，说只要夺下高处，主军就不用继续挨箭。',
      '他愿意把阵地的功劳记在你的名下，也要你在最危险的坡上先走。维利斯检查坡图，指出堡前有一条可供隐蔽的干沟，攻下以后必须让人及时接防。',
      {
        if: 'flag.gd_a1_water',
        text: '医棚已挪回干地，易青请人送来新打的井水。村民按自己的时辰取水，清沟仍把雨水引到无人居住的地方。'
      }
    ],
    choices: [
      {
        text: '接受领队任务，约定夺堡后的接防',
        goto: 'a1_08',
        effects: [
          'flag a1_command',
          'rep legion +1'
        ],
        result: '泰伦给你调来接防的人手，答应只要你发出信号便向前推进。'
      },
      {
        text: '要求先侦察干沟，再答应进攻',
        goto: 'a1_08',
        effects: [
          'world advance -1',
          'world supply +1'
        ],
        result: '泰伦催得很急，仍给了你一次侦察的时间。接防军士跟着你认清了信号位置。'
      }
    ]
  },
  a1_08: {
    id: 'a1_08',
    title: '干沟里的箭',
    loc: '外堡坡下',
    date: '1083年夏',
    text: [
      '干沟尽头有折断的箭杆和新翻的泥，守堡者已经发现这里能藏人，在出口埋了尖桩。泰伦的先头队等着你的手势，贸然抬手便会把他们送进射界。',
      '你伏在沟壁旁，能看见守军换箭时露出的空隙。绕到另一侧会慢一些，却能让带盾的人先站稳。你必须选定一条自己敢带队走的路线。',
      '队尾的盾手压低呼吸，始终留着一条能够退回去的沟沿。'
    ],
    choices: [
      {
        text: '拆开尖桩，借换箭的空隙通过',
        check: {
          skill: 'sleight',
          dc: 13
        },
        ok: {
          text: '你移开尖桩，让队伍在换箭时逐个穿过。',
          effects: [
            'flag a1_clean_approach',
            'world advance +1'
          ],
          goto: 'a1_09'
        },
        fail: {
          text: '桩尖割破手掌，你改从沟侧带人通过，没有把队伍留在出口。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'a1_09'
        }
      },
      {
        text: '绕到背坡，让盾手先占住落脚处',
        goto: 'a1_09',
        effects: [
          'world supply -1',
          'rep legion +1'
        ],
        result: '队伍多走了山路，盾手却能在冲锋前站稳。泰伦看见你们的旗，派人接住退路。'
      }
    ]
  },
  a1_09: {
    id: 'a1_09',
    title: '亲手拿下的外堡',
    loc: '仙界北部外堡',
    date: '1083年夏',
    text: [
      '堡门前的守军把长矛架在缺口里，墙上的射手守住了退路。你已把小队带到足够近的地方，身后就是约定接防的军士，下一步不能再请别人替你作主。',
      '泰伦从侧翼推进，留下正门给你。你可以亲自突破缺口，也可以带人拖走门前的支架，使守军失去遮护，逼他们在主军到来前撤出。',
      {
        if: 'flag.a1_slope_route',
        text: '先前绕开水田修出的路送来了补给，农户的驮兽也帮接防军士赶到阵前。'
      },
      {
        if: 'flag.a1_clean_approach',
        text: '你拆开的尖桩已经搬到一旁，小队可以集中力量冲过出口，不必先承受埋伏。'
      },
      '后队已经停止呼喊，只等你让他们看清该往哪里使力。'
    ],
    choices: [
      {
        text: '领队突破缺口，夺取堡门',
        combat: {
          title: 'a1_fort',
          intro: '对手占住通路，向先走近的人发起攻击。你必须亲自打开缺口，才能让身后的人继续行动。',
          enemies: [
            {
              id: 'thug',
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
              'flag a1_fort_taken',
              'world advance +2',
              'flag a1_fort_won'
            ],
            goto: 'a1_10'
          },
          lose: {
            effects: [
              'gold -10',
              'flag a1_fort_lost'
            ],
            goto: 'a1_10'
          },
          fled: {
            effects: [
              'gold -10',
              'flag a1_fort_lost'
            ],
            goto: 'a1_10'
          }
        }
      },
      {
        text: '拉倒门前支架，迫使守军撤退',
        check: {
          skill: 'athletics',
          dc: 13
        },
        ok: {
          text: '支架倒下，守军退向后门，你带人占住堡门。',
          effects: [
            'flag a1_fort_taken',
            'world advance +1'
          ],
          goto: 'a1_10'
        },
        fail: {
          text: '你拖倒支架时受伤，接防军士及时接手，外堡仍被夺下。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'a1_10'
        }
      }
    ]
  },
  a1_10: {
    id: 'a1_10',
    title: '皇子的翻译',
    loc: '外堡会谈室',
    date: '1083年秋',
    text: [
      {
        if: 'flag.a1_fort_won',
        text: '你亲手夺下堡门，接防军士按照约定进入外堡。'
      },
      {
        if: 'flag.a1_fort_lost',
        text: '你被守军逼到坡下，接防军士从你已经探过的干沟绕入，才使外堡最终落入帝国手中。贾埃雷尔先问你的伤势，没有把这次失利改说成个人胜利。'
      },
      '贾埃雷尔来到刚夺下的外堡，请被俘者说清守城的缘由。这位皇子擅长交涉，身旁的虎人学者伐鲁纳把抱怨与拒绝逐句译完，没有替皇子挑好听的话。',
      '皇子问你外堡附近的人怎样才能继续耕作，允许你提出限制征粮的办法。伐鲁纳请求跟随你查各地实际情况，免得会谈中的好话走不出这间屋。'
    ],
    choices: [
      {
        text: '以自己的经历补充双方忽略的顾虑',
        once: true,
        tag: '种族',
        if: "race == 'elf'",
        effects: [
          'world accord +1'
        ],
        result: '你说起自己与其他族群共处的经历，请双方把眼前的人当作可以直接询问的人。翻译将你的话照原意说完，会谈继续进行。'
      },
      {
        text: '带伐鲁纳同行，让他看见会谈以外的人',
        goto: 'a1_11',
        effects: [
          'rep crown +1',
          'world accord +1'
        ]
      }
    ],
    enter: [
      'codex jaerel',
      'codex harimari',
      'codex varuna',
      {
        if: '!party.varuna && !flag.varuna_left',
        then: [
          'companion +varuna',
          'flag met_varuna',
          'quest q_varuna start'
        ]
      }
    ],
    art: 'ev_sun_cult_debate'
  },
  a1_11: {
    id: 'a1_11',
    title: '不能割掉的庄稼',
    loc: '外堡周边田地',
    date: '1084年春',
    text: [
      '军粮队准备把尚未成熟的庄稼连秆割走，拿嫩穗充粮、青秆喂驮兽，农户拿出贾埃雷尔答应留种的口头承诺。收粮军吏说自己只认驻营的命令，伐鲁纳便请他亲自去看尚未成熟的谷粒。',
      '涅拉尔肯听补救方案，但要求军队今天仍能吃到粮。陶敏是一名愿和帝国做生意的粮商，她可以赊出仓里的余粮，前提是以后有人保证她能沿大道运货。'
    ],
    choices: [
      {
        text: '按自己的主张承担额外协调',
        once: true,
        tag: '阵营',
        if: "faction == 'conquest'",
        effects: [
          'world accord +1'
        ],
        result: '你要求把驻军的稳定与田地的收成一起算进功绩，军官接受按这两项核验。'
      },
      {
        text: '协调赊粮与通行，保留下季种子',
        check: {
          skill: 'persuasion',
          dc: 13
        },
        ok: {
          text: '陶敏放出余粮，军粮队撤出田地，农户留下种子。',
          effects: [
            'flag a1_seed_saved',
            'world folk +1'
          ],
          goto: 'a1_12'
        },
        fail: {
          text: '军吏要求你拿个人报酬补差，你们仍保住了未熟的庄稼。',
          effects: [
            'hp -2',
            'world supply -1',
            'flag a1_seed_saved'
          ],
          goto: 'a1_12'
        }
      },
      {
        text: '用自己的报酬买粮，先让收割停下',
        goto: 'a1_12',
        effects: [
          'world folk +1',
          'flag a1_seed_saved'
        ],
        result: '陶敏按市价交粮，收粮队带着粮袋回营。农户不必为今天的军粮失去明年的收成。',
        cost: {
          gold: 15
        }
      }
    ]
  },
  a1_12: {
    id: 'a1_12',
    title: '皇帝视察',
    loc: '仙界围营大道',
    date: '1084年夏',
    text: [
      '贾赫亲自来到围营，骑兵在道旁列队，多伦多尔带他看新修的道路和外堡。皇帝问起是谁领队夺门，随后把你的名字叫到面前，愿给你独立带队的职位。',
      '你能看见帝国吸引人的理由：有报酬、有道路，也有一位会听具体军略的统治者。宁照站在营门外，想探探是否还有议降的余地，他担心这些井然有序的工程最终只会让军队更容易留下。'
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
          'flag gd_from_a1'
        ]
      },
      {
        text: '接受职位，请求同时保障驻地居民',
        goto: 'a1_13',
        effects: [
          'rep crown +2',
          'gold +30',
          'flag a1_rank'
        ],
        result: '贾赫准你领队，让你把保障居民的办法交给军需官执行。宁照请你别只在授职时说这句话。'
      },
      {
        text: '谢绝授职，要求继续作为两方联络人',
        goto: 'a1_13',
        effects: [
          'rep crown -1',
          'world accord +1'
        ],
        result: '贾赫允许你继续传话，提醒你帝国不会因此放弃进军。宁照邀请你参加下一次山门议事。'
      }
    ],
    enter: [
      'codex jaher',
      'level 3'
    ],
    art: 'ev_war_elephant'
  },
  a1_13: {
    id: 'a1_13',
    title: '仍在开门的高庙',
    loc: '围营附近高庙外',
    date: '1084年秋',
    text: [
      '地方人带你到高庙外避雨，壁画上有不同的人围着讲道者交谈。伐鲁纳说高等哲学重视人在世间求道的方法，不能把每一座高庙都解释成等待皇帝来证明自己的预言。',
      '军中神职希望借一段画说明太阳的统治，本地讲师要求先译完整再讨论。你可以帮双方按图说话，也可以明确不许把讲道变成征粮的依据。',
      {
        if: 'flag.gd_a1_heal',
        text: '挑夫的腿已经愈合，挡门的征粮车也被移开。讲师与神职仍等着你帮他们按图说话。'
      }
    ],
    choices: [
      {
        text: '用职业所学检查安全安排',
        once: true,
        tag: '职业',
        if: "class == 'cleric'",
        effects: [
          'world folk +1'
        ],
        result: '你把宗教所学用于现场检查，指出普通人不容易发现的危险，再教负责的人怎样避开。'
      },
      {
        text: '让庙外受伤的人立刻康复',
        tag: '神',
        if: 'is.god && !flag.gd_a1_heal',
        once: true,
        effects: [
          'flag gd_a1_heal',
          'world folk +1'
        ],
        result: [
          '争论还在继续，一名摔伤的挑夫被抬到门旁，腿骨隔着衣服弯成不自然的角度。你走过去扶正伤腿，让伤处在众人眼前愈合。',
          '挑夫自己站起来，走回担子旁试着抬起它。讲师为他让开讲席，军中神职也停止争辩，先把挡在门口的征粮车移走。'
        ]
      },
      {
        text: '读清壁画层次，分开旧文与新解释',
        check: {
          skill: 'religion',
          dc: 13
        },
        ok: {
          text: '讲师确认了你的区分，神职同意把争论留在公开讲席。',
          effects: [
            'world accord +1'
          ],
          goto: 'a1_14'
        },
        fail: {
          text: '你认不全旧文，请两位讲师当场校读，讨论多占用一天。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'a1_14'
        }
      },
      {
        text: '允许讲道，禁止借讲道强征财物',
        goto: 'a1_14',
        effects: [
          'rep commons +1',
          'rep crown -1'
        ],
        result: '军吏收回借宗教名义征粮的要求，两位讲师仍可在庙外辩论。居民留下来听完各自的解释。'
      }
    ],
    enter: [
      'codex high_philosophy',
      'codex high_temples'
    ],
    art: 'ev_sun_cult_debate'
  },
  a1_14: {
    id: 'a1_14',
    title: '不肯离开的医棚',
    loc: '傲山外围坡地',
    date: '1085年春',
    text: [
      '围军向傲山靠近，一座医棚挡在预定的石料堆场上。泰伦要求把棚拆走，易青请他先拿来足够的担架，因为棚里有不能行走的人。',
      '守在棚旁的武装者误以为军队要烧棚，举弓拦住工兵。再拖下去双方都会把对方当成敌人，你可以压住最先动手的人，也可以把堆场移到更远的地方。',
      {
        if: 'flag.gd_a1_heal',
        text: '被你治好的挑夫赶来帮忙抬担架，走上坡时没有跛。他告诉医棚的人，自己的腿已经能受力，今天愿意替别人走这一段路。'
      },
      '棚里有人听见弓弦响，伸手抓住医者的衣袖，不敢再出声。'
    ],
    choices: [
      {
        text: '挡开最先冲来的武装者，护住医棚',
        combat: {
          title: 'a1_shelter',
          intro: '对手占住通路，向先走近的人发起攻击。你必须亲自打开缺口，才能让身后的人继续行动。',
          enemies: [
            {
              id: 'thug',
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
              'world folk +1',
              'flag a1_shelter_won'
            ],
            goto: 'a1_15'
          },
          lose: {
            effects: [
              'gold -10',
              'flag a1_shelter_lost'
            ],
            goto: 'a1_15'
          },
          fled: {
            effects: [
              'gold -10',
              'flag a1_shelter_lost'
            ],
            goto: 'a1_15'
          }
        }
      },
      {
        text: '命工兵另选堆场，自己承担延误',
        goto: 'a1_15',
        effects: [
          'world advance -1',
          'world folk +1'
        ],
        result: '堆场移到更远的坡上，医棚留在原地。武装者收起弓，主动帮工兵抬走已经送来的石料。'
      }
    ]
  },
  a1_15: {
    id: 'a1_15',
    title: '可以兑付的赏赐',
    loc: '傲山围营',
    date: '1085年夏',
    text: [
      {
        if: 'flag.a1_shelter_won',
        text: '武装者被你隔开，医棚的人平安转移到双方都能看见的位置。'
      },
      {
        if: 'flag.a1_shelter_lost',
        text: '你受伤后退到医棚侧面，易青安排伤者撤走，军队最终换了堆场。你没有夺下阵地，却没有把伤者留在争斗中。'
      },
      '泰伦带着酒来祝贺你，说你在外堡与医棚前承担的事让士兵记住了你。他给出更大的奖赏：傲山投降以后，你能优先挑一处驻所，带队留在那里，而不用继续跟军队走。',
      '维利斯看着奖赏里列出的土地，问原来住在那里的人会去哪。泰伦回答可以另行安排，没有说由谁给他们房屋。你离真正拥有一处家业很近，也离赶走别人的家很近。',
      {
        if: 'flag.a1_drainage',
        text: '新排水沟使围营免于积水，医棚保住了干燥的床位，泰伦也承认这项工程减少了减员。'
      }
    ],
    choices: [
      {
        text: '接受赏赐，但要求住户有权拒绝搬迁',
        goto: 'a1_16',
        effects: [
          'flag a1_grant_limited',
          'rep crown +1',
          'world folk +1'
        ],
        result: '泰伦把优先挑地改成与住户协商租用，你仍获得一份收入，却不能随意赶人。'
      },
      {
        text: '放弃驻所，把奖赏换作伤兵给养',
        goto: 'a1_16',
        effects: [
          'rep legion +1',
          'item +healing_potion 2'
        ],
        result: '伤兵领到多出的药物与口粮，泰伦承认这是你的军功，只说下一次未必还愿替你换。'
      }
    ]
  },
  a1_16: {
    id: 'a1_16',
    title: '失散的弟子',
    loc: '傲山附近旧磨坊',
    date: '1085年秋',
    text: [
      '易青在磨坊找到离开溪梁院的弟子，他们替军队搬过粮，又因怕被迫继续服役躲在这里。最小的孩子问她能否带书回去，背篓里还装着捡来的半本课本。',
      '涅拉尔同意让他们离开工队，但要有人证明他们愿意回院读书，不能借机把壮年工人都藏进山门。易青请你当面说明自己找到的究竟是谁。',
      '孩子把课本翻到自己写过的那页，请你先看上面的名字。'
    ],
    choices: [
      {
        text: '核对孩子与家属，让他们返回学舍',
        check: {
          skill: 'investigation',
          dc: 13
        },
        ok: {
          text: '家属与弟子认清彼此，工队放人，易青带他们回到有先生的地方。',
          effects: [
            'flag yiqing_found',
            'quest q_yiqing stage 2',
            'world folk +1'
          ],
          goto: 'a1_17'
        },
        fail: {
          text: '你花了更多路费请来家属，最终仍把孩子从工队带走。',
          effects: [
            'flag yiqing_found',
            'quest q_yiqing stage 2',
            'hp -2',
            'world supply -1'
          ],
          goto: 'a1_17'
        }
      },
      {
        text: '以自己的军中身份为孩子作保',
        goto: 'a1_17',
        effects: [
          'flag yiqing_found',
          'quest q_yiqing stage 2',
          'rep legion -1',
          'world folk +1'
        ],
        result: '军吏把失去劳力的抱怨留给你，孩子们得到回院的许可。易青把那半本课本包好放进药箱。'
      }
    ]
  },
  a1_17: {
    id: 'a1_17',
    title: '投降以前的条件',
    loc: '傲山议事外院',
    date: '1086年春',
    text: [
      '傲山开始谈判，宁照被请来说明附近山民的要求。有人愿意用军中订单换稳定的生计，有人要军队离开教院，也有人已经收拾行李，不相信任何条款。',
      '多伦多尔接受逐项讨论，只不接受继续武装抵抗。你得帮双方把还能实行的事说清，让收徒、医治与土地分别有负责的人，不能用一句宽待全部代替。'
    ],
    choices: [
      {
        text: '询问伐鲁纳怎样看待投降条款',
        once: true,
        if: 'party.varuna',
        effects: [
          'approval varuna +1'
        ],
        result: '伐鲁纳说应先让最容易被忽略的人看懂条款，再让他们知道该找谁。只靠皇子的名声，下一任军官就可以推说不知。'
      },
      {
        text: '把住处、医治与收徒权分别谈定',
        check: {
          skill: 'persuasion',
          dc: 14
        },
        ok: {
          text: '双方同意分别安排驻军、医棚和教院，宁照能当面向山民解释。',
          effects: [
            'flag a1_terms',
            'world accord +1'
          ],
          goto: 'a1_18'
        },
        fail: {
          text: '议事拖到夜间，你放弃一部分军中补助换取清楚的条款。',
          effects: [
            'hp -2',
            'world supply -1',
            'flag a1_terms'
          ],
          goto: 'a1_18'
        }
      },
      {
        text: '先保留医治与收徒，放弃军中的额外优惠',
        goto: 'a1_18',
        effects: [
          'world folk +1',
          'rep crown -1',
          'flag a1_terms'
        ],
        result: '额外优惠被撤回，医棚和学舍得到明确保护。宁照答应把谈定的内容逐户说明。'
      }
    ],
    art: 'ev_sun_cult_debate'
  },
  a1_18: {
    id: 'a1_18',
    title: '傲山的信号旗',
    loc: '傲山议事院外',
    date: '1086年春',
    text: [
      '宁照在会谈后取出一面信号旗，说愿意维持联系的门人认得它。他们愿在居民遭到违约征发时接应，却不能只替你冒险，你也得公开承认求援者有拒绝军团征用的权利。',
      '军中的旗官就在附近，听见以后会把你的话报上去。你可以让这份约定成立，也可以继续只做获准的联络人。两条路都有现实的好处，不能假装无人付出代价。'
    ],
    choices: [
      {
        text: '承认求援权，接下仙界信号旗',
        goto: 'a1_19',
        effects: [
          'flag xia_signal',
          'item +s1082_signal',
          'quest q_compact start',
          'quest q_compact stage 1',
          'rep legion -2',
          'world accord +1'
        ],
        result: '宁照把旗交给你，派人去通知愿守约的门人。旗官记住你的公开答复，军中对你多了一层提防。'
      },
      {
        text: '保留军中职权，暂不接下信号旗',
        goto: 'a1_19',
        effects: [
          'rep legion +1',
          'gold +15'
        ],
        result: '宁照把旗收回，仍愿替你联系病人。军中继续信任你的联络身份。'
      }
    ]
  },
  a1_19: {
    id: 'a1_19',
    title: '打开的城门',
    loc: '傲山城门',
    date: '1086年夏',
    text: [
      '傲山的门向军团打开，士兵先检查门楼，再让粮车通过。城里的人站在自家门前，听你读出谈定的条款，有人终于放下包袱，有人仍要离开。',
      '一个军士试图征走住户的驮兽，维利斯让他先拿出规定的补偿。宁照留在门旁，逐一接住来问的人。今天的胜利已经发生，如何执行承诺仍要靠站在这里的人。',
      '粮车在门内停下，让牵着驮兽的住户有时间讲清自己的要求。',
      {
        if: 'flag.a1_terms',
        text: '宁照请驻营军吏当面重申医棚和教院的保护条款，再领着不识字的住户去认各自能找的人。你们在外院谈定的条件，今天终于有了可以追问的对象。'
      },
      {
        if: 'flag.gd_a1_grain',
        text: '被强征的粮袋已回到各家车上，欠款也当众补发。门边仍要有人监督入城，按条款纠正征用。'
      }
    ],
    choices: [
      {
        text: '归还被强征的粮，让每户看清自己的份',
        tag: '神',
        if: 'is.god && !flag.gd_a1_grain',
        once: true,
        effects: [
          'flag gd_a1_grain',
          'world folk +1'
        ],
        result: [
          '居民排队申诉，库房的军士说混装以后已经分不清哪袋归谁。你走进库中，让被强征的粮袋各自回到原来主人的车上。',
          '各家打开袋口核认，连被剪断的封绳也恢复在原处。军吏不能再说无法查清，当众补发了自愿卖粮者的欠款。'
        ]
      },
      {
        text: '亲自监督入城，按条款纠正征用',
        goto: 'a1_20',
        effects: [
          'world folk +1',
          'rep legion +1'
        ],
        result: '补偿交给兽主以后，军士才牵走驮兽。粮车继续通过，住户看见至少这一条确实有人负责。'
      },
      {
        text: '随先头队巡街，把违约者交给军吏',
        goto: 'a1_20',
        effects: [
          'world advance +1',
          'rep crown +1'
        ],
        result: '巡街队制止了几处抢占屋舍，军吏接手处理。宁照要求审理时也让屋主到场。'
      }
    ],
    enter: [
      'codex aoshan'
    ]
  },
  a1_20: {
    id: 'a1_20',
    title: '军功宴上的空位',
    loc: '傲山军营',
    date: '1086年夏',
    text: [
      '军功宴给你留了座位，空出的几把椅子属于没有等到城门打开的人。泰伦敬酒时说围城到此结束，维利斯则把伤兵的份额带回医棚，不肯让席上的热闹替他们领赏。',
      '贾埃雷尔想听你对新驻军的建议，伐鲁纳提醒他还欠地方一次公开讲学。你能用这次见面的机会争取岗位，也能争取让承诺继续有人过问的渠道。',
      {
        if: 'flag.gd_a1_grain',
        text: '几户农人带来用归还粮食做的饭，请伤兵也尝一些。他们把来年种子留好，确认军士没有再来收回。'
      }
    ],
    choices: [
      {
        text: '询问易青下一年是否回山',
        once: true,
        if: 'party.yiqing',
        effects: [
          'approval yiqing +1'
        ],
        result: '易青说她要先把孩子安顿好，再决定走多远。她请你记住自己答应过的收徒权，不要到了下一座城便嫌山门的来信烦。'
      },
      {
        text: '陪维利斯把宴上的热饭送去医棚',
        once: true,
        if: 'party.velis',
        effects: [
          'approval velis +1'
        ],
        result: '伤兵吃上仍然热的饭，维利斯向你介绍其中几个人。他说他们不需要被描绘成永远勇敢的人，只需要服役结束后仍有人肯接纳。'
      },
      {
        text: '询问伐鲁纳愿意留下什么',
        once: true,
        if: 'party.varuna',
        effects: [
          'approval varuna +1'
        ],
        result: '伐鲁纳想办一间混合学舍，让军人的孩子也读本地人的书。他说学舍开起来以后，皇子的善意才有机会变成每天都要遵守的习惯。'
      },
      {
        text: '要求常设地方申诉的会面日',
        goto: 'a1_21',
        effects: [
          'world accord +1',
          'flag a1_petitions'
        ],
        result: '皇子同意让地方代表定期来营，指定翻译接待。宁照不再需要每次托关系找人。'
      },
      {
        text: '争取独立领队，答应约束自己的军士',
        goto: 'a1_21',
        effects: [
          'rep crown +1',
          'gold +25',
          'flag a1_command'
        ],
        result: '你得到实际带队的职权，也领到给队伍发饷的责任。泰伦提醒你，部下犯事会先找领队的人。'
      }
    ]
  },
  a1_21: {
    id: 'a1_21',
    title: '军队休整以后',
    loc: '傲山南路',
    date: '1086年秋',
    text: [
      '第二次仙界战役结束，军队准备休整，部分人返回盖邦，部分人留下看守新占的道路。你沿路看见工坊重新开火，农户也开始把粮挑进军市。',
      '涅拉尔交给你海边建港的任务，说陆路供应不了越来越长的远征。来自鸦老克林的谢祯愿意谈，前提是工匠能知道建好的船坞归谁。沈莲已经先去查看海岸。',
      {
        if: 'flag.gd_a1_bridge',
        text: '村桥已经重新承重，农户的牛车和工兵的满载车陆续通过。海边的建港差事仍等你回话。'
      }
    ],
    choices: [
      {
        text: '修复被军车压坏的村桥',
        tag: '神',
        if: 'is.god && !flag.gd_a1_bridge',
        once: true,
        effects: [
          'flag gd_a1_bridge',
          'world folk +1'
        ],
        result: [
          '农户把粮车停在断桥前，一边是急着出售的谷物，一边是等待维修的工兵。你扶起倒在河里的桥墩，让石块重新咬合成能承重的桥面。',
          '农户先牵牛通过，工兵随后推过满载的车，桥面没有晃动。多伦多尔派来的测量员取消征发村木的命令，把工匠留给修屋。'
        ]
      },
      {
        text: '接受建港差事，把山门约定带到海边',
        goto: 'a1_22',
        effects: [
          'quest q_campaign stage 2',
          'world supply +1'
        ],
        result: '你安排人继续接山门的消息，自己带着测量工具与工匠往海边去。'
      }
    ]
  },
  a1_22: {
    id: 'a1_22',
    title: '望见海岸',
    loc: '鸦老克林外海岸',
    date: '1086年冬',
    text: [
      '山路在海岸尽头展开，鸦老克林的船只沿浅湾停泊。沈莲在一块高地上点着灯，指给你看适合修船坞的入口，也指向那些已经有人居住的屋。',
      '这座帝国新建的补给基地将帮助军团继续东进，粮食、船材与工钱都会从这里经过。你在山里争取的权利要跟着人一起到海边，不能只留在一张旧约定里。',
      {
        if: 'flag.gd_a1_bridge',
        text: '沿路的粮车已经通过你修好的村桥，农户按自己的价钱出售粮食，没有为供军另拆屋梁。'
      }
    ],
    choices: [
      {
        text: '下到港口，和工匠一起开始下一程',
        goto: 'a2_01',
        effects: [
          'level 4',
          'rest long',
          'gold +30'
        ]
      }
    ],
    enter: [
      'codex arawkelin'
    ]
  }
};
