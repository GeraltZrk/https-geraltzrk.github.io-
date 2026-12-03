// 这是骨架。带“（待写”的文字都要换成正文，检定和战斗的占位要换成真正的 check 和 combat。
// 骨架和大纲不一致的地方以大纲为准，并写进交付说明。
// 本文件：BIBLE.md §11.5 第二幕《圣岛》a2_01—a2_22。

// 凡人改写线的三道门槛（§12.2、a2_18）：地面、线索、通路。GATES 是三项都齐，去掉了完整条件开头的 is.god。
const GROUND = '(world.wards >= 6 || flag.yanhe_heard || world.truce >= 7)';
const CLUE = '(flag.debt_buyer_known || flag.raider_route_known)';
const PASSAGE = '(flag.guild_key || flag.chamberlain_writ || (flag.old_tunnel_known && party.belan))';
const GATES = `${GROUND} && ${CLUE} && ${PASSAGE}`;

// 已认识、未永久离队、现在不在队的同伴可以重邀。入队即开始个人任务（quest start 不会重置已有阶段）。
// 沈砚、白苇、韩肃补邀时照 a1_02、a1_04、a1_09 结算序章或第一幕换来的好感，*_credited 防重，全程各只给一次。
const REINVITE = [
  { text: '（待写）请沈砚回到队里', if: 'flag.met_shenyan && !party.shenyan && !flag.shenyan_left', once: true, effects: ['companion +shenyan', 'quest q_shenyan start', { if: 'flag.a1_archive_found && !flag.a1_archive_credited', then: ['approval shenyan +1', 'flag a1_archive_credited'] }] },
  { text: '（待写）请白苇回到队里', if: 'flag.met_baiwei && !party.baiwei && !flag.baiwei_left', once: true, effects: ['companion +baiwei', 'quest q_baiwei start', { if: 'flag.p_hunter_spirit_sheltered && !flag.a1_shelter_credited', then: ['approval baiwei +1', 'flag a1_shelter_credited'] }] },
  { text: '（待写）请韩肃回到队里', if: 'flag.met_hansu && !party.hansu && !flag.hansu_left', once: true, effects: ['companion +hansu', 'quest q_hansu start', { if: 'flag.p_wuhyun_stayed_for_wounded && !flag.a1_stayed_credited', then: ['approval hansu +1', 'flag a1_stayed_credited'] }] },
  { text: '（待写）请贝兰回到队里', if: 'flag.met_belan && !party.belan && !flag.belan_left', once: true, effects: ['companion +belan', 'quest q_belan start'] },
];

export const SCENES = {
  a2_01: {
    id: 'a2_01',
    title: '两城之间',
    chapter: '第二幕 · 圣岛',
    loc: '天楼行会客舍', date: '1751年5月',
    text: ['（待写）一句话提要：鳝鱼田的干稻秆和第一幕带回的证物摆在一处。主角与同行者已经判断这次准备针对天楼高庙的庙心，仍不知道动手日期。陆承礼的人请主角随团去圣岛，劝他别当众提鬼居。玩家先说要查债、查运输还是查庙（三项只是分工，不选掉必经场景），再决定替陶家暂时保密还是通知受害乡民来旁听。离开前列一行白话准备清单：稳住地面、认准领货与搬运的人、取得自己开门的办法，还不写成已知今晚盗庙。'],
    // 本场只解锁 shengdao（§15.2）。诺里科在 a2_07 解锁，冷狐狸和隐泉已在 a1_04 解锁。
    // 商店（行会药柜）：stock 仅 healing_potion、antidote、longsword、leather，原价。证物不能卖。骨架不写 shop。
    first: ['codex shengdao'],
    choices: [
      { text: '（待写）替陶家暂时保密，先随团去查', effects: ['rep tianlou +1'], goto: 'a2_02' },
      { text: '（待写）通知受害的乡民来旁听', effects: ['rep commons +1'], goto: 'a2_02' },
      // 效果：rest long（骨架不写 rest）
      { text: '（待写）在客舍睡一整夜', once: true },
      // 效果：rest short（骨架不写 rest）
      { text: '（待写）歇一会儿再出门', once: true },
      ...REINVITE,
    ],
  },

  a2_02: {
    id: 'a2_02',
    title: '债换了主人',
    loc: '天楼陶宅账房', date: '1751年5月',
    text: ['（待写）一句话提要：陶景昀以为拿出欠据就能当家丑了结，旧债经手人却认出债权转让的印记。主角凭带来的线头把日期、付款人和鬼居使团的采购接起来，决定是否当面记下陶景昀的公开供述、保他活着作证。知道买主不等于有权逮捕他。'],
    first: ['codex genchu'],
    choices: [
      { text: '（待写）公开我带来的线头，请债务经手人作证', if: 'flag.chain_lead || flag.raider_name_lead', effects: ['flag debt_buyer_known', 'flag buyer_public_testimony', 'item +debt_transfer', 'quest q_conspiracy stage 3', 'rep tianlou -1'], goto: 'a2_03' },
      // 线索缺失的调试存档先查账房留底，付同一代价取得，不能造成死路。
      { text: '（待写）先查账房留底，再请经手人作证', if: '!flag.chain_lead && !flag.raider_name_lead', effects: ['flag debt_buyer_known', 'flag buyer_public_testimony', 'item +debt_transfer', 'quest q_conspiracy stage 3', 'rep tianlou -1'], goto: 'a2_03' },
      // 检定：investigation DC14 party:true。有 chain_lead +1“锁链交货日期”，有 raider_name_lead +1“雇员姓名”
      { text: '（待写·检定成功）逐笔查账，查出重复收的手续费', effects: ['flag debt_buyer_known', 'flag buyer_public_testimony', 'item +debt_transfer', 'quest q_conspiracy stage 3', 'rep tianlou -1', 'rep commons +1'], goto: 'a2_03' },
      { text: '（待写·检定失败）逐笔查账，账房坚持把全过程公开', effects: ['flag debt_buyer_known', 'flag buyer_public_testimony', 'item +debt_transfer', 'quest q_conspiracy stage 3', 'rep tianlou -1'], goto: 'a2_03' },
      // 暂不公开：留下已经核实的付款日期，不设买主标记，到 a2_09 再顺着路线追。本场所有出口都去 a2_03（二-11）。
      { text: '（待写）暂不公开，留下核实过的付款日期', goto: 'a2_03' },
    ],
  },

  a2_03: {
    id: 'a2_03',
    title: '钥匙交给谁',
    loc: '天楼高庙侧院', date: '1751年5月',
    text: ['（待写）一句话提要：行会执事把便门钥匙放在桌上，问谁来接替被调走的守夜人。钥匙开城内高庙的便门、接上绕庙心室外层的巡廊，绝不开九槽石龙。主角决定是否以自己的名字担起这份责任。守庙人出身时执事先摊开冬天那张巡查表：签过错表的当众勘正、承认领过十钱补贴，拒签过的拿出六颗亮石的原件证明警告早已递过。'],
    choices: [
      // 守庙人仍无骰取钥匙。签过旧表的当众勘误，乡民声望 -1。拒签过的以原件作证，天楼声望 +1。只在这次取钥匙结算，不耗工期。
      { text: '（待写）用巡查名册接下当夜维护，领取钥匙', tag: '守庙人', if: "origin == 'keeper'", effects: [{ if: 'flag.p_keeper_register_signed', then: ['rep commons -1'] }, { if: '!flag.p_keeper_register_signed', then: ['rep tianlou +1'] }, 'flag guild_key', 'item +guild_key'], goto: 'a2_04' },
      { text: '（待写）把名字写进领钥簿，为便门的损失作证', if: "origin != 'keeper'", effects: ['rep tianlou -1', 'flag guild_key', 'item +guild_key'], goto: 'a2_04' },
      { text: '（待写）不担这份责任，钥匙留在柜里', goto: 'a2_04' },
      { text: '（待写）辨认钥匙的齿痕', tag: '侏儒', if: 'is.gnome', once: true, effects: ['rep cannorians +1'] },
    ],
  },

  a2_04: {
    id: 'a2_04',
    title: '三方同桌',
    loc: '圣岛议事厅', date: '1751年5月',
    text: ['（待写）一句话提要：第一轮正式会谈，诺里科、陆承礼与冷狐狸坐在同一张桌旁。守庙人坐陆承礼身后，猎灵人由冷狐狸请来作乡间证人，武勋列在诺里科使团中，座次只改变谁先请主角开口。三方各讲要什么、怕什么、肯让什么，冷狐狸不知道城外藏兵。主角决定当众警告庙要出事还是散会后私交证物，再决定联合巡查怎么结算。离开时按已定的传话方式写私交或公开警告的见证。'],
    // first 只记地点、日期与到会，不先给 truce。
    choices: [
      // 传话方式：两项共用“两枚传话标记均假”的条件，二选一。只记这一次怎么传话，不充当改写门槛。
      { text: '（待写）庙要出事。这几笔货和坏掉的庙连得上', if: '!flag.a2_temple_warning_public && !flag.a2_temple_warning_private', once: true, effects: ['rep tianlou -1', 'flag a2_temple_warning_public', 'unflag a2_temple_warning_private'] },
      // 按座次把抄本交陆承礼、冷狐狸或诺里科本人，原件交验后带走，不移除物品。
      { text: '（待写）散会后把证物抄本私下交给自己这一方的人', if: '!flag.a2_temple_warning_public && !flag.a2_temple_warning_private', once: true, effects: ['flag a2_temple_warning_private', 'unflag a2_temple_warning_public'] },
      // 联合巡查：三种（铁律时公开项换成铁律项）共读 !a2_council_settled，只结算一次。
      { text: '（待写）公开核实的危险位置和维修记录，双方各派联络人', if: "!flag.a2_council_settled && faction != 'steel'", once: true, effects: ['world truce +1', 'flag shenyan_records_open', { if: 'party.shenyan', then: ['quest q_shenyan stage 2', 'approval shenyan +2'] }, 'flag a2_council_settled'] },
      { text: '（待写）[铁律] 公开记录，并把责任人写进两份军册', tag: '铁律', if: "!flag.a2_council_settled && faction == 'steel'", once: true, effects: ['world truce +1', 'flag shenyan_records_open', { if: 'party.shenyan', then: ['quest q_shenyan stage 2', 'approval shenyan +2'] }, 'flag a2_council_settled'] },
      { text: '（待写）先换哨、撤出工匠，由指定维护者阅档', if: '!flag.a2_council_settled', once: true, effects: ['world truce +1', { if: 'party.shenyan', then: ['approval shenyan -1'] }, 'flag a2_council_settled'] },
      { text: '（待写）不替两家协调巡查', if: '!flag.a2_council_settled', once: true, effects: ['flag a2_council_settled'] },
      // 武勋当桌要令：只约束鬼居随员配合查验，不开天楼庙门，不代替交还伤俘。
      { text: '（待写）请让看庙的人当面交代那批黑石', tag: '武勋', if: "origin == 'wuhyun' && !flag.noriko_writ", once: true, effects: ['flag noriko_writ', 'item +noriko_writ'] },
      // 恢复赔款事实，是否公开仍由普通选项决定，不另加 truce 或 wards。
      { text: '（待写·神）让原来的字在纸上显出来', tag: '神', if: 'is.god', once: true, effects: ['flag gd_archive_restored', 'world folk +2'] },
      // 无条件出口。未选传话方式的按出身落实私交，未选巡查的作暂缓、不加 truce。
      { text: '（待写）散会，去办通行的事', effects: [{ if: '!flag.a2_temple_warning_public && !flag.a2_temple_warning_private', then: ['flag a2_temple_warning_private'] }, { if: '!flag.a2_council_settled', then: ['flag a2_council_settled'] }], goto: 'a2_05' },
    ],
  },

  a2_05: {
    id: 'a2_05',
    title: '大宦官的人情',
    loc: '圣岛南路交接站', date: '1751年5月',
    text: ['（待写）一句话提要：陆承礼的三车堤工木料被龙令扣着，说车夫缺停火后的新通行签。主角决定替他把交割办完、换一份天楼便门的手令，还是只把扣押理由送回去。手令是办成实事后的人情，不等于陆承礼信了腐化指控。'],
    choices: [
      { text: '（待写）按押运规矩重新交割旧签、车数与收货人', tag: '武勋', if: "origin == 'wuhyun'", effects: ['flag chamberlain_writ', 'item +chamberlain_writ'], goto: 'a2_06' },
      { text: '（待写）亲自留名担保，把漏缴的手续记在天楼名下', if: "origin != 'wuhyun'", effects: ['rep tianlou -1', 'flag chamberlain_writ', 'item +chamberlain_writ'], goto: 'a2_06' },
      // 不拿手令：以后靠钥匙或旧钻道开门，出口仍是 a2_06（二-11）。
      { text: '（待写）只把扣押理由送回陆承礼', goto: 'a2_06' },
      // 效果：heal 2（骨架不写 heal）。不赠工期。
      { text: '（待写）和本地车夫核对运货习惯', tag: '人类', if: 'is.human', once: true },
    ],
  },

  a2_06: {
    id: 'a2_06',
    title: '家具移走以后',
    loc: '朱阁高庙', date: '1751年5月',
    text: ['（待写）一句话提要：朱阁庙心在座，商人却买走了几件旧家具，留下被拉直的陷阱引线。空屋壁刻画着大庙以细线连着小庙。主角决定把匠班派去修村路的翻车坡、庙里先不管，还是办妥，或者办妥并加固。每庙只结算一次。'],
    first: ['codex temple_zyugok', 'codex ward_network'],
    choices: [
      // 检定：sleight DC14 party:true。守庙人 +2“熟悉检修顺序”。失败 hp -3，不致死（骨架不写 hp）。三个结算选项全保留。
      { text: '（待写·检定成功）先固定被拉直的引线', once: true, effects: ['rep tianlou +1'] },
      { text: '（待写·检定失败）先固定被拉直的引线', once: true },
      // 不管：匠班改去修村路上的翻车坡，当晚两辆运米车能进村，工期 0。
      { text: '（待写）把匠班派去修村路上的翻车坡，庙里先不管', effects: ['flag temple_zyugok_resolved', 'flag temple_zyugok_damaged', 'var unhandled +1', 'world wards -1', 'rep commons +1'], goto: 'a2_07' },
      { text: '（待写）办妥眼前问题，留下可靠的看守', if: 'var.works_time >= 1', effects: ['var works_time -1', 'flag temple_zyugok_resolved', 'flag temple_zyugok_secured', 'var temples_saved +1'], goto: 'a2_07' },
      { text: '（待写）办妥并加固，增加巡查与备用构件', if: 'var.works_time >= 2', effects: ['var works_time -2', 'flag temple_zyugok_resolved', 'flag temple_zyugok_secured', 'flag temple_zyugok_reinforced', 'var temples_saved +1', 'var reinforced +1', 'world wards +1'], goto: 'a2_07' },
    ],
  },

  a2_07: {
    id: 'a2_07',
    title: '俘虏先过线',
    loc: '圣岛会场旁龙令使团帐篷', date: '1751年5月',
    text: ['（待写）一句话提要：诺里科在会场旁的使团帐篷里听完供货名目，先问被天楼扣留的伤俘能否回来。她的手令只要求鬼居随员接受查验，开不了天楼的庙门。已在 a2_04 取令的只核对文书范围。主角决定是否把伤俘完整送回，这和手令分别结算。'],
    first: ['codex noriko', 'codex faceless'],
    choices: [
      // 武勋当桌要令已移到 a2_04，这里不再另开武勋分支。已持有 noriko_writ 的不再发第二份物品。
      { text: '（待写）凭龙令的信任请她签下手令', if: 'rep.dragon >= 2 && !flag.noriko_writ', once: true, effects: ['flag noriko_writ', 'item +noriko_writ'] },
      // 检定：insight DC14 party:true。龙令声望 >=1 时 +1。成败都不决定手令有无。
      { text: '（待写·检定成功）看出她没说出口的顾虑：怕停火被看成软弱', once: true, effects: ['rep dragon +1'] },
      { text: '（待写·检定失败）看不透她的顾虑，只留下以后要解释的疑虑', once: true },
      { text: '（待写）陪伤俘交接，在军医面前清点人数，全部送回', effects: [{ if: '!flag.noriko_writ', then: ['flag noriko_writ', 'item +noriko_writ'] }, 'flag hansu_prisoners_returned', 'rep dragon +1', { if: 'party.hansu', then: ['quest q_hansu stage 2', 'approval hansu +2'] }], goto: 'a2_08' },
      { text: '（待写）不做这次交接', goto: 'a2_08' },
    ],
  },

  a2_08: {
    id: 'a2_08',
    title: '不许带走的散工',
    loc: '圣岛南路货栈', date: '1751年5月',
    text: ['（待写）一句话提要：盗庙团的押货人要赶走几个看过钻机去向的搬运工。主角决定让工人先走、自己挡住追兵，还是先截下要烧的货册再引工人出后门。来的是盗庙团的人，不是诺里科的兵。'],
    choices: [
      // 战斗（让工人先走）：4级，s1751_drill_raider×3、s1751_drill_hireling×1（§16.3）。special 放倒货棚路障 athletics DC13，成功敌方 2d6 bludgeoning，失败只轻伤。胜者另有常规战利钱。
      { text: '（待写·战斗胜）让工人先走，自己挡住追兵', effects: ['rep commons +1', 'item +healing_potion'], goto: 'a2_09' },
      { text: '（待写·战斗败）让工人先走，自己从后门退出', effects: ['rep commons +1', 'gold -15'], goto: 'a2_09' },
      // 战斗（先截货册）：同上
      { text: '（待写·战斗胜）截下货册，引工人出后门', effects: ['flag a2_manifest_saved', 'item +healing_potion'], goto: 'a2_09' },
      { text: '（待写·战斗败）只抢回写着交货日期的一角', effects: ['gold -15'], goto: 'a2_09' },
    ],
  },

  a2_09: {
    id: 'a2_09',
    title: '把路画出来',
    loc: '天楼河岸客店', date: '1751年5月',
    text: ['（待写）一句话提要：被救的搬运工在桌上撒米糠，画出城墙外的卸货坡和通风孔，确认盗庙团走城外河岸旧钻道。这张图不是城内入庙的权限。主角决定隐去他的姓名、自己签字担证言，还是公开保护他。'],
    choices: [
      { text: '（待写）把他画的弯道同货册的运输编号核对', if: 'flag.a2_manifest_saved', once: true, effects: ['rep cannorians +1'] },
      { text: '（待写）隐去工人姓名，自己在图上签字', effects: ['flag raider_route_known', 'quest q_conspiracy stage 3', 'rep tianlou -1'], goto: 'a2_10' },
      { text: '（待写）让他以公开证人的身份留下，保护他', effects: ['flag raider_route_known', 'quest q_conspiracy stage 3', 'rep commons +1'], goto: 'a2_10' },
    ],
  },

  a2_10: {
    id: 'a2_10',
    title: '卖出去的用途',
    art: 'ev_artifice_gear',
    loc: '戈莫天楼办事处', date: '1751年5月',
    text: ['（待写）一句话提要：欧德里把维修齿轮和寇拉希钻分开摆，供述陶家共买三台手持钻、今晚用其中一台，店内另有六台库存。主角决定逼她交出销售与维修记录，还是不逼。普通选项不能提前没收全东洲钻机。'],
    first: ['codex international_gommo', 'codex korashi_drill'],
    choices: [
      // 检定：investigation DC14 party:true。有 debt_buyer_known +1，有 a2_manifest_saved +1
      { text: '（待写·检定成功）按型号逐笔对合同，查明未交付的库存', effects: ['flag gommo_stock_recorded', 'rep tianlou +1'], goto: 'a2_11' },
      { text: '（待写·检定失败）存下型号与供词副本，承诺由天楼官署共同封存', effects: ['flag gommo_stock_recorded', 'rep cannorians -1'], goto: 'a2_11' },
      { text: '（待写）不逼她出示记录', goto: 'a2_11' },
    ],
  },

  a2_11: {
    id: 'a2_11',
    title: '多出来的香粮',
    loc: '圣岛西门外祠院', date: '1751年6月',
    text: ['（待写）一句话提要：祠院收到的米粮够养的远不止现有守夜人，林白蘅说多出的是留给春祭。主角看出异常（还不能说查清了伏兵），决定保护不参战的祠民，还是要求把领粮人数交给城内双方查验。'],
    first: ['level 5', 'codex maidens', 'flag liho_cache_seen', { if: 'party.baiwei', then: ['quest q_baiwei stage 2'] }],
    choices: [
      { text: '（待写）答应保护不参战的祠民', effects: ['rep yinquan +1'], goto: 'a2_12' },
      { text: '（待写）要求把领粮人数交给城内双方查验', effects: ['rep tianlou +1', 'rep yinquan -1'], goto: 'a2_12' },
      // 不作检定。全营强征者获释、押送队缴械。城外三处农庄一百八十伏兵另算，不在这里撤掉。
      { text: '（待写·神）让押送的人放下兵器，把营门打开', tag: '神', if: 'is.god', once: true, effects: ['flag gd_shrine_freed', 'world folk +2'] },
    ],
  },

  a2_12: {
    id: 'a2_12',
    title: '墙后的半座庙',
    loc: '林垣高庙', date: '1751年6月',
    text: ['（待写）一句话提要：林垣看守只扫干净了明面，暗墙后还有发暗光的符号和拖出沟痕的形体。主角从不合墙厚的门框找到暗室（不须检定），决定把匠班转去补邻村饮水井、庙里先不管，还是办妥，或者办妥并加固。每庙只结算一次。'],
    first: ['codex temple_lamwun'],
    choices: [
      // 检定：arcana DC15 party:true。施法者 +1“能辨认泄散方向”。失败先撤看守，主角 hp -3，不损害庙心（骨架不写 hp）。
      { text: '（待写·检定成功）辨明先停哪段线路，保住一套备用构件', once: true, effects: ['rep commons +1'] },
      { text: '（待写·检定失败）先撤看守，自己挨了一下', once: true },
      // 不管：匠班和普通石料转去补邻村饮水井的井壁，工期 0。工期已为 0 时补井的是看守和乡民，民生 +1 照旧。
      { text: '（待写）把匠班转去补邻村的井壁，庙里先不管', effects: ['flag temple_lamwun_resolved', 'flag temple_lamwun_damaged', 'var unhandled +1', 'world wards -1', 'world folk +1', 'quest q_temples stage 4'], goto: 'a2_13' },
      { text: '（待写）拆开暗墙修好接头，留下可靠的看守', if: 'var.works_time >= 1', effects: ['var works_time -1', 'flag temple_lamwun_resolved', 'flag temple_lamwun_secured', 'var temples_saved +1', 'quest q_temples stage 4'], goto: 'a2_13' },
      { text: '（待写）办妥并加固，留出检修通路并训练两人接班', if: 'var.works_time >= 2', effects: ['var works_time -2', 'flag temple_lamwun_resolved', 'flag temple_lamwun_secured', 'flag temple_lamwun_reinforced', 'var temples_saved +1', 'var reinforced +1', 'world wards +1', 'quest q_temples stage 4'], goto: 'a2_13' },
    ],
  },

  a2_13: {
    id: 'a2_13',
    title: '灯交到你手里',
    art: 'ev_cave',
    loc: '天楼旧工井', date: '1751年6月',
    text: ['（待写）一句话提要：贝兰把灯放在旧工井口，讲明城内这一支旧钻道在新钻口外几十步同盗庙团的那条交会。主角跟他走到未贯通的支口，看见外层结界依旧在。主角决定把他的旧责任登进证言，还是答应暂时匿名、换他指出雇主还留着哪些人。旧道要贝兰本人在队带路才算一道门槛。'],
    first: ['quest q_conspiracy stage 4'],
    choices: [
      { text: '（待写）请贝兰回到队里，带路下旧道', if: 'flag.met_belan && !party.belan && !flag.belan_left', once: true, effects: ['companion +belan', 'quest q_belan start'] },
      { text: '（待写）把他的旧责任登记在证言里', effects: ['flag old_tunnel_known', 'item +tunnel_sketch', 'rep commons +1', 'approval belan +1', { if: 'party.belan', then: ['quest q_belan stage 2'] }], goto: 'a2_14' },
      { text: '（待写）答应暂时匿名，请他指出雇主还留着哪些人', effects: ['flag old_tunnel_known', 'item +tunnel_sketch', 'rep cannorians +1', { if: 'party.belan', then: ['quest q_belan stage 2'] }], goto: 'a2_14' },
    ],
  },

  a2_14: {
    id: 'a2_14',
    title: '不能再往下搬',
    loc: '天楼外岸钻机货棚', date: '1751年6月',
    text: ['（待写）一句话提要：最后一批寇拉希接头已经装箱，抽气祭司来取时先要杀掉知道接头用途的散工。完整主机早已移走，这里截的只是接头和杀人的人。主角决定先拆栈桥让货上不了车，还是先救压在箱后的工人。'],
    // 本场不推进任务：q_conspiracy 在 a2_13 已到最后一阶段（4），a2_20 才 done，此时没有可推的阶段（二-19）。
    choices: [
      // 战斗（先拆栈桥）：5级，s1751_chain_acolyte×2、s1751_drill_raider×2（§16.3）。special 隔开血索 arcana DC14，成功敌方 weakened 两轮，失败自受少量伤害。败者 hp -5 且保 1（骨架不写 hp）。
      { text: '（待写·战斗胜）拆掉栈桥，扣住备用接头', effects: ['flag spare_chain_seized', 'rep tianlou +1'], goto: 'a2_15' },
      { text: '（待写·战斗败）带着封条拓印退出货棚', goto: 'a2_15' },
      // 战斗（先救工人）：同上
      { text: '（待写·战斗胜）救出箱后的工人，扣住备用接头', effects: ['flag spare_chain_seized', 'rep commons +1'], goto: 'a2_15' },
      { text: '（待写·战斗败）工人从窗口离开，自己带着封条拓印退出', goto: 'a2_15' },
    ],
  },

  a2_15: {
    id: 'a2_15',
    title: '三处农庄',
    loc: '圣岛西门外道路', date: '1751年6月',
    text: ['（待写）一句话提要：三处农庄院墙内各住六十名带兵器的人，送粮车按同一个口令卸货，先前多出的香粮有了去处。主角查实一百八十人的伏兵，决定把确证先送冷狐狸，还是先抄送两军联络人。普通线拦不住这次突袭。'],
    choices: [
      // 检定：stealth DC14 party:true。猎灵人 +2“沿田界走惯了”。两种结果都设 liho_ambush_known。
      { text: '（待写·检定成功）贴近看清传令牌，记下三处位置和人数', if: '!flag.liho_ambush_known', once: true, effects: ['flag liho_ambush_known'] },
      { text: '（待写·检定失败）被哨兵发现，当面要求核验人数', if: '!flag.liho_ambush_known', once: true, effects: ['flag liho_ambush_known', 'rep yinquan -1'] },
      { text: '（待写）让祠民也有一条撤离的路', tag: '共约', if: "faction == 'accord'", once: true, effects: ['rep spirits +1'] },
      // 两个出口都补设 liho_ambush_known：大纲规定本场无论如何都确证伏兵，骨架要保证出口不依赖先点检定。
      { text: '（待写）立刻把确证送到冷狐狸', effects: ['flag liho_ambush_known', 'flag holi_warned'], goto: 'a2_16' },
      { text: '（待写）先抄送两军联络人', effects: ['flag liho_ambush_known', 'flag armies_warned'], goto: 'a2_16' },
    ],
  },

  a2_16: {
    id: 'a2_16',
    title: '河听见的是谁',
    loc: '天楼高庙巡廊', date: '1751年6月',
    text: ['（待写）一句话提要：龙像仍只灭四颗，余下五槽的明暗照各庙状态。主角隔着外层结界对烟河说清有人要的是使它服从的血锁。已有 yanhe_heard 时它认得声音。尚未说过话的人决定是否留下听完、报上自己的姓名，公开承担与大灵对话的责任。'],
    first: ['codex yanhe'],
    choices: [
      // a1_17 回话的补做，代价相同（裁定 7）：设 yanhe_heard，诸灵声望 +1，天楼声望 -1。
      { text: '（待写）留下听完它的要求，报上自己的姓名', if: '!flag.yanhe_heard', effects: ['flag yanhe_heard', 'rep spirits +1', 'rep tianlou -1'], goto: 'a2_17' },
      { text: '（待写）把知道的事说完，只记下它的声音', goto: 'a2_17' },
      { text: '（待写·神）令供奉护军停武，近庙三条街的小灵停手', tag: '神', if: 'is.god', once: true, effects: ['flag gd_temple_quiet', 'world tide -2'] },
    ],
  },

  a2_17: {
    id: 'a2_17',
    title: '各自守哪里',
    loc: '天楼行会院', date: '1751年6月和谈末日',
    text: ['（待写）一句话提要：主角把巡庙人、城防联络人和愿意留下的工匠叫到同一张图前，三道门槛的白话说明并排显示，缺哪项就说缺什么。主角决定把现有帮手先放在街面疏散，还是先放在证物台和城内旧工井口的监视（城墙垛口留一人远望河岸，只看不出城）。离开时巡夜人来报：城外那台钻机今晚已经开动。'],
    first: ['quest q_temples done'],
    choices: [
      { text: '（待写）把帮手先放在街面疏散', effects: ['flag street_prepared', 'rep commons +1'], goto: 'a2_18' },
      // 监视放在证物台和城内旧工井口，城墙垛口留一人远望河岸，只看不出城（二-12）。
      { text: '（待写）把帮手先放在证物台和旧工井口的监视', effects: ['flag evidence_prepared', 'rep tianlou +1'], goto: 'a2_18' },
      ...REINVITE,
    ],
  },

  a2_18: {
    id: 'a2_18',
    title: '就是今晚',
    loc: '天楼高庙外街', date: '1751年6月夜',
    text: ['（待写）一句话提要：侧墙后传来钻击，守卫在等上级，街上小灵开始骚动，庙心仍在座上搏动。三道门槛齐备的人可以带上已经备好的人，今晚直接下庙。门槛没齐的，正史出口只说第一项缺的，主角去补那一处。三道都齐的也可以先去要一道正式命令。'],
    // first 只记地点日期，不设 heart_stolen、heart_dead，不降结界。q_main stage 4 只放在正史选项里。
    choices: [
      // 凡人入口（§12.2、二-13）。req 是完整条件，不满足时按钮灰着显示。reqText 是固定的一句，缺哪一项由下面的正史出口说明。
      // 三门不齐的升神者也走这个按钮，设 rw_divine_dispatch（主角亲自叫来守卫、打开侧廊、安排他们守街口），三门齐备的不设。
      { text: '（待写）带上已经备好的人，今晚直接下庙', req: `is.god || (${GATES})`,
        reqText: '先让地面稳得住：结界达到6，或让烟河听过你的声音，或和议达到7。还要查清赌债买主或盗庙路线，并拿到行会钥匙、大宦官手令，或让贝兰带你走已查明的旧钻道。三项都齐，就不必等命令。',
        effects: ['level 5', { if: `!(${GATES})`, then: ['flag rw_divine_dispatch'] }], goto: 'rw_01' },
      // 正史出口：同一时刻只显示一个，只说第一项缺的。四个条件互斥，门槛没齐时前三个里总有一个能点。
      { text: '（待写）先去外街压住冒出来的小灵', if: `!${GROUND}`, effects: ['quest q_main stage 4'], goto: 'a2_19' },
      { text: '（待写）去旧工井一条条找通到侧面的那条', if: `${GROUND} && !${CLUE}`, effects: ['quest q_main stage 4'], goto: 'a2_19' },
      { text: '（待写）去找留守执事开门', if: `${GROUND} && ${CLUE} && !${PASSAGE}`, effects: ['quest q_main stage 4'], goto: 'a2_19' },
      { text: '（待写）先去要一道正式命令', if: GATES, effects: ['quest q_main stage 4', 'flag waited_for_orders'], goto: 'a2_19' },
      // 神入口（§13.1、裁定 1）：只设一个时期标记和一个来源标记，清同组其余标记，不动局势，不设 once，不写 reqText。
      { text: '（待写·神）独自下庙，让今晚没有人带走庙心', tag: '神', if: 'is.god', effects: ['flag gd_early', 'flag gd_from_a2', 'unflag gd_mid', 'unflag gd_late', 'unflag gd_from_a1', 'unflag gd_from_a3', 'unflag gd_from_f'], goto: 'gd_01' },
    ],
  },

  a2_19: {
    id: 'a2_19',
    title: '命令还没有来',
    loc: '天楼官署与高庙外街',
    text: ['（待写）一句话提要：按实际缺项分段，依地面、路线、权限的顺序写耽误在哪里。三项都齐且 waited_for_orders 时只写批令的人不在城里。主角最后亲自带队进最后的侧口，血锁已经套上，还来得及阻止烟河受控，却没有人能同时卡住盗庙团的退路。'],
    choices: [
      // 检定：perception DC15 party:true。有 street_prepared 或 evidence_prepared +1“预先留了人”
      { text: '（待写·检定成功）辨出较快的巡廊入口，居民与证物一并撤出', effects: ['rep commons +1'], goto: 'a2_20' },
      { text: '（待写·检定失败）走慢了一步，丢下一车日用货', effects: ['world folk -1'], goto: 'a2_20' },
      // 这个检定可以不掷（二-19）：无条件的出口，没有得失，同样去 a2_20。
      { text: '（待写）跟着工匠从拆开的检修栅进去', goto: 'a2_20' },
    ],
  },

  a2_20: {
    id: 'a2_20',
    title: '先把锁斩断',
    loc: '天楼庙心室',
    text: ['（待写）一句话提要：希纳加站在座边，双手扣住同一套血锁的锁头，把烟河的气沿链节往外抽，一松手气就倒冲回他身上，只能命祭司和盗庙人挡人。马蒂斯的人已从另一侧搭上吊带。主角只有一次贴近锁扣的机会，选一种办法亲手断锁。链断时烟河抽回自己的气，希纳加被震开后扑上来，祭司和盗庙人一起阻拦，主角顾不上另一侧搬心的人。已当众警告的兑现会桌上无人肯接的警告，私交的认出付款与钻机记录对应眼前器械。'],
    // first 只解锁庙心与噬道图鉴。first_lock_cut 和 q_conspiracy done 放在三个断锁动作的结果里，不在 first 预设。
    first: ['codex temple_heart', 'codex devouring_path'],
    choices: [
      // 三个断锁动作不掷骰、结果相同，各自都设 first_lock_cut、q_conspiracy done，再进入同一场战斗。下面三组是同一场战斗按动作拆开。
      // 战斗：5级，s1751_chain_acolyte×3、s1751_drill_raider×2（§16.3，关键战斗）。special 扳断钻机供力杆 athletics DC14，成功敌方 3d6 bludgeoning，失败自伤。败者 hp 至少保 1。希纳加扑击只是叙述，不另加敌人。
      { text: '（待写·战斗胜）踏住收紧的链，用刃斩开接头，稳住祭司，救下一名工人', effects: ['flag first_lock_cut', 'quest q_conspiracy done', 'rep commons +1'], goto: 'a2_21' },
      { text: '（待写·战斗败）踏住收紧的链，用刃斩开接头，挡住庙祝最后一次扑抓再退出', effects: ['flag first_lock_cut', 'quest q_conspiracy done'], goto: 'a2_21' },
      // 战斗：同上
      { text: '（待写·战斗胜）扳倒座边的支架，把链绷在石棱上劈断，稳住祭司，救下一名工人', effects: ['flag first_lock_cut', 'quest q_conspiracy done', 'rep commons +1'], goto: 'a2_21' },
      { text: '（待写·战斗败）扳倒座边的支架，把链绷在石棱上劈断，挡住庙祝最后一次扑抓再退出', effects: ['flag first_lock_cut', 'quest q_conspiracy done'], goto: 'a2_21' },
      // 战斗：同上
      { text: '（待写·战斗胜）用钻机残杆挑起锁扣，亲手砸开扣环，稳住祭司，救下一名工人', effects: ['flag first_lock_cut', 'quest q_conspiracy done', 'rep commons +1'], goto: 'a2_21' },
      { text: '（待写·战斗败）用钻机残杆挑起锁扣，亲手砸开扣环，挡住庙祝最后一次扑抓再退出', effects: ['flag first_lock_cut', 'quest q_conspiracy done'], goto: 'a2_21' },
    ],
  },

  a2_21: {
    id: 'a2_21',
    title: '越过门槛的心',
    loc: '天楼庙心室与侧钻道',
    text: ['（待写）一句话提要：主角斩断血锁、把庙祝逼离座边时，马蒂斯的人从主角顾不到的另一侧把撬松的庙心抬过庙心室边界，搏动停下，外层失去蓝光，地面开始裂开。烟河冲出，没有戴锁，这件事要归给主角。主角决定追搬运者，还是救压在梁下的人。两条路都确认死心落进庙祝手里。'],
    first: ['flag heart_stolen', 'flag heart_dead', 'codex yanhe'],
    choices: [
      { text: '（待写）追搬运庙心的人', effects: ['flag heart_transfer_witnessed', 'rep tianlou +1'], goto: 'a2_22' },
      { text: '（待写）先救压在梁下的人', effects: ['flag chamber_workers_saved', 'rep commons +1'], goto: 'a2_22' },
    ],
  },

  a2_22: {
    id: 'a2_22',
    title: '会场那边的火',
    art: 'load_23',
    loc: '天楼高处', date: '1751年6月翌晨',
    text: ['（待写）一句话提要：烟河显形，西方另一处结界崩裂的回报接连抵达，天楼失心使都伽耶娑承不住。圣岛快马报隐泉兵趁乱突入、首脑被俘、诺里科突围。主角决定组织城内收容，还是把联络信交给龙令退队。局势转换留到 a3_01。'],
    first: ['level 6', 'flag network_collapsed', 'flag shengdao_attacked'],
    choices: [
      { text: '（待写）组织城内收容', effects: ['world folk +1', 'rep commons +1'], goto: 'a3_01' },
      { text: '（待写）把还能传递的联络信交给龙令退队', effects: ['world truce +1', 'rep dragon +1'], goto: 'a3_01' },
    ],
  },
};
