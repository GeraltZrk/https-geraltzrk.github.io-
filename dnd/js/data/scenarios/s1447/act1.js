// s1447《盟主》/ act1.js：第一幕《烽火》。
// 现在是骨架：每一场只有标题、去向和占位选项。写手照 BIBLE.md 第 11 节（场景表）、第 15 节（交接要点）、第 16 节（神格钩子）把正文和选项写全。
// 占位选项只保证主线标记、同伴、等级和任务能走通，文字和分支都要重写。场景 id 以 plan.json 为准，一个不能少。
// 自检：node tools/check-part.mjs s1447 act1.js
export const SCENES = {
  a1_01: {
    id: 'a1_01',
    title: "侠岛",
    chapter: "第一幕 · 烽火",
    art: 'load_26',
    // 地点·日期：仙界中部·游侠河·侠岛·1447年7月上旬
    text: ['（待写）'],
    first: ["world gates -1",{"if":"origin != 'sect'","then":["flag fengchun_alive"]},"date 1447年7月上旬","loc 游侠河 · 侠岛"],
    next: 'a1_02',
  },
  a1_02: {
    id: 'a1_02',
    title: "正道大会",
    art: 'ev_multi_racial_merc',
    // 地点·日期：侠岛·静思堂前的石坪
    text: ['（待写）'],
    choices: [
      { text: "（待写）继续", goto: 'a1_03' },
      { text: "（待写）正道大会信了你的证词", effects: ["flag summit_convinced"], goto: 'a1_03' },
      { text: "（待写）神格选项，见圣经 16.2", if: "is.god", tag: "神", effects: ["flag god_revealed"], goto: 'a1_03' },
    ],
  },
  a1_03: {
    id: 'a1_03',
    title: "公斗",
    // 地点·日期：侠岛·石坪边的擂台
    text: ['（待写）'],
    first: [{"if":"!party.liuheng","then":["companion +liuheng","quest q_liuheng start"]}],
    choices: [
      { text: "（待写）继续", goto: 'a1_04' },
      { text: "（待写）在大会的公斗里赢了", effects: ["flag summit_duel_won"], goto: 'a1_04' },
    ],
  },
  a1_04: {
    id: 'a1_04',
    title: "边方的使者",
    // 地点·日期：侠岛·渡口
    text: ['（待写）'],
    choices: [
      { text: "（待写）继续", goto: 'a1_05' },
      { text: "（待写）当众收下了边方的弩", effects: ["flag took_crossbows"], goto: 'a1_05' },
      { text: "（待写）拿到了边方使者盖印的承诺", effects: ["flag bianfang_pledge"], goto: 'a1_05' },
    ],
  },
  a1_05: {
    id: 'a1_05',
    title: "遗民营",
    // 地点·日期：游侠河北岸·室利遗民营
    text: ['（待写）'],
    first: [{"if":"!party.raghu","then":["companion +raghu","quest q_raghu start"]}],
    choices: [
      { text: "（待写）继续", goto: 'a1_06' },
      { text: "（待写）听罗怙讲过盾墙的打法", effects: ["flag knows_shieldwall"], goto: 'a1_06' },
    ],
  },
  a1_06: {
    id: 'a1_06',
    title: "公议",
    // 地点·日期：侠岛·静思堂前
    text: ['（待写）'],
    first: ["item +first_master_letter","quest q_home start","var time =5",{"if":"flag.summit_convinced","then":["var time +1"]},"quest q_main stage 2"],
    next: 'a1_07',
  },
  a1_07: {
    id: 'a1_07',
    title: "柴房",
    // 地点·日期：侠岛·柴门借住的柴房
    text: ['（待写）'],
    choices: [
      { text: "（待写）去办：伤棚", if: "var.time >= 1", once: true, goto: 'a1_08' },
      { text: "（待写）去办：戟林的枪", if: "var.time >= 1", once: true, goto: 'a1_09' },
      { text: "（待写）去办：鳝鱼田的田", if: "var.time >= 1", once: true, goto: 'a1_10' },
      { text: "（待写）去办：笼子", if: "var.time >= 1", once: true, goto: 'a1_11' },
      { text: "（待写）去办：傲山的茶", if: "var.time >= 1", once: true, goto: 'a1_12' },
      { text: "（待写）去办：义贼坞的船", if: "var.time >= 1", once: true, goto: 'a1_13' },
      { text: "（待写）去办：操练", if: "var.time >= 1", once: true, goto: 'a1_14' },
      { text: "（待写）去办：回山", if: "var.time >= 1", once: true, goto: 'a1_15' },
      { text: "（待写）事情办到这里", goto: 'a1_16' },
    ],
  },
  a1_08: {
    id: 'a1_08',
    title: "伤棚",
    // 地点·日期：侠岛·南岸的伤棚
    text: ['（待写）'],
    first: ["var time -1","companion +jivaka","quest q_jivaka start"],
    choices: [
      { text: "（待写）继续", goto: 'a1_07' },
      { text: "（待写）在伤棚护住了耆婆治的那个兽人", effects: ["flag orc_patient_saved"], goto: 'a1_07' },
      { text: "（待写）帮耆婆保住了孙部主的腿", effects: ["flag sun_healed"], goto: 'a1_07' },
    ],
  },
  a1_09: {
    id: 'a1_09',
    title: "戟林的枪",
    // 地点·日期：侠岛·戟林的院子
    text: ['（待写）'],
    first: ["var time -1"],
    choices: [
      { text: "（待写）继续", goto: 'a1_07' },
      { text: "（待写）答应在复会时替朱掌门说话", effects: ["flag zhu_backed"], goto: 'a1_07' },
    ],
  },
  a1_10: {
    id: 'a1_10',
    title: "鳝鱼田的田",
    art: 'ev_elephants_and_peasants',
    // 地点·日期：仙界北部·鳝鱼田
    text: ['（待写）'],
    first: ["var time -1"],
    choices: [
      { text: "（待写）继续", goto: 'a1_07' },
      { text: "（待写）在鳝鱼田上游备好了放水的暗闸", effects: ["flag paddies_ready"], goto: 'a1_07' },
      { text: "（待写）劝靳掌门在田埂后留了退路", effects: ["flag dike_path"], goto: 'a1_07' },
    ],
  },
  a1_11: {
    id: 'a1_11',
    title: "笼子",
    art: 'ev_oni_think_hobgoblin',
    // 地点·日期：侠岛·江流寺后院
    text: ['（待写）'],
    first: ["var time -1"],
    choices: [
      { text: "（待写）替雅泽作保", if: "origin != 'deserter'", effects: ["flag yaze_vouched","flag knows_command_way","flag knows_two_years","companion +yaze","quest q_yaze start"], goto: 'a1_07' },
      { text: "（待写）听完她的口供，不作保", if: "origin != 'deserter'", effects: ["flag knows_command_way"], goto: 'a1_07' },
      { text: "（待写）受审，当着掌门们的面开镣", if: "origin == 'deserter'", effects: ["flag kazu_unchained","flag knows_command_way","flag knows_two_years",{"if":"party.kazu","then":["quest q_kazu stage 2"]}], goto: 'a1_07' },
    ],
  },
  a1_12: {
    id: 'a1_12',
    title: "傲山的茶",
    // 地点·日期：侠岛·傲山的客舍
    text: ['（待写）'],
    first: ["var time -1"],
    choices: [
      { text: "（待写）继续", goto: 'a1_07' },
      { text: "（待写）看见过那个红爪的来客", effects: ["flag saw_red_hand"], goto: 'a1_07' },
      { text: "（待写）看清来客是从舞镝门那一侧出来的", effects: ["flag suspect_east_wing"], goto: 'a1_07' },
      { text: "（待写）替权掌门送信去问过命令秩序的条件", effects: ["flag terms_asked"], goto: 'a1_07' },
    ],
  },
  a1_13: {
    id: 'a1_13',
    title: "义贼坞的船",
    art: 'ev_treasure_fleet_ship',
    // 地点·日期：游侠河下游·望江渡
    text: ['（待写）'],
    first: ["var time -1"],
    choices: [
      { text: "（待写）继续", goto: 'a1_07' },
      { text: "（待写）义贼坞的船用来往江流堡运粮", effects: ["flag boats_grain"], goto: 'a1_07' },
      { text: "（待写）义贼坞的船备着撤沿河的村子", effects: ["flag boats_villages"], goto: 'a1_07' },
    ],
  },
  a1_14: {
    id: 'a1_14',
    title: "操练",
    // 地点·日期：北岸·遗民营的校场
    text: ['（待写）'],
    first: ["var time -1"],
    choices: [
      { text: "（待写）继续", goto: 'a1_07' },
      { text: "（待写）各派借出了弟子，跟罗怙练过队列", effects: ["flag drill_done"], goto: 'a1_07' },
    ],
  },
  a1_15: {
    id: 'a1_15',
    title: "回山",
    // 地点·日期：斧柯山·柴门
    text: ['（待写）'],
    first: ["var time -1"],
    choices: [
      { text: "（待写）柴门能打的人下山参战", effects: ["flag home_marched","flag knows_timber"], goto: 'a1_07' },
      { text: "（待写）柴门守在斧柯山", effects: ["flag home_stayed"], goto: 'a1_07' },
      { text: "（待写）柴门守山，把斧谱和树种藏进后山", if: "faction == 'mountain'", tag: "守山", effects: ["flag home_stayed","flag manual_hidden"], goto: 'a1_07' },
    ],
  },
  a1_16: {
    id: 'a1_16',
    title: "推盟主",
    // 地点·日期：侠岛·静思堂前·1448年2月
    text: ['（待写）'],
    first: [{"if":"!flag.home_marched","then":["flag home_stayed"]},"date 1448年2月"],
    choices: [
      { text: "（待写）推高首座为盟主", effects: ["flag leader_gao"], goto: 'a1_17' },
      { text: "（待写）推高首座为盟主，阵前由罗怙调度", if: "flag.drill_done", effects: ["flag leader_gao","flag raghu_marshal"], goto: 'a1_17' },
      { text: "（待写）推朱掌门为盟主", effects: ["flag leader_zhu"], goto: 'a1_17' },
      { text: "（待写）不立盟主", effects: ["flag leader_none"], goto: 'a1_17' },
      { text: "（待写）神格选项，见圣经 16.2", if: "is.god", tag: "神", effects: ["flag god_leader","flag leader_none","world league +2"], goto: 'a1_17' },
    ],
  },
  a1_17: {
    id: 'a1_17',
    title: "北上",
    // 地点·日期：侠岛到鳝鱼田的官道·1448年4月初
    text: ['（待写）'],
    next: 'a1_18',
  },
  a1_18: {
    id: 'a1_18',
    title: "对岸的旗",
    art: 'load_6',
    // 地点·日期：鳝鱼田·4月16日傍晚
    text: ['（待写）'],
    choices: [
      { text: "（待写）应血歌的叫阵，杀了他们的勇士", effects: ["flag champion_slain"], goto: 'a1_19' },
      { text: "（待写）不应叫阵", effects: ["flag challenge_declined"], goto: 'a1_19' },
      { text: "（待写）神格选项，见圣经 16.2", if: "is.god", tag: "神", effects: ["flag god_at_shanyutian","flag champion_slain","flag god_revealed","world order +1"], goto: 'a1_19' },
    ],
  },
  a1_19: {
    id: 'a1_19',
    title: "盾墙",
    // 地点·日期：鳝鱼田·4月17日清晨
    text: ['（待写）'],
    next: 'a1_20',
  },
  a1_20: {
    id: 'a1_20',
    title: "各打各的",
    // 地点·日期：鳝鱼田·4月17日午后
    text: ['（待写）'],
    choices: [
      { text: "（待写）带住断后的队列", effects: ["flag saved_rearguard",{"if":"flag.home_marched","then":["flag home_band_lost"]},{"if":"party.raghu","then":["quest q_raghu stage 2"]}], goto: 'a1_21' },
      { text: "（待写）接应鳝鱼田的弟子", effects: ["flag saved_eel_disciples",{"if":"flag.home_marched","then":["flag home_band_lost"]}], goto: 'a1_21' },
      { text: "（待写）护着伤员上船", effects: ["flag saved_wounded",{"if":"flag.home_marched","then":["flag home_band_lost"]}], goto: 'a1_21' },
      { text: "（待写）把柴门的人带出来", if: "flag.home_marched", effects: ["flag saved_home_band"], goto: 'a1_21' },
    ],
  },
  a1_21: {
    id: 'a1_21',
    title: "田埂",
    // 地点·日期：鳝鱼田·最后一道田埂·4月17日黄昏
    text: ['（待写）'],
    first: ["world gates -2","world order +2","world league -1","world folk -1","item +eel_roster",{"if":"party.liuheng","then":["quest q_liuheng stage 2"]},"date 1448年4月17日"],
    next: 'a1_22',
  },
  a1_22: {
    id: 'a1_22',
    title: "河滩上的夜",
    // 地点·日期：游侠河·撤退的河滩·4月17日夜
    text: ['（待写）'],
    first: ["level 4","quest q_main stage 3"],
    next: 'a2_01',
  },
};
