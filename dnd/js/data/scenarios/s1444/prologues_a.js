// s1444《送神》五条序章里的两条：科琳的队伍，达梅里亚之子。
// 骨架：正文都是“（待写）”，写手只改文字。选项、旗标、出口按 ROUTES.md 和 SCENES_*.md，改动见 ROUTES.md 末尾的“骨架说明”。
export const SCENES = {
  p_corintar_01: {
    id: 'p_corintar_01', title: '他问你叫什么', chapter: '序章 · 科琳的队伍', art: 'ev_orc_with_axe', loc: '卡斯托纳斯 · 下城旧集市', date: '1444年奈拉月11日',
    first: ['codex korgus'],
    text: ['（待写）'],
    choices: [
      { text: '报真名：{pc}', effects: ['flag p_name_true'], result: ['（待写）'], goto: 'p_corintar_02' },
      { text: '报你最烦的那个人的名字：海默', effects: ['flag p_name_other'], result: ['（待写）'], goto: 'p_corintar_02' },
      { text: '一口血吐在他眼睛里', effects: ['damage 1d4', 'flag p_spat'], result: ['（待写）'], goto: 'p_corintar_02' },
      { text: '不答，两只手攥住断矛往前送', effects: ['damage 1d4', 'flag p_silent'], result: ['（待写）'], goto: 'p_corintar_02' },
    ],
  },
  p_corintar_02: {
    id: 'p_corintar_02', title: '她站起来了', art: 'ev_the_heroine', loc: '卡斯托纳斯 · 下城旧集市', date: '1444年奈拉月11日',
    text: ['（待写）'],
    choices: [
      {
        text: '竖起大拇指，让她知道你还撑得住', check: { abil: 'con', dc: 12 }, ok: { text: ['（待写）'], goto: 'p_corintar_03' },
        fail: { text: ['（待写）'], effects: ['damage 1d4'], goto: 'p_corintar_03' },
      },
      {
        text: '拼命往外拱，少让她走几步', check: { skill: 'athletics', dc: 12 }, ok: { text: ['（待写）'], goto: 'p_corintar_03' },
        fail: { text: ['（待写）'], effects: ['damage 1d6'], goto: 'p_corintar_03' },
      },
      { text: '省着气，把扶她的那只手套看清楚', effects: ['flag glove_seen'], result: ['（待写）'], goto: 'p_corintar_03' },
      { text: '省着气，盯住她的嘴，看她叫的是谁', effects: ['flag lips_seen'], result: ['（待写）'], goto: 'p_corintar_03' },
    ],
  },
  p_corintar_03: {
    id: 'p_corintar_03', title: '冒功', art: 'ev_priest_phantom', loc: '卡斯托纳斯 · 科琳塔尔营地', date: '1444年奈拉月11日',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '照念：科琳杀了他，我什么也没做', if: '!flag.p_x_beaten',
        effects: ['flag p_read', 'rep temples +1', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'], result: ['（待写）'],
        goto: 'p_corintar_03',
      },
      {
        text: '告诉他们：她倒下以后又站起来了，我最后一个看见', if: '!flag.p_x_beaten',
        effects: ['flag p_spoke', 'world word +1', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'], result: ['（待写）'],
        goto: 'p_corintar_03',
      },
      {
        text: '问蓝牙：我救的是你，你说句话', if: '!flag.p_x_beaten',
        effects: ['flag p_called_tusk', 'rep corintar -1', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'], result: ['（待写）'],
        goto: 'p_corintar_03',
      },
      {
        text: '把木牌砸在多米尼克脸上', if: '!flag.p_x_beaten',
        effects: ['flag p_smashed', 'rep companies +1', 'damage 1d4', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'],
        result: ['（待写）'], goto: 'p_corintar_03',
      },
      // 第二步
      { text: '弯下腰，一具一具捡', if: 'flag.p_x_beaten', result: ['（待写）'], goto: 'p_corintar_04' },
      { text: '扛起最臭的那具，靠到冈瑟身上，请他搭把手', if: 'flag.p_x_beaten', effects: ['rep companies +1', 'gold -3'], result: ['（待写）'], goto: 'p_corintar_04' },
      { text: '告诉冈瑟：我记住你了。总有一天你会求着躺上来', if: 'flag.p_x_beaten', result: ['（待写）'], goto: 'p_corintar_04' },
    ],
  },
  p_corintar_04: {
    id: 'p_corintar_04', title: '她身后有谁', art: 'ev_multi_racial_merc', loc: '卡斯托纳斯 · 科琳塔尔营地', date: '1444年奈拉月11日',
    text: ['（待写）'],
    choices: [
      { text: '把六步老老实实走完，一步一步数出声', effects: ['rep corintar +1'], result: ['（待写）'], goto: 'p_corintar_05' },
      { text: '一步也不走，指着右边那块空地：那天站在这里的人，出来！', effects: ['rep corintar -1', 'world word +1'], result: ['（待写）'], goto: 'p_corintar_05' },
      {
        text: '揪住给科琳擦了一辈子盔甲的老布兰多克：你离得最近，谁喊的？', check: { skill: 'intimidation', dc: 12 }, ok: { text: ['（待写）'], goto: 'p_corintar_05' },
        fail: { text: ['（待写）'], effects: ['damage 1d4'], goto: 'p_corintar_05' },
      },
      { text: '夺过顶着你的那杆枪，把拿枪的人放倒：我没有扔下她，是有人把我支开的！', effects: ['damage 1d4', 'rep companies +1'], result: ['（待写）'], goto: 'p_corintar_05' },
    ],
  },
  p_corintar_05: {
    id: 'p_corintar_05', title: '靴子归谁', art: 'ev_undead_army', loc: '卡斯托纳斯 · 城南埋尸坑', date: '1444年奈拉月12日',
    text: ['（待写）'],
    choices: [
      { text: '听死人的，闭上眼装死', effects: ['flag p_x_still'], result: ['（待写）'], goto: 'p_corintar_06' },
      { text: '小声问他：你是谁？', effects: ['flag p_x_rope'], result: ['（待写）'], goto: 'p_corintar_06' },
      { text: '冲上面喊：靴子归你们，拉我上去！', effects: ['damage 1d4', 'flag p_x_shovel'], result: ['（待写）'], goto: 'p_corintar_06' },
    ],
  },
  p_corintar_06: {
    id: 'p_corintar_06', title: '天下只有我能替你作证', art: 'ev_undead_army', loc: '卡斯托纳斯 · 城南埋尸坑', date: '1444年奈拉月12日',
    first: ['level 2', 'rest long', 'companion +ushka', 'flag korgus_here', 'item +kill_token', 'codex white_hand'],
    text: ['（待写）'],
    choices: [
      {
        text: '憋住气，从尸首下面拱出去', check: { abil: 'con', dc: 12, adv: 'flag.p_x_rope' },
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
        text: '等锹伸下来，抓住锹把把人拽进坑', check: { skill: 'athletics', dc: 12, adv: 'flag.p_x_shovel' },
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
        text: '装死，等人下来扒靴子再动手', check: { skill: 'stealth', dc: 12, adv: 'flag.p_x_still' },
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
  p_sons_01: {
    id: 'p_sons_01', title: '旗杆', chapter: '序章 · 达梅里亚之子', art: 'ev_orc_with_axe', loc: '卡斯托纳斯 · 下城旧集市', date: '1444年奈拉月11日',
    first: ['codex korgus'],
    text: ['（待写）'],
    choices: [
      { text: '报真名：{pc}', effects: ['flag p_name_true'], result: ['（待写）'], goto: 'p_sons_02' },
      { text: '报死去的大公的名字：我替阿登·天枪来的', effects: ['flag p_name_other'], result: ['（待写）'], goto: 'p_sons_02' },
      { text: '一口血吐在他眼睛里', effects: ['damage 1d4', 'flag p_spat'], result: ['（待写）'], goto: 'p_sons_02' },
      { text: '不理他，冲身后喊：罗吉尔，快跑！', effects: ['damage 1d4', 'flag p_silent'], result: ['（待写）'], goto: 'p_sons_02' },
    ],
  },
  p_sons_02: {
    id: 'p_sons_02', title: '又是你', art: 'ev_lilac_wars', loc: '卡斯托纳斯 · 下城旧集市', date: '1444年奈拉月11日',
    text: ['（待写）'],
    choices: [
      { text: '从洞里盯住扶科琳的那只手套', effects: ['flag glove_seen'], result: ['（待写）'], goto: 'p_sons_03' },
      { text: '从洞里盯住科琳的嘴', effects: ['flag lips_seen'], result: ['（待写）'], goto: 'p_sons_03' },
      { text: '拿铜尖割开旗子爬出去', effects: ['rep moon -1'], result: ['（待写）'], goto: 'p_sons_03' },
      {
        text: '隔着旗子大喊', check: { abil: 'con', dc: 12 }, ok: { text: ['（待写）'], goto: 'p_sons_03' },
        fail: { text: ['（待写）'], effects: ['damage 1d4'], goto: 'p_sons_03' },
      },
    ],
  },
  p_sons_03: {
    id: 'p_sons_03', title: '我没看清', art: 'ev_priest_phantom', loc: '卡斯托纳斯 · 达梅里亚之子营地', date: '1444年奈拉月11日',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '照念：科琳杀了他，我什么也没做', if: '!flag.p_x_beaten', effects: ['flag p_read', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'],
        result: ['（待写）'], goto: 'p_sons_03',
      },
      {
        text: '告诉他们：她倒下以后又站起来了', if: '!flag.p_x_beaten',
        effects: ['flag p_spoke', 'world word +1', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'], result: ['（待写）'],
        goto: 'p_sons_03',
      },
      {
        text: '再问罗吉尔一遍：你就站在十步外。看清了没有？', if: '!flag.p_x_beaten',
        effects: ['flag p_called_tusk', 'rep moon -1', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'], result: ['（待写）'],
        goto: 'p_sons_03',
      },
      {
        text: '把木牌砸在多米尼克脸上', if: '!flag.p_x_beaten',
        effects: ['flag p_smashed', 'damage 1d4', 'rep companies +1', 'flag p_x_beaten', 'damage 1d8', 'item +fraud_plaque'],
        result: ['（待写）'], goto: 'p_sons_03',
      },
      // 第二步
      { text: '一具一具捡', if: 'flag.p_x_beaten', result: ['（待写）'], goto: 'p_sons_04' },
      { text: '先把自己人摆整齐，再捡别人', if: 'flag.p_x_beaten', effects: ['damage 1d4', 'rep moon +1'], result: ['（待写）'], goto: 'p_sons_04' },
      { text: '冲罗吉尔喊：来认认你的护卫长！', if: 'flag.p_x_beaten', result: ['（待写）'], goto: 'p_sons_04' },
    ],
  },
  p_sons_04: {
    id: 'p_sons_04', title: '刀在你手里', art: 'ev_lilac_wars', loc: '卡斯托纳斯 · 达梅里亚之子营地', date: '1444年奈拉月11日',
    text: ['（待写）'],
    choices: [
      { text: '一拳打在他脸上', result: ['（待写）'], goto: 'p_sons_05' },
      {
        text: '问他：鞘是从谁腰上解下来的？', check: { skill: 'persuasion', dc: 13 }, ok: { text: ['（待写）'], goto: 'p_sons_05' },
        fail: { text: ['（待写）'], goto: 'p_sons_05' },
      },
      { text: '把鞘推回去：明天你自己到审判桌前说', result: ['（待写）'], goto: 'p_sons_05' },
      { text: '抓起鞘就往罗吉尔的帐篷里走', effects: ['rep moon -1'], result: ['（待写）'], goto: 'p_sons_05' },
    ],
  },
  p_sons_05: {
    id: 'p_sons_05', title: '缝进去', art: 'ev_undead_army', loc: '卡斯托纳斯 · 城南埋尸坑', date: '1444年奈拉月12日',
    text: ['（待写）'],
    choices: [
      { text: '用鼻子哼昨晚鼓手教你们唱的家乡歌', effects: ['flag p_x_hum'], result: ['（待写）'], goto: 'p_sons_06' },
      { text: '一口咬住穿过来的线，不松嘴', effects: ['flag p_x_bite'], result: ['（待写）'], goto: 'p_sons_06' },
      { text: '隔着布抓住他的手指头', effects: ['damage 1d4', 'flag p_x_grab'], result: ['（待写）'], goto: 'p_sons_06' },
    ],
  },
  p_sons_06: {
    id: 'p_sons_06', title: '天下只有我能替你作证', art: 'ev_undead_army', loc: '卡斯托纳斯 · 城南埋尸坑', date: '1444年奈拉月12日',
    first: ['level 2', 'rest long', 'companion +ushka', 'flag korgus_here', 'item +kill_token', 'codex white_hand'],
    text: ['（待写）'],
    choices: [
      {
        text: '剪开布，从土里往上拱', check: { abil: 'con', dc: 12, adv: 'flag.p_x_hum' },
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
        text: '剪开一个口子，抓住伸下来的锹把，把人拽进坑', check: { skill: 'athletics', dc: 12, adv: 'flag.p_x_grab' },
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
        text: '裹着布直挺挺地站起来', check: { skill: 'deception', dc: 12, adv: 'flag.p_x_bite' },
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
