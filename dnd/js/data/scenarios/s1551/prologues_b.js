// s1551 / prologues_b.js: scene data.
export const SCENES = {
  p_convert_01: {
    id: 'p_convert_01',
    title: '父辈的灯',
    loc: '西境皈依者聚落',
    date: '1551年3月',
    text: [
      '聚落正在为一位老车夫办葬礼。他年轻时跟随家人归信贾德教，后来替许多种族赶过车，如今棺前放着的是他磨光的缰绳与一本翻旧的祈祷书。',
      '你是这片归信者群落养大的人，知道长辈为何珍惜获得姓名、工钱和尊重的日子。来主持仪式的教士却说，葬礼最好别让仍守旧信仰的亲属站到前排。',
      '死者的妹妹已经走了很远的路，手上还拿着替他修好的手套。她望着棺材，等你替她找一个能站住的位置。'
    ],
    choices: [
      {
        text: '把亲属领到棺旁，让她亲自告别',
        goto: 'p_convert_02',
        effects: [
          'world trust +1',
          'rep faithful -1'
        ],
        result: '她把手套放在缰绳旁，教士停了一下，继续念完祷词。'
      },
      {
        text: '请教士用接纳之义解释亲属的位置',
        check: {
          skill: 'religion',
          dc: 10,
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
          text: '教士改口请亲属靠近，站在后排的人也让出了一条路。',
          effects: [
            'rep faithful +1'
          ],
          goto: 'p_convert_02'
        },
        fail: {
          text: '教士不愿改变安排，你陪亲属等到仪式结束，再让她独自告别。',
          effects: [],
          goto: 'p_convert_02'
        }
      }
    ],
    first: [
      'quest q_main start',
      'codex jadd'
    ],
    chapter: '序章 · 灯下的亲属'
  },
  p_convert_02: {
    id: 'p_convert_02',
    title: '共桌的座位',
    loc: '聚落饭棚',
    date: '1551年3月',
    text: [
      '葬礼后的饭棚摆着几张长桌，刚来的商人把空凳移开，免得自己的货箱紧挨豺狼人。负责招待的人又把凳子推回去，双方谁也不肯先坐下。',
      '你知道商人曾在路上被另一群豺狼人抢过，伤疤还留在手臂。你也知道坐在这里的人替他搬过沉重的箱子，不能用一群人的伤害惩罚另一群人。',
      '锅里的汤快凉了，孩子们不明白为什么大人拿着碗站着。一个孩子试着搬凳，凳脚擦过地面，所有人都看向她。'
    ],
    choices: [
      {
        text: '请孩子们先坐，把饭逐份送过去',
        goto: 'p_convert_03',
        effects: [
          'world shelter +1'
        ],
        result: '孩子吃起了饭，大人不得不跟着坐下，商人仍把货箱放在自己脚边。'
      },
      {
        text: '让商人与搬货人约定各自担心的事',
        check: {
          skill: 'insight',
          dc: 11,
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
          text: '商人说出遇袭的经过，搬货人也明确要求按约付钱，两人终于能坐在同一张桌旁。',
          effects: [
            'world trust +2'
          ],
          goto: 'p_convert_03'
        },
        fail: {
          text: '商人不愿谈伤口，你把桌子拉开一点，让每个人先吃上热饭。',
          effects: [
            'hp -2'
          ],
          goto: 'p_convert_03'
        }
      }
    ]
  },
  p_convert_03: {
    id: 'p_convert_03',
    title: '另一次证明',
    loc: '聚落征募棚',
    date: '1551年3月',
    text: [
      '军团征募官来到聚落，答应给押车者正常的薪饷。他检查你的行李时看见亲属留下的旧饰物，要求你把它扔进火里，再领军团的路凭。',
      '火盆里已经有几件粗陋的铜饰，持有它们的人早已改宗，只是不愿忘掉亲人。旁边一名年轻教士攥着书，像是想说什么，又担心在军官面前失礼。',
      '你要的是出门做事的机会。眼前这场证明却要你公开否定一段自己的生活。'
    ],
    choices: [
      {
        text: '请征募官指出必须焚物的教义依据',
        check: {
          skill: 'religion',
          dc: 11,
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
          text: '年轻教士翻出接纳的篇章，征募官承认自己的要求不在军令之中。',
          effects: [
            'world pressure -1'
          ],
          goto: 'p_convert_04'
        },
        fail: {
          text: '征募官不肯争辩，你把饰物交给亲属保管，空手领到路凭。',
          effects: [],
          goto: 'p_convert_04'
        }
      },
      {
        text: '把饰物留给亲属，接受这份差使',
        goto: 'p_convert_04',
        effects: [
          'rep legion +1'
        ],
        result: '你没有烧掉它，亲属把它系回旧盒，等你回来时还会在。'
      }
    ]
  },
  p_convert_04: {
    id: 'p_convert_04',
    title: '旧群的袭击',
    loc: '聚落外的车道',
    date: '1551年3月',
    text: [
      '商队刚离开聚落，就被一群掠路者堵在干沟旁。带头的豺狼人认得你的家族，指着军团的通行牌骂你背弃祖辈，随后命人去抓车上的孩子。',
      '熟悉的面孔并没有让眼前的选择更容易。你的亲属仍在聚落里，车上的人也已经把你当成护送者。两边的喊叫都想替你决定该站在哪里。',
      '你把身后那名孩子推到车帘里面，让赶车人把缰绳收短。掠路者已经越过第一道车辙。'
    ],
    choices: [
      {
        text: '挡住掠路者，护着车辆穿过干沟',
        combat: {
          title: '干沟护送',
          intro: '对方拔出了兵器，你们必须保住身后的通路。',
          enemies: [
            {
              id: 'vagrant_bandit',
              n: 2
            }
          ],
          specials: [
            {
              id: 'terrain',
              name: '掀起车旁的沙土',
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
            goto: 'p_convert_05'
          },
          lose: {
            effects: [
              'hp 1',
              'world shelter -1',
              'flag p_convert_road_lost'
            ],
            goto: 'p_convert_05'
          },
          fled: {
            effects: [
              'world pressure +1',
              'flag p_convert_road_fled'
            ],
            goto: 'p_convert_05'
          }
        }
      },
      {
        text: '借熟悉的群落手势争取撤车时间',
        check: {
          skill: 'deception',
          dc: 11,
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
          text: '你让对方误以为后面还有伏兵，车辆趁他们犹豫越过了干沟。',
          effects: [
            'world shelter +1'
          ],
          goto: 'p_convert_05'
        },
        fail: {
          text: '对方识破手势，你替车夫挡下一击，等到援手赶来。',
          effects: [
            'hp -2'
          ],
          goto: 'p_convert_05'
        }
      }
    ]
  },
  p_convert_05: {
    id: 'p_convert_05',
    title: '陷在沟里',
    loc: '干沟南坡',
    date: '1551年3月',
    text: [
      '袭击留下的最后一辆车翻进了沟底，一名老人与两个孩子困在倾斜的车厢中。轮轴压住出口，马在一旁挣扎，越挣越让车身往下滑。',
      '征募官赶到后催你先追掠路者，说抓住他们才能证明这一队的忠诚。老人认得他，喊他先来扶车，他却始终望着逃走的方向。',
      '你能在坡顶找到足够长的绳子，只是要有人放弃追击，跟你一起把车固定住。',
      {
        if: 'flag.p_convert_road_lost',
        text: '你在车道上被打倒，再站起来时掠路者已经退走，车队里只剩这一辆还陷在沟底。'
      },
      {
        if: 'flag.p_convert_road_fled',
        text: '你带着人从沟旁退开，掠路者追了一阵便转向别处，这辆车没来得及跟上。'
      }
    ],
    choices: [
      {
        text: '举起整辆车，把人放到平地',
        goto: 'p_convert_06',
        effects: [
          'flag p_convert_god_rescue',
          'world shelter +3'
        ],
        result: '马已经挣断一条缰绳，倾斜的车厢压得木架开始断裂。你扶住车辕，将整辆车举回路面。征募官赶来时，老人正抱着孩子下车，他收起追击的命令，亲手替马重新套好了缰绳。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '召集车夫，用绳索固定车身',
        check: {
          skill: 'survival',
          dc: 11,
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
          text: '车辆被稳稳牵住，老人把孩子递出窗，你们再拆开压住门的轮轴。',
          effects: [
            'world shelter +1'
          ],
          goto: 'p_convert_06'
        },
        fail: {
          text: '绳子磨断一股，你撑住车身受了擦伤，仍让所有人爬上坡。',
          effects: [
            'hp -2'
          ],
          goto: 'p_convert_06'
        }
      },
      {
        text: '留下守车，让征募官带队追击',
        goto: 'p_convert_06',
        effects: [
          'hp -2'
        ],
        result: '你和车夫挨到援手回来，把老人最后一个抬出车厢。'
      }
    ]
  },
  p_convert_06: {
    id: 'p_convert_06',
    title: '俘虏的名字',
    loc: '车队临时营地',
    date: '1551年3月',
    text: [
      '赶来支援的人抓住一名年轻掠路者，把他绑在车轮旁。他说自己从没听过贾德教，只知道你们跟军团走后，家里的老人便少了一双找水的手。',
      '征募官拿着烙铁，认为他已经承认抢劫，留下一处记号便能让沿途的人提防。年轻教士沙雷克蹲在俘虏面前，问他叫什么，对方先说出的是母亲的名字。',
      '如果你放人，车夫会担心再次遇袭。如果你让烙铁落下，这个人以后每到一处都会先被认作罪犯。'
    ],
    choices: [
      {
        text: '留下俘虏作偿工，由自己担保不施烙刑',
        goto: 'p_convert_07',
        effects: [
          'rep legion -1',
          'world trust +1'
        ],
        result: '车夫答应让他修损坏的轮架，沙雷克替他松开了勒进皮肉的绳结。'
      },
      {
        text: '把俘虏交给正式守军审理',
        goto: 'p_convert_07',
        effects: [
          'rep legion +1',
          'world pressure +1'
        ],
        result: '你要求出具交接凭据，征募官只得熄灭烙铁，让两名守军押他离开。'
      }
    ]
  },
  p_convert_07: {
    id: 'p_convert_07',
    title: '书的第一页',
    loc: '临时营地火旁',
    date: '1551年3月',
    text: [
      '沙雷克把一本磨破封皮的教义书交给你，说早年有位光明使者去见佐迦之子时，带去的也曾是书。佐迦是死于贾达尔之手的旧部族首领，儿子后来选择归信。',
      '沙雷克不愿把这段故事讲成每个人都必须照走的路。他指给你看自己最先认出的字，承认有些篇章直到现在也会让他停下来想很久。',
      '商队的人围在火边，想听他继续。你可以替他解释陌生的用词，也可以问一句他从未在讲经棚听见的问题。'
    ],
    choices: [
      {
        text: '帮助听众读懂共同的词句',
        check: {
          skill: 'history',
          dc: 10,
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
          text: '你用沿途人的生活解释文字，听众开始自己提问，沙雷克逐一回答。',
          effects: [
            'rep faithful +1'
          ],
          goto: 'p_convert_08'
        },
        fail: {
          text: '你误解了一句古语，沙雷克耐心纠正，大家反而不再怕说错。',
          effects: [],
          goto: 'p_convert_08'
        }
      },
      {
        text: '询问拒绝归信的人应当怎样生活',
        goto: 'p_convert_08',
        effects: [
          'world accord +1'
        ],
        result: '沙雷克停下来，承认书的教义还需要人去实践，他请你把这个问题一直带着。'
      }
    ],
    first: [
      'codex zokka',
      'codex lightbringers'
    ]
  },
  p_convert_08: {
    id: 'p_convert_08',
    title: '走向共市',
    loc: '西境大道',
    date: '1551年3月',
    text: [
      '商队准备进入共市，征募官要返回驻地，沙雷克则还要把书送到南边的聚落。你把俘虏的去处与自己的路凭分开记好，免得以后有人把两件事混成一件。',
      '家人赶来送你，带的干粮不多，仍替每个车夫分了一份。你小时候听过的归信故事从来只有讲到接纳时才会热闹，走到今天，你才知道接纳以后还有许多事要做。',
      '坡下的集市已经开门，军团旗与罗阇旗隔着一条街，各自照到同一片日光。',
      {
        if: 'flag.p_convert_god_rescue',
        text: '被你举回路面的那辆车已经修好，老人坐在车中向你挥手，孩子们不再怕经过干沟。'
      }
    ],
    choices: [
      {
        text: '进入共市，找愿意一起护送的人',
        goto: 'a1_01',
        effects: [
          'rep caravans +1'
        ],
        result: '你向车夫示意，把空出的座位留给走不动的人。'
      }
    ],
    first: [
      'level 2',
      'quest q_main stage 2'
    ]
  }
};
