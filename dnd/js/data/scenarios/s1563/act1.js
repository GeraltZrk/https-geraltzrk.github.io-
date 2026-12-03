// s1563 / act1.js: scene data.
export const SCENES = {
  a1_01: {
    id: 'a1_01',
    title: '封闭的王宫',
    art: 'ev_aelnar',
    loc: '塞拉 · 王宫外街',
    text: [
      '王宫关闭的消息比报丧的人先到港口。阿尔达里安和王族成员死在城外的山谷里，尸体已经运回，街上有人说是事故，也有人说是刺杀。你跟着归潮号的船员来到外街，只看见守卫把所有请愿者推离门口。',
      '临时接掌事务的顾问埃利恩德尔站在石阶上，要求各坊照常开工。没有人能解释谁将继位，粮商已经抬起价格。一名老妇还想问她被扣的儿子在哪里，卫兵告诉她今天只接宫廷的事。'
    ],
    first: [
      'level 2',
      'quest q_main stage 1',
      'codex aldarian',
      'codex rianvisa'
    ],
    date: '1564年',
    chapter: '第一幕 · 王冠裂开',
    choices: [
      {
        text: '带老妇和等候者去港口避开拥挤',
        effects: [
          'world refuge +1'
        ],
        result: '你们沿外街退到宽阔的卸货区，老人终于能喘气。船员腾出一条路，让不愿留在宫门前的人过去。',
        goto: 'a1_02'
      },
      {
        text: '留下询问失踪者的关押地点',
        effects: [
          'world rights +1',
          'rep crown -1'
        ],
        result: '卫兵只报出一处军营，你把地点转告家属。城里至少有人知道该往哪里找人。',
        goto: 'a1_02'
      }
    ]
  },
  a1_02: {
    id: 'a1_02',
    title: '冷炉与空街',
    art: 'ev_aelnar',
    loc: '塞拉 · 玻璃坊',
    text: [
      '王宫停收货物，玻璃坊的炉子也停了。月精灵玻璃匠瓦丽拉把最后一块尚温的玻璃从炉里取出，工头却要她用剩余的料烧制军用容器，工钱等继承人确定后再付。门外已经有人因为缺粮争吵。',
      '她把吹管包好，问你归潮号是否还需要会处理烧伤和简单法术的人。她不肯再把学徒留下独自承担赶工，先请邻坊接收伤员，再带着工具走向你。你们离开时，炉膛还有可以重新点燃的余热。',
      '瓦丽拉把一枚工坊试光片放进公共工具袋，方便你们察看细小伤处。',
      {
        if: 'flag.craft_window',
        text: '当年你要求留下脚手架补强的高窗至今没有伤人，负责那面窗的学徒认出了你。他将拆下来的干净包装布送到邻坊，给瓦丽拉接收伤员用。'
      }
    ],
    first: [
      'companion +varila',
      'flag met_varila',
      'quest q_varila start',
      'item +s1563_glass'
    ],
    choices: [
      {
        text: '安排她随船工作并保留作坊联系',
        effects: [
          'approval varila +1',
          'rep commons +1'
        ],
        result: '瓦丽拉将工具固定在舱壁上，答应需要时回来帮工。她的手艺从此能在路上派上用场。',
        goto: 'a1_03'
      },
      {
        text: '请她先核对军方征用的材料',
        effects: [
          'rep spear +1'
        ],
        result: '瓦丽拉辨清哪些材料会伤人，提醒工人不要把不稳的容器交给任何军队。她带着调查结果与你会合。',
        goto: 'a1_03'
      }
    ]
  },
  a1_03: {
    id: 'a1_03',
    title: '临时掌印者',
    art: 'ev_diverse_court',
    loc: '塞拉 · 宫廷侧厅',
    text: [
      '埃利恩德尔在侧厅接见工坊和船主的代表，桌上堆满等候签发的调令。他刚失去侍奉的统治者，仍被要求决定军粮、港口与囚犯的去向。随员催促他先保障王朝的卫队，说街头其余人可以稍后再管。',
      '你带来的名单只涉及被扣在营地的普通人，没有一条能证明谁杀了王族。顾问愿意听你说话，却担心一旦放人，其他官署便再也不听他的临时命令。'
    ],
    choices: [
      {
        text: '说明逐人复核比无期限扣押更稳妥',
        check: {
          skill: 'persuasion',
          dc: 12,
          party: true,
          mods: [
            {
              if: 'party.varila',
              n: 1,
              why: '瓦丽拉协助核实情况并照料伤者'
            }
          ]
        },
        ok: {
          text: '顾问准许家属到营地逐人核对。失踪者有了被看见的机会，卫队也得到明确的处理期限。',
          effects: [
            'flag a1_review',
            'world rights +1',
            'rep crown +1'
          ],
          goto: 'a1_04'
        },
        fail: {
          text: '顾问只批给少量探视，但你已经带着家属来到营门。争执吸引更多人围观，官署被迫开始复核。',
          effects: [
            'world war +1',
            'flag a1_review'
          ],
          goto: 'a1_04'
        }
      }
    ]
  },
  a1_04: {
    id: 'a1_04',
    title: '山谷的传言',
    art: 'ev_aelnar',
    loc: '塞拉 · 宫廷运尸院',
    text: [
      '运尸院里停着擦洗过的车，车夫被要求反复说明走过哪条路。一名贵族随员想让你证明车轴早已断裂，另一个人却暗示那是预先安排的谋杀。双方都在寻找一个愿意替自己确定说法的人。',
      '你能看清车轮上的泥、换过的绑带和疲惫的车夫，却不能从这些东西知道山谷里究竟发生了什么。瓦丽拉递给车夫一杯水，请你先问谁亲眼看过，谁只是转述宫里流出的消息。',
      {
        if: 'party.varila',
        speaker: '瓦丽拉',
        text: '别催他。这个人说他没看见，就让他把没看见说完呀。'
      }
    ],
    choices: [
      {
        text: '分开亲历者与转述者，保护车夫作证',
        check: {
          skill: 'investigation',
          dc: 12,
          party: true,
          mods: [
            {
              if: 'party.varila',
              n: 2,
              why: '瓦丽拉核对车夫亲见的细节'
            },
            {
              if: 'item.s1563_glass > 0',
              n: 1,
              why: '试光片帮助辨认车架上的细小痕迹'
            }
          ]
        },
        ok: {
          text: '你把相互冲突的说法分开，拒绝把缺失的部分补成故事。车夫得以说明自己真正看见的事情。',
          effects: [
            'flag a1_testimony',
            'world rights +1'
          ],
          goto: 'a1_05'
        },
        fail: {
          text: '随员打断了你的核对，你仍当众说明证词尚不能指认凶手。车夫终于不用替任何一方编造细节。',
          effects: [
            'rep crown -1',
            'flag a1_testimony'
          ],
          goto: 'a1_05'
        }
      }
    ]
  },
  a1_05: {
    id: 'a1_05',
    title: '最后的观海者',
    art: 'ev_aelnar',
    loc: '塞拉 · 宫廷前庭',
    text: [
      '卡拉桑杜尔回到王宫，埃利恩德尔亲自迎他上阶。这个有海军资历的王族成员说自己曾打算离开政治，如今国家却需要有人把散掉的命令重新接起来。卫兵随他转向，前庭恢复了人们熟悉的秩序。',
      '他接见你们这些港口来的人，问归潮号能运多少粮、哪些岸段还可靠。问题都很具体，回答也会立即变成征用。你发现他并不需要高声威胁，身后的官员已经在替他安排每一个位置。',
      {
        if: 'is.god',
        text: '卡拉桑杜尔注意到护卫对你的敬畏，直接问一位神是否愿意为他的统治作保证。你没有接受，站在你身后的港口代表也终于敢把自己的要求说完。'
      }
    ],
    first: [
      'codex calasandur'
    ],
    choices: [
      {
        text: '要求征用先留下伤员舱位',
        effects: [
          'world refuge +1',
          'rep crown +1'
        ],
        result: '卡拉桑杜尔准许保留一处伤员舱，随员照办。你把这项允许告诉船员，请他们看住它。',
        goto: 'a1_06'
      },
      {
        text: '拒绝交出民用航路的全部细节',
        effects: [
          'world rights +1',
          'rep crown -1'
        ],
        result: '你只说明公开的泊位，保留下本地居民许可的通路。卡拉桑杜尔将目光停在你身上，然后转向下一名代表。',
        goto: 'a1_06'
      }
    ]
  },
  a1_06: {
    id: 'a1_06',
    title: '妹妹的消息',
    art: 'ev_treasure_fleet_ship',
    loc: '塞拉 · 归潮号船舱',
    text: [
      '归潮号上的兽人船员古尔赞从一艘新到的商船上带回消息：他的妹妹仍在艾利安德，一处庄园正在悄悄转运劳工，岛上也开始流传布拉马什组织起义的消息。他解开藏在衣内的旧布，里面是她小时候替他缝过的针包。',
      '归潮号准备恢复航行，船长却怕王朝把整条船扣去运军粮。古尔赞愿意留下作护卫和舵手，请你也把寻找家属当作这一趟真正要办的事。他问的是你愿意做什么，没要求你保证所有人都能获救。',
      {
        if: 'flag.chain_family',
        text: '你藏进舱底的父亲带着孩子来还借过的毯子，他们已经在塞拉找到落脚处。听见古尔赞提起妹妹，父亲便主动去问同住的逃亡者，下午带回了转运船曾停靠的码头名字。'
      }
    ],
    first: [
      'companion +gurzan',
      'flag met_gurzan',
      'quest q_gurzan start'
    ],
    choices: [
      {
        text: '答应寻找家属，同时调查运人船',
        effects: [
          'flag promised_family',
          'approval gurzan +1'
        ],
        result: '古尔赞把针包收好，开始检查船上的武器。他留下来与你共同准备下一次出海。',
        goto: 'a1_07'
      },
      {
        text: '先保障被扣人员能回到码头',
        effects: [
          'world rights +1',
          'approval gurzan +1'
        ],
        result: '古尔赞与你一起去接获准探视的人。回到船上时，他也带回了其他家属提供的港口线索。',
        goto: 'a1_07'
      }
    ]
  },
  a1_07: {
    id: 'a1_07',
    title: '争粮的街口',
    art: 'ev_aelnar',
    loc: '塞拉 · 粮商街',
    text: [
      '粮商街上，一名母亲被守仓人拦在门外，怀里抱着已经付过钱的粮票。粮价又涨了，伙计要求她补差价，后面的队伍便推挤起来。雇来的打手举起棍子，先打向站得最近的人。',
      '古尔赞用身体护住抱孩子的母亲，瓦丽拉掀开空箩让老人蹲下。仓门里的粮食还没有搬走，谁若点起火或放任棍棒落下，饥饿很快就会变成一条街的死亡。'
    ],
    combat: {
      title: '争粮的街口',
      intro: '粮商街上，一名母亲被守仓人拦在门外，怀里抱着已经付过钱的粮票。粮价又涨了，伙计要求她补差价，后面的队伍便推挤起来。雇来的打手举起棍子，先打向站得最近的人。',
      enemies: [
        {
          id: 'thug',
          n: 2
        },
        {
          id: 'archer',
          n: 1
        }
      ],
      fleeable: true,
      specials: [
        {
          id: 'a1_07_terrain',
          name: '拉开篷布遮住高处弓手',
          desc: '利用眼前地形打乱敌人。成功造成全体2d6钝击伤害，失败时行动者受1d4伤害。',
          check: {
            skill: 'sleight',
            dc: 12,
            mods: [
              {
                if: 'party.gurzan',
              n: 2,
              why: '古尔赞挡开棍棒为你腾手'
              }
            ]
          },
          success: {
            text: '篷布罩住弓手的视线，街上的人趁机离开狭窄的门道。',
            dmgAll: '2d6',
            type: 'bludgeoning'
          },
          fail: {
            text: '敌人逼近，你不得不先护住自己的立足处，行动中擦伤了手臂。',
            selfDmg: '1d4'
          }
        }
      ],
      win: {
        effects: [
          'flag won_a1_07',
          'xp 100'
        ],
        goto: 'a1_08'
      },
      lose: {
        effects: [
          'hp 1',
          'flag lost_a1_07',
          'world war +1'
        ],
        goto: 'a1_08'
      },
      fled: {
        effects: [
          'hp 1',
          'flag lost_a1_07',
          'world war +1'
        ],
        goto: 'a1_08'
      }
    }
  },
  a1_08: {
    id: 'a1_08',
    title: '不肯同席的人',
    art: 'ev_diverse_court',
    loc: '塞拉 · 行会会堂',
    text: [
      {
        if: 'flag.lost_a1_07',
        text: '你们没能守住仓门，只把挨打的人带出街口。散落的粮食被踩进泥水，今晚需要另找食物。'
      },
      '王朝召集各派代表到行会会堂协商，武人凯德、玻璃工埃尔萨纳斯、教士达瓦尔和军人西克雷奥都派来熟悉事务的人。每一方都表示忠于国家，却不同意由其他人决定谁有资格参与。',
      '你被请来说明粮商街的冲突，话说到一半便被用作各派主张的例子。凯德的人要加强秩序，平民代表要求取消特权，教士追问信仰，军官只想知道粮食还能否运送。你必须把那些受伤的人重新放回谈话中心。'
    ],
    first: [
      'codex aelthanas',
      'codex civic_rights'
    ],
    choices: [
      {
        text: '请各方先回答伤员由谁照料',
        check: {
          skill: 'insight',
          dc: 13,
          party: true,
          mods: [
            {
              if: 'party.varila',
              n: 1,
              why: '瓦丽拉协助核实情况并照料伤者'
            }
          ]
        },
        ok: {
          text: '你指出各方回避的实际问题，迫使他们当众承诺开放一处共同救护站。散会后，伤员有了地方安置。',
          effects: [
            'flag a1_terms',
            'world refuge +1'
          ],
          goto: 'a1_09'
        },
        fail: {
          text: '代表们继续争执，你带着愿意帮忙的几个人先去开门。救护站仍然建立，只是争执还会跟来。',
          effects: [
            'world war +1',
            'flag a1_terms'
          ],
          goto: 'a1_09'
        }
      },
      {
        text: '用治愈真言救治会堂门外的伤员',
        tag: '治愈真言',
        if: 'knows.healing_word',
        effects: [
          'world refuge +1'
        ],
        result: '你念出治愈的真言，会堂门外担架上的伤员终于能够抬起头，向担架队指出自己的位置。救护者趁空当将他接出来。',
        goto: 'a1_09'
      }
    ]
  },
  a1_09: {
    id: 'a1_09',
    title: '船坞里的夜晚',
    art: 'ev_aelnar',
    loc: '塞拉 · 民用船坞',
    text: [
      '归潮号暂时靠进民用船坞，船长找来卖药的商贩，允许你们在修船期间休息。瓦丽拉拆下被火熏黑的舱板，古尔赞将残破的绳子接到一处，两人的做法不同，却都想让这条船继续载人。',
      '船坞外的争吵还没停，里面至少能烧一锅热水。你有时间给伤口换药、补上用掉的东西，也可以听船员谈论各港口的消息。准备充分以后，岸上仍有几件必须亲自去办的事。',
      {
        if: 'party.varila',
        speaker: '瓦丽拉',
        text: '我来修灯罩。只是炉子的事还得回去谈，学徒们可还在那里。'
      }
    ],
    shop: {
      name: '归潮号随船商人',
      blurb: '他收修得好的旧工具，也卖药物、绳索和常用兵器。',
      stock: [
        'healing_potion',
        'greater_healing_potion',
        'bandage',
        'antidote',
        'chain_shirt',
        'shield',
        'longbow'
      ],
      markup: 1
    },
    choices: [
      {
        text: '查问岛上起义和军队的消息',
        effects: [
          'flag a1_island_news',
          'rep spear +1'
        ],
        result: '船员说达瓦尔的人准备出海，岛上庄园也在加紧看守。古尔赞开始重新检查备用船缆。',
        once: true
      },
      {
        text: '帮附近居民修好遮雨棚',
        effects: [
          'world refuge +1'
        ],
        result: '修好的棚顶挡住夜雨，暂住船坞的人把湿衣服挂到火边。你们今晚可以安稳地睡一会儿。',
        once: true
      },
      {
        text: '让船坞的伤员重新站起来',
        effects: [
          'flag a1_god_healed',
          'world refuge +3'
        ],
        result: '救护床已摆到露天，药商说药不够了。你从床间走过，伤口在干净的皮肤上收拢。第一个站起来的老人替后面的人端水，药商把尚未用完的药送去更远的街区。',
        if: 'is.god',
        tag: '神',
        once: true
      },
      {
        text: '轮换值守，睡足一夜',
        once: true,
        effects: [
          'rest long'
        ],
        result: '船员替你们守住夜里的泊位，伤者有人照看。天亮时，大家吃过热食，重新检查带在身上的东西。'
      },
      {
        text: '告别泊位上的居民，继续下一程',
        goto: 'a1_10'
      }
    ]
  },
  a1_10: {
    id: 'a1_10',
    title: '红帽子的测量员',
    art: 'ev_aelnar',
    loc: '塞拉 · 内港量水桥',
    text: [
      '河流侏儒妮姬在量水桥边争辩，她从海岛带来一张靠泊草图，官员却只关心是否能用它调动军舰。她的同乡仍住在岛上，若所有小港都被军用，平民逃离时便无处落脚。',
      '妮姬把尺子收进背袋，请归潮号带她回去接人。她熟悉浅滩与旧栈桥，也擅长从拥挤的港口找到出口。你们需要她的本事，她则要亲自看住自己的家乡不会只剩地图上的一个点。',
      '妮姬将沿途实测的水道图交到归潮号公用的航图箱里，需要掌舵的人都能查看。',
      {
        if: 'flag.a1_god_healed',
        text: '你在船坞治好的伤员已经能自己走路，还有人特意赶到量水桥，把干净毯子送给新来的人。没有谁又被原来的伤势拖回病床。'
      }
    ],
    first: [
      'companion +nikki',
      'flag met_nikki',
      'quest q_nikki start',
      'item +s1563_chart'
    ],
    choices: [
      {
        text: '请她把民船泊位先留在图上',
        effects: [
          'approval nikki +1',
          'world refuge +1'
        ],
        result: '妮姬重新展开草图，给你说明哪些岸段不能交给军舰占满。她带着量具登上归潮号。',
        goto: 'a1_11'
      },
      {
        text: '请她指出最容易被炮火封锁的水道',
        effects: [
          'rep spear +1'
        ],
        result: '妮姬圈出狭窄航段，补了一条贴岸走的备用路。她决定亲自随船核对，避免图纸害人。',
        goto: 'a1_11'
      }
    ]
  },
  a1_11: {
    id: 'a1_11',
    title: '荣誉的门槛',
    art: 'ev_aelnar',
    loc: '塞拉 · 凯德练兵场',
    text: [
      '凯德的练兵场比街头安静，老兵按口令举盾，受伤的人仍站在队列中。他说国家最缺的是可靠的人，愿意让你借用护卫，却要求你先认可武人维护旧秩序的权力。',
      '你看见队伍里也有不满粗暴抓人的士兵，他们在凯德开口时仍挺直背。这个人知道怎样让部下相信自己，因此你不能靠一句空泛的指责就让他们离开。你得让他亲口说明服从的边界。',
      {
        if: 'party.gurzan',
        speaker: '古尔赞',
        text: '他的剑使得好，这我看见了。可我问的是，拿剑的人能不能被拒绝。'
      }
    ],
    first: [
      'codex kayd'
    ],
    choices: [
      {
        text: '要求护卫承诺不向无武器的人动手',
        check: {
          skill: 'persuasion',
          dc: 13,
          party: true,
          mods: [
            {
              if: 'party.varila',
              n: 1,
              why: '瓦丽拉协助核实情况并照料伤者'
            }
          ]
        },
        ok: {
          text: '凯德当着队列认可这条要求，护卫知道命令也有明确界限。你带走了愿意守约的人。',
          effects: [
            'flag a1_guard_limit',
            'rep blade +1',
            'world rights +1'
          ],
          goto: 'a1_12'
        },
        fail: {
          text: '凯德拒绝让外人修改军纪，你便当众谢绝他的护卫。旁听的老兵记住了你提出的那条界限。',
          effects: [
            'rep blade -1',
            'world rights +1'
          ],
          goto: 'a1_12'
        }
      },
      {
        text: '展示武者的防守而拒绝追击',
        effects: [
          'rep blade +1'
        ],
        result: '你在对练中挡住来人的锋刃，随后收势退开。凯德承认你知道克制武力需要怎样的训练。',
        goto: 'a1_12',
        if: 'is.martial',
        tag: '专长'
      }
    ]
  },
  a1_12: {
    id: 'a1_12',
    title: '工坊的选择',
    art: 'ev_aelnar',
    loc: '塞拉 · 被征用的玻璃坊',
    text: [
      '瓦丽拉的学徒们被留在玻璃坊，军方要他们烧制投向街垒的容器。工头担心拒绝就会失去炉子，请你把征用当作暂时的事，先让作坊渡过难关。瓦丽拉却拿起一只尚未冷透的瓶子，指给你看它碎开时会伤到哪里。',
      '她愿意教人制药瓶、修窗，甚至修战场上救命的器具，但不能接受把工人的身体和手艺无限交给军队。你若继续替征用说话，她会留在作坊照看学徒，从队伍中离开。'
    ],
    choices: [
      {
        text: '带工人和工具转去救护站',
        effects: [
          'flag varila_task',
          'quest q_varila done',
          'approval varila +2',
          'world rights +1'
        ],
        result: '工人带走能够搬动的工具，瓦丽拉替最后一个学徒系好药包。她仍与你同行，作坊的技艺留在人身上。',
        goto: 'a1_13'
      },
      {
        text: '让工坊继续军用生产，换取眼前粮食',
        effects: [
          'flag varila_left',
          'companion -varila',
          'quest q_varila fail',
          'world refuge +1',
          'rep spear +1'
        ],
        result: '军方送来粮食，瓦丽拉把自己的位置留在炉边。她明确拒绝再为你的队伍工作，你独自带着粮食离开。',
        goto: 'a1_13'
      }
    ]
  },
  a1_13: {
    id: 'a1_13',
    title: '被焚过的树根',
    art: 'ev_dark_forest',
    loc: '血林 · 城外清障线',
    text: [
      '城外的军队为防伏击烧出一段空地，火已经熄了，树根却仍向外渗着暗红的液体。一个参与清障的士兵蜷在沟里，抱怨自己听见整夜的抓挠声。附近居民拒绝让军车继续经过，军官便指控他们藏了饮血者。',
      '你从脚印里看见另一种解释：怪物沿烧毁的遮蔽处接近了哨所，居民也受到威胁。塔尔伦，这个住在奎内赫聚落的洇河人，请你先分清人和捕食者，别让恐惧再次被用来赶走无辜的人。'
    ],
    first: [
      'flag a1_talren_guidance',
      'codex feeder'
    ],
    choices: [
      {
        text: '追查脚印，找出真正袭击哨所的东西',
        check: {
          skill: 'nature',
          dc: 13,
          party: true,
          mods: [
            {
              if: 'flag.a1_talren_guidance',
              n: 2,
              why: '塔尔伦当面指出林地踪迹'
            }
          ]
        },
        ok: {
          text: '你找到饮血者啃咬过的树皮与残迹，军官无法再把所有责任推给居民。双方同意先转移伤员。',
          effects: [
            'flag a1_frenzy_known',
            'world groves +1'
          ],
          goto: 'a1_14'
        },
        fail: {
          text: '你在灰烬中惊动了潜伏的饮血者，只好边退边示警。它的身影被哨兵看见，居民终于有了辩解的证据。',
          effects: [
            'hp -2',
            'flag a1_frenzy_known'
          ],
          goto: 'a1_14'
        }
      },
      {
        text: '按遗迹精灵的追踪经验分开两类脚印',
        effects: [
          'flag a1_frenzy_known',
          'world groves +1'
        ],
        result: '你没有把自己当作通晓所有聚落习俗的人，只逐个指出饮血者与居民留下的不同痕迹。哨兵终于能沿真正的危险布置警戒。',
        goto: 'a1_14',
        if: "race == 'ruinborn'",
        tag: '专长'
      }
    ]
  },
  a1_14: {
    id: 'a1_14',
    title: '瑟那的条件',
    art: 'ev_dark_forest',
    loc: '血林 · 河口聚落',
    text: [
      '萨满瑟那在河口聚落接见你们，她能与被奎内赫尊为哭泣之母的林地之灵沟通。她听完哨所的事，没有答应替任何军队施咒，只要求先救出被迫留在清障线的居民，并归还被拖走的木料。',
      '塔尔伦愿意随队带路。他强调自己是从洇河迁来的人，知道这些规矩是因为在这里生活、犯错和学习，不能替每个奎内赫说话。瑟那把通向伤员藏身处的路告诉他，等待你亲自决定是否承担。',
      {
        if: 'is.god',
        text: '塔尔伦看着你，语气松了下来，说有你在，可以先把人带出来，再从容修复这片土地。瑟那却请你先亲眼看看，居民希望保留什么。'
      },
      {
        if: 'flag.promised_groves',
        text: '瑟那记得你离开河口时答应过回来。她把被军车拖走的渔具指给你看，请你先帮助原来的主人把它们带回岸边。'
      },
      {
        if: 'flag.craft_seedlings',
        text: '瑟那提起那位在车道旁移苗的妇人，说她已经来过聚落。塔尔伦说妇人曾向他讲过移苗的事，随后展开通往清障线的路线图，把可以接应伤员的石岸指给你看。'
      }
    ],
    first: [
      'companion +talren',
      'flag met_talren',
      'quest q_talren start',
      'codex bloodlaw',
      'codex weeping',
      'codex kwineh',
      'rest short'
    ],
    choices: [
      {
        text: '承诺先救居民，再处理军队要求',
        effects: [
          'flag a1_grove_promise',
          'approval talren +1'
        ],
        result: '瑟那允许塔尔伦带路，你们沿浅滩绕开哨所。这个承诺只涉及眼前被困的人，需要现在就去做。',
        goto: 'a1_15'
      },
      {
        text: '先归还缴来的木料与工具',
        effects: [
          'world groves +1',
          'approval talren +1'
        ],
        result: '被拖走的工具回到主人手里，瑟那为你们解释清障线附近的危险。塔尔伦背起行囊加入队伍。',
        goto: 'a1_15'
      }
    ]
  },
  a1_15: {
    id: 'a1_15',
    title: '暗路上的人',
    art: 'ev_dark_forest',
    loc: '血林 · 旧河汊',
    text: [
      '塔尔伦带你找到旧河汊，被迫离家的居民躲在半截船棚下，伤员已经走不动。若沿军用大道回去，他们会被登记成待审的嫌疑人，瑟那提供的林道则能把人带到无人值守的石岸。',
      '这条路穿过一段受损林地，你必须先替他们清开倒木，再把被卡住的鱼篓带回原处。守在附近的年轻猎手解释，完成这些事，聚落才愿意在以后危急时也向你开放这条路。',
      {
        if: 'flag.craft_seedlings',
        text: '曾请你移苗的妇人守在石岸，提着干净的包扎布等候伤员。她说河口旧屋旁的幼树已经成活，这次她来接应你带出的人。'
      }
    ],
    first: [
      'level 3'
    ],
    choices: [
      {
        text: '留下清路并护送所有居民到石岸',
        effects: [
          'hp -3',
          'flag rw_path',
          'world groves +1',
          'quest q_prepare stage 2'
        ],
        result: '你把倒木拖离旧河汊，背着伤员走完最后一段。猎手把下一处路标指给你看，承诺今后为你带路。',
        goto: 'a1_16'
      },
      {
        text: '用补给雇人帮忙，确保承诺当日兑现',
        effects: [
          'gold -15',
          'flag rw_path',
          'world refuge +1',
          'quest q_prepare stage 2'
        ],
        result: '附近船工带着绳索赶来，居民得以一起离开。你交出补给，得到一条确实愿意帮助你的通路。',
        goto: 'a1_16',
        req: 'gold >= 15',
        reqText: '需要 15 金冠'
      },
      {
        text: '先带能走的人离开，放弃较慢的伤员',
        effects: [
          'world war +1',
          'world rights -1'
        ],
        result: '你把部分居民带到岸边，留下的人只能继续等待。聚落没有向你开放以后通行的暗路。',
        goto: 'a1_16'
      },
      {
        text: '亲自向聚落说明取用与归还的范围',
        effects: [
          'flag rw_path',
          'world groves +1',
          'approval talren +1',
          'quest q_prepare stage 2'
        ],
        result: '你先把救人、归还渔具和以后通路分别说明，随后一件件做完。猎手愿意在危急时引你穿过森林。',
        goto: 'a1_16',
        if: "faction == 'neighbor'",
        tag: '专长'
      }
    ]
  },
  a1_16: {
    id: 'a1_16',
    title: '饮血者的冬路',
    art: 'ev_dark_forest',
    loc: '血林 · 石岸外林道',
    text: [
      '红色树汁在寒风里流得更快，饮血者从倒木之间钻出，朝带伤的人扑来。它的爪抓破一面盾，后面还有几道贴着地面的灰白身影。塔尔伦将队伍引向石岸，自己握住长杖准备断后。',
      '这些捕食者被冬季血狂吸引，恐惧和喊声只会暴露更多人。你们在狭窄林道停下，必须先把它们挡住，让最后的伤员过水。附近有一棵被火烧松的枯树，也有可供借力的岩壁。'
    ],
    first: [
      'codex blood_frenzy'
    ],
    combat: {
      title: '饮血者的冬路',
      intro: '红色树汁在寒风里流得更快，饮血者从倒木之间钻出，朝带伤的人扑来。它的爪抓破一面盾，后面还有几道贴着地面的灰白身影。塔尔伦将队伍引向石岸，自己握住长杖准备断后。',
      enemies: [
        {
          id: 's1563_feeder',
          n: 2
        }
      ],
      fleeable: true,
      specials: [
        {
          id: 'a1_16_terrain',
          name: '撬倒枯树隔断兽群',
          desc: '利用眼前地形打乱敌人。成功造成全体2d6钝击伤害，失败时行动者受1d4伤害。',
          check: {
            skill: 'athletics',
            dc: 13,
            mods: [
              {
                if: 'party.gurzan',
                n: 2,
                why: '古尔赞协助稳住船具与立足处'
              }
            ]
          },
          success: {
            text: '枯树砸在饮血者之间，树冠遮住了伤员的退路。捕食者被迫转向你们的武器。',
            dmgAll: '2d6',
            type: 'bludgeoning'
          },
          fail: {
            text: '敌人逼近，你不得不先护住自己的立足处，行动中擦伤了手臂。',
            selfDmg: '1d4'
          }
        }
      ],
      win: {
        effects: [
          'flag won_a1_16',
          'xp 100'
        ],
        goto: 'a1_17'
      },
      lose: {
        effects: [
          'hp 1',
          'flag lost_a1_16',
          'world war +1'
        ],
        goto: 'a1_17'
      },
      fled: {
        effects: [
          'hp 1',
          'flag lost_a1_16',
          'world war +1'
        ],
        goto: 'a1_17'
      }
    }
  },
  a1_17: {
    id: 'a1_17',
    title: '说到做到的范围',
    art: 'ev_feyforest',
    loc: '血林 · 还物的树下',
    text: [
      {
        if: 'flag.lost_a1_16',
        text: '你们被饮血者逼入浅水，受了伤，却把最后的居民送上船。塔尔伦指着仍在岸上徘徊的灰影，提醒船员不要回头拾取行李。'
      },
      '居民过河后，瑟那来到被烧坏的树下，看你们带回了什么。有人将抢来的军粮也堆到树前，想用一次献还买下以后随意穿林的权利。她把粮食分给伤员，解释血律不接受这种无限许可。',
      '你们必须说明哪处伤害由自己弥补，哪些事仍需向原来的人请求同意。塔尔伦指着新发的芽，说恢复不会立刻让整片森林安全，但会让下一次同行的人知道这里有人履行了承诺。',
      {
        if: 'party.talren',
        speaker: '塔尔伦',
        text: '先问过瑟那吧。我懂这段路，不代表我能替住在路边的人答应一切。'
      }
    ],
    choices: [
      {
        text: '辨认受损根系，帮助完成有限的修复',
        check: {
          skill: 'religion',
          dc: 13,
          party: true,
          mods: [
            {
              if: 'party.talren',
              n: 2,
              why: '塔尔伦熟悉林地的风险与居民规矩'
            }
          ]
        },
        ok: {
          text: '你在瑟那指导下清走烧焦的压木，把种苗移到能活的位置。土地的异样渐渐减轻，伤员也能安睡。',
          effects: [
            'flag a1_roots_restored',
            'world groves +1'
          ],
          goto: 'a1_18'
        },
        fail: {
          text: '你起初把伤根挖得太深，只好换用双手慢慢清理。修复最终做成，掌上的裂口留下了代价。',
          effects: [
            'hp -2',
            'flag a1_roots_restored'
          ],
          goto: 'a1_18'
        }
      },
      {
        text: '辨清树汁里的魔力，避免误伤新根',
        effects: [
          'world groves +1',
          'flag a1_roots_restored'
        ],
        result: '你分清伤口残余的魔力和正常树汁，引导帮手绕开仍活着的根。瑟那认可了你的谨慎。',
        goto: 'a1_18',
        if: 'is.caster',
        tag: '专长'
      }
    ]
  },
  a1_18: {
    id: 'a1_18',
    title: '城门前的回声',
    art: 'ev_aelnar',
    loc: '塞拉 · 西侧城门',
    text: [
      '回到塞拉时，城门前已经架起新的拒马。凯德的人宣布要搜查从林地回来的人，城内的平民议会则要求释放此前被捕的工人。两支队伍沿同一条街逼近，护卫的盾牌把最后的离城通道挤得只剩窄缝。',
      '你知道不少人只是想回家，却会在冲突里被迫站到某面旗下面。卡拉桑杜尔的调令从门楼传下来，要求天黑前恢复通行。城里所有可以命令人动手的人都在场，真正需要走过城门的人反而没人询问。',
      {
        if: 'party.nikki',
        speaker: '妮姬',
        text: '门本来比这宽。我去年量过，他们是自己把人挤到一块儿了。'
      }
    ],
    choices: [
      {
        text: '先带归来的居民穿过城门',
        effects: [
          'world refuge +1'
        ],
        result: '你们组成一段护送的队伍，把孩子和伤员从拒马旁带过去。冲突没有立刻消失，他们至少回到了有人接应的地方。',
        goto: 'a1_19'
      },
      {
        text: '向两边提出暂时让开救护通道',
        effects: [
          'world rights +1',
          'rep hero +1'
        ],
        result: '你让双方都看见抬着的伤员，争到一段停手时间。护卫仍握着武器，却没有再堵住那条路。',
        goto: 'a1_19'
      },
      {
        text: '亲自结束整个战区的强制统治',
        tag: '神',
        if: 'is.god',
        effects: [
          'unflag gd_from_a1',
          'unflag gd_from_a2',
          'unflag gd_from_a3',
          'unflag gd_from_f',
          'flag gd_from_a1'
        ],
        result: '你从城门前走向王宫。凯德命令卫兵关门，街上的人却已经看见你越过拒马，独自来到长枪前。',
        goto: 'gd_01'
      }
    ]
  },
  a1_19: {
    id: 'a1_19',
    title: '街垒边的抓捕',
    art: 'ev_aelnar',
    loc: '塞拉 · 工人街垒',
    text: [
      '天黑后，王朝派来的抓捕队穿过救护通道，目标却是躲在街垒后的工人。他们把病床推到一边，用锁链串起尚未问过姓名的人。你认出其中一个正是玻璃坊的学徒，他包着伤手，连搬动床架都做不到。',
      '抓捕队长说这是恢复秩序的必要步骤，身后弩手已经举起武器。木匠们用废门板挡住巷口，等待你决定如何突进去。今晚能救下的每个人，明天都会记得是谁把病床当成了路障。'
    ],
    first: [
      'codex silblaidd'
    ],
    combat: {
      title: '街垒边的抓捕',
      intro: '天黑后，王朝派来的抓捕队穿过救护通道，目标却是躲在街垒后的工人。他们把病床推到一边，用锁链串起尚未问过姓名的人。你认出其中一个正是玻璃坊的学徒，他包着伤手，连搬动床架都做不到。',
      enemies: [
        {
          id: 'man_at_arms',
          n: 1
        },
        {
          id: 'crossbowman',
          n: 1
        },
        {
          id: 'thug',
          n: 1
        }
      ],
      fleeable: true,
      specials: [
        {
          id: 'a1_19_terrain',
          name: '撞开空床切断锁链队列',
          desc: '利用眼前地形打乱敌人。成功造成全体2d6钝击伤害，失败时行动者受1d4伤害。',
          check: {
            skill: 'athletics',
            dc: 13,
            mods: [
              {
                if: 'party.gurzan',
                n: 2,
                why: '古尔赞协助稳住船具与立足处'
              }
            ]
          },
          success: {
            text: '床架滑到看守之间，锁链被绷住，囚犯趁他们失去平衡逃向你们。',
            dmgAll: '2d6',
            type: 'bludgeoning'
          },
          fail: {
            text: '敌人逼近，你不得不先护住自己的立足处，行动中擦伤了手臂。',
            selfDmg: '1d4'
          }
        }
      ],
      win: {
        effects: [
          'flag won_a1_19',
          'xp 100'
        ],
        goto: 'a1_20'
      },
      lose: {
        effects: [
          'hp 1',
          'flag lost_a1_19',
          'world war +1'
        ],
        goto: 'a1_20'
      },
      fled: {
        effects: [
          'hp 1',
          'flag lost_a1_19',
          'world war +1'
        ],
        goto: 'a1_20'
      }
    }
  },
  a1_20: {
    id: 'a1_20',
    title: '两种军队',
    art: 'ev_aelnar',
    loc: '塞拉 · 旧练兵仓',
    text: [
      {
        if: 'flag.lost_a1_19',
        text: '你们没能控制街口，只把最前面的囚犯拉进侧巷。其余家属追着抓捕队离开，城里又多了等待消息的人。'
      },
      '西克雷奥派来的军官在旧仓库收拢受伤士兵，平民议会的代表则来询问谁允许军队进入工人街。军官说自己反对凯德的旧规矩，愿意训练能守住家园的新队伍，代表却担心换了军官仍会由持武器的人决定一切。',
      '你见过街垒上的人，也见过林地居民被军令赶走。此时若只选一种漂亮说法，刚才救出来的人很快会再次被谁征用。你要让两边在一个能核查的行动上合作。'
    ],
    first: [
      'codex sicrheior'
    ],
    choices: [
      {
        text: '安排军官保护救护站并接受居民见证',
        check: {
          skill: 'persuasion',
          dc: 14,
          party: true,
          mods: [
            {
              if: 'party.varila',
              n: 1,
              why: '瓦丽拉协助核实情况并照料伤者'
            }
          ]
        },
        ok: {
          text: '军官同意让居民留下查看换岗，平民代表也愿意提供担架。彼此第一次有了能检验的合作。',
          effects: [
            'flag officers_seen',
            'rep spear +1',
            'world rights +1'
          ],
          goto: 'a1_21'
        },
        fail: {
          text: '军官不肯公开全部安排，你只借走担架和药材，自己带人守住救护站。伤员仍得到了照料。',
          effects: [
            'rep spear -1',
            'world refuge +1'
          ],
          goto: 'a1_21'
        }
      },
      {
        text: '按码头习惯排出不偏袒一方的轮岗',
        effects: [
          'rep spear +1',
          'flag officers_seen'
        ],
        result: '你用装卸轮班的办法分开武器看守和救护工作，让士兵也有休息的时候。军官愿意试行这份安排。',
        goto: 'a1_21',
        if: "origin == 'chain'",
        tag: '专长'
      }
    ]
  },
  a1_21: {
    id: 'a1_21',
    title: '英雄走进街头',
    art: 'ev_aelnar',
    loc: '塞拉 · 共同救护站',
    text: [
      '莉希尔·守誓者走进救护站时，屋内的人先认出她是早期踏上阿伦蒂尔的冒险英雄，随后才看见她替老人扶住歪斜的床脚。她没有带来能结束一切的军队，却让彼此敌视的人短暂相信有人肯先听完他们的痛苦。',
      '她问你最近的冲突怎样开始，为什么街上的居民连走到港口都不安全。你把看到的事情逐项说清，既没有替王朝遮掩，也不把所有反对王朝的人说成同一方。莉希尔认真听完，准备去见仍愿谈话的人。',
      {
        if: 'party.varila',
        speaker: '瓦丽拉',
        text: '她肯搬床，我记得。等她能命令别人搬床的时候，我们再听她怎么说。'
      }
    ],
    first: [
      'codex lithiel'
    ],
    choices: [
      {
        text: '请她公开保护平民而不替任何抓捕背书',
        effects: [
          'rep hero +1',
          'world rights +1'
        ],
        result: '莉希尔同意先要求放开救护站和港口通路。人们听到她的明确承诺，终于知道该拿什么要求这位英雄。',
        goto: 'a1_22'
      },
      {
        text: '请她调集粮食和担架支援街区',
        effects: [
          'rep hero +1',
          'world refuge +1'
        ],
        result: '她让随行者去联络旧友，傍晚便有粮车抵达。伤员记住了她做成的这件事。',
        goto: 'a1_22'
      }
    ]
  },
  a1_22: {
    id: 'a1_22',
    title: '驶向起义的海岛',
    art: 'ev_treasure_fleet_ship',
    loc: '塞拉 · 归潮号',
    text: [
      '归潮号准备离港，城里的争位已扩散到驻军和港防。达瓦尔受命前往海岛处理兽人起义，来自恩德拉利安德的船员却说，达瓦尔正在招募愿意追随自己的人。古尔赞等人的家属消息夹在这些军情里，稍不留神便会被所有人忽略。',
      '你们把粮食和药物装进舱中，留下与救护站联系的办法。莉希尔还在塞拉寻找支持，凯德的队伍仍守着城门，而海上有另一群人正在争取离开锁链的机会。船钟响起，你们终于推开泊岸的船杆。'
    ],
    first: [
      'level 4',
      'gold +70',
      'item +healing_potion 2'
    ],
    choices: [
      {
        text: '带上药物和伤员家属的消息出海',
        effects: [
          'world refuge +1'
        ],
        result: '归潮号升起帆，舱里的药箱被牢牢绑好。你们驶向仍有亲人在等待的海岛。',
        goto: 'a2_01'
      },
      {
        text: '带上军官往来的线索出海',
        effects: [
          'rep spear +1'
        ],
        result: '你把能联系到的军官姓名交给船长，准备在岛上找到愿意让平民离开的人。海岸渐渐落在身后。',
        goto: 'a2_01'
      }
    ]
  }
};
