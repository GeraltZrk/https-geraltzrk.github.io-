// s1127 / finale.js: scene data.
export const SCENES = {
  f_01: {
    id: 'f_01',
    title: '换了旗的会厅',
    loc: '巨港城地方会厅',
    date: '1140年',
    text: [
      '会厅门前已经换上地方自己的旗，屋里的人却仍在争论谁有资格占据原来皇帝的位置。苏缇希望尽快确定执政者，何澄要求道路合同得到延续，居民代表则带来还有住户被夺屋的消息。',
      '贾埃雷尔已经遇刺，军团大部离开东洲，这些事实构成你来到这里的道路。过去救下的人与已经执行的权利也仍然真实，不会因旗换了颜色就失效。',
      '你可以完成地方交接，或者以神的力量亲自把整个争权与报复的结构截住。若选择后者，复生将发生在今日，所有人会记得那次死亡与之后曾经做过的选择。'
    ],
    choices: [
      {
        text: '独自终止谋杀与夺权，保障所有居民的选择',
        goto: 'gd_01',
        effects: [
          'unflag gd_from_a1',
          'unflag gd_from_a2',
          'unflag gd_from_a3',
          'unflag gd_from_f',
          'flag gd_from_f'
        ],
        result: '你交接身边事务，独自走向武装与命令聚集的地方，决定亲手结束这场危机。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '先听居民的诉求，约束即将掌权的人',
        goto: 'f_02',
        effects: [
          'world compact +1'
        ],
        result: '你把被夺屋住户安排在第一项议题，要求执政者先回答眼前发生的事。'
      }
    ],
    first: [
      'quest q_main stage 6'
    ],
    chapter: '终章 · 余下的日子',
    art: 'ev_anb_global_trade'
  },
  f_02: {
    id: 'f_02',
    title: '新卫队的旧办法',
    loc: '巨港城住户街',
    date: '1140年',
    text: [
      '新成立的地方卫队正在清理一条住户街，说空出的房屋要安置支持新政权的人。被赶出的家庭中既有精灵，也有反对苏缇的本地人，新的名义没有使旧办法变得温和。',
      '卫队长告诉你，地方终于能够自己决定，不需要再向帝国解释。居民却问，如果他们没有参与这个决定，地方二字究竟包括谁。',
      '你已经有能力带人挡住门口。无论最后是否留在这里，今天这场胜利都应真实地保住被赶的人，而不只换来一句以后注意。'
    ],
    choices: [
      {
        text: '将逐户武装移出整条街，归还所有被夺住处',
        goto: 'f_03',
        effects: [
          'flag f_god_homes',
          'flag homes_kept',
          'world livelihood +3',
          'world coercion -3',
          'unflag retreat_f_02'
        ],
        result: '卫队正要撞开最后一道院门，住户抱着孩子退向灶间。你挥手把持械逐户者送到街外，他们拿走的钥匙全部回到主人手中。整条街的人重新进屋，卫队长面对自己锁在街外的武器，答应接受公开问询。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '击退擅自逐人的卫队，保住住户街',
        combat: {
          title: '新卫队越权',
          intro: '两名卫队队员提着刀，正要撞开住户街上最后一道院门，把人赶出去腾房。你要击退他们，保住被赶的住户。',
          enemies: [
            {
              id: 's1127_private_guard',
              n: 2
            }
          ],
          specials: [
            {
              id: 'terrain',
              name: '拉起院门木闩分开逐户者',
              desc: '借眼前地形打乱敌人，成功使敌人倒地一回合，失败受到一点擦伤。',
              check: {
                skill: 'athletics',
                dc: 12
              },
              success: {
                text: '你利用遮挡切进对手侧面，逼他们退出原来的位置。',
                applyAll: {
                  cond: 'prone',
                  turns: 1
                }
              },
              fail: {
                text: '对方抢先封住空隙，你退回同伴身边。',
                selfDmg: '1d2'
              }
            }
          ],
          win: {
            effects: [
              'xp 100',
              'flag homes_kept',
              'world coercion -1',
              'unflag retreat_f_02'
            ],
            goto: 'f_03'
          },
          lose: {
            effects: [
              'hp 1',
              'world livelihood -1',
              'flag homes_kept',
              'flag retreat_f_02'
            ],
            goto: 'f_03'
          },
          fled: {
            effects: [
              'world coercion +1',
              'flag homes_kept',
              'flag retreat_f_02'
            ],
            goto: 'f_03'
          }
        }
      },
      {
        text: '当众要求卫队接受居民会谈的管辖',
        check: {
          skill: 'intimidation',
          dc: 16,
          party: true,
          mods: [
            {
              if: 'party.seran',
              n: 1,
              why: '军官公开作证'
            },
            {
              if: 'flag.city_watch',
              n: 1,
              why: '城军共同守约'
            }
          ]
        },
        ok: {
          text: '卫队放下夺来的钥匙，住户回到屋里，地方领袖必须回答越权的责任。',
          effects: [
            'flag homes_kept',
            'world trust +1',
            'xp 15',
            'unflag retreat_f_02'
          ],
          goto: 'f_03'
        },
        fail: {
          text: '卫队长拒绝解释，你先带居民占住公共会厅，迫使清理行动停止。',
          effects: [
            'flag homes_kept',
            'flag retreat_f_02',
            'xp 5'
          ],
          goto: 'f_03'
        }
      }
    ],
    art: 'ev_anb_global_trade'
  },
  f_03: {
    id: 'f_03',
    title: '远方又一次空位',
    loc: '巨港城来使院',
    date: '1140年·消息到达后',
    text: [
      {
        if: 'flag.retreat_f_02',
        text: '居民共同占住会厅，地方领袖不得不叫停逐户，已夺钥匙被交还。你们没有赢下街战，却保住住户回家的结果。'
      },
      '盖邦来的商人带来勒芒卡去世的消息。白洪幸没有明确合法继承人，各地又开始争夺谁有权接过从前共同君主的位置。消息走了很久才到巨港城，细节仍有许多待核之处。',
      '有人用这件事劝大家赶紧选一个强人，有人说它证明所有王朝都不值得信任。你记得1128称帝的消息传来时，自己也曾听过这些相似的争论，如今更知道结论不能替人安排粮仓与守卫。',
      '你需要从这则消息里辨清风险，继续完成眼前能够被负责者承担的制度，而不是再等一位不会死去的君主。',
      {
        if: 'flag.homes_kept',
        text: '住户已回到被夺的屋里，会厅听见的是他们亲自带来的要求。'
      },
      {
        if: 'flag.news_checked',
        text: '你曾在勒芒卡称帝的消息初到时核过来源，如今仍按同样办法区分死讯与尚未证实的传闻。'
      }
    ],
    choices: [
      {
        text: '区分确认死讯与尚未核实的争权传闻',
        check: {
          skill: 'history',
          dc: 15,
          party: true,
          mods: [
            {
              if: 'party.vani',
              n: 1,
              why: '法学者核对依据'
            },
            {
              if: "origin == 'court'",
              n: 1,
              why: '长期调解经验'
            }
          ]
        },
        ok: {
          text: '会厅没有据传闻立即派兵，先加强通商与难民接应的准备。',
          effects: [
            'flag honsai_news',
            'world compact +1',
            'xp 15'
          ],
          goto: 'f_04'
        },
        fail: {
          text: '来使说法不一，你明确保留未知，只处理已经出现的道路中断。',
          effects: [
            'xp 5'
          ],
          goto: 'f_04'
        }
      },
      {
        text: '安排接应受争权影响的商旅与家属',
        goto: 'f_04',
        effects: [
          'world livelihood +1',
          'rep guilds +1'
        ],
        result: '客舍与码头预留了位置，不同旗号下来的平民都能先找到落脚处。'
      }
    ],
    first: [
      'codex honsai1140'
    ],
    art: 'ev_anb_global_trade'
  },
  f_04: {
    id: 'f_04',
    title: '权力要交给谁',
    loc: '巨港城地方会厅',
    date: '1140年',
    text: [
      '地方会厅终于开始分配实际职责：谁管粮仓，谁任命守卫，谁有权听取被当权者伤害的人。苏缇愿意接受一部分监督，却希望紧急时期能绕过会谈直接行动。',
      '你问她紧急状态由谁宣布、何时结束。她先说不能事事拖延，随后看见那些刚从住户街回来的人，明白他们已经受过这种便利的代价。',
      '你可以支持一项能够撤换执政者的安排，也可以保留更集中的指挥，以便迅速完成重建。结果将在你离开之后继续影响这里。'
    ],
    choices: [
      {
        text: '支持公开任命与撤换，让紧急权力有到期复议',
        goto: 'f_05',
        effects: [
          'flag council_limits',
          'world compact +2',
          'rep cities -1'
        ],
        result: '会厅确定复议日期与临时接替者，执政者不能独自宣布自己的权力永远需要延续。'
      },
      {
        text: '支持限期集中指挥，要求公开全部调粮用途',
        goto: 'f_05',
        effects: [
          'world livelihood +1',
          'world coercion +1',
          'rep cities +1'
        ],
        result: '重建调度加快，粮食去向能够公开查问，居民仍须继续争取对执政者的更多约束。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  f_05: {
    id: 'f_05',
    title: '旧承诺的最后一程',
    loc: '巨港城南桥与客舍',
    date: '1140年',
    text: [
      '你沿南桥回到最早接待住户的客舍，几位老人仍认得你当年问过的事。桥已经修过几次，工人的孩子开始学手艺，新来的人并不知道这条路曾为何差点断掉。',
      '如果曾经明确过补偿与居留，今天便能找到接手的人，如果当时只靠个人劝说，仍有家属来请你再走一趟。你不必假装所有问题都已结束，却可以把尚欠的责任交给确实愿意继续的人。',
      '临走前，掌勺老人把门钥匙放到桌上，请下一位值守者来接，而不再等一个高位名字。',
      {
        if: 'flag.deputy_caught',
        text: '粮营副官仍须按次接受听诉。他退回的私藏已用来补足被扣口粮，农妇今天带来最后一张收到粮袋的回执，请你看一眼便收回自己的篮子。'
      },
      {
        if: 'flag.deputy_fled && !flag.deputy_caught',
        text: '沿河村人这一年一直替你留意粮营副官。今日渔户认出他借新名字住在东渡口，想投靠另一支卫队。你可以赶去拘回他，也可以请会厅当众撤销他的军职与征发权，让各村拒绝他再持军令索粮。'
      },
      {
        if: 'flag.promises_kept',
        text: '原有承诺已有实际接手者，居民能够继续办理未完的补偿。'
      },
      {
        if: 'flag.highway_kept',
        text: '西路桥仍然通行，最后一批回访物资及时运到。'
      },
      {
        if: 'flag.grain_returned',
        text: '近郊人家已领回冬粮，下一季种地不必再从欠下的口粮开始。'
      },
      {
        if: 'flag.a3_god_granary',
        text: '当时由你保住的粮仓始终完整运作，住户没有在后来被重新写成未曾领到那批粮。'
      }
    ],
    choices: [
      {
        text: '循渔户的报信赶到渡口，拘回逃走的副官',
        if: 'flag.deputy_fled && !flag.deputy_caught',
        goto: 'f_06',
        effects: [
          'flag deputy_caught',
          'unflag deputy_barred',
          'world livelihood -1',
          'world trust +1'
        ],
        result: '你把最后一批回访物资留下供追索者使用，带守卫绕到渡船落脚处。副官还想借新名字蒙混，你叫来认出他的渔户，亲手解下他藏在衣内的军职徽记。他被押回会厅，粮营家属终于可以当面问他为何扣人。'
      },
      {
        text: '将尚未完成的帮助交给具体接手者',
        check: {
          skill: 'investigation',
          dc: 14,
          party: true,
          mods: [
            {
              if: 'party.vani',
              n: 1,
              why: '法学者核对依据'
            },
            {
              if: "origin == 'court'",
              n: 1,
              why: '长期调解经验'
            }
          ]
        },
        ok: {
          text: [
            '每件未完事务都有愿意承担的人，居民知道下次该去哪一扇门。',
            { if: 'flag.deputy_barred', text: '会厅听取粮营家属与退伍士兵的指认，公开撤销逃亡副官的军职与征发权。各村派人带回这个决定，他将投靠的卫队也答应不收留他。' }
          ],
          effects: [
            'flag handover_done',
            'world compact +1',
            'xp 15',
            { if: 'flag.deputy_fled && !flag.deputy_caught', then: ['flag deputy_barred'] }
          ],
          goto: 'f_06'
        },
        fail: {
          text: [
            '部分事项暂时无人能办，你先留下能持续联系的渠道，不把欠下的事写成已完成。',
            { if: 'flag.deputy_barred', text: '粮营一事有家属与退伍士兵当场指认，会厅先撤销了逃亡副官的军职与征发权。你让渡口与村庄各派人听完决定，他不能再凭旧职索粮或投靠卫队。' }
          ],
          effects: [
            'xp 5',
            { if: 'flag.deputy_fled && !flag.deputy_caught', then: ['flag deputy_barred'] }
          ],
          goto: 'f_06'
        }
      },
      {
        text: '用最后一段时间回访最需要帮助的家庭',
        goto: 'f_06',
        effects: [
          'world livelihood +1',
          'rep commons +1',
          { if: 'flag.deputy_fled && !flag.deputy_caught', then: ['flag deputy_barred'] }
        ],
        result: [
          '家属得到实际补给与同行者的答复，告别没有代替最后该做的事。',
          { if: 'flag.deputy_barred', text: '你陪粮营家属到会厅指认扣押与征粮。会厅公开撤销了逃亡副官的军职与征发权，来领补给的各村代表带回决定，他将投靠的卫队也不再收留他。' }
        ]
      }
    ],
    art: 'ev_anb_global_trade'
  },
  f_06: {
    id: 'f_06',
    title: '留下与离开',
    loc: '巨港城河埠',
    date: '1140年',
    text: [
      '河埠上有向西的车，也有准备下游行驶的船。同行者开始说各自想去的地方，有人愿意留下守住一条街，有人想回到多年未见的亲人身边。',
      '你们曾经一起面对军队与宫门，现在需要承认共同经历不会自动给任何人决定他人余生的资格。已经离队的伙伴不会突然回到这场告别，他们当时选择留下照看的事仍在那里。',
      '你可以提出以后互相帮助的办法，也可以先认真听完每个人的安排，让一句保重包含真正能联系到的去处。',
      {
        if: 'party.seran',
        text: '瑟兰说起今后想教新兵先问命令将伤害谁，他愿继续承担自己的旧事。'
      },
      {
        if: 'party.vani',
        text: '瓦妮准备把听诉办法带到更多地方，让当事人先说自己的意愿。'
      },
      {
        if: 'party.zhulin',
        text: '朱林希望回到工区，看着新的学徒学会修桥，也学会拒绝拿邻人换安静。'
      },
      {
        if: 'party.maira',
        text: '迈拉说两封家书都还要继续写，去留已经能够由她与亲人自己商量。'
      }
    ],
    choices: [
      {
        text: '听完伙伴的选择，约定能够兑现的互助',
        goto: 'f_07',
        effects: [
          'world trust +1'
        ],
        result: '留下的人得到联络处，离开的人带着可求助的名字，没人被要求为了告别而改变已经作出的决定。'
      },
      {
        text: '邀请愿意同行者一起走下一程',
        goto: 'f_07',
        effects: [
          'rep guilds +1'
        ],
        result: '愿意同行的人准备行李，其余人也能得到船车的安排，不需为留下找借口。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  f_07: {
    id: 'f_07',
    title: '西方的邀请',
    loc: '巨港城西行驿站',
    date: '1140年',
    text: [
      '西方使者送来一份明确的任职邀请，杰西丝统治下的凤凰政权仍在巩固，有地方可以容纳熟悉东洲与军队的人。她如今二十岁，已经是实际的统治者，与十三年前人们口中那个七岁孩子不同。',
      '使者承认东部已经不再接受原来的指挥，愿意西行的人将进入一个仍有力量、也仍可能再次扩张的世界。你也可以留下维护共居、经营道路，或在地方会厅承担职务。',
      '几种道路都要面对新的困难，但都建立在你已经做成的选择之上，不能把其中任何一种写成逃避了全部责任。'
    ],
    choices: [
      {
        text: '明确任职条件，保留拒绝强迫家属迁移的权利',
        check: {
          skill: 'persuasion',
          dc: 15,
          party: true,
          mods: [
            {
              if: 'party.maira',
              n: 1,
              why: '传令者澄清话语'
            },
            {
              if: 'rep.commons >= 2',
              n: 1,
              why: '居民愿意相助'
            }
          ]
        },
        ok: {
          text: '使者接受将家属安置与个人服役分开，西行成为能够具体判断的选择。',
          effects: [
            'flag west_terms',
            'rep west +1',
            'xp 15'
          ],
          goto: 'f_08'
        },
        fail: {
          text: '使者暂不肯承诺所有条款，你把未获答复的部分保留，决定时不再只看头衔。',
          effects: [
            'xp 5'
          ],
          goto: 'f_08'
        }
      },
      {
        text: '感谢邀请，将最终决定留给自己与同行者',
        goto: 'f_08',
        effects: [
          'world trust +1'
        ],
        result: '使者没有得到立即答应，你也没有替伙伴收下他们不愿接受的生活。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  f_08: {
    id: 'f_08',
    title: '余下的日子',
    loc: '巨港城河港广场',
    date: '1140年',
    text: [
      '广场上的人已经开始各自的工作，修屋者拿着木料经过，船工按自己的安排收货，地方守卫向居民询问昨夜是否安全。贾埃雷尔未能活过1137，帝国东部的统一权威也没有恢复，这些是你走到这里承受的历史。',
      '你仍保护过真实的住处与人，使一些命令被撤回，一些权力必须解释自己为何存在。现在你要决定将这种经验放在哪里，让之后的日子有一个能够继续承担的方向。',
      '回家的路并非只有一条，掌权的责任也不只在皇帝的椅子上。你望向河、路与会厅，作出自己的选择。'
    ],
    choices: [
      {
        text: '留在巨港城，守护共同生活的住户',
        goto: 'end_home',
        effects: [
          'flag ending_home'
        ],
        result: '你向客舍与街区说明自己会留下，准备把这些年来的互助做成日常。'
      },
      {
        text: '沿黄金大道与河网，经营共同维护的道路',
        goto: 'end_road',
        effects: [
          'flag ending_road'
        ],
        result: '你加入各地路务联络，带上工具与熟悉不同地方的人，继续向下一座桥走。'
      },
      {
        text: '前往西方任职，把东洲的教训带入新朝',
        goto: 'end_west',
        effects: [
          'flag ending_west'
        ],
        result: '你接受西方的任职，把家属与退伍的条件带进去，带愿意同行的人走向西方。'
      },
      {
        text: '留任地方会厅，接受居民对掌权者的监督',
        goto: 'end_council',
        effects: [
          'flag ending_council'
        ],
        result: '你接下公开的职责，也接受今后有人像当年的你一样走来追问。'
      }
    ],
    first: [
      'quest q_main done'
    ],
    art: 'ev_anb_global_trade'
  },
  end_home: {
    id: 'end_home',
    title: '留下的人',
    loc: '巨港城住户街',
    date: '1140年以后',
    text: [
      '你留在巨港城，将最早的共同客舍扩成能接待失去住处者的地方。精灵木匠与本地工人一起修门，来者说明自己需要什么，不必先把整个家族的历史交出来受审。',
      '帝国东部已经散开，地方权力仍会提出新的要求。你与居民共同保留听诉、值守与接应，知道一扇能开门的屋要靠很多人轮流承担，不能只靠你的名声。',
      '清晨有人来问旧邻居是否还住在这里，你带他沿着修好的街道过去，敲门以前先说明自己是谁。'
    ],
    first: [
      'flag canon_done'
    ],
    ending: 'home',
    art: 'ev_anb_global_trade'
  },
  end_road: {
    id: 'end_road',
    title: '道路无冠',
    loc: '黄金大道与沿河驿站',
    date: '1140年以后',
    text: [
      '你沿黄金大道与相连河网继续工作，把修桥、救援与护路拆成各地能够承担的责任。沿途仍有新的国号，货物也仍会被征税，但永久独占整条路的要求不再容易被当成唯一办法。',
      '车夫与船工知道怎样联系下一处可信的人，失去军籍的士兵能够在维护与护卫中重新谋生。你们没有恢复旧帝国全部威势，却让许多人不必因它崩塌便失去自己的生计。',
      '下一段桥面要换木板，工人招手叫你来搭把手，你放下行李，与他们一同抬起梁木。'
    ],
    first: [
      'flag canon_done'
    ],
    ending: 'road',
    art: 'ev_anb_global_trade'
  },
  end_west: {
    id: 'end_west',
    title: '西行的承诺',
    loc: '布勒瓦尔西行道路',
    date: '1140年以后',
    text: [
      '你带着愿意同行的人前往西方，进入杰西丝统治下仍有力量的凤凰政权。新职位给你工具与资源，也让你必须面对自己参与的命令将走进谁的家门。',
      '东洲的十年没有被整理成只赞颂帝国的故事，你说明贾埃雷尔愿意接纳的努力，也说明私人武装与无法约束的权力怎样毁掉它。家属安置与退伍安排成为你任内不能轻易省掉的一部分。',
      {
        if: 'flag.west_terms',
        text: '使者当年答应的家属安置与不强迫再服役，已经写进你的任命文书，你不必靠记忆替自己作证。'
      },
      '第一份要求加快征用的公文送来时，你先叫来实际执行的人，请他把将要经过的村庄讲清楚。'
    ],
    first: [
      'flag canon_done'
    ],
    ending: 'west',
    art: 'ev_anb_global_trade'
  },
  end_council: {
    id: 'end_council',
    title: '一城之责',
    loc: '巨港城地方会厅',
    date: '1140年以后',
    text: [
      '你接下地方会厅的职务，开始处理那些过去能够向别人提出、如今必须由自己回答的问题。粮仓、修桥与守卫都有人等着决定，你不能再只以旁观者的清醒要求所有人同时满意。',
      '居民保留追问与替换负责人的办法，议事时也会有人指出你的判断有误。你让这种不舒服留在屋里，因为自己见过一个权力只肯听颂词时，门外会发生什么。',
      {
        if: 'flag.council_limits',
        text: '会厅早已定下复议的日期，有人第一次提出要你交出权力时，你把那份日程摆在桌上，没有替自己多争一天。'
      },
      '一名年轻工匠带着受伤的同伴来问补偿，守门人让他们直接进来，你放下手里的事，先听清事故在哪里发生。'
    ],
    first: [
      'flag canon_done'
    ],
    ending: 'council',
    art: 'ev_anb_global_trade'
  }
};
