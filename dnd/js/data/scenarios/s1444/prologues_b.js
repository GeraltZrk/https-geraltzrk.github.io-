// s1444《送神》五条序章里的三条：皇帝的差事，负怨者兵团，退潮的人。
// 骨架：正文都是“（待写）”，写手只改文字。选项、旗标、出口按 ROUTES.md 和 SCENES_*.md，改动见 ROUTES.md 末尾的“骨架说明”。
export const SCENES = {
  p_wex_01: {
    id: 'p_wex_01', title: '靶子', chapter: '序章 · 皇帝的差事', art: 'ev_female_spy', loc: '卡斯托纳斯 · 下城旧集市屋顶', date: '1444年奈拉月11日',
    first: ['codex korgus'],
    text: ['（待写）'],
    choices: [
      { text: '想着妹妹的脸，准星还是挪开了', effects: ['rep corintar +1'], result: ['（待写）'], goto: 'p_wex_02' },
      { text: '骂一句皇帝：要杀圣人，你自己来', effects: ['rep throne -1'], result: ['（待写）'], goto: 'p_wex_02' },
      { text: '问奥托格：换了你，你射谁？', effects: ['flag p_x_girl'], result: ['（待写）'], goto: 'p_wex_02' },
      { text: '闭上眼睛扣下去', result: ['（待写）'], goto: 'p_wex_02' },
    ],
  },
  p_wex_02: {
    id: 'p_wex_02', title: '按到底', art: 'ev_orc_with_axe', loc: '卡斯托纳斯 · 下城旧集市废墟', date: '1444年奈拉月11日',
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '报真名，用手掌把箭按到底', if: '!flag.p_x_dead', effects: ['flag p_name_true', 'flag p_x_dead'], result: ['（待写）'], goto: 'p_wex_02' },
      { text: '报皇帝的名字：洛萨恩', if: '!flag.p_x_dead', effects: ['flag p_name_other', 'flag p_x_dead'], result: ['（待写）'], goto: 'p_wex_02' },
      { text: '一口血吐过去，趁他闭眼往下按', if: '!flag.p_x_dead', effects: ['damage 1d4', 'flag p_spat', 'flag p_x_dead'], result: ['（待写）'], goto: 'p_wex_02' },
      { text: '不答，低头用额头把箭撞进去', if: '!flag.p_x_dead', effects: ['damage 1d4', 'flag p_silent', 'flag p_x_dead'], result: ['（待写）'], goto: 'p_wex_02' },
      // 第二步
      { text: '把弩推远', if: 'flag.p_x_dead', effects: ['flag glove_seen'], result: ['（待写）'], goto: 'p_wex_03' },
      { text: '捡起弩瞄准她', if: 'flag.p_x_dead', effects: ['flag lips_seen', 'rep throne +1'], result: ['（待写）'], goto: 'p_wex_03' },
      {
        text: '冲那边喊：快把她扶走，有人要杀她！', if: 'flag.p_x_dead', check: { abil: 'con', dc: 12 }, ok: { text: ['（待写）'], goto: 'p_wex_03' },
        fail: { text: ['（待写）'], effects: ['damage 1d4'], goto: 'p_wex_03' },
      },
    ],
  },
  p_wex_03: {
    id: 'p_wex_03', title: '你本来要射谁', art: 'ev_priest_phantom', loc: '卡斯托纳斯 · 帝国志愿兵营地', date: '1444年奈拉月11日',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '照念：科琳杀了他，我什么也没做', if: '!flag.p_x_beaten', effects: ['flag p_read', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'],
        result: ['（待写）'], goto: 'p_wex_03',
      },
      {
        text: '告诉他们：她倒下以后又站起来了，我在上面看得最清楚', if: '!flag.p_x_beaten',
        effects: ['flag p_spoke', 'world word +1', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'], result: ['（待写）'],
        goto: 'p_wex_03',
      },
      {
        text: '看着奥托格：你说句话', if: '!flag.p_x_beaten', effects: ['flag p_called_tusk', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'],
        result: ['（待写）'], goto: 'p_wex_03',
      },
      {
        text: '把木牌砸在多米尼克脸上', if: '!flag.p_x_beaten',
        effects: ['flag p_smashed', 'damage 1d4', 'rep companies +1', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'],
        result: ['（待写）'], goto: 'p_wex_03',
      },
      // 第二步
      { text: '一具一具捡', if: 'flag.p_x_beaten', result: ['（待写）'], goto: 'p_wex_04' },
      { text: '问旁边的人那三个叫什么', if: 'flag.p_x_beaten', result: ['（待写）'], goto: 'p_wex_04' },
      { text: '喊奥托格过来抬一把', if: 'flag.p_x_beaten', result: ['（待写）'], goto: 'p_wex_04' },
    ],
  },
  p_wex_04: {
    id: 'p_wex_04', title: '目前可靠', art: 'ev_female_spy', loc: '卡斯托纳斯 · 城墙根的鸽子棚', date: '1444年奈拉月11日',
    text: ['（待写）'],
    choices: [
      { text: '求奥托格：你就说我自己掉进河里了', result: ['（待写）'], goto: 'p_wex_05' },
      { text: '激他：你闺女的抚恤金够不够花？', effects: ['damage 1d4'], result: ['（待写）'], goto: 'p_wex_05' },
      { text: '自己把两只手伸过去让他捆，跟蒂尔达换一句话', result: ['（待写）'], goto: 'p_wex_05' },
      {
        text: '抢过蒂尔达手里的鸽信', check: { skill: 'sleight', dc: 12 }, ok: { text: ['（待写）'], goto: 'p_wex_05' },
        fail: { text: ['（待写）'], goto: 'p_wex_05' },
      },
    ],
  },
  p_wex_05: {
    id: 'p_wex_05', title: '天下只有我能替你作证', art: 'ev_undead_army', loc: '卡斯托纳斯 · 城南埋尸坑', date: '1444年奈拉月12日',
    first: ['level 2', 'rest long', 'companion +ushka', 'flag korgus_here', 'item +kill_token', 'codex white_hand'],
    text: ['（待写）'],
    choices: [
      { text: '冲奥托格喊：你闺女问起我，你怎么说？', once: true, effects: ['flag p_x_ladder'], result: ['（待写）'] },
      {
        text: '趁高个子弯腰刨你，一头撞在他鼻梁上', check: { skill: 'athletics', dc: 12, adv: 'flag.p_x_ladder' },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '矮个子打手' }], beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_01' }, lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['damage 1d6'],
          combat: {
            title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '高个子打手' }, { id: 'thug', name: '矮个子打手' }],
            beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a1_01' },
            lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
          },
        },
      },
      {
        text: '挑拨他们：活他干了一半，钱得分他五个！', check: { skill: 'deception', dc: 12 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '矮个子打手' }], beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_01' }, lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['damage 1d6'],
          combat: {
            title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '高个子打手' }, { id: 'thug', name: '矮个子打手' }],
            beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a1_01' },
            lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
          },
        },
      },
      {
        text: '装死，让他们把你抬出坑再动手', check: { skill: 'stealth', dc: 12 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '矮个子打手' }], beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_01' }, lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['damage 1d6'],
          combat: {
            title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '高个子打手' }, { id: 'thug', name: '矮个子打手' }],
            beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a1_01' },
            lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
          },
        },
      },
      { text: '翻开旁边那具年轻尸体的衣领，看他叫什么', once: true, effects: ['damage 1d4', 'flag name_will', 'var names +1'], result: ['（待写）'], goto: 'a1_01' },
      { text: '土自己从你身上让开，你一步一步走上坑沿', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'a1_01' },
    ],
  },
  p_grudge_01: {
    id: 'p_grudge_01', title: '一千三百', chapter: '序章 · 负怨者兵团', art: 'ev_dwarven_rail', loc: '卡斯托纳斯 · 下城旧集市', date: '1444年奈拉月11日',
    first: ['codex korgus', 'codex khugdihr'],
    text: ['（待写）'],
    choices: [
      { text: '报真名，一锤砸在剑柄上', effects: ['flag p_name_true'], result: ['（待写）'], goto: 'p_grudge_02' },
      { text: '报你父亲的行当：我是玛瑙之门守门人的孩子', effects: ['flag p_name_other'], result: ['（待写）'], goto: 'p_grudge_02' },
      { text: '一口血吐过去，抡圆了锤子', effects: ['damage 1d4', 'flag p_spat'], result: ['（待写）'], goto: 'p_grudge_02' },
      { text: '不答，照着账本的念法数：一，二，三', effects: ['damage 1d4', 'flag p_silent'], result: ['（待写）'], goto: 'p_grudge_02' },
    ],
  },
  p_grudge_02: {
    id: 'p_grudge_02', title: '一根手指头', art: 'ev_the_heroine', loc: '卡斯托纳斯 · 下城旧集市废墟', date: '1444年奈拉月11日',
    text: ['（待写）'],
    choices: [
      { text: '憋着，等她走开，看清是谁的手扶她', effects: ['flag glove_seen'], result: ['（待写）'], goto: 'p_grudge_03' },
      { text: '憋着，等她走开，盯住她的嘴', effects: ['flag lips_seen'], result: ['（待写）'], goto: 'p_grudge_03' },
      {
        text: '拿锤柄敲墙，叫她闪开', check: { abil: 'con', dc: 12 }, ok: { text: ['（待写）'], goto: 'p_grudge_03' },
        fail: { text: ['（待写）'], effects: ['damage 1d4'], goto: 'p_grudge_03' },
      },
      { text: '不管了，朝另一头推', effects: [{ if: '!is.god', then: ['world white +1'] }], result: ['（待写）'], goto: 'p_grudge_03' },
    ],
  },
  p_grudge_03: {
    id: 'p_grudge_03', title: '销账', art: 'ev_priest_phantom', loc: '卡斯托纳斯 · 负怨者兵团营地', date: '1444年奈拉月11日',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '照念：科琳杀了他，我什么也没做', if: '!flag.p_x_beaten', effects: ['flag p_read', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'],
        result: ['（待写）'], goto: 'p_grudge_03',
      },
      {
        text: '告诉他们：她倒下以后又站起来了', if: '!flag.p_x_beaten',
        effects: ['flag p_spoke', 'world word +1', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'], result: ['（待写）'],
        goto: 'p_grudge_03',
      },
      {
        text: '把锤子拍在审判桌上，问基尔杜姆：锤头卡在他肋骨里，你自己去看', if: '!flag.p_x_beaten',
        effects: ['flag p_called_tusk', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'], result: ['（待写）'], goto: 'p_grudge_03',
      },
      {
        text: '把木牌砸在多米尼克脸上', if: '!flag.p_x_beaten',
        effects: ['flag p_smashed', 'damage 1d4', 'rep companies +1', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'],
        result: ['（待写）'], goto: 'p_grudge_03',
      },
      // 第二步
      { text: '跟布罗克一人一头，一具一具捡', if: 'flag.p_x_beaten', result: ['（待写）'], goto: 'p_grudge_04' },
      { text: '让布罗克走，这是你一个人的事', if: 'flag.p_x_beaten', result: ['（待写）'], goto: 'p_grudge_04' },
      { text: '冲基尔杜姆喊：这两个也是兵团的人，你来抬！', if: 'flag.p_x_beaten', result: ['（待写）'], goto: 'p_grudge_04' },
    ],
  },
  p_grudge_04: {
    id: 'p_grudge_04', title: '渣坑', art: 'ev_forge', loc: '卡斯托纳斯 · 城西铁匠街', date: '1444年奈拉月12日',
    text: ['（待写）'],
    choices: [
      { text: '蹬开那只手，自己滚', effects: ['damage 1d6', 'flag p_x_rope'], result: ['（待写）'], goto: 'p_grudge_05' },
      { text: '跟着那只手爬', effects: ['flag p_x_still'], result: ['（待写）'], goto: 'p_grudge_05' },
      {
        text: '回头往坡上滚，用身子撞打手的腿', check: { skill: 'athletics', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag p_x_brok', 'flag p_x_shovel'], goto: 'p_grudge_05' },
        fail: { text: ['（待写）'], effects: ['damage 1d6'], goto: 'p_grudge_05' },
      },
    ],
  },
  p_grudge_05: {
    id: 'p_grudge_05', title: '天下只有我能替你作证', art: 'ev_forge', loc: '卡斯托纳斯 · 城西铁匠街渣坑', date: '1444年奈拉月12日',
    first: ['level 2', 'rest long', 'companion +ushka', 'flag korgus_here', 'item +kill_token', 'codex white_hand'],
    text: ['（待写）'],
    choices: [
      {
        text: '顶着石板往坡上爬', check: { abil: 'con', dc: 12, adv: 'flag.p_x_still' },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '矮个子打手' }], beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_01' }, lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['damage 1d6'],
          combat: {
            title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '高个子打手' }, { id: 'thug', name: '矮个子打手' }],
            beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a1_01' },
            lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
          },
        },
      },
      {
        text: '踢一脚热渣，泼他们一身', check: { skill: 'athletics', dc: 12, adv: 'flag.p_x_shovel' },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '矮个子打手' }], beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_01' }, lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['damage 1d6'],
          combat: {
            title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '高个子打手' }, { id: 'thug', name: '矮个子打手' }],
            beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a1_01' },
            lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
          },
        },
      },
      {
        text: '从渣坑的出渣口钻出去，绕到他们背后', check: { skill: 'stealth', dc: 12, adv: 'flag.p_x_rope' },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '矮个子打手' }], beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_01' }, lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['damage 1d6'],
          combat: {
            title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '高个子打手' }, { id: 'thug', name: '矮个子打手' }],
            beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a1_01' },
            lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
          },
        },
      },
      { text: '翻开穿靴子那个小伙子的衣领，看他叫什么', once: true, effects: ['damage 1d4', 'flag name_will', 'var names +1'], result: ['（待写）'], goto: 'a1_01' },
      { text: '骂大酋长撒谎，一拳打在他脸上', once: true, result: ['（待写）'] },
      { text: '土自己从你身上让开，你一步一步走上坑沿', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'a1_01' },
    ],
  },
  p_tide_01: {
    id: 'p_tide_01', title: '锁链', chapter: '序章 · 退潮的人', art: 'ev_orc_with_axe', loc: '卡斯托纳斯 · 下城旧集市战鼓车', date: '1444年奈拉月11日',
    first: ['codex korgus'],
    text: ['（待写）'],
    choices: [
      { text: '报真名，一脚蹬住他的后背', effects: ['flag p_name_true'], result: ['（待写）'], goto: 'p_tide_02' },
      { text: '报他手下给你起的名字：鼓车三号', effects: ['flag p_name_other'], result: ['（待写）'], goto: 'p_tide_02' },
      { text: '一口血吐在他后脑勺上，收紧', effects: ['damage 1d4', 'flag p_spat'], result: ['（待写）'], goto: 'p_tide_02' },
      { text: '不答，把链子在手上绕三圈', effects: ['damage 1d4', 'flag p_silent'], result: ['（待写）'], goto: 'p_tide_02' },
    ],
  },
  p_tide_02: {
    id: 'p_tide_02', title: '钥匙', art: 'ev_the_heroine', loc: '卡斯托纳斯 · 下城旧集市战鼓车', date: '1444年奈拉月11日',
    text: ['（待写）'],
    choices: [
      {
        text: '拿脚趾去够钥匙', check: { skill: 'sleight', dc: 12 }, ok: { text: ['（待写）'], goto: 'p_tide_03' },
        fail: { text: ['（待写）'], effects: ['damage 1d4'], goto: 'p_tide_03' },
      },
      { text: '不管钥匙，盯住扶科琳的那只手套', effects: ['flag glove_seen'], result: ['（待写）'], goto: 'p_tide_03' },
      { text: '不管钥匙，盯住科琳的嘴', effects: ['flag lips_seen'], result: ['（待写）'], goto: 'p_tide_03' },
      {
        text: '用人类的话喊她：你背后有人！', check: { abil: 'con', dc: 12 }, ok: { text: ['（待写）'], goto: 'p_tide_03' },
        fail: { text: ['（待写）'], effects: ['damage 1d4'], goto: 'p_tide_03' },
      },
    ],
  },
  p_tide_03: {
    id: 'p_tide_03', title: '没有人信', art: 'ev_priest_phantom', loc: '卡斯托纳斯 · 科琳塔尔营地', date: '1444年奈拉月11日',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '照念：科琳杀了他，我什么也没做', if: '!flag.p_x_beaten', effects: ['flag p_read', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'],
        result: ['（待写）'], goto: 'p_tide_03',
      },
      {
        text: '告诉他们：她倒下以后又站起来了', if: '!flag.p_x_beaten',
        effects: ['flag p_spoke', 'world word +1', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'], result: ['（待写）'],
        goto: 'p_tide_03',
      },
      {
        text: '看着马布格，不念', if: '!flag.p_x_beaten', effects: ['flag p_called_tusk', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'],
        result: ['（待写）'], goto: 'p_tide_03',
      },
      {
        text: '把木牌砸在多米尼克脸上', if: '!flag.p_x_beaten',
        effects: ['flag p_smashed', 'damage 1d4', 'rep clans +1', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'], result: ['（待写）'],
        goto: 'p_tide_03',
      },
      // 第二步
      { text: '跟马布格一人一头地抬', if: 'flag.p_x_beaten', result: ['（待写）'], goto: 'p_tide_04' },
      { text: '先抬人类的，做给他们看', if: 'flag.p_x_beaten', effects: ['rep companies +1'], result: ['（待写）'], goto: 'p_tide_04' },
      { text: '先抬兽人的', if: 'flag.p_x_beaten', effects: ['damage 1d4', 'rep clans +1'], result: ['（待写）'], goto: 'p_tide_04' },
    ],
  },
  p_tide_04: {
    id: 'p_tide_04', title: '我亲手剐了他', art: 'ev_multi_racial_merc', loc: '卡斯托纳斯 · 俘虏圈', date: '1444年奈拉月11日',
    text: ['（待写）'],
    choices: [
      { text: '答应他：我帮你找', effects: ['flag tide_lied'], result: ['（待写）'], goto: 'p_tide_05' },
      { text: '告诉他：我不知道，我也不想找', result: ['（待写）'], goto: 'p_tide_05' },
      { text: '问他：要是那个人是为了救你呢？', result: ['（待写）'], goto: 'p_tide_05' },
      {
        text: '握住他的手，差一点说出口', check: { skill: 'insight', dc: 12 }, ok: { text: ['（待写）'], goto: 'p_tide_05' },
        fail: { text: ['（待写）'], goto: 'p_tide_05' },
      },
    ],
  },
  p_tide_05: {
    id: 'p_tide_05', title: '天下只有我能替你作证', art: 'ev_undead_army', loc: '卡斯托纳斯 · 城南埋尸坑', date: '1444年奈拉月12日',
    first: ['level 2', 'rest long', 'companion +ushka', 'flag korgus_here', 'item +kill_token', 'codex white_hand'],
    text: ['（待写）'],
    choices: [
      {
        text: '喊他：哥！', result: ['（待写）'],
        combat: {
          title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '高个子打手' }, { id: 'thug', name: '矮个子打手' }],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a1_01' },
          lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
        },
      },
      {
        text: '不喊，等他转身去抬下一具，拿脚镣缠住打手的锹头，把人拽下来', check: { skill: 'athletics', dc: 12 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '矮个子打手' }], beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_01' }, lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['damage 1d6'],
          combat: {
            title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '高个子打手' }, { id: 'thug', name: '矮个子打手' }],
            beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a1_01' },
            lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
          },
        },
      },
      {
        text: '从尸首下面钻到坑边，拱开浮土', check: { abil: 'con', dc: 12 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '矮个子打手' }], beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_01' }, lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['damage 1d6'],
          combat: {
            title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '高个子打手' }, { id: 'thug', name: '矮个子打手' }],
            beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a1_01' },
            lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
          },
        },
      },
      {
        text: '学人类的口音冲上面喊：兽人不算人，退一半钱！', check: { skill: 'deception', dc: 12 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '矮个子打手' }], beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_01' }, lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['damage 1d6'],
          combat: {
            title: '坑沿上', intro: '（待写）', enemies: [{ id: 'thug', name: '高个子打手' }, { id: 'thug', name: '矮个子打手' }],
            beats: [{ when: 'foe 50%', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a1_01' },
            lose: { effects: ['damage 1d6'], text: ['（待写）'], goto: 'a1_01' },
          },
        },
      },
      { text: '翻开旁边那具年轻尸体的衣领，看他叫什么', once: true, effects: ['damage 1d4', 'flag name_will', 'var names +1'], result: ['（待写）'], goto: 'a1_01' },
      { text: '土自己从你身上让开，你一步一步走上坑沿', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'a1_01' },
    ],
  },
};
