// s1082 / prologues_a.js: scene data.
export const SCENES = {
  p_legion_01: {
    id: 'p_legion_01',
    title: '败讯到营',
    loc: '盖邦北部 · 撤兵营',
    date: '1082年2月12日',
    text: [
      '军营的旗还没有降下，押着断矛的车已经堵住营门。皇子埃利扎尔在盖邦吃了败仗，军需官涅拉尔要你把工兵队送回河岸，那里只剩一条能载重的船。',
      '工兵抬着一个腿伤的同伴，问船上能否给他留位置。涅拉尔把通行令交到你手中，说兵器和人都由你接收，日落以前必须答复。你第一次拿到可以向别人发令的凭据。'
    ],
    choices: [
      {
        text: '接令，先去看工兵的处境',
        goto: 'p_legion_02',
        effects: [
          'item +s1082_pass',
          'quest q_campaign start'
        ]
      }
    ]
  },
  p_legion_02: {
    id: 'p_legion_02',
    title: '车辙中的人',
    loc: '撤兵营外的泥路',
    date: '1082年2月12日',
    text: [
      '装着铁件的车陷在泥里，伤兵在车旁等了很久。维利斯是护送他们的太阳精灵老兵，他把自己的盾垫在车轮下面，请你先帮忙推车。',
      '他不打算拿同袍的伤换取宽限，只要求有人亲眼确认这辆车还能不能走。前面的旗官已经举起离营的旗，抛下铁件会受罚，留在泥路也可能追不上主队。',
      '伤者把脚收进车辙外，给推车的人让出落脚的位置。'
    ],
    choices: [
      {
        text: '稳住车轴，让工兵把伤者抬上车',
        check: {
          skill: 'athletics',
          dc: 11
        },
        ok: {
          text: '车轮离开泥坑，维利斯让伤者坐在自己身旁。',
          effects: [
            'flag p_legion_cart',
            'rep legion +1'
          ],
          goto: 'p_legion_03'
        },
        fail: {
          text: '车轴擦伤了你的肩，大家卸下一箱铁件才推出车。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'p_legion_03'
        }
      },
      {
        text: '卸掉铁件，把车留给伤者',
        goto: 'p_legion_03',
        effects: [
          'world folk +1',
          'rep crown -1'
        ],
        result: '工兵把铁件埋在路旁，腾出的车装下伤者。旗官确认你的名字以后放他们离开。'
      }
    ]
  },
  p_legion_03: {
    id: 'p_legion_03',
    title: '最后一班船',
    loc: '榕湾上游军渡',
    date: '1082年2月13日',
    text: [
      '渡口的军吏把兵器箱搬到船中，给工兵留的地方只够站人。船夫看过伤者，说他躺下以后便须少装一箱。军吏请你别把决定留给没有军令的人。',
      '远处的树林有人影跟着退兵移动，船夫不肯再等第二趟。你可以让自己的押运报酬付掉差额，也可以要求军吏承担拖欠伤兵的责任。',
      '船夫用脚抵住跳板，不让搬箱的人再把船压低。'
    ],
    choices: [
      {
        text: '放弃押运奖，把位置留给伤者',
        goto: 'p_legion_04',
        effects: [
          'flag p_legion_wounded',
          'world folk +1'
        ],
        result: '伤者躺上干燥的帆布，你没有领到许诺的奖钱。维利斯替他把水囊放到伸手能取的地方。'
      },
      {
        text: '要求军吏按服役承诺接收伤兵',
        check: {
          skill: 'persuasion',
          dc: 11
        },
        ok: {
          text: '军吏让人搬下一箱铁件，另给伤者腾出地方。',
          effects: [
            'flag p_legion_wounded',
            'rep legion +1'
          ],
          goto: 'p_legion_04'
        },
        fail: {
          text: '军吏不肯签收，你只能留下自己的行李减轻船重。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'p_legion_04'
        }
      }
    ]
  },
  p_legion_04: {
    id: 'p_legion_04',
    title: '渡口的劫掠者',
    loc: '榕湾军渡栈桥',
    date: '1082年2月13日',
    text: [
      '船刚解开前缆，一个持斧的劫掠者冲上栈桥。他盯着装药的箱子，认为撤退的军队不会为了几包药再回头，先把守在岸边的少年推倒。',
      '船夫要关上跳板，少年却被倒下的木栏挡住。你在岸上还有足够的地方与对手周旋，也可以丢出自己的钱，把他从少年身边引开。',
      '少年紧抓药箱的皮带，那是医棚当天能用的最后一箱干药。'
    ],
    choices: [
      {
        text: '挡住持斧者，夺回登船的地方',
        combat: {
          title: 'p_legion_fight',
          intro: '对手占住通路，向先走近的人发起攻击。你必须亲自打开缺口，才能让身后的人继续行动。',
          enemies: [
            {
              id: 'vagrant_bandit',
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
              'world folk +1',
              'flag p_legion_fight_won'
            ],
            goto: 'p_legion_05'
          },
          lose: {
            effects: [
              'gold -10',
              'flag p_legion_fight_lost'
            ],
            goto: 'p_legion_05'
          },
          fled: {
            effects: [
              'gold -10',
              'flag p_legion_fight_lost'
            ],
            goto: 'p_legion_05'
          }
        }
      },
      {
        text: '丢出十钱，引开他再救人',
        goto: 'p_legion_05',
        effects: [
          'world folk +1'
        ],
        result: '劫掠者扑向钱袋，你拉起少年退上跳板。船离开岸边，他只能隔水咒骂。',
        cost: {
          gold: 10
        }
      }
    ]
  },
  p_legion_05: {
    id: 'p_legion_05',
    title: '船上的药箱',
    loc: '北行河船',
    date: '1082年2月14日',
    text: [
      {
        if: 'flag.p_legion_fight_won',
        text: '你击退渡口的劫掠者，少年带着药箱平安登船。'
      },
      {
        if: 'flag.p_legion_fight_lost',
        text: '你被劫掠者逼退，船夫趁他抢钱时把少年拉上船。你丢失钱袋，药箱仍随众人离岸。'
      },
      '河船离开兵营，少年终于松开抓住你袖口的手。船底不断渗水，伤兵的药箱已经泡湿，维利斯请你替他照看没有拆开的药布。',
      '他提起自己服役后想要一小块田，种什么都可以，只要不用再等军需官决定明天吃多少。说完他重新拿起水瓢，把漏水舀过船边。',
      '药箱里有从不同地方采来的草药，包装各异，必须先分清哪些仍能安全使用。'
    ],
    choices: [
      {
        text: '分开湿药与干药，重新包扎伤者',
        check: {
          skill: 'medicine',
          dc: 11
        },
        ok: {
          text: '干燥的药布保住了，伤者熬过这一夜。',
          effects: [
            'world folk +1'
          ],
          goto: 'p_legion_06'
        },
        fail: {
          text: '你拆错了受潮的药包，只能用随身布料补足包扎。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'p_legion_06'
        }
      },
      {
        text: '接过水瓢，让维利斯专心包扎',
        goto: 'p_legion_06',
        effects: [
          'hp -1',
          'rep legion +1'
        ],
        result: '你舀到手腕发酸，船舱终于不再积水。维利斯包好伤口以后给你留了一杯温水。'
      }
    ]
  },
  p_legion_06: {
    id: 'p_legion_06',
    title: '夜里的浅滩',
    loc: '仙界南缘河道',
    date: '1082年2月15日',
    text: [
      '船在夜里碰上浅滩，船底压住一根被洪水带来的树干。船夫说强行拉走会撕开底板，工兵却怕后续军令追来，想把伤者留在岸上再轻船前行。',
      '岸上只有一座废弃棚屋，湿草不能让人暖和。你走到船头看过水势，前营的灯还远，今晚只能先把这条船和它载的人安置下来。',
      '船上有人建议先让能走的人下岸，你请他们等伤者的床位也安排好再动。',
      {
        if: 'flag.p_god_boat',
        text: '船已经浮在深水里，只是夜还很长，岸上的棚屋仍不能住人。'
      }
    ],
    choices: [
      {
        text: '托起搁浅的船，让它浮回河心',
        tag: '神',
        if: 'is.god && !flag.p_god_boat',
        once: true,
        effects: [
          'flag p_god_boat',
          'world folk +1'
        ],
        result: [
          '船底的裂响越来越密，船夫松开绞盘，说再拉便会断。你走进齐腰深的水里，用手托住船身，整条船在众人面前离开树干。',
          '树干沉回滩底，你让船缓稳落在深水。伤者探出棚帘看见岸线向后移动，船夫跪在船头摸过完好的底板，才重新撑起长篙。'
        ]
      },
      {
        text: '绑稳船身，陪伤者在船上过夜',
        goto: 'p_legion_07',
        effects: [
          'world supply -1',
          'world folk +1'
        ],
        result: '你们用缆绳固定船身，把帆布围成挡风的棚。{?flag.p_god_boat:天亮以后船夫撑起长篙，带大家离开。|天亮以后水涨了，船夫才带大家离开浅滩。}'
      }
    ]
  },
  p_legion_07: {
    id: 'p_legion_07',
    title: '皇子的失去',
    loc: '仙界南缘行营',
    date: '1082年2月18日',
    text: [
      '埃利扎尔的随从在行营换下储君的徽记，退下来的骑手想把败仗全推给工兵。你在栅栏外等交接，亲眼看见仍带泥的工具被拿来当作失职的证据。',
      '皇子停住随从，要求送来实际修桥的图。他不肯向你认错，却同样不肯接受一张讨好的假图。你可以解释桥怎样被压垮，也可以只交还剩余物资。',
      {
        if: 'flag.p_god_boat',
        text: '船夫把你托起船时留下的湿绳送来作纪念，维利斯确认伤者已经在医棚安顿。那条船仍在河上使用，没有因你离开而重新搁浅。'
      },
      '随从捧着摘下的徽记，等候的人却没有一个敢先走开。'
    ],
    choices: [
      {
        text: '当面说明桥梁与撤兵的经过',
        goto: 'p_legion_08',
        effects: [
          'rep crown -1',
          'rep legion +1',
          'flag p_legion_truth'
        ],
        result: '皇子听完后让随从收起失职的指控，仍命你向新的统帅报到。他没有把继承徽记拿回来。'
      },
      {
        text: '按令交接物资，保留个人奖钱',
        goto: 'p_legion_08',
        effects: [
          'gold +15',
          'rep crown +1'
        ],
        result: '随从付清你的报酬，收走修桥图。维利斯带工兵去疗伤，责罚仍要等新的统帅裁定。'
      }
    ],
    enter: [
      'codex elizar'
    ]
  },
  p_legion_08: {
    id: 'p_legion_08',
    title: '向北的军令',
    loc: '多伦多尔前营外',
    date: '1082年2月20日',
    text: [
      '新的前营没有凯旋的装饰，最先立起的是排水沟边的木桩。多伦多尔的工程军正在丈量通向仙界北面的路，他准备从过去没有主攻过的方向进入山地。',
      '涅拉尔接过皇子随从送来的修桥记录，又当着你的面清点抵达前营的工兵，给伤者安排了棚屋。她说你已经让人见过自己怎样执行一件事，接下来可以接更大的差事，也必须接下更大的责任。',
      '刚从泥路赶来的工兵蹲在木桩旁，重新缠紧脚上的布。'
    ],
    choices: [
      {
        text: '进入前营，听取新的任务',
        goto: 'a1_01',
        effects: [
          'level 2',
          'rest long',
          'rep legion +1'
        ]
      }
    ]
  },
  p_xia_01: {
    id: 'p_xia_01',
    title: '药箱要去哪里',
    loc: '仙界南缘 · 溪梁院',
    date: '1082年2月12日',
    text: [
      '溪梁院的门外放着从村里送来的伤者，掌院宁照正在拆下教室的门板做担架。他听说帝国军队换了进山的路，要你带药箱去河桥，找回昨天没有归来的弟子。',
      '易青把绷带塞给你，说桥上也有太阳精灵伤兵，别因他们穿甲就以为有人照顾。宁照答应替你保管行李，但山门能不能一直开着，须等你从桥上带回消息。'
    ],
    choices: [
      {
        text: '背起药箱，去河桥寻找弟子',
        goto: 'p_xia_02',
        effects: [
          'quest q_campaign start',
          'rep xia +1'
        ]
      }
    ],
    enter: [
      'codex creekbridge'
    ]
  },
  p_xia_02: {
    id: 'p_xia_02',
    title: '断桥的两岸',
    loc: '溪梁院下游石桥',
    date: '1082年2月13日',
    text: [
      '石桥中间的桥面被人拆走，弟子抱着药罐困在对岸。一名帝国伤兵也在那里，伸手抓住弟子放下的绳索，不肯让自己滑进水里。',
      '守桥的乡人说帝国渡过来就会征粮，不能随便补桥。弟子却把两个人的腰带系在一起。你能从侧面的旧桥墩过去，必须先告诉乡人救人以后怎样处理这条路。',
      '药罐被绑在弟子的胸前，绳结每受一次力，他都要重新抱紧。'
    ],
    choices: [
      {
        text: '攀过旧桥墩，把两个人带回来',
        check: {
          skill: 'acrobatics',
          dc: 11
        },
        ok: {
          text: '你沿桥墩牵好绳，两个人先后到达岸边。',
          effects: [
            'world folk +1',
            'flag p_xia_two_saved'
          ],
          goto: 'p_xia_03'
        },
        fail: {
          text: '旧石脱落划破了小腿，你绕到下游浅处才接回两人。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'p_xia_03'
        }
      },
      {
        text: '请乡人临时架桥，救人后拆下桥板',
        goto: 'p_xia_03',
        effects: [
          'world supply -1',
          'world folk +1'
        ],
        result: '乡人找出藏起的木板，守着你接人过桥。最后一块桥板由你亲手拆下。'
      }
    ]
  },
  p_xia_03: {
    id: 'p_xia_03',
    title: '求医的人',
    loc: '桥旁茶棚',
    date: '1082年2月13日',
    text: [
      '茶棚主人认出伤兵的军徽，说他的弟弟就是被这支军队带去修路。伤兵听不懂烟州话，见主人把热水拿走，只能把准备付钱的手放回衣襟。',
      '弟子请你先洗伤口，乡人要先问清失踪的人在哪里。你会说的语言足够把这些话传过去，却不能让一个伤兵知道整支军团带走了谁。',
      '你把两边的话都译完，让他们至少听清对方现在真正需要什么。'
    ],
    choices: [
      {
        text: '先医治，再带家属去前营询问',
        goto: 'p_xia_04',
        effects: [
          'flag p_xia_healed',
          'world folk +1',
          'rep xia -1'
        ],
        result: '伤兵接受包扎，答应为家属指出征发人的营帐。茶棚主人把水放回来，要求你别在半路丢下他。'
      },
      {
        text: '说明双方都需要的担保',
        check: {
          skill: 'persuasion',
          dc: 11
        },
        ok: {
          text: '主人同意让伤者先上药，由你陪同家属进营。',
          effects: [
            'flag p_xia_healed',
            'rep commons +1'
          ],
          goto: 'p_xia_04'
        },
        fail: {
          text: '主人要求你留下几包药材作保，伤者仍得到必要包扎。',
          effects: [
            'hp -2',
            'world supply -1'
          ],
          goto: 'p_xia_04'
        }
      }
    ]
  },
  p_xia_04: {
    id: 'p_xia_04',
    title: '封山的人',
    loc: '通向前营的山口',
    date: '1082年2月14日',
    text: [
      '一名持刀的私兵封住山口，说凡是带帝国士兵同行的人都要交出药物。同行家属解释自己要找被征走的弟弟，他仍把刀放在担架前，不肯让路。',
      '这人不代表宁照，也不肯说出受谁委托。山口旁能走的坡路很窄，抬担架绕过去会耽误一整天。你放下药箱，准备替同行的人争取通路。',
      '担架上的人听见争执，想撑起身解释，家属赶紧按住了他的肩。'
    ],
    choices: [
      {
        text: '挡开持刀者，带担架通过',
        combat: {
          title: 'p_xia_fight',
          intro: '对手占住通路，向先走近的人发起攻击。你必须亲自打开缺口，才能让身后的人继续行动。',
          enemies: [
            {
              id: 'vagrant_bandit',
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
              'rep commons +1',
              'flag p_xia_fight_won'
            ],
            goto: 'p_xia_05'
          },
          lose: {
            effects: [
              'gold -10',
              'flag p_xia_fight_lost'
            ],
            goto: 'p_xia_05'
          },
          fled: {
            effects: [
              'gold -10',
              'flag p_xia_fight_lost'
            ],
            goto: 'p_xia_05'
          }
        }
      },
      {
        text: '绕过窄坡，把药留给伤者',
        goto: 'p_xia_05',
        effects: [
          'hp -2',
          'world supply -1'
        ],
        result: '你背着药箱走在坡外侧，替抬担架的人找落脚处。入夜以前全队通过，伤者多熬了一天。'
      }
    ]
  },
  p_xia_05: {
    id: 'p_xia_05',
    title: '村中的祈愿',
    loc: '山口后的村祠',
    date: '1082年2月15日',
    text: [
      {
        if: 'flag.p_xia_fight_won',
        text: '山口的持刀者被你打退，担架沿原路通过。'
      },
      {
        if: 'flag.p_xia_fight_lost',
        text: '你没能压住持刀者，只好带担架绕坡。同行者平安到村，你却为另借劳力花了更多钱。'
      },
      '村祠里供着乡人熟悉的小灵，供桌下堆的是没来得及送走的种粮。一个孩子问你帝国信奉的太阳是否也会照顾这座村子，母亲连忙请他别再问。',
      '祠祝只希望双方在屋外解决争执，别让孩子连求平安的地方也失去。你看过粮袋，知道把它们带去军营会有报酬，也知道村里春耕正在等这批种子。',
      '母亲将最上面的粮袋扎紧，防着孩子不小心踩散来年的收成。'
    ],
    choices: [
      {
        text: '把种粮送回农户，自己轻装进营',
        goto: 'p_xia_06',
        effects: [
          'world folk +1',
          'flag p_xia_seed'
        ],
        result: '种粮分回愿意留村的人家，祠祝替你腾出可以休息的地方。你没有向军需官承诺这批粮。'
      },
      {
        text: '买下部分余粮，替村里换取军中药物',
        goto: 'p_xia_06',
        effects: [
          'world supply +1'
        ],
        result: '农户只卖出春耕之外的粮，托你带回治伤的药。你把他们的需求放在自己的行李上。',
        cost: {
          gold: 10
        }
      }
    ]
  },
  p_xia_06: {
    id: 'p_xia_06',
    title: '井里的苦水',
    loc: '山口村井',
    date: '1082年2月16日',
    text: [
      '村井被弃下的兽尸污染，打上来的水带着苦味。村民准备暂时迁往别处，祠祝却没有力气搬走供桌旁的老人，求你帮他们找一条不经过军营的取水路。',
      '下游能取水，来回却很费时间。赶去前营会谈的人正在等你，留下协助意味着把家属寻人的事推迟。你能安排桶和车，也能先陪最急的人上路。',
      '空桶已经排在井沿，提水的人却迟迟不肯再把它放下去。',
      {
        if: 'flag.p_god_well',
        text: '井水已经清了，村民仍把运水的车和桶备在井边，等你安排好人手再动身。'
      }
    ],
    choices: [
      {
        text: '除去井中污物，让清水重新涌出',
        tag: '神',
        if: 'is.god && !flag.p_god_well',
        once: true,
        effects: [
          'flag p_god_well',
          'world folk +1'
        ],
        result: [
          '打水的人已经把空桶放下，准备拆走井架。你按住井沿，沉在水底的污物升到地面，清水从石缝里重新汇入。',
          '老人先喝了一口，确认水已没有苦味，才让孩子提桶。祠祝把迁居的包袱解开，村民留下来打扫房屋，你等他们装满第一车水以后才离开。'
        ]
      },
      {
        text: '安排运水车，晚一天再进军营',
        goto: 'p_xia_07',
        effects: [
          'world supply -1',
          'world folk +1'
        ],
        result: '村民轮班推车，老人留在熟悉的屋里。寻人的家属陪你守完第一次运水，才一起动身。'
      }
    ]
  },
  p_xia_07: {
    id: 'p_xia_07',
    title: '掌院的委托',
    loc: '前营外的接待棚',
    date: '1082年2月18日',
    text: [
      '宁照赶来和你会合，带着愿意谈判的几户山民。他强调自己只替这些人说话，其他山门仍有自己的主张，军官不能拿他的答复当作所有仙界人的投降。',
      '涅拉尔派人送来通行令，要求每个带武器的人先报名字。宁照问你是否愿意作为双方都能找得到的人留下，日后凡有征粮、伤者和失踪者的争议都得由你过问。',
      {
        if: 'flag.p_god_well',
        text: '祠祝派人带来一壶刚打的井水，请宁照尝过以后告诉你，村里的老人已经不用迁走。清水仍在井里，运水车也归还给原主。'
      }
    ],
    choices: [
      {
        text: '接下长期联络的责任',
        goto: 'p_xia_08',
        effects: [
          'item +s1082_pass',
          'rep xia +1',
          'flag p_xia_delegate'
        ],
        result: '宁照把山民请到你身旁，一起说清需要军官回答的事。你收下通行令，约定每次回山都先去看他们。'
      },
      {
        text: '只承担这次交涉，不代山民长久承诺',
        goto: 'p_xia_08',
        effects: [
          'item +s1082_pass',
          'rep commons +1'
        ],
        result: '宁照另请村民轮流留下，你只担保自己带来的人。军官同意让大家分别说明来意。'
      }
    ]
  },
  p_xia_08: {
    id: 'p_xia_08',
    title: '前营的医棚',
    loc: '多伦多尔前营外',
    date: '1082年2月20日',
    text: [
      '军营给伤者搭了医棚，里面既有精灵也有人类。你带来的家属终于找到负责征工的军吏，对方答应让他们亲自去工地寻找失踪者，不能再只拿一句不在这里推开。',
      '易青把药箱放进医棚，没有向营门行礼。她说先把来的人治好，等主队进山，大家再谈谁有资格决定山门开不开。多伦多尔要见能让两边说上话的人。'
    ],
    choices: [
      {
        text: '进入前营，听取工程将领的任务',
        goto: 'a1_01',
        effects: [
          'level 2',
          'rest long',
          'rep commons +1'
        ]
      }
    ]
  }
};
