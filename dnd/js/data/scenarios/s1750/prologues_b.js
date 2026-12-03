// s1750 / prologues_b.js: scene data.
export const SCENES = {
  p_tea_01: {
    id: 'p_tea_01',
    title: '看得见的港口',
    loc: '罗祆湾 · 长归号',
    date: '1750年8月12日',
    text: [
      '长归号已经看得见巨港城的岸线。你在这艘烟州商船上做事，舱里装着茶砖、瓷器和船员替亲友带的信。船长闻澜正等本地引水艇靠近，前桅的水手却突然高喊，让所有人抓紧身边能抓的东西。',
      '船腹撞上沙洲，甲板往一侧倾斜。散开的箱子堵住舱口，一名新上船的少年摔在梯子旁，没能自己站起来。闻澜把舵交给副手，指着最先滑动的货堆，让你带人清出一条路。'
    ],
    choices: [
      {
        text: '先扶起梯旁的少年，再移开挡路货箱',
        goto: 'p_tea_02',
        effects: [
          'world lives +1',
          'rep seafarers +1'
        ],
        result: '少年被扶到护栏旁，其他船员终于能从舱口出来。你们合力把箱子顶回稳的位置。'
      },
      {
        text: '先用缆绳固定货堆，阻止更多箱子滑落',
        goto: 'p_tea_02',
        effects: [
          'world trade +1',
          'flag p_tea_lashed'
        ],
        result: '货堆被固定住，后面的船员得以安全经过。少年也被同伴扶到甲板上，不再担心箱子压下来。'
      }
    ],
    chapter: '序章 · 烟州海商船员',
    first: [
      'quest q_main start',
      'codex tea_route',
      'codex global_trade'
    ]
  },
  p_tea_02: {
    id: 'p_tea_02',
    title: '船长还在',
    loc: '罗祆湾 · 长归号',
    date: '1750年8月12日',
    text: [
      '闻澜把一根短绳系在腰间，准备下去查看船腹。她是长归号的船长，船上许多人既领工钱，也把自己的积蓄投在货里。弃船不是她一句话就能替所有人决定的事，可船若沉了，谁的打算都做不成。',
      '舱底已经进水，水手提着桶来回走，潮水还在推着船身往沙洲里压。闻澜让你先检查侧面的板缝，看看能不能临时撑住。岸边有救援艇驶来，还来得及给它们留出靠船的位置。',
      {
        speaker: '闻澜',
        text: '修不回去的东西可以丢，别为了舍不得一只箱子，把接人的路堵死。'
      }
    ],
    choices: [
      {
        text: '检查板缝，用木楔暂时撑住进水处',
        check: {
          skill: 'investigation',
          dc: 11,
          party: true,
          mods: [
            {
              if: 'flag.p_tea_lashed',
              n: 2,
              why: '货堆没有继续滑动'
            }
          ],
          alt: [
            'survival'
          ]
        },
        ok: {
          text: '木楔顶住了裂开的板缝，进水慢下来。水手能腾出手接应救援艇，不必全守在舱底。',
          goto: 'p_tea_03',
          effects: [
            'world trade +1',
            'approval wenlan +1'
          ]
        },
        fail: {
          text: '木楔很快被水压顶开。你们改用帆布与木板覆盖，虽然费力，仍撑出了接人的时间。',
          goto: 'p_tea_03',
          effects: [
            {
              if: 'hp > 2',
              then: [
                'hp -2'
              ],
              else: [
                'hp 1'
              ]
            }
          ]
        }
      },
      {
        text: '组织水手轮流排水，先把伤者送到甲板',
        goto: 'p_tea_03',
        effects: [
          'world lives +1'
        ],
        result: '水手按顺序接过水桶，伤者被抬到能接近小艇的一侧。闻澜看清安排，继续检查另一边的舱壁。'
      }
    ],
    first: [
      'companion +wenlan',
      'quest q_wenlan start',
      'codex wenlan'
    ]
  },
  p_tea_03: {
    id: 'p_tea_03',
    title: '来船不都救人',
    loc: '罗祆湾 · 长归号',
    date: '1750年8月12日',
    text: [
      '靠近的小船有好几条，一条载着公司船医，另一条坐着熟悉沙洲的引水师。还有一条故意停在没人看守的低舷旁，船上的人抛出绳钩，直接去拉已经松开的瓷器箱。',
      '闻澜喊他们停手，对方却说搁浅的货已经没人能保住，不如让会做生意的人带走。普通船员还在排水，根本抽不出手。你看见断帆桁斜挂在护栏上，稍加转动就能挡住他们攀爬的位置。'
    ],
    choices: [
      {
        text: '赶走抢货者，守住船员的劳动所得',
        combat: {
          title: '斜甲板上的争夺',
          intro: '抢货者爬过倾斜的护栏，想趁船员忙于排水拖走一箱瓷器。',
          enemies: [
            {
              id: 's1750_dock_thug'
            },
            {
              id: 's1750_dock_thug'
            }
          ],
          specials: [
            {
              id: 'yard',
              name: '转动断帆桁挡住登船口',
              desc: '把松开的帆桁转向登船者，成功造成1d6钝击伤害。',
              check: {
                skill: 'athletics',
                dc: 10
              },
              success: {
                text: '帆桁横扫过船舷，抢货者被迫退到一起，水手把登船绳割断了。',
                dmgAll: '1d6',
                type: 'bludgeoning'
              },
              fail: {
                text: '你没能及时松开装置，只得先退回掩护后。'
              }
            }
          ],
          fleeable: true,
          win: {
            goto: 'p_tea_04',
            effects: [
              'flag p_tea_deck_held',
              'xp 100',
              'unflag p_tea_warned',
              'unflag p_tea_cargo_lost'
            ]
          },
          lose: {
            goto: 'p_tea_04',
            effects: [
              'hp 1',
              'world trade -1',
              'flag p_tea_cargo_lost',
              'unflag p_tea_warned',
              'unflag p_tea_deck_held'
            ]
          },
          fled: {
            goto: 'p_tea_04',
            effects: [
              'world trade -1',
              'flag p_tea_cargo_lost',
              'unflag p_tea_warned',
              'unflag p_tea_deck_held'
            ]
          },
          reward: [
            'gold +12'
          ]
        }
      },
      {
        text: '说明还有救援与船主在场，逼他们退开',
        check: {
          skill: 'intimidation',
          dc: 12,
          party: true,
          alt: [
            'persuasion'
          ]
        },
        ok: {
          text: '旁边的救援艇一起靠近，抢货者发现没人接受他们的说法，收回绳钩离开。',
          goto: 'p_tea_04',
          effects: [
            'rep seafarers +1',
            'flag p_tea_warned',
            'unflag p_tea_deck_held',
            'unflag p_tea_cargo_lost'
          ]
        },
        fail: {
          text: '抢货者仍拖走了一只箱子，赶来的引水艇挡住后续的人。你们保住了舱口，代价是一部分货物。',
          goto: 'p_tea_04',
          effects: [
            'world trade -1',
            'flag p_tea_cargo_lost',
            'unflag p_tea_deck_held',
            'unflag p_tea_warned'
          ]
        }
      }
    ]
  },
  p_tea_04: {
    id: 'p_tea_04',
    title: '船离开沙洲',
    loc: '罗祆湾 · 长归号',
    date: '1750年8月12日',
    text: [
      {
        if: 'flag.p_tea_deck_held',
        text: '抢货者被你赶回小船，水手收起断帆桁，重新把瓷器箱固定在船骨旁。闻澜见舱口已经守住，才让大家腾手接拖索。'
      },
      {
        if: 'flag.p_tea_warned',
        text: '救援艇仍守在低舷旁，刚才被你们当众劝退的抢货者已经划远。船员把收回的绳钩扔到一边，准备接拖索。'
      },
      {
        if: 'flag.p_tea_cargo_lost',
        text: '抢货者拖着瓷器箱逃向外海，引水艇挡住其余人，你们才得以回到舱口。闻澜叫水手先照看伤者，已经丢掉的货不能让救船再耽搁下去。'
      },
      '岸上拖船终于到达，阿蒂拉在小艇上指挥人们把拖索绕过坚固的船骨。船医塞莉娜已经接走伤员，留在船上的水手必须在拖动时松开压住船腹的旧索。若顺序不对，断桅会再次砸到甲板上。',
      '闻澜站到你旁边，准备和你一起操作绞盘。你们可以按引水师的号令慢慢动，也可以先拆开最危险的连接点，让拖船少承受一些重量。没有人把这项工作当成漂亮的表演，所有目光都盯着拖索。'
    ],
    choices: [
      {
        text: '拆开危险连接点，带船员配合拖船',
        check: {
          skill: 'sleight',
          dc: 12,
          party: true,
          alt: [
            'athletics'
          ]
        },
        ok: {
          text: '连接点被拆开，断桅落向空着的一侧。拖船把长归号一点点拉离沙洲，甲板终于恢复平稳。',
          goto: 'p_tea_05',
          effects: [
            'world trade +1',
            'flag p_tea_hull_saved'
          ]
        },
        fail: {
          text: '连接处没有及时松开，你和闻澜赶紧让开，失去一段帆索才保住船身。长归号仍被拖出了浅滩。',
          goto: 'p_tea_05',
          effects: [
            {
              if: 'hp > 3',
              then: [
                'hp -3'
              ],
              else: [
                'hp 1'
              ]
            },
            'world trade -1'
          ]
        }
      },
      {
        text: '托起长归号，把船和所有人送进港内',
        goto: 'p_tea_05',
        tag: '神',
        if: 'is.god',
        effects: [
          'flag p_tea_god_rescue',
          'world lives +3',
          'world trade +2'
        ],
        result: '拖船的缆绳已经绷紧，断桅仍压着伤船，领艇者不敢再加力。你把手搭在绞盘上，整艘长归号离开沙洲，连带救援小艇一起停进安全水道。闻澜扶住船舵，确认每一处进水都停了，才向岸上挥手。船、人和剩下的货全保住了，没人需要为这次脱险放弃自己的自由。'
      },
      {
        text: '按引水师的顺序操作，稳稳配合拖船',
        goto: 'p_tea_05',
        effects: [
          'rep seafarers +1'
        ],
        result: '你与闻澜依次松索，听到引水师的号令才转绞盘。工作慢一些，船终于平安离开沙洲。'
      }
    ]
  },
  p_tea_05: {
    id: 'p_tea_05',
    title: '岸上的一夜',
    loc: '巨港城 · 南码头',
    date: '1750年8月13日',
    text: [
      '长归号系在南码头，湿透的水手在船旁铺开衣服。公司船医在岸上借到一间房，给所有伤者看病，没有先问他们是哪面旗上的人。闻澜把能动的船员分成几班，免得大家刚脱险就累倒。',
      {
        if: 'flag.p_tea_god_rescue',
        text: '你把船送进港口的经过已经传开。船体完好，工人只需收拾先前损坏的帆具，闻澜说这次终于可以先让人睡一觉。'
      },
      {
        if: '!flag.p_tea_god_rescue',
        text: '船腹还要补板，断桅得重新制作。闻澜把需要更换的部件指给修船工，宁愿多等几日，也不让大家坐着漏水的船继续出海。'
      },
      {
        speaker: '闻澜',
        text: '岸上有热饭。吃完去睡，值夜的人已经安排好了。'
      }
    ],
    choices: [
      {
        text: '照船长的安排休息，恢复力气',
        goto: 'p_tea_06',
        effects: [
          'rest long'
        ],
        result: '你把湿衣换下，吃完热饭睡了一整夜。再上甲板时，大家已经能平静地谈下一步。'
      },
      {
        text: '帮修船工归整能用的船具',
        goto: 'p_tea_06',
        effects: [
          'gold +8',
          'rep dockworkers +1'
        ],
        result: '你们把还能用的船具单独存好，少买了一批新零件。修船工付给你一份工钱，也愿意继续合作。'
      }
    ],
    shop: {
      name: '码头水手摊',
      blurb: '售卖补给与简单的护身装备。',
      stock: [
        'bandage',
        'healing_potion',
        'dagger',
        'leather'
      ],
      buyback: 0.5
    }
  },
  p_tea_06: {
    id: 'p_tea_06',
    title: '一箱茶的去处',
    loc: '巨港城 · 码头集市',
    date: '1750年8月15日',
    text: [
      '你陪闻澜把仍然干燥的茶货送到集市，准备换取修船材料。一个公司买手愿意整批收购，条件是下一航也优先卖给公司。几家本地小店出价稍低，却愿意各付一部分木料、药品和现金。',
      '水手们等着领到这一航的报酬，谁也不愿把自己的全部收入压在遥远的下一年。闻澜请你帮忙谈价，也让你听清每一种安排会把船带到什么关系里。选公司能较快拿到钱，分售则留下多处联系。',
      {
        speaker: '闻澜',
        text: '哪种都能做，但你说清楚。别让大家到了下个港口才知道，自己已经答应了什么。'
      }
    ],
    choices: [
      {
        text: '把茶整批卖给公司，换及时的修船款',
        goto: 'p_tea_07',
        effects: [
          'gold +15',
          'rep company +1',
          'flag company_service'
        ],
        result: '修船款当场付清，买手也把下一航优先商谈的条件写明。船员拿到薪水，闻澜保留拒绝不合适价格的权利。'
      },
      {
        text: '把茶分给几家小店，换取多处货源',
        goto: 'p_tea_07',
        effects: [
          'gold +8',
          'rep foreign +1',
          'rep dockworkers +1'
        ],
        result: '几家小店分别交来木料、药品与钱。交易花的时间更多，长归号也有了不同的补给联系人。'
      },
      {
        text: '替船员争取先付薪水，再安排余货',
        check: {
          skill: 'persuasion',
          dc: 12,
          party: true,
          mods: [
            {
              if: "bg == 'merchant'",
              n: 2,
              why: '熟悉货款交割'
            }
          ]
        },
        ok: {
          text: '买家同意先付船员薪水，余款随木料交付。大家不必为家人的生活押上整趟修船期。',
          goto: 'p_tea_07',
          effects: [
            'gold +10',
            'rep seafarers +2'
          ]
        },
        fail: {
          text: '买家只接受原来的付款顺序。闻澜先从自己的份额中垫付一部分，仍让最着急的人拿到了钱。',
          goto: 'p_tea_07',
          effects: [
            'gold +4',
            'approval wenlan +1'
          ]
        }
      }
    ]
  },
  p_tea_07: {
    id: 'p_tea_07',
    title: '信要有人带',
    loc: '巨港城 · 引水院外',
    date: '1750年8月17日',
    text: [
      '一艘准备回烟州的船正在补水。闻澜把家书交给它的船员，又从对方手里接到亲属苏瑞的短笺。信里只有生意、天气和家人的近况，没有人知道一年后的东洲会发生什么。',
      '你们要把几箱回程货送过浅港，临时雇来的小艇却找不到正确的潮道。阿蒂拉正在旁边安排引水，你可以请他合作，也可以根据自己带来的潮道图判断这段水位，亲自把货送过去。'
    ],
    choices: [
      {
        text: '核对潮道图，带小艇沿安全水线前进',
        check: {
          skill: 'survival',
          dc: 11,
          party: true,
          mods: [
            {
              if: 'item.tide_chart > 0',
              n: 2,
              why: '有近期使用的潮道图'
            }
          ],
          alt: [
            'nature'
          ]
        },
        ok: {
          text: '小艇顺着仍有足够水深的航道靠到回程船旁。家书和货物都及时交到熟悉的船员手里。',
          goto: 'p_tea_08',
          effects: [
            'rep seafarers +1',
            'flag pilots_contact'
          ]
        },
        fail: {
          text: '你低估了退潮的速度，小艇一度搁住。阿蒂拉赶来帮你换了一条水道，货物仍赶上了船。',
          goto: 'p_tea_08',
          effects: [
            'gold -5',
            'flag pilots_contact'
          ]
        }
      },
      {
        text: '请阿蒂拉带路，并答应下次帮他运工具',
        goto: 'p_tea_08',
        effects: [
          'rep dockworkers +1',
          'flag pilots_contact'
        ],
        result: '阿蒂拉带你们绕过浅沙，回程船如期收到货。你也答应下一趟替引水院捎来急用的工具。'
      }
    ],
    first: [
      'codex yanshen',
      'codex atila'
    ]
  },
  p_tea_08: {
    id: 'p_tea_08',
    title: '还会出航',
    loc: '巨港城 · 长归号',
    date: '1750年8月19日',
    text: [
      '修船工把新的帆具搬到码头，长归号重新有了能远航的样子。闻澜没有急着离港，她接受了几次近海运输，既补足这一航的损失，也让刚受伤的船员有时间恢复。',
      '公司愿意提供部分药品和护航，本地引水院愿意合作，集市上的小店也开始向你们询问下一批货。你可以把巨港城当作一处暂时落脚的地方，也可以让这条航线成为彼此能长期依赖的关系。闻澜请每个人说出自己的打算。',
      {
        speaker: '闻澜',
        text: '船会再走。你若愿意留下，就把要带去哪里的人和东西说清楚，我们一起安排。'
      }
    ],
    choices: [
      {
        text: '继续随船工作，把独立航线经营下去',
        goto: 'a1_01',
        effects: [
          'rep seafarers +1',
          'world trade +1'
        ],
        result: '你答应继续合作，闻澜把你的职责和分成当着船员说清。长归号将从近海短航开始恢复。'
      },
      {
        text: '暂留港口联络货源，让船与岸上互相支援',
        goto: 'a1_01',
        effects: [
          'rep dockworkers +1',
          'world liberty +1'
        ],
        result: '你留下处理岸上的货源与联络，船员把熟悉的联系人介绍给你。下一次靠港时，大家知道能去哪里找你。'
      }
    ],
    first: [
      'level 2',
      'quest q_main stage 2',
      'codex sramaya'
    ]
  }
};
