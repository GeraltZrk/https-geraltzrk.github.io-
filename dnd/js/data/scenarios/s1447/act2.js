// s1447《盟主》/ act2.js：第二幕《孤城》。
// 现在是骨架：每一场只有标题、去向和占位选项。写手照 BIBLE.md 第 11 节（场景表）、第 15 节（交接要点）、第 16 节（神格钩子）把正文和选项写全。
// 占位选项只保证主线标记、同伴、等级和任务能走通，文字和分支都要重写。场景 id 以 plan.json 为准，一个不能少。
// 自检：node tools/check-part.mjs s1447 act2.js
export const SCENES = {
  a2_01: {
    id: 'a2_01',
    title: "两年",
    chapter: "第二幕 · 孤城",
    art: 'load_26',
    // 地点·日期：侠岛·江流堡·1450年3月
    text: ['（待写）'],
    first: ["world gates -1","world folk -1","world order +1","date 1450年3月","loc 侠岛 · 江流堡"],
    next: 'a2_02',
  },
  a2_02: {
    id: 'a2_02',
    title: "堡里的规矩",
    // 地点·日期：江流堡·斋堂
    text: ['（待写）'],
    first: ["var time =4","var grain =2",{"if":"flag.boats_grain","then":["var grain +1"]},{"if":"!party.jivaka","then":["companion +jivaka","quest q_jivaka start"]}],
    next: 'a2_03',
  },
  a2_03: {
    id: 'a2_03',
    title: "石堤",
    // 地点·日期：江流堡·北墙
    text: ['（待写）'],
    choices: [
      { text: "（待写）看石堤，算日子", effects: ["flag knows_two_years"], goto: 'a2_04' },
      { text: "（待写）替雅泽作保，放她出来", if: "origin != 'deserter' && !party.yaze", effects: ["flag yaze_vouched","flag knows_two_years","companion +yaze","quest q_yaze start"], goto: 'a2_04' },
      { text: "（待写）还是不要她", if: "origin != 'deserter' && !party.yaze", effects: ["flag yaze_refused"], goto: 'a2_04' },
    ],
  },
  a2_04: {
    id: 'a2_04',
    title: "西墙",
    // 地点·日期：江流堡·柴门守的西墙·1450年
    text: ['（待写）'],
    choices: [
      { text: "（待写）去办：梯田与口粮", if: "var.time >= 1", once: true, goto: 'a2_05' },
      { text: "（待写）去办：箭书", if: "var.time >= 1", once: true, goto: 'a2_06' },
      { text: "（待写）去办：木场", if: "var.time >= 1", once: true, goto: 'a2_07' },
      { text: "（待写）去办：军法", if: "var.time >= 1", once: true, goto: 'a2_08' },
      { text: "（待写）去办：夜船", if: "var.time >= 1", once: true, goto: 'a2_09' },
      { text: "（待写）去办：俘虏", if: "var.time >= 1", once: true, goto: 'a2_10' },
      { text: "（待写）事情办到这里", goto: 'a2_11' },
    ],
  },
  a2_05: {
    id: 'a2_05',
    title: "梯田与口粮",
    // 地点·日期：江流堡·南坡的梯田
    text: ['（待写）'],
    first: ["var time -1"],
    choices: [
      { text: "（待写）守墙的人多吃一份", effects: ["flag ration_fighters"], goto: 'a2_04' },
      { text: "（待写）老弱同兵丁一样", effects: ["flag ration_equal","var grain -1"], goto: 'a2_04' },
    ],
  },
  a2_06: {
    id: 'a2_06',
    title: "箭书",
    // 地点·日期：江流堡·东仓
    text: ['（待写）'],
    first: ["var time -1"],
    choices: [
      { text: "（待写）继续", goto: 'a2_04' },
      { text: "（待写）验出箭书的箭羽是舞镝门的粘法", effects: ["flag clue_arrow"], goto: 'a2_04' },
      { text: "（待写）问出起火那一更东墙的岗换过", effects: ["flag clue_ledger"], goto: 'a2_04' },
    ],
  },
  a2_07: {
    id: 'a2_07',
    title: "木场",
    art: 'ev_fireball',
    // 地点·日期：游侠河北岸·木场·夜
    text: ['（待写）'],
    first: ["var time -1"],
    choices: [
      { text: "（待写）继续", goto: 'a2_04' },
      { text: "（待写）烧了对岸的木场", effects: ["flag yard_burned"], goto: 'a2_04' },
      { text: "（待写）从木场带走了被征的柴门同门", effects: ["flag yard_kin_freed"], goto: 'a2_04' },
      { text: "（待写）烧了两副立着的砲架", effects: ["flag frames_burned"], goto: 'a2_04' },
      { text: "（待写）神格选项，见圣经 16.2", if: "is.god", tag: "神", effects: ["flag god_revealed","flag god_burned_yard"], goto: 'a2_04' },
    ],
  },
  a2_08: {
    id: 'a2_08',
    title: "军法",
    // 地点·日期：江流堡·校场
    text: ['（待写）'],
    first: ["var time -1"],
    choices: [
      { text: "（待写）当众行军法", effects: ["flag law_harsh",{"if":"party.raghu","then":["quest q_raghu stage 3"]}], goto: 'a2_04' },
      { text: "（待写）交给各自的掌门管教", effects: ["flag law_lenient",{"if":"party.raghu","then":["quest q_raghu stage 3",{"if":"approval.raghu <= 0","then":["flag raghu_resigned"]}]}], goto: 'a2_04' },
    ],
  },
  a2_09: {
    id: 'a2_09',
    title: "夜船",
    // 地点·日期：江流堡·水门
    text: ['（待写）'],
    first: ["var time -1"],
    choices: [
      { text: "（待写）继续", goto: 'a2_04' },
      { text: "（待写）发现水门的弓手有一夜提前熄了灯", effects: ["flag clue_watergate"], goto: 'a2_04' },
      { text: "（待写）夜船把堡里的孩子运了出去", effects: ["flag children_out"], goto: 'a2_04' },
    ],
  },
  a2_10: {
    id: 'a2_10',
    title: "俘虏",
    // 地点·日期：江流堡·地牢
    text: ['（待写）'],
    first: ["var time -1"],
    choices: [
      { text: "（待写）下令杀俘", effects: ["flag prisoners_killed",{"if":"party.jivaka","then":["flag jivaka_left","companion -jivaka","quest q_jivaka fail"]}], goto: 'a2_04' },
      { text: "（待写）留着俘虏，照常给粮", effects: ["flag prisoners_kept","var grain -1",{"if":"party.jivaka","then":["quest q_jivaka stage 2"]}], goto: 'a2_04' },
      { text: "（待写）用俘虏换回被俘的侠客", effects: ["flag prisoners_exchanged",{"if":"party.jivaka","then":["quest q_jivaka stage 2"]}], goto: 'a2_04' },
    ],
  },
  a2_11: {
    id: 'a2_11',
    title: "再等等",
    // 地点·日期：江流堡·斋堂·1450年冬
    text: ['（待写）'],
    first: ["date 1450年冬"],
    choices: [
      { text: "（待写）继续", goto: 'a2_12' },
      { text: "（待写）把各派的秘笈托给了边方使者", effects: ["flag manuals_to_bianfang"], goto: 'a2_12' },
      { text: "（待写）边方使者留下了二十名弩手", effects: ["flag bianfang_crossbows"], goto: 'a2_12' },
    ],
  },
  a2_12: {
    id: 'a2_12',
    title: "谁去",
    // 地点·日期：江流堡·议事的石室·1451年春
    text: ['（待写）'],
    choices: [
      { text: "（待写）把西墙交给罗怙", effects: ["flag wall_raghu"], goto: 'a2_13' },
      { text: "（待写）把西墙交给柳蘅", if: "party.liuheng", effects: ["flag wall_liuheng"], goto: 'a2_13' },
    ],
  },
  a2_13: {
    id: 'a2_13',
    title: "夜渡",
    // 地点·日期：游侠河·南岸的芦苇荡
    text: ['（待写）'],
    next: 'a2_14',
  },
  a2_14: {
    id: 'a2_14',
    title: "南边",
    art: 'ev_oni_fortress',
    // 地点·日期：仙界南部·傲山
    text: ['（待写）'],
    choices: [
      { text: "（待写）南边有二百名弟子自愿北上", effects: ["flag south_volunteers"], goto: 'a2_15' },
      { text: "（待写）南边只给了粮", effects: ["flag south_grain"], goto: 'a2_15' },
    ],
  },
  a2_15: {
    id: 'a2_15',
    title: "回堡",
    // 地点·日期：游侠河南岸的山脊·1451年夏
    text: ['（待写）'],
    choices: [
      { text: "（待写）继续", goto: 'a2_16' },
      { text: "（待写）回堡时人和粮折了一半", effects: ["flag convoy_half"], goto: 'a2_16' },
    ],
  },
  a2_16: {
    id: 'a2_16',
    title: "堤头",
    // 地点·日期：江流堡·北墙下的石滩·1451年秋
    text: ['（待写）'],
    choices: [
      { text: "（待写）继续", goto: 'a2_17' },
      { text: "（待写）守住了北墙下的石滩", effects: ["flag shoal_held"], goto: 'a2_17' },
    ],
  },
  a2_17: {
    id: 'a2_17',
    title: "内奸",
    // 地点·日期：江流堡·东墙的箭楼
    text: ['（待写）'],
    choices: [
      { text: "（待写）当众处死尚真", effects: ["flag traitor_executed"], goto: 'a2_18' },
      { text: "（待写）把尚真和他的弓手赶出堡", effects: ["flag traitor_expelled"], goto: 'a2_18' },
      { text: "（待写）逼尚真递假消息", effects: ["flag traitor_turned"], goto: 'a2_18' },
      { text: "（待写）证据不够，内奸没有查出来", effects: ["flag traitor_unfound","world order +1"], goto: 'a2_18' },
    ],
  },
  a2_18: {
    id: 'a2_18',
    title: "换人",
    // 地点·日期：江流堡·北墙·1452年1月
    text: ['（待写）'],
    first: ["date 1452年1月"],
    choices: [
      { text: "（待写）不换", goto: 'a2_19' },
      { text: "（待写）雅泽同意回去，换老弱出堡", if: "party.yaze", effects: ["flag yaze_traded","flag civilians_out","companion -yaze","quest q_yaze fail"], goto: 'a2_19' },
      { text: "（待写）准卡祖回去，换老弱出堡", if: "party.kazu", effects: ["flag kazu_returned","flag civilians_out","companion -kazu","quest q_kazu fail"], goto: 'a2_19' },
      { text: "（待写）用堡里的俘虏换老弱出堡", if: "faction == 'people' && flag.prisoners_kept", tag: "济世", effects: ["flag civilians_out"], goto: 'a2_19' },
    ],
  },
  a2_19: {
    id: 'a2_19',
    title: "大砲",
    art: 'load_26',
    // 地点·日期：江流堡·南坡的梯田·1452年4月
    text: ['（待写）'],
    choices: [
      { text: "（待写）劝高首座带着印走", effects: ["flag gao_plan_escape"], goto: 'a2_20' },
      { text: "（待写）劝高首座走，印由你保管", if: "faction == 'mountain'", tag: "守山", effects: ["flag gao_plan_escape","flag seal_kept","item +first_seal"], goto: 'a2_20' },
      { text: "（待写）高首座同堡在一起", effects: ["flag gao_plan_stand"], goto: 'a2_20' },
      { text: "（待写）高首座出去投降，换人活命", effects: ["flag gao_plan_yield"], goto: 'a2_20' },
    ],
  },
  a2_20: {
    id: 'a2_20',
    title: "城破",
    art: 'ev_fireball',
    // 地点·日期：江流堡·北墙的缺口·1452年5月
    text: ['（待写）'],
    first: ["world gates -2","world order +2",{"if":"flag.gao_plan_escape","then":["flag gao_escaped"],"else":[{"if":"flag.gao_plan_yield","then":["flag gao_chained"],"else":["flag gao_dead"]}]},"date 1452年5月"],
    choices: [
      { text: "（待写）缺口守到了天黑", effects: ["flag breach_held"], goto: 'a2_21' },
      { text: "（待写）缺口没有守住", goto: 'a2_21' },
      { text: "（待写）趁乱把老弱送出水门", if: "!flag.civilians_out", effects: ["flag civilians_out"], goto: 'a2_21' },
      { text: "（待写）神格选项，见圣经 16.2", if: "is.god", tag: "神", effects: ["flag breach_held"], goto: 'a2_21' },
    ],
  },
  a2_21: {
    id: 'a2_21',
    title: "静思堂",
    // 地点·日期：侠岛·静思堂前·1452年5月末
    text: ['（待写）'],
    choices: [
      { text: "（待写）跪下，登记", effects: ["flag pc_knelt"], goto: 'a2_22' },
      { text: "（待写）不跪", effects: ["flag pc_refused"], goto: 'a2_22' },
      { text: "（待写）上去挑战，让他退了半步", effects: ["flag pc_refused","flag drew_half_step"], goto: 'a2_22' },
      { text: "（待写）让柳蘅上去", if: "party.liuheng", effects: ["flag pc_refused","flag liuheng_maimed","quest q_liuheng stage 3"], goto: 'a2_22' },
      { text: "（待写）硬拦柳蘅，她当晚走了", if: "party.liuheng", effects: ["flag pc_refused","flag liuheng_left","companion -liuheng","quest q_liuheng fail"], goto: 'a2_22' },
      { text: "（待写）神格选项，见圣经 16.2", if: "is.god", tag: "神", effects: ["flag god_beat_moguwon","flag drew_half_step","flag pc_refused","flag god_revealed","rep command -2","world league -1","world order +1"], goto: 'a2_22' },
    ],
  },
  a2_22: {
    id: 'a2_22',
    title: "走",
    // 地点·日期：游侠河·侠岛以南的水道·夜
    text: ['（待写）'],
    first: ["level 6","quest q_main stage 4"],
    next: 'a3_01',
  },
};
