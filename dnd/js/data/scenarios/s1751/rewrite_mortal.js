// 这是骨架。带“（待写”的文字都要换成正文，检定和战斗的占位要换成真正的 check 和 combat。
// 骨架和大纲不一致的地方以大纲为准，并写进交付说明。
// s1751《庙心》/ rewrite_mortal.js：凡人改写线，rw_01 到 rw_end 共十场，唯一入口 a2_18，5 级进，rw_end 保证 6 级。大纲 BIBLE.md §12。
//
// 全线零战斗、不回正史，检定只改代价。下面检定的失败代价（hp 减几）只写在注释里，正文作者换成 check 时放进 fail 的 effects。
// 本文件自设自读的标记都在 §14.4“凡人改写线”一表里登记过，没有另造标记。

export const SCENES = {
  // ---- §12.4 rw_01：不等命令
  rw_01: {
    id: 'rw_01',
    title: '不等命令',
    chapter: '改写线 · 不等命令',
    loc: '天楼高庙外街', date: '1751年6月',
    text: ['（待写）一句话提要：钻头碰石的声音从廊道传来，官员还在递没有落款的请示。主角把凭据交给守门人，决定不等命令下庙。开门段按实际持有的凭据写，不按出身写：持 guild_key 的值夜人认出行会钥匙开便门，有 old_tunnel_known 且贝兰在队的由贝兰领人走旧钻道，持 chamberlain_writ 的当众读陆承礼手令。多项具备时任选一段。rw_divine_dispatch 写守卫已到位、侧廊已开。在队的韩肃、沈砚各说一句。'],
    choices: [
      { text: '（待写）把留守的人分成两队，先下廊道', effects: ['flag rw_committed'], goto: 'rw_02' },
      // 大纲只写“同样去 rw_02，天楼声望加 1”，没说设不设 rw_committed。两个按钮都是决定下庙，这里也设上
      { text: '（待写）先把责任写在门簿上再走', effects: ['flag rw_committed', 'rep tianlou +1'], goto: 'rw_02' },
    ],
  },

  // ---- §12.4 rw_02：两头都有人
  rw_02: {
    id: 'rw_02',
    title: '两头都有人',
    loc: '高庙侧廊与地面街口',
    text: ['（待写）一句话提要：主角让两队确认各守哪里。按 guild_key、chamberlain_writ、old_tunnel_known && party.belan 写谁守哪个口，按 wards、yanhe_heard、truce 写地面怎么压住小灵，secured／reinforced 的庙兑现看守与构件，受损庙没有派人。debt_buyer_known、raider_route_known、noriko_writ 或 is.hobgoblin 各加一段。', '（待写）a2_17 的安排在这里兑现：street_prepared 的帮手已在街面疏散，evidence_prepared 的旧工井口守人第一个报出钻队动静，spare_chain_seized 的工匠拿扣下的接头认出今晚该从哪一节断。'],
    choices: [
      { text: '（待写）把所有撤退口交代清楚，自己去庙心室', effects: ['flag rw_deployed'], goto: 'rw_03' },
    ],
  },

  // ---- §12.4 rw_03：钻头后面的人
  rw_03: {
    id: 'rw_03',
    title: '钻头后面的人',
    loc: '天楼庙心室侧壁',
    text: ['（待写）一句话提要：钻机穿过最后一层结界，用了 27 分钟。马蒂斯的人已经用撬杆把庙心从座上撬松，只差吊出庙心室。希纳加越过吊心的人把血锁套上庙心，陶景昀这才明白买主另有图谋。希纳加请主角让开。主角要把盗庙团挡在室内，庙心始终没有出室。'],
    choices: [
      // 检定：athletics DC14。成功连吊具一起缴获，失败 hp -2，守口者仍补上缺口。侏儒辨认钻轴、狗头人听接缝振动，检定 +1
      { text: '（待写）掀开吊带，把搬运的人逼回石壁', effects: ['flag rw_raiders_contained'], goto: 'rw_04' },
      // 检定：insight DC13，party: true。成功马蒂斯主动交出控制柄，失败他先逃到钻道口，见退路已被 rw_02 的人封住才放下工具。侏儒、狗头人检定 +1
      { text: '（待写）叫马蒂斯看清希纳加要灭口的人', effects: ['flag rw_raiders_contained'], goto: 'rw_04' },
    ],
  },

  // ---- §12.4 rw_04：把锁斩开
  rw_04: {
    id: 'rw_04',
    title: '把锁斩开',
    loc: '天楼庙心室',
    text: ['（待写）一句话提要：希纳加把血锁往掌心收，烟河的回声令匠工跪倒。主角沿引气接头逼近他。四种办法都赢，最后都是主角上前斩断剩下的血锁，把希纳加按在地上，缴获账册和封签的手持钻机。不升级。'],
    choices: [
      // 检定：athletics DC16，is.martial 修正 +2。成功避开抽气，失败 hp -3，主角仍借他收链的时机斩断接头
      { text: '（待写）踏进锁圈，斩断连着庙心的血锁', effects: ['flag rw_genchu_subdued', 'item +genchu_ledger', 'item +sealed_drill', 'quest q_conspiracy done'], goto: 'rw_05' },
      // 检定：investigation DC14，party: true，party.belan 修正 +2。成功连底架一起保住，失败 hp -2、一根撑杆折断，钻机主体完好（二-14），主角仍亲手扳杆破锁
      { text: '（待写）扳转钻机，用残轴撑开血锁', effects: ['flag rw_genchu_subdued', 'item +genchu_ledger', 'item +sealed_drill', 'quest q_conspiracy done'], goto: 'rw_05' },
      // 检定：persuasion DC14，flag.yanhe_heard 修正 +2。成功烟河立刻压低头听，失败 hp -2，仍指认希纳加，烟河震松锁圈
      { text: '（待写）让烟河看清锁链另一端是谁', effects: ['flag rw_genchu_subdued', 'item +genchu_ledger', 'item +sealed_drill', 'quest q_conspiracy done'], goto: 'rw_05' },
      // 大纲写 req: flag.noriko_writ || is.hobgoblin，reqText“带来诺里科管束鬼居的手令，或以命令秩序公民的身份当面下令。”无骰
      { text: '（待写）读出诺里科的手令，命希纳加松手', if: 'flag.noriko_writ || is.hobgoblin', effects: ['flag rw_genchu_subdued', 'item +genchu_ledger', 'item +sealed_drill', 'quest q_conspiracy done'], goto: 'rw_05' },
    ],
  },

  // ---- §12.4 rw_05：捧心的人
  rw_05: {
    id: 'rw_05',
    title: '捧心的人',
    loc: '天楼庙心室，石座前',
    // 解锁烟河图鉴，此前在 a1_17、a2_16 没有解锁过的在这里补上（二-14）。
    first: ['codex yanhe'],
    text: ['（待写）一句话提要：吊带被切断，庙心滑下，主角接住它。烟河探身入室，叫主角跪下。主角不跪，按阵营说完自己的办法（keep 拿心逼它认，accord 同它立春汛之约，steel 回座后熔血锁打门闩），亲手把庙心按回座上。'],
    choices: [
      // 按 faction 展开三段（§12.3 上表）。不掷骰，不锁职业。先写完动作再设 rw_won
      { text: '（待写）捧稳庙心，站着把话说完', effects: ['flag rw_won', 'flag heart_reseated', 'world tide -3', 'quest q_main stage 8'], goto: 'rw_06' },
    ],
  },

  // ---- §12.4 rw_06：它给的名分
  rw_06: {
    id: 'rw_06',
    title: '它给的名分',
    loc: '高庙门前',
    text: ['（待写）一句话提要：烟河从门里对地面说，它认这个人，衣钵交给他。守卫和搬运工都听见了。烟河让主角再挑一件事，三项只能选一项。出发前核对账册、供词、封签钻机与押车的希纳加。陶景昀和马蒂斯作为证人同车去圣岛，由守卫看着。'],
    first: ['item +yanhe_token'],
    choices: [
      { text: '（待写）让狐祠守夜人走过高庙也不再头痛', effects: ['flag rw_favor_baiwei'], goto: 'rw_07' },
      { text: '（待写）护住东堤柳埠与青浦南禾村的灌渠', effects: ['flag rw_favor_fields'], goto: 'rw_07' },
      { text: '（待写）准巡河队向沿岸小灵问路', effects: ['flag rw_favor_hunters'], goto: 'rw_07' },
    ],
  },

  // ---- §12.4 rw_07：今天签
  rw_07: {
    id: 'rw_07',
    title: '今天签',
    loc: '圣岛议事厅与城外营地',
    text: ['（待写）一句话提要：主角押着希纳加和证物车中午进圣岛，陶景昀和马蒂斯作为证人坐在证物车上。主角读出六条原文。诺里科、陆承礼、林白蘅三方各拦一条，主角逐一赢下，日落前三方签约。'],
    choices: [
      // 三次阻拦都不掷骰，处理完留在本场
      { text: '（待写）翻开账册，回答诺里科的人选与名分', once: true, effects: ['flag rw_noriko_signed'] },
      // 读 gommo_stock_recorded 展示仓内 6 台存货。没有这条记录的，欧德里被当场要求开库，6 台存货在封库时当众点清，同样与售出的 3 台分开
      { text: '（待写）摆出钻机，让陶景昀当众说清买卖', once: true, effects: ['flag rw_drill_banned'] },
      // 读 liho_cache_seen（a2_11）、liho_ambush_known（a2_15），两个标记在必经场景必得
      { text: '（待写）请两军一起出门，点出藏着的伏兵', once: true, effects: ['flag rw_liho_withdrawn'] },
      // 始终可点。三项都处理过时按钮改为「核对六条，收好三方签名的和约」，只换字。
      // 先按三项未处理状态记 rw_finish_*，再补设三项结果并签约，结果文字按 rw_finish_* 展开未演完的对峙
      { text: '（待写）把余下的条件逐条谈完，当众签约', effects: [
        { if: '!flag.rw_noriko_signed', then: ['flag rw_finish_noriko'] },
        { if: '!flag.rw_drill_banned', then: ['flag rw_finish_drill'] },
        { if: '!flag.rw_liho_withdrawn', then: ['flag rw_finish_liho'] },
        'flag rw_noriko_signed', 'flag rw_drill_banned', 'flag rw_liho_withdrawn',
        'flag rw_treaty_signed', 'world truce +2',
        // §4.7、裁定 2：签约以后和议不到 8 的补到 8
        { if: 'world.truce < 8', then: ['world truce =8'] },
        'item -sealed_drill', 'flag drill_seized', 'item -genchu_ledger',
        { if: 'item.blood_chain_piece', then: ['item -blood_chain_piece'] },
      ], goto: 'rw_08' },
    ],
  },

  // ---- §12.4 rw_08：回城的人
  rw_08: {
    id: 'rw_08',
    title: '回城的人',
    loc: '天楼港城与高庙院内', date: '1751年6月',
    text: ['（待写）一句话提要：主角带和约回城，铺子开门，鳝鱼田农户来问补种。查封回执和查庙令放在同一张桌上，希纳加押往中央。在队同伴各有一件事可以当场办成。'],
    first: ['item +pact_copy', { if: 'item.guild_key', then: ['item -guild_key', 'flag guild_key_returned'] }],
    choices: [
      { text: '（待写）沈砚：把核实的维护方法交给两方共同指定的匠班', if: 'party.shenyan && !flag.shenyan_left', once: true, effects: ['flag shenyan_records_open', 'flag shenyan_task_done', 'quest q_shenyan done'] },
      // 文字按有无 rw_favor_baiwei 写她的身体状况
      { text: '（待写）白苇：当众确认她以自己的名字守祠', if: 'party.baiwei && !flag.baiwei_left', once: true, effects: ['flag baiwei_kept_self', 'flag baiwei_task_done', 'quest q_baiwei done'] },
      { text: '（待写）韩肃：按名册把双方在押伤俘交到军医手里', if: 'party.hansu && !flag.hansu_left', once: true, effects: ['flag hansu_prisoners_returned', 'flag hansu_task_done', 'quest q_hansu done'] },
      { text: '（待写）贝兰：先留证，再登记拆解库存，改做水泵', if: 'party.belan && !flag.belan_left', once: true, effects: ['flag belan_task_done', 'quest q_belan done'] },
      { text: '（待写）安排查庙，去巡第一座庙', effects: ['quest q_main done'], goto: 'rw_09' },
    ],
  },

  // ---- §12.4 rw_09：每年都要来
  rw_09: {
    id: 'rw_09',
    title: '每年都要来',
    loc: '九庙与烟河沿岸', date: '1752年至1781年',
    text: ['（待写）一句话提要：1752 年春，主角按名单清理九庙，血锁解开，九颗宝石重新亮起。按阵营写巡庙、开门或验锁，再用 1761、1771、1781 三段写人老去、制度仍在，读唯一的 rw_favor 写一件反复兑现的小事。'],
    first: [
      'unflag gem_damaogong_out', 'unflag gem_jiantsiang_out', 'unflag gem_jianxusi_out',
      'unflag gem_shanyutian_out', 'unflag gem_lanjincun_out', 'unflag gem_yanzhong_out',
      'unflag gem_luoyip_out', 'unflag gem_zyugok_out', 'unflag gem_lamwun_out',
      // §4.7、裁定 2：九槽全亮，结界设为 9
      'world wards =9',
    ],
    choices: [
      // 阵营按钮分别显示，条件互斥且至少一项必有，都去 rw_end，没有检定。护庙“再巡一遍”另 +1 结界（§4.7）
      { text: '（待写）带下一班人再巡一遍', if: "faction == 'keep'", effects: ['world wards +1'], goto: 'rw_end' },
      { text: '（待写）开门，陪它沿河走完', if: "faction == 'accord'", goto: 'rw_end' },
      { text: '（待写）验过锁，写下两方交接的名字', if: "faction != 'keep' && faction != 'accord'", goto: 'rw_end' },
    ],
  },

  // ---- §12.4 rw_end：庙心（§10.3 五段）
  rw_end: {
    id: 'rw_end',
    title: '庙心',
    loc: '烟河两岸', date: '1751年至1783年',
    text: ['（待写）一句话提要：开门见山说灵乱没有发生。1751 年主角捧心、拒跪、回座，次日六条和约签定。按阵营兑现巡庙、开门或验锁，兑现唯一的 rw_favor 和实际完成的同伴任务。第四庙枯田补种恢复，1759 年两岸照常收稻，到 1783 年孩子只在庙里见过那截血锁。'],
    // codex rending 与 flood_1759 在 rw_end 解锁（§15.2、二-14），灵乱条目只写本局灵乱没有发生，大水条目只写大水被避免
    first: ['level 6', 'codex rending', 'codex flood_1759'],
    ending: 'heart',
  },
};
