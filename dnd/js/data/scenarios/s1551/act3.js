// s1551 / act3.js: scene data.
export const SCENES = {
  a3_01: {
    id: 'a3_01',
    title: '新路上的旧伤',
    loc: '罗耶瓦沙帕尔郊外',
    date: '1561年秋',
    text: [
      '城外的路上，军团士兵正在拆除旧关卡，刚回家的居民试探着穿过没有横杆的路口。有人把这当成真正的解脱，也有人看见新的征粮队已经走向仓房。',
      '你们来到一间被征作病房的宅子，屋主站在门外，愿意让伤者进来，只求保留内院给家人睡觉。年轻军官却认为既然接管城市，整座宅子就该归军队。',
      '过去的守卫撤走，并不会自动教会新来的人怎样住进别人的家。你必须先让今夜的伤员和屋主都有容身处。'
    ],
    choices: [
      {
        text: '划清病房与家宅，要求军官守住借用范围',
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
          text: '军官接受院门为界，伤者住前院，屋主带家人回到内院点起灯。',
          effects: [
            'world pressure -1'
          ],
          goto: 'a3_02'
        },
        fail: {
          text: '军官只肯临时让步，你让医者与屋主共同保管钥匙，防止借用继续扩大。',
          effects: [],
          goto: 'a3_02'
        }
      },
      {
        text: '另找空屋安置轻伤者，给屋主留下房间',
        goto: 'a3_02',
        effects: [
          'gold -15',
          'world shelter +1'
        ],
        result: '两处屋子都能住人，你们花掉一部分军需补贴，换来屋主愿意继续提供热水。'
      }
    ],
    first: [
      'codex occupation'
    ],
    chapter: '第三幕 · 右翼的空位'
  },
  a3_02: {
    id: 'a3_02',
    title: '没有换掉的老师',
    loc: '城外学舍',
    date: '1561年冬',
    text: [
      '被征服地区的学舍仍在上课，墙上的王后捐助牌却被翻到背面。新任官员允许教师继续任教，要求她把开课时的旧祈词换成贾德教的颂词。',
      '教师愿意教孩子认识新的统治者，却不想假装自己从未受过吉拉帮助。她拿出学生画的水渠图，请你想办法让课先继续，而不是让孩子替大人的忠诚接受盘问。',
      '教室外，几名新皈依的家长也在等。对他们来说，孩子终于能与其他人共读是一件好事，他们同样不希望学舍关门。'
    ],
    choices: [
      {
        text: '向旧家长担保新学生也能共同上课',
        goto: 'a3_03',
        effects: [
          'world trust +1'
        ],
        result: '家长听见熟悉的族人支持共学，答应先让孩子读完今日的课。',
        tag: '虎人',
        if: 'is.harimari'
      },
      {
        text: '保留捐助牌，让宗教讲授另设自愿时段',
        goto: 'a3_03',
        effects: [
          'world trust +1',
          'world pressure -1'
        ],
        result: '教师把牌翻回正面，新教士在课后等愿意留下的人，孩子按原来的安排学量渠。'
      },
      {
        text: '请新旧家长共同保证学舍继续开门',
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
          text: '家长一起接下维修与供饭，官员看见支持者也在请求，暂缓更换课程。',
          effects: [
            'world shelter +1'
          ],
          goto: 'a3_03'
        },
        fail: {
          text: '家长意见不齐，你先保住常识课程，把有争议的祷词留待另议。',
          effects: [],
          goto: 'a3_03'
        }
      }
    ]
  },
  a3_03: {
    id: 'a3_03',
    title: '披军袍的劫掠者',
    loc: '通往集结地的村道',
    date: '1561年冬',
    text: [
      '一队雇佣兵穿着新旧两种军袍进村，把屋里的人赶到街上，声称要搜查逃兵。你看见他们把农具与床单捆成包，实际带走的东西与逃兵没有关系。',
      '村民既怕抵抗会被当成谋反，也怕不抵抗连越冬的衣物都留不住。军团真正的巡队还在远处，等他们来时，这一队人或许早已换回另一种旗。',
      '你认得带头人曾替那罗延夺粮。他也认出你，先挥手让部下封住路口。'
    ],
    choices: [
      {
        text: '守住村口，击退借军令抢掠的人',
        combat: {
          title: '村道护民',
          intro: '两名披着军袍的劫掠者堵在村口，手里拎着捆好的农具与床单。你得把他们拦在街外，村民才留得住越冬的衣物。',
          enemies: [
            {
              id: 's1551_plunderer',
              n: 2
            }
          ],
          specials: [
            {
              id: 'terrain',
              name: '掀开堆草的围栏',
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
            goto: 'a3_04'
          },
          lose: {
            effects: [
              'hp 1',
              'world shelter -1',
              'flag a3_looters_won'
            ],
            goto: 'a3_04'
          },
          fled: {
            effects: [
              'world pressure +1',
              'flag a3_looters_won'
            ],
            goto: 'a3_04'
          }
        }
      },
      {
        text: '辨明冒用的军令，让村民共同指认',
        check: {
          skill: 'investigation',
          dc: 15,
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
          text: '你读出互相冲突的任命，村民开始认人，附近巡队听见呼声赶来拘押了抢掠者。',
          effects: [
            'rep commons +1'
          ],
          goto: 'a3_04'
        },
        fail: {
          text: '对方撕毁纸张，你仍带村民挡住货车，等巡队赶到，替他们保住了过冬物资。',
          effects: [],
          goto: 'a3_04'
        }
      }
    ]
  },
  a3_04: {
    id: 'a3_04',
    title: '留给谁的麦种',
    loc: '村中粮仓',
    date: '1561年冬',
    text: [
      {
        if: 'flag.a3_looters_won',
        text: '你没能守住村口，那队人扛着东西冲出去，只在路上扔下散落的麻袋。'
      },
      '真正的巡队赶到村道，接管了还留在路上的粮车。你们与村民重新点过袋数，把找到的粮食搬回仓里。抢掠者留下的粮里，一部分原本属于军队，一部分是村民的麦种。守村的年轻军官请求先带走军粮，说他若空手回营，伤病士兵就得挨饿。',
      '村人承认军队需要吃饭，也明白只要种粮再少一点，来年自己就同样要站在军营外讨粮。两边说的都是真事，仓里却没有一袋能同时发两遍的粮。',
      '阿米娜提出向沿河商人借贷，但需要你们作保。用未来的收成换过冬，也意味着许多人还得为今天还债。'
    ],
    choices: [
      {
        text: '保留麦种，替军队向商旅借粮',
        goto: 'a3_05',
        effects: [
          'gold -20',
          'world shelter +1',
          'rep legion +1'
        ],
        result: '村民留下春播的种，军队从河运借到粮，你们承担了中间的差额。'
      },
      {
        text: '分出部分麦种救急，安排后续补种',
        goto: 'a3_05',
        effects: [
          'rep commons -1',
          'world shelter +1',
          'flag seed_debt'
        ],
        result: '士兵先吃上饭，你向村人承诺后续补种，这份欠下的种子会跟着你直到战后。'
      }
    ]
  },
  a3_05: {
    id: 'a3_05',
    title: '大会战前夜',
    loc: '加马克里特后营',
    date: '1562年初',
    text: [
      '加马克里特的后营不断扩张，军团与罗阇都在等待更大的会战。你们在两军联络线旁租到一片空地，搭起救护棚，药商将能运来的最后一批补给摆在棚边。',
      '同伴们清点各自真正能做的事：{?party.layena:莱耶娜|随队信使}辨路，{?party.kamala:迦摩罗|随队医者}分药，{?party.sahrek:沙雷克|同行教士}安抚新兵，{?party.viraj:毗罗阇|一名老兵}认出不断被换位的旧军旗。任何一个离开的人都不会因为大战将近就自动回来。',
      '你要在这里休整，确认哪些承诺已经落实，再走进将要被骑兵踩过的平地。',
      {
        speaker: '莱耶娜',
        text: '你在，我不必问药棚能不能守住了。我去给还没收到消息的人送信。',
        if: 'is.god && party.layena'
      },
      {
        if: 'flag.river_fleet',
        text: '预付薪饷的船队已经靠岸，船主按你们原先的约定留下救伤位置。'
      }
    ],
    choices: [
      {
        text: '轮流照看病房，让队伍在营地长休',
        once: true,
        effects: [
          'rest long'
        ],
        result: '夜间值守被排开，你们睡醒后重新包扎旧伤，兵器与药箱都得到修整。'
      },
      {
        text: '向船工与护路人送出会合消息',
        once: true,
        effects: [
          'world accord +1'
        ],
        result: '信使带走清楚的路线说明，愿意来的人知道该向哪一处救护棚靠拢。'
      },
      {
        text: '查看能让伤员撤离的浅滩',
        goto: 'a3_06',
        effects: [
          'quest q_main stage 5'
        ],
        result: '你们沿岸检查水位，避开正在展开的主力军阵。'
      }
    ],
    shop: {
      name: '后营补给商',
      blurb: '药商把最后一批能运到的药品摆在救护棚旁。',
      stock: [
        'healing_potion',
        'bandage',
        'shield',
        'chain_mail',
        'rapier'
      ]
    },
    first: [
      'level 7'
    ]
  },
  a3_06: {
    id: 'a3_06',
    title: '浅滩里的木桩',
    loc: '加马克里特侧翼浅滩',
    date: '1562年初',
    text: [
      '浅滩里有一排旧木桩，原先用来固定运粮渡板。水涨以后看不清它们的位置，担架若在混乱中从这里涉水，很容易被绊倒。',
      '你从岸边可以看见贾达尔的骑手试马，他们熟悉开阔地上的回转速度，却不一定知道水下有什么。把桩拔掉可以方便撤伤，留下它们则能阻挡追骑。',
      '船工等你指明究竟要修一条怎样的路。战前只来得及做好一件事，真正的用途要在有人跑到岸边时见分晓。'
    ],
    choices: [
      {
        text: '带船工试走撤伤线，亲手清开拦路木桩',
        goto: 'a3_07',
        effects: [
          'flag ford_marked',
          'world shelter +1'
        ],
        result: '你在水里摸清桩位，将危险处作出标记，担架终于有了可靠通路。',
        tag: '武艺',
        if: 'is.martial'
      },
      {
        text: '标出安全水道，保留两侧阻骑木桩',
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
          text: '船工用不显眼的浮标划出水道，担架有路可走，追骑不能直接从两侧冲进来。',
          effects: [
            'flag ford_marked'
          ],
          goto: 'a3_07'
        },
        fail: {
          text: '你没能全部摸清桩位，先开出较窄的水道，撤离时需要放慢脚步。',
          effects: [],
          goto: 'a3_07'
        }
      },
      {
        text: '拔清浅滩木桩，优先让伤员容易通过',
        goto: 'a3_07',
        effects: [
          'world shelter +1'
        ],
        result: '浅滩变得好走，船工答应在追骑接近时主动撤掉渡板。'
      }
    ]
  },
  a3_07: {
    id: 'a3_07',
    title: '教士也会犯错',
    loc: '加马克里特军团营外',
    date: '1562年初',
    text: [
      '一名年轻教士要求俘虏一起唱贾德教颂歌，认为这样能让士兵承认他们也属于光。俘虏中有人唱了，有人始终不开口，唱的人也怕因此再不能回原来的家。',
      '{?party.sahrek:沙雷克|同行教士}告诉你，那位教士的出发点是保护他们，却把保护变成了另一场考试。营门已经向你们打开，俘虏能否走出去，还看谁愿意把一时的好意改成实际保障。',
      '你可以借信众自己的教义说服教士，也能直接用救伤权把俘虏带走。两种办法都会让不同的人记住你。',
      {
        speaker: '沙雷克',
        text: '他们都知道你可以强迫任何人。你愿意等他们自己答复，我会把这件事教给学生。',
        if: 'is.god && party.sahrek'
      }
    ],
    choices: [
      {
        text: '讲出家族归信的选择，替俘虏争取拒绝权',
        goto: 'a3_08',
        effects: [
          'world trust +1'
        ],
        result: '你讲明自己的信仰因被允许选择才有分量，教士放开拒绝唱歌的俘虏。',
        tag: '出身',
        if: "origin == 'convert'"
      },
      {
        text: '请教士将保护俘虏与他们是否唱歌分开',
        check: {
          skill: 'religion',
          dc: 15,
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
          text: '他终于让士兵收起名册，准俘虏自愿参加祈祷，其余人随救护队离开。',
          effects: [
            'approval sahrek +1',
            'world pressure -1'
          ],
          goto: 'a3_08'
        },
        fail: {
          text: '教士仍不愿承认错误，你改按伤情接走俘虏，不让他们继续站在营门前。',
          effects: [],
          goto: 'a3_08'
        }
      },
      {
        text: '承担护送责任，直接带走拒绝唱歌的人',
        goto: 'a3_08',
        effects: [
          'rep legion -1',
          'world shelter +1'
        ],
        result: '营兵按通行约定放人，俘虏在走出军营之后才敢把肩膀放松。'
      }
    ]
  },
  a3_08: {
    id: 'a3_08',
    title: '右翼的密令',
    loc: '两军联络棚',
    date: '1562年春',
    text: [
      '达耶什再次送来血爪家族的消息，罗阇右翼将在关键时刻撤走。纸上把这个动作称为避免同信者相残，却没有说明会暴露仍守在中央的其他士兵。',
      '你问他中央那些人的信仰与性命是否也应被考虑。他回答家族已经作了决定，若你先前得到接防联络，仍可让共同守卫在空位出现前站进去。',
      '军团将靠这个空隙赢得会战。你能看见决定性时刻靠近，拥有准备的人也必须自己选择是否承担它。'
    ],
    choices: [
      {
        text: '将撤翼警告送到救护队与守军',
        goto: 'a3_09',
        effects: [
          'world accord +1'
        ],
        result: '收信的人开始准备各自能做的事，救护棚向更安全的地方挪开。'
      },
      {
        text: '问清骑兵入阵的信号和回转方向',
        check: {
          skill: 'insight',
          dc: 15,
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
          text: '达耶什没有替家族辩解，指出号角换拍时骑兵会借左侧烟尘回转。',
          effects: [
            'flag cavalry_read'
          ],
          goto: 'a3_09'
        },
        fail: {
          text: '他只肯告诉你撤兵时点，你仍提醒伙伴不要追逐看似退走的骑手。',
          effects: [],
          goto: 'a3_09'
        }
      }
    ],
    first: [
      {
        if: 'flag.sahrek_vouched',
        then: [
          'quest q_sahrek done'
        ]
      }
    ]
  },
  a3_09: {
    id: 'a3_09',
    title: '站到空位里',
    loc: '加马克里特侧翼高地',
    date: '1562年春',
    text: [
      '两军正在高地两侧向预定阵位集结，贾达尔的骑兵分成可以彼此掩护的队列，冲锋的号角还没有响。罗阇右翼仍由血爪家族守着，你知道他们即将撤离，传令兵正在各队之间确认交接。',
      '如果守卫、船队和接防联络已经齐备，你还有最后一次机会站进将要出现的空位，亲手迎住贾达尔，逼这场征服以不同方式结束。做出决定以后，你就不会再随救护队退回后营。',
      '若你选择继续救人，前方将按原来的命令开战。守住一条撤离路仍然有意义，只是不能阻止整个国家在这场战役中倒下。'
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
          'flag gd_from_a3'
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
        text: '留在救护路线，接应即将败退的人',
        goto: 'a3_10',
        effects: [
          'rep commons +1'
        ],
        result: '你把担架移到出阵方向，示意车夫把车辕朝向河埠，准备接住最先到来的人。'
      }
    ]
  },
  a3_10: {
    id: 'a3_10',
    title: '右翼转身',
    loc: '加马克里特战场侧缘',
    date: '1562年春',
    text: [
      '血爪家族的旗先向后移动，随后整列士兵退出右翼。中央的军官起初以为他们在换阵，直到看见贾达尔的骑兵加速穿过空出的地面，才拼命挥旗要求补位。',
      '骑兵没有正撞最厚的盾墙，他们先放箭逼盾转向，再沿侧面切入。你在训练场见过这个动作，如今盾后站着的是真人，倒下时也不会有教官吹哨停手。',
      '救护路线旁的第一排木障开始倾斜，车夫已经拉紧缰绳。你必须决定先接哪一处溃退的人。'
    ],
    choices: [
      {
        text: '用明确的撤退口令稳住失去指挥的士兵',
        goto: 'a3_11',
        effects: [
          'rep raj +1'
        ],
        result: '士兵重新知道自己应当保护哪辆车，撤伤路线没有被溃退的人群挤断。',
        tag: '阵营',
        if: "faction == 'duty'"
      },
      {
        text: '辨明骑兵回转，带伤兵离开切入方向',
        check: {
          skill: 'perception',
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
            },
            {
              if: 'flag.cavalry_read',
              n: 2,
              why: '已看清骑兵战法'
            }
          ]
        },
        ok: {
          text: '你认出烟尘里的第二列骑手，及时把担架转向浅滩，避开了下一次冲击。',
          effects: [
            'world shelter +1'
          ],
          goto: 'a3_11'
        },
        fail: {
          text: '烟尘遮住视线，你让大家紧贴木障撤退，付出一段艰难拖行后仍保住队伍。',
          effects: [],
          goto: 'a3_11'
        }
      },
      {
        text: '守在木障后，为伤兵留出撤走的时间',
        goto: 'a3_11',
        effects: [
          'hp -4',
          'rep commons +1'
        ],
        result: '你与能站起的人撑住木障，担架一副接一副从身后抬走。'
      }
    ],
    first: [
      'codex ghamakrit'
    ]
  },
  a3_11: {
    id: 'a3_11',
    title: '盾墙侧面',
    loc: '加马克里特救护道',
    date: '1562年春',
    text: [
      '突破后的骑兵分出一队冲向救护道，想夺下能运粮的车辆。带头骑手看见白布，却认为车里的士兵已经重新拿起兵器，举刀要求所有人停下。',
      '车里的人确实握着刀，只是害怕失去保护，没人能靠躺在担架上冲锋。你看见骑手准备从右侧绕车，身后还有没来得及上车的伤兵。',
      '你们必须守住这段路，让他们有机会先坐进车里，再讨论该向谁投降。'
    ],
    choices: [
      {
        text: '拦住整列奔马，护送伤兵离开',
        goto: 'a3_12',
        effects: [
          'flag a3_god_column',
          'world shelter +3',
          'world pressure -3'
        ],
        result: '骑手已经把长矛放平，车上的伤者只能攥住担架边缘。你伸手握住最前一匹马的缰绳，整列奔马同时停下。骑手跌坐在鞍上，眼看所有伤兵经过身边，没人再能抬矛拦路。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '迎住骑手，保护担架通过',
        combat: {
          title: '救护道侧击',
          intro: '两名军团骑手举刀绕向救护车右侧，车后还有没来得及上车的伤兵。你们必须守住这段路，让伤员先坐进车里。',
          enemies: [
            {
              id: 's1551_rider',
              n: 2
            }
          ],
          specials: [
            {
              id: 'terrain',
              name: '推开护道木障',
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
            goto: 'a3_12'
          },
          lose: {
            effects: [
              'hp 1',
              'world shelter -1',
              'flag a3_riders_won'
            ],
            goto: 'a3_12'
          },
          fled: {
            effects: [
              'world pressure +1',
              'flag a3_riders_won'
            ],
            goto: 'a3_12'
          }
        }
      },
      {
        text: '利用浅滩位置带车队脱离冲锋线',
        check: {
          skill: 'survival',
          dc: 16,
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
          text: '你沿预先查看的岸线转向，骑手失去冲锋距离，只能停下交涉。',
          effects: [],
          goto: 'a3_12'
        },
        fail: {
          text: '车轮陷进湿泥，你带众人推出来，伤者安全离开，你的旧伤再次裂开。',
          effects: [
            'hp -2'
          ],
          goto: 'a3_12'
        }
      }
    ]
  },
  a3_12: {
    id: 'a3_12',
    title: '旧部还在阵里',
    loc: '加马克里特断旗坡',
    date: '1562年春',
    text: [
      {
        if: 'flag.a3_riders_won',
        text: '你被骑手逼退，他们夺走两辆空车才调头离开，伤兵靠同伴搀扶挤上了剩下的车。'
      },
      '{?party.viraj:毗罗阇|一名老兵}认出一面被折断的旧军旗，旗旁仍有他的旧部困在散开的盾阵中。新的军团联络官提出，只要你把这些人当作抵抗者交出去，就准你的车队不经查验进城。',
      '{?party.viraj:毗罗阇|一名老兵}看清旗旁的伤兵，告诉你其中有人在山口替你们停过箭。他没有要求你替罗阇赢下整场战役，只请你别把曾经守约的人拿去换便利。',
      '前去接人会增加伤员，也会让军团质疑你是否在帮助敌军重组。拒绝的人则能立刻得到一条好走的路。'
    ],
    choices: [
      {
        text: '以精灵的身份拒绝军团的优待，请伤兵一同通行',
        if: "race == 'elf'",
        goto: 'a3_13',
        effects: [
          'flag viraj_comrades',
          'approval viraj +2',
          'rep legion -2',
          'world trust +1'
        ],
        result: '联络官原本指望你更愿意接受军团的方便。你当着他把自己的通行位置让给第一副担架，再请他说明精灵为何需要用弃置伤者来证明忠诚。围观士兵让开路，{?party.viraj:毗罗阇|那名老兵}护送旧部走到车队旁。'
      },
      {
        text: '拒绝交易，接回困住的旧部',
        goto: 'a3_13',
        effects: [
          'flag viraj_comrades',
          'approval viraj +2',
          'gold -15',
          'rep legion -1'
        ],
        result: '联络官收下你付的手续钱，旧部放下重盾跟你们离开，{?party.viraj:毗罗阇|那名老兵}走在最后，替每个人确认脚下的路。'
      },
      {
        text: '接受快捷通行，把旧部交给军团处理',
        goto: 'a3_13',
        effects: [
          'rep legion +2',
          'companion -viraj',
          'flag viraj_left'
        ],
        result: '留守旧部的老兵取下军旗，站回伤者身边，没有跟上获准进城的车队。'
      }
    ]
  },
  a3_13: {
    id: 'a3_13',
    title: '国王的最后一道命令',
    loc: '加马克里特中军外围',
    date: '1562年春',
    text: [
      '罗阇中军的旗倒下了，跑来的传令兵说赫曼特森已经战死，他的儿子们也没能离开战场。最后传出的命令仍在要求残部保护向河边退去的人。',
      '你只见到被抬下来的王家旗帜，没有凭空赶到国王最后站着的位置。{?party.viraj:毗罗阇|一名老兵}听完，把一名仍想冲回去的士兵按到担架旁，请他照看活着的同袍。',
      '前方已经无法再组成完整军阵，传令兵却还攥着那道命令。你可以把它用在撤退上，让士兵知道自己还有能完成的责任。'
    ],
    choices: [
      {
        text: '将最后军令传给残部，组织有序撤离',
        check: {
          skill: 'intimidation',
          dc: 16,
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
          text: '士兵重新排起保护担架的小队，王旗没有再冲向敌阵，而是留在撤离队列中。',
          effects: [
            'world shelter +1'
          ],
          goto: 'a3_14'
        },
        fail: {
          text: '残部听不清完整命令，你们逐队招呼，仍带走了愿意停下的人。',
          effects: [],
          goto: 'a3_14'
        }
      },
      {
        text: '集中能动的人搬运伤者，放弃重装备',
        goto: 'a3_14',
        effects: [
          'world shelter +1',
          'rep raj +1'
        ],
        result: '重盾与破枪留在地上，腾出的手把走不动的人抬向河岸。'
      }
    ],
    first: [
      'flag king_dead',
      'codex raj_fall',
      {
        if: 'flag.viraj_comrades',
        then: [
          'quest q_viraj done'
        ]
      }
    ]
  },
  a3_14: {
    id: 'a3_14',
    title: '渡板旁的抢夺',
    loc: '加马克里特河埠',
    date: '1562年春',
    text: [
      '溃退的人来到河埠，雇佣兵试图抢走最后几条船。他们说兵器比伤者更值得保存，因为下一场战争仍要靠这些兵器保护所有人。',
      '船主抵住船舷不肯松手，担架已排到上岸的坡道。你能听见身后骑兵的号角渐渐远去，眼前的危险却来自同样想活着离开的人。',
      '如果船被武装的人占满，不会打仗的人就得留在岸上。你必须给船主一个能执行的安排，也要有人守住它。'
    ],
    choices: [
      {
        text: '守住渡板，按伤势而非兵器分船位',
        combat: {
          title: '河埠争船',
          intro: '两名雇佣兵拔刀逼近渡板，要抢走最后几条船。你们必须守住坡道，让担架先上船，不能让兵器先上船。',
          enemies: [
            {
              id: 's1551_plunderer',
              n: 2
            }
          ],
          specials: [
            {
              id: 'terrain',
              name: '撤去侧面的渡板',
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
            goto: 'a3_15'
          },
          lose: {
            effects: [
              'hp 1',
              'world shelter -1',
              'flag a3_boats_lost'
            ],
            goto: 'a3_15'
          },
          fled: {
            effects: [
              'world pressure +1',
              'flag a3_boats_lost'
            ],
            goto: 'a3_15'
          }
        }
      },
      {
        text: '划出分批登船顺序，留武装者最后护岸',
        check: {
          skill: 'persuasion',
          dc: 16,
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
          text: '船主照你的顺序装人，雇佣兵得到最后一船的保证，终于退到岸上守住通道。',
          effects: [
            'world accord +1'
          ],
          goto: 'a3_15'
        },
        fail: {
          text: '部分雇佣兵不肯等待，你把自己的船位让出，留到最后才随船工离岸。',
          effects: [],
          goto: 'a3_15'
        }
      }
    ]
  },
  a3_15: {
    id: 'a3_15',
    title: '胜利者的马前',
    loc: '加马克里特停战线',
    date: '1562年春',
    text: [
      {
        if: 'flag.a3_boats_lost',
        text: '河埠那一夜你没能守住渡板，几条船被武装的人占走，剩下的伤者挤在岸上，到天亮才被渡过去。'
      },
      '贾达尔在停战线接见来交涉的人，身边的骑兵仍保持可以随时出发的队形。他已经赢得这场战役，却先问救护车带走了多少仍能回家的伤者。',
      '你说出路上的所见，包括军团士兵救人，也包括有人逼病人宣誓。贾达尔没有把后者全推给敌人的谎言，他说新帝国会教会人更好地承担苏雷尔的使命。',
      '阿米娜已经托商队在雄流城西门外租下院子，准备把这里的伤者送去。共市救护屋仍由原来的医者照看，这处新院需要另外取得接诊与运药的许可。',
      '你问拒绝归信者在帝国里能留在哪里。他看着身后即将进入罗祆腹地的军旗，要你先让这些人看见光能带来的生活。',
      {
        if: 'flag.a3_god_column',
        text: '整列伤兵都已经被你保住，他们平安抵岸。贾达尔得知这些人已放下兵器，命身旁的军官停止追索，把他们交由救护队照料。'
      }
    ],
    choices: [
      {
        text: '要求先保留不问信仰的救护屋',
        goto: 'a3_16',
        effects: [
          'world pressure -1'
        ],
        result: '他准许救护屋继续接诊，军官当场把这项要求写进进城交接的内容。'
      },
      {
        text: '请他公开约束抢掠与强迫宣誓的士兵',
        check: {
          skill: 'persuasion',
          dc: 16,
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
          text: '贾达尔叫来指挥官确认禁令，仍不放弃传教使命，但承认士兵无权借它掠夺。',
          effects: [
            'world pressure -1'
          ],
          goto: 'a3_16'
        },
        fail: {
          text: '他只给出局部许可，你把许可拿给最近的哨所，当天就接出被扣的伤者。',
          effects: [],
          goto: 'a3_16'
        }
      }
    ],
    art: 'load_4'
  },
  a3_16: {
    id: 'a3_16',
    title: '归家的人',
    loc: '停战线俘虏棚',
    date: '1562年夏',
    text: [
      '俘虏棚里的人听说国王已死，问的第一件事却是家里有没有收到消息。看守愿意释放伤者，要求保留能作战的人，几名已改宗的士兵则被要求立刻替新军队服役。',
      '{?party.sahrek:沙雷克|同行教士}提醒看守，刚念出的誓言也不能让伤口马上愈合。{?party.kamala:迦摩罗|随队医者}逐一检查，标出现在能走、需要搀扶和不能移动的人。',
      '你能争取一份按身体情况执行的安排，也可以先带走最危险的一批，把剩下的人交给后续联络。',
      {
        speaker: '迦摩罗',
        text: '伤口在你手里合上得很快，病人敢回家却需要有人把门打开。今天两件事都有人做了。',
        if: 'is.god && party.kamala'
      }
    ],
    choices: [
      {
        text: '按伤情争取返乡与休养，不按信仰征人',
        check: {
          skill: 'medicine',
          dc: 16,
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
          text: '看守接受医者的结论，改宗者和旧信徒都按同一份伤情标准离开棚子。',
          effects: [
            'world shelter +1'
          ],
          goto: 'a3_17'
        },
        fail: {
          text: '看守只准最危重者离开，你留下明确名单并派船工接下一批，至少不让人悄悄消失。',
          effects: [],
          goto: 'a3_17'
        }
      },
      {
        text: '优先送回重伤者，承担下一批接送费用',
        goto: 'a3_17',
        effects: [
          'gold -20'
        ],
        result: '重伤者先上车，你付出后续运费，让等候的人知道还会有车来。'
      }
    ]
  },
  a3_17: {
    id: 'a3_17',
    title: '留下的空席',
    loc: '加马克里特临时墓地',
    date: '1562年夏',
    text: [
      '临时墓地旁，有人摆出几件认不出主人的衣物，等幸存者来辨认。王家的人要先取回属于贵族的东西，村民则怕自己的亲属会被埋到再也找不到的地方。',
      '你看到一位少年拿着两只不成对的鞋，始终不肯承认其中一只已经找不到主人。远处的教士开始为不同信仰的人分别安置，缺少人手的那边显得格外安静。',
      '战争的胜负已经分明，这里的责任却没有因此结束。你还能决定怎样让活着的人找到死去的人。'
    ],
    choices: [
      {
        text: '安排不同信仰的人共同辨认遗物',
        goto: 'a3_18',
        effects: [
          'flag graves_known',
          'world trust +1'
        ],
        result: '遗物被送到能认出它们的人手里，墓地保留了家属能重新找来的路径。'
      },
      {
        text: '协调教士与军官，确保普通死者也有人安葬',
        check: {
          skill: 'religion',
          dc: 15,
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
          text: '教士分出人手，军官提供车具，贵族和乡民的家属都得到能辨认的安葬处。',
          effects: [
            'flag graves_known',
            'rep commons +1'
          ],
          goto: 'a3_18'
        },
        fail: {
          text: '人手仍不够，你留下协助到夜里，让最后几户家属不必独自掘土。',
          effects: [],
          goto: 'a3_18'
        }
      }
    ]
  },
  a3_18: {
    id: 'a3_18',
    title: '向雄流城',
    loc: '通往雄流城的河道',
    date: '1562年夏',
    text: [
      '军团沿河向雄流城推进，旧罗阇的一些地方力量选择归附，另一些转向新的政治联盟。这里将出现一个新的帝国，却不会让所有旧国土地在同一天变成同一种生活。',
      '你们的船驶过仍有人劳作的田地，孩子在岸上问车里装的是伤兵还是教师。阿米娜告诉他们，两种都有，船靠岸时谁需要帮忙就先接谁。',
      '你带来的每一个承诺都将在都城接受新的考验。活着的同伴坐在船舷旁，离开的人留在他们决定守护的地方。'
    ],
    choices: [
      {
        text: '进入雄流城，守住已经答应过的事',
        goto: 'f_01',
        effects: [
          'quest q_main stage 6'
        ],
        result: '船靠上城外河埠，你们先把担架送上岸，再抬下装书与工具的箱子。'
      }
    ],
    first: [
      'level 8',
      'codex vanrahar'
    ],
    art: 'ev_anb_global_trade'
  }
};
