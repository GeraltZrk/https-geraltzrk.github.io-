// s1563 / act3.js: scene data.
export const SCENES = {
  a3_01: {
    id: 'a3_01',
    title: '洛伦特的炮口',
    art: 'ev_aelnar',
    loc: '恩德拉利安德 · 王国登陆场',
    text: [
      '洛伦特军队登陆恩德拉利安德，炮口和新旗沿海岸排列。王国宣称要恢复秩序，原属埃纳尔的港口也被列入接管范围。归潮号必须驶过他们控制的水面，才能接走仍等在岛上的家属。',
      '你看见一些殖民者欢迎舰队，也看见被奴役过的人往更偏僻的海湾退去。妮姬熟悉的避难港现在要重新登记所有居民，没有人能只凭一场欢迎仪式知道自己往后会得到什么。'
    ],
    first: [
      'level 6',
      'quest q_main stage 4'
    ],
    date: '1567年',
    chapter: '第三幕 · 回到血林',
    choices: [
      {
        text: '先帮助不愿留下的人找到民船',
        effects: [
          'world refuge +1',
          'world rights +1'
        ],
        result: '你把能够自愿离开的家庭引向民船，避免他们与迎接军队的人挤在同一处。归潮号留下了真正需要的舱位。',
        goto: 'a3_02'
      },
      {
        text: '要求接管者保留现有救护与避难处',
        effects: [
          'world refuge +1',
          'rep crown -1'
        ],
        result: '洛伦特军官同意暂不拆除救护处，来求助的人能够继续住下。你把答复当场告诉居民。',
        goto: 'a3_02'
      }
    ]
  },
  a3_02: {
    id: 'a3_02',
    title: '换过旗的仓门',
    art: 'ev_aelnar',
    loc: '恩德拉利安德 · 军管仓库',
    text: [
      '仓库门上的精灵印记已经被洛伦特徽号盖住，里面仍由熟悉的商人负责分配粮食。一个曾为庄园抓人的代理递给军官旧名单，希望以失去的财产为名追回离开的人。军官听见争执，要求你说明名单上记的到底是什么。',
      '古尔赞曾经受制于这样的纸，眼前几名家属也认得自己的名字。你手中只有先前确实得到的释放事实和目击者，不能编造整个王国已经废除奴隶制的法令。'
    ],
    choices: [
      {
        text: '让获释者当面说明自己的现状',
        check: {
          skill: 'persuasion',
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
          text: '军官拒绝按旧名单直接交人，要求代理另行举证。家属得到离开码头的时间，过去的财产记录没有立刻变成新的锁链。',
          effects: [
            'flag a3_release_kept',
            'world rights +1'
          ],
          goto: 'a3_03'
        },
        fail: {
          text: '军官坚持扣下一笔担保金，你用船上的钱先把家属带走。代理仍在争辩，人已经离开了他的面前。',
          effects: [
            'gold -20',
            'flag a3_release_kept'
          ],
          goto: 'a3_03'
        }
      },
      {
        text: '请同批离岛者互相指认已经获释的家人',
        effects: [
          'flag a3_release_kept',
          'world rights +1'
        ],
        result: '你知道怎样联系被分在不同船次的家属。目击者站到一起，军官拒绝再把他们当作能够凭一张旧纸领走的货物。',
        goto: 'a3_03',
        if: "origin == 'chain'",
        tag: '专长'
      }
    ]
  },
  a3_03: {
    id: 'a3_03',
    title: '护送到海边',
    art: 'ev_aelnar',
    loc: '恩德拉利安德 · 废盐路',
    text: [
      '你护送家属沿废盐路前往海湾，追来的庄园武装在道路狭窄处截住队伍。他们拿着代理给的名单，却没有王国军官在场监督。领头的人要求你先交出兽人，随后再谈其他人能否通过。',
      '沙地两侧堆着被潮水腐坏的盐桶，孩子们已经退到低矮的堤后。你们没有足够时间等港口派人来，必须让追兵失去继续抓人的能力，才能把队伍带到看得见船帆的地方。',
      {
        if: 'is.god',
        text: '追兵射来一支试探的箭，箭矢在你身前折断。有人握着名单往后退，队长却仍命持弩者绕向堤后的家属，试图用他们逼你停步。你转身挡住射界，准备亲自解除这群人继续追捕的能力。'
      }
    ],
    combat: {
      title: '护送到海边',
      intro: '你护送家属沿废盐路前往海湾，追来的庄园武装在道路狭窄处截住队伍。他们拿着代理给的名单，却没有王国军官在场监督。领头的人要求你先交出兽人，随后再谈其他人能否通过。',
      enemies: [
        {
          id: 'merc_captain',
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
          id: 'a3_03_terrain',
          name: '踢倒盐桶阻断骑手追击',
          desc: '利用眼前地形打乱敌人。成功造成全体2d6钝击伤害，失败时行动者受1d4伤害。',
          check: {
            skill: 'athletics',
            dc: 15,
            mods: [
              {
                if: 'party.gurzan',
                n: 2,
                why: '古尔赞协助稳住船具与立足处'
              }
            ]
          },
          success: {
            text: '腐坏的桶箍断开，粗盐和木片铺满窄路，追兵摔进堤边的沙里。家属趁机退向船边。',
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
          'flag won_a3_03',
          'xp 100'
        ],
        goto: 'a3_04'
      },
      lose: {
        effects: [
          'hp 1',
          'flag lost_a3_03',
          'world war +1'
        ],
        goto: 'a3_04'
      },
      fled: {
        effects: [
          'hp 1',
          'flag lost_a3_03',
          'world war +1'
        ],
        goto: 'a3_04'
      }
    }
  },
  a3_04: {
    id: 'a3_04',
    title: '驶往索鲁因',
    art: 'ev_treasure_fleet_ship',
    loc: '恩德拉利安德 · 离岛船列',
    text: [
      {
        if: 'flag.lost_a3_03',
        text: '你们舍弃了随队的行李，借堤后小路把家属带到海湾。追兵拿到了行李，没有拿到他们要抓的人。'
      },
      '多年起义接近这个岛上的终点，一批获释兽人准备离开恩德拉利安德前往索鲁因。布拉马什的联络人逐船确认去向，不让别的领袖把离岛者算作仍欠兵役的部队。归潮号负责护送一段水路，随后仍要返回血林。',
      '离岛船上有人认得你曾经帮助或拒绝过谁，也有人直到今天才第一次与归潮号同行。这里的自由由登船的人亲自携带，不归船主收藏。',
      {
        if: 'party.gurzan',
        speaker: '古尔赞',
        text: '妹妹想跟这批船先走。我答应过让她自己决定，当然算数。'
      }
    ],
    first: [
      'codex ozgarom'
    ],
    date: '1570年',
    choices: [
      {
        text: '协调各船速度，让伤员船不被落下',
        check: {
          skill: 'survival',
          dc: 15,
          party: true,
          mods: [
            {
              if: 'party.talren',
              n: 2,
              why: '塔尔伦熟悉林地的风险与居民规矩'
            },
            {
              if: 'item.s1563_chart > 0',
              n: 2,
              why: '归潮号沿途实测的水道图'
            }
          ]
        },
        ok: {
          text: '船列放慢最快的帆，伤员船得以跟上。离岛的人看见彼此还在，终于不再担心被独自留在海面。',
          effects: [
            'flag a3_orcs_departed',
            'world refuge +1'
          ],
          goto: 'a3_05'
        },
        fail: {
          text: '一艘小船落到后面，你亲自带归潮号回去接应。船列最终会合，你们为此多受了一场风浪。',
          effects: [
            'hp -3',
            'flag a3_orcs_departed'
          ],
          goto: 'a3_05'
        }
      }
    ]
  },
  a3_05: {
    id: 'a3_05',
    title: '几年后的门框',
    art: 'ev_treasure_fleet_ship',
    loc: '血林 · 归潮号临时泊位',
    text: [
      '回到血林以后，你们在泊位旁修起一座简陋棚屋。几个曾被救上船的孩子已经能帮忙整理绳索，有人甚至忘了自己当年为什么害怕穿制服的人。长寿的同伴仍和离开时相近，普通居民的脸却已经留下好几年的疲惫。',
      '一名从塞拉迁来的木匠把旧屋门框交给船长，请他改作棚屋横梁。王宫扩建拆了他的家，他当时取回门框，后来把它带上归潮号，如今愿意拿出来给大家搭住处。你们还需要与附近聚落商定泊位的用途，免得战局变化时又被迫搬走。',
      {
        if: "origin == 'craft'",
        text: '你认出木匠就是当年站在王宫工地旧屋旁的人。他拍掉门框凹槽里的木屑，招手请你扶住另一端，和他把横梁一起抬上棚顶。'
      },
      {
        if: 'is.immortal',
        text: '孩子已能把你当年替他绑的绳结教给别人，你的手仍和第一次救他时一样。你记得他父亲当时说话的声音，也愿意继续听他长大后的打算。'
      },
      {
        if: 'flag.coast_berth',
        text: '你指给船长看当年长老允许靠泊的石岸，熟悉的渔民也来确认界桩。旧许可让归潮号可以先系缆，新增的棚屋和长期安置仍须另行商量。'
      }
    ],
    first: [
      'codex sornicande',
      'rest short'
    ],
    date: '1570年冬',
    choices: [
      {
        text: '向附近聚落说明泊位的用途和边界',
        check: {
          skill: 'persuasion',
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
          text: '聚落允许棚屋继续供来往难民使用，也说清不得侵占的岸段。你们终于能在下一次归来时找到同一扇门。',
          effects: [
            'flag a3_harbor_agreed',
            'world refuge +1'
          ],
          goto: 'a3_06'
        },
        fail: {
          text: '聚落要求先修复被踩坏的鱼道，你们买料完成后才获得允许。棚屋留下了，代价也由使用者承担。',
          effects: [
            'gold -15',
            'world refuge +1'
          ],
          goto: 'a3_06'
        }
      }
    ]
  },
  a3_06: {
    id: 'a3_06',
    title: '河湾的炊烟',
    art: 'ev_treasure_fleet_ship',
    loc: '血林 · 民用泊位',
    text: [
      '泊位上重新升起炊烟，船员和居民用各自带来的食物拼成一顿饭。商人卖药，也收购可修的旧工具，受伤的人在棚屋里睡下。外面仍有各派巡逻，这片河湾只是经过你们实际维护才得以继续开放。',
      '林地深处又出现饮血者，修复过的路也需要重新查看。泊位上的人把破损的灯罩一只只换好，让回来的人能看清岸上的阶梯。你可以先休息，再决定下一程带些什么。',
      {
        if: 'party.varila',
        speaker: '瓦丽拉',
        text: '这盏灯得换个罩。我做得慢一点，你们回来还能用。'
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
        text: '给河湾居民补足药物和防寒衣物',
        effects: [
          'gold -15',
          'world refuge +1'
        ],
        result: '药品和干衣被送进棚屋，负责照料伤员的人松了口气。归潮号不在的时候，他们也能多撑一段日子。',
        once: true,
        req: 'gold >= 15',
        reqText: '需要 15 金冠'
      },
      {
        text: '安排值守轮班，避免任何一派独占泊位',
        effects: [
          'world rights +1',
          'rep commons +1'
        ],
        result: '不同来路的人轮流守夜，武器和钥匙不再交给单独一支队伍。进港的人知道该向谁说明情况。',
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
        goto: 'a3_07'
      }
    ],
    first: [
      {
        if: 'party.talren',
        then: [
          'quest q_talren stage 2'
        ]
      }
    ]
  },
  a3_07: {
    id: 'a3_07',
    title: '冬夜的兽群',
    art: 'ev_dark_forest',
    loc: '血林 · 河湾后林',
    text: [
      '夜里的饮血者比前几年更多，它们沿战争烧出的空地接近棚屋，红汁和伤口的气味把灰白身影聚到一起。一名值夜的居民冲回来示警，身后的兽群已经扑倒了围栏。',
      '你们将屋内的人带向船边，留在岸上的队员靠旧木桩组成防线。饮血者无法通过道理劝走，也不代表附近任何遗迹精灵聚落。要保住这片避难地，必须先让它们失去接近人的通道。'
    ],
    choices: [
      {
        text: '迎上守在道路上的敌人',
        combat: {
          title: '冬夜的兽群',
          intro: '夜里的饮血者比前几年更多，它们沿战争烧出的空地接近棚屋，红汁和伤口的气味把灰白身影聚到一起。一名值夜的居民冲回来示警，身后的兽群已经扑倒了围栏。',
          enemies: [
            {
              id: 's1563_frenzied',
              n: 1
            },
            {
              id: 's1563_feeder',
              n: 2
            }
          ],
          fleeable: true,
          specials: [
            {
              id: 'a3_07_terrain',
              name: '推开挡水板把兽群冲离围栏',
              desc: '利用眼前地形打乱敌人。成功造成全体2d6钝击伤害，失败时行动者受1d4伤害。',
              check: {
                skill: 'athletics',
                dc: 15,
                mods: [
                  {
                    if: 'party.gurzan',
                    n: 2,
                    why: '古尔赞协助稳住船具与立足处'
                  }
                ]
              },
              success: {
                text: '积在高处的河水涌过旧木桩，将扑来的饮血者冲回碎石坡。居民得到登船的时间。',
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
              'flag won_a3_07',
              'xp 100'
            ],
            goto: 'a3_08'
          },
          lose: {
            effects: [
              'hp 1',
              'flag lost_a3_07',
              'world war +1'
            ],
            goto: 'a3_08'
          },
          fled: {
            effects: [
              'hp 1',
              'flag lost_a3_07',
              'world war +1'
            ],
            goto: 'a3_08'
          }
        }
      },
      {
        text: '从怪物的反应辨出不伤居民的法术落点',
        effects: [
          'world refuge +1'
        ],
        result: '你先让避难者沿墙退开，再向空出的林口施法。饮血者被迫避开强光，最后一批居民有时间退到围栏后。',
        goto: 'a3_08',
        if: 'is.caster',
        tag: '专长'
      },
      {
        text: '使用睡眠术让扑向围栏的饮血者沉睡',
        tag: '睡眠术',
        if: 'knows.sleep',
        effects: [
          'world refuge +1'
        ],
        result: '你等最靠近围栏的饮血者聚到一处，才让睡眠的魔力落下。居民趁它们伏地的短暂间隙全部退进棚屋，船员随即合上了加固的门。',
        goto: 'a3_08'
      }
    ]
  },
  a3_08: {
    id: 'a3_08',
    title: '火与新芽',
    art: 'ev_feyforest',
    loc: '血林 · 受损避难地',
    text: [
      {
        if: 'flag.lost_a3_07',
        text: '兽群撞坏了部分棚屋，你们把居民全部撤到船上才重新稳住防线。天亮后仍要修复住处，不能假装这场袭击没有留下损失。'
      },
      '天亮后，附近军队提议把更大一圈林地烧掉，认为这样便不会再有怪物接近。塔尔伦反对这种做法，指出火会破坏植被、惊动更远处的饮血者，也会毁掉聚落赖以生活的岸段。',
      '他愿意带居民修复可守的边界，重新布置灯和围栏，需要你留出补给与时间。若你仍授权军队大面积放火，他会留在林地保护聚落，从你的队伍离开。修复并不轻松，放火也会带来立刻可见的空地。'
    ],
    choices: [
      {
        text: '修复林地和围栏，保护共同的住处',
        effects: [
          'gold -15',
          'flag talren_task',
          'quest q_talren done',
          'approval talren +2',
          'world groves +2'
        ],
        result: '居民与船员重新栽起围栏，塔尔伦带着你们补植被毁的岸段。聚落继续向归潮号开放通路，他也仍与你同行。',
        goto: 'a3_09',
        req: 'gold >= 15',
        reqText: '需要 15 金冠'
      },
      {
        text: '留下亲手修围栏，把补给留给伤员',
        effects: [
          'hp -4',
          'flag talren_task',
          'quest q_talren done',
          'approval talren +2',
          'world groves +2'
        ],
        result: '你与居民在岸地上干了整日，重新立起护栏并清出幼苗生长的位置。塔尔伦留下与你完成最后一段围栏，之后继续同行。',
        goto: 'a3_09'
      },
      {
        text: '允许军队烧出更宽的防线',
        effects: [
          'flag talren_left',
          'companion -talren',
          'quest q_talren fail',
          'world groves -2',
          'rep blade +2'
        ],
        result: '军队获得开阔射界，塔尔伦留下带聚落的人避火。他把通往居民住处的路留在自己手中，不再替你的队伍带路。',
        goto: 'a3_09'
      }
    ]
  },
  a3_09: {
    id: 'a3_09',
    title: '军官改变旗帜',
    art: 'ev_dark_forest',
    loc: '血林 · 隐蔽会面地',
    text: [
      '西克雷奥的联络人找到你，说明他正带着麾下军官与莉希尔合作。这个曾奉王朝命令登陆海岛的军人，如今认为卡拉桑杜尔只会继续压住国家，而莉希尔能够聚集足够的人结束战争。',
      '你听过他关于训练有素的军队和国家荣耀的说法，也知道他曾与种植园贵族结盟。现在他需要民船和林路，才能把部队从王朝盯住的位置调走。你必须辨清哪些要求确为转移，哪些会再次把平民置于炮火前。',
      {
        if: 'is.god',
        text: '联络人问神是否还需要船队，船长指着需要轮换的水手说，船是给这些会累的人用的。你替他们稳住泊位，所有人都看见你的力量没有夺走自己的工作。'
      }
    ],
    first: [
      'level 7'
    ],
    date: '1571年',
    choices: [
      {
        text: '核对行军路线，排除以难民作掩护的计划',
        check: {
          skill: 'investigation',
          dc: 16,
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
          text: '联络人同意把军队与民船分开调度，军官亲自改了集合地。归潮号可以参与运输，不必拖着难民替他们挡火。',
          effects: [
            'flag a3_military_route',
            'rep spear +1',
            'world refuge +1'
          ],
          goto: 'a3_10'
        },
        fail: {
          text: '你发现他们仍想借民船遮掩，只能拒绝这段运输。愿意合作的军官另找办法，难民保住了自己的船位。',
          effects: [
            'rep spear -1',
            'world rights +1'
          ],
          goto: 'a3_10'
        }
      }
    ]
  },
  a3_10: {
    id: 'a3_10',
    title: '玻璃工的消息网',
    art: 'ev_aelnar',
    loc: '塞拉外围 · 旧窑场',
    text: [
      '埃尔萨纳斯的追随者利用工坊和货运传递消息，任何对抗王朝的人都可能从中得到帮助。他们请你送走一名知道秘密关押地点的抄写员，也想得到你掌握的全部民船行程，让行动者随时借用。',
      '抄写员的证词能救出具体的人，航程一旦四处流传却会暴露仍在避难的家属。平民议会的代表认为革命需要牺牲，等在旁边的家属却从未同意把自己的去向交出去。',
      {
        if: 'party.varila',
        speaker: '瓦丽拉',
        text: '你说需要牺牲。那先让会被找到的家属坐下来，听听他们肯不肯呀。'
      }
    ],
    choices: [
      {
        text: '分开救人线索与家属行程再传递',
        check: {
          skill: 'insight',
          dc: 16,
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
          text: '你保留关押地点和守卫轮换，把无关家属的行程剔除。抄写员安全离开，行动者也拿到了确实能用的线索。',
          effects: [
            'flag a3_prison_known',
            'world rights +1'
          ],
          goto: 'a3_11'
        },
        fail: {
          text: '代表不愿接受删减，你只带走抄写员亲自说明情况。救人的线索仍在，你和部分激进支持者却有了裂痕。',
          effects: [
            'rep commons -1',
            'flag a3_prison_known'
          ],
          goto: 'a3_11'
        }
      }
    ]
  },
  a3_11: {
    id: 'a3_11',
    title: '第二次攻城的残船',
    art: 'ev_treasure_fleet_ship',
    loc: '塞拉外海 · 破损船列',
    text: [
      '达瓦尔的舰队再次向塞拉靠近，交战后的海面漂着帆布和碎木。你们看不清每一艘船属于谁，只看见一条破船上的教众仍要求其他人立誓服从，才肯放下小艇接走伤员。',
      '火已经烧到储放索具的地方，船员一旦继续争论，所有人都会被困在同一片燃烧甲板上。你登上倾斜的船侧，准备把小艇放下。拦路的人挥着武器，称任何违令都等同背叛信仰。'
    ],
    combat: {
      title: '第二次攻城的残船',
      intro: '达瓦尔的舰队再次向塞拉靠近，交战后的海面漂着帆布和碎木。你们看不清每一艘船属于谁，只看见一条破船上的教众仍要求其他人立誓服从，才肯放下小艇接走伤员。',
      enemies: [
        {
          id: 'war_priest',
          n: 1
        },
        {
          id: 'merc_captain',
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
          id: 'a3_11_terrain',
          name: '割断小艇吊索分开燃烧甲板',
          desc: '利用眼前地形打乱敌人。成功造成全体2d6钝击伤害，失败时行动者受1d4伤害。',
          check: {
            skill: 'sleight',
            dc: 16,
            mods: [
              {
                if: 'party.nikki',
                n: 2,
                why: '妮姬指出器械和通路中的细节'
              }
            ]
          },
          success: {
            text: '小艇落入海面，挂着火的索具被一并带离甲板。拦路者失去高处，伤员开始沿绳子撤离。',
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
          'flag won_a3_11',
          'xp 100'
        ],
        goto: 'a3_12'
      },
      lose: {
        effects: [
          'hp 1',
          'flag lost_a3_11',
          'world war +1'
        ],
        goto: 'a3_12'
      },
      fled: {
        effects: [
          'hp 1',
          'flag lost_a3_11',
          'world war +1'
        ],
        goto: 'a3_12'
      }
    }
  },
  a3_12: {
    id: 'a3_12',
    title: '信徒失去领路人',
    art: 'ev_dark_forest',
    loc: '血林 · 海边救护棚',
    text: [
      {
        if: 'flag.lost_a3_11',
        text: '你们在甲板塌陷前放下小艇，把伤员拖离破船。归潮号为接人受了损，达瓦尔的这次攻城已经失败。'
      },
      '达瓦尔失败的消息在救护棚里传开，教众互相追问神圣事业为何没有带来许诺的胜利。有人要寻找叛徒，有人终于想起自己只是为了有地方睡、有人愿意开锁，才追随这面旗走到今天。',
      '你需要把受伤的武装人员与家属安置好，既不允许他们继续逼迫别人，也不把每个信徒都当作应当报复的敌人。瑟那派来的居民在棚外等待，要求归还过去被教众抢走的工具。',
      {
        if: 'party.nikki',
        speaker: '妮姬',
        text: '我不想每次回来，都得再证明这些人有权住在这里。房子修好了，就让他们住。'
      }
    ],
    choices: [
      {
        text: '让缴械、赔还与继续信仰分别处理',
        check: {
          skill: 'religion',
          dc: 16,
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
          text: '信徒交出武器并归还工具，仍能保留自己的祈祷。受害居民看见具体补偿，救护棚没有变成下一场报复的起点。',
          effects: [
            'flag a3_faith_peace',
            'world rights +1',
            'world groves +1'
          ],
          goto: 'a3_13'
        },
        fail: {
          text: '部分教众拒绝共同处理，你只先安排伤员接受治疗，将武器锁在棚外。争执尚在，至少没有人因信仰被赶回伤口里。',
          effects: [
            'rep zeal -1',
            'world refuge +1'
          ],
          goto: 'a3_13'
        }
      },
      {
        text: '用侏儒熟悉的工具修复最后一套绞盘',
        effects: [
          'world refuge +1'
        ],
        result: '你辨清卡住的齿轮，拆下变形的销重新固定。居民能自己升起救护船，不必再向驻军借用人手。',
        goto: 'a3_13',
        if: 'is.gnome',
        tag: '专长'
      }
    ]
  },
  a3_13: {
    id: 'a3_13',
    title: '送往王都的孩子',
    art: 'ev_dark_forest',
    loc: '血林 · 联盟补给营',
    text: [
      '莉希尔联盟的补给营收拢了不少失散孩子，军需官提议把年长者编入运输队，称战争结束后会让他们学习真正的手艺。一个少年愿意搬货，因为他想快些回到塞拉，另一个却藏到车下，害怕再次听见军号。',
      '你们手里有民船名额，也知道岸上的避难处已很拥挤。全部带走会使补给变慢，留在营地又可能让临时劳动变成无法退出的职责。孩子们等着你说明每一种选择真正意味着什么。'
    ],
    first: [
      'rest short'
    ],
    date: '1572年',
    choices: [
      {
        text: '让孩子自行选择，先留出退出营地的船位',
        effects: [
          'world rights +1',
          'world refuge +1',
          'rep hero -1'
        ],
        result: '愿意离开的人登船，留下的人听清工作期限与可以退出的办法。军需官失去随意调配他们的权力。',
        goto: 'a3_14'
      },
      {
        text: '将孩子全部送往河湾，自己补上运输缺口',
        effects: [
          'hp -4',
          'world refuge +2'
        ],
        result: '孩子们离开军营，你和船员接下额外的运输。粮车走得慢些，营地仍得到补给，孩子也不必用童年来支付。',
        goto: 'a3_14'
      },
      {
        text: '把运输职责交给愿意受约束的成年轮班者',
        effects: [
          'rep spear +1',
          'world rights +1'
        ],
        result: '你重新安排成年运输者的轮班，让军官承担自己应付的责任。愿意学习手艺的孩子可以留下，却不再被编成劳役队。',
        goto: 'a3_14',
        if: "faction == 'discipline'",
        tag: '专长'
      }
    ]
  },
  a3_14: {
    id: 'a3_14',
    title: '十年的影子',
    art: 'ev_aelnar',
    loc: '塞拉外围 · 联盟高地',
    text: [
      '从高地望去，塞拉的墙垒已经修补过许多次。卡拉桑杜尔与凯德仍握着王朝的镇压力量，莉希尔的旗则吸引越来越多疲惫的居民。你听见人们说只要她赢下一切，生活就会重新开始，却很少有人再问胜者应当怎样回答居民的要求。',
      '归潮号能把一批人带离炮火，林地通路能保护一些村庄，这些成果都真实存在。眼前聚集的军队却准备决定整个国家。',
      { if: 'is.god', text: '你拥有神的力量，现在就能走向那些仍命令别人相杀的人，把战争彻底了结。' }
    ],
    choices: [
      {
        text: '先转移即将陷入战区的居民',
        effects: [
          'world refuge +1'
        ],
        result: '你们沿高地背面带居民离开，避开下一轮炮火。留下来的军队仍准备向塞拉推进。',
        goto: 'a3_15'
      },
      {
        text: '要求联盟公开攻城后的居民权利',
        effects: [
          'world rights +1',
          'rep hero +1'
        ],
        result: '联络人把要求带到莉希尔面前，愿意支持她的人也开始讨论胜利以后的安排。城墙上的军旗仍在风中。',
        goto: 'a3_15'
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
          'flag gd_from_a3'
        ],
        result: '你让疲惫的船员留在安全的泊位，自己越过漫长战线来到塞拉。宫门前的卫兵先举起弩，随后才看清走来的是谁。',
        goto: 'gd_01'
      }
    ]
  },
  a3_15: {
    id: 'a3_15',
    title: '伊里安的院墙',
    art: 'ev_aelnar',
    loc: '塞拉外围 · 秘密关押院',
    text: [
      '你们找到伊里安管理的关押院，里面的人被分开关在不同房间，不知道外面是否还有家属寻找。情报官靠这种隔绝逼他们指认别人，院墙上却挂着维持秩序的告示，把每次求救都称为扰乱。',
      '你找到靠近排水沟的缺口，与船员合力顶住松动的石门。里面传来锁链声，守卫控制着内院唯一的通道。伊里安正在收拾能带走的文件，准备再次换一个地址继续做同样的事。'
    ],
    combat: {
      title: '伊里安的院墙',
      intro: '你们找到伊里安管理的关押院，里面的人被分开关在不同房间，不知道外面是否还有家属寻找。情报官靠这种隔绝逼他们指认别人，院墙上却挂着维持秩序的告示，把每次求救都称为扰乱。',
      enemies: [
        {
          id: 'secret_police',
          n: 1
        },
        {
          id: 'merc_captain',
          n: 1
        },
        {
          id: 'court_mage',
          n: 1
        }
      ],
      fleeable: true,
      specials: [
        {
          id: 'a3_15_terrain',
          name: '推倒内院屏风，打通囚室视线',
          desc: '利用眼前地形打乱敌人。成功造成全体2d6钝击伤害，失败时行动者受1d4伤害。',
          check: {
            skill: 'athletics',
            dc: 16,
            mods: [
              {
                if: 'party.gurzan',
                n: 2,
                why: '古尔赞协助稳住船具与立足处'
              }
            ]
          },
          success: {
            text: '屏风与隔板倒下，囚犯第一次看见彼此，也看见已经打开的出口。守卫失去了逐室威胁人的位置。',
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
          'flag won_a3_15',
          'xp 100'
        ],
        goto: 'a3_16'
      },
      lose: {
        effects: [
          'hp 1',
          'flag lost_a3_15',
          'world war +1'
        ],
        goto: 'a3_16'
      },
      fled: {
        effects: [
          'hp 1',
          'flag lost_a3_15',
          'world war +1'
        ],
        goto: 'a3_16'
      }
    }
  },
  a3_16: {
    id: 'a3_16',
    title: '凯德的旗还在',
    art: 'ev_aelnar',
    loc: '塞拉外围 · 王朝阵地',
    text: [
      {
        if: 'flag.lost_a3_15',
        text: '伊里安带着少量随员逃走，你们仍然打开囚室，把活着的人带出院墙。未能抓住他会让今后的追捕更困难，救出来的人却确实自由了。'
      },
      '凯德亲自来到退后的阵地，老兵在他面前重新合起盾。他指出莉希尔阵中也有人准备趁胜掠夺，问你凭什么相信击倒旧王朝就能让所有人更好。随后他命令军队将仍在炮火范围内的聚落清空，以免成为敌人的遮蔽。',
      '你的回答不能只证明另一方高尚，因为你已经见过他们也会征用与强迫。你只能把眼前的居民、道路和军令放到他面前，要求他为自己已经握着的武力负责。',
      {
        if: 'party.talren',
        speaker: '塔尔伦',
        text: '我愿意给你带路，是因为你真把人带了出来。下一次的事，下一次再问。'
      }
    ],
    choices: [
      {
        text: '当着老兵说明撤离需要的真实条件',
        check: {
          skill: 'intimidation',
          dc: 17,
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
          text: '你让凯德看见尚未出村的伤员，逼他延后清场并开放一段路。老兵按新命令收起箭，居民得以离开。',
          effects: [
            'flag a3_kayd_checked',
            'world refuge +1',
            'rep blade -1'
          ],
          goto: 'a3_17'
        },
        fail: {
          text: '凯德不肯停下，你便亲自走到撤离队伍前，护着居民离开射界。你受了伤，却没有把他们交回命令里。',
          effects: [
            'hp -4',
            'world refuge +1'
          ],
          goto: 'a3_17'
        }
      }
    ]
  },
  a3_17: {
    id: 'a3_17',
    title: '英雄需要听见的话',
    art: 'ev_diverse_court',
    loc: '塞拉外围 · 莉希尔营帐',
    text: [
      '莉希尔在营帐里看过囚犯的伤和村民的撤离报告，疲惫让她说话比早年更慢。她感谢你保住这些人，也说必须让军队听从一处命令，否则战争还会继续。帐外的支持者已经开始把每一次质疑当作对英雄的不忠。',
      '你知道她确实做过值得信任的事，也知道所有权力集中到一个人手中会让什么消失。她问你愿不愿意替新政府管理一处港口，听到你的条件后仍等待完整回答。'
    ],
    choices: [
      {
        text: '要求港口居民能公开质疑管理者',
        effects: [
          'world rights +1',
          'rep hero +1'
        ],
        result: '莉希尔答应把居民的申诉位置写进安排，营帐外的人听见英雄也会接受条件。你保住了一点胜利以后的空间。',
        goto: 'a3_18'
      },
      {
        text: '要求先将军需与平民口粮分开',
        effects: [
          'world refuge +1',
          'rep spear +1'
        ],
        result: '军需官被要求留下独立的平民粮仓，归潮号获准运送补给。居民至少不会在攻城开始后立刻被挤出分配。',
        goto: 'a3_18'
      },
      {
        text: '将战区的伤员完整送出炮火范围',
        effects: [
          'flag a3_god_refuge',
          'world refuge +3'
        ],
        result: '营外的担架已经排到炮火能及的地方，军医说搬不完。你走出帐篷，所有担架便稳稳出现在河湾的干燥屋舍里。莉希尔亲眼看见军医带回的空担架，立即安排运药，伤员从此远离战线。',
        goto: 'a3_18',
        if: 'is.god',
        tag: '神'
      }
    ]
  },
  a3_18: {
    id: 'a3_18',
    title: '最后一程河水',
    art: 'ev_aelnar',
    loc: '塞拉河 · 联盟集结地',
    text: [
      '归潮号驶过熟悉的河弯，早年的工地已经变成层层加固的堡垒。你们救过的人有些在船上，有些在聚落，有些因你作过的决定不愿再同行。船长不再问这场战争何时结束，只问下一次靠岸准备带谁回来。',
      '莉希尔的联盟正在集结，卡拉桑杜尔与凯德还守着王都。你知道终局会在塞拉发生，也知道结局不能只由站在城头的人叙述。你们把药物、工具和船缆重新收好，准备进入最后的战场。',
      {
        if: 'flag.a3_god_refuge',
        text: '战区的伤员已被你完整移到河湾，传来的求援只为补药与修床。没有一副担架还留在炮口前。'
      }
    ],
    first: [
      'level 8',
      'gold +70',
      'item +healing_potion 2'
    ],
    date: '1573年冬',
    choices: [
      {
        text: '带上愿意参与救护的居民驶向王都',
        effects: [
          'world refuge +1'
        ],
        result: '居民各自说明能做的事，归潮号装上救护物资。你们带着明确分工驶进塞拉河口。',
        goto: 'f_01'
      },
      {
        text: '带上各处居民提出的战后要求',
        effects: [
          'world rights +1'
        ],
        result: '你把要求交给当事人自己携带，他们会在胜者接管时亲口提出。归潮号载着这些人来到城外。',
        goto: 'f_01'
      }
    ]
  }
};
