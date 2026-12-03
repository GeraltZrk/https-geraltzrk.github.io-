// s1551 / act1.js: scene data.
export const SCENES = {
  a1_01: {
    id: 'a1_01',
    title: '两面旗之间',
    loc: '罗祆西境共市',
    date: '1551年3月',
    text: [
      '共市的石井旁停满了车，贾达尔军团与罗阇的旗各占街道一端，井水却只有一处。商队领队阿米娜把你带到药车旁，请你替今天过境的伤员安排去处。',
      '军团的人愿意接收信众，罗阇门房只认本地的家族凭据，夹在两边的人只能躺在车里晒着太阳。你以前的差使在这里汇成一件事：让他们今天有地方落脚。',
      '阿米娜已经租下一间空屋，只缺敢保证不会把病人赶出去的人。她把钥匙放在你手里，等你答应。'
    ],
    choices: [
      {
        text: '接过空屋钥匙，先让伤员安置下来',
        goto: 'a1_02',
        effects: [
          'world shelter +1'
        ],
        result: '车夫把担架搬到阴凉处，第一位伤者终于能平躺着喝水。'
      },
      {
        text: '先向两边守卫确认通行，再接伤员',
        goto: 'a1_02',
        effects: [
          'rep legion +1',
          'rep raj +1'
        ],
        result: '你取得当天有效的口头允诺，催车夫趁守卫还在原位时推车通过。'
      }
    ],
    first: [
      'quest q_main stage 2',
      'quest q_shelter start',
      'codex border',
      'item +s1551_register',
      'codex sources'
    ],
    chapter: '第一幕 · 允许留下的人',
    art: 'ev_anb_global_trade'
  },
  a1_02: {
    id: 'a1_02',
    title: '过井的钱',
    loc: '共市石井',
    date: '1551年3月',
    text: [
      '井边的收费人说今天水少，外来商队要额外付钱。他的手下只拦满载伤员的车，因为这些车没有余力绕到另一座井，带兵器的贵族随从反而被放了过去。',
      '阿米娜指给你看井台上的旧水线，水并没有比平日低。收费人把凭据举得很高，说他依照的是新来的征募命令，谁问就去找签发的人。',
      '若你只是赶走他，明天会来另一个人。眼前有位懂账的井工愿意作证，却怕失去给全家买粮的差使。'
    ],
    choices: [
      {
        text: '出示押车资历，请守卫按军团原令放行',
        goto: 'a1_03',
        effects: [
          'rep legion +1',
          'world pressure -1'
        ],
        result: '你指出凭据上的实际管辖，守卫认可你熟悉押车责任，退回多收的银钱。',
        tag: '出身',
        if: "origin == 'book'"
      },
      {
        text: '比较旧水线与征募凭据',
        check: {
          skill: 'investigation',
          dc: 12,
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
          text: '凭据只准征用车马，井工当众读出原文，收费人退回多收的银钱。',
          effects: [
            'world pressure -1'
          ],
          goto: 'a1_03'
        },
        fail: {
          text: '收费人抢走凭据，你只能记住签发人的名字，先为伤员买水。',
          effects: [],
          goto: 'a1_03'
        }
      },
      {
        text: '替伤员付水钱，另请井工保留证据',
        goto: 'a1_03',
        effects: [
          'gold -10',
          'flag well_witness'
        ],
        result: '井工答应在晚上来找你，担架旁的人先喝到了凉水。'
      }
    ]
  },
  a1_03: {
    id: 'a1_03',
    title: '火落在篷布上',
    loc: '共市西车棚',
    date: '1551年3月',
    text: [
      '一场争吵从井边拖到车棚，有人把点着的火把扔上篷布，试图烧掉让异教徒留宿的空屋。守棚人追过去时，又被一名打手拦在门外。',
      '里面还有没能下车的伤者，车夫试图把车拖出来，轮子却卡在湿木板之间。火光照亮了货箱上的不同徽记，烧起来时没有哪一种身份能多挡片刻。',
      '你必须给搬担架的人留出门口。阿米娜拿起水桶，明确说她会照看屋里，让你别再分心。'
    ],
    choices: [
      {
        text: '压住棚顶的火，让所有人平安走出',
        goto: 'a1_04',
        effects: [
          'flag a1_god_fire',
          'world shelter +3',
          'world pressure -2'
        ],
        result: '打手堵着正门，伤员连站起来都做不到。你按住一根正在燃烧的棚柱，火焰从屋里退到你脚边。莱耶娜落在门前，看着纵火者丢下火把。担架一副不少地抬出，整座救护屋都保住了。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '击退门口打手，打开搬人的通道',
        combat: {
          title: '车棚纵火',
          intro: '一名打手堵在车棚正门，火已经烧上篷布。你必须先放倒他，担架才抬得出来。',
          enemies: [{ id: 's1551_street_thug', n: 1 }],
          specials: [
            {
              id: 'terrain',
              name: '砍断烧着的篷绳',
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
            goto: 'a1_04'
          },
          lose: {
            effects: [
              'hp 1',
              'world shelter -1',
              'flag a1_shed_lost'
            ],
            goto: 'a1_04'
          },
          fled: {
            effects: [
              'world pressure +1',
              'flag a1_shed_fled'
            ],
            goto: 'a1_04'
          }
        }
      },
      {
        text: '用水车撞开侧板，带人从后门撤出',
        check: {
          skill: 'athletics',
          dc: 12,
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
          text: '侧板被撞开，担架逐副抬到院外，守棚人也跟着撤了出来。',
          effects: [],
          goto: 'a1_04'
        },
        fail: {
          text: '木板划伤你的手臂，你仍挤开出口，让伤员从缝里离开。',
          effects: [
            'hp -2'
          ],
          goto: 'a1_04'
        }
      }
    ]
  },
  a1_04: {
    id: 'a1_04',
    title: '落地的信使',
    loc: '共市救护屋',
    date: '1551年3月',
    text: [
      '鹰身女妖莱耶娜从屋顶落下，把截来的追捕令摊在你面前。命令说有人借护送伤员偷运叛徒，签发人的管辖却只到另一边的军营，够不到这座集市。',
      '莱耶娜说她送过这样的信，知道错的命令也会被怕担责任的人一路执行。她愿意带着自己的地图随队走，直到找到肯撤销命令的人。',
      '她把翼尖的伤口重新包好，问你走路时能否等一等地上的人。她的家人坐车走得慢，已经为这件事与许多军官吵过。',
      {
        if: 'flag.a1_shed_lost',
        text: '车棚门口你被打倒，火是车夫和守棚人合力扑灭的，有几副担架是别人替你抬出来的。'
      },
      {
        if: 'flag.a1_shed_fled',
        text: '你退出了车棚，火被守棚人和车夫们扑灭，棚顶烧塌了一角。'
      }
    ],
    choices: [
      {
        text: '请莱耶娜加入，一起查清追捕令',
        goto: 'a1_05',
        effects: [
          'companion +layena',
          'quest q_layena start'
        ],
        result: '莱耶娜把地图移到你能看清的位置，开始指出路上的检查站。',
        if: '!flag.layena_left && !party.layena'
      },
      {
        text: '请她继续送信，保留日后的联络',
        goto: 'a1_05',
        effects: [
          'rep caravans +1'
        ],
        result: '她给你留下一条可靠的送信路线，随即飞往还没收到警告的聚落。'
      }
    ],
    first: [
      'codex harpies'
    ]
  },
  a1_05: {
    id: 'a1_05',
    title: '遮雨的屋檐',
    loc: '共市救护屋院落',
    date: '1551年4月',
    text: [
      '春雨重新落下来，救护屋的院子积起泥水，原本只够收一车人的房间已经挤满。阿米娜提出加搭棚子，却要你决定先用她最后一批篷布遮药材还是遮候诊的人。',
      '医者能用干药救更多人，站在雨里的孩子也已经发冷。没有一张告示能同时让两边立刻宽敞，商队的下一批布还得等山路通了才来。',
      '屋里的老人主动坐到门边，让出靠墙的位置。他这样做并没有使雨变小，却让其他人也开始挪动。',
      {
        speaker: '莱耶娜',
        text: '我能飞去找布，先让不会飞的人有地方坐。',
        if: 'party.layena'
      }
    ],
    choices: [
      {
        text: '遮住候诊的人，承担一部分药材受潮',
        goto: 'a1_06',
        effects: [
          'world shelter +1',
          'gold -8'
        ],
        result: '人们终于能坐下，阿米娜挑出受潮药材，准备到下一站补齐。'
      },
      {
        text: '优先保护药材，把自己的铺盖借给孩子',
        goto: 'a1_06',
        effects: [
          'world shelter +1',
          'hp -2'
        ],
        result: '药罐保住了，你在门口挤了一夜，孩子裹着你的铺盖睡下。'
      }
    ]
  },
  a1_06: {
    id: 'a1_06',
    title: '同一束光',
    loc: '共市讲经庭',
    date: '1552年2月',
    text: [
      '贾德教士与旧太阳信徒在讲经庭争论谁有资格成为光。新教士说每一种生灵都能承担苏雷尔的使命，旧祭司则问，若拒绝这套教义，救护屋的床是否还留给自己。',
      '听众里有去年被你安置过的人，也有刚从西边赶来的士兵。争论一旦只剩谁在亵渎谁，他们会把亲身经历重新分成敌我。',
      '教士请你作证，想借你救过的人证明自己的信仰。旧祭司也望着你，想知道这份证词会不会让他从此不能进门。',
      {
        speaker: '旧祭司',
        text: '你站在这里，我不能再把神迹当作传闻。请让我问清楚，你愿意医治不向你祈祷的人吗？',
        if: 'is.god'
      }
    ],
    choices: [
      {
        text: '向同信者要求先以救助实践接纳',
        goto: 'a1_07',
        effects: [
          'rep faithful +1',
          'world trust +1'
        ],
        result: '教士接受你以共同信仰提出的责任，带药去救护屋协助。',
        tag: '阵营',
        if: "faction == 'light'"
      },
      {
        text: '用实际救治经历回答谁能住进空屋',
        check: {
          skill: 'religion',
          dc: 12,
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
          text: '你讲出救治异信者的经过，教士承认救助可以先于归信，旧祭司答应捐药。',
          effects: [
            'world accord +1',
            'world trust +1'
          ],
          goto: 'a1_07'
        },
        fail: {
          text: '争论仍未统一，你把病房钥匙递给两人，请他们亲眼去看，保住当天接诊。',
          effects: [],
          goto: 'a1_07'
        }
      },
      {
        text: '邀请两位一起去照料伤者',
        goto: 'a1_07',
        effects: [
          'rep commons +1',
          'world pressure -1'
        ],
        result: '两人跟你走进病房，先为一张缺腿的床找木料，争论暂时落到了能做的事上。'
      }
    ]
  },
  a1_07: {
    id: 'a1_07',
    title: '没有空桌',
    loc: '共市春宴',
    date: '1552年2月',
    text: [
      '讲经庭外开了春宴，来的人比预备的桌子多。虎人卫士要肉食，豺狼人伙计带来自己做的面饼，人类染布工担心儿女拿错了供奉用的食物。',
      '办宴的人原想按信仰分桌，分到最后每一桌都空着几处，却仍有人站着。莱耶娜的亲属坐在车边，车轮卡在土里，谁也不好意思先开口挪桌。',
      '阿米娜把盛菜的盘子交给你，请你帮忙安排。决定怎样吃饭很小，明天人们会记得自己今天被安排在哪里。'
    ],
    choices: [
      {
        text: '亲自介绍食物的做法，邀请邻桌一起尝',
        goto: 'a1_08',
        effects: [
          'world trust +1',
          'rep commons +1'
        ],
        result: '你讲清食物怎样制作，人们终于向做饭的人提问，不再只盯着牙齿看。',
        tag: '豺狼人',
        if: 'is.gnoll'
      },
      {
        text: '按食物需要分盘，让座位由人自己选',
        goto: 'a1_08',
        effects: [
          'world trust +2'
        ],
        result: '你把食物的用途讲清，桌边终于坐满，仍不放心的人也有自己的干净小盘。'
      },
      {
        text: '请各家拿一道菜介绍给邻桌',
        check: {
          skill: 'performance',
          dc: 12,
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
          text: '孩子先跑到别桌问做法，大人跟着开口，来历不同的菜成了大家都能谈的话题。',
          effects: [
            'rep caravans +1'
          ],
          goto: 'a1_08'
        },
        fail: {
          text: '几户人家不愿开口，你替他们说明配料，至少没有人在饭桌上受辱。',
          effects: [],
          goto: 'a1_08'
        }
      }
    ]
  },
  a1_08: {
    id: 'a1_08',
    title: '医者的门帘',
    loc: '共市病房',
    date: '1552年3月',
    text: [
      '雄流城来的医者迦摩罗站在病房门口，把要求病人先宣誓的门房赶到院外。她守着高等哲学的传统，也为军团士兵包扎，认为伤口不该由别人的祷词决定。',
      '她准备沿商路查明药材为什么总在过关后变少，需要一队能让她带着患者通行的人。你见过那些手续，知道有人借着神与王的名义把本来够用的东西截走。',
      '迦摩罗卷起袖子，让你帮她把一个发热的孩子翻身。讲清规矩以前，孩子还得有人照料。'
    ],
    choices: [
      {
        text: '邀请迦摩罗随队，先护送病人',
        goto: 'a1_09',
        effects: [
          'companion +kamala',
          'quest q_kamala start'
        ],
        result: '她收拾好药箱，把剩下的病房交给学生，约好每次经过都来探望。',
        if: '!flag.kamala_left && !party.kamala'
      },
      {
        text: '替她留够药物，请她守住共市病房',
        goto: 'a1_09',
        effects: [
          'gold -15',
          'world shelter +1'
        ],
        result: '她答应留下，把沿途需要查访的采购单交给你。'
      }
    ],
    first: [
      'codex philosophy'
    ]
  },
  a1_09: {
    id: 'a1_09',
    title: '被点名的人',
    loc: '共市夜宴',
    date: '1553年6月',
    text: [
      '夜宴的火舞才结束，有人指着不肯祈祷的织工，逼他把手伸进火盆证明心里没有黑暗。喝醉的军士跟着起哄，真正主持仪式的教士已经喊不住他们。',
      '织工的女儿抱住父亲的腰，几个搬货人挡在旁边，却被刀柄打倒。你认得他们曾经为不同种族腾出饭桌，此刻需要有人同样替他们站住。',
      '火盆并不神秘，只是一盆烧红的炭。它即将留下的伤也会落在真正的手上。'
    ],
    choices: [
      {
        text: '以豺狼人的身份请主持教士当众保护拒绝祈祷者',
        if: "race == 'gnoll'",
        goto: 'a1_10',
        effects: [
          'flag weaver_saved',
          'world trust +1',
          'rep faithful +1'
        ],
        result: '你站到织工身旁，问教士既然各族都能走近光，为何同桌的邻人反而不能先收回自己的手。教士抓住这句话请众人让路，几个原本犹疑的信众挡住醉汉，将父女送出人群。'
      },
      {
        text: '夺下举火者的手腕，护住织工退开',
        goto: 'a1_10',
        effects: [
          'flag weaver_saved',
          'world shelter +1'
        ],
        result: '你避开火盆，锁住施暴者的手腕，织工与女儿趁机退到教士身后。',
        tag: '武艺',
        if: 'is.martial'
      },
      {
        text: '夺下火盆，击退施暴者',
        combat: {
          title: '夜宴暴乱',
          intro: '两名喝醉的军士拔刀拦在火盆与织工之间。你得挡住他们，织工的手才不会按进炭里。',
          enemies: [
            {
              id: 'man_at_arms',
              n: 2
            }
          ],
          specials: [
            {
              id: 'terrain',
              name: '踢翻盛水木桶',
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
              'flag weaver_saved',
              'world pressure -1'
            ],
            goto: 'a1_10'
          },
          lose: {
            effects: [
              'hp 1',
              'world shelter -1'
            ],
            goto: 'a1_10'
          },
          fled: {
            effects: [
              'world pressure +1'
            ],
            goto: 'a1_10'
          }
        }
      },
      {
        text: '召集主持教士公开制止暴行',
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
          text: '教士站到织工身前，清醒的士兵跟着收刀，把醉汉拖离了火盆。',
          effects: [
            'flag weaver_saved'
          ],
          goto: 'a1_10'
        },
        fail: {
          text: '教士的声音被吵嚷压住，你护着织工后退，手臂被炭火烫伤。',
          effects: [
            'hp -2'
          ],
          goto: 'a1_10'
        }
      }
    ],
    first: [
      'codex fire_dance'
    ]
  },
  a1_10: {
    id: 'a1_10',
    title: '使者亲自来',
    loc: '军团训练场',
    date: '1553年6月',
    text: [
      '贾达尔亲自来到共市附近的训练场，听取昨夜暴乱的报告。他是率领沙漠军团、宣讲贾德教的长寿精灵，士兵说起他的胜仗时，会提到一百多年前死在他剑下的佐迦。',
      '他先让骑手演示佯退，追击的人刚抬盾，侧翼弓箭就落在盾后。训练结束，他下马走到受伤织工旁，问清是哪名军士拔了刀，没有让书记替他回答。',
      '等伤者走远，他才转向你，说若军队失去共同的信仰，也会失去约束自己的理由。你看到他能惩治暴徒，也看到他仍把统一看成救赎的道路。',
      {
        speaker: '迦摩罗',
        text: '他愿意走到伤者身边，这一点我记得。接下来还得看他愿意改什么。',
        if: 'party.kamala'
      }
    ],
    choices: [
      {
        text: '要求军令明确禁止用病床与火盆逼人归信',
        goto: 'a1_11',
        effects: [
          'rep legion -1',
          'world pressure -1',
          'flag herald_heard'
        ],
        result: '贾达尔听完，命人处分昨夜施暴者，允许你继续沿军道护送病人。'
      },
      {
        text: '指出不同族士兵守约的共同经历',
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
          text: '你说起救护与共餐，他承认军团必须配得上自己宣讲的接纳。',
          effects: [
            'rep faithful +1',
            'world accord +1'
          ],
          goto: 'a1_11'
        },
        fail: {
          text: '他认可你的胆量，却坚持统一使命的重要，仍给了你继续送药的许可。',
          effects: [],
          goto: 'a1_11'
        }
      }
    ],
    first: [
      'codex jaddar',
      'level 3',
      'codex samartal',
      'codex gold_hold'
    ],
    art: 'load_4'
  },
  a1_11: {
    id: 'a1_11',
    title: '通向谁的路',
    loc: '共市东关',
    date: '1553年7月',
    text: [
      '新的通行凭据到了东关，守卫准许你的药车过去，却要求沿途加入的人必须另缴保证金。阿米娜提醒你，若替每个人付钱，商队到秋天就无力买粮。',
      '一道门并没有把整个边境变得公平，贾达尔的允诺也需要有人在门前坚持。关外的人里有受雇工匠，有逃离家族约束的青年，还有不愿交代信仰的老人。',
      '你手里的凭据只能保护今天这一趟车。守卫等着看你打算让哪几个人坐上去。',
      {
        if: 'flag.weaver_saved',
        text: '那位织工后来亲自送来一卷绷带，他的手保住了，如今仍能做工。'
      }
    ],
    choices: [
      {
        text: '让守卫按车辆责任核准同行者',
        check: {
          skill: 'persuasion',
          dc: 12,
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
              if: 'flag.herald_heard',
              n: 2,
              why: '使者听过你的要求'
            }
          ]
        },
        ok: {
          text: '你承担押车责任，守卫放行随车的人，要求下站报告他们已安全抵达。',
          effects: [
            'world pressure -1'
          ],
          goto: 'a1_12'
        },
        fail: {
          text: '守卫只肯减半，你把自己的钱补上，让人先离开关外。',
          effects: [
            'gold -5'
          ],
          goto: 'a1_12'
        }
      },
      {
        text: '接下步行者，暂缓商队的一批货',
        goto: 'a1_12',
        effects: [
          'gold -15',
          'rep commons +1'
        ],
        result: '货被寄放在仓里，空出的车载着走不动的人过关，阿米娜重新计算沿途采购。'
      }
    ]
  },
  a1_12: {
    id: 'a1_12',
    title: '可歇脚的院子',
    loc: '共市旧驿院',
    date: '1553年7月',
    text: [
      '阿米娜终于租到一处能让整队人睡下的院子，药铺在门口支起小摊，车夫们把断裂的轮条摆在井边修。你们在边境走了一段时间，积下的疲惫开始影响每一次判断。',
      '院中的人有来自学苑的学生，也有跟随军团的教士，谁也无法一直靠好意忍着饥饿。你需要给队伍留出休息的时间，也要决定下一站先找军官还是先访村人。',
      '墙外有人练习节庆用的笛子，吹错了就从开头重来。屋里的伤者终于没有再被吵醒。'
    ],
    choices: [
      {
        text: '安排一夜轮班，让队伍充分休息',
        once: true,
        effects: [
          'rest long'
        ],
        result: '有人守门，有人烧水，你们轮流睡到了天亮。'
      },
      {
        text: '和车夫共修轮条，换取下一程帮助',
        once: true,
        effects: [
          'rep caravans +1',
          'gold -5'
        ],
        result: '修好的车轮被装回车轴，车夫答应替步行者留下位置。'
      },
      {
        text: '动身寻找莱耶娜失联的家人',
        goto: 'a1_13',
        effects: [
          'quest q_layena stage 2'
        ],
        result: '你们收起铺盖，沿着她最后一次收到消息的方向走去。',
        if: 'party.layena'
      },
      {
        text: '动身前往山路上新建的学舍',
        goto: 'a1_14',
        result: '你们收起铺盖，沿商路向山里走去。',
        if: '!party.layena'
      }
    ],
    shop: {
      name: '驿院药铺',
      blurb: '随队药师把干净的绷带和常用药摆在门边。',
      stock: [
        'healing_potion',
        'bandage',
        'antidote'
      ],
      markup: 1
    }
  },
  a1_13: {
    id: 'a1_13',
    title: '不能飞走的人',
    loc: '关外安置棚',
    date: '1553年8月',
    text: [
      '莱耶娜的家人被留在关外安置棚，门房愿意让她飞进去，却不让装着幼鸟与老人的车离开。军官要她先送一封未经说明的军信，才肯放行。',
      '莱耶娜知道那封信可能引来另一处征发，不愿拿别人的家换自己的家。老人替她理了理羽毛，说自己可以再等，却把咳嗽压得很低。',
      '你能与军官周旋，也能接下这段押送责任。把家属直接交给军官作担保，会让这位信使失去继续与你同行的理由。'
    ],
    choices: [
      {
        text: '打开安置棚所有关卡，让家属离开',
        goto: 'a1_14',
        effects: [
          'flag a1_god_camp',
          'flag layena_family_safe',
          'world shelter +3',
          'world pressure -3'
        ],
        result: '军官的亲兵把长矛排满门口，声称没有命令谁也不能离开。你拉开门，所有矛杆一起弯向地面。莱耶娜扶着老人走过门槛，亲兵退到两侧，整座棚里被扣作担保的人都带着行李离开了。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '用伤者通行凭据接走家属',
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
          text: '军官承认老人符合救护条件，你让车夫把整个家庭接出棚外。',
          effects: [
            'flag layena_family_safe',
            'approval layena +2'
          ],
          goto: 'a1_14'
        },
        fail: {
          text: '军官要求多一份保证，你留下一部分行装抵押，仍带走了他们。',
          effects: [
            'flag layena_family_safe'
          ],
          goto: 'a1_14'
        }
      },
      {
        text: '承担押车责任，把家属全部接走',
        goto: 'a1_14',
        effects: [
          'gold -20',
          'flag layena_family_safe',
          'world shelter +1'
        ],
        result: '你替车夫补足额外一程的工钱，莱耶娜陪着车慢慢走出关口。'
      },
      {
        text: '接受军官条件，把家属交给他作送信担保',
        goto: 'a1_14',
        effects: [
          'rep legion +2',
          'companion -layena',
          'flag layena_left'
        ],
        result: '莱耶娜收回地图，留在棚里陪家人，明确告诉你她不会再替这支队伍传信。'
      }
    ]
  },
  a1_14: {
    id: 'a1_14',
    title: '王后送来的教师',
    loc: '山路学舍',
    date: '1554年3月',
    text: [
      '新建的山路学舍收到一位教师与一箱工具，派遣信来自吉拉王后资助的学苑。孩子们学的第一件事是量水渠坡度，因为村里的麦田总在旱季缺水。',
      '陪同官员想把课程只留给登记在册的本地家庭，外来的归信者则认为他们也出了修屋的工。教师把工具摆在门外，等你帮她把争执讲清。',
      '如果只争论谁有资格，今天的水渠就没人量。附近的田主却已经派人等着，要把这位教师带去给自己家的孩子单独上课。',
      {
        if: 'flag.layena_family_safe',
        text: '莱耶娜的家人已被安全接出，幼鸟在学舍外学着展开羽翼，老人能坐在干燥的屋内休息。'
      },
      {
        if: 'flag.a1_god_camp',
        text: '安置棚被你放走的人已经回家，军官没能再把他们扣作人质。'
      }
    ],
    choices: [
      {
        text: '让参加修渠的家庭共同推选学徒',
        check: {
          skill: 'history',
          dc: 12,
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
          text: '你提出以共同劳作为依据，教师接下来自不同家庭的孩子，一起去了渠边。',
          effects: [
            'flag school_open',
            'world trust +1'
          ],
          goto: 'a1_15'
        },
        fail: {
          text: '田主不肯让步，你陪教师把公共课移到空地，暂时保住外来孩子的座位。',
          effects: [],
          goto: 'a1_15'
        }
      },
      {
        text: '先替公共课买下工具，不让田主截走教师',
        goto: 'a1_15',
        effects: [
          'gold -18',
          'flag school_open'
        ],
        result: '教师拿着工具走向水渠，孩子们跟上去，官员只能在旁监督当天的课程。'
      }
    ],
    first: [
      {
        if: 'flag.layena_family_safe',
        then: [
          'quest q_layena done'
        ]
      }
    ]
  },
  a1_15: {
    id: 'a1_15',
    title: '山道上的逃兵',
    loc: '学舍北侧山道',
    date: '1554年4月',
    text: [
      '一支脱离所属营地的武装队伍截住运粮人，声称自己替军团打过仗，沿途百姓理应供养他们。带头的人还穿着旧军袍，腰带却挂着抢来的学徒工具。',
      '山道狭窄，送粮的驮兽没法掉头。你看到一名逃兵盯着车上的药，他的同伴走路时一直拖着伤腿，掠夺之外也有他们不肯说的窘迫。',
      '对方已经拔刀，粮车后面是等着上课的孩子。你可以让他们放下兵器接受照料，也可以亲手把路夺回来。'
    ],
    choices: [
      {
        text: '截断逃兵冲锋，守住粮车',
        combat: {
          title: '山道截粮',
          intro: '两名逃兵拔刀冲向粮车，其中一人拖着伤腿，刀口仍对着车上的药。你得在狭窄的山道上拦住他们，粮车后面是等着上课的孩子。',
          enemies: [
            {
              id: 'man_at_arms',
              n: 2
            }
          ],
          specials: [
            {
              id: 'terrain',
              name: '松开路旁的空木架',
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
            goto: 'a1_16'
          },
          lose: {
            effects: [
              'hp 1',
              'world shelter -1',
              'flag a1_pass_lost'
            ],
            goto: 'a1_16'
          },
          fled: {
            effects: [
              'world pressure +1',
              'flag a1_pass_fled'
            ],
            goto: 'a1_16'
          }
        }
      },
      {
        text: '承诺救伤，要求他们交出抢来的工具',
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
          text: '伤兵先放下刀，其他人见同伴得到包扎，也把工具一件件摆回车上。',
          effects: [
            'world shelter +1'
          ],
          goto: 'a1_16'
        },
        fail: {
          text: '带头的人拒绝停手，你护着车队绕过他，送到的粮比预备少了一些。',
          effects: [],
          goto: 'a1_16'
        }
      }
    ]
  },
  a1_16: {
    id: 'a1_16',
    title: '共同守这一段路',
    loc: '学舍前的空地',
    date: '1554年4月',
    text: [
      '经历山道袭击后，附近居民与退役军人愿意组成一支混合守卫。军团出身的人懂列阵，罗祆乡民熟悉水路，豺狼人车夫能辨出夜里靠近的气味。',
      {
        if: 'flag.a1_pass_lost',
        text: '山道上被打倒的是你，赶来的乡民替你挡下最后几刀，逃兵抢走小半车粮才退去。'
      },
      {
        if: 'flag.a1_pass_fled',
        text: '你没能截住逃兵，他们抢走小半车粮才收手，粮车是后赶到的乡民护下来的。'
      },
      '他们缺的是一个约定：当上级要求先护本族或先护信众时，这支队伍该听谁的。你若要他们将来为共同生活承担风险，就必须现在拿出补给，并愿意替拒绝偏袒的守卫担责。',
      '阿米娜只能维持一支队伍的薪饷。你可以把它办成人人都能求助的护路队，也可以让军团接管，立刻得到正规的保护。'
    ],
    choices: [
      {
        text: '资助混合守卫，约定保护沿路所有居民',
        goto: 'a1_17',
        effects: [
          'flag oath_guard',
          'gold -20',
          'world accord +2',
          'rep legion -1',
          'item +s1551_oath'
        ],
        result: '守卫把不同颜色的肩带系在同一根木杆上，约好遇险时共同应召，护路队从此有了能执行的规矩。',
        req: 'gold >= 20',
        reqText: '需要20银钱，支付守卫的实际补给。'
      },
      {
        text: '让出一批救护补给，换共同守卫长期应召',
        goto: 'a1_17',
        effects: [
          'flag oath_guard',
          'item +s1551_oath',
          'world shelter -1',
          'rep commons -1',
          'world accord +2'
        ],
        result: '你把本要留给救护队的一批补给交给守卫，病房需要暂时缩减接诊，护路队则承诺长期承担共同守护。'
      },
      {
        text: '交给军团编管，先取得正规军的保护',
        goto: 'a1_17',
        effects: [
          'rep legion +2',
          'world shelter +1'
        ],
        result: '军官接过训练职责，商道很快恢复巡逻，守卫今后须先服从军团调令。'
      }
    ]
  },
  a1_17: {
    id: 'a1_17',
    title: '带书的人回来',
    loc: '学舍门前',
    date: '1554年5月',
    text: [
      '豺狼人教士沙雷克来到学舍，把新抄的书放在门口，请教师先读，不急着让学生念。他一路见过接纳，也见过有人把教义当成要求旁人低头的理由。',
      '他要跟你们一起走，看看书上的话怎样落到病房、关口和军营。{?party.kamala:迦摩罗|学舍的教师}问他若发现自己读错了会怎样，他回答会改，只是不愿被别人抢走开口的资格。',
      '孩子们围着他的袋子，以为里面还有糖。他翻出几块压碎的饼，分给孩子，再把书一册册拢好。'
    ],
    choices: [
      {
        text: '邀请沙雷克加入，让他自己讲信仰',
        goto: 'a1_18',
        effects: [
          'companion +sahrek',
          'quest q_sahrek start'
        ],
        result: '他背上书袋，先向教师道别，答应下次带来更容易读懂的抄本。',
        if: '!flag.sahrek_left && !party.sahrek'
      },
      {
        text: '支持他留在学舍，替他补足纸张',
        goto: 'a1_18',
        effects: [
          'gold -10',
          'rep faithful +1'
        ],
        result: '他留下教孩子识字，把下一处愿意接收信件的地址告诉你。'
      }
    ]
  },
  a1_18: {
    id: 'a1_18',
    title: '山上的病',
    loc: '学舍药棚',
    date: '1554年8月',
    text: [
      '暑热让山里的伤病变多，药棚外排满了人。几位祭司各自带来药材，却要求把自己的祈祷先念完，才把药分给等候的人。',
      '一名高烧病人已经听不清说话，家属争着替他答应。{?party.sahrek:沙雷克|随行教士}把水碗递到床边，觉得人若连拒绝的力气都没有，这样取得的信仰也没有意义。',
      '你需要把药送进病房，也需要让捐药的人知道自己在帮助什么。直接夺药能救眼前，却会断掉下一批供应。',
      {
        speaker: '沙雷克',
        text: '让他先退烧吧，等他醒了，我可以从头读给他听。',
        if: 'party.sahrek'
      }
    ],
    choices: [
      {
        text: '安排祭司在院外讲道，病房先领药',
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
          text: '你用病人的呼吸状况说明不能再等，祭司把药交给医者，讲道移到院外。',
          effects: [
            'world shelter +1',
            'world pressure -1'
          ],
          goto: 'a1_19'
        },
        fail: {
          text: '其中一位祭司仍不肯，你买下他的药让病人先用，留给自己采购的钱少了。',
          effects: [
            'gold -5'
          ],
          goto: 'a1_19'
        }
      },
      {
        text: '公开募药，让愿意捐的人直接交给医者',
        goto: 'a1_19',
        effects: [
          'gold -15',
          'rep commons +1'
        ],
        result: '车夫、学生和住户凑出一批急用药，病人得到照料，祭司也能自由留下讲道。'
      }
    ]
  },
  a1_19: {
    id: 'a1_19',
    title: '病床前的誓言',
    loc: '学舍药棚',
    date: '1555年1月',
    text: [
      {
        if: '!party.kamala',
        text: '迦摩罗没有随队，听说学舍药棚的事，她从共市病房赶了过来。'
      },
      '一位军团官员来到药棚，说捐药者愿意长期出钱，只要每位病人出院时都公开承认贾德教。迦摩罗把药碗放回桌上，要求他先听床上那位老人的意见。',
      '老人愿意感谢所有帮助过自己的人，却还想回乡祭拜祖先。官员说一句话就能换来更多人的药，何必在这种地方坚持。',
      '迦摩罗看着你，她可以与信徒同行，也愿意接受军人的保护，唯独不肯把药当作买走病人回答的筹码。'
    ],
    choices: [
      {
        text: '拒绝强迫誓言，继续寻找其他药源',
        goto: 'a1_20',
        effects: [
          'flag clinic_free',
          'approval kamala +2',
          'gold -15',
          'world pressure -1'
        ],
        result: '官员带走尚未交付的许诺，迦摩罗留下已经拿到的合法捐药，继续为老人换绷带。'
      },
      {
        text: '接受条件，要求病人出院时统一宣誓',
        goto: 'a1_20',
        effects: [
          'world shelter +2',
          'world pressure +2',
          'companion -kamala',
          'flag kamala_left'
        ],
        result: '迦摩罗收起自己的药箱，留在学舍另开不收誓言的病床，不再随你出行。'
      }
    ]
  },
  a1_20: {
    id: 'a1_20',
    title: '王后的院子',
    loc: '雄流城学苑别院',
    date: '1555年2月',
    text: [
      '你们在雄流城见到吉拉王后，她请教师带来修渠的工具，先问哪些还用得上，再听边境药棚的争执。赫曼特森坐在回廊里，听到征募命令被人滥用时，叫来主管官员解释。',
      '这对夫妻曾一起推动军队、田地与官署的改革，如今要处理的却是最普通的一辆药车怎样过门。王后没有许诺一切立刻改变，她让下一批教师先跟你的车走。',
      '等候的官员向你伸手，要收回那些不利于自己同僚的原始凭据。王后仍坐在院中，等你亲口回答。'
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
          'flag gd_from_a1'
        ],
        result: '你把现有事务交给可靠的人，独自走向贾达尔与他的军队。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '当面保留证据，请王后听完地方的情况',
        goto: 'a1_21',
        effects: [
          'rep raj +1',
          'world accord +1'
        ],
        result: '王后让你继续说，官员退到回廊外，教师得到了随车查访的许可。'
      },
      {
        text: '逐项说明军令怎样被变成私人的收费',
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
          text: '你把同一道命令在两处关口的不同用法摆出来，王后命人复核并保留证人。',
          effects: [
            'rep commons +1'
          ],
          goto: 'a1_21'
        },
        fail: {
          text: '有一份凭据已缺损，你承认不知道的部分，王后仍让教师跟你查访。',
          effects: [],
          goto: 'a1_21'
        }
      }
    ],
    first: [
      'codex jira',
      {
        if: 'flag.clinic_free',
        then: [
          'quest q_kamala done'
        ]
      }
    ]
  },
  a1_21: {
    id: 'a1_21',
    title: '白布覆盖的座位',
    loc: '雄流城学苑别院',
    date: '1555年秋',
    text: [
      '王后去世的消息传到学苑时，教师正在给新来的孩子分工具。你回到那座院子，看见她常坐的椅子蒙着白布，赫曼特森独自站在廊下，不再逐项问进展。',
      '办事处的人开始互相推诿，原先依靠王后亲自过问的拨款一批批停住。教师担心先遣散外来的孩子会少惹麻烦，孩子们还在门外等下一课。',
      '你无法替这位国王收回失去妻子的事实，却能让她已经做成的事继续留在人手里。',
      {
        speaker: '莱耶娜',
        text: '给教师的信我还能送。人不在了，路不用跟着关。',
        if: 'party.layena'
      }
    ],
    choices: [
      {
        text: '组织教师接续课程，暂时承担缺额',
        goto: 'a1_22',
        effects: [
          'flag queen_school_kept',
          'world shelter +1',
          'gold -15'
        ],
        result: '教师们重新打开教室，空椅子旁放着她让人送来的量渠工具。'
      },
      {
        text: '请国王授权学苑独立保管既有拨款',
        goto: 'a1_22',
        effects: [
          'rep raj +1',
          'world accord +1'
        ],
        result: '赫曼特森在奏请上亲自确认，教师带着许可回去，至少已有的课程不再等待转批。'
      }
    ],
    first: [
      'flag queen_dead',
      'codex queen_death'
    ]
  },
  a1_22: {
    id: 'a1_22',
    title: '山口来信',
    loc: '共市旧驿院',
    date: '1559年初',
    text: [
      '几年过去，共市的车棚换过一次屋顶，孩子长到能够独自把药罐送进屋。军团与罗阇的争执越来越多，最近一封来信终于明说：贾达尔的军队要进入山剌山口。',
      '你认识的商旅分走两条路，有人希望征服带来更公平的秩序，有人只想在军队抵达前把家人接走。阿米娜把能用的车辆集中到院中，问你是否愿意再带一程。',
      '从这里出发，送药就会经过真正的战阵。过去愿意在屋里谈话的人，很快可能隔着盾与箭再见。',
      {
        if: 'is.immortal',
        text: '你的容貌仍和初到共市时相同，当年追着药车跑的孩子已经能替你抬担架。他向你问候时改用了成年人的称呼，随后自然地把车绳交到你手上。'
      },
      {
        if: 'flag.a1_god_fire',
        text: '当年被你保住的车棚仍在接伤员，屋梁上没有那场火灾本该留下的断痕。'
      },
      {
        if: 'flag.school_open',
        text: '你保住的公共课程已经教出第一批能量渠的学徒。'
      }
    ],
    choices: [
      {
        text: '组织车队前往山口，先接走走不动的人',
        goto: 'a2_01',
        effects: [
          'quest q_main stage 3',
          'world shelter +1'
        ],
        result: '你们把药箱放到最容易取到的位置，车夫在出发前向家人交代了回信的地方。'
      }
    ],
    first: [
      'level 4',
      'codex invasion'
    ]
  }
};
