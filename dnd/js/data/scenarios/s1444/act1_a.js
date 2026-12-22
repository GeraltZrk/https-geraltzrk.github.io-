// s1444《送神》第一幕前半：尸车。
// 骨架：正文都是“（待写）”，写手只改文字。选项、旗标、出口按 ROUTES.md 和 SCENES_*.md，改动见 ROUTES.md 末尾的“骨架说明”。
export const SCENES = {
  a1_01: {
    id: 'a1_01', title: '他要吃的', chapter: '第一幕', art: 'ev_undead_army', loc: '卡斯托纳斯城外 · 土路', date: '1444年奈拉月12日',
    first: ['world days =50', 'quest q_proof start', 'quest q_korgus start', 'codex greentide', 'codex castonath', 'codex lilac_wars'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '挡在铁钎前面：这具我搬了三遍，死透了', if: '!flag.a1_x_01', check: { skill: 'intimidation', dc: 12 }, effects: ['flag a1_x_01'],
        ok: { text: ['（待写）'], goto: 'a1_01' }, fail: { text: ['（待写）'], effects: ['damage 1d6'], goto: 'a1_01' },
      },
      { text: '让开，让他扎', if: '!flag.a1_x_01', effects: ['flag a1_x_01'], result: ['（待写）'], goto: 'a1_01' },
      { text: '把自己的晚饭塞进大酋长嘴里，堵住他的叫声', if: '!flag.a1_x_01', effects: ['gold -3', 'flag a1_x_01'], result: ['（待写）'], goto: 'a1_01' },
      {
        text: '捏住烧红的钎头，推开', tag: '左手', if: '!flag.a1_x_01', effects: [{ if: '!is.god', then: ['world white +1'] }, 'flag a1_x_01'],
        result: ['（待写）'], goto: 'a1_01',
      },
      // 第二步
      { text: '问他：你死了，你那二十个氏族归谁？', tag: '承嗣派', if: 'flag.a1_x_01', effects: ['rep clans +1'], result: ['（待写）'], goto: 'a1_02' },
      { text: '叫他说给大家听，我是怎么打赢他的', tag: '试炼派', if: 'flag.a1_x_01', effects: ['rep companies +1'], result: ['（待写）'], goto: 'a1_02' },
      { text: '问他：你到底是不是神的儿子？', tag: '无冕派', if: 'flag.a1_x_01', effects: ['world word +1'], result: ['（待写）'], goto: 'a1_02' },
      { text: '先把捆过你的那根绳子还给奥托格', tag: '皇帝的差事', if: "flag.a1_x_01 && origin == 'wex'", effects: ['flag a1_x_ottog'], result: ['（待写）'], goto: 'a1_02' },
    ],
  },
  a1_02: {
    id: 'a1_02', title: '儿子来收尸', art: 'ev_orc_with_axe', loc: '卡斯托纳斯城外 · 土路', date: '1444年奈拉月12日',
    first: ['codex gurzan', 'codex dominic', 'codex khak_bazi'],
    text: ['（待写）'],
    choices: [
      {
        text: '认：是我杀的', effects: ['item -kill_token', 'damage 1d8'], result: ['（待写）'],
        combat: {
          title: '儿子来收尸', intro: '（待写）', enemies: [{ id: 'gurzan_young' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 3', end: 'lose', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_03' }, lose: { text: ['（待写）'], goto: 'a1_03' },
        },
      },
      {
        text: '往前一站：要尸首，先过我', effects: ['item -kill_token', 'damage 1d8'], result: ['（待写）'],
        combat: {
          title: '儿子来收尸', intro: '（待写）', enemies: [{ id: 'gurzan_young' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 3', end: 'lose', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_03' }, lose: { text: ['（待写）'], goto: 'a1_03' },
        },
      },
      {
        text: '照兽人的规矩报名：杀你父亲的人在这里，你可以跟我夺斗', tag: '承嗣派', effects: ['rep clans +1', 'item -kill_token', 'damage 1d8'], result: ['（待写）'],
        combat: {
          title: '儿子来收尸', intro: '（待写）', enemies: [{ id: 'gurzan_young' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 3', end: 'lose', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_03' }, lose: { text: ['（待写）'], goto: 'a1_03' },
        },
      },
      {
        text: '就跟你一个人打，别人不许动手', tag: '试炼派', effects: ['rep companies +1', 'item -kill_token', 'damage 1d8'], result: ['（待写）'],
        combat: {
          title: '儿子来收尸', intro: '（待写）', enemies: [{ id: 'gurzan_young' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 3', end: 'lose', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_03' }, lose: { text: ['（待写）'], goto: 'a1_03' },
        },
      },
      {
        text: '告诉他：你父亲不是神的儿子，你不用替神收尸', tag: '无冕派', effects: ['world word +1', 'item -kill_token', 'damage 1d8'], result: ['（待写）'],
        combat: {
          title: '儿子来收尸', intro: '（待写）', enemies: [{ id: 'gurzan_young' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 3', end: 'lose', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_03' }, lose: { text: ['（待写）'], goto: 'a1_03' },
        },
      },
      {
        text: '空手抓住他劈下来的斧刃', tag: '左手', effects: [{ if: '!is.god', then: ['world white +1'] }, 'item -kill_token', 'damage 1d8'],
        result: ['（待写）'],
        combat: {
          title: '儿子来收尸', intro: '（待写）', enemies: [{ id: 'gurzan_young' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 3', end: 'lose', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_03' }, lose: { text: ['（待写）'], goto: 'a1_03' },
        },
      },
    ],
  },
  a1_03: {
    id: 'a1_03', title: '三个名字', art: 'ev_piety', loc: '卡斯托纳斯 · 科琳塔尔营地，洛朗的帐篷', date: '1444年奈拉月13日',
    first: [{ if: '!is.god', then: ['world white +1'] }, 'rest short', 'codex laurens_place'],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '替俘虏求情：公祭那天，别拿他们陪葬', tag: '承嗣派', if: '!flag.a1_x_03', effects: ['rep clans +1', 'flag a1_x_03'], result: ['（待写）'], goto: 'a1_03' },
      {
        text: '骨头刚接上，就跟他比一场木剑', tag: '试炼派', if: '!flag.a1_x_03', effects: ['flag laurens_lesson', 'rep corintar +1', 'flag a1_x_03'],
        result: ['（待写）'], goto: 'a1_03',
      },
      { text: '问他：你救了这么多人，神谢过你没有？', tag: '无冕派', if: '!flag.a1_x_03', effects: ['world word +1', 'flag a1_x_03'], result: ['（待写）'], goto: 'a1_03' },
      { text: '问他见没见过缺两根手指的蓝铁手套', if: '!flag.a1_x_03 && flag.glove_seen', effects: ['flag a1_x_03'], result: ['（待写）'], goto: 'a1_03' },
      { text: '问他：大公的魂，什么时候让我听？', tag: '达梅里亚之子', if: "!flag.a1_x_03 && origin == 'sons'", effects: ['flag a1_x_03'], result: ['（待写）'], goto: 'a1_03' },
      // 第二步
      { text: '告诉他三个名字，还有夜里在哪找得到他们：布罗克、奥托格、达拉斯', effects: ['flag told_names'], result: ['（待写）'], goto: 'a1_04' },
      {
        text: '编三个死人的名字', check: { skill: 'deception', dc: 12 }, ok: { text: ['（待写）'], effects: ['flag lied_names'], goto: 'a1_04' },
        fail: { text: ['（待写）'], effects: ['flag lied_names'], goto: 'a1_04' },
      },
      { text: '说只有我一个', effects: ['flag kept_names'], result: ['（待写）'], goto: 'a1_04' },
    ],
  },
  a1_04: {
    id: 'a1_04', title: '你今天最恨谁', art: 'ev_priest_phantom', loc: '卡斯托纳斯城外 · 收尸队的帐篷', date: '1444年奈拉月14日',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '告诉他：海默。他打我的时候在笑', if: '!flag.a1_x_04', effects: ['flag wish_1', 'var deals +1', 'flag a1_x_04', 'var names +1'],
        result: ['（待写）'], goto: 'a1_04',
      },
      {
        text: '告诉他：多米尼克。他要拿三百个俘虏陪葬', tag: '承嗣派', if: '!flag.a1_x_04', effects: ['rep clans +1', 'flag a1_x_04', 'var names +1'],
        result: ['（待写）'], goto: 'a1_04',
      },
      {
        text: '告诉他：我自己。那天我还是慢了半步', tag: '试炼派', if: '!flag.a1_x_04',
        effects: [{ if: '!is.god', then: ['world white +1'] }, 'rep companies +1', 'flag a1_x_04', 'var names +1'], result: ['（待写）'],
        goto: 'a1_04',
      },
      {
        text: '反问他：你先说你是谁', tag: '无冕派', if: '!flag.a1_x_04', effects: ['world word +1', 'flag a1_x_04', 'var names +1'], result: ['（待写）'],
        goto: 'a1_04',
      },
      { text: '谁也不恨', if: '!flag.a1_x_04', effects: ['flag a1_x_04', 'var names +1'], result: ['（待写）'], goto: 'a1_04' },
      // 第二步
      {
        text: '亮出黑羽毛：我一个推车的，买得起刺客？', if: 'flag.a1_x_04', check: { skill: 'persuasion', dc: 12 }, ok: { text: ['（待写）'], goto: 'a1_05' },
        fail: { text: ['（待写）'], effects: ['damage 1d8'], goto: 'a1_05' },
      },
      {
        text: '动手', if: 'flag.a1_x_04 && !flag.wish_1', result: ['（待写）'],
        combat: {
          title: '军法队', intro: '（待写）', enemies: [{ id: 'man_at_arms', n: 2, name: '军法队的兵', hpMult: 0.6 }, { id: 'thug', name: '海默', hpMult: 0.8 }],
          beats: [{ when: 'foes 1', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a1_05' },
          lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a1_05' },
        },
      },
      {
        text: '动手', if: 'flag.a1_x_04 && flag.wish_1', result: ['（待写）'],
        combat: {
          title: '军法队', intro: '（待写）', enemies: [{ id: 'man_at_arms', n: 2, name: '军法队的兵' }], beats: [{ when: 'foes 1', text: ['（待写）'] }],
          fleeable: false, win: { text: ['（待写）'], goto: 'a1_05' }, lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a1_05' },
        },
      },
      { text: '把布罗克账本的最后一行念给他们听', tag: '负怨者兵团', if: "flag.a1_x_04 && origin == 'grudge'", result: ['（待写）'], goto: 'a1_05' },
      { text: '让洛朗来作证', if: 'flag.a1_x_04', result: ['（待写）'], goto: 'a1_05' },
    ],
  },
  a1_05: {
    id: 'a1_05', title: '左边太轻', art: 'ev_high_temple_city', loc: '卡斯托纳斯 · 万神道，奈拉特神殿', date: '1444年奈拉月14日',
    first: ['world days =48', 'companion +tan', 'codex castellos', 'codex corin', 'quest q_corin start'],
    text: ['（待写）'],
    choices: [
      { text: '当场揭开裹尸布', effects: ['damage 1d6', 'flag leg_found', 'item +wooden_leg'], result: ['（待写）'], goto: 'a1_06' },
      {
        text: '等换班的空当再动手', check: { skill: 'stealth', dc: 12 }, effects: ['flag leg_found', 'item +wooden_leg'],
        ok: { text: ['（待写）'], goto: 'a1_06' }, fail: { text: ['（待写）'], goto: 'a1_06' },
      },
      {
        text: '先问守卫：科琳说过要饶了那些俘虏，怎么还关着？', tag: '承嗣派', effects: ['rep clans +1', 'flag leg_found', 'item +wooden_leg'], result: ['（待写）'],
        goto: 'a1_06',
      },
      { text: '问愚足：她的剑呢？她的位子谁来接？', tag: '试炼派', effects: ['rep corintar +1', 'flag leg_found', 'item +wooden_leg'], result: ['（待写）'], goto: 'a1_06' },
      {
        text: '只掀左边一角：她膝盖上有一片红雀斑，我替她包过伤', tag: '科琳的队伍', if: "origin == 'corintar'", effects: ['flag leg_found', 'item +wooden_leg'],
        result: ['（待写）'], goto: 'a1_06',
      },
      {
        text: '当着磕头的人揭开：看清楚，你们拜的人，左腿是木头的', tag: '无冕派', effects: ['world word +1', 'flag leg_found', 'item +wooden_leg'], result: ['（待写）'],
        goto: 'a1_06',
      },
    ],
  },
  a1_06: {
    id: 'a1_06', title: '要砍先砍我', art: 'ev_high_temple_city', loc: '卡斯托纳斯 · 万神道，奈拉特神殿', date: '1444年奈拉月14日',
    first: ['codex bluetusk', 'codex horn'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '拦蓝牙，站到剑前面：先砍我', if: '!flag.a1_x_06', effects: ['damage 1d4', 'flag tusk_stopped', 'flag a1_x_06', 'flag tusk_told'],
        result: ['（待写）'], goto: 'a1_06',
      },
      {
        text: '拦蓝牙，把木腿扔到他脚下：你来晚了，已经有人用过她了', if: '!flag.a1_x_06', effects: ['flag tusk_stopped', 'flag a1_x_06', 'flag tusk_told'],
        result: ['（待写）'], goto: 'a1_06',
      },
      { text: '拦老霍恩，扑到大酋长身上', if: '!flag.a1_x_06', effects: ['damage 1d4', 'flag a1_x_06', 'flag tusk_told'], result: ['（待写）'], goto: 'a1_06' },
      {
        text: '冲蓝牙喊：她最后喊的那道命令是什么？', tag: '承嗣派', if: '!flag.a1_x_06', effects: ['rep clans +1', 'flag a1_x_06', 'flag tusk_told'],
        result: ['（待写）'], goto: 'a1_06',
      },
      {
        text: '架开蓝牙的剑：下手的人还活着。你先陪我找，找到了再砍', tag: '试炼派', if: '!flag.a1_x_06', effects: ['rep corintar +1', 'flag a1_x_06', 'flag tusk_told'],
        result: ['（待写）'], goto: 'a1_06',
      },
      {
        text: '告诉蓝牙：那就把她悄悄埋了，别立牌子，别让人找得到', tag: '无冕派', if: '!flag.a1_x_06', effects: ['world word +1', 'flag a1_x_06', 'flag tusk_told'],
        result: ['（待写）'], goto: 'a1_06',
      },
      { text: '告诉蓝牙：她的后背是我丢的', tag: '科琳的队伍', if: "!flag.a1_x_06 && origin == 'corintar'", once: true, result: ['（待写）'] },
      // 第二步
      { text: '站到乌什卡旁边，把自己的手也按在那把刀上', if: 'flag.a1_x_06', effects: ['approval ushka +2'], result: ['（待写）'], goto: 'a1_07' },
      { text: '问老霍恩：要是你儿子躺在这车上，你让不让人砍？', if: 'flag.a1_x_06', effects: ['approval ushka +1'], result: ['（待写）'], goto: 'a1_07' },
    ],
  },
  a1_07: {
    id: 'a1_07', title: '狗洞', art: 'ev_diverse_court', loc: '卡斯托纳斯 · 上城区的门', date: '1444年奈拉月15日',
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '趴下去，拿后背挡住大酋长的脸，一寸一寸把剑顺过去', if: '!flag.a1_x_07', effects: ['flag a1_x_07', 'codex ottrac'], result: ['（待写）'], goto: 'a1_07' },
      {
        text: '一拳打碎他的鼻子', if: '!flag.a1_x_07', effects: ['rep league -2', 'rep companies +1', 'flag a1_x_07', 'codex ottrac'],
        result: ['（待写）'], goto: 'a1_07',
      },
      {
        text: '喊跟车的俘虏：大酋长过门，全体站直！', tag: '承嗣派', if: '!flag.a1_x_07', effects: ['rep clans +1', 'flag a1_x_07', 'codex ottrac'],
        result: ['（待写）'], goto: 'a1_07',
      },
      {
        text: '跟他赌三招：你赢了耳朵归你，你输了你钻', tag: '试炼派', if: '!flag.a1_x_07', check: { skill: 'athletics', dc: 12 },
        effects: ['rep companies +1', 'flag a1_x_07', 'codex ottrac'], ok: { text: ['（待写）'], goto: 'a1_07' },
        fail: { text: ['（待写）'], goto: 'a1_07' },
      },
      {
        text: '冲着街上喊：兽人占城二十年，没有一个人碰过这扇门，大家不想问问为什么？', tag: '无冕派', if: '!flag.a1_x_07',
        effects: ['world word +1', 'flag a1_x_07', 'codex ottrac'], result: ['（待写）'], goto: 'a1_07',
      },
      {
        text: '把正门推开', tag: '左手', if: '!flag.a1_x_07',
        effects: [{ if: '!is.god', then: ['world white +1'] }, 'flag a1_x_07', 'codex ottrac'], result: ['（待写）'], goto: 'a1_07',
      },
      {
        text: '撕下门柱上罗吉尔的赏格，揉成一团塞进公子哥嘴里', tag: '达梅里亚之子', if: "!flag.a1_x_07 && origin == 'sons'",
        effects: ['rep moon +1', 'rep league -1', 'flag a1_x_07', 'codex ottrac'], result: ['（待写）'], goto: 'a1_07',
      },
      {
        text: '把自己的耳朵凑过去：割我的，我给他打了三年鼓', tag: '退潮的人', if: "!flag.a1_x_07 && origin == 'tide'",
        effects: ['damage 1d6', 'rep clans +2', 'flag a1_x_07', 'codex ottrac'], result: ['（待写）'], goto: 'a1_07',
      },
      // 第二步
      { text: '喝了', if: 'flag.a1_x_07', effects: ['heal 1d8', 'flag soup_drunk'], result: ['（待写）'], goto: 'a1_08' },
      { text: '不喝，递给后面的马布格', if: 'flag.a1_x_07', result: ['（待写）'], goto: 'a1_08' },
      { text: '问他：这二十年，你家的门为什么没破过？', if: 'flag.a1_x_07', result: ['（待写）'], goto: 'a1_08' },
      {
        text: '对阿坦说：奥特拉克是好人', if: 'party.tan && !flag.a1_x_tan07 && flag.a1_x_07', effects: ['var tan_lies +1', 'flag a1_x_tan07'],
        result: ['（待写）'], goto: 'a1_07',
      },
      {
        text: '对阿坦说：我不知道，你别单独去他家', if: 'party.tan && !flag.a1_x_tan07 && flag.a1_x_07', effects: ['flag a1_x_tan07'], result: ['（待写）'],
        goto: 'a1_07',
      },
    ],
  },
  a1_08: {
    id: 'a1_08', title: '我没有女儿', art: 'ev_far_and_wide', loc: '卡斯托纳斯 · 上城区的斜坡，银瀑边', date: '1444年奈拉月15日',
    text: ['（待写）'],
    choices: [
      {
        text: '扑上去拖住车尾', check: { skill: 'athletics', dc: 13 }, effects: ['flag ushka_left', 'companion -ushka'],
        ok: { text: ['（待写）'], goto: 'a1_09' }, fail: { text: ['（待写）'], effects: ['damage 1d8'], goto: 'a1_09' },
      },
      { text: '不管车，先拉住乌什卡', effects: ['damage 1d4', 'flag ushka_held'], result: ['（待写）'], goto: 'a1_09' },
      {
        text: '用大酋长的名号喊坡下的俘虏：拦住你们大酋长！', tag: '承嗣派', effects: ['flag ushka_left', 'companion -ushka', 'rep clans +1'], result: ['（待写）'],
        goto: 'a1_09',
      },
      {
        text: '跳上车，拿胳膊当闸', tag: '试炼派', effects: ['damage 1d6', 'flag ushka_left', 'companion -ushka', 'rep companies +1'], result: ['（待写）'],
        goto: 'a1_09',
      },
      { text: '不动，冲车上喊：你自己跟她说句真话，不然我不拉！', tag: '无冕派', effects: ['flag ushka_held', 'world word +1'], result: ['（待写）'], goto: 'a1_09' },
      {
        text: '抓住车轮', tag: '左手', effects: ['flag ushka_left', 'companion -ushka', { if: '!is.god', then: ['world white +1'] }],
        result: ['（待写）'], goto: 'a1_09',
      },
    ],
  },
  a1_09: {
    id: 'a1_09', title: '妮克西开价', art: 'ev_goblin_ambush', loc: '卡斯托纳斯 · 地下通道的黑市', date: '1444年奈拉月16日',
    first: ['companion +nixee', 'codex prince_of_fools'],
    text: ['（待写）'],
    shop: { name: '妮克西', blurb: '药水、绷带、火油，还有一把便宜的斧子。全是她靠拔剑摊子攒的本钱', stock: ['healing_potion', 'bandage', 'alchemist_fire', 'handaxe'], markup: 1.2 },
    choices: [
      { text: '摘下手套，在她的契约上按一个白手印', effects: ['flag nixee_deed'], result: ['（待写）'], goto: 'a1_10' },
      { text: '付 40 金冠，不许诺', req: 'gold >= 40', reqText: '你拿不出四十个金冠', cost: { gold: 40 }, result: ['（待写）'], goto: 'a1_10' },
      {
        text: '吓唬她：我可是杀了大酋长的人', check: { skill: 'intimidation', dc: 12 }, ok: { text: ['（待写）'], goto: 'a1_10' },
        fail: { text: ['（待写）'], effects: ['gold -10'], goto: 'a1_10' },
      },
      { text: '许她：等我收了大酋长的氏族，地归你们', tag: '承嗣派', effects: ['flag nixee_deed', 'rep clans +1'], result: ['（待写）'], goto: 'a1_10' },
      { text: '挽起袖子自己拔一次剑，再许她：等我坐上山顶那把椅子，第一道旨就写你这块地', tag: '试炼派', effects: ['flag nixee_deed', 'rep companies +1'], result: ['（待写）'], goto: 'a1_10' },
      { text: '许她：用不着谁批准，我们一起去占一块', tag: '无冕派', effects: ['flag nixee_deed', 'world word +1'], result: ['（待写）'], goto: 'a1_10' },
    ],
  },
  a1_10: {
    id: 'a1_10', title: '夜宴', art: 'ev_ogre_feast', loc: '卡斯托纳斯 · 上城区，奥特拉克家', date: '1444年奈拉月16日',
    first: ['world days =46', { if: '!flag.told_names', then: ['flag ottog_alive'] }, 'codex patricians', 'codex morningstar'],
    text: ['（待写）'],
    choices: [
      {
        text: '不打，掀了席面', result: ['（待写）'],
        combat: {
          title: '夜宴', intro: '（待写）', enemies: [{ id: 'morningstar_young', n: 3 }], beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false, win: { effects: ['flag ottog_alive'], text: ['（待写）'], goto: 'a1_11' },
          lose: { effects: [{ if: 'flag.told_names', then: ['flag ottog_dead', 'var names +1'] }], text: ['（待写）'], goto: 'a1_11' },
        },
      },
      {
        text: '假打：让他一矛扎进我肩膀，等他们开栅栏抬人',
        check: { skill: 'deception', dc: 12, adv: 'flag.p_x_girl || flag.a1_x_ottog', dis: 'flag.soup_drunk' },
        ok: { text: ['（待写）'], effects: ['damage 1d4', 'flag ottog_alive'], goto: 'a1_11' },
        fail: { text: ['（待写）'], effects: [{ if: 'flag.told_names', then: ['flag ottog_dead', 'var names +1'] }], goto: 'a1_11' },
      },
      { text: '真打，拿他的命换那张证词', effects: [{ if: 'flag.told_names', then: ['flag ottog_dead', 'var names +1'] }], result: ['（待写）'], goto: 'a1_11' },
      { text: '冲着端盘子的兽人奴仆喊：砸了他们，你们从今天起归我管！', tag: '承嗣派', effects: ['rep league -1', 'flag ottog_alive'], result: ['（待写）'], goto: 'a1_11' },
      {
        text: '跳进沙坑，剑指首席那位晨星会的剑手：你下来', tag: '试炼派', effects: ['rep companies +1'], result: ['（待写）'],
        combat: {
          title: '夜宴', intro: '（待写）', enemies: [{ id: 'morningstar_young', n: 2 }], beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false, win: { effects: ['flag ottog_alive'], text: ['（待写）'], goto: 'a1_11' },
          lose: { effects: [{ if: 'flag.told_names', then: ['flag ottog_dead', 'var names +1'] }], text: ['（待写）'], goto: 'a1_11' },
        },
      },
      { text: '当着满席的人问奥特拉克：这二十年，你拿什么换的这扇门？', tag: '无冕派', effects: ['world word +1', 'flag ottog_alive'], result: ['（待写）'], goto: 'a1_11' },
      { text: '一把捏断铁栅栏', tag: '左手', effects: ['flag ottog_alive', { if: '!is.god', then: ['world white +1'] }], result: ['（待写）'], goto: 'a1_11' },
      { text: '冲奥托格喊：梯子！', tag: '皇帝的差事', if: "origin == 'wex' && flag.told_names", effects: ['flag ottog_alive'], result: ['（待写）'], goto: 'a1_11' },
    ],
  },
  a1_11: {
    id: 'a1_11', title: '屋顶上画画的人', art: 'ev_diverse_court', loc: '卡斯托纳斯 · 上城区的屋顶', date: '1444年奈拉月16日',
    first: ['quest q_corin stage 2'],
    text: ['（待写）'],
    choices: [
      { text: '抢画跑', effects: ['flag a1_x_half', 'flag stab_known'], result: ['（待写）'], goto: 'a1_12' },
      { text: '拉着加莱尔一起跳', effects: ['flag stab_known'], result: ['（待写）'], goto: 'a1_12' },
      {
        text: '留下来打', check: { skill: 'athletics', dc: 13 }, effects: ['flag stab_known'], ok: { text: ['（待写）'], goto: 'a1_12' },
        fail: { text: ['（待写）'], effects: ['damage 1d8'], goto: 'a1_12' },
      },
      {
        text: '冲楼下的兽人奴仆用兽人话喊：科琳是人类自己捅死的！去告诉古尔赞！', tag: '承嗣派', effects: ['flag a1_x_word', 'rep clans +1', 'flag stab_known'],
        result: ['（待写）'], goto: 'a1_12',
      },
      { text: '站在屋脊上冲满街喊：多米尼克！明天当着全军，我跟你对质！', tag: '试炼派', effects: ['rep corintar +1', 'flag stab_known'], result: ['（待写）'], goto: 'a1_12' },
      { text: '抢过火把，把画举到火光里给满街的人看', tag: '无冕派', effects: ['world word +1', 'flag stab_known'], result: ['（待写）'], goto: 'a1_12' },
      { text: '问加莱尔：你看清凶手的脸了吗', once: true, result: ['（待写）'] },
    ],
  },
};
