// s1127 / act1.js: scene data.
export const SCENES = {
  a1_01: {
    id: 'a1_01',
    title: '坐到同一间屋里',
    loc: '巨港城新朝会厅',
    date: '1128年',
    text: [
      '巨港城会厅里同时来了军官、地方长者与河港船主。贾埃雷尔还未入席，宫门统领瓦拉丹先把座位按旧官阶排好，地方人坐到最后，抱着伤臂的工匠只能站在门边。',
      '你从自己的出身来到这里，带着的可能是宫门军令、住户争议或河道经历。会谈若从谁能坐下就开始排除人，新皇再温和的话也很难传到街上。',
      '地方召集人苏缇朝你挪了挪椅子，请你先替仍站着的人争到一个能被听见的位置。',
      {
        if: 'flag.p_orders_known',
        text: '你能说清两道真实军令怎样彼此冲突，会厅里的人愿意让你先解释宫门的处境。'
      },
      {
        if: 'flag.p_workers_paid',
        text: '领到工钱的染坊工人也来了，他说明会厅曾经在皇位未定时先处理眼前的生活。'
      },
      {
        if: 'flag.p_common_berth',
        text: '共同旧埠的船工按约送来代表，两城的纷争没有封住这一处共同通路。'
      }
    ],
    choices: [
      {
        text: '按议题重新排座，让实际受影响者发言',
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
          text: '工匠坐到工程官旁边，船主也能直接问军需官，议题开始有了具体的人。',
          effects: [
            'world compact +1',
            'xp 15'
          ],
          goto: 'a1_02'
        },
        fail: {
          text: '军官拒绝全部改动，你让工匠坐在自己的位置，先听完他的请求。',
          effects: [
            'xp 5'
          ],
          goto: 'a1_02'
        }
      },
      {
        text: '让出座位，在门边替来者传话',
        goto: 'a1_02',
        effects: [
          'rep commons +1',
          'rep court -1'
        ],
        result: '门边的人得以坐下，瓦拉丹看见你留在他们之间，没有再赶人。'
      }
    ],
    first: [
      'quest q_city start',
      'codex sramaya'
    ],
    chapter: '第一幕 · 谁能开口',
    art: 'load_12'
  },
  a1_02: {
    id: 'a1_02',
    title: '日升皇帝',
    loc: '巨港城会厅正室',
    date: '1128年',
    text: [
      '贾埃雷尔进入会厅时，没有让人先念完长篇颂词。他问工匠的伤如何造成，又问负责工程的军官是否在场。这位新皇曾替父亲谈判，如今要面对自己也必须承担的命令。',
      '军官说伤来自赶工，若当时停下，宫廷的河埠就不能按期使用。贾埃雷尔要求先付医药与工钱，随后又说工程仍要继续。工匠听见赔付，却还不知道以后谁有权叫停危险的工作。',
      '塔塔卡坐在旁边，请你补上这一层没有被回答的问题。',
      {
        speaker: '塔塔卡',
        text: '既然你有这样的力量，更请把听见的人也当作能够自己决定的人。',
        if: 'is.god'
      }
    ],
    choices: [
      {
        text: '以调解经验让工人与军官分别说明执行责任',
        goto: 'a1_03',
        effects: [
          'world compact +1',
          'rep court +1'
        ],
        result: '你熟悉先让当事人说完的办法，新皇听见了工程本身与发令方式的不同问题。',
        tag: '出身',
        if: "origin == 'court'"
      },
      {
        text: '询问工人能否停止明显危险的施工',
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
          text: '新皇同意设立当场停工的办法，由工匠与工程官共同复核，宫廷不能只等受伤以后赔钱。',
          effects: [
            'flag stopwork_right',
            'world coercion -1',
            'xp 15'
          ],
          goto: 'a1_03'
        },
        fail: {
          text: '他仍担心有人借故拖工，你争取先在当前河埠试行，再拿结果复议。',
          effects: [
            'xp 5'
          ],
          goto: 'a1_03'
        }
      },
      {
        text: '请皇帝亲自查看受伤地点',
        goto: 'a1_03',
        effects: [
          'rep court +1',
          'world livelihood +1'
        ],
        result: '贾埃雷尔答应前往，工匠终于能把危险的位置指给发令者看。'
      }
    ],
    first: [
      'codex jaerel',
      'codex tataka'
    ],
    art: 'load_12'
  },
  a1_03: {
    id: 'a1_03',
    title: '军饷不能抢来',
    loc: '巨港城军营外市',
    date: '1128年',
    text: [
      '散会后，军营外市响起争吵。一批欠饷士兵闯进粮铺，要求商人先供饭，稍后再拿皇帝的承诺抵账。退伍者达拉试着劝人，却被推倒在粮袋旁。',
      '人群里还混着一个流民匪，他不是军人，只想借乱抢粮。士兵确实很久没有领到足额饷钱，粮铺主人也欠着运粮船工的工钱。瓦拉丹的副官站在远处，说只要士兵愿意改领统领的私人借饷，眼前的问题就会消失。',
      '你不能让饥饿变成抢掠的理由，也不能把放下刀的人继续留在没有饭的街上。',
      {
        if: 'flag.p_private_pay',
        text: '你认出曾在驿站接受私人借饷的军官，这次又是同一位副官替他们安排去处。'
      }
    ],
    choices: [
      {
        text: '锁住抢粮者的持刀手，把人隔在粮铺外',
        goto: 'a1_04',
        effects: [
          'world coercion -1',
          'rep commons +1',
          'unflag retreat_a1_03'
        ],
        result: '你凭训练控制住对方手腕，将刀压在柜沿，店主趁机把无武器的顾客带到后院。',
        tag: '职业',
        if: 'is.martial'
      },
      {
        text: '制住抢粮士兵，让达拉带其余人退开',
        combat: {
          title: '军营外市',
          intro: '欠饷的人群里混着一个流民匪，他抽出刀抢向粮袋，想趁乱把整家铺子的存粮拿走。你要先制住他，不让这场争吵变成抢掠，也不让达拉再被推倒。',
          enemies: [{ id: 'vagrant_bandit', n: 1 }],
          specials: [
            {
              id: 'terrain',
              name: '推开粮袋隔开持刀者',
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
              'world coercion -1',
              'unflag retreat_a1_03'
            ],
            goto: 'a1_04'
          },
          lose: {
            effects: [
              'hp 1',
              'world livelihood -1',
              'flag retreat_a1_03'
            ],
            goto: 'a1_04'
          },
          fled: {
            effects: [
              'world coercion +1',
              'flag retreat_a1_03'
            ],
            goto: 'a1_04'
          }
        }
      },
      {
        text: '让士兵先交刀，再公开领取紧急口粮',
        check: {
          skill: 'intimidation',
          dc: 12,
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
          text: '士兵放下刀，达拉带他们领饭，粮铺的损失由军需官当众认领。',
          effects: [
            'world livelihood +1',
            'xp 15',
            'unflag retreat_a1_03'
          ],
          goto: 'a1_04'
        },
        fail: {
          text: '带头者仍不肯退，你带商人与无武器的士兵从后门离开，先保住人。',
          effects: [
            'xp 5',
            'unflag retreat_a1_03'
          ],
          goto: 'a1_04'
        }
      }
    ],
    art: 'load_12'
  },
  a1_04: {
    id: 'a1_04',
    title: '曾经照令办事的人',
    loc: '外市修械棚',
    date: '1128年',
    text: [
      {
        if: 'flag.retreat_a1_03',
        text: '达拉与清醒的士兵护住粮铺后门，你带住户离开持刀者，官署随后接管救济发放。'
      },
      '太阳精灵军官瑟兰在修械棚里替达拉包扎。他见过贾赫的远征，也在贾埃雷尔手下服役，仍相信新皇可以改变许多事，却没有把自己的过去说得干净。',
      '瑟兰告诉你，他曾照令从一个缺粮村庄运走谷物。那时他只管交足份额，后来才得知村里有人因此死去。如今负责追究旧征粮的人正准备找证人，他希望你一起去听。',
      '他会带兵，也知道瓦拉丹如何把欠饷者变成私人部下，愿意与你同行，但不要求你先替他洗清责任。'
    ],
    choices: [
      {
        text: '邀请瑟兰同行，共同面对旧军留下的事',
        goto: 'a1_05',
        effects: [
          'companion +seran',
          'quest q_seran start'
        ],
        result: '瑟兰把修好的剑收回鞘里，约定涉及自己的旧事时也由证人先说。',
        if: '!party.seran && !flag.seran_left'
      },
      {
        text: '请他留守军营，先照看放下刀的士兵',
        goto: 'a1_05',
        effects: [
          'rep legion +1'
        ],
        result: '瑟兰答应守住紧急口粮的发放，与你约好以后在公开问询时再见。'
      }
    ],
    art: 'load_12',
    first: [
      'codex seran'
    ]
  },
  a1_05: {
    id: 'a1_05',
    title: '白天的集市',
    loc: '巨港城河埠市集',
    date: '1128年',
    text: [
      '河埠市集重新开了几排摊位，卖药的妇人不肯再接受来历不明的军中欠条。她丈夫替军队运过伤员，至今只拿到一个印，而收药材的人需要实钱。',
      '商旅行会的何澄愿意替摊贩担保，条件是只准从行会货船进货。几个穷摊主看着满车药草，已经动心。你可以在此补给，也可以先替他们问明担保的期限。',
      '市集的安稳来自人们愿意再把货摆出来，不能在下一道许可里全部变成一家人的财产。'
    ],
    choices: [
      {
        text: '要求担保写明期限与退出办法',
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
          text: '摊主获得结束担保的途径，何澄接受有限合作，药草终于摆上台面。',
          effects: [
            'rep guilds +1',
            'xp 15'
          ],
          goto: 'a1_06'
        },
        fail: {
          text: '条款仍有空隙，你提醒摊主先少量进货，不将全部铺面押进去。',
          effects: [
            'xp 5'
          ],
          goto: 'a1_06'
        }
      },
      {
        text: '先买日常补给，把货款直接付给摊主',
        goto: 'a1_06',
        effects: [
          'rep commons +1'
        ],
        result: '摊主用收到的钱结清今日运费，旁边等候的船工也能回去吃饭。'
      }
    ],
    shop: {
      name: '公开货价的补给摊',
      stock: [
        {
          id: 'healing_potion',
          price: 12
        },
        {
          id: 'bandage',
          price: 4
        },
        {
          id: 'antidote',
          price: 8
        }
      ]
    },
    art: 'load_12'
  },
  a1_06: {
    id: 'a1_06',
    title: '祭坛前的争论',
    loc: '巨港城公共庭院',
    date: '1128年',
    text: [
      '庭院里举行国丧后的追思，太阳信徒说贾赫的死不会使苏雷尔的光消失，高等哲学的教师则追问，若人必须先被征服才能听见真理，这真理究竟服务谁。',
      '围观者中有死者家属，也有曾受帝国保护的商人。祭司怕争论被当作亵渎，教师又怕沉默被当作承认征服正当，两边的人已经开始把孩子带离院子。',
      '你无需替所有人解决神学，先要让这场谈话能继续，并允许不愿参加的人安静离开。'
    ],
    choices: [
      {
        text: '请同路改革者共同保障辩论与离开的自由',
        goto: 'a1_07',
        effects: [
          'world trust +1',
          'rep court +1'
        ],
        result: '愿意改革的官员站到院门旁，祭司与教师都知道听众可以自由选择是否留下。',
        tag: '阵营',
        if: "faction == 'reform'"
      },
      {
        text: '区分悼念死者与承认征服正当性',
        check: {
          skill: 'religion',
          dc: 12,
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
          text: '祭司接受先完成追思再公开辩论，教师也撤下指责所有信徒的说法。',
          effects: [
            'world trust +1',
            'xp 15'
          ],
          goto: 'a1_07'
        },
        fail: {
          text: '双方仍难接受彼此用词，你划开两处活动空间，保证人能自由来去。',
          effects: [
            'xp 5'
          ],
          goto: 'a1_07'
        }
      },
      {
        text: '守住庭院出口，保护不愿参加的人',
        goto: 'a1_07',
        effects: [
          'world coercion -1',
          'rep commons +1'
        ],
        result: '离开的人没有被拦下，留下的听众也少了必须表态的恐惧。'
      }
    ],
    first: [
      'codex sunfaith',
      'codex philosophy'
    ],
    art: 'load_12'
  },
  a1_07: {
    id: 'a1_07',
    title: '谁的婚姻',
    loc: '巨港城家事会厅',
    date: '1129年',
    text: [
      '一对精灵与人类伴侣来到家事会厅，旧军官要求精灵随队迁居，地方家族又说人类一方若跟着走就失去继承。他们并不想离开，却被两边同时要求证明忠诚。',
      '负责听诉的人试着援引塔塔卡与贾埃雷尔的婚姻，家族长者立即说皇族是例外。那对伴侣听见自己的生活再次变成统治者的比附，渐渐不再开口。',
      '你要让他们直接说希望怎样生活，随后再让拥有权力的人解释为什么能拒绝。'
    ],
    choices: [
      {
        text: '应当事人邀请，以半精灵身份说明单一族属分类的局限',
        goto: 'a1_08',
        effects: [
          'world trust +1',
          'flag marriage_heard'
        ],
        result: '当事人请你一起作证，你说明不能只按一个族属替人决定家庭关系，两位伴侣随后自己陈述希望保留的生活。',
        tag: '种族',
        if: 'is.halfelf'
      },
      {
        text: '先听双方当事人的共同决定',
        check: {
          skill: 'insight',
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
          text: '他们说明自己的住处与责任，听诉者同意居留不能由军队或家族单方面取消。',
          effects: [
            'flag marriage_heard',
            'world trust +1',
            'xp 15'
          ],
          goto: 'a1_08'
        },
        fail: {
          text: '家族不断打断，你先让当事人单独陈述，保存不受威吓的答复。',
          effects: [
            'xp 5'
          ],
          goto: 'a1_08'
        }
      },
      {
        text: '提供临时住处，拒绝把两人分别送回各自家族',
        goto: 'a1_08',
        effects: [
          'world livelihood -1',
          'rep commons +1'
        ],
        result: '两人住进会厅客房，有限的床位少了两张，他们却获得了自己决定的时间。'
      }
    ],
    art: 'load_12'
  },
  a1_08: {
    id: 'a1_08',
    title: '虎人的书箱',
    loc: '家事会厅后院',
    date: '1129年',
    text: [
      '虎人法学者瓦妮抱着书箱走到院里，她刚才帮助那对伴侣整理陈述，知道旧规则里可以容纳什么，也知道许多限制只是强者不肯松手。',
      '她的妹妹缇娜独自经营染坊，正在遭遇相似的家族夺产。瓦妮没有要求你因为同情她就改判别人的案子，她想跟着你走遍各处实际执行规则的人，让一句允许留下的话不只停在会厅。',
      '书箱旁放着一根刻有施法记号的杖，她能用法术保护证人，却说服不了每一位守门人。'
    ],
    choices: [
      {
        text: '邀请瓦妮同行，检查承诺怎样落实',
        goto: 'a1_09',
        effects: [
          'companion +vani',
          'quest q_vani start'
        ],
        result: '瓦妮分出需要随身带的卷册，答应先问当事人的意愿，再谈替他们争取什么。',
        if: '!party.vani && !flag.vani_left'
      },
      {
        text: '请她留在会厅，为来访居民继续听诉',
        goto: 'a1_09',
        effects: [
          'rep cities +1'
        ],
        result: '瓦妮接受安排，将可联系的住处告诉你，妹妹的事仍会在公开会谈中提出。'
      }
    ],
    art: 'load_12',
    first: [
      'codex vani',
      'codex harimari'
    ]
  },
  a1_09: {
    id: 'a1_09',
    title: '睡得着的一夜',
    loc: '巨港城公共客舍',
    date: '1129年',
    text: [
      '客舍里终于不用按军人与居民分开煮饭，掌勺的老人仍会把肉留到最后，担心军官一来就要求优先。客舍的墙很薄，隔壁孩子睡着后，同行的人才开始谈今天的争执。',
      '你们可以整理装备，也可以围着炉火休息。每个人在皇帝面前都能说出原则，到了有限的床铺、饭锅与值夜安排上，原则需要重新变成能做的事。',
      '老人来问今夜由谁守门，几位受过帮助的住户愿意轮值，不想永远以客人的身份等人保护。'
    ],
    choices: [
      {
        text: '让住户共同轮值，自己休息恢复',
        goto: 'a1_10',
        effects: [
          'rest long',
          'world trust +1'
        ],
        result: '值夜的人分好时段，你们睡了一夜，清晨门口仍有人负责迎客。'
      },
      {
        text: '教住户辨认紧急警报和撤离路线',
        check: {
          skill: 'survival',
          dc: 12,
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
          text: '每人知道遇险先做什么，客舍能在守卫未到时先保护住客。',
          effects: [
            'world compact +1',
            'xp 15'
          ],
          goto: 'a1_10'
        },
        fail: {
          text: '路线记得不齐，你带大家实际走了一遍，晚饭虽然凉了，安排终于清楚。',
          effects: [
            'xp 5'
          ],
          goto: 'a1_10'
        }
      }
    ],
    art: 'load_12'
  },
  a1_10: {
    id: 'a1_10',
    title: '远处的皇帝',
    loc: '巨港城来使庭院',
    date: '1129年',
    text: [
      '一位来自盖邦的商人带来勒芒卡称帝的消息。勒芒卡在1128年囚禁了共同君主，自称白洪幸皇帝，这件事到达巨港城时，已经伴着不同版本的辩解。',
      '苏缇用它说明地方应摆脱帝国，另一位长者却指出，新地方皇帝也可能夺走旧盟友的权力。新朝官员想把这场争论简化成所有自治都会混乱，你看见来使听了以后握紧了茶碗。',
      '这则远地消息没有给你们一个可以照抄的答案，它提醒所有人，离开一位皇帝并不自动意味着不再有人称帝。',
      {
        if: 'flag.p_house_saved',
        text: '天楼木楼的一家人送来消息，他们重新住进修好的房屋，孩子已经不怕听见梯子挪动的声音。'
      },
      {
        if: 'flag.p_water_saved',
        text: '水闸的学徒恢复了工作，特意请来使带回他向共同救援者道谢的话。'
      },
      {
        if: 'flag.p_boat_saved',
        text: '被救回的小舟重新通行，老人仍与女孩一起往来河港，没有被那次剪绳赶走。'
      }
    ],
    choices: [
      {
        text: '分清已知事实与来使各自的推断',
        check: {
          skill: 'history',
          dc: 12,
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
          text: '你列明囚禁、称帝与仍未核实的传闻，双方不能再借未知内容给整片地方定罪。',
          effects: [
            'flag news_checked',
            'world compact +1',
            'xp 15'
          ],
          goto: 'a1_11'
        },
        fail: {
          text: '消息缺少关键见证，你保留不同说法，拒绝当场以传闻派兵。',
          effects: [
            'xp 5'
          ],
          goto: 'a1_11'
        }
      },
      {
        text: '请苏缇说明地方权力怎样被约束',
        goto: 'a1_11',
        effects: [
          'rep cities -1',
          'world compact +1'
        ],
        result: '苏缇承认召集人也应接受撤换，讨论从旗号转向谁能制止新一轮夺权。'
      }
    ],
    first: [
      'codex honsai',
      'level 3'
    ],
    art: 'load_12'
  },
  a1_11: {
    id: 'a1_11',
    title: '不准开口的证人',
    loc: '巨港城旧粮仓',
    date: '1129年',
    text: [
      '旧粮仓外，几名私兵正在驱散来作证的村人。问询旧征粮的会期已经公布，瓦拉丹的副官却说证人来历复杂，必须先由军方筛选。',
      '一个女人抱着丈夫留下的空粮袋，认出曾负责装车的军士。军士想让她进门，却被副官按住肩膀，提醒他饷钱从谁手里来。',
      '你若只把材料送到官署，证人仍会被挡在外面。这里需要有人实际守住通向听诉处的门。'
    ],
    choices: [
      {
        text: '击退私兵，护住证人进入问询院',
        combat: {
          title: '粮仓外的私兵',
          intro: '两名私兵挡在旧粮仓门前，刀已出鞘，不许村人进去作证。你要击退他们，护着那个抱空粮袋的女人走进问询院。',
          enemies: [
            {
              id: 'man_at_arms',
              n: 2
            }
          ],
          specials: [
            {
              id: 'terrain',
              name: '移开粮车迫使私兵散开',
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
              'flag witness_entered',
              'unflag retreat_a1_11'
            ],
            goto: 'a1_12'
          },
          lose: {
            effects: [
              'hp 1',
              'world livelihood -1',
              'flag witness_entered',
              'flag retreat_a1_11'
            ],
            goto: 'a1_12'
          },
          fled: {
            effects: [
              'world coercion +1',
              'flag witness_entered',
              'flag retreat_a1_11'
            ],
            goto: 'a1_12'
          }
        }
      },
      {
        text: '当众叫出副官的私人借饷关系',
        check: {
          skill: 'intimidation',
          dc: 13,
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
          text: '围观士兵不愿继续为私饷挡门，副官带人退开，证人走进院里。',
          effects: [
            'flag witness_entered',
            'rep legion -1',
            'xp 15',
            'unflag retreat_a1_11'
          ],
          goto: 'a1_12'
        },
        fail: {
          text: '副官否认指控，你让公开当值的城兵接手人群，证人迟些入院但没有被交给私兵。',
          effects: [
            'xp 5',
            'unflag retreat_a1_11'
          ],
          goto: 'a1_12'
        }
      }
    ],
    art: 'load_12'
  },
  a1_12: {
    id: 'a1_12',
    title: '旧命令留下的人',
    loc: '巨港城问询院',
    date: '1129年',
    text: [
      {
        if: 'flag.retreat_a1_11',
        text: '公开城兵赶来接住证人，你们退到问询院里，私兵仍控制外面的部分街道。'
      },
      '问询院里，村人讲述被运走的谷物与随后空下来的房屋。军方代表说当时整条补给线都很困难，若只追究某个执行者，就会让其他人不敢再服从军令。',
      '瑟兰也来了，无论是否与你同行，他都站在证人能看见的地方，承认自己带队装车。女人没有立刻原谅他，只要求军方归还能播下去的种粮，并公开承认死者没有藏粮抗命。',
      '贾埃雷尔派来的审理官请你说明，怎样才能既不把所有责任推给一名士兵，也不让每个人都躲进命令后面。',
      {
        speaker: '审理官',
        text: '你能保住证人，我就不必再用害怕有人报复作拖延的理由。',
        if: 'is.god'
      },
      {
        if: 'flag.witness_entered',
        text: '证人已经安全进入问询院，私人副官无法再把他们挡在门外。'
      }
    ],
    choices: [
      {
        text: '将发令、执行与补偿分别明确到责任者',
        check: {
          skill: 'investigation',
          dc: 13,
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
          text: '审理官重新传唤军需主管，同时决定先发种粮，瑟兰必须留下接受问询。',
          effects: [
            'world livelihood +1',
            'xp 15'
          ],
          goto: 'a1_13'
        },
        fail: {
          text: '旧命令有缺页，你要求先赔付已经证实的损失，继续追查上层责任。',
          effects: [
            'xp 5'
          ],
          goto: 'a1_13'
        }
      },
      {
        text: '支持村人直接陈述，不用军纪压下悲痛',
        goto: 'a1_13',
        effects: [
          'rep commons +1',
          'rep legion -1'
        ],
        result: '女人讲完丈夫最后一季的收成，审理官不能再把死者只写成补给数字。'
      }
    ],
    art: 'load_12'
  },
  a1_13: {
    id: 'a1_13',
    title: '瑟兰的选择',
    loc: '问询院后庭',
    date: '1129年',
    text: [
      '问询结束后，瓦拉丹的副官私下提出，只要证人改口说是歉收，军方就会迅速送去更多粮，瑟兰也能恢复升迁。他把粮与真相绑成一项交易，让拒绝的人看起来像在妨碍村庄。',
      '瑟兰没有替你决定。他说自己愿意承受处分，但害怕村人因坚持讲真话又受一次饥饿。女人站在院门处等结果，手里仍拿着那只空粮袋。',
      '你能争取公开补偿，也能接受军方方便的说法。这个决定会告诉瑟兰，你希望他成为什么样的同伴。'
    ],
    choices: [
      {
        text: '公开拒绝改证词，要求按裁决补偿村庄',
        goto: 'a1_14',
        effects: [
          'rep legion -2',
          'world trust +1',
          {
            if: 'party.seran',
            then: [
              'flag seran_answered',
              'quest q_seran done',
              'approval seran +2'
            ]
          }
        ],
        result: '审理官重新盖定裁决，村人无需改口也能领粮。瑟兰留下受问，{?party.seran:随后按约继续同行。|你们约好问询之后再见。}'
      },
      {
        text: '接受歉收说法，让军方立即送出粮食',
        goto: 'a1_14',
        effects: [
          'world livelihood +1',
          'world coercion +1',
          {
            if: 'party.seran',
            then: [
              'flag seran_left',
              'companion -seran'
            ]
          }
        ],
        result: '粮车出发了，女人却不肯接那份改写过的证词。瑟兰留在院中继续说明旧事{?flag.seran_left:，与你分开。|。}'
      }
    ],
    art: 'load_12'
  },
  a1_14: {
    id: 'a1_14',
    title: '修桥的人',
    loc: '巨港城南桥',
    date: '1130年',
    text: [
      '南桥修好以后，工头朱林带着工人来讨拖欠的工钱。官署说账款已经拨给行会，行会又说桥未经验收，双方都希望工人先回去等。',
      '朱林是烟州人，他的家族记得帝国围城，不愿替旧征服唱赞歌，也不肯把眼前的精灵邻居都推到河里。他见过你处理不同人的争议，希望一路查清谁在用新的承诺继续推脱旧债。',
      '他熟悉桥梁、堤岸与城里真正能动手的人，愿意离开工棚一段时间，与队伍一起办事。'
    ],
    choices: [
      {
        text: '邀请朱林同行，公开追问拖欠工钱的责任',
        goto: 'a1_15',
        effects: [
          'companion +zhulin',
          'quest q_zhulin start'
        ],
        result: '朱林把工棚交给副手，带上弓与修具，说明自己不会替任何一方掩盖伤害邻人的事。',
        if: '!party.zhulin && !flag.zhulin_left'
      },
      {
        text: '请朱林留守工区，先保证工人不会散去',
        goto: 'a1_15',
        effects: [
          'rep commons +1'
        ],
        result: '朱林答应继续召集工人，把能够联系他的渡口告诉了你。'
      }
    ],
    art: 'load_12',
    first: [
      'codex zhulin'
    ]
  },
  a1_15: {
    id: 'a1_15',
    title: '皇帝来到桥边',
    loc: '巨港城南桥',
    date: '1130年',
    text: [
      '贾埃雷尔到南桥查看拖欠，塔塔卡也来听工人说明。新皇问过行会与官署，发现两边都能拿出手续，却没有一方愿意先付钱。他要求当场从宫廷备用金赔付，再追究款项去了哪里。',
      '工人终于能把钱带回家，苏缇却问，下一次若皇帝不亲自来，工人该怎样办。贾埃雷尔停了一会儿，承认国家不可能靠他每次站到桥上。',
      '你能提出让地方共同监督的办法，也能先确保已经决定的补偿不会在下一处门口被扣下。'
    ],
    choices: [
      {
        text: '提出由工人、官署与地方各派人监督支付',
        check: {
          skill: 'persuasion',
          dc: 13,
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
          text: '新皇同意试行三方监督，承认每一方都能要求公开解释付款的拖延。',
          effects: [
            'world compact +2',
            'xp 15'
          ],
          goto: 'a1_16'
        },
        fail: {
          text: '官署担心程序太慢，你先争取让工人参加当前工程验收，保留扩大的可能。',
          effects: [
            'xp 5'
          ],
          goto: 'a1_16'
        }
      },
      {
        text: '亲自陪工人领款，拒绝先扣未说明的费用',
        goto: 'a1_16',
        effects: [
          'rep commons +1',
          'rep guilds -1'
        ],
        result: '工人领到实际可用的钱，何澄知道你不会只在桥边听完一句承诺就离开。'
      }
    ],
    art: 'load_12'
  },
  a1_16: {
    id: 'a1_16',
    title: '城军向谁守约',
    loc: '巨港城训练场',
    date: '1130年',
    text: [
      '训练场上，达拉召集了一批不愿再领私人借饷的士兵。他们可以成为城中公开当值的守卫，但需要有人承认他们同时对居民与朝廷负责，不能被统领的一封私令带走。',
      '瓦拉丹的副官反对这项安排，说军队只该有一条命令链。苏缇也有顾虑，若地方长者能单独控制城军，他们同样可能把武装用来赶走异己。',
      '你可以承担眼前的政治冲突，让城军公开守约：领共同供给，保护各族居民，遇到冲突由公开会谈裁决，不替私人绑人。'
    ],
    choices: [
      {
        text: '支持城军公开守约，承担朝廷与旧军的责难',
        goto: 'a1_17',
        effects: [
          'flag city_watch',
          'rep court -1',
          'rep legion -1',
          'world compact +2',
          'item +s1127_watch'
        ],
        result: '达拉带士兵当众重申职责，地方人将公粮送进营房。城军从此有了不依附瓦拉丹私饷的支撑。'
      },
      {
        text: '先记录不同方面的顾虑，继续争取常规授权',
        check: {
          skill: 'persuasion',
          dc: 13,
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
          text: '新皇同意增加公开听诉，但没有立即改变城军的指挥归属。',
          effects: [
            'rep court +1',
            'xp 15'
          ],
          goto: 'a1_17'
        },
        fail: {
          text: '副官拖延会期，达拉暂时维持现有防务，你保留以后查问的渠道。',
          effects: [
            'xp 5'
          ],
          goto: 'a1_17'
        }
      }
    ],
    art: 'load_12',
    first: [
      'codex civicwatch'
    ]
  },
  a1_17: {
    id: 'a1_17',
    title: '被扣下的孩子',
    loc: '巨港城宿卫家属院',
    date: '1130年',
    text: [
      '宿卫家属院里，有几名孩子被禁止离开。看守说父辈正在调任，家属留在这里是为了保障安全，孩子却已经多日见不到父母。',
      '一个男孩把写给父亲的信从门缝塞出，请你告诉他自己没有生病，只想回家。看守也有孩子，知道理由站不住脚，却怕失去瓦拉丹提供的额外饷钱。',
      '你还不能证明完整的谋杀网络，但可以先让这处扣押不再继续，并留下追问谁有权发令的实际见证。'
    ],
    choices: [
      {
        text: '打开所有扣押院门，让孩子与父母相见',
        goto: 'a1_18',
        effects: [
          'flag a1_god_hostages',
          'flag hostages_seen',
          'world coercion -3',
          'world livelihood +2'
        ],
        result: '看守扣着门闩，男孩仍把信举在门缝里。你让院墙上的锁全部松开，被困家属能直接走出去。门外的父母一一认回孩子，收私饷的看守放下钥匙，无法再用他们换任何人的服从。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '要求看守出示拘留家属的公开命令',
        check: {
          skill: 'investigation',
          dc: 13,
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
          text: '看守拿不出命令，同意由城中公开守卫带孩子回家，副官的名字留下了。',
          effects: [
            'flag hostages_seen',
            'world coercion -1',
            'xp 15'
          ],
          goto: 'a1_18'
        },
        fail: {
          text: '看守只出示含糊调令，你请新皇的接待官亲自到场，暂缓一切转移。',
          effects: [
            'xp 5'
          ],
          goto: 'a1_18'
        }
      },
      {
        text: '以自己的身份担保家属，先接人离开',
        goto: 'a1_18',
        effects: [
          'rep court -1',
          'world livelihood +1'
        ],
        result: '孩子走出家属院，父母得到消息后来接人，你被要求回答为什么干涉宿卫事务。'
      }
    ],
    art: 'load_12',
    first: [
      'codex private_armies'
    ]
  },
  a1_18: {
    id: 'a1_18',
    title: '试探公开守卫',
    loc: '巨港城工区',
    date: '1131年',
    text: [
      '工区忽然出现一群蒙面人，他们掀翻摊车，喊着要把外来精灵全部赶走。真正住在工区的人反而被推到后面，有人认出其中一人的靴子来自宿卫营。',
      '地方领袖急忙否认与袭击有关，副官却已经带兵赶到，说地方无法自治，只能恢复全面军管。火把落在晾布棚上，工人要先救下自己的生计。',
      {
        if: 'flag.city_watch',
        text: '达拉的城兵就守在工区口，蒙面人却从没有岗哨的侧巷涌进来，像是要看公开守卫肯不肯出手。'
      },
      '你能阻止这场袭击，也要让围观者看清暴力并不代表所有邻人的意思。'
    ],
    choices: [
      {
        text: '击退蒙面袭击者，护住工区住户',
        combat: {
          title: '工区纵火者',
          intro: '两名蒙面人从没有岗哨的侧巷冲进工区，一人点着了晾布棚。你要在火势蔓延前击退他们，护住真正住在这里的工人。',
          enemies: [
            {
              id: 'man_at_arms',
              n: 2
            }
          ],
          specials: [
            {
              id: 'terrain',
              name: '切断晾布绳遮住袭击者视线',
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
              'flag false_riot_seen',
              'unflag retreat_a1_18'
            ],
            goto: 'a1_19'
          },
          lose: {
            effects: [
              'hp 1',
              'world livelihood -1',
              'flag false_riot_seen',
              'flag retreat_a1_18'
            ],
            goto: 'a1_19'
          },
          fled: {
            effects: [
              'world coercion +1',
              'flag false_riot_seen',
              'flag retreat_a1_18'
            ],
            goto: 'a1_19'
          }
        }
      },
      {
        text: '组织住户共同灭火，揭穿冒名煽动',
        check: {
          skill: 'intimidation',
          dc: 13,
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
          text: '工人围住带头者，认出宿卫装备，副官无法再说这是整片地方共同叛乱。',
          effects: [
            'flag false_riot_seen',
            'world trust +1',
            'xp 15',
            'unflag retreat_a1_18'
          ],
          goto: 'a1_19'
        },
        fail: {
          text: '带头者逃走，你保住受困住户，让真正的地方代表当众否认袭击。',
          effects: [
            'xp 5',
            'unflag retreat_a1_18'
          ],
          goto: 'a1_19'
        }
      }
    ],
    art: 'load_12'
  },
  a1_19: {
    id: 'a1_19',
    title: '把怀疑说完整',
    loc: '巨港城会厅侧室',
    date: '1131年',
    text: [
      {
        if: 'flag.retreat_a1_18',
        text: '工人扑灭近处火势并救出住户，你们退回会厅，袭击者遗下的装备仍能供调查。'
      },
      '你把工区袭击与家属扣押的见闻放到同一场会谈里，没有直接宣称已经知道所有主谋。塔塔卡要求军方说明宿卫装备为何出现在蒙面人身上，瓦拉丹回答旧装备常被出售。',
      '新皇愿意查问，却不肯只凭一双靴子拘捕整队老兵。他既不愿回到父亲时代的连坐，也还没有看见私人指挥链的全貌。',
      '你需要保持问题的具体性，继续寻找能使行动合法而有效的证据，同时让已经救出的人不必再回到危险的院里。',
      {
        if: 'flag.hostages_seen',
        text: '已经离院的家属能独立作证，私人扣押再不能被说成从未发生。'
      },
      {
        if: 'flag.false_riot_seen',
        text: '工区留下的装备与见证者同时在场，调查不只依靠某一方的指责。'
      }
    ],
    choices: [
      {
        text: '限定调查对象，保留证人与装备链条',
        check: {
          skill: 'investigation',
          dc: 13,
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
          text: '新皇准许追查具体宿卫与借饷记录，避免把整族人或整营兵列为嫌疑。',
          effects: [
            'flag inquiry_open',
            'world compact +1',
            'xp 15'
          ],
          goto: 'a1_20'
        },
        fail: {
          text: '证物不足以追到顶层，你仍争取让证人由公开守卫保护。',
          effects: [
            'xp 5'
          ],
          goto: 'a1_20'
        }
      },
      {
        text: '优先保护证人，拒绝送回私人宿卫问询',
        goto: 'a1_20',
        effects: [
          'rep court -1',
          'world trust +1'
        ],
        result: '证人留在共同会厅，副官不能把他们独自带走，调查仍有继续的机会。'
      }
    ],
    art: 'load_12',
    first: [
      'codex source_conflicts'
    ]
  },
  a1_20: {
    id: 'a1_20',
    title: '改革还来得及',
    loc: '巨港城临河平台',
    date: '1131年',
    text: [
      '临河平台上，贾埃雷尔向你询问几年试行的结果。工人能领款、一些混居家庭能留下，公开听诉也真正改变过命令，但私人宿卫仍在扩张，地方人对朝廷的信心并不一致。',
      '塔塔卡提醒他，愿意听别人说话与愿意把权力交给别人，是两件同样需要做的事。新皇望着对岸的灯，承认自己仍怕一旦松开太多，父亲留下的帝国便会碎掉。',
      '你站在一个还有时间改变的时刻。凡人可以继续建立能接住权力的关系，神则已经有能力独自终止将来的谋杀与夺权。'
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
          'flag gd_from_a1'
        ],
        result: '你交接身边事务，独自走向武装与命令聚集的地方，决定亲手结束这场危机。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '继续组织地方与城军，让改革有实际支撑',
        goto: 'a1_21',
        effects: [
          'world compact +1'
        ],
        result: '你把下一次会谈安排到地方住户中，让愿意承担责任的人逐渐走到前面。'
      }
    ],
    art: 'load_12'
  },
  a1_21: {
    id: 'a1_21',
    title: '几年以后',
    loc: '巨港城南桥',
    date: '1131年末',
    text: [
      '南桥旁的孩子已经能独自跑过修好的桥面，第一批受伤工人有人回到工区，也有人换了不需扛重物的活。你们做过的选择留下不同的结果，不会因为帝国仍有问题就全部归零。',
      '达拉照看着士兵的住处，苏缇继续召集地方会议，何澄仍希望多管几段河道。瓦拉丹见到你时依然很有礼貌，还会替你扶起一辆陷进泥里的车。',
      '你已经知道，一个人能做具体的好事，也可能在同时准备把所有人的决定权收进自己手里。下一段路需要更清楚的组织与判断。',
      {
        speaker: '达拉',
        text: '你保住的人仍住在这里，我们会照约定把门守下去。',
        if: 'is.god'
      },
      {
        if: 'flag.stopwork_right',
        text: '南桥工人已经用过停工办法，发现危险时能够先离开桥面，随后由双方复核。'
      },
      {
        if: 'flag.marriage_heard',
        text: '得到直接发言机会的伴侣来办续住，守门人先问他们希望怎样生活。'
      }
    ],
    choices: [
      {
        text: '整理试行成果，让居民知道怎样继续使用',
        check: {
          skill: 'history',
          dc: 12,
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
          text: '工人和住户各自保留可执行的规则，新官员也难以假装这些安排从未存在。',
          effects: [
            'world compact +1',
            'xp 15'
          ],
          goto: 'a1_22'
        },
        fail: {
          text: '有些地方没有保留细节，你请当事人现场补讲，把未确定的部分明确留下。',
          effects: [
            'xp 5'
          ],
          goto: 'a1_22'
        }
      },
      {
        text: '回访受伤者与住户，先兑现仍欠的帮助',
        goto: 'a1_22',
        effects: [
          'world livelihood +1',
          'rep commons +1'
        ],
        result: '你把补给送到真正还缺东西的人手里，他们重新说出后续需要的安排。'
      }
    ],
    art: 'load_12'
  },
  a1_22: {
    id: 'a1_22',
    title: '下一次会谈',
    loc: '巨港城大道口',
    date: '1132年春',
    text: [
      '来自周边城市的代表陆续到达，他们不再满足于一次次请求皇帝开恩，想知道驻军、税收与道路能否由地方共同决定。朝廷也需要他们，长久的统治不可能只靠不断派出新军。',
      '瓦拉丹安排更多宿卫守住会谈院落，声称来者复杂，安全必须集中指挥。你见过这句话怎样变成扣押，也见过真实危险确实存在。',
      '队伍在大道口等你，下一幕将把曾经的一城试行推向更大的共同安排，而藏在里面的敌意也会随之靠近皇帝。'
    ],
    choices: [
      {
        text: '接待各城代表，开始跨城的共治会谈',
        goto: 'a2_01',
        effects: [
          'quest q_city done',
          'quest q_main stage 3'
        ],
        result: '你先让代表见到将负责守门的人，再带他们进入会厅。'
      }
    ],
    first: [
      'level 4'
    ],
    art: 'load_12'
  }
};
