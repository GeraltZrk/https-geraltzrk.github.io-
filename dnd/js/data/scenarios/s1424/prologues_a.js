// s1424《潮信》/ prologues_a.js：边军序章《运尸车》与矮人序章《狼门九年》。
// 现在是骨架：每一场只有标题、去向和占位选项。写手照 BIBLE.md 第 11 节（场景表）、第 15 节（交接要点）、第 16 节（神格钩子）把正文和选项写全。
// 占位选项只保证主线标记、同伴、等级和任务能走通，文字和分支都要重写。场景 id 以 plan.json 为准，一个不能少。
// 自检：node tools/check-part.mjs s1424 prologues_a.js
export const SCENES = {
  p_march_01: {
    id: 'p_march_01',
    title: "运尸车",
    art: 'ev_goblin_ambush',
    // 地点·日期：蛇脊边区·灰岩哨·1424年银现月2日清晨
    text: ['（待写）'],
    first: ["flag heard_prelude", "quest q_main start"],
    next: 'p_march_02',
  },
  p_march_02: {
    id: 'p_march_02',
    title: "伯爵不信",
    // 地点·日期：福尔哈尔堡·银现月3日
    text: ['（待写）'],
    next: 'p_march_03',
  },
  p_march_03: {
    id: 'p_march_03',
    title: "上山",
    // 地点·日期：玛瑙路上段·银现月4日
    text: ['（待写）'],
    next: 'p_march_04',
  },
  p_march_04: {
    id: 'p_march_04',
    title: "山口的营火",
    // 地点·日期：狼门外的山脊·银现月4日夜
    text: ['（待写）'],
    next: 'p_march_05',
  },
  p_march_05: {
    id: 'p_march_05',
    title: "座狼",
    // 地点·日期：山脊下的林线·夜
    text: ['（待写）'],
    next: 'p_march_06',
  },
  p_march_06: {
    id: 'p_march_06',
    title: "山洞里的人",
    art: 'ev_cave',
    // 地点·日期：玛瑙路旁的山洞
    text: ['（待写）'],
    choices: [
      { text: "（待写）托马尔伤重而死", goto: 'p_march_07' },
      { text: "（待写）按住他的伤口", if: "is.god", tag: "神", effects: ["flag tomar_alive", "flag god_revealed"], goto: 'p_march_07' },
    ],
  },
  p_march_07: {
    id: 'p_march_07',
    title: "下山",
    // 地点·日期：玛瑙路·银现月5日
    text: ['（待写）'],
    choices: [
      { text: "（待写）带上过硬的证据", effects: ["item +cart_plank", "flag proof_strong"], goto: 'p_march_08' },
      { text: "（待写）只带上车帮木板", effects: ["item +cart_plank"], goto: 'p_march_08' },
    ],
  },
  p_march_08: {
    id: 'p_march_08',
    title: "去王都",
    // 地点·日期：福尔哈尔堡外的岔路·银现月8日
    text: ['（待写）'],
    first: ["level 2", "companion +gerin", "quest q_gerin start"],
    next: 'p_gate_01',
  },
  p_gate_01: {
    id: 'p_gate_01',
    title: "第九年",
    art: 'load_18',
    // 地点·日期：玛瑙之门·外门闸厅·1424年花始月27日
    text: ['（待写）'],
    first: ["quest q_main start"],
    next: 'p_gate_02',
  },
  p_gate_02: {
    id: 'p_gate_02',
    title: "破门",
    // 地点·日期：外门闸厅
    text: ['（待写）'],
    next: 'p_gate_03',
  },
  p_gate_03: {
    id: 'p_gate_03',
    title: "三样东西",
    // 地点·日期：中层·大梯口
    text: ['（待写）'],
    choices: [
      { text: "（待写）守大梯", effects: ["flag gate_stair"], goto: 'p_gate_04' },
      { text: "（待写）抢总账", effects: ["flag gate_ledger"], goto: 'p_gate_04' },
      { text: "（待写）取钥匙", effects: ["flag gate_key"], goto: 'p_gate_04' },
    ],
  },
  p_gate_04: {
    id: 'p_gate_04',
    title: "代价",
    art: 'ev_forge',
    // 地点·日期：大梯·账房·主锻炉（按上一场分三种写法）
    text: ['（待写）'],
    first: [{"if": "flag.gate_ledger", "then": ["item +hold_ledger", "var legacy +1"]}, {"if": "flag.gate_key", "then": ["item +forge_key"]}],
    next: 'p_gate_05',
  },
  p_gate_05: {
    id: 'p_gate_05',
    title: "侧井",
    art: 'ev_dark_expedition',
    // 地点·日期：侧井绞盘
    text: ['（待写）'],
    first: ["item +gate_horn"],
    next: 'p_gate_06',
  },
  p_gate_06: {
    id: 'p_gate_06',
    title: "装车",
    art: 'load_1',
    // 地点·日期：狼门外的山坡·花始月29日黎明
    text: ['（待写）'],
    first: ["flag heard_prelude"],
    next: 'p_gate_07',
  },
  p_gate_07: {
    id: 'p_gate_07',
    title: "三百个人",
    // 地点·日期：山麓的林子·银现月1日
    text: ['（待写）'],
    first: ["flag met_gerin_early"],
    next: 'p_gate_08',
  },
  p_gate_08: {
    id: 'p_gate_08',
    title: "下山的路",
    // 地点·日期：玛瑙路·灰岩哨外·银现月3日
    text: ['（待写）'],
    first: ["level 2", {"if": "flag.gate_ledger", "then": ["flag proof_strong"]}],
    next: 'p_eye_01',
  },
};
