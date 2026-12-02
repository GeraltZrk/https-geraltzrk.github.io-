// s1447《盟主》/ prologues_b.js：序章一条：逃兵《军令》（p_deserter_01–08）。
// 现在是骨架：每一场只有标题、去向和占位选项。写手照 BIBLE.md 第 11 节（场景表）、第 15 节（交接要点）、第 16 节（神格钩子）把正文和选项写全。
// 占位选项只保证主线标记、同伴、等级和任务能走通，文字和分支都要重写。场景 id 以 plan.json 为准，一个不能少。
// 自检：node tools/check-part.mjs s1447 prologues_b.js
export const SCENES = {
  p_deserter_01: {
    id: 'p_deserter_01',
    title: "营里的一天",
    chapter: "序章 · 军令",
    art: 'load_13',
    // 地点·日期：广室城外·猪令营地·1447年3月20日
    text: ['（待写）'],
    first: ["date 1447年3月20日","loc 广室城外 · 猪令营地","quest q_main start"],
    choices: [
      { text: "（待写）继续", goto: 'p_deserter_02' },
      { text: "（待写）查出了盾带的毛病，赶在队正来之前换好", effects: ["flag d_good_inspection"], goto: 'p_deserter_02' },
    ],
  },
  p_deserter_02: {
    id: 'p_deserter_02',
    title: "一把剪刀",
    // 地点·日期：广室城·织工巷
    text: ['（待写）'],
    choices: [
      { text: "（待写）照缴械令处置", effects: ["flag d_obeyed"], goto: 'p_deserter_03' },
      { text: "（待写）放过老织工，不上报", effects: ["flag d_spared"], goto: 'p_deserter_03' },
      { text: "（待写）放过老织工，照实上报", effects: ["flag d_spared","flag d_reported"], goto: 'p_deserter_03' },
    ],
  },
  p_deserter_03: {
    id: 'p_deserter_03',
    title: "队正的规矩",
    // 地点·日期：猪令营地·校场
    text: ['（待写）'],
    choices: [
      { text: "（待写）继续", goto: 'p_deserter_04' },
      { text: "（待写）同队正的决斗赢了", effects: ["flag d_won_duel"], goto: 'p_deserter_04' },
    ],
  },
  p_deserter_04: {
    id: 'p_deserter_04',
    title: "镣棚",
    // 地点·日期：猪令营地·镣棚·3月下旬
    text: ['（待写）'],
    choices: [
      { text: "（待写）继续", goto: 'p_deserter_05' },
      { text: "（待写）在镣棚给过卡祖一碗水", effects: ["flag d_gave_water"], goto: 'p_deserter_05' },
      { text: "（待写）看明白了镣棚的锁和钥匙", effects: ["flag d_knows_lock"], goto: 'p_deserter_05' },
    ],
  },
  p_deserter_05: {
    id: 'p_deserter_05',
    title: "东进",
    art: 'load_6',
    // 地点·日期：室利以东的官道·5月
    text: ['（待写）'],
    choices: [
      { text: "（待写）继续", goto: 'p_deserter_06' },
      { text: "（待写）带到侠岛的见闻过硬", effects: ["flag proof_strong"], goto: 'p_deserter_06' },
      { text: "（待写）听过大元帅“趁他们合兵以前动手”的军令", effects: ["flag d_knows_plan"], goto: 'p_deserter_06' },
    ],
  },
  p_deserter_06: {
    id: 'p_deserter_06',
    title: "雾",
    // 地点·日期：仙界北境·锋爪部城下·6月9日拂晓
    text: ['（待写）'],
    choices: [
      { text: "（待写）因为“就地处置”那道命令", effects: ["flag d_why_order"], goto: 'p_deserter_07' },
      { text: "（待写）因为那把剪刀", if: "flag.d_spared", effects: ["flag d_why_shears"], goto: 'p_deserter_07' },
      { text: "（待写）因为算到下一个就是自己", effects: ["flag d_why_self"], goto: 'p_deserter_07' },
      { text: "（待写）走之前让贝南去举报", effects: ["flag d_why_order","flag d_team_warned"], goto: 'p_deserter_07' },
      { text: "（待写）神格选项，见圣经 16.2", if: "is.god", tag: "神", effects: ["flag god_broke_chain","flag god_revealed","flag kazu_unchained","flag d_why_order","rep command -2"], goto: 'p_deserter_07' },
    ],
  },
  p_deserter_07: {
    id: 'p_deserter_07',
    title: "走",
    art: 'ev_dark_forest',
    // 地点·日期：锋爪部后山的林子·6月9日
    text: ['（待写）'],
    first: ["flag saw_fengzhaobu_fall"],
    choices: [
      { text: "（待写）继续", goto: 'p_deserter_08' },
      { text: "（待写）逃走时杀了来追的贝南", effects: ["flag d_killed_benan"], goto: 'p_deserter_08' },
    ],
  },
  p_deserter_08: {
    id: 'p_deserter_08',
    title: "哨卡",
    // 地点·日期：斧柯山以北的山道·6月12日
    text: ['（待写）'],
    first: ["level 2","companion +kazu","quest q_kazu start","flag fengchun_alive","item +korashi_key","date 1447年6月12日"],
    choices: [
      { text: "（待写）现在就把镣打开", effects: ["flag kazu_unchained","approval kazu +1"], goto: 'a1_01' },
      { text: "（待写）到了侠岛再说", goto: 'a1_01' },
    ],
  },
};
