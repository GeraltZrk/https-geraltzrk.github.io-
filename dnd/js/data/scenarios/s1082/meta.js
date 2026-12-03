export const META = {
  "id": "s1082",
  "era": 1082,
  "title": "日尽之城",
  "coin": "钱",
  "startDate": "1082年2月12日",
  "intro": [
    "1082年，凤凰帝国的东征已经持续了几十年。皇子埃利扎尔刚在盖邦的战事中失利，贾赫撤去他的继承资格，将新的进军交给工程将领多伦多尔。北面的仙界曾经挡住过帝国，这次军队换了一条路。",
    "你从军营、山门或渡口走向同一个前营。将军需要会修桥、会交涉、敢于率先冲阵的人，沿途居民也需要有人替他们争取屋舍与田地。升迁和报酬都是真的，军队向东走得越远，你答应过的人就越难只靠一位熟识的军官得到保护。",
    "十四年后，帝国将围住烟河入海口的天楼。你可以亲手为它夺下一座城，也可以使不同地方的承诺合为足够强的力量，在皇帝面前终止这场征服。"
  ],
  "tracks": [
    {
      "key": "advance",
      "name": "帝国攻势",
      "desc": "凤凰军团能否把胜利变为持续推进。数值高表示进攻准备充分，不自动替代已发生的历史。",
      "start": 5,
      "min": 0,
      "max": 10,
      "labels": [
        "停滞",
        "受阻",
        "推进",
        "强盛",
        "势不可挡"
      ]
    },
    {
      "key": "supply",
      "name": "军民供给",
      "desc": "沿线军队与居民能够取得粮食、船材和药物的程度。",
      "start": 5,
      "min": 0,
      "max": 10,
      "labels": [
        "断绝",
        "匮乏",
        "维持",
        "充足",
        "有余储备"
      ]
    },
    {
      "key": "accord",
      "name": "地方共约",
      "desc": "仙界、港口和烟河城市愿意共同承担承诺的程度。",
      "start": 3,
      "min": 0,
      "max": 10,
      "labels": [
        "各自为战",
        "互疑",
        "来往",
        "协作",
        "共同守约"
      ]
    },
    {
      "key": "folk",
      "name": "居民生计",
      "desc": "战争中的居民能否保有住处、田地、作坊和家人。",
      "start": 5,
      "min": 0,
      "max": 10,
      "labels": [
        "流离",
        "困顿",
        "勉强维持",
        "安稳",
        "重获生计"
      ]
    }
  ],
  "reputations": [
    {
      "key": "crown",
      "name": "凤凰朝廷",
      "desc": "贾赫及其使节，看重功业、名分与可以兑现的承诺。",
      "start": 0
    },
    {
      "key": "legion",
      "name": "东征军团",
      "desc": "军官与士兵，看重纪律、袍泽、补给和可信的指挥。",
      "start": 0
    },
    {
      "key": "xia",
      "name": "仙界诸侠",
      "desc": "被战争卷入的门派与山民，看重山门、修行和自主。",
      "start": 0
    },
    {
      "key": "ports",
      "name": "沿海港口",
      "desc": "船主、工匠与地方执政者，看重航路与港市权利。",
      "start": 0
    },
    {
      "key": "river",
      "name": "烟河诸城",
      "desc": "沿河城邦和守军，看重独立议价与共同安全。",
      "start": 0
    },
    {
      "key": "commons",
      "name": "居民",
      "desc": "农户、劳工、商贩和军中眷属，看重可以继续过的生活。",
      "start": 0
    }
  ],
  "origins": [
    {
      "id": "legion",
      "name": "军团新人",
      "region": "盖邦 · 凤凰军团前营",
      "nationName": "凤凰帝国",
      "blurb": "皇子埃利扎尔的败讯刚到军营。你受命护住一支被丢在河边的工兵队，军需官却只肯给撤回兵器的船。你第一次有机会立功，也第一次必须决定军功里算不算那些没有佩剑的人。",
      "tags": [
        "军令",
        "建功",
        "败军"
      ],
      "startScene": "p_legion_01",
      "start": {
        "rep": {
          "legion": 1,
          "crown": 1
        },
        "world": {},
        "flags": [],
        "items": {
          "healing_potion": 2,
          "bandage": 2
        },
        "gold": 70
      }
    },
    {
      "id": "xia",
      "name": "山门行者",
      "region": "仙界南缘 · 溪梁院",
      "nationName": "仙界",
      "blurb": "溪梁院是收容伤者的小山门。新的帝国军队从北面压来，掌院要你带走药箱与弟子的名字。你走到山脚才发现，守桥的乡人正在等一个懂得军中规矩的人替他们谈。",
      "tags": [
        "山门",
        "乡里",
        "医者"
      ],
      "startScene": "p_xia_01",
      "start": {
        "rep": {
          "xia": 1,
          "commons": 1
        },
        "world": {},
        "flags": [],
        "items": {
          "healing_potion": 2,
          "bandage": 2
        },
        "gold": 70
      }
    },
    {
      "id": "river",
      "name": "渡口匠人",
      "region": "盖邦北部 · 榕湾渡",
      "nationName": "盖邦",
      "blurb": "你靠修船和摆渡谋生。凤凰军团带来的银钱足够给家里换新船，他们要的木材却来自邻村的屋梁。船主沈莲请你去看一支搁浅的船队，船上有兵、有伤者，也有不肯离开作坊的人。",
      "tags": [
        "船工",
        "交易",
        "家园"
      ],
      "startScene": "p_river_01",
      "start": {
        "rep": {
          "ports": 1,
          "commons": 1
        },
        "world": {},
        "flags": [],
        "items": {
          "healing_potion": 2,
          "bandage": 2
        },
        "gold": 70
      }
    }
  ],
  "factions": [
    {
      "id": "conquest",
      "name": "立功",
      "motto": "夺得的城也要有人敢住。",
      "blurb": "你相信帝国能结束沿途的争战，也希望靠军功赢得职位。你愿意为胜利冒险，必须面对胜利以后由谁承担代价。",
      "tags": [
        "军功",
        "秩序"
      ],
      "start": {
        "rep": {
          "crown": 1,
          "legion": 1
        },
        "world": {},
        "flags": []
      }
    },
    {
      "id": "compact",
      "name": "共守",
      "motto": "约定要让弱的一方也能执行。",
      "blurb": "你想让地方不再逐个接受征服者的条件。盟约必须有船、有兵、有粮，更要有人愿意先承担损失。",
      "tags": [
        "结盟",
        "自主"
      ],
      "start": {
        "rep": {
          "xia": 1,
          "river": 1
        },
        "world": {},
        "flags": []
      }
    },
    {
      "id": "shelter",
      "name": "护生",
      "motto": "让留下和离开的人都有活路。",
      "blurb": "你首先关心被战争卷走的人。你会为他们争粮、争船、争一段不被追兵占据的路，也会遇到救一批人却使另一批人无处可去的决定。",
      "tags": [
        "居民",
        "救援"
      ],
      "start": {
        "rep": {
          "commons": 1,
          "ports": 1
        },
        "world": {},
        "flags": []
      }
    }
  ],
  "premades": [
    {
      "id": "pre_samir",
      "name": "萨米尔",
      "gender": "m",
      "race": "human",
      "subrace": "bulwari",
      "cls": "fighter",
      "subclass": "fighter_company",
      "background": "soldier",
      "abil": {
        "str": 15,
        "dex": 13,
        "con": 14,
        "int": 9,
        "wis": 13,
        "cha": 11
      },
      "profs": [
        "athletics",
        "intimidation",
        "survival",
        "perception"
      ],
      "portrait": "gen_human_knight_m",
      "blurb": "他盼望军功给母亲换回一座不再被征用的院子。",
      "bio": "萨米尔二十八岁，来自布勒瓦尔。父亲服役以后没有拿到承诺的土地，他仍相信问题可以在军中解决。这次败仗使他第一次得到独自指挥的机会，照顾伤者和追赶战旗都有人催他去做。",
      "tags": [
        "容易上手",
        "军团"
      ],
      "origins": [
        "legion"
      ]
    },
    {
      "id": "pre_nariel",
      "name": "娜莉埃尔",
      "gender": "f",
      "race": "elf",
      "subrace": "sun_elf",
      "cls": "cleric",
      "subclass": "cleric_sun",
      "background": "acolyte",
      "abil": {
        "str": 10,
        "dex": 14,
        "con": 14,
        "int": 8,
        "wis": 15,
        "cha": 14
      },
      "profs": [
        "religion",
        "insight",
        "medicine",
        "persuasion"
      ],
      "portrait": "sun_elf_theologian_f",
      "blurb": "她要弄清护住光明究竟需要怎样的胜利。",
      "bio": "娜莉埃尔一百二十六岁，在军团中为伤者祈祷。她听过家族讲述贾赫解放布勒瓦尔的故事，如今在东洲见到的恐惧却不分两边。她没有因此放弃苏雷尔，但不肯替军官把一切胜利都称为恩典。",
      "tags": [
        "治疗",
        "信仰"
      ],
      "origins": [
        "legion"
      ]
    },
    {
      "id": "pre_zhou",
      "name": "周澄",
      "gender": "m",
      "race": "human",
      "subrace": "yan",
      "cls": "monk",
      "subclass": "monk_xia",
      "background": "acolyte",
      "abil": {
        "str": 10,
        "dex": 16,
        "con": 13,
        "int": 9,
        "wis": 15,
        "cha": 12
      },
      "profs": [
        "acrobatics",
        "athletics",
        "religion",
        "insight"
      ],
      "portrait": "gen_human_rogue_m",
      "blurb": "他下山以后发现，守住师门要懂的不止是拳脚。",
      "bio": "周澄二十五岁，溪梁院的弟子。师父让他把失散的孩子带回来，他却在渡口遇到同样等待救援的帝国伤兵。救谁、让谁上船，都不会由一场比武替他决定。",
      "tags": [
        "身法",
        "山门"
      ],
      "origins": [
        "xia"
      ]
    },
    {
      "id": "pre_kamali",
      "name": "迦摩莉",
      "gender": "f",
      "race": "harimari",
      "subrace": "serene_harimari",
      "cls": "wizard",
      "subclass": "wizard_council",
      "background": "scholar",
      "abil": {
        "str": 10,
        "dex": 12,
        "con": 14,
        "int": 15,
        "wis": 14,
        "cha": 10
      },
      "profs": [
        "arcana",
        "history",
        "investigation",
        "insight"
      ],
      "portrait": "harimari_court_mage_f",
      "blurb": "她不肯让高庙里的一幅画成为杀人的理由。",
      "bio": "迦摩莉三十六岁，在仙界附近研读高庙壁画。军官和地方祭司都请她解释同一幅画，期待的答案正好相反。她决定亲自去看那些被争论盖住的人如何生活。",
      "tags": [
        "施法",
        "考据"
      ],
      "origins": [
        "xia"
      ]
    },
    {
      "id": "pre_xuyun",
      "name": "许云",
      "gender": "f",
      "race": "human",
      "subrace": "yan",
      "cls": "rogue",
      "subclass": "rogue_shadowhand",
      "background": "artisan",
      "abil": {
        "str": 8,
        "dex": 16,
        "con": 13,
        "int": 15,
        "wis": 13,
        "cha": 10
      },
      "profs": [
        "sleight",
        "stealth",
        "investigation",
        "perception",
        "deception",
        "acrobatics"
      ],
      "portrait": "gen_human_rogue_f",
      "blurb": "她修得好帝国的船，也记得那些船要去攻谁的城。",
      "bio": "许云二十九岁，跟沈莲学过修船。家中有人想接军中订单，有人准备趁战乱返回烟州。她把两边的行李放进同一条船，发现下一次靠岸就必须作出选择。",
      "tags": [
        "潜行",
        "船工"
      ],
      "origins": [
        "river"
      ]
    },
    {
      "id": "pre_ren",
      "name": "任衡",
      "gender": "m",
      "race": "human",
      "subrace": "raheni",
      "cls": "bard",
      "subclass": "bard_troubadour",
      "background": "merchant",
      "abil": {
        "str": 8,
        "dex": 14,
        "con": 14,
        "int": 11,
        "wis": 13,
        "cha": 15
      },
      "profs": [
        "persuasion",
        "performance",
        "insight",
        "deception"
      ],
      "portrait": "gen_human_mage_m",
      "blurb": "他靠替不同人说清一句话谋生，最怕有人故意听错。",
      "bio": "任衡三十二岁，是罗祆商人的后代，在盖邦长大。他随商队学过几种语言，帝国愿意为他的口才付钱。每次翻译完征粮条款，他都得留在码头面对没有粮食的人。",
      "tags": [
        "交涉",
        "旅人"
      ],
      "origins": [
        "river"
      ]
    }
  ],
  "companions": {
    "velis": {
      "id": "velis",
      "name": "维利斯",
      "gender": "m",
      "race": "elf",
      "subrace": "sun_elf",
      "cls": "fighter",
      "subclass": "fighter_company",
      "abil": {
        "str": 15,
        "dex": 15,
        "con": 14,
        "int": 10,
        "wis": 12,
        "cha": 9
      },
      "profs": [
        "athletics",
        "survival",
        "perception",
        "intimidation"
      ],
      "equip": {
        "weapon": "spear",
        "armor": "chain_shirt",
        "offhand": "shield",
        "trinket": null
      },
      "portrait": "sun_elf_commandant",
      "blurb": "太阳精灵军团老兵，坚信服役者应得到土地与照料。他对军官有敬意，却拒绝让伤兵为假战报受罚。"
    },
    "yiqing": {
      "id": "yiqing",
      "name": "易青",
      "gender": "f",
      "race": "human",
      "subrace": "yan",
      "cls": "monk",
      "subclass": "monk_xia",
      "abil": {
        "str": 10,
        "dex": 16,
        "con": 13,
        "int": 9,
        "wis": 15,
        "cha": 12
      },
      "profs": [
        "acrobatics",
        "medicine",
        "insight",
        "religion"
      ],
      "equip": {
        "weapon": "quarterstaff",
        "armor": null,
        "offhand": null,
        "trinket": "healers_satchel"
      },
      "portrait": "gen_human_knight_f",
      "blurb": "溪梁院的行医弟子，想保住可自由收徒的山门。她愿意医治帝国士兵，拒绝替军队标出藏人的村落。"
    },
    "varuna": {
      "id": "varuna",
      "name": "伐鲁纳",
      "gender": "m",
      "race": "harimari",
      "subrace": "royal_harimari",
      "cls": "wizard",
      "subclass": "wizard_council",
      "abil": {
        "str": 10,
        "dex": 12,
        "con": 14,
        "int": 15,
        "wis": 13,
        "cha": 11
      },
      "profs": [
        "arcana",
        "history",
        "investigation",
        "persuasion"
      ],
      "equip": {
        "weapon": "quarterstaff",
        "armor": null,
        "offhand": null,
        "trinket": null
      },
      "portrait": "harimari_philosopher",
      "blurb": "为贾埃雷尔翻译地方誓约的虎人学者。他期待帝国学习治理，个人的试验是在混合学舍里让军人的孩子与当地孩子同读一本书。"
    },
    "shenlian": {
      "id": "shenlian",
      "name": "沈莲",
      "gender": "f",
      "race": "human",
      "subrace": "yan",
      "cls": "rogue",
      "subclass": "rogue_shadowhand",
      "abil": {
        "str": 8,
        "dex": 16,
        "con": 13,
        "int": 15,
        "wis": 13,
        "cha": 10
      },
      "profs": [
        "sleight",
        "stealth",
        "perception",
        "investigation",
        "deception",
        "acrobatics"
      ],
      "equip": {
        "weapon": "shortbow",
        "armor": "leather",
        "offhand": null,
        "trinket": null
      },
      "portrait": "gen_human_rogue_f",
      "blurb": "在盖邦长大的烟州船匠，打算在鸦老克林建立真正属于工匠的船坞。她愿意接军中生意，不能接受把工匠本人也当作货物转卖。"
    }
  },
  "quests": {
    "q_campaign": {
      "title": "走到东海",
      "desc": "从仙界前营到天楼，决定自己的军功给谁带来活路。",
      "stages": [
        "抵达共同前营。",
        "完成仙界战役。",
        "掌握海路与沿河关系。",
        "进入天楼围城。",
        "决定城破后的秩序。"
      ],
      "doneText": "你已经决定这场东征在自己手里留下什么。"
    },
    "q_compact": {
      "title": "让承诺有人守",
      "desc": "集齐仙界援力、海路控制和烟河共约，可以进入凡人改写线。",
      "stages": [
        "在傲山争取仙界信号。",
        "在鸦老克林取得航路。",
        "让沿河城市共同担责。"
      ],
      "doneText": "三方力量都能按约抵达，贾赫不能再逐个击破。"
    },
    "q_velis": {
      "title": "服役以后",
      "desc": "帮助维利斯为退役伤兵争取能维生的土地。",
      "stages": [
        "听取老兵的请求。",
        "查清授地占了谁的田。",
        "为双方决定可执行的安置。"
      ],
      "doneText": "伤兵的未来有了具体去处。"
    },
    "q_yiqing": {
      "title": "山门还开着",
      "desc": "帮助易青保住可以收徒、行医的小山门。",
      "stages": [
        "找回散失的弟子。",
        "为学舍争取独立的医治权。"
      ],
      "doneText": "溪梁院有人能继续教下一代。"
    },
    "q_varuna": {
      "title": "同一间学舍",
      "desc": "帮助伐鲁纳让军人与地方孩子共同学习。",
      "stages": [
        "取得开学许可。",
        "在仇恨升高时保护学舍。"
      ],
      "doneText": "孩子们不用为父辈的军旗分开坐。"
    },
    "q_shenlian": {
      "title": "自己的船坞",
      "desc": "帮助沈莲使工匠拥有劳动和居住的选择。",
      "stages": [
        "保住建港工匠。",
        "争取船坞权利。",
        "决定工匠是否必须随军。"
      ],
      "doneText": "船坞的未来由做船的人参与决定。"
    }
  },
  "chapters": [
    {
      "title": "序章 · 军团新人",
      "scene": "p_legion_01",
      "if": "origin == 'legion'"
    },
    {
      "title": "序章 · 山门行者",
      "scene": "p_xia_01",
      "if": "origin == 'xia'"
    },
    {
      "title": "序章 · 渡口匠人",
      "scene": "p_river_01",
      "if": "origin == 'river'"
    },
    {
      "title": "第一幕 · 山门与军旗",
      "scene": "a1_01",
      "effects": [
        "level 2",
        "rest long"
      ]
    },
    {
      "title": "第二幕 · 船坞与大道",
      "scene": "a2_01",
      "effects": [
        "level 4",
        "rest long"
      ]
    },
    {
      "title": "第三幕 · 围住天楼",
      "scene": "a3_01",
      "effects": [
        "level 6",
        "rest long"
      ]
    },
    {
      "title": "终章 · 入城以后",
      "scene": "f_01",
      "effects": [
        "level 8",
        "rest long"
      ]
    },
    {
      "title": "凡人改写 · 东海止兵",
      "scene": "rw_01",
      "effects": [
        "flag xia_signal",
        "flag sea_route",
        "flag river_pact",
        "level 8",
        "rest long"
      ]
    },
    {
      "title": "神的改写 · 日光所及",
      "scene": "gd_01",
      "effects": [
        "flag gd_from_a1"
      ]
    }
  ],
  "flagNotes": {
    "a1_bridge_lost": "带头夺回桥头，让工兵退到身后",
    "a1_bridge_won": "带头夺回桥头，让工兵退到身后",
    "a1_clean_approach": "拆开尖桩，借换箭的空隙通过",
    "a1_command": "争取独立领队，答应约束自己的军士",
    "a1_drainage": "查明水流，挖沟避开农舍",
    "a1_fort_lost": "领队突破缺口，夺取堡门",
    "a1_fort_taken": "拉倒门前支架，迫使守军撤退",
    "a1_fort_won": "领队突破缺口，夺取堡门",
    "a1_grant_limited": "接受赏赐，但要求住户有权拒绝搬迁",
    "a1_petitions": "要求常设地方申诉的会面日",
    "a1_rank": "接受职位，请求同时保障驻地居民",
    "a1_seed_saved": "协调赊粮与通行，保留下季种子",
    "a1_shelter_lost": "挡开最先冲来的武装者，护住医棚",
    "a1_shelter_won": "挡开最先冲来的武装者，护住医棚",
    "a1_slope_route": "重测石坡，给工兵找出可行的绕路",
    "a1_terms": "先保留医治与收徒，放弃驻所优惠",
    "a2_bridge_safe": "稳住缆索，指挥车队逐辆退回",
    "a2_compensation": "让雇主与失职者分别承担赔偿",
    "a2_departure_right": "监督离开者取回物品与工钱",
    "a2_gate_lost": "夺取关卡，释放被扣的车夫",
    "a2_gate_won": "夺取关卡，释放被扣的车夫",
    "a2_school_right": "要求学册只用于教学，禁止移作征发",
    "a2_soundings": "乘小舟重测湾口，重新标定航道",
    "a2_stone_lost": "挡住打手，守住村屋与石料道",
    "a2_stone_won": "挡住打手，守住村屋与石料道",
    "a2_timber_lost": "压住抢夺者，给工匠打开仓门",
    "a2_timber_saved": "压住抢夺者，给工匠打开仓门",
    "a2_timber_won": "压住抢夺者，给工匠打开仓门",
    "a2_water_site": "查清高地水源，再安排住户选择",
    "a3_boats_released": "突破护卫，把放行命令送到军官面前",
    "a3_captives_safe": "保护已经投降的伤者，要求按约收治",
    "a3_civilian_route": "说服船主以公开收费换长期贸易",
    "a3_gate_known": "沿旧道检查接头，替双方留住控水能力",
    "a3_gate_taken": "亲自夺阵，命部下止步于居民区前",
    "a3_limits": "呈上止损的入城安排，要求约束前锋",
    "a3_no_city_fire": "亲自拆走民居火绳，承担军法风险",
    "a3_office": "接受新都职位，承诺亲自管好自己的辖地",
    "a3_outergate_lost": "亲自夺阵，命部下止步于居民区前",
    "a3_outergate_won": "亲自夺阵，命部下止步于居民区前",
    "a3_school_watch": "亲自承担护校责任，不许军官带走孩子",
    "a3_siege_lost": "突破护卫，把放行命令送到军官面前",
    "a3_siege_won": "突破护卫，把放行命令送到军官面前",
    "a3_teren_route": "亲自守在仓门，放弃其他进攻的军功",
    "a3_warehouse_lost": "夺住仓门，制止两边向搬粮者动手",
    "a3_warehouse_saved": "夺住仓门，制止两边向搬粮者动手",
    "a3_warehouse_won": "夺住仓门，制止两边向搬粮者动手",
    "canon_committed": "继续阻止焚仓，进入正史线最后的攻城",
    "canon_won": "天楼被征服，主角完成自己的入城选择",
    "ending_charter": "把地方保护条款变成可执行的共管",
    "ending_harbor": "带愿离城的人去海港安置",
    "ending_imperial": "接受驻城职务，负责自己的辖地",
    "ending_witness": "拒绝奖赏，公开追究战时侵害",
    "f_both_disarmed": "亲手浸湿油绳，不让仓内居民被牺牲",
    "f_fire_cut": "推倒隔火墙，亲手阻断火绳",
    "f_public_store": "让军民代表一起开仓，公开各自份额",
    "f_teren_lost": "正面击败泰伦，夺走焚仓指挥权",
    "f_teren_won": "正面击败泰伦，夺走焚仓指挥权",
    "gd_a1_bridge": "修复被军车压坏的村桥",
    "gd_a1_grain": "归还被强征的粮，让每户看清自己的份",
    "gd_a1_heal": "让庙外受伤的人立刻康复",
    "gd_a1_water": "让积水绕开屋舍，恢复干净井水",
    "gd_a2_grain": "让被扣的粮船平安抵达各城",
    "gd_a2_harvest": "让荒废的粮田重新结出可收的谷物",
    "gd_a2_ship": "扶正触礁的补给船，将船员送回甲板",
    "gd_a2_tools": "复原烧坏的工具与屋舍",
    "gd_a3_firepots": "当众解除前锋的纵火器具",
    "gd_a3_gate": "扶住裂开的水闸，让检修者安全离开",
    "gd_a3_store": "让粮仓恢复足够过冬的粮食",
    "gd_banner": "跨过军阵，亲手折断皇帝的进攻军旗",
    "gd_disarm": "解除整支军队的兵器，当面制伏贾赫",
    "gd_f_homes": "修复街区屋舍，让失去住处的人回家",
    "gd_f_rescue": "让仓区所有火焰熄灭，带伤者离开",
    "gd_from_a1": "走到皇帝面前，亲手终止东征",
    "gd_from_a2": "走到皇帝面前，亲手终止东征",
    "gd_from_a3": "走到皇帝面前，亲手终止东征",
    "gd_from_f": "走到皇帝面前，亲手终止东征",
    "gd_future": "走进重新开门的城市，确认下一代仍然自由",
    "gd_guardian": "留下接受求助，同时确认地方自主裁定",
    "gd_hand": "徒手截住皇帝的剑，让他与军团一同停下",
    "gd_open_council": "设公开的共同议事，让居民能质疑任何掌权者",
    "gd_rights": "恢复每个人的居住与劳动自由，确认公共权利",
    "gd_withdrawn": "逐营确认撤军，让地方代表接回道路",
    "gd_won": "以神力亲自击败贾赫，地方恢复自主",
    "met_shenlian": "已记录：船坞入口",
    "met_varuna": "已记录：皇子的翻译",
    "met_velis": "已记录：愿意同行的人",
    "met_yiqing": "已记录：两边的伤者",
    "p_god_boat": "托起搁浅的船，让它浮回河心",
    "p_god_shed": "托住整座工棚，让所有人从正门走出",
    "p_god_well": "除去井中污物，让清水重新涌出",
    "p_legion_cart": "稳住车轴，让工兵把伤者抬上车",
    "p_legion_fight_lost": "挡住持斧者，夺回登船的地方",
    "p_legion_fight_won": "挡住持斧者，夺回登船的地方",
    "p_legion_truth": "当面说明桥梁与撤兵的经过",
    "p_legion_wounded": "要求军吏按服役承诺接收伤兵",
    "p_river_fight_lost": "拦住抢夺者，让学徒撤出工棚",
    "p_river_fight_won": "拦住抢夺者，让学徒撤出工棚",
    "p_river_free": "坚持工匠自愿随行，结清所有工钱",
    "p_river_roofs": "拒收住屋的梁，改用造价更高的新材",
    "p_river_weighed": "检查船底与吃水，安排卸载",
    "p_xia_delegate": "接下长期联络的责任",
    "p_xia_fight_lost": "挡开持刀者，带担架通过",
    "p_xia_fight_won": "挡开持刀者，带担架通过",
    "p_xia_healed": "说明双方都需要的担保",
    "p_xia_seed": "把种粮送回农户，自己轻装进营",
    "p_xia_two_saved": "攀过旧桥墩，把两个人带回来",
    "river_pact": "已促成烟河诸城共同承担粮船",
    "rw_close": "承受擦伤，抢到能决定胜负的位置",
    "rw_committed": "召集三方，截住皇帝的东征",
    "rw_deployed": "公开三方共同条件，亲自统领阻止征服的行动",
    "rw_finish_command": "引他踏入失位处，亲自夺旗并锁住剑臂",
    "rw_finish_magic": "击破防护，以自己的力量制伏贾赫",
    "rw_finish_steel": "贴身夺剑，把贾赫压到单膝跪地",
    "rw_from_a2_18": "召集三方，截住皇帝的东征",
    "rw_from_a3_03": "召集三方，截住皇帝的东征",
    "rw_from_a3_17": "召集三方，截住皇帝的东征",
    "rw_guard_broken": "亲自突破近卫，走进皇帝的旗门",
    "rw_guard_lost": "亲自突破近卫，走进皇帝的旗门",
    "rw_guard_won": "亲自突破近卫，走进皇帝的旗门",
    "rw_limited_office": "暂任共同调解人，限定自己的任期与权力",
    "rw_method_command": "亲自布置地形与诱导，准备逼皇帝失位",
    "rw_method_magic": "校准施法与借力位置，准备打破防护",
    "rw_method_steel": "检查武器与退步空间，准备贴身夺刃",
    "rw_officers_held": "扣留军官作履约担保，让普通士兵先走",
    "rw_parley": "用三方同时停攻换取当面交涉",
    "rw_safe_retreat": "留下放械退路，保证俘虏与居民都能通行",
    "rw_shared_rule": "建立轮值监督，让地方居民有公开申诉权",
    "rw_terms": "接受较量，先让双方共同确认停战条件",
    "rw_unhurt": "辨清最后一次变招，减少正面碰撞的伤势",
    "rw_withdrawn": "监督最后一支军队撤离，拆除封锁设施",
    "rw_won": "亲手击败贾赫，终止烟州征服",
    "sea_route": "已获得保留居民运力的共同海路",
    "shenlian_left": "沈莲因底线被触犯而永久离队",
    "shenlian_school": "让工匠自行收徒，也为本地船只修理",
    "shenlian_task_done": "沈莲的私人任务有了实际结果",
    "teren_subdued": "借仓门机关困住泰伦，夺下他的军旗",
    "varuna_left": "伐鲁纳因底线被触犯而永久离队",
    "varuna_school": "用自己的奖钱买桌，保留家长办学权",
    "varuna_task_done": "伐鲁纳的私人任务有了实际结果",
    "velis_land_checked": "公开承认住户权利，要求军中另行安置",
    "velis_left": "维利斯因底线被触犯而永久离队",
    "velis_task_done": "维利斯的私人任务有了实际结果",
    "xia_signal": "已取得仙界援力的信号旗",
    "yiqing_found": "以自己的军中身份为孩子作保",
    "yiqing_left": "易青因底线被触犯而永久离队",
    "yiqing_task_done": "易青的私人任务有了实际结果",
    "a2_workers_withdrawn": "木场失火时主动撤出守夜工匠，放弃木料",
    "a2_drivers_ransomed": "支付赎金让车夫与粮车离开关卡",
    "velis_army_farm": "采用军中农庄供养伤兵，独立授地仍未兑现"
  },
  "endings": {
    "imperial": {
      "title": "东海的军功",
      "subtitle": "天楼陷落，你在新都获得职位。",
      "art": "load_12",
      "text": [
        "1096年，天楼被凤凰帝国征服。你凭军功获得驻城职务，选择把兵营与居民仓区分开，先兑现自己答应过的给养与赎回。",
        "贾赫开始营建旭日殿。军团仍会向城市索取，你如今有权拒绝其中一部分，也必须亲自承担守住拒绝的代价。为你开门的居民记得你带来的粮食，另一些人仍记得跟在你身后的军旗。"
      ]
    },
    "charter": {
      "title": "城中的约定",
      "subtitle": "征服发生了，地方争得可以实行的权利。",
      "art": "load_12",
      "text": [
        "1096年，天楼落入贾赫手中。你在入城前逼双方公开承认工匠、学舍与居民仓的保护条款，让城内代表得以继续处理这些事务。",
        "这份约定没有把天楼变回独立城市，却使一批人免于被驱逐。几年后他们仍能在原来的街上开门，拿出有人负责执行的约定，而非求一个过路将军的怜悯。",
        "新来的学徒照着门上的开课时辰进屋，身后跟着送他来的家人。"
      ]
    },
    "harbor": {
      "title": "留在岸上的人",
      "subtitle": "你把受战事波及的人安置到可生活的港口。",
      "art": "ev_treasure_fleet_ship",
      "text": [
        "1096年，凤凰军团攻下天楼。你选择把船队留给撤出的居民与愿意离开军营的工匠，沿海港口接纳了这批人。",
        "沈莲熟悉的船坞有了新的住户，屋外晾着军服，也晾着当地织的布。人们开始为谁交维修钱争吵，这种能够留下来争吵的生活，是你从围城中带回的成果。",
        "有人把出城时带来的旧门牌挂在新屋上，孩子沿码头找到自己现在的家。"
      ]
    },
    "witness": {
      "title": "城门之下",
      "subtitle": "你拒绝接下奖赏，留下可以追责的证言。",
      "art": "load_12",
      "text": [
        "1096年，天楼陷落。你没有受领征服者的职位，带着活下来的证人公开讲述军团与守军如何处理居民，让赔偿与归还成为入城后无法略去的议题。",
        "说出事实并不让战争倒转，归还的房屋和被释放的劳工却都确实存在。后来有人把你的名字从军功碑上删去，仍有人愿意把你请进家门。",
        "屋主给你添上一碗热饭，谈起孩子的新工作，也谈仍未归还的东西。"
      ]
    },
    "free_cities": {
      "title": "东海止兵",
      "subtitle": "凡人改写：主角击败贾赫，烟州没有被征服。",
      "art": "load_12",
      "text": [
        "你在天楼城外当众击败贾赫，终止了凤凰帝国对烟州的征服。仙界援力护住陆路，沿海船队截断围城军的补给，烟河诸城共同承担守约的责任。贾赫退兵，天楼没有成为他的都城。",
        "你让帝国俘虏回营，也让留居精灵获得不受报复的保护。公开的胜负给了各方退让的理由，实际掌握的关口、船队与粮仓保证这份和平不依赖皇帝的一句许诺。"
      ]
    },
    "sunbound": {
      "title": "日光所及",
      "subtitle": "神的改写：征服被你亲手终止，居民可以选择自己的生活。",
      "divine": true,
      "art": "load_12",
      "text": [
        "你亲手击败贾赫，使凤凰军团停止征服烟州。被占的地方恢复自主，受困的居民获救，天楼不再等待下一场攻城。",
        "贾赫当着亲卫承认停战。你把兵器交还给愿意回乡的人，把被征用的船交还船主，允许精灵居民选择留下。军旗失去支配家屋的权力，日光照到的每一处都有人能亲眼确认这一点。"
      ]
    }
  },
  "endingScenes": {
    "imperial": "end_imperial",
    "charter": "end_charter",
    "harbor": "end_harbor",
    "witness": "end_witness",
    "free_cities": "rw_end",
    "sunbound": "gd_end"
  },
  "epilogues": [
    {
      "if": "flag.canon_won && !flag.rw_won && !flag.gd_won && flag.ending_imperial",
      "title": "1106年 · 东海的军功",
      "text": [
        "你管理的辖地逐渐有人愿意长期租住。每次军队要增加征发，居民都会来找那个曾在仓门前拦住统领的人，你的职务因此有了比授任时更具体的分量。"
      ]
    },
    {
      "if": "flag.canon_won && !flag.rw_won && !flag.gd_won && flag.ending_charter",
      "title": "1106年 · 城中的约定",
      "text": [
        "地方代表换过几次，仓区与学舍的保护仍有人执行。约定不是永远无人违背，但被侵害者可以叫来明确负责的人，要求恢复已经承认的权利。"
      ]
    },
    {
      "if": "flag.canon_won && !flag.rw_won && !flag.gd_won && flag.ending_harbor",
      "title": "1106年 · 留在岸上的人",
      "text": [
        "港口的新住户修好第一批自有船，有人开始往天楼送货。孩子听长辈讲围城，先问当年为什么不早点来这里，长辈便带他们去看那条救人出城的船。"
      ]
    },
    {
      "if": "flag.canon_won && !flag.rw_won && !flag.gd_won && flag.ending_witness",
      "title": "1106年 · 城门之下",
      "text": [
        "归还房屋与补发工钱的案子仍在办理。你没有职位可以替任何人一锤定音，活下来的证人却愿意继续出面，让执事者不能把所有旧事推作无从查清。"
      ]
    },
    {
      "if": "flag.canon_won && !flag.rw_won && !flag.gd_won && (flag.a1_grant_limited || flag.a1_seed_saved || flag.velis_task_done || flag.velis_army_farm)",
      "title": "1106年 · 各家的田界",
      "text": [
        "天楼成为帝国新都已经十年，沿途授地的争议仍各有结果。村人带着新任军吏沿渠走一遍，让他看清军功承诺落在了哪些人耕作的地方。",
        {
          "if": "flag.a1_grant_limited",
          "text": "你受领的驻所仍按当年的租用条件续约，住户可以拒绝搬走。后来获赏的人听说这件事，也得先问屋里住的是谁。"
        },
        {
          "if": "flag.a1_seed_saved",
          "text": "曾被要求割青的田保住了成熟后的种粮，农户把收下的种子传给后来分家的孩子。那一季没有被军队割走，才有了此后能自行耕种的余地。"
        },
        {
          "if": "flag.velis_task_done",
          "text": "共同修出的渠由伤兵和原住户一起维护，原田没有改作军产，新田收益也留出不能下地者的份。接任军吏来调粮，双方能拿出已经执行多年的分配办法。"
        },
        {
          "if": "flag.velis_army_farm && !flag.velis_task_done",
          "text": "军中农庄仍按月供养伤兵，粮没有断，田的处置权却一直留在军中。修渠的人每换一任军需官都要再次说明自己的份额，独立授地的请求尚未得到答复。"
        }
      ]
    },
    {
      "if": "flag.canon_won && !flag.rw_won && !flag.gd_won && flag.yiqing_task_done && !flag.yiqing_left",
      "title": "1106年 · 山门继续开着",
      "text": [
        "溪梁院的新弟子已经能替先生读药方。驻军要核验过去做过工的人，须请家长当面说明，不能凭一份名单直接带走学生。",
        {
          "if": "flag.a1_terms",
          "text": "宁照把当年在傲山谈定的医治与收徒条款交给新任掌事，再带他到医棚看诊。条款一直有人去问、有人去执行，院门才没有随一次军官调任关上。"
        }
      ]
    },
    {
      "if": "flag.canon_won && !flag.rw_won && !flag.gd_won && flag.varuna_school && flag.varuna_task_done && !flag.varuna_left",
      "title": "1106年 · 同桌的学生",
      "text": [
        "当年在同一间教室里学写字的孩子，有人已经回来教书。军人的子女和本地孩子仍坐在同一间教室，家长轮流照看门口，谁也不能再把学生带到营区当作担保。",
        {
          "if": "flag.a2_school_right",
          "text": "那份不把学册用于征发的许可仍放在教师能取到的地方。新的军吏来问名字时，家长先请他读完许可，再回答自己的孩子正在学什么。"
        }
      ]
    },
    {
      "if": "flag.canon_won && !flag.rw_won && !flag.gd_won && flag.shenlian_task_done && !flag.shenlian_left && (flag.shenlian_school || flag.a2_compensation)",
      "title": "1106年 · 船坞里的新师傅",
      "text": [
        "鸦老克林的船坞继续接军中订单，也给居民修船。工匠保留工具和自己的份额，换了雇主的人能自行离开，招工时先谈工钱和期限。",
        {
          "if": "flag.shenlian_school",
          "text": "当年由工匠自行招收的学徒成了领工，仍给年轻人留出练手和学习的时间。他们会看军船的图，也会替邻居修一条小渔船。"
        },
        {
          "if": "flag.a2_compensation",
          "text": "木场火灾后赔付的工具有些已经磨秃，后来买的新工具仍归使用它们的人。工匠讲起那场火时，会特地说明赔偿怎样让受伤的人撑过了不能开工的日子。"
        }
      ]
    },
    {
      "if": "flag.rw_won && !flag.gd_won",
      "title": "凡人胜利 · 1106年 · 船仍通行",
      "text": [
        "各地按共同的约定维护航路，居民船也能找到修理处。曾参加停战的工匠教会学徒认水线，学徒不必先向军官保证终身服役才能取得工具。"
      ]
    },
    {
      "if": "flag.rw_won && !flag.gd_won",
      "title": "凡人胜利 · 停战后十年 · 留居者",
      "text": [
        "选择留下的太阳精灵与本地邻居一起处理水井和市场的事，想离开的人仍能卖掉自己的东西乘船远行。没有人因皇帝败退便失去应有的居住权。"
      ]
    },
    {
      "if": "flag.rw_won && !flag.gd_won",
      "title": "凡人胜利 · 1126年 · 后来的主持人",
      "text": [
        "主持共同事务的人已经换过几次，受影响的居民仍能公开质疑新的决定。有人试图扩大自己的权力，其他人便拿出当年共同承担的办法，迫使他回到可以被监督的位置。"
      ]
    },
    {
      "if": "flag.rw_won && !flag.gd_won",
      "title": "凡人胜利 · 下一代的教室",
      "text": [
        "新一代孩子在教室里读到你亲手结束征服的故事，也会问之后的人怎样处理争端。先生让他们看仍在使用的航路与学舍，说胜利需要被人过成日常，而眼前这些日常确实已经存在。"
      ]
    },
    {
      "if": "flag.gd_won && !flag.rw_won",
      "title": "神的胜利 · 停战后十年 · 归还的船",
      "text": [
        "船主把当年从征用营里领回的船重新铺好甲板，让孩子在船舷刻下第一趟独自出海的记号。码头收的是停泊和修理的钱，没有军官等着把船连同船员再次编走。老人说起你归还船只的那天，孩子问的已经是明年能不能去更远的港口。"
      ]
    },
    {
      "if": "flag.gd_won && !flag.rw_won",
      "title": "神的胜利 · 停战后十年 · 自己选的住处",
      "text": [
        "军营拆除后，一些太阳精灵搬回帝国，另一些留在已经成家的街巷。邻居一起修井时，仍会为出钱多少争执，却没有人能拿一面退下的军旗决定谁该失去房屋。当年向你询问能否留下的老人，把自己的钥匙交给了准备成家的孩子。"
      ]
    },
    {
      "if": "flag.gd_won && !flag.rw_won && flag.gd_guardian",
      "title": "神的胜利 · 1126年 · 托信的人",
      "text": [
        "港税与田界的事仍由各地自己议定。有人遇上强征或侵害，便托人带信来请你，你应了就去，事情了结便回，不替他们定下一次的价钱。主持议事的人已经换过几次，居民仍能公开质疑他们的决定。"
      ]
    },
    {
      "if": "flag.gd_won && !flag.rw_won && !flag.gd_guardian",
      "title": "神的胜利 · 1126年 · 轮值的人",
      "text": [
        "主持共同事务的人已经换过几次，受影响的居民仍能公开质疑新的决定。有人试图扩大自己的权力，其他人便拿出当年共同承担的办法，迫使他回到可以被监督的位置。"
      ]
    },
    {
      "if": "flag.gd_won && !flag.rw_won",
      "title": "神的胜利 · 下一代 · 听祖辈讲述",
      "text": [
        "亲眼见过贾赫败北的人到学舍讲那一天，孩子追问皇帝的亲卫为什么不再进攻。老人用拐杖点着地面，说自己看见了你怎样让军队停下，又怎样把回家的路留给敌我两边。放学时，家长来接人，没有一支征发队守在门口挑下一批军役。"
      ]
    },
    {
      "if": "flag.velis_left",
      "title": "维利斯 · 离开以后",
      "text": [
        "维利斯离开队伍以后与伤兵一起生活。得知停战或城内安排的消息，他先问伤者是否能够回家，没有因为主角取得胜利便忘记自己离开的缘由。"
      ]
    },
    {
      "if": "!flag.velis_left && flag.velis_task_done",
      "title": "维利斯 · 愿望有了去处",
      "text": [
        "伤兵与原住户共同维护灌渠，维利斯把收成分给不能下田的人。他仍会穿军中旧衣，却不再等一道新的出征令决定明年的去处。"
      ]
    },
    {
      "if": "flag.met_velis && !flag.velis_left && !flag.velis_task_done",
      "title": "维利斯 · 仍在争取",
      "text": [
        "{?flag.velis_army_farm:军中农庄按月给伤兵分粮，维利斯继续向接任的军需官争取田地归属。渠是他们亲手挖的，退伍以后能否处置收成仍由军中决定。|维利斯继续替伤兵争取土地，暂时靠工钱和军中给养生活。}他愿承认你赢下的战斗，也会提醒人们哪些服役承诺仍未完成。"
      ]
    },
    {
      "if": "flag.yiqing_left",
      "title": "易青 · 离开以后",
      "text": [
        "易青离队后回到溪梁院，保护被名单牵连的孩子。她仍给需要的人治伤，却不再允许任何人借她的名义交出学生。"
      ]
    },
    {
      "if": "!flag.yiqing_left && flag.yiqing_task_done",
      "title": "易青 · 愿望有了去处",
      "text": [
        "溪梁院继续收徒和医治，易青把沿路学会的包扎方法教给新弟子。来求医的人带着不同口音，门口不再先问他们曾在哪支军队服役。"
      ]
    },
    {
      "if": "flag.met_yiqing && !flag.yiqing_left && !flag.yiqing_task_done",
      "title": "易青 · 仍在争取",
      "text": [
        "易青继续往返山门与乡村，把失散弟子的消息一一送回。学舍的保障仍不完整，她用实际的医治争取可以继续开门的地方。"
      ]
    },
    {
      "if": "flag.varuna_left",
      "title": "伐鲁纳 · 离开以后",
      "text": [
        "伐鲁纳留在孩子身旁，持续争取探视与自由。即使后来统治改变，他也先确认学生能自己走出门，才肯接受任何人的庆功邀请。"
      ]
    },
    {
      "if": "!flag.varuna_left && flag.varuna_task_done",
      "title": "伐鲁纳 · 愿望有了去处",
      "text": [
        "伐鲁纳的学舍让军人与当地家庭的孩子继续同堂。他把难以互译的词编成练习，孩子们学会先问对方指的是什么，再决定是否争论。"
      ]
    },
    {
      "if": "flag.met_varuna && !flag.varuna_left && !flag.varuna_task_done",
      "title": "伐鲁纳 · 仍在争取",
      "text": [
        "伐鲁纳仍在教孩子，混合学舍的安排没有完全落实。他保留各家的联系，希望下一次能让课程不再依赖某位军官的临时许可。"
      ]
    },
    {
      "if": "flag.shenlian_left",
      "title": "沈莲 · 离开以后",
      "text": [
        "沈莲离队后陪被征发工匠申诉，没有把他们留在军营里等消息。她仍记得一起修船的日子，也坚持自由应由每个做船的人自己拥有。"
      ]
    },
    {
      "if": "!flag.shenlian_left && flag.shenlian_task_done",
      "title": "沈莲 · 愿望有了去处",
      "text": [
        "沈莲与工匠共同拥有船坞，离开的人能带走工具，留下的人有自己的一份收益。她每年带学徒看新船下水，问他们想让这条船载谁出海。"
      ]
    },
    {
      "if": "flag.met_shenlian && !flag.shenlian_left && !flag.shenlian_task_done",
      "title": "沈莲 · 仍在争取",
      "text": [
        "沈莲继续造船，船坞权利仍有争议。她把工资结给每个工匠，也把尚未兑现的份额留作下一次谈判的理由。"
      ]
    },
    {
      "if": "flag.gd_a1_bridge",
      "title": "被亲眼确认的神迹",
      "text": [
        "沿路的粮车已经通过你修好的村桥，农户按自己的价钱出售粮食，没有为供军另拆屋梁。 多年以后，这件事仍被当事人讲给后来的人听，已经取得的结果没有随着你的离开被收回。"
      ]
    },
    {
      "if": "flag.gd_a1_grain",
      "title": "被亲眼确认的神迹",
      "text": [
        "几户农人带来用归还粮食做的饭，请伤兵也尝一些。他们把来年种子留好，确认军士没有再来收回。 多年以后，这件事仍被当事人讲给后来的人听，已经取得的结果没有随着你的离开被收回。"
      ]
    },
    {
      "if": "flag.gd_a1_heal",
      "title": "被亲眼确认的神迹",
      "text": [
        "被你治好的挑夫赶来帮忙抬担架，走上坡时没有跛。他告诉医棚的人，自己的腿已经能受力，今天愿意替别人走这一段路。 多年以后，这件事仍被当事人讲给后来的人听，已经取得的结果没有随着你的离开被收回。"
      ]
    },
    {
      "if": "flag.gd_a1_water",
      "title": "被亲眼确认的神迹",
      "text": [
        "医棚已挪回干地，易青请人送来新打的井水。村民按自己的时辰取水，清沟仍把雨水引到无人居住的地方。 多年以后，这件事仍被当事人讲给后来的人听，已经取得的结果没有随着你的离开被收回。"
      ]
    },
    {
      "if": "flag.gd_a2_grain",
      "title": "被亲眼确认的神迹",
      "text": [
        "沿河传来各城粮船到达的回报，码头上重新有人装卸居民口粮。陶敏把原定涨价的告示收起，按会谈时的价钱交货。 多年以后，这件事仍被当事人讲给后来的人听，已经取得的结果没有随着你的离开被收回。"
      ]
    },
    {
      "if": "flag.gd_a2_harvest",
      "title": "被亲眼确认的神迹",
      "text": [
        "农户送来收成后的种子袋，请船队替他们带给仍缺种的村子。田里已经有人准备下一季，他们不再等军粮吃剩的部分。 多年以后，这件事仍被当事人讲给后来的人听，已经取得的结果没有随着你的离开被收回。"
      ]
    },
    {
      "if": "flag.gd_a2_ship",
      "title": "被亲眼确认的神迹",
      "text": [
        "获救的船长把第一船货送到讲席旁，船员仍是那批亲手试过舵与缆绳的人。他们确认船底没有再漏水。 多年以后，这件事仍被当事人讲给后来的人听，已经取得的结果没有随着你的离开被收回。"
      ]
    },
    {
      "if": "flag.gd_a2_tools",
      "title": "被亲眼确认的神迹",
      "text": [
        "阿努查派学徒送来新磨的锄头，锄刃由你修复的旧炉打成。工匠已经回到完好的棚屋，不必再拿赔款先付租屋钱。 多年以后，这件事仍被当事人讲给后来的人听，已经取得的结果没有随着你的离开被收回。"
      ]
    },
    {
      "if": "flag.gd_a3_firepots",
      "title": "被亲眼确认的神迹",
      "text": [
        "泰伦重新申请引火物被皇帝的随员拦下，原先的油坛里仍是清水。多伦多尔要求他说明为何进攻图里还画着焚仓的方向。 多年以后，这件事仍被当事人讲给后来的人听，已经取得的结果没有随着你的离开被收回。"
      ]
    },
    {
      "if": "flag.gd_a3_gate",
      "title": "被亲眼确认的神迹",
      "text": [
        "修闸工匠从完整的检修道回到仓区，严肃亲自试过水门开合。控水仍掌握在人手里，没有因为你离开便再次失灵。 多年以后，这件事仍被当事人讲给后来的人听，已经取得的结果没有随着你的离开被收回。"
      ]
    },
    {
      "if": "flag.gd_a3_store",
      "title": "被亲眼确认的神迹",
      "text": [
        "粮仓按人口发下了过冬的份额，工匠把家人的口粮装进返港的船。涅拉尔确认军中也有足够食物，无须把他们扣作交换。 多年以后，这件事仍被当事人讲给后来的人听，已经取得的结果没有随着你的离开被收回。"
      ]
    },
    {
      "if": "flag.gd_f_homes",
      "title": "被亲眼确认的神迹",
      "text": [
        "修复街区的居民带着自家钥匙来议事，确认屋里已经能够生火做饭。他们要求以后仍保有这些屋舍的居住权。 多年以后，这件事仍被当事人讲给后来的人听，已经取得的结果没有随着你的离开被收回。"
      ]
    },
    {
      "if": "flag.gd_f_rescue",
      "title": "被亲眼确认的神迹",
      "text": [
        "仓区的担架已经送到安全处，泰伦再取火种也无法燃起。他仍能挥矛争夺指挥权，却已经失去立即点燃粮仓的手段。 多年以后，这件事仍被当事人讲给后来的人听，已经取得的结果没有随着你的离开被收回。"
      ]
    },
    {
      "if": "flag.p_god_boat",
      "title": "被亲眼确认的神迹",
      "text": [
        "船夫把你托起船时留下的湿绳送来作纪念，维利斯确认伤者已经在医棚安顿。那条船仍在河上使用，没有因你离开而重新搁浅。 多年以后，这件事仍被当事人讲给后来的人听，已经取得的结果没有随着你的离开被收回。"
      ]
    },
    {
      "if": "flag.p_god_shed",
      "title": "被亲眼确认的神迹",
      "text": [
        "获救的工匠带着完整工具来领工钱，请你看看自己毫发未伤的手。沈莲确认工棚的梁仍稳稳立在地基上。 多年以后，这件事仍被当事人讲给后来的人听，已经取得的结果没有随着你的离开被收回。"
      ]
    },
    {
      "if": "flag.p_god_well",
      "title": "被亲眼确认的神迹",
      "text": [
        "祠祝派人带来一壶刚打的井水，请宁照尝过以后告诉你，村里的老人已经不用迁走。清水仍在井里，运水车也归还给原主。 多年以后，这件事仍被当事人讲给后来的人听，已经取得的结果没有随着你的离开被收回。"
      ]
    },
    {
      "if": "is.immortal",
      "title": "1166年 · 再到海岸",
      "text": [
        "漫长岁月没有使你忘记走向海岸的那条路。你再来时，许多熟人的孩子已经老去，他们带你看父母留下的工具与书，解释后来怎样使用你曾经争取的生活。你的寿命仍长，这些人却把有限的一生过在了真实存在的家里。"
      ]
    }
  ]
};
