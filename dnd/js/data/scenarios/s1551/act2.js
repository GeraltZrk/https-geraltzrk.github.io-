// s1551 / act2.js: scene data.
export const SCENES = {
  a2_01: {
    id: 'a2_01',
    title: '山口封住了',
    loc: '山剌山口南侧',
    date: '1559年春',
    text: [
      '山剌山口的石道被两军堵住，罗阇守军占据高处，贾达尔的骑兵在下方反复试探。你们的药车停在战线外，随风传来的号角比任何通行凭据都管用。',
      '山上有人垂下伤员篮，山下也有折了腿的骑手等候搬走。双方都担心你先救另一边，随后把对方阵地的样子告诉敌人。',
      '阿米娜把白布挂上车辕，布不代表哪一支军队，只表示车里有人需要躺着离开。你要让两边至少在这段路上认出它。'
    ],
    choices: [
      {
        text: '向两边说明固定的救伤路线',
        check: {
          skill: 'persuasion',
          dc: 13,
          party: true,
          mods: [
            {
              if: 'rep.commons >= 2',
              n: 1,
              why: '受助者愿意作证'
            },
            {
              if: 'flag.well_witness',
              n: 1,
              why: '保留下来的证人'
            }
          ]
        },
        ok: {
          text: '守卫分别答应在运伤时停射一小段路，你让车夫当着他们的面试走。',
          effects: [
            'world accord +1'
          ],
          goto: 'a2_02'
        },
        fail: {
          text: '双方只肯暂缓片刻，你带着担架趁空隙把眼前的伤员接走。',
          effects: [],
          goto: 'a2_02'
        }
      },
      {
        text: '先接下离车最近的伤员',
        goto: 'a2_02',
        effects: [
          'world shelter +1',
          'rep commons +1'
        ],
        result: '你们不问衣袍颜色，先抬走已经失血的人，守卫看见车里没有藏兵器。'
      }
    ],
    first: [
      'codex shenral',
      'quest q_pass start'
    ],
    chapter: '第二幕 · 退回来的军令'
  },
  a2_02: {
    id: 'a2_02',
    title: '退役军官',
    loc: '山口救护棚',
    date: '1559年春',
    text: [
      '虎人军官毗罗阇扶着一名年轻士兵走进救护棚，自己手臂也在流血。他已经退役，这次回来只为找出军籍里失去消息的旧部，却发现他们被分给了不同的贵族。',
      '他看见军团伤兵与罗阇士兵共用水桶，先绷紧了脸，随后解下自己的水囊放到桶旁。他愿意随你走，条件是不能为了换一张通行纸就把士兵留在山上。',
      '毗罗阇仍尊重自己的国王，也清楚有些命令会让国王永远听不到真实的伤亡。他说这些话时没有压低声音。'
    ],
    choices: [
      {
        text: '请毗罗阇加入，一起接回他的旧部',
        goto: 'a2_03',
        effects: [
          'companion +viraj',
          'quest q_viraj start'
        ],
        result: '他把旧军徽放回衣领内侧，开始替车夫分辨山上各处信号。',
        if: '!flag.viraj_left && !party.viraj'
      },
      {
        text: '请他留守救护棚，保护伤员交接',
        goto: 'a2_03',
        effects: [
          'world shelter +1'
        ],
        result: '他接过棚外守卫的职责，把自己知道的山路交给你。'
      }
    ],
    first: [
      'codex hemantsen'
    ]
  },
  a2_03: {
    id: 'a2_03',
    title: '石壁上的绞盘',
    loc: '山口东壁',
    date: '1559年春',
    text: [
      '守军用绞盘把伤员从石壁上放下来，轮轴卡死后，一只篮子停在半空。篮中士兵已经昏迷，拉绳的人不敢松手，又没有谁能在箭下爬到轴旁。',
      '你从岩缝能看见绞盘底座，缠进去的是一段被血浸透的绑带。若强拉会让支架折断，若换绳又得有人靠近那块露在射程里的平石。',
      '山下的骑手暂时停止放箭，但这种停顿未必能持续。每个举着绳子的人都看着你的手势。',
      {
        speaker: '毗罗阇',
        text: '那是我教过的兵。请再稳住片刻，我来拉最后这一段。',
        if: 'party.viraj'
      }
    ],
    choices: [
      {
        text: '稳住摇晃的绞盘支架，再取出卡绳',
        goto: 'a2_04',
        effects: [
          'world shelter +1'
        ],
        result: '你的法术压住支架的晃动，守绳者取出卡住的布，伤员篮安全落地。',
        tag: '施法者',
        if: 'is.caster'
      },
      {
        text: '沿岩缝攀上，清开绞盘绑带',
        check: {
          skill: 'athletics',
          dc: 13,
          party: true,
          mods: [
            {
              if: 'party.viraj',
              n: 1,
              why: '老兵协助'
            },
            {
              if: 'flag.oath_guard',
              n: 1,
              why: '守卫共同支援'
            }
          ]
        },
        ok: {
          text: '轮轴重新转动，伤员篮缓缓落到担架旁，举绳的人一起坐倒在地。',
          effects: [
            'world shelter +1'
          ],
          goto: 'a2_04'
        },
        fail: {
          text: '你被碎石割伤，仍用短刀切断绑带，让篮子安全落地。',
          effects: [
            'hp -2'
          ],
          goto: 'a2_04'
        }
      },
      {
        text: '用车绳另设托索，慢慢接下伤员篮',
        goto: 'a2_04',
        effects: [
          'gold -10'
        ],
        result: '你们耗去备用绳索，终于把篮子托到坡脚，下一程必须补买材料。'
      }
    ]
  },
  a2_04: {
    id: 'a2_04',
    title: '奔马冲来',
    loc: '山口下方的转弯',
    date: '1559年春',
    text: [
      '一次试探冲锋撞上守军箭雨，几名失去坐骑的军团士兵向药车方向退来。追出的守军认定车队在替敌人藏兵，越过约好的石线扑向伤员。',
      '{?party.viraj:毗罗阇的旧军徽也没能让他们停下|你们喊出的停声也没能让他们停下}，军官已经在远处喊回兵，前面的士兵却只听见同袍倒下的声音。车夫没法在狭道上转身，必须有人守住转弯。',
      '你看见盾墙旁的空车足以挡住最初一击。把它推过去，至少能让抬担架的人有时间离开。'
    ],
    choices: [
      {
        text: '推车成障，击退追来的士兵',
        combat: {
          title: '转弯护车',
          intro: '两名追出的守军越过石线，刀锋对着退到药车旁的伤员。你得把空车推到转弯处挡住他们，抬担架的人才有时间离开。',
          enemies: [
            {
              id: 'man_at_arms',
              n: 2
            }
          ],
          specials: [
            {
              id: 'terrain',
              name: '推倒空车挡路',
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
              'xp 100'
            ],
            goto: 'a2_05'
          },
          lose: {
            effects: [
              'hp 1',
              'world shelter -1',
              'flag a2_c04'
            ],
            goto: 'a2_05'
          },
          fled: {
            effects: [
              'world pressure +1',
              'flag a2_c04'
            ],
            goto: 'a2_05'
          }
        }
      },
      {
        text: '用军中的回阵口令让守军收阵',
        check: {
          skill: 'intimidation',
          dc: 14,
          party: true,
          mods: [
            {
              if: 'party.viraj',
              n: 1,
              why: '老兵协助'
            },
            {
              if: 'flag.oath_guard',
              n: 1,
              why: '守卫共同支援'
            }
          ]
        },
        ok: {
          text: '你喊出的回阵顺序压过混乱，军官终于赶到，把追击者带回石线以内。',
          effects: [],
          goto: 'a2_05'
        },
        fail: {
          text: '士兵迟疑得不够久，你挡下一击后让药车通过，守军随后才收阵。',
          effects: [
            'hp -2'
          ],
          goto: 'a2_05'
        }
      }
    ]
  },
  a2_05: {
    id: 'a2_05',
    title: '同一张毯子',
    loc: '山口救护棚',
    date: '1559年夏',
    text: [
      '两名被你们带回的士兵醒了，一人认出对方就是射中自己坐骑的弓手，伸手去摸床边的匕首。照料他们的学徒只有一张干毯，正犹豫该先给谁。',
      '他们各自说得出死去同袍的名字，也各自认为对方应该为那些名字负责。棚外的人越来越多，救护路线会不会因此断掉，正在这一张床边决定。',
      '你不能让一个人忘掉疼痛，但能先把刀从两人够得到的地方移开，再让医者继续处理伤口。',
      {
        if: 'flag.a2_c04',
        text: '转弯那一战没能压住追兵，是守军军官赶到后才把人喊回石线，担架在狭道里乱了一阵，才有人把这两个人抬进棚来。'
      }
    ],
    choices: [
      {
        text: '收起双方兵器，规定伤者在棚内不受报复',
        goto: 'a2_06',
        effects: [
          'world accord +1'
        ],
        result: '两把刀被放进同一个上锁木箱，学徒把毯子剪开，各自替他们盖住双腿。'
      },
      {
        text: '让两人先说明家属在哪里，再讨论归队',
        check: {
          skill: 'insight',
          dc: 13,
          party: true,
          mods: [
            {
              if: 'party.kamala',
              n: 2,
              why: '医者的判断'
            }
          ]
        },
        ok: {
          text: '他们终于听见对方也有人等着回家，争吵缓下来，学徒得以换药。',
          effects: [
            'world trust +1'
          ],
          goto: 'a2_06'
        },
        fail: {
          text: '两人仍不肯看对方，你将床分开，自己守在门口直到他们睡去。',
          effects: [],
          goto: 'a2_06'
        }
      }
    ]
  },
  a2_06: {
    id: 'a2_06',
    title: '日落时的祷告',
    loc: '山口军团营外',
    date: '1559年夏',
    text: [
      '日落时，军团营中传来祷声，{?party.sahrek:沙雷克|一名军团教士}在营外向一队新兵讲起苏雷尔之光。他们来自不同族群，听见自己也能承担神圣使命时，身体坐得比平常更直。',
      '一位没有归信的炊事妇人想来领丈夫的遗物，却被值守者挡在祈祷圈外。{?party.sahrek:沙雷克|那位教士}刚讲到众生都能成为光，眼前就有人在等待进入。',
      '他可以继续把教义讲完，也可以停下来带这位妇人去找人。两种做法都会被新兵记住。',
      {
        speaker: '沙雷克',
        text: '我讲过许多神迹。能看着你把人救回来，我终于知道听众为什么会愿意相信。',
        if: 'is.god && party.sahrek'
      }
    ],
    choices: [
      {
        text: '陪{?party.sahrek:沙雷克|那位教士}先把遗物交还给家属',
        goto: 'a2_07',
        effects: [
          'world trust +1',
          'approval sahrek +1'
        ],
        result: '祷告暂时停住，新兵跟着站起来帮忙找箱子，妇人抱着丈夫的旧衣离开。'
      },
      {
        text: '用军中照料家属的义务说服值守者',
        check: {
          skill: 'religion',
          dc: 13,
          party: true,
          mods: [
            {
              if: 'party.sahrek',
              n: 1,
              why: '同伴熟悉教义'
            },
            {
              if: "origin == 'clerk'",
              n: 1,
              why: '官署读写经验'
            }
          ]
        },
        ok: {
          text: '值守者承认归还遗物不需要宗教资格，打开了存物帐篷。',
          effects: [
            'rep faithful +1'
          ],
          goto: 'a2_07'
        },
        fail: {
          text: '值守者仍要上级许可，你陪妇人等到祷告结束，确保她没有被赶走。',
          effects: [],
          goto: 'a2_07'
        }
      }
    ]
  },
  a2_07: {
    id: 'a2_07',
    title: '高处的军图',
    loc: '山口守军观察台',
    date: '1559年夏',
    text: [
      '观察台上铺着一张磨旧的军图，守军法师用小石子标出军团每次佯攻的位置。贾达尔并未只靠一次冲锋，他在试探哪条路能让骑手绕过盾阵。',
      '罗阇军官想直接烧毁山下的草地，切断骑兵饲草，也会烧掉刚收割后留给乡民的田垄。地图上空白的一块，恰好是送药的小路。',
      '你能帮守军辨清真实动向，让他们少烧一片田，也能先把乡民撤到不会被大火卷入的地方。'
    ],
    choices: [
      {
        text: '飞到近处岩台查看回转路，再带回所见',
        goto: 'a2_08',
        effects: [
          'flag cavalry_read',
          'world accord +1'
        ],
        result: '你利用翼与岩台从侧面观察蹄印，带回了骑手反复绕行的真实路线。',
        tag: '鹰身女妖',
        if: 'is.harpy'
      },
      {
        text: '辨认佯攻轨迹，找出骑兵真正的回转处',
        check: {
          skill: 'survival',
          dc: 14,
          party: true,
          mods: [
            {
              if: 'party.layena',
              n: 1,
              why: '传信人的路感'
            },
            {
              if: 'flag.ford_marked',
              n: 1,
              why: '已标明安全路'
            }
          ]
        },
        ok: {
          text: '你从蹄印与水源位置看出回转路，军官改调弓手，保住了原要烧掉的田垄。',
          effects: [
            'flag cavalry_read',
            'world shelter +1'
          ],
          goto: 'a2_08'
        },
        fail: {
          text: '山风吹散了痕迹，你把未确认处明确留空，让守军先疏散乡民。',
          effects: [],
          goto: 'a2_08'
        }
      },
      {
        text: '协助乡民迁走家畜，再让守军封路',
        goto: 'a2_08',
        effects: [
          'world shelter +1',
          'rep raj +1'
        ],
        result: '家畜与农具被运出危险处，守军只烧了已经撤空的草堆。'
      }
    ]
  },
  a2_08: {
    id: 'a2_08',
    title: '城门上的告示',
    loc: '山口后方驿城',
    date: '1559年秋',
    text: [
      '驿城换上了新告示，所有来自军团辖地的人要交出书籍接受检查。守卫从车里翻出药方时，误把其中太阳形的标记当成传教暗号，准备把整箱纸烧掉。',
      '阿米娜解释那是药师区分外敷与内服的记号，守卫怕承担放过异端的责任，反问她谁能保证每一页都只是药方。城里正在缺药，药师就在门内看着箱子。',
      '你能证明这箱纸的用途，却不能在此刻替世上每一本书作保。让守卫接受有限而明确的责任，比喊几句更大的口号困难。',
      {
        speaker: '沙雷克',
        text: '药方可以先进去，我的书等我来取。我不会让他们烧掉。',
        if: 'party.sahrek'
      }
    ],
    choices: [
      {
        text: '按官署格式分开医书与待查的宗教文本',
        goto: 'a2_09',
        effects: [
          'rep raj +1'
        ],
        result: '你将用途和责任写清，守卫不必为未知的内容无限担责，医书首先入城。',
        tag: '出身',
        if: "origin == 'clerk'"
      },
      {
        text: '请城内药师当场辨认药方',
        check: {
          skill: 'medicine',
          dc: 13,
          party: true,
          mods: [
            {
              if: 'party.kamala',
              n: 2,
              why: '医者的判断'
            }
          ]
        },
        ok: {
          text: '药师指出配伍与剂量，守卫准许药方入城，把真正的讲经册另封存待查。',
          effects: [
            'world shelter +1'
          ],
          goto: 'a2_09'
        },
        fail: {
          text: '药师只认出部分药方，你留下不明页供查验，保住已辨清的医书。',
          effects: [],
          goto: 'a2_09'
        }
      },
      {
        text: '把教义书与药方分开，先送救命的部分',
        goto: 'a2_09',
        effects: [
          'world shelter +1',
          'rep faithful -1'
        ],
        result: '药方进了城，封存的书留在关口，{?party.sahrek:沙雷克提醒你日后别忘了来取。|封条上写明了日后来取的地方。}'
      }
    ]
  },
  a2_09: {
    id: 'a2_09',
    title: '渡口的火把',
    loc: '山口后方渡口',
    date: '1560年春',
    text: [
      '河运码头的索桥被一名雇佣兵队长占住，他要扣下所有船，以防另一方用船过河。船主说船上装的是伤员和明日的口粮，对方仍把火把压在涂油的船舷旁。',
      '水流正涨，若船被烧掉，沿河村人也会失去春季运种粮的办法。几名船工已经拿起撑杆，缺少的是有人带他们冲过桥头那段弓箭够得到的空地。',
      '阿米娜站到你身边，问要先推哪一条船。她把货单留在岸上，这次不准备靠它挡刀。'
    ],
    choices: [
      {
        text: '带船工夺回索桥，护住粮船',
        combat: {
          title: '渡口夺船',
          intro: '雇佣兵队长守在桥头，火把压在涂油的船舷旁。你和船工必须冲过那段弓箭够得到的空地，把他逼离索桥。',
          enemies: [{ id: 'merc_captain', n: 1 }],
          specials: [
            {
              id: 'terrain',
              name: '松开横桥的缆索',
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
              'xp 100'
            ],
            goto: 'a2_10'
          },
          lose: {
            effects: [
              'hp 1',
              'world shelter -1',
              'flag a2_c09'
            ],
            goto: 'a2_10'
          },
          fled: {
            effects: [
              'world pressure +1',
              'flag a2_c09'
            ],
            goto: 'a2_10'
          }
        }
      },
      {
        text: '潜入系船桩之间，先放走船队',
        check: {
          skill: 'stealth',
          dc: 14,
          party: true,
          mods: [
            {
              if: 'party.layena',
              n: 1,
              why: '传信人的路感'
            },
            {
              if: 'flag.ford_marked',
              n: 1,
              why: '已标明安全路'
            }
          ]
        },
        ok: {
          text: '你解开关键缆索，船工顺水撑离码头，雇佣兵只能对着空桩争吵。',
          effects: [
            'world shelter +1'
          ],
          goto: 'a2_10'
        },
        fail: {
          text: '雇佣兵发现你，混乱中仍有船工解开缆索，船队带着伤员离岸。',
          effects: [],
          goto: 'a2_10'
        }
      }
    ]
  },
  a2_10: {
    id: 'a2_10',
    title: '船主的条件',
    loc: '渡口下游船棚',
    date: '1560年春',
    text: [
      '船主聚到船棚里，他们愿意在下一次大战时接走伤者和送粮，却不愿把船无期限交给任何一支军队。去年的征发仍没付钱，春耕也需要这些船。',
      '若你要一支可靠的运伤船队，就必须替船主争取轮班、赔付和不载偷袭士兵的底线。这会让两边军官觉得你碍事，也要用掉队伍积下的银钱。',
      '阿米娜说，有些承诺今天便要花钱，不能等到大军压来才请船主凭好意开船。',
      {
        if: 'flag.a2_c09',
        text: '渡口那一战没能夺回索桥，船是趁乱被船工一条条拖到下游的，船舷上还留着火燎的黑印。船主因此对带兵器的人更加警惕。'
      }
    ],
    choices: [
      {
        text: '预付船工薪饷，建立共同救伤船队',
        goto: 'a2_11',
        effects: [
          'flag river_fleet',
          'gold -25',
          'world accord +2',
          'rep raj -1',
          'item +s1551_signal'
        ],
        result: '船主约定应召的旗号与轮班，船不归任何军旗所有，却会在你求援时来接人。',
        req: 'gold >= 25',
        reqText: '需要25银钱，支付守卫或船工的实际补给。'
      },
      {
        text: '接下运粮合同，以工期支付船工薪饷',
        goto: 'a2_11',
        effects: [
          'flag river_fleet',
          'item +s1551_signal',
          'world shelter -1',
          'world pressure +1',
          'world accord +2'
        ],
        result: '你们接下此后三个月的运粮差使，暂时减少接诊，以合同收入支付船工。船主照约留下应召船队，付出的工期确实占用了你们的救护力量。'
      },
      {
        text: '让罗阇征用船只，先恢复现有补给',
        goto: 'a2_11',
        effects: [
          'rep raj +2',
          'world shelter +1'
        ],
        result: '守军立刻恢复粮运，船主收到军票，今后的去向要等朝廷调令。'
      }
    ]
  },
  a2_11: {
    id: 'a2_11',
    title: '两军都要的药',
    loc: '下游渡口药棚',
    date: '1560年春',
    text: [
      '渡口恢复通行后，药棚里有了成箱的新货，两军的军需官也同时来到门前。谁都说自己的伤兵更多，谁也不肯让对方先拿。',
      '药师把价格写在木板上，告诉你这些药是商旅买来的，并非任何王公征来的税物。你们需要补足沿途消耗，也要让跟队的人喘口气。',
      '{?party.viraj:毗罗阇|一名老兵}在岸边修一副旧盾，{?party.sahrek:沙雷克坐得远些，免得刚醒的伤者看见陌生牙齿受惊。两人随后一起抬起了送来的担架。|随后他也抬起了送来的担架。}',
      {
        if: 'flag.oath_guard',
        text: '共同守卫替药棚轮值，没有因为伤者来自敌军就把门关上。'
      }
    ],
    choices: [
      {
        text: '安排夜间轮守，让队伍在药棚长休',
        once: true,
        effects: [
          'rest long'
        ],
        result: '船工替你们守住码头，队伍第一次在没有号角的地方睡足一夜。'
      },
      {
        text: '与两名军需官约定先按伤势分药',
        once: true,
        effects: [
          'world accord +1',
          'rep commons +1'
        ],
        result: '最危急的伤兵先领到药，军需官把争论留到下一批货到来时。'
      },
      {
        text: '追查没有抵达的种粮船',
        goto: 'a2_12',
        effects: [
          'quest q_pass stage 2'
        ],
        result: '船主指出失联船最后停靠的村镇，你们带上空筐与干粮出发。'
      }
    ],
    shop: {
      name: '渡口药师',
      blurb: '药师按公开的价格售卖药水与补给。',
      stock: [
        'healing_potion',
        'bandage',
        'antidote',
        'chain_shirt',
        'longsword'
      ]
    },
    first: [
      'level 5'
    ],
    art: 'ev_anb_global_trade'
  },
  a2_12: {
    id: 'a2_12',
    title: '被换走的种粮',
    loc: '雄流上游村仓',
    date: '1560年夏',
    text: [
      '村仓只剩下一排空袋，村民拿到的收条却写着种粮已经全数发放。你们沿船底残留的谷壳找到另一处仓门，门上挂着郡陀揭管事的锁。',
      '管事那罗延声称粮已经借给前线，过几日便会补回。村民说播种不能等，今日缺下的田，秋天也不会凭一张收条长出麦子。',
      '门后的粮声很清楚，有人在把满袋拖到另一辆车上。你可以先查清货去哪里，也可以先把该种下去的粮留住。',
      {
        speaker: '迦摩罗',
        text: '病人喝药以后还能等一晚，种粮错过节令，就得让全村等一年。',
        if: 'party.kamala'
      }
    ],
    choices: [
      {
        text: '追踪车辙，确认粮被转卖的去向',
        check: {
          skill: 'investigation',
          dc: 14,
          party: true,
          mods: [
            {
              if: 'rep.commons >= 2',
              n: 1,
              why: '受助者愿意作证'
            },
            {
              if: 'flag.well_witness',
              n: 1,
              why: '保留下来的证人'
            }
          ]
        },
        ok: {
          text: '你找到与军需无关的商号收据，证明管事把征粮当成了私人交易。',
          effects: [
            'flag grain_fraud'
          ],
          goto: 'a2_13'
        },
        fail: {
          text: '对方清走了收据，你仍让船主认出曾装种粮的船板，留下可查证的线索。',
          effects: [],
          goto: 'a2_13'
        }
      },
      {
        text: '拦下粮车，要求当场归还村民种粮',
        goto: 'a2_13',
        effects: [
          'rep raj -1',
          'world shelter +1'
        ],
        result: '村民扛回种粮，那罗延的人记住了你的面孔，今后不会再把你当普通押车人。'
      }
    ],
    first: [
      'codex grain_and_caste'
    ]
  },
  a2_13: {
    id: 'a2_13',
    title: '送来的官帽',
    loc: '郡陀揭管事住处',
    date: '1560年夏',
    text: [
      '那罗延请你到住处谈话，桌上已经摆好一份随军任命。他替郡陀揭的统治者办事，知道罗阇山口防线拖得越久，地方上的怨气就越容易聚到一起。',
      '他愿意放行你的药车，只要你别继续查种粮。他把附近村民的不满说得很准确，随后却问你哪位领头人最容易被推到前面。',
      '你终于听清他的打算：起义可以是真的，挨饿也是真的，利用这些事的人仍可能只想坐上更高的位置。'
    ],
    choices: [
      {
        text: '让那罗延说清接替军职的安排',
        check: {
          skill: 'deception',
          dc: 14,
          party: true,
          mods: [
            {
              if: 'rep.commons >= 2',
              n: 1,
              why: '受助者愿意作证'
            },
            {
              if: 'flag.well_witness',
              n: 1,
              why: '保留下来的证人'
            }
          ]
        },
        ok: {
          text: '你假意谈任命，他透露了让山口守军回撤的打算，你记住了能对证的联络人。',
          effects: [
            'flag uprising_scheme'
          ],
          goto: 'a2_14'
        },
        fail: {
          text: '他察觉你的戒心，收起任命，但你已经知道他最在意的是军职空缺。',
          effects: [],
          goto: 'a2_14'
        }
      },
      {
        text: '拒绝任命，带村民证人离开',
        goto: 'a2_14',
        effects: [
          'rep commons +1',
          'rep raj -1'
        ],
        result: '你把等在门外的证人带回船棚，那罗延没能把他们分别扣下。'
      }
    ]
  },
  a2_14: {
    id: 'a2_14',
    title: '村民真正要什么',
    loc: '雄流上游堤岸',
    date: '1560年秋',
    text: [
      '堤岸上的村民已经聚起来，有人要夺回种粮，有人要取消苛重的差役，也有人只想让失踪的家人回来。那罗延的人把同一种口号教给他们，准备将队伍引向城门。',
      '一位老妇人认出了车队里的车夫，说他们提起过你在共市的车棚里出过力。她不关心哪家贵族更有道理，只想知道这场争斗会不会让自己的田再荒一年。她身旁的青年却觉得再等只会永远挨饿。',
      '你不能替所有人宣布这场愤怒是假的。你能做的是让他们知道谁在借愤怒谋职位，并把不会战斗的人移开。'
    ],
    choices: [
      {
        text: '先组织村民自己的议事，再决定谁去谈判',
        goto: 'a2_15',
        effects: [
          'world accord +1'
        ],
        result: '村民推选真正了解粮债的人，管事不能再替所有人发言。',
        tag: '阵营',
        if: "faction == 'home'"
      },
      {
        text: '揭露管事安排，同时确认村民的要求',
        check: {
          skill: 'persuasion',
          dc: 14,
          party: true,
          mods: [
            {
              if: 'rep.commons >= 2',
              n: 1,
              why: '受助者愿意作证'
            },
            {
              if: 'flag.well_witness',
              n: 1,
              why: '保留下来的证人'
            }
          ]
        },
        ok: {
          text: '村民把自己的诉求重新讲了一遍，不再让管事替他们决定谁去冲城门。',
          effects: [
            'world trust +1'
          ],
          goto: 'a2_15'
        },
        fail: {
          text: '愤怒的人听不进完整说明，你先与家属约好避险地点，让他们不跟着最前面走。',
          effects: [],
          goto: 'a2_15'
        }
      },
      {
        text: '先组织老人孩子避险，保留村民自己的决定',
        goto: 'a2_15',
        effects: [
          'world shelter +1'
        ],
        result: '船棚与学舍接下不能战斗的人，青年仍然离开了，但知道亲属有地方等他们。'
      }
    ]
  },
  a2_15: {
    id: 'a2_15',
    title: '血爪的来信',
    loc: '渡口背风的小屋',
    date: '1560年秋',
    text: [
      '血爪家族的联络官达耶什来见你，承认自己皈依了贾德教。这个家族原先就亲近太阳信仰，如今一些成员愿意支持贾达尔，却不愿承认自己的军队会被用来打开战场缺口。',
      '你把{?flag.oath_guard:共同守卫|沿路守卫}与船工的请求摆在他面前：若将来他的人撤离阵地，至少先让守卫接防，别把没收到命令的士兵留给骑兵。达耶什担心这会暴露家族的联络。',
      '他要你先公开保护一批被怀疑改宗的军人。做成这件事，朝廷会质疑你的立场，他才肯给出真正有用的承诺。'
    ],
    choices: [
      {
        text: '以虎人的身份公开担保改宗军人，再要求同族军队交接防线',
        if: "race == 'harimari'",
        goto: 'a2_16',
        effects: [
          'flag claw_contact',
          'rep raj -2',
          'rep claw +1',
          'world accord +2',
          'item +s1551_contact'
        ],
        result: '你没有攀认血爪的亲缘，只在军人姓名旁签下自己的担保，要求家族不能因同族换了祷词便把人抛在阵前。达耶什接受这份公开的风险，答应让接防者先到，再撤走自己的人。'
      },
      {
        text: '保护改宗军人，换取右翼接防的联络',
        goto: 'a2_16',
        effects: [
          'flag claw_contact',
          'rep raj -2',
          'rep claw +1',
          'world accord +1',
          'item +s1551_contact'
        ],
        result: '达耶什交出识别接防信号的细节，答应将来让守卫在撤兵前进入阵地。'
      },
      {
        text: '拒绝秘密联络，把警告交给罗阇军官',
        goto: 'a2_16',
        effects: [
          'rep raj +2',
          'rep claw -1'
        ],
        result: '军官收下警告，加强查验，达耶什不再透露家族撤兵的计划。'
      }
    ],
    first: [
      'codex claw'
    ]
  },
  a2_16: {
    id: 'a2_16',
    title: '替谁作证',
    loc: '渡口审问棚',
    date: '1560年冬',
    text: [
      '守军抓到一个带教义书的年轻人，要{?party.sahrek:沙雷克|你}证明他只是学生。军官提出交换：只要{?party.sahrek:沙雷克留下|你把这名学生留下}接受审查，你的整支车队就能自由通过。',
      {
        if: 'party.sahrek',
        text: '沙雷克承认自己教过这名学生，也愿意回答实际问题，却不愿再被当成别人是否安全的证明。他把书袋交到你手上，等你决定怎样用自己的通行权。'
      },
      {
        if: '!party.sahrek',
        text: '年轻人承认自己读过这些书，也愿意回答实际问题，却不愿被当成别人是否安全的证明。他把书袋交到你手上，等你决定怎样用自己的通行权。'
      },
      '军官没有威胁立即处死谁，诱惑因此更难拒绝。把{?party.sahrek:一个同伴|这个学生}留下，眼前几十位伤者便能不再等候。'
    ],
    choices: [
      {
        text: '拒绝交换，陪学生一起接受有凭据的查问',
        if: 'party.sahrek',
        goto: 'a2_17',
        effects: [
          'flag sahrek_vouched',
          'approval sahrek +2',
          'world pressure -1'
        ],
        result: '你把所有盘问留在公开处，军官找不到实际罪证，最后放走学生与同伴。'
      },
      {
        text: '接受交换，让沙雷克留下为车队作保',
        if: 'party.sahrek',
        goto: 'a2_17',
        effects: [
          'world shelter +1',
          'companion -sahrek',
          'flag sahrek_left'
        ],
        result: '沙雷克取回书袋，留在审问棚。他没有替你许下下一次会面的承诺。'
      },
      {
        text: '拒绝交换，陪学生一起接受有凭据的查问',
        if: '!party.sahrek',
        goto: 'a2_17',
        effects: [
          'world pressure -1'
        ],
        result: '你把所有盘问留在公开处，军官找不到实际罪证，最后放走学生，车队一同通过。'
      },
      {
        text: '接受交换，把学生留给军官审查',
        if: '!party.sahrek',
        goto: 'a2_17',
        effects: [
          'world shelter +1',
          'world trust -1'
        ],
        result: '你把书袋还给学生，让他留在审问棚。车队顺利过了关卡，没有人愿意多问一句。'
      }
    ]
  },
  a2_17: {
    id: 'a2_17',
    title: '涨水时的桥',
    loc: '雄流支流木桥',
    date: '1560年冬',
    text: [
      '冬雨让支流涨水，木桥的一端被冲松，村民与伤员挤在中间，不敢再往前走。两边守卫为谁先过桥争执，桥面却在每次踏步时下沉。',
      '{?party.layena:莱耶娜|随队信使}能把绳子送到另一岸，不能独自背走所有人。{?party.kamala:迦摩罗|随队医者}把担架上的人固定好，要求你先把桥上的队伍分开，免得大家一起压向同一侧。',
      '远处的军号仍在催前进，此刻却没有谁能靠喊声把松动的桥脚喊回水底。'
    ],
    choices: [
      {
        text: '把整座桥托稳，送两岸的人通过',
        goto: 'a2_18',
        effects: [
          'flag a2_god_bridge',
          'world shelter +3',
          'world accord +2'
        ],
        result: '桥脚被水抬起，守卫刚说谁也不能再走。你踩进河里，伸手托住下沉的木梁。{?party.layena:莱耶娜落到桥上挥手，|}担架、村民和牲畜全部走过，连最后的粮车也平稳抵岸，桥脚重新立进河床。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '分散桥上重量，拉起临时护索',
        check: {
          skill: 'survival',
          dc: 14,
          party: true,
          mods: [
            {
              if: 'party.layena',
              n: 1,
              why: '传信人的路感'
            },
            {
              if: 'flag.ford_marked',
              n: 1,
              why: '已标明安全路'
            }
          ]
        },
        ok: {
          text: '人们按你的手势分批移动，担架沿护索送过桥，最后一块桥板才断开。',
          effects: [
            'world shelter +1'
          ],
          goto: 'a2_18'
        },
        fail: {
          text: '你被断板划伤，仍让桥上所有人分批撤到岸边，车辆只得留在原地。',
          effects: [
            'hp -2'
          ],
          goto: 'a2_18'
        }
      },
      {
        text: '卸下车货，用车架架起临时踏板',
        goto: 'a2_18',
        effects: [
          'gold -20'
        ],
        result: '车货留在河边，拆开的车架替所有人补上最后一段路。'
      }
    ]
  },
  a2_18: {
    id: 'a2_18',
    title: '守军要撤',
    loc: '山剌山口后营',
    date: '1560年末',
    text: [
      '新的调令要求部分守军离开山口，返回平原处理正在扩大的骚动。{?party.viraj:毗罗阇|一名老兵}指着军图，告诉你少掉这支部队后，骑兵一直试探的通路就没人能够轮换。',
      '军官知道危险，仍说自己无权同时违抗国王和地方贵族。前来找你的守卫、船工与信使都问同一件事：先前那些互相保护的承诺，能不能在军队之间也算数。',
      '继续等命令会有自己的后果，主动把他们组织起来则意味着你必须亲自对着贾达尔的军队站住。',
      {
        speaker: '莱耶娜',
        text: '我能把求援送到。你得告诉我，收到信的人来时会站在哪里。',
        if: 'party.layena'
      }
    ],
    choices: [
      {
        text: '整理撤军与起义之间的联络证据',
        check: {
          skill: 'investigation',
          dc: 14,
          party: true,
          mods: [
            {
              if: 'rep.commons >= 2',
              n: 1,
              why: '受助者愿意作证'
            },
            {
              if: 'flag.well_witness',
              n: 1,
              why: '保留下来的证人'
            },
            {
              if: 'flag.grain_fraud',
              n: 2,
              why: '已查明种粮转卖'
            }
          ]
        },
        ok: {
          text: '你把管事、种粮与撤军时点连在一起，随队的人能向各自伙伴说明为什么必须提前准备。',
          effects: [
            'world accord +1'
          ],
          goto: 'a2_19'
        },
        fail: {
          text: '证据仍有缺口，你明确告诉伙伴哪些事尚未证实，至少不再让他们靠传闻行动。',
          effects: [],
          goto: 'a2_19'
        }
      },
      {
        text: '召集仍愿共同护路的人，准备下一次决定',
        goto: 'a2_19',
        effects: [
          'world accord +1'
        ],
        result: '你让每一位来者带走明确的会合地点，他们知道若听见求援该往哪里去。'
      }
    ]
  },
  a2_19: {
    id: 'a2_19',
    title: '还来得及的路',
    loc: '山口后营',
    date: '1560年末',
    text: [
      '夜里，山口最后一批轮换兵收起帐篷。能调动人的准备一共有三样：共同守卫的誓约、船队的应召信号、血爪联络官答应的接防办法。你手里握着哪几样，夜里已经数得很清楚。',
      '拥有其中一项，可以救一条路上的人。若三项都齐，你能让步阵在撤翼前站稳，让粮与伤员走水路，再亲自迎住原本会从缺口进入的贾达尔。',
      '这意味着不再替两边传递命令，而是公开承担改变战争的责任。没有这些准备，你仍能跟着救护队往平原走，把能救的人带回来。'
    ],
    choices: [
      {
        text: '现在前往贾达尔军营，亲手终止征服',
        goto: 'gd_01',
        effects: [
          'unflag gd_from_a1',
          'unflag gd_from_a2',
          'unflag gd_from_a3',
          'unflag gd_from_f',
          'flag gd_from_a2'
        ],
        result: '你把现有事务交给可靠的人，独自走向贾达尔与他的军队。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '召集共同守卫，亲手改变这场战争',
        goto: 'rw_01',
        effects: [],
        result: '你向守卫、船主与血爪联络人发出召集，亲自承担接下来每一步的指挥。',
        req: 'is.god || (flag.oath_guard && flag.river_fleet && flag.claw_contact)',
        reqText: '需要共同守卫誓约、救伤船队、血爪接防联络三项准备。神可直接进入。'
      },
      {
        text: '随救护队进入平原，迎接将到的战事',
        goto: 'a2_20',
        effects: [
          'rep commons +1'
        ],
        result: '你们将车驶向平原，守卫与船主各自回到原来的职责，历史继续向那场大会战推进。'
      }
    ]
  },
  a2_20: {
    id: 'a2_20',
    title: '起义者进城',
    loc: '三岛城外',
    date: '1561年春',
    text: [
      '起义者冲进三岛城，城外的军队急着回援，街口挤满逃出来的人。那罗延的雇佣兵混在乱队中，夺走能装粮的车，还要把见过种粮去向的村民带走。',
      '你认识的老妇人正拉着孙子往药车跑，她没有参加冲城，却同样被兵器逼到街边。守门人不肯开侧门，怕让更多人带着怒气涌入。',
      '你们必须在这段狭街站稳，让平民走向河埠。混乱中的大旗并不能告诉你谁会先向孩子动手。'
    ],
    choices: [
      {
        text: '击退夺车者，打通通往河埠的街道',
        combat: {
          title: '三岛城撤离',
          intro: '那罗延的两名雇佣兵队长挡在狭街中段，拽着粮车不放，还要带走村民。你们必须在这里站稳，老妇人和孩子才走得到河埠。',
          enemies: [
            {
              id: 'merc_captain',
              n: 2
            }
          ],
          specials: [
            {
              id: 'terrain',
              name: '放下挡街的货板',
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
              'world shelter +1'
            ],
            goto: 'a2_21'
          },
          lose: {
            effects: [
              'hp 1',
              'world shelter -1',
              'flag a2_c20'
            ],
            goto: 'a2_21'
          },
          fled: {
            effects: [
              'world pressure +1',
              'flag a2_c20'
            ],
            goto: 'a2_21'
          }
        }
      },
      {
        text: '沿旧运粮巷带平民绕开街口',
        check: {
          skill: 'survival',
          dc: 15,
          party: true,
          mods: [
            {
              if: 'party.layena',
              n: 1,
              why: '传信人的路感'
            },
            {
              if: 'flag.ford_marked',
              n: 1,
              why: '已标明安全路'
            }
          ]
        },
        ok: {
          text: '你让孩子先走，沿船工留下的绳记把人带到河埠，夺车者追错了方向。',
          effects: [],
          goto: 'a2_21'
        },
        fail: {
          text: '部分巷门已锁死，你撞开一处篱墙，带平民从院后绕出，自己受了伤。',
          effects: [
            'hp -2'
          ],
          goto: 'a2_21'
        }
      }
    ]
  },
  a2_21: {
    id: 'a2_21',
    title: '被留下的要求',
    loc: '三岛城河埠',
    date: '1561年春',
    text: [
      '河埠上的起义者想把追来的官差推下水，官差说自己只是传令，却背着从逃难家中拿出的银器。村民围过来，有人要审，有人要打，有人只催快走。',
      '船工提醒你最后一条船不能一直等下去。把人交给原来的官署可能再无下文，留给愤怒的人又可能立刻要命，眼前没有一条毫无代价的路。',
      '你可以带走官差与证人，增加船上的负担，也可以在岸上留下公开的指认，让当地人接着处理。',
      {
        if: 'flag.a2_c20',
        text: '狭街没有打通，你们带着平民边退边绕，才赶到河埠，每个人都喘得说不出话。'
      }
    ],
    choices: [
      {
        text: '带官差与证人同船，保住查问的机会',
        goto: 'a2_22',
        effects: [
          'world pressure -1',
          'gold -12'
        ],
        result: '你拿出随身银钱打点船工，船工腾出最后一处空位，官差与证人隔着药箱坐下，谁也不能悄悄离开。'
      },
      {
        text: '公开交还赃物，留官差给村民共同看守',
        goto: 'a2_22',
        effects: [
          'rep commons +1',
          'world trust +1'
        ],
        result: '银器被逐件认领，你要求几户人家共同看守官差，再带船上的伤者离岸。'
      }
    ]
  },
  a2_22: {
    id: 'a2_22',
    title: '山口打开以后',
    loc: '罗耶瓦沙帕尔外围',
    date: '1561年秋',
    text: [
      '山口守军撤走后，贾达尔军团越过了原本难以通过的石道。罗耶瓦沙帕尔陷落，原来的塞纳提失去职位，郡陀揭的统治者终于得到想要的任命。',
      '你们把救护棚移到城外，来的伤者比从前更多。有人把新任命当作整顿局势的希望，有人认出制造乱局的人正从乱局里获利。',
      '{?party.viraj:毗罗阇|一名老兵}从战败部队中寻到几名旧部，他们还带着出发时没来得及用完的干粮。下一次大会战会在更开阔的地方发生，山道再也不能替他们挡住奔马。',
      {
        speaker: '毗罗阇',
        text: '我知道他们为什么怕骑兵。到了平地，我会站在他们看得见的地方。',
        if: 'party.viraj'
      },
      {
        speaker: '毗罗阇',
        text: '你确实能把一段桥托回来。下一次若要让整场战争停下，我愿意亲眼看着。',
        if: 'is.god && party.viraj && flag.a2_god_bridge'
      },
      {
        if: 'flag.a2_god_bridge',
        text: '支流上的桥仍被稳稳保住，撤出的人沿它通行，没有再次陷入坍塌的危险。'
      }
    ],
    choices: [
      {
        text: '带救护队前往大会战的集结地',
        goto: 'a3_01',
        effects: [
          'quest q_pass done',
          'quest q_main stage 4'
        ],
        result: '你们沿着撤出的士兵走，先找水源，再找能让担架离开战场的路。'
      }
    ],
    first: [
      'flag ray_fallen',
      'level 6',
      'codex ray_fall'
    ]
  }
};
