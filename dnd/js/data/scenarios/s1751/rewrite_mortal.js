// s1751《庙心》凡人改写线。卡 W，基准 fe6396c，BIBLE §12。
// a2_18 → 分守两头 → 亲手断锁 → 托心拒跪回座 → 三方六约 → 三十年履约。
// 十场，五项检定只改代价，无战斗，不返回正史。沿用 §14.4 的标记。

const RW04_WIN = ['flag rw_genchu_subdued', 'item +genchu_ledger', 'item +sealed_drill', 'quest q_conspiracy done'];
const RW04_SEAL = '你上前斩断最后一截血锁，扣住希纳加还要收链的手，把他按在石地上。守卫这才过来捆住他，从衣内取出账册。你让人保全手持钻机，连同构件一并封签，留给会场上的人亲眼看。';

// 枢纽逐项谈与直接完成共用全文。出口先记录未完成快照，再设结果标记。
const RW07_NORIKO_IF = '!flag.rw_treaty_signed || flag.rw_finish_noriko';
const RW07_DRILL_IF = '!flag.rw_treaty_signed || flag.rw_finish_drill';
const RW07_LIHO_IF = '!flag.rw_treaty_signed || flag.rw_finish_liho';
const RW07_NORIKO = [
  { if: RW07_NORIKO_IF, speaker: '诺里科', text: '我治下几百万人，不能另立一面旗。庙可以查，得用我的兵。' },
  { if: RW07_NORIKO_IF, text: '你翻开账册，指着庙名与锁位，问她谁分得清抽气的链和撑座的索。她叫来门外的亲卫，无人能答，你让懂修庙的人站到桌前。查庙由你点人，她的兵护送。' },
  { if: RW07_NORIKO_IF, speaker: '{pc}', text: '昨夜半座城看着它听我说完。你不写，大家也会认。写清楚，我不称王，不收税，不带兵，只管庙和河。' },
  { if: RW07_NORIKO_IF, text: '诺里科让书记逐字加入这句，其他条件不改，签名发出境内交钥令，再押希纳加与供词向中央请查全境。' },
];
const RW07_DRILL = [
  { if: RW07_DRILL_IF, speaker: '陆承礼', text: '一七〇五年夺回天楼，戈莫出过钱。老主顾还在港里，你要我一并得罪？' },
  { if: RW07_DRILL_IF, text: '你把完整手持钻机与封签构件摆到桌上。陶景昀当众认下：戈莫卖他三台，昨夜用一台，二十七分钟穿透最后的结界。马蒂斯逐步核对工序，钟漏与停机记录也摆在面前。' },
  { if: `(${RW07_DRILL_IF}) && flag.gommo_stock_recorded`, text: '你另摊开仓簿，仓内六台尚未卖出，与陶买的三台分列两行。' },
  { if: `(${RW07_DRILL_IF}) && !flag.gommo_stock_recorded`, text: '你当场命欧德里开库。封库回报点清尚未卖出的六台，另于陶买的三台登记。' },
  { if: RW07_DRILL_IF, speaker: '{pc}', text: '你可以当众说不查封。也请你说清，下一台打穿以后，谁来担这座城。' },
  { if: RW07_DRILL_IF, text: '陆承礼签字，欧德里交清图纸与库存，由天楼封存，龙令同步禁用。修泵制船的普通奇械交易照常。' },
];
const RW07_LIHO = [
  { if: RW07_LIHO_IF, speaker: '林白蘅', text: '冷狐狸叫撤，我听见了。我的兵已在城外，巫女的安全不能交给你们。' },
  { if: `(${RW07_LIHO_IF}) && flag.liho_cache_seen && flag.liho_ambush_known`, text: '你带她走出会场，让两方军官到齐。你指着亲自查过的运粮道，报出西门外三处农庄，每处六十人，共一百八十人，两军随即派人守住庄外道路。' },
  { if: `(${RW07_LIHO_IF}) && !(flag.liho_cache_seen && flag.liho_ambush_known)`, text: '你带两军沿西门运粮道逐庄核查，让林白蘅当面点人。三处农庄各出来六十人，共一百八十人，两军军官将查点结果报到你面前，守住各处出路。' },
  { if: RW07_LIHO_IF, speaker: '{pc}', text: '你等的是昨夜结界垮掉。结界没有垮，两家的兵都在这里。我也在这里。' },
  { if: RW07_LIHO_IF, text: '林白蘅望向仍亮着的庙，承认烟河选中了你。她亲自带一百八十人离庄，两军看着他们收队回木林，冷狐狸的随员也走在队尾。' },
];

export const SCENES = {
  // ---- §12.4 rw_01：不等命令
  rw_01: {
    id: 'rw_01',
    title: '不等命令',
    chapter: '改写线 · 不等命令',
    loc: '天楼高庙外街', date: '1751年6月18日夜',
    text: [
      '高庙外街的灯还亮着，廊道里已经传出钻头碰石的声音。官员抱着请示从值房跑到门口，又被问谁肯落款。你把他让到一边，叫留守的人带上灯、绳和空担架。庙心还在里面，搬运的人与套锁的人也在，必须同时堵住两头。',
      { if: 'flag.rw_divine_dispatch', text: '你先前叫来的守卫已经到齐，侧廊敞开，两名维护者正把最后一盏灯挂上去。守门人报出各处的人数，等你分派去向。这条路已经打开，不必再等一张许可。' },
      { if: '!flag.rw_divine_dispatch && flag.guild_key', text: '值夜人接过行会钥匙，翻看柄上的刻号，随即打开便门。有人拿着门簿追上来，他把簿子摊在灯下，让你写名字，另一只手始终扶着门，先放带担架的人进去。' },
      { if: '!flag.rw_divine_dispatch && !flag.guild_key && flag.old_tunnel_known && party.belan', text: '贝兰先把灯送进旧钻道，试过风向，带你和维护者从城内的岔口下去。守卫在入口展开门簿，记下进道的人。前面的钻击顺着石壁传来，这条旧路正通向他们身侧。' },
      { if: '!flag.rw_divine_dispatch && !flag.guild_key && !(flag.old_tunnel_known && party.belan) && flag.chamberlain_writ', text: '你把陆承礼的手令展开，当众读出准入的廊门和时限。守门人逐项核过，退开门闩，把手令上的时辰抄进门簿。担架先进去，随后是维护者，你最后核对门内外的人。' },
      '钻击忽然停了一息，门里的人全抬起头来，接着又响了一下。你让他们把灯举稳，说明带人下去以后谁接伤员、谁守外口，叫被点到的人当面应声。等请示的官员终于把空白那页翻过去，笔尖悬在你的名字旁边。',
      { if: 'party.hansu', speaker: '韩肃', text: '外面有人接伤员，担架也够了。你只管把下面的人带回来。' },
      { if: 'party.shenyan', speaker: '沈砚', text: '入门的时辰我记下了。谁问起来，我都照入门时记的说。' },
    ],
    choices: [
      { text: '把留守的人分成两队，先下廊道', result: '你点清两队人数，让守外口的人留下一盏灯，自己提起另一盏下了台阶。门内的人跟着你走，请示留在官员手里。', effects: ['flag rw_committed'], goto: 'rw_02' },
      // 大纲只写“同样去 rw_02，天楼声望加 1”，没说设不设 rw_committed。两个按钮都是决定下庙，这里也设上
      { text: '先把责任写在门簿上再走', result: '你在门簿上写明由你领人下庙，让守门人不必代签，再把笔还给官员。维护者看过落款，背起绳索走到你身后，街边还有人认出了你的名字。', effects: ['flag rw_committed', 'rep tianlou +1'], goto: 'rw_02' },
    ],
  },

  // ---- §12.4 rw_02：两头都有人
  rw_02: {
    id: 'rw_02',
    title: '两头都有人',
    loc: '高庙侧廊与地面街口',
    text: [
      '侧廊在前面分成三条，你停下来，让两队各派一个人走到自己该守的位置，举灯回应。搬运庙心的人只能从侧壁出去，你守庙心室，这些人便替你守住身后。没人领到的支口，由已经到场的维护者兼守，担架留在双方都能看见的转角。',
      { if: 'flag.guild_key', text: '行会维护班两人守便门，两人摊图，核对墙内的通路。' },
      { if: 'flag.chamberlain_writ', text: '城卫照手令封街，把空担架送到廊门。' },
      { if: 'flag.old_tunnel_known && party.belan', text: '贝兰领两名匠工堵住旧道接来的支口，朝你敲了两下石壁。' },
      { if: 'flag.rw_divine_dispatch', text: '你叫来的人已分守街面、钻道与侧门，每处都传回到位的回声。' },
      { if: 'world.wards >= 6', text: '地面的守班借五座仍亮着的结界，把逸出的雾灵引回内侧。' },
      { if: 'flag.yanhe_heard', text: '你向井口报出声音，烟河答了一声，河边小灵停下，等它听完。' },
      { if: 'world.truce >= 7', text: '无面者和奇械师守住另一段街，给送伤员的人留出通道。' },
      { if: 'flag.temple_lanjincun_secured', text: '蓝巾府的守班带来接缝图。' },
      { if: 'flag.temple_yanzhong_secured', text: '烟中的守班带来护水路的闸片。' },
      { if: 'flag.temple_luoyip_secured', text: '罗邑的守班撑住侧廊松动的砖。' },
      { if: 'flag.temple_zyugok_secured', text: '朱阁的守班封住暗室入口。' },
      { if: 'flag.temple_lamwun_secured', text: '林垣的守班沿暗墙查漏。' },
      { if: 'var.reinforced > 0', text: '加固庙留下的备用撑件也运来了，工匠把它们顶在转角。' },
      { if: 'flag.debt_buyer_known', text: '陶景昀认出希纳加的联络人，指给守卫看。' },
      { if: 'flag.raider_route_known', text: '你把查过的钻道退路标在图上，交到守口者手里。' },
      { if: 'flag.street_prepared', text: '预先留下的帮手已经疏散居民，守街的人腾出手来堵口。' },
      { if: 'flag.evidence_prepared', text: '旧井守人先报了钻队动静，证物台也已封妥，等运圣岛。' },
      { if: 'flag.spare_chain_seized', text: '工匠拿扣下的备用接头一比，指出今晚血锁该断的那节。' },
      { if: 'flag.noriko_writ || is.hobgoblin', text: '使团留守的一名无面者随你下去，见证对鬼居的命令。' },
      '最后一盏灯也举起来了。你让守口的人看清庙心室的位置，嘱咐他们见到吊带先拦人，别碰晶体。各处都答过话，你才转向传出钻声的那面石壁。',
    ],
    choices: [
      { text: '把所有撤退口交代清楚，自己去庙心室', result: '你再点过各处回应，独自先走进侧壁前的窄廊。身后有绳索被拉直的声音，守口者已经把担架和拦路的横杆分开放好。', effects: ['flag rw_deployed'], goto: 'rw_03' },
    ],
  },

  // ---- §12.4 rw_03：钻头后面的人
  rw_03: {
    id: 'rw_03',
    title: '钻头后面的人',
    loc: '天楼庙心室侧壁',
    text: [
      '钻机刚穿过最后一层结界，侧壁上的蓝光缺了一块。停机记录还压在工匠膝上，你把末行时刻同钟漏一对，从开钻到穿透，二十七分钟。守卫接过记录，带着钟漏退到安全处。',
      '马蒂斯站在石座边，脚下已经收好吊带。他的人用撬杆把庙心撬松，正要把吊带两端递向钻口。希纳加跨过他们，先把血锁套了上去。晶体的苍蓝从接触处变红，墙里的龙影被抽得越来越薄，搬心的人也停住了。',
      { speaker: '陶景昀', text: '我买的是钻。他跟我说，只要取出来……他现在在干什么？' },
      '你把陶景昀推到守卫一侧，叫他看清是谁下的手。希纳加仍握着锁头，身后的祭司挪过来挡住石座。他有庙里的职务，有已经套上的锁，还有一群以为替他搬走东西便能领钱的人。',
      { speaker: '希纳加', text: '请让开。城里的人以为你下来修庙，我也愿意按这个说法报上去。' },
      { if: 'is.gnome', text: '你认出发烫的钻轴还没退冷，控制柄不能硬拉，要先卸掉侧面的压力。' },
      { if: 'is.kobold', text: '石缝的振动传到脚底，你听出松动的是哪一块，提醒守口者避开它。' },
    ],
    choices: [
      // 检定：athletics DC14。成功连吊具一起缴获，失败 hp -2，守口者仍补上缺口。侏儒辨认钻轴、狗头人听接缝振动，检定 +1
      { text: '掀开吊带，把搬运的人逼回石壁',
        check: { skill: 'athletics', dc: 14, mods: [{ if: 'is.gnome', n: 1, why: '辨出发烫钻轴的受力处' }, { if: 'is.kobold', n: 1, why: '听见接缝的振动' }] },
        ok: { text: '你掀起吊带，把抬心的两个人逼回石壁，顺势夺下挂钩。马蒂斯转向钻口，却看见你留下的人已横起长杆。他松开吊具，两手离开了控制柄。庙心仍在室内，谁也没能把它抬过门槛。', effects: ['flag rw_raiders_contained'], goto: 'rw_04' },
        fail: { text: '吊带猛地绷紧，把你的肩背擦在碎石上。你忍着疼将它掀到另一侧，搬运者撞向石壁。一个人趁机钻进缺口，被守口者用长杆顶了回来。马蒂斯看清两头都有人，终于放下吊具，庙心留在室内。', effects: ['hp -2', 'flag rw_raiders_contained'], goto: 'rw_04' },
      },
      // 检定：insight DC13，party: true。成功马蒂斯主动交出控制柄，失败他先逃到钻道口，见退路已被 rw_02 的人封住才放下工具。侏儒、狗头人检定 +1
      { text: '叫马蒂斯看清希纳加要灭口的人',
        check: { skill: 'insight', dc: 13, party: true, mods: [{ if: 'is.gnome', n: 1, why: '看懂钻轴仍在受压' }, { if: 'is.kobold', n: 1, why: '听出钻口的塌落方向' }] },
        ok: { text: '你叫马蒂斯看锁尾伸向哪里：希纳加的人已经把他的退路挡了一半，连发烫的钻轴都没让工匠撤开。马蒂斯看了看红下去的庙心，把控制柄交到你手里，命搬运者退到墙边。你接过吊带，庙心始终没离开这间屋。', effects: ['flag rw_raiders_contained'], goto: 'rw_04' },
        fail: { text: '马蒂斯没有信你，扔下控制柄先向钻口跑去。你守着吊带，看他在横杆前停住。守口者报出外面的封街位置，他再回头看握锁的希纳加，举起双手，让搬运者放下工具。你把控制柄收好，心还在室内。', effects: ['flag rw_raiders_contained'], goto: 'rw_04' },
      },
    ],
  },

  // ---- §12.4 rw_04：把锁斩开
  rw_04: {
    id: 'rw_04',
    title: '把锁斩开',
    loc: '天楼庙心室',
    text: [
      '盗庙团被挡在石壁边，希纳加反而把锁往掌心又收了一截。墙里的龙影骤然翻身，烟河的回声撞在结界上，石座旁的匠工捂住耳朵跪了下去。你脚边一块石板裂开，链节上却连一点震动都没有，抽来的气正沿它流进希纳加的手。',
      { speaker: '希纳加', text: '斩错一节，先受伤的是它。你看得清哪节该断吗？我在这里奉命供货，庙里的事，轮不到一个闯进来的人处置。' },
      '他双手扣住锁头，祭司守在身旁，没人敢先松。你看见引气接头正随他收链转过来，再近几步便能碰到。钻机横在旁边，残轴与底架仍可借力。你让跪倒的工匠伏低身子，自己沿石座向他逼近，靴底踩过碎石，让每一步都有落脚的地方。',
      { if: 'flag.spare_chain_seized', text: '扣下的备用接头已经比过，眼前这一节的开口正对着你。' },
      { if: 'party.belan', speaker: '贝兰', text: '残轴压住底架左角才撑得住。你扳，我给你指出它松的地方。' },
    ],
    choices: [
      // 检定：athletics DC16，is.martial 修正 +2。成功避开抽气，失败 hp -3，主角仍借他收链的时机斩断接头
      { text: '踏进锁圈，斩断连着庙心的血锁',
        check: { skill: 'athletics', dc: 16, mods: [{ if: 'is.martial', n: 2, why: '练熟的贴身步法' }] },
        ok: { text: ['你踏进锁圈，在接头转向你的半息里避过抽气，把刃压在合缝处。希纳加收链，反而替你把接头绷紧，你顺势斩开它。龙影猛地涨回墙上，他的膝盖先软了下去。', RW04_SEAL], effects: [...RW04_WIN], goto: 'rw_05' },
        fail: { text: ['抽气的链擦过你胸口，几乎让你跪下。你一脚踩住链，借希纳加往回收的力把身体送到接头旁，咬牙斩开合缝。龙影涨回墙上，你的伤还在，他握锁的手却再也收不紧了。', RW04_SEAL], effects: ['hp -3', ...RW04_WIN], goto: 'rw_05' },
      },
      // 检定：investigation DC14，party: true，party.belan 修正 +2。成功连底架一起保住，失败 hp -2、一根撑杆折断，钻机主体完好（二-14），主角仍亲手扳杆破锁
      { text: '扳转钻机，用残轴撑开血锁',
        check: { skill: 'investigation', dc: 14, party: true, mods: [{ if: 'party.belan', n: 2, why: '贝兰指出底架受力处' }] },
        ok: { text: ['你把残轴压进底架左角，亲手扳杆，将血锁撑离庙心。希纳加向后收链，你就顺着他的力再转半圈，锁节在轴上崩开，完整的钻机和底架一起留在石座旁。', RW04_SEAL], effects: [...RW04_WIN], goto: 'rw_05' },
        fail: { text: ['你扳得偏了一点，一根撑杆折断，碎片打进手臂。你换手撑住底架，继续把杆扳到底，接头终于被残轴撬开。希纳加退了一步，钻机主体仍完好地卡在架上，坏的是那根撑杆。', RW04_SEAL], effects: ['hp -2', ...RW04_WIN], goto: 'rw_05' },
      },
      // 检定：persuasion DC14，flag.yanhe_heard 修正 +2。成功烟河立刻压低头听，失败 hp -2，仍指认希纳加，烟河震松锁圈
      { text: '让烟河看清锁链另一端是谁',
        check: { skill: 'persuasion', dc: 14, mods: [{ if: 'flag.yanhe_heard', n: 2, why: '烟河认得来人的声音' }] },
        ok: { text: ['你向墙里的龙影报出希纳加的名字，指着他掌心收气的锁头。烟河立刻低头看过来，沿锁身向外一挣，把接头震松。你抢上去抓住松开的链，踩稳石座边缘，将刃送进接缝。', RW04_SEAL], effects: [...RW04_WIN], goto: 'rw_05' },
        fail: { text: ['烟河第一声吼震落了顶上的碎石，你护住额头，仍指着希纳加把话说完。龙影顺着你指的方向俯下来，终于看见收气的人。它一挣，锁圈松开，你带着额角的血迈到接头旁，亲手压住链。', RW04_SEAL], effects: ['hp -2', ...RW04_WIN], goto: 'rw_05' },
      },
      // 大纲写 req: flag.noriko_writ || is.hobgoblin，reqText“带来诺里科管束鬼居的手令，或以命令秩序公民的身份当面下令。”无骰
      { text: '读出诺里科的手令，命希纳加松手', req: 'flag.noriko_writ || is.hobgoblin', reqText: '带来诺里科管束鬼居的手令，或以命令秩序公民的身份当面下令。',
        result: [
          { if: 'flag.noriko_writ', text: '你当众读出诺里科管束鬼居的手令，命希纳加交出锁头。他反说这是庙内的事，命护从来夺令。无面者拦住护从，要他听完元帅的命令，你已经走进他的锁圈。' },
          { if: '!flag.noriko_writ', text: '你报出自己作为命令秩序公民的身份，当面命鬼居交出锁头。希纳加喝令护从赶你出去，无面者拦住他们，明确记下他的抗命。你趁他分神踏进锁圈，扣住接头。' },
          RW04_SEAL,
        ], effects: [...RW04_WIN], goto: 'rw_05' },
    ],
  },

  // ---- §12.4 rw_05：捧心的人
  rw_05: {
    id: 'rw_05',
    title: '捧心的人',
    loc: '天楼庙心室，石座前',
    // 解锁烟河图鉴，此前在 a1_17、a2_16 没有解锁过的在这里补上（二-14）。
    first: ['codex yanhe'],
    text: [
      '松开的吊带滑到石座下，庙心从已经撬歪的位置倾过来。你伸出双手接住它，膝盖被重量压得弯了一点，却没有触地。苍蓝在指间跳了一下，隔了很久才跳第二下，它仍在庙心室里，你还来得及把它送回去。',
      '烟河半个身子探入石室，鳞片擦过顶石，前爪落在你身旁。它先看被捆住的希纳加，再看你托着的心，龙须扫到你的手背。外面的人挤在廊口，谁也不敢代你答话。',
      { speaker: '烟河', text: '捧着我的东西，站在我的河上。跪下。' },
      '你托稳晶体，站直身子。它看着你的膝盖，又把龙首压低了些，等你照做。石座就在身后，座上的凹处还留着庙心搏动过的蓝光。你挪近一步，双手始终没有离开晶体，准备当着它的面把话说完。',
    ],
    choices: [
      // 按 faction 展开三段（§12.3 上表）。不掷骰，不锁职业。先写完动作再设 rw_won
      { text: '捧稳庙心，站着把话说完', result: [
        { if: "faction == 'keep'", text: '你说，你先回去，这次谁来查锁，我来定。烟河将前爪向你挪了半尺，你抱着庙心迎上去，把晶体顶向它探入的身躯。它一寸寸退开，你转身将心按进石座，直到掌下重新有了稳定的搏动，才松开手。' },
        { if: "faction == 'keep'", speaker: '烟河', text: '八千年，第一个站着把我的东西送回来的人。好，你点人，你来查。供奉照送，锁也给我看清。' },
        { if: "faction == 'accord'", text: '你站着提出春汛之约：每年开门一次，由你陪它巡河，两岸照送供奉，它不得淹一亩田。烟河追问两岸是否都会摆供桌，你答应逐处告知。它看了你一会儿，亲口应下，收回前爪。你把仍在跳动的庙心亲手按回石座。' },
        { if: "faction == 'accord'", speaker: '烟河', text: '门到春天就开。你陪我走，岸上的人供我，我也认他们的田界。木林的狐灵出门，不必再为这道结界头痛。' },
        { if: "faction != 'keep' && faction != 'accord'", text: '你告诉它，门外将驻龙令与天楼两家的兵，门闩就用缴下的血锁打。你站着把庙心按回座上，让工匠架起修件的炉子，亲手将断链送入炉中。熔铁打成门闩后，你接过来装在室门上，心周围再没有链。' },
        { if: "faction != 'keep' && faction != 'accord'", speaker: '烟河', text: '锁门的人也守在门外。鬼居不能进来取我的气，换别人也一样。把这句话告诉你那两家的兵，我认。' },
        '石座一下一下传出搏动，烟河退到墙内，室外倾斜的灯架终于不再晃动。你走到廊口，亲口告诉等着的人，心已回座，谁也没有把它带出去。',
      ], effects: ['flag rw_won', 'flag heart_reseated', 'world tide -3', 'quest q_main stage 8'], goto: 'rw_06' },
    ],
  },

  // ---- §12.4 rw_06：它给的名分
  rw_06: {
    id: 'rw_06',
    title: '它给的名分',
    loc: '高庙门前',
    text: [
      '天还没亮，你走出高庙门，外面的人先盯着你的手，确定它已经空了，才问里面怎样。烟河的声音从门后传上来，压过院里所有问话。搬运工停下缠绳，守卫也从街口转过身。',
      { speaker: '烟河', text: '我认这个人。烟河的衣钵，交给{ta}。{pc}，再挑一件事，趁我现在肯听。' },
      '一枚带着苍蓝纹路的凭物落到你掌里，你举给门前的人看。守卫把听到的话写在值夜簿上，搬运工去叫街边还不敢靠近的人。烟河没有催你，它等着听清自己还要答应什么。',
      '证物车已经推到阶下。你逐件核对账册、供词与封签钻机，才让押着希纳加的车跟上。陶景昀和马蒂斯同坐证物车，由守卫看着，他们要在圣岛把刚才说过的话再说一遍。带路的军使握着缰绳，等你选定便出发。',
    ],
    first: ['item +yanhe_token'],
    choices: [
      { text: '让狐祠守夜人走过高庙也不再头痛', result: [
        { speaker: '烟河', text: '守祠的人照管自己的香火，经过我的庙，也准他们好好走过去。' },
        { if: 'party.baiwei', text: '白苇慢慢从龙像前走过去，又停下来等了片刻。她把原本抵着额头的手放下，告诉你疼痛没有回来。' },
        { if: '!party.baiwei', text: '随街坊来的狐祠守夜人试着走过龙像，等了片刻，伸手招呼同伴过来。他们在像前说话，没有再捂住头。' },
        { if: "faction == 'accord'", text: '烟河又说，你们立约时许了狐灵走出木林，如今这份许可连其他高庙的辖域也算在内。' },
        '你收好凭物，登车离开，门口的人还在让新来的守夜人试着走一遍。',
      ], effects: ['flag rw_favor_baiwei'], goto: 'rw_07' },
      { text: '护住东堤柳埠与青浦南禾村的灌渠', result: [
        '你请乡民把两村进水口指给烟河看。它顺着所指之处答应，按农时放水，让清淤的人有地方落脚。乡民记下开闸的日子，还要回去备秧、扶犁，先向你讨了一张好带回村的文书。',
        { if: "party.baiwei && faction != 'accord'", text: '你和白苇商量回程避开哪几座最让她难受的高庙。她自己在图上划了路，仍坐到你身边。' },
        '村里的老人握着文书退开，押车随后出发，车轮经过刚让出的街口。',
      ], effects: ['flag rw_favor_fields'], goto: 'rw_07' },
      { text: '准巡河队向沿岸小灵问路', result: [
        { speaker: '烟河', text: '带着巡河凭证来，先听他们问完。谁借我的名抓灵、收税，谁自己来答我。' },
        '排水沟里浮起一小团蓝光，巡河人蹲下问最近哪处堤脚漏了水，它朝河口晃了两下，带他过去。你让书记把能问什么、不能做什么都记清。',
        { if: "party.baiwei && faction != 'accord'", text: '白苇仍留在车旁，你和她选好回程绕庙的路，避开让她头痛的地段。' },
        '巡河人回来报过堤脚的位置，你才挥手让车队出发。',
      ], effects: ['flag rw_favor_hunters'], goto: 'rw_07' },
    ],
  },

  // ---- §12.4 rw_07：今天签
  rw_07: {
    id: 'rw_07',
    title: '今天签',
    loc: '圣岛议事厅与城外营地',
    date: '1751年6月19日中午',
    text: [
      '天亮前出城的车队在中午抵达圣岛。陆承礼起身看着你，诺里科先验押车封条，冷狐狸追问城外谁还没听到停战的消息。龙影、止震与认人的快报已经到了，你将证物放在桌前，逐条读出和约。',
      { speaker: '{pc}', text: '第一，停火线就是边界，今天签，到天黑为止。第二，鬼居交出龙令境内全部高庙钥匙，由我点人查庙、解锁洗心。诺里科当场下令，庙祝与供词押往中央，请查全境。' },
      { speaker: '{pc}', text: '第三，寇拉希钻在东洲禁绝。戈莫办事处交出图纸、库存，天楼查封，龙令照办。第四，梨花巫女藏在城外的人马，全部撤回木林。' },
      { if: "faction == 'keep'", speaker: '{pc}', text: '第五，九座卫星高庙洗净修好，境内其他腐化庙随后逐座查。我每年带人巡九庙，看守夜、交班和锁位。' },
      { if: "faction == 'accord'", speaker: '{pc}', text: '第五，每年春汛开门，由我陪烟河巡河，两岸供奉，它不淹一亩田。门内由它守，门外由我点人守，狐灵出木林不再头痛。' },
      { if: "faction != 'keep' && faction != 'accord'", speaker: '{pc}', text: '第五，高庙锁门不锁心，龙令与天楼各执半钥，两军共同驻守，合办庙务。我每年同两家守将验锁。' },
      { speaker: '{pc}', text: '第六，三方承认烟河衣钵在我手里，烟河一脉的高庙怎么守，由我说了算。' },
      '你把笔放到三方都够得着的地方。厅外还有亲卫，窗外看得见未收的营旗，谁也没能假装没听清。',
    ],
    choices: [
      // 三次阻拦都不掷骰，处理完留在本场
      { text: '翻开账册，回答诺里科的人选与名分', if: '!flag.rw_noriko_signed', once: true, result: RW07_NORIKO, effects: ['flag rw_noriko_signed'] },
      // 读 gommo_stock_recorded 展示仓内 6 台存货。没有这条记录的，欧德里被当场要求开库，6 台存货在封库时当众点清，同样与售出的 3 台分开
      { text: '摆出钻机，让陶景昀当众说清买卖', if: '!flag.rw_drill_banned', once: true, result: RW07_DRILL, effects: ['flag rw_drill_banned'] },
      // 读 liho_cache_seen（a2_11）、liho_ambush_known（a2_15），两个标记在必经场景必得
      { text: '请两军一起出门，点出藏着的伏兵', if: '!flag.rw_liho_withdrawn', once: true, result: RW07_LIHO, effects: ['flag rw_liho_withdrawn'] },
      // 始终可点。三项都处理过时按钮改为「核对六条，收好三方签名的和约」，只换字。
      // 先按三项未处理状态记 rw_finish_*，再补设三项结果并签约，结果文字按 rw_finish_* 展开未演完的对峙
      { text: '{?flag.rw_noriko_signed && flag.rw_drill_banned && flag.rw_liho_withdrawn:核对六条，收好三方签名的和约|把余下的条件逐条谈完，当众签约}', result: [
        ...RW07_NORIKO,
        ...RW07_DRILL,
        ...RW07_LIHO,
        '日落前，三方签名都落在六条之下，龙令送来首批钥匙，封库回执也已到桌。你交出账册、钻机与构件，收好共审收据。撤兵的人从窗外经过，冷狐狸的随员跟着回来复命。',
        { if: 'party.hansu', text: '韩肃拿伤俘名册同两军约定交接地点，让双方的军医各留一人等候。' },
        { if: 'party.baiwei', text: '白苇站在冷狐狸身旁，看着她亲手收下撤兵回报，终于知道这封信没有再被别人拦走。' },
      ], effects: [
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
    text: [
      '和约副本带回天楼时，街边的铺子正一间间开门。高庙院里还停着昨夜封街的车，行会拆下横杆，改装种粮。鳝鱼田的农户赶来问能不能补种，你让他们先去粮仓领种，枯掉的秧须拔净，再等灌渠通水。',
      '桌左摆着陆承礼的查封回执，桌右是诺里科的查庙令。希纳加已押往中央，供词跟着送去，陶景昀仍要担盗庙的责任。你核过和约副本上六条俱全，把它收入行囊，让等着开工的两方匠班先报姓名。',
      { if: 'flag.guild_key_returned', text: '你把行会钥匙交还值夜人，他在原来登记许可的那一行添了归还日期，再把钥匙挂回门内。' },
      '院内陆续摆起几张小桌，军医在一边核伤俘，匠工在另一边验拆解件。你可以把同行者一直要办的事逐项办妥，也可以先带人查庙。每张桌上的人都等实际交接，没人只凭和约上的一句话就在自己的名册上划去名字。',
    ],
    first: ['item +pact_copy', { if: 'item.guild_key', then: ['item -guild_key', 'flag guild_key_returned'] }],
    choices: [
      { text: '沈砚：把核实的维护方法交给两方共同指定的匠班', if: 'party.shenyan && !flag.shenyan_left', once: true,
        result: [
          '你请两方共同指定的匠班到桌前，让沈砚打开已经核实的维护记录。匠工当面问哪条锁不能碰，他带他们逐处辨认，最后将可抄阅的本子留在他们手里。',
          { speaker: '沈砚', text: '下去担风险的人，得自己看得懂。以后有一处不符，就回来找我，我们再查。' },
        ], effects: ['flag shenyan_records_open', 'flag shenyan_task_done', 'quest q_shenyan done'] },
      // 文字按有无 rw_favor_baiwei 写她的身体状况
      { text: '白苇：当众确认她以自己的名字守祠', if: 'party.baiwei && !flag.baiwei_left', once: true,
        result: [
          '你请两方书记把守祠名册摊开。白苇自己写上名字，说明愿守哪座祠、不接受谁替她作回归的决定。书记把这一行读给到场的人听，盖印留册。',
          { if: "flag.rw_favor_baiwei || faction == 'accord'", text: '她随后走过院里的龙像，停下来听你说下一程的事。她没有再去揉额头，也没有急着退回门外。' },
          { if: "!flag.rw_favor_baiwei && faction != 'accord'", text: '靠近龙像时，她仍疼得闭了一下眼。你让人把桌移到阴影外，她缓过来，亲自核对自己的名字。以后行路还要绕开几处庙，她已经能决定跟谁走。' },
          { speaker: '白苇', text: '这里写白苇就够了。祠里的香火我来管，要去哪里，我会自己说。' },
        ], effects: ['flag baiwei_kept_self', 'flag baiwei_task_done', 'quest q_baiwei done'] },
      { text: '韩肃：按名册把双方在押伤俘交到军医手里', if: 'party.hansu && !flag.hansu_left', once: true,
        result: [
          '你陪韩肃把双方在押伤俘逐名点出，叫到的人由原押送者送到对方军医手里。担架过门时，守卫照刚划明的撤兵通道放行，缺的一人也从医舍找到了。两边军医在名册上签收，他才合上簿子。',
          { speaker: '韩肃', text: '名字都对上了，人也到他们手里了。今天这本我自己送回去。' },
        ], effects: ['flag hansu_prisoners_returned', 'flag hansu_task_done', 'quest q_hansu done'] },
      { text: '贝兰：先留证，再登记拆解库存，改做水泵', if: 'party.belan && !flag.belan_left', once: true,
        result: [
          '你让共审的人先为库存留样、留图，再准贝兰登记拆解。寇拉希部件继续封存，普通轴杆和齿轮逐件划作水泵用料。第一组泵轴装到试架上时，他转了一圈，确认没有再接上那种钻头。',
          { speaker: '贝兰', text: '这几根还能用，接水轮就行。每件从哪台拆的，我都给你记着，查起来不会少。' },
        ], effects: ['flag belan_task_done', 'quest q_belan done'] },
      { text: '安排查庙，去巡第一座庙', result: '你按名单点齐维护者，让军使先送查庙令，自己带着他们出城。种粮车从另一条路往鳝鱼田去，院里没办完的个人事项留给当事人继续安排。', effects: ['quest q_main done'], goto: 'rw_09' },
    ],
  },

  // ---- §12.4 rw_09：每年都要来
  rw_09: {
    id: 'rw_09',
    title: '每年都要来',
    loc: '九庙与烟河沿岸', date: '1752年至1781年',
    text: [
      '1752年春，你按名单带人查完九座卫星高庙。最初四座庙里的血锁已经逐条解开，腐化的庙心洗回苍蓝，天楼石龙九槽全亮，庙心仍在原座搏动。曾经来不及救的田没有被从簿上抹去，维护者另记下补种的收成。',
      { if: "faction == 'keep'", text: '你在每座庙查守夜、交班和接头，再带新来的人认一次不能碰的锁。龙令境内别处的腐化庙也照名单逐座洗净，网比1700年以来的任何时候都结实。' },
      { if: "faction == 'accord'", text: '春汛到了，门里的烟河等着你，门外的人已摆好供桌。你点过各段田界，叫守门人把门闩抬开，准备陪它走完这一年的河岸。' },
      { if: "faction != 'keep' && faction != 'accord'", text: '龙令与天楼的守将各取半钥，在你面前合验封门。两军合办的庙务衙门已收齐九处交班簿，锁留在门上，庙心周围空着。' },
      '到1761年，当年扶撑杆的学徒成了领班，带新工匠来向你认门。中央照证据查遍境内高庙，抽气的看庙人逐一受审，鬼居没有借灵乱独立。',
      '1771年，两边守将已经换过几轮。新人上任，先从匣里取出1751年的和约，再随你走到自己负责的门前，核过姓名才接钥。',
      { if: 'is.immortal', text: '1781年，旧友的头发已经白了，你的面容没有变。你把巡行的日子提前，留足他们走石阶要花的时间，新一班人照约来到门前。' },
      { if: '!is.immortal', text: '1781年，你上石阶也要扶一下栏杆。新一班人放慢脚步等你，你把每处名字重新念过，年长的领班纠正了一个新抄错的字。' },
      { if: 'flag.rw_favor_baiwei', text: '每年都有狐祠守夜人经过高庙，停下问路，不必忍痛跑过门前。' },
      { if: 'flag.rw_favor_fields', text: '柳埠与南禾村每年按农时开渠，孩子接过父辈的锹，继续清淤种田。' },
      { if: 'flag.rw_favor_hunters', text: '巡河队每年拿凭证向小灵问路，听过回答便致谢离开，没有人借此收税。' },
    ],
    first: [
      'unflag gem_damaogong_out', 'unflag gem_jiantsiang_out', 'unflag gem_jianxusi_out',
      'unflag gem_shanyutian_out', 'unflag gem_lanjincun_out', 'unflag gem_yanzhong_out',
      'unflag gem_luoyip_out', 'unflag gem_zyugok_out', 'unflag gem_lamwun_out',
      // §4.7、裁定 2：九槽全亮，结界设为 9
      'world wards =9',
    ],
    choices: [
      // 阵营按钮分别显示，条件互斥且至少一项必有，都去 rw_end，没有检定。护庙“再巡一遍”另 +1 结界（§4.7）
      { text: '带下一班人再巡一遍', if: "faction == 'keep'", result: '你带下一班人沿九座庙再走一遍，让他们自己指出该查的接头。最后一处看完，他们已能互相核对，不必句句等你提醒。交班簿照常留在守夜人够得着的地方。', effects: ['world wards +1'], goto: 'rw_end' },
      { text: '开门，陪它沿河走完', if: "faction == 'accord'", result: '你打开门，陪烟河沿岸巡行。它受过两岸的供奉，贴着田埂走过，水没有漫进一亩田。回到庙门时，它问明年还是不是这个日子，你照约答应，守门人便记下日期。', goto: 'rw_end' },
      { text: '验过锁，写下两方交接的名字', if: "faction != 'keep' && faction != 'accord'", result: '你验过门闩，请两方新旧守将同时报出名字。四人核对后签在同一页，两半钥匙各自归匣，双方的兵接了岗。封门没有打开，室内的庙心仍按原来的节律搏动。', goto: 'rw_end' },
    ],
  },

  // ---- §12.4 rw_end：庙心（§10.3 五段）
  rw_end: {
    id: 'rw_end',
    title: '庙心',
    loc: '烟河两岸', date: '1751年至1783年',
    text: [
      '灵乱没有发生。1751年，你在天楼庙心室接住那颗仍活着的心，站着答过烟河，亲手将它按回石座。次日，六条和约在圣岛签定，边界照停火线划明，伏兵撤回木林，查庙与禁钻令发了出去。',
      { if: "faction == 'keep'", text: '结界网是你在1751年重新接上的，后来没有再垮。每年你带人巡九庙，新守夜人接过前人的簿子，连同那些不能认错的锁位一起学会。' },
      { if: "faction == 'accord'", text: '门是你在1751年开的，后来每年开一次，没有出过事。烟河受两岸供奉，依约陪你巡河，没有淹过一亩田，木林的狐灵也能出门走动。' },
      { if: "faction != 'keep' && faction != 'accord'", text: '锁是你在1751年上的，后来没有人打开过，东洲也没有一座高庙再被钻穿。两家的兵在同一处交班，钥匙各守一半，庙心周围一直没有血链。' },
      '鳝鱼田枯过的稻子经补种恢复。天楼没有被围，也没有欠下围城的外债，1759年两岸照常收稻，原会死在大水与饥荒中的四百多万人活着。中央依证据查庙，鬼居的庙祝不能再借职务抽气。',
      { if: 'flag.rw_favor_baiwei', text: '狐祠守夜人经过高庙时不再头痛，他们会在门前停下，给值夜的人留一份香。' },
      { if: 'flag.rw_favor_fields', text: '柳埠与南禾村按农时得到渠水，收成仍靠各家耕作，进水口一直有人照管。' },
      { if: 'flag.rw_favor_hunters', text: '沿岸小灵肯听巡河队问路，河边的人渐渐知道这份凭证能做什么，也知道它不能拿来抓灵收税。' },
      { if: 'party.shenyan && flag.shenyan_task_done', text: '沈砚留下的维护记录放在匠班能查阅的地方，后来还添了新人的修正。' },
      { if: 'party.baiwei && flag.baiwei_task_done', text: '白苇以自己的名字守祠，名册上没有替她决定回归的人。' },
      { if: 'party.hansu && flag.hansu_task_done', text: '韩肃收好的伤俘名册逐人签过交接，曾被划作失踪的人也回到了军医手里。' },
      { if: 'party.belan && flag.belan_task_done', text: '贝兰拆下的普通构件装进水泵，查证的留样仍封在库中。' },
      '人们把那一夜叫作“龙探头”，称你为烟河选中的人。你只管庙和河，不称王、不收税、不带兵。到了1783年，孩子在庙里看过留下的血锁证物，回家问长辈，当年龙探头时，那个捧心的人为什么没有跪。',
    ],
    // codex rending 与 flood_1759 在 rw_end 解锁（§15.2、二-14），灵乱条目只写本局灵乱没有发生，大水条目只写大水被避免
    first: ['level 6', 'codex rending', 'codex flood_1759'],
    ending: 'heart',
  },
};
