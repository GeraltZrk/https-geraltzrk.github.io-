// s1082 / finale.js: scene data.
export const SCENES = {
  f_01: {
    id: 'f_01',
    title: '两处火绳',
    loc: '天楼仓区',
    date: '1096年秋',
    text: [
      '泰伦的前锋冲向外仓，严肃的守军退到内仓，两边都准备在失利时点火。居民没有第三座仓可以躲，郑雍带来的代表挤在通路旁，等你把承诺变成眼前能走的路。',
      '你让队伍分别看住引火处，自己走到两边都能看见的位置。此前做过的检修与调度能替你节省时间，没有做过也还有亲自阻止的机会，只是代价会落到自己身上。',
      {
        if: 'flag.a3_no_city_fire',
        text: '你先前拆过的民居火绳没有重新接上，那一片屋舍暂时不在两边的火路里。'
      },
      {
        if: 'flag.a3_teren_route',
        text: '你的人已经守在泰伦必经的仓道，居民有时间按事先说明的出口离开。'
      }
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
        text: '先切断交错的火绳，再隔开两支队伍',
        check: {
          skill: 'sleight',
          dc: 15
        },
        ok: {
          text: '你切断最危险的接头，两边再不能一起点燃整片仓区。',
          effects: [
            'flag f_fire_cut',
            'world folk +1'
          ],
          goto: 'f_02'
        },
        fail: {
          text: '火舌烧伤你的手，你仍抢在它传过接头前截断火绳。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'f_02'
        }
      },
      {
        text: '推倒隔火墙，亲手阻断火绳',
        goto: 'f_02',
        effects: [
          'hp -4',
          'flag f_fire_cut',
          'world folk +1'
        ],
        result: '断墙压住火绳，你的手臂被碎石划伤。居民看见火没有继续蔓延，开始按安排离开。'
      }
    ],
    chapter: '终章 · 入城以后',
    enter: [
      'item +greater_healing_potion',
      'gold +20'
    ],
    shop: {
      name: '仓区临时救护站',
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
  f_02: {
    id: 'f_02',
    title: '仍能叫停的征服',
    loc: '天楼仓区高台',
    date: '1096年秋',
    text: [
      '帝国军队已经进入外城，贾赫的旗向内城移动，泰伦与严肃还在争粮仓。你站上高台，可以继续用军令、武力和已有的盟友救下仓区，也可以亲自到皇帝面前终止征服。',
      '高台下的居民看着自己的屋顶，想知道今晚能不能回去。先前发生的围困与伤亡已经留下痕迹，眼前仍未发生的毁坏却可以阻止，夺去的权利也可以重新归还。'
    ],
    choices: [
      {
        text: '让仓区所有火焰熄灭，带伤者离开',
        tag: '神',
        if: 'is.god && !flag.gd_f_rescue',
        once: true,
        effects: [
          'flag gd_f_rescue',
          'world folk +1'
        ],
        result: [
          '泰伦的军士重新举起火把，守军也从内仓取出余油。你踏上两队之间的屋顶，所有火焰同时熄灭，受困的伤者被稳稳送到高台旁的担架上。',
          '军士试着再点火，只见火石落下冷灰。居民走进仓内取回粮袋，郑雍亲自把先前堵着门的人请开，感谢你让他们今晚仍有饭吃。'
        ]
      },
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
          'flag gd_from_f'
        ]
      },
      {
        text: '走下高台，先制伏准备焚仓的泰伦',
        goto: 'f_03',
        effects: [
          'rep commons +1'
        ]
      }
    ],
    art: 'load_12'
  },
  f_03: {
    id: 'f_03',
    title: '灰槊的统领',
    loc: '天楼外仓门前',
    date: '1096年秋',
    text: [
      '泰伦取下盾上的遮布，准备亲自夺仓。他曾给你机会、给你奖赏，也确实带部下赢过难打的阵地，如今认定烧掉一部分城便能免去更长的抵抗，不愿让你阻止。',
      '他让旁人退开，要求你用当初夺堡时的本领证明自己。仓门在你身后，居民正从另一侧离开，你没有必要杀死每个军士，却必须实际夺走他继续下令的能力。',
      {
        if: 'flag.gd_f_rescue',
        text: '仓区的担架已经送到安全处，泰伦再取火种也无法燃起。他仍能挥矛争夺指挥权，却已经失去立即点燃粮仓的手段。'
      },
      {
        if: 'flag.a3_limits',
        text: '贾赫许可你监督入城的命令已被军士看过，泰伦仍要越过它，因而不能把冲突推给一个陌生人的阻挠。'
      }
    ],
    choices: [
      {
        text: '正面击败泰伦，夺走焚仓指挥权',
        combat: {
          title: 'f_teren',
          intro: '对手占住通路，向先走近的人发起攻击。你必须亲自打开缺口，才能让身后的人继续行动。',
          enemies: [
            {
              id: 's1082_teren',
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
              'flag teren_subdued',
              'world folk +1',
              'flag f_teren_won'
            ],
            goto: 'f_04'
          },
          lose: {
            effects: [
              'gold -10',
              'flag f_teren_lost',
              'hp -3',
              'flag teren_subdued'
            ],
            goto: 'f_04'
          },
          fled: {
            effects: [
              'gold -10',
              'flag f_teren_lost',
              'hp -3',
              'flag teren_subdued'
            ],
            goto: 'f_04'
          }
        }
      },
      {
        text: '借仓门机关困住泰伦，夺下他的军旗',
        check: {
          skill: 'athletics',
          dc: 16
        },
        ok: {
          text: '你撞开他的矛，把他压在落下的门架前，亲手夺走军旗。',
          effects: [
            'flag teren_subdued',
            'world folk +1'
          ],
          goto: 'f_04'
        },
        fail: {
          text: '你被矛锋刺伤，仍放下门架锁住他的队伍，夺走传令旗。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'f_04'
        }
      }
    ],
    art: 'load_12'
  },
  f_04: {
    id: 'f_04',
    title: '不让另一边点火',
    loc: '天楼内仓水门',
    date: '1096年秋',
    text: [
      {
        if: 'flag.f_teren_lost',
        text: '你没有在正面交锋中占到便宜，退到预先控制的仓门后放下门架，亲手截断泰伦的指挥通路。被困住的统领失去焚仓条件，只能接受缴旗。你的伤势更重，仓区仍被保住。'
      },
      '严肃看见泰伦停止进攻，仍不肯交出火种。他说帝国拿到粮便能长久驻留，郑雍请他看看仓门外的居民，他们不能靠一片烧过的地继续生活。',
      '你已经制止帝国前锋，能够以眼前的事实要求守军也停下。若严肃仍不肯听，你得走到水门边亲手浸湿余下的油绳，承受他失去最后手段时的愤怒。',
      {
        if: 'flag.a3_gate_known',
        text: '你知道水门接头在哪里，能直接把油绳拖到可控的水流中，不必先破坏整座闸。'
      },
      '仓内有人正在搬出明天要吃的粮，背起袋子时还望着那根油绳。'
    ],
    choices: [
      {
        text: '指明已经停下的前锋，要求守军交出火种',
        goto: 'f_05',
        effects: [
          'flag f_both_disarmed',
          'world accord +1'
        ],
        result: '严肃看见泰伦的旗已被收走，把火种交给郑雍。守军保留伤者的护送权，退出仓区。'
      },
      {
        text: '亲手浸湿油绳，不让仓内居民被牺牲',
        goto: 'f_05',
        effects: [
          'hp -2',
          'flag f_both_disarmed',
          'rep river -1'
        ],
        result: '你拉断油绳拖进水里，严肃拔刀又被部下拦住。居民带着粮袋从他身旁走过，仓区终于停止争夺。'
      }
    ],
    art: 'load_12'
  },
  f_05: {
    id: 'f_05',
    title: '谁来开仓门',
    loc: '天楼居民粮仓',
    date: '1096年秋',
    text: [
      '粮仓没有被烧，争夺它的人却留下了伤者和欠款。陶敏请你把仓里的粮先分出居民份额，涅拉尔则要求军队得到当晚口粮，双方都说自己的请求已经等了很久。',
      '你可以组织公开分粮，也可以由军中先管，再追补地方的份额。郑雍带来了愿意负责各街区的人，今天让谁拿钥匙，往后的生活就会先找谁处理。',
      {
        if: 'flag.a3_warehouse_saved',
        text: '外仓一战后被你护送走的搬粮者也回来了，陶敏让他们站在量粮的人旁边，由他们认粮袋上的街区记号。'
      }
    ],
    choices: [
      {
        text: '修复街区屋舍，让失去住处的人回家',
        tag: '神',
        if: 'is.god && !flag.gd_f_homes',
        once: true,
        effects: [
          'flag gd_f_homes',
          'world folk +1'
        ],
        result: [
          '居民拿着粮却没有地方生火，攻城时倒塌的屋墙挡住巷口。你走过仓外街道，扶起屋梁与门框，让每户原来的住处重新稳立。',
          '人们沿熟悉的巷子寻找家门，拿回灶旁的锅和墙上的旧衣。你没有抹去他们经历的战争，但今晚他们能在自己家里吃到粮仓发下的饭。'
        ]
      },
      {
        text: '让军民代表一起开仓，公开各自份额',
        goto: 'f_06',
        effects: [
          'flag f_public_store',
          'world folk +2',
          'world accord +1'
        ],
        result: '各方当面取粮，居民代表带走自己街区的钥匙。军队也拿到口粮，不再需要沿街临时索取。'
      },
      {
        text: '由军中管仓，给居民保留固定日粮',
        goto: 'f_06',
        effects: [
          'world supply +2',
          'rep crown +1'
        ],
        result: '军吏接管大仓，居民按明确份额取粮。涅拉尔承诺每次减少份额都先公开理由。'
      }
    ],
    art: 'load_12'
  },
  f_06: {
    id: 'f_06',
    title: '留下怎样的责任',
    loc: '天楼仓区议事厅',
    date: '1096年冬',
    text: [
      '天楼已经归入凤凰帝国，贾赫准备在这里营建旭日殿。皇帝给有功者分派职务，郑雍与地方代表则要求把仓区里已经实行的约定延续下去，别等下一任军官来便全部撤销。',
      '你站在两边之间，拥有真实的战功，也有亲手制止两方纵火的威信。可以受领官职，可以把权利留给地方，也可以带人去海港重新生活，或留下公开追责。',
      {
        if: 'flag.a3_gate_taken',
        text: '外门阵地一战后，居民记得是谁命部下停在居民区前，议事厅里有人先向你点了头。'
      },
      {
        if: 'flag.f_public_store',
        text: '公开开仓时各街区领走的钥匙与份额，郑雍的人已抄在议事厅墙上，他们指着它说，要延续的就是这个办法。'
      },
      {
        if: 'flag.gd_f_homes',
        text: '修复街区的居民带着自家钥匙来议事，确认屋里已经能够生火做饭。他们要求以后仍保有这些屋舍的居住权。'
      },
      {
        if: 'flag.a3_civilian_route',
        text: '保留的居民航段仍有船来接人，选择离开天楼的人不必全都依靠军方运输。'
      }
    ],
    choices: [
      {
        text: '先安排同伴与居民，再决定自己的去处',
        goto: 'f_07',
        effects: [
          'quest q_campaign stage 5'
        ]
      }
    ],
    enter: [
      'codex hall_rising_sun',
      'codex jexis_future'
    ],
    art: 'load_12'
  },
  f_07: {
    id: 'f_07',
    title: '他们自己的路',
    loc: '天楼离港前的客舍',
    date: '1096年冬',
    text: [
      '同行的人收拾各自的行李，客舍不再像军营一样按号令起身。有人要回田地，有人准备送书，有人要把工匠带回船坞，未完成的承诺仍有人等着你回答。',
      '你把留下的人请来吃饭，也给已经离队者留出传话的途径。没有谁因你受奖便自动满意，战争以后怎样继续相处，要看一路上彼此真正做过的事。'
    ],
    choices: [
      {
        text: '询问沈莲接下来想住在哪里',
        once: true,
        if: 'party.shenlian',
        effects: [
          'approval shenlian +1'
        ],
        result: '沈莲说船坞有她的一份，她会修到能用，谁要走，也能拿着自己的工具走。'
      },
      {
        text: '询问伐鲁纳接下来想住在哪里',
        once: true,
        if: 'party.varuna',
        effects: [
          'approval varuna +1'
        ],
        result: '伐鲁纳说学舍里的孩子会争论哪个字写得好，至少争论时还坐在同一张桌前，他想留在那里看着。'
      },
      {
        text: '询问易青接下来想住在哪里',
        once: true,
        if: 'party.yiqing',
        effects: [
          'approval yiqing +1'
        ],
        result: '易青说她留下来教那些孩子，你可以继续走，前提是没人把这些孩子当作下一批军粮。'
      },
      {
        text: '询问维利斯接下来想住在哪里',
        once: true,
        if: 'party.velis',
        effects: [
          'approval velis +1'
        ],
        result: '维利斯说这块地上已经有庄稼，要先去问种田的人，又请你别替他拿一份要靠赶人才能兑现的奖赏。'
      },
      {
        text: '把安排交给愿意承担的人，去作最后答复',
        goto: 'f_08',
        effects: [
          'rest long'
        ]
      }
    ],
    art: 'load_12'
  },
  f_08: {
    id: 'f_08',
    title: '新都的邀请',
    loc: '天楼新驻政厅',
    date: '1096年冬',
    text: [
      '邀请与请求同时送到你面前。朝廷给出驻城职务，地方要你维护已经公开的约定，海港的人准备接纳愿意搬去的人，受害者则希望有人继续追问谁该归还房屋与工钱。',
      '这些选择都不改变天楼已经被征服，却会改变你手里真实的权力落在何处。你可以带着自己的名字与经历回答，不必再借任何将军替你说明这一路做了什么。',
      {
        if: 'flag.a3_office',
        text: '朝廷送来的职位包含实际的驻城责任，你可以受领，也可以在入城以后拒绝这份权力。'
      }
    ],
    choices: [
      {
        text: '接受驻城职务，负责自己的辖地',
        goto: 'end_imperial',
        effects: [
          'flag ending_imperial'
        ]
      },
      {
        text: '把地方保护条款变成可执行的共管',
        goto: 'end_charter',
        effects: [
          'flag ending_charter'
        ]
      },
      {
        text: '带愿离城的人去海港安置',
        goto: 'end_harbor',
        effects: [
          'flag ending_harbor'
        ]
      },
      {
        text: '拒绝奖赏，公开追究战时侵害',
        goto: 'end_witness',
        effects: [
          'flag ending_witness'
        ]
      }
    ],
    art: 'load_12'
  },
  end_imperial: {
    id: 'end_imperial',
    title: '东海的军功',
    loc: '天楼及沿海港口',
    date: '1096年冬',
    text: [
      '1096年，天楼被凤凰帝国征服。你凭军功获得驻城职务，选择把兵营与居民仓区分开，先兑现自己答应过的给养与赎回。',
      '贾赫开始营建旭日殿。军团仍会向城市索取，你如今有权拒绝其中一部分，也必须亲自承担守住拒绝的代价。为你开门的居民记得你带来的粮食，另一些人仍记得跟在你身后的军旗。'
    ],
    choices: [],
    ending: 'imperial',
    art: 'load_12',
    enter: [
      'flag canon_won',
      'quest q_campaign done',
      'codex conquest_aftermath'
    ]
  },
  end_charter: {
    id: 'end_charter',
    title: '城中的约定',
    loc: '天楼及沿海港口',
    date: '1096年冬',
    text: [
      '1096年，天楼落入贾赫手中。你在入城前逼双方公开承认工匠、学舍与居民仓的保护条款，让城内代表得以继续处理这些事务。',
      '这份约定没有把天楼变回独立城市，却使一批人免于被驱逐。几年后他们仍能在原来的街上开门，拿出有人负责执行的约定，而非求一个过路将军的怜悯。',
      '新来的学徒照着门上的开课时辰进屋，身后跟着送他来的家人。'
    ],
    choices: [],
    ending: 'charter',
    art: 'load_12',
    enter: [
      'flag canon_won',
      'quest q_campaign done',
      'codex conquest_aftermath'
    ]
  },
  end_harbor: {
    id: 'end_harbor',
    title: '留在岸上的人',
    loc: '天楼及沿海港口',
    date: '1096年冬',
    text: [
      '1096年，凤凰军团攻下天楼。你选择把船队留给撤出的居民与愿意离开军营的工匠，沿海港口接纳了这批人。',
      '沈莲熟悉的船坞有了新的住户，屋外晾着军服，也晾着当地织的布。人们开始为谁交维修钱争吵，这种能够留下来争吵的生活，是你从围城中带回的成果。',
      {
        if: 'flag.a3_boats_released',
        text: '你争得放行的那批居民粮船先靠了岸，船主认得你，替新来的人垫付了头几日的泊位钱。'
      },
      '有人把出城时带来的旧门牌挂在新屋上，孩子沿码头找到自己现在的家。'
    ],
    choices: [],
    ending: 'harbor',
    art: 'load_12',
    enter: [
      'flag canon_won',
      'quest q_campaign done',
      'codex conquest_aftermath'
    ]
  },
  end_witness: {
    id: 'end_witness',
    title: '城门之下',
    loc: '天楼及沿海港口',
    date: '1096年冬',
    text: [
      '1096年，天楼陷落。你没有受领征服者的职位，带着活下来的证人公开讲述军团与守军如何处理居民，让赔偿与归还成为入城后无法略去的议题。',
      '说出事实并不让战争倒转，归还的房屋和被释放的劳工却都确实存在。后来有人把你的名字从军功碑上删去，仍有人愿意把你请进家门。',
      {
        if: 'flag.a3_captives_safe',
        text: '在医棚里被你拦下处决的守军伤者中，有人站出来作证，讲述自己放下兵器以后仍得到了收治。'
      },
      '屋主给你添上一碗热饭，谈起孩子的新工作，也谈仍未归还的东西。'
    ],
    choices: [],
    ending: 'witness',
    art: 'load_12',
    enter: [
      'flag canon_won',
      'quest q_campaign done',
      'codex conquest_aftermath'
    ]
  }
};
