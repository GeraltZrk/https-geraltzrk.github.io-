// s1750 / rewrite_mortal.js: scene data.
export const SCENES = {
  rw_01: {
    id: 'rw_01',
    title: '由你发出信号',
    loc: '巨港城 · 内湾小艇码头',
    date: '1759年9月12日',
    text: [
      '你让各队领头人靠近，指给他们看河口的旗舰。引水师要把人送到浅水边，外沙洲的炮垒负责牵制护航舰，登船的人则由你带领。所有人都知道自己承担哪一段，也知道受伤以后会从哪里撤走。',
      '这次行动要阻止公司接管港口，却不能把港口交还给把人当作财产的旧主人。你当众说明，战后仍允许商人做生意，任何武装却不能再凭货债强征居民。守炮人和船主各自确认，愿意为这样的安排出力。',
      '雷诺的优势是重炮、完整的指挥和地方权势之间的分裂，你们不能靠勇气抹掉这些事实。已经完成的准备让你有机会登上他的船，真正改变结局的那一步仍须由你亲自走完。你逐一确认撤伤的小艇留有空位，随后把接应绳交到掌艇者手中。',
      {
        if: 'flag.rw_god_supplied',
        text: '你所创造的小艇、守岸力量与通路已经成为真实的援助。即使此刻收起神力，船仍能浮，守炮人仍能履行共同的承诺。'
      }
    ],
    choices: [
      {
        text: '确认各队职责，带头出发',
        goto: 'rw_02',
        req: 'flag.rw_pilots && flag.rw_powder && flag.rw_channel',
        reqText: '需三项持久准备',
        effects: [
          'world liberty +1'
        ],
        result: '你走上第一条小艇，明确受伤者可以随时撤回。岸上的信号随即升起，各队按已经同意的分工行动。'
      },
      {
        text: '准备尚未齐备，回码头重新决定',
        goto: 'a2_20',
        if: '!(flag.rw_pilots && flag.rw_powder && flag.rw_channel)'
      }
    ],
    chapter: '凡人改写 · 自由港',
    first: [
      'level 5'
    ]
  },
  rw_02: {
    id: 'rw_02',
    title: '小艇上的同盟',
    loc: '巨港城 · 内湾航道',
    date: '1759年9月12日',
    text: [
      '贝拉的艇靠到你身边，几位熟悉浅滩的引水师分别坐进不同的小队。他们有人曾受过你的帮助，有人只是相信船与岸不该被同一批炮舰永远控制。你认出其中一名一直沉默的年轻水手，他已经能独自掌艇。',
      '风向比预想更偏，先出发的艇被吹向护航舰。你命令后队暂缓，自己去调整第一队的横索，让大家仍能沿探过的浅沟接近。岸炮此时不能为了救一条艇就暴露全部位置，船员必须先用手里的技术渡过这一段。',
      '等小艇重新聚齐，你向引水师确认撤伤路线。没人被留作诱饵，空艇和厚帆才是用来吸引注意的东西。同行的人看见你也承担最前面的风险，接下来的指令因此不只是从岸上传来的声音。贝拉放低灯罩，等你在首艇举手示意。'
    ],
    choices: [
      {
        text: '亲自调整首艇横索，带各艇回到浅沟',
        check: {
          skill: 'survival',
          dc: 15,
          party: true,
          alt: [
            'athletics'
          ]
        },
        ok: {
          text: '首艇顺着你调整的受力转向，后队依次进入浅沟。大家保存了体力，也没有提前惊动正面的炮舰。',
          goto: 'rw_03',
          effects: [
            'rep seafarers +1'
          ]
        },
        fail: {
          text: '一阵横风打乱队形，你下水推正最前的艇，直到其他人把绳索重新收紧。艇队全数回到航道，你的肩膀却被绳索勒伤。',
          goto: 'rw_03',
          effects: [
            {
              if: 'hp > 5',
              then: [
                'hp -5'
              ],
              else: [
                'hp 1'
              ]
            }
          ]
        }
      },
      {
        text: '让熟悉航道的人领艇，自己负责转移受惊的船员',
        goto: 'rw_03',
        effects: [
          'world lives +1',
          'gold -8'
        ],
        result: '引水师稳住了艇队，你把一名受惊的新人送回接应船，付给船主八枚金冠，请他多留一条空艇，再补上新人的位置。行动继续，没人因害怕被强逼留在最前面。'
      }
    ]
  },
  rw_03: {
    id: 'rw_03',
    title: '守住岸炮',
    loc: '巨港城 · 外沙洲炮垒',
    date: '1759年9月12日',
    text: [
      '外沙洲的炮垒没有按时升起信号。你绕到侧面，才看见公司枪兵已经登上台阶，想趁换班夺走引火具。当地炮手还守着两门可用的炮，却被堵在狭窄的平台上，无法转向外海。',
      '你把小艇交给引水师，亲自带人冲进炮垒。修过的绞盘和干燥库房都还在，过去做成的事没有消失，只差把堵住炮位的人赶开。多林的工人能够操作货台，守炮人知道每一处掩护能撑多久。',
      {
        if: 'flag.battery_shared',
        text: '炮位入口多年由军官和工人共同看管，守炮人认得你们打出的紧急信号，没有在混乱里向自己人开火。'
      },
      '这场战斗决定你们登舰时要承受多少压力，不会把已经集结的船主变成临阵逃走的人。即使被迫退开一段台阶，守炮人仍会从另一侧重新控制炮位，代价是不能保住堆在外面的全部货物。你沿沙袋摸到绞盘的支座，向后面的人指出可以把伤者送下去的缺口。'
    ],
    choices: [
      {
        text: '冲上台阶，和炮手一起夺回射界',
        combat: {
          title: '炮垒上最后的阻挡',
          intro: '雷诺派来的枪兵想夺下炮垒的引火具，守炮人退到绞盘后等待你们。',
          enemies: [
            {
              id: 's1750_company_marine'
            },
            {
              id: 's1750_company_marine'
            },
            {
              id: 's1750_hired_blade'
            }
          ],
          specials: [
            {
              id: 'crank',
              name: '松开货台绞盘挡住援兵',
              desc: '成功所有敌人受2d6钝击伤害。',
              check: {
                skill: 'investigation',
                dc: 15
              },
              success: {
                text: '空货台沿坡滑下，枪兵被迫让开，守炮人重新控制炮位。',
                dmgAll: '2d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '你没能及时松开装置，只得先退回掩护后。'
              }
            },
            {
              id: 'sacks',
              name: '推倒沙袋护住炮手',
              desc: '成功所有敌人受2d6钝击伤害。',
              check: {
                skill: 'athletics',
                dc: 15
              },
              success: {
                text: '沙袋填住狭窄台阶，枪兵不能再同时冲上炮位。',
                dmgAll: '2d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '沙袋没能堆稳，你只得先退回掩护后。'
              }
            }
          ],
          fleeable: true,
          win: {
            goto: 'rw_04',
            effects: [
              'flag rw_battery_held',
              'xp 100'
            ]
          },
          lose: {
            goto: 'rw_04',
            effects: [
              'hp 1',
              'flag rw_c3_lose',
              'flag rw_battery_held',
              'world trade -1'
            ]
          },
          fled: {
            goto: 'rw_04',
            effects: [
              'flag rw_c3_fled',
              'flag rw_battery_held',
              'world trade -1'
            ]
          },
          reward: [
            'gold +12'
          ]
        }
      },
      {
        text: '绕过正面枪口，从绞盘平台切断枪兵的退路',
        check: {
          skill: 'stealth',
          dc: 16,
          party: true,
          alt: [
            'athletics'
          ]
        },
        ok: {
          text: '你从平台后面逼近，枪兵发现再打下去就会被夹住，只得退回接应艇。岸炮重新转向护航舰。',
          goto: 'rw_04',
          effects: [
            'flag rw_battery_held'
          ]
        },
        fail: {
          text: '你翻上平台时被哨兵发现，守炮人趁对方转身一起冲出。炮位仍被夺回，一箱货物却在混乱中坠海。',
          goto: 'rw_04',
          effects: [
            'flag rw_battery_held',
            {
              if: 'hp > 5',
              then: [
                'hp -5'
              ],
              else: [
                'hp 1'
              ]
            },
            'world trade -1'
          ]
        }
      }
    ]
  },
  rw_04: {
    id: 'rw_04',
    title: '贴近旗舰',
    loc: '巨港城外海 · 玫瑰誓言号侧舷',
    date: '1759年9月12日',
    text: [
      '岸炮开火后，护航舰被迫转向外沙洲。你们的小艇沿着已探明的浅沟进入旗舰侧面，船上守卫还在望向炮声来处，没有发现船影已经近到能看清舷梯。',
      {
        if: 'flag.rw_c3_lose',
        text: '你在炮垒台阶上被枪兵打倒，是守炮人把你拖下平台，送回接应艇。你带着一身伤跟上队伍，堆在外面的货物没有保住。'
      },
      {
        if: 'flag.rw_c3_fled',
        text: '你在炮垒台阶上被逼退，守炮人从另一侧夺回了炮位，你随接应艇赶上队伍。堆在外面的货物没有保住。'
      },
      '你抓住绳梯最下一级，让后来的人留在能迅速撤走的位置。船员里有愿意停手的人，也有只听雷诺命令的近卫，登船以后必须把两者分开。你打算控制发令的高台，不打算让每名被雇来的水兵都死在自己的船上。',
      '甲板上的乔拉姆认出了你。他没有替你发动奇迹般的兵变，只把一个不愿再向居民开炮的炮组带离射位，为你留下通过的间隙。真正愿意继续战斗的守卫仍横在通往高台的路上。乔拉姆先把空手的装药工带到船头，让你看清已经退出战斗的人，才朝高台方向举起掌心。'
    ],
    choices: [
      {
        text: '趁炮组退开攀上甲板，先控制发令旗索',
        check: {
          skill: 'athletics',
          dc: 16,
          party: true,
          alt: [
            'stealth'
          ]
        },
        ok: {
          text: '你攀上侧舷，割断传递炮击信号的旗索，让守卫无法用一面旗把其他船拖进混战。',
          goto: 'rw_05',
          effects: [
            'flag rw_signals_cut'
          ]
        },
        fail: {
          text: '海水让绳梯打滑，你撞伤了肋侧，仍在守卫转过来前登上甲板。旗索终于被扯下，其他舰船没有收到新的炮击信号。',
          goto: 'rw_05',
          effects: [
            'flag rw_signals_cut',
            {
              if: 'hp > 6',
              then: [
                'hp -6'
              ],
              else: [
                'hp 1'
              ]
            }
          ]
        }
      },
      {
        text: '从放下的货梯上船，公开要求水兵离开发令台',
        goto: 'rw_05',
        effects: [
          'flag rw_signals_cut',
          'rep company -1'
        ],
        result: '你当着水兵说明目标是制止封港命令，不追杀放下武器的人。几名水兵退到船头，你亲自扯下发令旗索，继续走向高台。'
      }
    ]
  },
  rw_05: {
    id: 'rw_05',
    title: '没有人能替你上去',
    loc: '玫瑰誓言号 · 发令台下',
    date: '1759年9月12日',
    text: [
      '近卫在阶梯前展开，雷诺站在他们身后看着你。他已经知道岸炮没有落入自己手里，也知道引水师没有离开，但仍相信只要把登船的人赶下去，其余船主最终会重新服从。',
      '你让同行者守住撤伤的路，自己留在通往高台的方向。护幕的光压在阶梯上，吊货臂随海浪缓慢摇动，过去与多林一起检查船具的经验在此刻有了用处。你能够打散近卫，也能够借甲板上的器械把他们与雷诺隔开。',
      '高台上那个人必须面对你。近卫被迫退下后，船员会看见他是否还敢亲自维护自己的命令，其他舰船也会等着旗舰究竟发出怎样的信号。这一步走完，不能再把决定港口命运的事交还给一纸未兑现的承诺。雷诺从旗杆旁走到栏边，示意近卫把通道封紧。'
    ],
    choices: [
      {
        text: '击破近卫，踏上发令台',
        combat: {
          title: '通往发令台的甲板',
          intro: '雷诺的近卫站到发令台前，法师的护幕罩住他们身后的阶梯。',
          enemies: [
            {
              id: 's1750_bond_guard'
            },
            {
              id: 's1750_ward_mage'
            },
            {
              id: 's1750_company_marine'
            }
          ],
          specials: [
            {
              id: 'boom',
              name: '放落吊货臂打散近卫',
              desc: '成功所有敌人受2d6钝击伤害。',
              check: {
                skill: 'athletics',
                dc: 16
              },
              success: {
                text: '吊货臂横扫甲板，近卫被迫分开，阶梯前露出空隙。',
                dmgAll: '2d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '你没能及时松开装置，只得先退回掩护后。'
              }
            },
            {
              id: 'ward',
              name: '击碎护幕的固定点',
              desc: '成功所有敌人受2d6力场伤害。',
              check: {
                skill: 'arcana',
                dc: 16
              },
              success: {
                text: '护幕向内收缩，法师失去对阶梯的控制。',
                dmgAll: '2d6',
                type: 'force'
              },
              fail: {
                text: '你没能找准固定点，只得先退回掩护后。'
              }
            }
          ],
          fleeable: true,
          win: {
            goto: 'rw_06',
            effects: [
              'flag rw_guard_broken',
              'xp 100'
            ]
          },
          lose: {
            goto: 'rw_06',
            effects: [
              'hp 1',
              'flag rw_c5_lose',
              'flag rw_guard_broken',
              {
                if: 'hp > 4',
                then: [
                  'hp -4'
                ],
                else: [
                  'hp 1'
                ]
              }
            ]
          },
          fled: {
            goto: 'rw_06',
            effects: [
              'flag rw_c5_fled',
              'flag rw_guard_broken',
              {
                if: 'hp > 4',
                then: [
                  'hp -4'
                ],
                else: [
                  'hp 1'
                ]
              }
            ]
          },
          reward: [
            'gold +12'
          ]
        }
      },
      {
        text: '转动吊货臂隔开近卫，直接登上高台',
        check: {
          skill: 'investigation',
          dc: 16,
          party: true,
          mods: [
            {
              if: 'flag.coupler_known',
              n: 2,
              why: '在船台亲自检查过受力接环'
            }
          ],
          alt: [
            'athletics'
          ]
        },
        ok: {
          text: '吊货臂压在两队之间，你沿着露出的阶梯走上高台。近卫再不能用身体替雷诺挡住你的挑战。',
          goto: 'rw_06',
          effects: [
            'flag rw_guard_broken'
          ]
        },
        fail: {
          text: '接环比你预计更紧，你用肩膀顶住控制杆才让货臂转开。近卫被隔在下层，你忍着伤走到雷诺面前。',
          goto: 'rw_06',
          effects: [
            'flag rw_guard_broken',
            {
              if: 'hp > 7',
              then: [
                'hp -7'
              ],
              else: [
                'hp 1'
              ]
            }
          ]
        }
      }
    ]
  },
  rw_06: {
    id: 'rw_06',
    title: '雷诺必须回答你',
    loc: '玫瑰誓言号 · 发令台',
    date: '1759年9月12日',
    text: [
      {
        if: 'flag.rw_c5_lose',
        text: '近卫在阶梯前把你打倒，你抓住绳网才没有滑下甲板，伤得不轻。同行的人拖住近卫，替你争得一口气。'
      },
      {
        if: 'flag.rw_c5_fled',
        text: '你在阶梯前被近卫逼退，同行的人拉起横索挡住追兵，你绕到侧面的绳网，带着伤爬了上去。'
      },
      '接应的水手拉起横索，阻住近卫绕回阶梯的路，也护住高台侧面的绳网。你沿着留下的通道登台，无须再夺回整片甲板。雷诺拔出佩剑，挥退还想上来的军官。他说你能袭击一艘船，却不能养活整座港城，外沙洲的炮手和小船迟早会为工资争吵，只有公司能把人和钱一直送来。海风把他胸前的绶带吹到剑柄上，他伸手扯开，没有移开目光。',
      '你已经看过公司带来的仓库、工资和护航，也看过它怎样借这些好处要求最后的服从。你不需要否认前者才能阻止后者，岸上的人能够继续做生意，也必须有权拒绝被枪炮带走。',
      '雷诺向你攻来，高台上没有别人替你接住第一击。你可以凭剑术、法术知识，或自己熟悉的甲板机关击败他。你们此前完成的准备已经使护航舰与近卫无法增援，眼前的差别是你付出多少伤痛取得胜利，而不是他会不会靠最后一次运气重新拿走港口。',
      {
        speaker: '雷诺',
        text: '你要他们自己决定，好。我倒想看看，他们会不会记得今天是谁替他们站在这里。'
      }
    ],
    choices: [
      {
        text: '用正面剑斗缴下雷诺的佩剑',
        check: {
          skill: 'athletics',
          dc: 17,
          party: true,
          alt: [
            'acrobatics'
          ]
        },
        ok: {
          text: '你接下第一轮斩击，逼雷诺离开发令旗杆，在他试图后撤时挑落佩剑。你亲手将他压倒，守卫再不能把失败解释成暂时退让。',
          goto: 'rw_07',
          effects: [
            'flag rw_won',
            'flag rw_finish_blade',
            'world liberty +3',
            'world pressure 1'
          ]
        },
        fail: {
          text: '雷诺的剑划过你的手臂，你没有退开，转身撞进他的护手内侧，夺下佩剑将他制住。伤让你的手发抖，胜负却已清楚。',
          goto: 'rw_07',
          effects: [
            'flag rw_won',
            'flag rw_finish_blade',
            'world liberty +3',
            'world pressure 1',
            {
              if: 'hp > 8',
              then: [
                'hp -8'
              ],
              else: [
                'hp 1'
              ]
            }
          ]
        }
      },
      {
        text: '辨认护幕交叠处，破开防护后夺剑',
        check: {
          skill: 'arcana',
          dc: 17,
          party: true
        },
        ok: {
          text: '你认出护幕收束时露出的固定件，侧身躲开剑锋，亲手扳断连接它的铜脚。雷诺的防护随即散开，你抓住他的手腕，缴下佩剑将他制住。',
          goto: 'rw_07',
          effects: [
            'flag rw_won',
            'flag rw_finish_arcane',
            'world liberty +3',
            'world pressure 1'
          ]
        },
        fail: {
          text: '你认出了护幕的固定件，伸手时却被反冲灼伤。你忍痛把铜脚撞离底座，破开雷诺的最后一道屏障，随后夺下佩剑将他压倒。',
          goto: 'rw_07',
          effects: [
            'flag rw_won',
            'flag rw_finish_arcane',
            'world liberty +3',
            'world pressure 1',
            {
              if: 'hp > 8',
              then: [
                'hp -8'
              ],
              else: [
                'hp 1'
              ]
            }
          ]
        }
      },
      {
        text: '引他踏入货臂回转处，用甲板机关击倒他',
        check: {
          skill: 'investigation',
          dc: 17,
          party: true,
          mods: [
            {
              if: 'flag.coupler_known',
              n: 2,
              why: '掌握铜接环的受力结构'
            }
          ]
        },
        ok: {
          text: '你引雷诺挥剑越过控制杆，在他跨步的一刻松开货臂。横杆扫落佩剑，你上前将他压在甲板上，亲自夺走发令权。',
          goto: 'rw_07',
          effects: [
            'flag rw_won',
            'flag rw_finish_rigging',
            'world liberty +3',
            'world pressure 1'
          ]
        },
        fail: {
          text: '控制杆卡住，你必须迎着剑锋再踏近一步才扳动它。货臂终于转过来，你忍着擦伤把雷诺摔倒并缴下他的武器。',
          goto: 'rw_07',
          effects: [
            'flag rw_won',
            'flag rw_finish_rigging',
            'world liberty +3',
            'world pressure 1',
            {
              if: 'hp > 8',
              then: [
                'hp -8'
              ],
              else: [
                'hp 1'
              ]
            }
          ]
        }
      }
    ]
  },
  rw_07: {
    id: 'rw_07',
    title: '让舰队看清胜负',
    loc: '玫瑰誓言号 · 发令台',
    date: '1759年9月12日',
    text: [
      '雷诺的佩剑被放在众人都看得见的地方，他本人坐在两名水手之间，无法再发出命令。你让愿意停手的军官上前，说明其他舰船怎样卸下弹药、把扣押的人送回岸上，以及何时能够离开。',
      '有人提出把公司船员全押作赔偿，你拒绝把一次反抗变成另一轮买卖人口。参与抢人的守卫需要接受公开调查，普通雇员可以拿回行李与应得工资。公司的货物也不能由第一个上船的人随便分走。',
      '护航舰依次停火，岸炮仍对着河口，却不再射击。引水师把受伤的人送下旗舰，原来被迫等待的民船开始入港。你亲手取得的胜利此刻才成为港口里每个人看得见的事实，后续的安排同样必须由人去维持。船员把卸下的弹药放进分开的舱室，请双方选出的人一起看守。'
    ],
    choices: [
      {
        text: '让船员共同监督卸弹，按职责追究强征与抢人',
        goto: 'rw_08',
        effects: [
          'flag rw_fleet_disarmed',
          'rep dockworkers +1',
          'world lives +1'
        ],
        result: '各舰在共同监督下卸弹，扣押者被带回岸上。普通船员领取行李，涉嫌抢人的守卫留下接受询问。'
      },
      {
        text: '先安排伤者与被扣船只离开，再限期解除舰队武装',
        goto: 'rw_08',
        effects: [
          'flag rw_fleet_disarmed',
          'rep seafarers +1',
          'world trade +1'
        ],
        result: '接应艇先把伤者送回诊所，民船离开炮口。舰队按已经公布的期限交出弹药，再无权封锁港岸。'
      }
    ]
  },
  rw_08: {
    id: 'rw_08',
    title: '自由也属于他们',
    loc: '巨港城 · 旧缆场与海关',
    date: '1759年9月14日',
    text: [
      '打退舰队两天后，旧缆场的主人派人来谈恢复秩序。他以为你阻止公司夺港，是要把过去的一切交还原主，还带来一批逃离者的名字，要求地方守卫把他们送回去。',
      '你把这份要求当着船工、居民和议事人的面读完，再请那些被点名的人自己说话。摩耶与其他人解释，他们需要有报酬、能离开的工作，也需要住处和不再追赶他们的武装。新港口如果办不到这些，就只是换一批人替旧主人守门。',
      '共同守卫接管了囚车与锁具，船台和仓库愿意公开招工。你们把暂时生活所需的粮和房间分出来，让离开奴役的人不必为了今晚的饭又签下一份无法拒绝的契约。这是胜利必须兑现的一部分。',
      {
        speaker: '塞莉娜',
        text: '刚出来的人先到我的棚子里查一遍，再谈去哪个船台。饿着肚子的人，签不好任何契约。',
        if: 'party.celine'
      },
      {
        speaker: '阿蒂拉',
        text: '名单上的人，每一个都能自己挑地方。我只想站在旁边，看她先挑。',
        if: 'party.atila'
      },
      {
        if: 'flag.maya_free',
        text: '摩耶以已经自由生活的船工身份参与安排，她知道最初几天缺什么，也坚持由新来者自己选择。'
      },
      {
        if: '!flag.maya_free',
        text: '摩耶从缆场走出来，亲自选了愿意去的船台。她不会因为获救比别人晚，就再欠谁一段人生。'
      }
    ],
    choices: [
      {
        text: '解除奴役与强制债役，落实住处和自愿雇工',
        goto: 'rw_09',
        effects: [
          'flag rw_people_free',
          'flag maya_free',
          'unflag maya_returned',
          'flag atila_task_done',
          'quest q_atila done',
          'world lives +2',
          'world liberty +1'
        ],
        result: '被扣的人离开缆场与囚车，住处和临时粮食由公共仓承担。招工必须允许拒绝与离开，守卫不得替任何债主抓人。'
      },
      {
        text: '让获释者参与共同议事，自己监督新的就业与住处',
        goto: 'rw_09',
        effects: [
          'flag rw_people_free',
          'flag maya_free',
          'unflag maya_returned',
          'flag atila_task_done',
          'quest q_atila done',
          'rep dockworkers +2'
        ],
        result: '获释者选出愿意承担工作的同伴，与船主和居民一起监督安置。过去的主人不能再替他们决定去向。'
      }
    ]
  },
  rw_09: {
    id: 'rw_09',
    title: '船还要继续开',
    loc: '巨港城 · 共同港务会',
    date: '1760年5月6日',
    text: [
      '到了来年春天，港口没有因为失去公司的炮口而停止做生意，也没有自动变得富足。新的港务会要决定谁修防波堤、谁支付夜间巡航，以及遇到收入少的月份时如何保障工人的饭钱。',
      '玛丽安以普通商站负责人的身份回来，愿意继续用仓库换取合理的存储费。船主同意她做生意，却要求所有收费和用工都受共同规则约束。她不能再在谈不拢时叫一艘军舰来替自己结束争论。',
      '你们把一部分航运收入留作公共修理，另外轮流承担巡航。各方的分歧没有被隐藏，获释工人与沿岸居民也有能实际阻止强征的席位。你取得的胜利因此有了不依赖你每天站在高台上的办法，长归号可以重新安排下一次远航。屋外，修堤的人等着听今天能领走多少木料。',
      {
        if: 'party.wenlan',
        speaker: '闻澜',
        text: '船员已经同意下一航带粮药去烟州。今天把修堤的木料交到工人手里，我就能安心出海，不必再担心回来时又有人拿炮口替我们选货。'
      },
      {
        if: 'party.dorin',
        speaker: '多林',
        text: '码头上的吊架还能再用。给我找两个肯学的工人，下次换销子就不用等我。我想造的是大家用得上的东西，不是只有军官才敢碰的机器。'
      }
    ],
    choices: [
      {
        text: '建立共同修船与救护资金，让贸易支付公共需要',
        goto: 'rw_end',
        effects: [
          'flag freeport_fund',
          'world trade +2',
          'world lives +1',
          'quest q_fleet done'
        ],
        result: '港务会公布修理与救护的支出，商人付的是可以核实的费用，工人也知道自己能要求什么。'
      },
      {
        text: '让各船轮流承担巡航，保留独立商路与共同接应',
        goto: 'rw_end',
        effects: [
          'flag freeport_watch',
          'world liberty +1',
          'rep seafarers +2',
          'quest q_fleet done'
        ],
        result: '各船按能力轮流巡航，无法出船的人可以提供粮药与维修。共同防护没有变成新的永久征役。'
      }
    ]
  },
  rw_end: {
    id: 'rw_end',
    title: '自由港',
    loc: '巨港城 · 海湾',
    date: '1762年9月18日',
    text: [
      '你站在已经修好的防波堤上，看着不同旗帜的商船入港。公司仍有货仓，也仍想赚取利润，却再不能凭一份借款把人拖进囚车，或用舰炮决定居民在哪里生活。你亲手击败雷诺那一天，成为此后每一次拒绝强征时能够援引的事实。',
      '共同港务会有过争吵，也换过负责的人。修船、发薪与救伤的工作没有因此停止，获释者能够离开原来的雇主，往别处寻找生活。长归号属于仍愿意共同出航的船员，没人因为帮助过它就把整艘船当作自己的奖赏。',
      '远方的烟河已经发过大洪水，灵乱也仍在改变整个烟州。你没有抹去世界别处的人所受的苦，却在这片海湾确实阻止了一次军事接管，并为人们留下了不必靠新奴役换取秩序的港口。等下一条船驶进来，他们会亲自决定怎样迎接它。'
    ],
    choices: [],
    ending: 'freeport',
    first: [
      'flag ending_freeport',
      'quest q_main done',
      'codex free_port',
      'codex flood_1759'
    ]
  }
};
