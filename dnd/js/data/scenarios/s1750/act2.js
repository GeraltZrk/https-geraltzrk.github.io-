// s1750 / act2.js: scene data.
export const SCENES = {
  a2_01: {
    id: 'a2_01',
    title: '往来之间',
    loc: '罗祆湾 · 长归号',
    date: '1755年4月3日',
    text: [
      '自1753年夏天商量远航以来，又经过近两年的准备和短航，长归号终于驶向更远的鸦老克林。那是连接罗祆与烟州海路的港口，能修船、买木料，也聚集着不同国家的商人。巨港城的公司驻军越来越多，独立船主的货源不能只靠一家。',
      '船上装着瓷器、药草和沿岸接来的旅客。闻澜把各港要交接的货物说明白，阿蒂拉则第一次离开自己熟悉的河口这么远。你们此行不必抛弃过去的合作，却要弄清楚，没有公司的命令，这条船还能不能走下去。',
      {
        if: 'is.immortal',
        text: '你看着阿蒂拉教新人辨认水色，他鬓边已经添了白发。几年的航行改变了许多人的动作，你的身体仍保持着出发时的样子。'
      },
      {
        if: 'flag.fleet_contacts',
        text: '此前联络的独立船主派来一名水手，准备把沿途修船和补给的办法带回去。'
      }
    ],
    choices: [
      {
        text: '把沿途船主介绍给彼此，扩展共同货源',
        goto: 'a2_02',
        effects: [
          'rep seafarers +1',
          'world trade +1'
        ],
        result: '水手把各港熟悉的人介绍给同行，新的联系不再只掌握在某一个代理手里。'
      },
      {
        text: '先履行已有交货，建立可靠的外港信誉',
        goto: 'a2_02',
        effects: [
          'rep foreign +1',
          'gold +15'
        ],
        result: '约定的货物依次交到收货人手里，长归号得到一笔足够支付停港的收入。'
      }
    ],
    chapter: '第二幕 · 谁能封住海口',
    first: [
      'codex arawkelin',
      'quest q_main stage 5'
    ]
  },
  a2_02: {
    id: 'a2_02',
    title: '修船的人',
    loc: '鸦老克林 · 东船台',
    date: '1755年4月19日',
    text: [
      '鸦老克林的东船台靠着宽阔的卸货坡，工人正在把不同船上的木料分开。矮人船匠多林检查长归号的接环，指出其中一处虽然还能受力，继续远航却会把新帆也拖坏。',
      '他受雇修过公司的炮舰，也修过运粮的小船，做工时同样仔细。听到你们来自巨港城，多林问起外沙洲炮垒的情况，那里的某些绞盘是他早年设计的。你可以帮他检查船具，也可以安排工人先处理最紧急的一处。',
      {
        speaker: '多林',
        text: '要换的东西我会指给你看，不要换的也一样。别只因为怕沉船，就让人把整艘船的零件都卖给你。'
      }
    ],
    choices: [
      {
        text: '和多林一起检查受力，确定真正要换的部件',
        check: {
          skill: 'investigation',
          dc: 13,
          party: true,
          alt: [
            'arcana'
          ]
        },
        ok: {
          text: '你们找出开裂的接环，只更换必要的部件。省下的木料可以留给其他船，多林愿意随你回去看旧炮垒。',
          goto: 'a2_03',
          effects: [
            'approval dorin +1',
            'gold +10',
            'flag coupler_known'
          ]
        },
        fail: {
          text: '你误把一处正常磨损当成裂痕，多林让你再看断面的颜色。修理仍完成了，只是多耗了一批工时。',
          goto: 'a2_03',
          effects: [
            'gold -10',
            'flag coupler_known'
          ]
        }
      },
      {
        text: '先让工匠修好关键部位，替他们安排补给',
        goto: 'a2_03',
        effects: [
          'approval dorin +1',
          'world trade +1',
          'flag coupler_known'
        ],
        result: '工匠不必离开船台找饭和工具，修理顺利进行。多林向你讲清接环怎样承重，也答应一起回巨港城。'
      }
    ],
    first: [
      'companion +dorin',
      'quest q_dorin start',
      'codex dorin'
    ]
  },
  a2_03: {
    id: 'a2_03',
    title: '市场里的世界',
    loc: '鸦老克林 · 河口集市',
    date: '1755年4月21日',
    text: [
      '集市里既有从罗祆来的瓷器，也有阳洲咖啡、烟州茶和坎诺的金属工具。克林人、半精灵和远来的水手在摊位间谈价，地方讲学者与揭秘教的传教者则在屋檐下争论，为什么知识和信仰会使人过得更好。',
      '一名买手想把长归号的全部货一起包下，要求船员以后只在他指定的店采购。另几家店愿意分散供货，却需要有人逐一验货。你能让这趟交易更省事，也能花工夫留下多个可靠联系，收益和麻烦都看得见。',
      {
        if: 'is.halfelf',
        text: '集市的半精灵商人请你参加他们的同行茶会，愿意在那里为你引荐分售货物的买家。'
      }
    ],
    choices: [
      {
        text: '逐项验货和议价，留下可长期合作的商家',
        check: {
          skill: 'insight',
          dc: 13,
          party: true,
          alt: [
            'investigation'
          ]
        },
        ok: {
          text: '你辨出掺杂的茶与受潮的木料，最后选定几家愿意公开货质的商家。以后采购不必只依赖一人。',
          goto: 'a2_04',
          effects: [
            'flag foreign_supply',
            'rep foreign +1',
            'world trade +1'
          ]
        },
        fail: {
          text: '你漏掉一批受潮木料，多林发现后帮助更换。供应关系仍建起来，但少了一部分原本能谈到的折价。',
          goto: 'a2_04',
          effects: [
            'flag foreign_supply',
            'gold -10'
          ]
        }
      },
      {
        text: '接受这一航的整批交易，保留以后重新选择的权利',
        goto: 'a2_04',
        effects: [
          'gold +20',
          'rep foreign +1'
        ],
        result: '买手接受只限这一航的合作，货物很快结清。你们拿到修船与补给的钱，没有交出永久采购权。'
      },
      {
        text: '接受半精灵商人的茶会邀请，商谈分售',
        goto: 'a2_04',
        tag: '半精灵',
        if: 'is.halfelf',
        effects: [
          'rep foreign +2',
          'flag foreign_supply'
        ],
        result: '你按各商家的需要分配货物，把能互补的供货者介绍给彼此。长归号有了几处独立可用的货源。'
      }
    ],
    first: [
      'codex arawkelin_cultures',
      'codex ravelian'
    ]
  },
  a2_04: {
    id: 'a2_04',
    title: '船台之间',
    loc: '鸦老克林 · 东船台',
    date: '1755年4月下旬',
    text: [
      '长归号需要等新帆具装好，多林替你们找了一间靠近船台的屋子。附近船主带来各自的修船安排，也有人想谈俱茶租约的便利与限制。',
      {
        if: '!flag.supply_convoy_saved && !flag.supply_people_saved',
        text: '外海那支补给队迟迟未归，等船的工人请你们帮忙出海找人。'
      },
      {
        if: 'flag.supply_convoy_saved',
        text: '获救的补给船已经回港，船员卸下粮食与木料，船台上的人终于领到了等候的材料。'
      },
      {
        if: 'flag.supply_people_saved && !flag.supply_convoy_saved',
        text: '接应的小艇带着补给队的船员回港，伤者被抬进棚里。重货留在外海，修船的人需要另找木料。'
      },
      '闻澜也想找带回烟州消息的人，你可以在停港期间逐一去看。商人伊莎贝尔的代理愿意卖补给，价格和条件都写得明白。忙完以后有地方长休，离港的日子由你们自己安排，不必赶着把每件事都办完。'
    ],
    choices: [
      {
        text: '去帮助独立船长贝拉修桅',
        goto: 'a2_05',
        if: '!visited.a2_05'
      },
      {
        text: '去听港务官说明俱茶租约的影响',
        goto: 'a2_06',
        if: '!visited.a2_06'
      },
      {
        text: '出海接应迟归的补给队',
        goto: 'a2_07',
        if: '!visited.a2_07'
      },
      {
        text: '陪闻澜查找家人与船员的消息',
        goto: 'a2_08',
        if: '!visited.a2_08'
      },
      {
        text: '留在船台休息，整理已买的补给',
        once: true,
        effects: [
          'rest long'
        ],
        result: '修船工继续轮班，你们把买来的东西分类存好，终于能安心休息。'
      },
      {
        text: '结束停港准备，随长归号返回巨港城',
        goto: 'a2_09'
      }
    ],
    shop: {
      name: '船台补给商',
      blurb: '为远航船提供药物、工具与中等装备。',
      stock: [
        'healing_potion',
        'strong_antitoxin',
        'bandage',
        'breastplate',
        'musket',
        'saber'
      ],
      buyback: 0.5
    }
  },
  a2_05: {
    id: 'a2_05',
    title: '缺一根桅杆',
    loc: '鸦老克林 · 小船修理坡',
    date: '1755年4月下旬',
    text: [
      '半身人船长贝拉坐在修理坡旁，正把自己的积蓄一份份分给停航的船员。她的船还能浮，主桅却折了，造新桅需要工人和木料，独自承担会让这支小队彻底散掉。',
      '多林看过船身，说这是一条值得修的船。贝拉也愿意用以后几航的收入支付合理费用，但拒绝把船员作为偿债担保。她认识巨港城外海的一批引水师，如果你们愿意一起承担这次修理，她愿意把互助变成长久的合作。',
      {
        speaker: '贝拉',
        text: '我不求你替我们养一辈子船。帮我们把这次撑过去，等你的船需要人，我们也会来。'
      }
    ],
    choices: [
      {
        text: '组织船工起桅，和贝拉建立共同救援约定',
        check: {
          skill: 'athletics',
          dc: 13,
          party: true,
          alt: [
            'investigation'
          ]
        },
        ok: {
          text: '新桅稳稳立起，贝拉的船员不用散去。她联络熟识的引水者，答应遇到封锁时集中小艇支援你们。',
          goto: 'a2_04',
          effects: [
            'flag rw_pilots',
            'rep seafarers +2'
          ]
        },
        fail: {
          text: '起桅时绞盘卡住，多林带大家重新受力。新桅仍装好了，你受了擦伤，也多花了一些工钱，互助约定照样建立。',
          goto: 'a2_04',
          effects: [
            'flag rw_pilots',
            {
              if: 'hp > 4',
              then: [
                'hp -4'
              ],
              else: [
                'hp 1'
              ]
            },
            'gold -8'
          ]
        }
      },
      {
        text: '承担起桅费用，与贝拉约定共同救援',
        goto: 'a2_04',
        req: 'gold >= 20',
        reqText: '需要20金冠，完成修理并建立引水师互助',
        effects: [
          'gold -20',
          'rep seafarers +1',
          'flag rw_pilots'
        ],
        result: '你承担起桅的工钱和木料，贝拉的船得以继续使用，船员也不用散去。她当面约定遇险共同救援，联络熟识的引水者加入，答应在封锁时集中小艇支援你们。'
      },
      {
        text: '动员共帆伙伴分工修船，落实互助联盟',
        goto: 'a2_04',
        tag: '共帆',
        if: "faction == 'sails'",
        effects: [
          'flag rw_pilots',
          'rep seafarers +1',
          'world liberty +1'
        ],
        result: '不同船上的工人分担木料和人手，贝拉的船重新具备出航条件。引水师也加入共同援助。'
      }
    ]
  },
  a2_06: {
    id: 'a2_06',
    title: '租来的海岸',
    loc: '鸦老克林 · 港务长廊',
    date: '1755年4月下旬',
    text: [
      '港务长廊里，一位本地官员向商人解释通往俱茶的手续。那里被租给布西拉尔一百五十年，租约来自前些年的战争援助。对某些船来说，新港务让停泊更方便，对附近居民来说，却意味着遇到纠纷要去不熟悉的人面前陈述。',
      '伊莎贝尔称这笔安排给鸦老克林换来过安全，也承认没有人知道一百多年后会怎样。你可以利用这条航线，也可以让长归号继续寻找其他泊位。长廊外的船工仍在等报酬，商人谈到的便利没有回答他们最着急的事。',
      {
        speaker: '闻澜',
        text: '港能用就用，条件要记住。我们不能因为船靠过一次岸，就替岸上的人答应下一百年。',
        if: 'party.wenlan'
      }
    ],
    choices: [
      {
        text: '使用有明确费用的泊位，同时保留其他航线',
        goto: 'a2_04',
        effects: [
          'rep foreign +1',
          'world trade +1',
          'flag alternate_ports'
        ],
        result: '你们谈清单次泊位费用，另把几处可用港口列入航程。便利被利用，长期选择仍在自己手里。'
      },
      {
        text: '询问居民与船工，核实租约实际改变了什么',
        check: {
          skill: 'insight',
          dc: 13,
          party: true,
          alt: [
            'history'
          ]
        },
        ok: {
          text: '你听到了商人之外的经验，知道哪些手续能办，哪些争端会拖延。以后经过这里，船员不必只靠代理的一面之词。',
          goto: 'a2_04',
          effects: [
            'rep dockworkers +1',
            'flag lease_understood'
          ]
        },
        fail: {
          text: '官员不愿让谈话变成公开质询，你们改去街市问人。仍得到有用信息，只是与官方联络冷了些。',
          goto: 'a2_04',
          effects: [
            'rep foreign -1',
            'flag lease_understood'
          ]
        }
      },
      {
        text: '以稳航派经验限定服务合同，拒绝无限期附带义务',
        goto: 'a2_04',
        tag: '稳航',
        if: "faction == 'charter'",
        effects: [
          'rep foreign +1',
          'flag alternate_ports'
        ],
        result: '代理接受逐航结算，你们保留换港权利，也明确了谁为船员受伤负责。'
      }
    ],
    first: [
      'codex kuta_lease'
    ]
  },
  a2_07: {
    id: 'a2_07',
    title: '没有回来的船',
    loc: '鸦老克林外海 · 补给船队',
    date: '1755年4月下旬',
    text: [
      '你们找到迟归的补给船时，两艘船正被反复打转的风困在海面。那股风始终绕着同一个位置，里面有不断成形又散开的灵体。船长已经把帆降下一半，仍无法带伤船离开。',
      '补给船运的是粮食和修理木料，船员能游过短距离，伤者却无法跳进这样的海水。多林看出可以利用横链保持两船间距，闻澜则把长归号停在能接人的位置。你要决定先稳定船体还是直接撤人。',
      {
        speaker: '多林',
        text: '船还撑得住，先别砍完所有索。给我留一根能让两边不相撞的。',
        if: 'party.dorin'
      }
    ],
    choices: [
      {
        text: '登上补给船，驱散纠缠船体的风灵',
        combat: {
          title: '补给船旁的风墙',
          intro: '回旋的风把两条船逼到一起，凝成形的风灵扑向帆索和甲板。',
          enemies: [
            {
              id: 's1750_storm_spirit'
            },
            {
              id: 's1750_mist_wisp'
            },
            {
              id: 's1750_mist_wisp'
            }
          ],
          specials: [
            {
              id: 'canvas',
              name: '放开受风的主帆',
              desc: '突然卸去主帆受力，成功所有敌人受2d6钝击伤害。',
              check: {
                skill: 'survival',
                dc: 13
              },
              success: {
                text: '帆面落下，风灵扑空，船体终于从相撞的位置分开。',
                dmgAll: '2d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '你没能及时松开主帆的索具，只得先退回掩护后。'
              }
            },
            {
              id: 'chain',
              name: '拉紧横链稳住两船距离',
              desc: '用重链撞散靠近的风灵，成功造成2d6钝击伤害。',
              check: {
                skill: 'athletics',
                dc: 13
              },
              success: {
                text: '横链绷直，两船不再相撞，链节扫散了扑来的风团。',
                dmgAll: '2d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '你没能拉紧横链，只得先退回掩护后。'
              }
            }
          ],
          fleeable: true,
          win: {
            goto: 'a2_04',
            effects: [
              'flag supply_convoy_saved',
              'xp 100'
            ]
          },
          lose: {
            goto: 'a2_04',
            effects: [
              'hp 1',
              'flag supply_people_saved',
              'world trade -1'
            ]
          },
          fled: {
            goto: 'a2_04',
            effects: [
              'flag supply_people_saved',
              'world trade -1'
            ]
          },
          reward: [
            'gold +12'
          ]
        }
      },
      {
        text: '组织小艇撤走船员，放弃被困的重货',
        check: {
          skill: 'survival',
          dc: 14,
          party: true
        },
        ok: {
          text: '小艇依次进入避风的一侧，所有船员和伤者被接出。重货仍困在海上，至少不再有人被留在船里。',
          goto: 'a2_04',
          effects: [
            'flag supply_people_saved',
            'world lives +1',
            'world trade -1'
          ]
        },
        fail: {
          text: '你判断错了一次风向，只能抛掉更多船具让小艇转身。人终于接出来，你们的补给也少了一批。',
          goto: 'a2_04',
          effects: [
            'flag supply_people_saved',
            {
              if: 'hp > 4',
              then: [
                'hp -4'
              ],
              else: [
                'hp 1'
              ]
            },
            'world trade -1'
          ]
        }
      },
      {
        text: '平息这片海面的风，把整支补给船队送入港',
        goto: 'a2_04',
        tag: '神',
        if: 'is.god',
        effects: [
          'flag god_convoy_saved',
          'flag supply_convoy_saved',
          'world lives +3',
          'world trade +3'
        ],
        result: '两艘补给船的船板已经在相撞中裂开，伤员被绑在甲板上，船长仍用身体护着他们。你把掌心朝向海面，困住船队的风停了，裂开的船体重新稳住。船长看着所有船同时转向港口，终于松开一直抓着的舵。船员、粮食和木料全数回港，这支补给船队完整留了下来。'
      }
    ],
    first: [
      'codex port_spirits'
    ]
  },
  a2_08: {
    id: 'a2_08',
    title: '家里问的事',
    loc: '鸦老克林 · 外海客栈',
    date: '1755年4月下旬',
    text: [
      '客栈里有人准备回烟州，闻澜约他们带信。苏瑞寄来的消息里说，家里开始为不稳定的水路储粮，也有人想跟着商船去更安全的地方生活。具体何时出发，他们仍想听闻澜的意见。',
      '船长把信交给你看，是请你了解未来航次可能要承担的事。她没有要求所有船员都为自己家人改变生活，也不愿再把回信拖到下一年。你们可以预留一趟接人的航次，或先给家里送足物资，让他们自己决定。',
      {
        speaker: '闻澜',
        text: '他们问我什么时候回来。我可以告诉他们船还在走，但不能每次都只说这一句。',
        if: 'party.wenlan'
      }
    ],
    choices: [
      {
        text: '预留接人的航次，并向船员说明安排',
        goto: 'a2_04',
        effects: [
          'flag wenlan_passage',
          'approval wenlan +1',
          'rep seafarers +1'
        ],
        result: '船员知道将有一趟接人的航次，也有机会安排自己的家属。闻澜把确实能做到的日期写进回信。'
      },
      {
        text: '先筹一批家用物资，让亲友保留自己的决定',
        goto: 'a2_04',
        effects: [
          'gold -10',
          'flag wenlan_supplies',
          'approval wenlan +1'
        ],
        result: '信与物资一起交到可靠船员手里，苏瑞和其他家人能据当地情况决定何时离开。'
      },
      {
        text: '凭烟州出身联络同行，为家属增加接驳机会',
        goto: 'a2_04',
        tag: '烟州海商',
        if: "origin == 'tea'",
        effects: [
          'flag wenlan_passage',
          'rep foreign +1',
          'world lives +1'
        ],
        result: '你联络到愿意互相接驳的船员，船长不必独自承担每段航路。家属得到的是更多实际选择。'
      }
    ],
    first: [
      'quest q_wenlan stage 3'
    ]
  },
  a2_09: {
    id: 'a2_09',
    title: '她要去哪里',
    loc: '巨港城 · 南岸缆场',
    date: '1756年1月9日',
    text: [
      '回到巨港城后，阿蒂拉终于在南岸缆场见到了摩耶。她已被富商跋多转到这里做工，替主人整理绳索，手上留下长年浸水的裂口，听说你们愿意帮忙，却先问出去以后有没有能自己做主的工作。',
      '缆场管事正忙着调运一批大索，围墙旁只留了两名看守。你们可以趁交接带人离开，也可以从主人手里买断他声称的所有权。摩耶愿意跟你们走，她不愿再被送给另一个自称好心的人。',
      {
        speaker: '摩耶',
        text: '我会修帆，也会打索看货。只要那份工能让我说不，先做什么都行。'
      },
      {
        speaker: '阿蒂拉',
        text: '她说去哪里，我们就陪她去。',
        if: 'party.atila'
      },
      {
        if: 'flag.debt_support',
        text: '你先前联系的家属已经把空屋打扫好，还找到愿意按工时付钱的船主。摩耶听完去处，先请你替她问清能否带走自己的工具，再去看围墙旁的缺口。'
      }
    ],
    choices: [
      {
        text: '趁绳索交接带摩耶离开，送她去自愿雇工的船台',
        check: {
          skill: 'stealth',
          dc: 14,
          party: true,
          alt: [
            'athletics'
          ]
        },
        ok: {
          text: '你们混在卸索的人群里离开，追出来的看守被工人挡住。摩耶亲自选了船台的工作，阿蒂拉帮她搬来第一份行李。',
          goto: 'a2_10',
          effects: [
            'flag maya_free',
            'flag atila_task_done',
            'quest q_atila done',
            'approval atila +2',
            'rep dockworkers +1'
          ]
        },
        fail: {
          text: '看守认出摩耶，阿蒂拉护着她穿过货堆，你挡住追赶的人，直到工人拉开船台的门。人已救出，缆场从此把你们列作仇敌。',
          goto: 'a2_10',
          effects: [
            'flag maya_free',
            'flag atila_task_done',
            'quest q_atila done',
            'approval atila +2',
            'rep council -1',
            {
              if: 'hp > 6',
              then: [
                'hp -6'
              ],
              else: [
                'hp 1'
              ]
            }
          ]
        }
      },
      {
        text: '付清对方的索价，由摩耶亲手销毁奴契',
        goto: 'a2_10',
        req: 'gold >= 35',
        reqText: '需要35金冠',
        effects: [
          'gold -35',
          'flag maya_free',
          'flag atila_task_done',
          'quest q_atila done',
          'approval atila +2'
        ],
        result: '摩耶把奴契撕开，拒绝将你的付款换成另一笔债。她随后选择了船台的工作，你承认那份选择属于她。'
      },
      {
        text: '先给她留下安全联络人，再寻找离开的机会',
        goto: 'a2_10',
        effects: [
          'flag maya_contact',
          'rep dockworkers +1'
        ],
        result: '摩耶记住了能求助的工人，也告诉你下一次换岗的日期。她仍留在缆场，这件事还没有结束。'
      }
    ],
    first: [
      'quest q_atila stage 3',
      'codex slavery'
    ]
  },
  a2_10: {
    id: 'a2_10',
    title: '潮湿的火药',
    loc: '巨港城 · 外沙洲炮垒',
    date: '1756年2月6日',
    text: [
      '外沙洲炮垒的屋顶漏了雨，几桶火药已经结块。多林检查铜接环时发现，搬运绞盘虽然还好，真正能开火的炮却只剩少数几门。当地守炮人没有固定补给，也担心接受公司的火药以后连炮垒都要交出去。',
      '你们能找来替换的干火药，修好受潮的库房，再请守炮人说明愿意怎样使用它。他们答应拦截袭击港口的武装船，也愿意阻挡以封港来强征居民的炮舰。这个承诺需要共同维持，不能靠一张任命书代替。',
      {
        if: 'flag.rw_powder',
        text: '你先前已替炮垒留下过一批干火药，这次修理能让旧约真正长期运转。'
      },
      {
        speaker: '多林',
        text: '绞盘我能修，库房也能补。谁有权命令它朝岸上开火，你们得当着这些人谈清楚。',
        if: 'party.dorin'
      }
    ],
    choices: [
      {
        text: '修复库房并补足火药，与守炮人重申护港约定',
        check: {
          skill: 'investigation',
          dc: 14,
          party: true,
          mods: [
            {
              if: 'flag.coupler_known',
              n: 2,
              why: '熟悉多林讲过的绞盘结构'
            }
          ],
          alt: [
            'arcana'
          ]
        },
        ok: {
          text: '新屋面挡住海雨，干火药和铜件各有可靠的存放处。守炮人答应与你们共同阻止武装封港。',
          goto: 'a2_11',
          effects: [
            'flag rw_powder',
            'approval dorin +1',
            'rep dockworkers +1'
          ]
        },
        fail: {
          text: '你误判一段梁木，只好拆开重修。库房终于补好，干火药也已到位，你耗费的额外工料没有让守炮人撤回约定。',
          goto: 'a2_11',
          effects: [
            'flag rw_powder',
            'gold -12',
            {
              if: 'hp > 3',
              then: [
                'hp -3'
              ],
              else: [
                'hp 1'
              ]
            }
          ]
        }
      },
      {
        text: '接受公司统一补给，让守炮人加入它的指挥序列',
        goto: 'a2_11',
        effects: [
          'rep company +2',
          'world pressure +1',
          'world trade +1'
        ],
        result: '火药很快运到，守炮人的薪水也有了着落。接受任命的人须按公司的舰队命令行事，没有另行作出共同抗封港的承诺。'
      },
      {
        text: '以施法能力烘干库材，再共同补足可用火药',
        goto: 'a2_11',
        tag: '施法者',
        if: 'is.caster',
        effects: [
          'flag rw_powder',
          'world liberty +1'
        ],
        result: '你控制热量让受潮木材逐渐干透，工人仍按常规搬入干火药。守炮人确认，修复后的炮垒用于共同护港。'
      }
    ]
  },
  a2_11: {
    id: 'a2_11',
    title: '给河留下路',
    loc: '巨港城 · 卡鲁尼亚纳河支汊',
    date: '1756年6月14日',
    text: [
      '拖船被困在新筑的堤岸旁，河水一遍遍涌向石缝，像在寻找被封住的出口。提婆波罗带来旧水道图，指出这里原本有一道季节性的支汊，填平以后码头多了地，洪水和河中的灵体却失去了去处。',
      '工人能拆开一段新堤，但需要有人挡住正在冲击拖船的水灵。守卫愿意帮忙把人撤上岸，码头主人则坚持不能损失刚修好的货坪。你要决定怎样让河道重新可以使用。',
      {
        if: 'flag.spirit_terms',
        text: '早先与你谈过的水灵在闸口露出身形，仍认得你留下的通水安排。它愿意带其余灵体退开一些。'
      },
      {
        if: 'is.god',
        text: '河水感到你的靠近后分向两侧，露出堤下被堵住的旧河床。工人终于看清问题出在什么地方。'
      }
    ],
    choices: [
      {
        text: '守住拖船，让工人打开泄水闸',
        combat: {
          title: '河道上的翻涌',
          intro: '被激怒的水灵冲击拖船，破浪形成的灵体沿着船舷爬上来。',
          enemies: [
            {
              id: 's1750_storm_spirit'
            },
            {
              id: 's1750_mist_wisp'
            },
            {
              id: 's1750_mist_wisp'
            }
          ],
          specials: [
            {
              id: 'sluice',
              name: '打开旧泄水闸',
              desc: '成功使所有敌人受2d6钝击伤害，放出被挡住的水流。',
              check: {
                skill: 'athletics',
                dc: 14
              },
              success: {
                text: '闸门抬起，回涌的水沿支道流走，水灵被冲离拖船。',
                dmgAll: '2d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '你没能及时抬起闸门，只得先退回掩护后。'
              }
            },
            {
              id: 'sound',
              name: '用旧河标引水灵离开船底',
              desc: '成功使所有敌人受2d6雷鸣伤害。',
              check: {
                skill: 'nature',
                dc: 14
              },
              success: {
                text: '你敲响河标，水灵向空旷处聚拢，拖船脱离了急流。',
                dmgAll: '2d6',
                type: 'thunder'
              },
              fail: {
                text: '你没能敲响河标，只得先退回掩护后。'
              }
            }
          ],
          fleeable: true,
          win: {
            goto: 'a2_12',
            effects: [
              'flag river_work_restored',
              'xp 100'
            ]
          },
          lose: {
            goto: 'a2_12',
            effects: [
              'hp 1',
              'world trade -1',
              'flag river_people_saved'
            ]
          },
          fled: {
            goto: 'a2_12',
            effects: [
              'world trade -1',
              'flag river_people_saved'
            ]
          },
          reward: [
            'gold +12'
          ]
        }
      },
      {
        text: '借旧水道与水灵谈妥退让，拆开挡路的新堤',
        check: {
          skill: 'nature',
          dc: 14,
          party: true,
          mods: [
            {
              if: 'flag.spirit_terms',
              n: 2,
              why: '已经认真履行过通水约定'
            }
          ],
          alt: [
            'religion'
          ]
        },
        ok: {
          text: '水灵随恢复的支汊退去，工人保住拖船，也留下足够的过水宽度。码头只能缩小一块货坪，河道终于能继续通行。',
          goto: 'a2_12',
          effects: [
            'flag river_work_restored',
            'quest q_spirits stage 2',
            'world trade +1'
          ]
        },
        fail: {
          text: '水灵不肯立刻相信新的安排，工人等到潮退才拆堤。拖船损坏了一部分货物，过水的路仍被重新打开。',
          goto: 'a2_12',
          effects: [
            'flag river_work_restored',
            'quest q_spirits stage 2',
            'gold -12'
          ]
        }
      },
      {
        text: '先撤走船员，改用远一点的安全码头',
        goto: 'a2_12',
        effects: [
          'flag river_people_saved',
          'world lives +1',
          'world trade -1'
        ],
        result: '船员全部上岸，货物能带走多少就带走多少。新堤的问题仍在，船队只能绕行另一处码头。'
      }
    ],
    first: [
      'codex kharunyana'
    ]
  },
  a2_12: {
    id: 'a2_12',
    title: '伤药该留给谁',
    loc: '巨港城 · 仓街诊所',
    date: '1757年3月2日',
    text: [
      '一场码头火灾带来许多伤者，诊所的药不够用。公司军医带着一箱药抵达，愿意交给塞莉娜，却希望船上的水兵优先处理，好让下一支护航队按期出发。等在门口的工人同样伤得不轻。',
      '塞莉娜没有把药推回去，她问军医能不能一起按伤势分诊。需要有人在外面安抚家属、解释等候次序，也需要人去另一间仓库取干净布料。能救多少人取决于眼前的安排，不取决于谁的话听起来更高尚。',
      {
        if: 'flag.river_work_restored',
        text: '诊所里有人还在谈去年夏天的支汊。支汊重新通水以后，河水有了去处，拖船上的人都回来了。'
      },
      {
        if: 'flag.river_people_saved && !flag.river_work_restored',
        text: '诊所里有人还在谈去年夏天的支汊。新堤没有拆开，拖船上的人都平安上岸，河道却仍被堵着，沿河的人只能绕路。'
      },
      {
        speaker: '塞莉娜',
        text: '穿军服的人也会疼，门外的人也一样。先把谁撑不到下午看清楚，好吗？',
        if: 'party.celine'
      }
    ],
    choices: [
      {
        text: '协助分诊并协调军医，按伤势分配药物',
        check: {
          skill: 'medicine',
          dc: 14,
          party: true,
          alt: [
            'persuasion'
          ]
        },
        ok: {
          text: '军医看过最重的工伤，答应与塞莉娜共用药物。伤者得到合适处理，水兵也有清楚的复诊安排。',
          goto: 'a2_13',
          effects: [
            'flag celine_shared_medicine',
            'approval celine +1',
            'world lives +1',
            'quest q_celine stage 3'
          ]
        },
        fail: {
          text: '等候的家属一度吵起来，你花时间说明以后才重新排好次序。药仍按伤势发下，只是有几位伤者要留院更久。',
          goto: 'a2_13',
          effects: [
            'flag celine_shared_medicine',
            'quest q_celine stage 3',
            'gold -8'
          ]
        }
      },
      {
        text: '让军医先照顾水兵，自己去另找民用药源',
        goto: 'a2_13',
        effects: [
          'rep company +1',
          'gold -15',
          'world lives +1',
          'quest q_celine stage 3'
        ],
        result: '水兵先得到处理，你联系的药商随后补来一批药。诊所继续开着，往后仍得为独立药源付出工夫。'
      },
      {
        text: '凭公司出身调动仓库，将军用布料暂借给诊所',
        goto: 'a2_13',
        tag: '公司随船',
        if: "origin == 'company'",
        effects: [
          'rep company +1',
          'approval celine +1',
          'world lives +1'
        ],
        result: '你找到愿意承担签收的旧同僚，布料及时送来。借用的物资有了去处，军医也不必独自承担所有责任。'
      }
    ],
    first: [
      'level 5',
      'codex celine'
    ]
  },
  a2_13: {
    id: 'a2_13',
    title: '看得见的好处',
    loc: '巨港城 · 公司新仓',
    date: '1757年11月18日',
    text: [
      '公司新仓启用后，谷物不必再堆在会漏雨的棚子里。玛丽安请你来看新秤和排水沟，她确实把工人的工资提高了一些，也取消了几名旧管事暗收的入场费。有人因此第一次愿意长期留下做工。',
      '随后她拿出另一份安排，今后进仓的货都要由公司指定的守卫看管。地方议事人可以提出意见，却不能让守卫停下已经收到的命令。多林站在排水沟旁看了很久，他承认这里修得好，仍想知道这份便利是否必须和服从捆在一起。',
      {
        speaker: '玛丽安',
        text: '我知道你们怕什么。可明天要卸的粮已经在海上了，谁能接手，谁就得给出能用的办法。'
      },
      {
        if: 'flag.marianne_advance && !flag.marianne_favor_settled',
        speaker: '玛丽安',
        text: '当年我替长归号付保证金，是因为水手不该被扣住。你若还记得，今天帮我把这船粮卸好，让工人先领到钱。别因此答应雷诺的每一道命令。'
      }
    ],
    choices: [
      {
        text: '接受这一季仓储服务，同时要求公开收费和用工',
        goto: 'a2_14',
        effects: [
          'world trade +1',
          'rep company +1',
          'flag company_service'
        ],
        result: '玛丽安同意公开本季费用与工钱，粮船有了可靠去处。公司仍掌握守卫，你争取到的是能立即执行的一段限制。'
      },
      {
        text: '联合旧仓船主提出替代办法，分担公司以外的存储',
        check: {
          skill: 'persuasion',
          dc: 14,
          party: true,
          alt: [
            'investigation'
          ]
        },
        ok: {
          text: '几家旧仓愿意共同修排水沟，并请工人核对工资。新仓照常启用，公司之外也保留了足以运转的存储。',
          goto: 'a2_14',
          effects: [
            'flag fleet_ready',
            'world liberty +1',
            'rep seafarers +1'
          ]
        },
        fail: {
          text: '一名船主临时退出，其余人缩小了合作规模。替代仓仍能收下一部分粮，你们另补了一些修理费用。',
          goto: 'a2_14',
          effects: [
            'flag fleet_ready',
            'gold -15'
          ]
        }
      },
      {
        text: '以护岸派联络工人，把工资与安全条件谈进雇约',
        goto: 'a2_14',
        tag: '护岸',
        if: "faction == 'shore'",
        effects: [
          'rep dockworkers +2',
          'world lives +1'
        ],
        result: '工人推选了能随时进仓检查的人，工资和伤后照顾终于有了直接负责的对象。'
      },
      {
        text: '替她完成卸粮，让工人先领齐工钱',
        if: 'flag.marianne_advance && !flag.marianne_favor_settled',
        goto: 'a2_14',
        effects: [
          'flag marianne_favor_settled',
          'rep company +1',
          'rep dockworkers +1',
          'world trade +1'
        ],
        result: '你带船工把粮送进干燥的新仓，再陪卸货人领清工钱。玛丽安替最后一辆空车让路，说当年的帮助到这里便算有了回应，往后的军令仍由你自己判断。'
      }
    ]
  },
  a2_14: {
    id: 'a2_14',
    title: '舰炮转向河口',
    loc: '巨港城 · 海关外堤',
    date: '1758年10月22日',
    text: [
      '雷诺的舰队来到外海时，港务官起初以为只是换防。直到舰炮调转角度，公司送来的命令才说明，各船须交出火药，由公司的护航船带领出港。拒绝的人将被视作危及航路。',
      '辛陀带来守军，却发现地方贵族并不一致。有的人希望借公司打击邻居，有的人宁肯接受新规也不愿再负担守军。雷诺让你上堤看那些还在等卸粮的船，问你是否愿意帮他尽快恢复秩序。',
      {
        speaker: '雷诺',
        text: '我给过他们自己处理的时间。现在每条船都得知道，是谁说了算。'
      },
      {
        speaker: '阿蒂拉',
        text: '他要收走的是所有人的办法。等只剩他一条船能开炮，还能找谁商量？',
        if: 'party.atila'
      }
    ],
    choices: [
      {
        text: '要求先放载人载粮的船，并组织公开接应',
        goto: 'a2_15',
        effects: [
          'world lives +1',
          'rep dockworkers +1',
          'flag harbor_relief'
        ],
        result: '第一批小船接下老幼与急需上岸的粮食。雷诺没有撤回命令，至少无法再把所有人一起扣在外海。'
      },
      {
        text: '帮助船主申报一航通行，争取眼前的缓冲',
        goto: 'a2_15',
        effects: [
          'rep company +1',
          'world trade +1',
          'world pressure +1'
        ],
        result: '一批船获准通行，船员得到短暂喘息。以后还能不能独自出港，仍由公司的指挥官决定。'
      },
      {
        text: '以河口出身联络熟悉支道的人，留下独立出入',
        goto: 'a2_15',
        tag: '河口居民',
        if: "origin == 'estuary'",
        effects: [
          'flag fleet_ready',
          'world liberty +1'
        ],
        result: '你熟悉的船户带走吃水较浅的船，让沿岸居民仍有不受大舰控制的短程往来。'
      }
    ],
    first: [
      'codex company_rule'
    ]
  },
  a2_15: {
    id: 'a2_15',
    title: '旗舰旁的浅水',
    loc: '巨港城外海 · 旧沉船浅滩',
    date: '1759年6月11日',
    text: [
      '一条旧沉船的船脊露出水面，离雷诺旗舰玫瑰誓言号的停泊处很近。阿蒂拉知道小艇能沿这里进入内湾，却从没在涨潮时靠近过那艘旗舰。若要登船阻止雷诺的炮击，必须亲眼确认浅水里有没有新钉下的障碍。',
      '海面不算平静，闻澜让船员备好接人的小艇。你可以潜下去摸清沉船与锚链的位置，也可以利用退潮，带人一段段拖测。无论哪种办法，都得把能真正通行的路线交给将来掌艇的人。',
      {
        speaker: '闻澜',
        text: '回来时不要逞强。缺一段我还能再测一次，少一个人可不能这么算。',
        if: 'party.wenlan'
      }
    ],
    choices: [
      {
        text: '潜入水下，亲自摸清沉船与旗舰锚链之间的通路',
        check: {
          skill: 'athletics',
          dc: 15,
          party: true,
          alt: [
            'survival'
          ]
        },
        ok: {
          text: '你穿过断裂船骨，发现一条没有锚桩阻挡的水道。引水师照你的描述复核后，确认小艇能在涨潮时靠近旗舰。',
          goto: 'a2_16',
          effects: [
            'flag rw_channel',
            'rep seafarers +1'
          ]
        },
        fail: {
          text: '你在断索间耽误了时间，拉着接应绳才浮出水面。休息后船员依次复核你找到的通路，浅水道仍被准确掌握。',
          goto: 'a2_16',
          effects: [
            'flag rw_channel',
            {
              if: 'hp > 7',
              then: [
                'hp -7'
              ],
              else: [
                'hp 1'
              ]
            }
          ]
        }
      },
      {
        text: '随退潮拖测浅滩，用更多时间换取可靠通路',
        goto: 'a2_16',
        effects: [
          'flag rw_channel',
          'gold -10'
        ],
        result: '你们等过一轮潮，用拖测找到相通的浅沟。额外的食水和工钱花了不少，小艇可以通行的路线已经得到复核。'
      },
      {
        text: '借矮人的耐力下水固定测绳，再逐段复核水道',
        goto: 'a2_16',
        tag: '矮人',
        if: 'is.dwarf',
        effects: [
          'flag rw_channel',
          {
            if: 'hp > 2',
            then: [
              'hp -2'
            ],
            else: [
              'hp 1'
            ]
          },
          'rep seafarers +1'
        ],
        result: '你守住沉船边的测绳，让船员把易混的两条浅沟区分开来。疲劳和擦伤换来了可用的接近路线。'
      }
    ]
  },
  a2_16: {
    id: 'a2_16',
    title: '他们说是欠债',
    loc: '巨港城 · 铁匠街',
    date: '1759年7月7日',
    text: [
      '替外沙洲炮垒修过木架的工人被拦在铁匠街。守卫说雇主还欠着借款，工人的余下工期也应一起转给债主。有人拿出自己已领清工资的收据，对方却说这不影响新的安排。',
      '多林站进囚车与工人之间，问债主为什么能够连没签过借款的人也一起带走。两侧铺面渐渐关门，有人藏起孩子，有人悄悄把后门打开。你可以守住街口，也可以借那些后门把人送出去。',
      {
        speaker: '多林',
        text: '我做过的活，付没付钱都能说清。可人的一辈子怎么也成了他们手里能转卖的东西？',
        if: 'party.dorin'
      }
    ],
    choices: [
      {
        text: '挡住囚车，保护工人离开',
        combat: {
          title: '不能拖走的工人',
          intro: '债务守卫试图把修过炮垒的工人拖上囚车，雇佣剑士拔刀挡住人群。公司陆战兵端着枪守住街口，封住工人向码头逃离的路。',
          enemies: [
            {
              id: 's1750_bond_guard'
            },
            {
              id: 's1750_hired_blade'
            },
            {
              id: 's1750_company_marine'
            }
          ],
          specials: [
            {
              id: 'hoist',
              name: '放下吊起的空货架挡开守卫',
              desc: '成功所有敌人受2d6钝击伤害。',
              check: {
                skill: 'athletics',
                dc: 15
              },
              success: {
                text: '货架落在道路中间，追人的守卫被挡开，工人趁隙离开囚车。',
                dmgAll: '2d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '你没能及时放下货架，只得先退回掩护后。'
              }
            },
            {
              id: 'whistle',
              name: '让两侧船工同时拉动停工警铃',
              desc: '成功所有敌人受2d6雷鸣伤害。',
              check: {
                skill: 'persuasion',
                dc: 15
              },
              success: {
                text: '各处警铃接连响起，守卫被突然涌来的人群打乱阵脚。',
                dmgAll: '2d6',
                type: 'thunder'
              },
              fail: {
                text: '船工没有响应，警铃只响了一两处，你只得先退回掩护后。'
              }
            }
          ],
          fleeable: true,
          win: {
            goto: 'a2_17',
            effects: [
              'flag workers_saved',
              'xp 100'
            ]
          },
          lose: {
            goto: 'a2_17',
            effects: [
              'hp 1',
              'flag workers_hidden',
              'world liberty -1'
            ]
          },
          fled: {
            goto: 'a2_17',
            effects: [
              'flag workers_hidden',
              'world liberty -1'
            ]
          },
          reward: [
            'gold +12'
          ]
        }
      },
      {
        text: '借沿街后门转移工人，让守卫扑空',
        check: {
          skill: 'stealth',
          dc: 15,
          party: true,
          mods: [
            {
              if: 'rep.dockworkers >= 2',
              n: 2,
              why: '沿街工人愿意给你开门'
            }
          ]
        },
        ok: {
          text: '店主把门逐间打开，工人从后巷走到安全的船台。囚车只剩几名气急败坏的守卫，没有带走一个人。',
          goto: 'a2_17',
          effects: [
            'flag workers_saved',
            'approval dorin +1',
            'quest q_dorin stage 2'
          ]
        },
        fail: {
          text: '一名工人在翻墙时被发现，你引走追赶者，让多林带其他人先撤。等你绕回船台，大家已经在等你，伤药也已备好。',
          goto: 'a2_17',
          effects: [
            'flag workers_saved',
            'quest q_dorin stage 2',
            {
              if: 'hp > 6',
              then: [
                'hp -6'
              ],
              else: [
                'hp 1'
              ]
            }
          ]
        }
      },
      {
        text: '凭武艺压住领头守卫，逼他让工人先离开',
        goto: 'a2_17',
        tag: '武技职业',
        if: 'is.martial',
        effects: [
          'flag workers_saved',
          'approval dorin +1',
          {
            if: 'hp > 3',
            then: [
              'hp -3'
            ],
            else: [
              'hp 1'
            ]
          }
        ],
        result: '你夺下领头人的武器，挡住跟上来的守卫。工人从你身后撤开，冲突给你留下几处伤，却没有把人留给囚车。'
      }
    ]
  },
  a2_17: {
    id: 'a2_17',
    title: '明天的选择',
    loc: '巨港城 · 长归号船舱',
    date: '1759年9月1日',
    text: [
      '雷诺要求地方议事人在月底交出河口炮垒与海关的指挥权。长归号暂时停在内湾，船员整理水与食物，知道下一次出港可能会遇到拦截。你们还有机会决定，要离开、继续留着救人，还是准备直接阻止他的舰队。',
      '贝拉送来外港的消息，塞莉娜清点能带上小艇的药。每个人都把自己确实能做到的事说清楚，没有人要求你替所有人许下不会受伤的承诺。今晚能休息一回，再检查已经准备好的手段。',
      {
        if: 'flag.workers_saved',
        text: '铁匠街上救下的工人已在船台安顿下来，没有人再被囚车带走。'
      },
      {
        if: 'flag.workers_hidden',
        text: '铁匠街那天没能把人全部带走，几名工人躲进后巷与仓房，债主的守卫仍在城里找他们。'
      },
      {
        if: 'flag.rw_pilots',
        text: '愿意共同援助的引水师已经知道在哪里集合。'
      },
      {
        if: '!flag.rw_pilots',
        text: '各船尚未形成共同出动的约定，你仍能继续保护自己身边的人。'
      },
      {
        if: 'flag.rw_powder',
        text: '外沙洲的炮垒保有独立火药与共同护港的承诺。'
      },
      {
        if: 'flag.rw_channel',
        text: '小艇贴近旗舰的浅水路线已经查明。'
      },
      {
        if: 'is.god',
        text: '多林望向你，没有再问旧炮垒能不能拦下炮舰，他问的是，你准备把怎样的明天留给岸上的人。'
      }
    ],
    choices: [
      {
        text: '在船舱长休，备好药物与航具',
        once: true,
        effects: [
          'rest long'
        ],
        result: '船员轮班守夜，你们得到完整的休息。醒来时，药箱和小艇都已备好。'
      },
      {
        text: '带着已经完成的准备去外堤查看局势',
        goto: 'a2_18'
      }
    ],
    shop: {
      name: '长归号补给',
      blurb: '船员集中采购的伤药与航行装备。',
      stock: [
        'healing_potion',
        'greater_healing_potion',
        'bandage',
        'musket',
        'breastplate'
      ],
      buyback: 0.5
    },
    first: [
      'quest q_dorin stage 2'
    ]
  },
  a2_18: {
    id: 'a2_18',
    title: '海上的炮口',
    loc: '巨港城 · 外堤',
    date: '1759年9月3日',
    text: [
      '玫瑰誓言号停在河口中间，两侧炮舰围住外沙洲。堤上能清楚看见仍未获准入港的民船，有人用小旗请求送伤者上岸，公司艇兵却要他们继续等候核查。',
      '玛丽安与地方议事人谈了整夜，出来时谁也没有带来解除封锁的命令。雷诺确信只要再等几天，对方就会把指挥权交出来。你可以先帮助等待的人，若拥有神力，也可以在此刻彻底制止他把整片海岸纳入炮口的打算。',
      {
        speaker: '塞莉娜',
        text: '我会先去接伤者。你决定要做什么，别让还在船上的人被忘在后面。',
        if: 'party.celine'
      }
    ],
    choices: [
      {
        text: '安排小艇接伤者，继续争取进出港的空间',
        goto: 'a2_19',
        effects: [
          'flag harbor_relief',
          'world lives +1'
        ],
        result: '小艇在舰队缝隙间接人，塞莉娜与志愿者把最重的伤者送进诊所。封锁尚在，你们已经开始减少它造成的伤害。'
      },
      {
        text: '先稳住船员，与愿意合作的人交换最新消息',
        goto: 'a2_19',
        effects: [
          'rep seafarers +1',
          'flag fleet_ready'
        ],
        result: '船员知道接下来往哪里集合，也知道各自的家属在哪里。你们保留了一支能继续行动的船队。'
      },
      {
        text: '以神力解除舰队封锁，让港岸从此不再由炮口裁定',
        goto: 'gd_01',
        tag: '神改写',
        if: 'is.god',
        effects: [
          'flag gd_from_a2',
          'unflag gd_from_a1',
          'unflag gd_from_a3',
          'unflag gd_from_f'
        ],
        result: '你走到堤岸尽头，船员看见所有舰炮都在你的目光下停住。你已决定亲自改变这里的命运。'
      }
    ]
  },
  a2_19: {
    id: 'a2_19',
    title: '烟河来的消息',
    loc: '巨港城 · 南码头',
    date: '1759年9月9日',
    text: [
      '一条从东边来的商船带回烟河洪水的消息。家园被冲毁的人挤在临时遮雨棚下，有人还在查找失散亲属的名字。船长所见只是沿途的一部分，更多村镇的情况还没有传到巨港城。',
      '闻澜在抵达的旅客中找到了苏瑞。他替亲友带来名单，也带来今后能不能在这里住下的询问。巨港城有自己的危机，可岸上的人仍要决定，面对远处发生的灾难，是把新来者当作负担，还是一起寻找可维持的生活。',
      {
        if: 'flag.wenlan_passage',
        text: '早先预留的接驳航次已经派上用场，几家亲友在最危险的日子前离开沿河住处，带来的东西虽然不多，人都还在。'
      },
      {
        if: 'flag.wenlan_supplies',
        text: '先前寄去的物资撑过了断粮的几天，苏瑞说那些粮食让家里的人能等到接应的船。'
      },
      {
        speaker: '闻澜',
        text: '先让他们有地方睡。以后在哪里生活，可以等人安稳下来再谈。',
        if: 'party.wenlan'
      }
    ],
    choices: [
      {
        text: '安排住处和自愿工作，把亲友与其他旅客一起接进来',
        goto: 'a2_20',
        effects: [
          'world lives +1',
          'rep seafarers +1',
          'flag refugees_received'
        ],
        result: '空仓腾出干净的睡处，船台和诊所分别接下愿意工作的人。没人需要先答应把自己卖给谁，才有资格安顿。'
      },
      {
        text: '协调沿岸各处接纳，避免把人全困在封锁中的港口',
        check: {
          skill: 'persuasion',
          dc: 15,
          party: true
        },
        ok: {
          text: '几处有余力的码头分担接待，小船送人去他们选择的住处。亲友仍能彼此联络，港内的负担也减轻了。',
          goto: 'a2_20',
          effects: [
            'flag refugees_received',
            'world lives +2',
            'rep foreign +1'
          ]
        },
        fail: {
          text: '有两处码头临时反悔，你们先把人接回自己的住处，再慢慢寻找替代。旅客没有被赶回海上，船队多花了一笔食宿费。',
          goto: 'a2_20',
          effects: [
            'flag refugees_received',
            'world lives +1',
            'gold -15'
          ]
        }
      }
    ],
    first: [
      'codex flood_1759'
    ]
  },
  a2_20: {
    id: 'a2_20',
    title: '可以走到他面前',
    loc: '巨港城 · 内湾小艇码头',
    date: '1759年9月12日',
    text: [
      '引水师指着玫瑰誓言号旁的浅水，解释小艇怎样避开正面的舰炮。外沙洲炮垒如果能牵制护航舰，登上旗舰的人便有机会走到雷诺面前，让这次接管失去发号施令的人。',
      '这条路需要已经共同承诺出动的船员、可靠的岸炮和实际探过的水道。缺少其中一项，贸然闯入会把愿意帮助你的人交给对方的优势火力。你也可以留下救人，接受港口即将易手的局势，再争取人们的生活。',
      {
        if: 'flag.rw_pilots && flag.rw_powder && flag.rw_channel',
        text: '三项准备都在，能动用的人和器械各有明确职责。你必须登上旗舰，完成别人无法代替的正面决战。'
      },
      {
        if: 'is.god',
        text: '你能让可靠的小艇、守岸的力量和安全水道立即成形。它们一旦来到这里，就不会因为你以后收起神力而消失。'
      }
    ],
    choices: [
      {
        text: '率领已经准备好的力量登舰，亲手阻止公司夺港',
        goto: 'rw_01',
        req: 'flag.rw_pilots && flag.rw_powder && flag.rw_channel',
        reqText: '需要引水师联盟、独立岸炮、已探明水道',
        effects: [
          'flag rw_started'
        ],
        result: '你把各队叫到一起，说明自己将登上旗舰，其他人只需完成已经答应的职责。改写历史的行动从此刻开始。'
      },
      {
        text: '以神力补齐可持久使用的准备，再亲自登舰',
        goto: 'rw_01',
        tag: '神备齐',
        if: 'is.god',
        effects: [
          'flag rw_started',
          'flag rw_pilots',
          'flag rw_powder',
          'flag rw_channel',
          'flag rw_god_supplied'
        ],
        result: '你让完整的小艇与护岸火力出现在愿意合作的人身边，海底浅沟成为可通行的水道。引水师接过真实的船具，这些援助不再依赖持续施法。你仍要亲自走到雷诺面前，阻止他的命令。'
      },
      {
        text: '留下接应居民，继续在将要易手的港口争取空间',
        goto: 'a2_21',
        effects: [
          'flag canon_port_choice'
        ],
        result: '你们把小艇改作接应居民，余下的粮药分送上岸。没有人被要求参加未经准备的进攻，港口的权力交接仍会继续。'
      }
    ]
  },
  a2_21: {
    id: 'a2_21',
    title: '城门换旗',
    loc: '巨港城 · 旧议事厅',
    date: '1759年9月26日',
    text: [
      '地方议事人最后接受了公司的条件，海关和炮垒的守卫开始换旗。辛陀带一部分部下离开，另一些人留在原来的营房，领到印着新记号的饷钱。远处没有发生决定胜负的大会战，城市的权力已经在一道道命令中交了出去。',
      '旧议事厅外却仍有人被困住。债主带守卫来找要逃走的劳工，公司枪兵要求所有人回码头核验身份，两个队伍把居民夹在中间。你们能从侧街把人带出来，但这一场战斗的胜利不会让已经签下交接的诸方自动撤回决定。',
      {
        if: 'flag.god_warehouse_saved',
        text: '你用神力保住的旧仓街仍然安全，那里的人打开房门，准备接下需要躲避的人。'
      }
    ],
    choices: [
      {
        text: '打开侧街，护送居民撤离争抢',
        combat: {
          title: '议事厅外的争抢',
          intro: '趁交接混乱抢人的债务守卫堵住侧街，公司枪兵企图把居民赶回码头。',
          enemies: [
            {
              id: 's1750_bond_guard'
            },
            {
              id: 's1750_company_marine'
            },
            {
              id: 's1750_company_marine'
            }
          ],
          specials: [
            {
              id: 'beam',
              name: '推下空篷架分隔追兵',
              desc: '成功所有敌人受2d6钝击伤害。',
              check: {
                skill: 'athletics',
                dc: 15
              },
              success: {
                text: '空篷架落在追兵之间，为居民留出一条撤离的侧道。',
                dmgAll: '2d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '你没能及时推下篷架，只得先退回掩护后。'
              }
            },
            {
              id: 'lantern',
              name: '照亮临河通道指引居民离开',
              desc: '成功所有敌人受2d6光耀伤害。',
              check: {
                skill: 'arcana',
                dc: 15
              },
              success: {
                text: '光沿通道展开，追兵一时无法直视，居民顺着明亮的路离开。',
                dmgAll: '2d6',
                type: 'radiant'
              },
              fail: {
                text: '你没能让光铺开，只得先退回掩护后。'
              }
            }
          ],
          fleeable: true,
          win: {
            goto: 'a2_22',
            effects: [
              'flag handover_people_saved',
              'xp 100'
            ]
          },
          lose: {
            goto: 'a2_22',
            effects: [
              'hp 1',
              'flag handover_people_hidden',
              'world lives -1'
            ]
          },
          fled: {
            goto: 'a2_22',
            effects: [
              'flag handover_people_hidden',
              'world lives -1'
            ]
          },
          reward: [
            'gold +12'
          ]
        }
      },
      {
        text: '借守卫交接的空隙分批带走居民',
        check: {
          skill: 'deception',
          dc: 15,
          party: true,
          alt: [
            'stealth'
          ]
        },
        ok: {
          text: '你让两边都以为居民已经交给对方核验，趁他们相互确认时把人分批送离侧街。没有谁因此得到新的占有权。',
          goto: 'a2_22',
          effects: [
            'flag handover_people_saved',
            'world lives +1'
          ]
        },
        fail: {
          text: '守卫发现了矛盾，你留在原地拖住盘问，其他人先把居民带走。最后追来的短棍打中你的肩，人已经到了安全处。',
          goto: 'a2_22',
          effects: [
            'flag handover_people_saved',
            {
              if: 'hp > 6',
              then: [
                'hp -6'
              ],
              else: [
                'hp 1'
              ]
            }
          ]
        }
      }
    ]
  },
  a2_22: {
    id: 'a2_22',
    title: '新港务官',
    loc: '巨港城 · 南码头',
    date: '1759年10月4日',
    text: [
      '新港务官搬进海关，所有进出港的船都要接受公司的检查。码头重新忙起来，有些货物比过去走得更快，工人却发现自己遇到纠纷时必须去公司设下的席前陈述。原来的议事人还在，能决定的事情已少了许多。',
      '长归号没有离开，诊所和船台也继续开着。摩耶与其他想自由生活的人仍需要能够拒绝强征的地方，你们所建立的联系因此没有失去意义。接下来的几年，要在新权力已经站稳的岸上，把曾经答应过的生活真正保住。',
      {
        if: 'flag.maya_free',
        text: '摩耶领到了自己选择的工作报酬，她先买了新鞋，再留下下一月的房租。'
      },
      {
        if: 'flag.handover_people_saved',
        text: '旧议事厅外被带出来的居民已分头住进诊所和船台附近，没有人被登记到谁的名下。'
      },
      {
        if: 'flag.handover_people_hidden',
        text: '旧议事厅外那场混乱里没能带出所有人，有几个已被债主的守卫押走，诊所和船台正设法打听他们的下落。'
      },
      {
        if: 'flag.god_convoy_saved',
        text: '那支被你完整送回港的船队仍在运营，几位船长答应以后继续帮助沿岸居民。'
      }
    ],
    choices: [
      {
        text: '把诊所和船台联络起来，为接下来的生活留好支撑',
        goto: 'a3_01',
        effects: [
          'rep dockworkers +1',
          'world lives +1'
        ],
        result: '你们把能提供药物、工作和接应船的人重新联络起来。公司已经掌握港务，人们仍有可以互相帮助的办法。'
      },
      {
        text: '利用现有通行许可，继续把货物与消息带到各处',
        goto: 'a3_01',
        effects: [
          'rep seafarers +1',
          'world trade +1'
        ],
        result: '长归号按新的手续出港，也把各处的需要带回来。你们保持着往来，准备在下一次征用到来时作出选择。'
      }
    ],
    first: [
      'flag port_taken',
      'level 6',
      'world pressure 7',
      'world liberty -2',
      'quest q_main stage 6',
      'codex port_takeover'
    ]
  }
};
