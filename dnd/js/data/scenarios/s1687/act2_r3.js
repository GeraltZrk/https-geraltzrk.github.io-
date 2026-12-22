// s1687《八席》/ act2_r3.js：骨架。每一场照 SCENES_3.md 的同名条目写满正文，去向和标记照这里。
export const SCENES = {

a2h_01: {
  id: 'a2h_01',
  title: '割',
  chapter: '乡土 · 牵手',
  art: 'ev_corinite_war',
  text: ['（待写）'],
  first: ['flag h_nine', 'flag think_cut'],
  choices: [
    { text: '一刀割到底', goto: 'a2h_02' },
    { text: '把刀塞进国王手里：你怕死人，你自己割', goto: 'a2h_02', effects: ['flag h_knife'] },
    { text: '盯着他的眼睛问：死谁？', goto: 'a2h_02', effects: ['flag cut_doubt'] },
    {
      text: '先一肘撞翻埃蕾洛娜',
      check: { skill: 'athletics', dc: 13 },
      ok: { text: '（待写）', goto: 'a2h_02' },
      fail: { text: '（待写）', effects: ['hp -5'], goto: 'a2h_02' },
    },
  ],
},

// 待写战斗：linked_grenadier×2
a2h_02: {
  id: 'a2h_02',
  title: '你欠我一条命',
  art: 'ev_mage_moon_alter',
  text: ['（待写）'],
  first: ['flag regent_jailed'],
  choices: [
    { text: '留下，跟摄政背靠背打', goto: 'a2h_03', effects: ['flag owe_regent', 'flag h_regent_word'] },
    {
      text: '一脚踹塌头顶的雪檐，把峡谷封死',
      check: { skill: 'athletics', alt: ['nature'], dc: 14 },
      ok: { text: '（待写）', effects: ['flag owe_regent', 'flag h_regent_word'], goto: 'a2h_03' },
      fail: { text: '（待写）', effects: ['hp -5', 'flag owe_regent', 'flag h_regent_word'], goto: 'a2h_03' },
    },
    { text: '带着人走，头也不回', goto: 'a2h_03', effects: ['flag h_left_regent', 'flag owe_regent', 'flag h_regent_word'] },
  ],
},

// 待写战斗：link_officer×1，royal_fusilier×2
a2h_03: {
  id: 'a2h_03',
  title: '剥洋葱',
  art: 'load_21',
  text: ['（待写）'],
  choices: [
    { text: '抄起船桨，先打抓你母亲的那两个', goto: 'a2h_04', effects: ['flag voice_ferry', 'var voices +1', 'item +home_letters'] },
    {
      text: '告诉征召官：这村子得了哭病，挨着就传',
      check: { skill: 'deception', dc: 13 },
      ok: { text: '（待写）', effects: ['flag voice_ferry', 'var voices +1', 'item +home_letters'], goto: 'a2h_04' },
      fail: { text: '（待写）', effects: ['hp -4', 'flag voice_ferry', 'var voices +1', 'item +home_letters'], goto: 'a2h_04' },
    },
    { text: '夺过名册，当着全村念出这些年卖掉的人', goto: 'a2h_04', effects: ['flag h_motherhand', 'flag voice_ferry', 'var voices +1', 'item +home_letters'] },
    {
      text: '用宫里的腔调叫他跪着报差事',
      tag: '廷臣',
      if: 'origin == \'court\'',
      goto: 'a2h_04',
      effects: ['flag voice_ferry', 'var voices +1', 'item +home_letters'],
    },
  ],
},

// 待写战斗：ancardian_rifle×4
a2h_04: {
  id: 'a2h_04',
  title: '四百个拳头',
  text: ['（待写）'],
  first: ['codex marrhold'],
  choices: [
    { text: '从二楼跳上讲台，叫当兵的站到你身后重数', goto: 'a2h_05', effects: ['flag henrik_out', 'flag anc_joined', 'flag voice_anc', 'var voices +1'] },
    { text: '把名册塞给总队长亨里克：从第一年念起', goto: 'a2h_05', effects: ['flag henrik_reads', 'flag anc_joined', 'flag voice_anc', 'var voices +1'] },
    {
      text: '跟亨里克做买卖：名册还你，两个团归我',
      goto: 'a2h_05',
      effects: ['flag henrik_deal', { if: 'party.edith', then: ['approval edith -2'] }, 'flag anc_joined', 'flag voice_anc', 'var voices +1'],
    },
    {
      text: '站上椅子报票号：我投过他，今天我收回来',
      tag: '联络官',
      if: 'origin == \'musket\'',
      goto: 'a2h_05',
      effects: ['flag henrik_out', 'flag anc_joined', 'flag voice_anc', 'var voices +1'],
    },
  ],
},

a2h_05: {
  id: 'a2h_05',
  title: '连石头带剑',
  art: 'ev_excalibur',
  text: ['（待写）'],
  first: ['codex blademarches'],
  choices: [
    {
      text: '抡锤砸断石头，连石头带剑扛到女王面前',
      check: { skill: 'athletics', dc: 13 },
      ok: { text: '（待写）', effects: ['flag rayne_ally', 'flag voice_blade', 'var voices +1'], goto: 'a2h_06' },
      fail: { text: '（待写）', effects: ['hp -4', 'flag rayne_ally', 'flag voice_blade', 'var voices +1'], goto: 'a2h_06' },
    },
    {
      text: '叫扎斯拉来，他祖宗砸碎过这把剑',
      goto: 'a2h_06',
      effects: ['flag rayne_ally', { if: 'met.zathra', then: ['approval zathra +1'] }, 'flag voice_blade', 'var voices +1'],
    },
    { text: '松开剑柄：我拔不动，你来当主帅，我牵马', goto: 'a2h_06', effects: ['flag rayne_lead', 'flag voice_blade', 'var voices +1'] },
    {
      text: '用撬棍和一桶冷水弄开石头',
      tag: '手艺人',
      if: 'is.dwarf || is.gnome || class == \'artificer\'',
      goto: 'a2h_06',
      effects: ['flag rayne_ally', 'flag voice_blade', 'var voices +1'],
    },
  ],
},

// 待写战斗：link_officer×1，royal_fusilier×2
a2h_06: {
  id: 'a2h_06',
  title: '江心岛',
  text: ['（待写）'],
  first: ['world waterline =5'],
  choices: [
    { text: '挑一杯，叫国王先喝', if: '!flag.a2h_06_s2', once: true, effects: ['flag a2h_06_s2'], result: ['（待写）'] },
    { text: '挑好了，又跟他换过来', if: '!flag.a2h_06_s2', once: true, effects: ['flag h_swapped', 'flag a2h_06_s2'], result: ['（待写）'] },
    { text: '把酒泼在埃蕾洛娜脸上', if: '!flag.a2h_06_s2', once: true, effects: ['hp -5', 'flag a2h_06_s2'], result: ['（待写）'] },
    { text: '含住，只咽一点：这味药你认得', tag: '候补', if: '!flag.a2h_06_s2 && origin == \'wand\'', once: true, effects: ['flag a2h_06_s2'], result: ['（待写）'] },
    { text: '凿穿船底，一起下水', if: 'flag.a2h_06_s2', goto: 'a2h_07', effects: ['flag camir_poison'] },
    { text: '憋住气，逼他靠岸', if: 'flag.a2h_06_s2', goto: 'a2h_07', effects: ['flag h_spared_camir', 'flag camir_poison'] },
    {
      text: '喊桨手的名字，里面有第九团的兵',
      if: 'flag.a2h_06_s2',
      check: { skill: 'persuasion', dc: 14 },
      ok: { text: '（待写）', effects: ['flag camir_poison'], goto: 'a2h_07' },
      fail: { text: '（待写）', effects: ['hp -4', 'flag camir_poison'], goto: 'a2h_07' },
    },
  ],
},

// 待写战斗：royal_fusilier×3，griffon_knight×1
a2h_07: {
  id: 'a2h_07',
  title: '开闸',
  text: ['（待写）'],
  choices: [
    { text: '一个人站到河谷中间招手：来抓我', if: '!flag.a2h_07_s2', once: true, effects: ['hp -8', 'flag a2h_07_s2'], result: ['（待写）'] },
    { text: '冲上水坝，自己开闸', if: '!flag.a2h_07_s2', once: true, effects: ['flag a2h_07_s2'], result: ['（待写）'] },
    {
      text: '刀架在公爵脖子上，叫他的斧手去砍坝',
      if: '!flag.a2h_07_s2',
      once: true,
      check: { skill: 'intimidation', dc: 14 },
      ok: { text: '（待写）', effects: ['flag a2h_07_s2'] },
      fail: { text: '（待写）', effects: ['hp -4', 'flag a2h_07_s2'] },
    },
    { text: '一人发一双干靴子，放三千俘虏回家', if: 'flag.a2h_07_s2', goto: 'a2h_08', effects: ['flag h_freed3000', 'flag voice_ungul', 'var voices +1'] },
    { text: '把俘虏扣下来换人', if: 'flag.a2h_07_s2', goto: 'a2h_08', effects: ['flag voice_ungul', 'var voices +1'] },
    { text: '叫公爵当着族人烧掉名册', if: 'flag.a2h_07_s2', goto: 'a2h_08', effects: ['flag thrak_burned', 'flag voice_ungul', 'var voices +1'] },
  ],
},

a2h_08: {
  id: 'a2h_08',
  title: '内奸',
  art: 'ev_the_covenant',
  text: ['（待写）'],
  first: ['flag marilde_dead'],
  choices: [
    { text: '在阿尔坦的绞刑令上签字', goto: 'a2h_09', effects: ['flag altan_by_me', 'flag altan_dead'] },
    { text: '半夜打开牢门放他走', goto: 'a2h_09', effects: ['flag altan_run', 'flag altan_dead'] },
    {
      text: '挡在他前面，要一夜时间查清楚',
      check: { skill: 'investigation', dc: 14 },
      ok: { text: '（待写）', effects: ['flag altan_wait', 'flag altan_clear', 'flag altan_dead'], goto: 'a2h_09' },
      fail: { text: '（待写）', effects: ['flag altan_wait', 'flag altan_dead'], goto: 'a2h_09' },
    },
    { text: '他卖过我，我最想吊死他，可这次不是他', tag: '联络官', if: 'origin == \'musket\'', goto: 'a2h_09', effects: ['flag altan_wait', 'flag altan_dead'] },
  ],
},

a2h_09: {
  id: 'a2h_09',
  title: '河对岸的灯',
  text: ['（待写）'],
  first: ['codex linked_army'],
  choices: [
    { text: '跑进大厅告诉四个君主：内奸是我', goto: 'a2h_10', effects: ['flag h_confessed', 'flag line_army', 'flag heart_spy'] },
    { text: '谁都不说，搬去城外马厩睡', goto: 'a2h_10', effects: ['flag h_hid', 'flag line_army', 'flag heart_spy'] },
    {
      text: '北门，南门，北门，南门：遛他两万人一夜',
      check: { skill: 'deception', dc: 15 },
      ok: { text: '（待写）', effects: ['flag h_dance', 'flag line_army', 'flag heart_spy'], goto: 'a2h_10' },
      fail: { text: '（待写）', effects: ['flag h_dance', 'hp -4', 'flag line_army', 'flag heart_spy'], goto: 'a2h_10' },
    },
    { text: '憋住气，看他帅帐的灯灭', goto: 'a2h_10', effects: ['flag choked_camir', 'flag line_army', 'flag heart_spy'] },
    {
      text: '走到河边，把整条艾伦河提起来',
      tag: '神',
      if: 'is.god',
      goto: 'gd_h_01',
      effects: [
        'unflag gd_from_a1',
        'unflag gd_from_a2',
        'unflag gd_from_n',
        'unflag gd_from_a3',
        'unflag gd_from_f',
        'flag gd_from_a2',
        'flag rt_h',
        'flag line_army',
        'flag heart_spy',
      ],
    },
  ],
},

// 待写战斗：zathra_foe×1
a2h_10: {
  id: 'a2h_10',
  title: '湿火药',
  art: 'ev_corinite_war',
  text: ['（待写）'],
  first: ['flag zath_betrayed', 'quest q_zathra stage 2'],
  choices: [
    { text: '让扎斯拉走：开侧门，放他去接儿子', goto: 'a2h_11', effects: ['flag zath_let_go', 'companion -zathra'] },
    { text: '揍他', goto: 'a2h_11', effects: ['companion -zathra'] },
    { text: '跟他一起出城，绑在三百人最前面', goto: 'a2h_11', effects: ['flag h_300', 'companion -zathra'] },
    {
      text: '憋住气，先放倒押人的连心卫',
      goto: 'a2h_11',
      effects: ['hp -6', 'flag mog_out', 'flag choked_camir', { if: 'met.zathra', then: ['approval zathra -2'] }, 'companion -zathra'],
    },
  ],
},

a2h_11: {
  id: 'a2h_11',
  title: '他一个人走进来',
  art: 'ev_mages_estate',
  text: ['（待写）'],
  choices: [
    {
      text: '拔刀，朝卡米尔脸上去',
      check: { skill: 'athletics', dc: 15 },
      ok: { text: '（待写）', effects: ['flag camir_scar', 'flag camir_cloak', 'flag league_dead'], goto: 'a2h_12' },
      fail: { text: '（待写）', effects: ['hp -6', 'flag camir_scar', 'flag camir_cloak', 'flag league_dead'], goto: 'a2h_12' },
    },
    { text: '抢过名册，念那十一个孩子', if: 'flag.names11', goto: 'a2h_12', effects: ['flag camir_cloak', 'flag league_dead'] },
    { text: '一句话不说，跳进护城河', goto: 'a2h_12', effects: ['flag h_jumped', 'flag camir_cloak', 'flag league_dead'] },
    { text: '喊刀锋边区女王蕾茵的名字', if: 'flag.h_confessed', goto: 'a2h_12', effects: ['flag camir_cloak', 'flag league_dead'] },
    { text: '对蕾茵说：跪就跪，把头抬起来', tag: '廷臣', if: 'origin == \'court\'', goto: 'a2h_12', effects: ['flag camir_cloak', 'flag league_dead'] },
    {
      text: '叫四个君主的膝盖弯不下去',
      tag: '神',
      if: 'is.god',
      goto: 'gd_h_01',
      effects: [
        'unflag gd_from_a1',
        'unflag gd_from_a2',
        'unflag gd_from_n',
        'unflag gd_from_a3',
        'unflag gd_from_f',
        'flag gd_from_n',
        'flag rt_h',
        'flag camir_cloak',
        'flag league_dead',
      ],
    },
  ],
},

a2h_12: {
  id: 'a2h_12',
  title: '苇渡没了',
  text: ['（待写）'],
  first: ['world waterline =6', 'quest q_tryan stage 2'],
  choices: [
    { text: '先救屋顶上的人，再回头拉特里安', goto: 'a2h_13', effects: ['hp -10', 'flag tryan_saved', 'flag village_gone', 'flag mother_taken'] },
    { text: '先拉特里安，叫屋顶上的人抓紧', goto: 'a2h_13', effects: ['flag tryan_saved', 'flag village_gone', 'flag mother_taken'] },
    { text: '先追母亲的船', goto: 'a2h_13', effects: ['flag tryan_dead', 'flag village_gone', 'companion -tryan', 'flag mother_taken'] },
    { text: '把一河的水按回河道', tag: '神', if: 'is.god', goto: 'a2h_13', effects: ['flag god_dike', 'flag tryan_saved', 'flag mother_taken'] },
  ],
},

a2h_13: {
  id: 'a2h_13',
  title: '门上的人',
  text: ['（待写）'],
  first: ['level 6', 'rest long', 'flag lionel_dead'],
  choices: [
    { text: '抱住阿尔坦，跟他一起吊在墙外不动', if: '!flag.a2h_13_s2', once: true, effects: ['flag a2h_13_s2'], result: ['（待写）'] },
    {
      text: '砍断绳子，抱着他一起跳进雪堆',
      if: '!flag.a2h_13_s2',
      once: true,
      check: { skill: 'acrobatics', dc: 13 },
      ok: { text: '（待写）', effects: ['flag a2h_13_s2'] },
      fail: { text: '（待写）', effects: ['hp -6', 'flag a2h_13_s2'] },
    },
    {
      text: '冲下面喊：换岗的，上来搭把手！',
      if: '!flag.a2h_13_s2',
      once: true,
      check: { skill: 'deception', dc: 13 },
      ok: { text: '（待写）', effects: ['flag a2h_13_s2'] },
      fail: { text: '（待写）', effects: ['hp -4', 'flag a2h_13_s2'] },
    },
    { text: '钻进鱼桶，跟玛歌进王都救母亲', if: 'flag.a2h_13_s2', goto: 'a3h_01', effects: ['quest q_home stage 2'] },
    {
      text: '走进王宫，拿自己换母亲（各国会说你投降了）',
      if: 'flag.a2h_13_s2',
      goto: 'a3k_01',
      effects: ['flag crossed', 'flag from_h', 'unflag rt_h', 'flag rt_k', 'rep realms -2', 'quest q_crown start'],
    },
    {
      text: '去找席主维林迪尔要公审（各国会说你信了法师）',
      if: 'flag.a2h_13_s2',
      goto: 'a3l_01',
      effects: ['flag crossed', 'flag from_h', 'unflag rt_h', 'flag rt_l', 'rep realms -2', 'quest q_law start'],
    },
    { text: '往北走，再也不回头', if: 'flag.a2h_13_s2', goto: 'end_away', effects: ['flag walked_away'] },
  ],
},

};
