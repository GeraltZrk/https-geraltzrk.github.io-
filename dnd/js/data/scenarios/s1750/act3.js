// s1750 / act3.js: scene data.
export const SCENES = {
  a3_01: {
    id: 'a3_01',
    title: '新旗下面',
    loc: '巨港城 · 南码头',
    date: '1759年10月5日',
    text: [
      '换旗后的第九天，公司把海关、炮垒和军粮库交给同一名军官调度。船照样靠岸，搬运工却得先等军用货物卸完，才能去取已经售出的米。共和国的官员仍坐在原来的屋里，门外站岗的人换了制服。',
      '长归号停在内湾，船员正在接回交接那天失散的家属。雷诺派人请你继续协助维持航路，说此时停船只会让岸上更缺粮。他确实能让药粮运进来，也已能决定谁不得参与这笔生意。',
      {
        speaker: '阿蒂拉',
        text: '以前我们得问本地管事，现在还得问公司的军官。多了一道门，总不能就算日子好过了吧。',
        if: 'party.atila'
      },
      {
        if: 'is.god',
        text: '新来的卫兵认出你，先把手从枪上放开。码头工人看着你与他们之间空出的一段路，尝试把抬米的扁担重新挑起来。'
      }
    ],
    choices: [
      {
        text: '先把交接时失散的家属带回住处',
        goto: 'a3_02',
        effects: [
          'world lives +1',
          'rep dockworkers +1'
        ],
        result: '家属沿你们清出的路离开码头，邻居认领了需要照料的老人。仍在找人的家庭也知道该去哪里等消息。'
      },
      {
        text: '接受一次运粮委托，要求保留独立船员',
        goto: 'a3_02',
        effects: [
          'gold +18',
          'rep company +1',
          'flag company_service'
        ],
        result: '公司拨来这一航的定金，船员只答应运粮，不接受长期征调。你把明确的工作范围告诉等候装货的人。'
      }
    ],
    chapter: '第三幕 · 被接管的海岸',
    first: [
      'level 6',
      'quest q_main stage 6'
    ]
  },
  a3_02: {
    id: 'a3_02',
    title: '粮食先到军营',
    loc: '巨港城 · 军粮码头',
    date: '1759年10月8日',
    text: [
      '河里来的稻米堆在军粮码头，运货船已经空了，住在附近的人却还得去更远的市场买高价粮。守仓人解释，驻军必须先留足口粮，余下的货再由取得资格的商人转售。几个本地粮商已经拿到新资格，正与公司军需官商谈下一批价格。',
      '你在卸货处发现一船米里混着受潮的麻袋。若直接按原数收入军库，驻军会把腐坏部分也算作已经留给居民的余量。问题发生在称重、验货和实际分配之间，需要有人当面打开货包。'
    ],
    choices: [
      {
        text: '逐包检查粮食，把可食用的余量当众分清',
        check: {
          skill: 'investigation',
          dc: 15,
          party: true,
          mods: [
            {
              if: 'rep.company >= 2',
              n: 2,
              why: '军需官愿意让你进入卸货处'
            }
          ]
        },
        ok: {
          text: '坏米被分开处理，军需官不能再把它算作居民的那份。可食用的米随即装上民用小艇，送去仍在等粮的街区。',
          goto: 'a3_03',
          effects: [
            'flag a3_grain_measured',
            'world lives +1',
            'world trade +1'
          ]
        },
        fail: {
          text: '守仓人不肯等你检查完全部货物，你先保住已经开验的几批。其余粮需要另找买主补足，港口多耽误了半天。',
          goto: 'a3_03',
          effects: [
            'flag a3_grain_measured',
            'world trade -1'
          ]
        }
      },
      {
        text: '按公司随船人员的旧流程要求先验后收',
        goto: 'a3_03',
        tag: '公司出身',
        if: "origin == 'company'",
        effects: [
          'flag a3_grain_measured',
          'world lives +1',
          'rep company +1'
        ],
        result: '你指出军库自己也不能长期接收坏粮。军需官让守仓人按原来的检验步骤做完，居民终于取到实际能吃的那一份。'
      }
    ]
  },
  a3_03: {
    id: 'a3_03',
    title: '卸货的人也被算进去了',
    loc: '巨港城 · 民用粮船',
    date: '1759年10月8日',
    text: [
      '民用粮船正准备离开，一名本地仓场管事带着公司艇兵踏上跳板。他指认两名装卸工欠着旧债，要求把人扣下，连同他们正在搬的米一并送回仓场。艇兵只听过管事关于逃役的说法，已经把枪举到肩上。',
      {
        if: 'flag.a3_grain_measured',
        text: '你分出来的民用米袋放在船首，附近居民都看见这批粮来自哪里，没人愿意再把它连同搬粮的人一起交出去。'
      },
      '装卸工把扁担放下，试图向枪口后的人说明自己这次领取的是普通工钱。管事叫打手先动手捆人，另一名水手则解开备用小艇。你得先挡住追人的武装，让他们有机会把话说完。'
    ],
    choices: [
      {
        text: '登上粮船，挡住追捕装卸工的人',
        combat: {
          title: '粮船边的抓捕',
          intro: '武装者走上民用粮船，想连粮食与船上的工人一起扣走。',
          enemies: [
            {
              id: 's1750_bond_guard'
            },
            {
              id: 's1750_company_marine'
            },
            {
              id: 's1750_hired_blade'
            }
          ],
          specials: [
            {
              id: 'ramp',
              name: '抬起卸货跳板分开追兵',
              desc: '成功造成全体2d6钝击伤害，让被追的人先登岸。',
              check: {
                skill: 'athletics',
                dc: 15
              },
              success: {
                text: '跳板猛地抬起，追兵撞在护栏上，工人顺着另一侧的缆绳登岸。',
                dmgAll: '2d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '你没能及时松开装置，只得先退回掩护后。'
              }
            },
            {
              id: 'grain',
              name: '松开空袋垛阻挡枪手视线',
              desc: '成功造成全体2d6钝击伤害。',
              check: {
                skill: 'sleight',
                dc: 15
              },
              success: {
                text: '空袋和垫木落进通道，枪手不得不离开原来稳固的射击位置。',
                dmgAll: '2d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '你没能及时松开装置，只得先退回掩护后。'
              }
            }
          ],
          fleeable: true,
          win: {
            goto: 'a3_04',
            effects: [
              'flag a3_grain_people_saved',
              'xp 100'
            ]
          },
          lose: {
            goto: 'a3_04',
            effects: [
              'hp 1',
              'flag a3_grain_people_hidden',
              'world trade -1'
            ]
          },
          fled: {
            goto: 'a3_04',
            effects: [
              'flag a3_grain_people_hidden',
              'world trade -1'
            ]
          },
          reward: [
            'gold +12'
          ]
        }
      }
    ]
  },
  a3_04: {
    id: 'a3_04',
    title: '还在使用的房子',
    loc: '巨港城 · 旧仓街',
    date: '1759年11月2日',
    text: [
      '旧仓街的居民把几间空屋改成临时住处，门前挂着晒干的毯子。公司准备将仓区统一编入保税货场，住在里面的人必须证明自己不妨碍卸货，才有机会留下。房屋能否挡风是一回事，管理者肯不肯承认它可以住人又是另一回事。',
      {
        if: 'flag.god_warehouse_saved',
        text: '你当年保住的仓储仍然完好，街上也没有再出现那场冷雾。如今争执来自谁能使用这些安全房屋，居民拿着自己的钥匙等你一起进去。'
      },
      {
        if: '!flag.god_warehouse_saved',
        text: '早年受损的几间仓房已经修过屋顶，住户用自己的木料支起内墙。大家指给你看修补的位置，希望这些劳动不会又被一句征用全部抹去。'
      },
      {
        if: 'flag.a3_grain_people_hidden',
        text: '藏在后街的装卸工等你带来接应消息，你先把他们安置进有人照看的屋里，再处理仓区的争执。'
      },
      {
        if: 'flag.a3_grain_people_saved',
        text: '粮船上的工人来帮忙搬床，把你挡住追兵争来的时间用到眼前这些房屋上。'
      }
    ],
    choices: [
      {
        text: '安排取水、床位和卸货通道，让住处能继续使用',
        check: {
          skill: 'medicine',
          dc: 15,
          party: true,
          mods: [
            {
              if: 'party.celine',
              n: 2,
              why: '塞莉娜帮助划分照护与生活空间'
            }
          ]
        },
        ok: {
          text: '住处与货道分开，病人能安睡，仓工也能正常卸货。玛丽安同意暂时保留这几间房屋，居民不必立即搬走。',
          goto: 'a3_05',
          effects: [
            'flag a3_houses_kept',
            'world lives +1',
            'flag harbor_relief'
          ]
        },
        fail: {
          text: '你们搬动床架时发现一面墙已经受潮，只好先停用那间屋。所有住户仍得到安置，但其他家庭得挤出一些空余。',
          goto: 'a3_05',
          effects: [
            'flag a3_houses_kept',
            'world trade -1'
          ]
        }
      },
      {
        text: '由护岸互助者共同承担房屋维护',
        goto: 'a3_05',
        tag: '护岸',
        if: "faction == 'shore'",
        effects: [
          'flag a3_houses_kept',
          'flag harbor_relief',
          'rep dockworkers +1',
          'world liberty +1'
        ],
        result: '居民公开分担维修和值守，仓工也保证留下通道。玛丽安面对一处正在运作的住区，无法再说这里只有无人照看的空仓。'
      }
    ]
  },
  a3_05: {
    id: 'a3_05',
    title: '船坞的班钟',
    loc: '巨港城 · 南船坞',
    date: '1760年1月10日',
    text: [
      '南船坞现在同时修理公司炮舰和河口渡船，前者由军需官按时付钱，后者常因等不到材料停在岸上。班钟一响，工人便被要求先去炮舰下作业，几条载过灾民的小船只剩拆开的船板。',
      '多林早先参与修过的抽水泵仍在运转，公司却把出入船坞的钥匙交给征工队。修泵的侏儒尼姆·铜手想保留一套供渡船使用的绞架。它还缺一枚连接件，能修好便不必再等军用吊机腾空。',
      {
        speaker: '多林',
        text: '机器还是那台机器，原来只问船进不进水，现在先问船听谁的命令。我们把另一边的绞架修好吧。',
        if: 'party.dorin'
      }
    ],
    choices: [
      {
        text: '检查连接件，亲手恢复渡船绞架',
        check: {
          skill: 'investigation',
          dc: 15,
          party: true,
          mods: [
            {
              if: 'party.dorin',
              n: 2,
              why: '多林指出承重杆变形的位置'
            }
          ]
        },
        ok: {
          text: '你把承重杆重新校直，绞架稳稳吊起第一条渡船。工人当天便能开始修补船底，公司军需不再占用这里唯一的起吊设备。',
          goto: 'a3_06',
          effects: [
            'flag a3_ferry_hoist',
            'world trade +1'
          ]
        },
        fail: {
          text: '旧连接件在试吊时断开，你及时放下船体，改用两组滑轮分担重量。渡船最终抬起来，你的手臂留下了拉伤。',
          goto: 'a3_06',
          effects: [
            'flag a3_ferry_hoist',
            {
              if: 'hp > 4',
              then: [
                'hp -4'
              ],
              else: [
                'hp 1'
              ]
            }
          ]
        }
      },
      {
        text: '用奇械师的接合方法制作替代连接件',
        goto: 'a3_06',
        tag: '奇械师',
        if: "class == 'artificer'",
        effects: [
          'flag a3_ferry_hoist',
          'world trade +1',
          'rep dockworkers +1'
        ],
        result: '你依现有尺寸重新配出连接件，让工人亲自试吊并确认安全。渡船终于有了能够自己安排的修理位置。'
      },
      {
        text: '请侏儒工友配合细修齿轮，完成绞架试吊',
        goto: 'a3_06',
        tag: '侏儒',
        if: "race == 'gnome'",
        effects: [
          'flag a3_ferry_hoist',
          'world trade +1'
        ],
        result: '尼姆请你钻进主杆下较窄的位置，共同校正齿轮与销孔。试吊成功后，他把可重复检查的步骤教给留守工人。'
      }
    ],
    first: [
      {
        if: 'party.dorin',
        then: [
          'quest q_dorin stage 3'
        ]
      }
    ]
  },
  a3_06: {
    id: 'a3_06',
    title: '雨里的押送',
    loc: '巨港城 · 河口外堤',
    date: '1760年3月18日',
    text: [
      '一队被征来的工人沿外堤走向炮垒，后面跟着不肯与家人分开的孩子。征工队赶着在涨潮前通过，堤边的土却已被连日雨水泡松，最前面的车轮陷了下去。看守仍让人留在锁链里，怕松手以后无法交足人数。',
      '你从内侧走上堤，听见裂开的木车下面有人喊痛。引水小艇已经靠近，若能让看守解开锁链，大家可以先转到船上。堤上没有容纳更多争执的地方，松动的石块不断滚进急水。',
      {
        if: 'flag.a3_ferry_hoist',
        text: '船坞修好的渡船已经能出航，尼姆把它驶到较稳的内岸，给获救者留出一块完整的甲板。'
      }
    ],
    choices: [
      {
        text: '趁堤岸未塌解开锁链，带被押者逐批上船',
        check: {
          skill: 'sleight',
          dc: 16,
          party: true,
          mods: [
            {
              if: 'party.atila',
              n: 2,
              why: '阿蒂拉让接应艇停在稳定的水面'
            }
          ]
        },
        ok: {
          text: '你先开最靠近裂缝的锁，再把人分到两艘小艇。看守失去继续押送的办法，获救者被送往有居民接应的内岸。',
          goto: 'a3_07',
          effects: [
            'flag a3_captives_rescued',
            'world lives +1',
            'world liberty +1'
          ]
        },
        fail: {
          text: '锁环被泥堵住，你用工具硬撬才松开。堤岸坍落前，最后几个人沿你留下的绳子滑到小艇上，你也带着伤撤了下来。',
          goto: 'a3_07',
          effects: [
            'flag a3_captives_rescued',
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
        text: '托住整段堤岸，解开这一队所有人的锁链',
        goto: 'a3_07',
        tag: '神',
        if: 'is.god',
        effects: [
          'flag god_captives_saved',
          'flag a3_captives_rescued',
          'world lives +3',
          'world liberty +2'
        ],
        result: '车轮正把裂缝压得更大，看守还在命令人别动。你踩上将坍的石块，整段外堤随你的脚步重新稳住，锁链从每个人身上松开。看守试图抓住最近的工人，手却只能停在半空。所有被押者完整走到安全的内岸，家属能自由与他们会合，这一队人不再被交回炮垒。'
      },
      {
        text: '先稳住塌陷车辆，以身体护住转船的位置',
        goto: 'a3_07',
        effects: [
          'flag a3_captives_rescued',
          {
            if: 'hp > 5',
            then: [
              'hp -5'
            ],
            else: [
              'hp 1'
            ]
          },
          'world lives +1'
        ],
        result: '你顶住车轴，让艇上的帮手把人依次接走。看守无法独自拖动坏车，最后也只能松开锁链，跟着队伍退向安全处。'
      }
    ]
  },
  a3_07: {
    id: 'a3_07',
    title: '谁能被叫去劳动',
    loc: '巨港城 · 河岸医院',
    date: '1760年3月19日',
    text: [
      '公司军需官来到河岸医院，要求医生把“能够站起来”的病人交给征工队。他带来了药物，也带来一辆准备载人的车，认为既然医院得到公司的供给，就应替军队分担人手不足。',
      '住院者中有人已经能走路，却还不能承受炮垒的重活。塞莉娜给药柜上了锁，要求军需官先听完每个人的病情。医院其他医者也留在病床旁，等待你决定是否把治疗换成强制劳动的筛选。',
      {
        speaker: '塞莉娜',
        text: '让他站起来，是为了让他能回家。我不会让这件事变成你们挑人去炮垒的凭据。',
        if: 'party.celine'
      },
      {
        if: 'flag.god_captives_saved',
        text: '昨日被你解放的工人已经安全回到家属身边，征工车无法再将他们带走。军需官此次瞄准的是医院里另外一批正在康复的人。'
      }
    ],
    choices: [
      {
        text: '拒绝交人，让康复者自己决定何时出院',
        goto: 'a3_08',
        effects: [
          'flag celine_task_done',
          'quest q_celine done',
          'approval celine +2',
          'world lives +1',
          'world liberty +1',
          'rep company -1'
        ],
        result: '医生保留对治疗的判断，病人能回到家属身边。军需官收回了部分供给承诺，医院转向码头互助者补药，塞莉娜继续与你同行。'
      },
      {
        text: '安排自愿的轻活，工资与治疗分开',
        goto: 'a3_08',
        effects: [
          'flag celine_task_done',
          'quest q_celine done',
          'approval celine +1',
          'world trade +1'
        ],
        result: '愿意修补绷带架的康复者领到工钱，不愿工作的人仍能继续治疗。塞莉娜逐床说明这个安排，并确认征工车空着离开。'
      },
      {
        text: '把能够站立的伤员交给征工队',
        goto: 'a3_08',
        effects: [
          'flag celine_left',
          'companion -celine',
          'quest q_celine fail',
          'rep company +2',
          'world lives -1'
        ],
        result: '军需官留下药物，把病人带上车。塞莉娜留在医院，去找能追回他们的人，她不再为你的队伍行医。'
      }
    ]
  },
  a3_08: {
    id: 'a3_08',
    title: '摩耶自己的去处',
    loc: '巨港城 · 修帆仓场',
    date: '1760年4月2日',
    text: [
      '富商跋多的修帆仓场如今接下了公司的大单，仓门旁却仍有看守阻止工人随意离开。船帆需要熟练的手，跋多便把失去工期说成军需损失，想让公司替他追回已经离开的人。你来到门前，先听见的是工人向外面家属问候的声音。',
      {
        if: 'flag.maya_free && !flag.maya_returned',
        text: '摩耶正在门外替自愿雇她的船主修帆。她告诉你，自己好不容易能决定去哪里，不会因为跋多接了新订单便把从前的日子重新过一遍。'
      },
      {
        if: '!flag.maya_free || flag.maya_returned',
        text: '摩耶仍受仓场控制。她从侧门向你指出看守换岗时会松开的缆门，愿意自己带同伴出来，需要外面有人挡住随后的追赶。'
      },
      {
        speaker: '阿蒂拉',
        text: '她要的是能自己决定去哪里。你肯帮忙，就帮她守住这个决定，别替她许下另一种报恩。',
        if: 'party.atila'
      }
    ],
    choices: [
      {
        text: '确认她的自由雇佣，阻止跋多重新领人',
        goto: 'a3_09',
        if: 'flag.maya_free && !flag.maya_returned',
        effects: [
          'flag atila_task_done',
          'quest q_atila done',
          'approval atila +1',
          'world liberty +1'
        ],
        result: '摩耶和新雇主当面说明合作，船主们也拒绝让跋多把自由工人重新登记回仓场。她决定做完手头这张帆，再自己安排下一程。'
      },
      {
        text: '守住缆门，接出摩耶和愿意离开的工人',
        check: {
          skill: 'athletics',
          dc: 16,
          party: true,
          mods: [
            {
              if: 'party.atila',
              n: 2,
              why: '阿蒂拉守住仓场外的接应船'
            }
          ]
        },
        ok: {
          text: '你挡住缆门后的看守，摩耶领着同伴走出仓场。外面的船工接走他们，跋多再也不能把这批人锁回修帆屋。',
          goto: 'a3_09',
          effects: [
            'flag maya_free',
            'unflag maya_returned',
            'flag atila_task_done',
            'quest q_atila done',
            'world liberty +1'
          ]
        },
        fail: {
          text: '看守在缆门边将你推倒，你抱住横杆不让门闭合。摩耶带同伴从你撑住的缺口钻出去，船工随后回来接你。',
          goto: 'a3_09',
          effects: [
            'flag maya_free',
            'unflag maya_returned',
            'flag atila_task_done',
            'quest q_atila done',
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
        },
        if: '!flag.maya_free || flag.maya_returned'
      },
      {
        text: '把已经自由的摩耶交回仓场，领取军需报酬',
        goto: 'a3_09',
        effects: [
          'flag maya_returned',
          'unflag maya_free',
          'flag atila_left',
          'companion -atila',
          'quest q_atila fail',
          'rep company +1',
          'gold +25'
        ],
        result: '你接受跋多的报酬，让看守从门外带走已经自由受雇的摩耶。她抓住自己的修帆刀，要求你说明为何反悔。阿蒂拉拒绝这次交易，离开队伍寻找其他营救办法，此前的自由是被你亲手交回的。',
        if: 'flag.maya_free && !flag.maya_returned'
      },
      {
        text: '支持跋多继续扣住摩耶，领取军需报酬',
        goto: 'a3_09',
        effects: [
          'flag maya_returned',
          'unflag maya_free',
          'flag atila_left',
          'companion -atila',
          'quest q_atila fail',
          'rep company +1',
          'gold +25'
        ],
        result: '跋多付给你一笔军需报酬，摩耶被留在仓场里。阿蒂拉明确拒绝这次交易，离开队伍寻找其他营救办法，你不能再声称她已经安全自由。',
        if: '!flag.maya_free || flag.maya_returned'
      }
    ]
  },
  a3_09: {
    id: 'a3_09',
    title: '船长想回家',
    loc: '巨港城 · 长归号泊位',
    date: '1760年9月6日',
    text: [
      '长归号已经修好，却接到留港征调的要求。雷诺要它为炮垒运石料，闻澜和船员则准备向烟州送一航粮药，接回仍在辗转的亲属。苏瑞在码头替大家整理联系地址，反复说明自己知道的只是哪几户人还活着、正在哪里等船。',
      '闻澜请你把货舱看过再作决定。石料的军费来得稳，救济航行可能几个月没有收益，这条船仍由她和船员共同经营。她要求船员能够把粮药送出去，不能因为认识了你就失去自己的归程。',
      {
        speaker: '闻澜',
        text: '让他们先走。我把替班船长找好了，家里的人也知道怎么接船。你要我帮忙，我还可以留下，可船不能一直被扣着。',
        if: 'party.wenlan'
      }
    ],
    choices: [
      {
        text: '允许家属与救济船归航，留下自愿协助的人',
        goto: 'a3_10',
        effects: [
          'flag wenlan_task_done',
          'world lives +1',
          'rep seafarers +1',
          {
            if: 'party.wenlan',
            then: [
              'quest q_wenlan done',
              'approval wenlan +2'
            ]
          }
        ],
        result: [
          '船员推举的替班船长接过舵，长归号载粮药驶向烟州。',
          {
            if: 'party.wenlan',
            text: '闻澜自愿留下与你继续工作，往后你们使用贝拉联系的本地小船，不把离开的船再当作随手可用。'
          },
          {
            if: '!party.wenlan',
            text: '闻澜随船去接家人，把本地接驳交给熟识的船主。你以后仍可找其他小船，她与你仍可通消息，各自的去向由自己决定。'
          }
        ]
      },
      {
        text: '与海员合担航费，保证往返联系不断',
        goto: 'a3_10',
        tag: '共帆',
        if: "faction == 'sails'",
        effects: [
          'flag wenlan_task_done',
          'flag fleet_ready',
          'world trade +1',
          {
            if: 'party.wenlan',
            then: [
              'quest q_wenlan done',
              'approval wenlan +1'
            ]
          }
        ],
        result: [
          '不同船主分担货物与接驳，长归号按约定出海，苏瑞知道下一次在哪里送来家书。',
          {
            if: 'party.wenlan',
            text: '闻澜与替班船长交接清楚，仍留下与你合作。'
          },
          {
            if: '!party.wenlan',
            text: '闻澜感谢同行分担航费，自己随船出发，往后的联络由两地船主继续承担。'
          }
        ]
      },
      {
        text: '强制扣下长归号，要求船员替公司运石',
        goto: 'a3_10',
        effects: [
          'rep company +2',
          'world trade +1',
          {
            if: 'party.wenlan',
            then: [
              'flag wenlan_left',
              'companion -wenlan',
              'quest q_wenlan fail'
            ]
          }
        ],
        result: [
          '闻澜与船员当面拒绝你的要求，带着属于他们的船离港。公司替你另派运石艇，长归号不再供你调度。',
          {
            if: 'flag.wenlan_left',
            text: '她与你分开，此后不再参与队伍的行动。'
          },
          {
            if: '!flag.wenlan_left',
            text: '她没有随你同行，也不肯因为这一笔军费替你强迫自己的船员。'
          }
        ]
      }
    ]
  },
  a3_10: {
    id: 'a3_10',
    title: '旧主人与新军官',
    loc: '巨港城 · 仓场后门',
    date: '1760年11月14日',
    text: [
      '你在仓场后门看见跋多与公司军官分配一批新帆的收入，本地守港军官辛陀去年换旗时带一部分部下离开，留在城里的随员如今仍替他来取报酬。几方互相抱怨分得太少，却没有谁问过缝帆工人能否领清工钱。所谓新秩序，正由仍握着旧锁的人参与维持。',
      '外面等家人的住户发现侧门又被关上，开始敲门。跋多怕消息传到正在商谈的船主那里，叫守卫把吵得最响的人也拖进来。公司军官没有制止，反而让枪手守住后巷。你离门最近，必须决定怎样把这些人带出包围。'
    ],
    choices: [
      {
        text: '冲进后门，阻止守卫拖走家属',
        combat: {
          title: '仓场后门',
          intro: '跋多的守卫与公司雇兵合力拖人，试图把外面的亲属也关进仓场。',
          enemies: [
            {
              id: 's1750_bond_guard'
            },
            {
              id: 's1750_bond_guard'
            },
            {
              id: 's1750_company_marine'
            }
          ],
          specials: [
            {
              id: 'counterweight',
              name: '放下缆门配重隔开抓捕者',
              desc: '成功全体受2d6钝击伤害，家属得以离开门口。',
              check: {
                skill: 'sleight',
                dc: 16
              },
              success: {
                text: '配重落下，缆门将追兵分在两边，你挡住近处的人，让家属穿过通道。',
                dmgAll: '2d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '你没能及时松开装置，只得先退回掩护后。'
              }
            },
            {
              id: 'beam',
              name: '拆下遮篷横梁破坏队列',
              desc: '成功全体受2d6钝击伤害。',
              check: {
                skill: 'athletics',
                dc: 16
              },
              success: {
                text: '横梁撞向盾列，守卫不得不腾出双手稳住自己，刚被抓住的人松开了束缚。',
                dmgAll: '2d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '你没能及时松开装置，只得先退回掩护后。'
              }
            }
          ],
          fleeable: true,
          win: {
            goto: 'a3_11',
            effects: [
              'flag a3_families_safe',
              'xp 100'
            ]
          },
          lose: {
            goto: 'a3_11',
            effects: [
              'hp 1',
              'flag a3_families_hidden',
              'world liberty -1'
            ]
          },
          fled: {
            goto: 'a3_11',
            effects: [
              'flag a3_families_hidden',
              'world liberty -1'
            ]
          },
          reward: [
            'gold +12'
          ]
        }
      },
      {
        text: '借卸货坡道带家属穿出后巷',
        check: {
          skill: 'stealth',
          dc: 16,
          party: true,
          mods: [
            {
              if: 'rep.dockworkers >= 3',
              n: 2,
              why: '工人熟悉并愿意打开后巷通路'
            }
          ]
        },
        ok: {
          text: '货车暂时挡住枪手的视线，你领家属钻出后巷。等守卫追出来，贝拉联络的小艇已把他们接到另一处有人看护的泊位。',
          goto: 'a3_11',
          effects: [
            'flag a3_families_safe',
            'rep dockworkers +1'
          ]
        },
        fail: {
          text: '最后一辆货车停得太早，你只好站到巷口引开追兵。家属按你指的路全部离开，你绕回来时已经擦破肩背。',
          goto: 'a3_11',
          effects: [
            'flag a3_families_safe',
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
        text: '要求本地官署人员当众阻止拿家属抵账',
        goto: 'a3_11',
        tag: '河口出身',
        if: "origin == 'estuary'",
        effects: [
          'flag a3_families_safe',
          'rep council -1',
          'world liberty +1'
        ],
        result: '你叫出认识的办事人，请他们走到围观者面前说明谁下了命令。辛陀的随员不肯承认公然拿家属抵账，迫使守卫松手，跋多记下了这次难堪。'
      }
    ]
  },
  a3_11: {
    id: 'a3_11',
    title: '水流留下的位置',
    loc: '巨港城 · 旧泄水渠',
    date: '1760年11月16日',
    text: [
      '旧渠里原本容得下小船，公司修的仓墙却把泄水口缩窄，水灵沿墙脚反复拍打，附近住户的井也开始变浑。祭师提婆波罗带着两名居民等你来，想把取水口与灵活动的范围重新分开。这里没有能重新封住整个河口的大高庙。',
      '军官提议用炮轰开渠底，让积水尽快排走。下游住户知道那样会把碎石与污水一起冲进自家门口，请你先看清旧闸怎么开。眼前的冲突能被具体修复，不必把每一个灵都逼成必须消灭的敌人。',
      {
        if: 'flag.a3_families_hidden',
        text: '刚从仓场后门逃出的家属已经藏进附近住户家里，邻居请你帮忙把污水排离他们暂住的屋子。'
      },
      {
        if: 'flag.a3_families_safe',
        text: '获救家属自愿来帮忙搬沙袋，想让接纳自己的住处也安全一些。'
      }
    ],
    choices: [
      {
        text: '观察水灵的活动，重开不冲毁住处的泄水口',
        check: {
          skill: 'nature',
          dc: 16,
          party: true,
          mods: [
            {
              if: 'flag.spirit_terms',
              n: 2,
              why: '早先已经了解本地小灵的活动边界'
            }
          ]
        },
        ok: {
          text: '水流沿旧闸分开，灵退到不再被堵塞的渠弯。居民取得清水，祭师与工人一起安排以后怎样维护这里。',
          goto: 'a3_12',
          effects: [
            'flag a3_water_agreed',
            'quest q_spirits done',
            'world lives +1',
            'world trade +1'
          ]
        },
        fail: {
          text: '你第一次打开的缝太急，只好在冷水里重新堵住，再从侧闸慢慢泄流。渠口最终恢复，你受了伤，也耽误了一批货物通行。',
          goto: 'a3_12',
          effects: [
            'flag a3_water_agreed',
            'quest q_spirits done',
            {
              if: 'hp > 5',
              then: [
                'hp -5'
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
        text: '让居民与祭师先移取水处，再共同清理渠口',
        goto: 'a3_12',
        effects: [
          'flag a3_water_agreed',
          'quest q_spirits done',
          'rep temples +1',
          'world lives +1'
        ],
        result: '居民先用临时水桶供应干净水，再分段清开旧渠。水灵不再冲击仓墙，附近的住处逐渐干燥下来。'
      },
      {
        text: '以神力恢复这段水道，让居民与灵各得安处',
        goto: 'a3_12',
        tag: '神',
        if: 'is.god',
        effects: [
          'flag a3_water_agreed',
          'quest q_spirits done',
          'world lives +2',
          'world trade +1'
        ],
        result: '你把挤住水流的墙基移离旧渠，浑水与净水重新分开。水灵绕着恢复的渠弯游过，岸上的孩子可以放心把水桶递下去。'
      }
    ]
  },
  a3_12: {
    id: 'a3_12',
    title: '造船的人',
    loc: '巨港城 · 小船修理台',
    date: '1761年1月20日',
    text: [
      '征工队找到修理台，要把几条能载人的小船拆成封锁河道的浮障。工匠不肯拆掉自己刚修好的船，军官便叫守卫把他们的家属带到台边，说只要工作做完就放人。旁边的木材还有其他用途，最快的办法却总被解释成唯一的办法。',
      '多林把钳子放到桌上，指给你看怎样拆掉军用绞盘的接合件而保留起吊能力。他能让工人停下，不让任何家庭被扣作抵押，你也可以反过来要求他替征工队把事情做完。',
      {
        speaker: '多林',
        text: '把家人扣在这里，干活的人哪还能说不愿意？我不替他们修这座笼子，你也别叫我留下看着。',
        if: 'party.dorin'
      },
      {
        if: 'flag.a3_ferry_hoist',
        text: '渡船绞架仍能正常起吊，工匠有办法把完整的小船送下水，不必等公司军用吊机批准。'
      }
    ],
    choices: [
      {
        text: '护住家属，让工匠保留自己修好的船',
        goto: 'a3_13',
        effects: [
          'flag dorin_task_done',
          'world liberty +1',
          'flag a3_boats_preserved',
          {
            if: 'party.dorin',
            then: [
              'quest q_dorin done',
              'approval dorin +2'
            ]
          }
        ],
        result: [
          '你带家属离开看守范围，工匠用自己的绞架把小船送下水，军官得另找浮障材料。',
          {
            if: 'party.dorin',
            text: '多林收起工具，继续与你行动。'
          },
          {
            if: '!party.dorin',
            text: '多林留在修理台帮工匠收拾部件，准备带他们一起把最后一条船送下水。'
          }
        ]
      },
      {
        text: '亲自拆开军用接合件，让修理台只做民用工作',
        goto: 'a3_13',
        effects: [
          'flag dorin_task_done',
          'flag a3_boats_preserved',
          {
            if: 'hp > 4',
            then: [
              'hp -4'
            ],
            else: [
              'hp 1'
            ]
          },
          {
            if: 'party.dorin',
            then: [
              'quest q_dorin done',
              'approval dorin +1'
            ]
          }
        ],
        result: '你取下控制军用浮障的连接销，带工匠把可用部件装回民船绞架。家属在你们保护下离开，修理台恢复了原本的工作。'
      },
      {
        text: '支持扣留家属，逼工匠完成浮障',
        goto: 'a3_13',
        effects: [
          'rep company +2',
          'world pressure +1',
          {
            if: 'party.dorin',
            then: [
              'flag dorin_left',
              'companion -dorin',
              'quest q_dorin fail'
            ]
          }
        ],
        result: [
          '征工队把家属留在台边，多林拒绝接过军用工具，转去寻找能保护这些家庭的人。',
          {
            if: 'flag.dorin_left',
            text: '他与你分开，不再为队伍维护器械。'
          },
          {
            if: '!flag.dorin_left',
            text: '他原本就没有随你同行，今后也不会替这项征工安排修补机器。'
          }
        ]
      }
    ]
  },
  a3_13: {
    id: 'a3_13',
    title: '旗舰仍在河口',
    loc: '巨港城 · 临河高台',
    date: '1761年5月4日',
    text: [
      '一年多来，公司把临时营地修成了固定炮垒，玫瑰誓言号仍停在能看见进出河口船只的位置。你从高台望见军用渡船经过，旁边是不得不等它先走的小艇。居民已经学会避开炮口，也逐渐发现自己能自由选择的地方越来越少。',
      '玛丽安说雷诺准备在明年把独立仓区并入公司的连续防线，商站想要更多买主，总管却首先要一条无人能够拒绝的通路。你可以继续保住眼前的人。',
      {
        if: 'is.god',
        text: '你也可以用神力走到旗舰上，彻底解除支撑这套统治的武力。'
      }
    ],
    choices: [
      {
        text: '先联系仍愿意独立经营的船主与仓工',
        goto: 'a3_14',
        effects: [
          'rep seafarers +1',
          'world liberty +1'
        ],
        result: '贝拉找到几名愿意共同承担风险的船主，仓工也约好保持联系。公司仍统治港口，你们却没有完全失去自己的合作方式。'
      },
      {
        text: '请玛丽安说明仓区居民怎样被安置',
        goto: 'a3_14',
        effects: [
          'rep company +1',
          'world lives +1'
        ],
        result: '玛丽安答应先让住户参与商站的会谈，不让总管把整片街区当作空地。你把会谈的日期带给居民，准备让他们亲自出现。'
      },
      {
        text: '登临旗舰，彻底结束公司的殖民统治',
        goto: 'gd_01',
        tag: '神改写',
        if: 'is.god',
        effects: [
          'flag gd_from_a3',
          'unflag gd_from_a1',
          'unflag gd_from_a2',
          'unflag gd_from_f'
        ],
        result: '你走下高台，海面在脚下稳住。旗舰上的哨兵发现你正在独自接近，举起枪却没有开火，岸上的人停下劳作，看着你走向那艘决定了他们生活的船。'
      }
    ]
  },
  a3_14: {
    id: 'a3_14',
    title: '两条街之间',
    loc: '巨港城 · 贝拉的船棚',
    date: '1761年5月5日',
    text: [
      '贝拉在两条街之间租下一座船棚，外侧放救生艇，内侧供受伤的人休息。她让公司水手和独立船员都能来买药，却不允许任何人在棚里抓人抵债。这个小小的规矩靠大家愿意留下帮忙才能维持。',
      '货摊上有治疗药、干绷带和可以修复的旧武器，修船工拿自己的工具换了几份新配件。你们可以在这里睡一夜，也可以把接下来需要的帮助逐一说清。贝拉先问每艘船愿意做什么，再安排工作，没有把人合成一支听令的队伍。',
      {
        if: 'flag.wenlan_left',
        text: '闻澜已与自己的船离开，贝拉只把她愿意出租的本地小艇交给你。押金、归还时间和船员报酬都当面说清。'
      },
      {
        if: '!flag.wenlan_left',
        text: '长归号正沿海路送粮药，你们使用贝拉联系的本地小艇。{?party.wenlan:闻澜留下的航海经验仍能帮助船员，船本身却不是此刻停在棚外的那一条。|闻澜随长归号走在海路上，棚外停着的只是租来的本地小艇。}'
      }
    ],
    choices: [
      {
        text: '轮班守棚，休息一夜',
        once: true,
        effects: [
          'rest long'
        ],
        result: '棚外有人替你们看住小艇，受伤的人换了药，其他人终于睡足一夜。天亮时，货摊又传来整理工具的声音。'
      },
      {
        text: '帮贝拉安排小艇分工，留一条救护船',
        once: true,
        effects: [
          'flag a3_rescue_skiff',
          'world lives +1'
        ],
        result: '船主们将救护船从日常送货中分出，商议怎样轮流承担损失。需要接伤者时，不必再临时寻找一条肯停工的船。'
      },
      {
        text: '替工人修好船棚的旧绞轮',
        once: true,
        effects: [
          'rep dockworkers +1',
          'world trade +1'
        ],
        result: '你与工人拆开绞轮，把磨坏的轴换下。货物和小艇都能更稳地通过狭窄棚口，留下值守的人也轻松了一些。'
      },
      {
        text: '带上补给，去看被扣的独立小艇',
        goto: 'a3_15'
      }
    ],
    shop: {
      name: '贝拉船棚货摊',
      blurb: '药物与可在潮湿岸地使用的普通装备。',
      stock: [
        'healing_potion',
        'greater_healing_potion',
        'bandage',
        'strong_antitoxin',
        'breastplate',
        'musket'
      ],
      buyback: 0.5
    },
    first: [
      'rest short'
    ]
  },
  a3_15: {
    id: 'a3_15',
    title: '船主站在岸上',
    loc: '巨港城 · 征用艇泊位',
    date: '1761年5月6日',
    text: [
      '几名独立船主站在岸上，看着自己的小艇被拴进公司浮障。他们原本答应租出船运一趟货，军官却以尚未结清费用为由不肯归还，还叫雇兵赶走前来询问的人。小艇一旦失去，岸上就得依靠公司才能接送伤者和粮食。',
      {
        if: 'flag.a3_boats_preserved',
        text: '你保住的修理台仍有能够下水的新船，工匠派来帮手准备接应，拒绝让一项征用吞掉全港剩余的选择。'
      },
      '贝拉把自己的艇停在侧面，愿意接走受伤者，却坚持归还船只不能只靠自己再送出一条船。你走上栈桥，守卫的枪口随之转来，后面的船主等着你真正打通这段路。'
    ],
    choices: [
      {
        text: '夺回系缆栈桥，让船主带走自己的艇',
        combat: {
          title: '被扣的小艇',
          intro: '公司雇兵把民船当作征用物，向试图靠近的船主挥动武器。',
          enemies: [
            {
              id: 's1750_company_marine'
            },
            {
              id: 's1750_company_marine'
            },
            {
              id: 's1750_hired_blade'
            }
          ],
          specials: [
            {
              id: 'boom',
              name: '转开码头吊杆，打断枪手配合',
              desc: '成功全体受2d6钝击伤害。',
              check: {
                skill: 'athletics',
                dc: 16
              },
              success: {
                text: '吊杆掠过狭窄甲板，枪手被迫离开同一条射线，船主趁机靠近自己的艇。',
                dmgAll: '2d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '你没能及时松开装置，只得先退回掩护后。'
              }
            },
            {
              id: 'moor',
              name: '解开临岸系缆，拉离被扣的船',
              desc: '成功全体受2d6钝击伤害。',
              check: {
                skill: 'survival',
                dc: 16
              },
              success: {
                text: '艇身被潮水拉开，守卫无法再守住唯一的跳板，挤在岸边的武装者互相挡住了路。',
                dmgAll: '2d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '你没能及时松开装置，只得先退回掩护后。'
              }
            }
          ],
          fleeable: true,
          win: {
            goto: 'a3_16',
            effects: [
              'flag a3_skiffs_released',
              'xp 100'
            ]
          },
          lose: {
            goto: 'a3_16',
            effects: [
              'hp 1',
              'flag a3_skiffs_people_saved',
              'world trade -1'
            ]
          },
          fled: {
            goto: 'a3_16',
            effects: [
              'flag a3_skiffs_people_saved',
              'world trade -1'
            ]
          },
          reward: [
            'gold +12'
          ]
        }
      }
    ]
  },
  a3_16: {
    id: 'a3_16',
    title: '这一航装什么',
    loc: '巨港城 · 民用小艇码头',
    date: '1761年5月8日',
    text: [
      '几艘小艇准备把剩余粮食送往临河住区，也要把木料运到正在修补的外港。粮食能让人等过下一周，木料则能让更多船按时恢复工作，贝拉请你和接货的居民一起分配，别等船装满以后才发现彼此要的不同。',
      {
        if: 'flag.a3_skiffs_released',
        text: '船主带回了被扣的小艇，愿意多承担一批货。你们可以从较宽裕的船位里作选择，不必重新向征用者请求许可。'
      },
      {
        if: 'flag.a3_skiffs_people_saved',
        text: '有几条小艇仍没拿回来，贝拉借来浅吃水的货筏补足。货能送出去，只是每一趟都需要更加小心。'
      },
      {
        if: 'flag.a3_rescue_skiff',
        text: '专用救护艇留着干净的空舱，众人明确不把它塞满货，临时需要接人时才能立即出发。'
      }
    ],
    choices: [
      {
        text: '按吃水与岸边需要分配货物，减少二次转运',
        check: {
          skill: 'survival',
          dc: 16,
          party: true,
          mods: [
            {
              if: 'party.wenlan',
              n: 2,
              why: '闻澜帮助区分不同船型的承载'
            }
          ]
        },
        ok: {
          text: '你让深浅不同的小艇各运适合的一段，粮和木料都找到实际接收的人。船主们约好以后遇到急事按同样办法互相接力。',
          goto: 'a3_17',
          effects: [
            'flag fleet_ready',
            'world trade +1',
            'world lives +1'
          ]
        },
        fail: {
          text: '一处浅滩比预想更窄，你亲自卸下部分木料重新转运。粮食按时上岸，修船材料晚了一天，额外工钱由你先补出。',
          goto: 'a3_17',
          effects: [
            'flag fleet_ready',
            'gold -12'
          ]
        }
      },
      {
        text: '优先送粮，把这一航留给最急的住区',
        goto: 'a3_17',
        effects: [
          'flag harbor_relief',
          'world lives +2',
          'world trade -1'
        ],
        result: '住区当天便能开火煮饭，外港修船则需要再等一航。你把延期当面告诉修船工，没有让他们在岸上空等。'
      },
      {
        text: '先送修船料，争取更多下一航的运力',
        goto: 'a3_17',
        effects: [
          'flag fleet_ready',
          'world trade +2',
          'world lives -1'
        ],
        result: '木料先运到外港，修船的人能继续工作。等粮的住区不得不少分一餐，你和居民商量怎样把余下食物撑到船回来的时候。'
      }
    ]
  },
  a3_17: {
    id: 'a3_17',
    title: '商站主管的条件',
    loc: '巨港城 · 公司商站',
    date: '1761年5月11日',
    text: [
      '玛丽安在商站接见你，桌上放着刚从各码头送来的货样。她需要独立船继续靠岸，也不想让雷诺的军队把潜在买主赶成没有收入的难民。她提出租用一部分仓区，承担修缮和稳定购货，但要求公司优先使用其中最好的卸货口。',
      '居民代表并不完全反对公司生意，问题是优先使用会不会再变成别人只能等待。玛丽安愿意留下受理申诉的人，雷诺却还没承诺照办。你可以争取更明确的局部保护，也可以把时间用在组织独立货源上。',
      {
        speaker: '塞莉娜',
        text: '我会收他们送来的药，但病人进不进门，不能由送药的人决定。这个得先说清。',
        if: 'party.celine'
      }
    ],
    choices: [
      {
        text: '接受有限租用，要求居民保留住处与取水口',
        goto: 'a3_18',
        effects: [
          'flag a3_warehouse_terms',
          'rep company +1',
          'world lives +1'
        ],
        result: '玛丽安与住户一同看过租用边界，留下民用取水口和能够通行的侧门。公司得到较好的卸货处，居民也得到可以当面要求商站履行的责任。'
      },
      {
        text: '组织独立货源，减少街区对单一买主的依赖',
        goto: 'a3_18',
        effects: [
          'rep foreign +1',
          'rep seafarers +1',
          'world liberty +1'
        ],
        result: '贝拉联系愿意分批收货的商人，仓工不必只等公司的一张订单。生意做得慢一些，街区仍有拒绝过分要求的余地。'
      },
      {
        text: '要求公司按自己许下的护航责任承担迁居成本',
        goto: 'a3_18',
        tag: '稳航',
        if: "faction == 'charter'",
        effects: [
          'flag a3_warehouse_terms',
          'rep company +1',
          'world liberty +1'
        ],
        result: '你让玛丽安把公司曾承诺的保护与眼前的租用一同说明。她接受由住户直接提出赔偿与修缮要求，不把这些事全交给总管的随员。'
      }
    ]
  },
  a3_18: {
    id: 'a3_18',
    title: '仍然靠岸的船',
    loc: '巨港城 · 民用泊位',
    date: '1761年5月15日',
    text: [
      '一批民船在傍晚靠岸，住户带着空篮子来到泊位，修船工也来领取上次答应的材料。公司仍握着河口的重炮和海关，你们保住的屋子、小艇与互助办法却确实还在被人使用，没有因为一场争执就全部消失。',
      '贝拉说总管已经开始勘测明年要扩建的防线，独立仓区恰好挡在中间。船主、工人和居民约定，不能等炮架摆好以后才来找彼此。你们各自回去工作，把下一次集合的消息交给真正能见到邻居的人。',
      {
        if: 'flag.god_captives_saved',
        text: '被你解放的押送工人与家属一同来到泊位，有人自愿领新工钱，有人准备离港。他们不再属于任何一张征工名单。'
      },
      {
        if: 'flag.a3_captives_rescued && !flag.god_captives_saved',
        text: '外堤那天被你接下小艇的工人也来到泊位，有人在值守名册上写下自己的名字，有人只是远远向你点头。'
      },
      {
        if: 'is.immortal',
        text: '十年前被人带到码头学手艺的孩子已经能挑起整担货，你却仍像初见时那样。孩子认得你，也终于有自己的事要忙。'
      },
      {
        if: 'is.god',
        text: '居民已经见过你怎样救人，没有把眼前仍存在的公司旗当作你的力量极限。他们将明年的忧虑告诉你，等待你自己决定何时走向旗舰。'
      }
    ],
    choices: [
      {
        text: '留下救护与互助联系，为下一次冲突做准备',
        goto: 'f_01',
        effects: [
          'world lives +1',
          'rep dockworkers +1'
        ],
        result: '住户各自知道该到哪里找船和医生，你把还能使用的补给留在有人值守的地方。接下来一年，往来与准备都没有停下。'
      },
      {
        text: '继续护送民船，维持公司不能独占的往来',
        goto: 'f_01',
        effects: [
          'world trade +1',
          'rep seafarers +1'
        ],
        result: '你随愿意合作的船主继续出航，回港后又把外面的消息带进街区。一年过去，雷诺要扩建的防线终于开始动工。'
      }
    ],
    first: [
      'level 8',
      'quest q_main stage 7',
      'gold +35'
    ]
  }
};
