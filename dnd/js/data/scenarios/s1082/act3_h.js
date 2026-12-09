// s1082《日尽之城》act3_h.js：骨架。场景表见 ROUTES.md 第4.8节，旗标见第5节。
// 出口、旗标、检定、战斗已经按场景表搭好，正文是占位（待写）。写手要补的：正文、选项结果、检定失败的代价、战斗的特殊动作、出身专属内容、神格的段落。
export const SCENES = {
  a3h_01: {
    id: 'a3h_01',
    title: '渡口的灯',
    chapter: '第三幕 · 护生 · 渡口的灯',
    text: ['（待写）'],
    first: [
      {
        if: 'flag.crossed',
        then: [
          'companion +siran',
          'flag met_siran',
          'companion +shenlian',
          'flag met_shenlian',
          'flag h_charter',
        ],
      },
      { if: 'party.siran', then: ['item +s1082_pilot_lamp'] },
    ],
    choices: [
      { text: '在雾洲搭棚收人', goto: 'a3h_02', effects: ['world folk +1'] },
      { text: '派船沿河口巡一圈，看两边的布防', goto: 'a3h_02', effects: ['flag h_scouted'] },
      {
        text: '替两港的船户排一张轮班表',
        if: 'flag.crossed && !flag.h_two_ports',
        once: true,
        cost: { gold: 30 },
        effects: ['flag h_two_ports'],
      },
    ],
  },
  a3h_02: {
    id: 'a3h_02',
    title: '下城的人',
    text: ['（待写）'],
    choices: [
      {
        text: '从水门的暗渠带人出来',
        check: { skill: 'stealth', dc: 15, party: true },
        ok: { text: '（待写）', goto: 'a3h_03', effects: ['var h_saved +3', 'flag h_lower_city_out'] },
        fail: { text: '（待写）', goto: 'a3h_03', effects: ['var h_saved +1'] },
      },
      {
        text: '当面和严肃谈：让一家人一起走',
        check: { skill: 'persuasion', dc: 16 },
        ok: {
          text: '（待写）',
          goto: 'a3h_03',
          effects: ['var h_saved +4', 'flag h_lower_city_out', 'flag h_yansu_deal'],
        },
        fail: { text: '（待写）', goto: 'a3h_03', effects: ['var h_saved +1'] },
      },
    ],
  },
  a3h_03: {
    id: 'a3h_03',
    title: '两边都要船',
    text: ['（待写）', { text: '（待写）', if: 'is.god' }],
    choices: [
      {
        text: '守船',
        combat: {
          title: '来借船的人',
          intro: '（待写）',
          enemies: [{ id: 's1082_press', n: 2 }, { id: 's1082_guard', n: 2 }],
          allies: [{ id: 'village_militia', n: 2 }],
          win: { goto: 'a3h_04', effects: ['flag h_boats_kept'] },
          lose: { goto: 'a3h_04', effects: ['world folk -1'] },
        },
      },
    ],
  },
  a3h_04: {
    id: 'a3h_04',
    title: '多伦多尔的铁链',
    text: ['（待写）'],
    first: ['rest short', 'flag h_chain_known', 'flag met_dorendor_tower'],
    choices: [
      {
        text: '上塔见他',
        check: { skill: 'insight', dc: 14 },
        ok: { text: '（待写）', goto: 'a3h_05', effects: ['flag h_chain_weakness'] },
        fail: { text: '（待写）', goto: 'a3h_05' },
      },
      {
        text: '不上塔，绕着链子量一圈',
        check: { skill: 'investigation', dc: 15 },
        ok: { text: '（待写）', goto: 'a3h_05', effects: ['flag h_chain_weakness'] },
        fail: { text: '（待写）', goto: 'a3h_05' },
      },
      {
        text: '一眼看出链子里新接的那一节',
        tag: '渡口匠人',
        if: 'origin == \'river\'',
        goto: 'a3h_05',
        effects: ['flag h_chain_weakness'],
      },
    ],
  },
  a3h_05: {
    id: 'a3h_05',
    title: '宝船队',
    text: ['（待写）'],
    first: ['codex treasure_fleet', 'quest q_siran stage 3'],
    choices: [
      {
        text: '请总管载人',
        check: {
          skill: 'persuasion',
          dc: 15,
          adv: 'flag.h_fleet_favor',
          mods: [{ if: 'flag.h_fleet_known', n: 2, why: '你知道他什么时候到' }],
        },
        ok: { text: '（待写）', goto: 'a3h_06', effects: ['flag h_fleet_hired'] },
        fail: { text: '（待写）', goto: 'a3h_06', effects: ['flag h_fleet_sick'] },
      },
    ],
  },
  a3h_06: {
    id: 'a3h_06',
    title: '岛上的病',
    text: ['（待写）'],
    choices: [
      {
        text: '照易青说的办：分开住，烧水，立规矩',
        check: { skill: 'medicine', dc: 15, adv: 'party.yiqing' },
        ok: { text: '（待写）', goto: 'a3h_07', effects: ['flag h_sickness_beaten', 'world folk +1'] },
        fail: { text: '（待写）', goto: 'a3h_07', effects: ['world folk -1'] },
      },
      {
        text: '让岛上的病一夜之间退了',
        tag: '神',
        if: 'is.god',
        goto: 'a3h_07',
        effects: ['flag gd_h_heal', 'world folk +2', 'flag h_sickness_beaten'],
      },
    ],
  },
  a3h_07: {
    id: 'a3h_07',
    title: '两封最后通牒',
    text: ['（待写）'],
    choices: [
      {
        text: '请北渡港的船户留下',
        if: 'flag.h_two_ports && !flag.h_beik_boatmen',
        once: true,
        effects: ['flag h_beik_boatmen'],
      },
      {
        text: '请北渡港的船户留下',
        if: '!flag.h_two_ports && !flag.h_beik_boatmen',
        once: true,
        check: { skill: 'persuasion', dc: 15 },
        ok: { text: '（待写）', effects: ['flag h_beik_boatmen'] },
        fail: { text: '（待写）', effects: ['rep ports -1'] },
      },
      { text: '两封信都回绝', goto: 'a3h_08', effects: ['flag h_refused_both'] },
    ],
  },
  a3h_08: {
    id: 'a3h_08',
    title: '破链之前',
    text: ['（待写）'],
    first: ['level 8', 'rest long'],
    choices: [
      { text: '等城破那夜，能接多少接多少', goto: 'f_h_01' },
      {
        text: '把所有的船都叫来，今晚冲断铁链',
        req: 'is.god || (flag.h_charter && flag.h_two_ports && (flag.h_fleet_hired || flag.h_beik_boatmen))',
        reqText: '需要：雾洲渡约已经写下，天楼和北渡港两边的船户都在你这里摆渡，并且宝船队答应载人或者北渡港的船户愿意跟你走',
        goto: 'rw_h_01',
      },
      {
        text: '走到铁链前面，替所有人开一条路',
        tag: '神',
        if: 'is.god',
        goto: 'gd_h_01',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_f', 'flag gd_from_a3'],
      },
    ],
  },
  f_h_01: {
    id: 'f_h_01',
    title: '最后一船',
    text: ['（待写）'],
    first: ['level 9'],
    choices: [
      {
        text: '清出码头',
        combat: {
          title: '码头上的趁火打劫者',
          intro: '（待写）',
          enemies: [{ id: 'sellsword', n: 2 }, { id: 'thug', n: 2 }],
          allies: [{ id: 'village_militia', n: 2 }],
          win: { goto: 'f_h_02', effects: ['var h_saved +3'] },
          lose: { goto: 'f_h_02', effects: ['var h_saved +1'] },
        },
      },
      {
        text: '走上码头，替所有人把路清出来',
        tag: '神',
        if: 'is.god',
        goto: 'gd_h_01',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'flag gd_from_f'],
      },
    ],
  },
  f_h_02: {
    id: 'f_h_02',
    title: '火里的码头',
    text: ['（待写）'],
    choices: [
      {
        text: '冲进去背人',
        check: { abil: 'con', save: true, dc: 15 },
        ok: { text: '（待写）', goto: 'f_h_03', effects: ['var h_saved +1'] },
        fail: { text: '（待写）', goto: 'f_h_03', effects: ['var h_saved +1', 'damage 2d8'] },
      },
      {
        text: '让沈莲拆仓房的后墙',
        check: { skill: 'sleight', dc: 15 },
        ok: { text: '（待写）', goto: 'f_h_03', effects: ['var h_saved +1'] },
        fail: { text: '（待写）', goto: 'f_h_03' },
      },
    ],
  },
  f_h_03: {
    id: 'f_h_03',
    title: '雾洲的人数',
    text: ['（待写）'],
    choices: [
      {
        text: '和都护谈，让雾洲照常收人',
        check: {
          skill: 'persuasion',
          dc: 16,
          mods: [
            { if: 'flag.h_refused_both', n: 2, why: '你拒绝过两边的通牒' },
            { if: 'flag.h_wounded_clause', n: 2, why: '渡约里写了两边的伤兵都收' },
          ],
        },
        ok: { text: '（待写）', goto: 'f_h_04', effects: ['flag h_isle_tolerated'] },
        fail: { text: '（待写）', goto: 'f_h_04', effects: ['flag h_isle_taxed'] },
      },
      { text: '把渡口交给沈莲，自己走', goto: 'end_away', effects: ['flag walked_away'] },
    ],
  },
  f_h_04: {
    id: 'f_h_04',
    title: '留在岸上',
    text: ['（待写）', { text: '（待写）', if: 'is.god' }],
    first: ['quest q_siran done'],
    choices: [{ text: '送走最后一船', goto: 'end_h' }],
  },
  end_h: {
    id: 'end_h',
    title: '留在岸上的人',
    text: ['（待写）'],
    enter: ['flag fin_harbor', 'quest q_route_h done'],
    ending: 'harbor',
  },
};
