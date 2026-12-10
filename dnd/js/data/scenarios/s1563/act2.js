// s1563 / act2.js: scene data.
export const SCENES = {
  a2_01: {
    id: 'a2_01',
    title: '海岛的另一场战争',
    art: 'ev_aelnar',
    loc: '恩德拉利安德 · 外海',
    text: [
      '归潮号两年间往返了许多次，现在每个泊位都换过旗。布拉马什领导的兽人起义仍在延续，精灵教士达瓦尔从王朝派来的镇压者变成了另一个发号施令的人。岛上的洛伦特殖民地和精灵属地都在加紧布防，谁也不愿先交出港口。',
      '古尔赞把从不同船上听来的名字放在一起，终于确认妹妹还活着。妮姬的同乡却开始离开原来的聚落。你们站在同一块甲板上，看到的是不同的岸段，也知道这次不能只卸完货便离开。'
    ],
    first: [
      'level 4',
      'quest q_main stage 2',
      'codex endral',
      'codex bramash'
    ],
    date: '1566年',
    chapter: '第二幕 · 海上的自由',
    choices: [
      {
        text: '先找能联络起义者的船员',
        effects: [
          'rep commons +1'
        ],
        result: '船员领你们绕过军用泊位，指向仍有民船活动的浅湾。古尔赞开始准备上岸。',
        goto: 'a2_02'
      },
      {
        text: '先查清各方控制的泊位',
        effects: [
          'rep spear +1'
        ],
        result: '你们在远处辨认旗帜和船型，避开已经封锁的水口。妮姬把安全靠岸的位置指给船长。',
        goto: 'a2_02'
      }
    ]
  },
  a2_02: {
    id: 'a2_02',
    title: '布拉马什的来人',
    art: 'ev_aelnar',
    loc: '艾利安德 · 潮滩营地',
    text: [
      '起义者的联络人把你们带到潮滩，布拉马什正在听几个家庭说明仍被困的亲人。他并不因为你们反对某个精灵领袖就信任你，先问船上有多少能自由上下的地方，谁决定最后的去向。',
      '他已经与达瓦尔谈过交换：释放一些庄园奴隶，让起义主要转向洛伦特殖民地，再帮助兽人离岛。对他而言，这项交易必须真的把人从锁链里带出来，不能只让起义替新的精灵主君打仗。'
    ],
    choices: [
      {
        text: '说明归潮号的能力并承诺不扣留家属',
        check: {
          skill: 'persuasion',
          dc: 14,
          party: true,
          mods: [
            {
              if: 'party.varila',
              n: 1,
              why: '瓦丽拉协助核实情况并照料伤者'
            }
          ]
        },
        ok: {
          text: '布拉马什让联络人与你同去接人，要求每个获救者自己决定是否登船。每个人登船前都听清了船位的用途。',
          effects: [
            'flag a2_bramash_trust',
            'world rights +1'
          ],
          goto: 'a2_03'
        },
        fail: {
          text: '他不接受模糊保证，你改为先接走眼前的一批伤员。完成这一趟以后，联络人才答应继续带路。',
          effects: [
            'rep commons -1',
            'world rights +1'
          ],
          goto: 'a2_03'
        }
      }
    ]
  },
  a2_03: {
    id: 'a2_03',
    title: '庄园后门',
    art: 'ev_aelnar',
    loc: '艾利安德 · 莫雷尔庄园',
    text: [
      '莫雷尔庄园的前门挂着达瓦尔教众发出的释放通告，后门却停着准备转卖劳工的车。管事说通告还没得到合法确认，要求所有人先回工棚，几名看守已经把锁链拖到井边。',
      '古尔赞听见妹妹的名字，冲到车旁才发现她被转到另一处。被关在车上的父亲请求你们打开门，不要只因为没找到要找的人就转身离开。看守围了上来，车里的孩子开始拍打木板。'
    ],
    combat: {
      title: '庄园后门',
      intro: '莫雷尔庄园的前门挂着达瓦尔教众发出的释放通告，后门却停着准备转卖劳工的车。管事说通告还没得到合法确认，要求所有人先回工棚，几名看守已经把锁链拖到井边。',
      enemies: [
        {
          id: 'sellsword',
          n: 1
        },
        {
          id: 'man_at_arms',
          n: 1
        },
        {
          id: 'crossbowman',
          n: 1
        }
      ],
      fleeable: true,
      specials: [
        {
          id: 'a2_03_terrain',
          name: '砸开车门让人退到墙后',
          desc: '利用眼前地形打乱敌人。成功造成全体2d6钝击伤害，失败时行动者受1d4伤害。',
          check: {
            skill: 'athletics',
            dc: 14,
            mods: [
              {
                if: 'party.gurzan',
                n: 2,
                why: '古尔赞协助稳住船具与立足处'
              }
            ]
          },
          success: {
            text: '车门被撞开，囚在里面的人躲进石墙后，追来的看守失去了拿他们作掩护的位置。',
            dmgAll: '2d6',
            type: 'bludgeoning'
          },
          fail: {
            text: '敌人逼近，你不得不先护住自己的立足处，行动中擦伤了手臂。',
            selfDmg: '1d4'
          }
        }
      ],
      win: {
        effects: [
          'flag won_a2_03',
          'xp 100'
        ],
        goto: 'a2_04'
      },
      lose: {
        effects: [
          'hp 1',
          'flag lost_a2_03',
          'world war +1'
        ],
        goto: 'a2_04'
      },
      fled: {
        effects: [
          'hp 1',
          'flag lost_a2_03',
          'world war +1'
        ],
        goto: 'a2_04'
      }
    }
  },
  a2_04: {
    id: 'a2_04',
    title: '释放者的讲坛',
    art: 'ev_aelnar',
    loc: '艾利安德 · 临时礼堂',
    text: [
      {
        if: 'flag.lost_a2_03',
        text: '你们没能留下莫雷尔，他带着护卫跑向另一处庄园。车上的人被救出来，但部分物资也被带走。'
      },
      {
        if: 'flag.won_a2_03',
        text: '看守溃散，车上的人被你们带出了庄园，莫雷尔却趁乱带着护卫跑向另一处庄园。'
      },
      '达瓦尔在临时礼堂接见你们，门外站着刚获得自由的兽人，也有围拢来听道的精灵。他解释世俗王朝已失去治理国家的资格，愿意由信徒把混乱的土地重新整理成神圣秩序。',
      '他的追随者确实打开过庄园铁门，礼堂后面却也关着不肯服从新权威的地方官。你把莫雷尔仍在转卖人的事告诉他，他立刻答应派兵，又希望归潮号从此先为教众运输。',
      {
        if: 'party.gurzan',
        speaker: '古尔赞',
        text: '妹妹有自己的主意。找到了她，我先问她想去哪里。'
      },
      {
        if: 'is.god',
        text: '达瓦尔请你以神的身份认可他的秩序。门外的人却更关心你是否会打开另一扇牢门，你看向他们，教士只能先停止讲道。'
      }
    ],
    first: [
      'codex dahvar'
    ],
    choices: [
      {
        text: '要求释奴命令不附加改信和从军条件',
        check: {
          skill: 'religion',
          dc: 14,
          party: true,
          mods: [
            {
              if: 'party.talren',
              n: 2,
              why: '塔尔伦熟悉林地的风险与居民规矩'
            }
          ]
        },
        ok: {
          text: '达瓦尔在众目之下承认已释放者可以自行离开。你让联络人把这句话传到庄园，教众无法再临时附加条件。',
          effects: [
            'flag a2_release_unconditional',
            'world rights +1',
            'rep zeal -1'
          ],
          goto: 'a2_05'
        },
        fail: {
          text: '达瓦尔拒绝接受你的措辞，你便把已经获释的家庭直接带向港口。支持他的信徒也有人跟来帮忙。',
          effects: [
            'rep zeal -1',
            'world war +1'
          ],
          goto: 'a2_05'
        }
      },
      {
        text: '用疗伤术稳住重伤者，亲自陪他上船',
        tag: '疗伤术',
        if: 'knows.cure_wounds',
        effects: [
          'world refuge +1'
        ],
        result: '你把手按在伤口旁，疗伤的力量让他恢复呼吸。你没有催他立即站起来，而是陪担架队一起把人送进安静的船舱。',
        goto: 'a2_05'
      }
    ]
  },
  a2_05: {
    id: 'a2_05',
    title: '军队与家属之间',
    art: 'ev_aelnar',
    loc: '艾利安德 · 放人路口',
    text: [
      '一队获释者走到礼堂外，被招募军队的教众拦住。对方说岛上还不安全，强壮的人应当先留下为自己的自由作战。一个年轻兽人愿意留下，他的父亲却要带家人去找离岛的船，两人都怕自己的选择让另一个人丧命。',
      '古尔赞把武器靠到树边，先问这名年轻人是否知道自己将被带去攻哪里。招募者不愿在家属面前讲清具体的去向，只反复说所有人都欠释放者一份忠诚。'
    ],
    first: [
      'codex dahvar_faith'
    ],
    choices: [
      {
        text: '让每个人在知道去向后自行决定',
        effects: [
          'world rights +1',
          'rep zeal -1',
          'approval gurzan +1'
        ],
        result: '年轻人听清作战计划后仍决定留下，父亲带其他家属走向码头。两人能亲口道别，没有被招募者替他们作决定。',
        goto: 'a2_06'
      },
      {
        text: '用自己的劳力换取家属先离开',
        effects: [
          'hp -3',
          'world refuge +1',
          'rep zeal +1'
        ],
        result: '你答应协助搬运伤员，招募者放家属先走。古尔赞留在你身旁，确保这份劳役不会变成另一副锁链。',
        goto: 'a2_06'
      },
      {
        text: '让同族亲口陈述获释后的打算',
        effects: [
          'world rights +1',
          'approval gurzan +1'
        ],
        result: '你把说话的位置让给当事人，他们向招募者说明愿意做什么。围观者听见了各自不同的回答。',
        goto: 'a2_06',
        if: 'is.orc',
        tag: '专长'
      }
    ]
  },
  a2_06: {
    id: 'a2_06',
    title: '没有主人的船',
    art: 'ev_aelnar',
    loc: '艾利安德 · 被夺的码头',
    text: [
      '达瓦尔的人夺下数艘洛伦特船只，码头上重新分配船员和货物。有些船会给起义者离岛，有些要载军队返回塞拉。妮姬发现一艘受损军船还停在浅水处，原来的船员被分散关押，没人愿意费事修补。',
      '船不大，却有完整的舵和足够结实的船壳。若能把船员找齐，它既能保护归潮号，也能让更多平民不必等待军方分配最后的位置。你需要先判断哪处损坏是真危险，哪处只是被用来阻止别人接近。',
      {
        if: 'party.nikki',
        speaker: '妮姬',
        text: '这块木头裂了，先别抬伤员！把另一头放下来，我拿撑杆。'
      }
    ],
    first: [
      'rest short'
    ],
    choices: [
      {
        text: '检查船壳和桅座，找出可修的部位',
        check: {
          skill: 'investigation',
          dc: 14,
          party: true,
          mods: [
            {
              if: 'party.nikki',
              n: 2,
              why: '妮姬指出器械和通路中的细节'
            }
          ]
        },
        ok: {
          text: '你发现主要损坏集中在舵索和帆桁，船壳仍能浮住。船员听说你真的检查过，愿意重新上船。',
          effects: [
            'flag a2_hull_checked',
            'world refuge +1'
          ],
          goto: 'a2_07'
        },
        fail: {
          text: '你错估了进水的位置，只好另买木料补上。船最终能够离岸，维修却花掉了一部分补给钱。',
          effects: [
            'gold -15',
            'flag a2_hull_checked'
          ],
          goto: 'a2_07'
        }
      },
      {
        text: '按工坊学来的受力方法加固泊位',
        effects: [
          'world refuge +1'
        ],
        result: '你把承重处重新垫实，安排船员从两侧递送货物。伤员终于能够沿不会摇晃的跳板离船。',
        goto: 'a2_07',
        if: "origin == 'craft'",
        tag: '专长'
      }
    ]
  },
  a2_07: {
    id: 'a2_07',
    title: '船舱里的看守',
    art: 'ev_aelnar',
    loc: '艾利安德 · 旧军船',
    text: [
      '你们去接船员时，发现看守已经把他们赶进舱里，准备随军船一起交给新的指挥官。船匠说自己不会为任何一方作战，看守便把他按在绞盘上，要求他先证明船已经能开。',
      '古尔赞从船侧登上甲板，妮姬带着钥匙去找下面的人。你们需要留住绞盘旁的敌人，不能让他们拿船员挡箭。松开的帆桁悬在上方，整片甲板随潮水倾斜。'
    ],
    combat: {
      title: '船舱里的看守',
      intro: '你们去接船员时，发现看守已经把他们赶进舱里，准备随军船一起交给新的指挥官。船匠说自己不会为任何一方作战，看守便把他按在绞盘上，要求他先证明船已经能开。',
      enemies: [
        {
          id: 'sellsword',
          n: 1
        },
        {
          id: 'crossbowman',
          n: 1
        },
        {
          id: 'man_at_arms',
          n: 1
        }
      ],
      fleeable: true,
      specials: [
        {
          id: 'a2_07_terrain',
          name: '放下帆桁把看守隔在船首',
          desc: '利用眼前地形打乱敌人。成功造成全体2d6钝击伤害，失败时行动者受1d4伤害。',
          check: {
            skill: 'sleight',
            dc: 14,
            mods: [
              {
                if: 'party.nikki',
                n: 2,
                why: '妮姬指出器械和通路中的细节'
              }
            ]
          },
          success: {
            text: '帆桁落在敌人之间，船员趁机从舱口爬到安全的一侧，绞盘被你们掌握。',
            dmgAll: '2d6',
            type: 'bludgeoning'
          },
          fail: {
            text: '敌人逼近，你不得不先护住自己的立足处，行动中擦伤了手臂。',
            selfDmg: '1d4'
          }
        }
      ],
      win: {
        effects: [
          'flag won_a2_07',
          'xp 100'
        ],
        goto: 'a2_08'
      },
      lose: {
        effects: [
          'hp 1',
          'flag lost_a2_07',
          'world war +1'
        ],
        goto: 'a2_08'
      },
      fled: {
        effects: [
          'hp 1',
          'flag lost_a2_07',
          'world war +1'
        ],
        goto: 'a2_08'
      }
    }
  },
  a2_08: {
    id: 'a2_08',
    title: '船员自己的回答',
    art: 'ev_aelnar',
    loc: '艾利安德 · 外湾',
    text: [
      {
        if: 'flag.lost_a2_07',
        text: '看守带走一箱军需，你们仍然打开了船舱。船员活着回到甲板，修船需要的材料却少了一部分。'
      },
      '旧军船浮到外湾，船员们围着拆下的旧军旗商量去向。他们愿意救家属，也愿意保护沿岸航路，却不肯再被当作谁已经领到手的舰队。你必须先说明自己为什么需要他们，以及允许他们拒绝什么。',
      '如果你保住这艘船的独立船员与航海能力，将来回到塞拉时便有力量冲开被王朝控制的水路。妮姬提醒你，把破旧的船赶上战场很容易，真要得到愿意同行的人，就得先让他们活得像自由船员。'
    ],
    choices: [
      {
        text: '供给船员并保证他们自行选举船长',
        effects: [
          'gold -20',
          'flag rw_fleet',
          'world rights +1',
          'quest q_prepare stage 3'
        ],
        result: '船员推举出自己的船长，答应在你需要打破塞拉封锁时前来。你交出的补给变成一艘真正愿意同行的船。',
        goto: 'a2_09',
        req: 'gold >= 20',
        reqText: '需要 20 金冠'
      },
      {
        text: '亲自参与维修，以劳力换取船队支持',
        effects: [
          'hp -4',
          'flag rw_fleet',
          'world refuge +1',
          'quest q_prepare stage 3'
        ],
        result: '你和船员一起在漏水的舱底干到天亮。船重新升帆，船长把共同出航的信号告诉了你。',
        goto: 'a2_09'
      },
      {
        text: '将军船交给达瓦尔，换取立即补给',
        effects: [
          'rep zeal +2',
          'gold +25'
        ],
        result: '教众接管了船只，归潮号获得眼前需要的物资。那些船员从此听从另一套调度，不能成为你自己的援手。',
        goto: 'a2_09'
      }
    ]
  },
  a2_09: {
    id: 'a2_09',
    title: '家属的方向',
    art: 'ev_treasure_fleet_ship',
    loc: '艾利安德 · 待发船列',
    text: [
      '古尔赞终于在待发船列找到妹妹，她已经带着同住的人离开庄园，拒绝再回去取莫雷尔承诺留下的财物。管事的代理仍想用“完成手续”把他们带回岸上，声称可以换回更多没有来得及走的人。',
      '古尔赞等你把代理的话听完，随后明确说妹妹已经作出了决定。他愿意继续帮助别的被困者，却不会把眼前已获自由的人送回去换一个未必兑现的价码。你若支持代理，他便离开队伍保护家属。'
    ],
    choices: [
      {
        text: '让家属自行登船，拒绝重新交人',
        effects: [
          'flag gurzan_task',
          'quest q_gurzan done',
          'approval gurzan +2',
          'world rights +1'
        ],
        result: '妹妹自己踏上归潮号，古尔赞和她约好到了下一处港口再问她想去哪里。他仍与你同行，这次要帮更多人争到同样的选择。',
        goto: 'a2_10'
      },
      {
        text: '接受代理条件，要求家属回岸上等候',
        effects: [
          'flag gurzan_left',
          'companion -gurzan',
          'quest q_gurzan fail',
          'rep crown +1'
        ],
        result: '古尔赞带着妹妹改乘别的船，不再听从你的安排。代理给了你一份物资承诺，你失去了队伍里的舵手。',
        goto: 'a2_10'
      }
    ]
  },
  a2_10: {
    id: 'a2_10',
    title: '避风的仓库',
    art: 'ev_aelnar',
    loc: '艾利安德 · 民船仓库',
    text: [
      '民船仓库暂时成了补给与休息的地方。离岛的人把多余的渔网换成药物，船匠把自己吃不完的干粮分给等船的孩子。达瓦尔和洛伦特的巡船都在外海活动，归潮号必须等到适合穿过浅水的潮位。',
      '妮姬修理折断的量水杆，提醒你们休息以后去看看侏儒聚落。她还没有得到家人的确切消息，不愿把所有希望寄托在别人一句“应该已经撤走”。仓库里的商人愿意出售补给，也愿意收下你们用不着的东西。',
      {
        if: 'party.varila',
        speaker: '瓦丽拉',
        text: '这次我带了做药瓶的料。你们先睡吧，我还不困。'
      }
    ],
    shop: {
      name: '归潮号随船商人',
      blurb: '他收修得好的旧工具，也卖药物、绳索和常用兵器。',
      stock: [
        'healing_potion',
        'greater_healing_potion',
        'bandage',
        'antidote',
        'chain_shirt',
        'shield',
        'longbow'
      ],
      markup: 1
    },
    choices: [
      {
        text: '帮助安排等船家庭的住宿',
        effects: [
          'world refuge +1'
        ],
        result: '空货架被移开，家庭得到可以铺毯子的地方。守仓人也知道哪些孩子需要先分到热水。',
        once: true
      },
      {
        text: '核对军船进入浅湾的时刻',
        effects: [
          'flag a2_tide_known',
          'rep spear +1'
        ],
        result: '你和船员确认了安全时段，把不愿随军的民船分开安排。归潮号有了避开主力船列的路线。',
        once: true
      },
      {
        text: '把风浪中的民船全带入避风湾',
        effects: [
          'flag a2_god_fleet',
          'world refuge +3'
        ],
        result: '海面上的风把满载家属的小船推向暗礁，掌舵人已经无法转向。你走到水边，船一艘艘越过浪头稳稳落进内湾。孩子从船舷探出头，仓库的人立刻带着毯子跑来接他们。',
        if: 'is.god',
        tag: '神',
        once: true
      },
      {
        text: '轮换值守，睡足一夜',
        once: true,
        effects: [
          'rest long'
        ],
        result: '船员替你们守住夜里的泊位，伤者有人照看。天亮时，大家吃过热食，重新检查带在身上的东西。'
      },
      {
        text: '告别泊位上的居民，继续下一程',
        goto: 'a2_11'
      }
    ]
  },
  a2_11: {
    id: 'a2_11',
    title: '侏儒留下的台阶',
    art: 'ev_aelnar',
    loc: '恩德拉利安德 · 侏儒聚落旧址',
    text: [
      '妮姬的旧家只剩通向门口的石阶，屋顶塌在菜园里，墙上留着不同队伍换过的标记。河流侏儒殖民地在战乱中遭到严重破坏，幸存者多半逃往洛伦特据点，原来的街道仍有被遗下的人躲着。',
      '妮姬找到祖父刻在门框上的身高线，却先把碎木搬开，让你能听见地窖里的动静。下方有人回应，楼板却被横梁压住。附近巡逻的人若发现这里，还可能把躲藏者当作可征用的劳力。',
      {
        if: 'flag.a2_god_fleet',
        text: '你从暗礁旁救下的民船全部泊在内湾，家属们已分到干衣。归潮号驶出时，他们正在船头向你挥手。'
      }
    ],
    first: [
      'level 5'
    ],
    choices: [
      {
        text: '固定横梁，把地窖中的人带出来',
        check: {
          skill: 'athletics',
          dc: 14,
          party: true,
          mods: [
            {
              if: 'party.gurzan',
              n: 2,
              why: '古尔赞协助稳住船具与立足处'
            }
          ]
        },
        ok: {
          text: '横梁被稳住，地窖里的幸存者沿绳梯出来。妮姬从他们口中听到家人仍在一处避难港。',
          effects: [
            'flag a2_gnomes_found',
            'world refuge +1'
          ],
          goto: 'a2_12'
        },
        fail: {
          text: '你没能完整保住楼板，只好钻到下面逐个扶人出来。幸存者得救，你的肩背被落木划伤。',
          effects: [
            'hp -4',
            'flag a2_gnomes_found'
          ],
          goto: 'a2_12'
        }
      }
    ]
  },
  a2_12: {
    id: 'a2_12',
    title: '拆走哪一面墙',
    art: 'ev_aelnar',
    loc: '恩德拉利安德 · 侏儒避难港',
    text: [
      '妮姬在避难港见到家人，他们与其他难民共同住在一间尚未塌毁的石屋里。守港军官看中这里的木梁，准备拆走修建军用弩台，答应战后再给侏儒安排住所。海风已把临时棚屋吹得不断摇晃。',
      '妮姬要求保住这处能遮雨的房子，她愿意另找修弩台的料，却不接受幸存者再次被推出住处。军官把选择交给带来补给的你，暗示配合征用便能得到更多护航。'
    ],
    choices: [
      {
        text: '留下石屋，另找军用修补材料',
        effects: [
          'gold -15',
          'flag nikki_task',
          'quest q_nikki done',
          'approval nikki +2',
          'world refuge +1'
        ],
        result: '石屋保住了，妮姬帮助军官从废船取下可用木材。家人有了住处，她也继续随船工作。',
        goto: 'a2_13',
        req: 'gold >= 15',
        reqText: '需要 15 金冠'
      },
      {
        text: '亲自拆取废船梁木，替避难屋保住房顶',
        effects: [
          'hp -3',
          'flag nikki_task',
          'quest q_nikki done',
          'approval nikki +2',
          'world refuge +1'
        ],
        result: '你与船匠在废船上忙到天黑，搬出够修弩台的木料。石屋没有被拆，妮姬将磨破的手套递给你，仍随归潮号出航。',
        goto: 'a2_13'
      },
      {
        text: '拆走石屋梁木，换取军方护航',
        effects: [
          'flag nikki_left',
          'companion -nikki',
          'quest q_nikki fail',
          'rep spear +2',
          'world refuge -1'
        ],
        result: '军方给了护航承诺，妮姬留下替家人重搭棚屋。她把借你的量绳拿回，不再跟随归潮号。',
        goto: 'a2_13'
      }
    ]
  },
  a2_13: {
    id: 'a2_13',
    title: '西克雷奥的营地',
    art: 'ev_aelnar',
    loc: '艾利安德 · 登陆营地',
    text: [
      '西克雷奥的军队正在登陆，他奉卡拉桑杜尔之命前来对付达瓦尔，身旁却站着因庄园受损而愤怒的种植园贵族。他希望以经过训练的军队恢复控制，不愿承认这些盟友也想重新扣住已获自由的人。',
      '你把救出的家属和修好的民船讲给他听，他问你能否让船员协助运兵。帐外有军官小声抱怨，他们想改革的国家若只靠旧庄园主维持，所有关于新军的许诺都会变成空话。'
    ],
    choices: [
      {
        text: '分开军用补给与重新奴役的要求',
        check: {
          skill: 'insight',
          dc: 15,
          party: true,
          mods: [
            {
              if: 'party.varila',
              n: 1,
              why: '瓦丽拉协助核实情况并照料伤者'
            }
          ]
        },
        ok: {
          text: '你让西克雷奥亲口区分军需与抓捕家属，几名军官记住了这条边界。他们开始愿意向你说明内部的分歧。',
          effects: [
            'flag a2_officer_doubt',
            'rep spear +1',
            'world rights +1'
          ],
          goto: 'a2_14'
        },
        fail: {
          text: '他不愿在盟友面前让步，你转而听完军官的抱怨。离开时有人悄悄告诉你，他们也不想再替庄园主找逃亡者。',
          effects: [
            'rep spear -1',
            'flag a2_officer_doubt'
          ],
          goto: 'a2_14'
        }
      }
    ]
  },
  a2_14: {
    id: 'a2_14',
    title: '地下印刷房',
    art: 'ev_aelnar',
    loc: '艾利安德 · 礼堂地窖',
    text: [
      '达瓦尔的布道文在地窖里一张张印出，印工中有人刚被他释放，愿意为这项事业工作。新的一页却要求清除不服从的世俗官员，连替伤员治疗的人也因信仰不同被赶到门外。',
      '印工向你解释，旧统治者同样抓人，他们至少在这里得到饭食。你不能靠嘲笑他们的信仰让他们看见区别，需要指出当保护者开始决定所有人的信念时，谁会再次失去求助的资格。',
      {
        if: 'party.talren',
        speaker: '塔尔伦',
        text: '他们说的神圣秩序，里面有我们吗？得问清楚，不能听见这个词就算答应了。'
      }
    ],
    first: [
      'rest short'
    ],
    choices: [
      {
        text: '以亲历的救护事实反对信仰筛选',
        check: {
          skill: 'religion',
          dc: 14,
          party: true,
          mods: [
            {
              if: 'party.talren',
              n: 2,
              why: '塔尔伦熟悉林地的风险与居民规矩'
            }
          ]
        },
        ok: {
          text: '印工把救护信息另印一张，删掉改信的门槛。门外的人重新进来，宗教争论暂时让位给伤口和药物。',
          effects: [
            'flag a2_open_aid',
            'world rights +1'
          ],
          goto: 'a2_15'
        },
        fail: {
          text: '印工不肯改版，你带走愿意帮忙的人另设救护处。至少在这一处，求助者不必先证明信仰。',
          effects: [
            'rep zeal -1',
            'world refuge +1'
          ],
          goto: 'a2_15'
        }
      },
      {
        text: '用共同议事的办法让伤员亲自陈述',
        effects: [
          'world rights +1',
          'flag a2_open_aid'
        ],
        result: '你请被挡在门外的人说清需要什么，印工听到有人曾替自己包扎。救护信息终于向所有人开放。',
        goto: 'a2_15',
        if: "faction == 'civic'",
        tag: '专长'
      }
    ]
  },
  a2_15: {
    id: 'a2_15',
    title: '退潮的战场',
    art: 'ev_treasure_fleet_ship',
    loc: '艾利安德 · 争夺中的渡口',
    text: [
      '西克雷奥的登陆部队被达瓦尔的人逼向渡口，退潮留下的泥滩拖住了车轮。受伤军官和获释的庄园工人挤在同一处渡船旁，双方都认为对方会把自己交出去，没人愿意先放下武器。',
      '追来的武装教众开始从岸坡射箭，他们要求渡船只接愿意服从的人。你把船靠到横倒的车旁，准备守住登船的窄路。风将湿帆拍在头顶，退路会随着下一轮潮水变得更窄。'
    ],
    combat: {
      title: '退潮的战场',
      intro: '西克雷奥的登陆部队被达瓦尔的人逼向渡口，退潮留下的泥滩拖住了车轮。受伤军官和获释的庄园工人挤在同一处渡船旁，双方都认为对方会把自己交出去，没人愿意先放下武器。',
      enemies: [
        {
          id: 'war_priest',
          n: 1
        },
        {
          id: 'sellsword',
          n: 1
        },
        {
          id: 'crossbowman',
          n: 1
        }
      ],
      fleeable: true,
      specials: [
        {
          id: 'a2_15_terrain',
          name: '掀起湿帆遮住追兵射界',
          desc: '利用眼前地形打乱敌人。成功造成全体2d6钝击伤害，失败时行动者受1d4伤害。',
          check: {
            skill: 'sleight',
            dc: 14,
            mods: [
              {
                if: 'party.nikki',
                n: 2,
                why: '妮姬指出器械和通路中的细节'
              }
            ]
          },
          success: {
            text: '湿帆挂到断车上，箭落在厚布与木架之间，登船的人得到一段完整的遮挡。',
            dmgAll: '2d6',
            type: 'bludgeoning'
          },
          fail: {
            text: '敌人逼近，你不得不先护住自己的立足处，行动中擦伤了手臂。',
            selfDmg: '1d4'
          }
        }
      ],
      win: {
        effects: [
          'flag won_a2_15',
          'xp 100'
        ],
        goto: 'a2_16'
      },
      lose: {
        effects: [
          'hp 1',
          'flag lost_a2_15',
          'world war +1'
        ],
        goto: 'a2_16'
      },
      fled: {
        effects: [
          'hp 1',
          'flag lost_a2_15',
          'world war +1'
        ],
        goto: 'a2_16'
      }
    }
  },
  a2_16: {
    id: 'a2_16',
    title: '军官走下甲板',
    art: 'ev_treasure_fleet_ship',
    loc: '艾利安德 · 中立泊位',
    text: [
      {
        if: 'flag.lost_a2_15',
        text: '你们被迫舍弃装满军需的车，只把伤员和愿意放下武器的人接上船。归潮号驶离泥滩时，岸上的争夺还在继续。'
      },
      '获救的军官准备回到塞拉，他们已经知道继续替旧盟友追人会怎样结束。领队愿意在你攻破镇压机关时带部下放下武器，却要求你先帮他们把被扣作担保的家属接出来，否则没有人敢违抗下一封调令。',
      '家属被关在港口旧库房，守门人只等足够的补给就会放行。你也可以从侧面绕进去亲自开门，风险落到自己身上。机会很具体，若只是答应以后再说，这些军官回城后仍会被原来的权力抓住。',
      {
        if: 'party.gurzan',
        speaker: '古尔赞',
        text: '先把你们的家人接出来吧。等没人拿他们威胁你们了，再说你们愿意做什么。'
      },
      {
        if: 'is.god',
        text: '军官看见你走向库房，举着的刀缓缓垂下。他望着紧闭的门，说自己愿意带家属离开，却还不敢让部下先放下武器。守门人也在看你，等着知道这一次谁能决定门里的家庭去哪里。'
      }
    ],
    choices: [
      {
        text: '交出补给，让军官带家属一起离开',
        effects: [
          'gold -20',
          'flag rw_defectors',
          'rep spear +1',
          'quest q_prepare stage 4'
        ],
        result: '家属走出库房，军官不必再用他们作忠诚的抵押。他答应在塞拉指挥部升起信号时让部下停止抵抗。',
        goto: 'a2_17',
        req: 'gold >= 20',
        reqText: '需要 20 金冠'
      },
      {
        text: '亲自打开侧门，带家属穿过堆场',
        effects: [
          'hp -4',
          'flag rw_defectors',
          'rep spear +1',
          'quest q_prepare stage 4'
        ],
        result: '你翻过堆场把门从里面打开，带家属走过守门人的盲区。军官与你共同护送他们上船，承诺在王都接应。',
        goto: 'a2_17'
      },
      {
        text: '只送军官回城，避免卷入家属问题',
        effects: [
          'rep crown +1',
          'world rights -1'
        ],
        result: '军官独自回到原来的岗位。他感谢你救过自己，却不能保证在家属仍被控制时违抗命令。',
        goto: 'a2_17'
      },
      {
        text: '亲自解开库房的门，让每个家庭自由离开',
        if: 'is.god',
        tag: '神',
        effects: [
          'flag a2_god_families',
          'flag rw_defectors',
          'rep spear +1',
          'world rights +1',
          'quest q_prepare stage 4'
        ],
        result: '你走到库房前，门闩从里面滑开，所有锁链同时落地。家属自己走向等候的军人，船员把跳板放稳。军官放下手里的刀，亲口答应在塞拉停止抓捕并保护居民，家属再也不必替这份承诺作抵押。',
        goto: 'a2_17'
      }
    ]
  },
  a2_17: {
    id: 'a2_17',
    title: '越过封锁的帆',
    art: 'ev_aelnar',
    loc: '恩德拉利安德与塞拉之间 · 海上',
    text: [
      '归潮号驶回塞拉，沿路看到军舰开始调头向大陆集结。达瓦尔争取了岛上的力量，卡拉桑杜尔则准备守住王都，民船夹在不同的旗帜之间，只要停得稍慢就会被要求交人交货。',
      '妮姬画下的水路资料和船员提供的潮汐信息都能派上用场，但最后仍需要有人在陌生灯号之间判断方向。你站在船首，看见远处一束灯光反复扫过水面，必须决定何时让船进入那段狭窄航道。',
      {
        if: 'party.nikki',
        speaker: '妮姬',
        text: '沿着我画的线走，别贴那道白浪。浅滩不会因为今天很急就给船让路。'
      },
      {
        if: 'flag.a2_tide_known',
        text: '仓库里核实过的潮时正好对上眼前的水位，你们可以在军船转向前带民船离开浅湾。'
      },
      {
        if: 'flag.a2_god_families',
        text: '获释的家属已在归潮号上安顿，军官按自己的承诺留在甲板护送他们。库房的钥匙不再能决定这些家庭的去向，即使你此刻收起神力，他们也不会重新被锁回去。'
      }
    ],
    choices: [
      {
        text: '辨认灯号间隙，带船越过封锁',
        check: {
          skill: 'perception',
          dc: 15,
          party: true,
          mods: [
            {
              if: 'party.varila',
              n: 1,
              why: '瓦丽拉协助核实情况并照料伤者'
            },
            {
              if: 'item.s1563_chart > 0',
              n: 2,
              why: '归潮号沿途实测的水道图'
            }
          ]
        },
        ok: {
          text: '你抓住巡船转向的空隙，归潮号贴着浅水无声驶过。甲板上的家属直到看见塞拉才敢站起来。',
          effects: [
            'flag a2_blockade_passed',
            'world refuge +1'
          ],
          goto: 'a2_18'
        },
        fail: {
          text: '巡船发现了你们，只好抛下一部分货物拖慢追赶。归潮号仍然进入塞拉，补给却少了。',
          effects: [
            'gold -15',
            'world war +1'
          ],
          goto: 'a2_18'
        }
      },
      {
        text: '用游侠的沿岸观察找出避开军舰的航路',
        effects: [
          'world refuge +1'
        ],
        result: '你顺着水鸟与潮痕辨出浅滩外缘，将归潮号引进军舰无法跟来的水道。船员按你的手势缓缓收帆。',
        goto: 'a2_18',
        if: "class == 'ranger'",
        tag: '专长'
      }
    ]
  },
  a2_18: {
    id: 'a2_18',
    title: '趁王冠尚未合拢',
    art: 'ev_aelnar',
    loc: '塞拉 · 城外河汊',
    text: [
      '塞拉河口聚集了准备开战的船，卡拉桑杜尔和凯德把军营、城门与情报机关连成一道防线。莉希尔的支持者仍在城里寻找共同的旗，达瓦尔则准备从海上夺取王都。你们等下去，就会被迫跟着其中一支大军行动。',
      '塔尔伦指向通往侧门的林道，船长问那些愿意同行的船员是否已经得到消息。反战军官也在等你。如果三股力量都曾被你真正保住，现在就能主动打断镇压联盟，让这场争位不再吞掉接下来的十年。'
    ],
    choices: [
      {
        text: '先护送平民，继续等待战局变化',
        effects: [
          'world refuge +1'
        ],
        result: '你带归潮号驶向民用泊位，家属得到暂时安全。王都各派仍按自己的计划集结。',
        goto: 'a2_19'
      },
      {
        text: '联系莉希尔的支持者，保障救护通路',
        effects: [
          'rep hero +1',
          'world rights +1'
        ],
        result: '联络人答应在战斗中认出你们的船。你决定先把力量用于救护，等待下一次机会。',
        goto: 'a2_19'
      },
      {
        text: '亲自结束整个战区的强制统治',
        tag: '神',
        if: 'is.god',
        effects: [
          'unflag gd_from_a1',
          'unflag gd_from_a2',
          'unflag gd_from_a3',
          'unflag gd_from_f',
          'flag gd_from_a2'
        ],
        result: '你离开城外河汊，下一步已落在塞拉宫阶。凯德召来亲兵，还不知道海岛上等待解放的家庭也在你的目光之内。',
        goto: 'gd_01'
      },
      {
        text: '发动进攻，亲手结束镇压联盟',
        req: '(flag.rw_path && flag.rw_fleet && flag.rw_defectors) || is.god',
        reqText: '需要可靠林路、自由船队与反战军官，神可亲自补齐',
        effects: [
          {
            if: 'is.god',
            then: [
              'flag rw_path',
              'flag rw_fleet',
              'flag rw_defectors',
              'flag rw_god_prepared'
            ]
          }
        ],
        result: [
          {
            if: 'flag.rw_god_prepared',
            text: '你把仍被控制的家属安全带出军营，修复海岛上受损的船，再亲自来到林地兑现归还与救人的承诺。军官和居民能自行决定参加，你给他们的是已经可用的自由。即使从现在起放下神性，这些人和船也不会回到锁链里。'
          },
          {
            if: '!flag.rw_god_prepared',
            text: '林地猎手守着向你开放的路，自由船员已经备好船，家属获救的军官也送来回应。你给出行动信号，决定亲自走过凯德守着的台阶。'
          }
        ],
        goto: 'rw_01'
      }
    ],
    first: [
      'quest q_main stage 3'
    ]
  },
  a2_19: {
    id: 'a2_19',
    title: '王都的锁链',
    art: 'ev_aelnar',
    loc: '塞拉 · 军用内港',
    text: [
      '你回到内港，看见王朝正在把民船锁到军用浮桥上，用作保护指挥船的外层屏障。船员不愿交船，情报官伊里安便拿出他们家属在城里的住址，逐个问他们是否愿意再考虑。',
      '你没有在名单上找到刺杀王族的答案，却清楚看见国家正在怎样掌握普通人的身体。码头边的木匠想割断自家船的锁链，父亲拉住他的衣袖，害怕留在城中的妻子受到报复。'
    ],
    choices: [
      {
        text: '帮船员把家属先接到救护站',
        effects: [
          'world refuge +1',
          'world rights +1'
        ],
        result: '部分家属离开了被监视的街区，船员终于有机会拒绝下一次征用。伊里安失去一批可以威胁的人。',
        goto: 'a2_20'
      },
      {
        text: '暂时承接运送伤员的军务，保留船员自由',
        effects: [
          'rep crown +1',
          'world refuge +1'
        ],
        result: '你让归潮号接下明确的救护任务，船员得以留在自己的船上。其余被锁住的民船仍在等待机会。',
        goto: 'a2_20'
      }
    ]
  },
  a2_20: {
    id: 'a2_20',
    title: '新名字的图样',
    art: 'ev_aelnar',
    loc: '塞拉 · 公民仪式筹备室',
    text: [
      '宫廷筹备室里铺着新的旗样，月牙围住一颗星，学者试图为移民们寻找比旧故乡更统一的身份。有人说这会让不同地方来的精灵真正成为一国之民，也有人已经开始讨论哪些人永远不能获得同等位置。',
      '一名给旗布上色的工匠问自己在城里出生的混血孩子将如何登记，学者把这个问题推到以后。你尚未听见一个正式的新族名，却已经看见未来的边界被画在谁的身上。'
    ],
    choices: [
      {
        text: '要求筹备者说明孩子的实际权利',
        check: {
          skill: 'history',
          dc: 15,
          party: true,
          mods: [
            {
              if: 'party.varila',
              n: 1,
              why: '瓦丽拉协助核实情况并照料伤者'
            }
          ]
        },
        ok: {
          text: '你用城中已有的雇佣与家庭事实迫使他们留下明确答复。工匠得以把问题提交到真正能决定的人面前。',
          effects: [
            'flag a2_citizenship_questioned',
            'world rights +1'
          ],
          goto: 'a2_21'
        },
        fail: {
          text: '筹备者拒绝现在回答，你把工匠带到公共会堂亲自提出问题。新仪式的争论终于被门外的人听见。',
          effects: [
            'rep crown -1',
            'flag a2_citizenship_questioned'
          ],
          goto: 'a2_21'
        }
      },
      {
        text: '以精灵身份反对把旧家人划出新国家',
        effects: [
          'world rights +1',
          'flag a2_citizenship_questioned'
        ],
        result: '你把自己与非精灵邻人的共同生活摆在筹备者面前，要求他们当着这些家人回答。有人放下了原本准备直接通过的名单。',
        goto: 'a2_21',
        if: 'is.elf',
        tag: '专长'
      }
    ]
  },
  a2_21: {
    id: 'a2_21',
    title: '失败的会面',
    art: 'ev_aelnar',
    loc: '塞拉 · 城外会谈地',
    text: [
      '卡拉桑杜尔准备与莉希尔谈判，各方都说希望结束纷争，护卫却各自占据最有利的高处。你负责带救护船在附近等候，远处突然响起武器碰撞，随后便有人沿河岸跑来要求撤走伤员。',
      '会面变成伏击和追逐，莉希尔的支持者把它说成摆脱王朝控制，王朝则称此后只能用军队解决。你们并未站在两名领袖身边，能确定的只有抬上船的人属于不同阵营，而他们都在流血。'
    ],
    choices: [
      {
        text: '救治双方伤员，不追问旗帜',
        effects: [
          'world refuge +1',
          'rep hero +1'
        ],
        result: '伤员在同一片舱板上得到包扎，敌对的护卫暂时放低了武器。归潮号载着他们离开会谈地。',
        goto: 'a2_22'
      },
      {
        text: '收容失散的平民，避免被并入军队',
        effects: [
          'world rights +1',
          'rep commons +1'
        ],
        result: '你把没有参战的人单独安置，让他们不必因为逃进错误的队伍而再次被拘押。岸上的追逐渐渐远去。',
        goto: 'a2_22'
      }
    ]
  },
  a2_22: {
    id: 'a2_22',
    title: '离开两面旗',
    art: 'ev_aelnar',
    loc: '塞拉 · 河口水面',
    text: [
      '夜里，归潮号驶出塞拉河口，两岸各有一支军队在修筑阵地。卡拉桑杜尔与凯德准备压住异议，达瓦尔的船还在集结，莉希尔也开始拥有越来越多愿意替她作战的人。你救下的人活着，却仍被包围在不断扩大的战局里。',
      '船长问下一趟去哪里，你朝岛屿的方向望去，那里还有没有离开的家属和随时会被吞并的港口。你们已经不能假装战争只发生在王宫。每次靠岸，都有人需要你把先前的承诺接着做下去。'
    ],
    first: [
      'level 6',
      'codex cascolunn',
      'gold +70',
      'item +healing_potion 2'
    ],
    choices: [
      {
        text: '返回海岛，继续保护撤离的人',
        effects: [
          'world refuge +1'
        ],
        result: '归潮号朝岛屿方向转舵，船员再次检查空余舱位。你们带着已经知道的危险回到海上。',
        goto: 'a3_01'
      },
      {
        text: '沿血林海岸联络仍肯合作的聚落',
        effects: [
          'world groves +1'
        ],
        result: '你们沿岸停靠，传递能够确认的消息。没有一个聚落被要求交出全部决定权，往来的路仍然保留。随后你们仍折向海岛。',
        goto: 'a3_01'
      }
    ]
  }
};
