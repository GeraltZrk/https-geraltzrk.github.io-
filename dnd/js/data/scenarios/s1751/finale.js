// 这是骨架。带“（待写”的文字都要换成正文，检定和战斗的占位要换成真正的 check 和 combat。
// 骨架和大纲不一致的地方以大纲为准，并写进交付说明。
// 本文件：BIBLE.md §11.7 终章《烟门》f_01—f_08、§11.8 四个正史结局 end_mason／end_foxdance／end_chatzin／end_lantern。

// 终章枢纽 f_02 的重邀：已认识、没有永久离队、此刻不在队的同伴。
// 不重启个人任务（任务此时可能已 done 或 fail）。木林里已回归狐仙或被交给四母的白苇不能召来。
const REINVITE = [
  { text: '（待写）请沈砚回到队里', if: 'flag.met_shenyan && !party.shenyan && !flag.shenyan_left', once: true, effects: ['companion +shenyan', { if: 'flag.a1_archive_found && !flag.a1_archive_credited', then: ['approval shenyan +1', 'flag a1_archive_credited'] }] },
  { text: '（待写）请白苇回到队里', if: 'flag.met_baiwei && !party.baiwei && !flag.baiwei_left && !flag.baiwei_rejoined && !flag.baiwei_surrendered', once: true, effects: ['companion +baiwei'] },
  { text: '（待写）请韩肃回到队里', if: 'flag.met_hansu && !party.hansu && !flag.hansu_left', once: true, effects: ['companion +hansu'] },
  { text: '（待写）请贝兰回到队里', if: 'flag.met_belan && !party.belan && !flag.belan_left', once: true, effects: ['companion +belan'] },
];

export const SCENES = {
  f_01: {
    id: 'f_01',
    title: '汊津阵前',
    chapter: '终章 · 烟门',
    loc: '汊津两军之间', date: '1762年秋',
    text: ['（待写）一句话提要：灵域的队伍停在营外，龙令的伤车退进汊津。刚送到的船工证实庙祝带着被抽过气的小灵顺河走了，要从1751年钻出的旧口回天楼第三次套烟河。凡人要让龙令、灵域和天楼分别放行。按 dragon_at_chatzin、flood_happened、heart_dead、shengdao_attacked 与已有局部神迹标记认账。神可以在这里独自走到阵前。'],
    // 不设已进入天楼、已夺回死心或神胜。
    first: ['quest q_main stage 7'],
    choices: [
      { text: '（待写）去龙令军需帐，先把顺河的路要下来', goto: 'f_02' },
      // 神线入口（§13.1、§17、裁定 1）。按钮原话取 §13.1 入口表。只设 gd_late 与 gd_from_f，清同组其余标记，不动局势，不设 once。
      // if 不满足时按钮不显示，所以不写 reqText。灵潮 -2 只在 gd_01 出手时结算一次。
      { text: '（待写·神）独自走到阵前，让灵域的大军停下', tag: '神', if: 'is.god',
        effects: ['flag gd_late', 'flag gd_from_f', 'unflag gd_early', 'unflag gd_mid', 'unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3'],
        goto: 'gd_01' },
    ],
  },

  f_02: {
    id: 'f_02',
    title: '先把一条路交出来',
    loc: '汊津龙令军需帐', date: '1762年秋',
    text: ['（待写）一句话提要：诺里科同意主角顺河去天楼，因为套住烟河会让这条退路也归庙祝。通行令不靠检定。主角可以争取沿线接力守哨，也可以休整、补货、把余粮交给帐外难民、请还在营的同伴同行，然后登上顺烟河下行的小船。铁律主角有一句专属说明：会把两军仍能合作的证据带回城，护庙与共约不因此被拒。'],
    // 商店（军需柜，写正文时换成 shop）：stock healing_potion、greater_healing_potion、bandage、antidote、breastplate，不强制购买。
    first: ['flag dragon_passage'],
    choices: [
      // 效果：rest long（骨架不写 rest）
      { text: '（待写）在军需帐里睡一整夜（长休）', once: true },
      // 效果：rest short（骨架不写 rest）
      { text: '（待写）出发前歇一会儿（短休）', once: true },
      // 花 10 钱，或钱不足时无偿帮忙清点名册，收益相同，二者互斥一次。
      { text: '（待写）把余粮交给帐外难民，钱不够就帮忙清点名册', once: true,
        effects: [{ if: 'gold >= 10', then: ['gold -10', 'rep commons +1'], else: ['rep commons +1'] }] },
      ...REINVITE,
      // 检定：persuasion DC16 party:true，有 noriko_writ +1，有 hansu_task_done +1。失败仍拿通行令，后段伤员自己照顾。
      { text: '（待写·检定成功）争取沿线接力守哨，再登船', effects: ['flag relay_guarded', 'world truce +1'], goto: 'f_03' },
      { text: '（待写·检定失败）没争到接力哨，带着通行令登船', goto: 'f_03' },
      { text: '（待写）拿着通行令直接登上顺河的小船', goto: 'f_03' },
    ],
  },

  f_03: {
    id: 'f_03',
    title: '灵域也要开路',
    loc: '烟河中段灵域关卡', date: '1762年秋',
    text: ['（待写）一句话提要：有 relay_guarded 时龙令接力哨护送到灵域界碑才止步。拦船的是关卡上带队的梨花巫女，不愿让龙令通行令在自己地界直接生效。主角说明河一旦被希纳加锁住，灵域同样做不了自己的主。冷狐狸可以通过在场狐灵回一句认可。希纳加留下的三只被抽气的灵冲向关卡。'],
    choices: [
      // 检定：insight DC16 party:true，有 liho_ambush_known +1“知道她们的行事办法”。失败多花时间清点，放行的共同利益不变。
      // 成功改为隐泉声望 +1（二-19）。
      { text: '（待写·检定成功）看出她怕的是替敌军运兵，只查武器不搜难民', once: true, effects: ['rep yinquan +1'] },
      { text: '（待写·检定失败）没看透她的顾虑，多花时间逐人清点', once: true },
      // 战斗：8级，s1751_bound_spirit×3（§16.3），special 砸掉附索石楔 athletics DC15，成功敌方受 3d6 force。
      // 败／逃：巫女掩护船离开，主角 hp -6 且保 1（骨架不写 hp）。两个结果都设 lingyuk_passage。能挣脱的灵让它离开。
      { text: '（待写·战斗胜）和关卡的人一同撤出，船继续下行', effects: ['flag lingyuk_passage'], goto: 'f_04' },
      { text: '（待写·战斗败）巫女掩护船离开关卡', effects: ['flag lingyuk_passage'], goto: 'f_04' },
    ],
  },

  f_04: {
    id: 'f_04',
    title: '天楼还肯开门',
    loc: '天楼河门', date: '1762年秋',
    text: ['（待写）一句话提要：城防认出旧通行物，仍要查验来船。围城还没有解，城墙上的守兵仍对着灵域的营火，河门只在夜里开一条缝。主角带来龙令与灵域的放行说明，留城官署打开通向高庙的街道。修补记录里能找出1751年的旧钻口。一段倒塌的城门压住巡夜工。守庙出身有熟悉旧巡路的专属说法。主角决定先封城外洞口，还是先疏散高庙近街居民。城防只守外围，不替主角下到座边。'],
    first: ['flag tianlou_passage'],
    choices: [
      // 检定：investigation DC16 party:true，有 old_tunnel_known 或 guild_key +2。失败改为逐巷放警戒，仍能抵达。
      { text: '（待写·检定成功）从修补记录找出旧钻口，安排守卫封住外围', if: '!flag.final_exit_sealed', once: true, effects: ['flag final_exit_sealed'] },
      { text: '（待写·检定失败）找不全旧口，只能逐巷放警戒', if: '!flag.final_exit_sealed', once: true, effects: ['world folk -1'] },
      // 普通救人：同工匠支梁，不设额外掷骰，不设状态。
      { text: '（待写）和工匠一起支住横梁，把压在下面的人拖出来', if: '!flag.gd_gate_workers_saved', once: true },
      // 神格钩子（§17）：只救城门工人，不代替 f_06 亲手制伏希纳加。
      { text: '（待写·神）令横梁升起，让门下整批人走出来', tag: '神', if: 'is.god && !flag.gd_gate_workers_saved', once: true, effects: ['flag gd_gate_workers_saved', 'world folk +2'] },
      { text: '（待写）先封城外洞口', effects: ['rep tianlou +1'], goto: 'f_05' },
      { text: '（待写）先疏散高庙近街的居民', effects: ['rep commons +1'], goto: 'f_05' },
    ],
  },

  f_05: {
    id: 'f_05',
    title: '旧口还开着',
    loc: '天楼高庙侧钻道', date: '1762年秋',
    text: ['（待写）一句话提要：十二年前钻穿的口子封过砖，从没恢复结界。鬼居的护锁武士、两名抽气祭司和一名信徒正把一组链拖向空座，队伍必须先过这段狭道。贝兰、沈砚、韩肃在队各有一句插话。死心仍在敌手，这一场不取得。'],
    choices: [
      // 战斗：8级，s1751_horned_guard×1、s1751_blood_priest×2、s1751_chain_acolyte×1（§16.3，关键战斗，护锁武士是首领），special 拆护锁支架 investigation DC16，成功敌方受 4d6 bludgeoning。
      // 败／逃：主角借侧面检修沟绕到座边，hp -6 且保 1（骨架不写 hp），不设破阵标记。
      { text: '（待写·战斗胜）控制狭道，队友挡住追兵', effects: ['flag final_guard_broken'], goto: 'f_06' },
      { text: '（待写·战斗败）借侧面检修沟绕到座边', goto: 'f_06' },
    ],
  },

  f_06: {
    id: 'f_06',
    title: '空座上的第三套锁',
    loc: '天楼庙心室', date: '1762年秋',
    text: ['（待写）一句话提要：希纳加把猩红的死心架在空座上当锁桩。主角已斩过第一套锁、见过第二套被河挣开。三种个人办法任选其一，都由主角亲手截锁、把希纳加按在地上，无战斗。按 final_guard_broken、final_exit_sealed 写外围交接，没有也由城防赶来封口。有 heart_transfer_witnessed 或 chamber_workers_saved 时，目击或口供与账册互相印证，只证明盗心与抽气，不公开1759起因。'],
    choices: [
      // 三法都是检定，成败只差伤势：失败被拖近座沿，hp -5 且保 1（骨架不写 hp），状态与出口相同，所以各建一个普通选项。
      // 前三次交手留下的加值（二-18），写进各检定的 mods，可以叠加，DC 不变：
      //   flag.first_lock_cut：奥秘 +2（亲手斩过第一套锁，知道锁节怎样受力）
      //   flag.chain_lead || flag.spare_chain_seized：运动 +2（摸过这种锁的分量）
      //   flag.flood_cause_known：威吓、说服各 +2（见过河怎样挣开他的第二套锁）
      //   flag.yanhe_heard：说服 +2（烟河认得主角的声音）
      // 检定：athletics DC17。mods：chain_lead 或 spare_chain_seized +2
      { text: '（待写）抢近身，压住锁柄', effects: ['flag canon_won', 'flag dead_heart_recovered', 'item +dead_heart', 'item +genchu_ledger', 'quest q_main done'], goto: 'f_07' },
      // 检定：arcana DC17。mods：first_lock_cut +2
      { text: '（待写）沿供气方向逆切锁节', effects: ['flag canon_won', 'flag dead_heart_recovered', 'item +dead_heart', 'item +genchu_ledger', 'quest q_main done'], goto: 'f_07' },
      // 检定：intimidation DC17，持诺里科手令或以大地精公民身份当面下令。mods：flood_cause_known +2
      { text: '（待写）亮出诺里科的手令，命他放手', if: 'flag.noriko_writ || is.hobgoblin', effects: ['flag canon_won', 'flag dead_heart_recovered', 'item +dead_heart', 'item +genchu_ledger', 'quest q_main done'], goto: 'f_07' },
      // 检定：persuasion DC17。无权限时替换上一项：让烟河认准抽气者，再由主角上前截锁，不让河代劳最后一下。
      // mods：flood_cause_known +2，yanhe_heard +2，可以叠加
      { text: '（待写）让烟河认准抽气的人，自己上前截锁', if: '!(flag.noriko_writ || is.hobgoblin)', effects: ['flag canon_won', 'flag dead_heart_recovered', 'item +dead_heart', 'item +genchu_ledger', 'quest q_main done'], goto: 'f_07' },
    ],
  },

  f_07: {
    id: 'f_07',
    title: '河欠你一次',
    loc: '天楼高庙裂口前', date: '1762年秋',
    text: ['（待写）一句话提要：烟河从裂口外俯看主角手里的死心，知道两次都是这个人亲手断锁。它只答应一件地方性的回报，要主角把地点和期限说准。主角可以先问1759年的死者能否回来，回答必须清楚：不能。这一场只谈清四种可选的回报，不发放。白苇若已归回狐仙不在场发言，留下的同伴说明愿意陪主角去哪里。'],
    first: ['flag yanhe_reward_offered'],
    choices: [
      { text: '（待写）先问它能不能让1759年的死者回来', once: true },
      { text: '（待写）把四种回报都听完，走出高庙', goto: 'f_08' },
    ],
  },

  f_08: {
    id: 'f_08',
    title: '你把心带到哪里',
    loc: '天楼天明街道', date: '1762年秋',
    text: ['（待写）一句话提要：主角走出高庙，城里人先看见被押出的希纳加和封起的锁。有 gd_gate_workers_saved 时押送队从已恢复的河门经过，获救工人亲手接押。四条路都写清烟河答应的具体地方与死心的去向。各阵营可以偏爱一条，选别的不是背叛。白苇、贝兰永久离队也照样展示全部四项。'],
    // 大纲要求四项都读 canon_won。f_08 只能从 f_07 进，f_06 的每个出口都设了 canon_won，所以条件在所有走法下成立，
    // 骨架不另写 if，免得四项全带条件、理论上出现无路可走。写正文时如要加，请保证至少一项无条件。
    choices: [
      { text: '（待写）留在林垣修庙', effects: ['flag ending_mason', 'unflag ending_foxdance', 'unflag ending_chatzin', 'unflag ending_lantern'], goto: 'end_mason' },
      { text: '（待写）进入灵域替人与灵说话', effects: ['flag ending_foxdance', 'unflag ending_mason', 'unflag ending_chatzin', 'unflag ending_lantern'], goto: 'end_foxdance' },
      { text: '（待写）返回汊津守住一道线', effects: ['flag ending_chatzin', 'unflag ending_mason', 'unflag ending_foxdance', 'unflag ending_lantern'], goto: 'end_chatzin' },
      { text: '（待写）带徒弟沿河行走', effects: ['flag ending_lantern', 'unflag ending_mason', 'unflag ending_foxdance', 'unflag ending_chatzin'], goto: 'end_lantern' },
    ],
  },

  end_mason: {
    id: 'end_mason',
    title: '修庙的人',
    loc: '林垣', date: '1762年以后',
    text: ['（待写）一句话提要：暗墙旁，有 lamwun_restored 时主角给1754年修过的泵换垫片、教下一班人听轴声，没有则这一次备齐工具修好，恢复的只是林垣本地。贝兰在队带新匠班，否则请地方师傅。青浦支渠三个春汛不毁田埂。死心封入林垣证物室当教具。按债务六档写仍欠多少。收尾让新工匠摸那颗不会跳的心。'],
    first: [
      { if: '!flag.lamwun_restored', then: ['flag lamwun_restored', 'world wards +1'] },
      'flag yanhe_favor_mason', 'item -dead_heart',
    ],
    ending: 'mason',
  },

  end_foxdance: {
    id: 'end_foxdance',
    title: '狐舞',
    art: 'ev_feyforest',
    loc: '木林祠院', date: '1762年以后',
    text: ['（待写）一句话提要：主角在狐仙许多声音里辨出冷狐狸，让种田的人把被小灵占田的事说完，又让守夜的灵说明结界带来的痛。按 baiwei_kept_self、baiwei_left、baiwei_rejoined、baiwei_surrendered 写白苇。柳埠渡口十年平安。死心封在公开证物龛，人和灵共同看守。天楼外债仍在。'],
    first: ['flag yanhe_favor_foxdance', 'item -dead_heart'],
    ending: 'foxdance',
  },

  end_chatzin: {
    id: 'end_chatzin',
    title: '汊津',
    loc: '汊津河营', date: '1762年以后',
    text: ['（待写）一句话提要：主角回到龙令退守的地方，带回三家都曾为阻止套灵让路的事实。铁律主角沿旧职责安排守线，其他阵营作协作人员留下。hansu_task_done 且韩肃未离队并在场时由他安排伤员和难民入堤，否则主角亲自落实。汊津下游三处饮水口不再受小灵扰乱。死心交入三方封签的证物库。债务仍归天楼。'],
    first: ['flag yanhe_favor_chatzin', 'item -dead_heart'],
    ending: 'chatzin',
  },

  end_lantern: {
    id: 'end_lantern',
    title: '提灯的人',
    loc: '东堤至柳埠河岸', date: '1762年以后',
    text: ['（待写）一句话提要：主角收第一批六名徒弟，先教他们问清受害者要找谁，再教怎样同灵说话。死心分成六块封入六盏灯，主角教学时接过其中一盏。烟河准这批灯沿东堤到柳埠通行，小灵见灯先听来人的话。点名东堤与按标记的青浦、柳埠，读债务或林垣修复。'],
    first: ['flag dead_heart_divided', 'flag yanhe_favor_lantern', 'item -dead_heart', 'item +hunter_lamp'],
    ending: 'lantern',
  },
};
