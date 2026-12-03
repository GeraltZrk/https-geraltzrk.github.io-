// s1563 / finale.js: scene data.
export const SCENES = {
  f_01: {
    id: 'f_01',
    title: '塞拉之前',
    art: 'ev_aelnar',
    loc: '塞拉 · 河口战线',
    text: [
      '莉希尔的军队来到塞拉河口，凯德的老兵守着通向王都的桥头，卡拉桑杜尔仍试图通过港防和情报机关维持控制。归潮号被安排在两支军队侧面，负责接走伤员。岸上的人已经能望见自己离开多年的屋顶，却还不能跨过最后一段水。',
      '你把愿意参与的人带到船首，说明一旦桥头被打开，先去哪里、先救谁。这里有你认识的居民，也有从别处逃来的陌生人。你们保住的每条通路都将在今天接受真正的检验。',
      {
        if: 'flag.a3_military_route',
        text: '按先前改定的集合地，军官的部队没有与民船挤在同一段岸线，救护船前的水面还空着。'
      },
      {
        if: 'is.god',
        text: '两军都看见你站在船首，原本瞄向民船的弓弩缓缓放低。有人把这个动作传向后排，更多平民终于敢走到河边等待。'
      }
    ],
    first: [
      'level 8',
      'quest q_main stage 5'
    ],
    date: '1574年',
    chapter: '终章 · 胜者的城',
    choices: [
      {
        text: '先将救护船停到两军都看得见的位置',
        effects: [
          'world refuge +1'
        ],
        result: '归潮号明确挂起救护标志，岸上的人知道可以朝哪个方向撤离。船员把最后一块跳板放平。',
        goto: 'f_02'
      },
      {
        text: '先安排居民进入后的共同见证者',
        effects: [
          'world rights +1'
        ],
        result: '来自不同街区的人约好在同一处会合，避免攻城后各自失去声音。你让他们亲自保管自己的证词。',
        goto: 'f_02'
      }
    ]
  },
  f_02: {
    id: 'f_02',
    title: '桥头的长枪',
    art: 'ev_aelnar',
    loc: '塞拉 · 河桥堡',
    text: [
      '桥头守军把长枪伸出盾缝，任何从河边登岸的人都会先撞上这一道钢铁。弩台在侧面盯着桥面，莉希尔的先头部队已经被迫退下。你知道桥另一头有伤员等船，也知道继续拥挤只会让更多人倒在原地。',
      {
        if: 'party.nikki',
        text: '妮姬曾经量过桥下水道，知道哪一段能让担架通过。'
      },
      {
        if: 'party.talren',
        text: '塔尔伦也带人看过两侧岸地。'
      },
      '你们能够利用已有的地形把守军从完整阵地中分开，先夺下一处可以供担架通过的缺口。桥上每一步都需要有人真正走过去。'
    ],
    combat: {
      title: '桥头的长枪',
      intro: '桥头守军把长枪伸出盾缝，任何从河边登岸的人都会先撞上这一道钢铁。弩台在侧面盯着桥面，莉希尔的先头部队已经被迫退下。你知道桥另一头有伤员等船，也知道继续拥挤只会让更多人倒在原地。',
      enemies: [
        {
          id: 's1563_gate_guard',
          n: 1
        },
        {
          id: 'knight',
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
          id: 'f_02_terrain',
          name: '割断侧台吊索让弩手失去射界',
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
            text: '侧台歪向河面，弩手只能抓住栏杆，盾列失去侧面的掩护。担架队沿着你们打开的位置推进。',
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
          'flag won_f_02',
          'xp 100'
        ],
        goto: 'f_03'
      },
      lose: {
        effects: [
          'hp 1',
          'flag lost_f_02',
          'world war +1'
        ],
        goto: 'f_03'
      },
      fled: {
        effects: [
          'hp 1',
          'flag lost_f_02',
          'world war +1'
        ],
        goto: 'f_03'
      }
    }
  },
  f_03: {
    id: 'f_03',
    title: '放火的建议',
    art: 'ev_aelnar',
    loc: '塞拉 · 桥后居民街',
    text: [
      {
        if: 'flag.lost_f_02',
        text: '你们未能完整保住桥头器械，仍然打通了担架队能够经过的缺口。更多人受伤，渡口却不再完全被长枪封住。'
      },
      '攻城部队进入桥后街区，军官建议点燃紧挨防线的房屋，让王朝守军失去掩护。居民还在往外搬东西，有人抱着当年从工地带走的门框，恳求他们至少等伤员出来。',
      '你可以立即扩大战术优势，也可以让部队多花力气逐屋推进。莉希尔的旗就在后方，人们却在看你将怎样使用眼前的命令权。许多宏大的承诺会在这种最忙、最危险的时候被随手放下。'
    ],
    choices: [
      {
        text: '拒绝焚屋，带人逐段清出救护路',
        effects: [
          'hp -4',
          'world refuge +1',
          'world rights +1'
        ],
        result: '部队改用更慢的推进方式，你亲自带担架队穿过街口。居民的屋子留下来了，代价落在攻城者自己身上。',
        goto: 'f_04'
      },
      {
        text: '拆去空屋屋顶，把居民先转到安全处',
        effects: [
          'world refuge +1',
          'world groves -1'
        ],
        result: '房屋失去遮蔽，守军无法继续藏身。居民带走家人和工具，战后仍需要为被拆毁的住处争取补偿。',
        goto: 'f_04'
      }
    ]
  },
  f_04: {
    id: 'f_04',
    title: '名单里的人',
    art: 'ev_aelnar',
    loc: '塞拉 · 情报机关侧院',
    text: [
      '你们抵达伊里安使用过的侧院，文件已经被搬走大半，院内仍有没来得及转移的囚犯。看守说只有名字写在某份许可上的人可以出去，而许可可能已经随撤退的官员离城。',
      '你认识这些话造成的后果，不能再让缺失的纸把活人留在即将换手的牢房。囚犯中有人伤重，有人怕一离开就被另一支军队抓回去，你需要把他们送到确实有人接应的地方。',
      {
        if: 'flag.a3_prison_known',
        text: '抄写员说过的守卫轮换与眼前对得上，你们没有在错的门前耽搁。'
      }
    ],
    first: [
      'rest short'
    ],
    choices: [
      {
        text: '组织家属与救护者逐间接出囚犯',
        check: {
          skill: 'medicine',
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
          text: '囚犯被逐个接到院外，没有人因为找不到许可就被留下。家属和医者一起护送他们离开战区。',
          effects: [
            'flag f_prison_freed',
            'world rights +1',
            'world refuge +1'
          ],
          goto: 'f_05'
        },
        fail: {
          text: '你没能迅速分清轻重伤，只好背起最危险的伤员先走。救护队随后补上，囚室最终全部打开。',
          effects: [
            'hp -3',
            'flag f_prison_freed',
            'world rights +1'
          ],
          goto: 'f_05'
        }
      }
    ]
  },
  f_05: {
    id: 'f_05',
    title: '王朝最后的门',
    art: 'ev_aelnar',
    loc: '塞拉 · 王宫前庭',
    text: [
      '凯德在王宫前庭重新收拢亲兵，长剑劈开一面逼近的盾，将追击者逼退到阶下。卡拉桑杜尔的随员正把指挥用的箱匣搬向后门，他们还有退路，也仍相信只要守住最后一处权力中心，就能让这座城继续听命。',
      {
        if: 'flag.a3_kayd_checked',
        text: '凯德的目光在你身上停了一下。阵地上那次被你逼着延后清场的事，他没有忘。'
      },
      '你已经走到可以看清凯德面孔的地方，身后是等候通过的居民和疲惫军人。争位者将在这里分出胜负，远处却仍有被迫留在军营与庄园的人。',
      { if: 'is.god', text: '你拥有神的力量，能够越过这座城的范围，把他们也一起解放。' }
    ],
    choices: [
      {
        text: '牵制前庭亲兵，让居民离开交战区',
        effects: [
          'hp -4',
          'world refuge +1',
          'flag f_palace_open'
        ],
        result: '你守住阶下的侧路，莉希尔的部队从另一面推进。凯德与卡拉桑杜尔撤出王宫，居民不必挤在追击的军队中。',
        goto: 'f_06'
      },
      {
        text: '压住追击队伍，阻止混乱中的报复',
        effects: [
          'world rights +1',
          'rep hero +1',
          'flag f_palace_open'
        ],
        result: '你将无武器的人从撤退军人中分开，阻止追击者借乱抓人。莉希尔的旗升上前庭，旧王朝失去塞拉。',
        goto: 'f_06'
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
          'flag gd_from_f'
        ],
        result: '你从战场侧路走到凯德面前，让追兵与居民都停在身后。这一次你要结束的范围远超一座被攻下的王宫。',
        goto: 'gd_01'
      }
    ]
  },
  f_06: {
    id: 'f_06',
    title: '月牙里的星',
    art: 'ev_diverse_court',
    loc: '塞拉 · 新政府会堂',
    text: [
      '莉希尔进入会堂，承诺让战争中的城市重新生活。新的旗帜展开，月牙围着星辰，筹备者终于正式提出以星精灵之名重建共同身份。许多精灵将它看作结束漂泊的许诺，站在会堂外的混血家属和遗迹精灵却在等待自己的位置。',
      '你仍看得见刚刚赢得民心的英雄，也看得见早先那份没有回答完的公民问题。新名字不会在一夜间改变身体，却能够改变谁被认可、谁被排除。你们必须在掌声还很响的时候提出这些具体的人。'
    ],
    first: [
      'codex star_elf',
      'codex forebears'
    ],
    choices: [
      {
        text: '让被排除的居民亲自向莉希尔陈述',
        effects: [
          'world rights +1',
          'rep hero +1'
        ],
        result: '居民进入会堂说出自己的生活与付出，莉希尔同意留下专门听取申诉的位置。这个位置仍需要有人长期守住。',
        goto: 'f_07'
      },
      {
        text: '要求先执行粮食与住处的既有安排',
        effects: [
          'world refuge +1',
          'rep commons +1'
        ],
        result: '会堂把民用粮仓和避难处重新确认下来，港口的人得到眼前可用的保障。新身份的争论还没有结束。',
        goto: 'f_07'
      }
    ]
  },
  f_07: {
    id: 'f_07',
    title: '船钟不催你',
    art: 'ev_treasure_fleet_ship',
    loc: '塞拉 · 归潮号泊位',
    text: [
      '战斗结束后，归潮号的船钟终于没有催人赶路。船员修补弹孔，居民到码头寻找回家的船。同行的人将各自想做的事告诉你，有人愿意留下重建，有人想去探望已经离岛的家属，也有人准备回到林地。',
      '你们走过的年月没有因为换了一面旗而消失。获救的人、失去的同伴和没有兑现的承诺都仍然属于这座城。接下来你能承担的事情需要与已有成果相称，不能用一个响亮的称号代替真正做得到的安排。'
    ],
    first: [
      'codex six_paths'
    ],
    choices: [
      {
        text: '与居民商量自己愿意长期承担的工作',
        effects: [
          'world rights +1'
        ],
        result: '居民说出眼前最缺的帮助，你也说明自己能够留下多久。接下来的选择有了具体的承担者。',
        goto: 'f_08'
      },
      {
        text: '与船员准备下一段自愿的航程',
        effects: [
          'world refuge +1'
        ],
        result: '船员逐一确认是否愿意继续同行，归潮号开始为新的航程补给。没有人因过去受过帮助就必须留下。',
        goto: 'f_08'
      }
    ]
  },
  f_08: {
    id: 'f_08',
    title: '把胜利留在哪里',
    art: 'ev_aelnar',
    loc: '塞拉 · 河岸',
    text: [
      '莉希尔已经取得塞拉，卡拉桑杜尔与凯德离开王都，各派关于国家的许诺开始被写进新的命令。你无法替此后的一切作保，却可以决定把这些年真正积累的力量放在哪里。',
      '若平民已经有足够权利，你可以留下议事的位置。若避难安排足够稳固，你可以守住港口。若林地仍得到照护，你可以回去保护共同的家园。归潮号也始终能够带着愿意离开的人驶向别处，保存没有被战争完全熄灭的生活。'
    ],
    choices: [
      {
        text: '留下平民能够申诉的议席',
        effects: [
          'flag canon_won',
          'flag ending_commons',
          'quest q_main done'
        ],
        goto: 'end_commons',
        req: 'world.rights >= 7',
        reqText: '平民权利至少7'
      },
      {
        text: '把救护与家属航路留在港口',
        effects: [
          'flag canon_won',
          'flag ending_harbor',
          'quest q_main done'
        ],
        goto: 'end_harbor',
        req: 'world.refuge >= 7',
        reqText: '避难保障至少7'
      },
      {
        text: '将岸地和通路交还林地聚落',
        effects: [
          'flag canon_won',
          'flag ending_groves',
          'quest q_main done'
        ],
        goto: 'end_groves',
        req: 'world.groves >= 7',
        reqText: '林地安宁至少7'
      },
      {
        text: '带愿意离开的人一起出海',
        effects: [
          'flag canon_won',
          'flag ending_exile',
          'quest q_main done'
        ],
        goto: 'end_exile'
      }
    ]
  },
  end_commons: {
    id: 'end_commons',
    title: '留下议席',
    art: 'ev_diverse_court',
    loc: '塞拉 · 公共会堂',
    text: [
      '你把多年争来的发言位置留在塞拉，新的统治者无法把所有居民当作只能等待命令的人。获释者、工匠和避难家庭进入会堂，开始为自己的住处与工作提出要求。莉希尔仍是这座城的胜者，你留下的是一处能够当面要求她回答的地方。',
      '归潮号继续往返，坐过你身边的人也会离开去生活。你没有把战争之后的危险说成已经消失，城中的等级和扩张欲望仍然存在，但今天被救下的人不必为自己的存在道歉。你在门边留了一张空椅子，等下一位有事要说的居民。'
    ],
    first: [
      'codex elissa',
      'codex coalition'
    ],
    ending: 'commons'
  },
  end_harbor: {
    id: 'end_harbor',
    title: '港口的灯',
    art: 'ev_treasure_fleet_ship',
    loc: '塞拉 · 民用港',
    text: [
      '你守住了一个可以求助的港口，归潮号和其他民船能够接走家属、运来药物，也让受伤的人有地方安睡。莉希尔的新政府承认这处安排，前往码头的人不必先属于胜利的一方。你把它交给长期住在这里的居民共同维持。',
      {
        if: 'flag.promised_family',
        text: '你当年答应过帮人寻找失散的亲人，码头边的登记簿上专门留了一页，写给仍在找人的人。'
      },
      '城墙上升起新的旗，港口的生活却仍由愿意留下的船员和照护者承担。有人修船，有人烧水，有人去更远的岛上接亲人。帝国以后仍可能走向危险，此刻亮着的灯却已替具体的人改变了归途。'
    ],
    first: [
      'codex elissa',
      'codex coalition'
    ],
    ending: 'harbor'
  },
  end_groves: {
    id: 'end_groves',
    title: '还给森林',
    art: 'ev_feyforest',
    loc: '血林 · 河口聚落',
    text: [
      '你回到血林，将战争夺走的一部分岸地和通路归还给生活在那里的人。奎内赫的长老和萨满依照自己的规矩处理聚落事务，归潮号只在获得允许的地方停靠。莉希尔取得塞拉的事实仍然存在，林地却没有因为这场胜利就失去所有声音。',
      {
        if: 'flag.promised_groves',
        text: '你当年答应过与聚落保持往来，如今岸上的人仍认得这条先问许可再靠岸的船。'
      },
      '冬季红汁继续沿树干流淌，居民重新种下幼苗，捕鱼的工具也回到河边。你沿着最早修复的那段根系走了一圈，看见新芽撑开湿土。留下的成果不会让危险永远绝迹，但它让一群人能够在自己的家里决定下一年怎样生活。'
    ],
    first: [
      'codex elissa',
      'codex coalition'
    ],
    ending: 'groves'
  },
  end_exile: {
    id: 'end_exile',
    title: '带走余火',
    art: 'ev_treasure_fleet_ship',
    loc: '塞拉外海 · 归潮号',
    text: [
      '你带着愿意离开塞拉的人出海，莉希尔的旗在岸上逐渐变小。船上有人是失去家园的居民，有人只是再不愿将生活交给不断更换的胜者。你没有答应大海另一端没有困难，只保证这次航程由登船的人自己决定。',
      '归潮号载着工具、种子和能够继续工作的双手，驶过你们曾经接走伤员的海面。有人会回到索鲁因找家属，有人希望在别处重新开炉。你保存下来的生活将在不同地方继续，不需要等帝国先为它们取一个共同的名字。'
    ],
    first: [
      'codex elissa',
      'codex coalition'
    ],
    ending: 'exile'
  }
};
