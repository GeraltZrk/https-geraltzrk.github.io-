// s1563 / prologues_b.js: scene data.
export const SCENES = {
  p_coast_01: {
    id: 'p_coast_01',
    title: '红汁之前',
    art: 'ev_dark_forest',
    loc: '血林 · 塞拉河支流',
    text: [
      '塞拉河支流旁，奎内赫的渔民正在收拢木桩间的鱼篓。你跟随这段水路生活，知道哪些浅滩能走，却还需要当地萨满瑟那指明更深处的林道。今天她把一只刚擦净的斧鞘放在树根旁，叫你先看鞘上刻的名字。',
      '鞘里的那把斧被聚落借给了一名伐木工，约好的归还日期已经过去。河对岸升起施工的烟，精灵军队准备把岸线接成一条路，地图上没有画出居民每年在这里捕鱼的季节。'
    ],
    first: [
      'quest q_main start',
      'quest q_prepare start',
      'codex bloodgroves',
      'codex kwineh'
    ],
    date: '1563年秋',
    chapter: '序章 · 血林旧路',
    choices: [
      {
        text: '带着斧鞘去找借用工具的工人',
        effects: [
          'flag coast_loan',
          'world groves +1'
        ],
        result: '瑟那告诉你工地的位置，把斧鞘交到你手里。她要找回工具，也要知道那个人是否还记得自己的话。',
        goto: 'p_coast_02'
      },
      {
        text: '帮渔民先移开受施工影响的鱼篓',
        effects: [
          'world refuge +1'
        ],
        result: '你们将鱼篓搬到下游，今晚的食物暂时保住了。渔民请你回来说明工地是否还会向这边延伸。',
        goto: 'p_coast_02'
      }
    ]
  },
  p_coast_02: {
    id: 'p_coast_02',
    title: '借斧的人',
    art: 'ev_dark_forest',
    loc: '血林 · 道路营地',
    text: [
      '道路营地的工人用临时搭起的屋顶遮雨，借斧的人躺在草垫上，脚踝肿得发黑。他承认许诺过只砍已经倒下的树，军官却要求他趁天晴把整段岸线清空，连树下的幼苗也被车轮碾平。',
      '瑟那查看树桩后说，血律约束取用、誓言和毁坏，受害的土地会以自己的方式讨还。她没有说这双脚一定因为诅咒肿起，你也还没检查伤口。要先分清伤病，才能知道该怎样救人。'
    ],
    choices: [
      {
        text: '检查伤口，分清感染和异样痕迹',
        check: {
          skill: 'medicine',
          dc: 11,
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
          text: '你取出刺进脚踝的木屑，肿胀不再继续扩散。瑟那让工人随后亲自履行尚未兑现的归还。',
          effects: [
            'flag coast_diagnosis',
            'world refuge +1'
          ],
          goto: 'p_coast_03'
        },
        fail: {
          text: '伤口太深，你请瑟那固定他的腿再慢慢处理。工人疼得咬住衣袖，终于不必被当成已经变成怪物的人。',
          effects: [
            'hp -1',
            'world refuge +1'
          ],
          goto: 'p_coast_03'
        }
      }
    ]
  },
  p_coast_03: {
    id: 'p_coast_03',
    title: '取走以后',
    art: 'ev_dark_forest',
    loc: '血林 · 被砍的河岸',
    text: [
      '借斧的工人拄杖来到河岸，承认自己砍掉的不止那些倒木。他带回斧和一袋种子，却害怕走进已经发黑的树根之间。军官在远处催促继续开路，说这些仪式只会耽误工程。',
      '瑟那让工人自己选择愿意承担的补偿，并提醒他不要再许一个做不到的承诺。你可以帮助他补植，也可以先带走被军队扣着的渔具。两处都重要，天黑以前却来不及全做完。'
    ],
    choices: [
      {
        text: '陪工人补植被毁的河岸',
        effects: [
          'flag coast_repaid',
          'world groves +1'
        ],
        result: '工人把种子种进松土，亲手取走压坏幼苗的木料。他仍要养伤，但终于开始归还拿走的东西。',
        goto: 'p_coast_04'
      },
      {
        text: '去军营取回渔民的工具',
        effects: [
          'world refuge +1',
          'rep spear -1'
        ],
        result: '你把被当成路障扣下的渔具送回聚落。营地的军官记住了你的脸，渔民今晚可以照常出船。',
        goto: 'p_coast_04'
      }
    ]
  },
  p_coast_04: {
    id: 'p_coast_04',
    title: '岸上的铁',
    art: 'ev_dark_forest',
    loc: '血林 · 军用料场',
    text: [
      '料场边的卫兵拦住你，称先前搬走木料或渔具的行为妨碍了道路。他们要扣住瑟那作担保，直到工程按时完成。她身后的年轻渔民紧握铁矛，知道一旦在料场里流血，整个聚落都会被当作敌人。',
      '你们站在一排拴紧的木材旁，河水正拍打低处的支撑桩。卫兵把手放在武器上，并不打算听谁对工具拥有旧权利。要把人带出这里，必须先让他们无法继续围住她。'
    ],
    combat: {
      title: '岸上的铁',
      intro: '料场边的卫兵拦住你，称先前搬走木料或渔具的行为妨碍了道路。他们要扣住瑟那作担保，直到工程按时完成。她身后的年轻渔民紧握铁矛，知道一旦在料场里流血，整个聚落都会被当作敌人。',
      enemies: [
        {
          id: 'man_at_arms',
          n: 1
        },
        {
          id: 'archer',
          n: 1
        }
      ],
      fleeable: true,
      specials: [
        {
          id: 'p_coast_04_terrain',
          name: '松开滚木挡住追兵',
          desc: '利用眼前地形打乱敌人。成功造成全体2d6钝击伤害，失败时行动者受1d4伤害。',
          check: {
            skill: 'athletics',
            dc: 12,
            mods: [
              {
                if: 'party.gurzan',
                n: 2,
                why: '古尔赞协助稳住船具与立足处'
              }
            ]
          },
          success: {
            text: '滚木横在卫兵脚下，迫使他们收起武器稳住立足处，瑟那从空隙里走了出去。',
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
          'flag won_p_coast_04',
          'xp 100'
        ],
        goto: 'p_coast_05'
      },
      lose: {
        effects: [
          'hp 1',
          'flag lost_p_coast_04',
          'world war +1'
        ],
        goto: 'p_coast_05'
      },
      fled: {
        effects: [
          'hp 1',
          'flag lost_p_coast_04',
          'world war +1'
        ],
        goto: 'p_coast_05'
      }
    }
  },
  p_coast_05: {
    id: 'p_coast_05',
    title: '树后的声音',
    art: 'ev_dark_forest',
    loc: '血林 · 回村林道',
    text: [
      {
        if: 'flag.lost_p_coast_04',
        text: '卫兵夺走了你们带来的物品，你仍护着瑟那退到河边。聚落没有被抓走的人，料场却暂时不能再靠近。'
      },
      '回村的路上，林子里传来抓挠树皮的响声。瑟那让所有人收起带血的布，解释那是饮血者，一种捕食活物的退化精灵，冬季树汁流出时会更加狂暴。它们也袭击奎内赫，不能因为都住在森林里就当成同一群人。',
      '你看见灰白的身影贴着树干移动，鼻部和爪形已经不像正常居民。河岸就在不远处，伤员走得很慢。你可以找出一条不会把捕食者引回聚落的退路，也可以用火把争取撤离的时间。'
    ],
    choices: [
      {
        text: '沿风向找出绕开聚落的撤离路',
        check: {
          skill: 'survival',
          dc: 12,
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
          text: '你把队伍带到一片露出的石滩，饮血者追丢了气味。聚落没有成为它的下一个猎场。',
          effects: [
            'flag coast_tracks',
            'world groves +1'
          ],
          goto: 'p_coast_06'
        },
        fail: {
          text: '你没能完全避开它，只好持火把断后。伤员过了浅水，你的手臂也被枝爪划伤。',
          effects: [
            'hp -3',
            'world refuge +1'
          ],
          goto: 'p_coast_06'
        }
      }
    ]
  },
  p_coast_06: {
    id: 'p_coast_06',
    title: '河上无名的人',
    art: 'ev_aelnar',
    loc: '塞拉河 · 断桥',
    text: [
      '一座旧桥被军车压坏，水流将桥板推向下游。桥中段还有几名互不认识的旅人，两个移民孩子、一名奎内赫老人和送药的人挤在同一根横梁上，岸上的人各自叫着熟人的名字。',
      '你找到一段足够长的船缆，瑟那把另一端绑在树根上。先救谁都会让另一些人等在更松的梁上。她没有替你作决定，只提醒你先说清打算，别让等待的人误以为自己已被放弃。'
    ],
    first: [
      'codex weeping',
      'codex bloodlaw'
    ],
    choices: [
      {
        text: '先把最脆弱横梁上的人拉过来',
        effects: [
          'hp -2',
          'world refuge +1'
        ],
        result: '你拉紧船缆让人逐个攀过，最后一段横梁断下时已没有人留在上面。岸上的家属一起帮你收绳。',
        goto: 'p_coast_07'
      },
      {
        text: '让能游水的人带着绳索分路撤离',
        effects: [
          'rep spear +1',
          'world refuge +1'
        ],
        result: '会游水的旅人把绳子送到另一岸，桥上的老人和孩子得以避开湍流。陌生人暂时学会了互相听从。',
        goto: 'p_coast_07'
      },
      {
        text: '把断桥稳稳放回两岸之间',
        effects: [
          'flag p_coast_god',
          'world groves +2'
        ],
        result: '横梁正从孩子脚下滑走，你抬手将整座桥托回旧桥墩上。岸上的叫喊停下，老人第一个走过来拉住孩子。桥没有压坏树根，河水也照常流过。',
        goto: 'p_coast_07',
        if: 'is.god',
        tag: '神'
      }
    ]
  },
  p_coast_07: {
    id: 'p_coast_07',
    title: '不属于你的土地',
    art: 'ev_dark_forest',
    loc: '血林 · 河口聚落',
    text: [
      '聚落的晚饭有烤鱼和煮南瓜，瑟那把一串贝珠放在你面前，感谢你带人回来。她随后解释，感谢不会把土地交给你，你往后仍需询问哪些岸段可以停船，哪些地方应留给鱼群繁育。',
      '在聚落生活的洇河移民塔尔伦帮你翻译不同的口音。他说自己来到这里时也以为知道所有遗迹精灵的习惯，后来才懂得奎内赫有自己的长老、仪式和判断，不能替他们回答问题。',
      {
        if: 'flag.p_coast_god',
        text: '那座被你托起的桥仍稳稳架在河上，带药的人已经走完这一程。河岸居民不用再绕过断桥去寻找家属。'
      }
    ],
    choices: [
      {
        text: '请长老说明货船归潮号可以停靠的位置',
        effects: [
          'flag coast_berth',
          'world groves +1'
        ],
        result: '长老指给你看不妨碍捕鱼的石岸，允许归潮号在那里靠泊。你得到的是具体的许可，范围很清楚。',
        goto: 'p_coast_08'
      },
      {
        text: '请塔尔伦教你辨认血律的警兆',
        effects: [
          'flag coast_laws',
          'world rights +1'
        ],
        result: '塔尔伦把自己犯过的错误也说给你听，让你分清警告、传闻与真正受伤的土地。',
        goto: 'p_coast_08'
      }
    ]
  },
  p_coast_08: {
    id: 'p_coast_08',
    title: '沿河入城',
    art: 'ev_treasure_fleet_ship',
    loc: '塞拉 · 河岸泊位',
    text: [
      '你乘归潮号进入塞拉，把聚落托付的鱼干和药材送到岸上。城里将这些货物统称为森林来的东西，只有你知道哪一包属于谁，也知道他们愿意交换什么、不愿放弃什么。',
      '船长请你留下做通路向导，来年的航次会更频繁。你回头看见冬天的红汁沿船舷留下细线，想起瑟那说过承诺应该有做得到的范围。你答应带船走自己认得的水路，也答应遇到不知道的地方先问人。'
    ],
    first: [
      'level 2',
      'codex returntide'
    ],
    date: '1563年冬',
    choices: [
      {
        text: '留在船上，维持与聚落的往来',
        effects: [
          'flag origin_coast',
          'flag promised_groves'
        ],
        result: '你在船舱放好向导的工具，船长把下一次靠泊的安排交给你。聚落的允许成为一段真正的航路。',
        goto: 'a1_01'
      },
      {
        text: '住在城里，替两岸居民传递消息',
        effects: [
          'flag origin_coast',
          'world rights +1'
        ],
        result: '你在港口找到住处，将聚落来人的落脚点告诉船长。两岸的人终于不必只听军营传来的说法。',
        goto: 'a1_01'
      }
    ]
  }
};
