// s1127 / act3.js: scene data.
export const SCENES = {
  a3_01: {
    id: 'a3_01',
    title: '第二次死讯',
    loc: '巨港城宫门外院',
    date: '1137年12月21日',
    text: [
      '宫门里传来急促的喊声，随后所有公开传令的人都被要求退开。过了一阵，一名受伤侍从从侧门出来，告诉外院贾埃雷尔已经遇刺。你等到另一位能够独立确认的人到场，才把消息告诉守着家属的队伍。',
      '十年前父亲遇刺时留下的期待，在儿子身上又断了一次。外院的人有人哭，有人立即去找自己的孩子，还有军官先问哪一道命令从此还算数。',
      '你没能进入那扇门，不能把局部准备说成已救下皇帝。此刻仍活着的人却需要一个能够执行的决定，先让他们离开争权者正在集结的宫门。',
      {
        if: 'flag.safe_muster',
        text: '你先前标出的集合点已有住户等候，惊乱没有使他们各自跑进陌生军营。'
      }
    ],
    choices: [
      {
        text: '带住户前往集合处，公开说明已确认的死讯',
        goto: 'a3_02',
        effects: [
          'world trust +1',
          'rep commons +1'
        ],
        result: '人们知道发生了什么，也知道该往哪里走，队伍没有被互相矛盾的喊话拆散。'
      },
      {
        text: '核对仍愿保护居民的守卫，建立临时指挥',
        check: {
          skill: 'insight',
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
          text: '几名公开守卫站出来，愿按先前约定保护住户，而不争谁先戴上新的徽记。',
          effects: [
            'world compact +1',
            'xp 15'
          ],
          goto: 'a3_02'
        },
        fail: {
          text: '军官彼此戒备，你先让他们分别保护熟悉的街口，避免把所有人逼进一次争权。',
          effects: [
            'xp 5'
          ],
          goto: 'a3_02'
        }
      }
    ],
    first: [
      'flag jaerel_dead',
      'level 6',
      'quest q_main stage 4',
      'codex murder1137'
    ],
    chapter: '第三幕 · 没有同一个声音',
    art: 'ev_anb_global_trade'
  },
  a3_02: {
    id: 'a3_02',
    title: '继承者在哪里',
    loc: '巨港城公开会厅',
    date: '1137年末',
    text: [
      '会厅里同时出现几份命令，有的要求军团西撤，有的要拥立新的东部保护者，有的冒用杰西丝的名字，让各地先把粮交给本地统领。真正来自西方的消息尚在漫长路上，没人能让道路突然缩短。',
      '迈拉的传信同事指出，年轻的杰西丝可以成为家族继承者，这不代表任何写着她名字的人都获准替她掌权。地方领袖则准备接管税仓，怕等到明确答复时什么都不剩。',
      '你要将“谁有继承身份”与“今天谁能强征”分开，避免所有暴力都藏进一个远方名字。'
    ],
    choices: [
      {
        text: '按宫门值守经验核对命令签发与传递顺序',
        goto: 'a3_03',
        effects: [
          'flag succession_verified',
          'world coercion -1'
        ],
        result: '你从传令链中指出两份私令先于可靠消息，仓守拒绝仅凭皇族名字交出粮食。',
        tag: '出身',
        if: "origin == 'gate'"
      },
      {
        text: '核对各项命令来源，拒绝冒名接管',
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
          text: '你找出无法核实的调粮令，地方仓守暂缓执行，西方使者得到真实副本。',
          effects: [
            'flag succession_verified',
            'world coercion -1',
            'xp 15'
          ],
          goto: 'a3_03'
        },
        fail: {
          text: '道路中断使核实困难，你先限定只执行保护居民的临时措施，拒绝交出全部仓库。',
          effects: [
            'xp 5'
          ],
          goto: 'a3_03'
        }
      },
      {
        text: '让仓库由居民与守军共同看守，等待可靠消息',
        goto: 'a3_03',
        effects: [
          'world compact +1',
          'rep court -1'
        ],
        result: '粮食没有被单独运走，暂守的人必须一起说明每次开仓的用途。'
      }
    ],
    first: [
      'codex jexis'
    ],
    art: 'ev_anb_global_trade'
  },
  a3_03: {
    id: 'a3_03',
    title: '宫门外的夺粮者',
    loc: '巨港城中央粮仓',
    date: '1137年末',
    text: [
      '瓦拉丹的副官带私兵来到粮仓，声称统领已经接管紧急军政，需要把粮转入私人军营。公开守卫拒绝开门，双方的枪尖挤在同一段台阶上。',
      '你认识其中几个领过救济粮的士兵，他们不想打同袍，却害怕失去最后的饷钱。仓后排着准备领饭的住户，争权者若先动手，最先被踩倒的会是这些没有盾的人。',
      '你可以解除私兵的包围，也能使犹豫的士兵退出，把真正执意夺仓的人暴露出来。'
    ],
    choices: [
      {
        text: '收起私兵的兵器，让粮仓与所有领粮者安全',
        goto: 'a3_04',
        effects: [
          'flag a3_god_granary',
          'flag granary_kept',
          'world livelihood +3',
          'world coercion -3',
          'unflag retreat_a3_03'
        ],
        result: '私兵把枪尖压到粮仓台阶上，住户被挤得无法退开。你让所有夺仓武器平稳落在空地，士兵再无法举起它们逼人。仓门打开，领粮者依次进出，副官必须在众人面前回答自己为何要抢走居民的粮。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '击退强行夺仓的私兵，保住共同粮库',
        combat: {
          title: '中央粮仓争夺',
          intro: '副官带来的两名私兵执意夺仓，枪尖已经抵上台阶，身后是排队领饭的住户。你要击退他们，保住共同粮库。',
          enemies: [
            {
              id: 's1127_private_guard',
              n: 2
            }
          ],
          specials: [
            {
              id: 'terrain',
              name: '关闭侧道木栅切断私兵合围',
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
              'flag granary_kept',
              'unflag retreat_a3_03'
            ],
            goto: 'a3_04'
          },
          lose: {
            effects: [
              'hp 1',
              'world livelihood -1',
              'flag granary_kept',
              'flag retreat_a3_03'
            ],
            goto: 'a3_04'
          },
          fled: {
            effects: [
              'world coercion +1',
              'flag granary_kept',
              'flag retreat_a3_03'
            ],
            goto: 'a3_04'
          }
        }
      },
      {
        text: '公开保证放下兵器者能领饭并离营',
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
          text: '几名士兵退开，副官失去包围粮仓的人手，只能带余部撤走。',
          effects: [
            'flag granary_kept',
            'world livelihood +1',
            'xp 15',
            'unflag retreat_a3_03'
          ],
          goto: 'a3_04'
        },
        fail: {
          text: '副官阻止士兵离开，你先把住户带进后院，公开守卫守住了仓门。',
          effects: [
            'flag granary_kept',
            'xp 5',
            'unflag retreat_a3_03'
          ],
          goto: 'a3_04'
        }
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a3_04: {
    id: 'a3_04',
    title: '一张空下来的椅子',
    loc: '巨港城会厅',
    date: '1138年初',
    text: [
      {
        if: 'flag.retreat_a3_03',
        text: '公开守卫从仓内接应，你们带住户退进后院，私兵没能夺走粮仓，外围摊棚却遭破坏。'
      },
      '新皇常坐的椅子被移到侧墙，桌上仍放着未完成的地方提案。塔塔卡的接待者来取遗留物，没有说明她今后的行程，也没有把她的悲痛变成别人争夺权力的理由。',
      '工人想知道补偿还算不算数，住户想知道允许留下的承诺是否随皇帝一起死去。你们以前若建立过具体执行者，今天还能找到他们，若一切只等君主亲自答应，门前便会挤满无处可去的人。',
      '你需要让已经实际成立的权利继续有人执行，同时承认那些没有完成的改革仍要重新争取。',
      {
        if: 'flag.granary_kept',
        text: '共同粮仓已经保住，原有补偿至少还有可以执行的物资。'
      },
      {
        if: 'flag.succession_verified',
        text: '冒名命令已经被拦下，仓守仍按可核实的公共职责发放物资。'
      }
    ],
    choices: [
      {
        text: '召回原有执行者，继续履行已生效的承诺',
        check: {
          skill: 'history',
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
          text: '工程官与地方代表共同承担未付的补偿，居民不必把旧承诺重新当作乞求。',
          effects: [
            'flag promises_kept',
            'world compact +1',
            'xp 15'
          ],
          goto: 'a3_05'
        },
        fail: {
          text: '部分官员已走，你从仍在的人员开始恢复最紧迫的事务，明确剩余缺口。',
          effects: [
            'xp 5'
          ],
          goto: 'a3_05'
        }
      },
      {
        text: '先开放会厅收容住户，不让空椅阻住帮助',
        goto: 'a3_05',
        effects: [
          'world livelihood +1',
          'rep commons +1'
        ],
        result: '侧室住进失去住所的人，守门人开始处理眼前事务，不再只回答等上面命令。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a3_05: {
    id: 'a3_05',
    title: '离开帝国的城市',
    loc: '巨港城地方议事庭',
    date: '1138年',
    text: [
      '苏缇在议事庭宣布地方不再等待帝国指派。听众为自治欢呼，随后有人要求先赶走所有精灵军属，把他们住过的房屋分给本地人。',
      '支持自治的人群里出现了不同的声音，有人只想结束征粮，有人却准备借国号变化取得邻居的屋。苏缇知道阻止后者会得罪自己眼前最响亮的支持者。',
      '你可以支持地方接管，同时要求承认现有住户，也可以把所有事重新交给军队。哪一种选择都应有实际承担，不能只换一句口号。',
      {
        speaker: '苏缇',
        text: '你站在这里，我不能再说逐人只是没有别的办法。',
        if: 'is.god'
      }
    ],
    choices: [
      {
        text: '召集互助住户，要求新权力承认所有现有家屋',
        goto: 'a3_06',
        effects: [
          'flag local_rights',
          'world trust +1'
        ],
        result: '邻居们共同作证，地方自治不能被解释成允许其中一批人夺走另一批人的生活。',
        tag: '阵营',
        if: "faction == 'neighbors'"
      },
      {
        text: '要求地方掌权者同时承担保护所有住户的责任',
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
          text: '苏缇公开反对按族属夺屋，地方接管以保护既有生活为前提开始进行。',
          effects: [
            'flag local_rights',
            'world trust +1',
            'xp 15'
          ],
          goto: 'a3_06'
        },
        fail: {
          text: '人群仍有反对，你帮助愿意守约的居民组成街区看守，先阻止当夜逐人。',
          effects: [
            'xp 5'
          ],
          goto: 'a3_06'
        }
      },
      {
        text: '将住户问题交给共同听诉，拒绝当场分屋',
        goto: 'a3_06',
        effects: [
          'rep cities -1',
          'world coercion -1'
        ],
        result: '空房与现有住处被分开处理，没有人仅凭喊得更响便取得邻人的门钥匙。'
      }
    ],
    first: [
      'level 7'
    ],
    art: 'ev_anb_global_trade'
  },
  a3_06: {
    id: 'a3_06',
    title: '退伍者的工钱',
    loc: '巨港城修械市集',
    date: '1138年',
    text: [
      '修械市集里摆着军队留下的皮甲与工具，退伍兵卖掉备用兵器，想买一辆能带家属西行的车。何澄愿意提供贷款，条件是未来几年必须替行会工作。',
      '达拉请你帮忙看看，哪些是合理的雇佣，哪些只是把私人军饷换成另一种不能离开的债。士兵需要工钱，商旅也需要护卫，没有必要把每一次合作都视为阴谋。',
      '市集同时提供补给，你可以整顿队伍，再帮助那些第一次离开军营生活的人学会自己签下可以履行的约定。'
    ],
    choices: [
      {
        text: '核清工期、报酬和可解除的条件',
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
          text: '退伍者知道自己实际要做什么，行会接受公开工期，债不再自动传给家属。',
          effects: [
            'rep guilds +1',
            'world livelihood +1',
            'xp 15'
          ],
          goto: 'a3_07'
        },
        fail: {
          text: '条款仍有争议，你建议先做短期雇佣，避免急着把多年生活押进去。',
          effects: [
            'xp 5'
          ],
          goto: 'a3_07'
        }
      },
      {
        text: '联系共同路务，让愿意留下者先有工作',
        goto: 'a3_07',
        effects: [
          'rep legion +1',
          'world compact +1'
        ],
        result: '修路队接纳退伍者，他们不必立即在参军与流落街头之间选一个。'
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
  a3_07: {
    id: 'a3_07',
    title: '已经留下的邻居',
    loc: '巨港城混居街区',
    date: '1138年',
    text: [
      '混居街的人重新修整门窗，有些精灵准备跟军团西走，也有些把行李放回了屋里。本地邻居正在讨论若新地方军头来搜查，应由谁站出来说明这些人确实住在这里。',
      '一位寡妇说，她不想替帝国发誓，只想让会修水轮的邻居继续留下。她的儿子在旧征服中死去，这句话因此很难说出口，屋里的人也没有要求她先原谅过去。',
      '你可以把共同守护变成实际轮班与通报，也可以先帮助决定离开的人安全处置家产。'
    ],
    choices: [
      {
        text: '用虎人吼声压住围街者，护住撤离的家属',
        goto: 'a3_08',
        effects: [
          'flag neighbors_guarded',
          'world trust +1'
        ],
        result: '你发出有力吼声使逼近者停步，家属得以走进共同守卫的院子，邻人随后合上安全的门。',
        tag: '种族',
        if: "race == 'harimari'"
      },
      {
        text: '组织街区共同值守，明确禁止集体报复',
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
          text: '住户知道遇到搜查该找谁作证，精灵与本地人轮流守同一条街。',
          effects: [
            'flag neighbors_guarded',
            'world trust +1',
            'xp 15'
          ],
          goto: 'a3_08'
        },
        fail: {
          text: '部分住户仍害怕，你先从自愿的几家开始，把退路与求助方式讲清。',
          effects: [
            'xp 5'
          ],
          goto: 'a3_08'
        }
      },
      {
        text: '保护自愿离开者出售与带走自己的财物',
        goto: 'a3_08',
        effects: [
          'rep commons +1',
          'rep guilds -1'
        ],
        result: '准备西行的人没有因急迫而被夺走全部家产，留下的人也不被迫一起离开。'
      }
    ],
    art: 'ev_anb_global_trade',
    first: [
      'codex arawkelin'
    ]
  },
  a3_08: {
    id: 'a3_08',
    title: '自己称作总督的人',
    loc: '巨港城南路关口',
    date: '1138年',
    text: [
      '南路关口出现一位自称总督的军头，他既没有可靠的帝国任命，也没有地方会议的授权，却已经让骑手逐车收粮。骑手说若没有他们，沿路的盗匪会更多，认为这便足以让任何要求成立。',
      '路务工人被扣在关口，正在修桥的木料也被拖进军营。你过去建立的道路互助能召来帮手，却仍需要有人站到持刀者面前，让他们放开路。',
      '被扣工人的家属就在坡下等，你不能把这次实际胜负交给下一场尚未召开的会谈。'
    ],
    choices: [
      {
        text: '拆下侧栏绕到关后，控制带头骑手的缰绳',
        goto: 'a3_09',
        effects: [
          'flag road_workers_free',
          'world coercion -1',
          'unflag retreat_a3_08'
        ],
        result: '你借训练判断马的转向，在狭处制住带头者，工人带着工具从敞开的关后离开。',
        tag: '职业',
        if: 'is.martial'
      },
      {
        text: '击退擅自设关的骑手，释放路务工人',
        combat: {
          title: '南路擅权关卡',
          intro: '两名骑手拔刀拦在关口，扣着路务工人，坡下的家属都在等。你要击退他们，让工人带着工具离开关口。',
          enemies: [
            {
              id: 's1127_private_guard',
              n: 2
            }
          ],
          specials: [
            {
              id: 'terrain',
              name: '拆开路障绳索限制骑手回转',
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
              'flag road_workers_free',
              'unflag retreat_a3_08'
            ],
            goto: 'a3_09'
          },
          lose: {
            effects: [
              'hp 1',
              'world livelihood -1',
              'flag road_workers_free',
              'flag retreat_a3_08'
            ],
            goto: 'a3_09'
          },
          fled: {
            effects: [
              'world coercion +1',
              'flag road_workers_free',
              'flag retreat_a3_08'
            ],
            goto: 'a3_09'
          }
        }
      },
      {
        text: '让士兵看清冒名总督没有共同供给来源',
        check: {
          skill: 'intimidation',
          dc: 15,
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
          text: '骑手发现沿路村镇都拒绝承认私关，带头者失去支持，工人与木料被放出。',
          effects: [
            'flag road_workers_free',
            'world coercion -1',
            'xp 15',
            'unflag retreat_a3_08'
          ],
          goto: 'a3_09'
        },
        fail: {
          text: '军头仍拒绝退让，你带工人从修桥便道脱身，留下共同守卫监视关卡。',
          effects: [
            'flag road_workers_free',
            'xp 5',
            'unflag retreat_a3_08'
          ],
          goto: 'a3_09'
        }
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a3_09: {
    id: 'a3_09',
    title: '已经发生的事',
    loc: '巨港城南路高坡',
    date: '1138年',
    text: [
      {
        if: 'flag.retreat_a3_08',
        text: '工人借你们拖住骑手的空隙走出便道，共同守卫从坡后接应。人和工具获救，关卡仍需地方后续拆除。'
      },
      '高坡上可以看见城市与不断离开的军队。贾埃雷尔已经死去，帝国东部的共同命令正一段段断开，地方有机会接管自己的生活，也有人在借这个机会夺走别人的一切。',
      '你救出的工人就在坡下收回工具，说明历史的大败并没有使每一场胜利失去意义。接下来仍能护住街道与道路，却不能用这些局部成果宣称那一夜从未发生。',
      {
        if: 'is.god',
        text: '你仍有神性，可以亲自收复被夺去的生活，明确在当下让被刺杀者复生，再结束以继承为名的武力争夺。那将是新的神迹，不会抹去死者家属已经经历的哀痛。'
      },
      {
        if: 'flag.road_workers_free',
        text: '刚获自由的工人收好木料与工具，他们今天的平安不会因远处的大败被重新夺回。'
      }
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
          'flag gd_from_a3'
        ],
        result: '你交接身边事务，独自走向武装与命令聚集的地方，决定亲手结束这场危机。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '带工人与工具回城，继续保护仍能做成的事',
        goto: 'a3_10',
        effects: [
          'world livelihood +1'
        ],
        result: '工人回到自己的桥段，家属见到人回来，下一步生活终于有了依靠。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a3_10: {
    id: 'a3_10',
    title: '西撤的命令',
    loc: '巨港城军营',
    date: '1138年',
    text: [
      '可靠的西撤安排终于到达部分军营，军官开始拆下旧旗，要求士兵准备穿过萨拉哈德沙漠返回西方。有人愿意走，有人已在东洲成家，问自己的家属是否必须一起上路。',
      '瓦拉丹的余党试图把所有留下者称作逃兵，地方军头又准备把所有离开者的屋直接收走。达拉说，军队可以结束一段服役，却没有资格替所有人的余生作同一个决定。',
      '你需要让退伍、继续服役与家属居留成为不同的选择，使这场撤退不必再吞掉每一个私人关系。'
    ],
    choices: [
      {
        text: '逐项分开军籍、住处与家属的选择',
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
          text: '公开军官同意退伍者登记离营，家属居留另议，不再自动随军身份被处置。',
          effects: [
            'flag departure_choice',
            'world trust +1',
            'xp 15'
          ],
          goto: 'a3_11'
        },
        fail: {
          text: '军官担心缺员，你先争取让家属不被强制带走，继续为退伍者逐人说明。',
          effects: [
            'xp 5'
          ],
          goto: 'a3_11'
        }
      },
      {
        text: '帮助愿意离军者进入共同路务与街区防卫',
        goto: 'a3_11',
        effects: [
          'rep legion -1',
          'world compact +1'
        ],
        result: '有实际工作与责任的人能够留下，不再只能靠躲藏逃过调动。'
      }
    ],
    art: 'ev_anb_global_trade',
    first: [
      'codex azkare'
    ]
  },
  a3_11: {
    id: 'a3_11',
    title: '休息以后再决定',
    loc: '巨港城旧军客舍',
    date: '1138年',
    text: [
      '客舍里坐着准备西行与准备留下的人，桌上摊开的是不同方向的路图。士兵终于可以脱下盔甲睡一夜，家属却仍担心醒来时队伍已经替他们选好了路。',
      '你让负责招募的人先离开院子，说明休息不能与明日是否服役交换。愿意离去的人需要恢复体力，愿意留下的人也需要从惊乱中重新想清楚。',
      '炉火边有人想念贾埃雷尔，也有人说终于可以不再等皇帝点头。两种声音都在这里，没有人需要为了领一张床而先答出正确的怀念。'
    ],
    choices: [
      {
        text: '安排共同值夜，让每个人先安心休息',
        goto: 'a3_12',
        effects: [
          'rest long',
          'world livelihood +1'
        ],
        result: '院门守住了一夜，没有人被趁睡带走，清晨大家能自己继续讨论方向。'
      },
      {
        text: '为不同路线安排可靠联络与求助处',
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
          text: '西行与留居者各有联系的人，不必因离开队伍就彻底失去支持。',
          effects: [
            'world compact +1',
            'xp 15'
          ],
          goto: 'a3_12'
        },
        fail: {
          text: '道路消息仍不完整，你标出已经证实的节点，未知部分留待途中再核。',
          effects: [
            'xp 5'
          ],
          goto: 'a3_12'
        }
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a3_12: {
    id: 'a3_12',
    title: '迈拉的两封信',
    loc: '巨港城旧军客舍外',
    date: '1138年',
    text: [
      '迈拉带着母亲与伴侣的两封信来见你。军官愿让她的伴侣保留住处，条件是先到军营作她服役的担保，直到她把下一批密令送到西方。',
      '迈拉说自己可以承担危险的传信工作，却不能把另一个人的自由拿来证明忠诚。她的伴侣也来了，明确愿意等她回来，但不愿住进军队指定的院子。',
      '你可以帮他们保留这种彼此选择的关系，也可以用所谓安全安排让一个人替另一个人的行动付出不可退出的代价。'
    ],
    choices: [
      {
        text: '拒绝扣留伴侣，让迈拉自行决定去留与服役',
        goto: 'a3_13',
        effects: [
          'flag maira_choice',
          'quest q_maira done',
          'rep west -1',
          'world trust +1',
          'approval maira +2'
        ],
        result: '伴侣回到自己的住处，迈拉可以自愿传信或留下，不再把亲人的自由抵在命令下面。'
      },
      {
        text: '接受军方担保要求，确保重要密令及时送达',
        goto: 'a3_13',
        effects: [
          'flag maira_left',
          'companion -maira',
          'rep west +1',
          'world coercion +1'
        ],
        result: '军营接收了她的伴侣，迈拉留下争取放人，没有随队继续走。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a3_13: {
    id: 'a3_13',
    title: '道路不属于一面旗',
    loc: '巨港城西路桥头',
    date: '1139年',
    text: [
      '旧军离开后，西路桥的养护款无人再按原额支付，河水开始掏空桥基。沿路城市都要通行，却认为修在别人的地界便该由别人承担，行会趁机提出永久收费。',
      '你曾经争取的共同路务现在要面对真正的检验。桥若塌了，军队可以另寻路线，推车的住户与赶牲畜的人却可能失去一季生计。',
      '工人把裂缝指给你看，今天能先做支撑，接下来仍需要城市之间承担一项长期责任。',
      {
        speaker: '路务工人',
        text: '你能让桥今天就回来，我们愿意接下以后每天的维护。',
        if: 'is.god'
      }
    ],
    choices: [
      {
        text: '按照使用与能力分担修桥，而不出售永久路权',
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
          text: '沿路代表分别提供木料、工钱与护卫，桥得到修复，责任有了具体接手的人。',
          effects: [
            'flag highway_kept',
            'world compact +1',
            'xp 15'
          ],
          goto: 'a3_14'
        },
        fail: {
          text: '分摊仍有争议，你先让最常使用的几方承担紧急支撑，保留后续追偿。',
          effects: [
            'xp 5'
          ],
          goto: 'a3_14'
        }
      },
      {
        text: '先带人加固桥基，承担当前物资短缺',
        goto: 'a3_14',
        effects: [
          'world livelihood -1',
          'flag highway_kept'
        ],
        result: '木料先用于桥基，队伍的备用物资减少，推车的人仍能安全过河。'
      }
    ],
    first: [
      'codex highway'
    ],
    art: 'ev_anb_global_trade'
  },
  a3_14: {
    id: 'a3_14',
    title: '强大的西方',
    loc: '西行商旅会所',
    date: '1139年',
    text: [
      '从西方回来的商队说，杰西丝已接过父兄的家族权威，布勒瓦尔的军队与官署仍有庞大资源。她的使者愿意接纳有经验的人，许诺新的职位与保护。',
      '这不是只有流亡者才会选择的方向，一些人确实希望参与一个仍能发号施令的政权。也有人问，若把一切重新押在一位年轻统治者身上，是否又会走回曾经的路。',
      '你可以为未来西行保留联系，但不能假装她已经在这个年份完成后来全部征服，也不能让空泛的强大替具体的任职条件作答。'
    ],
    choices: [
      {
        text: '询问任职与家属安置的实际条件',
        check: {
          skill: 'insight',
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
          text: '使者明确哪些职位能兑现，哪些只是招募希望，愿意西行者有了可判断的信息。',
          effects: [
            'flag west_terms',
            'rep west +1',
            'xp 15'
          ],
          goto: 'a3_15'
        },
        fail: {
          text: '使者只肯给出宽泛保证，你保留联系，但不让家属先交出全部产业。',
          effects: [
            'xp 5'
          ],
          goto: 'a3_15'
        }
      },
      {
        text: '先维持东洲事务，只答应交换可靠消息',
        goto: 'a3_15',
        effects: [
          'rep cities +1',
          'world compact +1'
        ],
        result: '使者留下通信渠道，地方人也知道你没有在他们最需要承担时悄悄离开。'
      }
    ],
    art: 'ev_anb_global_trade',
    first: [
      'codex elizar'
    ]
  },
  a3_15: {
    id: 'a3_15',
    title: '统领留下的军营',
    loc: '巨港城外废营',
    date: '1139年',
    text: [
      '瓦拉丹带走核心私兵以后，他留下的副官仍占着一座粮营。营中收容了不愿西撤的士兵，副官以保护他们为名要求附近村庄供粮，又宣称统领很快会回来取得全东洲的权力。',
      '你知道现实已经远远离开那项野心，各地都不承认他的命令。几名士兵想离营，却怕家属被扣在营内，与你从前见过的院子没有多少不同。',
      '你可以先让愿意退出的人找到安全办法，再对坚持劫掠的武装动手，使一座私人军营真正失去继续勒索的能力。'
    ],
    choices: [
      {
        text: '安排士兵与家属公开离营，拆散副官的控制',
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
          text: '几户家属先被接出，愿意退出的士兵放下私兵徽记，营里只剩执意抢粮者。',
          effects: [
            'flag private_ranks_split',
            'world coercion -1',
            'xp 15'
          ],
          goto: 'a3_16'
        },
        fail: {
          text: '副官封住营门，你将退出条件传给外围岗哨，仍有人找到机会离开。',
          effects: [
            'xp 5'
          ],
          goto: 'a3_16'
        }
      },
      {
        text: '联合村庄与公开守卫，停止向私营继续供粮',
        goto: 'a3_16',
        effects: [
          'rep commons +1',
          'world compact +1'
        ],
        result: '村人知道自己不会单独受报复，私营不能再挑一户人家威胁所有人。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a3_16: {
    id: 'a3_16',
    title: '结束一座私营',
    loc: '巨港城外粮营',
    date: '1139年',
    text: [
      '副官躲在粮营后侧的车棚下，催两名私兵去抓家属作撤离筹码。他自己把马牵到后门，随时准备逃走。营门后的家属急着出来，门外的村民却怕混在其中的持刀者，双方只隔着一条被车轮压坏的窄路。',
      '你必须亲自截住这队人，让他们无法再把平民当作军队的一部分。瓦拉丹本人已离开，不会在这里替他的手下承担后果，你赢下的将是此地实际的自由。',
      '达拉派来公开守卫接应，村民把熟悉的小路让给无武器的家属，剩下的刀必须由你们挡住。',
      {
        if: 'flag.private_ranks_split',
        text: '已经带家属离营的士兵向你标出安全侧道，公开的退出保证削弱了副官最后的控制。'
      }
    ],
    choices: [
      {
        text: '击败挟持家属的私兵，拆除粮营',
        combat: {
          title: '粮营最后的私兵',
          intro: '冲在最前的两名私兵拔刀拦住营门，要挟持家属作撤离的筹码。你要击败他们，让营门后的人平安出来。',
          enemies: [
            {
              id: 's1127_private_guard',
              n: 2
            }
          ],
          specials: [
            {
              id: 'terrain',
              name: '推开营车分隔人质与持刀者',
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
              'flag camp_broken',
              'world coercion -2',
              'flag deputy_caught',
              'unflag deputy_fled',
              'unflag deputy_barred',
              'unflag retreat_a3_16'
            ],
            goto: 'a3_17'
          },
          lose: {
            effects: [
              'hp 1',
              'world livelihood -1',
              'flag camp_broken',
              'flag deputy_fled',
              'unflag deputy_caught',
              'unflag deputy_barred',
              'flag retreat_a3_16'
            ],
            goto: 'a3_17'
          },
          fled: {
            effects: [
              'world coercion +1',
              'flag camp_broken',
              'flag deputy_fled',
              'unflag deputy_caught',
              'unflag deputy_barred',
              'flag retreat_a3_16'
            ],
            goto: 'a3_17'
          }
        }
      },
      {
        text: '使最后的士兵弃械，保证家属不被追究',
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
          text: '两名私兵看见外面已经有人接应家属，丢下兵器。你穿过营门堵住车棚，副官松开缰绳，接受公开守卫拘押。',
          effects: [
            'flag camp_broken',
            'world coercion -1',
            'xp 15',
            'flag deputy_caught',
            'unflag deputy_fled',
            'unflag deputy_barred',
            'unflag retreat_a3_16'
          ],
          goto: 'a3_17'
        },
        fail: {
          text: '副官拒绝投降，你带家属先从侧道离开。他趁营门混乱骑马逃走，公开守卫随后封住空下来的营地。',
          effects: [
            'xp 5',
            'flag deputy_fled',
            'unflag deputy_caught',
            'unflag deputy_barred',
            'unflag retreat_a3_16'
          ],
          goto: 'a3_17'
        }
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a3_17: {
    id: 'a3_17',
    title: '村庄分回粮食',
    loc: '巨港城近郊',
    date: '1139年',
    text: [
      {
        if: 'flag.retreat_a3_16',
        text: '公开守卫接走家属，你们退到侧道，村庄停止供给后私兵弃营离去。守卫拆下营门，副官却已趁你们救人时骑马逃走。'
      },
      '粮营不再能收粮，村人来到堆满谷袋的空地，争论怎样分回被征走的粮。几个领袖想按家族威望先领，工人则要求让损失最重的住户先过冬。',
      '已经退出私兵的士兵也在搬袋，他们既做过伤害人的事，也可能亲手帮助补偿。你不能用一句所有人都有苦衷抹掉责任，也不能让家属因为亲人当过兵就永远领不到饭。',
      '眼前这次分配会决定地方的新秩序是否只是换了一批先伸手的人。',
      {
        if: 'flag.deputy_caught',
        text: '你们截住了车棚后的副官，公开守卫将他押到村人面前。他说粮食都是士兵自行拿走的，一位农妇认出曾由他亲口指定的粮袋数，要求留下他听完每户的指认。'
      },
      {
        if: 'flag.deputy_fled',
        text: '副官逃向东边渡口，你没有为追他把家属再丢给私兵。退伍士兵向沿河村庄说清他的相貌与常用借饷说辞，村人答应见到他先报信，不再独自开门供粮。'
      },
      {
        if: 'flag.camp_broken',
        text: '那座私营已经被拆散，村人能够公开来领粮，不必再担心有人守在营门里记住他们。'
      }
    ],
    choices: [
      {
        text: '按实际损失与当季生计公开分配',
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
          text: '最缺粮的住户先领到口粮，士兵帮助搬运并接受具体追偿，家属没有被连坐。',
          effects: [
            'flag grain_returned',
            'world livelihood +2',
            'xp 15'
          ],
          goto: 'a3_18'
        },
        fail: {
          text: '旧损失难以全部核清，你先分生活必需，再将争议交给能继续听诉的人。',
          effects: [
            'xp 5'
          ],
          goto: 'a3_18'
        }
      },
      {
        text: '拒绝按族属与军籍排除家属，先保证所有人过冬',
        goto: 'a3_18',
        effects: [
          'world trust +1',
          'rep cities -1'
        ],
        result: '每户都领到基本口粮，领袖仍可争自己的份额，却不能让另一家的孩子先挨饿。'
      }
    ],
    art: 'ev_anb_global_trade'
  },
  a3_18: {
    id: 'a3_18',
    title: '到了1140年',
    loc: '巨港城会厅前路',
    date: '1140年初',
    text: [
      '巨港城度过了新皇死后的几个年头，帝国东部已经失去原来的统一裁决。你们守住的街区、道路与粮仓仍在，有些人西去，有些人留下，新的地方权力开始要求更多服从。',
      '苏缇请你参加最后一轮会谈，决定哪些公共事务交给谁，谁能在掌权者违约时接替。远处也有风声，说白洪幸那边的勒芒卡一旦出事，继承会成为不安的源头。',
      '这次会谈不会重新召回整个帝国，它将决定你亲手保护的地方能否继续生活，以及你之后愿意站在哪里。'
    ],
    choices: [
      {
        text: '进入地方会谈，完成最后的交接',
        goto: 'f_01',
        effects: [
          'quest q_compact done',
          'quest q_main stage 5'
        ],
        result: '你带来各处已经能负责的人，让他们直接面对接下来将发令的领袖。'
      }
    ],
    first: [
      'level 8'
    ],
    art: 'ev_anb_global_trade'
  }
};
