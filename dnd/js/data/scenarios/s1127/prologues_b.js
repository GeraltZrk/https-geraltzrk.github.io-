// s1127 / prologues_b.js: scene data.
export const SCENES = {
  p_river_01: {
    id: 'p_river_01',
    title: '沿河传来的消息',
    loc: '烟州河港',
    date: '1127年末的消息到达后',
    text: [
      '船刚靠岸，码头上的人告诉你贾赫在天楼被刺。有人说终于可以不再运帝国军粮，也有人害怕下一支军队会把整座河港当成报复对象。',
      '你家的船载过士兵、工匠和寻亲的人，船舱里还有一对准备到巨港城成家的年轻夫妇。他们看见码头上开始按族属分开排队，便把订婚的布带藏进袖子。',
      '父亲留下的旧船桨靠在舷边，你必须先决定今天把谁送到哪一侧的岸上。'
    ],
    choices: [
      {
        text: '让所有乘客按原约定下船，不按族属分开',
        goto: 'p_river_02',
        effects: [
          'world trust +1',
          'rep cities -1'
        ],
        result: '夫妇一同踏上码头，盘问的人记住了你的船，却没有把他们拆开。'
      },
      {
        text: '查明两边码头的管辖，寻找共同下客处',
        check: {
          skill: 'survival',
          dc: 10,
          party: true,
          mods: [
            {
              if: 'party.zhulin',
              n: 1,
              why: '工头熟悉地形'
            },
            {
              if: "origin == 'river'",
              n: 1,
              why: '河道与缆索经验'
            }
          ]
        },
        ok: {
          text: '你找到仍由船工共同使用的旧埠，乘客能够在同一条路上离开。',
          effects: [
            'flag p_common_berth',
            'xp 15'
          ],
          goto: 'p_river_02'
        },
        fail: {
          text: '新岗哨堵住原路，你让乘客暂留船上，等潮退后从侧埠上岸。',
          effects: [
            'xp 5'
          ],
          goto: 'p_river_02'
        }
      }
    ],
    first: [
      'quest q_main start',
      'flag jaher_dead',
      'codex jaher',
      'codex highway'
    ],
    art: 'ev_anb_global_trade'
  },
  p_river_02: {
    id: 'p_river_02',
    title: '被剪断的绳',
    loc: '河港系船台',
    date: '1128年初',
    text: [
      '清晨有人剪断了停泊绳，一条载着精灵家属的小船漂向河心。码头上争吵的人先前只要求他们离开，现在却连船都不准安全驶走。',
      '船上老人不会游泳，撑篙的女孩又够不到河底。你的船还能追上去，但若无人看住货舱，岸上的人可能趁机取走积攒的货物。',
      '你把旧桨握在手里，听见女孩一声声喊岸上邻居的名字，他们中有人开始低下头。'
    ],
    choices: [
      {
        text: '让小舟逆流靠岸，把老人送回亲人身边',
        goto: 'p_river_03',
        effects: [
          'flag p_river_god',
          'flag p_boat_saved',
          'world livelihood +3'
        ],
        result: '小舟已经转向深水，女孩的篙落在河里。你让河水托住船底，把整条船送回旧埠。剪绳的人刚要跑，断开的绳索已落在他脚前，老人踏上岸，直接认出了这个从前一起喝茶的邻居。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '划船追上失控的小舟',
        check: {
          skill: 'athletics',
          dc: 11,
          party: true,
          mods: [
            {
              if: 'party.zhulin',
              n: 1,
              why: '工头熟悉地形'
            },
            {
              if: "origin == 'river'",
              n: 1,
              why: '河道与缆索经验'
            }
          ]
        },
        ok: {
          text: '你从侧面靠住小舟，女孩抓紧你的船沿，两船平稳回到旧埠。',
          effects: [
            'flag p_boat_saved',
            'world livelihood +1',
            'xp 15'
          ],
          goto: 'p_river_03'
        },
        fail: {
          text: '逆流拖住船头，老船工抛来长索，众人一起把两条船拉回岸。',
          effects: [
            'xp 5'
          ],
          goto: 'p_river_03'
        }
      },
      {
        text: '打开货舱换取帮手，先救回小舟',
        goto: 'p_river_03',
        cost: { gold: 10 },
        effects: [
          'flag p_boat_saved'
        ],
        result: '几名搬运者放下货箱跟你上船，小舟被拉回，货物被取走一部分。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  p_river_03: {
    id: 'p_river_03',
    title: '军粮换谁的饭',
    loc: '河港粮仓',
    date: '1128年初',
    text: [
      '粮仓里存着准备运给帝国的谷物，地方领袖要求全部扣下，退伍兵又说欠饷多年，粮本来就该分给他们。仓外的居民不属于任何一方，已经排队等了半天。',
      '商人何澄愿意出钱买下整仓粮，条件是由他的船独占今后一年的运输。这样今天就能分饭，明天所有人又得找同一个人借路。',
      '你没有足够钱买下仓库，但你能争取先把储粮分开，不让眼前的饥饿替未来作完全部决定。'
    ],
    choices: [
      {
        text: '先核定居民口粮，再谈军饷与航运',
        check: {
          skill: 'investigation',
          dc: 11,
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
          text: '你与仓工分出最低生活粮，商人和退伍兵同意先开这一道仓门。',
          effects: [
            'world livelihood +1',
            'xp 15'
          ],
          goto: 'p_river_04'
        },
        fail: {
          text: '旧袋混在一起，你让双方各派人守秤，先按户发放今天的粮。',
          effects: [
            'xp 5'
          ],
          goto: 'p_river_04'
        }
      },
      {
        text: '拒绝独占航运，以自家船免费运首批口粮',
        goto: 'p_river_04',
        effects: [
          'rep guilds -1',
          'rep commons +1'
        ],
        result: '何澄收回部分出价，居民仍领到粮，你得自己承担这一趟船工报酬。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  p_river_04: {
    id: 'p_river_04',
    title: '桥边的旗',
    loc: '河港上游桥',
    date: '1128年初',
    text: [
      '桥边换了一面新旗，守桥人声称皇帝已死，旧通行许可全部作废。他们要求卸下粮袋，还要留一名船工担保下一次来船也肯交钱。',
      '船工的母亲就在船尾，她听见担保二字，立即抓住儿子的袖口。守桥人中有曾与你共同修桥的人，他避开你的目光，把弩指向水面。',
      '你知道桥需要维护，也知道拿人的家属作筹码和修桥不是同一件事。'
    ],
    choices: [
      {
        text: '突破扣人关卡，让船工与家人同行',
        combat: {
          title: '上游桥关卡',
          intro: '对方拔出了兵器，你们必须保住身后的通路。',
          enemies: [
            {
              id: 'thug',
              n: 2
            }
          ],
          specials: [
            {
              id: 'terrain',
              name: '掀起岸边缆索阻住追兵',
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
              'unflag retreat_p_river_04'
            ],
            goto: 'p_river_05'
          },
          lose: {
            effects: [
              'hp 1',
              'world livelihood -1',
              'flag retreat_p_river_04'
            ],
            goto: 'p_river_05'
          },
          fled: {
            effects: [
              'world coercion +1',
              'flag retreat_p_river_04'
            ],
            goto: 'p_river_05'
          }
        }
      },
      {
        text: '请修桥者公开说明收费与扣人的依据',
        check: {
          skill: 'persuasion',
          dc: 11,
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
          text: '旧工友要求同伴放人，双方约定之后公开核算维护费用，粮船得以通行。',
          effects: [
            'world coercion -1',
            'xp 15',
            'unflag retreat_p_river_04'
          ],
          goto: 'p_river_05'
        },
        fail: {
          text: '他不敢反对持弩者，你改走缓流支道，花去额外的船期。',
          effects: [
            'xp 5',
            'unflag retreat_p_river_04'
          ],
          goto: 'p_river_05'
        }
      }
    ],
    art: 'ev_anb_global_trade'
  },
  p_river_05: {
    id: 'p_river_05',
    title: '一条河的两头',
    loc: '上游避风埠',
    date: '1128年',
    text: [
      {
        if: 'flag.retreat_p_river_04',
        text: '老船工解开侧缆，带船与被威胁的船工转入支道，关卡收走了留在岸边的部分货物。'
      },
      '避风埠里停着来自敌对城市的船，船主在争谁先泄露了航路。天楼与北渡港的战争已经让货物停在岸边，大家都说自己是受害者，却准备先截住另一边的渔船。',
      '一个老船工把两边都用过的修船钉倒在桌上，问这些钉子究竟属于哪个城。他想继续做生意，也愿意承担共同护航，但没人愿意先把武器放回船舱。',
      '你要说服他们共同维持一段水路，而不是要求他们立即忘记城里的死人。'
    ],
    choices: [
      {
        text: '从救援落水者开始约定共同责任',
        check: {
          skill: 'persuasion',
          dc: 12,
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
          text: '船主同意无论来船悬哪面旗，都先救落水者，再由码头核对货物。',
          effects: [
            'world compact +1',
            'xp 15'
          ],
          goto: 'p_river_06'
        },
        fail: {
          text: '他们仍争不下，你先与愿意合作的两条船约定应答信号。',
          effects: [
            'xp 5'
          ],
          goto: 'p_river_06'
        }
      },
      {
        text: '提供自家船作共同巡河的第一条船',
        goto: 'p_river_06',
        effects: [
          'rep guilds +1',
          'world livelihood -1'
        ],
        result: '船主接受了你的风险，余下货运因此少了一趟，你们却有了第一段共同巡查的水路。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  p_river_06: {
    id: 'p_river_06',
    title: '留在水边的人',
    loc: '沿河住户村',
    date: '1128年',
    text: [
      '住户村里有随旧军留下的精灵，也有雇他们修船的本地人。巡逻者要求精灵全都去新皇的驻地，理由是帝国应该把自己的人带走。',
      '一位精灵木匠已经在这里住了很久，妻子的坟在堤上，孩子也在村里。他不知道该怎样证明住处，便把刚给邻人修好的门扇抬到院中。',
      '村长愿意留下他，却担心下一次战争时被说成藏匿帝国兵。你可以帮助建立共同守护的责任，也可以带走愿意离开的人。'
    ],
    choices: [
      {
        text: '让邻人说明木匠实际承担的工作与责任',
        check: {
          skill: 'insight',
          dc: 11,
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
          text: '村长得到共同担保，允许木匠继续居住，同时要求所有人遵守同样的守村约定。',
          effects: [
            'flag p_settlers_known',
            'world trust +1',
            'xp 15'
          ],
          goto: 'p_river_07'
        },
        fail: {
          text: '邻人说不齐往事，你先争取不立即逐人的期限，等亲属回来补充说明。',
          effects: [
            'xp 5'
          ],
          goto: 'p_river_07'
        }
      },
      {
        text: '收留害怕的人上船，保留他们自行下船的权利',
        goto: 'p_river_07',
        effects: [
          'world livelihood +1',
          'rep cities -1'
        ],
        result: '愿意走的人带着工具上船，木匠选择留下，你没有代他答应离开。'
      }
    ],
    art: 'ev_anb_global_trade',
    first: [
      'codex sunelves'
    ]
  },
  p_river_07: {
    id: 'p_river_07',
    title: '新皇的使者',
    loc: '南下河道',
    date: '1128年',
    text: [
      '贾埃雷尔的使者在下一处河埠等船。他想知道地方为什么不断拦截补给，何澄立刻递出一份请求，建议由行会统一管理全部船只。',
      '使者听完你的经历，发现问题不只是船不够，还有守桥者、欠饷兵和家属各自需要一份能被兑现的答复。他请你到巨港城参加会谈，把沿河发生的事直接讲出来。',
      '同行的夫妇问是否必须随你去见皇帝，你告诉他们到达约定的住处以后，可以自己下船生活。'
    ],
    choices: [
      {
        text: '接受会谈邀请，保留乘客自由下船的安排',
        goto: 'p_river_08',
        effects: [
          'rep court +1',
          'world trust +1'
        ],
        result: '使者让出船舱给乘客休息，自己坐在甲板上听船工讲各处关卡。'
      },
      {
        text: '要求使者先公布不扣留船工家属的命令',
        check: {
          skill: 'persuasion',
          dc: 12,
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
          text: '命令送往附近军站，至少帝国所属的岗哨不再公开索取人质。',
          effects: [
            'world coercion -1',
            'xp 15'
          ],
          goto: 'p_river_08'
        },
        fail: {
          text: '使者不能立即约束地方岗哨，答应将这项问题排进新皇的会谈。',
          effects: [
            'xp 5'
          ],
          goto: 'p_river_08'
        }
      }
    ],
    art: 'ev_anb_global_trade'
  },
  p_river_08: {
    id: 'p_river_08',
    title: '船靠巨港',
    loc: '巨港城河埠',
    date: '1128年',
    text: [
      '船靠巨港时，最初同行的夫妇找到愿意接他们的亲属，你也替河村的木匠办齐了他托买的一批工具，打算带回去。你一路做的决定已经让一些人的去处不再相同，不能在进了朝廷以后把他们统称成一批流民。',
      '河埠工人来帮忙卸货，告诉你城里的会厅正在等各方代表。何澄仍然想争取自己的航运方案，却同意让船工先推一位能说话的人。',
      '你将旧桨留在船上，带着真实见过的河道问题走上石阶。'
    ],
    choices: [
      {
        text: '前往会厅，让船工的条件进入谈判',
        goto: 'a1_01',
        effects: [
          'world compact +1'
        ],
        result: '你找到留给河港的座位，先说明自己无法替每名船主决定去留。'
      }
    ],
    first: [
      'level 2',
      'quest q_main stage 2'
    ],
    art: 'ev_anb_global_trade'
  }
};
