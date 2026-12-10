// s1127 / act2.js: scene data.
export const SCENES = {
  a2_01: {
    id: 'a2_01',
    title: '地方带来的条件',
    loc: '巨港城跨城会厅',
    date: '1132年春',
    text: [
      '会厅外停满来自周边城市的车，代表们带来的条件并不一致。有的只要求少收粮，有的要自行任命守卫，还有的愿意留下帝国驻军，只要军队肯为越界征用负责。',
      '苏缇试图用同一份声明代表所有地方，河港代表立即反对，因为一纸断绝军粮的要求会让他们失去已经签好的运输生计。新皇尚未入席，差异已经摆到桌上。',
      '你要让各方先说出自己的底线，避免他们在共同反对一件事之后，立刻把彼此当作背叛者。',
      {
        if: 'flag.p_settlers_known',
        text: '沿河木匠请村人带来共同修船的成果，证明留居者也正在承担地方责任。'
      }
    ],
    choices: [
      {
        text: '分别询问税收、驻军与道路的具体条件',
        check: {
          skill: 'insight',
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
          text: '代表承认意见不同，愿意把可共同承担的事项先列出来，再逐项协商。',
          effects: [
            'world compact +1',
            'xp 15'
          ],
          goto: 'a2_02'
        },
        fail: {
          text: '几人不愿露底，你先谈所有人都受影响的伤员通行，建立一个能够开始的议题。',
          effects: [
            'xp 5'
          ],
          goto: 'a2_02'
        }
      },
      {
        text: '反对由一个代表替所有城市签下承诺',
        goto: 'a2_02',
        effects: [
          'rep cities -1',
          'world trust +1'
        ],
        result: '苏缇让每座城市确认授权范围，没有人被一场热烈表态夺去自己的决定。'
      }
    ],
    first: [
      'quest q_compact start',
      'codex succession'
    ],
    chapter: '第二幕 · 宫门之内',
    art: 'ev_anb_global_trade'
  },
  a2_02: {
    id: 'a2_02',
    title: '没有别国的使节',
    loc: '跨城会厅外院',
    date: '1132年',
    text: [
      '礼官坚持地方代表仍是帝国臣民，不该按平等使节接待。代表们反问，如果皇帝需要他们自己承担城防与修路，为何只有听命的义务，没有拒绝的空间。',
      '贾埃雷尔听见争执后亲自过来，允许撤去强制跪拜的安排，却没有立即承认所有城市能够自由脱离。这个界限对双方都重要，谁也不能把礼节变化误写成已获得全部政治权利。',
      '塔塔卡请你帮助把争论从称呼推进到实际权力，今天究竟由谁决定军队进哪一座城。'
    ],
    choices: [
      {
        text: '以驻军许可为具体议题，要求双方明确答复',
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
          text: '新皇同意对新增驻军先听地方意见，代表也承认防务有共同承担的部分。',
          effects: [
            'world coercion -1',
            'xp 15'
          ],
          goto: 'a2_03'
        },
        fail: {
          text: '双方暂时僵住，你提出先冻结新增驻军，使会谈不被现场军力改变。',
          effects: [
            'xp 5'
          ],
          goto: 'a2_03'
        }
      },
      {
        text: '保留称呼分歧，先争取代表不被扣押的保障',
        goto: 'a2_03',
        effects: [
          'rep court +1',
          'world trust +1'
        ],
        result: '所有代表得到安全离开的保证，会谈得以继续，不再靠留人逼出答复。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a2_03: {
    id: 'a2_03',
    title: '向西的一封家书',
    loc: '会厅传信房',
    date: '1132年',
    text: [
      '太阳精灵传令者迈拉在传信房等你，她往返西方行省与巨港城，知道同一项命令经过漫长道路以后，会被解释成怎样不同的事。桌上有她给母亲的家书，也有城里伴侣送来的饭盒。',
      '她的母亲希望她回西方，伴侣却在东洲有工作和年老亲属。迈拉不愿让任何一边替她把另一边称作异乡，想与你一起看看共同生活能否在王朝变化中保留下来。',
      '她能传信、辨识宫廷礼仪，也会用歌与法术安抚惊乱的人，不把说服只留给高位者。'
    ],
    choices: [
      {
        text: '邀请迈拉同行，让去留的选择有真实见证',
        goto: 'a2_04',
        effects: [
          'companion +maira',
          'quest q_maira start'
        ],
        result: '迈拉将两封信分别收好，告诉同事自己会定期传回消息，但不会预先答应离开谁。',
        if: '!party.maira && !flag.maira_left'
      },
      {
        text: '请她留在传信房，维持公开通信',
        goto: 'a2_04',
        effects: [
          'rep west +1'
        ],
        result: '迈拉接受了这个职责，约定会把重要消息交给能够共同见证的人。',
        if: '!party.maira'
      },
      {
        text: '让她继续同行，把家书的事留给之后的路上',
        goto: 'a2_04',
        effects: [
          'quest q_maira start'
        ],
        result: '迈拉将两封信分别收好，说自己会定期传回消息，但不会预先答应离开谁。',
        if: 'party.maira'
      }
    ],
    art: 'ev_anb_global_trade',
    first: [
      'codex maira'
    ]
  },
  a2_04: {
    id: 'a2_04',
    title: '军营之外的粮田',
    loc: '巨港城近郊',
    date: '1133年',
    text: [
      '近郊田地要被改成宿卫营的牧场，农户说刚播下的种子还没有出苗。瓦拉丹出示一份安全规划，称新皇必须拥有靠近会厅的可靠军队，地方再不退让就是拿皇帝的性命冒险。',
      '一名军需官承认旧营地还能用，只是离统领的私人宅院更远。农户既怕得罪宫廷，也怕来参加会谈的地方领袖把这件事当成全面开战的理由。',
      '你能够要求说明真正需要，也能先让已经播下的庄稼完成这一季，避免一句安全把所有讨论截住。'
    ],
    choices: [
      {
        text: '核对旧营与新营的实际军事需求',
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
          text: '旧营仍可维持警卫，新皇同意暂停征地，统领必须重新解释私人便利。',
          effects: [
            'flag camp_claim_tested',
            'world livelihood +1',
            'xp 15'
          ],
          goto: 'a2_05'
        },
        fail: {
          text: '军需记录不完整，你争取先让农户收完当季，再复议营地安排。',
          effects: [
            'xp 5'
          ],
          goto: 'a2_05'
        }
      },
      {
        text: '承担临时营舍的劳动，保住已播种的田',
        goto: 'a2_05',
        effects: [
          'flag camp_claim_tested',
          'world livelihood +1',
          'rep legion -1'
        ],
        result: '士兵使用修好的旧营，田地暂时保住，统领失去借急迫性立即征地的理由。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a2_05: {
    id: 'a2_05',
    title: '河道拦截',
    loc: '巨港城支河',
    date: '1133年',
    text: [
      '一队武装船拦住载着地方代表的渡船，声称收到消息，船上有人携带行刺工具。搜查者直接拆开书箱，却不碰同船贵族的兵器，显然知道自己要制造什么结果。',
      '渡船上的弩已经收在封套里，代表们不愿先动手。何澄的船工看出拦截船没有公开巡河标记，正偷偷准备撤离绳索。',
      '你可以制止这场假搜查，也可以逼对方在众目睽睽之下说出命令来自哪里，让代表安全参加会谈。'
    ],
    choices: [
      {
        text: '利用熟悉的侧埠与缆索安排代表安全换船',
        goto: 'a2_06',
        effects: [
          'world livelihood +1',
          'rep guilds +1',
          'flag false_search_seen',
          'unflag retreat_a2_05'
        ],
        result: '你知道水流与停靠位置，代表从受控的船转到共同船工守着的小舟，带着原物上岸。',
        tag: '出身',
        if: "origin == 'river'"
      },
      {
        text: '登上拦截船，解除针对代表的威胁',
        combat: {
          title: '支河拦截',
          intro: '拦截船上的两名弓手已经把弩端平，对着载代表的渡船。你要登上船逼退他们，让代表们能平安赶去会谈。',
          enemies: [
            {
              id: 'archer',
              n: 2
            }
          ],
          specials: [
            {
              id: 'terrain',
              name: '拉紧缆索使两船无法继续包抄',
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
              'flag false_search_seen',
              'unflag retreat_a2_05'
            ],
            goto: 'a2_06'
          },
          lose: {
            effects: [
              'hp 1',
              'world livelihood -1',
              'flag false_search_seen',
              'flag retreat_a2_05'
            ],
            goto: 'a2_06'
          },
          fled: {
            effects: [
              'world coercion +1',
              'flag false_search_seen',
              'flag retreat_a2_05'
            ],
            goto: 'a2_06'
          }
        }
      },
      {
        text: '要求以共同见证方式逐项搜查',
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
          text: '搜查者无法栽入预备的小刀，借口重新请示后退开，代表带着原有物品上岸。',
          effects: [
            'flag false_search_seen',
            'world trust +1',
            'xp 15',
            'unflag retreat_a2_05'
          ],
          goto: 'a2_06'
        },
        fail: {
          text: '对方坚持扣船，你从侧舷带代表换乘小舟，公开留下拦截者的旗号。',
          effects: [
            'xp 5',
            'unflag retreat_a2_05'
          ],
          goto: 'a2_06'
        }
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a2_06: {
    id: 'a2_06',
    title: '一桩不肯消失的小事',
    loc: '巨港城会厅',
    date: '1133年',
    text: [
      {
        if: 'flag.retreat_a2_05',
        text: '共同船工从侧舷接走代表，你们带伤退到旧埠，部分货物仍被拦截者拿走。'
      },
      '遭拦截的代表要求新皇惩罚统领，瓦拉丹却主动把一名下级交出来，说是巡河人员过度谨慎。他表现得愿意合作，还建议扩大宿卫检查权限以免再有类似误会。',
      '贾埃雷尔没有立即同意。他询问下级如何取得封存书箱的钥匙，发现解释里缺少一环。你能继续追查命令链，也能先争取今后搜查必须有地方人在场。',
      '这件事还不足以证明未来的行刺，但若每次都只交一个小人物，真正的权力就永远不会被碰到。',
      {
        speaker: '贾埃雷尔',
        text: '若你要追问，连我也该回答。请告诉我这项权力怎样真的伤害了人。',
        if: 'is.god'
      },
      {
        if: 'flag.false_search_seen',
        text: '遭受假搜查的代表亲自说明经历，拦截船上的人始终没有出示任何公开巡河的凭证。'
      },
      {
        if: 'flag.inquiry_open',
        text: '先前获准的调查范围仍然有效，新皇不能只以一名下级认错结束全部查问。'
      }
    ],
    choices: [
      {
        text: '凭施法训练辨认锁上不同层次的封痕',
        goto: 'a2_07',
        effects: [
          'flag command_chain',
          'world compact +1'
        ],
        result: '你从封痕的施作顺序辨出锁是在巡河船上新封的，调查能继续追问谁把钥匙与书箱交给私人副官。',
        tag: '职业',
        if: 'is.caster'
      },
      {
        text: '追查钥匙、船与借饷的交接过程',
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
          text: '线索连到统领副官，调查得以越过替罪者，私兵的组织轮廓开始清楚。',
          effects: [
            'flag command_chain',
            'world compact +1',
            'xp 15'
          ],
          goto: 'a2_07'
        },
        fail: {
          text: '交接者互相推脱，你保留已证实的部分，未把猜测写成凶杀定论。',
          effects: [
            'xp 5'
          ],
          goto: 'a2_07'
        }
      },
      {
        text: '要求搜查须有地方见证，并可当场申诉',
        goto: 'a2_07',
        effects: [
          'world coercion -1',
          'rep court +1'
        ],
        result: '新皇公布限制，地方代表至少能在下次搜查时明确指出何种行为违令。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a2_07: {
    id: 'a2_07',
    title: '交易不能代替授权',
    loc: '巨港城行会仓房',
    date: '1134年',
    text: [
      '何澄把修路计划铺满仓房桌面，愿意修缮沿途桥梁，换取长期独占通行收费。他说地方各自争论太慢，若让一家公司先做，至少路不会继续坏下去。',
      '船工与车夫需要道路，也担心以后连探亲都要交一份自己付不起的税。苏缇希望拒绝全部计划，却没有提出由谁承担维修的办法。',
      '你可以把修路与永久收费分开，也可以先组织各段承担自己能做的部分，让选择不只剩下垄断或荒废。'
    ],
    choices: [
      {
        text: '按路段与期限拆分维修责任',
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
          text: '行会承接有期限的工程，沿途居民保留通行与监督的权利，计划可以开始。',
          effects: [
            'flag roads_shared',
            'world livelihood +1',
            'xp 15'
          ],
          goto: 'a2_08'
        },
        fail: {
          text: '费用仍难谈拢，你先选最危险的桥段施工，把长期权力留到公开会谈。',
          effects: [
            'xp 5'
          ],
          goto: 'a2_08'
        }
      },
      {
        text: '召集沿线共同劳动，拒绝永久独占的条件',
        goto: 'a2_08',
        effects: [
          'rep guilds -1',
          'world compact +1'
        ],
        result: '车夫与住户认领维护任务，工程慢了一些，却没有交出所有通行权。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a2_08: {
    id: 'a2_08',
    title: '留给过路人的房',
    loc: '巨港城路务客舍',
    date: '1134年',
    text: [
      '路务客舍修好后，士兵与车夫共用一处院子。何澄提供的物资摆在屋内出售，价格公开写着，住户可以选择买，也可以使用自己带来的工具。',
      '瓦妮的来信放在桌上，她妹妹的染坊争议正在恶化，族中长者准备趁她不在城里把铺面接管。无论瓦妮此时是否同行，这件事都与会谈里的居留和家产安排直接有关。',
      '你们可以在这里休整，再去面对家族与朝廷都觉得“不值得惊动皇帝”的私人生活。',
      {
        if: 'flag.roads_shared',
        text: '路务已有共同责任，客舍的工具可以向不同城市借用，行会不能单方面收回。'
      }
    ],
    choices: [
      {
        text: '休整队伍，随后前往染坊听取当事人意见',
        goto: 'a2_09',
        effects: [
          'rest long',
          'world livelihood +1'
        ],
        result: '同行者修好装备，染坊的人收到消息，知道今天有人愿意来听。'
      },
      {
        text: '先核查染坊现状，避免只听一方传信',
        check: {
          skill: 'insight',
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
          text: '你找到供货者与工人的说明，确认缇娜仍在经营，争议涉及她真实的生计。',
          effects: [
            'world trust +1',
            'xp 15'
          ],
          goto: 'a2_09'
        },
        fail: {
          text: '来信说法不一，你决定亲自看过再判断，没有替家族预先作结论。',
          effects: [
            'xp 5'
          ],
          goto: 'a2_09'
        }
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
    art: 'ev_anb_global_trade'
  },
  a2_09: {
    id: 'a2_09',
    title: '地租与宫廷',
    loc: '巨港城跨城会厅',
    date: '1135年',
    text: [
      '跨城会谈终于谈到最难的一项：地方能否拒绝未经同意的长期驻军。皇帝的官员说军队保护道路，地方领袖则指出军队也会让拒绝的人没有饭吃。',
      '贾埃雷尔亲自承认过去有强征，他愿处罚过度执行者，却仍想保留最后的单方决定权。塔塔卡问，如果地方只能请求惩罚坏官员，如何防止下一位官员重复做同样的事。',
      '你已经见过{?flag.city_watch:城军与居民|地方与居民}能共同承担责任，接下来要决定是否支持他们拥有真正拒绝的权力。',
      {
        speaker: '塔塔卡',
        text: '神能让军队停下，留下的人仍需要知道明天由谁负责。',
        if: 'is.god'
      }
    ],
    choices: [
      {
        text: '让各城代表以实际防务责任要求驻军须经同意',
        goto: 'a2_10',
        effects: [
          'world compact +1',
          'rep cities +1'
        ],
        result: '你把共同承担与共同决定连在一起，皇帝不能只把地方意见当成不愿服从。',
        tag: '阵营',
        if: "faction == 'cities'"
      },
      {
        text: '说明地方已经承担的防务与供给责任',
        check: {
          skill: 'persuasion',
          dc: 14,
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
          text: '新皇同意地方代表有资格讨论驻军权，争论不再被当作单纯的不忠。',
          effects: [
            'world compact +1',
            'xp 15'
          ],
          goto: 'a2_10'
        },
        fail: {
          text: '军官担心边地失守，你提出先限定在已能自守的城市试行。',
          effects: [
            'xp 5'
          ],
          goto: 'a2_10'
        }
      },
      {
        text: '要求先暂停新征用，给谈判留下真实余地',
        goto: 'a2_10',
        effects: [
          'world coercion -1',
          'rep legion -1'
        ],
        result: '帝国军官被要求停止扩大军营，代表可以在压力稍减的情况下继续会谈。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a2_10: {
    id: 'a2_10',
    title: '地方授权',
    loc: '巨港城公开会厅',
    date: '1135年',
    text: [
      '地方代表要推选一批共同议事者，条件是他们有权拒绝额外驻军、审查强征，并在代表越权时将其撤换。苏缇将这份提案交给你，问你是否愿意公开支持，而不只私下说它合理。',
      '支持提案会使一部分宫廷官员视你为削弱皇权的人，瓦拉丹也会把你列入需要限制的对象。地方代表则承诺，若有人借皇位交接发动暴力，他们会共同接管粮仓与路务，不让城市各自报复。',
      '这项授权将使未来一次宫门危机不再只有救下皇帝或任由全境崩塌两种结局。'
    ],
    choices: [
      {
        text: '公开支持地方授权，接受宫廷的责难',
        goto: 'a2_11',
        effects: [
          'flag local_mandate',
          'rep court -2',
          'world compact +2',
          'item +s1127_mandate'
        ],
        result: '代表们认领实际责任，粮仓、道路与守卫有了共同联络的人。朝廷记下你的反对，你也取得能改变危机的支撑。'
      },
      {
        text: '支持继续协商，暂不挑战皇帝的最终决定权',
        goto: 'a2_11',
        effects: [
          'rep court +1',
          'world coercion +1'
        ],
        result: '会谈仍继续，宫廷保留最终裁决，地方代表没有授予你紧急接管的共同许可。'
      }
    ],
    art: 'ev_anb_global_trade',
    first: [
      'codex councils'
    ]
  },
  a2_11: {
    id: 'a2_11',
    title: '染坊门口',
    loc: '巨港城染坊街',
    date: '1135年',
    text: [
      '缇娜的染坊门口堆着被搬出的布，她的家族卫士正在换锁，理由是婚姻争议尚未裁定，应由长者暂管产业。缇娜站在门边，手上染料还没洗净，拒绝交出工人的工资箱。',
      '家族代表称这是私事，警告外人不要干预。瓦妮也来到门前，无论是否同行，她都要求妹妹自己陈述，而不是由姐姐代她作完选择。',
      '你见过这种“暂时保管”怎样变成永远拿不回的权力，眼前至少要阻止武装者先把结果做成。'
    ],
    choices: [
      {
        text: '挡住换锁卫士，让缇娜留在自己的染坊',
        combat: {
          title: '染坊夺产',
          intro: '两名换锁的家族卫士拔刀拦在染坊门口，不让缇娜和工人靠近工资箱。你要挡住他们，让缇娜留在自己的染坊里。',
          enemies: [
            {
              id: 'man_at_arms',
              n: 2
            }
          ],
          specials: [
            {
              id: 'terrain',
              name: '拉起湿布帘隔开刀手',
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
              'unflag retreat_a2_11'
            ],
            goto: 'a2_12'
          },
          lose: {
            effects: [
              'hp 1',
              'world livelihood -1',
              'flag retreat_a2_11'
            ],
            goto: 'a2_12'
          },
          fled: {
            effects: [
              'world coercion +1',
              'flag retreat_a2_11'
            ],
            goto: 'a2_12'
          }
        }
      },
      {
        text: '要求所有人退开，让听诉者现场确认经营',
        check: {
          skill: 'persuasion',
          dc: 14,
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
          text: '工人与供货者共同说明缇娜在经营，卫士被要求停止搬货，争议转到公开听诉。',
          effects: [
            'world trust +1',
            'xp 15',
            'unflag retreat_a2_11'
          ],
          goto: 'a2_12'
        },
        fail: {
          text: '家族拒绝让步，你先带缇娜与工资箱离开包围，保住她之后申诉的能力。',
          effects: [
            'xp 5',
            'unflag retreat_a2_11'
          ],
          goto: 'a2_12'
        }
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a2_12: {
    id: 'a2_12',
    title: '不能换出去的人',
    loc: '染坊街听诉室',
    date: '1135年',
    text: [
      {
        if: 'flag.retreat_a2_11',
        text: '工人把缇娜和工资箱接进听诉室，你们守不住染坊门口，却保住当事人继续申诉的能力。'
      },
      '家族长者提出妥协：把染坊还给缇娜，但让她住进家族院里，直到她答应他们安排的婚姻。他们将这称作保护，说既然财产已经退让，旁人不该继续苛求。',
      '缇娜当着所有人说，她要继续经营，也要自己决定住处和婚姻。瓦妮没有替妹妹答话，等她讲完才看向你。',
      '你可以坚持让财产与人身自由一起得到保障，也可以接受将一个人交作和平的筹码。后一种和平会让瓦妮明白自己的同行已经没有意义。'
    ],
    choices: [
      {
        text: '支持缇娜自主经营与居住，拒绝人质式妥协',
        goto: 'a2_13',
        effects: [
          'flag vani_sister_free',
          'quest q_vani done',
          'rep cities -1',
          'world trust +1',
          'approval vani +2'
        ],
        result: '缇娜保留染坊与住处，家族仍可提出民事请求，却不能扣留她。瓦妮陪妹妹回去打开染缸。'
      },
      {
        text: '接受家族看管，换取染坊立即归还',
        goto: 'a2_13',
        effects: [
          'flag vani_left',
          'companion -vani',
          'rep cities +1',
          'world coercion +1'
        ],
        result: '染坊归还了，缇娜却被要求搬进家族院。瓦妮留下继续争取妹妹的自由，与你分开。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a2_13: {
    id: 'a2_13',
    title: '宿卫萨依',
    loc: '巨港城内廊工棚',
    date: '1136年',
    text: [
      '宿卫萨依在修理内廊灯架时找到了你。他听说你曾追问家属扣押，想确认若自己说出换岗的异常，妻子与儿子是否会被送到同一处院里。',
      '瓦拉丹最近让一批只领私饷的人接管皇帝会厅旁的通路，公开值守表却仍写着原有守卫。萨依掌握内廊钥匙，也知道一扇侧门能绕过表面的警卫，但他不敢只凭你的好意下注。',
      '你需要先为他和家属建立真实的退路，才能要求他把危险的事实交出来。'
    ],
    choices: [
      {
        text: '以敏锐听觉辨清内廊多出的一组换岗脚步',
        goto: 'a2_14',
        effects: [
          'flag sayi_heard',
          'world compact +1'
        ],
        result: '你分辨出与公开值守不同的脚步节奏，让萨依能逐项说明隐藏的换岗。',
        tag: '种族',
        if: 'is.elf'
      },
      {
        text: '查明家属所在与能公开保护他们的守卫',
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
          text: '你找到可独立接管的院门，萨依愿意在家属安全后交出实际换岗路线。',
          effects: [
            'flag sayi_heard',
            'world compact +1',
            'xp 15'
          ],
          goto: 'a2_14'
        },
        fail: {
          text: '看守不断调动家属，你先留下公开见证者，不让任何转移悄悄发生。',
          effects: [
            'xp 5'
          ],
          goto: 'a2_14'
        }
      },
      {
        text: '承诺由公开会厅接应家属，自己去安排',
        goto: 'a2_14',
        effects: [
          'rep court -1',
          'rep commons +1'
        ],
        result: '萨依给出家属住处，你没有要求他先交钥匙，先去做自己答应的事。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a2_14: {
    id: 'a2_14',
    title: '院门之外',
    loc: '宿卫家属安置院',
    date: '1136年',
    text: [
      '安置院的看守拒绝让萨依家属离开，说皇帝安全时期所有宿卫都应接受特别安排。院内的人没有犯过罪，却已经被当作指挥士兵的一部分工具。',
      '你带来的公开会厅接应者站在门外，愿意承担安置。看守若放人会失去私饷，若不放又必须在众目睽睽下说明自己依据哪一道命令。',
      '萨依的儿子认出父亲常用的工具袋，伸手想拿，母亲把他拉回身边，仍在等你们能否真正打开门。',
      {
        if: 'flag.a1_god_hostages',
        text: '你先前释放的那处家属院已经不再扣人，眼前是另一组宿卫家属遭受的新扣押，不能借此否认先前获救者仍然自由。'
      }
    ],
    choices: [
      {
        text: '松开所有院锁，把被扣家属送到接应者身边',
        goto: 'a2_15',
        effects: [
          'flag a2_god_family',
          'flag sayi_family_safe',
          'world livelihood +2',
          'world coercion -3'
        ],
        result: '看守把钥匙藏进衣领，院里的人仍不能离开。你让每一道锁同时打开，家属带着自己的东西走到门外。接应者一一认人，萨依的儿子拿回父亲的工具袋，看守再也无法以搬院威胁他们。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '要求公开值守者接管安置，终止私人扣押',
        check: {
          skill: 'intimidation',
          dc: 14,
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
          text: '看守交出钥匙，家属走到会厅人员身边，萨依终于不必拿他们的安全换沉默。',
          effects: [
            'flag sayi_family_safe',
            'world coercion -1',
            'xp 15'
          ],
          goto: 'a2_15'
        },
        fail: {
          text: '看守拖延，接应者便在院外守了一夜，直到宫廷公开接待官批准放人。',
          effects: [
            'flag sayi_family_safe',
            'xp 5'
          ],
          goto: 'a2_15'
        }
      },
      {
        text: '承担安置供给，让家属先搬入共同客舍',
        goto: 'a2_15',
        effects: [
          'world livelihood -1',
          'flag sayi_family_safe'
        ],
        result: '备用物资用在新住客身上，萨依的家属离开看守院，能够自己决定之后去哪里。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a2_15: {
    id: 'a2_15',
    title: '内廊的钥匙',
    loc: '巨港城旧宿卫房',
    date: '1136年末',
    text: [
      '萨依把内廊钥匙放在桌上，说明瓦拉丹准备在一次封闭会见时撤去原有守卫，用私兵封住两端。他不知道全部计划的日子，也不敢把自己听见的片段称成完整证词。',
      '若你接手这条通路，必须安排人实际控制钥匙与换岗，还要承担旧卫兵暂时撤岗引起的安全空缺。城里会有人指责你为了宫廷斗争抽走保护居民的人。',
      '这不是一件放进背包便会自动生效的物品。你需要承诺用它建立真实通路，并对被抽离的防务负责。',
      {
        if: 'flag.sayi_family_safe',
        text: '萨依收到家属平安的口信，才把原先不敢说明的内廊细节讲出来。'
      },
      {
        if: 'flag.sayi_heard',
        text: '萨依记得你先前愿意听他讲完整换岗安排，如今把此前保留的细节也一并交出。'
      }
    ],
    choices: [
      {
        text: '接管内廊换岗，承担抽调守卫造成的压力',
        goto: 'a2_16',
        effects: [
          'flag inner_route',
          'world coercion +1',
          'rep commons -1',
          'item +s1127_key'
        ],
        result: '萨依带你亲自走过侧门，愿意按公开约定换岗的守卫接住钥匙。通路从私人安排中夺回了一段。'
      },
      {
        text: '将线索交给常规调查，暂不接管内廊',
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
          text: '调查官收下证词，却仍须经宫廷批准才能改变值守，你没有取得现场控制。',
          effects: [
            'rep court +1',
            'xp 15'
          ],
          goto: 'a2_16'
        },
        fail: {
          text: '证词被转交别处，你留下副本并继续追问，侧门仍在原有指挥下。',
          effects: [
            'xp 5'
          ],
          goto: 'a2_16'
        }
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a2_16: {
    id: 'a2_16',
    title: '留居街的夜晚',
    loc: '巨港城混居街区',
    date: '1137年春',
    text: [
      '混居街的门上出现要求精灵离开的涂字，几名工人说驱走他们就能夺回工钱。朱林的旧同事顾闻站在带头者旁边，他父亲在征服时失去铺面，至今不愿接受邻居与军团已经不同。',
      '屋里的精灵家庭把工具与衣物堆在门边，不知道今晚是否还住得下去。附近的本地住户有人害怕惹祸，也有人端来水洗掉门上的字。',
      '无论朱林是否在队伍，他都赶来面对自己的旧同事，请你先保护住户，再让失去铺面的人能提出具体索偿。'
    ],
    choices: [
      {
        text: '击退强闯住户的暴徒，保住混居街',
        combat: {
          title: '混居街袭击',
          intro: '两名暴徒踢开混居街上精灵人家的院门，手里握着刀，要把住户赶出去。你要击退他们，先保住这些住户，再谈索偿。',
          enemies: [
            {
              id: 'man_at_arms',
              n: 2
            }
          ],
          specials: [
            {
              id: 'terrain',
              name: '横放修桥木梁截断冲门者',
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
              'unflag retreat_a2_16'
            ],
            goto: 'a2_17'
          },
          lose: {
            effects: [
              'hp 1',
              'world livelihood -1',
              'flag retreat_a2_16'
            ],
            goto: 'a2_17'
          },
          fled: {
            effects: [
              'world coercion +1',
              'flag retreat_a2_16'
            ],
            goto: 'a2_17'
          }
        }
      },
      {
        text: '把索偿与集体驱逐分开，争取周围居民',
        check: {
          skill: 'persuasion',
          dc: 14,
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
          text: '邻居站到屋门前，顾闻承认不能让另一户人为旧军的罪负责，闯入者退开。',
          effects: [
            'world trust +1',
            'xp 15',
            'unflag retreat_a2_16'
          ],
          goto: 'a2_17'
        },
        fail: {
          text: '带头者仍不接受，你组织住户共同守门，先保证夜里无人被拖走。',
          effects: [
            'xp 5',
            'unflag retreat_a2_16'
          ],
          goto: 'a2_17'
        }
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a2_17: {
    id: 'a2_17',
    title: '朱林要守的门',
    loc: '混居街路口',
    date: '1137年春',
    text: [
      {
        if: 'flag.retreat_a2_16',
        text: '邻居将受威胁的家庭接到共同院里，你们退出窄街，留居问题仍将在下一场听诉中继续。'
      },
      '苏缇提出把几户精灵暂时迁出，平息街上的情绪。她说这只是危机期间的安排，等地方稳定后自然能回来，却没有给出谁能保证回来的一句话。',
      '朱林反对把住户交出去，他知道一旦空屋被别人占住，临时很容易变成一辈子。顾闻也在听，第一次被要求面对自己那句“让他们先走”会使哪些具体家庭失去什么。',
      '你可以要求地方承认所有现有住户，也可以选择快速驱离，把安静建立在一些人不能回家的事实之上。'
    ],
    choices: [
      {
        text: '支持现有住户留居，让各方共同守门',
        goto: 'a2_18',
        effects: [
          'flag zhulin_neighborhood',
          'quest q_zhulin done',
          'rep cities -1',
          'world trust +2',
          'approval zhulin +2'
        ],
        result: '住户不必搬走，顾闻被安排与精灵木匠一起修门，朱林留下帮助他们重新工作。'
      },
      {
        text: '接受临时迁出，先换取街区安静',
        goto: 'a2_18',
        effects: [
          'flag zhulin_left',
          'companion -zhulin',
          'world coercion +1',
          'rep cities +1'
        ],
        result: '街道安静了，被迁走的人却带着全部家当。朱林陪他们寻找住处，与你分开。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a2_18: {
    id: 'a2_18',
    title: '没有凭证的信',
    loc: '巨港城传信房',
    date: '1137年秋',
    text: [
      '传信房截下一封要求东部军官预先效忠西方继承者的信，落款故意暗示杰西丝已经授权。迈拉的旧同事指出，信没有来自她身边的明确凭证，措辞却与瓦拉丹副官常用的私令相同。',
      '杰西丝此时只有十七岁，真实的继承问题正在被别人借来行动。你不能因为信提到她，就把一位远地年轻人写成已证实的刺杀主谋。',
      '萨依送来新的换岗消息，下一次闭门会见将改在冬季举行。几个此前独立的威胁开始指向同一扇门。',
      {
        if: 'flag.camp_claim_tested',
        text: '旧营继续使用的事实证明扩大私人宿卫并非唯一安全办法，调兵信里的急迫理由受到质疑。'
      }
    ],
    choices: [
      {
        text: '核对传递路线，揭穿借皇族名义发令',
        check: {
          skill: 'investigation',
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
          text: '信回溯到统领副官，公开使者拒绝承认它，瓦拉丹借西方名义争权的办法被削弱。',
          effects: [
            'flag forged_west',
            'rep west +1',
            'xp 15'
          ],
          goto: 'a2_19'
        },
        fail: {
          text: '中途传信者失踪，你明确保留未证部分，先将冒名风险告知西方接待者。',
          effects: [
            'xp 5'
          ],
          goto: 'a2_19'
        }
      },
      {
        text: '保护传信者并保存原信，不按信中要求调兵',
        goto: 'a2_19',
        effects: [
          'world compact +1',
          'rep legion -1'
        ],
        result: '调兵暂缓，原信留在公开会厅，副官不能再悄悄收回它。'
      }
    ],
    first: [
      'level 5',
      'codex jexis'
    ],
    art: 'ev_anb_global_trade'
  },
  a2_19: {
    id: 'a2_19',
    title: '能不能提前进去',
    loc: '巨港城会厅后院',
    date: '1137年冬·行刺前',
    text: [
      '会厅后院里，萨依告诉你冬季闭门会见已进入最后安排。瓦拉丹的人准备封住内廊，城军会被以演习为名调开，地方代表也被要求提前离城。',
      '你眼前有三种真正能改变局面的准备：不受私饷控制的城军、能够接住地方权力的共同代表、由可信守卫控制的内廊。少了其中任何一项，闯入都会被轻易解释成孤立的兵变。',
      '若准备已经完成，你可以亲自进入宫门，承担制止统领的责任。否则仍能留在常规防务中保护今天的人，但不能假称整个阴谋已经被拆掉。'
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
          'flag gd_from_a2'
        ],
        result: '你交接身边事务，独自走向武装与命令聚集的地方，决定亲手结束这场危机。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '召集三方准备，亲自进入宫门制止统领',
        goto: 'rw_01',
        effects: [
          'flag rw_early'
        ],
        result: '你向城军、代表与内廊守卫发出约定的信号，自己走向将要封闭的宫门。',
        req: 'is.god || (flag.city_watch && flag.local_mandate && flag.inner_route)',
        reqText: '需要城军守约、地方授权、内廊通路三项。神可进入后亲自保障承诺者。'
      },
      {
        text: '继续公开调查，维持尚可控制的防务',
        goto: 'a2_20',
        effects: [
          'rep court +1'
        ],
        result: '你把现有线索交给公开接待官，继续在城内准备接应，不把未完成的行动说成胜利。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a2_20: {
    id: 'a2_20',
    title: '最后一次公开听诉',
    loc: '巨港城会厅',
    date: '1137年12月·行刺前',
    text: [
      '贾埃雷尔在冬季会见前仍安排了一次公开听诉。一个修渠工人来问旧补偿，皇帝认出他曾在南桥工作，亲自请官员说明为何又拖了几个月。',
      '你看见这个人的善意仍然真实，也看见它不足以代替所有执行者承担职责。塔塔卡要求把共同议事方案重新摆到桌上，瓦拉丹则不断提醒时间与安全。',
      '这可能是你按普通路线最后一次当面向新皇说明问题。你可以提出警告，也可以要求已经许下的权利留下明确的执行人。'
    ],
    choices: [
      {
        text: '说明私人指挥链的危险，请求更换会见守卫',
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
          text: '新皇同意增加公开观察者，但统领仍掌握内廊核心，风险没有因此消失。',
          effects: [
            'flag warning_given',
            'world compact +1',
            'xp 15'
          ],
          goto: 'a2_21'
        },
        fail: {
          text: '新皇怕无证换卫引起兵变，只同意继续核查，你将拒绝与理由留给共同会厅。',
          effects: [
            'xp 5'
          ],
          goto: 'a2_21'
        }
      },
      {
        text: '要求已承诺的权利有独立执行人与申诉处',
        goto: 'a2_21',
        effects: [
          'world compact +1',
          'rep commons +1'
        ],
        result: '新皇安排地方与官署共同接手几项事务，这些小范围安排能在后来的崩塌中继续保护人。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a2_21: {
    id: 'a2_21',
    title: '冬夜的值守',
    loc: '巨港城外廊',
    date: '1137年12月20日',
    text: [
      '冬夜值守开始，私兵把火盆搬到内廊转角，遮住从外面观察换岗的视线。萨依的同袍试着进去，得到的回答却是统领已经亲自负责，不再需要其他人。',
      '{?flag.warning_given:公开观察者被安排在很远的院里，能够看见门，却看不见门后的行人。一次有限让步并未改变实际控制，若要行动必须依靠自己此前建立的力量。|没有公开观察者获准靠近内廊，外廊只剩几名原有的值守者，能够看见门，却看不见门后的行人。若要行动必须依靠自己此前建立的力量。}',
      '外面的住户仍在准备明天开市，许多人不知道宫门内的风险。你既要判断最后的机会，也要让无关的人不要被卷入。',
      {
        if: 'flag.forged_west',
        text: '冒名信已经公开，观察者知道不能仅凭西方皇族的名字就放下调查。'
      },
      {
        if: 'flag.warning_given',
        text: '新皇听过你的警告，公开观察者因此来到外廊，虽仍看不见核心通路，已经能保存部分见证。'
      }
    ],
    choices: [
      {
        text: '标明住户与公开守卫的安全集合处',
        check: {
          skill: 'survival',
          dc: 14,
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
          text: '不同街道得到明确集合点，即使城内骤然失去指挥，仍能先保护家属。',
          effects: [
            'flag safe_muster',
            'world livelihood +1',
            'xp 15'
          ],
          goto: 'a2_22'
        },
        fail: {
          text: '夜色遮住部分路径，你带守卫实际走过最重要的转角，确保至少有一条可用的路。',
          effects: [
            'xp 5'
          ],
          goto: 'a2_22'
        }
      },
      {
        text: '亲自接应被调开的值守者与观察者',
        goto: 'a2_22',
        effects: [
          'rep legion -1',
          'world compact +1'
        ],
        result: '他们没有被分散到陌生军营，仍能在需要时共同作证。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a2_22: {
    id: 'a2_22',
    title: '门将关上',
    loc: '巨港城宫门',
    date: '1137年12月21日·会见开始前',
    text: [
      '宫门上的横木开始落下，瓦拉丹的副官要求外廊人员退到第二道院墙外。你看见内廊最后一盏灯被移走，准备制止行刺的人必须现在决定是否进入。',
      '城军、地方授权与侧廊通路若已同时掌握，你就能让行动不再是一个人的冲动。那些准备不会替你战斗，却能让你来到真正需要面对的对手面前。',
      '若继续退到外院，你仍能保护外围住户与证人，但皇帝身边的事将离开你的控制。这是在宫门封闭前制止行刺的最后机会。'
    ],
    choices: [
      {
        text: '退守外院，保护仍在身边的住户与证人',
        goto: 'a3_01',
        effects: [
          'world livelihood +1'
        ],
        result: '你带众人退到明确的集合处，宫门在身后关上，里面的命令再不能被外院直接听见。'
      },
      {
        text: '召集三方准备，亲自进入宫门制止统领',
        goto: 'rw_01',
        effects: [
          'flag rw_last'
        ],
        result: '你向城军、代表与内廊守卫发出约定的信号，自己走向将要封闭的宫门。',
        req: 'is.god || (flag.city_watch && flag.local_mandate && flag.inner_route)',
        reqText: '需要城军守约、地方授权、内廊通路三项。神可进入后亲自保障承诺者。'
      }
    ],
    first: [
      'quest q_compact stage 3'
    ],
    art: 'ev_anb_global_trade'
  }
};
