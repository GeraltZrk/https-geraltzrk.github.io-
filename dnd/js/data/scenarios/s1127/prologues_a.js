// s1127 / prologues_a.js: scene data.
export const SCENES = {
  p_gate_01: {
    id: 'p_gate_01',
    title: '门内的死讯',
    loc: '天楼·旭日殿外门',
    date: '1127年12月',
    text: [
      '宫门里传来皇帝遇刺的消息时，你正在换岗。贾赫征服过许多国家，他的旗仍挂在门楼上，值守军官却已经取来两道相反的命令，一道要关门搜查，一道要让使者立即出城。',
      '院外有人等着接下夜班的家属，宫内则还在找失踪的侍从。你没有看见行刺的过程，也不能凭谁最后靠近寝殿就替他定罪。先决定这扇门怎样开，会影响许多人能否在惊乱里回家。',
      '老军士把横木交给你，问若两道命令都是真的，该让谁先走。'
    ],
    choices: [
      {
        text: '核实发令者，让两边值守共同作证',
        check: {
          skill: 'investigation',
          dc: 10,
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
          text: '你找齐传令的人，确认出城的是报丧使者，普通住户不在搜捕名单。',
          effects: [
            'flag p_orders_known',
            'xp 15'
          ],
          goto: 'p_gate_02'
        },
        fail: {
          text: '印记都是真的，你留下传令人姓名，先让无武器的家属离开。',
          effects: [
            'xp 5'
          ],
          goto: 'p_gate_02'
        }
      },
      {
        text: '先开侧门，让家属离开争执的宫门',
        goto: 'p_gate_02',
        effects: [
          'rep commons +1',
          'rep legion -1'
        ],
        result: '家属穿过侧门，军官要求你留下解释，你没有将他们重新叫回来。'
      }
    ],
    first: [
      'quest q_main start',
      'flag jaher_dead',
      'codex jaher'
    ],
    art: 'load_12'
  },
  p_gate_02: {
    id: 'p_gate_02',
    title: '谁仍能下令',
    loc: '宫门值房',
    date: '1127年12月',
    text: [
      '值房里堆着未发出的晚饭，军官要求每名士兵重新发誓，效忠下一位拥有皇印的人。有人问是否应该等贾埃雷尔正式接手，军官便命那人把佩刀放到桌上。',
      '那名士兵的哥哥死在征服天楼的围城中，他如今留下来娶了本地妻子。此时发誓的用词决定他是否要把妻子的街坊视为潜在敌人。他看着你，没有请求你替自己说全部的话。',
      '你可以要求军官说清效忠的对象，也可以先把佩刀还回去，让所有人听完同袍的疑问。'
    ],
    choices: [
      {
        text: '要求效忠词明确保护城中居民',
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
          text: '军官同意加上保护居民的职责，士兵拿回刀，在众人面前完成宣誓。',
          effects: [
            'world coercion -1',
            'xp 15'
          ],
          goto: 'p_gate_03'
        },
        fail: {
          text: '军官拒绝改词，你要求把拒绝理由记入值班报告，士兵暂留原岗。',
          effects: [
            'xp 5'
          ],
          goto: 'p_gate_03'
        }
      },
      {
        text: '把佩刀还给同袍，陪他承担问责',
        goto: 'p_gate_03',
        effects: [
          'rep legion -1',
          'rep commons +1'
        ],
        result: '士兵重新系好刀带，军官将你们一同列入问询，却不敢当场拘走两人。'
      }
    ],
    art: 'load_12'
  },
  p_gate_03: {
    id: 'p_gate_03',
    title: '借搜查之名',
    loc: '宫外住户街',
    date: '1127年12月',
    text: [
      '一队没有值班标记的人冲进宫外住户街，声称所有烟州人都要交出家里的刀具。他们先拿走炊具铺的银盒，又要把掌柜的女儿带进巷子盘问。',
      '你认得真正巡逻队的更换路线，这些人正在利用国丧抢东西。街口的人害怕一旦动手，就会被当成参与刺杀的同党。掌柜抓住门框，努力不让自己先拔出工具刀。',
      '你站到铺门前，让他把刀放下，转而面对堵在街上的武装者。'
    ],
    choices: [
      {
        text: '击退冒名搜查者，守住住户街',
        combat: {
          title: '住户街搜查',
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
              name: '掀开空货筐挡住巷口',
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
              'unflag retreat_p_gate_03'
            ],
            goto: 'p_gate_04'
          },
          lose: {
            effects: [
              'hp 1',
              'world livelihood -1',
              'flag retreat_p_gate_03'
            ],
            goto: 'p_gate_04'
          },
          fled: {
            effects: [
              'world coercion +1',
              'flag retreat_p_gate_03'
            ],
            goto: 'p_gate_04'
          }
        }
      },
      {
        text: '用换岗口令揭穿冒名者',
        check: {
          skill: 'intimidation',
          dc: 11,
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
          text: '你叫出真正的巡逻口令，几个冒名者先后退开，掌柜收回了被拿走的银盒。',
          effects: [
            'world coercion -1',
            'xp 15',
            'unflag retreat_p_gate_03'
          ],
          goto: 'p_gate_04'
        },
        fail: {
          text: '他们不肯答话，你带住户从后院撤开，留下的货物被抢走一部分。',
          effects: [
            'xp 5',
            'unflag retreat_p_gate_03'
          ],
          goto: 'p_gate_04'
        }
      }
    ],
    art: 'load_12'
  },
  p_gate_04: {
    id: 'p_gate_04',
    title: '楼上的灯',
    loc: '住户街木楼',
    date: '1127年12月',
    text: [
      {
        if: 'flag.retreat_p_gate_03',
        text: '邻居与公开巡逻兵赶来，你们保住掌柜和孩子，冒名者带走部分财物后逃散。'
      },
      '街角木楼在争乱中着了火，楼上住着刚生下孩子的精灵母亲与人类丈夫。邻人抬来梯子，犹豫着不敢靠近，因为有人喊那栋楼住着宫廷细作。',
      '丈夫抱着孩子站在窗边，母亲的腿被倒下的床架压住。他能把孩子递出来，自己却不肯先走。风把火推向楼梯，留给所有人的时间都不多。',
      '你让散布谣言的人退开，把梯脚压稳。楼上先传来孩子的哭声，随后是女人请丈夫别再等的声音。'
    ],
    choices: [
      {
        text: '抬起烧着的楼层，让一家人平安出来',
        goto: 'p_gate_05',
        effects: [
          'flag p_gate_god',
          'flag p_house_saved',
          'world livelihood +3'
        ],
        result: '木楼即将塌下，邻人还扶着梯子。你抬起手，火停在梁木之外，整层楼缓缓升起。父母带孩子从敞开的楼梯下来，喊细作的人看见自己的家也被隔开的火保住，终于放下了手中的石头。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '沿梯上楼，掀开压住人的床架',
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
          text: '你托起床架，丈夫扶着妻子走到窗前，邻人接住了一家三口。',
          effects: [
            'flag p_house_saved',
            'world livelihood +1',
            'xp 15'
          ],
          goto: 'p_gate_05'
        },
        fail: {
          text: '木梯震得厉害，你只能先扶住床架，后来的邻人帮忙把女人抬了出去。',
          effects: [
            'xp 5'
          ],
          goto: 'p_gate_05'
        }
      },
      {
        text: '拆下铺门作踏板，救出整家人',
        goto: 'p_gate_05',
        cost: { gold: 8 },
        effects: [
          'flag p_house_saved'
        ],
        result: '店主同意拆门，稳固的踏板撑住救援的人，整家人被送到街上。'
      }
    ],
    art: 'load_12'
  },
  p_gate_05: {
    id: 'p_gate_05',
    title: '新皇的名字',
    loc: '临时军议院',
    date: '1128年初',
    text: [
      '临时军议院收到确认：贾埃雷尔将接过父亲的皇位。这个曾替远征谈判的皇子，在巨港城有自己的关系与治国打算。有人期待他继续征服，也有人只希望不用再因一个姓氏失去家。',
      '统领瓦拉丹来挑选前往新朝的人员。他穿着朴素的军袍，先问伤员是否领到饭，再要求所有人记住，命令不能被街上的意见拖住。',
      '他提出带你去巨港城，理由是你既知道宫门规矩，也知道怎样与本地人说话。'
    ],
    choices: [
      {
        text: '接受调任，提出居民申诉必须随队呈报',
        goto: 'p_gate_06',
        effects: [
          'rep court +1',
          'world compact +1'
        ],
        result: '瓦拉丹准你带上申诉材料，提醒你到了新皇面前要分清轻重。'
      },
      {
        text: '查问调任者能否保留在城中的家庭',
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
          text: '他同意先让家属自行决定去留，老军士终于愿意替你办交接。',
          effects: [
            'world trust +1',
            'xp 15'
          ],
          goto: 'p_gate_06'
        },
        fail: {
          text: '他只肯保证路上安全，你把未获答复的家庭问题带给新朝。',
          effects: [
            'xp 5'
          ],
          goto: 'p_gate_06'
        }
      }
    ],
    art: 'load_12',
    first: [
      'codex phoenix',
      'codex varadan'
    ]
  },
  p_gate_06: {
    id: 'p_gate_06',
    title: '不是一座空城',
    loc: '天楼南门外',
    date: '1128年初',
    text: [
      '离城前，你看见修屋的工匠重新打开铺面，河边的船仍在接客。贾赫死了，天楼却没有变成一座没有人的废墟，居民还要面对与北渡港的冲突和即将到来的封锁。',
      '一个本地守门人问，帝国的人离开以后，会不会再回来要求所有人替他们报仇。他的弟弟在旧围城中失去一只手，如今也在帮精灵邻居修屋。',
      '你不能替未见过的新皇许下一切，至少可以把眼前已经共同做成的事带到他面前。'
    ],
    choices: [
      {
        text: '说明自己见过的互助，拒绝族群连坐',
        check: {
          skill: 'persuasion',
          dc: 10,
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
          text: '守门人让你把弟弟的名字带给新朝，要求帝国承认本地人也在守住城市。',
          effects: [
            'rep cities +1',
            'xp 15'
          ],
          goto: 'p_gate_07'
        },
        fail: {
          text: '他仍不相信新朝，你接受他的怀疑，把话原样留在自己的陈述里。',
          effects: [
            'xp 5'
          ],
          goto: 'p_gate_07'
        }
      },
      {
        text: '留下部分工钱，补回被拆的街屋',
        goto: 'p_gate_07',
        cost: { gold: 10 },
        effects: [
          'rep commons +1'
        ],
        result: '工匠买到新的木料，你离开时听见铺门重新安上的声音。'
      }
    ],
    art: 'load_12'
  },
  p_gate_07: {
    id: 'p_gate_07',
    title: '七岁的继承者',
    loc: '南行驿站',
    date: '1128年初',
    text: [
      '驿站的军官争论西方皇族的未来，有人拿贾赫的女儿杰西丝开玩笑，把一整套野心安在这个孩子身上，旁人跟着笑。你提醒他们，她在父亲遇刺时只有七岁，不可能亲自布置东部的每一步。',
      '瓦拉丹没有参加玩笑。他说皇族总需要能替他们作主的人，等他们成年以后，也未必愿意收回这些人手里的权力。',
      '你看见刚才发笑的军官停止说话。调任名单上，愿意接受瓦拉丹私人借饷的人被画了记号。'
    ],
    choices: [
      {
        text: '看清借饷与私人服从之间的关系',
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
          text: '你发现借饷的人都被安排在同一位副官手下，欠债正在变成另一条指挥链。',
          effects: [
            'flag p_private_pay',
            'xp 15'
          ],
          goto: 'p_gate_08'
        },
        fail: {
          text: '军官收起名单，你只记住谁开始避开同袍，日后还需要实物证据。',
          effects: [
            'xp 5'
          ],
          goto: 'p_gate_08'
        }
      },
      {
        text: '拒绝私人借饷，保留公开领饷的身份',
        goto: 'p_gate_08',
        effects: [
          'rep legion +1',
          'rep court -1'
        ],
        result: '你在名单旁划掉自己的请求，瓦拉丹接受了这个答案，却记住了你。'
      }
    ],
    art: 'load_12',
    first: [
      'codex jexis'
    ]
  },
  p_gate_08: {
    id: 'p_gate_08',
    title: '把门交出去',
    loc: '巨港城外道',
    date: '1128年',
    text: [
      '巨港城的河港终于出现在大道尽头，你把天楼宫门的值守牌交给接任者，换来新朝会厅的临时通行许可。两地之间的路走了很久，死讯在沿途已经变成许多不一样的说法。',
      '城外的人等着要求退回征粮，军官等着补领薪饷，来使则带着地方统治者的条件。你从前只需要判断谁能进门，如今必须听见他们为什么要来。',
      '通往会厅的石阶没有卫兵整齐的队列，人们站得很近，也没人肯轻易让出位置。'
    ],
    choices: [
      {
        text: '进入巨港城，听清最先来到的人要什么',
        goto: 'a1_01',
        effects: [
          'world compact +1'
        ],
        result: '你把佩刀留在可见的位置，走到等候者之间。'
      }
    ],
    first: [
      'level 2',
      'quest q_main stage 2'
    ],
    art: 'load_12'
  },
  p_court_01: {
    id: 'p_court_01',
    title: '会厅没有空椅',
    loc: '巨港城公共会厅',
    date: '1127年末的消息到达后',
    text: [
      '会厅里正在争一处染坊的归属，报丧使者突然进门，说贾赫在天楼遇刺。几个地方长者起身要走，租下染坊的女人却拉住椅背，问皇帝死了是否就没人处理欠下的工钱。',
      '你受街坊推举调解这些事，没有军队，也不是新王。坐在桌边的人依然需要今天的答复，他们不可能等整个帝国决定完继承才回家吃饭。',
      '使者把湿斗篷搭在门边，告诉你贾埃雷尔正在召集巨港城的代表，希望这些尚未解决的问题不要被国丧盖过去。'
    ],
    choices: [
      {
        text: '先分清工钱与坊产，处理眼前的欠薪',
        check: {
          skill: 'investigation',
          dc: 10,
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
          text: '你找到已经交货的布样，坊主同意先付工钱，产权争议另议。',
          effects: [
            'flag p_workers_paid',
            'world livelihood +1',
            'xp 15'
          ],
          goto: 'p_court_02'
        },
        fail: {
          text: '旧账残缺，你请双方各交出能作证的人，先让工人领走口粮。',
          effects: [
            'xp 5'
          ],
          goto: 'p_court_02'
        }
      },
      {
        text: '用会厅备用粮抵付工人当日生活',
        goto: 'p_court_02',
        effects: [
          'world livelihood +1',
          'rep cities -1'
        ],
        result: '工人拿到粮，长者要求你解释储粮为何没有等新朝批示。'
      }
    ],
    first: [
      'quest q_main start',
      'flag jaher_dead',
      'codex jaher',
      'codex jaerel'
    ]
  },
  p_court_02: {
    id: 'p_court_02',
    title: '谁能坐在桌旁',
    loc: '巨港城会厅侧院',
    date: '1128年初',
    text: [
      '地方长者重新回来，要求派往新朝的代表只从本地有地产的家族里选。他们担心帝国军官只听富人的话，便想先让自己看上去同样有分量。',
      '给会厅烧水的混血青年问，租房的人是否也能推选发言者。他母亲在河港工作，父亲曾随军留下，两个家庭都不肯替他承认全部的归属。',
      '你熟悉这些长者，他们有的确实替街坊挡过征粮，眼下却准备将最需要开口的人留在院外。'
    ],
    choices: [
      {
        text: '说明租户与工人的生计也构成地方责任',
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
          text: '长者答应让他们推选一位发言者，青年跑去通知河港的人。',
          effects: [
            'world compact +1',
            'xp 15'
          ],
          goto: 'p_court_03'
        },
        fail: {
          text: '他们暂不增加席位，你邀请青年随自己旁听，保留当场提问的机会。',
          effects: [
            'xp 5'
          ],
          goto: 'p_court_03'
        }
      },
      {
        text: '让出自己的发言时段给租户代表',
        goto: 'p_court_03',
        effects: [
          'rep cities -1',
          'rep commons +1'
        ],
        result: '青年得到一段不能被随意打断的发言时间，长者开始重新安排议程。'
      }
    ],
    first: [
      'codex mixed_homes'
    ]
  },
  p_court_03: {
    id: 'p_court_03',
    title: '锁住的水闸',
    loc: '巨港城支渠',
    date: '1128年初',
    text: [
      '支渠的闸门被地方富户锁住，染坊和下游住户都取不到水。富户说旧帝国发过独占许可，既然皇帝死了，更应由有能力守住水的人决定分配。',
      '闸后的积水已经漫过工人的膝盖，一名修理学徒被绳轮绊住，身边的水还在上涨。工头朱林赶来帮忙，却没有那把钥匙。',
      '你知道即使先把人救出，水闸该由谁控制的问题仍会留在桌上，但眼前不能让争论比水涨得更快。'
    ],
    choices: [
      {
        text: '停住水流与绳轮，带学徒走上干地',
        goto: 'p_court_04',
        effects: [
          'flag p_court_god',
          'flag p_water_saved',
          'world livelihood +3'
        ],
        result: '水已经压住学徒的肩，朱林无法把人拉动。你让水停在闸壁前，绳轮自行退回，学徒沿干净的台阶走上岸。富户举着钥匙，却看见所有住户都已能取水，再无法用这把锁决定谁活下去。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '卡住绳轮，沿闸壁救出学徒',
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
          text: '你固定转轮，朱林把学徒抱上岸，工人趁机打开了闸。',
          effects: [
            'flag p_water_saved',
            'world livelihood +1',
            'xp 15'
          ],
          goto: 'p_court_04'
        },
        fail: {
          text: '绳轮突然回转，你与朱林改从侧栏拖人，学徒得救，闸门仍需修理。',
          effects: [
            'xp 5'
          ],
          goto: 'p_court_04'
        }
      },
      {
        text: '砸开锁链，承担修闸的费用',
        goto: 'p_court_04',
        cost: { gold: 10 },
        effects: [
          'flag p_water_saved'
        ],
        result: '水从侧道流开，学徒被救上岸，富户拿着断锁跟你去会厅申诉。'
      }
    ]
  },
  p_court_04: {
    id: 'p_court_04',
    title: '帝国的许可',
    loc: '巨港城会厅',
    date: '1128年初',
    text: [
      '富户把旧许可铺在桌上，上面确有征服时代官署的印。他替军队供过粮，因此得到水闸和附近磨坊的一部分收益，长者们不愿轻易推翻旧文书。',
      '朱林把湿透的学徒衣服放在一边，只问这份许可是否也准许主人把人锁在水里。新皇的使者听完，承认自己没有权力替每一份旧恩赏作最后裁决。',
      '你可以证明实际危害，或者先组织邻里共同守闸，让问题在皇权交接期间也有人承担。'
    ],
    choices: [
      {
        text: '分开旧收益与危害住户的行为',
        check: {
          skill: 'history',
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
          text: '许可没有授予危害住户的权力，富户必须先撤锁，收益问题留待复议。',
          effects: [
            'world coercion -1',
            'xp 15'
          ],
          goto: 'p_court_05'
        },
        fail: {
          text: '旧措辞模糊，你让使者将争议呈报，同时保留临时取水通路。',
          effects: [
            'xp 5'
          ],
          goto: 'p_court_05'
        }
      },
      {
        text: '召集工人轮守水闸，拒绝再上私锁',
        goto: 'p_court_05',
        effects: [
          'rep guilds -1',
          'rep commons +1'
        ],
        result: '工人建立轮班，富户失去独自关闸的能力，但仍可在会厅提出请求。'
      }
    ]
  },
  p_court_05: {
    id: 'p_court_05',
    title: '会厅门外的刀',
    loc: '巨港城市集',
    date: '1128年初',
    text: [
      '你离开会厅，富户雇来的打手挡住通往市集的路。他们没有要杀你的意思，却准备折断一只手，让其他调解人明白撤锁意味着什么。',
      '卖果子的老人把孩子拉到车后，旁边的巡逻兵假装没看见。你今天的判断若只在会厅里面有效，水闸明天仍会被锁起来。',
      '朱林站在街角，手里握着做工的木槌，等你决定是否需要他叫来工人。'
    ],
    choices: [
      {
        text: '挡住打手，保住会厅公开裁决的路',
        combat: {
          title: '市集威吓',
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
              name: '拉倒空车阻断包围',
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
              'unflag retreat_p_court_05'
            ],
            goto: 'p_court_06'
          },
          lose: {
            effects: [
              'hp 1',
              'world livelihood -1',
              'flag retreat_p_court_05'
            ],
            goto: 'p_court_06'
          },
          fled: {
            effects: [
              'world coercion +1',
              'flag retreat_p_court_05'
            ],
            goto: 'p_court_06'
          }
        }
      },
      {
        text: '叫来见证者，使巡逻兵不能继续旁观',
        check: {
          skill: 'intimidation',
          dc: 11,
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
          text: '街坊围到街边，巡逻兵终于介入，打手不得不收起兵器。',
          effects: [
            'rep commons +1',
            'xp 15',
            'unflag retreat_p_court_05'
          ],
          goto: 'p_court_06'
        },
        fail: {
          text: '巡逻兵只肯把你带离，富户的人仍在市集徘徊，你记下他们的脸。',
          effects: [
            'xp 5',
            'unflag retreat_p_court_05'
          ],
          goto: 'p_court_06'
        }
      }
    ]
  },
  p_court_06: {
    id: 'p_court_06',
    title: '塔塔卡的来客',
    loc: '巨港城临时朝廷',
    date: '1128年',
    text: [
      {
        if: 'flag.retreat_p_court_05',
        text: '朱林叫来工人隔开追兵，你带同伴脱离包围，会厅的裁决仍需继续争取执行。'
      },
      '朝廷院里来了一位虎人女官，带来贾埃雷尔主要配偶塔塔卡的邀请。她听说水闸争议，想让当地调解者在新皇的会谈中讲清事情怎样影响住户。',
      '等候的贵族把这当成新皇亲近当地家族的姿态，有人已经在讨论谁能借婚姻得官。你手里的材料却来自一个差点溺死的学徒，不能只被摆成礼仪上的装饰。',
      '女官请你先把要说的话告诉她，省得进了院子才发现谁都只愿讲恭维。'
    ],
    choices: [
      {
        text: '说明水闸争议，要求听见工人自己的话',
        goto: 'p_court_07',
        effects: [
          'rep court +1',
          'world compact +1'
        ],
        result: '女官答应安排工人发言，特意把接待椅搬到不必跪着说话的位置。'
      },
      {
        text: '询问会谈之后由谁保证执行',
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
          text: '她解释朝廷与地方守卫会分别承担职责，承认只听诉不够。',
          effects: [
            'rep cities +1',
            'xp 15'
          ],
          goto: 'p_court_07'
        },
        fail: {
          text: '她暂时答不出全部安排，你将执行问题列为进见时第一件事。',
          effects: [
            'xp 5'
          ],
          goto: 'p_court_07'
        }
      }
    ]
  },
  p_court_07: {
    id: 'p_court_07',
    title: '旧画像搬下来',
    loc: '会厅门廊',
    date: '1128年',
    text: [
      '会厅修缮时，有人要把贾赫的画像扔进火里，也有人要求立即换上新皇的肖像。曾在征服中失去亲人的住户说，他们不想每天进门都先看见征服者。',
      '保管画像的老看守担心这会被新朝当成叛乱。他没有替贾赫打过仗，只是被雇来保管会厅，昨夜却被人骂成同谋。',
      '你要安排一块让居民能自在开口的地方，也要避免把对旧王朝的愤怒交给一个守门老人承受。'
    ],
    choices: [
      {
        text: '区分公共陈设与对看守的问责',
        check: {
          skill: 'persuasion',
          dc: 10,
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
          text: '众人同意将画像收入库房，门廊改放修渠图，看守继续领薪。',
          effects: [
            'world trust +1',
            'xp 15'
          ],
          goto: 'p_court_08'
        },
        fail: {
          text: '争执没有立即停下，你先把画像保存在侧室，请双方明天再议。',
          effects: [
            'xp 5'
          ],
          goto: 'p_court_08'
        }
      },
      {
        text: '腾出门廊给住户议事，自己承担陈设变更',
        goto: 'p_court_08',
        effects: [
          'rep court -1',
          'rep commons +1'
        ],
        result: '椅子搬进门廊，居民能坐下来谈修屋，看守不再替旧画像挨骂。'
      }
    ]
  },
  p_court_08: {
    id: 'p_court_08',
    title: '带着没有解决的问题',
    loc: '巨港城新朝会厅',
    date: '1128年',
    text: [
      '新皇会谈的日子到了，你没有带一份赞颂城市安宁的报告，身后跟着水闸工人、租户代表和负责巡街的人。他们彼此不全认同，却都知道有些事不能继续等。',
      '苏缇从地方长者中走出来，提醒你别让皇帝把一次听诉当成所有人的效忠。她愿意与你合作，也要保留地方自己决定的空间。',
      '你向她点头，推开会厅门，看见宫门值守者与河港船户也已经到了。'
    ],
    choices: [
      {
        text: '让不同的来者坐下，开始今天的会谈',
        goto: 'a1_01',
        effects: [
          'world compact +1'
        ],
        result: '你给工人和租户留出相邻座位，让他们能直接回应台上的话。'
      }
    ],
    first: [
      'level 2',
      'quest q_main stage 2'
    ]
  }
};
