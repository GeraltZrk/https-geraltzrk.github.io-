// s1082《日尽之城》act3_w.js：骨架。场景表见 ROUTES.md 第4.7节，旗标见第5节。
// 出口、旗标、检定、战斗已经按场景表搭好，正文是占位（待写）。写手要补的：正文、选项结果、检定失败的代价、战斗的特殊动作、出身专属内容、神格的段落。
export const SCENES = {
  a3w_01: {
    id: 'a3w_01',
    title: '合围',
    chapter: '第三幕 · 共守 · 守天楼',
    text: ['（待写）'],
    first: [
      {
        if: 'flag.crossed',
        then: [
          'companion +guan',
          'flag met_guan',
          'companion +yiqing',
          'flag met_yiqing',
          'flag river_pact',
        ],
      },
    ],
    choices: [
      { text: '自己守水门那一段', goto: 'a3w_02' },
      { text: '把门人派去守最难守的外城', goto: 'a3w_02', effects: ['rep xia +1'] },
      { text: '让烟河各城的兵轮班，不让谁一直挨打', goto: 'a3w_02', effects: ['world accord +1'] },
      {
        text: '向关潮讨那面旗',
        if: 'flag.crossed && !flag.xia_signal',
        check: { skill: 'persuasion', dc: 15 },
        ok: { text: '（待写）', effects: ['flag xia_signal', 'item +s1082_signal'] },
        fail: { text: '（待写）', effects: ['flag xia_signal', 'item +s1082_signal', 'rep xia -1'] },
      },
    ],
  },
  a3w_02: {
    id: 'a3w_02',
    title: '水门',
    text: ['（待写）'],
    first: [{ if: 'party.guan', then: ['item +s1082_tianlou_crossbow'] }, 'quest q_guan stage 3'],
    choices: [
      {
        text: '和沈莲一起定铁索的位置，备火船',
        tag: '渡口匠人',
        if: 'origin == \'river\'',
        goto: 'a3w_03',
        effects: ['flag w_watergate', 'world supply +1'],
      },
      {
        text: '拉铁索，备火船',
        if: 'origin != \'river\'',
        check: { skill: 'sleight', alt: ['athletics'], dc: 15, adv: 'flag.w_watergate_ready' },
        ok: { text: '（待写）', goto: 'a3w_03', effects: ['flag w_watergate', 'world supply +1'] },
        fail: { text: '（待写）', goto: 'a3w_03' },
      },
    ],
  },
  a3w_03: {
    id: 'a3w_03',
    title: '夜袭',
    text: ['（待写）', { text: '（待写）', if: 'is.god' }],
    choices: [
      {
        text: '出城去烧攻城塔',
        combat: {
          title: '攻城塔下',
          intro: '（待写）',
          enemies: [{ id: 's1082_guard', n: 2 }, { id: 's1082_siege_mage', n: 1 }],
          win: { goto: 'a3w_04', effects: ['flag w_engines_burned', 'world advance -2'] },
          lose: { goto: 'a3w_04', effects: ['world advance -1'] },
        },
      },
    ],
  },
  a3w_04: {
    id: 'a3w_04',
    title: '海上的封锁',
    text: ['（待写）'],
    first: ['rest short'],
    choices: [
      {
        text: '出海冲开北渡港水师的封锁',
        if: 'flag.w_beik_defected',
        combat: {
          title: '北渡港水师的封锁',
          intro: '（待写）',
          enemies: [{ id: 's1082_beik_marine', n: 2 }, { id: 's1082_chu_qian', n: 1 }],
          win: { goto: 'a3w_05', effects: ['flag w_sea_open', 'world supply +2'] },
          lose: { goto: 'a3w_05', effects: ['world supply -1'] },
        },
      },
      {
        text: '出海冲开帝国船队的封锁',
        if: '!flag.w_beik_defected',
        combat: {
          title: '帝国船队的封锁',
          intro: '（待写）',
          enemies: [{ id: 's1082_guard', n: 2 }, { id: 'man_at_arms', n: 1 }],
          allies: [{ id: 's1082_beik_marine', n: 2 }],
          win: { goto: 'a3w_05', effects: ['flag w_sea_open', 'world supply +2'] },
          lose: { goto: 'a3w_05', effects: ['world supply -1'] },
        },
      },
    ],
  },
  a3w_05: {
    id: 'a3w_05',
    title: '地下',
    text: ['（待写）'],
    choices: [
      {
        text: '下去迎他们',
        combat: {
          title: '城根底下',
          intro: '（待写）',
          enemies: [{ id: 's1082_guard', n: 2 }, { id: 's1082_siege_mage', n: 1 }],
          win: { goto: 'a3w_06', effects: ['flag w_mines_broken'] },
          lose: { goto: 'a3w_06', effects: ['flag w_mine_live'] },
        },
      },
    ],
  },
  a3w_06: {
    id: 'a3w_06',
    title: '外城的火',
    text: ['（待写）', { text: '（待写）', if: 'is.god' }],
    choices: [
      {
        text: '当面拦住严肃',
        check: { skill: 'persuasion', alt: ['intimidation'], dc: 16, adv: 'flag.w_pact_folk' },
        ok: { text: '（待写）', goto: 'a3w_07', effects: ['flag w_quarter_saved', 'world folk +1'] },
        fail: { text: '（待写）', goto: 'a3w_07', effects: ['flag w_quarter_burned', 'world folk -2'] },
      },
      {
        text: '先把外城的人搬进内城，再让他烧',
        goto: 'a3w_07',
        effects: ['flag w_quarter_emptied', 'world supply -1'],
      },
    ],
  },
  a3w_07: {
    id: 'a3w_07',
    title: '城下的使者',
    text: ['（待写）'],
    choices: [
      { text: '回绝贾赫的条件', goto: 'a3w_08', effects: ['flag w_terms_refused'] },
      { text: '回绝，再当众念一遍烟河共约', goto: 'a3w_08', effects: ['flag w_pact_read', 'world accord +1'] },
      { text: '讨价还价，拖一个月', goto: 'a3w_08', effects: ['flag w_stalled', 'world supply +1'] },
    ],
  },
  a3w_08: {
    id: 'a3w_08',
    title: '总攻前夜',
    text: ['（待写）'],
    first: ['level 8', 'rest long'],
    choices: [
      { text: '上城等明天', goto: 'f_w_01' },
      {
        text: '点起傲山的信号，让仙界、烟河和海上同一天动手',
        req: 'is.god || (flag.xia_signal && flag.river_pact && (flag.w_beik_held || flag.w_sea_open))',
        reqText: '需要：傲山信号旗还在你手里，烟河共约已经签下，并且北渡港没有倒戈或者你已经冲开了海路',
        goto: 'rw_w_01',
      },
      {
        text: '走上城头，替守城的人把这一仗挡住',
        tag: '神',
        if: 'is.god',
        goto: 'gd_w_01',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_f', 'flag gd_from_a3'],
      },
    ],
  },
  f_w_01: {
    id: 'f_w_01',
    title: '总攻',
    text: ['（待写）'],
    first: ['level 9'],
    choices: [
      {
        text: '迎上去',
        combat: {
          title: '云梯下',
          intro: '（待写）',
          enemies: [{ id: 's1082_teren', n: 1 }, { id: 's1082_guard', n: 2 }],
          allies: [{ id: 's1082_local_guard', n: 2 }],
          win: { goto: 'f_w_02', effects: ['flag w_teren_beaten'] },
          lose: { goto: 'f_w_02', effects: ['flag w_wall_lost'] },
        },
      },
      {
        text: '一个人站上北墙，替守城的人把总攻挡住',
        tag: '神',
        if: 'is.god',
        goto: 'gd_w_01',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'flag gd_from_f'],
      },
    ],
  },
  f_w_02: {
    id: 'f_w_02',
    title: '缺口里的人',
    text: ['（待写）'],
    choices: [
      {
        text: '放维利斯走，让他把你的条件带回去',
        if: 'flag.velis_cold',
        once: true,
        effects: ['flag velis_carried_terms'],
      },
      {
        text: '守缺口',
        combat: {
          title: '南墙的缺口',
          intro: '（待写）',
          enemies: [{ id: 's1082_guard', n: 3 }, { id: 's1082_siege_mage', n: 1 }],
          win: { goto: 'f_w_03', effects: ['flag w_breach_held'] },
          lose: { goto: 'f_w_03', effects: ['flag w_breach_lost'] },
        },
      },
    ],
  },
  f_w_03: {
    id: 'f_w_03',
    title: '城中的条件',
    text: ['（待写）'],
    choices: [
      {
        text: '当众逼双方认下条件',
        check: {
          skill: 'persuasion',
          dc: 16,
          mods: [
            { if: 'flag.w_breach_held', n: 2, why: '你守住了缺口' },
            { if: 'flag.w_teren_beaten', n: 2, why: '泰伦被你打退' },
            { if: 'flag.w_engines_burned', n: 2, why: '你烧了攻城塔' },
            { if: 'flag.velis_carried_terms', n: 2, why: '维利斯把你的条件带回了军中' },
          ],
        },
        ok: { text: '（待写）', goto: 'f_w_04', effects: ['flag w_charter_strong'] },
        fail: { text: '（待写）', goto: 'f_w_04', effects: ['flag w_charter_weak'] },
      },
      { text: '不签，带愿意走的人出城', goto: 'end_away', effects: ['flag walked_away'] },
    ],
  },
  f_w_04: {
    id: 'f_w_04',
    title: '开门',
    text: ['（待写）', { text: '（待写）', if: 'is.god' }],
    first: ['quest q_guan done'],
    choices: [{ text: '站在城门口，看着他们进来', goto: 'end_w' }],
  },
  end_w: {
    id: 'end_w',
    title: '城中的约定',
    text: ['（待写）'],
    enter: ['flag fin_charter', 'quest q_route_w done'],
    ending: 'charter',
  },
};
