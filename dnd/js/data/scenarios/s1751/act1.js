// 这是骨架。带“（待写”的文字都要换成正文，检定和战斗的占位要换成真正的 check 和 combat。
// 骨架和大纲不一致的地方以大纲为准，并写进交付说明。
// s1751《庙心》/ act1.js：第一幕《九槽》（BIBLE.md §11.4，1750年12月20日至1751年4月18日，2级到4级）。

export const SCENES = {
  a1_01: {
    id: 'a1_01',
    title: '三处来报',
    chapter: '第一幕 · 九槽',
    art: 'load_12',
    loc: '天楼港与高庙外殿', date: '1750年12月20日',
    text: ['（待写）一句话提要：主角带着序章见闻到高庙外殿，看九槽，听说三庙已黑、第四座鳝鱼田仍亮，决定先把见闻交给谁。按 p_keeper_god_shelter、p_wuhyun_god_healing 等神迹标记承认获救者已康复。'],
    // 工期和三个计数器只在这里初始化一次。q_main 推进到2见 §15.1。
    first: ['var works_time =7', 'var temples_saved =0', 'var reinforced =0', 'var unhandled =0',
      'quest q_temples start', 'quest q_main stage 2',
      'codex tianlou', 'codex high_temples', 'codex temple_heart', 'codex ward_network', 'codex genchu'],
    choices: [
      { text: '（待写）把见闻交给学士坊，留下自己的名字', effects: ['rep tianlou +1'], goto: 'a1_02' },
      { text: '（待写）先请行会登记受害者和工人的话', effects: ['rep commons +1'], goto: 'a1_02' },
    ],
  },

  a1_02: {
    id: 'a1_02',
    title: '准许抄下的一页',
    loc: '天楼学士坊外书房', date: '1750年12月21日',
    text: ['（待写）一句话提要：沈砚带着准许查阅的档案来见主角，可先查旧图，再决定请他同行还是留在书房。'],
    first: ['codex high_philosophy'],
    choices: [
      // 检定：investigation DC11。可选查阅仅一次，先于同行决定。
      // 成功只设 a1_archive_found：引擎不给还没入队的同伴加好感，这份好感在沈砚入队以后结算（二-19）。
      // 当场同行或以后任何一处补邀都结算，a1_archive_credited 防重，只给一次。
      { text: '（待写·检定成功）先查旧图，认出一页曾被重新装订', if: '!flag.a1_archive_checked', once: true, effects: ['flag a1_archive_checked', 'flag a1_archive_found'] },
      { text: '（待写·检定失败）先查旧图，没有读出改动', if: '!flag.a1_archive_checked', once: true, effects: ['flag a1_archive_checked'] },
      { text: '（待写）请他带着抄本同行', effects: ['flag met_shenyan', 'companion +shenyan', 'quest q_shenyan start', { if: 'flag.a1_archive_found && !flag.a1_archive_credited', then: ['approval shenyan +1', 'flag a1_archive_credited'] }], goto: 'a1_03' },
      { text: '（待写）请他留在书房等补到的原册', effects: ['flag met_shenyan'], goto: 'a1_03' },
    ],
  },

  a1_03: {
    id: 'a1_03',
    title: '九座庙的总表',
    loc: '天楼行会公厅', date: '1750年12月22日',
    text: ['（待写）一句话提要：行会摊开巡庙图，交代三黑一亮五可修、七份工期跨冬春共用。公厅可休整、补货、会合同伴，然后去河边。'],
    // 九庙图鉴可在此一并解锁（§15.3）。q_temples 推进到2见 §15.1。
    first: ['codex ward_network', 'codex temple_damaogong', 'codex temple_jiantsiang', 'codex temple_jianxusi',
      'codex temple_shanyutian', 'codex temple_lanjincun', 'codex temple_yanzhong', 'codex temple_luoyip',
      'codex temple_zyugok', 'codex temple_lamwun', 'quest q_temples stage 2'],
    // 商店（写正文时换成 shop）：stock healing_potion:3, bandage:6, antidote:2, holy_water:2，通用价格，不无限补货。
    choices: [
      // 休整：长休 rest long。与短休共用一次。
      { text: '（待写）在公厅歇好并补充用品（长休）', if: '!flag.a1_rest_used', once: true, effects: ['flag a1_rest_used'] },
      // 休整：短休 rest short。与长休共用一次。
      { text: '（待写）在公厅歇好并补充用品（短休）', if: '!flag.a1_rest_used', once: true, effects: ['flag a1_rest_used'] },
      { text: '（待写）请认识的同伴在此会合', if: 'flag.met_shenyan && !party.shenyan && !flag.shenyan_left', once: true, effects: ['companion +shenyan', 'quest q_shenyan start', { if: 'flag.a1_archive_found && !flag.a1_archive_credited', then: ['approval shenyan +1', 'flag a1_archive_credited'] }] },
      { text: '（待写）带着巡查安排去河边', goto: 'a1_04' },
    ],
  },

  a1_04: {
    id: 'a1_04',
    title: '狐祠的守夜人',
    loc: '天楼河边临时狐祠', date: '1750年12月24日',
    text: ['（待写）一句话提要：白苇在河边狐祠门口犯头痛，一团小灵被残留结界夹住。主角决定请她同行，还是替她补屋檐后各走各路。猎灵出身按 p_hunter_spirit_sheltered 分写两种经历，有它时信使带来废窑的新供碗，没有时村民介绍信只谢主角驱走粮仓里的灵，两种不混写。读 p_hunter_god_grain 另问那户的冬米。'],
    // 猎灵出身且没有安置小灵时，村民介绍信使乡民声望+1，first 只结算一次。
    first: ['codex yinquan', 'codex holi', { if: "origin == 'hunter' && !flag.p_hunter_spirit_sheltered", then: ['rep commons +1'] }],
    choices: [
      { text: '（待写·神）给整条狐祠街留下不受压的路', tag: '神', if: 'is.god && !flag.a1_god_shrine_open', once: true, effects: ['flag a1_god_shrine_open', 'world tide -2', 'rep spirits +1'] },
      // 不改 wards 与工期。小灵自己选避身处，回本场再定同行。
      { text: '（待写）先问被困的灵想去哪里', tag: '共约', if: "faction == 'accord'", once: true, effects: ['rep spirits +1'] },
      // 安置小灵换来的好感在入队时结算，a1_shelter_credited 防重，全程只给一次。
      { text: '（待写）请她同行，把她听见的也记下来', effects: ['flag met_baiwei', 'companion +baiwei', 'quest q_baiwei start', { if: 'flag.p_hunter_spirit_sheltered && !flag.a1_shelter_credited', then: ['approval baiwei +1', 'flag a1_shelter_credited'] }], goto: 'a1_05' },
      { text: '（待写）替她补好屋檐，约定回来告知', effects: ['gold -5', 'flag met_baiwei', 'rep commons +1'], goto: 'a1_05' },
    ],
  },

  a1_05: {
    id: 'a1_05',
    title: '链环里的半圆',
    loc: '蓝巾府高庙外库与侧廊', date: '1751年1月3日',
    text: ['（待写）一句话提要：蓝巾府的检修封条正被揭开，看庙人承认收了钱。门上并排双半圆，廊内多尾狐被链环束住。护庙主角可先给在队的白苇留一条避开链环的路，然后决定这座庙怎么结算。'],
    first: ['codex temple_lanjincun'],
    choices: [
      // 工程结算前可选，不更动结界、不扣工期。
      { text: '（待写）沿外墙给白苇留一条路', tag: '护庙', if: "faction == 'keep' && party.baiwei && !flag.temple_lanjincun_resolved", once: true, effects: ['approval baiwei +1'] },
      { text: '（待写）派匠班去补村仓，把检修口先封住', if: '!flag.temple_lanjincun_resolved',
        effects: ['world wards -1', 'flag temple_lanjincun_resolved', 'flag temple_lanjincun_damaged', 'var unhandled +1', 'rep commons +1'], goto: 'a1_06' },
      { text: '（待写）让行会接手封条和轮值', if: '!flag.temple_lanjincun_resolved && var.works_time >= 1',
        effects: ['var works_time -1', 'flag temple_lanjincun_resolved', 'flag temple_lanjincun_secured', 'var temples_saved +1'], goto: 'a1_06' },
      { text: '（待写）连同座脚的旧裂一起补牢', if: '!flag.temple_lanjincun_resolved && var.works_time >= 2',
        effects: ['var works_time -2', 'flag temple_lanjincun_resolved', 'flag temple_lanjincun_secured', 'flag temple_lanjincun_reinforced', 'var temples_saved +1', 'var reinforced +1', 'world wards +1'], goto: 'a1_06' },
      { text: '（待写）继续', if: 'flag.temple_lanjincun_resolved', goto: 'a1_06' },
    ],
  },

  a1_06: {
    id: 'a1_06',
    title: '漏孔里的残响',
    loc: '蓝巾府庙外旧排气房', date: '1751年1月5日',
    text: ['（待写）一句话提要：搬废料时一具半边身躯的损坏机关抬起石臂，吐出的灵气裹起一团小灵。按蓝巾府 damaged、secured、reinforced 写工人此前成果。猎灵出身可先认清抽气后的扑击。主角决定守住出口还是带工人后撤。'],
    choices: [
      // 无骰，开战前可选。不加 wards、不耗工期。只免本战 special 失败那一次 1d4 力场。
      { text: '（待写）认清抽气后的扑击，绕开漏孔反冲', tag: '猎灵', if: "origin == 'hunter' && !flag.a1_drained_spirit_read", once: true, effects: ['flag a1_drained_spirit_read'] },
      // 战斗：s1751_ward_echo×3、s1751_mistling×2（二级，§16.3）。special「封住漏气孔」arcana DC12，成功全敌晕眩1回合（applyAll stunned），失败自身1d4力场。
      // 写正文时按 flag.a1_drained_spirit_read 及其反条件给两份互斥的 combat（§18 第2462行）：敌人、DC、胜败出口完全相同。
      // 普通版 special 失败保留 selfDmg 1d4，识别版省略 selfDmg、失败文字写盖板挡住回流。special 只能用一次，不用 specials.if。
      { text: '（待写·战斗胜）守住工人撤走的出口', goto: 'a1_07' },
      { text: '（待写·战斗败）守住工人撤走的出口，被工人拖出排气房', effects: ['world folk -1'], goto: 'a1_07' },
      { text: '（待写）让工人丢下废料一同后撤', effects: ['world folk -1'], goto: 'a1_07' },
    ],
  },

  a1_07: {
    id: 'a1_07',
    title: '西边断来的力',
    loc: '天楼高庙外殿', date: '1751年1月9日',
    text: ['（待写）一句话提要：回天楼核对宝石深浅，都伽耶娑的纸样眼眸隔着结界递来预示，档案把巨港城、天楼、都伽耶娑列作相连的基石。主角决定怎样记下这段话。'],
    // 执行与进入：更新 ward_network 当前所知（条目已在 a1_01 解锁，写正文时用条件段落）。
    // 大纲另有「[施法者] 沿石龙脚下的余流核对方向」（仅 is.caster，spirits +1，goto a1_08），状态与出口和第二项相同，骨架未单建，写正文时补上。
    choices: [
      // 检定：history DC11。失败时沈砚在队纠正，否则值殿者指回原图。
      { text: '（待写·检定成功）把眼眸说的话与旧图对照', effects: ['rep tianlou +1'], goto: 'a1_08' },
      { text: '（待写·检定失败）把眼眸说的话与旧图对照，先后顺序记反', goto: 'a1_08' },
      { text: '（待写）只记下明确听到的三句话', effects: ['rep spirits +1'], goto: 'a1_08' },
    ],
  },

  a1_08: {
    id: 'a1_08',
    title: '托着圆的手',
    loc: '烟中高庙外渠', date: '1751年1月16日',
    text: ['（待写）一句话提要：烟中外渠塌口困住两名修水工，水已漫进低屋。先救人，再决定这座庙怎么结算。若 a1_god_shrine_open 且白苇在队，她感激城中通路仍安全。'],
    first: ['codex temple_yanzhong'],
    choices: [
      // 救人页。原文 hp-2，骨架不写 hp。
      { text: '（待写）系绳逐个拉上来', if: '!flag.a1_yanzhong_workers_safe', once: true, effects: ['flag a1_yanzhong_workers_safe'] },
      { text: '（待写·神）托起井里的人，让水回到外渠', tag: '神', if: 'is.god && !flag.a1_yanzhong_workers_safe && !flag.a1_god_water_rescued', once: true,
        effects: ['flag a1_yanzhong_workers_safe', 'flag a1_god_water_rescued', 'world folk +2'] },
      // 工程页：救人后显示。
      // 若神已退水，匠班修的是浸坏的梁柱与灶台，不把水再涨回来。
      { text: '（待写）派匠班抢修低处的屋子，庙内暂缓', if: 'flag.a1_yanzhong_workers_safe && !flag.temple_yanzhong_resolved',
        effects: ['world wards -1', 'flag temple_yanzhong_resolved', 'flag temple_yanzhong_damaged', 'var unhandled +1', 'world folk +1'], goto: 'a1_09' },
      { text: '（待写）疏通庙内水道，换掉烂木闸', if: 'flag.a1_yanzhong_workers_safe && !flag.temple_yanzhong_resolved && var.works_time >= 1',
        effects: ['var works_time -1', 'flag temple_yanzhong_resolved', 'flag temple_yanzhong_secured', 'var temples_saved +1'], goto: 'a1_09' },
      { text: '（待写）修水道，再固住受水侵的座脚', if: 'flag.a1_yanzhong_workers_safe && !flag.temple_yanzhong_resolved && var.works_time >= 2',
        effects: ['var works_time -2', 'flag temple_yanzhong_resolved', 'flag temple_yanzhong_secured', 'flag temple_yanzhong_reinforced', 'var temples_saved +1', 'var reinforced +1', 'world wards +1'], goto: 'a1_09' },
      { text: '（待写）继续', if: 'flag.temple_yanzhong_resolved', goto: 'a1_09' },
    ],
  },

  a1_09: {
    id: 'a1_09',
    title: '签押不等于知情',
    loc: '天楼停火联络处', date: '1751年1月21日',
    text: ['（待写）一句话提要：韩肃指出交接单上是领料官的印，不是元帅的命令，提出同行查军名。武勋出身按 p_wuhyun_stayed_for_wounded 分写伤员亲签的交接页或准时入库的回执，另读 p_wuhyun_comrade_saved 写实际获救的同袍，仅 p_wuhyun_god_healing 为真时写神迹治好的同袍已归队。'],
    // 武勋出身且准时押货时，按时交割获得军方正式确认，龙令声望+1，first 只结算一次。
    first: ['level 3', 'codex wuhyun', 'codex dragon_command', { if: "origin == 'wuhyun' && !flag.p_wuhyun_stayed_for_wounded", then: ['rep dragon +1'] }],
    choices: [
      // 留下照护换来的好感在入队时结算，a1_stayed_credited 防重，全程只给一次。
      { text: '（待写）请他带着军册一起查', effects: ['flag met_hansu', 'companion +hansu', 'quest q_hansu start', { if: 'flag.p_wuhyun_stayed_for_wounded && !flag.a1_stayed_credited', then: ['approval hansu +1', 'flag a1_stayed_credited'] }], goto: 'a1_10' },
      { text: '（待写）请他留守，替伤员核对名单', effects: ['flag met_hansu', 'rep dragon +1'], goto: 'a1_10' },
    ],
  },

  a1_10: {
    id: 'a1_10',
    title: '未装货的车',
    loc: '天楼城外货栈', date: '1751年1月23日',
    text: ['（待写）一句话提要：货栈里一辆空车，四名持撬棍的雇工堵门要货牌。韩肃在队先指出他们不是龙令军。主角守牌还是交出抄号退走。货牌只是查验记录，不给物品，不设 raider_route_known。'],
    choices: [
      // 战斗：s1751_drill_hireling×4（三级，§16.3）。special「推翻空货架」athletics DC12，成功全敌2d6钝击，失败自己受1d4钝击。
      { text: '（待写·战斗胜）守住货牌，让掌柜看清发生的事', goto: 'a1_11' },
      // 战败：先扣15钱，钱不够则 hp-3（骨架不写 hp）。
      { text: '（待写·战斗败）守住货牌，没能守住，掌柜另写编号', effects: [{ if: 'gold >= 15', then: ['gold -15'] }], goto: 'a1_11' },
      // 原文 hp-3，骨架不写 hp。
      { text: '（待写）从外窗交出货牌的抄号，退回街上', goto: 'a1_11' },
    ],
  },

  a1_11: {
    id: 'a1_11',
    title: '书里的取物法',
    loc: '天楼旧书摊与公证所', date: '1751年2月1日',
    text: ['（待写）一句话提要：货牌编号指向卖探庙器具的店，架上有琼森的书。公证所只肯凭具体采购号查单据。主角决定怎样拿到罗邑的线索。'],
    // 本场不推进任务，q_temples 此时没有可推的阶段（二-19）。
    choices: [
      { text: '（待写）交采购号，申请核对成套器具', effects: ['gold -5', 'rep tianlou +1'], goto: 'a1_12' },
      { text: '（待写）让书商说明夹页是谁的要求', effects: ['rep cannorians -1'], goto: 'a1_12' },
      { text: '（待写）请同业按接头规格找装订单', tag: '侏儒', if: 'is.gnome', effects: ['rep cannorians +1'], goto: 'a1_12' },
    ],
  },

  a1_12: {
    id: 'a1_12',
    title: '瓷砖前的钻架',
    loc: '罗邑高庙侧院', date: '1751年2月8日',
    text: ['（待写）一句话提要：狗头人看庙者扣下试装钻架，接口裂纹已现，断轴留在凳下交给主角。修庙前可辨读余流，然后决定这座庙怎么结算。'],
    first: ['codex temple_luoyip', 'codex korashi_drill'],
    choices: [
      // 检定：arcana DC12，party:true。修庙前可选，仅一次。失败原文 hp-2，骨架不写 hp。
      { text: '（待写·检定成功）辨读钻架留下的灵气', if: '!flag.a1_luoyip_residue_read && !flag.temple_luoyip_resolved', once: true, effects: ['flag a1_luoyip_residue_read', 'rep cannorians +1'] },
      { text: '（待写·检定失败）辨读钻架留下的灵气，被余流刺伤', if: '!flag.a1_luoyip_residue_read && !flag.temple_luoyip_resolved', once: true, effects: ['flag a1_luoyip_residue_read'] },
      // 供查验的断轴仍由主角带走。
      { text: '（待写）把封存钻架交商馆拆作民用，暂停补庙', if: '!flag.temple_luoyip_resolved',
        effects: ['world wards -1', 'flag temple_luoyip_resolved', 'flag temple_luoyip_damaged', 'var unhandled +1', 'rep cannorians +1'], goto: 'a1_13' },
      { text: '（待写）请本地工匠补好被试钻的接口', if: '!flag.temple_luoyip_resolved && var.works_time >= 1',
        effects: ['var works_time -1', 'flag temple_luoyip_resolved', 'flag temple_luoyip_secured', 'var temples_saved +1'], goto: 'a1_13' },
      { text: '（待写）连同松动的邻段一道加固', if: '!flag.temple_luoyip_resolved && var.works_time >= 2',
        effects: ['var works_time -2', 'flag temple_luoyip_resolved', 'flag temple_luoyip_secured', 'flag temple_luoyip_reinforced', 'var temples_saved +1', 'var reinforced +1', 'world wards +1'], goto: 'a1_13' },
      { text: '（待写）继续', if: 'flag.temple_luoyip_resolved', goto: 'a1_13' },
    ],
  },

  a1_13: {
    id: 'a1_13',
    title: '谁付的第一笔钱',
    loc: '天楼陶氏仓房', date: '1751年2月19日',
    text: ['（待写）一句话提要：陶景昀隔门辩称只付过订货钱，按运输步骤追问才承认用过自家仓单、交货时间由中间人另定。a1_tao_intermediary 不等于 debt_buyer_known。'],
    first: ['quest q_conspiracy start'],
    choices: [
      // 检定：insight DC12。
      { text: '（待写·检定成功）依付款顺序问到他不能替人作答处', effects: ['flag a1_tao_intermediary', 'rep tianlou +1'], goto: 'a1_14' },
      { text: '（待写·检定失败）依付款顺序问，他关了门', effects: ['flag a1_tao_intermediary', 'rep cannorians -1'], goto: 'a1_14' },
      { text: '（待写）把自己的名字留给账房，要求正式复核', effects: ['gold -8', 'flag a1_tao_intermediary'], goto: 'a1_14' },
    ],
  },

  a1_14: {
    id: 'a1_14',
    title: '认得断轴的人',
    loc: '天楼水泵修理棚', date: '1751年3月3日',
    text: ['（待写）一句话提要：贝兰认出罗邑断轴是薄壁试钻用的，承认替戈莫承包队下过高庙。主角决定请他同行还是留作证人。不设 old_tunnel_known，不给 tunnel_sketch。'],
    first: ['codex international_gommo', 'codex korashi_drill'],
    choices: [
      { text: '（待写）请他同行，先让人守住可疑的出口', effects: ['flag met_belan', 'companion +belan', 'quest q_belan start'], goto: 'a1_15' },
      { text: '（待写）请他留下署名，核实以前做过的事', effects: ['flag met_belan', 'rep tianlou +1'], goto: 'a1_15' },
    ],
  },

  a1_15: {
    id: 'a1_15',
    title: '卖方怎样写用途',
    loc: '戈莫驻天楼办事处', date: '1751年3月15日',
    text: ['（待写）一句话提要：欧德里区分普通抽水器械与寇拉希钻，承认陶景昀付过设备款。另册寇拉希用量与序章缺额互证。读 a1_tao_intermediary 追问付款与改期。'],
    // korashi、devouring_path 已在三个序章庙祝登场时解锁（§15.2），本场不再解锁。
    choices: [
      { text: '（待写）只要求封存涉案钻具的维修记录', effects: ['rep cannorians +1'], goto: 'a1_16' },
      { text: '（待写）把额外用料当众记入投诉', effects: ['rep tianlou +1', 'rep cannorians -1'], goto: 'a1_16' },
      { text: '（待写）请她逐项答复军中短缺记录', tag: '武勋出身', if: "origin == 'wuhyun'", effects: ['rep dragon +1'], goto: 'a1_16' },
    ],
  },

  a1_16: {
    id: 'a1_16',
    title: '谁在担架后面签名',
    loc: '天楼城外停火桥', date: '1751年4月3日',
    text: ['（待写）一句话提要：龙令一营和天楼城防在停火桥两端对峙，担架队和村车堵在桥心，桥木受重发裂。凡人主角先把最危险的担架移到实处，再谈交人、查货和换岗。神可叫两边当场收兵。之后定交接规则：伤俘验名、货物双签、巡查互留副本。'],
    choices: [
      // 神迹替换旧的民生+2，只给和议+2，不改 wards 与工期。回本场再选交接规则。
      { text: '（待写·神）走到桥头，叫两边收兵', tag: '神', if: 'is.god && !flag.a1_god_bridge_rescued', once: true, effects: ['world truce +2', 'flag a1_god_bridge_rescued'] },
      { text: '（待写）让两方按同一张表交人查货', if: "!flag.a1_patrol_protocol && faction != 'steel'", effects: ['flag a1_patrol_protocol', 'world truce +1'], goto: 'a1_17' },
      { text: '（待写）把条款写成当班军令', tag: '铁律', if: "!flag.a1_patrol_protocol && faction == 'steel'", effects: ['flag a1_patrol_protocol', 'world truce +1', 'rep dragon +1'], goto: 'a1_17' },
      { text: '（待写）先把伤员送到医士手里，文书以后再议', if: '!flag.a1_patrol_protocol', effects: ['rep commons +1'], goto: 'a1_17' },
      { text: '（待写）继续', if: 'flag.a1_patrol_protocol', goto: 'a1_17' },
    ],
  },

  a1_17: {
    id: 'a1_17',
    title: '龙像下面的回答',
    loc: '天楼高庙外殿', date: '1751年4月10日夜',
    text: ['（待写）一句话提要：石龙脚下搏动更重，水盆起逆纹，烟河的大灵隔着结界问是谁准人在它身上接管子。主角答应把它的话带到和谈桌上（守庙人先按夜规请值夜者出殿）、先读旧碑，或退到殿外。'],
    first: ['codex yanhe'],
    choices: [
      // 回话的代价（裁定 7）：设 yanhe_heard，诸灵声望 +1，天楼声望 -1。a2_16 的补做是同一个代价。
      // 非守庙出身显示，守庙人由下一项替换。
      { text: '（待写）答应把它的话带到和谈桌上', if: "origin != 'keeper'", effects: ['flag yanhe_heard', 'rep spirits +1', 'rep tianlou -1'], goto: 'a1_18' },
      // 无骰。替换普通回话，代价完全相同，不重复领收益。
      { text: '（待写）按夜规请值夜者出殿，再替烟河传话', tag: '守庙人', if: "origin == 'keeper'", effects: ['flag yanhe_heard', 'rep spirits +1', 'rep tianlou -1'], goto: 'a1_18' },
      // 检定：history DC12。旧碑仅一次。失败原文 hp-2，骨架不写 hp。
      { text: '（待写·检定成功）先读清旧碑，再决定如何回话', if: '!flag.a1_yanhe_inscription_read', once: true, effects: ['flag a1_yanhe_inscription_read', 'rep tianlou +1'] },
      { text: '（待写·检定失败）先读清旧碑，触碑被震', if: '!flag.a1_yanhe_inscription_read', once: true, effects: ['flag a1_yanhe_inscription_read'] },
      // 不回话不改声望，a2_16 可补做，代价相同。
      { text: '（待写）承认自己还不敢答，退到殿门外', goto: 'a1_18' },
    ],
  },

  a1_18: {
    id: 'a1_18',
    title: '路边留下的残轴',
    loc: '通往鳝鱼田的旧检修站', date: '1751年4月14日',
    text: ['（待写）一句话提要：废检修站里四具残缺机关一起转动，挡住追查者，运料车已进龙令辖区。主角拆停残件，或拉警铃带行人走侧栅。没有第四庙腐化效果。'],
    choices: [
      // 战斗：s1751_chamber_guard×3、s1751_ward_echo×1（三级，§16.3，关键战斗）。special「扳住残轴」investigation DC13，成功 end:win，失败自身1d6钝击。
      { text: '（待写·战斗胜）拆停残件，保住路上的行人', goto: 'a1_19' },
      // 战败原文 hp-4，骨架不写 hp。
      { text: '（待写·战斗败）拆停残件不成，村人开侧栅带主角出去', goto: 'a1_19' },
      // 原文 hp-2，骨架不写 hp。
      { text: '（待写）拉下站外警铃，带行人走侧栅', effects: ['rep tianlou -1'], goto: 'a1_19' },
    ],
  },

  a1_19: {
    id: 'a1_19',
    title: '出发前还缺谁',
    loc: '天楼行会公厅', date: '1751年4月17日',
    text: ['（待写）一句话提要：行会准备去鳝鱼田的见证人。按 a1_god_water_rescued、a1_god_bridge_rescued、a1_god_shrine_open 回读神迹成果。主角补邀同伴、给见证人抄录费，然后出发。不是第二次休整店。'],
    choices: [
      // 补邀：按 flag.met_* && !party.* && !flag.*_left 列名，逐个入队。沈砚、白苇、韩肃照 a1_02、a1_04、a1_09 附好感结算，各只给一次。
      { text: '（待写）补邀已经答应可以再找的人：沈砚', if: 'flag.met_shenyan && !party.shenyan && !flag.shenyan_left', once: true, effects: ['companion +shenyan', 'quest q_shenyan start', { if: 'flag.a1_archive_found && !flag.a1_archive_credited', then: ['approval shenyan +1', 'flag a1_archive_credited'] }] },
      { text: '（待写）补邀已经答应可以再找的人：白苇', if: 'flag.met_baiwei && !party.baiwei && !flag.baiwei_left', once: true, effects: ['companion +baiwei', 'quest q_baiwei start', { if: 'flag.p_hunter_spirit_sheltered && !flag.a1_shelter_credited', then: ['approval baiwei +1', 'flag a1_shelter_credited'] }] },
      { text: '（待写）补邀已经答应可以再找的人：韩肃', if: 'flag.met_hansu && !party.hansu && !flag.hansu_left', once: true, effects: ['companion +hansu', 'quest q_hansu start', { if: 'flag.p_wuhyun_stayed_for_wounded && !flag.a1_stayed_credited', then: ['approval hansu +1', 'flag a1_stayed_credited'] }] },
      { text: '（待写）补邀已经答应可以再找的人：贝兰', if: 'flag.met_belan && !party.belan && !flag.belan_left', once: true, effects: ['companion +belan', 'quest q_belan start'] },
      { text: '（待写）给留下核查的人一笔抄录费', if: '!flag.a1_witnesses_supplied', once: true, effects: ['gold -6', 'flag a1_witnesses_supplied', 'rep tianlou +1'] },
      { text: '（待写）按约定的人数出发', goto: 'a1_20' },
    ],
  },

  a1_20: {
    id: 'a1_20',
    title: '第四颗还亮着',
    loc: '天楼高庙龙像前', date: '1751年4月18日清晨',
    text: ['（待写）一句话提要：出城前再看九槽，鳝鱼田的宝石有裂纹、会闪，尚未熄灭。普通主角受军方封门所限，赶去外哨。神可以独自去鳝鱼田，赶在试钻以前了结这场祸事。非神由 gd_01 退回时，第四庙仍未灭，普通出口保留。'],
    first: ['codex temple_shanyutian'],
    choices: [
      { text: '（待写）带见证人按军哨的路赶过去', effects: ['rep tianlou +1'], goto: 'a1_21' },
      { text: '（待写）先通知沿途村人备好空屋和水', effects: ['rep commons +1'], goto: 'a1_21' },
      // 神线入口（§13.1、裁定 1）：只设一个时期标记和一个来源标记，清同组其余标记，不动局势，不设 once，不写 reqText。
      // 灵潮 -2 只在 gd_01 出手时结算一次。fourth_temple_corrupted 此时仍为假，入口不改写它。
      { text: '（待写·神）独自去鳝鱼田，赶在试钻以前了结这场祸事', tag: '神', if: 'is.god',
        effects: ['flag gd_early', 'flag gd_from_a1', 'unflag gd_mid', 'unflag gd_late', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f'],
        goto: 'gd_01' },
    ],
  },

  a1_21: {
    id: 'a1_21',
    title: '隔着军士的人',
    loc: '鳝鱼田高庙外哨', date: '1751年4月18日傍晚',
    text: ['（待写）一句话提要：蓝雾漫过鳝鱼田，正门外只剩被丢下的冷却水车，重车辙转向河岸，田沟里露出带红痕的锁节。试钻的人早已从河岸侧洞撤走，主角没看见钻机，也没拿到口供。希纳加从正门出来说庙里“出了事故”，龙令军士凭他的任命横矛拦住主角。第四颗宝石熄灭，半个县的稻子枯死。主角写指控救人，还是当面去抓他，两项都不让他当众认罪。读 a1_patrol_protocol 写军官收下正式指控，读 a1_god_bridge_rescued 写军官承认两军已收兵。'],
    first: ['flag fourth_temple_corrupted', 'flag gem_shanyutian_out', 'world wards -1', 'world tide +1', 'world folk -1'],
    choices: [
      { text: '（待写）把指控写给值哨军官，先救田边的人', effects: ['rep commons +1'], goto: 'a1_22' },
      { text: '（待写）推开护卫，当面抓住他的手', effects: ['world truce -2', 'rep dragon -1'], goto: 'a1_22' },
    ],
  },

  a1_22: {
    id: 'a1_22',
    title: '带走哪一条线',
    loc: '鳝鱼田外田埂与宿站', date: '1751年4月18日夜',
    text: ['（待写）一句话提要：田沟里有一截嵌黑晶的锁节，河岸宿站有给钻队送水的车夫正赶最后一班车。见证人只能陪主角走一边，封签护送物证还是跟上车夫详问。公共叙述里只说有人知道领班姓名，不提前报名字。贝兰在队由贝兰、否则沈砚、都不在则主角想到：下一处被试的目标是天楼高庙的庙心室，但不知他们何时动手。然后随使团往圣岛。'],
    // q_temples 推进到3见 §15.1（§11.4 本场只写 q_main、q_conspiracy）。
    first: ['level 4', 'quest q_main stage 3', 'quest q_conspiracy stage 2', 'quest q_temples stage 3'],
    choices: [
      // 检定：perception DC12。班次仅一次。失败原文 hp-2，骨架不写 hp。
      { text: '（待写·检定成功）先看清运具驶离的班次', if: '!flag.a1_departure_checked', once: true, effects: ['flag a1_departure_checked', 'rep tianlou +1'] },
      { text: '（待写·检定失败）先看清运具驶离的班次，没看清', if: '!flag.a1_departure_checked', once: true, effects: ['flag a1_departure_checked'] },
      // 锁节与军需缺额的黑石规格相同，下一步去天楼查货款。此支不提领班姓名。
      { text: '（待写）收好断锁，请见证人封签', effects: ['flag chain_lead', 'item +blood_chain_piece', 'unflag raider_name_lead'], goto: 'a2_01' },
      // 车夫这时才说出马蒂斯·维尔，交代他在天楼接过陶家的订金。
      { text: '（待写）追问领班姓名，请车夫当面作证', effects: ['flag raider_name_lead', 'item +raider_name_note', 'unflag chain_lead'], goto: 'a2_01' },
    ],
  },
};
