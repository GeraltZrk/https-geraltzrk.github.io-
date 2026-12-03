// s1551 / prologues_a.js: scene data.
export const SCENES = {
  p_book_01: {
    id: 'p_book_01',
    title: '纸箱与马鞍',
    loc: '军团西境补给站',
    date: '1551年3月',
    text: [
      '补给站的车棚里，军需官把你领到一堆淋湿的书箱前。贾达尔军团要向罗祆送去教义书和伤药，押车的人昨夜逃了，车夫正在外面等付工资。',
      '你替军团做过事，知道这样的差使很少只有纸和布。箱底压着一张通行名册，上面有精灵、豺狼人和人类的名字，最末一位的信仰栏却被刮掉了。',
      '军需官说，那是一个会治病的异教徒，到了关口自然有人处理。你可以先核对名册，也可以先把已经发冷的车夫请进屋。'
    ],
    choices: [
      {
        text: '核对被刮去的姓名',
        check: {
          skill: 'investigation',
          dc: 10,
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
          text: '你找到旧墨迹，受雇医者确实列在最初的护送名单里。',
          effects: [
            'rep caravans +1'
          ],
          goto: 'p_book_02'
        },
        fail: {
          text: '潮气抹去了笔迹，你只能带着那张破纸继续询问。',
          effects: [],
          goto: 'p_book_02'
        }
      },
      {
        text: '先付车夫工钱，让人进屋避雨',
        goto: 'p_book_02',
        effects: [
          'gold -10',
          'world shelter +1'
        ],
        result: '车夫把冻僵的手放在火盆旁，愿意带你去找那位医者。'
      }
    ],
    first: [
      'quest q_main start',
      'codex legion'
    ],
    chapter: '序章 · 书卷与缰绳',
    art: 'ev_anb_global_trade'
  },
  p_book_02: {
    id: 'p_book_02',
    title: '少一份口粮',
    loc: '补给站伙房',
    date: '1551年3月',
    text: [
      '伙房的锅已经烧开，豺狼人车夫却被要求等别人吃完再领。他把自己的碗放在桌角，说军团接纳他父亲时，也曾允诺他能与同袍同桌。',
      '分饭的士兵说灶台是人类住户借的，房主不愿在屋里看见豺狼人。房主带着受伤的孩子站在门边，孩子看见车夫就往母亲身后躲。',
      '你若只命令众人坐下，饭可以吃完，明天的路仍会不安。眼前至少要让正在挨饿的人得到这顿饭。'
    ],
    choices: [
      {
        text: '端着自己的饭与车夫同坐',
        goto: 'p_book_03',
        effects: [
          'world trust +1',
          'rep faithful +1'
        ],
        result: '车夫挪出半张凳子，房主先把孩子带到另一张桌边，没有赶你们出去。'
      },
      {
        text: '请车夫讲清他为何替军团赶车',
        check: {
          skill: 'persuasion',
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
          text: '他谈起父亲获得名字与工钱的那天，房主听完，把汤勺递给了他。',
          effects: [
            'world trust +2'
          ],
          goto: 'p_book_03'
        },
        fail: {
          text: '旧伤让房主听不下去，你把饭送到车棚，让车夫先吃饱。',
          effects: [
            'hp -2'
          ],
          goto: 'p_book_03'
        }
      }
    ]
  },
  p_book_03: {
    id: 'p_book_03',
    title: '桥上搜检',
    loc: '边境木桥',
    date: '1551年3月',
    text: [
      '商队到了第一座木桥，一群自称关卡帮工的人把长杆横在车前，要求打开每只书箱。他们认得军团徽记，却把手伸向车夫装钱的腰袋。',
      '真正的守桥军士躺在值房里养伤，桥面上的几人只是趁乱收过路钱。雨水冲松了栏杆，车轮已经向河边滑去，争吵再拖下去会把药箱也带下去。',
      '你把手按在车辕上，身后的车夫等着你决定先救货，还是先赶走挡路的人。'
    ],
    choices: [
      {
        text: '挡住勒索者，让车夫把车推过桥',
        combat: {
          title: '木桥勒索',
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
              name: '踢开横桥木杆',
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
            goto: 'p_book_04'
          },
          lose: {
            effects: [
              'hp 1',
              'world shelter -1',
              'flag p_book_bridge_lost'
            ],
            goto: 'p_book_04'
          },
          fled: {
            effects: [
              'world pressure +1',
              'flag p_book_bridge_fled'
            ],
            goto: 'p_book_04'
          }
        }
      },
      {
        text: '借守桥军士的命令驱散帮工',
        check: {
          skill: 'intimidation',
          dc: 11,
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
          text: '你喊醒军士，帮工看见他带伤走出值房，松开了横杆。',
          effects: [
            'rep legion +1'
          ],
          goto: 'p_book_04'
        },
        fail: {
          text: '帮工不肯让路，你交出一小袋零用钱才带车离开。',
          effects: [
            'gold -5'
          ],
          goto: 'p_book_04'
        }
      }
    ]
  },
  p_book_04: {
    id: 'p_book_04',
    title: '一条干路',
    loc: '木桥东岸',
    date: '1551年3月',
    text: [
      '东岸的坡道上散着从车里滑下的书页。一个受雇搬运的孩子追到河边，想抓住载着药箱的破筐，脚下的泥却整块塌了。',
      '车夫趴在岸上伸手，够不到孩子的衣领。下游是急转的石滩，岸上的绳子被货车压住，你们只能立即选一种办法。',
      '孩子一直喊自己的姐姐，姐姐就在桥头找他，却被护栏挡住了视线。河水每拍一下，孩子扶着的树根就多露出一截。',
      {
        if: 'flag.p_book_bridge_lost',
        text: '你在桥头被打倒，醒来时车已被车夫推过桥，勒索者拿走几只空箱便散了。'
      },
      {
        if: 'flag.p_book_bridge_fled',
        text: '你们丢下桥头的争夺，带着车退过了桥，勒索者在身后拿走了几只空箱。'
      }
    ],
    choices: [
      {
        text: '托住整段河水，把孩子送上岸',
        goto: 'p_book_05',
        effects: [
          'flag p_book_god_rescue',
          'world shelter +3'
        ],
        result: '岸上的人已经够不到孩子，车夫正要跳进急流。你把手伸向水面，河水停在孩子腰际。孩子踩着平静的水走上岸，姐姐跑来接住他，连漂走的药箱也被水送回了车旁。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '绑住腰带，下坡拉回孩子',
        check: {
          skill: 'athletics',
          dc: 11,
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
          text: '你抓住他的手腕，把他送到车夫怀里，药箱随绳子拖上岸。',
          effects: [
            'world shelter +1'
          ],
          goto: 'p_book_05'
        },
        fail: {
          text: '你在石头上撞伤肩膀，车夫拉住腰带，把你与孩子一起拖回来。',
          effects: [
            'hp -2'
          ],
          goto: 'p_book_05'
        }
      },
      {
        text: '拆开药箱绳，把孩子先拉上来',
        goto: 'p_book_05',
        effects: [
          'gold -8'
        ],
        result: '药箱漂走了，孩子被拉回干地，姐姐抱着他不肯松手。'
      }
    ]
  },
  p_book_05: {
    id: 'p_book_05',
    title: '给谁用药',
    loc: '东岸驿亭',
    date: '1551年3月',
    text: [
      '驿亭里有两名伤者，一名穿军团短袍，另一名戴着旧日崇拜的铜饰。押车军士指着第二个人，说军药有军药的去处，异教徒应该回自己的神庙求助。',
      '药箱的主人是一名尚未到场的医者，箱面写着给路上的人用。你带来的敷料足够包扎两人，只是用掉这份就得在下一站少领一次补给。',
      '军团伤兵听见争论，把自己干净的布条放到两张床中间。他不愿替任何一边答应，却也没有拿回去。'
    ],
    choices: [
      {
        text: '给两人包扎，承担当站的短缺',
        goto: 'p_book_06',
        effects: [
          'world shelter +1',
          'rep faithful -1'
        ],
        result: '两张床都铺上干净的布，军士要求你向下一站解释药去了哪里。'
      },
      {
        text: '先让军人领药，再用自己的钱买第二份',
        goto: 'p_book_06',
        effects: [
          'gold -12',
          'rep legion +1'
        ],
        result: '军士准许开箱，你另买的敷料很粗，仍够把第二人的伤口扎紧。'
      }
    ]
  },
  p_book_06: {
    id: 'p_book_06',
    title: '在风里传信',
    loc: '驿亭屋脊',
    date: '1551年3月',
    text: [
      '一名鹰身女妖落在驿亭的屋脊，把羽翼上的雨甩向瓦沟。她名叫莱耶娜，替边境商旅送信，带来前方集市愿意接收伤员的消息。',
      '她还要往南去找一队失约的车夫，不能一路护着你们。临走前，她把一枚打孔的木牌交给你，解释集市门口的人见了它会先开侧门，让担架通过。',
      '军士问她信里有没有皈依证明。莱耶娜把木牌转到背面，上面只刻着抬担架的人该往哪里走。'
    ],
    choices: [
      {
        text: '记清侧门和换岗的路线',
        check: {
          skill: 'survival',
          dc: 10,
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
          text: '你用桥梁和水井辨出路线，车夫不必再绕到满是盘查的大门。',
          effects: [
            'rep caravans +1'
          ],
          goto: 'p_book_07'
        },
        fail: {
          text: '地名混在雨声里，你请莱耶娜重复关键岔路，耽搁了一段时间。',
          effects: [],
          goto: 'p_book_07'
        }
      },
      {
        text: '给她一卷干布，换取送信人的引荐',
        goto: 'p_book_07',
        effects: [
          'gold -5',
          'rep caravans +1'
        ],
        result: '她把干布裹在翼尖的旧伤上，答应下次到集市时亲自替你介绍。'
      }
    ]
  },
  p_book_07: {
    id: 'p_book_07',
    title: '落在车底的书',
    loc: '商队夜营',
    date: '1551年3月',
    text: [
      '夜营里有人发现一册教义书被车轮压坏，随队讲经者要求车夫当众发誓没有故意亵渎。车夫跪在破书旁，膝下还带着白天救孩子时沾的泥。',
      '你看见书页上有车轴的油，箱锁上则有勒索者留下的撬痕。讲经者很害怕这会被解释成自己失职，便一直把问题指向跪着的人。',
      '篝火旁的人越来越多。你能替车夫讲清发生过什么，也能先接过责任，让所有人回去休息。'
    ],
    choices: [
      {
        text: '出示箱锁，说明书是怎样受损的',
        check: {
          skill: 'investigation',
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
          text: '撬痕与车轴上的碎纸对得上，讲经者扶起车夫，改请他帮忙晾书。',
          effects: [
            'world trust +1'
          ],
          goto: 'p_book_08'
        },
        fail: {
          text: '火光让痕迹看不清，你把破书收进自己行李，担下护送失误。',
          effects: [],
          goto: 'p_book_08'
        }
      },
      {
        text: '承担押车责任，让车夫回去睡觉',
        goto: 'p_book_08',
        effects: [
          'rep legion -1',
          'rep commons +1'
        ],
        result: '车夫站起来时腿已经发麻，你扶他回到铺盖旁，把破书放在火边晾干。'
      }
    ]
  },
  p_book_08: {
    id: 'p_book_08',
    title: '商队动身',
    loc: '罗祆西境大道',
    date: '1551年3月',
    text: [
      '天亮以后，车夫重新套上马，昨日争执的人也各自回到车旁。军团的旗挂在第一辆车上，装药的车仍走在队伍中间，方便沿途的人靠近。',
      '你带着名册经过驿亭，落水的孩子牵着姐姐的手向你挥别。讲经者正在补缀那本被压坏的书，他把空出的座位留给不愿念祷词的医者。',
      '前方集市已经传来征募车夫的消息。你不知道这条路会通向战争，但你知道谁会坐在车上。',
      {
        if: 'flag.p_book_god_rescue',
        text: '你在河边救下的孩子平安回到家人身边，车夫把河水送回的药箱稳稳绑在车辕上。'
      }
    ],
    choices: [
      {
        text: '带商队前往共市，替担架开路',
        goto: 'a1_01',
        effects: [
          'rep caravans +1'
        ],
        result: '你走到第一辆车旁，叫车夫放慢速度，等伤者坐稳。'
      }
    ],
    first: [
      'level 2',
      'quest q_main stage 2'
    ]
  },
  p_clerk_01: {
    id: 'p_clerk_01',
    title: '学苑的门',
    loc: '雄流城学苑分院',
    date: '1551年3月',
    text: [
      '雄流城的学苑分院刚开门，一位染布匠就带着女儿站到你的桌前。她拿着去年核准的入学凭据，门房却说今年补来的规矩只准特定行当的孩子进来。',
      '这所分院得到吉拉王后的资助，王后希望教出来的人能回乡修渠、记粮和看病。地方管事把空缺留给了自己的亲族，旧凭据成了他最想收走的东西。',
      '孩子把练过的字板递给你。上面写的是她家的河埠，字写得歪，名字却没有错。'
    ],
    choices: [
      {
        text: '核对旧凭据与今年的拨款',
        check: {
          skill: 'investigation',
          dc: 10,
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
          text: '两份文书没有撤销旧名额，管事只能准孩子先留在教室。',
          effects: [
            'world trust +1'
          ],
          goto: 'p_clerk_02'
        },
        fail: {
          text: '你暂时找不到拨款附件，便请教师把她作为旁听生留下。',
          effects: [],
          goto: 'p_clerk_02'
        }
      },
      {
        text: '借出自己的工钱，付她的旁听费用',
        goto: 'p_clerk_02',
        effects: [
          'gold -12',
          'rep commons +1'
        ],
        result: '她母亲收回准备辩解的话，陪女儿走进了教室。'
      }
    ],
    first: [
      'quest q_main start',
      'codex raj'
    ],
    chapter: '序章 · 留给谁的座位'
  },
  p_clerk_02: {
    id: 'p_clerk_02',
    title: '药房来客',
    loc: '学苑药房',
    date: '1551年3月',
    text: [
      '药房来了一个从西境赶车回来的豺狼人，额头的伤已经发热。管事不让他越过庭院，教师迦摩罗便把药箱搬到檐下，招呼你拿来干净的水。',
      '围观的学徒第一次近看那样长的牙齿，有人把采药篮藏到身后。车夫费力地解释，自己来找妻子留下的学徒，不知道她是否已经换了住处。',
      '迦摩罗让他先坐稳，转头请你去找学徒。她看病要知道伤口的来历，找人却不需要先让病人证明清白。'
    ],
    choices: [
      {
        text: '替车夫查找失联的学徒',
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
          text: '你从学徒的犹豫里认出她知道地址，她终于答应送信。',
          effects: [
            'rep commons +1'
          ],
          goto: 'p_clerk_03'
        },
        fail: {
          text: '学徒们怕被管事责罚，你留下自己的住址，请知情人晚上再来。',
          effects: [],
          goto: 'p_clerk_03'
        }
      },
      {
        text: '帮助迦摩罗清洗伤口',
        goto: 'p_clerk_03',
        effects: [
          'world shelter +1'
        ],
        result: '车夫终于能睁开肿胀的眼睛，认出了檐下晾着的熟悉布带。'
      }
    ]
  },
  p_clerk_03: {
    id: 'p_clerk_03',
    title: '焚掉的卷宗',
    loc: '学苑档案室',
    date: '1551年3月',
    text: [
      '档案室里有人点燃了废纸篓，火已经爬上存放旧拨款的木架。管事喊人撤走自己的私箱，却不肯打开存有药材采购记录的侧柜。',
      '你听见柜后有人咳嗽，是昨夜留下抄书的学徒。窗子被防盗铁条封住，门闩又因受热弯了，教师们只能把水泼向越来越厚的烟。',
      '一张旧诏书从架上落下来，露出后面尚未着火的空隙。你可以从那里钻过去，也可以把整扇门撞开。'
    ],
    choices: [
      {
        text: '把火与烟从屋里提走',
        goto: 'p_clerk_04',
        effects: [
          'flag p_clerk_god_rescue',
          'world shelter +3'
        ],
        result: '教师的水桶已经空了，学徒仍在柜后咳嗽。你走进门，火焰与浓烟停在你掌中。学徒踩着干净的地板出来，教师跟进去取回全部卷宗，木架连烧焦的一角也不再掉渣。',
        tag: '神',
        if: 'is.god'
      },
      {
        text: '沿书架后的空隙救出学徒',
        check: {
          skill: 'acrobatics',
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
          text: '你抓住学徒的衣领，带她从书架后的空隙爬出，旧采购账也被拖了出来。',
          effects: [
            'rep raj +1'
          ],
          goto: 'p_clerk_04'
        },
        fail: {
          text: '烟熏得你睁不开眼，教师破开门闩才把两人拉出，旧账只留下半册。',
          effects: [],
          goto: 'p_clerk_04'
        }
      },
      {
        text: '砸开柜门，先让学徒出来',
        goto: 'p_clerk_04',
        effects: [
          'hp -2',
          'world shelter +1'
        ],
        result: '门闩崩开，学徒被接到院子里，木架上的旧账烧去大半，只抢出几页。'
      }
    ]
  },
  p_clerk_04: {
    id: 'p_clerk_04',
    title: '缺少的药钱',
    loc: '学苑后院',
    date: '1551年3月',
    text: [
      '从火里搬出的账目摊在院中。采购过的药没有按数送到，纸面却印着完整的收讫标记，给孩子上课的教师只能不断自己垫钱。',
      '迦摩罗指出那份采购由城外商队承办，缺药也许在路上发生，不能只看见名字就抓人。管事却催你赶紧出一份失火说明，将余下的事交给他。',
      '你手里有能让人查下去的线索，身边却没有足够权力。带它去找商队意味着离开熟悉的官署。'
    ],
    choices: [
      {
        text: '把疑点交给教师，亲自去商路查药',
        goto: 'p_clerk_05',
        effects: [
          'rep raj -1'
        ],
        result: '教师将剩下的记录妥善收好，你拿到了采购途中各站的名字。'
      },
      {
        text: '说服管事签发正式查访凭据',
        check: {
          skill: 'persuasion',
          dc: 12,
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
          text: '你指出失火报告需要解释药材短缺，他只得批准你离城核查。',
          effects: [
            'rep raj +1'
          ],
          goto: 'p_clerk_05'
        },
        fail: {
          text: '管事拒绝签字，迦摩罗借自己的行医凭据让你随车出城。',
          effects: [],
          goto: 'p_clerk_05'
        }
      }
    ]
  },
  p_clerk_05: {
    id: 'p_clerk_05',
    title: '街口的追兵',
    loc: '雄流城西市',
    date: '1551年3月',
    text: [
      '你带着行李走到西市，几个受雇打手从布行后门赶来，开口就要你交出失火时带走的纸。他们的鞋底沾着档案室同样的湿灰。',
      '街上卖布的人看出不对，纷纷把摊子向里收。打手不敢喊官兵，说明背后的人宁愿事情在小巷里结束。车夫停在巷口，车里还装着等送到西境的药。',
      '你可以沿货架绕开，也可以留在巷口，把追来的人挡在车外。'
    ],
    choices: [
      {
        text: '守住巷口，让药车离开',
        combat: {
          title: '西市追索',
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
              name: '推倒空布架',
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
            goto: 'p_clerk_06'
          },
          lose: {
            effects: [
              'hp 1',
              'world shelter -1',
              'flag p_clerk_street_lost'
            ],
            goto: 'p_clerk_06'
          },
          fled: {
            effects: [
              'world pressure +1',
              'flag p_clerk_street_fled'
            ],
            goto: 'p_clerk_06'
          }
        }
      },
      {
        text: '借人群与布幔甩开追兵',
        check: {
          skill: 'stealth',
          dc: 12,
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
          text: '你从晾布之间穿过去，追兵停错了巷口，药车已经转上大道。',
          effects: [
            'rep caravans +1'
          ],
          goto: 'p_clerk_06'
        },
        fail: {
          text: '追兵扯住你的包袱，你丢下几件衣物才爬上车辕。',
          effects: [],
          goto: 'p_clerk_06'
        }
      }
    ]
  },
  p_clerk_06: {
    id: 'p_clerk_06',
    title: '王后的信',
    loc: '雄流城西门外',
    date: '1551年3月',
    text: [
      '车夫在城门外交给你一封补来的信，是学苑教师请王后办事处开的推荐。上面没有许你高位，只说明你有权查问这批药的去向。',
      '信中提到吉拉希望分院继续收学生，不应只给有钱人的子女留门。你知道宫廷的这句话走到街巷要经过许多人的手，有的人传下去，有的人会把它折起来藏在袖中。',
      '守门军士读完，让药车先过，随后问你是否愿意带回西境真正的情况。',
      {
        if: 'flag.p_clerk_street_lost',
        text: '你在西市巷口被打倒，车夫趁乱把药车赶出了城，等你扶着墙追上来，打手已经散了。'
      },
      {
        if: 'flag.p_clerk_street_fled',
        text: '你放下巷口，跟着药车退出西市，打手没有再追。'
      }
    ],
    choices: [
      {
        text: '答应把街巷的情况送回王后办事处',
        goto: 'p_clerk_07',
        effects: [
          'rep raj +1'
        ],
        result: '军士替你留了一条送信渠道，叮嘱你别只报城门开没开。'
      },
      {
        text: '先把药送到，暂不替朝廷许下回报',
        goto: 'p_clerk_07',
        effects: [
          'rep commons +1'
        ],
        result: '你把推荐信收好，车夫听见目的地仍是药房，重新催动了马。'
      }
    ]
  },
  p_clerk_07: {
    id: 'p_clerk_07',
    title: '路旁的旧庙',
    loc: '西境驿道',
    date: '1551年3月',
    text: [
      '商队在一座旧庙旁歇脚，几名新皈依贾德教的赶车人不肯进去避雨，担心被同伴看成又回到旧信仰。守庙的老人端着热水站在门槛上，不知该放在哪里。',
      '雨水顺着伤者的毯子滴进草里。你读过不同的宗教用语，也见过人因害怕被误会而忍着病不肯求助。老人没有要求祷告，只请众人别踩坏刚修好的门槛。',
      '如果这场小争执一直没人开口，最先冷坏的会是担架上的人。'
    ],
    choices: [
      {
        text: '说明借屋檐并不改变信仰',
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
          text: '赶车人先送伤者进去，随后把自己的湿靴留在门外，向老人道谢。',
          effects: [
            'world trust +1'
          ],
          goto: 'p_clerk_08'
        },
        fail: {
          text: '双方对词句仍不放心，你用车篷搭起遮雨处，老人把热水送到外面。',
          effects: [],
          goto: 'p_clerk_08'
        }
      },
      {
        text: '把自己的车篷借给伤者遮雨',
        goto: 'p_clerk_08',
        effects: [
          'world shelter +1'
        ],
        result: '担架被移到干处，争论的人也开始伸手帮忙绑绳。'
      }
    ]
  },
  p_clerk_08: {
    id: 'p_clerk_08',
    title: '向西的药车',
    loc: '西境共市外道',
    date: '1551年3月',
    text: [
      '共市的旗杆出现在坡下，来自军团与罗阇的车在那里交换货物。你的采购记录终于快要碰到实物，车夫却更在意城门边那队已经等了一夜的伤者。',
      '你离开雄流城时还是替官署抄写的人，路上已经有人直接向你询问该怎样办事。推荐信给了你一个开口的理由，接下来的回答仍得由你自己承担。',
      '晨风掀起车帘，里面的药罐互相轻碰。你把最容易取用的一箱移到车尾，准备到了门口先救急。',
      {
        if: 'flag.p_clerk_god_rescue',
        text: '学苑寄来平安的口信，你从火里保住的学生已经重新上课，卷宗与药方也完整留下。'
      }
    ],
    choices: [
      {
        text: '带药车进共市，先找收治伤员的人',
        goto: 'a1_01',
        effects: [
          'rep caravans +1'
        ],
        result: '你让车夫停在侧门，伸手帮门内的人接下药箱。'
      }
    ],
    first: [
      'level 2',
      'quest q_main stage 2'
    ]
  }
};
