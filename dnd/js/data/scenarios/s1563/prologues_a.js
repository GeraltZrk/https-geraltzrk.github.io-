// s1563 / prologues_a.js: scene data.
export const SCENES = {
  p_craft_01: {
    id: 'p_craft_01',
    title: '未冷的玻璃',
    art: 'ev_aelnar',
    loc: '塞拉 · 河岸玻璃坊',
    text: [
      '塞拉的玻璃坊正在为王宫赶制窗片。你把刚吹成的玻璃交到退火炉旁，学徒却抱着烫伤的手缩到门外。征用官带来的新订单压在旧订单上，师傅若停炉，整间作坊都要赔偿。',
      '同在坊里做事的月精灵瓦丽拉拆开药布，请你替她挡住征用官。她的祖母从维奈尔迁来时，带的也是这套吹管。现在官员说，为了精灵共同的家园，每家都应该再忍一忍。'
    ],
    first: [
      'flag craft_varila_aid',
      'quest q_main start',
      'quest q_prepare start',
      'codex aelnar',
      'codex venail',
      'codex sella'
    ],
    date: '1563年秋',
    chapter: '序章 · 回迁工坊',
    choices: [
      {
        text: '替学徒停下这口炉子',
        effects: [
          'world rights +1',
          'rep commons +1'
        ],
        result: '你把正在装料的铁铲抽走，炉旁的人终于腾出位置包扎。征用官把赔偿落到你名下。',
        goto: 'p_craft_02'
      },
      {
        text: '接过学徒的工位，先让他离开',
        effects: [
          'hp -2',
          'rep crown +1'
        ],
        result: '你接住热得发颤的吹管，瓦丽拉带着学徒离开。订单还在，伤员至少不用留下。',
        goto: 'p_craft_02'
      }
    ]
  },
  p_craft_02: {
    id: 'p_craft_02',
    title: '窗上的旧家',
    art: 'ev_aelnar',
    loc: '塞拉 · 宫廷工地',
    text: [
      '王宫工地摆着一幅尚未镶完的窗画，船队从维奈尔岛驶向新岸，画中没有岸上原来的人。负责验货的官员要求你把一块带裂纹的玻璃装进高窗，仪式前必须把脚手架撤走。',
      '瓦丽拉从裂口看见里面夹着的灰线，提醒你它受热以后会沿整面窗扩开。工地另一头有人正拆去旧屋的横梁，一名人类木匠站在屋址旁，问谁答应过替他另找住处。'
    ],
    choices: [
      {
        text: '检查窗框的受力，阻止伤人事故',
        check: {
          skill: 'investigation',
          dc: 11,
          party: true,
          mods: [
            {
              if: 'flag.craft_varila_aid',
              n: 2,
              why: '瓦丽拉辨认窗片与框架受力'
            }
          ]
        },
        ok: {
          text: '你找出被切薄的承重点，工头只好留下脚手架补强。木匠也得到一天搬走工具。',
          effects: [
            'flag craft_window',
            'world refuge +1'
          ],
          goto: 'p_craft_03'
        },
        fail: {
          text: '窗框滑落时你伸手挡了一下，掌心被割开。你用这道伤口迫使工头停了吊装。',
          effects: [
            'hp -2'
          ],
          goto: 'p_craft_03'
        }
      }
    ]
  },
  p_craft_03: {
    id: 'p_craft_03',
    title: '石阶上的人',
    art: 'ev_aelnar',
    loc: '塞拉 · 王宫外阶',
    text: [
      '阿尔达里安的车队驶过工地，围观者朝建立埃纳尔的老统治者举手。护卫把等候申诉的木匠挡在石阶下面，你夹着交货板，站得比大多数人都近。你还听见老人的声音，却看不清车帘后的脸。',
      '有人请他承诺给迁来的家庭一块真正属于自己的土地。车队没有停，随员接过请愿，说宫廷会安排。木匠抓住你的衣袖，请你别把他的名字念成一个空房子的名字。'
    ],
    choices: [
      {
        text: '替木匠递上原住户的申诉',
        effects: [
          'rep commons +1',
          'flag craft_petition'
        ],
        result: '随员接过申诉时，你指给他看仍带屋钉的木匠双手。这户人家的事终于有了具体面孔。',
        goto: 'p_craft_04'
      },
      {
        text: '替全坊争取延长交货期限',
        effects: [
          'rep crown +1',
          'gold +10'
        ],
        result: '宫廷答应宽限，工人今晚可以离炉吃饭。木匠的申诉仍要在石阶下面等待。',
        goto: 'p_craft_04'
      }
    ]
  },
  p_craft_04: {
    id: 'p_craft_04',
    title: '炉边争执',
    art: 'ev_aelnar',
    loc: '塞拉 · 玻璃坊后院',
    text: [
      '夜里，玻璃工埃尔萨纳斯来到后院，和工人们谈论贵族占去的土地。他不带护卫，先问伤了手的学徒明天吃什么，随后提出让每一间作坊派人共同议事。',
      '有人赞同，有人担心作坊被封。一个替人搬玻璃的遗迹精灵问自己能否参加，院子里几个人却要他先出去。埃尔萨纳斯还在回答另一边的问题，你必须决定是否让这次会议从驱赶一个人开始。'
    ],
    choices: [
      {
        text: '给搬运工搬一把椅子',
        effects: [
          'world rights +1',
          'rep commons +1'
        ],
        result: '你把椅子放进圈里，搬运工说出了他的工钱。其他人不得不先讨论眼前这个劳动者。',
        goto: 'p_craft_05'
      },
      {
        text: '先让会议讨论伤工的抚恤',
        effects: [
          'world refuge +1'
        ],
        result: '你把药布和学徒的工具摆出来，争论转向能拿出多少粮食。搬运工仍靠着门听。',
        goto: 'p_craft_05'
      }
    ]
  },
  p_craft_05: {
    id: 'p_craft_05',
    title: '翻倒的货车',
    art: 'ev_aelnar',
    loc: '塞拉 · 河港坡道',
    text: [
      '送窗片的货车在坡道上翻了，碎玻璃堵住通往码头的路。负责押运的人认定搬运工偷走了封条，一个打手抓着他的肩膀，把他推向车底散落的碎片，其余押运的人站在一旁看着。归潮号的船钟在下方催开船，货物晚到也会罚你。',
      '瓦丽拉冲过去拽住车辕，没能拉开那个打手。她喊你先救人，封条和赔偿都可以稍后再说。坡道两旁有弃置的木架，能挡住追过来的人，却也会堵住来往的车辆。'
    ],
    combat: {
      title: '翻倒的货车',
      intro: '送窗片的货车在坡道上翻了，碎玻璃堵住通往码头的路。负责押运的人认定搬运工偷走了封条，一个打手抓着他的肩膀，把他推向车底散落的碎片，其余押运的人站在一旁看着。归潮号的船钟在下方催开船，货物晚到也会罚你。',
      enemies: [{ id: 's1563_hired_thug', n: 1 }],
      fleeable: true,
      specials: [
        {
          id: 'p_craft_05_terrain',
          name: '推倒空木架隔开打手',
          desc: '利用眼前地形打乱敌人。成功造成全体2d6钝击伤害，失败时行动者受1d4伤害。',
          check: {
            skill: 'athletics',
            dc: 11,
            mods: [
              {
                if: 'flag.craft_varila_aid',
                n: 2,
                why: '瓦丽拉扶稳车辕让你腾手推架'
              }
            ]
          },
          success: {
            text: '木架横倒在坡上，把挥棍的人撞离了搬运工。',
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
          'flag won_p_craft_05',
          'xp 100'
        ],
        goto: 'p_craft_06'
      },
      lose: {
        effects: [
          'hp 1',
          'flag lost_p_craft_05',
          'world war +1'
        ],
        goto: 'p_craft_06'
      },
      fled: {
        effects: [
          'hp 1',
          'flag lost_p_craft_05',
          'world war +1'
        ],
        goto: 'p_craft_06'
      }
    }
  },
  p_craft_06: {
    id: 'p_craft_06',
    title: '归潮号的钟',
    art: 'ev_treasure_fleet_ship',
    loc: '塞拉 · 归潮号',
    text: [
      {
        if: 'flag.lost_p_craft_05',
        text: '你没守住货车，还是借着滚落的箱板把搬运工拖到船边。窗片的赔偿落在作坊身上。'
      },
      '归潮号是一艘沿海运货的旧船，甲板上挤着等候离港的人。船长把剩下的玻璃搬进舱里，请你替破裂的钟座垫一块木片。钟一摇，绳子就在你的掌心拉出一道凹痕。',
      '那名获救的搬运工坐在舱口处理伤口，瓦丽拉把自己留下的干净布递给他。船上有人要将没付船费的人赶下去，船长却看向你，让你说明他们究竟为什么要搭这班船。'
    ],
    first: [
      'codex returntide'
    ],
    choices: [
      {
        text: '说明伤员遭遇，请船长留下他们',
        check: {
          skill: 'persuasion',
          dc: 11,
          party: true,
          mods: [
            {
              if: 'flag.craft_varila_aid',
              n: 1,
              why: '瓦丽拉为伤员作证'
            }
          ]
        },
        ok: {
          text: '船长让伤员坐到避风处，船员重新拉紧跳板绳索。你替他们争到了安全的一程。',
          effects: [
            'flag craft_passengers',
            'world refuge +1'
          ],
          goto: 'p_craft_07'
        },
        fail: {
          text: '船长仍然要船费，你拿出自己的钱补足。伤员留下了，你的口袋也轻了。',
          effects: [
            'gold -10',
            'world refuge +1'
          ],
          goto: 'p_craft_07'
        }
      },
      {
        text: '托住倾斜的钟座和满船伤员',
        effects: [
          'flag p_craft_god',
          'world refuge +2'
        ],
        result: '断裂的钟座正向舱口砸下，你伸手托住它，旧木重新合拢。船长扶着栏杆抬头，随后让所有伤员上船，不再询问船费。',
        goto: 'p_craft_07',
        if: 'is.god',
        tag: '神'
      }
    ]
  },
  p_craft_07: {
    id: 'p_craft_07',
    title: '岸边的补偿',
    art: 'ev_aelnar',
    loc: '塞拉河口 · 旧屋遗址',
    text: [
      '临走前，木匠带你看他被拆掉的旧屋。他取回了门框，却没有得到答应过的住处。河岸上，一位奎内赫妇人正把幼苗栽进被车轮压坏的土地，她说取走了什么就该还些什么。',
      '这句话听起来和工地上讲的偿付很近，妇人却指着林子解释：血林的土地会记住违背的誓言，倒霉并不总是偶然。你望见她手背用红色树汁画出的纹路，知道这片林地有自己的规矩。',
      {
        if: 'flag.p_craft_god',
        text: '归潮号的钟座已经重新合拢。你下船时，获救者还坐在稳固的钟座旁替后来的人整理绷带，没有人再被索要那笔船费。'
      }
    ],
    choices: [
      {
        text: '出钱替木匠修一间临时住所',
        effects: [
          'gold -10',
          'world refuge +1'
        ],
        result: '旧门框被重新立起来，木匠有了可以存放工具的地方。你答应的帮助在离开前做成了。',
        goto: 'p_craft_08',
        req: 'gold >= 10',
        reqText: '需要 10 金冠'
      },
      {
        text: '帮妇人把车道上的幼苗移到安全处',
        effects: [
          'world groves +1',
          'flag craft_seedlings'
        ],
        result: '幼苗被移到不会再压过车轮的坡面。妇人告诉你，林中的向导会认得你今天做过的事。',
        goto: 'p_craft_08'
      }
    ]
  },
  p_craft_08: {
    id: 'p_craft_08',
    title: '回城的货单',
    art: 'ev_treasure_fleet_ship',
    loc: '塞拉 · 河岸泊位',
    text: [
      '冬季第一批红色树汁沿河岸树干流下时，你又搭归潮号回到了塞拉。作坊愿意继续给你活计，港口也缺能随船照看伤员和货物的人。瓦丽拉将一块磨圆的废玻璃塞进你的工具袋，让你记得回来领最后一笔工钱。',
      '王宫还亮着灯，街上已经有人争论谁在替陛下发号施令。船长请你来年帮忙往返海岛，报酬不多，却能让你亲眼看见货舱里装着的到底是什么。你在钟声里答应下来。'
    ],
    first: [
      'level 2'
    ],
    date: '1563年冬',
    choices: [
      {
        text: '留在归潮号，接下来一年的航程',
        effects: [
          'flag origin_craft',
          'rep commons +1'
        ],
        result: '你把工具放进船舱，船长腾出一处干燥的位置。你仍会回作坊，只是从此也得照看这条船上的人。',
        goto: 'a1_01'
      },
      {
        text: '保留作坊的工作，兼任随船护卫',
        effects: [
          'flag origin_craft',
          'rep crown +1'
        ],
        result: '你把两边的工作说明白，船长答应按航次雇你。下一次靠岸时，塞拉已经变了。',
        goto: 'a1_01'
      }
    ]
  },
  p_chain_01: {
    id: 'p_chain_01',
    title: '潮水之外',
    art: 'ev_aelnar',
    loc: '艾利安德 · 种植园码头',
    text: [
      '艾利安德的种植园码头上，你正把湿透的麻袋搬上船。庄园管事莫雷尔拿着新货单，宣布有一批人要随货转往另一处庄园，名单中的父亲把孩子抱得更紧，装卸的队伍停在雨里。',
      '兽人船员古尔赞站在跳板上，他的妹妹就在转卖的人群里。他不能靠近管事，只能请你看清船名和目的地。港口对自由人开放，锁住的手腕却让这条熟悉的跳板变得很长。'
    ],
    first: [
      'flag chain_gurzan_aid',
      'quest q_main start',
      'quest q_prepare start',
      'codex green_trade',
      'codex endral'
    ],
    date: '1563年秋',
    chapter: '序章 · 锁链与海',
    choices: [
      {
        text: '记住运送家属的船名',
        effects: [
          'flag chain_ship',
          'world rights +1'
        ],
        result: '你认清了船尾的名字，趁交接工具时告诉古尔赞。他终于知道该向哪个港口打听妹妹。',
        goto: 'p_chain_02'
      },
      {
        text: '把自己的干衣服交给抱孩子的父亲',
        effects: [
          'world refuge +1'
        ],
        result: '父亲用衣服裹住孩子，把剩下的布盖在孩子脚上。看守催队伍继续前进。',
        goto: 'p_chain_02'
      }
    ]
  },
  p_chain_02: {
    id: 'p_chain_02',
    title: '铁环下面',
    art: 'ev_aelnar',
    loc: '艾利安德 · 工棚',
    text: [
      '工棚里只留一盏灯，莫雷尔雇来的看守逐个检查脚上的铁环。一个老人肿起的脚已经塞不进鞋，年轻人想帮他拆环，却被同伴按住。任何损坏都会记到他们身上，明早仍得出工。',
      '古尔赞把一小段铁丝递给你，说明仓库有处理船伤用的药膏。他会引开守门人，但你得决定先从哪一侧过去。窗外是卸货声，船只不会因为工棚里有伤员多停一天。'
    ],
    choices: [
      {
        text: '从货箱后绕进药库',
        check: {
          skill: 'stealth',
          dc: 12,
          party: true,
          mods: [
            {
              if: 'flag.chain_gurzan_aid',
              n: 2,
              why: '古尔赞引开药库守门人'
            }
          ]
        },
        ok: {
          text: '你取回药膏和干净布条，老人终于能把肿脚放平。古尔赞替你挡住了灯下的视线。',
          effects: [
            'flag chain_medicine',
            'world refuge +1'
          ],
          goto: 'p_chain_03'
        },
        fail: {
          text: '你被看守拦住，只好拿自己尚能工作的承诺换药。老人得到处理，你挨了几下棍子。',
          effects: [
            'hp -3',
            'world refuge +1'
          ],
          goto: 'p_chain_03'
        }
      }
    ]
  },
  p_chain_03: {
    id: 'p_chain_03',
    title: '私人的许诺',
    art: 'ev_aelnar',
    loc: '艾利安德 · 庄园晒场',
    text: [
      '莫雷尔让你在晒场上等他，身旁的护卫已经把老人扶起来。他提出可以撤掉转卖令，条件是你替他指出藏起工具、准备逃走的人。名单上只有几个空位，空着也可以签。',
      '古尔赞在远处修缆绳，见你望过去便放下手里的活。他不知道管事许了什么，却看得出那张纸会落到某个人头上。你还没有找到他的妹妹，眼前却已有人向你开出救一个人换另一个人的价钱。'
    ],
    choices: [
      {
        text: '拒绝指认逃亡者，承担额外劳役',
        effects: [
          'hp -3',
          'flag chain_refused',
          'world rights +1'
        ],
        result: '莫雷尔撤回许诺，让你留下搬运晚班。古尔赞等在码头，悄悄接过你肩上最重的那袋。',
        goto: 'p_chain_04'
      },
      {
        text: '报出已经公开的损坏，拖延指认',
        effects: [
          'rep crown +1',
          'flag chain_delayed'
        ],
        result: '你只说明早已损坏的绞盘，管事没拿到新名字。他要求你明天带来更有用的消息。',
        goto: 'p_chain_04'
      }
    ]
  },
  p_chain_04: {
    id: 'p_chain_04',
    title: '离岸之前',
    art: 'ev_aelnar',
    loc: '艾利安德 · 旧船坞',
    text: [
      '归潮号进坞修补船底，船长发现登记的工匠人数与实际送来的人对不上，拒绝让看守替他签收。古尔赞听见争执，把你拉到船底尚未合拢的木板旁，说这里勉强可以藏人。',
      '船坞外，那名抱孩子的父亲也在寻找空隙。船将驶往塞拉，远离管事控制的庄园，但被发现的偷渡者可能连累修船工。你必须在船底重新封起来之前作决定。'
    ],
    choices: [
      {
        text: '把藏身处留给父亲和孩子',
        effects: [
          'flag chain_family',
          'world refuge +1'
        ],
        result: '你移开舱底的空桶，让父子缩进干燥处。古尔赞看见了，转身去找另一条路。',
        goto: 'p_chain_05'
      },
      {
        text: '把藏身处留作引走追兵的空舱',
        effects: [
          'flag chain_decoy',
          'world rights +1'
        ],
        result: '你留下一段显眼的衣角，让看守有地方搜。真正想离开的人转向了船长所在的甲板。',
        goto: 'p_chain_05'
      }
    ]
  },
  p_chain_05: {
    id: 'p_chain_05',
    title: '跳板上的棍子',
    art: 'ev_aelnar',
    loc: '艾利安德 · 船坞跳板',
    text: [
      '莫雷尔的一名看守发现人数不对，堵住归潮号跳板，要求船长交出躲进船上的人，他的同伴站在岸上。船长说他们尚未签收任何工人，他便举棍打翻了船长的油灯，火苗沿沥青缝向甲板爬去。',
      '古尔赞抄起撑船杆挡住第一棍，后面的人却无处躲。你能把敌人逼回岸上，也能割断跳板的固定绳，代价是自己最后才有机会登船。这里已经没有可以慢慢读清的合同。'
    ],
    combat: {
      title: '跳板上的棍子',
      intro: '莫雷尔的一名看守发现人数不对，堵住归潮号跳板，要求船长交出躲进船上的人，他的同伴站在岸上。船长说他们尚未签收任何工人，他便举棍打翻了船长的油灯，火苗沿沥青缝向甲板爬去。',
      enemies: [{ id: 's1563_hired_thug', n: 1 }],
      fleeable: true,
      specials: [
        {
          id: 'p_chain_05_terrain',
          name: '割断跳板的固定绳',
          desc: '利用眼前地形打乱敌人。成功造成全体2d6钝击伤害，失败时行动者受1d4伤害。',
          check: {
            skill: 'sleight',
            dc: 12,
            mods: [
              {
                if: 'flag.chain_gurzan_aid',
                n: 2,
                why: '古尔赞用撑船杆挡住看守'
              }
            ]
          },
          success: {
            text: '跳板歪向码头，把冲上来的看守掀进浅水，船员拉开了甲板上的火盆。',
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
          'flag won_p_chain_05',
          'xp 100'
        ],
        goto: 'p_chain_06'
      },
      lose: {
        effects: [
          'hp 1',
          'flag lost_p_chain_05',
          'world war +1'
        ],
        goto: 'p_chain_06'
      },
      fled: {
        effects: [
          'hp 1',
          'flag lost_p_chain_05',
          'world war +1'
        ],
        goto: 'p_chain_06'
      }
    }
  },
  p_chain_06: {
    id: 'p_chain_06',
    title: '离开的名字',
    art: 'ev_treasure_fleet_ship',
    loc: '沿岸海面 · 归潮号',
    text: [
      {
        if: 'flag.lost_p_chain_05',
        text: '你被打退到舱口，古尔赞用撑杆架住来人。船长趁涨潮离岸，追兵只来得及扯走一部分货物。'
      },
      '离岸以后，船长把莫雷尔留在船上的凭据压进箱底，问谁愿意以自由船员的身份留下干活。他没有权替整座岛宣布废奴，却能决定自己的船今天不载一个被强押回去的人。',
      '古尔赞望着逐渐看不清的岸线，告诉你妹妹还在别的船上。这次逃脱使他获得了寻找她的机会，也留下许多尚未上船的人。船员开始补帆，你的手上也被放进一根针和一卷粗线。'
    ],
    first: [
      'codex returntide'
    ],
    choices: [
      {
        text: '留下做船员，帮助下一批离岸者',
        effects: [
          'flag chain_crew',
          'rep commons +1'
        ],
        result: '船长给你分配了泊位和工作，你第一次能亲口答应一份雇佣。古尔赞说以后要让更多人也这样答应。',
        goto: 'p_chain_07'
      },
      {
        text: '先把伤员安置到舱内',
        effects: [
          'world refuge +1'
        ],
        result: '伤员躺进干燥的舱位，船员把自己的毯子让出来。甲板空出以后，归潮号终于能升起全部帆。',
        goto: 'p_chain_07'
      },
      {
        text: '打开岸上所有看得见的镣铐',
        effects: [
          'flag p_chain_god',
          'world rights +2'
        ],
        result: '岸上的看守正把逃回码头的人重新锁住，你抬手一握，铁环从每个手腕上自行落下。船长看见人群自己涌向小艇，便立即放下救生船。获救者亲手把船划到了你身旁。',
        goto: 'p_chain_07',
        if: 'is.god',
        tag: '神'
      }
    ]
  },
  p_chain_07: {
    id: 'p_chain_07',
    title: '塞拉的门',
    art: 'ev_aelnar',
    loc: '塞拉 · 外港',
    text: [
      '归潮号进入塞拉外港，税吏先数货箱，再问甲板上的兽人带了谁的许可。古尔赞把船长签的雇佣书递上去，对方却把它翻来覆去地看，最后只说城里正在加强治安。',
      '附近的月精灵工人也停下了手，他们有人愿意证明船上救了伤员，有人担心港口因此不让自己卸货。你知道所有人都看着你如何回答，城门是否会开，要看你现在怎么答。',
      {
        if: 'flag.p_chain_god',
        text: '你解开镣铐的那些人都在甲板上，救生船拖在船尾。没有看守再能把他们扣回原处。'
      }
    ],
    choices: [
      {
        text: '以船员身份要求完成正常验船',
        check: {
          skill: 'persuasion',
          dc: 12,
          party: true,
          mods: [
            {
              if: 'flag.chain_gurzan_aid',
              n: 1,
              why: '古尔赞出示船长签的雇佣书'
            }
          ]
        },
        ok: {
          text: '税吏在船长和旁观工人面前完成了验船。古尔赞拿回雇佣书，自己走下跳板。',
          effects: [
            'flag chain_landed',
            'world rights +1'
          ],
          goto: 'p_chain_08'
        },
        fail: {
          text: '税吏仍扣下一笔保证金，但再没有扣人的理由。古尔赞落脚在石码头上，把钱的事留给以后。',
          effects: [
            'gold -10',
            'flag chain_landed'
          ],
          goto: 'p_chain_08'
        }
      }
    ]
  },
  p_chain_08: {
    id: 'p_chain_08',
    title: '回去的方向',
    art: 'ev_treasure_fleet_ship',
    loc: '塞拉 · 河岸泊位',
    text: [
      '冬天来到塞拉，归潮号在靠河的一侧找到便宜泊位。你和古尔赞修好船缆，把能换钱的零碎货物交给船长。古尔赞打听到妹妹的船仍在海岛之间往返，下一次出航也许能找到她。',
      '城里有人说帝国会保护所有忠实劳动的人，古尔赞把这句话听完，问起真正能登船的日期。你们约定继续往返岛屿，既为工钱，也为没有来得及离开的人。岸边红色树汁落进水里，沿船身流向大海。'
    ],
    first: [
      'level 2'
    ],
    date: '1563年冬',
    choices: [
      {
        text: '答应协助寻找失散家属',
        effects: [
          'flag origin_chain',
          'flag promised_family'
        ],
        result: '古尔赞将妹妹的名字和说话习惯告诉你。你答应找她，这一次承诺需要由你亲自完成。',
        goto: 'a1_01'
      },
      {
        text: '答应让归潮号始终留出伤员舱位',
        effects: [
          'flag origin_chain',
          'world refuge +1'
        ],
        result: '船长同意不把那一处舱位租给货主。你负责看住它，让下一批伤员也有可以躺下的位置。',
        goto: 'a1_01'
      }
    ]
  }
};
