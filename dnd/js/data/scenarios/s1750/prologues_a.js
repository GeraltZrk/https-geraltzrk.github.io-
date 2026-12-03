// s1750 / prologues_a.js: scene data.
export const SCENES = {
  p_company_01: {
    id: 'p_company_01',
    title: '薪水之外',
    loc: '罗祆湾 · 公司商船',
    date: '1750年8月12日',
    text: [
      '公司的商船正在巨港城外减帆。你领着洛伦特东洲公司的薪水，这是一个在海外设商站、也养着兵船的商人组织。岸边的屋顶已经看得清，领航员却指着右舷，让所有人远离船边。',
      '一艘烟州帆船斜压在沙洲上，船员正把瓷器箱推入水里。公司管事玛丽安派人放下小艇，又要求先把救援条款说清。那艘船上的人听不见她，断裂的桅杆随时会砸下来。',
      {
        speaker: '玛丽安',
        text: '船和人都得救。你去把话带到，费用可以上岸再谈，别让他们以为我们来接收整艘船。'
      }
    ],
    choices: [
      {
        text: '先带小艇过去，让船员听清救援安排',
        goto: 'p_company_02',
        effects: [
          'rep seafarers +1',
          'flag p_company_explained'
        ],
        result: '你把小艇靠向下风侧，向受困船员说明公司会先接人。船长让开一段舷梯，愿意听你继续说。'
      },
      {
        text: '先检查公司的救生设备，确保能带人回来',
        goto: 'p_company_02',
        effects: [
          'rep company +1',
          'world trade +1'
        ],
        result: '你换掉了磨损的拖索，再让小艇出发。管事催过一次，看到绳芯后便让水手另取新绳。'
      }
    ],
    chapter: '序章 · 公司随船人员',
    first: [
      'quest q_main start',
      'codex lorent_company',
      'codex global_trade'
    ]
  },
  p_company_02: {
    id: 'p_company_02',
    title: '医生的甲板',
    loc: '巨港城外 · 救援小艇',
    date: '1750年8月12日',
    text: [
      '小艇贴近搁浅船时，一个伤员被放了下来。船医塞莉娜跪在艇底，剪开他被湿木刺勾住的衣服。她的药箱上有公司的玫瑰标记，伤员却先问自己会不会因此欠一辈子的钱。',
      {
        speaker: '塞莉娜',
        text: '先让我看伤口。救你的事已经答应了，别抓着刀刃不松手。'
      },
      '艇身随着浪往船腹下撞，你必须帮她稳住伤员。岸上的拖船还没到，眼前能用的只有桨、绳索和一块刚拆下来的舱板。塞莉娜把自己的位置让给你，准备在旁边处理出血。'
    ],
    choices: [
      {
        text: '用舱板支住伤员，帮医生止血',
        check: {
          skill: 'medicine',
          dc: 11,
          party: true,
          alt: [
            'survival'
          ]
        },
        ok: {
          text: '伤口的出血停了，伤员终于松开一直攥着的断绳。塞莉娜把干布交给你，让你继续压着。',
          goto: 'p_company_03',
          effects: [
            'approval celine +1',
            'world lives +1'
          ]
        },
        fail: {
          text: '你没能避开艇身的颠簸，塞莉娜接手止血。伤员仍然获救，额外药品却用掉了。',
          goto: 'p_company_03',
          effects: [
            'gold -5'
          ]
        }
      },
      {
        text: '稳住小艇，让塞莉娜完成治疗',
        goto: 'p_company_03',
        effects: [
          'rep company +1'
        ],
        result: '你用桨柄撑住船腹，给医生留出能操作的片刻。她包扎完伤口后，示意立刻把伤员送回大船。'
      }
    ],
    first: [
      'companion +celine',
      'quest q_celine start',
      'codex celine'
    ]
  },
  p_company_03: {
    id: 'p_company_03',
    title: '货舱的重量',
    loc: '巨港城外 · 长归号',
    date: '1750年8月12日',
    text: [
      '你登上搁浅的长归号，船长闻澜把你带到倾斜的货舱。低处是浸水的茶砖，高处堆着瓷器，还有一箱船员凑钱买给岸上亲友的药。船身要减轻重量，拖索才有机会把它拉离沙洲。',
      '货主希望先扔掉便宜的茶，船员却担心那会让茶砖堵住舱口。闻澜让他们停下争执，把一根测水杆递到你手里。你得决定先处理哪一层，选择失误会多花时间，仍有人可以补救。',
      {
        speaker: '闻澜',
        text: '别只看箱子值多少钱。我们要从这个舱口把活人和剩下的货一起带出去。'
      }
    ],
    choices: [
      {
        text: '判断船身受力，先卸最危险的一层',
        check: {
          skill: 'investigation',
          dc: 12,
          party: true,
          alt: [
            'nature'
          ]
        },
        ok: {
          text: '你看出高处箱架已经松动，让船员先从侧面卸下。舱口保持畅通，更多茶货得以保住。',
          goto: 'p_company_04',
          effects: [
            'world trade +1',
            'flag p_company_cargo_saved'
          ]
        },
        fail: {
          text: '箱架比你估计的更早松脱。闻澜把人拉开，几箱瓷器碎在舱底，船身总算减轻。',
          goto: 'p_company_04',
          effects: [
            'world trade -1'
          ]
        }
      },
      {
        text: '先把药箱和船员私人物品移到艇上',
        goto: 'p_company_04',
        effects: [
          'world lives +1',
          'rep seafarers +1'
        ],
        result: '药和干衣服先离开了进水的船舱。货主为少运走的瓷器抱怨，船员则能腾出手继续减载。'
      }
    ],
    first: [
      'codex tea_route',
      'codex wenlan'
    ]
  },
  p_company_04: {
    id: 'p_company_04',
    title: '低舷上的人',
    loc: '巨港城外 · 长归号',
    date: '1750年8月12日',
    text: [
      '你把最后一箱药递向小艇时，另一条小船靠了上来。带头的人自称受雇收货，却既不认得闻澜，也拿不出货主的委托。他的同伴已经翻过低舷，想把刚救出的货物搬走。',
      '闻澜的船员被困在窄舱口，手里搬着箱子，无法腾出位置防守。公司小艇上只有医生和伤员，不能让抢货者踩过去。你站在通道中间，能看清挂在上方的备用帆和松开的索结。'
    ],
    choices: [
      {
        text: '守住舱口，把抢货者赶下船',
        combat: {
          title: '舱口争夺',
          intro: '想趁救援抢货的人跳上低舷，向还在搬箱的船员挥起短棍。',
          enemies: [
            {
              id: 's1750_dock_thug'
            },
            {
              id: 's1750_dock_thug'
            }
          ],
          specials: [
            {
              id: 'sail',
              name: '放下备用帆隔开抢货者',
              desc: '扯开备用帆的绑带，帆布撞向敌人，成功造成1d6钝击伤害。',
              check: {
                skill: 'sleight',
                dc: 10
              },
              success: {
                text: '帆布兜住了抢货者的腿，船员趁机拖走药箱。',
                dmgAll: '1d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '你没能及时松开装置，只得先退回掩护后。'
              }
            }
          ],
          fleeable: true,
          win: {
            goto: 'p_company_05',
            effects: [
              'flag p_company_deck_held',
              'xp 100'
            ]
          },
          lose: {
            goto: 'p_company_05',
            effects: [
              'hp 1',
              'world trade -1'
            ]
          },
          fled: {
            goto: 'p_company_05',
            effects: [
              'world trade -1'
            ]
          },
          reward: [
            'gold +12'
          ]
        }
      },
      {
        text: '把伤船与救援艇连人带货送回岸边',
        goto: 'p_company_05',
        tag: '神',
        if: 'is.god',
        effects: [
          'flag p_company_god_rescue',
          'world lives +3',
          'world trade +2'
        ],
        result: '抢货者以为船员只能丢下货逃命，已经把绳钩抛向药箱。你伸手按住船舷，整艘伤船和救援小艇一起离开沙洲，平稳停在岸边。拿绳钩的人还举着手，岸上工人已围住他们。伤员与船员全数获救，药箱没有再沾一滴海水。'
      }
    ]
  },
  p_company_05: {
    id: 'p_company_05',
    title: '回到稳的地方',
    loc: '巨港城 · 南码头',
    date: '1750年8月13日',
    text: [
      '巨港城南码头铺着湿滑的石板，卸货工在退潮前赶着把船上的东西搬到高处。塞莉娜租了一间临街的小屋，让伤员躺在通风的地方。玛丽安也从公司船上下来，开始安排修理与住宿。她请船员把还能用的部件放到一旁，等修船工当面验看。',
      {
        if: 'flag.p_company_god_rescue',
        text: '长归号被你完整送回岸边的事传得很快。人们把药箱和干粮摆到船旁，愿意先替获救的船员腾出住处。'
      },
      {
        if: '!flag.p_company_god_rescue',
        text: '长归号终于在拖船帮助下进入浅港，损坏的桅杆靠在码头。船员把能用的绳索摊开晾晒，准备面对一段停航的日子。'
      },
      {
        if: 'flag.p_company_deck_held',
        text: '抢货的人已经被赶下了船，那一箱药一支没少。'
      },
      {
        if: '!flag.p_company_deck_held && !flag.p_company_god_rescue',
        text: '抢货的人在岸上工人赶到之前拖走了几箱货，好在药箱还在船员手里。'
      },
      {
        speaker: '塞莉娜',
        text: '你也坐一下吧。伤口没有流血，不代表没受伤。等这一阵忙完，我要去看看岸上的诊所。'
      }
    ],
    choices: [
      {
        text: '包扎擦伤，休息后再谈下一份工作',
        goto: 'p_company_06',
        effects: [
          'rest long'
        ],
        result: '你在诊所的小床上睡了一觉，醒来时外面的卸货声已经变了班次。'
      },
      {
        text: '帮工人整理货堆，再回去吃饭',
        goto: 'p_company_06',
        effects: [
          'rep dockworkers +1',
          'gold +8'
        ],
        result: '货物被移到不会再进水的地方，工头付给你一份工钱，也认下了你的脸。'
      }
    ],
    shop: {
      name: '码头补给摊',
      blurb: '卖水手和修船工常用的补给。',
      stock: [
        'healing_potion',
        'bandage',
        'dagger',
        'leather'
      ],
      buyback: 0.5
    }
  },
  p_company_06: {
    id: 'p_company_06',
    title: '雇员牌能到哪里',
    loc: '巨港城 · 旧商站',
    date: '1750年8月15日',
    text: [
      '旧商站的长廊挂着早年远航者的航图，木柱上还能看出盐水浸过的痕迹。玛丽安在这里接待共和国的一名守港军官。对方同意给伤船腾出修理位，却要公司先担保停航期间的港费。',
      '军官见到你的雇员牌，便让你在见证人一栏留下名字。你看见文件把船员和货主的责任混在一起，如果不问清，长归号上普通水手也可能被扣在港口。玛丽安还在等你的判断。'
    ],
    choices: [
      {
        text: '请双方把水手的人身与货主的责任分开',
        check: {
          skill: 'persuasion',
          dc: 11,
          party: true,
          mods: [
            {
              if: "bg in ['merchant','scribe']",
              n: 2,
              why: '熟悉合同用语'
            }
          ]
        },
        ok: {
          text: '军官同意只向船主追索港费，玛丽安补上公司的担保期限。水手可以自由离开码头。',
          goto: 'p_company_07',
          effects: [
            'rep seafarers +1',
            'rep company +1'
          ]
        },
        fail: {
          text: '军官不肯当场修改条文。玛丽安先付了一笔保证金，仍把水手的离港许可单独办了下来，你们欠下她一次人情。',
          goto: 'p_company_07',
          effects: [
            'rep council -1',
            'flag marianne_advance'
          ]
        }
      },
      {
        text: '请玛丽安亲自向军官说明公司的担保范围',
        goto: 'p_company_07',
        effects: [
          'rep company +1'
        ],
        result: '玛丽安承担起谈判，明确表示公司只为修船提供有限担保。你把结果带回码头，船员不用继续猜测。'
      },
      {
        text: '凭多年往来指出旧商站过去的做法',
        goto: 'p_company_07',
        tag: '长寿者',
        if: 'is.longlived',
        effects: [
          'rep foreign +1',
          'world liberty +1'
        ],
        result: '你用记得的交易惯例说明水手无需为全部货主担保。双方接受这个先例，另外商议港费。'
      }
    ],
    first: [
      'codex old_voyage'
    ]
  },
  p_company_07: {
    id: 'p_company_07',
    title: '岸上的工钱',
    loc: '巨港城 · 泵水街',
    date: '1750年8月18日',
    text: [
      '你替玛丽安送修船款到泵水街，这里的人靠抽水、补船和修货仓过活。引水师阿蒂拉正跟一名收款人争执。工人说自己已经做完活，收款人却要把救援时损坏的设备从所有人的工钱里扣掉。',
      '阿蒂拉请你看看被写成“救援损坏”的那架绞车。它的旧裂口里积着黑色污泥，新断的木头颜色很浅。你可以把这件事问清，也可以先把自己受托的钱交给工头，让眼前的修船工作继续。',
      {
        speaker: '阿蒂拉',
        text: '这不是要你替我们付钱。你在船上，知道那架绞车是哪天才开始用的。'
      }
    ],
    choices: [
      {
        text: '检查旧裂口，证明损坏早于这次救援',
        check: {
          skill: 'investigation',
          dc: 12,
          party: true,
          alt: [
            'nature'
          ]
        },
        ok: {
          text: '旧污泥和新断口分得清楚，工头拒绝接受统一扣薪。收款人只得撤回这项要求。',
          goto: 'p_company_08',
          effects: [
            'rep dockworkers +2',
            'flag p_company_workers'
          ]
        },
        fail: {
          text: '你说不清木料损坏的顺序。工头仍保住当日工钱，争议改到下一次结算，阿蒂拉决定继续找证人。',
          goto: 'p_company_08',
          effects: [
            'rep council -1'
          ]
        }
      },
      {
        text: '把修船款交给工头，并留下愿意作证的约定',
        goto: 'p_company_08',
        effects: [
          'world trade +1',
          'rep dockworkers +1'
        ],
        result: '修船款让工人能继续买木料。阿蒂拉记住你愿意说明船上经过，收款人没有再把责任全压给他们。'
      }
    ],
    first: [
      'codex atila'
    ]
  },
  p_company_08: {
    id: 'p_company_08',
    title: '第一封回信',
    loc: '巨港城 · 旧商站',
    date: '1750年8月19日',
    text: [
      '长归号已经能在港内移动，修好桅杆还要等一批木料。玛丽安让你留下协助接下来的护航，工资按月结算。塞莉娜也愿意暂留巨港城，她发现岸上诊所缺的东西，可以由公司船一起带来。',
      '你给远方写第一封回信时，窗外正有烟州水手帮河口工人搬木头。救援没有让大家突然成为朋友，却让彼此的生活有了具体联系。你可以继续把这份工作当成薪水，也可以把它变成愿意承担的责任。',
      {
        speaker: '玛丽安',
        text: '你已经见过这里最忙的时候。留下的话，下一趟护航我们需要你这样的人。'
      }
    ],
    choices: [
      {
        text: '接受护航工作，把责任和期限说明白',
        goto: 'a1_01',
        effects: [
          'flag company_service',
          'rep company +1'
        ],
        result: '你接受工作，也请她把对船员的救护责任写进安排。下一次出航之前，你会留在港口。'
      },
      {
        text: '留下参与修船，争取独立选择下一趟航程',
        goto: 'a1_01',
        effects: [
          'rep seafarers +1',
          'world liberty +1'
        ],
        result: '你先接下修船和领航联络，保留决定下一份雇佣的权利。玛丽安答应按已经完成的工作结清报酬。'
      }
    ],
    first: [
      'level 2',
      'quest q_main stage 2',
      'codex sramaya'
    ]
  },
  p_estuary_01: {
    id: 'p_estuary_01',
    title: '退潮时的工作',
    loc: '巨港城 · 南码头',
    date: '1750年8月12日',
    text: [
      '巨港城的南码头正赶着退潮卸货，你和其他工人踩着湿木板，把一箱箱瓷器送上岸。这里是部缚乌离共和国的河口大城，往罗祆上游和外海去的货，都要经过这样的码头。',
      '外沙洲传来求援声，一艘烟州船搁住了。引水院的人已经推船下水，工头却拦住了正在领工钱的水手，说今日的卸货还没完成，谁擅自离开，谁的薪水就押到下月。有人把装好的饭又放了回去。',
      {
        speaker: '工头',
        text: '人要救，这批货也不能泡坏。你们拿个能办的办法来，别只把难处留在这里。'
      }
    ],
    choices: [
      {
        text: '组织剩下的人加快卸货，让一队先去救援',
        goto: 'p_estuary_02',
        effects: [
          'rep dockworkers +1',
          'world trade +1'
        ],
        result: '你把能用的人分到同一条货梯上，腾出一队熟悉水性的工人。卸货没有停，救援小艇也终于离岸。'
      },
      {
        text: '先带人去外沙洲，回来承担缺班的损失',
        goto: 'p_estuary_02',
        effects: [
          'world lives +1',
          'gold -5'
        ],
        result: '你先付下自己的份额，带会划船的人赶去沙洲。工头让其他人继续卸货，答应把救援经过向货主说明。'
      }
    ],
    chapter: '序章 · 河口居民',
    first: [
      'quest q_main start',
      'codex bhuvauri',
      'codex sramaya'
    ]
  },
  p_estuary_02: {
    id: 'p_estuary_02',
    title: '沙洲的背面',
    loc: '巨港城外 · 外沙洲',
    date: '1750年8月12日',
    text: [
      '引水师阿蒂拉把小艇驶到沙洲背风的一侧，递给你一截已经磨软的拖索。搁浅船的船员正朝你们挥手，另一边也有洛伦特公司的救援艇驶来。两边若同时拉船，船腹可能被拧开。',
      '阿蒂拉让你站到别人能看见的地方，告诉两边先把人接走。风把普通喊声吹散，公司的水手又不熟悉你们常用的信号。你可以用引水哨配合手势，也可以亲自划过去，把安排讲给他们听。',
      {
        speaker: '阿蒂拉',
        text: '他们愿意帮忙就够了，别让两边的好意把船扯成两半。'
      }
    ],
    choices: [
      {
        text: '配合哨声与手势，协调两边的救援艇',
        check: {
          skill: 'performance',
          dc: 11,
          party: true,
          mods: [
            {
              if: 'item.pilot_whistle > 0',
              n: 2,
              why: '有熟悉的引水哨'
            }
          ],
          alt: [
            'persuasion'
          ]
        },
        ok: {
          text: '两边的领艇者明白了你的意思，依次靠向船舷。伤员先被接走，空下来的船身也容易拖动。',
          goto: 'p_estuary_03',
          effects: [
            'world lives +1',
            'rep company +1'
          ]
        },
        fail: {
          text: '公司水手误会了第一次手势，你们只得靠近说明。多花了一阵工夫，仍把救援顺序排好了。',
          goto: 'p_estuary_03',
          effects: [
            {
              if: 'hp > 2',
              then: [
                'hp -2'
              ],
              else: [
                'hp 1'
              ]
            }
          ]
        }
      },
      {
        text: '亲自划到公司小艇旁，解释本地水道',
        goto: 'p_estuary_03',
        effects: [
          'approval atila +1',
          'rep seafarers +1'
        ],
        result: '你把浅滩位置指给领艇者，他收起拖钩，照你们给的顺序先接人。两边终于能一起工作。'
      }
    ],
    first: [
      'companion +atila',
      'quest q_atila start',
      'codex atila'
    ]
  },
  p_estuary_03: {
    id: 'p_estuary_03',
    title: '谁的妹妹',
    loc: '巨港城 · 旧仓街',
    date: '1750年8月13日',
    text: [
      '救援后你们回到旧仓街，阿蒂拉先去找妹妹摩耶。她在富商跋多的仓场修帆，手掌上有被湿绳磨破的伤。仓场管事拦住她，声称一家人还欠着赔偿，不能因为港外出了事就停工。',
      '摩耶说自己今天只是想去看一眼获救的亲友，不是要拿走仓里的货。阿蒂拉把刚挣来的工钱递过去，管事却又添了一项看守费。你站在门口，已经能看见里面和她一样被限制离开的工人。',
      {
        speaker: '摩耶',
        text: '我能修好他们的帆。可修完这一张，又来下一张，什么时候才轮到我自己作主？'
      }
    ],
    choices: [
      {
        text: '要求管事说明欠款，拒绝当场新增看守费',
        goto: 'p_estuary_04',
        effects: [
          'rep dockworkers +1',
          'flag debt_terms_seen'
        ],
        result: '管事拿出的凭证没有新增费用的依据，只得撤回这笔收费，并允许摩耶当天先去诊所。你接过一日许可，原有的役债却仍未解除。'
      },
      {
        text: '先处理摩耶的伤，让她获准离开仓场一天',
        goto: 'p_estuary_04',
        effects: [
          'approval atila +1',
          'world lives +1'
        ],
        result: '你让管事看清摩耶的伤手，争取到当天离开仓场的许可。她还没有真正自由，但能先回家休息。'
      }
    ],
    first: [
      'codex bonded_labor'
    ]
  },
  p_estuary_04: {
    id: 'p_estuary_04',
    title: '门不是墙',
    loc: '巨港城 · 旧仓街',
    date: '1750年8月13日',
    text: [
      '仓场门口围来几名持棍人。他们听说有人替工人出头，便把它说成一场抢仓。管事刚给的一日许可还在你手里，持棍人却直接伸手去拽摩耶的胳膊。阿蒂拉挡在妹妹和门槛之间。',
      '街上有人停下来围观，尚没有人愿意第一个碰那些棍子。你们必须把摩耶送到巷口的诊所，可以把许可和证人说清，也可以守住出口，让工人先离开。仓里的财物与这场争执并无关系。'
    ],
    choices: [
      {
        text: '请邻居作证，说明摩耶已经获准离开',
        check: {
          skill: 'persuasion',
          dc: 12,
          party: true,
          mods: [
            {
              if: 'flag.debt_terms_seen',
              n: 2,
              why: '已看过管事出示的凭证'
            }
          ]
        },
        ok: {
          text: '邻居当面确认管事的许可，持棍人不敢在众人面前改口。你们把摩耶送出了仓场。',
          goto: 'p_estuary_05',
          effects: [
            'rep dockworkers +1',
            'flag p_estuary_witnessed',
            'unflag p_estuary_escaped',
            'unflag p_estuary_gate_held'
          ]
        },
        fail: {
          text: '持棍人仍要阻拦，阿蒂拉用船钩挡住他们，你护着摩耶穿过人群。追赶让你受了擦伤，人已经送出。',
          goto: 'p_estuary_05',
          effects: [
            {
              if: 'hp > 3',
              then: [
                'hp -3'
              ],
              else: [
                'hp 1'
              ]
            },
            'rep council -1',
            'flag p_estuary_escaped',
            'unflag p_estuary_witnessed',
            'unflag p_estuary_gate_held'
          ]
        }
      },
      {
        text: '守住仓门，让工人先走',
        combat: {
          title: '仓门下的冲突',
          intro: '管事叫来的持棍人堵住了出口，试图把已经获准离开的工人拖回去。',
          enemies: [
            {
              id: 's1750_dock_thug'
            },
            {
              id: 's1750_dock_thug'
            }
          ],
          specials: [
            {
              id: 'barrel',
              name: '推开装满旧帆的木桶',
              desc: '让木桶滚到持棍人之间，成功造成1d6钝击伤害。',
              check: {
                skill: 'athletics',
                dc: 10
              },
              success: {
                text: '木桶挡住了追赶者，摩耶和其他工人从空出来的门侧跑了出去。',
                dmgAll: '1d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '木桶卡在门槛上滚不起来，你只得先退回掩护后。'
              }
            }
          ],
          fleeable: true,
          win: {
            goto: 'p_estuary_05',
            effects: [
              'flag p_estuary_gate_held',
              'xp 100',
              'unflag p_estuary_witnessed',
              'unflag p_estuary_escaped'
            ]
          },
          lose: {
            goto: 'p_estuary_05',
            effects: [
              'hp 1',
              'rep council -1',
              'flag p_estuary_escaped',
              'unflag p_estuary_witnessed',
              'unflag p_estuary_gate_held'
            ]
          },
          fled: {
            goto: 'p_estuary_05',
            effects: [
              'rep council -1',
              'flag p_estuary_escaped',
              'unflag p_estuary_witnessed',
              'unflag p_estuary_gate_held'
            ]
          },
          reward: [
            'gold +12'
          ]
        }
      }
    ]
  },
  p_estuary_05: {
    id: 'p_estuary_05',
    title: '借来的饭桌',
    loc: '巨港城 · 泵水街',
    date: '1750年8月14日',
    text: [
      {
        if: 'flag.p_estuary_gate_held',
        text: '持棍人被你挡回仓内，街坊接走摩耶和获准外出的工人。阿蒂拉检查她的手掌，确认不用再穿过那道仓门，才带她来修理铺吃饭。'
      },
      {
        if: 'flag.p_estuary_witnessed',
        text: '作证的邻居陪摩耶走到诊所，持棍人留在仓场，没有再敢追来。今天这顿饭里也有替她开口的人，阿蒂拉逐个给他们让座。'
      },
      {
        if: 'flag.p_estuary_escaped',
        text: '阿蒂拉撑住侧门，街坊趁乱把摩耶接进巷子，又回来接应你们。持棍人仍占着仓门，摩耶却已经在诊所处理过伤口，来到修理铺时能自己捧住饭碗。'
      },
      '泵水街的修理铺把门板搭成饭桌，救援工、水手和搬货人挤在一起吃热饭。侏儒机械匠尼姆在铺内给抽水泵换齿轮，摩耶坐在门口，用干净布重新包住手掌。',
      '阿蒂拉终于能坐下来，说起妹妹的赔偿是怎样从一次事故变成了没有尽头的劳役。事情还没有解决，今天的救援却让他多认识了几位肯作证的人。接下来你们仍要回外沙洲，帮受损商船清理留在水里的缆绳。',
      {
        speaker: '阿蒂拉',
        text: '先把饭吃完。我想救她，也得让愿意帮忙的人平安回来。'
      }
    ],
    choices: [
      {
        text: '吃饭休息，把受伤的手脚处理好',
        goto: 'p_estuary_06',
        effects: [
          'rest long'
        ],
        result: '热饭和休息让你恢复了力气。尼姆借出一把割绳刀，嘱咐你们回来时擦干。'
      },
      {
        text: '帮尼姆修泵，换一份外出补给',
        goto: 'p_estuary_06',
        effects: [
          'gold +8',
          'rep dockworkers +1'
        ],
        result: '你扶住泵架，让尼姆装回齿轮。他付了工钱，街口的人也终于能把积水抽走。'
      }
    ],
    shop: {
      name: '尼姆的修理铺',
      blurb: '除了修泵，也卖水手用得上的工具和药物。',
      stock: [
        'bandage',
        'healing_potion',
        'spear'
      ],
      buyback: 0.5
    }
  },
  p_estuary_06: {
    id: 'p_estuary_06',
    title: '拖索下的人',
    loc: '巨港城外 · 清障小艇',
    date: '1750年8月15日',
    text: [
      '清障小艇停在搁浅留下的残架旁。船已拖走，一段沉在水下的旧桅杆仍挂着拖索，正威胁后来进港的船。阿蒂拉下水找断口，你在艇上看着系在他腰间的安全绳。',
      '忽然一股回流转过沙洲，旧桅杆撞向小艇。绳索绷紧，水下的阿蒂拉没能立刻浮上来。旁边的工人把船钩递给你，想先卡住木架，你则看见可以直接切断的那根缆绳。'
    ],
    choices: [
      {
        text: '稳住木架，割断压住阿蒂拉的缆绳',
        check: {
          skill: 'athletics',
          dc: 12,
          party: true,
          alt: [
            'acrobatics'
          ]
        },
        ok: {
          text: '缆绳被切断，阿蒂拉顺着安全绳浮出水面。工人拖住他，残架也终于离开了航道。',
          goto: 'p_estuary_07',
          effects: [
            'world trade +1',
            'approval atila +1'
          ]
        },
        fail: {
          text: '你先被回流拉倒，只得放弃一截船具，把安全绳整个拽回艇上。阿蒂拉获救，你们都需要缓一口气。',
          goto: 'p_estuary_07',
          effects: [
            {
              if: 'hp > 3',
              then: [
                'hp -3'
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
        text: '让回流停住，把水下的人托到艇上',
        goto: 'p_estuary_07',
        tag: '神',
        if: 'is.god',
        effects: [
          'flag p_estuary_god_rescue',
          'world lives +3',
          'world trade +2'
        ],
        result: '工人用两根船钩仍顶不住残架，安全绳已经绷得发响。你按住水面，回流停在原处，阿蒂拉和水下的工具一起被托上小艇。他咳出水，先去确认旁人都还在。整段残架随你的手势移到沙洲高处，这条进港路从此不再受它威胁。'
      }
    ]
  },
  p_estuary_07: {
    id: 'p_estuary_07',
    title: '两种价钱',
    loc: '巨港城 · 引水院',
    date: '1750年8月17日',
    text: [
      '引水院靠着低矮的栈桥，工人把拖索和船钩挂起来晾干。公司商站派人来询问下次护航的价钱，共和国官员也想征用小艇巡查港外。两边都说自己的事更要紧，却不肯先说误工和受伤由谁负责。',
      {
        if: 'flag.p_estuary_god_rescue',
        text: '阿蒂拉把那根从水下托回来的安全绳挂在门边。来人看着干净的旧绳，终于没有把清障说成不值钱的杂活。'
      },
      {
        if: '!flag.p_estuary_god_rescue',
        text: '阿蒂拉的肩膀还疼着，仍把每根安全绳逐一检查。他请你帮忙谈条件，自己先教新人辨认磨损的绳芯。'
      },
      {
        speaker: '阿蒂拉',
        text: '我们可以出工，但船坏了、人伤了，总得有人认账。'
      }
    ],
    choices: [
      {
        text: '给两边同样的条件，明确受伤与误工责任',
        goto: 'p_estuary_08',
        effects: [
          'rep seafarers +1',
          'world liberty +1'
        ],
        result: '你们给出相同的价钱与保障，两边都不得不重新核算。工人知道自己下一次出海能要求什么。'
      },
      {
        text: '先接公司的护航，换取医疗和维修保证',
        goto: 'p_estuary_08',
        effects: [
          'rep company +1',
          'world trade +1'
        ],
        result: '公司接受先安排药品与维修，工人同意接下这趟工作。阿蒂拉保留拒绝额外征调的权利。'
      }
    ]
  },
  p_estuary_08: {
    id: 'p_estuary_08',
    title: '一条能走的路',
    loc: '巨港城 · 南码头',
    date: '1750年8月19日',
    text: [
      '长归号的修理开始动工，南码头多了来自不同船上的人。船医塞莉娜把救援时用完的药补了一箱，引水院把新排好的值班人送到岸边。阿蒂拉请你继续参与港外护航，愿意把熟悉的浅道教给更多同行。',
      '摩耶已经回到仓场，役债仍未解除，她托人送来几块补帆布，说以后能自由受雇时也想上一次远洋船。眼前这条水路已经连接了许多人的打算，你决定下一段时间把力气用在哪里。'
    ],
    choices: [
      {
        text: '参加共同护航，先让不同船上的人互相认识',
        goto: 'a1_01',
        effects: [
          'rep seafarers +1',
          'flag pilots_contact'
        ],
        result: '你陪阿蒂拉把引水院和各船的联络安排好，先从每个人做得了的事开始。'
      },
      {
        text: '留在码头组织工人，为今后的救援留人手',
        goto: 'a1_01',
        effects: [
          'rep dockworkers +1',
          'world lives +1'
        ],
        result: '你与工人约好救援时的轮班和报信方式，谁临时离开岗位，都有人接得上。'
      }
    ],
    first: [
      'level 2',
      'quest q_main stage 2'
    ]
  }
};
