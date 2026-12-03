// s1750 / act1.js: scene data.
export const SCENES = {
  a1_01: {
    id: 'a1_01',
    title: '海上来的坏消息',
    loc: '巨港城 · 南码头',
    date: '1751年11月3日',
    text: [
      '一年多来，你在巨港城与附近海路之间工作，认识了药铺、船坞和引水院里的人。今天靠岸的烟州船没有带满约好的货，甲板上却多了许多原本不该出海的旅客。船员说，天楼的高庙出事以后，许多地方开始见到无法解释的灵。',
      '岸上的人把这场遍及东洲的灾变叫作灵乱。巨港城那座大高庙早在几十年前的台风中毁坏，如今当地只能靠各自的准备应对。码头工人还在争论传闻是真是假，靠近水渠的货仓已经开始渗出冰冷的雾。',
      {
        if: 'is.immortal',
        text: '这一年多在你身上没有留下岁月的变化，熟悉的工人却有了新伤，也有人带孩子来码头学手艺。'
      },
      {
        if: 'is.god',
        text: '旅客听说你能救人，先把生病的老人带到你面前。他们关心的是能否平安上岸，暂时顾不上为你的神号争论。'
      },
      {
        if: 'flag.p_company_cargo_saved',
        text: '当年在沙洲上保住的那批货卖出了钱，长归号换下几段最危险的旧索。闻澜让水手用新索稳住跳板，眼前的旅客不必再抓着断绳上岸。'
      },
      {
        if: 'flag.p_company_workers',
        text: '没有被统一扣薪的修船工也来到码头，带着当年一起验看过绞车的同伴。他们认出你，主动把卸货的小车让给走不稳的老人。'
      },
      {
        if: 'flag.p_tea_hull_saved',
        text: '你当年拆开危险连接点保住的船骨仍牢牢受力，闻澜让你听舱下平稳的水声。长归号能继续载人，靠的也有那次在拖索绷紧以前做完的活。'
      }
    ],
    choices: [
      {
        text: '先把旅客安置上岸，再查货仓的异状',
        goto: 'a1_02',
        effects: [
          'world lives +1',
          'rep dockworkers +1'
        ],
        result: '旅客被带到干燥的棚下，发热的老人得到水。码头工人愿意带你去看最先出雾的水渠。'
      },
      {
        text: '先组织清出安全通道，防止人群堵住码头',
        goto: 'a1_02',
        effects: [
          'world trade +1',
          'rep seafarers +1'
        ],
        result: '你把卸货与上岸的人分开，船只能够继续靠泊。旅客不必挤在摇晃的跳板上等候。'
      }
    ],
    chapter: '第一幕 · 护航的价钱',
    first: [
      'codex rending',
      'codex high_temples',
      'quest q_main stage 3'
    ]
  },
  a1_02: {
    id: 'a1_02',
    title: '把人带到干地',
    loc: '巨港城 · 水渠医院',
    date: '1751年11月3日',
    text: [
      '水渠旁的小医院挤满了新到港的人。船医塞莉娜负责看伤，引水师阿蒂拉负责找不再进水的住处，你们都在寻找一种能撑过这阵混乱的办法。来自不同船上的人暂时放下旗号，先把担架抬过门槛。',
      {
        speaker: '塞莉娜',
        text: '能走路的人去外面的棚下等，不能走的先抬进来。我需要干布，也需要有人把水烧开。'
      },
      {
        speaker: '阿蒂拉',
        text: '引水院可以腾出一排铺位，不过靠水的房间得先清出来。你愿意一起去的话，我们做得快些。'
      },
      '两人都愿意继续与你行动，医院另有本地医者值守，不会因为他们暂时离开就突然无人照料。你可以帮他们先做一件最急的事。'
    ],
    choices: [
      {
        text: '分辨病人与伤者的轻重，安排有限床位',
        check: {
          skill: 'medicine',
          dc: 12,
          party: true,
          mods: [
            {
              if: 'party.celine',
              n: 2,
              why: '船医在旁边指导'
            }
          ]
        },
        ok: {
          text: '最需要治疗的人先得到床位，其他人也听清等候的原因。医院门口的争执停了下来。',
          goto: 'a1_03',
          effects: [
            'approval celine +1',
            'world lives +1'
          ]
        },
        fail: {
          text: '你把一名虚弱旅客放得太远，塞莉娜及时调整床位。大家仍安顿下来，额外折腾让你们耗尽了一批药布。',
          goto: 'a1_03',
          effects: [
            'gold -8'
          ]
        }
      },
      {
        text: '搬开进水房间的家具，为引水院腾住处',
        goto: 'a1_03',
        effects: [
          'approval atila +1',
          'rep dockworkers +1'
        ],
        result: '家具移到高处以后，干燥的床铺空了出来。阿蒂拉带旅客住下，也把能帮忙的人介绍给你。'
      }
    ],
    first: [
      {
        if: '!party.celine && !flag.celine_left',
        then: [
          'companion +celine',
          'quest q_celine start'
        ]
      },
      {
        if: '!party.atila && !flag.atila_left',
        then: [
          'companion +atila',
          'quest q_atila start'
        ]
      },
      'codex celine',
      'codex atila'
    ]
  },
  a1_03: {
    id: 'a1_03',
    title: '总管的船',
    loc: '巨港城 · 公司泊位',
    date: '1751年11月4日',
    text: [
      '闻澜把长归号停在公司泊位附近，邀请你一起见区域舰队总管雷诺。码头上正在分发救援船运来的药品，一队受伤水手也被安排进屋。雷诺亲自问过缺少哪些船具，才转向你们谈护航。',
      {
        speaker: '雷诺',
        text: '我能让自己的船先走一段危险水路，也能给船医补药。我需要知道，等下一批货到了，谁会替我保证它们确实送到目的地。'
      },
      '他没有隐瞒公司想优先得到运输资格。闻澜愿意接合理的工作，却不肯把船员未来的全部航次一起交出去。你要参与这次合作，也有机会从开始就说明自己的要求。'
    ],
    choices: [
      {
        text: '接受一次护航，要求先说明船员的责任',
        goto: 'a1_04',
        effects: [
          'flag company_service',
          'rep company +1',
          'gold +20'
        ],
        result: '雷诺给出这一航的明确报酬，认可船员只承担已约定的任务。药品和部分护航船位同时安排下来。'
      },
      {
        text: '提议共同运药，让独立船也能参与',
        goto: 'a1_04',
        effects: [
          'rep seafarers +1',
          'world liberty +1'
        ],
        result: '闻澜联系了其他愿意参加的船，雷诺同意让出一部分运输，但保留对自己护航舰的指挥。'
      },
      {
        text: '凭稳航派的原则要求公开所有附加条件',
        goto: 'a1_04',
        tag: '稳航',
        if: "faction == 'charter'",
        effects: [
          'rep company +1',
          'world trade +1'
        ],
        result: '雷诺让副手当面说明港费、拖船与伤员补偿。船主能据此判断，哪一段合作值得接下。'
      }
    ],
    first: [
      {
        if: '!party.wenlan && !flag.wenlan_left',
        then: [
          'companion +wenlan',
          'quest q_wenlan start'
        ]
      },
      'codex wenlan',
      'codex renaud'
    ]
  },
  a1_04: {
    id: 'a1_04',
    title: '码头的几件事',
    loc: '巨港城 · 旧仓街',
    date: '1751年11月5日至6日',
    text: [
      '旧仓街的屋主把一间空棚让出来，供参与护航的人商量出发前的事。附近小祠、引水院与役债仓场各有人来，你们可以在这里碰面。',
      {
        if: '!flag.warehouse_saved && !flag.warehouse_evacuated',
        text: '货仓的雾还没散，工人担心里面有活物，需要有人前去接应。'
      },
      {
        if: 'flag.warehouse_saved',
        text: '货仓的冷雾已经散去，搬运工带着保住的货回到空棚，帮忙整理下一趟护航的补给。'
      },
      {
        if: 'flag.warehouse_evacuated && !flag.warehouse_saved',
        text: '搬运工沿侧窗的绳梯撤了出来，货仓暂时封闭。你回到空棚时，医生正在替受伤的人换药。'
      },
      '这些事不会因为你接了一份护航工作就自动解决。你可以在离港前逐项处理，也可以先办最急的部分，再去安排货物。尼姆把摊子移到棚旁，出售水手常用的工具和药品，夜里有能休息的铺位。',
      {
        speaker: '阿蒂拉',
        text: '愿意帮忙的人都到了。你带我们先去哪一处，我们就先把那一处做完。',
        if: 'party.atila'
      },
      {
        if: 'flag.water_watch',
        text: '小祠轮值的人送来取水消息，暗影仍在渠弯活动，岸上的取水点有人照看。护航者能先装足水，不必让新来的旅客冒险踏进渠里。'
      }
    ],
    choices: [
      {
        text: '去小祠看水渠里的灵',
        goto: 'a1_05',
        if: '!visited.a1_05'
      },
      {
        text: '去货仓救出被困的搬运工',
        goto: 'a1_06',
        if: '!visited.a1_06'
      },
      {
        text: '去役债仓场了解摩耶的处境',
        goto: 'a1_07',
        if: '!visited.a1_07'
      },
      {
        text: '去引水院商量共同守住航道',
        goto: 'a1_08',
        if: '!visited.a1_08'
      },
      {
        text: '在空棚休息，轮流照看补给',
        once: true,
        effects: [
          'rest long'
        ],
        result: '你们轮流值守，其他人终于睡足了一晚。补给没有丢，第二天能继续工作。'
      },
      {
        text: '离开空棚，开始安排下一趟护航',
        goto: 'a1_09'
      }
    ],
    shop: {
      name: '尼姆的临时货摊',
      blurb: '修泵的侏儒也备了水手补给。',
      stock: [
        'healing_potion',
        'bandage',
        'strong_antitoxin',
        'chain_shirt',
        'shortbow'
      ],
      buyback: 0.5
    }
  },
  a1_05: {
    id: 'a1_05',
    title: '水渠中的客人',
    loc: '巨港城 · 水渠小祠',
    date: '1751年11月5日至6日',
    text: [
      '小祠就在水渠弯处，祭师提婆波罗请你蹲下，看清水面上那团移动的暗影。它会推开漂来的油污，却也把取水人的木桶顶回岸上。附近居民开始争论，要不要请猎灵人来把它驱走。',
      {
        speaker: '提婆波罗',
        text: '高庙停了多年，我不能答应你们再关上一扇看不见的门。先看看它在护什么，我们才知道该怎样让两边活下去。'
      },
      '你发现暗影总绕着一片被倒进水中的腐烂货物打转。可以先移走污染，留出人和灵各自使用的地方，也可以用驱灵仪式把取水口暂时清出来。不同方法都要有人继续维护。'
    ],
    choices: [
      {
        text: '辨认暗影的行为，清走妨碍它的腐货',
        check: {
          skill: 'nature',
          dc: 12,
          party: true,
          alt: [
            'insight'
          ]
        },
        ok: {
          text: '腐货被移开后，暗影退到渠弯深处，居民重新取得清水。祭师约人定期清理这段水渠。',
          goto: 'a1_04',
          effects: [
            'flag spirit_terms',
            'rep temples +1',
            'world lives +1'
          ]
        },
        fail: {
          text: '你误判了一次水势，暗影把污泥推上岸。工人不得不多清一段渠，最终仍分开了取水口与它活动的地方。',
          goto: 'a1_04',
          effects: [
            'flag spirit_terms',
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
        text: '帮助祭师维持安全取水口，暂缓驱逐',
        goto: 'a1_04',
        effects: [
          'rep temples +1',
          'flag water_watch'
        ],
        result: '你们在岸上设了取水点，让居民暂时不直接踏进水中。有人轮流观察暗影，冲突没有继续扩大。'
      },
      {
        text: '用术法判断它的范围，划开稳定边界',
        goto: 'a1_04',
        tag: '施法者',
        if: 'is.caster',
        effects: [
          'flag spirit_terms',
          'world trade +1'
        ],
        result: '你辨清了灵气聚集的位置，把取水口移到它不再争抢的一侧。居民可以安全取水，暗影也留在原处。'
      }
    ],
    first: [
      'quest q_spirits start',
      'codex spirit_pacts'
    ]
  },
  a1_06: {
    id: 'a1_06',
    title: '仓街的夜灯',
    loc: '巨港城 · 旧仓街货仓',
    date: '1751年11月5日至6日',
    text: [
      '你到货仓时，几名搬运工还困在高处货架上。冷雾沿着地面移动，碰到它的木板结起薄霜，下面另有一个趁乱抢货的人拿着刀，不肯让其他人靠近装钱的箱子。',
      '塞莉娜在门外铺开担架，阿蒂拉找来绳梯。仓内的东西必须有人压住，工人才有机会下来。房顶一角的遮雨布已经松了，你可以借海风驱散雾，也可以在别人的帮助下开出撤离通道。',
      {
        speaker: '塞莉娜',
        text: '他们撑不了整夜。你把出口守住，我来接人。',
        if: 'party.celine'
      }
    ],
    choices: [
      {
        text: '进入货仓，压住雾团与持刀者',
        combat: {
          title: '冷雾里的货仓',
          intro: '受惊的水雾凝成实体，沿着倾斜货架扑向还没逃出的搬运工。',
          enemies: [
            {
              id: 's1750_mist_wisp'
            },
            {
              id: 's1750_mist_wisp'
            },
            {
              id: 's1750_dock_thug'
            }
          ],
          specials: [
            {
              id: 'roof',
              name: '扯开仓顶的遮雨布',
              desc: '让风吹散仓内冷雾，成功所有敌人受2d6钝击伤害。',
              check: {
                skill: 'athletics',
                dc: 12
              },
              success: {
                text: '遮雨布被拉开，海风卷进仓里，雾团散开，趁乱抢货的人也被翻落的木架挡住。',
                dmgAll: '2d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '遮雨布的绳结卡死了，你只得先退回掩护后。'
              }
            }
          ],
          fleeable: true,
          win: {
            goto: 'a1_04',
            effects: [
              'flag warehouse_saved',
              'xp 100'
            ]
          },
          lose: {
            goto: 'a1_04',
            effects: [
              'hp 1',
              'flag warehouse_evacuated',
              'world trade -1',
              'world lives -1'
            ]
          },
          fled: {
            goto: 'a1_04',
            effects: [
              'flag warehouse_evacuated',
              'world trade -1',
              'world lives -1'
            ]
          },
          reward: [
            'gold +12'
          ]
        }
      },
      {
        text: '驱散整条仓街的冷雾，把所有被困者带出',
        goto: 'a1_04',
        tag: '神',
        if: 'is.god',
        effects: [
          'flag god_warehouse_saved',
          'flag warehouse_saved',
          'world lives +3',
          'world trade +2'
        ],
        result: '货架下的冷雾已经逼到最后一段干木板，持刀者还以钱箱挡路，工人无处落脚。你走进仓内，整条仓街的雾都散了，倾斜的货架随你的手稳住。持刀者把刀放下，搬运工沿绳梯走到医生面前。仓街所有人和仓储都保住了，后来的巡逻不再需要为这里的冷雾担心。'
      },
      {
        text: '借绳梯先撤出工人，放弃受雾影响的货',
        check: {
          skill: 'acrobatics',
          dc: 13,
          party: true
        },
        ok: {
          text: '工人沿你搭好的绳梯从侧窗出来，仓里那一层货只能暂时封存。塞莉娜确认大家都还活着。',
          goto: 'a1_04',
          effects: [
            'flag warehouse_evacuated',
            'world lives +1',
            'world trade -1'
          ]
        },
        fail: {
          text: '绳梯一度滑脱，你用肩膀顶住窗框，带着最后的工人跳下。人救出来了，你受了伤，货仓也需要封闭。',
          goto: 'a1_04',
          effects: [
            'flag warehouse_evacuated',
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
      }
    ],
    first: [
      'codex port_spirits'
    ]
  },
  a1_07: {
    id: 'a1_07',
    title: '有名字的工人',
    loc: '巨港城 · 役债仓场',
    date: '1751年11月5日至6日',
    text: [
      '阿蒂拉的妹妹摩耶仍在富商跋多的仓场修帆。你进门时，一名管事正在登记工人的工作，账上却不断增添住处、看守和器具的费用。摩耶把修好的帆放到一旁，要求先听清这次会扣去多少。',
      '阿蒂拉压着脾气，想把妹妹立刻带走。仓场里还有别的家庭，单救一个人可以先付代价，想让更多人脱离控制，则需要找得到住处、工作和能挡住追讨的支持。你们暂时还做不到全都解决，今天却能查清一件具体的事。',
      {
        speaker: '摩耶',
        text: '你们帮我，我会记得。也请把我自己做过的活算进去，别像他们一样，只说谁替我付了钱。'
      }
    ],
    choices: [
      {
        text: '核对已完成的修帆，阻止重复收费',
        check: {
          skill: 'investigation',
          dc: 12,
          party: true,
          mods: [
            {
              if: 'flag.debt_terms_seen',
              n: 2,
              why: '已见过早先的收费方式'
            }
          ]
        },
        ok: {
          text: '工人拿出了修好帆具的见证，管事不得不撤掉一批重复收费。摩耶的负担减轻，其他人也知道能怎样举证。',
          goto: 'a1_04',
          effects: [
            'flag debt_terms_seen',
            'approval atila +1',
            'rep dockworkers +1'
          ]
        },
        fail: {
          text: '管事不肯交出全部收支，你们只能保住已确认的一部分工钱。争执惊动了跋多，他要求以后亲自与你谈。',
          goto: 'a1_04',
          effects: [
            'flag debt_terms_seen',
            'rep council -1'
          ]
        }
      },
      {
        text: '先联络工人的家属，安排获释后的住处',
        goto: 'a1_04',
        effects: [
          'flag debt_support',
          'rep dockworkers +1'
        ],
        result: '家属和邻居答应腾出住处，也提供能自由受雇的工作线索。摩耶还没离开仓场，但以后离开的办法更具体了。'
      }
    ],
    first: [
      'codex bonded_labor',
      'quest q_atila stage 2'
    ]
  },
  a1_08: {
    id: 'a1_08',
    title: '熟悉水道的人',
    loc: '巨港城 · 引水院',
    date: '1751年11月5日至6日',
    text: [
      '引水院来了几位不同码头的领艇者，想知道公司今后会不会只雇一支队伍。最熟悉外沙洲的老水手担心独立小艇被排除，年轻人则盼着公司能稳定发薪，不必每天到街口等活。',
      '你看见两种愿望都很实际。阿蒂拉提出互助办法，各艇仍能选择雇主，遇到封锁、海难和强征时则共同支援。要让这种约定可靠，你需要答应在下一次危险工作中亲自出力，而不是只让别人冒险。',
      {
        speaker: '阿蒂拉',
        text: '我们不求你养活所有人。等有人拿炮口封住河口，别让每条小艇都单独面对它。',
        if: 'party.atila'
      }
    ],
    choices: [
      {
        text: '答应共同救援，和引水师建立互助联盟',
        goto: 'a1_04',
        effects: [
          'flag rw_pilots',
          'rep seafarers +2',
          'rep company -1'
        ],
        result: '各艇领头人同意遇险时集中行动，也答应在你需要时带船走能避开炮舰的水道。你承担下一次救援的责任，公司不能再单独支配他们。'
      },
      {
        text: '先争取稳定薪水，把合作限制在本次护航',
        goto: 'a1_04',
        effects: [
          'gold +15',
          'rep company +1',
          'world trade +1'
        ],
        result: '公司给了本次护航的定金，引水艇有了明确工作。长期互助仍未谈成，阿蒂拉决定继续联络其他船主。'
      },
      {
        text: '以护岸派的名义分担风险，组织共同领航',
        goto: 'a1_04',
        tag: '护岸',
        if: "faction == 'shore'",
        effects: [
          'flag rw_pilots',
          'rep dockworkers +1',
          'world liberty +1'
        ],
        result: '码头互助者也加入保障，让受伤或失去小艇的人不至于无人照料。引水师因此愿意在危急时集中支援。'
      }
    ],
    first: [
      'codex pilots'
    ]
  },
  a1_09: {
    id: 'a1_09',
    title: '第一趟护航',
    loc: '巨港城 · 南码头',
    date: '1751年11月9日',
    text: [
      '出航的日子到了，码头上的货物分成了几处：送往沿岸居民的粮，给外港修船的木材，还有公司自己要转卖的瓷器。闻澜请你和各船的人核对装载，雷诺的副手则提醒，护航舰不能无限等候。',
      {
        if: 'flag.god_warehouse_saved',
        text: '仓街完好地保住了，那里的人能直接把需要的粮和木料送来。有人认出你，先腾出最顺的一条货梯。'
      },
      {
        if: '!flag.god_warehouse_saved && flag.warehouse_evacuated',
        text: '仓街的人已经撤出，部分货物仍封在冷雾影响的仓里。你们换了供货者，船上的余量比原计划少。'
      },
      '你得把各方需求安排到能实际航行的船上。把一切都塞进去会让船吃水过深，只运利润最高的货，又会失去沿岸最需要这趟航行的人。'
    ],
    choices: [
      {
        text: '按船的吃水分配货物，保住药粮与修船料',
        check: {
          skill: 'survival',
          dc: 12,
          party: true,
          alt: [
            'investigation'
          ]
        },
        ok: {
          text: '货物重新分配后，各船都留出了安全余量。最急的药粮能先到岸，修船木料也没有被挤掉。',
          goto: 'a1_10',
          effects: [
            'world trade +1',
            'world lives +1'
          ]
        },
        fail: {
          text: '你们不得不临时卸下一批木料，防止最小的船吃水过深。药粮仍能出航，外港修理只能稍等。',
          goto: 'a1_10',
          effects: [
            'world trade -1'
          ]
        }
      },
      {
        text: '优先运粮药，减少这一航的商业货物',
        goto: 'a1_10',
        effects: [
          'world lives +2',
          'gold -10'
        ],
        result: '粮药占了更多船位，沿岸的接货人得到准信。你补出部分费用，船主同意少做一笔生意。'
      },
      {
        text: '用公司出身的经验让护航舰分担必需品',
        goto: 'a1_10',
        tag: '公司出身',
        if: "origin == 'company'",
        effects: [
          'world trade +1',
          'rep company +1'
        ],
        result: '你找出护航舰能够安全腾出的舱位，公司副手同意分担部分粮药。独立船因此不必超载。'
      }
    ],
    first: [
      'quest q_fleet start',
      'codex sea_trade'
    ]
  },
  a1_10: {
    id: 'a1_10',
    title: '送信的空位',
    loc: '罗祆湾 · 长归号',
    date: '1751年11月12日',
    text: [
      '长归号沿海岸前行，傍晚才与另一艘烟州船会合。对方带来远方消息，也想借你们的船把几个失去落脚处的人送到下一港。闻澜的家书就在其中，她读完后把信折好，没有要求大家立刻为自己的家改变航线。',
      '船舱里的空间已经不宽裕，多带旅客就得把一部分货留到下一航。旅客能出船费，却付不起买掉整段航期的钱。闻澜问的是大家愿意共同承担多少，而不是让最穷的人证明自己最值得被救。',
      {
        speaker: '闻澜',
        text: '我想把他们带走。航程会慢些，少赚的钱我先担一份，你们也把难处说出来。',
        if: 'party.wenlan'
      }
    ],
    choices: [
      {
        text: '腾出部分舱位接旅客，分担这一航损失',
        goto: 'a1_11',
        effects: [
          'gold -8',
          'world lives +1',
          'approval wenlan +1',
          'flag passengers_carried'
        ],
        result: '旅客和行李被接上船，水手重新分配铺位。损失被几方分担，没人因此欠下人身契约。'
      },
      {
        text: '联络下一班船，先把旅客安置在安全港',
        goto: 'a1_11',
        effects: [
          'rep foreign +1',
          'world trade +1'
        ],
        result: '你把接驳安排和船费当面谈好，旅客能在安全港等候。长归号按原计划前进，闻澜请同行把确认消息带回来。'
      }
    ],
    first: [
      'quest q_wenlan stage 2',
      'codex yanshen'
    ]
  },
  a1_11: {
    id: 'a1_11',
    title: '药先到谁手里',
    loc: '罗祆海岸 · 临时卸货处',
    date: '1751年11月15日',
    text: [
      '护航船在一处能靠岸的小港停下，岸上同时来了军营和居民的接货人。军营有发热的士兵，民居里也有人病倒，塞莉娜检查后确认两边都需要药。公司副手希望先把军队照顾好，免得以后没有人护航。',
      '药箱的数量暂时不能增加，治疗也需要医者留在岸上几天。你可以争取按病情分配，让双方都先救重症，也可以把更多药交给会在下一次险情守港的士兵。关键是把选择的后果向等着的人说明。',
      {
        speaker: '塞莉娜',
        text: '谁能拿枪、谁付过运费，都不是我判断病情的方法。你若要改变分配，至少先看看这些病人。',
        if: 'party.celine'
      }
    ],
    choices: [
      {
        text: '组织双方医者按病情分配，协调后续补药',
        check: {
          skill: 'persuasion',
          dc: 13,
          party: true,
          mods: [
            {
              if: 'rep.company >= 2',
              n: 2,
              why: '公司愿意听你的安排'
            }
          ]
        },
        ok: {
          text: '两边医者接受共同诊看，重症先得到治疗。军官也答应派人帮助运水，剩余药品按真实需要分发。',
          goto: 'a1_12',
          effects: [
            'flag celine_shared_medicine',
            'approval celine +2',
            'world lives +1'
          ]
        },
        fail: {
          text: '军官不愿完全让步，你们只能先保住最危险的一批病人。塞莉娜留下更多药给居民，你承担缺口的部分费用。',
          goto: 'a1_12',
          effects: [
            'flag celine_shared_medicine',
            'gold -10'
          ]
        }
      },
      {
        text: '先保障护航士兵，约定下一船补给居民',
        goto: 'a1_12',
        effects: [
          'rep company +1',
          'world trade +1',
          'approval celine -1',
          'flag medicine_military'
        ],
        result: '军营得到更多药品，护航能维持下去。居民仍需等待下一船，塞莉娜把能留下的医者留在岸上照料他们。'
      }
    ],
    first: [
      'quest q_celine stage 2',
      'codex sea_medicine'
    ]
  },
  a1_12: {
    id: 'a1_12',
    title: '护航的本事',
    loc: '罗祆湾 · 长归号',
    date: '1751年11月18日',
    text: [
      '返港前，闻澜让船员练习换帆和夜里报信。护航舰能挡住外来的攻击，却不能替每一艘船判断忽然转向的风，也不能替受伤水手把绳结系好。你已经做过几次险活，现在要把经验变成别人也能使用的办法。',
      '阿蒂拉在小艇上示范接近大船，塞莉娜检查上一次救援留下的磨伤。你可以带新人练信号，也可以亲自爬上桅杆检查一处发响的接环。问题若在海上断开，最先受伤的不会是坐在岸上的雇主。',
      {
        speaker: '闻澜',
        text: '有你这样的本事，大家确实安心。不过等你去救另一条船时，我们自己也得会做。',
        if: 'party.wenlan && is.god'
      }
    ],
    choices: [
      {
        text: '教新人辨认信号，练习各船同时转向',
        check: {
          skill: 'performance',
          dc: 12,
          party: true,
          alt: [
            'persuasion'
          ]
        },
        ok: {
          text: '几条船终于能按同一信号转向，新人也敢大声报告自己看见的变化。下一次护航不必全靠老水手喊。',
          goto: 'a1_13',
          effects: [
            'world trade +1',
            'flag crew_drilled'
          ]
        },
        fail: {
          text: '第一次转向乱了次序，你们停下来重新讲清。训练仍有收获，只是回港比预定晚了一阵。',
          goto: 'a1_13',
          effects: [
            'flag crew_drilled',
            'gold -5'
          ]
        }
      },
      {
        text: '用精灵的敏锐听觉找出接环的异常摩擦',
        goto: 'a1_13',
        tag: '精灵',
        if: 'is.elf',
        effects: [
          'world trade +1',
          'flag rigging_checked'
        ],
        result: '你分清了风声与金属摩擦声，带船匠换下开裂的接环。受力恢复正常，桅杆不用再冒险撑到进港。'
      },
      {
        text: '亲自检查绳结与船具，替换磨损部件',
        goto: 'a1_13',
        effects: [
          'rep seafarers +1',
          'flag rigging_checked'
        ],
        result: '你把有危险的旧索逐段换下，让新人看清必须报修的痕迹。全船都知道哪里已经检查过。'
      }
    ],
    first: [
      'level 3'
    ]
  },
  a1_13: {
    id: 'a1_13',
    title: '优先靠岸',
    loc: '巨港城 · 公司泊位',
    date: '1752年2月8日',
    text: [
      '几个月来，受护航的船比独自航行的船更容易按时抵达。雷诺在公司泊位增加了卸货人手，独立船主则在外面排着长队。他请你来看一份新的安排：公司承担维修费用，参加者今后必须先接公司的货。',
      '玛丽安认为长期合作能让药品和木材稳定供应，闻澜担心船员无法再决定自己的航次。独立船主愿意共同出钱，却还缺能安排联络和护航的人。你现在有了足以让别人听完意见的经历。',
      {
        speaker: '雷诺',
        text: '船迟到，医院和工坊都要等。我可以保证自己的那一份，不能靠大家各说一句愿意就让货准时进港。'
      }
    ],
    choices: [
      {
        text: '接受有限期限的合作，保留退出与拒绝强征的权利',
        goto: 'a1_14',
        effects: [
          'flag company_service',
          'rep company +1',
          'world trade +1',
          'world pressure +1'
        ],
        result: '雷诺认可一段明确期限，给参与船只安排维修。公司对港口的影响扩大，你们仍保留到期重新决定的权利。'
      },
      {
        text: '组织独立船主轮值，自己承担联络与护航',
        goto: 'a1_14',
        effects: [
          'flag fleet_contacts',
          'rep seafarers +1',
          'world liberty +1'
        ],
        result: '几位船主愿意分担轮值，你承担第一次联络与护航。供应暂时不如公司整齐，却有了能逐步改进的班底。'
      },
      {
        text: '以共帆派网络补足轮值，不让小船被排除',
        goto: 'a1_14',
        tag: '共帆',
        if: "faction == 'sails'",
        effects: [
          'flag fleet_contacts',
          'world trade +1',
          'rep seafarers +1'
        ],
        result: '小船接短航，大船接长航，损失也按能力分担。愿意加入的人增加，独立船不必为获得一切保障交出全部航次。'
      }
    ],
    first: [
      'quest q_fleet stage 2',
      'codex company_charter'
    ]
  },
  a1_14: {
    id: 'a1_14',
    title: '另一面旗',
    loc: '巨港城 · 外商货栈',
    date: '1752年2月10日',
    text: [
      '布西拉尔商人伊莎贝尔在外商货栈等你。她的公司与洛伦特竞争东洲贸易，提出给独立船更便宜的补给，但希望知道雷诺下一批护航船会往哪里去。桌上的价目很优惠，附加条件却没有写在纸上。',
      '她谈到鸦老克林与俱茶的租约，说海外援助很少只是援助。你听得出她既在提醒，也想从两家公司之间的竞争里获利。接受她的货源可以解决眼前缺口，泄露船上的人和药品去向却可能伤到真正需要它们的人。'
    ],
    choices: [
      {
        text: '限定交换范围，只谈公开航期与普通货物',
        check: {
          skill: 'insight',
          dc: 13,
          party: true,
          alt: [
            'persuasion'
          ]
        },
        ok: {
          text: '你判断出她最需要的是市场信息，双方把交易限制在公开航期。补给谈成，没有出卖受护航的旅客。',
          goto: 'a1_15',
          effects: [
            'rep foreign +1',
            'flag foreign_supply'
          ]
        },
        fail: {
          text: '伊莎贝尔看出你不愿提供更多，收回一部分优惠。你仍买到需要的东西，只是多付了一些钱。',
          goto: 'a1_15',
          effects: [
            'gold -10',
            'flag foreign_supply'
          ]
        }
      },
      {
        text: '拒绝附加情报条件，继续使用本地补给',
        goto: 'a1_15',
        effects: [
          'rep dockworkers +1',
          'world liberty +1'
        ],
        result: '你谢过她的报价，回去与本地商家分批采购。供货较慢，但没有人因此被当成交换筹码。'
      }
    ],
    first: [
      'codex busilar_company',
      'codex arawkelin'
    ]
  },
  a1_15: {
    id: 'a1_15',
    title: '烧着的吊架',
    loc: '巨港城 · 公司货码头',
    date: '1752年2月11日',
    text: [
      '你赶到货码头时，吊架下面已经着火。几个雇佣打手趁码头混乱抢走货物，药箱旁的水手被困在狭窄通道里。公司炮长乔拉姆赶来指挥人们移开火药，暂时顾不上另一侧的伤者。',
      '塞莉娜的药品就在火旁，烧掉之后下一趟沿海救济会断供。你能从吊架处进入，也能带一队工人沿湿滑的侧梯接近。火药已经有人转移，眼前的危险来自打手和正在塌落的木架，不能对着所有东西随意放火。'
    ],
    choices: [
      {
        text: '闯进吊架下面，护送药箱与水手撤出',
        combat: {
          title: '吊货架下',
          intro: '纵火后抢货的雇佣打手举起短刃，挡住通往装药箱子的窄道。',
          enemies: [
            {
              id: 's1750_hired_blade'
            },
            {
              id: 's1750_hired_blade'
            },
            {
              id: 's1750_dock_thug'
            }
          ],
          specials: [
            {
              id: 'crane',
              name: '松开吊架，把空货笼压到打手面前',
              desc: '使货笼落下隔开敌人，成功造成2d6钝击伤害。',
              check: {
                skill: 'sleight',
                dc: 12
              },
              success: {
                text: '空货笼落下，打手不得不退开，药箱旁的水手得以撤出。',
                dmgAll: '2d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '你没能及时松开装置，只得先退回掩护后。'
              }
            },
            {
              id: 'water',
              name: '打开消防水桶冲散火势',
              desc: '借高处水桶冲击敌人，成功造成1d6钝击伤害。',
              check: {
                skill: 'athletics',
                dc: 11
              },
              success: {
                text: '水冲过甲板，把燃烧的碎木与靠近的人一起推开。',
                dmgAll: '1d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '水桶没能及时掀倒，你只得先退回掩护后。'
              }
            }
          ],
          fleeable: true,
          win: {
            goto: 'a1_16',
            effects: [
              'flag medicine_saved',
              'xp 100'
            ]
          },
          lose: {
            goto: 'a1_16',
            effects: [
              'hp 1',
              'flag medicine_partial',
              'world lives -1'
            ]
          },
          fled: {
            goto: 'a1_16',
            effects: [
              'flag medicine_partial',
              'world lives -1'
            ]
          },
          reward: [
            'gold +12'
          ]
        }
      },
      {
        text: '沿侧梯进入，把人和能搬的药先接走',
        check: {
          skill: 'stealth',
          dc: 14,
          party: true,
          alt: [
            'acrobatics'
          ]
        },
        ok: {
          text: '你们避开打手，从侧面把药箱与水手接走。乔拉姆随后封住码头，火没有再追上撤离的人。',
          goto: 'a1_16',
          effects: [
            'flag medicine_saved',
            'world lives +1'
          ]
        },
        fail: {
          text: '侧梯发响引来了打手，你们只能先救人，留下部分药物。乔拉姆带兵赶到以后，剩下的火才被扑灭。',
          goto: 'a1_16',
          effects: [
            'flag medicine_partial',
            'world lives -1'
          ]
        }
      }
    ],
    first: [
      'codex harbor_defense'
    ]
  },
  a1_16: {
    id: 'a1_16',
    title: '火药的主人',
    loc: '巨港城 · 外沙洲炮垒',
    date: '1752年2月13日',
    text: [
      {
        if: 'flag.medicine_saved',
        text: '货码头的火已经扑灭两天，塞莉娜的药箱和被困的水手都保住了。'
      },
      {
        if: 'flag.medicine_partial',
        text: '货码头的火已经扑灭两天，药只抢出了一部分，船医正在清点缺口，沿海救济要往后推一程。'
      },
      '守港军官辛陀请你来到外沙洲炮垒。它原本属于共和国，能保护小船进港，如今公司愿意提供新火药，条件是由雷诺的人决定什么时候开炮。旧炮手担心没有补给，岸上工人担心以后炮口只保护公司货船。',
      '你检查到炮垒旁还有一批保存不善的地方火药，熟练的火药工匠也许能救回来，但现在需要先移到干燥处。辛陀愿意让出一部分控制，只要有人承担维护与值守，不能空着炮位等下一场袭击。'
    ],
    choices: [
      {
        text: '带人转移地方火药，保住独立岸防的条件',
        check: {
          skill: 'investigation',
          dc: 13,
          party: true,
          alt: [
            'survival'
          ]
        },
        ok: {
          text: '你分出仍能安全使用的火药，组织炮手搬进干燥仓。辛陀同意由军官与工人共同管理，港防不必全交给公司。',
          goto: 'a1_17',
          effects: [
            'flag rw_powder',
            'world liberty +1',
            'rep council +1'
          ]
        },
        fail: {
          text: '你没有及时分清受潮情况，只得丢弃一部分。余下火药仍被救出，工人多花几天整理，辛陀接受共同维护。',
          goto: 'a1_17',
          effects: [
            'flag rw_powder',
            'gold -10',
            'world trade -1'
          ]
        }
      },
      {
        text: '接受公司补给，要求继续保护所有进港船',
        goto: 'a1_17',
        effects: [
          'rep company +1',
          'world trade +1',
          'world pressure +1'
        ],
        result: '新火药及时运来，公司接管一部分炮位。你争取到公开的护航承诺，但独立岸防的准备还未形成。'
      },
      {
        text: '用武职经验训练共同值守，组织转移旧药',
        goto: 'a1_17',
        tag: '武职',
        if: 'is.martial',
        effects: [
          'flag rw_powder',
          'rep council +1',
          'world liberty +1'
        ],
        result: '你把炮手与工人编成能轮换的班组，旧药也及时转移。辛陀看到值守真能维持，接受共同管理。'
      }
    ],
    first: [
      'codex shore_powder'
    ]
  },
  a1_17: {
    id: 'a1_17',
    title: '下一次出海之前',
    loc: '巨港城 · 引水院',
    date: '1753年6月2日',
    text: [
      '一年多的短航让许多陌生面孔成了熟人。你回引水院时，新人已经能独立带艇，旧仓街也有了能按时供货的铺子。灵乱仍在东洲其他地方蔓延，河口的人只能一边做生意，一边补上自己的防备。',
      '这一次，公司与独立船主准备一起迎接从鸦老克林来的商船。传来的消息说，附近有专门劫船的武装团伙，护航不能只靠一面旗。你可以补好装备、休息，也可以先把过去答应的那一份工作做完。',
      {
        if: 'flag.rw_pilots',
        text: '引水师联盟已经排好支援的小艇，领艇者向你确认，遇险时会照约定一起行动。'
      },
      {
        if: 'flag.rw_powder',
        text: '炮垒的人送来消息，保下的火药已经重新分装，有自己的班组照看。'
      }
    ],
    choices: [
      {
        text: '休整一夜，检查装备与补给',
        once: true,
        effects: [
          'rest long'
        ],
        result: '你们把损坏的装备修好，轮班休息。第二天出门时，每个人都知道自己要带什么。'
      },
      {
        text: '去见雷诺，说明迎船与守港的安排',
        goto: 'a1_18'
      },
      {
        text: '请海员传开互助安排，为独立船补足人手',
        goto: 'a1_18',
        tag: '海商出身',
        if: "origin == 'tea'",
        effects: [
          'rep seafarers +1',
          'flag fleet_contacts'
        ],
        result: '收到消息的海员补上了缺人的岗位，独立船不必把所有老水手集中到一处。'
      }
    ],
    shop: {
      name: '引水院补给柜',
      blurb: '为出海与守港的人准备装备。',
      stock: [
        'healing_potion',
        'bandage',
        'strong_antitoxin',
        'breastplate',
        'saber',
        'light_crossbow'
      ],
      buyback: 0.5
    },
    first: [
      'codex arawkelin'
    ]
  },
  a1_18: {
    id: 'a1_18',
    title: '炮舰之外',
    loc: '巨港城 · 外港瞭望台',
    date: '1753年6月3日',
    text: [
      '雷诺带你登上外港瞭望台，护航舰正在海面排开。前些日子被劫的一条小商船还泊在外港，断帆上能看见火烧的痕迹。他准备让自己的舰队统领所有迎船行动，并要求独立小艇也服从同一套军令。',
      {
        speaker: '雷诺',
        text: '我见过大家各自勇敢，最后一起沉船的事。愿意受保护的人，至少得在危险来时听清同一个号令。'
      },
      '引水师承认海战需要指挥，却不愿把一次护航变成永久征调。眼前的袭击要处理，长远的权力也不能在危急中被悄悄交出去。你可以带人先守住进港水道，或者亲自去解决公司正在形成的强制秩序。'
    ],
    choices: [
      {
        text: '承认本次统一指挥，同时保留引水师的日后选择',
        goto: 'a1_19',
        effects: [
          'rep company +1',
          'world trade +1'
        ],
        result: '雷诺接受本次行动的边界，开始安排护航舰。引水师答应协作，也当面保留拒绝以后强征的权利。'
      },
      {
        text: '带独立小艇守浅道，与公司舰队分区协作',
        goto: 'a1_19',
        effects: [
          'rep seafarers +1',
          'world liberty +1'
        ],
        result: '你承担浅道防守，公司舰队负责外海。雷诺看着你把人手真正排开，同意先按这套办法迎船。'
      },
      {
        text: '亲自解除公司的吞并武力，结束主权争夺',
        goto: 'gd_01',
        tag: '神',
        if: 'is.god',
        effects: [
          'unflag gd_from_a2',
          'unflag gd_from_a3',
          'unflag gd_from_f',
          'flag gd_from_a1'
        ],
        result: '你离开瞭望台，直接走向公司的旗舰。海风仍在吹，码头上的人终于意识到，你准备今天就把这场争夺了结。'
      }
    ]
  },
  a1_19: {
    id: 'a1_19',
    title: '接得住的商船',
    loc: '巨港城外 · 归港商船',
    date: '1753年6月3日',
    text: [
      '受袭的商船终于进入浅道，劫船者仍贴着船侧不肯离开。公司的大舰无法靠得太近，担心炮火误伤船上乘客，你带的小艇成为最快能上船的援助。甲板一侧有人攀爬，另一侧挤着拖家带口的旅客。',
      '你听到对方用军队的号令配合，却看不清他们究竟替谁打过仗。此刻要紧的是把登船口切开，让乘客离开火线。闻澜找好能接人的位置，你得在甲板上争取时间。',
      {
        if: 'flag.crew_drilled',
        text: '练过信号的水手看懂你的手势，接人的艇先一步绕到安全的一侧。'
      }
    ],
    choices: [
      {
        text: '登上商船，击退继续追来的劫船者',
        combat: {
          title: '商船侧舷',
          intro: '劫船者的钩索扣住了商船，武装者从烟雾中爬向仍在逃离的乘客。',
          enemies: [
            {
              id: 's1750_company_marine',
              name: '武装劫船者'
            },
            {
              id: 's1750_hired_blade'
            },
            {
              id: 's1750_hired_blade'
            }
          ],
          specials: [
            {
              id: 'hooks',
              name: '砍断登船钩索',
              desc: '切断连接两船的绳索，成功所有敌人受2d6钝击伤害。',
              check: {
                skill: 'athletics',
                dc: 13
              },
              success: {
                text: '钩索断开，敌方小船被浪推走，半途攀爬的人摔回同伴身上。',
                dmgAll: '2d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '钩索绷得太紧，你没能砍断，只得先退回掩护后。'
              }
            },
            {
              id: 'barrier',
              name: '推过木箱分割甲板',
              desc: '用结实货箱隔开登船者，成功所有敌人受1d6钝击伤害。',
              check: {
                skill: 'investigation',
                dc: 12
              },
              success: {
                text: '木箱顺着倾斜甲板滑去，把登船者分成了无法互援的两群。',
                dmgAll: '1d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '木箱太沉，没能推动，你只得先退回掩护后。'
              }
            }
          ],
          fleeable: true,
          win: {
            goto: 'a1_20',
            effects: [
              'flag convoy_saved',
              'xp 100'
            ]
          },
          lose: {
            goto: 'a1_20',
            effects: [
              'hp 1',
              'flag convoy_people_saved',
              'world trade -1'
            ]
          },
          fled: {
            goto: 'a1_20',
            effects: [
              'flag convoy_people_saved',
              'world trade -1'
            ]
          },
          reward: [
            'gold +12'
          ]
        }
      },
      {
        text: '借烟雾逐批撤人，放弃被占的货舱',
        check: {
          skill: 'stealth',
          dc: 14,
          party: true,
          mods: [
            {
              if: 'flag.crew_drilled',
              n: 2,
              why: '水手能配合信号'
            }
          ]
        },
        ok: {
          text: '乘客沿隐蔽的侧梯进入小艇，劫船者来不及阻拦。货舱暂时落在他们手里，船上的人已经安全。',
          goto: 'a1_20',
          effects: [
            'flag convoy_people_saved',
            'world lives +1',
            'world trade -1'
          ]
        },
        fail: {
          text: '劫船者看见了第一批人，你们只能更快撤离。大家最终到了小艇上，混乱中损失了货物，也让你受了伤。',
          goto: 'a1_20',
          effects: [
            'flag convoy_people_saved',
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
      }
    ]
  },
  a1_20: {
    id: 'a1_20',
    title: '获救之后',
    loc: '巨港城 · 南码头',
    date: '1753年6月4日',
    text: [
      '商船上的乘客在南码头领到热水，水手逐个检查有没有人被落在艇上。乘客确认同船的人都回来了，才挨着棚柱坐下。雷诺把护航舰停在更靠近港口的位置，称这次袭击证明公司必须长期留驻。刚脱险的人很难立刻反对能保护自己的舰炮。',
      {
        if: 'flag.convoy_saved',
        text: '你们保住了商船和主要货物，几家本地铺子愿意拿出一部分收入，维持自己的引水与警戒。'
      },
      {
        if: '!flag.convoy_saved',
        text: '你们先保住了乘客，商船损失的货物却让本地商家担心下一次生计。公司提出垫款，条件也随援助一起到来。'
      },
      {
        speaker: '塞莉娜',
        text: '今天活下来的人是真的，今后要付的代价也得是真的说清楚。',
        if: 'party.celine'
      }
    ],
    choices: [
      {
        text: '支持有限留驻，要求公司公开补给与费用',
        goto: 'a1_21',
        effects: [
          'world trade +1',
          'world pressure +1',
          'rep company +1'
        ],
        result: '护航舰得到补给，公开的费用让船主能计算是否继续参与。公司在港口的力量也随之增长。'
      },
      {
        text: '募集独立警戒经费，让居民和船主共同值守',
        goto: 'a1_21',
        effects: [
          'world liberty +1',
          'rep dockworkers +1',
          'flag harbor_watch'
        ],
        result: '本地铺子与船主分担警戒，过去只在出事时赶来的人开始轮班。军舰仍在港外，却不能包办每一处防务。'
      }
    ]
  },
  a1_21: {
    id: 'a1_21',
    title: '留下炮位的人',
    loc: '巨港城 · 外沙洲炮垒',
    date: '1753年6月6日',
    text: [
      '炮垒的守军与公司海兵一起搬运补给，原本临时驻扎的人已经搭起固定住处。辛陀告诉你，地方军费不足，若拒绝所有外来帮助，下次袭击可能无人能挡。他仍不愿把炮垒的全部钥匙交给雷诺。',
      '你能帮助双方明确谁可以调动火炮，也可以让工人和引水师参与监督。这样的安排不能消除所有权力争夺，却能决定下一次命令下达时，是否还有人能站出来问一句要朝谁开炮。'
    ],
    choices: [
      {
        text: '让军官与工人共同保管炮位入口',
        goto: 'a1_22',
        effects: [
          'world liberty +1',
          'rep council +1',
          'flag battery_shared'
        ],
        result: '炮位的入口由两边轮流照看，工人也学会辨认紧急信号。辛陀接受了这个会约束自己的安排。'
      },
      {
        text: '让公司承担更多日常维护，换取固定护航',
        goto: 'a1_22',
        effects: [
          'world trade +1',
          'world pressure +1',
          'rep company +1'
        ],
        result: '公司补足维修与值守，船主获得更稳定的护航。辛陀保留地方名义，实际安排更多由雷诺的人执行。'
      },
      {
        text: '凭河口出身召集熟悉潮道的居民参与防务',
        goto: 'a1_22',
        tag: '河口出身',
        if: "origin == 'estuary'",
        effects: [
          'world liberty +1',
          'rep dockworkers +1',
          'flag battery_shared'
        ],
        result: '本地居民把近岸水道的知识带入防务，军官发现他们能补上专业士兵看不见的空隙，接受共同值守。'
      }
    ]
  },
  a1_22: {
    id: 'a1_22',
    title: '更远的海路',
    loc: '巨港城 · 长归号',
    date: '1753年7月1日',
    text: [
      '长归号又一次准备出海，闻澜把近海的熟人逐一介绍给要接班的水手。过去两年的救援、护航和争执，让这条航路有了能够依靠的人，也留下了不能回避的责任。公司舰队更常出现在港口，独立船主则开始认真讨论更远的货源。',
      '鸦老克林在罗祆通往烟州的海路上，那里可以修船，也能买到下一季需要的材料。你将参加接下来的准备与远航，这并不要求放下岸上的人。出发之前，你得把要回来做的事说清楚。',
      {
        speaker: '阿蒂拉',
        text: '我会和你去。妹妹的事还在，河口的事也还在，走远一点，是为了回来有更多办法。',
        if: 'party.atila'
      },
      {
        if: 'flag.rw_pilots && flag.rw_powder',
        text: '引水师联盟和独立岸防已经有了基础。它们暂时不起眼，却使你们在遇到更大威胁时，不必从头求人。'
      }
    ],
    choices: [
      {
        text: '带着伙伴准备远航，寻找能独立维持的货源',
        goto: 'a2_01',
        effects: [
          'rep seafarers +1'
        ],
        result: '你们开始为长途航行筹备船具与补给，也给岸上的伙伴留下能联系的办法。'
      },
      {
        text: '把沿岸救济列入远航计划，再去扩展贸易',
        goto: 'a2_01',
        effects: [
          'world lives +1',
          'rep temples +1'
        ],
        result: '需要送往岸上的药粮被列入常规航次，远航会带来新的交易，也会继续承担旧的承诺。'
      }
    ],
    first: [
      'level 4',
      'quest q_main stage 4',
      'quest q_fleet stage 3'
    ]
  }
};
