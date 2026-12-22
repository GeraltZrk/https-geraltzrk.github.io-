// s1687《八席》/ act2_r1.js：骨架。每一场照 SCENES_1.md 的同名条目写满正文，去向和标记照这里。
export const SCENES = {

a2k_01: {
  id: 'a2k_01',
  title: '跟我来',
  chapter: '一统 · 跟我来',
  art: 'ev_corinite_war',
  text: ['（待写）'],
  first: ['flag called1'],
  choices: [
    { text: '第一个冲进缺口，让他们看着你的背', goto: 'a2k_02', effects: ['hp -6'] },
    { text: '拽住鼓手托比：敲！我走你旁边', goto: 'a2k_02', effects: ['flag k_song'] },
    {
      text: '带人绕下河滩，截住扑向国王的飞龙',
      check: { skill: 'athletics', dc: 14, adv: 'flag.ferry_royal' },
      ok: { text: '（待写）', goto: 'a2k_02' },
      fail: { text: '（待写）', effects: ['hp -4'], goto: 'a2k_02' },
    },
    { text: '喊安卡迪亚的口令：横队，上刺刀！', tag: '联络官', if: 'origin == \'musket\'', goto: 'a2k_02' },
  ],
},

// 待写战斗：regent_spent×1，seat_wizard×1
a2k_02: {
  id: 'a2k_02',
  title: '泥里的摄政',
  art: 'ev_mage_moon_alter',
  text: ['（待写）'],
  choices: [
    { text: '举着门板一步一步逼过去，耗干他的力气', goto: 'a2k_03', effects: ['flag regent_jailed'] },
    { text: '冲他喊：里奥内还等你回去下棋！', goto: 'a2k_03', effects: ['flag regent_jailed'] },
    { text: '叫火枪手朝过河的兵开枪，逼他去挡', goto: 'a2k_03', effects: ['flag regent_shot', 'world consent -1', 'flag regent_jailed'] },
  ],
},

a2k_03: {
  id: 'a2k_03',
  title: '打伞的人',
  text: ['（待写）'],
  first: ['rest long', 'flag marshal'],
  choices: [
    { text: '放慢马，让茜比拉举着伞走完全程', if: '!flag.a2k_03_s2', once: true, effects: ['rep nobles -1', 'rep folk +1', 'flag a2k_03_s2'], result: ['（待写）'] },
    { text: '下马，把伞接过来，两个人一起遮', if: '!flag.a2k_03_s2', once: true, effects: ['flag cib_respect', 'flag a2k_03_s2'], result: ['（待写）'] },
    {
      text: '叫茜比拉去给扎斯拉打伞',
      if: '!flag.a2k_03_s2',
      once: true,
      effects: [{ if: 'met.zathra', then: ['approval zathra +1'] }, 'rep nobles -2', 'flag a2k_03_s2'],
      result: ['（待写）'],
    },
    {
      text: '人群朝摄政扔石头，勒住马替他挡一块',
      if: '!flag.a2k_03_s2',
      once: true,
      effects: ['flag regent_honor', 'rep folk -1', 'flag a2k_03_s2'],
      result: ['（待写）'],
    },
    { text: '捡起大衣一件件叠好：查到了我自己上门告诉你', if: 'flag.a2k_03_s2', goto: 'a2k_04', effects: ['flag k_coats', 'rep folk +1'] },
    { text: '拧大衣接一杯水递给埃米尔：是雪水，你就喝了', if: 'flag.a2k_03_s2', goto: 'a2k_04', effects: ['flag emil_ran', 'rep wizards -1'] },
    { text: '信埃米尔，给十一家双份抚恤', if: 'flag.a2k_03_s2', goto: 'a2k_04', effects: ['rep folk -1'] },
  ],
},

// 待写战斗：black_acolyte×1，skeleton_legionary×2
a2k_04: {
  id: 'a2k_04',
  title: '八席的晚饭',
  art: 'ev_mages_estate_mad',
  text: ['（待写）'],
  first: ['codex marilde', 'codex esthil', 'flag marilde_rebel'],
  choices: [
    { text: '掀翻桌子，替玛丽尔德挡住那道火', if: '!flag.a2k_04_s2', once: true, effects: ['hp -6', 'flag k_shield', 'flag a2k_04_s2'], result: ['（待写）'] },
    { text: '当众念克雷戈尔的底细：你烧死过自己一个营', if: '!flag.a2k_04_s2 && flag.book_generals', once: true, effects: ['flag a2k_04_s2'], result: ['（待写）'] },
    {
      text: '抓住她的手腕：说完再走！',
      if: '!flag.a2k_04_s2',
      once: true,
      check: { skill: 'athletics', dc: 15 },
      ok: { text: '（待写）', effects: ['flag a2k_04_s2'] },
      fail: { text: '（待写）', effects: ['hp -4', 'flag a2k_04_s2'] },
    },
    { text: '帮八席拿人', if: '!flag.a2k_04_s2', once: true, effects: ['rep wizards +1', 'flag a2k_04_s2'], result: ['（待写）'] },
    { text: '亲埃蕾洛娜', if: 'flag.a2k_04_s2', goto: 'a2k_05', effects: ['flag love_ere'] },
    { text: '扇埃蕾洛娜一巴掌', if: 'flag.a2k_04_s2', goto: 'a2k_05', effects: ['flag ere_slapped'] },
    { text: '问她：你明知道我恨你，为什么还要替我挡？', if: 'flag.a2k_04_s2', goto: 'a2k_05', effects: ['flag ere_talk'] },
  ],
},

// 待写战斗：noble_duellist×1
a2k_05: {
  id: 'a2k_05',
  title: '断桥上的女王',
  art: 'ev_wex_precipice',
  text: ['（待写）'],
  first: ['world waterline =5', 'world unity +3', 'codex blademarches'],
  choices: [
    { text: '趁她坐着等，一脚把她踹下河，再伸手拉她', goto: 'a2k_06', effects: ['flag rayne_beaten'] },
    { text: '冲对岸喊：跟我来！', goto: 'a2k_06', effects: ['flag rayne_awed'] },
    { text: '把剑放在她脚边：城进来，剑、名字、规矩都还是你的', goto: 'a2k_06', effects: ['flag rayne_ally', 'rep realms +2', 'rep royal -1'] },
    { text: '把断桥一块板一块板提起来接好，走过去', goto: 'a2k_06', effects: ['flag rayne_ally', 'world unity +2'] },
  ],
},

// 待写战斗：black_acolyte×1，wight×2
a2k_06: {
  id: 'a2k_06',
  title: '四十张空铺',
  art: 'ev_undead_army',
  text: ['（待写）'],
  first: ['rest long'],
  choices: [
    { text: '吹哨叫醒全营', goto: 'a2k_07', effects: ['flag k_awake'] },
    {
      text: '摸黑把活人一个一个捂着嘴拖出来',
      check: { skill: 'stealth', dc: 13 },
      ok: { text: '（待写）', goto: 'a2k_07' },
      fail: { text: '（待写）', effects: ['hp -4'], goto: 'a2k_07' },
    },
    { text: '压低嗓子下口令：第九团，全体，出帐列队！', goto: 'a2k_07' },
    { text: '告诉科里：你娘玛歌还在鱼市等你', if: 'flag.margo_debt || flag.funeral_name', goto: 'a2k_07' },
  ],
},

// 待写战斗：thal×1，wight×2，ungulan_aux×1
a2k_07: {
  id: 'a2k_07',
  title: '九千只手',
  text: ['（待写）'],
  choices: [
    { text: '喊：跟我来！压着他们往前冲', goto: 'a2k_08', effects: ['flag called2'] },
    { text: '叫托比敲那首下流小调', goto: 'a2k_08', effects: ['flag k_song'] },
    { text: '一个人先走进死人堆里', goto: 'a2k_08', effects: ['hp -5'] },
    { text: '给前三排念安魂词', tag: '神职', if: 'class == \'cleric\' || class == \'paladin\'', goto: 'a2k_08' },
  ],
},

a2k_08: {
  id: 'a2k_08',
  title: '白布',
  text: ['（待写）'],
  first: [
    'rest short',
    'flag line_army',
    'codex linked_army',
    { if: '!flag.mog_out', then: ['flag mog_dead', 'companion -zathra', 'quest q_zathra stage 2'] },
  ],
  choices: [
    { text: '扛起第五十一个，摔在国王面前', goto: 'a2k_09', effects: ['flag camir_told'] },
    { text: '掀开白布，把五十一个名字念出来，写在纸上', goto: 'a2k_09', effects: ['flag k_names51', 'item +thousand_names', 'rep folk +2'] },
    { text: '谁都不说，一个人上马去黑塔，找那个说真话的人', goto: 'a2k_09', effects: ['flag went_alone'] },
  ],
},

// 待写战斗：marilde×1，开场单独一个。半血时 beats 里 summon wight×2，写 hpMult: 0.5
a2k_09: {
  id: 'a2k_09',
  title: '两副碗筷',
  text: ['（待写）'],
  choices: [
    { text: '掀桌子拔刀', goto: 'a2k_10', effects: ['flag marilde_dead', 'flag rule_three', 'flag page_1615'] },
    {
      text: '说：好，我当。等她来给你披大衣，一刀刺过去',
      check: { skill: 'deception', dc: 15 },
      ok: { text: '（待写）', effects: ['flag marilde_dead', 'flag rule_three', 'flag page_1615'], goto: 'a2k_10' },
      // 失败接战斗，战斗的 win、lose 都照抄这里的标记和去向
      fail: { text: '（待写）', effects: ['flag marilde_dead', 'flag rule_three', 'flag page_1615'], goto: 'a2k_10' },
    },
    {
      text: '抢过桌下那道水线，按到她自己胸口',
      check: { skill: 'sleight', dc: 14, adv: "class == 'rogue'" },
      ok: { text: '（待写）', effects: ['flag marilde_dead', 'flag rule_three', 'flag page_1615'], goto: 'a2k_10' },
      // 失败接战斗，战斗的 win、lose 都照抄这里的标记和去向
      fail: { text: '（待写）', effects: ['hp -8', 'flag marilde_dead', 'flag rule_three', 'flag page_1615'], goto: 'a2k_10' },
    },
    {
      text: '走到塔外，把雨还给天',
      tag: '神',
      if: 'is.god',
      goto: 'gd_k_01',
      effects: [
        'unflag gd_from_a1',
        'unflag gd_from_a2',
        'unflag gd_from_n',
        'unflag gd_from_a3',
        'unflag gd_from_f',
        'flag gd_from_a2',
        'flag rt_k',
        'flag marilde_dead',
        'flag rule_three',
        'flag page_1615',
      ],
    },
  ],
},

a2k_10: {
  id: 'a2k_10',
  title: '干操场',
  text: ['（待写）'],
  first: ['world waterline =6'],
  choices: [
    { text: '下令：兵先松！', if: '!flag.a2k_10_s2', once: true, effects: ['flag k_said', 'flag a2k_10_s2'], result: ['（待写）'] },
    { text: '先放托比一个人，看看灵不灵', if: '!flag.a2k_10_s2', once: true, effects: ['flag k_tried'], result: ['（待写）'] },
    { text: '叫埃米尔站到第一排，跟他们一起听', if: '!flag.a2k_10_s2', once: true, effects: ['flag k_tried', 'flag emil_ran'], result: ['（待写）'] },
    { text: '咬着牙不念', if: '!flag.a2k_10_s2 && flag.k_tried', once: true, effects: ['hp -4'], result: ['（待写）'] },
    { text: '扑过去抱住托比', if: 'flag.a2k_10_s2', goto: 'a2k_11', effects: ['flag ninth_dead', 'flag toby_dead'] },
    { text: '把流进他们身上的水抢回来自己喝', if: 'flag.a2k_10_s2', goto: 'a2k_11', effects: ['hp -12', 'flag ninth_eight', 'flag ninth_dead', 'flag toby_dead'] },
    { text: '冲进去把他们的手一只一只按到一起', if: 'flag.a2k_10_s2', goto: 'a2k_11', effects: ['flag ninth_eight', 'flag ninth_dead', 'flag toby_dead'] },
    { text: '说一个字：停', tag: '神', if: 'flag.a2k_10_s2 && is.god', goto: 'a2k_11', effects: ['flag ninth_god'] },
  ],
},

a2k_11: {
  id: 'a2k_11',
  title: '刻了名字的子弹',
  text: ['（待写）'],
  first: ['flag emil_lied', 'quest q_edith stage 2'],
  choices: [
    { text: '把枪口按在自己胸口：开。开完替我去敲门', goto: 'a2k_12', effects: ['flag k_owned', 'item +bullet_named'] },
    {
      text: '告诉她：口令是埃米尔教的，他骗了我',
      check: { skill: 'persuasion', dc: 15, adv: 'flag.ninth_eight' },
      ok: { text: '（待写）', goto: 'a2k_12' },
      fail: { text: '（待写）', effects: ['hp -10', 'flag edith_left', 'companion -edith'], goto: 'a2k_12' },
    },
    { text: '转过身，把后背给她', goto: 'a2k_12', effects: ['flag edith_wavered'] },
    { text: '喊卫兵：拿下她！', goto: 'a2k_12', effects: ['flag edith_left', 'companion -edith'] },
  ],
},

a2k_12: {
  id: 'a2k_12',
  title: '金冠落井',
  art: 'ev_mages_estate_mad',
  text: ['（待写）'],
  choices: [
    { text: '憋住气，掐死他', goto: 'a2k_13', effects: ['flag choked_camir', 'flag camir_cloak'] },
    {
      text: '拔出他送你的刀，架在他脖子上',
      check: { skill: 'intimidation', dc: 15 },
      ok: { text: '（待写）', effects: ['item -camir_dagger', 'flag camir_cloak'], goto: 'a2k_13' },
      fail: { text: '（待写）', effects: ['hp -6', 'item -camir_dagger', 'flag camir_cloak'], goto: 'a2k_13' },
    },
    { text: '扯下披风摔在他脚边，自己跳下去', goto: 'a2k_13', effects: ['flag k_jumped', 'flag camir_cloak'] },
    { text: '揪住埃米尔的胖脖子，拖他一起下井', goto: 'a2k_13', effects: ['hp -6', 'flag emil_ran', 'flag camir_cloak'] },
    {
      text: '叫金冠停在井口上，一枚都掉不下去',
      tag: '神',
      if: 'is.god',
      goto: 'gd_k_01',
      effects: [
        'unflag gd_from_a1',
        'unflag gd_from_a2',
        'unflag gd_from_n',
        'unflag gd_from_a3',
        'unflag gd_from_f',
        'flag gd_from_n',
        'flag rt_k',
        'flag camir_cloak',
      ],
    },
  ],
},

a2k_13: {
  id: 'a2k_13',
  title: '井底',
  text: ['（待写）'],
  first: ['level 6', 'rest long', 'flag lionel_dead'],
  choices: [
    { text: '留下来，等第七场，叫他们来求我', goto: 'a3k_01', effects: ['quest q_crown stage 2'] },
    {
      text: '喊：我要上庭！（卡米尔不会再护着你）',
      goto: 'a3l_01',
      effects: ['flag crossed', 'flag from_k', 'unflag rt_k', 'flag rt_l', 'rep royal -2', 'quest q_law start'],
    },
    {
      text: '跟玛歌钻下水道（丢下元帅的杖）',
      goto: 'a3h_01',
      effects: ['flag crossed', 'flag from_k', 'unflag rt_k', 'flag rt_h', 'rep wizards -2', 'quest q_home start'],
    },
    { text: '自己解开皮带爬出去，再也不回来', goto: 'end_away', effects: ['flag walked_away'] },
  ],
},

};
