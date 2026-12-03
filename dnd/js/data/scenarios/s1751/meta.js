// s1751 / meta.js：《庙心》除场景以外的全部定义。内容取自 BIBLE.md，节号见各段注释。
// 后日谈卡片照 §10.5、§10.6 写成正文，同一张卡的路线变体用条件段落或内联条件。

// ---- 章节跳转用的补齐效果（作弊菜单“跳到章节”）。按大纲里一条不出错的默认走法设值。
// 只用 plan.json 登记过的标记，不发任务物品（物品由 items.js 定义，还没有写）。

const JOIN_ALL = [
  'flag met_shenyan', 'flag met_baiwei', 'flag met_hansu', 'flag met_belan',
  { if: '!party.shenyan && !flag.shenyan_left', then: ['companion +shenyan', 'quest q_shenyan start'] },
  { if: '!party.baiwei && !flag.baiwei_left', then: ['companion +baiwei', 'quest q_baiwei start'] },
  { if: '!party.hansu && !flag.hansu_left', then: ['companion +hansu', 'quest q_hansu start'] },
  { if: '!party.belan && !flag.belan_left', then: ['companion +belan', 'quest q_belan start'] },
];

// 第一幕 a1_01 到 a1_20：三座第一幕的庙都办妥（不加固），认识并带上四个同伴。
const ACT1_TO_A20 = [
  'level 3', 'quest q_main start', 'quest q_main stage 2',
  'var works_time =4', 'var temples_saved =3', 'var reinforced =0', 'var unhandled =0',
  'flag temple_lanjincun_resolved', 'flag temple_lanjincun_secured',
  'flag temple_yanzhong_resolved', 'flag temple_yanzhong_secured', 'flag a1_yanzhong_workers_safe',
  'flag temple_luoyip_resolved', 'flag temple_luoyip_secured',
  'flag a1_tao_intermediary', 'flag a1_patrol_protocol', 'world truce =6',
  'quest q_temples start', 'quest q_temples stage 2', 'quest q_conspiracy start',
  'codex tianlou', 'codex high_temples', 'codex temple_heart', 'codex ward_network', 'codex genchu', 'codex azjakuma',
  'codex high_philosophy', 'codex yinquan', 'codex dragon_command', 'codex wuhyun', 'codex korashi', 'codex korashi_drill',
  'codex devouring_path', 'codex international_gommo',
  'codex temple_damaogong', 'codex temple_jiantsiang', 'codex temple_jianxusi', 'codex temple_lanjincun',
  'codex temple_yanzhong', 'codex temple_luoyip',
  ...JOIN_ALL,
];

// 第一幕收尾 a1_21、a1_22：鳝鱼田被套锁，第四颗灭，带走血锁残段。
const ACT1_END = [
  ...ACT1_TO_A20,
  'level 4', 'flag fourth_temple_corrupted', 'flag gem_shanyutian_out', 'world wards =4',
  'flag chain_lead', 'quest q_main stage 3', 'quest q_temples stage 3', 'quest q_conspiracy stage 2',
  'codex temple_shanyutian',
];

// 第二幕到 a2_18 为止：朱阁、林垣都办妥，查清买主，拿到行会钥匙和手令。
const ACT2_TO_A18 = [
  ...ACT1_END,
  'level 5',
  'flag temple_zyugok_resolved', 'flag temple_zyugok_secured', 'flag temple_lamwun_resolved', 'flag temple_lamwun_secured',
  'var works_time =2', 'var temples_saved =5',
  'flag debt_buyer_known', 'flag buyer_public_testimony', 'flag guild_key', 'flag noriko_writ',
  'flag hansu_prisoners_returned', 'flag shenyan_records_open', 'flag liho_cache_seen', 'flag liho_ambush_known',
  'flag raider_route_known', 'flag old_tunnel_known', 'flag gommo_stock_recorded',
  'quest q_temples stage 4', 'quest q_conspiracy stage 4',
  'quest q_shenyan stage 2', 'quest q_baiwei stage 2', 'quest q_hansu stage 2', 'quest q_belan stage 2',
  'codex shengdao', 'codex noriko', 'codex holi', 'codex faceless', 'codex maidens', 'codex temple_zyugok', 'codex temple_lamwun',
];

// 正史那一夜 a2_19 到 a2_22：亲手断锁，庙心出室死去，圣岛遇袭。
const ACT2_CANON_END = [
  ...ACT2_TO_A18,
  'level 6', 'quest q_main stage 4', 'quest q_temples done', 'quest q_conspiracy done',
  'flag first_lock_cut', 'flag heart_stolen', 'flag heart_dead', 'flag heart_transfer_witnessed', 'flag chamber_workers_saved',
  'flag network_collapsed', 'flag shengdao_attacked', 'codex yanhe',
];

// 第三幕全程：白苇保留自己，林垣修复，三笔债都省下，大水按高档救援。
const ACT3_END = [
  ...ACT2_CANON_END,
  'level 8', 'world wards =2', 'world tide =8', 'world truce =3', 'world folk =4',
  'flag huszien_reunited', 'flag lingyuk_founded', 'flag tianlou_besieged', 'flag four_mothers_ruled',
  'flag baiwei_kept_self', 'flag baiwei_task_done', 'quest q_baiwei done',
  'flag lamwun_restored', 'flag belan_task_done', 'quest q_belan done',
  'flag shenyan_task_done', 'quest q_shenyan done',
  'var debt =50', 'var debt_saved =50', 'flag debt_convoy_saved', 'flag debt_accounts_saved', 'flag debt_local_saved',
  'flag deadheart_tracks', 'flag flood_staging_ready', 'flag rescue_dyke',
  'flag flood_happened', 'flag flood_cause_known', 'flag flood_dongdi_saved', 'flag flood_qingpu_saved',
  'flag famine_recorded', 'flag flood_testimony_kept',
  'flag hansu_task_done', 'quest q_hansu done', 'flag dragon_at_chatzin',
  'quest q_main stage 6',
  'codex huszien', 'codex rending', 'codex spirit_hunters', 'codex triarchy', 'codex four_mothers', 'codex flood_1759', 'codex chatzin',
];

export const META = {
  id: 's1751', era: 1751, title: '庙心', coin: '钱',
  startDate: '1750年12月12日',

  // §1.3 引子三段
  intro: [
    '1750 年冬，烟河入海口的港城天楼。码头上还在卸冬粮，城门口已经换上了停火的告示。龙令，也就是命令秩序在东部的令军，驻在城外，正同天楼讲和。学士坊每天都在改会谈名单，谁也不愿在这个时候添一桩案子。',
    '天楼城中心的高庙里镇着烟河的大灵。高庙地下有一条石龙，它身上的九颗宝石各对应一座远近不一的卫星高庙，如今只剩六颗还亮着。负责巡庙的人已经把消息送上去三次，回话始终是等和谈结束再说。',
    '龙令的使团里来了一个三米高的随员，是鬼居派来看庙的有角食人魔。他站在高庙外门，报出自己的名字：希纳加·卡西拉。他看不见地下的石龙，却说得出灭掉的是哪三颗。',
  ],

  // §4.1 四条局势
  tracks: [
    { key: 'wards', name: '结界', desc: '烟河一脉的结界还剩几分。灵乱以前表示这段结界网有多完整，灵乱以后表示还能庇护地方的高庙力量。数值升高不等于天楼复原。', start: 5, min: 0, max: 10, labels: ['断裂', '残弱', '勉力支撑', '稳固', '严密'] },
    { key: 'tide', name: '灵潮', desc: '灵在人间闹得多凶，数值越高越糟。外交争执、盗匪抢劫和普通战斗不会直接改变它。', start: 3, min: 0, max: 10, labels: ['平息', '微动', '纷扰', '横行', '失控'] },
    { key: 'truce', name: '和议', desc: '前两幕是龙令和天楼能不能守住停火。第三幕起是这两家还肯不肯一起应对灵域和灾害。', start: 5, min: 0, max: 10, labels: ['翻脸', '猜忌', '停火', '协作', '守约'] },
    { key: 'folk', name: '民生', desc: '城里和乡下的人有没有粮吃、有没有地方住、能不能恢复生产。救下一处能改善一档，抹不掉整个地区的灾难。', start: 5, min: 0, max: 10, labels: ['饥馑', '困顿', '维持', '安定', '丰足'] },
  ],

  // §4.5 六方声望
  reputations: [
    { key: 'tianlou', name: '天楼', desc: '天楼共和国的官署、行会和学士坊。看重城市自治、库粮和信誉。', start: 0 },
    { key: 'dragon', name: '龙令', desc: '命令秩序在东部的令军。看重军令、袍泽、供给和能兑现的约定。', start: 0 },
    { key: 'yinquan', name: '隐泉／灵域', desc: '隐泉共和国，灵乱以后改称灵域。看重狐灵的自由、木林的安全和梨花巫女的权力。', start: 0 },
    { key: 'commons', name: '乡民', desc: '烟河两岸种田、守堤的人。看重稻田、堤岸、住处和家人。', start: 0 },
    { key: 'cannorians', name: '坎诺人', desc: '天楼的坎诺商馆、戈莫办事处和靠器械吃饭的人。看重合同、器械买卖、生计和名声。', start: 0 },
    { key: 'spirits', name: '诸灵', desc: '烟河沿岸的大小诸灵。看重供奉、自由，以及许下的话有没有兑现。', start: 0 },
  ],

  // §5 出身。初灭三庙的宝石标记初值为真（§4.2、§14.2），放在三个出身的 start.flags 里设。
  origins: [
    {
      id: 'keeper', name: '守庙人', region: '天楼 · 天楼高庙', nationName: '天楼',
      blurb: '你替天楼高庙巡地下的廊道，或跟行会的师傅修那些已经没人读得懂的机关。石龙上每一颗宝石对应一座远处的庙。三颗灭掉之后，你按规矩报了上去。使团进城那天，一个被挡在外门的人把三座庙的名字全说对了。',
      tags: ['地下巡查', '行会熟人', '九槽'],
      startScene: 'p_keeper_01',
      start: { rep: { tianlou: 1, commons: 1 }, world: {}, flags: ['origin_keeper', 'gem_damaogong_out', 'gem_jiantsiang_out', 'gem_jianxusi_out'], items: { healing_potion: 1, bandage: 2 }, gold: 70 },
    },
    {
      id: 'hunter', name: '猎灵人', region: '坚墙 · 高庙外围村落', nationName: '烟州',
      blurb: '还很少有人把你的营生叫猎灵。村子请你来，是因为稻子一夜枯死，屋里有人被看不见的手推醒。你沿着蓝雾走到龙令治下的坚墙高庙。看庙的人请你喝茶，带你看了大半座地下，只不许你再往下走。',
      tags: ['蓝雾', '乡间雇主', '少有人知的行当'],
      startScene: 'p_hunter_01',
      start: { rep: { commons: 1, spirits: 1 }, world: {}, flags: ['origin_hunter', 'gem_damaogong_out', 'gem_jiantsiang_out', 'gem_jianxusi_out'], items: { healing_potion: 1, antidote: 1 }, gold: 70 },
    },
    {
      id: 'wuhyun', name: '武勋', region: '剑虚寺 · 龙令辎重营', nationName: '龙令',
      blurb: '你在龙令军中当过兵，知道哪些话可以省，哪些承诺不能省。这个冬天你奉命到剑虚寺押一批寇拉希回营。货少了，交货的人却说数目没有错。那些未交的黑石就在庙里，你看见有人把它打成了锁链。',
      tags: ['守约', '军营', '停火使团'],
      startScene: 'p_wuhyun_01',
      start: { rep: { dragon: 1, commons: 1 }, world: {}, flags: ['origin_wuhyun', 'gem_damaogong_out', 'gem_jiantsiang_out', 'gem_jianxusi_out'], items: { healing_potion: 1, bandage: 2 }, gold: 70 },
    },
  ],

  // §6 阵营，三个出身都可选
  factions: [
    {
      id: 'keep', name: '护庙', motto: '把庙守住，让庙外的人活下去。',
      blurb: '你知道结界伤灵，也知道这层石头护住了不会法术的人。你见过枯田，替墙外的人找过水，亲手扶过裂开的座基。你要把庙守住。',
      tags: ['高庙', '乡民'],
      start: { rep: { tianlou: 1, commons: 1 }, world: {}, flags: [] },
    },
    {
      id: 'accord', name: '共约', motto: '让灵把话说完，再立双方都守的约。',
      blurb: '你认为烟河有资格讲清自己要什么，村民的恐惧也该摆到它面前。你先听完两边的话，再立一份双方都得守的约。',
      tags: ['听灵', '立约'],
      start: { rep: { spirits: 1, yinquan: 1 }, world: {}, flags: [] },
    },
    {
      id: 'steel', name: '铁律', motto: '说清谁负责，把承诺做成守得住的规矩。',
      blurb: '你尊重河灵的力量，却不向它求权。你看重龙令守约，也看重天楼能自己组织城防。你要把每一个承诺写成谁也绕不开的规矩。',
      tags: ['守约', '问责'],
      start: { rep: { dragon: 1, tianlou: 1 }, world: {}, flags: [] },
    },
  ],

  // §7 预设人物，六维是已含种族加值的最终值（§7.1）。预设的头像和六维不和任何同伴相同（§7.3）。
  // 英文名（§3.2 第139至144条）：Gu Qinghe、Tobin Whistlewheel、Kamala Whitestripe、Aru Quickclaw、Zheng Yan、Naron Dragonborn。
  premades: [
    {
      id: 'pre_qinghe', name: '顾清禾', gender: 'f', race: 'human', subrace: 'yan', cls: 'wizard', subclass: 'wizard_council', background: 'acolyte',
      abil: { str: 8, dex: 15, con: 13, int: 16, wis: 13, cha: 10 },
      profs: ['arcana', 'history', 'religion', 'insight'],
      portrait: 'gen_human_mage_f',
      blurb: '她每天巡视的庙，开始向她隐瞒事情。',
      bio: '顾清禾二十六岁，在天楼高庙做过抄录和夜巡，学过用法术辨认石壁里的裂隙。三颗宝石熄灭以后，她发现负责誊写的人把熄灭的日子写早了一个月。值夜的同伴可能要为这份记录受罚，她决定追查。',
      tags: ['施法者', '守庙'],
      origins: ['keeper'],
    },
    {
      id: 'pre_tobin', name: '托宾·哨轮', gender: 'm', race: 'gnome', subrace: 'cliff_gnome', cls: 'artificer', subclass: 'artificer_inventor', background: 'artisan',
      abil: { str: 8, dex: 14, con: 14, int: 17, wis: 12, cha: 10 },
      profs: ['arcana', 'nature', 'sleight', 'investigation'],
      portrait: 'gnome_natural_scientist',
      blurb: '他修得好水车，却不肯再替人遮住地下的异响。',
      bio: '托宾八十四岁，祖辈迁到天楼，他在本地行会学会了拆装传动机构。戈莫的商馆招过他当有薪学徒，他没有去，留下来守庙。他把九槽当成一套需要读懂的警报，还不知道警报后面关着谁。',
      tags: ['侏儒', '奇械'],
      origins: ['keeper'],
    },
    {
      id: 'pre_kamala', name: '迦摩罗·白纹', gender: 'f', race: 'harimari', subrace: 'serene_harimari', cls: 'ranger', subclass: 'ranger_falah', background: 'hunter',
      abil: { str: 14, dex: 15, con: 13, int: 8, wis: 15, cha: 10 },
      profs: ['animal', 'nature', 'perception', 'survival', 'stealth'],
      portrait: 'harimari_navigator_f',
      blurb: '她能追上害人的蓝雾，却找不到让乡民安心的价钱。',
      bio: '迦摩罗三十三岁，母亲在烟河沿岸行医，父亲给商队带路。她平时替村子赶走食仓里的小灵、找回走失的牲口，这次接的活却是整片稻田一夜枯死。村里人只想知道，来年还能不能种稻。',
      tags: ['虎人', '弓手'],
      origins: ['hunter'],
    },
    {
      id: 'pre_aru', name: '阿鲁·巧爪', gender: 'm', race: 'kobold', subrace: 'goldscale', cls: 'rogue', subclass: 'rogue_shadowhand', background: 'criminal',
      abil: { str: 8, dex: 17, con: 13, int: 14, wis: 12, cha: 11 },
      profs: ['sleight', 'perception', 'investigation', 'acrobatics', 'stealth', 'deception'],
      portrait: 'goldscale_kobold_spymaster',
      blurb: '他替人找失物，如今要找的是让一村人失去收成的原因。',
      bio: '阿鲁二十九岁，是金鳞狗头人，在天楼郊外到罗邑的商路上长大。他早年给收账人认门，后来替乡民找被小灵藏走的农具。蓝雾穿过一条人钻不过去的沟，他钻进去，看见雾从铺得整整齐齐的旧石道里涌出来。',
      tags: ['狗头人', '潜行'],
      origins: ['hunter'],
    },
    {
      id: 'pre_zhengyan', name: '郑衍', gender: 'm', race: 'human', subrace: 'yan', cls: 'fighter', subclass: 'fighter_company', background: 'soldier',
      abil: { str: 15, dex: 15, con: 13, int: 9, wis: 13, cha: 10 },
      profs: ['perception', 'insight', 'athletics', 'intimidation'],
      portrait: 'gen_human_knight_m',
      blurb: '他替龙令守过停火线，现在要弄清被押运的东西用在了谁身上。',
      bio: '郑衍三十八岁，烟州人，随武勋兵受训，天楼之门战役以后护送过伤员。他坚持交接有人签收、伤俘有人照看。这一趟押运少了一批寇拉希，他开始追问这些东西去了哪里。',
      tags: ['简单上手'],
      origins: ['wuhyun'],
    },
    {
      // 纳隆·龙裔，英文 Naron Dragonborn（大地精名表里没有字母 l）。id 不改。
      id: 'pre_nalon', name: '纳隆·龙裔', gender: 'm', race: 'hobgoblin', cls: 'fighter', subclass: 'fighter_knight', background: 'soldier',
      abil: { str: 15, dex: 13, con: 16, int: 8, wis: 13, cha: 10 },
      profs: ['history', 'survival', 'athletics', 'intimidation'],
      portrait: 'hobgoblin_commandant',
      blurb: '他有权命令庙祝，尚未学会判断庙祝递来的解释。',
      bio: '纳隆四十一岁，是统带武勋兵的大地精旗官。他凭公民身份可以命令鬼居的庙祝开库、交账，庙祝也会照字面办事，把真正要藏的东西藏在合法的看庙差事后面。命令有力量，可是代替不了知识。',
      tags: ['大地精', '简单上手'],
      origins: ['wuhyun'],
    },
  ],

  // §8.1 四个同伴。白苇、韩肃、贝兰的头像已和预设错开（裁定 4）。
  companions: {
    shenyan: {
      id: 'shenyan', name: '沈砚', gender: 'm', race: 'human', subrace: 'yan', cls: 'wizard', subclass: 'wizard_council',
      abil: { str: 8, dex: 14, con: 14, int: 16, wis: 13, cha: 10 },
      profs: ['arcana', 'history', 'investigation', 'insight'],
      equip: { weapon: 'quarterstaff', armor: null, offhand: null, trinket: null },
      portrait: 'gen_human_mage_m',
      blurb: '学士坊派来整理巡庙旧档的年轻宦官书记，二十四岁。他会辨认遮住字迹的幻术，习惯把纷争拆成可以查验的事实。他想知道，每天维护高庙的人该不该知道自己在维护什么。',
    },
    baiwei: {
      id: 'baiwei', name: '白苇', gender: 'f', race: 'human', subrace: 'yan', cls: 'warlock', subclass: 'warlock_archfey',
      abil: { str: 8, dex: 15, con: 13, int: 11, wis: 13, cha: 15 },
      profs: ['arcana', 'nature', 'religion', 'deception'],
      equip: { weapon: 'dagger', armor: 'leather', offhand: null, trinket: null },
      portrait: 'halessi_court_mage_f',
      blurb: '从木林狐祠出走的守夜人，看上去二十五岁上下，自称守过四十多年的夜。她是一片能维持人形的狐灵，懂得怎样同灵说话。结界一加强她就头痛。她想让自己的声音继续属于自己。',
    },
    hansu: {
      id: 'hansu', name: '韩肃', gender: 'm', race: 'human', subrace: 'yan', cls: 'fighter', subclass: 'fighter_company',
      abil: { str: 15, dex: 14, con: 14, int: 9, wis: 13, cha: 10 },
      profs: ['athletics', 'intimidation', 'perception', 'survival'],
      equip: { weapon: 'longsword', armor: 'chain_mail', offhand: 'shield', trinket: null },
      portrait: 'gen_human_rogue_m',
      blurb: '从天楼之门一路打下来的武勋老兵，四十四岁。他认得龙令每一种传令声，答应送到停火线的人一定送到。他随队是为了查清寇拉希交接里被人借走的军名。',
    },
    belan: {
      id: 'belan', name: '贝兰·芬里克', gender: 'm', race: 'gnome', subrace: 'cliff_gnome', cls: 'artificer', subclass: 'artificer_inventor',
      abil: { str: 8, dex: 15, con: 13, int: 17, wis: 12, cha: 10 },
      profs: ['arcana', 'investigation', 'sleight', 'nature'],
      equip: { weapon: 'wand', armor: 'scale', offhand: 'shield', trinket: 'gnomish_spectacles' },
      portrait: 'gnome_trader',
      blurb: '八十八岁的山崖侏儒，给戈莫的承包队修过钻机，也跟盗庙的人下过高庙。他知道早年试钻留下的旧道，其中一条洞口就在天楼城里。他想把自己当年帮着破坏的东西讲清楚。',
    },
  },

  // §15.1 七项任务。q_main 第 8、9 项是改写线专用（§15.1 表后说明）。
  quests: {
    q_main: {
      title: '庙心',
      desc: '查清高庙的变化，在庙心停止跳动以前作出决定。',
      stages: [
        '把你发现的问题带到天楼。',
        '查九颗宝石为何变暗。',
        '沿血锁或盗庙人的线索找到那一夜。',
        '赶到庙心室，阻止套灵。',
        '在灵乱中保护还能保护的地方。',
        '追踪庙祝手中的死庙心。',
        '从汊津回天楼，截断最后一套血锁。',
        '把保住庙心的消息带到圣岛。',
        '让各方兑现立下的誓。',
      ],
      doneText: '庙祝的图谋已经由你亲手终结。',
    },
    q_temples: {
      title: '九槽',
      desc: '九颗宝石各对应一座高庙，记清哪一颗灭了、哪一颗只是变暗。',
      stages: [
        '对照石龙，记下哪几颗宝石灭了、哪几颗还亮。',
        '安排三处巡修，工期有限。',
        '第四颗已灭，继续处理朱阁和林垣。',
        '五处可及庙已结算，把结果带回天楼。',
      ],
      doneText: '你已经确定九庙的状态。',
    },
    q_conspiracy: {
      title: '钻头与血锁',
      desc: '沿军需缺额、赌债和钻机的去向找出是谁把几件事接在一起。',
      stages: [
        '查清军需缺额、赌债和钻机之间有什么联系。',
        '查血锁的买家或盗庙人的去向。',
        '查明从哪里进入高庙。',
        '把旧钻道与城外入口画到一张图上。',
      ],
      doneText: '你查清了：庙祝要借庙心套住烟河，抽它的气。',
    },
    q_shenyan: {
      title: '档案给谁看',
      desc: '帮沈砚把高庙技术记录交给会承担责任的人。',
      stages: [
        '沈砚在整理巡庙旧档。他想知道，这些维护记录该交给谁。',
        '核实过的维护记录已经交给承担风险的人。往后还有别的凭证需要经得起查。',
      ],
      doneText: '原始的维护记录和救济凭证，承担责任的人都查得到了。',
    },
    q_baiwei: {
      title: '一个名字',
      desc: '听白苇决定自己与狐仙的关系，保护她说出这个决定的资格。',
      stages: [
        '白苇离开了木林的狐祠。结界加强时，她会头痛。',
        '让她当面回答巫女。',
        '她决定继续用自己的名字。还会有人来要她回去。',
      ],
      doneText: '白苇保住了自己的名字和说话的资格。',
    },
    q_hansu: {
      title: '退路',
      desc: '韩肃要求给伤员、俘虏和仍在走的人留一条真正能用的路。',
      stages: [
        '韩肃答应过把登记在册的人送回去，也要查清寇拉希交接里被借走的军名。',
        '伤俘已经按约交还。往后还会有人需要一条退路。',
      ],
      doneText: '伤员、俘虏和逃难的人，都有了一条真正能走的路。',
    },
    q_belan: {
      title: '手艺的去处',
      desc: '让贝兰把他会造的东西用在不再伤害高庙的地方。',
      stages: [
        '贝兰替戈莫修过钻机，也跟盗庙的人下过高庙。他想把这些事讲清楚。',
        '城里的旧钻道已经公开。他的手艺接下来用在哪里，还没有定。',
      ],
      doneText: '贝兰的手艺用在了修庙和地面工程上，他不再替人造破结界的钻头。',
    },
  },

  // 作弊菜单“跳到章节”。章节名和各段第一个场景的 chapter 一致（大纲各段首场“执行与进入”的写法）。
  chapters: [
    { title: '序章 · 守庙人', note: '1 级，一个人。你在天楼高庙巡夜，石龙上第三颗宝石刚刚黑下去，你得先把殿里的人清出去。', scene: 'p_keeper_01', if: "origin == 'keeper'" },
    { title: '序章 · 猎灵人', note: '1 级，一个人。坚墙高庙附近的村子请你来，查清稻子为什么一夜枯死。', scene: 'p_hunter_01', if: "origin == 'hunter'" },
    { title: '序章 · 武勋兵', note: '1 级，一个人。你押最后一车寇拉希去剑虚寺，卸货以前要把每一件货点清。', scene: 'p_wuhyun_01', if: "origin == 'wuhyun'" },
    {
      title: '第一幕 · 九槽', note: '2 级。1750 年 12 月 20 日，你到了天楼，要查清九颗宝石为什么接连变暗，并安排巡修五座够得着的庙。', scene: 'a1_01',
      effects: ['level 2', 'quest q_main start'],
    },
    {
      title: '第二幕 · 圣岛', note: '4 级，四个同伴都在队。1751 年 5 月，鳝鱼田的稻子已经枯死，你随和谈的人往返天楼和圣岛，查赌债、盗庙团和进庙的路。', scene: 'a2_01',
      effects: [...ACT1_END],
    },
    {
      title: '第三幕 · 十二年', note: '6 级。1751 年 6 月，庙心被盗，结界网垮了，圣岛遭了突袭。你要在往后十二年的灵乱里护住还护得住的地方。', scene: 'a3_01',
      effects: [...ACT2_CANON_END],
    },
    {
      title: '终章 · 烟门', note: '8 级。1762 年秋，你在汊津。庙祝要回天楼的空座上第三次套烟河，你得让三家放行，赶回去截住他。', scene: 'f_01',
      effects: [...ACT3_END],
    },
    {
      title: '改写线 · 不等命令', note: '5 级，四个同伴都在队。1751 年 6 月 18 日夜，三道门槛都已备齐，你不等命令，直接下庙。', scene: 'rw_01',
      effects: [
        ...ACT2_TO_A18,
        'flag temple_lanjincun_reinforced', 'flag temple_yanzhong_reinforced',
        'var works_time =0', 'var reinforced =2', 'world wards =6', 'flag yanhe_heard',
        'date 1751年6月18日', 'loc 天楼 · 高庙外街',
      ],
    },
    {
      title: '改写线 · 止水', note: '先在作弊菜单里升神，再跳到这里。3 级，1751 年春，你独自走进鳝鱼田高庙，赶在第四座庙被套锁以前。', scene: 'gd_01',
      effects: [...ACT1_TO_A20, 'flag gd_early', 'flag gd_from_a1'],
    },
  ],

  // 经历页的标记说明（§14 里玩家看得出意义的那些）
  flagNotes: {
    p_keeper_seal_saved: '保住了外库被补封过的旧封泥',
    p_hunter_blue_trace: '确认蓝雾是从坚墙高庙里流出来的',
    p_wuhyun_shortfall: '军用寇拉希少交的数目有双方签名的记录',
    yanhe_heard: '隔着结界答应过烟河，把它的话带到和谈桌上。它认得你的声音',
    fourth_temple_corrupted: '鳝鱼田高庙被庙祝套上了血锁，半个县的稻子枯了',
    chain_lead: '带走了一段血锁残件',
    raider_name_lead: '记下了盗庙团头领马蒂斯·维尔的名字',
    debt_buyer_known: '查清陶景昀的赌债是庙祝买下的',
    raider_route_known: '查清了盗庙团在城外的路线和侧口位置',
    guild_key: '拿到了行会的高庙便门钥匙',
    chamberlain_writ: '拿到了陆承礼准许进入高庙便门的手令',
    old_tunnel_known: '查明了城里那条旧钻道的位置',
    noriko_writ: '拿到了诺里科命鬼居接受查验的手令',
    liho_ambush_known: '查实圣岛西门外三处农庄藏着一百八十名伏兵',
    first_lock_cut: '那一夜亲手斩断了套住烟河的第一套血锁',
    heart_dead: '天楼的庙心被带出庙心室，停止了跳动',
    lamwun_restored: '林垣高庙的局部修复已经完成',
    flood_dongdi_saved: '1759 年大水时保住了东堤县城堤内的居民',
    flood_qingpu_saved: '1759 年大水时保住了青浦县的主要聚落',
    liubu_evacuated: '听了烟河的警告，提前撤空了柳埠',
    canon_won: '1762 年在天楼的空座前亲手制住庙祝，夺回了死庙心',
    rw_won: '1751 年亲手把还在跳的庙心按回了座上',
    gd_won: '烟河、都伽耶娑、卡鲁尼亚纳三位大灵向你立了誓',
  },

  // §10 六个结局。heart 是凡人改写结局，stillwater 是神格结局（divine）。
  endings: {
    mason: {
      title: '修庙的人', subtitle: '林垣，1762 年以后',
      text: [
        '你留在林垣修庙。天楼的空座接不回整张网，林垣的庙心却还在跳，附近的村子仍靠它护着。',
        '东堤县城的人送来修庙的粮，青浦的支渠一连三个春汛没有冲坏田埂。那颗不再跳动的死庙心封在林垣的证物室里，新来的学徒先要学它为什么不跳了。',
      ],
    },
    foxdance: {
      title: '狐舞', subtitle: '木林，人和灵之间', art: 'ev_feyforest',
      text: [
        '你走进木林的祠院，在狐仙的许多声音里先认出了冷狐狸。你替种田的人讲被小灵占走的粮田，也替守夜的灵讲高庙还在造成的痛。',
        '此后十年，柳埠渡口过河平安，第一班过河的人里既有祠民，也有龙令的退伍兵。死庙心封在公开的证物龛里，由人和灵一起看守。',
      ],
    },
    chatzin: {
      title: '汊津', subtitle: '汊津，退路的尽头',
      text: [
        '你回到龙令退守的汊津，带回来的是这几件事：庙祝已经被制住，天楼愿意继续合作，河岸可以安全通行。',
        '汊津下游三处饮水口不再受小灵扰乱。死庙心交进三方共同封签的证物库，龙令一家无权拿它去造新锁。',
      ],
    },
    lantern: {
      title: '提灯的人', subtitle: '烟河沿岸，1762 年以后',
      text: [
        '你沿着烟河收了第一批六名徒弟，有城里的，有乡下的，也有祠院出来的和退伍的人。死庙心敲成六块，封进六盏灯里，灯里的残气只能示警、照见近旁的灵。',
        '烟河准这批灯在东堤到柳埠的河岸上通行，小灵见了灯，先听来人说话。天楼的空座不会因为这些灯重新跳动。',
      ],
    },
    heart: {
      title: '庙心', subtitle: '天楼与圣岛，1751 年夏',
      text: [
        '1751 年 6 月，天楼的庙心还没离开庙心室，就被你亲手按回了座上。灵乱没有发生。圣岛的和约第二天签定，城外的伏兵撤走，九座卫星高庙按查庙名单逐一清理，鳝鱼田枯死的稻子是补种以后才恢复的。',
        { if: "faction == 'keep'", text: '往后每一年，你都带人把九座庙巡一遍。' },
        { if: "faction == 'accord'", text: '往后每年春汛，你亲自开门，陪烟河沿河走一趟。它收下供奉，不淹一亩田。' },
        { if: "faction == 'steel'", text: '庙心室的门闩是用缴来的血锁熔的，钥匙分成两半。往后每一年，你随龙令和天楼的守将去验一次锁。' },
        '和约写给你的名分只有一句：不称王，不收税，不带兵，只管庙和河。',
      ],
    },
    stillwater: {
      title: '止水', subtitle: '东洲，止水之年', art: 'ev_dragon_fly', divine: true,
      text: [
        { if: 'flag.gd_won && flag.gd_early', text: '灵乱没有发生。三位大灵向你立了誓。巨港城缺掉的那一角仍然缺着，维持安定的是誓言。' },
        { if: 'flag.gd_won && flag.gd_mid', text: '灵乱在第九年停了，大水没有来。庙心被盗、圣岛被袭、灵域立国、天楼欠债，这些都已经发生。往后的战争、洪水和饥荒，停在了这一年。' },
        { if: 'flag.gd_won && flag.gd_late', text: '灵乱在第十二年停了。1759 年死去的四百多万人没有回来。烟河退出了淹过的地，三元议会的借据当众撕掉，活下来的人有了不用再逃的住处。' },
        '诺里科亲手交出了元帅的令旗。后人把你到场的那一天叫作止水。',
      ],
    },
  },

  endingScenes: {
    mason: 'end_mason', foxdance: 'end_foxdance', chatzin: 'end_chatzin', lantern: 'end_lantern',
    heart: 'rw_end', stillwater: 'gd_end',
  },

  // §10.5 后日谈矩阵，§10.6 的 1783 年卡固定排在最后。注释里是大纲的卡片 id。
  epilogues: [
    // 正史底条件：flag.canon_won && !flag.rw_won && !flag.gd_won
    // ep_canon_dongdi
    { if: 'flag.canon_won && !flag.rw_won && !flag.gd_won && flag.flood_dongdi_saved', title: '堤内',
      text: ['那年被赶进东堤县城堤内的人，都在大水里活了下来。水退以后，他们在城里修起仓廒，每到春汛以前，老人领着年轻人沿堤走一遍，照你当年留下的办法查堤脚、认渗水。城外的田舍那年没有保住。'] },
    // ep_canon_qingpu
    { if: 'flag.canon_won && !flag.rw_won && !flag.gd_won && flag.flood_qingpu_saved', title: '第二个县',
      text: ['青浦的主聚落撑过了大水，学堂的屋子没有被冲毁。灾后从各处迁来的孤儿住进校舍，白天跟先生识字，傍晚去翻屋后的地。县界以外，大水和随后的饥荒仍然夺走了四百多万人。'] },
    // ep_canon_liubu
    { if: 'flag.canon_won && !flag.rw_won && !flag.gd_won && flag.liubu_evacuated', title: '空下来的屋子',
      text: ['烟河事先说过要涨水，你信了它，赶在那天以前把柳埠的人撤上高路。屋子还是被水撞倒了，灶台和泡坏的房契一起埋在泥里。回乡册上的人家后来一户户回来，指着邻居认出原来的门和灶，再在旧地基上重新砌墙。'] },
    // ep_canon_debt
    { if: 'flag.canon_won && !flag.rw_won && !flag.gd_won', title: '还要还的钱',
      text: [{ if: "var.debt >= 100", text: '天楼的账房每年把三元议会的借据摊开核一次，上面一直是一百万钱。粮船护送、救济复核和本地粮作，三笔追加借款一笔也没有省下，城里只能靠往后的税收和港口的进项一年年偿还。' },
        { if: "var.debt >= 85 && var.debt < 100", text: '天楼欠三元议会的借据上还有八十五万钱。你当年{?flag.debt_accounts_saved:公开救济凭证，剔掉重复记作海运损耗的那批粮|组织乡间借泵换工、短程转运，把本地粮作计进供给}，少借了十五万。其余的粮饷照原样借了，城里还在一年年偿还。' },
        { if: "var.debt >= 80 && var.debt < 85", text: '天楼欠三元议会的借据上还有八十万钱。粮船靠岸那年，你接下整批粮的护送，娜拉划掉了二十万转运和损耗借款。救济和本地粮作两项没有省下，余下的债城里还在一年年偿还。' },
        { if: "var.debt >= 70 && var.debt < 80", text: '天楼欠三元议会的借据上还有七十万钱。你公开救济凭证，剔掉重复记作海运损耗的那批粮，又组织乡间借泵换工、短程转运，把本地粮作计进供给，两项各少借了十五万。粮船靠岸那年的护送没有接下，那二十万照原方案借了，余款城里还在一年年偿还。' },
        { if: "var.debt >= 65 && var.debt < 70", text: '天楼欠三元议会的借据上还有六十五万钱。粮船靠岸那年你接下护送，少借了二十万，后来又{?flag.debt_accounts_saved:公开救济凭证，剔掉重复记作海运损耗的那批粮|组织乡间借泵换工、短程转运，把本地粮作计进供给}，再少借十五万。{?flag.debt_accounts_saved:本地粮作|救济复核}那一项没有省下，余下的债城里还在偿还。' },
        { if: "var.debt < 65", text: '天楼欠三元议会的借据上还有五十万钱。护送粮船省下二十万，复核救济凭证和组织本地粮作各省下十五万，城里少借了一半。剩下的五十万没有因此免除，天楼还在一年年偿还。' }] },
    // ep_canon_lamwun
    { if: 'flag.canon_won && !flag.rw_won && !flag.gd_won && (flag.lamwun_restored || flag.ending_mason)', title: '暗墙以后',
      text: ['林垣暗墙后的庙心还在跳。附近村子的人夜里睡在自己家，田里的小灵也不往屋里钻。天楼高庙的石座却一直空着，林垣这一处修得再好，也只护得住自己周围，整张网没有接回来。'] },
    // ep_canon_trial
    { if: 'flag.canon_won && !flag.rw_won && !flag.gd_won', title: '三个口供',
      text: ['你在天楼空座前夺回死庙心，审案的人把它同账册、钻头和血锁摆在一处。账上的付款对得上钻头的交货，血锁的断口也合得上死心上的勒痕，审案的人管这几样叫三份口供，因为它们不会改口。希纳加·卡西拉再拿鬼居派来看庙的差事推脱，已经没有人听。'] },
    // ep_canon_relief
    { if: 'flag.canon_won && !flag.rw_won && !flag.gd_won', title: '两家议会',
      text: ['1762 年以后的几年里，侏儒议会和三元议会出手援助天楼，灵域被迫后撤，围在古城墙外的营地这时才撤走。龙令从汊津往回收复失地，到同灵域议和的时候，已经收回了大半。'] },
    // ep_canon_azjakuma
    { if: 'flag.canon_won && !flag.rw_won && !flag.gd_won', title: '一千颗首级',
      text: ['1768 年，命令秩序的中央派亲军开进鬼居的山地。亲军没有回来，送回中央的是一千颗首级和鬼居的独立宣言，中央只能承认。希纳加·卡西拉在 1762 年就被你制住，押去受审，鬼居还是趁着灵乱独立了。'] },
    // ep_canon_heart_mason
    { if: 'flag.canon_won && !flag.rw_won && !flag.gd_won && flag.ending_mason', title: '证物室',
      text: ['死庙心封在林垣的证物室里，只当教具用。每个新学徒进门，先隔着护架看它，听师傅讲它为什么离开庙心室就不再跳，拿它也接不回天楼的空座。学会这一课，才准去摸暗墙后的线路。'] },
    // ep_canon_heart_fox
    { if: 'flag.canon_won && !flag.rw_won && !flag.gd_won && flag.ending_foxdance', title: '两边看守',
      text: ['木林祠院的证物龛由一个人和一位灵轮流看守。封签上写着当初经手的人的名字，冷狐狸每一个都认得，谁来换班、谁想多看一眼，她都要先问清来意。死心在龛里放着，没有人再拿它抽气。'] },
    // ep_canon_heart_chatzin
    { if: 'flag.canon_won && !flag.rw_won && !flag.gd_won && flag.ending_chatzin', title: '双封签',
      text: ['汊津军库里那只护匣贴着天楼、龙令和灵域三方的封签。开库要三方的人同时在场，各自核对手里那份交接凭据，少一方，库门就不开。龙令里有人想借它重造血锁，一方拿不出另外两方的签字，这件事只能作罢。'] },
    // ep_canon_heart_lantern
    { if: 'flag.canon_won && !flag.rw_won && !flag.gd_won && flag.dead_heart_divided', title: '六盏灯',
      text: ['六名徒弟提着灯，在东堤到柳埠之间轮流巡行。灯里的残气只够照见近旁的灵，水情不对时示警，这些年也没有多出别的本事。那一段河岸的结界却慢慢稳住了，小灵见了灯先停下，等人把话问完。'] },

    // 凡人改写线
    // ep_rw_rule
    { if: 'flag.rw_won', title: '每年的事',
      text: [{ if: "faction == 'keep'", text: '每年你带守夜人把九座卫星高庙巡一遍，查宝石的明暗和庙心的锁位，再把簿子交给下一班。三十年里守夜人换了好几批，这条路没有断过。圣岛和约给烟河选中的人的名分只管庙与河，你巡庙不带兵，也不向沿路的村子收一文钱。' },
        { if: "faction == 'accord'", text: '每年春汛，你亲自打开高庙的门，陪烟河沿两岸巡河，听它说哪段堤受了供奉、哪处水口被人堵了。三十年来烟河没有淹过一亩田。圣岛和约给你的名分到庙和河为止，巡河时跟在后面的是乡民和守祠人，不是兵。' },
        { if: "faction != 'keep' && faction != 'accord'", text: '每年你到天楼高庙验一次锁。龙令和天楼的兵合驻在庙外，各持半把钥匙，你看着两边同时插钥开门，查过庙心周围没有血链，再看着他们锁上。三十年来钥匙从没到过你手里，圣岛和约准你验锁，不准你带兵。' }] },
    // ep_rw_azjakuma
    { if: 'flag.rw_won', title: '查庙的人',
      text: ['诺里科把希纳加的供词和证物清单一起送到中央。中央后来照令把全境的高庙查了一遍，鬼居看管的庙逐座交给新的守班，涉案的人押去问罪。到了 1768 年，鬼居没有乱局可借，也就没能独立。'] },
    // ep_rw_promise
    { if: 'flag.rw_won', title: '烟河答应过',
      text: [{ if: "flag.rw_favor_baiwei", text: '烟河答应过的那件事一直作数。三十年来，狐祠的守夜人经过哪一座高庙都不再头痛，走夜路不必绕开庙门，到了门前还会停下来，给值夜的人留一份香。' },
        { if: "flag.rw_favor_baiwei && faction == 'accord'", text: '共约早已让狐灵走出木林不再头痛，这份承诺把同样的照顾带到了其他高庙的辖域。' },
        { if: "flag.rw_favor_fields", text: '烟河答应过的那件事一直作数。东堤柳埠和青浦南禾村的进水口按农时放水，三十年里两村没有因为缺水误过一季秧。收成仍靠各家下田耕作，进水口每年由村里人轮流清淤。' },
        { if: "flag.rw_favor_hunters", text: '烟河答应过的那件事一直作数。拿着巡河凭证的人到河边问路，沿岸的小灵会先听完再指方向，哪处堤脚漏水、哪条沟被堵，巡河队常常比官署先知道。三十年里，这份凭证没有被拿去抓灵，也没有被拿去收税。' }] },
    // ep_rw_map
    { if: 'flag.rw_won', title: '地图上的东洲',
      text: ['后来学堂里挂的东洲图，孩子一眼就看得懂。隐泉仍是共和国，梨花巫女没有夺权，图上找不到灵域这个名字。龙令和天楼的界线就是圣岛和约划下的那一条，两边守着和约，再没有开过战。罗祆那边，巨港城仍归部缚乌离，洛伦特东洲公司没有等到灵乱给它的机会。天楼没有被围过，仍是东洲第一大港。'] },
    // ep_rw_witness
    { if: 'flag.rw_won', title: '龙探头',
      text: ['天楼见过那一夜的人，后来把事讲给子女听。有人记得地动，有人记得烟河的声音，讲到最后都落在同一处：你双手捧着那颗还在跳的心，站着答完烟河的话，没有跪，再亲手把它按回石座。没有人把这件事说成别人替你做的。'] },

    // 神的改写线（读完成标记，不读 is.god）
    // ep_gd_map
    { if: 'flag.gd_won && flag.gd_early', title: '誓言的地方',
      text: ['三位大灵守着誓，东洲各方的军队再没有借灵潮推进一步。后人画的东洲图上，隐泉仍是共和国，巫女没有夺权，也没有灵域。龙令和天楼守着和约，再没有开战。洛伦特东洲公司在部缚乌离没有等到机会，巨港城仍归部缚乌离，天楼仍是东洲第一大港。'] },
    // ep_gd_map_after
    { if: 'flag.gd_won && (flag.gd_mid || flag.gd_late)', title: '誓言以后的地图',
      text: ['三位大灵守着誓，各方军队再没有借灵潮推进。灵域已经立国，止水以后它仍在，只是不再出兵征伐。部缚乌离早已被洛伦特东洲公司吞并，巨港城一带归公司治理，誓言没有把它改回去。天楼被围过，也欠过三元议会的债，那笔债在止水那年还清了，它仍是东洲的大港。'] },
    // ep_gd_survivors
    { if: 'flag.gd_won', title: '回到家的人',
      text: [{ if: "flag.gd_won && flag.gd_early", text: '圣岛的和约签完，陆承礼带着天楼的随员照常回城，冷狐狸和各方的随员也各自上路，诺里科带亲卫回营。去了多少人就回来多少人，没有一个人被俘。{?flag.fourth_temple_corrupted:鳝鱼田那半个县的稻子枯过，当年就清了坏秧，补种下去。|鳝鱼田那半个县的稻子没有枯，那一年照常按农时下田。}' },
        { if: "flag.gd_won && (flag.gd_mid || flag.gd_late)", text: '止水那年，圣岛关押处的门打开了。被扣的首脑和随员里还活着的人走了出来，陆承礼被人扶着跨过门槛。这些年死在里面的人没有回来，名字仍记在死亡名册上。' }] },
    // ep_gd_no_repeat
    { if: 'flag.gd_won', title: '没有下一次',
      text: ['希纳加·卡西拉的血锁和钻机都没了用处，鬼居想套住大灵的那条路断在半途。已经吃过的苦，河岸上的人仍然记得。',
        { if: "flag.gd_won && flag.gd_early", text: '这一次没有灵乱。圣岛没有遭到突袭，狐仙没有重聚，灵域没有立国，也就没有四母夺权。天楼没有被围，没有欠下围城的债。1759 年烟河没有发大水，1768 年鬼居没有独立，1783 年龙令也没有脱离命令秩序。' },
        { if: "flag.gd_won && flag.gd_mid", text: '1759 年的大水和随后的饥荒没有来，1762 年龙令也没有退守汊津。灵乱停在第九年，后面的二十四年没有发生，其中就有 1768 年鬼居独立和 1783 年龙令脱离命令秩序。' },
        { if: "flag.gd_won && flag.gd_late", text: '灵乱停在第十二年，后面的二十一年没有发生。1768 年鬼居没有独立，天楼的债没有拖到下个世纪，1783 年龙令也没有脱离命令秩序。' }] },
    // ep_gd_name
    { if: 'flag.gd_won', title: '止水',
      text: ['后人把你 {?flag.gd_early:1751|}{?flag.gd_mid:1759|}{?flag.gd_late:1762|} 年到场的那一天叫作止水。他们称你为万灵之主，这两个叫法最早出自被救下的人和在誓约上签过名的人。学士坊还在争你该列在哪一处，河岸上的人早已这样叫了很多年。'] },

    // 两条改写线共用
    // ep_rewrite_casualties
    { if: 'flag.rw_won || flag.gd_won', title: '四百多万人',
      text: [{ if: "flag.rw_won || (flag.gd_won && (flag.gd_early || flag.gd_mid))", text: '1759 年，烟河两岸照常割稻。本来会死在那场大水和饥荒里的四百多万人都还活着，后来在河边成家种田，大多不知道自己躲过了什么。' },
        { if: "flag.gd_won && flag.gd_late", text: '1759 年死去的四百多万人的坟还在两岸，每年都有人去扫。止水以后，烟州再没有付出同样的伤亡，活下来的人就在离坟地不远的高处安家，不用再往别处逃。' }] },
    // ep_rewrite_debt
    { if: 'flag.rw_won || flag.gd_won', title: '借据',
      text: [{ if: "flag.rw_won || (flag.gd_won && flag.gd_early)", text: '天楼从来没有欠下这笔围城债。城没有被围，三元议会的船照常来做买卖，账房里找不到一张以救城为名的借据。' },
        { if: "flag.gd_won && (flag.gd_mid || flag.gd_late)", text: '天楼欠过这笔债。被围的那些年，三元议会的粮船和护航救过这座城，借据上的钱是真要还的。止水那年两岸收了三季稻，娜拉逐项验过粮货，当面撕掉借据。后来的账房翻到这一笔，记的是还清，不是未欠。' }] },
    // ep_rewrite_island
    { if: 'flag.rw_won || flag.gd_won', title: '圣岛的门',
      text: [{ if: "flag.rw_won || (flag.gd_won && flag.gd_early)", text: '1751 年圣岛和约签定那天，城门照常开着，各方代表和随员从城门出去，各回各的地方。城外没有伏兵冲进来，城里也没有人被扣下。' },
        { if: "flag.gd_won && (flag.gd_mid || flag.gd_late)", text: '圣岛的突袭是发生过的。止水那年，被扣了{?flag.gd_mid:八|十一}年的人里还活着的，从圣岛的城门走出去，亲属拿着旧印在门外认人。死在城里的人没有回来。' }] },

    // 同伴
    // ep_shenyan
    { if: 'flag.shenyan_task_done && !flag.shenyan_left', title: '给后来的人',
      text: ['沈砚后来带出几个新书记。他们管的屋子里同时放着巡庙的技术档案和村民领粮的救济凭证，两样都准承担责任的人来查，出了差错，官署能找出是谁签的字。沈砚自己不常坐在那间屋里，他更多时候站在庙门口，教守门的人认清门里面是什么。'] },
    // ep_baiwei
    { if: 'flag.baiwei_task_done && !flag.baiwei_left', title: '一个名字',
      text: ['白苇用自己的名字守祠，也用这个名字同人和灵说话。名册上写的是白苇，没有人替她决定该回到哪里去。',
        { if: "flag.rw_favor_baiwei || (flag.rw_won && faction == 'accord') || flag.gd_won", text: '结界不再压得她头痛，她走夜路可以直接从高庙门前过去，不必绕到那排柳树后面。' },
        { if: "!(flag.rw_favor_baiwei || (flag.rw_won && faction == 'accord') || flag.gd_won)", text: '有几座高庙附近的结界仍压得她头痛，夜里赶路时她还要绕开那几段，同行的人也都记得替她避开。' }] },
    // ep_hansu
    { if: 'flag.hansu_task_done && !flag.hansu_left', title: '退路',
      text: ['韩肃后来把守约落到了路上。各营撤防、换防以前，他先在图上标出伤员和难民走哪条道、在哪里歇脚、由哪位军医接手，然后才让兵走。他老到起身要扶桌子的时候，还在教新兵把担架抬稳。'] },
    // ep_belan
    { if: 'flag.belan_task_done && !flag.belan_left', title: '能留下的钻头',
      text: ['贝兰把修路修堤用的钻具登记造册，交给官署按工程派用。能钻穿高庙结界的那几种，他当众拆开，把钻轴封存起来。他开课教人怎样拆、怎样封，图纸摆在桌上任人看，有人来问破结界的器械，他一件也不卖。'] },
    // ep_immortal
    { if: 'is.immortal && (flag.canon_won || flag.rw_won || flag.gd_won)', title: '换了三代',
      text: ['你的样子一直没有变。跟你一起走过烟河的人先后老了，他们的孩子长大，又有了孩子。到后来，来找你的人常要先报出祖父的名字，你才想起他是哪一家的。'] },

    // §10.6 固定最后一张，五张互斥
    // ep_1783_canon
    { if: 'flag.canon_won && !flag.rw_won && !flag.gd_won', title: '1783 年',
      text: ['1783 年，灵乱终于平息。{?flag.flood_dongdi_saved:东堤县城里，当年躲进堤内的人已经有了孙辈，城外也盖起了新屋。|东堤县城在大水以后重建，住的多是后来迁来的人家。}{?flag.flood_qingpu_saved:青浦的校舍还在，当年住进去的孤儿已经长大成家。|青浦在学堂旧址上重新立起了屋子。}{?flag.liubu_evacuated:柳埠照着回乡册回来的人家，在旧地基上住满了新屋。|柳埠重新有了人家，回乡册上缺的名字一直没有补齐。}',
        '诺里科已在前一年病逝，这一年龙令宣布脱离命令秩序。天楼还欠三元议会{?var.debt >= 100:一百万|}{?var.debt >= 85 && var.debt < 100:八十五万|}{?var.debt >= 80 && var.debt < 85:八十万|}{?var.debt >= 70 && var.debt < 80:七十万|}{?var.debt >= 65 && var.debt < 70:六十五万|}{?var.debt < 65:五十万|}钱的围城债。罗祆那边，部缚乌离早已归了洛伦特东洲公司，巨港城一带由公司治理。{?flag.ending_mason:林垣的新匠班仍照你教的办法，先辨认暗墙后的线路再动手。|}{?flag.ending_foxdance:木林祠院里争执的两边，仍要等对方说完才开口。|}{?flag.ending_chatzin:汊津的伤员和难民，仍沿你当年定下的路进堤。|}{?flag.ending_lantern:河岸上提灯的人仍先问话，再动手。|}'] },
    // ep_1783_heart
    { if: 'flag.rw_won && !flag.gd_won', title: '1783 年',
      text: ['1783 年的东洲没有经历过灵乱。这是你履行职责的第三十二年。',
        { if: "faction == 'keep'", text: '你照常带守夜人巡完九座庙，跟在后面的人都比你年轻得多。河岸上的人仍然记得 1751 年那个捧心的人，指给孩子看的时候，你常常就站在旁边。' },
        { if: "faction == 'accord'", text: '春汛时你照常打开高庙的门，陪烟河巡河，跟在后面的人都比你年轻得多。河岸上的人仍然记得 1751 年那个捧心的人，指给孩子看的时候，你常常就站在旁边。' },
        { if: "faction != 'keep' && faction != 'accord'", text: '你照常看着两家的兵同时插钥开门，验过锁，再看他们锁上。河岸上的人仍然记得 1751 年那个捧心的人，指给孩子看的时候，你常常就站在旁边。' }] },
    // ep_1783_early
    { if: 'flag.gd_won && flag.gd_early', title: '1783 年',
      text: ['1783 年，公开的证物室里放着一小瓶钻头化成的粉末，封签上写着它从哪里来。孩子们隔着护栏看，只当是一撮灰，要听看守的人讲完，才明白这样一支钻头能让半个县的稻子枯死。1759 年，烟河没有发过大水。'] },
    // ep_1783_mid
    { if: 'flag.gd_won && flag.gd_mid', title: '1783 年',
      text: ['1783 年，天楼的古城墙上还看得出围城留下的痕迹。老人给孩子讲那几年，总要讲到止水那年两岸收了三季稻，借据当众撕掉，日子从那时转了过来。灵乱只持续到第九年，1759 年的大水没有来。'] },
    // ep_1783_late
    { if: 'flag.gd_won && flag.gd_late', title: '1783 年',
      text: ['1783 年，四百多万人的坟还在两岸。烟河早就退回了河道，活下来的人在高处盖了屋，已经住稳了二十多年。灵乱只持续到第十二年，后来出生的孩子没有逃过难，也不必再逃第二次。'] },
  ],
};
