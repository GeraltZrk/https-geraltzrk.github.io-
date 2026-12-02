// s1447《盟主》/ prologues_a.js：序章两条：门派弟子《山门》（p_sect_01–08）、室利遗民《北方之乱》（p_sir_01–08）。
// 现在是骨架：每一场只有标题、去向和占位选项。写手照 BIBLE.md 第 11 节（场景表）、第 15 节（交接要点）、第 16 节（神格钩子）把正文和选项写全。
// 占位选项只保证主线标记、同伴、等级和任务能走通，文字和分支都要重写。场景 id 以 plan.json 为准，一个不能少。
// 自检：node tools/check-part.mjs s1447 prologues_a.js
export const SCENES = {
  p_sect_01: {
    id: 'p_sect_01',
    title: "第一千斧",
    chapter: "序章 · 山门",
    art: 'ev_feyforest',
    // 地点·日期：仙界北部·斧柯山·柴门·1447年5月28日清晨
    text: ['（待写）'],
    first: ["date 1447年5月28日","loc 斧柯山 · 柴门","quest q_main start"],
    choices: [
      { text: "（待写）继续", goto: 'p_sect_02' },
      { text: "（待写）早课劈完了一千斧", effects: ["flag s_thousand_cuts"], goto: 'p_sect_02' },
    ],
  },
  p_sect_02: {
    id: 'p_sect_02',
    title: "一趟炭",
    // 地点·日期：柴门·饭堂
    text: ['（待写）'],
    choices: [
      { text: "（待写）带上师父的斧牌", effects: ["item +chai_token","flag s_token"], goto: 'p_sect_03' },
      { text: "（待写）带上别的东西", goto: 'p_sect_03' },
    ],
  },
  p_sect_03: {
    id: 'p_sect_03',
    title: "樵溪集",
    art: 'ev_elephants_and_peasants',
    // 地点·日期：斧柯山下·樵溪集·5月29日
    text: ['（待写）'],
    choices: [
      { text: "（待写）继续", goto: 'p_sect_04' },
      { text: "（待写）在樵溪集拿两车炭换粮分给了逃难的人", effects: ["flag s_fed_refugees"], goto: 'p_sect_04' },
    ],
  },
  p_sect_04: {
    id: 'p_sect_04',
    title: "界碑以南",
    art: 'ev_goblin_ambush',
    // 地点·日期：樵溪集以北的山道·5月30日
    text: ['（待写）'],
    choices: [
      { text: "（待写）继续", goto: 'p_sect_05' },
      { text: "（待写）从血歌探子身上搜出一张山路图", effects: ["flag s_scout_map"], goto: 'p_sect_05' },
    ],
  },
  p_sect_05: {
    id: 'p_sect_05',
    title: "锋爪部",
    art: 'ev_oni_fortress',
    // 地点·日期：仙界北境·锋爪部·6月8日
    text: ['（待写）'],
    next: 'p_sect_06',
  },
  p_sect_06: {
    id: 'p_sect_06',
    title: "山门下",
    art: 'ev_tiger_bodyguard',
    // 地点·日期：锋爪部·下院山门·6月9日拂晓
    text: ['（待写）'],
    choices: [
      { text: "（待写）同冯椿守住下院的山门", effects: ["flag s_held_gate","flag fengchun_dead"], goto: 'p_sect_07' },
      { text: "（待写）带着幼徒从炭道下山", effects: ["flag s_saved_cubs","flag fengchun_dead","rep commons +1"], goto: 'p_sect_07' },
      { text: "（待写）去石室抢出伏虎道的拳谱", effects: ["flag s_took_scroll","flag fengchun_dead","item +tiger_scroll"], goto: 'p_sect_07' },
      { text: "（待写）神格选项，见圣经 16.2", if: "is.god", tag: "神", effects: ["flag god_held_gate","flag god_revealed","flag s_held_gate","flag s_saved_cubs","flag fengchun_alive","world order +1"], goto: 'p_sect_07' },
    ],
  },
  p_sect_07: {
    id: 'p_sect_07',
    title: "烽火",
    // 地点·日期：锋爪部后山·烽火台·6月9日
    text: ['（待写）'],
    first: ["flag saw_fengzhaobu_fall"],
    choices: [
      { text: "（待写）点燃烽火", effects: [{"if":"!flag.god_held_gate","then":["flag beacon_lit"]}], goto: 'p_sect_08' },
      { text: "（待写）点燃烽火，带上搜来的山路图", if: "flag.s_scout_map", effects: [{"if":"!flag.god_held_gate","then":["flag beacon_lit"]},"flag proof_strong"], goto: 'p_sect_08' },
      { text: "（待写）点燃烽火，记清城下的旗号", effects: [{"if":"!flag.god_held_gate","then":["flag beacon_lit"]},"flag proof_strong"], goto: 'p_sect_08' },
    ],
  },
  p_sect_08: {
    id: 'p_sect_08',
    title: "回山",
    // 地点·日期：斧柯山·柴门·6月11日
    text: ['（待写）'],
    first: ["level 2","companion +liuheng","quest q_liuheng start","date 1447年6月11日"],
    next: 'a1_01',
  },
  p_sir_01: {
    id: 'p_sir_01',
    title: "城破",
    chapter: "序章 · 北方之乱",
    art: 'ev_war_elephant',
    // 地点·日期：沙摩朅·广室城·北墙·1447年3月2日
    text: ['（待写）'],
    first: ["date 1447年3月2日","loc 沙摩朅 · 广室城","quest q_main start"],
    choices: [
      { text: "（待写）留在街垒上", effects: ["flag r_held_breach"], goto: 'p_sir_02' },
      { text: "（待写）去催织工区的人撤离", effects: ["flag r_cleared_quarter"], goto: 'p_sir_02' },
    ],
  },
  p_sir_02: {
    id: 'p_sir_02',
    title: "织工桥",
    // 地点·日期：广室城·织工桥
    text: ['（待写）'],
    choices: [
      { text: "（待写）继续", goto: 'p_sir_03' },
      { text: "（待写）记住了大地精换阵的三种哨音", effects: ["flag r_heard_whistles"], goto: 'p_sir_03' },
    ],
  },
  p_sir_03: {
    id: 'p_sir_03',
    title: "骑着座狼",
    // 地点·日期：广室城·丝市广场·3月5日
    text: ['（待写）'],
    choices: [
      { text: "（待写）接过科提安家的印", effects: ["flag r_seal","item +cotiam_seal"], goto: 'p_sir_04' },
      { text: "（待写）什么也不做，记住每一句话", goto: 'p_sir_04' },
    ],
  },
  p_sir_04: {
    id: 'p_sir_04',
    title: "染坊的地窖",
    // 地点·日期：广室城·染坊街·3月上旬
    text: ['（待写）'],
    choices: [
      { text: "（待写）带着伤兵走水渠", effects: ["flag r_took_wounded"], goto: 'p_sir_05' },
      { text: "（待写）只带能打的人翻墙", effects: ["flag r_left_wounded"], goto: 'p_sir_05' },
    ],
  },
  p_sir_05: {
    id: 'p_sir_05',
    title: "乌陀波那",
    // 地点·日期：室利东南·乌陀波那的废墟·4月
    text: ['（待写）'],
    choices: [
      { text: "（待写）继续", goto: 'p_sir_06' },
      { text: "（待写）带到侠岛的见闻过硬", effects: ["flag proof_strong"], goto: 'p_sir_06' },
      { text: "（待写）在乌陀波那数清了东进的三支令军", effects: ["flag r_counted_kikun"], goto: 'p_sir_06' },
    ],
  },
  p_sir_06: {
    id: 'p_sir_06',
    title: "结账的人",
    // 地点·日期：废墟诸国边境的茶棚·5月
    text: ['（待写）'],
    choices: [
      { text: "（待写）收下边方商人的路引", effects: ["flag r_bianfang_token","item +bianfang_token","rep bianfang +1"], goto: 'p_sir_07' },
      { text: "（待写）把茶泼在地上", effects: ["rep sir +1"], goto: 'p_sir_07' },
    ],
  },
  p_sir_07: {
    id: 'p_sir_07',
    title: "关口",
    // 地点·日期：仙界北境·锋爪部的山口·6月8日
    text: ['（待写）'],
    choices: [
      { text: "（待写）把旗同阿伽埋在一起", effects: ["flag r_banner_buried"], goto: 'p_sir_08' },
      { text: "（待写）带着旗走", effects: ["flag r_banner","item +sir_banner"], goto: 'p_sir_08' },
      { text: "（待写）神格选项，见圣经 16.2", if: "is.god", tag: "神", effects: ["flag ajia_alive","flag god_revealed","flag r_banner","item +sir_banner","rep sir -1"], goto: 'p_sir_08' },
    ],
  },
  p_sir_08: {
    id: 'p_sir_08',
    title: "远处的火",
    // 地点·日期：锋爪部以南的山脊·6月9日
    text: ['（待写）'],
    first: ["level 2","flag saw_fengzhaobu_fall","companion +raghu","quest q_raghu start","date 1447年6月9日"],
    next: 'a1_01',
  },
};
