export const META = {
  id: "s1551",
  era: 1551,
  title: "同日之下",
  coin: "银钱",
  startDate: "1551年3月",
  intro: [
    "罗祆西境的山口，一边是贾达尔军团的传教士，另一边是虎人罗阇的守军。有人说只要接受光，任何种族都能获得新的生活，也有人问，不接受的人该住在哪里。",
    "你要护送的人里，两种回答都有。从1551年的药车与书箱开始，你将走过山口战争、帝国建立与使者之死，也可以亲手让这段历史转向另一条路。"
  ],
  tracks: [
    {
      key: "shelter",
      name: "民生",
      desc: "沿途居民的食物、住处、医疗与生产能力。",
      start: 5,
      min: 0,
      max: 10,
      labels: [
        "饥馑",
        "困顿",
        "维持",
        "安居",
        "充足"
      ]
    },
    {
      key: "trust",
      name: "邻里互信",
      desc: "不同种族与信仰的人能否一起生活并承担责任。",
      start: 4,
      min: 0,
      max: 10,
      labels: [
        "仇视",
        "猜忌",
        "试探",
        "相助",
        "同担"
      ]
    },
    {
      key: "pressure",
      name: "强征压力",
      desc: "军队与官署对物资、劳役和信仰的强迫程度，越低越好。",
      start: 4,
      min: 0,
      max: 10,
      labels: [
        "宽缓",
        "有限",
        "频繁",
        "严苛",
        "窒息"
      ]
    },
    {
      key: "accord",
      name: "停战根基",
      desc: "守卫、船队与地方势力能否共同维护承诺。",
      start: 2,
      min: 0,
      max: 10,
      labels: [
        "各自为战",
        "试探",
        "联络",
        "共守",
        "可信"
      ]
    }
  ],
  reputations: [
    {
      key: "legion",
      name: "贾达尔军团",
      desc: "指挥官与军中同袍对你的信任。",
      start: 0
    },
    {
      key: "faithful",
      name: "贾德信众",
      desc: "教士、皈依者与传教网络对你的看法。",
      start: 0
    },
    {
      key: "raj",
      name: "罗阇朝廷",
      desc: "国王的官署、守军与旧制度中的执行者。",
      start: 0
    },
    {
      key: "claw",
      name: "血爪家族",
      desc: "在信仰与地方前途中作选择的罗毗陀罗阇势力。",
      start: 0
    },
    {
      key: "commons",
      name: "平民",
      desc: "种地、治病、读书与生活的人。",
      start: 0
    },
    {
      key: "caravans",
      name: "商旅",
      desc: "车夫、船主、商人与沿途传信者。",
      start: 0
    }
  ],
  origins: [
    {
      id: "book",
      name: "军团书卷兵",
      region: "军团西境补给站",
      nationName: "罗祆与布勒瓦尔",
      blurb: "你替贾达尔军团押送教义书与伤药。路上的每个人都想知道，你带来的是一扇打开的门，还是新的命令。",
      tags: [
        "军旅",
        "书籍",
        "护送"
      ],
      startScene: "p_book_01",
      start: {
        rep: {
          legion: 1,
          faithful: 1
        },
        world: {

        },
        flags: [],
        items: {
          healing_potion: 2,
          bandage: 2
        },
        gold: 60
      }
    },
    {
      id: "clerk",
      name: "雄流城书吏",
      region: "雄流城学苑分院",
      nationName: "罗祆与布勒瓦尔",
      blurb: "你在王后支持的学苑做事，知道一项好法令经过官署以后会怎样变样。丢失的药把你带到西境商路。",
      tags: [
        "官署",
        "学苑",
        "运河"
      ],
      startScene: "p_clerk_01",
      start: {
        rep: {
          raj: 1,
          commons: 1
        },
        world: {

        },
        flags: [],
        items: {
          healing_potion: 2,
          bandage: 2
        },
        gold: 60
      }
    },
    {
      id: "convert",
      name: "归信者后人",
      region: "西境皈依者聚落",
      nationName: "罗祆与布勒瓦尔",
      blurb: "你在因皈依而获得新生活的群落长大。你珍惜那束光，也不愿再有人以证明忠诚的名义拿走亲人的记忆。",
      tags: [
        "群落",
        "誓言",
        "远行"
      ],
      startScene: "p_convert_01",
      start: {
        rep: {
          faithful: 1,
          caravans: 1
        },
        world: {

        },
        flags: [],
        items: {
          healing_potion: 2,
          bandage: 2
        },
        gold: 60
      }
    }
  ],
  factions: [
    {
      id: "light",
      name: "光明同路人",
      motto: "让人愿意加入，才让光走得更远。",
      blurb: "你认可贾德教跨越种族的承诺，愿意让接纳成为真实的行为。",
      tags: [
        "光明同路人"
      ],
      start: {
        rep: {
          faithful: 1
        },
        world: {
          trust: 1
        },
        flags: []
      }
    },
    {
      id: "home",
      name: "城与田的守护者",
      motto: "先让人能回家，再谈他们该信什么。",
      blurb: "你先保护共同生活的人，要求任何信仰与政权都承担实际责任。",
      tags: [
        "城与田的守护者"
      ],
      start: {
        rep: {
          commons: 1
        },
        world: {
          shelter: 1
        },
        flags: []
      }
    },
    {
      id: "duty",
      name: "军令执行者",
      motto: "命令应当保护服从它的人。",
      blurb: "你相信能兑现的指挥与承诺，反对把同袍留在命令造成的空隙里。",
      tags: [
        "军令执行者"
      ],
      start: {
        rep: {
          legion: 1
        },
        world: {
          accord: 1
        },
        flags: []
      }
    }
  ],
  premades: [
    {
      id: "nusaiba",
      name: "努赛芭",
      gender: "f",
      race: "human",
      cls: "fighter",
      subclass: "fighter_company",
      background: "soldier",
      abil: {
        str: 15,
        dex: 13,
        con: 14,
        int: 9,
        wis: 11,
        cha: 13
      },
      profs: [
        "athletics",
        "perception"
      ],
      portrait: "gen_human_knight_f",
      blurb: "护送伤员的老兵，知道军令怎样保护人，也见过军令怎样被误用。",
      bio: "护送伤员的老兵，知道军令怎样保护人，也见过军令怎样被误用。这次你带着自己的经历上路，接下来如何使用它，由你决定。",
      tags: [
        "本作虚构"
      ],
      origins: [
        "book"
      ],
      subrace: "bulwari"
    },
    {
      id: "devapala",
      name: "提婆波罗",
      gender: "m",
      race: "human",
      cls: "wizard",
      subclass: "wizard_council",
      background: "scholar",
      abil: {
        str: 8,
        dex: 13,
        con: 15,
        int: 16,
        wis: 13,
        cha: 10
      },
      profs: [
        "arcana",
        "history"
      ],
      portrait: "gen_human_mage_m",
      blurb: "替军团修补抄本的法师，希望文字不只属于有资格进学苑的人。",
      bio: "替军团修补抄本的法师，希望文字不只属于有资格进学苑的人。这次你带着自己的经历上路，接下来如何使用它，由你决定。",
      tags: [
        "本作虚构"
      ],
      origins: [
        "book"
      ],
      subrace: "raheni"
    },
    {
      id: "sanjaya",
      name: "僧阇耶",
      gender: "m",
      race: "human",
      cls: "rogue",
      subclass: "rogue_shadowhand",
      background: "scribe",
      abil: {
        str: 8,
        dex: 15,
        con: 14,
        int: 15,
        wis: 13,
        cha: 10
      },
      profs: [
        "investigation",
        "stealth"
      ],
      portrait: "gen_human_rogue_m",
      blurb: "熟悉官署侧门的书吏，替进不了正门的人寻找愿意听见的耳朵。",
      bio: "熟悉官署侧门的书吏，替进不了正门的人寻找愿意听见的耳朵。这次你带着自己的经历上路，接下来如何使用它，由你决定。",
      tags: [
        "本作虚构"
      ],
      origins: [
        "clerk"
      ],
      subrace: "raheni"
    },
    {
      id: "rashina",
      name: "拉希娜",
      gender: "f",
      race: "human",
      cls: "bard",
      subclass: "bard_troubadour",
      background: "artisan",
      abil: {
        str: 8,
        dex: 14,
        con: 14,
        int: 11,
        wis: 13,
        cha: 15
      },
      profs: [
        "performance",
        "persuasion"
      ],
      portrait: "gen_human_rogue_f",
      blurb: "学苑的歌者与修具工，会把难懂的文辞讲成孩子听得明白的故事。",
      bio: "学苑的歌者与修具工，会把难懂的文辞讲成孩子听得明白的故事。这次你带着自己的经历上路，接下来如何使用它，由你决定。",
      tags: [
        "本作虚构"
      ],
      origins: [
        "clerk"
      ],
      subrace: "raheni"
    },
    {
      id: "ashrat",
      name: "阿什拉特",
      gender: "m",
      race: "gnoll",
      cls: "ranger",
      subclass: "ranger_falah",
      background: "hunter",
      abil: {
        str: 15,
        dex: 15,
        con: 15,
        int: 8,
        wis: 12,
        cha: 10
      },
      profs: [
        "survival",
        "perception"
      ],
      portrait: "gnoll_grand_captain",
      blurb: "沿商路长大的猎手，珍惜家族的归信选择，却不愿永远接受额外的怀疑。",
      bio: "沿商路长大的猎手，珍惜家族的归信选择，却不愿永远接受额外的怀疑。这次你带着自己的经历上路，接下来如何使用它，由你决定。",
      tags: [
        "本作虚构"
      ],
      origins: [
        "convert"
      ]
    },
    {
      id: "belkesh",
      name: "贝尔凯什",
      gender: "f",
      race: "gnoll",
      cls: "paladin",
      subclass: "paladin_righteous",
      background: "acolyte",
      abil: {
        str: 17,
        dex: 10,
        con: 15,
        int: 8,
        wis: 12,
        cha: 13
      },
      profs: [
        "religion",
        "athletics"
      ],
      portrait: "gnoll_commandant_f",
      blurb: "把接纳当作行动责任的誓约者，愿意为不赞同自己的人挡住一刀。",
      bio: "把接纳当作行动责任的誓约者，愿意为不赞同自己的人挡住一刀。这次你带着自己的经历上路，接下来如何使用它，由你决定。",
      tags: [
        "本作虚构"
      ],
      origins: [
        "convert"
      ]
    }
  ],
  companions: {
    layena: {
      id: "layena",
      name: "莱耶娜",
      gender: "f",
      race: "harpy",
      cls: "ranger",
      subclass: "ranger_falah",
      abil: {
        str: 10,
        dex: 17,
        con: 13,
        int: 12,
        wis: 14,
        cha: 9
      },
      profs: [
        "survival",
        "perception",
        "stealth"
      ],
      equip: {
        weapon: "longbow",
        armor: "leather",
        offhand: null,
        trinket: null
      },
      portrait: "harpy_grand_captain_f",
      blurb: "替商旅传信的鹰身女妖，希望飞得快的人记得等一等地上的家人。"
    },
    kamala: {
      id: "kamala",
      name: "迦摩罗",
      gender: "f",
      race: "human",
      subrace: "raheni",
      cls: "cleric",
      subclass: "cleric_regent",
      abil: {
        str: 10,
        dex: 12,
        con: 14,
        int: 15,
        wis: 16,
        cha: 8
      },
      profs: [
        "medicine",
        "insight",
        "religion"
      ],
      equip: {
        weapon: "mace",
        armor: "chain_shirt",
        offhand: "shield",
        trinket: null
      },
      portrait: "gen_human_mage_f",
      blurb: "从雄流城学苑来的医者，坚持病床不该要求患者先交出自己的信仰。"
    },
    sahrek: {
      id: "sahrek",
      name: "沙雷克",
      gender: "m",
      race: "gnoll",
      cls: "cleric",
      subclass: "cleric_sun",
      abil: {
        str: 12,
        dex: 8,
        con: 14,
        int: 12,
        wis: 15,
        cha: 14
      },
      profs: [
        "religion",
        "history",
        "persuasion"
      ],
      equip: {
        weapon: "quarterstaff",
        armor: "chain_shirt",
        offhand: null,
        trinket: null
      },
      portrait: "gnoll_theologian",
      blurb: "带着书走向村庄的豺狼人教士，愿意把信仰讲清，也愿意回答拒绝者的问题。"
    },
    viraj: {
      id: "viraj",
      name: "毗罗阇",
      gender: "m",
      race: "harimari",
      subrace: "royal_harimari",
      cls: "fighter",
      subclass: "fighter_company",
      abil: {
        str: 17,
        dex: 12,
        con: 14,
        int: 10,
        wis: 13,
        cha: 9
      },
      profs: [
        "athletics",
        "intimidation",
        "perception"
      ],
      equip: {
        weapon: "longsword",
        armor: "chain_mail",
        offhand: "shield",
        trinket: null
      },
      portrait: "harimari_commandant",
      blurb: "回到战地寻找旧部的虎人老兵，守护王国也要求命令承担人的生命。"
    }
  },
  quests: {
    q_main: {
      title: "同日之下",
      desc: "护送书、药与人走过一场改变罗祆的征服。",
      stages: [
        "在出身地完成护送准备。",
        "在共市安置不同身份的伤者。",
        "前往山剌山口建立救护通路。",
        "在平原战乱中保护居民。",
        "接应加马克里特的伤者或改变大战。",
        "在雄流城完成承诺。",
        "决定今后的生活。"
      ],
      doneText: "你亲手完成了自己选择的道路，留下的人与事会继续影响这个世界。"
    },
    q_shelter: {
      title: "不问祷词的门",
      desc: "让救护成为不以改宗作交换的帮助。",
      stages: [
        "在共市开设救护屋。",
        "保护医者与患者的选择。",
        "在新朝接管时保住这扇门。"
      ],
      doneText: "救护屋继续接诊，病人无需用信仰换取病床。"
    },
    q_pass: {
      title: "山口与河道",
      desc: "在战争中建立可用的粮道与撤伤路。",
      stages: [
        "取得两军救护约定。",
        "保住渡口并追查被换走的粮。",
        "带伤者离开已经打开的山口。"
      ],
      doneText: "你带着救护队走过山口，记下了哪些承诺确实有人执行。"
    },
    q_layena: {
      title: "落地的人",
      desc: "帮助莱耶娜的家属安全离开被扣押的安置棚。",
      stages: [
        "听她说明家属的情况。",
        "前往关外安置棚。",
        "让家属离开，不将他们交作人质。"
      ],
      doneText: "莱耶娜的家人平安离开安置棚。"
    },
    q_kamala: {
      title: "病床不收誓言",
      desc: "保留迦摩罗不强迫患者归信的医疗原则。",
      stages: [
        "与迦摩罗约定查访药源，随队或分头照看病房。",
        "查明药物条件。",
        "拒绝将出院与宣誓绑定。"
      ],
      doneText: "病人可以留下自己的信仰，迦摩罗继续行医。"
    },
    q_sahrek: {
      title: "替自己说话",
      desc: "让沙雷克自己表达信仰，不被拿去作为交易。",
      stages: [
        "让沙雷克加入。",
        "在审问棚拒绝人质交换。",
        "保护俘虏自由选择是否祈祷。"
      ],
      doneText: "沙雷克保住表达与拒绝的权利，也把它用在别人身上。"
    },
    q_viraj: {
      title: "带他们回来",
      desc: "替毗罗阇寻找并接回仍困在战阵里的旧部。",
      stages: [
        "让毗罗阇加入。",
        "寻找旧军旗。",
        "拒绝以旧部换取快捷通行。"
      ],
      doneText: "那些曾经守约的士兵回到了可以得到医治的地方。"
    },
    q_rewrite: {
      title: "山河盟约",
      desc: "以共同守卫、船队与接防联络改变加马克里特的结局。",
      stages: [
        "兑现三项准备。",
        "站入右翼，亲自面对贾达尔。",
        "取得决定性的胜利并落实盟约。"
      ],
      doneText: "你亲手击败贾达尔，阻止了原本的统一征服。"
    }
  },
  chapters: [
    {
      title: "军团书卷兵",
      note: "按这一章的历史状态补齐等级与同伴。",
      scene: "p_book_01",
      effects: [
        "level 1",
        "gold +150"
      ]
    },
    {
      title: "雄流城书吏",
      note: "按这一章的历史状态补齐等级与同伴。",
      scene: "p_clerk_01",
      effects: [
        "level 1",
        "gold +150"
      ]
    },
    {
      title: "归信者后人",
      note: "按这一章的历史状态补齐等级与同伴。",
      scene: "p_convert_01",
      effects: [
        "level 1",
        "gold +150"
      ]
    },
    {
      title: "第一幕 · 允许留下的人",
      note: "按这一章的历史状态补齐等级与同伴。",
      scene: "a1_01",
      effects: [
        "level 2",
        "gold +150"
      ]
    },
    {
      title: "第二幕 · 退回来的军令",
      note: "按这一章的历史状态补齐等级与同伴。",
      scene: "a2_01",
      effects: [
        "level 4",
        "gold +150",
        "flag queen_dead",
        "companion +layena",
        "companion +kamala",
        "companion +sahrek",
        "companion +viraj"
      ]
    },
    {
      title: "第三幕 · 右翼的空位",
      note: "按这一章的历史状态补齐等级与同伴。",
      scene: "a3_01",
      effects: [
        "level 6",
        "gold +150",
        "flag queen_dead",
        "flag ray_fallen",
        "companion +layena",
        "companion +kamala",
        "companion +sahrek",
        "companion +viraj"
      ]
    },
    {
      title: "终章 · 门开以后",
      note: "按这一章的历史状态补齐等级与同伴。",
      scene: "f_01",
      effects: [
        "level 8",
        "gold +150",
        "flag queen_dead",
        "flag ray_fallen",
        "flag king_dead",
        "companion +layena",
        "companion +kamala",
        "companion +sahrek",
        "companion +viraj"
      ]
    },
    {
      title: "凡人改写 · 山河盟约",
      note: "按这一章的历史状态补齐等级与同伴。",
      scene: "rw_01",
      effects: [
        "level 5",
        "gold +150",
        "flag queen_dead",
        "flag oath_guard",
        "flag river_fleet",
        "flag claw_contact",
        "companion +layena",
        "companion +kamala",
        "companion +sahrek",
        "companion +viraj"
      ]
    },
    {
      title: "神的改写 · 同日之下",
      note: "按这一章的历史状态补齐等级与同伴。",
      scene: "gd_01",
      effects: [
        "level 4",
        "gold +150",
        "flag gd_from_a1",
        "companion +layena",
        "companion +kamala",
        "companion +sahrek",
        "companion +viraj"
      ]
    }
  ],
  endings: {
    shelter: {
      title: "无誓之屋",
      subtitle: "在新帝国里保住一扇不问信仰的门",
      text: [
        "1562年贾德帝国建立，贾达尔于1563年去世。你没有改变这条正史，却让雄流城里一扇门不再以信仰筛选需要帮助的人。病人来时说明伤处，离开时可以保留自己的祷词。",
        "院里仍会缺药，邻居也仍会争论，你留下的人手与已有许可使这些争论不能轻易变成逐客令。十多年前坐在药车上的孩子，已经能独自照看新来的人。",
        "你把门钥匙交给轮值的医者，自己去接河埠送来的下一副担架。"
      ],
      art: "ev_anb_global_trade"
    },
    pilgrim: {
      title: "光照旅途",
      subtitle: "把光带到愿意聆听的人面前",
      text: [
        "1562年贾德帝国建立，贾达尔于1563年去世。你走进这个新帝国的道路，向愿意听的人讲述贾德教，也向同样的听众说明你见过的强迫怎样伤害人。",
        "你带着书，带着药，却不把两者锁在同一项交换里。有的村人留下听完，有的领药便回家，下次见面时仍认得你的车。信仰通过这些具体的相遇继续传播。",
        "一个孩子追上商队，问能否借书给仍守旧信的父亲，你把最容易读懂的一册递给了他。"
      ],
      art: "ev_anb_global_trade"
    },
    steward: {
      title: "新朝旧渠",
      subtitle: "让学校与水渠渡过王朝的交接",
      text: [
        "1562年贾德帝国建立，贾达尔于1563年去世。你进入新朝的官署，用曾经走过村仓与战场的经验保住学校、灌溉和可申诉的门。新的国号没有抹掉这些旧生活。",
        "你无法替所有地方作主，却能让辖下的药车不再反复被同一道命令拦住，让有实际工具的教师到乡间去。旧朝的捐助牌留下，新信徒的孩子也坐在教室里。",
        "下一份公文送来时，你先问执行它的人会到谁家门口，再拿起笔决定是否准行。"
      ],
      art: "ev_anb_global_trade"
    },
    exile: {
      title: "渡河以后",
      subtitle: "陪离乡的人建立新的共同生活",
      text: [
        "1562年贾德帝国建立，贾达尔于1563年去世。你与离乡的人渡河定居，保留不同信仰的家庭在同一处生活的选择。离开都城没有抹去你在战地救下的人。",
        "新住处先修井，再搭屋，车夫教不会赶车的人修轮条。来客能讲自己的神，也必须尊重邻人的门。你们用已经实践过的共同守护，约束这一片不大的地方。",
        "春天第一次分种时，孩子们跑到每一户家里问还缺什么，你跟在车旁，看着他们把下一程路走出来。"
      ],
      art: "ev_anb_global_trade"
    },
    mortal: {
      title: "山河盟约",
      subtitle: "在加马克里特亲手改变历史",
      text: [
        "1562年的统一征服帝国没有建立。你在加马克里特亲手击败贾达尔的突击，保住了赫曼特森和本来将随败局死去的许多人，迫使两位统帅接受山河盟约。罗祆没有被一面军旗吞并，信仰也不再成为居留、学习与通行的交换条件。",
        "贾德教继续沿商路传播，许多人仍自愿加入。讲经者可以到一座村庄，却不能把拒绝听讲的人赶出家门。旧罗阇保留一部分制度，也必须让公共服务向从前被挡在门外的人开放。这些改变由守卫、船工、教师与居民实际执行。",
        "1563年贾达尔走到生命尽头，追随者记得他的勇气与教义，也记得他在你面前收回过征服的命令。你没有靠杀死他来证明新的道路存在，后来的孩子已经能亲自走在那条道路上。",
        "许多年后，人们讲起加马克里特，会先讲骑兵怎样停住，再讲停下以后谁回了家。你的名字被留在这些讲述里，伴着一项任何人都能明白的事实：当时有人亲手把历史转向了另一边。"
      ],
      art: "ev_anb_global_trade"
    },
    divine: {
      title: "同日之下",
      subtitle: "让征服停止，让选择属于每个人",
      text: [
        "1562年原本会建立的统一征服帝国没有出现。你亲自停止贾达尔的军队，也解除旧罗阇以武力强迫居民的权力，让各地有能力决定自己的归属。不同种族与信仰的人不用再交出回答，才能保住家、病床与道路。",
        "贾德教仍然传播，听众也仍会被关于光的教义打动。传播它的人从此要面对真实的同意与拒绝，旧太阳祭司和高等哲学的教师同样不能借家族与制度惩罚改变信仰者。你的胜利保障了人们可以互相争论，而不被争论夺走生活。",
        "{?flag.king_dead:赫曼特森已经战死，家属与旧部在安全的地方安葬死者，恢复的家园没有抹去他们失去亲人的记忆。|赫曼特森没有死在原本的大会战中，他必须与地方代表一起履行约定，让生还带来的责任继续受到监督。}{?flag.ray_fallen:罗耶瓦沙帕尔在陷落后得到重建，流散者回来认领自己的住处。|罗耶瓦沙帕尔没有经历那场陷落，居民在完整的屋檐下迎接新的生活。}",
        "几十年后，孩子们在共同修的桥上看商队经过，会听见许多种祷词。他们知道桥为什么不再拦下其中任何一种，也知道曾有一个人走到军队面前，让世上强大的统帅必须停下。"
      ],
      art: "load_10",
      divine: true
    }
  },
  endingScenes: {
    shelter: "end_shelter",
    pilgrim: "end_pilgrim",
    steward: "end_steward",
    exile: "end_exile",
    mortal: "rw_end",
    divine: "gd_end"
  },
  epilogues: [
    {
      if: "flag.canon_done && flag.empire_founded && flag.jaddar_dead && !flag.rw_won && !flag.gd_won && flag.ending_shelter",
      title: "十年后的门",
      text: [
        "十年后，救护院的医者换过几人，病人仍按伤情得到床位。帝国的官员也会来求医，必须遵守同一套不以祷词换药的规矩。"
      ]
    },
    {
      if: "flag.canon_done && flag.empire_founded && flag.jaddar_dead && !flag.rw_won && !flag.gd_won && flag.ending_pilgrim",
      title: "远处的听众",
      text: [
        "十余年后，沿路聚落仍有许多人自愿归信，也有旧祭司与讲经者互借院子。你留下的传教队带着分开的书箱与药箱，听众可以只取自己需要的一种。"
      ]
    },
    {
      if: "flag.canon_done && flag.empire_founded && flag.jaddar_dead && !flag.rw_won && !flag.gd_won && flag.ending_steward",
      title: "第二代教师",
      text: [
        "二十年后，新帝国的学苑里同时记着王后的捐助与新来的工匠。你要求保留的公共课程没有被换成一套只赞颂统治者的颂词。"
      ]
    },
    {
      if: "flag.canon_done && flag.empire_founded && flag.jaddar_dead && !flag.rw_won && !flag.gd_won && flag.ending_exile",
      title: "另一岸的春天",
      text: [
        "三十年后，最初同行的离乡者已经老去，新的孩子住进他们合力修建的屋。有人重新渡河做生意，也有人留在本地，去留都不再被当作背叛。"
      ]
    },
    {
      if: "flag.canon_done && flag.empire_founded && flag.jaddar_dead && !flag.rw_won && !flag.gd_won && flag.seed_repaid",
      title: "还回去的种子",
      text: [
        "沿河的村庄按时收到种粮，下一季没有因战时短缺而荒废。村人知道这批种子是谁答应送回，也知道船主真的走完了那一程。"
      ]
    },
    {
      if: "flag.canon_done && flag.empire_founded && flag.jaddar_dead && !flag.rw_won && !flag.gd_won && flag.graves_known",
      title: "家属找得到的路",
      text: [
        "家属后来沿着你们留下的路径回到墓地，能认出自己的亲人。战争没有因此变轻，失去的人却没有被新国号和胜利庆典抹掉。"
      ]
    },
    {
      if: "flag.rw_won",
      title: "十年后的渡口",
      text: [
        "十年后，船队仍在同一条河上运粮与运人。不同城市承认山河盟约，船主不必为哪一位统帅先登岸而交出所有船，伤者得到的床位也不依赖军旗。"
      ]
    },
    {
      if: "flag.rw_won",
      title: "二十年后的学苑",
      text: [
        "共同学苑收下来自各族与各教的孩子，课程教修渠、医治与读写。赫曼特森活过了原本的战役，按盟约留下能够被普通居民实际使用的学校与申诉门。"
      ]
    },
    {
      if: "flag.rw_won",
      title: "三十年后的讲经者",
      text: [
        "贾达尔死后，教士仍讲他的光与使命，也必须讲他在加马克里特接受过的败局与退兵。贾德教继续传播，任何人都不能把你的胜利解释成下一轮强迫征服的许可。"
      ]
    },
    {
      if: "flag.rw_won",
      title: "没有分裂的那座帝国",
      text: [
        "后来的地图上没有1562年那个统一征服帝国，也没有从它内部发生的那场东西内战。新的地方联盟会争论与协商，你亲手终止的征服却没有换个名字重新吞回各城。"
      ]
    },
    {
      if: "flag.rw_won && flag.rw_blade",
      title: "盾边的伤",
      text: [
        "你的护臂留着使者刀锋的刻痕，后来训练守卫时，人们会让新兵摸一摸那道伤。传说没有把胜利写得毫不费力，正因此更能说明准备与亲自行动的分量。"
      ]
    },
    {
      if: "flag.gd_won",
      title: "十年后的城市",
      text: [
        "十年后，各城保留自己的治理与信仰选择，通往外地的路不再因祷词不同关闭。你夺走的是用军队强迫整座城的权力，留下的是人们能共同维护的生活。"
      ]
    },
    {
      if: "flag.gd_won",
      title: "二十年后的医者",
      text: [
        "医者沿河互通药物与学生，病床不检查教籍。曾经的士兵在年老时也来到这些院子，得到同样的照料，知道那场被你停止的战争没有换成对另一群人的报复。"
      ]
    },
    {
      if: "flag.gd_won",
      title: "三十年后的光",
      text: [
        "太阳信徒仍在不同种族中找到愿意聆听的人。教士会讲述你的神迹，也必须承认站起来离开的人同样受到保护，信仰因此不再依附一次强制的征服。"
      ]
    },
    {
      if: "flag.gd_won",
      title: "桥上的孩子",
      text: [
        "几十年后，曾经可能成为冲锋通道的地方建起了公共道路。孩子们在桥上看货船经过，用自己的声音讲起当年是谁让统帅放下刀，不需要先学会害怕另一面旗。"
      ]
    },
    {
      if: "flag.gd_won && !flag.queen_dead",
      title: "王后仍在的那一天",
      text: [
        "你行动时，吉拉尚在人世。她亲眼见到学校与改革不必等一场征服来决定命运，余下的岁月继续用在教育与公共生活上。神迹没有要求她成为不老的象征。"
      ]
    },
    {
      if: "flag.gd_won && flag.queen_dead",
      title: "白布下的椅子",
      text: [
        "吉拉在你介入以前已经去世，白布下的椅子没有重新坐上一个被假装从未死亡的人。她资助的学校得到保护，教师与学生仍能认真记住她做过的事。"
      ]
    },
    {
      if: "flag.gd_won && flag.king_dead",
      title: "已经倒下的王旗",
      text: [
        "赫曼特森已经死在你到来之前。你保住并重建了幸存者的家园，也让他的家属与士兵有地方哀悼，胜利没有抹去这段无法假装未曾发生的过去。"
      ]
    },
    {
      if: "flag.gd_won && !flag.king_dead",
      title: "活过战场的人",
      text: [
        "赫曼特森活过了原本将夺走他的大会战，旧朝也必须接受不以身份与信仰压迫居民的约束。他的生还意味着还有责任要完成，不意味着旧权力原样归还。"
      ]
    },
    {
      if: "flag.gd_won && is.immortal",
      title: "未改的面容",
      text: [
        "很多年后，你再走进那间院子，最初守门的孩子已经在教孙辈识字。你的面容没有变，院门的规矩也仍按当年兑现的承诺执行。"
      ]
    },
    {
      if: "party.layena && (flag.layena_family_safe || flag.gd_won)",
      title: "莱耶娜的后来",
      text: [
        "她继续在各地传信，特意给不能飞的家人留出地面的路。"
      ]
    },
    {
      if: "flag.layena_left",
      title: "莱耶娜留下的地方",
      text: [
        "你们在一次具体的选择后分开。莱耶娜继续守护当时决定留下照看的那些人，后来的道路没有假装这次离别从未发生。"
      ]
    },
    {
      if: "!flag.kamala_left && quest.q_kamala > 0 && (flag.clinic_free || flag.gd_won)",
      title: "迦摩罗的后来",
      text: [
        "她的病房继续接收不同信仰的人，学生先学问伤处，再学认识药名。"
      ]
    },
    {
      if: "flag.kamala_left",
      title: "迦摩罗留下的地方",
      text: [
        "你们在一次具体的选择后分开。迦摩罗继续守护当时决定留下照看的那些人，后来的道路没有假装这次离别从未发生。"
      ]
    },
    {
      if: "party.sahrek && (flag.sahrek_vouched || flag.gd_won)",
      title: "沙雷克的后来",
      text: [
        "他自己讲述信仰，也认真听见拒绝者的问题，书不再是替别人证明宽容的道具。"
      ]
    },
    {
      if: "flag.sahrek_left",
      title: "沙雷克留下的地方",
      text: [
        "你们在一次具体的选择后分开。沙雷克继续守护当时决定留下照看的那些人，后来的道路没有假装这次离别从未发生。"
      ]
    },
    {
      if: "party.viraj && (flag.viraj_comrades || flag.gd_won)",
      title: "毗罗阇的后来",
      text: [
        "{?flag.viraj_comrades:他与被接回的旧部共同教人守阵|他与能够自由来往的旧日同袍一起教人守阵}，训练的最后一课始终是怎样把伤者带回来。"
      ]
    },
    {
      if: "flag.viraj_left",
      title: "毗罗阇留下的地方",
      text: [
        "你们在一次具体的选择后分开。毗罗阇继续守护当时决定留下照看的那些人，后来的道路没有假装这次离别从未发生。"
      ]
    },
    {
      if: "flag.rw_won && flag.rw_patrol",
      title: "巡路人的来信",
      text: [
        "十多年后，各地申诉庭仍定期给行医路上的你寄信。你会在回信里追问被拒绝的人后来去了哪里，也会绕路探望旧案中的家庭，留下的巡守办法因此继续受到活人的质询。"
      ]
    },
    {
      if: "flag.rw_won && flag.rw_teachers",
      title: "接过盾的人",
      text: [
        "十多年后，第一批受你训练的护路人已经带出自己的学生。他们在不同信仰的家庭轮流食宿，遇到争执时先请当事人到场，再决定该怎样保护道路，旧时的盟约由此有了新的实践者。"
      ]
    },
    {
      if: "flag.gd_won && flag.gd_travel",
      title: "远路上的饭桌",
      text: [
        "多年后，你仍常在商路上的小院借宿。当地人自行处理议事、修桥与教学，来信请你停留时，也敢说哪些事已经能够自己做好。你的足迹向远方延伸，共市救护屋的院子始终留着一张回来吃饭的椅子。"
      ]
    },
    {
      if: "flag.gd_won && flag.gd_stayed",
      title: "院子的四季",
      text: [
        "多年后，共市救护屋的树已遮住半个院子。你看着孩子离开、学成、回来探望，参与的是饭菜、屋顶和课程这些日常决定。人们仍记得你曾拦住军队，也知道可以敲门请你一起吃晚饭。"
      ]
    },
    {
      if: "origin == 'book' && visited.a1_01",
      title: "留白的那一栏",
      text: [
        "共市的医者始终没有补上名册中的信仰栏。后来接诊的人增多，她请新来的学徒先问伤处，再问从哪条路来。她常用的药具留在门边，经过的车夫知道，愿不愿念祷词都能在这里停下求医。"
      ]
    }
  ],
  flagNotes: {
    oath_guard: "已在学舍前组织保护所有居民的共同守卫",
    river_fleet: "已用现钱或运粮合同落实薪饷，建立应召救伤船队",
    claw_contact: "已保护改宗军人并取得血爪接防联络",
    queen_dead: "吉拉王后已于1555年去世",
    ray_fallen: "罗耶瓦沙帕尔已经在1561年陷落",
    king_dead: "赫曼特森及其子嗣已在加马克里特战死",
    empire_founded: "1562年贾德帝国已经宣布成立",
    jaddar_dead: "1563年贾达尔已经去世",
    rw_won: "主角已在阵前亲手击败贾达尔并阻止统一征服",
    gd_won: "主角已完成决定性神迹并终止两方以军队强迫居民",
    gd_from_a1: "神格线从王后尚在世的第一幕进入",
    gd_from_a2: "神格线从山口撤军前进入，王后已死",
    gd_from_a3: "神格线从右翼撤离前进入，城已陷落国王尚活",
    gd_from_f: "神格线从首都交接前进入，王后与国王已死",
    rw_late: "凡人线由第三幕最后入口进入，承认此前城市已陷落",
    a1_god_camp: "主角以神力打开安置棚，所有被扣作人质的家属已离开",
    a1_god_fire: "主角以神力保住整座救护屋与其中所有伤员",
    a2_god_bridge: "主角以神力稳住支流木桥，全部人车安全通过",
    a3_god_column: "主角以神力拦停追骑，整列伤兵已安全抵岸",
    canon_done: "已在四个正史结局之一完成自己的生活选择",
    cavalry_read: "已辨清军团骑兵佯退、回转与侧击的战法",
    clinic_free: "已经拒绝以出院宣誓换取病房药物",
    ending_exile: "选择陪离乡者渡河建立新生活",
    ending_pilgrim: "选择以书与药走上自愿传教的道路",
    ending_shelter: "选择经营不问信仰的救护屋",
    ending_steward: "选择进入新朝维护学苑、水渠与公共生活",
    ford_marked: "已标出安全撤伤水道并保留侧面阻骑木桩",
    grain_fraud: "已找到种粮被转卖的证据或可核查线索",
    graves_known: "已经安置并标明普通死者，让家属能重新找到",
    herald_heard: "贾达尔已当面听过玩家对强迫归信的质问",
    kamala_left: "迦摩罗因玩家接受病房宣誓条件而离队",
    layena_family_safe: "莱耶娜的家属已全部脱离扣押",
    layena_left: "莱耶娜因家属被交作送信人质而离队",
    p_book_god_rescue: "书卷兵序章中以神力救回落水孩子和药箱",
    p_clerk_god_rescue: "书吏序章中以神力保住失火档案室的学生与卷宗",
    p_convert_god_rescue: "归信者序章中以神力举回翻车并救出老人孩子",
    queen_school_kept: "王后死后仍组织教师接续原有公共课程",
    rw_blade: "在凡人决战中选择承受刀伤并亲手夺刀的打法",
    sahrek_left: "沙雷克被交作通行担保后留在审问棚，已离队",
    sahrek_vouched: "已拒绝用沙雷克换通行并保护其发言权",
    school_open: "山路公共课程已为外来家庭保留座位",
    seed_debt: "战时使用过村民麦种，需要战后补还",
    seed_repaid: "已将欠下或援助的种粮实际送回沿河村庄",
    uprising_scheme: "已听见郡陀揭管事借起义与撤军谋取军职的打算",
    viraj_comrades: "毗罗阇的旧部已从战阵中接回救护队",
    viraj_left: "玩家用旧部换通行后，毗罗阇留守旧部并离队",
    weaver_saved: "共市织工已从强迫触火的暴乱中被救下",
    well_witness: "井工答应保留关口滥收费的实际证据",
    rw_patrol: "选择留下共同巡守与申诉办法，自己继续行医送药",
    rw_teachers: "选择亲自训练下一批共同护路人",
    gd_travel: "选择在神线胜利后继续旅行救助",
    gd_stayed: "选择在神线胜利后留居共市救护院",
    grain_testimony: "已收下村仓收条、粮袋结记与船主证言，可当面交叉核对。",
    rw_god_prepared: "缺少准备时，神已补齐自愿援力并订立当前约定，三项准备因此持久成立，但不表示过去的个人担保、付费或护卫行动已经发生。"
  },
};
