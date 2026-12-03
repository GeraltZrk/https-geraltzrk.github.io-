// s1563《裂冠》；独立复核已同步 BIBLE.md。
export const META = {
  "id": "s1563",
  "era": 1563,
  "title": "裂冠",
  "coin": "金冠",
  "startDate": "1563年秋",
  "intro": [
    "血林沿海的塞拉仍在扩建。移民说这里是终于寻回的家，林地居民却记得他们迁走的屋址。",
    "你的工作把你带到归潮号上，一艘运人也运货的旧船。接下来的冬天，树木将流出红色汁液，王宫将关闭大门。",
    "王冠裂开以后，每一面旗都会向你许诺新世界。先看看他们让谁站在门外，再决定自己的力量用来守住什么。"
  ],
  "tracks": [
    {
      "key": "war",
      "name": "战火",
      "desc": "越高表示战区冲突越重，局部降温不抹去已经发生的损害。",
      "start": 3,
      "min": 0,
      "max": 10,
      "labels": [
        "平息",
        "零星",
        "交战",
        "围城",
        "焚境"
      ]
    },
    {
      "key": "groves",
      "name": "林地安宁",
      "desc": "居民是否能在血林生活，通路与生态是否受到照护。",
      "start": 5,
      "min": 0,
      "max": 10,
      "labels": [
        "枯损",
        "危险",
        "可行",
        "受护",
        "繁生"
      ]
    },
    {
      "key": "refuge",
      "name": "避难保障",
      "desc": "家属、伤员和离岛者能否得到住处、船位与照料。",
      "start": 5,
      "min": 0,
      "max": 10,
      "labels": [
        "流离",
        "缺粮",
        "勉强",
        "有序",
        "安居"
      ]
    },
    {
      "key": "rights",
      "name": "平民权利",
      "desc": "居民能否拒绝任意拘捕，参与影响自身生活的决定。",
      "start": 3,
      "min": 0,
      "max": 10,
      "labels": [
        "任意拘捕",
        "受制",
        "可申诉",
        "能议事",
        "有保障"
      ]
    }
  ],
  "reputations": [
    {
      "key": "crown",
      "name": "王朝",
      "desc": "卡拉桑杜尔的官署与王朝支持者，强调持续有效的命令。",
      "start": 0
    },
    {
      "key": "blade",
      "name": "凯德武人",
      "desc": "看重武艺、传统和军纪的老兵与护卫。",
      "start": 0
    },
    {
      "key": "commons",
      "name": "平民议会",
      "desc": "反对贵族特权的工人和平民组织。",
      "start": 0
    },
    {
      "key": "spear",
      "name": "改革军官",
      "desc": "看重军队改革与国家荣耀的职业军人。",
      "start": 0
    },
    {
      "key": "zeal",
      "name": "达瓦尔教众",
      "desc": "以信仰统一国家的布道者与追随者。",
      "start": 0
    },
    {
      "key": "hero",
      "name": "莉希尔联盟",
      "desc": "期待结束内战、恢复安定的英雄支持者。",
      "start": 0
    }
  ],
  "origins": [
    {
      "id": "craft",
      "name": "回迁工坊",
      "region": "塞拉 · 玻璃坊",
      "nationName": "埃纳尔",
      "blurb": "你在建设新家的工程里谋生，也替自己并不认可的人做过器物。军方开始征用工坊时，归潮号为你提供了看清器物最终去向的机会。",
      "tags": [
        "工坊",
        "回迁者",
        "帝国许诺"
      ],
      "startScene": "p_craft_01",
      "start": {
        "rep": {
          "commons": 1,
          "crown": 1
        },
        "world": {},
        "flags": [
          "origin_craft"
        ],
        "items": {
          "healing_potion": 1,
          "bandage": 2
        },
        "gold": 55
      }
    },
    {
      "id": "chain",
      "name": "锁链与海",
      "region": "艾利安德 · 种植园港",
      "nationName": "埃纳尔",
      "blurb": "你的工作和家属曾被分在不同船次上。一次离岛的机会到来，你要决定怎样打开门，以及带谁一起离开。",
      "tags": [
        "离散家属",
        "水手",
        "自由"
      ],
      "startScene": "p_chain_01",
      "start": {
        "rep": {
          "commons": 1,
          "zeal": -1
        },
        "world": {},
        "flags": [
          "origin_chain"
        ],
        "items": {
          "healing_potion": 1,
          "bandage": 2
        },
        "gold": 25
      }
    },
    {
      "id": "coast",
      "name": "血林旧路",
      "region": "血林 · 塞拉河畔",
      "nationName": "埃纳尔",
      "blurb": "你熟悉河岸通路，却知道熟悉不等于可以替居民做主。军队清理道路时触动了血律，你需要先把受伤的人带出来。",
      "tags": [
        "本地通路",
        "文化边界",
        "血律"
      ],
      "startScene": "p_coast_01",
      "start": {
        "rep": {
          "hero": 1,
          "spear": -1
        },
        "world": {},
        "flags": [
          "origin_coast"
        ],
        "items": {
          "healing_potion": 1,
          "antidote": 1
        },
        "gold": 45
      }
    }
  ],
  "factions": [
    {
      "id": "civic",
      "name": "共同议事",
      "motto": "让受影响的人参与决定。",
      "blurb": "你愿意拆开权力保护自己的规矩，让普通人当面问清代价落在谁身上。",
      "tags": [
        "平民",
        "议事"
      ],
      "start": {
        "rep": {
          "commons": 1
        },
        "world": {
          "rights": 1
        },
        "flags": []
      }
    },
    {
      "id": "discipline",
      "name": "约束武力",
      "motto": "拿起武器，先承担守护的责任。",
      "blurb": "你相信训练和纪律能够保护生活，也认为命令必须接受被保护者的追问。",
      "tags": [
        "军纪",
        "守护"
      ],
      "start": {
        "rep": {
          "spear": 1
        },
        "world": {
          "war": -1
        },
        "flags": []
      }
    },
    {
      "id": "neighbor",
      "name": "共同生活",
      "motto": "给旁人留下安居的位置。",
      "blurb": "你从不同居民具体的需要出发，先兑现救人、归还与照护，再商量共同的未来。",
      "tags": [
        "林地",
        "家园"
      ],
      "start": {
        "rep": {
          "hero": 1
        },
        "world": {
          "refuge": 1
        },
        "flags": []
      }
    }
  ],
  "premades": [
    {
      "id": "liandiel",
      "name": "莉安迪尔",
      "gender": "f",
      "race": "elf",
      "subrace": "moon_elf",
      "cls": "wizard",
      "subclass": "wizard_council",
      "background": "scholar",
      "abil": {
        "str": 8,
        "dex": 16,
        "con": 13,
        "int": 16,
        "wis": 12,
        "cha": 10
      },
      "profs": [
        "arcana",
        "history",
        "investigation"
      ],
      "portrait": "sun_elf_court_mage_f",
      "blurb": "会为玻璃刻符纹的回迁者。",
      "bio": "你从书里认识先祖的大陆，却在工坊看见帝国怎样使用别人的手艺。你给军用器物刻过符纹，知道漂亮的法术也会落到不愿承受它的人身上。归潮号需要会处理伤势与器械的人，你想沿着自己的工作看清结果。",
      "tags": [],
      "origins": [
        "craft"
      ]
    },
    {
      "id": "varian",
      "name": "瓦里安",
      "gender": "m",
      "race": "elf",
      "subrace": "moon_elf",
      "cls": "fighter",
      "subclass": "fighter_company",
      "background": "soldier",
      "abil": {
        "str": 15,
        "dex": 15,
        "con": 14,
        "int": 11,
        "wis": 12,
        "cha": 8
      },
      "profs": [
        "athletics",
        "perception",
        "insight"
      ],
      "portrait": "sun_elf_commandant",
      "blurb": "离开清林队的工坊护卫。",
      "bio": "你曾随军清理血林边缘的道路，后来回到塞拉替工坊押货。你知道军队怎样把难以执行的命令推给最前面的人，也知道有些老兵真心想保护居民。每次听见恢复秩序，你都会先看命令落到谁身上。",
      "tags": [],
      "origins": [
        "craft"
      ]
    },
    {
      "id": "ura",
      "name": "乌拉",
      "gender": "f",
      "race": "orc",
      "subrace": "green_orc",
      "cls": "fighter",
      "subclass": "fighter_company",
      "background": "sailor",
      "abil": {
        "str": 17,
        "dex": 12,
        "con": 15,
        "int": 8,
        "wis": 13,
        "cha": 10
      },
      "profs": [
        "athletics",
        "perception",
        "survival"
      ],
      "portrait": "green_orc_navigator_f",
      "blurb": "记得不同庄园船期的水手。",
      "bio": "你熟悉的海岸由被迫更换的工作串起来，家属的消息也常常随货船失散。你擅长撑船和修缆，不愿别人只看见一双适合战斗的手。一次离岛机会到来时，你想让更多人也能自己决定上不上船。",
      "tags": [],
      "origins": [
        "chain"
      ]
    },
    {
      "id": "dag",
      "name": "达格",
      "gender": "m",
      "race": "orc",
      "subrace": "green_orc",
      "cls": "rogue",
      "subclass": "rogue_shadowhand",
      "background": "urchin",
      "abil": {
        "str": 12,
        "dex": 15,
        "con": 14,
        "int": 12,
        "wis": 14,
        "cha": 8
      },
      "profs": [
        "stealth",
        "sleight",
        "perception"
      ],
      "portrait": "green_orc_spymaster",
      "blurb": "偷过钥匙，也留下过遗憾的人。",
      "bio": "你从看守的习惯里学会寻找空隙，曾经拿到钥匙，却没有时间打开每一扇门。你记得留在后面的声音，仍愿意再次伸手去找门闩。归潮号让你看见逃离不必只靠一个人独自藏好。",
      "tags": [],
      "origins": [
        "chain"
      ]
    },
    {
      "id": "miv",
      "name": "米芙",
      "gender": "f",
      "race": "ruinborn",
      "subrace": "ynnic",
      "cls": "ranger",
      "subclass": "ranger_falah",
      "background": "hunter",
      "abil": {
        "str": 14,
        "dex": 16,
        "con": 13,
        "int": 10,
        "wis": 14,
        "cha": 8
      },
      "profs": [
        "survival",
        "nature",
        "animal"
      ],
      "portrait": "caamas_navigator_f",
      "blurb": "在奎内赫聚落学习的洇河向导。",
      "bio": "你从洇河来到血林，起初误以为同为遗迹精灵就能理解当地的一切。奎内赫居民教你辨认季节、归还取用之物，也教你先问清别人是否愿意帮忙。现在归潮号需要向导，你愿意带它走真正被允许的路。",
      "tags": [],
      "origins": [
        "coast"
      ]
    },
    {
      "id": "rean",
      "name": "雷昂",
      "gender": "m",
      "race": "human",
      "subrace": "lorentish",
      "cls": "bard",
      "subclass": "bard_troubadour",
      "background": "entertainer",
      "abil": {
        "str": 9,
        "dex": 14,
        "con": 14,
        "int": 10,
        "wis": 12,
        "cha": 16
      },
      "profs": [
        "performance",
        "persuasion",
        "insight"
      ],
      "portrait": "gen_human_rogue_m",
      "blurb": "想弄清歌里省略了谁的旅人。",
      "bio": "你曾在港口唱移民重返故土的歌，后来认识了被歌声里那些胜利赶走的人。你没有因此放弃音乐，只开始询问每个故事省略的名字。归潮号往返不同海岸，让你有机会听完不止一边的讲述。",
      "tags": [],
      "origins": [
        "coast"
      ]
    }
  ],
  "companions": {
    "varila": {
      "id": "varila",
      "name": "瓦丽拉",
      "gender": "f",
      "race": "elf",
      "subrace": "moon_elf",
      "cls": "wizard",
      "subclass": "wizard_council",
      "background": "artisan",
      "abil": {
        "str": 8,
        "dex": 15,
        "con": 14,
        "int": 16,
        "wis": 12,
        "cha": 10
      },
      "profs": [
        "arcana",
        "investigation",
        "medicine"
      ],
      "portrait": "sun_elf_artist_f",
      "blurb": "希望手艺仍属于工人的玻璃匠。",
      "bio": "她会认真讲清材料为什么会碎，也会追问国家准备让谁承担碎裂的后果。",
      "tags": [],
      "equip": {
        "weapon": "quarterstaff",
        "armor": null,
        "offhand": null,
        "trinket": null
      }
    },
    "gurzan": {
      "id": "gurzan",
      "name": "古尔赞",
      "gender": "m",
      "race": "orc",
      "subrace": "green_orc",
      "cls": "fighter",
      "subclass": "fighter_company",
      "background": "sailor",
      "abil": {
        "str": 17,
        "dex": 13,
        "con": 15,
        "int": 8,
        "wis": 12,
        "cha": 10
      },
      "profs": [
        "athletics",
        "perception",
        "survival"
      ],
      "portrait": "green_orc_grand_captain",
      "blurb": "寻找妹妹、保护自由船员的舵手。",
      "bio": "他需要真正的船位和离开的权利，不愿用获救者的忠诚换取自由。",
      "tags": [],
      "equip": {
        "weapon": "longsword",
        "armor": "chain_shirt",
        "offhand": "shield",
        "trinket": null
      }
    },
    "nikki": {
      "id": "nikki",
      "name": "妮姬",
      "gender": "f",
      "race": "gnome",
      "subrace": "creek_gnome",
      "cls": "rogue",
      "subclass": "rogue_shadowhand",
      "background": "sailor",
      "abil": {
        "str": 8,
        "dex": 15,
        "con": 14,
        "int": 14,
        "wis": 10,
        "cha": 14
      },
      "profs": [
        "sleight",
        "stealth",
        "investigation"
      ],
      "portrait": "gnome_navigator_f",
      "blurb": "不肯把家乡只留在地图上的测量员。",
      "bio": "她熟悉浅滩、港道与栈桥，也在意那些被地图简化掉的房屋和居民。",
      "tags": [],
      "equip": {
        "weapon": "shortbow",
        "armor": "leather",
        "offhand": null,
        "trinket": null
      }
    },
    "talren": {
      "id": "talren",
      "name": "塔尔伦",
      "gender": "m",
      "race": "ruinborn",
      "subrace": "ynnic",
      "cls": "druid",
      "subclass": "druid_veil",
      "background": "hunter",
      "abil": {
        "str": 9,
        "dex": 14,
        "con": 15,
        "int": 12,
        "wis": 15,
        "cha": 10
      },
      "profs": [
        "nature",
        "survival",
        "medicine"
      ],
      "portrait": "caamas_natural_scientist",
      "blurb": "在血林定居的洇河来客。",
      "bio": "他不替奎内赫长老发言，却愿意将自己学会的谨慎教给同行者。",
      "tags": [],
      "equip": {
        "weapon": "quarterstaff",
        "armor": "leather",
        "offhand": null,
        "trinket": null
      }
    }
  },
  "quests": {
    "q_main": {
      "title": "裂开的王冠",
      "desc": "沿着归潮号的航路，亲自面对争位战争怎样作用于居民。",
      "stages": [
        "看清塞拉的继承危机",
        "前往海岛，分清起义与争位",
        "决定是否主动终结镇压联盟",
        "保护海岛与血林居民",
        "进入塞拉，兑现战后承诺"
      ],
      "doneText": "你已经亲自走到这场争位的终点，并决定将成果留在哪里。"
    },
    "q_prepare": {
      "title": "让准备成为力量",
      "desc": "保住林地暗路、独立船队与不再受家属胁迫的军官，主动改写战争。",
      "stages": [
        "在这次行动中兑现救人和归还，取得林路",
        "在这次行动中保住船员与可航行的军船",
        "在这次行动中接走军官家属，争取反战军官",
        "在这次行动中主动进攻，亲手击败核心对手"
      ],
      "doneText": "三股力量在你亲手进行的决战中兑现，长期内战没有继续。"
    },
    "q_varila": {
      "title": "让手艺留下",
      "desc": "帮助瓦丽拉决定工坊是否继续替战争消耗工人。",
      "stages": [
        "听她说明工坊的处境",
        "在这次行动中决定是否带工人转去救护"
      ],
      "doneText": "工人和工具留了下来，瓦丽拉能够继续选择自己做什么。"
    },
    "q_gurzan": {
      "title": "家属的方向",
      "desc": "寻找古尔赞的妹妹，并保护她自己决定去向的资格。",
      "stages": [
        "前往艾利安德寻找船次",
        "在这次行动中面对重新交人的要求"
      ],
      "doneText": "家属亲自登船，古尔赞的承诺有了真正的回答。"
    },
    "q_nikki": {
      "title": "留一座住得下的房子",
      "desc": "查找侏儒聚落幸存者，并决定避难处是否再次被军队拆走。",
      "stages": [
        "在旧聚落搜寻幸存者",
        "在这次行动中保留或征用避难石屋"
      ],
      "doneText": "幸存者保有住处，保护没有变成新的驱逐。"
    },
    "q_talren": {
      "title": "取用之后",
      "desc": "与塔尔伦照护血林，判断便利的军事方案会把损害留给谁。",
      "stages": [
        "学习血律与聚落的边界",
        "守住冬季避难地",
        "在这次行动中决定怎样修复林地"
      ],
      "doneText": "林地与聚落得到实际照护，承诺没有止于口头。"
    }
  },
  "chapters": [
    {
      "title": "序章 · 回迁工坊",
      "note": "章节跳转会补齐默认进度，完整因果请从序章开始。",
      "scene": "p_craft_01",
      "effects": [
        "level 1",
        "quest q_main start",
        "quest q_prepare start"
      ]
    },
    {
      "title": "序章 · 锁链与海",
      "note": "章节跳转会补齐默认进度，完整因果请从序章开始。",
      "scene": "p_chain_01",
      "effects": [
        "level 1",
        "quest q_main start",
        "quest q_prepare start"
      ]
    },
    {
      "title": "序章 · 血林旧路",
      "note": "章节跳转会补齐默认进度，完整因果请从序章开始。",
      "scene": "p_coast_01",
      "effects": [
        "level 1",
        "quest q_main start",
        "quest q_prepare start"
      ]
    },
    {
      "title": "第一幕 · 王冠裂开",
      "note": "章节跳转会补齐默认进度，完整因果请从序章开始。",
      "scene": "a1_01",
      "effects": [
        "level 2",
        "quest q_main start",
        "quest q_prepare start"
      ]
    },
    {
      "title": "第二幕 · 海上的自由",
      "note": "章节跳转会补齐默认进度，完整因果请从序章开始。",
      "scene": "a2_01",
      "effects": [
        "level 4",
        "quest q_main start",
        "quest q_prepare start",
        "companion +varila",
        "companion +gurzan",
        "companion +nikki",
        "companion +talren",
        "flag met_varila",
        "flag met_gurzan",
        "flag met_nikki",
        "flag met_talren",
        "quest q_varila start",
        "quest q_gurzan start",
        "quest q_nikki start",
        "quest q_talren start"
      ]
    },
    {
      "title": "第三幕 · 回到血林",
      "note": "章节跳转会补齐默认进度，完整因果请从序章开始。",
      "scene": "a3_01",
      "effects": [
        "level 6",
        "quest q_main start",
        "quest q_prepare start",
        "companion +varila",
        "companion +gurzan",
        "companion +nikki",
        "companion +talren",
        "flag met_varila",
        "flag met_gurzan",
        "flag met_nikki",
        "flag met_talren",
        "quest q_varila start",
        "quest q_gurzan start",
        "quest q_nikki start",
        "quest q_talren start"
      ]
    },
    {
      "title": "终章 · 胜者的城",
      "note": "章节跳转会补齐默认进度，完整因果请从序章开始。",
      "scene": "f_01",
      "effects": [
        "level 8",
        "quest q_main start",
        "quest q_prepare start",
        "companion +varila",
        "companion +gurzan",
        "companion +nikki",
        "companion +talren",
        "flag met_varila",
        "flag met_gurzan",
        "flag met_nikki",
        "flag met_talren",
        "quest q_varila start",
        "quest q_gurzan start",
        "quest q_nikki start",
        "quest q_talren start"
      ]
    },
    {
      "title": "凡人改写 · 亲手折断王冠",
      "note": "章节跳转会补齐默认进度，完整因果请从序章开始。",
      "scene": "rw_01",
      "effects": [
        "level 5",
        "quest q_main start",
        "quest q_prepare start",
        "companion +varila",
        "companion +gurzan",
        "companion +nikki",
        "companion +talren",
        "flag met_varila",
        "flag met_gurzan",
        "flag met_nikki",
        "flag met_talren",
        "quest q_varila start",
        "quest q_gurzan start",
        "quest q_nikki start",
        "quest q_talren start",
        "flag rw_path",
        "flag rw_fleet",
        "flag rw_defectors"
      ]
    },
    {
      "title": "神的改写 · 长昼到来",
      "note": "章节跳转会补齐默认进度，完整因果请从序章开始。",
      "scene": "gd_01",
      "effects": [
        "level 3",
        "quest q_main start",
        "quest q_prepare start",
        "companion +varila",
        "companion +gurzan",
        "companion +nikki",
        "companion +talren",
        "flag met_varila",
        "flag met_gurzan",
        "flag met_nikki",
        "flag met_talren",
        "quest q_varila start",
        "quest q_gurzan start",
        "quest q_nikki start",
        "quest q_talren start"
      ]
    }
  ],
  "flagNotes": {
    "craft_varila_aid": "瓦丽拉在工坊出身序章里协助你，尚未正式入队",
    "chain_gurzan_aid": "古尔赞在逃离庄园时与你合作，尚未正式入队",
    "coast_sena_aid": "瑟那在血林出身序章里帮助你辨路和照料居民",
    "a1_talren_guidance": "塔尔伦在清障线提供当面指引，下一场才正式入队",
    "craft_seedlings": "你帮助奎内赫妇人将幼苗移出车道，她将此事告诉林地向导",
    "a1_frenzy_known": "在“被焚过的树根”完成：追查脚印，找出真正袭击哨所的东西",
    "a1_god_healed": "在“船坞里的夜晚”完成：让船坞的伤员重新站起来",
    "a1_grove_promise": "在“瑟那的条件”完成：承诺先救居民，再处理军队要求",
    "a1_guard_limit": "在“荣誉的门槛”完成：要求护卫承诺不向无武器的人动手",
    "a1_island_news": "在“船坞里的夜晚”完成：查问岛上起义和军队的消息",
    "a1_review": "在“临时掌印者”完成：说明逐人复核比无期限扣押更稳妥",
    "a1_roots_restored": "在“说到做到的范围”完成：辨认受损根系，帮助完成有限的修复",
    "a1_terms": "在“不肯同席的人”完成：请各方先回答伤员由谁照料",
    "a1_testimony": "在“山谷的传言”完成：分开亲历者与转述者，保护车夫作证",
    "a2_blockade_passed": "在“越过封锁的帆”完成：辨认灯号间隙，带船越过封锁",
    "a2_bramash_trust": "在“布拉马什的来人”完成：说明归潮号的能力并承诺不扣留家属",
    "a2_citizenship_questioned": "在“新名字的图样”完成：要求筹备者说明孩子的实际权利",
    "a2_gnomes_found": "在“侏儒留下的台阶”完成：固定横梁，把地窖中的人带出来",
    "a2_god_fleet": "在“避风的仓库”完成：把风浪中的民船全带入避风湾",
    "a2_hull_checked": "在“没有主人的船”完成：检查船壳和桅座，找出可修的部位",
    "a2_officer_doubt": "在“西克雷奥的营地”完成：分开军用补给与重新奴役的要求",
    "a2_open_aid": "在“地下印刷房”完成：以亲历的救护事实反对信仰筛选",
    "a2_release_unconditional": "在“释放者的讲坛”完成：要求释奴命令不附加改信和从军条件",
    "a2_tide_known": "在“避风的仓库”完成：核对军船进入浅湾的时刻",
    "a3_faith_peace": "在“信徒失去领路人”完成：让缴械、赔还与继续信仰分别处理",
    "a3_god_refuge": "在“英雄需要听见的话”完成：将战区的伤员完整送出炮火范围",
    "a3_harbor_agreed": "在“几年后的门框”完成：向附近聚落说明泊位的用途和边界",
    "a3_kayd_checked": "在“凯德的旗还在”完成：当着老兵说明撤离需要的真实条件",
    "a3_military_route": "在“军官改变旗帜”完成：核对行军路线，排除以难民作掩护的计划",
    "a3_orcs_departed": "在“驶往索鲁因”完成：协调各船速度，让伤员船不被落下",
    "a3_prison_known": "在“玻璃工的消息网”完成：分开救人线索与家属行程再传递",
    "a3_release_kept": "在“换过旗的仓门”完成：让获释者当面说明自己的现状",
    "canon_won": "在“把胜利留在哪里”完成：留下平民能够申诉的议席",
    "chain_crew": "在“离开的名字”完成：留下做船员，帮助下一批离岸者",
    "chain_decoy": "在“离岸之前”完成：把藏身处留作引走追兵的空舱",
    "chain_delayed": "在“私人的许诺”完成：报出已经公开的损坏，拖延指认",
    "chain_family": "在“离岸之前”完成：把藏身处留给父亲和孩子",
    "chain_landed": "在“塞拉的门”完成：以船员身份要求完成正常验船",
    "chain_medicine": "在“铁环下面”完成：从货箱后绕进药库",
    "chain_refused": "在“私人的许诺”完成：拒绝指认逃亡者，承担额外劳役",
    "chain_ship": "在“潮水之外”完成：记住运送家属的船名",
    "coast_berth": "在“不属于你的土地”完成：请长老说明归潮号可以停靠的位置",
    "coast_diagnosis": "在“借斧的人”完成：检查伤口，分清感染和异样痕迹",
    "coast_laws": "在“不属于你的土地”完成：请塔尔伦教你辨认血律的警兆",
    "coast_loan": "在“红汁之前”完成：带着斧鞘去找借用工具的工人",
    "coast_repaid": "在“取走以后”完成：陪工人补植被毁的河岸",
    "coast_tracks": "在“树后的声音”完成：沿风向找出绕开聚落的撤离路",
    "craft_passengers": "在“归潮号的钟”完成：说明伤员遭遇，请船长留下他们",
    "craft_petition": "在“石阶上的人”完成：替木匠递上原住户的申诉",
    "craft_window": "在“窗上的旧家”完成：检查窗框的受力，阻止伤人事故",
    "ending_commons": "在“把胜利留在哪里”完成：留下平民能够申诉的议席",
    "ending_exile": "在“把胜利留在哪里”完成：带愿意离开的人一起出海",
    "ending_groves": "在“把胜利留在哪里”完成：将岸地和通路交还林地聚落",
    "ending_harbor": "在“把胜利留在哪里”完成：把救护与家属航路留在港口",
    "f_palace_open": "在“王朝最后的门”完成：牵制前庭亲兵，让居民离开交战区",
    "f_prison_freed": "在“名单里的人”完成：组织家属与救护者逐间接出囚犯",
    "gd_companions": "在“回来的时候”完成：与同行者坐下，听各自以后的打算",
    "gd_families": "在“自由的海岸”完成：帮助失散家庭重逢，再由他们决定去留",
    "gd_free_shores": "在“自由的海岸”完成：让各地居民自行选择安居与返乡",
    "gd_from_a1": "在“城门前的回声”完成：亲自结束整个战区的强制统治",
    "gd_from_a2": "在“城门前的回声”完成：亲自结束整个战区的强制统治",
    "gd_from_a3": "在“城门前的回声”完成：亲自结束整个战区的强制统治",
    "gd_from_f": "在“城门前的回声”完成：亲自结束整个战区的强制统治",
    "gd_groves_self": "在“红汁重新流动”完成：请居民自行划定捕鱼与通行的岸段",
    "gd_guards_public": "在“不再执行的命令”完成：让愿意留守的人接受居民共同监督",
    "gd_roads_open": "在“红汁重新流动”完成：沿开放的道路探望获救的各处家庭",
    "gd_soldiers_home": "在“不再执行的命令”完成：让愿意回家的人自行离营",
    "gd_traveled": "在“回来的时候”完成：把庆祝留给居民，继续沿岸探望朋友",
    "gd_won": "神亲手完成全境解放，既有成果永久保留",
    "gurzan_left": "在“家属的方向”完成：接受代理条件，要求家属回岸上等候",
    "gurzan_task": "在“家属的方向”完成：让家属自行登船，拒绝重新交人",
    "lost_a1_07": "受挫于“争粮的街口”的战斗",
    "lost_a1_16": "受挫于“饮血者的冬路”的战斗",
    "lost_a1_19": "受挫于“街垒边的抓捕”的战斗",
    "lost_a2_03": "受挫于“庄园后门”的战斗",
    "lost_a2_07": "受挫于“船舱里的看守”的战斗",
    "lost_a2_15": "受挫于“退潮的战场”的战斗",
    "lost_a3_03": "受挫于“护送到海边”的战斗",
    "lost_a3_07": "受挫于“冬夜的兽群”的战斗",
    "lost_a3_11": "受挫于“第二次攻城的残船”的战斗",
    "lost_a3_15": "受挫于“伊里安的院墙”的战斗",
    "lost_f_02": "受挫于“桥头的长枪”的战斗",
    "lost_p_chain_05": "受挫于“跳板上的棍子”的战斗",
    "lost_p_coast_04": "受挫于“岸上的铁”的战斗",
    "lost_p_craft_05": "受挫于“翻倒的货车”的战斗",
    "lost_rw_03": "受挫于“打开军用水道”的战斗",
    "lost_rw_07": "受挫于“另一面旗抵达”的战斗",
    "met_gurzan": "已结识古尔赞",
    "met_nikki": "已结识妮姬",
    "met_talren": "已结识塔尔伦",
    "met_varila": "已结识瓦丽拉",
    "nikki_left": "在“拆走哪一面墙”完成：拆走石屋梁木，换取军方护航",
    "nikki_task": "在“拆走哪一面墙”完成：留下石屋，另找军用修补材料",
    "officers_seen": "在“两种军队”完成：安排军官保护救护站并接受居民见证",
    "origin_chain": "出身：锁链与海",
    "origin_coast": "出身：血林旧路",
    "origin_craft": "出身：回迁工坊",
    "p_chain_god": "在“离开的名字”完成：打开岸上所有看得见的镣铐",
    "p_coast_god": "在“河上无名的人”完成：把断桥稳稳放回两岸之间",
    "p_craft_god": "在“归潮号的钟”完成：托住倾斜的钟楼和满船伤员",
    "promised_family": "在“回去的方向”完成：答应协助寻找失散家属",
    "promised_groves": "在“沿河入城”完成：留在船上，维持与聚落的往来",
    "rw_blade": "在“凯德亲自拦路”完成：贴近剑锋，借他的重击夺下长剑",
    "rw_calasandur_defeated": "在“关上指挥室的门”完成：夺下印信，押他到全军面前解除指挥",
    "rw_committed": "在“由你先动手”完成：先打通河口，再从林道逼近王宫",
    "rw_craft": "在“凯德亲自拦路”完成：引他踏上旧支架，亲手拆掉承重楔",
    "rw_defectors": "家属脱离胁迫，反战军官愿意协作",
    "rw_fleet": "自由船队已准备航行",
    "rw_god_prepared": "神已亲自补齐林路、船队与自由军官",
    "rw_inside": "在“被答应的路”完成：撬开旧排水口，亲自带队进入王都",
    "rw_kayd_defeated": "在“凯德亲自拦路”完成：贴近剑锋，借他的重击夺下长剑",
    "rw_officers": "在“不再为家属低头”完成：让军官护住平民出口，自己进攻港防",
    "rw_path": "林地居民已开放可用暗路",
    "rw_rope": "在“凯德亲自拦路”完成：利用准备好的绳索，困住他的攻势后制服他",
    "rw_sailed": "在“回到共同的岸”完成：把港口交还居民，继续沿岸帮助重建",
    "rw_stayed": "在“回到共同的岸”完成：留在港口参与重建，接受同样的监督",
    "rw_won": "主角亲手击败镇压联盟，内战提前结束",
    "talren_left": "在“火与新芽”完成：允许军队烧出更宽的防线",
    "talren_task": "在“火与新芽”完成：修复林地和围栏，保护共同的住处",
    "varila_left": "在“工坊的选择”完成：让工坊继续军用生产，换取眼前粮食",
    "varila_task": "在“工坊的选择”完成：带工人和工具转去救护站",
    "won_a1_07": "赢得“争粮的街口”的战斗",
    "won_a1_16": "赢得“饮血者的冬路”的战斗",
    "won_a1_19": "赢得“街垒边的抓捕”的战斗",
    "won_a2_03": "赢得“庄园后门”的战斗",
    "won_a2_07": "赢得“船舱里的看守”的战斗",
    "won_a2_15": "赢得“退潮的战场”的战斗",
    "won_a3_03": "赢得“护送到海边”的战斗",
    "won_a3_07": "赢得“冬夜的兽群”的战斗",
    "won_a3_11": "赢得“第二次攻城的残船”的战斗",
    "won_a3_15": "赢得“伊里安的院墙”的战斗",
    "won_f_02": "赢得“桥头的长枪”的战斗",
    "won_p_chain_05": "赢得“跳板上的棍子”的战斗",
    "won_p_coast_04": "赢得“岸上的铁”的战斗",
    "won_p_craft_05": "赢得“翻倒的货车”的战斗",
    "won_rw_03": "赢得“打开军用水道”的战斗",
    "won_rw_07": "赢得“另一面旗抵达”的战斗",
    "a2_god_families": "主角以神力解开军官家属的库房，家庭自由离开且反战承诺已成立"
  },
  "endings": {
    "commons": {
      "title": "留下议席",
      "subtitle": "胜者仍须听见门外的人",
      "art": "ev_diverse_court",
      "text": [
        "你把多年争来的发言位置留在塞拉，新的统治者无法把所有居民当作只能等待命令的人。获释者、工匠和避难家庭进入会堂，开始为自己的住处与工作提出要求。莉希尔仍是这座城的胜者，你留下的是一处能够当面要求她回答的地方。",
        "归潮号继续往返，坐过你身边的人也会离开去生活。你没有把战争之后的危险说成已经消失，城中的等级和扩张欲望仍然存在，但今天被救下的人不必为自己的存在道歉。你在门边留了一张空椅子，等下一位有事要说的居民。"
      ]
    },
    "harbor": {
      "title": "港口的灯",
      "subtitle": "家属仍有可以求助的归途",
      "art": "ev_treasure_fleet_ship",
      "text": [
        "你守住了一个可以求助的港口，归潮号和其他民船能够接走家属、运来药物，也让受伤的人有地方安睡。莉希尔的新政府承认这处安排，前往码头的人不必先属于胜利的一方。你把它交给长期住在这里的居民共同维持。",
        "城墙上升起新的旗，港口的生活却仍由愿意留下的船员和照护者承担。有人修船，有人烧水，有人去更远的岛上接亲人。帝国以后仍可能走向危险，此刻亮着的灯却已替具体的人改变了归途。"
      ]
    },
    "groves": {
      "title": "还给森林",
      "subtitle": "将生活交还住在这里的人",
      "art": "ev_feyforest",
      "text": [
        "你回到血林，将战争夺走的一部分岸地和通路归还给生活在那里的人。奎内赫的长老和萨满依照自己的规矩处理聚落事务，归潮号只在获得允许的地方停靠。莉希尔取得塞拉的事实仍然存在，林地却没有因为这场胜利就失去所有声音。",
        "冬季红汁继续沿树干流淌，居民重新种下幼苗，捕鱼的工具也回到河边。你沿着最早修复的那段根系走了一圈，看见新芽撑开湿土。留下的成果不会让危险永远绝迹，但它让一群人能够在自己的家里决定下一年怎样生活。"
      ]
    },
    "exile": {
      "title": "带走余火",
      "subtitle": "让愿意离开的人自己掌舵",
      "art": "ev_treasure_fleet_ship",
      "text": [
        "你带着愿意离开塞拉的人出海，莉希尔的旗在岸上逐渐变小。船上有人是失去家园的居民，有人只是再不愿将生活交给不断更换的胜者。你没有答应大海另一端没有困难，只保证这次航程由登船的人自己决定。",
        "归潮号载着工具、种子和能够继续工作的双手，驶过你们曾经接走伤员的海面。有人会回到索鲁因找家属，有人希望在别处重新开炉。你保存下来的生活将在不同地方继续，不需要等帝国先为它们取一个共同的名字。"
      ]
    },
    "unbroken": {
      "title": "王冠之下无人",
      "subtitle": "你亲手击败镇压联盟，提前结束里安维萨",
      "art": "ev_dark_forest",
      "text": [
        "你亲手击败凯德、当面解除卡拉桑杜尔的统治，并阻止另一支军队接管王都，里安维萨在1566年结束。那场将延续多年、把救国英雄和国家推向种族清洗的战争没有继续发展，艾莉莎的净化计划不会在1615年出现，1630年的灭国围剿也不会到来。",
        "塞拉仍有军队，也有争论和需要修复的房屋，但军队不再以家属和奴役维持服从，居民能够要求公开回答。本地聚落保有自己的生活，离岛的兽人能够自由选择返航或在别处定居，港口的身份不再由哪一面征服旗帜决定。",
        "归潮号经过你们最早修补的泊位，船员向岸上的熟人招手。人们记得你曾走过凯德守住的台阶，也记得那之后没有人被迫跪下来迎接另一位不许质疑的统治者。这是你和同行者真正赢到手的未来。"
      ]
    },
    "dawn": {
      "title": "长昼",
      "subtitle": "你彻底解放战区，截断清洗帝国的未来",
      "art": "ev_dark_forest",
      "text": [
        "你亲手击败凯德、解除卡拉桑杜尔的强制统治，并把解放带到整个战区。里安维萨被彻底结束，种族奴役和政治人质失去维持国家的权力，莉希尔不再走向以清洗统治大陆的帝国。1615年的净化计划与1630年的灭国围剿都不会发生。",
        {
          "if": "flag.gd_from_a1",
          "text": "你在1564年城门冲突时出手，将继承危机刚引燃的战火彻底扑灭。此前被驱逐的居民回到获准生活的家园，旧伤得到照料，海岛居民从这一年起便能恢复自由往来，不必再经历争位者相继征发的岁月。"
        },
        {
          "if": "flag.gd_from_a2",
          "text": "你从1566年的海岛来到王宫。已经发生的起义与镇压不会被改称一场梦，获释者仍记得自己争取自由的经历。你保住他们已赢得的成果，也让还被拘禁的人同时获得自由。"
        },
        {
          "if": "flag.gd_from_a3",
          "text": "你在海岛易手、居民多年辗转之后来到塞拉。失去的家园得到重建，已经离岛的人能够自由决定返航或留下。神迹承认他们走过的苦难，也将他们从其余漫长战事中解救。"
        },
        {
          "if": "flag.gd_from_f",
          "text": "你在1574年王宫前庭出手，亲眼看见整整十年战争留下的伤者与废屋。那些经历没有被抹去，获救者得到的是完整的重建与安宁，没有新的胜者可以再以复仇为由支配他们。"
        },
        "血林的树汁仍在冬天流动，海岛的人仍会选择远行，塞拉仍有争论和新的工作。不同的居民可以对未来说出不同的话，战斗已经结束，神迹不会收回。归潮号驶过海湾时，岸上的孩子把手举高，向那个真正让他们回到家园的人挥手。",
        "这一次靠岸的人可以慢慢卸下行李，再决定明天住在哪里。"
      ],
      "divine": true
    }
  },
  "endingScenes": {
    "commons": "end_commons",
    "harbor": "end_harbor",
    "groves": "end_groves",
    "exile": "end_exile",
    "unbroken": "rw_end",
    "dawn": "gd_end"
  },
  "epilogues": [
    {
      "if": "flag.canon_won && !flag.rw_won && !flag.gd_won && flag.ending_commons",
      "title": "1576年，会堂门内",
      "text": [
        "留在会堂的席位仍有人使用。搬运工能带着欠薪来申诉，获释者能够当面反驳将自己继续视为财产的人。你的名字没有替所有人发言，大家记住的是门曾经被你打开。"
      ]
    },
    {
      "if": "flag.canon_won && !flag.rw_won && !flag.gd_won && flag.ending_harbor",
      "title": "1576年，靠泊之处",
      "text": [
        "民用港继续接纳愿意离开战区的人。船员把空余舱位用于伤员和家属，港口管理者若想改变用途，必须面对那些长期照料这里的居民。"
      ]
    },
    {
      "if": "flag.canon_won && !flag.rw_won && !flag.gd_won && flag.ending_groves",
      "title": "1576年，河岸新苗",
      "text": [
        "新栽的树遮住了一部分旧车辙。奎内赫长老仍按自己的需要安排岸段，归潮号停靠以前会先问过居民，孩子们开始把重新安全的水边当作日常。"
      ]
    },
    {
      "if": "flag.canon_won && !flag.rw_won && !flag.gd_won && flag.ending_exile",
      "title": "1576年，不同的家",
      "text": [
        "登上归潮号的人在不同地方重新生活，有人开工坊，有人捕鱼，也有人终于与失散家属住到一起。离开塞拉没有消除每一场苦难，却保住了他们自己选择下一处家园的机会。"
      ]
    },
    {
      "if": "flag.canon_won && !flag.rw_won && !flag.gd_won",
      "title": "1615年，被泄露的计划",
      "text": [
        "莉希尔后来以艾莉莎之名统治，种族等级和扩张理想发展成针对诺鲁因的净化计划。埃兰迪尔·毒箭将计划泄露，巨魔湾协约与遗迹精灵盟友开始联合对抗埃纳尔。你当年保住的人和地方并非毫无意义，却未曾解除整个帝国走向清洗的权力。"
      ]
    },
    {
      "if": "flag.canon_won && !flag.rw_won && !flag.gd_won",
      "title": "1630年，帝国之后",
      "text": [
        "埃纳尔在联军与洛伦特进攻中覆灭，艾莉莎乘飞城逃走，血林成为洛伦特的新殖民地。还记得归潮号的人继续寻找亲人和住处，也记得在更早的战争里，曾有人将具体的生命看得比旗帜更重。"
      ]
    },
    {
      "if": "flag.rw_won",
      "title": "1576年，停止被征用的船",
      "text": [
        "十年前被你亲手打开的塞拉河口仍允许民船自由航行。军官的家属不再被扣作忠诚担保，归潮号和其他船一样凭自愿雇佣招人，起义者与林地居民能够决定自己的航路。"
      ]
    },
    {
      "if": "flag.rw_won",
      "title": "1596年，可以撤换的统领",
      "text": [
        "塞拉的一任警备统领因滥用权力被公开撤换，没有人需要再发动一次争位战争。他的部下记得凯德怎样败在你手中，也知道那场胜利确立的是军队接受监督，而非永久拥戴另一个英雄。"
      ]
    },
    {
      "if": "flag.rw_won",
      "title": "1615年，没有净化计划",
      "text": [
        "这一年的诺鲁因没有发现埃纳尔准备清洗大陆的秘密计划。莉希尔没有通过多年全面内战取得无限权力，各族居民的身份也没有被剥夺，邻国与本地聚落争论的是边界与贸易，不是如何阻止一场灭绝。"
      ]
    },
    {
      "if": "flag.rw_won",
      "title": "1630年，仍能回家的岸",
      "text": [
        "塞拉没有遭到那场摧毁帝国的联军围剿，血林居民也没有随战争被整体转交给洛伦特。人们将1566年称作裂冠之年，记住你当面击败镇压者之后留下的自由，以及没有再被战争夺走的家。"
      ]
    },
    {
      "if": "flag.gd_won",
      "title": "十年后，开放的门",
      "text": [
        "孩子们已不知道王宫曾用怎样的方式让城里人害怕。公开的管理者仍要回答居民的追问，凯德与卡拉桑杜尔的败北没有被改写成另一位统治者获得任意处置所有人的资格。"
      ]
    },
    {
      "if": "flag.gd_won",
      "title": "海岛上的自由居民",
      "text": [
        "恩德拉利安德的人能够选择留下或远行，旧财产名册永远失去把他们交回庄园的力量。神迹解开的自由没有附上改信、服役或终身效忠的条件，家属可以完整地商量自己想过的生活。"
      ]
    },
    {
      "if": "flag.gd_won",
      "title": "血林的下一个冬天",
      "text": [
        "红汁重新沿健康的树干流动，居民的生活区与道路不再遭到饮血者袭击。哭泣之母的信徒继续照护取用之物，神的胜利保住了他们自行生活和理解承诺的能力，没有将土地交给新的军队。"
      ]
    },
    {
      "if": "flag.gd_won",
      "title": "1630年，未曾到来的围剿",
      "text": [
        "没有净化帝国，也没有以消灭它为目标的灭国战争。塞拉、海岛和血林仍有不同的共同体和不同的意见，人们知道神真正结束了那场大祸，历史没有绕开胜利再把同一种灾难送回来。"
      ]
    },
    {
      "if": "(flag.rw_won || flag.gd_won) && is.immortal",
      "title": "比一生更长的重逢",
      "text": [
        "你后来再访河湾，早年的孩子已经把归潮号的故事讲给自己的孩子。你的容貌仍然年轻，记忆里的人却各自走过完整的一生。因为那场胜利，他们的后代谈论的是怎样生活，而不是怎样从同一场战争中逃走。"
      ]
    },
    {
      "if": "flag.varila_task && !flag.varila_left",
      "title": "瓦丽拉的以后",
      "text": [
        "瓦丽拉重新开起工坊，学徒能按自己的意愿留下或离开。她寄来一枚新灯罩，说这次没有任何人催她把玻璃做成武器。"
      ]
    },
    {
      "if": "flag.varila_left",
      "title": "瓦丽拉自己的选择",
      "text": [
        "你们没有重新同行。瓦丽拉仍按离队时的决定照护自己想保护的人，后来取得的胜利没有替你抹去那一次分歧。"
      ]
    },
    {
      "if": "flag.gurzan_task && !flag.gurzan_left",
      "title": "古尔赞的以后",
      "text": [
        "古尔赞和妹妹在约定的港口相见，彼此都有了自己的工作。他仍会驾驶归潮号，却终于可以在靠岸以后安心离船。"
      ]
    },
    {
      "if": "flag.gurzan_left",
      "title": "古尔赞自己的选择",
      "text": [
        "你们没有重新同行。古尔赞仍按离队时的决定照护自己想保护的人，后来取得的胜利没有替你抹去那一次分歧。"
      ]
    },
    {
      "if": "flag.nikki_task && !flag.nikki_left",
      "title": "妮姬的以后",
      "text": [
        "妮姬继续修订航图，也把幸存者修好的房屋画在空白处。她说水深不能记错，住在岸上的人同样不能被省略。"
      ]
    },
    {
      "if": "flag.nikki_left",
      "title": "妮姬自己的选择",
      "text": [
        "你们没有重新同行。妮姬仍按离队时的决定照护自己想保护的人，后来取得的胜利没有替你抹去那一次分歧。"
      ]
    },
    {
      "if": "flag.talren_task && !flag.talren_left",
      "title": "塔尔伦的以后",
      "text": [
        "塔尔伦留在与居民共同修复的河湾，带新来的旅人逐一问过通路的主人。他学到的谨慎仍在帮助后来的人。"
      ]
    },
    {
      "if": "flag.talren_left",
      "title": "塔尔伦自己的选择",
      "text": [
        "你们没有重新同行。塔尔伦仍按离队时的决定照护自己想保护的人，后来取得的胜利没有替你抹去那一次分歧。"
      ]
    },
    {
      "if": "flag.a2_god_families",
      "title": "没有抵押的家属",
      "text": [
        "那些从库房里自由走出的家属后来分散到不同港口生活。军官仍须为自己的行动负责，却没有人可以再用他们的亲人抵押忠诚。归潮号再访时，孩子已经能够自己从岸边走上甲板。"
      ]
    }
  ]
};
