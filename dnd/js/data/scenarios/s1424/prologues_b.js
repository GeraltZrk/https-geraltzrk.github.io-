// s1424《潮信》/ prologues_b.js：见证官序章《最后一场裁决》。
// 现在是骨架：每一场只有标题、去向和占位选项。写手照 BIBLE.md 第 11 节（场景表）、第 15 节（交接要点）、第 16 节（神格钩子）把正文和选项写全。
// 占位选项只保证主线标记、同伴、等级和任务能走通，文字和分支都要重写。场景 id 以 plan.json 为准，一个不能少。
// 自检：node tools/check-part.mjs s1424 prologues_b.js
export const SCENES = {
  p_eye_01: {
    id: 'p_eye_01',
    title: "界桥",
    // 地点·日期：古溪·界桥比武场·1424年银现月14日
    text: ['（待写）'],
    first: ["quest q_main start"],
    next: 'p_eye_02',
  },
  p_eye_02: {
    id: 'p_eye_02',
    title: "裁决",
    // 地点·日期：比武场
    text: ['（待写）'],
    next: 'p_eye_03',
  },
  p_eye_03: {
    id: 'p_eye_03',
    title: "车上的话",
    art: 'ev_goblin_ambush',
    // 地点·日期：比武场
    text: ['（待写）'],
    first: ["flag heard_prelude"],
    next: 'p_eye_04',
  },
  p_eye_04: {
    id: 'p_eye_04',
    title: "战书",
    // 地点·日期：界桥东岸的山坡·银现月15日
    text: ['（待写）'],
    next: 'p_eye_05',
  },
  p_eye_05: {
    id: 'p_eye_05',
    title: "没有人应战",
    // 地点·日期：山坡
    text: ['（待写）'],
    next: 'p_eye_06',
  },
  p_eye_06: {
    id: 'p_eye_06',
    title: "两位领主",
    // 地点·日期：比武场的营帐·夜
    text: ['（待写）'],
    choices: [
      { text: "（待写）判阿德尼卡胜", effects: ["flag e_verdict_adenica"], goto: 'p_eye_07' },
      { text: "（待写）判平，磨坊共管", effects: ["flag e_verdict_shared"], goto: 'p_eye_07' },
      { text: "（待写）记作“裁决中断，无果”", effects: ["flag e_trial_void"], goto: 'p_eye_07' },
    ],
  },
  p_eye_07: {
    id: 'p_eye_07',
    title: "见证书",
    // 地点·日期：营帐
    text: ['（待写）'],
    first: ["item +witness_writ"],
    choices: [
      { text: "（待写）措辞得当", effects: ["flag proof_strong"], goto: 'p_eye_08' },
      { text: "（待写）措辞平平", goto: 'p_eye_08' },
    ],
  },
  p_eye_08: {
    id: 'p_eye_08',
    title: "东去的路",
    // 地点·日期：界桥到西门的大道·银现月16日
    text: ['（待写）'],
    first: ["level 2", "companion +caero", "quest q_caero start"],
    next: 'a1_01',
  },
};
