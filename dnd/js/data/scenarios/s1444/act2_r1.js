// s1444《送神》第二幕，承嗣：认父。
// 骨架：正文都是“（待写）”，写手只改文字。选项、旗标、出口按 ROUTES.md 和 SCENES_*.md，改动见 ROUTES.md 末尾的“骨架说明”。
export const SCENES = {
  a2h_01: {
    id: 'a2h_01', title: '大点声，后排没听见', chapter: '第二幕 · 承嗣', art: 'ev_orc_with_axe', loc: '卡斯托纳斯 · 断桥北岸', date: '1444年奈拉月23日',
    first: [
      'world days =39',
      'companion -tan',
      'companion -garaele',
      'companion +ushka',
      'companion +belgrak',
      'companion +nixee',
      'quest q_proof done',
      'quest q_h start',
      'var h_step =0',
    ],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '告诉老死语者：凭据就在他腰上，插回去比一比', if: 'var.h_step == 0', effects: ['var h_step +1', 'flag h_knelt'], result: ['（待写）'], goto: 'a2h_01' },
      {
        text: '自己动手，从古尔赞腰上把它抽出来', if: 'var.h_step == 0', check: { skill: 'sleight', dc: 13 }, effects: ['var h_step +1', 'flag h_knelt'],
        ok: { text: ['（待写）'], effects: ['rep clans +1'], goto: 'a2h_01' }, fail: { text: ['（待写）'], effects: ['damage 1d6'], goto: 'a2h_01' },
      },
      { text: '叫大酋长坐起来作证', if: 'var.h_step == 0', effects: ['var h_step +1', 'flag h_knelt'], result: ['（待写）'], goto: 'a2h_01' },
      {
        text: '摘下手套，空手接古尔赞一斧', tag: '左手', if: 'var.h_step == 0',
        effects: [{ if: '!is.god', then: ['world white +1'] }, 'var h_step +1', 'flag h_knelt'], result: ['（待写）'], goto: 'a2h_01',
      },
      // 第二步
      { text: '“大点声，后排没听见。”', if: 'var.h_step == 1', effects: ['flag h_x_louder'], result: ['（待写）'], goto: 'a2h_02' },
      { text: '“起来。我缺的不是儿子，是一把斧子。”', if: 'var.h_step == 1', effects: ['rep clans +1'], result: ['（待写）'], goto: 'a2h_02' },
      { text: '指着车上：“别喊我，喊他。”', if: 'var.h_step == 1', effects: ['flag gurzan_told'], result: ['（待写）'], goto: 'a2h_02' },
    ],
  },
  a2h_02: {
    id: 'a2h_02', title: '儿子今晚来杀你', art: 'ev_looming_death', loc: '兽人大营 · 你的帐篷', date: '1444年奈拉月23日',
    text: ['（待写）'],
    choices: [
      { text: '扑上去，两只手死死捂住他的耳朵', effects: ['damage 1d8', 'flag gurzan_eye'], result: ['（待写）'], goto: 'a2h_03' },
      { text: '冲车上喊：说一句只有你们俩知道的话！', effects: ['flag gurzan_told', 'flag gurzan_eye'], result: ['（待写）'], goto: 'a2h_03' },
      { text: '对着帐篷顶骂：滚出去，我的事不用你管！', effects: ['flag gurzan_eye'], result: ['（待写）'], goto: 'a2h_03' },
      { text: '抓住斧刃，硬掰开', tag: '左手', effects: [{ if: '!is.god', then: ['world white +1'] }, 'flag gurzan_eye'], result: ['（待写）'], goto: 'a2h_03' },
    ],
  },
  a2h_03: {
    id: 'a2h_03', title: '桥上的六十个人', art: 'ev_wex_precipice', loc: '艾伦河石桥', date: '1444年奈拉月25日',
    text: ['（待写）'],
    choices: [
      { text: '走到桥中间告诉老霍恩：我知道你儿子埋在哪，靴子是谁抢走的', effects: ['flag horn_told', 'flag h_swap'], result: ['（待写）'], goto: 'a2h_04' },
      { text: '站到桥中间喊：两边同时放，谁先动手就先射我', effects: ['damage 1d8', 'flag h_swap'], result: ['（待写）'], goto: 'a2h_04' },
      {
        text: '对碎剑者的酋长说：你我打一场，赢了听我的', effects: ['flag h_swap'], result: ['（待写）'],
        combat: {
          title: '桥中间', intro: '（待写）', enemies: [{ id: 'bladebreaker_chief', hpMult: 0.4 }],
          beats: [{ when: 'round 3', end: 'win', text: ['（待写）'] }], fleeable: false, noAwe: true, win: { text: ['（待写）'], goto: 'a2h_04' },
          lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a2h_04' },
        },
      },
      {
        text: '桥栏塌了，一只手抓住铁链，把往下滑的人全吊住', tag: '左手', effects: [{ if: '!is.god', then: ['world white +1'] }, 'flag h_swap'], result: ['（待写）'],
        goto: 'a2h_04',
      },
      {
        text: '亮出半截盾带：她喊的最后一道命令，是饶了俘虏', tag: '科琳的队伍', if: "origin == 'corintar'", effects: ['rep corintar +1', 'flag h_swap'],
        result: ['（待写）'], goto: 'a2h_04',
      },
    ],
  },
  a2h_04: {
    id: 'a2h_04', title: '去死吧', art: 'ev_undead_army', loc: '兽人大营', date: '1444年奈拉月26日',
    first: ['var h_step =0'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '“去死吧。”', if: 'var.h_step == 0', effects: ['var h_step +1', { if: '!is.god', then: ['world white +1'] }], result: ['（待写）'],
        goto: 'a2h_04',
      },
      {
        text: '“滚。”', if: 'var.h_step == 0', effects: ['var h_step +1', { if: '!is.god', then: ['world white +1'] }], result: ['（待写）'],
        goto: 'a2h_04',
      },
      {
        text: '“闭嘴。”', if: 'var.h_step == 0', effects: ['var h_step +1', { if: '!is.god', then: ['world white +1'] }], result: ['（待写）'],
        goto: 'a2h_04',
      },
      {
        text: '一句话不说，转身走开', if: 'var.h_step == 0', effects: ['var h_step +1', { if: '!is.god', then: ['world white +1'] }], result: ['（待写）'],
        goto: 'a2h_04',
      },
      {
        text: '把他拽回来，三个人一起站起来', tag: '神', if: 'var.h_step == 0 && is.god',
        effects: ['flag h_x_jib_alive', 'var h_step +1', { if: '!is.god', then: ['world white +1'] }], result: ['（待写）'], goto: 'a2h_04',
      },
      // 第二步
      { text: '叫乌什卡把手套缝死在这只手上', if: 'var.h_step == 1', effects: ['flag h_x_glove', 'approval ushka +1'], result: ['（待写）'], goto: 'a2h_05' },
      {
        text: '站到全营面前说清楚：人是这只手害死的，然后把吉布的名字喊三遍', if: 'var.h_step == 1', effects: ['flag h_x_told_camp', 'world word +1', 'rep clans +1'],
        result: ['（待写）'], goto: 'a2h_05',
      },
      {
        text: '走到二十个酋长面前说：跪下', if: 'var.h_step == 1',
        effects: ['flag h_ruled', { if: '!is.god', then: ['world white +1'] }, 'approval ushka -2'], result: ['（待写）'], goto: 'a2h_05',
      },
      {
        text: '把那节锁链交给马布格：把我这只手锁在你手上', tag: '退潮的人', if: "var.h_step == 1 && origin == 'tide'", effects: ['flag h_x_tied'], result: ['（待写）'],
        goto: 'a2h_05',
      },
    ],
  },
  a2h_05: {
    id: 'a2h_05', title: '冰河', art: 'ev_wex_precipice', loc: '艾伦河上游', date: '1444年奈拉月28日',
    first: ['var h_step =0'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '把大酋长的车推到冰最薄的地方，自己坐在车上等她', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '冰河', intro: '（待写）', enemies: [{ id: 'maugunia', hpMult: 0.6 }, { id: 'knight' }],
          allies: [{ id: 'orc_berserker', name: '乌格' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', dmgFoes: '3d6 cold', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a2h_05' }, lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a2h_05' },
        },
      },
      {
        text: '叫食人魔从上游往下放木头', if: 'var.h_step == 0', check: { skill: 'investigation', dc: 13 }, effects: ['var h_step +1'],
        ok: {
          text: ['（待写）'],
          combat: {
            title: '冰河', intro: '（待写）', enemies: [{ id: 'maugunia', hpMult: 0.5 }, { id: 'knight', n: 2 }],
            allies: [{ id: 'orc_berserker', name: '乌格' }],
            beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', dmgFoes: '3d6 cold', text: ['（待写）'] }], fleeable: false,
            win: { text: ['（待写）'], goto: 'a2h_05' }, lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a2h_05' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['damage 1d8'],
          combat: {
            title: '冰河', intro: '（待写）', enemies: [{ id: 'maugunia', hpMult: 0.6 }, { id: 'knight', n: 2 }],
            allies: [{ id: 'orc_berserker', name: '乌格' }],
            beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', dmgFoes: '3d6 cold', text: ['（待写）'] }], fleeable: false,
            win: { text: ['（待写）'], goto: 'a2h_05' }, lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a2h_05' },
          },
        },
      },
      {
        text: '对四百个兵说：冲上去，别停', if: 'var.h_step == 0 && flag.h_ruled',
        effects: ['flag h_x_charge', 'companion -ushka', { if: '!is.god', then: ['world white +1'] }, 'var h_step +1'], result: ['（待写）'],
        combat: {
          title: '冰河', intro: '（待写）', enemies: [{ id: 'maugunia', hpMult: 0.3 }, { id: 'knight', n: 2, hpMult: 0.5 }],
          allies: [{ id: 'orc_berserker', name: '乌格' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', dmgFoes: '3d6 cold', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a2h_05' }, lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a2h_05' },
        },
      },
      {
        text: '上弦，瞄准冰缝最细的那一点', tag: '皇帝的差事', if: "var.h_step == 0 && origin == 'wex'", effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '冰河', intro: '（待写）', enemies: [{ id: 'maugunia', hpMult: 0.6 }, { id: 'knight' }],
          allies: [{ id: 'orc_berserker', name: '乌格' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', dmgFoes: '3d6 cold', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a2h_05' }, lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a2h_05' },
        },
      },
      { text: '蹲下敲敲冰，对马队说：回去', tag: '神', if: 'var.h_step == 0 && is.god', effects: ['var h_step +1'], result: ['（待写）'], goto: 'a2h_05' },
      {
        text: '冰面在我脚下别裂，直接去地下', tag: '神', if: 'var.h_step == 0 && is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_a2', 'var h_step +1'], result: ['（待写）'],
        goto: 'gd_h_01',
      },
      // 第二步
      { text: '趴下去拽古尔赞', if: 'var.h_step == 1', effects: ['flag h_x_saved_first'], result: ['（待写）'], goto: 'a2h_06' },
      { text: '先去拉另一边两个抬锅的老人', if: 'var.h_step == 1', effects: ['rep clans +1'], result: ['（待写）'], goto: 'a2h_06' },
      { text: '一手一边，一起拉', tag: '左手', if: 'var.h_step == 1', effects: [{ if: '!is.god', then: ['world white +1'] }], result: ['（待写）'], goto: 'a2h_06' },
    ],
  },
  a2h_06: {
    id: 'a2h_06', title: '遗嘱', art: 'ev_castellos_is_dead', loc: '艾伦河北岸 · 大火堆', date: '1444年真霜月1日',
    first: ['flag arm_truth', 'codex kings_limbs', 'quest q_korgus stage 2', 'var h_step =0', 'codex ashen_skies'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '拉开她：让他说完', if: 'var.h_step == 0', effects: ['flag h_told', 'world word +1', 'approval ushka -1', 'var h_step +1'],
        result: ['（待写）'], goto: 'a2h_06',
      },
      { text: '帮她一起捂，等散了会，在帐篷里听他说完', if: 'var.h_step == 0', effects: ['approval ushka +2', 'var h_step +1'], result: ['（待写）'], goto: 'a2h_06' },
      {
        text: '站到火堆前面，替他说', if: 'var.h_step == 0', effects: ['flag h_told', 'world word +1', 'rep clans +1', 'var h_step +1'],
        result: ['（待写）'], goto: 'a2h_06',
      },
      // 第二步
      { text: '把手平放在木墩上：剁，剁完谁的梦里都是他', if: 'var.h_step == 1', result: ['（待写）'], goto: 'a2h_07' },
      {
        text: '抬脚踹翻火盆，叫两边先救火', if: 'var.h_step == 1', check: { skill: 'athletics', dc: 13 }, ok: { text: ['（待写）'], goto: 'a2h_07' },
        fail: { text: ['（待写）'], effects: ['damage 1d6'], goto: 'a2h_07' },
      },
      { text: '从火里抢出牌位，还给不信的人：信不信随你，今晚谁动刀，谁没有肉吃', if: 'var.h_step == 1', effects: ['rep clans +1'], result: ['（待写）'], goto: 'a2h_07' },
      { text: '把他梦里那个声音说过的话学一遍', tag: '施法者', if: 'var.h_step == 1 && is.caster', result: ['（待写）'], goto: 'a2h_07' },
    ],
  },
  a2h_07: {
    id: 'a2h_07', title: '屋顶上的弓', art: 'ev_the_heroine', loc: '长者郡 · 破磨坊', date: '1444年真霜月7日',
    first: [
      'level 5',
      'rest long',
      'world days =25',
      'var night =0',
      { if: 'flag.h_x_charge', then: ['companion +ushka'] },
      { if: "origin == 'grudge' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_grudge start', 'quest q_o_grudge stage 2'] },
      'var h_step =0',
    ],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '一步一步走过去，拿额头顶住箭头：射吧', if: 'var.h_step == 0', effects: ['damage 1d4', 'approval ushka +2', 'var h_step +1'], result: ['（待写）'],
        goto: 'a2h_07',
      },
      {
        text: '把刀扔下屋顶，抱住她', if: 'var.h_step == 0', effects: ['flag ushka_love', 'approval ushka +2', 'var h_step +1'], result: ['（待写）'],
        goto: 'a2h_07',
      },
      { text: '跟她约好：哪天我真成了他，这支箭归我，你来射，我不躲', if: 'var.h_step == 0', effects: ['approval ushka +2', 'var h_step +1'], result: ['（待写）'], goto: 'a2h_07' },
      { text: '告诉她：我自己也怕，今晚我没敢睡', if: 'var.h_step == 0', effects: ['approval ushka +1', 'var h_step +1'], result: ['（待写）'], goto: 'a2h_07' },
      { text: '不求饶：那四百个人是我害死的', if: 'var.h_step == 0 && flag.h_x_charge', effects: ['var h_step +1'], result: ['（待写）'], goto: 'a2h_07' },
      // 第二步
      {
        text: '让大酋长当面喊她一声', if: 'var.h_step == 1 && var.night < 2', once: true, effects: ['approval ushka +1', 'var night +1'],
        result: ['（待写）'], goto: 'a2h_07',
      },
      {
        text: '去找贝尔格拉克，他的铺盖是空的', if: 'var.h_step == 1 && var.night < 2', once: true,
        effects: ['approval belgrak +1', 'flag h_x_pipe', 'var night +1'], result: ['（待写）'], goto: 'a2h_07',
      },
      {
        text: '去看妮克西的灯为什么还亮着', if: 'var.h_step == 1 && var.night < 2', once: true,
        effects: ['flag h_x_tickets', 'approval nixee +1', 'var night +1'], result: ['（待写）'], goto: 'a2h_07',
      },
      {
        text: '帮马布格埋今天的死人', if: 'var.h_step == 1 && var.night < 2', once: true, effects: ['flag h_x_mabug', 'var night +1'],
        result: ['（待写）'], goto: 'a2h_07',
      },
      { text: '倒头睡', if: 'var.h_step == 1 && var.night < 2', once: true, effects: ['heal 20', 'var night +1'], result: ['（待写）'], goto: 'a2h_07' },
      { text: '天亮了，拔营', if: 'var.h_step == 1 && var.night >= 2', result: ['（待写）'], goto: 'a2h_08' },
    ],
  },
  a2h_08: {
    id: 'a2h_08', title: '过冬的城', art: 'ev_forge', loc: '长者郡 · 血腐阶梯旁的石堡', date: '1444年真霜月9日',
    first: ['var h_step =0'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '从茅坑的石洞钻进去，你第一个', if: 'var.h_step == 0',
        effects: [{ if: '!flag.h_x_pipe', then: ['damage 1d6'] }, 'var h_step +1', 'flag h_fort'], result: ['（待写）'],
        combat: {
          title: '过冬的城', intro: '（待写）', enemies: [{ id: 'maugunia_wounded' }, { id: 'knight', n: 2 }], allies: [{ id: 'orc_berserker' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', dmgFoes: '3d6 bludgeoning', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a2h_08' }, lose: { effects: ['damage 1d10'], text: ['（待写）'], goto: 'a2h_08' },
        },
      },
      {
        text: '捆上手，装成俘虏让碎剑者的人押进去', if: 'var.h_step == 0', effects: ['var h_step +1', 'flag h_fort'], result: ['（待写）'],
        combat: {
          title: '过冬的城', intro: '（待写）', enemies: [{ id: 'maugunia_wounded' }, { id: 'knight' }], allies: [{ id: 'orc_berserker' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', dmgFoes: '3d6 bludgeoning', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a2h_08' }, lose: { effects: ['damage 1d10'], text: ['（待写）'], goto: 'a2h_08' },
        },
      },
      {
        text: '牵着她那匹黑马到城下，给它戴上一顶兽人的破帽子', if: 'var.h_step == 0', check: { skill: 'intimidation', dc: 13 },
        effects: ['var h_step +1', 'flag h_fort'],
        ok: {
          text: ['（待写）'],
          combat: {
            title: '过冬的城', intro: '（待写）', enemies: [{ id: 'maugunia_wounded' }, { id: 'knight', n: 2 }], allies: [{ id: 'orc_berserker' }],
            beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', dmgFoes: '3d6 bludgeoning', text: ['（待写）'] }], fleeable: false,
            win: { text: ['（待写）'], goto: 'a2h_08' }, lose: { effects: ['damage 1d10'], text: ['（待写）'], goto: 'a2h_08' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['damage 1d8'],
          combat: {
            title: '过冬的城', intro: '（待写）', enemies: [{ id: 'maugunia_wounded' }, { id: 'knight', n: 2 }], allies: [{ id: 'orc_berserker' }],
            beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', dmgFoes: '3d6 bludgeoning', text: ['（待写）'] }], fleeable: false,
            win: { text: ['（待写）'], goto: 'a2h_08' }, lose: { effects: ['damage 1d10'], text: ['（待写）'], goto: 'a2h_08' },
          },
        },
      },
      {
        text: '叫古尔赞带人爬北墙，你在下面接人', if: 'var.h_step == 0', effects: ['flag h_x_wall', 'var h_step +1', 'flag h_fort'], result: ['（待写）'],
        combat: {
          title: '过冬的城', intro: '（待写）', enemies: [{ id: 'maugunia_wounded' }, { id: 'knight', n: 2 }], allies: [{ id: 'orc_berserker' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', dmgFoes: '3d6 bludgeoning', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a2h_08' }, lose: { effects: ['damage 1d10'], text: ['（待写）'], goto: 'a2h_08' },
        },
      },
      {
        text: '手指抠进石头缝，一个人爬上去', tag: '左手', if: 'var.h_step == 0',
        effects: [{ if: '!is.god', then: ['world white +1'] }, 'var h_step +1', 'flag h_fort'], result: ['（待写）'],
        combat: {
          title: '过冬的城', intro: '（待写）', enemies: [{ id: 'maugunia_wounded' }, { id: 'knight', n: 2 }], allies: [{ id: 'orc_berserker' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', dmgFoes: '3d6 bludgeoning', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a2h_08' }, lose: { effects: ['damage 1d10'], text: ['（待写）'], goto: 'a2h_08' },
        },
      },
      // 第二步
      { text: '对站在椅子旁边的古尔赞说：坐着，你先进来的', if: 'var.h_step == 1', effects: ['flag h_x_chair'], result: ['（待写）'], goto: 'a2h_09' },
      { text: '自己坐上去，叫古尔赞再搬一把放在你左边', if: 'var.h_step == 1', effects: ['flag h_x_chair'], result: ['（待写）'], goto: 'a2h_09' },
      { text: '把椅子给抱孩子的坐，我们坐地上', if: 'var.h_step == 1', effects: ['rep clans +1'], result: ['（待写）'], goto: 'a2h_09' },
    ],
  },
  a2h_09: {
    id: 'a2h_09', title: '妮克西来收账', art: 'ev_goblin_ambush', loc: '长者郡 · 过冬的城，磨坊街', date: '1444年真霜月12日',
    first: ['var h_step =0'],
    text: ['（待写）'],
    shop: {
      name: '妮克西', blurb: '过冬的城里什么都缺，她什么都有。价钱是写死的',
      stock: ['healing_potion', 'greater_healing_potion', 'antidote', 'alchemist_fire', 'goblin_bomb', 'hide', 'chain_shirt', 'battleaxe'],
      markup: 1.2,
    },
    choices: [
      // 第一步
      {
        text: '在床上坐起来：归妮克西，手印是我按的', if: 'var.h_step == 0',
        effects: ['flag h_deed_paid', 'rep clans -1', 'approval nixee +2', 'var h_step +1'], result: ['（待写）'], goto: 'a2h_09',
      },
      {
        text: '街归碎剑者，你们接着抬', if: 'var.h_step == 0',
        effects: ['flag nixee_cold', 'approval nixee -2', 'rep clans +1', 'damage 1d4', 'var h_step +1'], result: ['（待写）'], goto: 'a2h_09',
      },
      {
        text: '比吃辣，谁先喊水谁输，我也吃', if: 'var.h_step == 0', effects: ['flag h_deed_paid', 'damage 1d6', 'var h_step +1'], result: ['（待写）'],
        goto: 'a2h_09',
      },
      {
        text: '拿我这张床拔河，拽赢的住', if: 'var.h_step == 0', check: { skill: 'athletics', dc: 14 }, effects: ['var h_step +1'],
        ok: { text: ['（待写）'], effects: ['flag h_deed_paid'], goto: 'a2h_09' },
        fail: { text: ['（待写）'], effects: ['flag nixee_cold', 'damage 1d6'], goto: 'a2h_09' },
      },
      {
        text: '问她：我没按过手印，你抬我干什么', if: 'var.h_step == 0 && !flag.nixee_deed', effects: ['flag h_deed_paid', 'var h_step +1'],
        result: ['（待写）'], goto: 'a2h_09',
      },
      // 第二步
      { text: '躺回床上闭眼，让他们掀被子', if: 'var.h_step == 1', result: ['（待写）'], goto: 'a2h_10' },
      { text: '光着脚走出去问：三百张，我就值这么点？', if: 'var.h_step == 1', result: ['（待写）'], goto: 'a2h_10' },
      { text: '让妮克西把三百口锅堆到雪橇周围，告诉他们有一口装着炸药', if: 'var.h_step == 1', result: ['（待写）'], goto: 'a2h_10' },
    ],
  },
  a2h_10: {
    id: 'a2h_10', title: '戴镣铐的人', art: 'ev_dwarven_dungeon_ongoing', loc: '长者郡 · 过冬的城，城主厅', date: '1444年真霜月15日',
    first: [
      'rest short',
      { if: "origin == 'corintar' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_corintar start', 'quest q_o_corintar stage 2'] },
    ],
    text: ['（待写）'],
    choices: [
      { text: '把自己的右手垫到锯齿下面：先锯我', effects: ['damage 1d4', 'flag laurens_chained'], result: ['（待写）'], goto: 'a2h_11' },
      { text: '替洛朗打开镣铐：你自己跑', effects: ['approval ushka -1', 'flag laurens_chained'], result: ['（待写）'], goto: 'a2h_11' },
      { text: '对酋长们说：这条腿给了他，他就死不了。你们谁死了，都得落在他手里', effects: ['rep clans +1', 'flag laurens_chained'], result: ['（待写）'], goto: 'a2h_11' },
      { text: '冲乌什卡喊：你的锤子呢！', effects: ['approval ushka +1', 'flag laurens_chained'], result: ['（待写）'], goto: 'a2h_11' },
      {
        text: '一只手按住锯子，一只手按住他那条腿', tag: '左手', effects: [{ if: '!is.god', then: ['world white +1'] }, 'flag laurens_chained'],
        result: ['（待写）'], goto: 'a2h_11',
      },
      { text: '一拳打在洛朗脸上：那天在我右边喊话的是你', tag: '科琳的队伍', if: "origin == 'corintar'", effects: ['flag laurens_chained'], result: ['（待写）'], goto: 'a2h_11' },
    ],
  },
  a2h_11: {
    id: 'a2h_11', title: '他叫的是你的名字', art: 'ev_ogre_feast', loc: '长者郡 · 过冬的城，庆功宴', date: '1444年真霜月20日',
    first: ['var h_step =0'],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '去拔剑', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'a2h_11' },
      {
        text: '跟碎剑者的酋长掰腕子', if: 'var.h_step == 0', check: { skill: 'athletics', dc: 13 }, effects: ['var h_step +1'],
        ok: { text: ['（待写）'], goto: 'a2h_11' }, fail: { text: ['（待写）'], goto: 'a2h_11' },
      },
      { text: '上去跟乌格合唱', if: 'var.h_step == 0', effects: ['approval ushka +1', 'var h_step +1'], result: ['（待写）'], goto: 'a2h_11' },
      {
        text: '尝出酒里的甜味，吐掉一半', if: 'var.h_step == 0', check: { skill: 'perception', dc: 14 }, effects: ['var h_step +1'],
        ok: { text: ['（待写）'], effects: ['flag h_x_sober'], goto: 'a2h_11' }, fail: { text: ['（待写）'], goto: 'a2h_11' },
      },
      // 第二步
      { text: '抢着替他答：有！他天天夸你', if: 'var.h_step == 1', effects: ['flag gurzan_hurt', 'flag h_x_covered'], result: ['（待写）'], goto: 'a2h_12' },
      { text: '对大酋长说：说实话', if: 'var.h_step == 1', effects: ['flag gurzan_hurt'], result: ['（待写）'], goto: 'a2h_12' },
      { text: '拉着古尔赞往外走：别在这里问', if: 'var.h_step == 1', effects: ['flag gurzan_hurt'], result: ['（待写）'], goto: 'a2h_12' },
      { text: '把左边那把椅子推给他：他欠你的，我还你，坐', if: 'var.h_step == 1', effects: ['flag gurzan_hurt', 'flag h_x_offered'], result: ['（待写）'], goto: 'a2h_12' },
    ],
  },
  a2h_12: {
    id: 'a2h_12', title: '断臂', art: 'ev_looming_death', loc: '长者郡 · 过冬的城，城主厅的长桌', date: '1444年真霜月20日',
    first: ['quest q_h stage 2', { if: "origin == 'tide' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_tide start', 'quest q_o_tide stage 2'] }],
    text: ['（待写）'],
    choices: [
      {
        text: '不出声，一直看着他的眼睛',
        effects: ['flag h_x_eyes', 'flag one_arm', 'world white =0', 'unflag korgus_here', { if: '!is.god', then: ['flag mabug_dead'] }],
        result: ['（待写）'], goto: 'a2h_13',
      },
      {
        text: '喊大酋长',
        effects: ['flag h_x_crawl', 'flag one_arm', 'world white =0', 'unflag korgus_here', { if: '!is.god', then: ['flag mabug_dead'] }],
        result: ['（待写）'], goto: 'a2h_13',
      },
      {
        text: '对古尔赞说：你配。他没说，我说',
        effects: ['flag h_x_worthy', 'flag one_arm', 'world white =0', 'unflag korgus_here', { if: '!is.god', then: ['flag mabug_dead'] }],
        result: ['（待写）'], goto: 'a2h_13',
      },
      {
        text: '用右手抓住他的手腕，要疼一起疼',
        effects: ['flag h_x_nails', 'flag one_arm', 'world white =0', 'unflag korgus_here', { if: '!is.god', then: ['flag mabug_dead'] }],
        result: ['（待写）'], goto: 'a2h_13',
      },
      {
        text: '趁还有半条胳膊的力气，掀翻灯油', if: 'flag.h_x_sober',
        effects: ['flag one_arm', 'world white =0', 'unflag korgus_here', { if: '!is.god', then: ['flag mabug_dead'] }], result: ['（待写）'],
        goto: 'a2h_13',
      },
    ],
  },
  a2h_13: {
    id: 'a2h_13', title: '银瀑', art: 'ev_far_and_wide', loc: '银瀑', date: '1444年真霜月21日',
    first: ['level 6', 'rest long', 'world days =11', 'var h_step =0'],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '问他：科琳站起来靠的是一条腿。你还有第三件吗？', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'a2h_13' },
      { text: '对他说：你自己下来解', if: 'var.h_step == 0', effects: ['flag h_x_sit', 'var h_step +1'], result: ['（待写）'], goto: 'a2h_13' },
      { text: '不说话，把头摇到水里去', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'a2h_13' },
      { text: '问他：点头？你先叫古尔赞自己来求我', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'a2h_13' },
      // 第二步
      { text: '抓乌什卡的绳子，回去把我的东西抢回来', if: 'var.h_step == 1', result: ['（待写）'], goto: 'a3h_01' },
      {
        text: '喊那只手回来，抓加莱尔的绳子，上试炼山', if: 'var.h_step == 1',
        effects: ['flag crossed', 'unflag one_arm', 'world white =6', 'rep clans -2', 'companion -ushka', 'companion -nixee'],
        result: ['（待写）'], goto: 'a3t_01',
      },
      {
        text: '喊那只手回来，挣开铁链，跳进妮克西的船', if: 'var.h_step == 1',
        effects: ['flag crossed', 'unflag one_arm', 'world white =6', 'rep clans -1', 'companion -belgrak'], result: ['（待写）'],
        goto: 'a3c_01',
      },
      { text: '叫她把绳子收回去，我不争了（故事到此结束）', if: 'var.h_step == 1', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_cart' },
    ],
  },
};
