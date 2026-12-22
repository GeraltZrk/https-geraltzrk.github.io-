// s1751《庙心》剧本元数据。由 ROUTES.md 第 5 到 7 节生成，结局正文等结局文件写完再抄进来，后日谈卡片已经齐了。
// 跳章以前先清掉别的路线和结局留下的旗标，免得两条路线的话一起出来
const RESET = [
  'rt_k', 'rt_r', 'rt_s', 'rt_paid', 'crossed', 'walked_away',
  'gd_from_a1', 'gd_from_a2', 'gd_from_a3', 'rw_won', 'rw_k_won', 'rw_r_won', 'rw_s_won', 'gd_won', 'gd_k_won', 'gd_r_won', 'gd_s_won',
  'fin_k', 'fin_r', 'fin_s', 'fin_rw_k', 'fin_rw_r', 'fin_rw_s', 'fin_gd_k', 'fin_gd_r', 'fin_gd_s', 'fin_away'
].map((f) => `unflag ${f}`);

export const META = {
  rev: 4,
  id: 's1751',
  era: 1751,
  title: '庙心',
  coin: '钱',
  startDate: '1750年12月12日',
  intro: [
    '1750年冬天，烟河口的港城天楼。你提着灯回来，看见师父岑九跪在地上哭你的丧。石龙上有九颗宝石，第四颗刚刚灭了，背面刻的是你的名字。',
    '你活得好好的。账上已经写了你死，大宦官陆承礼不想改账，他想让你真的死。师父的女儿阿照三年没有消息，今天晚上谁也不肯提她去了哪里。',
    '天楼跟龙令打了四十五年仗，两边正在谈停战。灯一盏接一盏地灭，河口的水一尺一尺地退。夜里有人喊死人的名字，喊了就有东西答应。'
  ],
  tracks: [
    {
      key: 'wards',
      name: '亮着的灯',
      desc: '石龙上还亮着几颗宝石。灭一颗，河口的水就退一截，夜里答应的声音就多一个。',
      start: 5,
      min: 0,
      max: 9,
      labels: ['全灭', '一盏', '两盏', '三盏', '四盏', '五盏', '六盏', '七盏', '八盏', '全亮']
    },
    { key: 'tide', name: '灵潮', desc: '夜里的怪事闹得多凶。数越大，不敢出门的人越多。', start: 3, min: 0, max: 10, labels: ['平息', '微动', '纷扰', '横行', '失控'] },
    { key: 'truce', name: '和议', desc: '天楼和龙令还能停火多久。数太小，两边就要开炮。', start: 5, min: 0, max: 10, labels: ['翻脸', '猜忌', '停火', '协作', '守约'] },
    { key: 'folk', name: '民生', desc: '城里和乡下的人有没有饭吃，有没有地方躲水。', start: 5, min: 0, max: 10, labels: ['饥馑', '困顿', '维持', '安定', '丰足'] }
  ],
  reputations: [
    { key: 'tianlou', name: '天楼', desc: '学士坊的宦官、庙丁和城里的大商号怎么看你。', start: 0 },
    { key: 'dragon', name: '龙令', desc: '大营里的将军、武勋兵和拉炮的人怎么看你。', start: 0 },
    { key: 'yinquan', name: '隐泉', desc: '木林旁的隐泉国和梨花巫女怎么看你。', start: 0 },
    { key: 'commons', name: '乡民', desc: '种地的、打鱼的、洗衣裳的怎么看你。', start: 0 },
    { key: 'cannorians', name: '坎诺人', desc: '天楼商馆里的外国商人和修机器的怎么看你。', start: 0 },
    { key: 'spirits', name: '诸灵', desc: '河里的蓝雾、狐狸和那条龙怎么看你。', start: 0 }
  ],
  origins: [
    {
      id: 'keeper',
      name: '守庙人',
      region: '天楼 · 天楼高庙',
      nationName: '天楼',
      blurb: '你还小的时候让大宦官陆承礼买进了天楼高庙。今晚他把你封进灯油缸，沉了烟河。天亮以前师父一拳砸穿缸壁救你出来，他的手划得见了骨头，没有流血。',
      tags: ['卖身的孩子', '封进缸里', '师父不对劲'],
      startScene: 'p_keeper_01',
      start: { rep: { tianlou: 1, commons: 1 }, world: {  }, flags: ['origin_keeper'], items: { healing_potion: 1, bandage: 2, antidote: 1 }, gold: 70 }
    },
    {
      id: 'hunter',
      name: '猎灵人',
      region: '烟河边 · 鳝鱼田外的村子',
      nationName: '烟州',
      blurb: '你在河上打了八年蓝雾，三年没有回家。今晚你走到村口，看见了自己的坟。你喊娘，她捂住耳朵往屋里跑。庙里告诉过她，听见死人叫门千万别答应。',
      tags: ['自己的坟', '打蓝雾', '娘不开门'],
      startScene: 'p_hunter_01',
      start: { rep: { commons: 1, spirits: 1 }, world: {  }, flags: ['origin_hunter'], items: { healing_potion: 1, bandage: 2, antidote: 1 }, gold: 70 }
    },
    {
      id: 'wuhyun',
      name: '武勋兵',
      region: '烟河边 · 龙令骡子营',
      nationName: '龙令',
      blurb: '1744年老元帅让人刺死了，你替别人顶了罪，套着骡子的挽具拉了七年大炮。今晚你押一车俘虏去换人，名单第一行写的是你自己。',
      tags: ['顶罪', '拉炮七年', '名单第一行'],
      startScene: 'p_wuhyun_01',
      start: { rep: { dragon: 1, commons: 1 }, world: {  }, flags: ['origin_wuhyun'], items: { healing_potion: 1, bandage: 2, antidote: 1 }, gold: 70 }
    }
  ],
  factions: [
    {
      id: 'keep',
      name: '护庙',
      motto: '庙不能倒，人不能再烧！',
      blurb: '庙一倒，河水会淹了天楼七万户。你要把庙抢过来，再把坐在里面的人一个一个换出来。拦着你的，是全天下待你最好的那个人。',
      tags: ['抢下高庙', '救出灯里的人', '对手是最亲的人'],
      start: { rep: { tianlou: 1, commons: 1 }, world: {  }, flags: [] }
    },
    {
      id: 'accord',
      name: '共约',
      motto: '拆了这座庙，把龙还给河！',
      blurb: '高庙是钉在一条龙脖子上的钉子，拔了它，往后谁也点不成灯。有个大个子替你杀光了追兵，他也想要这条龙。',
      tags: ['拆庙', '跟死人结伴', '龙开了价'],
      start: { rep: { spirits: 1, yinquan: 1 }, world: {  }, flags: [] }
    },
    {
      id: 'steel',
      name: '铁律',
      motto: '谁也不许再卖人！',
      blurb: '花两门旧炮买你的元帅，是全军最受爱戴的人。她给你三百个戴锁的犯人，你要靠他们，把买卖人的将军一个一个拉下来。',
      tags: ['三百个犯人', '夺兵权', '跟元帅算账'],
      start: { rep: { dragon: 1, tianlou: 1 }, world: {  }, flags: [] }
    }
  ],
  premades: [
    {
      id: 'pre_qinghe',
      name: '顾清禾',
      gender: 'f',
      race: 'human',
      subrace: 'yan',
      cls: 'wizard',
      subclass: 'wizard_council',
      background: 'acolyte',
      abil: { str: 8, dex: 15, con: 13, int: 16, wis: 13, cha: 10 },
      profs: ['arcana', 'history', 'religion', 'insight'],
      portrait: 'gen_human_mage_f',
      blurb: '她替高庙抄了六年账，账上的数一直不对。',
      bio: '顾清禾二十六岁，六岁卖进天楼高庙，后来在里面抄账，会用法术看清被刮掉的字。去年她看见守灯人名册上有一个名字给刮了重写，问了一句，第二天就调去扫台阶。她扫得很慢，台阶上谁进谁出，她都记着。',
      tags: ['施法者', '记性好'],
      origins: ['keeper']
    },
    {
      id: 'pre_tobin',
      name: '托宾·哨轮',
      gender: 'm',
      race: 'gnome',
      subrace: 'cliff_gnome',
      cls: 'artificer',
      subclass: 'artificer_inventor',
      background: 'artisan',
      abil: { str: 8, dex: 14, con: 14, int: 17, wis: 12, cha: 10 },
      profs: ['arcana', 'nature', 'sleight', 'investigation'],
      portrait: 'gnome_natural_scientist',
      blurb: '修水车的侏儒，听见墙里有人敲，敲的是两长一短。',
      bio: '托宾八十四岁。四十多年前家里没有饭吃，把他卖进了天楼高庙，照侏儒的算法他那时还是个孩子。高庙地下的老机关都归他上油。他耳朵尖，有天夜里听见石头后面有人在敲。他报上去，管事的说那是水管。高庙地下没有水管。',
      tags: ['侏儒', '修机关'],
      origins: ['keeper']
    },
    {
      id: 'pre_kamala',
      name: '迦摩罗·白纹',
      gender: 'f',
      race: 'harimari',
      subrace: 'serene_harimari',
      cls: 'ranger',
      subclass: 'ranger_falah',
      background: 'hunter',
      abil: { str: 14, dex: 15, con: 13, int: 8, wis: 15, cha: 10 },
      profs: ['animal', 'nature', 'perception', 'survival', 'stealth'],
      portrait: 'harimari_navigator_f',
      blurb: '弓箭好手，替村子赶蓝雾，三年没有回过家。',
      bio: '迦摩罗三十三岁，虎人，养母是烟河边的烟州人，她跟着养母学会了说本地话。她赶雾只收一顿饭钱。有人问她怎么不回家看看，她说攒够了钱就回，攒了三年，一次也没有回去。',
      tags: ['虎人', '弓手'],
      origins: ['hunter']
    },
    {
      id: 'pre_aru',
      name: '阿鲁·巧爪',
      gender: 'm',
      race: 'kobold',
      subrace: 'goldscale',
      cls: 'rogue',
      subclass: 'rogue_shadowhand',
      background: 'criminal',
      abil: { str: 8, dex: 17, con: 13, int: 14, wis: 12, cha: 11 },
      profs: ['sleight', 'perception', 'investigation', 'acrobatics', 'stealth', 'deception'],
      portrait: 'goldscale_kobold_spymaster',
      blurb: '小个子狗头人，会开锁，会认脚印，欠着三个村子的饭钱。',
      bio: '阿鲁二十九岁，金鳞狗头人，三岁叫河水冲到村口，是养母拿捞鱼的网把他捞起来的。人钻不过去的洞他能钻，所以村里丢了鸡丢了锄头都找他。后来丢的是人，还是找他。',
      tags: ['狗头人', '潜行'],
      origins: ['hunter']
    },
    {
      id: 'pre_zhengyan',
      name: '郑衍',
      gender: 'm',
      race: 'human',
      subrace: 'yan',
      cls: 'fighter',
      subclass: 'fighter_company',
      background: 'soldier',
      abil: { str: 15, dex: 15, con: 13, int: 9, wis: 13, cha: 10 },
      profs: ['perception', 'insight', 'athletics', 'intimidation'],
      portrait: 'gen_human_knight_m',
      blurb: '替上司顶了罪，拉了七年大炮，力气全在肩膀上。',
      bio: '郑衍三十八岁，烟州人，在龙令当过什长。1744年老元帅吉扎死在帐子里，总得有人认罪，上面挑了他。他套上骡子的挽具，拉着炮走遍了烟河两岸，肩膀上的疤长好又磨破。',
      tags: ['简单上手', '近战'],
      origins: ['wuhyun']
    },
    {
      id: 'pre_nalon',
      name: '纳隆·龙裔',
      gender: 'm',
      race: 'hobgoblin',
      cls: 'fighter',
      subclass: 'fighter_knight',
      background: 'soldier',
      abil: { str: 15, dex: 13, con: 16, int: 8, wis: 13, cha: 10 },
      profs: ['history', 'survival', 'athletics', 'intimidation'],
      portrait: 'hobgoblin_commandant',
      blurb: '当过旗官的大地精，现在脖子上套着皮带拉炮。',
      bio: '纳隆四十一岁，原先扛着一百人的旗。老元帅死的那天夜里是他守西门，他说看见有人往外送信，没有人肯听，他自己倒成了送信的。拉炮这七年，他一直在想那封信是谁写的。',
      tags: ['大地精', '耐打'],
      origins: ['wuhyun']
    }
  ],
  companions: {
    shenyan: {
      id: 'shenyan',
      name: '沈砚',
      gender: 'm',
      race: 'human',
      subrace: 'yan',
      cls: 'wizard',
      subclass: 'wizard_council',
      abil: { str: 8, dex: 14, con: 14, int: 16, wis: 13, cha: 10 },
      profs: ['arcana', 'history', 'investigation', 'insight'],
      equip: { weapon: 'quarterstaff', armor: null, offhand: null, trinket: null },
      portrait: 'gen_human_mage_m',
      blurb: '学士坊的小宦官，二十四岁，是大宦官陆承礼的义子。他能把律文一条一条背出来，越慌背得越快。1738年他爹去当守灯人，再也没有回家，他一直在名册里找他爹的名字。'
    },
    baiwei: {
      id: 'baiwei',
      name: '白苇',
      gender: 'f',
      race: 'human',
      subrace: 'yan',
      cls: 'warlock',
      subclass: 'warlock_archfey',
      abil: { str: 8, dex: 15, con: 13, int: 11, wis: 13, cha: 15 },
      profs: ['arcana', 'nature', 'religion', 'deception'],
      equip: { weapon: 'dagger', armor: 'leather', offhand: null, trinket: null },
      portrait: 'halessi_court_mage_f',
      blurb: '河边的狐女，变成人的样子，手里总有一把匕首。嘴上全是威胁，天冷了又往你怀里塞炭炉。她管你叫小木头，因为你落水从来不沉。她最怕哪天醒来，忘了自己叫什么。'
    },
    hansu: {
      id: 'hansu',
      name: '韩肃',
      gender: 'm',
      race: 'human',
      subrace: 'yan',
      cls: 'fighter',
      subclass: 'fighter_company',
      abil: { str: 15, dex: 14, con: 14, int: 9, wis: 13, cha: 10 },
      profs: ['athletics', 'intimidation', 'perception', 'survival'],
      equip: { weapon: 'longsword', armor: 'chain_mail', offhand: 'shield', trinket: null },
      portrait: 'gen_human_rogue_m',
      blurb: '龙令的武勋老兵，四十四岁，戴一双从来不摘的皮手套。能用三个字说完的话，他不用四个字。他照上司的吩咐办了二十六年事，想有一次不照办。'
    },
    belan: {
      id: 'belan',
      name: '贝兰·芬里克',
      gender: 'm',
      race: 'gnome',
      subrace: 'cliff_gnome',
      cls: 'artificer',
      subclass: 'artificer_inventor',
      abil: { str: 8, dex: 15, con: 13, int: 17, wis: 12, cha: 10 },
      profs: ['arcana', 'investigation', 'sleight', 'nature'],
      equip: { weapon: 'wand', armor: 'scale', offhand: 'shield', trinket: 'gnomish_spectacles' },
      portrait: 'gnome_trader',
      blurb: '八十八岁的侏儒机械师，背着一只比自己还大的箱子。高庙下面的路他全认得，钻机水泵他全会修。他话多得停不下来，从来叫不对你的名字。别问他老婆朵拉在哪里。'
    }
  },
  quests: {
    q_main: {
      title: '谁在灭灯',
      desc: '九座高庙的灯在一盏一盏地灭，第四盏刻着你的名字。',
      stages: [
        '龙令的元帅诺里科花两门旧炮买了你，叫你去查是谁在灭灯。',
        '灯里烧的是活人。阿照顶着你的名字坐在里面，坐了三年。',
        '你选了跟谁走，陆承礼和龙令都在找你。',
        '你知道是谁在吃这些人的命了，他还差一具身体。',
        '第八盏也灭了，他来拿你的身体，你活了下来。',
        '1751年6月19日天亮，最后一盏灯会灭。天亮以前去高庙。'
      ],
      doneText: '灯不用再烧人了，你的名字也拿回来了。'
    },
    q_temples: {
      title: '九盏灯',
      desc: '石龙上九颗宝石，一颗一座庙。烟河口的水跟着灯往下退。',
      stages: ['灭了四颗，第四颗是鳝鱼田，刻着你的名字。', '烟中的灯灭了，这是第五颗。', '罗邑的灯灭了，河口的水退了一里。', '蓝巾府的灯灭了，这是第七颗。', '朱阁的灯灭了，只剩最后一颗。', '最后一颗也撑不过今天天亮。'],
      doneText: '九颗宝石都了结了，座上没有人了。'
    },
    q_conspiracy: {
      title: '第九条',
      desc: '守灯人的名册在陆承礼手里，每年九个人，没有一个回家。',
      stages: ['沈砚偷出一页名册，去查这九个人是怎么选出来的。', '陆承礼当着你的面全认了，他说这是律文。', '圣岛和约里少了第九条，找出少掉的写了什么。', '第九条写着两国每年轮流交九个人。把它念给大家听。'],
      doneText: '全城都听见了名册和第九条，陆承礼再也盖不住了。'
    },
    q_keep: {
      title: '一个人也不再送进去',
      desc: '守住天楼高庙，把坐在石座里的人换出来。',
      stages: ['抢下天楼高庙，把蓝巾府那座灯里的罗婆婆接出来。', '石老六就是开国皇帝诃利秣，他要的是你的身体。', '从石座里出来，叫全城的人知道他的名字。', '每条街点一盏灯，天黑以前守到庙心跟前。', '换一个办法，叫他把欠的还回来。'],
      doneText: '高庙的门开着，座上没有守灯人。'
    },
    q_accord: {
      title: '拔掉钉子',
      desc: '高庙是钉在河龙脖子上的钉子，拆了它，把龙放回河里。',
      stages: [
        '蓝雾是灯里烧死的人，他们肯帮你。先去蓝巾府救罗婆婆。',
        '师父身子里的那个是开国皇帝诃利秣，把师父救回来。',
        '下到庙下面，跟河里的龙谈好怎么拆庙。',
        '希纳加把龙和阿照都吞了。先活过来，再把他们弄出来。',
        '叫三个县给河水让路，再去找希纳加。',
        '换一个更大的办法，把河还回去。'
      ],
      doneText: '钉子拔了，烟河自己流进了海里。'
    },
    q_steel: {
      title: '不许再卖人',
      desc: '在龙令大营里站住脚，叫那些买卖人的将军没有兵可用。',
      stages: ['诺里科给了你三百个拉炮的犯人，先叫他们都活着。', '隔壁牢房那个人是开国皇帝诃利秣，诺里科拿你的印送人去点灯。', '骡子营剩下三百人。把律文和名字念给七个大营听。', '叫五万人都明白，军令可以不照办。', '京里也来抓人了，把这笔账算到最上面去。'],
      doneText: '军令上再也没有送人点灯这一条。'
    },
    q_shenyan: { title: '沈砚的爹', desc: '沈砚的爹1738年去当守灯人，再也没有回家。', stages: ['替沈砚在名册里找他爹。', '沈砚写过一封告发信，阿照的水就断了。听他把话说完。'], doneText: '沈砚自己念出了他爹的名字。' },
    q_baiwei: { title: '别把白苇拼回去', desc: '木林的大狐狸碎成了九百九十九片，只剩白苇这一片还在外面跑。有人要抓她回去拼上，拼上就没有白苇了。', stages: ['护着白苇，别让木林的人把她抓回去。', '三年前是白苇带阿照进的庙。这笔账怎么算，看你。'], doneText: '白苇还是白苇。' },
    q_hansu: { title: '那只手', desc: '韩肃从来不摘手套，不肯说为什么。', stages: ['查清楚是谁叫韩肃来毒你，他又为什么自己喝了。', '开场那天夜里掐你后颈的人是韩肃。他把事情全说了。'], doneText: '韩肃摘了手套，这次没有照办。' },
    q_belan: { title: '朵拉', desc: '贝兰说他老婆朵拉跟人跑了，说的时候没有看你。', stages: ['看看贝兰的箱子里装着什么。', '朵拉埋在罗邑的钻道里，钻头是贝兰画的。'], doneText: '贝兰把朵拉的事了结了。' },
    q_keeper: { title: '卖身契', desc: '你小时候让陆承礼买进高庙，契还在他手里算数。', stages: ['契上说你归高庙，账上说你死了。去找陆承礼，把这两样都改过来。'], doneText: '卖身契烧了，你不归谁了。' },
    q_hunter: { title: '娘不敢答应', desc: '庙里告诉你娘你死了，还嘱咐她夜里听见你叫门千万别开。', stages: ['叫陆承礼当众认了那张报丧帖是假的，再回家喊一声娘。'], doneText: '你喊了一声娘，她答应了。' },
    q_wuhyun: { title: '七年', desc: '1744年老元帅吉扎叫人刺死了，你替真正送信的人顶了罪。', stages: ['查出是谁把老元帅睡的帐子告诉了别人。'], doneText: '送信的人是诺里科，她当着全军认了。' }
  },
  chapters: [
    { title: '序章 · 守庙人 · 哭丧', note: '从头开始，一级。出身要跟这一章对得上。', scene: 'p_keeper_01', effects: ['level 1'], if: 'origin == \'keeper\'' },
    { title: '序章 · 猎灵人 · 我的坟', note: '从头开始，一级。出身要跟这一章对得上。', scene: 'p_hunter_01', effects: ['level 1'], if: 'origin == \'hunter\'' },
    { title: '序章 · 武勋兵 · 名单第一行', note: '从头开始，一级。出身要跟这一章对得上。', scene: 'p_wuhyun_01', effects: ['level 1'], if: 'origin == \'wuhyun\'' },
    { title: '第一幕 · 两门旧炮', note: '陆承礼把你卖给了龙令的元帅。三个出身在这里碰头。', scene: 'a1_01', effects: [...RESET, 'level 2', 'gold +40', { if: 'origin == \'wuhyun\'', then: ['item +s1751_harness'] }, 'rest long'] },
    {
      title: '第一幕下 · 恭喜',
      note: '你已经知道灯里烧的是活人，去找陆承礼对质。',
      scene: 'a1_12',
      effects: [
        ...RESET,
        { if: 'origin == \'wuhyun\'', then: ['item +s1751_harness'] },
        'level 3',
        'gold +80',
        'world wards =4',
        'companion +shenyan',
        'companion +hansu',
        'companion +baiwei',
        'item +s1751_citizen_tag',
        'item +s1751_chisel',
        'flag order_safe',
        'flag mask_kept',
        'flag azhao_river',
        'flag hansu_saved',
        'flag hansu_bowl',
        'quest q_main start',
        'quest q_temples start',
        'quest q_conspiracy start',
        'quest q_shenyan start',
        'quest q_hansu start',
        'quest q_baiwei start',
        'quest q_main stage 2',
        'rest long'
      ]
    },
    {
      title: '第二幕 · 护庙 · 胳膊卡在门里',
      note: '你跟石老六去抢天楼高庙。',
      scene: 'a2k_01',
      effects: [
        ...RESET,
        { if: 'origin == \'wuhyun\'', then: ['item +s1751_harness'] },
        'level 4',
        'gold +120',
        'world wards =3',
        'companion +shenyan',
        'companion +hansu',
        'companion +baiwei',
        'companion +belan',
        'item +s1751_citizen_tag',
        'item +s1751_chisel',
        'flag order_safe',
        'flag mask_kept',
        'flag azhao_river',
        'flag hansu_saved',
        'flag hansu_bowl',
        'quest q_main start',
        'quest q_temples start',
        'quest q_conspiracy start',
        'quest q_shenyan start',
        'quest q_hansu start',
        'quest q_baiwei start',
        'quest q_belan start',
        'flag changshun_saved',
        'flag belan_map',
        'flag crowd_saved',
        'flag rt_k',
        'quest q_main stage 3',
        'rest long'
      ]
    },
    {
      title: '第二幕 · 共约 · 雾里的人报了名',
      note: '你跟白苇下了河，追兵在后面。',
      scene: 'a2r_01',
      effects: [
        ...RESET,
        { if: 'origin == \'wuhyun\'', then: ['item +s1751_harness'] },
        'level 4',
        'gold +120',
        'world wards =3',
        'companion +shenyan',
        'companion +hansu',
        'companion +baiwei',
        'companion +belan',
        'item +s1751_citizen_tag',
        'item +s1751_chisel',
        'flag order_safe',
        'flag mask_kept',
        'flag azhao_river',
        'flag hansu_saved',
        'flag hansu_bowl',
        'quest q_main start',
        'quest q_temples start',
        'quest q_conspiracy start',
        'quest q_shenyan start',
        'quest q_hansu start',
        'quest q_baiwei start',
        'quest q_belan start',
        'flag changshun_saved',
        'flag belan_map',
        'flag crowd_saved',
        'flag rt_r',
        'quest q_main stage 3',
        'flag p_spared_mist',
        'rest long'
      ]
    },
    {
      title: '第二幕 · 铁律 · 三百头骡子',
      note: '你进了龙令大营，诺里科给你三百个拉炮的犯人。',
      scene: 'a2s_01',
      effects: [
        ...RESET,
        { if: 'origin == \'wuhyun\'', then: ['item +s1751_harness'] },
        'level 4',
        'gold +120',
        'world wards =3',
        'companion +shenyan',
        'companion +hansu',
        'companion +baiwei',
        'companion +belan',
        'item +s1751_citizen_tag',
        'item +s1751_chisel',
        'flag order_safe',
        'flag mask_kept',
        'flag azhao_river',
        'flag hansu_saved',
        'flag hansu_bowl',
        'quest q_main start',
        'quest q_temples start',
        'quest q_conspiracy start',
        'quest q_shenyan start',
        'quest q_hansu start',
        'quest q_baiwei start',
        'quest q_belan start',
        'flag changshun_saved',
        'flag belan_map',
        'flag crowd_saved',
        'flag rt_s',
        'quest q_main stage 3',
        'flag kasira_dignity',
        'rest long'
      ]
    },
    {
      title: '第三幕 · 护庙 · 你叫什么',
      note: '你坐在石座里，周围全是死人。',
      scene: 'a3k_01',
      effects: [
        ...RESET,
        { if: 'origin == \'wuhyun\'', then: ['item +s1751_harness'] },
        'level 6',
        'gold +200',
        'world wards =1',
        'item +s1751_citizen_tag',
        'item +s1751_chisel',
        'flag order_safe',
        'flag mask_kept',
        'flag azhao_river',
        'flag hansu_saved',
        'flag hansu_bowl',
        'quest q_main start',
        'quest q_temples start',
        'quest q_conspiracy start',
        'quest q_shenyan start',
        'quest q_hansu start',
        'quest q_main stage 4',
        'flag rt_k',
        'flag k_named',
        'companion +shenyan',
        'companion +hansu',
        'companion +belan',
        'flag belan_dora',
        'quest q_keep start',
        'rest long'
      ]
    },
    {
      title: '第三幕 · 共约 · 河停了',
      note: '烟河干了，你在床上醒来，旁边坐着一个不认识的女子。',
      scene: 'a3r_01',
      effects: [
        ...RESET,
        { if: 'origin == \'wuhyun\'', then: ['item +s1751_harness'] },
        'level 6',
        'gold +200',
        'world wards =1',
        'item +s1751_citizen_tag',
        'item +s1751_chisel',
        'flag order_safe',
        'flag mask_kept',
        'flag azhao_river',
        'flag hansu_saved',
        'flag hansu_bowl',
        'quest q_main start',
        'quest q_temples start',
        'quest q_conspiracy start',
        'quest q_shenyan start',
        'quest q_hansu start',
        'quest q_main stage 4',
        'flag rt_r',
        'flag r_named',
        'companion +baiwei',
        'companion +belan',
        'flag baiwei_forgiven',
        'quest q_accord start',
        'rest long'
      ]
    },
    {
      title: '第三幕 · 铁律 · 三百碗饭',
      note: '桥门外一千二百人，只剩下三百个。',
      scene: 'a3s_01',
      effects: [
        ...RESET,
        { if: 'origin == \'wuhyun\'', then: ['item +s1751_harness'] },
        'level 6',
        'gold +200',
        'world wards =1',
        'item +s1751_citizen_tag',
        'item +s1751_chisel',
        'flag order_safe',
        'flag mask_kept',
        'flag azhao_river',
        'flag hansu_saved',
        'flag hansu_bowl',
        'quest q_main start',
        'quest q_temples start',
        'quest q_conspiracy start',
        'quest q_shenyan start',
        'quest q_hansu start',
        'quest q_main stage 4',
        'flag rt_s',
        'flag s_named',
        'companion +hansu',
        'companion +shenyan',
        'companion +belan',
        'flag s_page_kept',
        'quest q_steel start',
        'rest long'
      ]
    },
    {
      title: '终章 · 护庙 · 一条街一盏灯',
      note: '天亮以前走到庙心跟前。',
      scene: 'f_k_01',
      effects: [
        ...RESET,
        { if: 'origin == \'wuhyun\'', then: ['item +s1751_harness'] },
        'level 10',
        'gold +200',
        'world wards =1',
        'item +s1751_citizen_tag',
        'item +s1751_chisel',
        'flag order_safe',
        'flag mask_kept',
        'flag azhao_river',
        'flag hansu_saved',
        'flag hansu_bowl',
        'quest q_main start',
        'quest q_temples start',
        'quest q_conspiracy start',
        'quest q_shenyan start',
        'quest q_hansu start',
        'quest q_main stage 4',
        'flag rt_k',
        'flag k_named',
        'companion +shenyan',
        'companion +hansu',
        'companion +belan',
        'flag belan_dora',
        'quest q_keep start',
        'companion +baiwei',
        'flag k_names',
        'flag k_heart',
        'flag k_seat',
        'flag k_quiet_night',
        'flag k_rope_all',
        'quest q_main stage 6',
        'rest long'
      ]
    },
    {
      title: '终章 · 共约 · 纤夫',
      note: '天亮以前叫希纳加把龙吐出来。',
      scene: 'f_r_01',
      effects: [
        ...RESET,
        { if: 'origin == \'wuhyun\'', then: ['item +s1751_harness'] },
        'level 10',
        'gold +200',
        'world wards =1',
        'item +s1751_citizen_tag',
        'item +s1751_chisel',
        'flag order_safe',
        'flag mask_kept',
        'flag azhao_river',
        'flag hansu_saved',
        'flag hansu_bowl',
        'quest q_main start',
        'quest q_temples start',
        'quest q_conspiracy start',
        'quest q_shenyan start',
        'quest q_hansu start',
        'quest q_main stage 4',
        'flag rt_r',
        'flag r_named',
        'companion +baiwei',
        'companion +belan',
        'flag baiwei_forgiven',
        'quest q_accord start',
        'companion +hansu',
        'flag baiwei_back',
        'flag r_inside',
        'flag r_foxes',
        'flag r_dykes',
        'quest q_main stage 6',
        'rest long'
      ]
    },
    {
      title: '终章 · 铁律 · 三百人走过去',
      note: '天亮以前走到诺里科的五万人对面。',
      scene: 'f_s_01',
      effects: [
        ...RESET,
        { if: 'origin == \'wuhyun\'', then: ['item +s1751_harness'] },
        'level 10',
        'gold +200',
        'world wards =1',
        'item +s1751_citizen_tag',
        'item +s1751_chisel',
        'flag order_safe',
        'flag mask_kept',
        'flag azhao_river',
        'flag hansu_saved',
        'flag hansu_bowl',
        'quest q_main start',
        'quest q_temples start',
        'quest q_conspiracy start',
        'quest q_shenyan start',
        'quest q_hansu start',
        'quest q_main stage 4',
        'flag rt_s',
        'flag s_named',
        'companion +hansu',
        'companion +shenyan',
        'companion +belan',
        'flag s_page_kept',
        'quest q_steel start',
        'flag s_nine_hundred',
        'flag s_locks',
        'flag s_order',
        'flag kasira_free',
        'flag s_names',
        'flag s_songli',
        'quest q_main stage 6',
        'rest long'
      ]
    },
    {
      title: '改写 · 护庙 · 合身',
      note: '不照史书走，凭人的办法叫诃利秣自己当灯。',
      scene: 'rw_k_01',
      effects: [
        ...RESET,
        { if: 'origin == \'wuhyun\'', then: ['item +s1751_harness'] },
        'level 10',
        'gold +200',
        'world wards =1',
        'item +s1751_citizen_tag',
        'item +s1751_chisel',
        'flag order_safe',
        'flag mask_kept',
        'flag azhao_river',
        'flag hansu_saved',
        'flag hansu_bowl',
        'quest q_main start',
        'quest q_temples start',
        'quest q_conspiracy start',
        'quest q_shenyan start',
        'quest q_hansu start',
        'quest q_main stage 4',
        'flag rt_k',
        'flag k_named',
        'companion +shenyan',
        'companion +hansu',
        'companion +belan',
        'flag belan_dora',
        'quest q_keep start',
        'companion +baiwei',
        'flag k_names',
        'flag k_heart',
        'flag k_seat',
        'flag k_quiet_night',
        'flag k_rope_all',
        'quest q_main stage 6',
        'rest long'
      ]
    },
    {
      title: '改写 · 共约 · 他喝干了海湾',
      note: '不照史书走，凭人的办法一夜拆完高庙。',
      scene: 'rw_r_01',
      effects: [
        ...RESET,
        { if: 'origin == \'wuhyun\'', then: ['item +s1751_harness'] },
        'level 10',
        'gold +200',
        'world wards =1',
        'item +s1751_citizen_tag',
        'item +s1751_chisel',
        'flag order_safe',
        'flag mask_kept',
        'flag azhao_river',
        'flag hansu_saved',
        'flag hansu_bowl',
        'quest q_main start',
        'quest q_temples start',
        'quest q_conspiracy start',
        'quest q_shenyan start',
        'quest q_hansu start',
        'quest q_main stage 4',
        'flag rt_r',
        'flag r_named',
        'companion +baiwei',
        'companion +belan',
        'flag baiwei_forgiven',
        'quest q_accord start',
        'companion +hansu',
        'flag baiwei_back',
        'flag r_inside',
        'flag r_foxes',
        'flag r_dykes',
        'quest q_main stage 6',
        'rest long'
      ]
    },
    {
      title: '改写 · 铁律 · 总锁',
      note: '不照史书走，凭人的办法把和约重写一遍。',
      scene: 'rw_s_01',
      effects: [
        ...RESET,
        { if: 'origin == \'wuhyun\'', then: ['item +s1751_harness'] },
        'level 10',
        'gold +200',
        'world wards =1',
        'item +s1751_citizen_tag',
        'item +s1751_chisel',
        'flag order_safe',
        'flag mask_kept',
        'flag azhao_river',
        'flag hansu_saved',
        'flag hansu_bowl',
        'quest q_main start',
        'quest q_temples start',
        'quest q_conspiracy start',
        'quest q_shenyan start',
        'quest q_hansu start',
        'quest q_main stage 4',
        'flag rt_s',
        'flag s_named',
        'companion +hansu',
        'companion +shenyan',
        'companion +belan',
        'flag s_page_kept',
        'quest q_steel start',
        'flag s_nine_hundred',
        'flag s_locks',
        'flag s_order',
        'flag kasira_free',
        'flag s_names',
        'flag s_songli',
        'quest q_main stage 6',
        'rest long'
      ]
    },
    {
      title: '神 · 护庙 · 九只手',
      note: '这一章要先升神。把九座庙里的人一起拉出来。',
      scene: 'gd_k_01',
      effects: [
        ...RESET,
        'date 1751年6月18日傍晚',
        { if: 'origin == \'wuhyun\'', then: ['item +s1751_harness'] },
        'level 10',
        'gold +200',
        'world wards =1',
        'item +s1751_citizen_tag',
        'item +s1751_chisel',
        'flag order_safe',
        'flag mask_kept',
        'flag azhao_river',
        'flag hansu_saved',
        'flag hansu_bowl',
        'quest q_main start',
        'quest q_temples start',
        'quest q_conspiracy start',
        'quest q_shenyan start',
        'quest q_hansu start',
        'quest q_main stage 4',
        'flag rt_k',
        'flag k_named',
        'companion +shenyan',
        'companion +hansu',
        'companion +belan',
        'flag belan_dora',
        'quest q_keep start',
        'companion +baiwei',
        'flag k_names',
        'flag k_heart',
        'flag k_seat',
        'flag k_quiet_night',
        'flag k_rope_all',
        'quest q_main stage 6',
        'flag gd_from_a3',
        'rest long'
      ]
    },
    {
      title: '神 · 共约 · 拔钉子',
      note: '这一章要先升神。把高庙从河口拔出来。',
      scene: 'gd_r_01',
      effects: [
        ...RESET,
        { if: 'origin == \'wuhyun\'', then: ['item +s1751_harness'] },
        'level 10',
        'gold +200',
        'world wards =1',
        'item +s1751_citizen_tag',
        'item +s1751_chisel',
        'flag order_safe',
        'flag mask_kept',
        'flag azhao_river',
        'flag hansu_saved',
        'flag hansu_bowl',
        'quest q_main start',
        'quest q_temples start',
        'quest q_conspiracy start',
        'quest q_shenyan start',
        'quest q_hansu start',
        'quest q_main stage 4',
        'flag rt_r',
        'flag r_named',
        'companion +baiwei',
        'companion +belan',
        'flag baiwei_forgiven',
        'quest q_accord start',
        'companion +hansu',
        'flag baiwei_back',
        'flag r_inside',
        'flag r_foxes',
        'flag r_dykes',
        'quest q_main stage 6',
        'flag gd_from_a3',
        'rest long'
      ]
    },
    {
      title: '神 · 铁律 · 凭什么',
      note: '这一章要先升神。叫全军的命令都传不下去。',
      scene: 'gd_s_01',
      effects: [
        ...RESET,
        { if: 'origin == \'wuhyun\'', then: ['item +s1751_harness'] },
        'level 10',
        'gold +200',
        'world wards =1',
        'item +s1751_citizen_tag',
        'item +s1751_chisel',
        'flag order_safe',
        'flag mask_kept',
        'flag azhao_river',
        'flag hansu_saved',
        'flag hansu_bowl',
        'quest q_main start',
        'quest q_temples start',
        'quest q_conspiracy start',
        'quest q_shenyan start',
        'quest q_hansu start',
        'quest q_main stage 4',
        'flag rt_s',
        'flag s_named',
        'companion +hansu',
        'companion +shenyan',
        'companion +belan',
        'flag s_page_kept',
        'quest q_steel start',
        'flag s_nine_hundred',
        'flag s_locks',
        'flag s_order',
        'flag kasira_free',
        'flag s_names',
        'flag s_songli',
        'quest q_main stage 6',
        'flag gd_from_a3',
        'rest long'
      ]
    }
  ],
  flagNotes: {
    crossed: '第二幕末换到了另一条路线',
    fin_away: '走了共用退场',
    fin_gd_k: '护庙神结局',
    fin_gd_r: '共约神结局',
    thigh_stab: '一剑捅穿了师父的大腿，那时候诃利秣正穿着他',
    r_mother_shoes: '拔龙前一晚，娘替你换了一双新鞋',
    hansu_sworn: '叫韩肃答应当着诺里科的面念出手令',
    banquet_order: '宴会上叫韩肃念出了杀你的手令',
    banquet_sign: '宴会上亮出了诺里科卖人的签名',
    kasira_watched: '看着希纳加学狗叫，没有开口',
    k_cage_open: '拿自己的脖子要挟诃利秣，打开了庙牢',
    k_father_told: '告诉沈砚，他爹问他长多高了',
    k_pot: '阿照抢着吃锅底那碗糊饭，你想起来了',
    s_self_named: '在账本上写了自己的名字',
    s_dodged_sale: '第七营的兵问你话，你没有说实话',
    s_hall_hit: '黑石岭那一炮打中了议事厅',
    gd_r_they_pay: '叫他们一家一家上门去赔',
    gd_r_they_judge: '叫四百多家人自己定罪',
    gd_r_carried_them: '跪下去把白苇和岑九从石头里捞了出来',
    gd_r_lame: '岑九的另一条腿也压断了',
    fin_gd_s: '铁律神结局',
    fin_k: '护庙的结局（三种都设）',
    fin_r: '共约的结局（三种都设）',
    fin_rw_k: '护庙凡人改写',
    fin_rw_r: '共约凡人改写',
    fin_rw_s: '铁律凡人改写',
    fin_s: '铁律的结局（三种都设）',
    gd_from_a1: '从第一幕末进的神线，只管褪神以后退回哪里',
    gd_from_a2: '从第二幕末进的神线，同上',
    gd_from_a3: '从第三幕末进的神线，同上',
    gd_k_all_once: '九颗宝石一起抠',
    gd_k_cooper: '让箍桶的拿半口气堵住河',
    gd_k_own_first: '先抠刻着自己名字的那颗',
    gd_k_rich_first: '先抠天楼那颗',
    gd_k_won: '护庙神线成了',
    gd_r_dead_first: '门先开给死人，让他们过去睡觉',
    gd_r_spirits_first: '门先开给灵',
    gd_r_ten_thousand: '门拆成一万扇',
    gd_r_won: '共约神线成了',
    gd_s_beg: '求他们一件事，求来一个不答应',
    gd_s_dashao: '让罗大勺给五万人发饭',
    gd_s_joke: '说了一句蠢话，等第一个人笑',
    gd_s_noriko: '让诺里科接着管饭',
    gd_s_voice: '把声音交给罗大勺保管一年',
    gd_s_won: '铁律神线成了',
    gd_won: '神线成了，以后不再读 is.god',
    rt_k: '走护庙',
    rt_paid: '选边时付了代价',
    rt_r: '走共约',
    rt_s: '走铁律',
    rw_k_won: '护庙凡人改写成了',
    rw_r_won: '共约凡人改写成了',
    rw_s_won: '铁律凡人改写成了',
    rw_won: '凡人改写成了',
    walked_away: '谁也没跟，出海了',
    p_called_debts: '在柴堆上喊过欠你人情的人',
    p_carter_spared: '留了车把式一条命',
    p_cut_ropes: '割断了弟兄的绳子',
    p_gave_order: '绑在炮口上，自己喊了点火',
    p_glove: '记住了那只皮手套',
    p_red_thread: '从那只皮手套上咬下一截红线',
    p_knocked_back: '敲回去两长一短',
    p_money_back: '拿走了阿照留的钱',
    p_money_thrown: '把钱摔在村长脸上',
    p_mother_cursed: '隔着门骂了你娘',
    p_mother_held: '把手从门缝伸进去让你娘摸过',
    p_said_azhao: '开场谎称自己是阿照',
    p_seen_by_men: '老弟兄看见你活着',
    p_shoes: '认出了阿照的鞋',
    p_shot_mist: '拿火烧过那团雾',
    p_spared_mist: '没有伤那团雾',
    p_took_burin: '拿走了师父的刻刀',
    p_took_deed: '拿走了卖身契',
    p_took_letters: '拿走了三十六封信',
    p_took_pension: '把自己的抚恤银偷了回来',
    p_wedding_dress: '找到了阿照的嫁衣',
    arm_broken: '留在巷道里，让石头砸断了胳膊',
    k_wall_empty: '叫庙兵把空墙砌了回去',
    k_bite_mark: '白苇在手腕上咬了个记号',
    k_granny_hurt: '叫罗婆婆自己敲散了骨头，断了手腕',
    k_crooked: '不让诃利秣扳手腕，剑还照自己的歪法拿',
    k_crowd_told: '当着三千人说破了守灯人都死了',
    k_father_found: '沈怀远在石头里报了名字',
    k_granny_word: '答应过罗婆婆二十天来接她',
    k_heart: '庙心完好放回了座上（改写门槛）',
    k_hand_shown: '当众点破陆承礼送人替死',
    k_blood_word: '沉河那天拿血写过字',
    k_shown_tiger: '叫全城看见了担架上的老虎',
    k_god_answered: '成了神，还是答应过诃利秣一声',
    k_mother_waits: '没有下台阶，晚饭时才喊了娘',
    k_left_hand: '诃利秣穿上你以前，拿凿子钉住了自己的左手',
    k_lent: '把身体借给他一天',
    k_lu_carved: '逼陆承礼把自己的名字刻上宝石',
    k_lu_nephew: '喊出了鲁大成侄子的名字',
    k_named: '知道他是诃利秣',
    k_names: '一万五千个名字当众念完了（改写门槛）',
    k_posts: '名册没有念完，换陆承礼供出了庙兵的岗哨',
    k_quiet_night: '全城闭嘴那一夜守过来了',
    k_refused: '没有借，他半夜偷着用了你的身体',
    k_robe: '收了那件袍子',
    k_rope_all: '绳子全队一起拉',
    k_seat: '主座的靠背凿穿了（改写门槛）',
    k_shenyan_neck: '沈砚脖子上有勒痕',
    k_streets: '一条街一条街点亮了灯',
    k_told_fear: '把自己最怕的事说给了诃利秣',
    rope_belan: '绳子给了贝兰',
    rope_hansu: '绳子给了韩肃',
    rope_shenyan: '绳子给了沈砚',
    sword_pulled: '把剑拔了出来',
    sword_pushed: '把剑推了进去',
    r_ate_with_kasira: '跟希纳加吃过一顿饭',
    r_azhao_talk: '隔着墙跟阿照问答过',
    r_barked: '他还了你一声狗叫，两清',
    r_boatmen: '五十六个逃工给你撑船',
    r_dragon_no: '没有答应龙',
    r_dragon_yes: '答应了龙',
    r_drill_taken: '抢到了钻机',
    r_dykes: '下游三县自己开了闸（改写门槛）',
    r_forgot: '忘记了白苇',
    r_foxes: '九百九十八只狐狸答应来帮忙（改写门槛）',
    r_fox_whole: '看着她化完，狐仙醒了，说打完再来收她',
    r_bought_fields: '写欠条买下了贺家三万亩田',
    r_inside: '凿子送进了希纳加肚子里（改写门槛）',
    r_kind_to_her: '忘了她还是对她好',
    r_mist_burnt: '点火把打了雾',
    r_mist_friend: '扔了火把，雾认得你',
    r_named: '知道他是诃利秣',
    r_street_grain: '挡水那夜保住了粮仓街',
    r_street_jail: '保住了监牢街',
    r_street_school: '保住了学堂街',
    r_told_names: '把两个女儿的名字念给诃利秣听',
    r_boy_lives: '四十个追兵里留下了小兵田七',
    r_cen_whole: '神力把师父身上的伤全接好了',
    r_cut_kasira: '剁掉了希纳加左手的两根手指',
    r_spared_hand: '松莉叫你剁希纳加的手，你没有剁',
    r_lu_confessed: '陆承礼当着庙兵的面喊出来：送进去的人全死了',
    r_lu_slapped: '在稻田里打了陆承礼一个耳光',
    r_lu_helped: '在稻田里把陆承礼背上了田埂',
    r_order_read: '诺里科当众念了自己写的杀人令',
    r_noriko_kept: '炮手不听诺里科了，你叫她接着管炮',
    r_nail_loose: '你在井底替龙把钉子拔松了半寸',
    r_freed_3000: '你从希纳加手里换回了那三千个兵',
    r_noriko_chain: '炮手不听诺里科了，你叫她去拉第一条铁链',
    r_azhao_sea: '阿照去看海了，龙由你守，一夜也不能缺',
    gd_r_breath_given: '阿照把那口活气还给了拴住，她自己又成了死人',
    r_baiwei_debt: '白苇答应阿照，往后涨水的日子由她盛饭',
    r_order_nokill: '给希纳加下过令：没有你点头，不许替你杀人',
    r_old_channel: '岑九说出了旧河道，知道水往哪里走',
    r_forced_eat: '拿公民牌命令希纳加坐下吃饭',
    r_ask_truth: '最后一句令问出了怎么把龙弄出来',
    r_ask_spare: '最后一句令保住了同伴',
    r_no_order: '没有下令，直接动手',
    r_dragon_used: '用龙借的力气打歪了希纳加的下巴',
    r_wrote_trust: '忘记白苇以前，在胳膊上划了「信她」',
    r_belan_note: '叫贝兰在本子上记下白苇',
    r_heard_knock: '贴着希纳加的肚皮听见有人敲',
    r_wrench_ready: '拿了朵拉的扳手，准备撑住他的牙',
    r_gloves: '戴上了韩肃的手套，抓龙角不滑',
    r_jaw_hooked: '终章开头伤了他的下巴',
    s_27_freed: '庙牢里剩下的二十六个人放出来了',
    s_ate_with_men: '跟骡子营一起吃过饭',
    s_answered_dead: '在河滩上替死去的兵答应了一声「在」',
    s_box: '拿到了账本箱子',
    s_boxiu_lives: '波休活着',
    s_called_noriko: '喊过诺里科的名字',
    s_cannon_fixed: '修好了那两门旧炮',
    s_cen_out: '在地牢里喊满三声，当场把真师父抢了回来',
    s_cut_her: '划了诺里科一刀',
    s_duel_won: '火堆边赢了她，她答应吃饭的时候不许开枪',
    s_first_signer: '当堂拆穿了第一个签字的人是陆承礼',
    s_guard_doubt: '亲军开始不信统领',
    s_locks: '血锁开了，必经',
    s_named: '知道他是诃利秣',
    s_names: '至少五个营转过了身（改写门槛）',
    s_nine_hundred: '记住了桥外那九百个人',
    s_noriko_cold: '注意到诺里科的手也是凉的',
    s_order: '烧掉了第一道令的原件，所有鬼居人自由（改写门槛）',
    s_page_kept: '1744年那一页留住了，或者背下来了',
    s_shell_given: '把子弹壳交给了诺里科',
    s_shoes_table: '把二十七双鞋一双一双摆在她桌上',
    s_slow_names: '每个营多念十个名字，多花了一天，诺里科先占桥头',
    s_songli: '松莉活着，愿意作证（改写门槛）',
    s_songli_shell: '拿到了松莉的子弹壳',
    s_thief_freed: '放了偷粮的兵',
    s_thief_sent: '按军规处置了偷粮的兵',
    s_told_songli: '告诉诺里科：松莉眼睛瞎了，还当她每年只烧一个',
    s_trial_lesson: '学会了诃利秣审人的办法',
    baiwei_back: '白苇在狐祠被你喊回来了',
    baiwei_forgiven: '原谅白苇带阿照进庙',
    baiwei_knows: '白苇已经知道你师父身子里还有一个人',
    baiwei_owed: '没有原谅，让她记着这笔账',
    baiwei_tell: '叫她自己去跟阿照说',
    baiwei_truth: '老实告诉过白苇你夜夜都冷',
    belan_chain: '问清了钻机怎么断锁龙的链子',
    belan_dead: '贝兰留下踩踏板，死在巷道里',
    belan_dora: '知道朵拉埋在罗邑钻道里，钻头是贝兰画的',
    belan_map: '贝兰的钻图在你手里',
    hand_shared: '把自己的手也按上了引信',
    hansu_bowl: '知道韩肃替你喝了那碗酒',
    hansu_dead: '韩肃断后，死了',
    hansu_forgiven: '原谅了韩肃',
    hansu_hand: '韩肃拿手攥灭了引信',
    hansu_owed: '没有原谅韩肃，账还在',
    hansu_rear: '你替韩肃断了后',
    hansu_saved: '整夜守着他，灌他解药',
    love_baiwei: '和白苇相爱',
    love_hansu: '和韩肃相爱',
    r1_baiwei: '圣岛那夜跟白苇说了话',
    r1_belan: '圣岛那夜拆了贝兰的锁',
    r1_hansu: '圣岛那夜把韩肃从墙头拽了下来',
    r1_shenyan: '圣岛那夜答应帮沈砚找爹',
    r1_shi: '圣岛那夜听石老六说野花',
    shenyan_cursed: '骂了沈砚，没有原谅',
    shenyan_forgiven: '原谅了沈砚',
    shenyan_left: '沈砚交出名册，去了那一边',
    shenyan_sent: '让沈砚走了，他一个人去盯陆承礼',
    shenyan_stays: '沈砚留在队里',
    k_dyer_lost: '钻机碾过小满家，她男人没有跑出来',
    shenyan_white: '陆承礼刻沈砚名字那天，你没有拦',
    shenyan_told: '告诉过沈砚：名册下一页有他的名字，是他义父填的',
    shenyan_turned: '沈砚没有卖你，抱着名册逃了回来',
    azhao_alive: '阿照活着走回来，只有《万门开》',
    azhao_goodbye: '跟阿照告过别',
    azhao_river: '把阿照的身子放进了河里，让雾看着',
    azhao_vow: '没有动她，发誓亲手把庙打开',
    azhao_wall: '把阿照的身子葬在了庙墙下面',
    cen_alive: '岑九活着',
    cen_jailed: '判岑九坐牢',
    cen_left_hand: '认出了岑九左手写的「跑」',
    cen_pardoned: '罚岑九刮掉九个名字，不坐牢',
    cen_seated: '岑九自己坐进了第九座',
    cen_spoken: '告诉过岑九阿照临走的话，或者把凿子举给他看',
    cen_warned: '岑九当面反对拆庙',
    harimar_daughters: '诃利秣知道了两个女儿的名字',
    harimar_forced: '诃利秣是被按着坐下的',
    hekong_dead: '杀了赫孔',
    hekong_lives: '赫孔活着去旁听',
    rw_s_dug: '挖开东堤，淹了四万亩秧，让灯里的人好好走了',
    rw_s_mist_held: '让灯里的一万五千人替大家顶住了水',
    gd_s_cen_broke: '把最后一把钥匙交给岑九，他自己掰断的',
    gd_s_one_night: '最后一把钥匙多留了一夜',
    kasira_barks: '让希纳加还了一声狗叫再走',
    kasira_dead: '杀了希纳加',
    kasira_dignity: '替他出过头，没让人笑话他',
    kasira_free: '希纳加不再听任何人的令',
    kasira_laughed: '你也叫他学过狗叫',
    kasira_thanked: '谢过他那四十双靴子',
    lu_dead: '陆承礼死了',
    lu_lives: '陆承礼活着，去赔账',
    noriko_dead: '判诺里科死',
    noriko_jailed: '判诺里科坐牢',
    noriko_kept: '她接着当元帅，令要先念给全军听',
    noriko_owes: '当面说破过左边那门炮是裂的，诺里科认了这笔',
    noriko_pardoned: '判诺里科种菜',
    noriko_stripped: '她当不当元帅，全军投票',
    noriko_wall: '她去松莉床前跪一夜，再回来带兵',
    a1_addresses: '从档房抄到那九个人的住址',
    a1_owes_favor: '不赌眼睛，拿欠柳七娘一件事换了通行牌',
    a1_let_go: '放走了最后一个刺客',
    a1_river_map: '从档房带走了旧河道图',
    art9_half: '从和约上撕下了诺里科的签名',
    asked_signer: '当面问过陆承礼：灯律上第一个签字的是谁',
    banquet_ate: '把红纸塞进嘴里吃了',
    banquet_lu_cuffed: '把陆承礼扣在第一把椅子上了',
    banquet_read: '逼诺里科当着亲卫念红纸',
    banquet_told: '站在椅子上喊出灯里烧的是什么',
    cellar_killed: '地窖里那个人，你下了手',
    cellar_spared: '地窖里那个人，你没下手',
    cellar_talked: '换了一刻钟，听他说完那句话',
    changshun_saved: '从庙丁手里抢回了常顺',
    crowd_saved: '水回来以前喊走了三万人',
    guests_freed: '那八个客人放走了',
    a1_old_man_dead: '挑鱼刺的老头死在地宫里',
    lost_eye: '输掉了一只眼，往后蒙着布',
    mask_kept: '师父是假的这件事，没有告诉同伴',
    mask_told: '当场告诉了同伴',
    mathis_alive: '放走了马蒂斯',
    order_gone: '喊的是「滚」',
    order_lost: '喊的是「别让他们回来」',
    order_safe: '喊的是长令：护着他们走，谁也不许死',
    refused_seal: '没有接巡庙副使的印',
    stele_copied: '抄下了石碑上的真名',
    vice_warden: '接了巡庙副使的印',
    widow_saved: '救下了寡妇，没有让人烧她',
    a1_guards_saved: '救下了鳝鱼田的四个守门人',
    a1_fifth_name: '握着何冬生的手，看着第五盏灯灭',
    a1_scholar_saved: '叫顾闻连夜坐船逃走',
    a1_lu_ironed: '把陆承礼锁进过脚镣',
    a1_mist_breath: '叫雾里的死人替沈砚喘了三天气',
    a1_cannon_dead: '礼炮喊反了，三千多人往河心跑，没有回来',
    r_saved_kids: '把炮台上的孩子兵抢了出来',
    r_hansu_cut: '砍断了韩肃掐你的那只手',
    r_carried: '让韩肃（或罗大勺）把你扛到希纳加的饭桌上',
    s_page_copy: '那一页烧了，沈砚照你背的重新抄了一份',
    s_cen_mended: '诃利秣答应把师父的身子养好再还',
    s_noriko_saved: '校场上砍断绳子，救下了诺里科',
    won_dice: '当场拆穿柳七娘出千，赢了通行牌'
  },
  endings: {
    twelve_years: { title: '十二年', subtitle: '天楼被围十二年，你一个人提着灯走出城去', text: [
      '第二天早上，米不够了。城里一夜多出来几千张嘴，死人也要上桌。罗婆婆敲着棒槌从街头借到街尾，借的时候说好了，全算在皇帝账上。',
      '围城那十二年，城外的日子也不好过。1759年发大水，下游死了四百多万人。城里的人站在墙上，看见水里漂过来屋顶，就往下扔绳子，能捞几个捞几个。天楼现在有一条漂来巷，住的就是他们。',
      { if: 'origin == \'keeper\'', text: '1768年，有个南边来的女人领着孩子走到城门口，问你这里还收不收买来的孩子，八两就卖。你留孩子吃饭，把她也留下来吃饭。孩子后来学了打铁。你那把城门钥匙磨秃了，新的一把是他配的。' },
      { if: 'origin == \'hunter\'', text: '你{?race == \'human\':娘|养娘}走以前，叫人把南禾村那块刻着你名字的碑刨了出来，翻个面，刻上她自己的名字。她说这是好石料，别浪费，再说写你的名字不吉利。' },
      { if: 'origin == \'wuhyun\'', text: '1764年龙令送来一份公文，说你通敌的案子查清了，你是冤枉的，补发军饷。你拿这笔钱请骡子营剩下的老弟兄喝酒。喝到半夜有人问，这么多年的军饷，就这么几坛？你说，让诺里科扣了一半，她说炮有一天是她拉的。' },
      { if: '!flag.k_azhao_held', text: '有一年冬天，碗沿自己先响了，两长一短。你鞋都没有穿就跑了出来。桌上给阿照留的那碗饭吃得干干净净，旁边剩着半块咸萝卜，咬过一口，嫌咸。' },
      { if: 'flag.k_azhao_held', text: '有一年冬天，碗沿自己响了一下。你鞋都没有穿就跑了出来。是老秦的驴把头伸进窗户，舔了一口给阿照留的那碗饭，嫌咸，又吐了出来。你跟驴坐了一会儿，把饭重新热上了。' }
    ], art: 'ev_undead_army' },
    his_turn: { title: '他来当灯', subtitle: '一人一年，他欠了一千六百七十一年', text: [
      '灵一个也没有进来抢身子。那三十二年里本来要死的四百多万人都活了下来，自己一点也不知道。九盏灯夜夜亮着，点灯的只有诃利秣一个人。',
      '第三年春天，诃利秣问能不能歇一天。罗婆婆说行，你写个条子，叫那一万五千零四十八个人的家里人都签字，签齐了你就歇。他真的写了。条子到今天还在城里传，签了十一个，全是不识字的，当是领米的单子。',
      { if: 'origin == \'keeper\'', text: '有一年庙里招人扫地，来了个手抖的老头。你认得他，当年就是他收了八两银子，把你领进庙门的。你给他派了活，工钱跟别人一样。他两个月没有敢领，第三个月你把钱塞进了他鞋里。' },
      { if: 'origin == \'hunter\'', text: '第二十年，送萝卜来的是隔壁婶子。坛子还是那只坛子，你尝了一口，淡了。后来你自己腌，年年都淡，第五年才咸对。那天你一个人吃了半坛，喝了一夜的水。' },
      { if: 'origin == \'wuhyun\'', text: '诺里科每年来一趟天楼，给庙门口那副挽具擦一遍油。她不进门，你也不出去，隔着门槛一人喝一碗酒。1782年来的是她的副将，带着一罐油，说元帅走以前交代过，别让皮子裂了。' },
      '夜里关门以前，你总要下去看他一眼。他听见脚步声就问，今天家家吃的什么。有一年端午，你说吃粽子。他想了很久，问你：“粽子，是甜的还是咸的？”为这句话，整条街吵了一个月。'
    ], art: 'ev_tiger_throne' },
    nine_stars: { title: '九颗星', subtitle: '东洲的夜里从此多了九颗星，再不用点活人', text: [
      '从1751年起，点灯再也用不着人，河也再没有进过城。往后那些年该轮到坐灯的人都活到了老，吵架，生孩子，欠债。',
      { if: 'flag.gd_k_harimar_dead', text: '老秦听儿子的话，把那头驴卖了。买主牵走三天，他又去买了回来，多花了二两。那头驴踢了他十一年。他每天早上提一桶水，去擦庙门口那块石板，早就看不出颜色了，他还在擦。' },
      { if: '!flag.gd_k_harimar_dead', text: '诃利秣不吃人了，跟普通的老人没有两样，一年一年老下去。1794年冬天他扫到一半，坐在台阶上歇着，问门口卖麻糖的，明天轮到谁扫。卖麻糖的说，你睡你的。他就睡了，再没有醒。扫帚还靠在他肩膀上，谁也没有去拿。' },
      { if: 'origin == \'keeper\'', text: '跟你一样被买进庙里的那十一个孩子里，有一个后来开了天楼最大的酒楼。他请你去吃饭，端上来的菜全是糊的。他说，师父，我就跟你学会了这一样。' },
      { if: 'origin == \'hunter\'', text: '你{?race == \'human\':娘|养娘}后来自己住进了那座坟。她早就看好了，说又宽敞，又朝阳，空着可惜。柿子熟了你去摘，树上掉下来一个，正好砸在你头上，糊了你一脸。你坐在地上说，娘，我吃，我吃。' },
      { if: 'origin == \'wuhyun\'', text: '诺里科把那副挽具借回圣岛，挂在帅帐里。往后谁要告别人通敌，她先叫他套上，绕大营拉三圈，拉完再说。第一年告状的有几十个，第三年一个也没有了。' },
      '有一年夏天连着下了二十天雨，一颗星也看不见。第二十一天夜里，云裂开一道缝，只够露出来一颗。它急急忙忙闪了三下，云又合上了。满街的人都听见你家的灶响了，有人推开窗喊：“知道了！{pc}在做饭了！”'
    ], art: 'ev_big_star_in_sky', divine: true },
    the_ferry: { title: '渡口', subtitle: '1759年大水，全河只有你这个渡口没死一个人', text: [
      '那天夜里，白苇盛好的那碗饭放在门槛外面。第二天早上碗是空的，洗干净了，倒扣着。碗下面压着一只贝壳，是海里的，河里没有这种东西。',
      '庙拆了以后，灵乱了三十二年，河两岸打了三十二年。你的渡口两边的人都送，上船以前把刀放进筐里，下船再领。三十二年下来，筐里剩了几十把没有人来领的刀。贝兰拿去，全打成了菜刀。',
      { if: 'origin == \'keeper\'', text: '1771年有个年轻人提着银子找来，说他爷爷当年收了钱把你领进庙，临死叫他来还。你送他过河，没有要船钱，银子也没有要。他到了对岸又喊回来：“爷爷还说，对不住！”你喊：“听见了！叫他睡吧！”' },
      { if: 'origin == \'hunter\'', text: '你{?race == \'human\':娘|养娘}走的那天，你的船在河心，岸上没有人喊你。有个孩子替她喊了一声，学得一个字不差。你答应了，撑完了那一趟，才蹲下去哭。' },
      { if: 'origin == \'wuhyun\'', text: '1782年诺里科死了。龙令的人送来一只木匣子，里面是一副手套，掌心磨穿了，就是她跟你拉那一夜船的时候戴的。盒盖里面有她的字：你七年，我一夜，还不清，先给你这个。' },
      '白苇的粥煮了三十年，一直糊。客人夸好喝她就信，信了就再给人添一碗。后来这条河上有句老话：过河可以不给钱，千万别夸粥。'
    ], art: 'ev_wex_precipice' },
    river_returned: { title: '还河', subtitle: '一夜拆完一座庙，水回来的时候只有一尺高', text: [
      '高庙没有了，烟河回到了自己的河道，点灯再也不用活人。灵没有乱，三十二年的大乱没有来，1759年该死的四百万人都活着。史书上那几年写的是修闸，修桥，粮价跌了。',
      '那条龙在新河道里住惯了，一年翻一次身。翻身那天，两岸的人把碗从架子上拿下来抱在怀里，等它翻完了再放回去。有一年它做梦，多翻了一次，三个县的碗摔了一半，卖碗的给它送了一块匾。',
      { if: 'origin == \'keeper\'', text: '你收了个学煮饭的徒弟。他听说你小时候是庙里花一两二钱买来的，问一两二钱够买什么，你说够买一头半大的猪。他说那你跟猪差不多啊。你追了他半条河堤。' },
      { if: 'origin == \'hunter\'', text: '你{?race == \'human\':娘|养娘}每年去第九道闸踩一回那块碑，踩不动了，就叫你背着她去踩。她走以后，碑上的字早就磨平了。管闸的问要不要重新刻，你说不用，这样挺好。' },
      { if: 'origin == \'wuhyun\'', text: '有个收皮货的看上了船上那副挽具，出价三十两，满船的老兵把他抬起来扔进了河里，捞上来又请他吃了一顿饭。他吃饱了，说，那三十五两呢？他们又扔了一次。' },
      { if: 'flag.r_azhao_sea', text: '你再也没有离开过烟河。{?is.immortal:一夜也没有缺过。|后来你敲不动了，白苇替你敲，龙听了听，没有说破。}门槛外面给阿照的那碗饭，年年涨水都是满的。{?flag.r_baiwei_debt:白苇年年照样盛，她答应过阿照。|}有一年海边来的船捎来一只大海螺，说是个蓝颜色的姑娘托他们带的，她说海看了一半，还早。' },
      { if: '!flag.r_azhao_sea', text: '涨水的日子，门槛外面给阿照的那碗饭从来不剩。{?flag.r_baiwei_debt:这碗饭是白苇盛，她答应过阿照。|}有一年白苇嫌麻烦，换了只小碗。水漫上来，敲了三下，停一停，又敲了三下。白苇骂骂咧咧，换回了大的。' },
      { if: '!flag.r_azhao_sea', text: '每年都有人从海边回来，坐在你渡口里说海有多大。你叫他们说响一点，冲着河说。' }
    ], art: 'ev_great_spirit_yanhe_plain' },
    ten_thousand_doors: { title: '万门开', subtitle: '高庙倒插在河口，当了灯塔', text: [
      '两界中间的墙换成了门，灯再也不用活人点。三十二年灵乱没有来。1759年的大水来了，两边的人一起扛住了，一个人也没有淹死。灵界那三万把刀，后来大半拿去切菜了。',
      '你家桌上给阿照多摆的那副碗筷，三年没有人动过，后来天天有人动，她还嫌小，换成了盆。',
      { if: 'origin == \'keeper\'', text: '天花板上那张床成了渡口最抢手的客房。来住的人都问，床为什么在天上。阿照说，这座庙从前关人，{pc}一生气，把它倒了过来。' },
      { if: 'origin == \'hunter\'', text: '你{?race == \'human\':娘|养娘}认了两个灵做干儿子。每年过年你们排着队给她磕头，那两个磕着磕着就磕进地里去了，得她伸手往上拽。' },
      { if: 'origin == \'wuhyun\'', text: '诺里科每年夏天来坐一趟渡船，照规矩报名字。有一年{?flag.cellar_killed:豁嘴老兵|老葛}喊完她，又喊了一个从前死在她手里的老兵。那个老兵就在船上坐着，答了一声在，往旁边挪了挪，给她让出来半个位子。' },
      { if: 'flag.gd_r_breath_given', text: '那天夜里门是你开的。阿照站在门外，手里还牵着个浑身湿透的小灵，抱着一床比它还大的被子，说是路上捡的，敲了半天自己家的门，没有人听见。她把它往你怀里一推：“挨着你睡！我吃口饭，鸡叫就走。”' },
      { if: '!flag.gd_r_breath_given', text: '那天夜里你还是去开了门。门外站着个浑身湿透的小灵，抱着一床比它还大的被子，说它敲了半天自己家的门，没有人听见。阿照在屋里喊：“让它进来！挨着你睡！我这里满了！”' }
    ], art: 'ev_feyforest', divine: true },
    chatzin_1783: { title: '汊津', subtitle: '问错了，就再问一次', text: [
      '京里后来又派过三个使者来问罪，一个也没有回去。第一个在洗碗，第二个在喂马，第三个来的时候，自己带了碗。',
      '第二年新兵入营，先发碗，后发枪，碗底刻自己的名字。有个新兵说他姓李，叫李回来。他爷爷李有田死在桥门外面，这个名字是他奶奶起的。',
      { if: 'origin == \'keeper\'', text: '那年冬天天楼来了个老太太，说她是你姐姐。你们面对面坐着，谁也不敢认。她说，家里卖你那天，她往你鞋里塞了一个煮鸡蛋。你说，那个鸡蛋，我走到庙门口才吃。' },
      { if: 'origin == \'hunter\'', text: '南禾村那座空坟早就填平了，成了打谷场。你{?race == \'human\':娘|养娘}葬在旁边，朝着你小时候回家的那条路。你站在路口喊了一声娘，打谷场上十几个女人一起回头：“哎！”' },
      { if: 'origin == \'wuhyun\'', text: '诺里科走以前，叫人把那副挽具拿到床前，自己又套了一次，人瘦得挽具直往下滑。她问松莉，我还拉得动吗。松莉说，你躺好，别现眼。挽具后来还给了你，扣眼多打了三个。' },
      '1786年冬天，罗大勺死在灶旁边，手里攥着勺子，掰不开，就让他带走了。那天的面是全营的人一起煮的，坨了，还咸。没有一个人剩。'
    ], art: 'ev_invasion_allies' },
    article_ten: { title: '第十条', subtitle: '谁也不许拿人去换东西，签字的人第一个守', text: [
      '从1751年7月起，烟河两岸再没有拿人换东西的买卖。大元帅的亲军散了，诃利秣死了，九盏灯自己亮，座上一个人也没有。',
      '有年冬天，一个放羊的从北边走了两个月来到江都，说公审那年他没有赶上，问现在按手印还算不算。看守把玻璃柜打开，让他按了。消息传出去，那张纸现在背面也按满了。',
      { if: 'origin == \'keeper\'', text: '有个孩子趴在玻璃柜上问看守的，这张卖身契上面怎么盖了十一个“作废”。看守的说，盖章的人手抖。孩子又问，那{ta}现在在哪里？看守的往门口一指，你正在那里跟人抢最后一个肉包子。' },
      { if: 'origin == \'hunter\'', text: '江都审案子从此有个规矩，司仪喊到名字，家里人可以替着答应。你{?race == \'human\':娘|养娘}八十岁了还去旁听，喊到谁她都答应，司仪拿她一点办法也没有。' },
      { if: 'origin == \'wuhyun\'', text: '写着无罪的那张判决，你揣在怀里揣烂了，沈砚又给你抄了一张。第三年你拿它包了一回油饼，吃完才想起来上面写的是什么。' },
      '阿照那把凿子挂在罗大勺饭摊的柱子上。哪里传出来有人造石头椅子，你就摘下来出一趟门。三十年摘下来过两次，有一次是冤枉的，那家是给老娘修茅厕。你赔了人家一个新的，砌得比原来好。'
    ], art: 'ev_the_covenant' },
    hand_over_keys: { title: '交钥匙', subtitle: '天下的血锁有三百把钥匙，他一把一把放在你手里', text: [
      '三百把血锁的钥匙全沉在烟河河底，命令秩序散了伙，天下没有一支军队再靠锁拴着。1706年打起来的仗停在了1751年。1759年没有发大水，后来那三十二年大乱也没有来。',
      '第三天你去得早，终于吃上了面。罗大勺问你怎么样。你说咸了。他把勺子往锅沿上一敲，说他今天真的忘了放盐。',
      { if: 'origin == \'keeper\'', text: '有个人牙子捧着一箱白纸找上门，说这些卖身契都是真金白银买的，现在一个字也没有了，你得赔。你把那箱纸搬到学堂，叫孩子们一人画一张，画好了给他送回去。他家墙上现在贴满了猪，鸡和太阳。' },
      { if: 'origin == \'hunter\'', text: '你碑上那句话传开了，路过的人都要喊一声试试。有一天你洗着澡，答应了四十多声。你{?race == \'human\':娘|养娘}气得在旁边又立了一块碑：饭点别喊。' },
      { if: 'origin == \'wuhyun\'', text: '有个年轻军官说，元帅床头挂着骡子用的东西，不像样。诺里科叫他套上，跟她比谁先把旧炮拉到河边。她头发都白了，他二十二。他输了，吐了两回，回来自己给那副挽具擦了油。' },
      '大元帅第一年种什么死什么。第四年种出来一个瓜，他抱着走了三百里，放在饭铺桌上，不好意思说话。罗大勺切开，是白的。你们一人吃了一块，都说甜。'
    ], art: 'ev_forge', divine: true },
    out_to_sea: { title: '出海', subtitle: '账上你是死人，死人不用交税', text: [
      '灵乱了三十二年。1759年下游发大水，逃难的船一条接一条，一直排到海上。你的饭铺那年夏天没有关过门，锅底烧穿了两口。',
      { if: 'flag.rt_k', text: '1764年天楼解了围，罗婆婆坐船来吃饭。吃完她说萝卜切厚了，自己进了厨房，切了一下午。走的时候她往天楼的方向一指：“灯还亮着呢。轮到你的那几班，我都替你守了，记得还。”' },
      { if: 'flag.rt_r', text: '撑船的弟兄一直在等你站到码头上喊那一声。1759年夏天，是他们先喊的你。十几条船横在码头外面，船上全是逃难的人，领头的冲着岸上喊：“老板！还有饭没有？”' },
      { if: 'flag.rt_s', text: '1763年罗大勺赶了三百里路来看他那口锅，围着锅转了三圈，说你把它刷得太干净，没有味道了。那天晚上他就没有走，睡在灶旁边，说是看着锅。看了二十年。' },
      { if: 'origin == \'keeper\'', text: '有个人牙子牵着孩子来问要不要小工，六两。你把孩子抱到灶台上坐着，给他盛了一碗饭。人牙子吃完了要钱，满屋子的人都说没有看见过什么孩子，这屋里全是死人。' },
      { if: 'origin == \'hunter\'', text: '有天门口的货郎背进来一个吐得站不直的女人，是你{?race == \'human\':娘|养娘}。她坐了四天船，进门先骂货郎，再骂船，最后看见了你，骂不下去了：“你怎么瘦了？”你那年胖了二十斤。' },
      { if: 'origin == \'wuhyun\'', text: '1762年秋天，龙令的败兵从北渡港上船，诺里科走在最后。她看见你扛米袋，看了很久，下马替你扛了一袋。她问多少钱一碗。你说，先吃。' },
      '那个光着脚的小姑娘吃完没有走。第二年桌上摆了两副空碗筷，一副给阿照，一副给她在海上走散的娘。第六年春天，那一副用上了。'
    ], art: 'ev_treasure_fleet_ship' }
  },
  endingScenes: {
    out_to_sea: 'end_away',
    twelve_years: 'end_k',
    his_turn: 'rw_k_end',
    nine_stars: 'gd_k_end',
    the_ferry: 'end_r',
    river_returned: 'rw_r_end',
    ten_thousand_doors: 'gd_r_end',
    chatzin_1783: 'end_s',
    article_ten: 'rw_s_end',
    hand_over_keys: 'gd_s_end'
  },
  epilogues: [
    // 护庙正常结局《十二年》
    {
      if: 'flag.fin_k && !flag.rw_won && !flag.gd_won',
      title: '1751年冬 · 轮班',
      text: ['庙没了，灯挪到了街上，插在各家路口，一户守一夜，谁也不许替谁。有个财主花三十两雇人顶他那一班。第二天夜里，全街的人都来敲他的门，请他起来，一直敲到他披着被子出来为止。']
    },
    {
      if: 'flag.fin_k && !flag.rw_won && !flag.gd_won',
      title: '1759年 · 城里的水',
      text: ['大水漫到第三层台阶的时候，罗婆婆带着一百个女人站在齐腰深的水里传沙袋，传了四天。她那年七十五岁。水退了，她坐在台阶上拧裙子，说鳝鱼田那堵墙都挖通了，还怕这个。']
    },
    {
      if: 'flag.fin_k && !flag.rw_won && !flag.gd_won',
      title: '1764年 · 城门外的集市',
      text: ['灵域大军退出来的那一里地上开了集市，天楼人卖面，灵域人卖雨。有个蓝影子站在染坊巷口不敢进，小满的孙子问他找谁。他说找自己家，门口有棵枣树。那孩子说枣树六十年前就砍了。他想了半天，问：“那你家的刀钝不钝？我会磨刀。”']
    },
    {
      if: 'flag.fin_k && !flag.rw_won && !flag.gd_won && flag.lu_lives',
      title: '1767年 · 最后一家',
      text: ['陆承礼八十八岁，磕到了最后一家。那家人早搬走了，院子里长着草。他对着空屋子磕了三个头，阿福飘在旁边替他数，数错了一个，他又补了一个。磕完他没有站起来，阿福就在旁边陪着他，一直坐到天黑。']
    },
    {
      if: 'flag.fin_k && !flag.rw_won && !flag.gd_won',
      title: '1836年 · 还没还清的账',
      text: ['围城十二年，粮食是三元议会的船运来的，欠到1836年还没有还清。天楼的小孩都会背一句顺口溜：吃他一船米，还他八十年。每年来收账的那个人都胖着回去，天楼的人见了他就往他碗里添饭，好让他把数算错。']
    },
    // 护庙凡人改写《他来当灯》
    {
      if: 'flag.fin_rw_k',
      title: '1759年夏 · 河',
      text: ['那年雨水大，烟河涨到堤下三尺，停了三天，退了。下游三个县的人把席子搬到堤上去睡，凉快。没有人知道，那年本来该淹死多少人。只有你在堤上站了三夜，天亮去吃了两碗粥。']
    },
    {
      if: 'flag.fin_rw_k && flag.k_azhao_stays',
      title: '1752年6月19日 · 满一年',
      text: ['天还没有亮，你就带着凿子下去了。诃利秣说，再留她一天，朕一个人害怕。阿照在石头里催：“磨蹭什么？晚一天我咬你。”你凿得很慢，凿到天亮，最后一点石末子掉了。一阵风从你耳朵旁边过去，往东走，走到庙门口，把门环敲了三下，两长一短。{?flag.crossed:岑九就站在门外面。他喊了：“走好！”}']
    },
    {
      if: 'flag.fin_rw_k && !flag.k_azhao_stays',
      title: '1752年 · 守夜',
      text: ['阿照走了以后，没有人在石头里看着诃利秣。天楼人自己排了班，一家守一夜。他在椅子上学谁说话都没有用，守夜的先拿棒槌敲他手背，两长一短，问一句：“你叫什么？”轮到你的那一夜，你总多带一碗饭，放在第四颗宝石前面，天亮再自己吃掉。']
    },
    {
      if: 'flag.fin_rw_k && flag.crossed',
      title: '岑九 · 炖肉',
      text: ['师父岑九把灶搬到了主座门口，天天在诃利秣鼻子跟前炖肉，不给他吃，炖了十年。第十一年冬天岑九病了，三天没有来。诃利秣问了四遍，今天怎么没有味道。第四天早上，门口多了一只碗，盛着半碗肉，糊的。']
    },
    {
      if: 'flag.fin_rw_k && !flag.crossed',
      title: '岑九 · 半块锅巴',
      text: ['师父岑九葬在高庙后面，坟头放着他那口黑锅。第二年锅里住进来一窝麻雀。你每年去一回，自己糊一锅饭带上，锅巴掰成两半，一半放在坟上，一半自己吃。真难吃。麻雀也不吃。']
    },
    {
      if: 'flag.fin_rw_k && flag.harimar_daughters',
      title: '1783年 · 他数到三十二',
      text: ['诃利秣坐到第三十二年。扫院子的小孩每天早上来，在他扶手上放两朵野花，放一朵叫一声名字，青莲，红莲，他答一声。小孩问他还要坐多久，他说：“一千六百三十九年。快了。”']
    },
    {
      if: 'flag.fin_rw_k && !flag.harimar_daughters',
      title: '1783年 · 他数到三十二',
      text: ['诃利秣的扶手上刻着两朵花，他忘了是给谁刻的。第二十一年，扫院子的小孩问他那是什么花。他看了一上午，说不记得了，你去山上挖一棵来，朕看看。第三十二年，院子里开满了。']
    },
    {
      if: 'flag.fin_rw_k && flag.lu_lives',
      title: '1762年 · 一家一家',
      text: ['陆承礼背着名册去赔罪，走到一家，磕三个头，报一个名字。有人给他饭，有人放狗咬他。后面的人家搬得天南海北，他一路打听着找。他走了十一年，走到第四百户，那年八十三岁，死在路上，怀里那一页折了角，上面是阿福。阿福的侄孙把名册背了起来，接着往下走。']
    },
    {
      if: 'flag.fin_rw_k && flag.lu_dead',
      title: '1768年 · 阿福学堂',
      text: ['陆承礼的宅子改成学堂，叫了十几年学堂，一直没有名字。1768年要刻匾，沈砚写了三张都不满意，最后挂上去的是阿福。阿福是替陆承礼去点灯的那个长工，一个字也不认得。第一堂课教孩子写自己的名字，写完了自己收着，谁来要也不许给。']
    },
    {
      if: 'flag.fin_rw_k && flag.belan_dead',
      title: '1751年 · 一把扳手',
      text: ['朵拉那把扳手跟贝兰一起埋在塌掉的巷道里，柄露在外面，谁也拔不出来。每年有个年轻铁匠来给它擦油，逢人就说这位老师傅从来没有叫对过他的姓。后来你才弄明白，他们根本没有见过，他是听你讲的。']
    },
    // 护庙神结局《九颗星》
    {
      if: 'flag.fin_gd_k',
      title: '1759年 · 平常日子',
      text: ['1759年夏天，烟河两岸什么事也没有。三个县办了四千场婚事，淹死了一头牛，是它自己跳下去的。史官在桌子前面坐了一天，咬秃了一支笔，出门吃喜酒去了。']
    },
    {
      if: 'flag.fin_gd_k && flag.cen_alive',
      title: '1760年 · 锅底',
      text: ['岑九在院子里砌了个新灶，煮了十几年，天天糊。锅底那一层他不许人刮，夜里连锅端到屋顶上去放着。第二天早上，锅底是干净的。他叉着腰冲天上骂：“吃就吃，把盖子给我盖上！”']
    },
    {
      if: 'flag.fin_gd_k && !flag.cen_alive',
      title: '1760年 · 第九颗',
      text: ['第九颗星是你师父岑九，总比别的星歪一点。{?flag.gd_k_harimar_dead:有个新来的泥瓦匠|诃利秣扫院子，扫着扫着}抬头看，忍不住喊：“歪了！往左！”那颗星闪了一下，更歪了。']
    },
    {
      if: 'flag.fin_gd_k && flag.gd_k_harimar_dead',
      title: '1752年 · 后面半条街',
      text: ['你让开那一步，诃利秣死了，一万五千个人在椅子里说过的话，只剩阿照记得的不到三十个。每年那天夜里，后面那半条街的人还是搬着板凳来，仰着头等。你去跟他们赔过不是。坐在最前面的老太太说，不怪你，换了我，我也让开。她往旁边挪了挪，叫你也坐。']
    },
    {
      if: 'flag.fin_gd_k && flag.gd_k_boxes_back',
      title: '1762年 · 三百只箱子',
      text: ['你没有让开那一步，三百多家把银子退了回来，箱子在庙门口摞了十一年。诃利秣每天扫完地，抱着膝盖坐在箱子旁边，谁来他就讲谁家的人。听完了，有的骂一顿走了，有的把箱子抬走了。1762年最后一只抬走的是老秦。他说：“算在你头上的那笔，销了。”']
    },
    {
      if: 'flag.fin_gd_k && flag.gd_k_rich_first',
      title: '1755年 · 摸黑吃饭',
      text: ['你先抠的是天楼那颗，河水冲开了米商的粮仓，他破了产，摆了三年米摊才翻过身来。往后每年那天夜里他家都不点灯，一家老小摸黑吃一顿。小孙子把醋倒进了他鼻子里，他说，坐好，接着吃。']
    },
    {
      if: 'flag.fin_gd_k && flag.gd_k_own_first',
      title: '1755年 · 一筐鳝鱼',
      text: ['你先抠的是刻着你名字的那颗，水先淹的是鳝鱼田，冲散了三十条船，你第二天就去赔了。渔民每年还给你送一筐鳝鱼，挑夫问他们，淹了你们的田，怎么还送。渔民说，船赔了，淹完了鳝鱼还多。']
    },
    {
      if: 'flag.fin_gd_k && flag.gd_k_cooper',
      title: '1755年 · 一圈白印',
      text: ['罗邑箍桶的拿自己最后半口气堵住了河，水退了以后，天楼的城墙上留下一圈白印。他闺女桃枝每年来量一回，量完总说松了。有一年她带着儿子，拿锤子在印子旁边敲了三下，说这样就紧了。']
    },
    {
      if: 'flag.fin_gd_k && flag.gd_k_all_once',
      title: '1755年 · 肩膀',
      text: ['你九颗一起抠，扛着九张黑石座挡了九条河。从那以后，一到下雨天，你肩膀就往外渗水。罗婆婆叫你趴下，拿棒槌给你捶，捶出来小半桶，她拿去洗了两件衣裳。']
    },
    // 共约正常结局《渡口》
    {
      if: 'flag.fin_r && !flag.rw_won && !flag.gd_won',
      title: '1751年冬 · 不下网的日子',
      text: ['庙没了，灵都回来了，那年冬天谁也不敢出门。你的渡口立了一条规矩：逢三不下网，那天河里的过河。第二年就有人搬着板凳来看，第三年有人在岸上卖瓜子，河里的那些也上来买。']
    },
    {
      if: 'flag.r_fox_whole && (flag.fin_r || flag.fin_rw_r || flag.fin_gd_r)',
      title: '狐狸来收人 · 明年再说',
      text: ['你答应过狐仙，打完希纳加，就把白苇还给它。那年冬天九百九十八只狐狸蹲在河边等。白苇说，等我煮完这锅粥。第二年它们又来，她说锅还没洗。后来它们每年冬天都来，来了先排队，一只领一碗。']
    },
    {
      if: 'flag.fin_r && !flag.rw_won && !flag.gd_won && flag.r_dykes && flag.r_bought_fields',
      title: '1759年 · 高处',
      text: ['三个县早在八年前就搬到了高处。大水来的那天，贺老爷站在山坡上，看着卖给你的那三万亩沉下去，乐得直拍腿。他娘问他，那张欠条收回来没有。他不拍了。你还在还，一个月一篓鱼，他每次都说少了一条。']
    },
    {
      if: 'flag.fin_r && !flag.rw_won && !flag.gd_won && flag.r_dykes && !flag.r_bought_fields',
      title: '1759年 · 高处',
      text: ['三个县早在八年前就搬到了高处，贺家的三万亩田还给了河。大水来的那天，贺老爷站在山坡上看着自己的地沉下去，跟他娘说：“娘，你那一拐杖打得对。”老太太说：“哪一拐杖？我打了你一百多下。”']
    },
    {
      if: 'flag.fin_r && !flag.rw_won && !flag.gd_won && !flag.r_dykes',
      title: '1759年 · 屋顶',
      text: ['三个县没有让出旧河道，水是从屋顶上过去的。你的船没有赶上的人里，有一家六口，把最小的那个装在米缸里推了出来。米缸在你渡口的灶房里放到现在，那孩子每年来看它一回，摸摸缸沿，吃碗面走。']
    },
    {
      if: 'flag.fin_r && !flag.rw_won && !flag.gd_won && flag.kasira_free',
      title: '1760年 · 一家饭馆',
      text: ['渡口对岸开了一家饭馆，厨子三米高。你叫希纳加别听任何人的令，他就谁的令也不听，客人点鱼他偏做肉，做得极好。有回你点了一碗面，他真的端来一碗面，说：“这是我自己想做的，跟您点什么没有关系。”']
    },
    {
      if: 'flag.fin_r && !flag.rw_won && !flag.gd_won && flag.kasira_dead',
      title: '1760年 · 那副围裙',
      text: ['希纳加埋在渡口上游，坟很大，鬼居没有人来领。你把他的围裙洗干净，挂在渡口的灶房里。坟前本来有一块给人跪拜的垫子，你叫人撤了，换了一条长板凳。']
    },
    {
      if: 'flag.fin_r && !flag.rw_won && !flag.gd_won && flag.kasira_barks',
      title: '1760年 · 一声狗叫',
      text: ['希纳加还了你一声狗叫，走了。第二年春天有人在汊津北山看见他，正教一群小食人魔认字。有个孩子学狗叫，他把那孩子拎起来，说：“这个不教。”']
    },
    {
      if: 'flag.fin_r && !flag.rw_won && !flag.gd_won && flag.r_boy_lives',
      title: '1771年 · 单只的鞋',
      text: ['田七在渡口撑了一辈子船。他船舱里放着一只筐，里面全是单只的鞋，谁跑丢了一只，自己去翻。有个逃兵翻出来两只，一大一小，都是左脚，穿上走了，还回头给他敬了个礼。']
    },
    {
      if: 'flag.fin_r && !flag.rw_won && !flag.gd_won && flag.r_told_names',
      title: '1760年 · 两块碑',
      text: ['青莲和红莲是诃利秣的两个女儿，埋在坚墙。从前是岑九给她们描碑，他死了，轮到你去。有一年清明你到得晚，碑前面已经放着两朵野花，地上没有脚印。放在红莲那块碑前面的一朵，花瓣上缺了一口。']
    },
    {
      if: 'flag.fin_r && !flag.rw_won && !flag.gd_won',
      title: '1783年 · 灵乱停了',
      text: ['灵域和龙令议和那天，两边的使者在你的渡口换船，因为只有这里两边都不打。签字的桌子是你的饭桌，桌角有三道刻痕，两长一短。使者问是什么，你说有人催饭。']
    },
    // 共约凡人改写《还河》
    {
      if: 'flag.fin_rw_r',
      title: '1751年秋 · 庙的石头',
      text: ['拆下来的石头没有扔，一半垫了三十六道闸，一半谁拆的谁搬走。天楼现在家家的门槛都是高庙的石头，脚踩上去是暖的。有人出价五百两来收，罗婆婆叫他先问问门槛答不答应。他真的趴下去问了，磕了牙。']
    },
    {
      if: 'flag.fin_rw_r && !flag.r_azhao_sea',
      title: '1783年 · 最后一碗',
      text: ['岑九活到九十一岁，手还抖，粥还糊。最后那年涨水，他坐在门槛上等，等到半夜水来了。他端着碗说：“瘦了。”水里有个声音说：“爹，我是水。”他说：“水也得吃饭。”']
    },
    {
      if: 'flag.fin_rw_r && flag.r_azhao_sea',
      title: '1783年 · 一路湿脚印',
      text: ['岑九活到九十一岁，天天问过路的人，海有多大。最后那年涨水，你夜里敲完龙回来，他坐在门槛上睡着了，再也没有醒。给阿照的那碗饭空了，三十二年里第一次。门槛外面有两排湿脚印，一排光着脚，一排有点瘸，一起往东边去了。']
    },
    {
      if: 'flag.fin_rw_r && flag.shenyan_left',
      title: '1761年 · 沈砚来吃面',
      text: ['沈砚拿你换过自己的命，躲了九年。那天他走进你的渡口，站了半天，说：“是我不对。”你说坐。他坐下了，又说：“是我不对。”你给他盛了碗面，他吃完了，把碗洗了，把一屋子人的碗也洗了，洗到半夜。']
    },
    {
      if: 'flag.fin_rw_r && !flag.shenyan_left',
      title: '1761年 · 主座的位置',
      text: ['高庙原来的地方成了一片空地，长草，放羊。沈砚在正中间放了一张桌子，每天在那里替人写信，三个铜板一封。有人问他这里从前是什么。他说，从前有个老头坐在这里，不肯起来，九条河的人一起来拉，才拉起来的。']
    },
    {
      if: 'flag.fin_rw_r && flag.kasira_free',
      title: '1768年 · 鬼居的规矩',
      text: ['你叫希纳加谁的令都别听，他办的第一件事是去汊津北山，把1492年的第一道令烧了。1768年鬼居自己立了国，没有打仗。国法只有一条，谁给别人下令，谁先学三声狗叫。有个大官试过一次，学得太像，把自己家的狗招来了。']
    },
    {
      if: 'flag.fin_rw_r && flag.kasira_dead',
      title: '1768年 · 鬼居的石像',
      text: ['希纳加死了，鬼居的人还得照办。你去汊津北山找到1492年的第一道令，替他烧了。1768年鬼居立国，给他立了一座像，坐着的，没有一个石匠肯把他雕成跪着。像前面摆着一把菜刀，厨子们出师，先去那里磨一回刀。']
    },
    {
      if: 'flag.fin_rw_r && flag.kasira_barks',
      title: '1768年 · 他当了先生',
      text: ['希纳加在鬼居开了学堂，第一堂课教人怎么说不。学生问他怎么学会的，他说，有个人让我叫了一声狗叫，叫完我就再也不想叫了。下课的时候他说，请各位把椅子放好。满屋子的人一起说：“不！”他高兴坏了，自己把椅子全放好了。']
    },
    {
      if: 'flag.fin_rw_r',
      title: '1751年秋 · 树上的人',
      text: ['林白蘅那三百骑想来捡便宜，让一道水柱冲上了木林的树，摘了两天才摘完。最后一个是林白蘅自己，挂在最高的那棵上，不肯开口求人。白苇给她扛来一把梯子，收了她十两银子，下来又收了十两。']
    },
    {
      if: 'flag.fin_gd_r && flag.gd_r_dead_first',
      title: '1753年 · 看门的',
      text: ['你先放的是死人，一万五千多个，走了一炷香。最后一个是挑水的，他在门口站住，回头喊，还有人吗，没人了我关门了。喊了三遍，他自己没有走成。那扇门后来就归他看，他两边的点心都吃，胖得过不去门了。']
    },
    {
      if: 'flag.fin_gd_r && flag.gd_r_spirits_first',
      title: '1753年 · 洗衣盆',
      text: ['灵界老太太搬到罗婆婆隔壁，天天过来跟小儿子一起洗床单。罗婆婆嫌她搓得不干净，她嫌罗婆婆晒得太久。第三年两个人比谁洗得快，一天搓破了六条床单。小六坐在盆里说，别抢了，都洗得没有我白。']
    },
    {
      if: 'flag.fin_gd_r && flag.gd_r_ten_thousand',
      title: '1753年 · 来了来了',
      text: ['你把门拆成了一万扇，一家一扇，谁敲你都听得见。你走路的时候常常停下来，冲着没有人的地方说：“来了来了，锅上有火，等一下。”外地人都躲着你走。']
    },
    {
      if: 'flag.fin_gd_r && flag.gd_r_they_pay',
      title: '1762年 · 两担水',
      text: ['诺里科不当元帅了，一家一家上门挑水。四百多家走了十一年，她肩膀上的茧比骡子营的还厚。最后一家是拿鞋的老太太。老太太看着她把水缸倒满，说行了。诺里科站着没有走，问，明天还来不来？老太太说，来吧，缸又不会自己满。']
    },
    {
      if: 'flag.fin_gd_r && flag.gd_r_they_judge',
      title: '1762年 · 少一个人的饭桌',
      text: ['诺里科在拿鞋的老太太家住了十一年。老太太每顿饭摆两副碗筷，一副是她小儿子的，空着。诺里科天天坐在那副空碗对面，一句话也不敢说。老太太走的那天早上，把那副碗推给了她，说，吃吧，凉了。']
    },
    {
      if: 'flag.fin_gd_r && !flag.gd_r_breath_given',
      title: '1762年冬 · 一只空碗',
      text: ['阿照天天给拿鞋的老太太送一碗饭，送了十一年。碗天天原样搁在门外，一口也没有动过。那年冬天她去收碗，碗空了，洗得干干净净，扣在门槛上，屋里的人已经走了。阿照把台阶上那只小鞋拿过来，放在了老太太脚边。']
    },
    {
      if: 'flag.fin_gd_r && flag.gd_r_breath_given',
      title: '1753年 · 四碗盐',
      text: ['死人的舌头尝不出咸淡。阿照天天晚上从门那边过来，一碗粥添四回盐，岑九说正好，端起来就喝，喝完了躲到灶后面灌凉水。拴住八岁了，每年过年替她放一挂鞭炮，自己捂着耳朵，问她听见了没有。']
    },
    {
      if: 'flag.fin_gd_r',
      title: '1768年 · 塔顶上的老头',
      text: ['诃利秣管灯，管了十七年没有误过一次，每天早上浇两盆花，一盆叫青莲，一盆叫红莲。有船遇险他就喊话，嗓门很大，隔着二十里都听得见：“左边！朕说左边！你那是右边！”']
    },
    {
      if: 'flag.fin_gd_r',
      title: '1765年 · 这么高',
      text: ['沈砚的爹每年从门那边过来住一天，进门先清嗓子，再查沈砚写的字。1765年他拿手在门框上比了比，说，我走的时候你就这么高。他一低头，门框旁边真站着这么高的一个孩子，张嘴管他叫爷爷。']
    },
    {
      if: 'flag.fin_gd_r && is.immortal',
      title: '很多年以后 · 渡船',
      text: ['你没有老。渡口的船换了十几条，撑船的换了四代，每一代都以为你是他们爷爷的朋友。阿照头发白了又黑了，她如今两边都有家，哪边住烦了就去另一边。每次回来，鞋还没有脱，先喊：“饭呢？”']
    },
    {
      if: 'flag.fin_gd_r && !is.immortal',
      title: '1836年 · 两本户口',
      text: ['天楼的户口册从前有两本，一本写人，一本写灵，1836年合成了一本。最后一件事吵了一年：职业一栏，雾该填什么。有团雾等得不耐烦，自己拿笔填了：挑水的。']
    },
    {
      if: 'flag.fin_gd_r',
      title: '1760年 · 龙的腰',
      text: ['龙驮过那场大水，腰疼了一年。三个县的人凑钱请了个推拿师傅，拿一根房梁给它捶。捶舒服了，它翻了个身，把师傅送到了海里。师傅游回来，拧着衣裳说，下次得加钱。']
    },
    // 铁律正常结局《汊津》
    {
      if: 'flag.fin_s && !flag.rw_won && !flag.gd_won',
      title: '1762年秋 · 退到汊津',
      text: ['灵域的大军追到城下，罗大勺把一千二百个空饭碗摆上了城墙。新兵问那是给谁的，老兵说，九百个给桥门外面那些人，三百个给我们。那一夜有个新兵吓得腿软，扶着墙往后退，一脚踩碎了一只碗，他蹲在那里捡，捡完又走回去了。']
    },
    {
      if: 'flag.fin_s && !flag.rw_won && !flag.gd_won',
      title: '岑九 · 走到海边',
      text: ['师父岑九第二年春天把酒戒了，顺着烟河往东走，走了两个月，走到了海边。他在那里给人补船，每天早上拿锤子在船帮上敲两长一短，敲完听一会儿，才开始干活。1761年冬天他死了，补船的徒弟替他接着敲，也不知道敲的是什么。']
    },
    {
      if: 'flag.fin_s && !flag.rw_won && !flag.gd_won && flag.noriko_kept',
      title: '1782年 · 元帅的最后一道令',
      text: ['诺里科每道令都先念给全军听，念了三十一年，常被人骂回去重写。1782年她在床上念了最后一道：我死了，别哭，操练照常。台下有人喊，不同意。她笑了一下：“那就准你们哭半天。”']
    },
    {
      if: 'flag.fin_s && !flag.rw_won && !flag.gd_won && flag.noriko_stripped',
      title: '1782年 · 数豆子',
      text: ['全军每年六月选元帅，一人往那只喂猫的破碗里放一颗黄豆。1782年数出来全是诺里科的，那时候她已经三天没有睁眼了。罗大勺在床前把数念完，她说：“有人作弊。”黄豆后来煮了汤，一人分到一口。']
    },
    {
      if: 'flag.fin_s && !flag.rw_won && !flag.gd_won && flag.noriko_wall',
      title: '1782年 · 松莉的垫子',
      text: ['诺里科在松莉床前跪了一夜，膝盖从此不好，骑马都要人扶。她每天给松莉卷一支烟，卷了三十一年，卷得很丑。1782年她先走了。松莉收拾她的抽屉，里面还有四十七支，全卷好了，够抽到冬天。']
    },
    {
      if: 'flag.fin_s && !flag.rw_won && !flag.gd_won && flag.kasira_free',
      title: '1768年 · 铁匠营',
      text: ['鬼居自己立了国，没有请示任何人。希纳加回汊津来看过一次，那四百个铁匠还在，不打锁了，打锅。他挑了一口最大的，自己掏钱付了账，走出去很远又回来：“对不住，我刚才忘了还价。”']
    },
    {
      if: 'flag.fin_s && !flag.rw_won && !flag.gd_won && !flag.hansu_dead',
      title: '1776年 · 系鞋带',
      text: ['韩肃{?flag.hansu_hand:右手烧没了，左手是麻的|左手是麻的，使不上劲}，他教新兵用牙系鞋带，系得比谁都快。1776年他死在自己床上，六十九岁，手套压在枕头下面，里面塞着{?visited.a2s_10 || flag.t_hansu_note:一截旧鞋带，上面全是牙印|一张折烂了的纸，是当年叫他杀你的那道手令}。全营的鞋带那天都是用牙系的。']
    },
    {
      if: 'flag.fin_s && !flag.rw_won && !flag.gd_won && flag.hansu_dead',
      title: '1776年 · 那只手套',
      text: ['韩肃的手套一直放在你桌上。每年6月3日，桥门外的那顿饭都给他多盛一碗，酒是淡的，他说过你喝不了烈的。有一年新来的伙夫不懂事，倒了烈酒。罗大勺尝了一口，泼了，重新倒，手抖得倒了三回。']
    },
    // 铁律凡人改写《第十条》
    {
      if: 'flag.fin_rw_s',
      title: '1762年秋 · 没有打的那一仗',
      text: ['史书上那年秋天，龙令死了三万人，退到汊津。你的那年秋天，三万人在割稻子。有个兵割破了手，喊了一嗓子，半个营都跑过来看，军医骂他娇气。']
    },
    {
      if: 'flag.fin_rw_s && flag.rw_s_dug',
      title: '1752年秋 · 四万亩稻子',
      text: ['淹过的田第二年长得特别好。开镰那天，赵铁割下第一把，跑来塞在你手里，没有提你叫他挖堤的事。那一年罗大勺的粥稠得插得住筷子，他每盛一碗，就拿筷子插给人家看。']
    },
    {
      if: 'flag.fin_rw_s && flag.rw_s_mist_held',
      title: '每年七月四日 · 报名字',
      text: ['每年七月四日夜里，江都的人都上堤去，替当年顶水的人报名字，从天黑报到天亮，一个也不许漏。有一年下大雨，来的人比往年还多。岑九总是报第一个，报完不走，听到最后一个。']
    },
    {
      if: 'flag.fin_rw_s && flag.noriko_dead',
      title: '1752年起 · 桥门外',
      text: ['诺里科枪决的地方是她自己挑的，九百个人死的那座桥门外面。每年有人在那里放一碗饭，也有人往地上吐唾沫。有一年两边的人碰上了，站了半天，一个说，你踩着碗了。另一个把脚挪开，扶正了，走了。']
    },
    {
      if: 'flag.fin_rw_s && flag.noriko_jailed',
      title: '1782年 · 牢里的烟',
      text: ['诺里科坐牢坐了三十一年，钥匙由松莉管。松莉每天给她送饭，进门先要烟。有一年松莉喝多了，忘了锁门，第二天早上诺里科坐在床上骂了她一个时辰，说牢不是这么看的。1782年她死了，松莉把门打开，坐在门口，抽完了一整包。']
    },
    {
      if: 'flag.fin_rw_s && flag.noriko_pardoned',
      title: '1782年 · 她的菜地',
      text: ['诺里科不当元帅了，在大营后面种菜，九百个人的名字，一棵菜叫一个。有人来买，她说李有田还没有长好，你要就拿王二狗走。1782年她死了，三百个老兵接着种。白菜还是论名字卖。']
    },
    {
      if: 'flag.fin_rw_s && flag.cen_pardoned',
      title: '1753年 · 刮字的人',
      text: ['你罚岑九把九颗宝石上的名字一个一个刮掉，他手抖，刮了两年。刮完最后一颗，他说眼睛花了，找不着活干，来罗大勺的摊子上帮厨。第一天就糊了锅。罗大勺围着那口锅转了一圈，没有敢骂。']
    },
    {
      if: 'flag.fin_rw_s && flag.cen_jailed',
      title: '1756年 · 出来那天',
      text: ['岑九坐了五年牢，是他自己求你判的。出来那天，他站在牢门口，不知道该先迈哪条腿。你给他带了一碗热的，跑着来的，汤洒了一路。他尝了一口，皱着眉头：“烫。”']
    },
    {
      if: 'flag.fin_rw_s && flag.hekong_lives',
      title: '1783年 · 赫孔的茶摊',
      text: ['钥匙断了，赫孔没有敢回京，在江都城门口摆了个茶摊。第六营的人天天来喝，从来不给钱，他也从来不要。1783年京里来人请他出山带兵，等了一下午。他慢慢倒完一杯茶，说：“你先去问问那些兵，愿不愿意。”']
    },
    {
      if: 'flag.fin_rw_s',
      title: '1763年 · 菜市口的三个人',
      text: ['1752年让人牵着脖子来换炮的那三个人都留在了江都。两个姑娘在罗大勺的摊子上洗了三年碗，后来在对面开了一家，抢他的生意。那个不知道往哪边走的老头坐在菜市口给人指路，指了十一年，一次也没有指错。']
    },
    // 铁律神结局《交钥匙》
    {
      if: 'flag.fin_gd_s',
      title: '1752年 · 谁说了算',
      text: ['仗停了以后，龙令五万人自己开会，吵了三天，砸了两张桌子，最后定下来的事只有一件：吵架不许拔刀。他们派人来问你行不行。你说，问我做什么。来的人想了很久，乐了，回去接着吵。']
    },
    {
      if: 'flag.fin_gd_s',
      title: '1760年 · 猫',
      text: ['诃利秣洗了九年碗，还是老猫那么大。厨房的人谁也不跟他说话。有一天新来的小工问他，喂，你会不会烧火。他烧了一锅火，烧得正好。第二天，他洗碗的地方多了一条鱼。他拿水洗了三遍，才敢吃。']
    },
    {
      if: 'flag.fin_gd_s',
      title: '1783年 · 锁匠铺',
      text: ['汊津那四百个铁匠如今只打门锁，一把锁配两把钥匙，全交给买主。有个外国将军来订一万副脖子上用的，老铁匠把他的定金扔到街上，追出去二里地骂他，骂完发现自己把铺子的钥匙也扔了。']
    },
    {
      if: 'flag.fin_gd_s && flag.gd_s_joke',
      title: '1753年 · 那句蠢话',
      text: ['你当时对二十万人说的那句蠢话，如今有十一个版本，每个都说自己是真的。为这个开过一次会，请了当时在场的人来作证，证人讲到一半自己先笑了，会没有开成。']
    },
    {
      if: 'flag.fin_gd_s && flag.gd_s_beg',
      title: '1753年 · 求',
      text: ['你求过二十万人一件事，他们没有答应。现在天楼的孩子不想睡觉，就跟他娘讲，神求人都有不行的时候。他娘说，神没有鞋底，我有。']
    },
    {
      if: 'flag.fin_gd_s && flag.gd_s_voice',
      title: '1753年 · 借的嗓子',
      text: ['你把声音交给罗大勺保管了一年。那一年他说话特别管用，他用它叫全军吃饭，隔着三条河都有人端着碗跑来。还回来的时候，他说，嗓子我擦过了，有点油。']
    },
    {
      if: 'flag.fin_gd_s && is.immortal',
      title: '很多年以后 · 一车瓜',
      text: ['大元帅的曾孙还在种地，每年给你送一车瓜，挑瓜的本事也传了四代，十个有九个是白的。你一个一个全吃了。']
    },
    // 出海
    {
      if: 'flag.fin_away',
      title: '1752年 · 送信的皮筒',
      text: ['信差常顺找到你的饭铺，本来是送信的，信晚了八个月。他看见满屋子的人没有饭吃，把送信的皮筒洗干净，拿去量米。他抱怨了一整天，说从来没见过死人这么忙的。第二天他又来了，还带了两个筒。']
    },
    {
      if: 'flag.fin_away',
      title: '1768年 · 门太矮',
      text: ['有个三米高的客人每年夏天来一次，坐在门外，因为门太矮。他吃三桶饭，付钱，说对不住，走了。1768年他带了一群同族来，说如今他们自己立国了，这一顿由他请。他们把你的门卸下来，加高了，又装了回去。']
    },
    {
      if: 'flag.fin_away && !visited.a2k_13 && !flag.s_cen_out',
      title: '1763年 · 师父',
      text: ['有天门口站着个瘸腿老头，手抖着，来讨水。你低着头盛了一碗饭给他。他吃了一口，骂道：“糊都没有糊，这叫什么饭！”你的勺子掉在了锅里。他找了你十二年。']
    },
    {
      if: 'flag.fin_away',
      title: '1783年 · 那副碗筷',
      text: ['灵乱停的那年夏天，有天夜里涨潮，海水漫进了饭铺，退下去以后，给阿照的那副碗筷挪了地方。碗里的饭少了一半，凳子是湿的。门槛外面晾着一双鞋，沾着海沙，是她的号。']
    },
    // 跨线
    {
      if: 'flag.crossed && visited.a2k_13 && flag.fin_r',
      title: '罗婆婆 · 一只鞋',
      text: ['罗婆婆不知道你从排水道钻走了。第三天她带着人来接你，把封死的庙门砸开，里面只有那条排水道。她趴在洞口喊了半天，脱下一只鞋放在那里，怕你回来光着脚。第二天祭河，她在城墙上看见了你，脚上只剩一只鞋，照样脱下来砸了统领。打完仗你去洞口把那只鞋捡回来还她，她叫你先试试。小了三寸。']
    },
    {
      if: 'flag.crossed && visited.a2k_13 && flag.fin_s',
      title: '罗婆婆 · 地道',
      text: ['罗婆婆说三天就来接你。第三天她带着人把封死的庙门砸开，里面只有一条地道。她顺着地道爬，爬到一半卡住了，让人拽着脚拖出来的。后来见了面，她指着你的鼻子：“你就不会挑条宽的走？”']
    },
    {
      if: 'flag.crossed && visited.a2r_13 && flag.fin_k',
      title: '撑船的弟兄 · 空位子',
      text: ['你爬回鳝鱼田以后，撑船的弟兄在干河床上等了你半个月，船搁在泥里，他们就坐在船上等。水回来那天，他们把你那支桨横在船头，那个位子空着，谁累了也不许坐。有个新来的坐过一次，屁股上挨了一桨。']
    },
    {
      if: 'flag.crossed && visited.a2r_13 && flag.fin_s',
      title: '三百零一个 · 点名',
      text: ['拉你上岸的那个兵说，凑一凑，三百零一个。后来骡子营每次点名，念完三百，全体一起喊：“还有一个！”你在哪里都得答应。有一回你在茅厕里。']
    },
    {
      if: 'flag.crossed && visited.a2s_13 && flag.fin_k',
      title: '罗大勺 · 凉了',
      text: ['你在路边睡着，自己走了。骡子营的厨子罗大勺每顿还是盛你那一碗，摆在那里，没有人动。打完仗，他当着你的面把这件事说了，说完把一碗面往你手里一塞：“凉了。怪你。”']
    },
    {
      if: 'flag.crossed && visited.a2s_13 && flag.fin_r',
      title: '罗大勺 · 牌位',
      text: ['你跳河以后，那三百个兵沿着河找了三天，当你淹死了，在岸上给你立了个牌位，摆了一碗面。六月里在江口又撞见你，只顾着逃命，谁也没提这件事。打完仗，罗大勺把牌位搬了回来，翻个面，当了切菜板：“字在背面，不碍事。”']
    },
    // 同伴
    {
      if: 'flag.love_baiwei && (is.immortal || is.longlived)',
      title: '白苇 · 小木头',
      text: ['她管你叫小木头，叫了一辈子，旁人问为什么，她说{ta}落水不沉。她是九百九十九只狐狸里的一只，每年秋天，另外九百九十八只来你家吃饭，吃完都要夸你一句，声音还都不一样，夸得你耳朵发红。锅得借十七家的。']
    },
    {
      if: 'flag.love_baiwei && !is.immortal && !is.longlived',
      title: '白苇 · 1836年',
      text: ['1836年，河边住着一个女人，看着二十来岁，煮粥年年糊。她每天先盛一碗放在对面，坐下来骂：“你又不吃，我又白煮了。”有个过路的孩子问她跟谁说话。她说：“一块木头。”说完把那碗也喝了，喝得很慢。']
    },
    {
      if: 'met.baiwei && !flag.love_baiwei && !flag.fin_r && !(flag.baiwei_owed && !flag.gd_r_won && !flag.fin_away)',
      title: '白苇 · 见过几面',
      text: ['她在河边搭了间屋子，门上没锁，谁都可以进。有人问她和你怎么认识的，她说，见过几面，{ta}那人落水不沉，挺有意思。说完自己笑了半天。{?is.god:有一回你九天没有合眼，她在屋顶上陪你坐了九夜，走的时候说，路过。|你病了一回，她在你床前守了九天，走的时候说，路过。}']
    },
    {
      if: 'flag.baiwei_owed && !flag.gd_r_won && !flag.fin_away && !flag.fin_rw_r && !flag.love_baiwei',
      title: '白苇 · 糊了重烧',
      text: ['每年六月十九，白苇在门槛外面给阿照烧一锅粥，烧糊了就重烧，有一年烧了七锅。当年是她领阿照进的庙。你从来没有跟她说过算了，她也从来没有问过。第七锅还是糊的，你走过去，替她把火抽掉了一根柴。']
    },
    {
      if: 'flag.love_hansu && !flag.hansu_dead',
      title: '韩肃 · 两个字',
      text: ['他能用三个字就不用四个字。搬到一起住那天，他站在门口，说：“进去吧。”你说这算什么话。他想了半天，说：“回家。”']
    },
    {
      if: 'flag.hansu_owed && !flag.hansu_dead && !flag.love_hansu && !flag.fin_gd_r && !flag.fin_s',
      title: '韩肃 · 最后一条',
      text: ['韩肃欠你的命还得只剩最后一条，怎么也还不上，你好几年没有遇上一次险。有天半夜你屋里进了一条蛇，他冲进来一刀砍了，站在那里看着你。你点上灯看了看，是条菜花蛇，没有毒。他说：“算不算？”你说不算。他把蛇拎走了。']
    },
    {
      if: 'flag.hansu_dead && !flag.fin_s',
      title: '韩肃 · 二十六',
      text: ['桥门外面那一夜，韩肃数到二十六，没有再数下去。罗大勺把他的手套带给了你。你把手伸进去，指头尖上碰到一颗糖，化了一半，粘在里面。他不吃糖，你吃。']
    },
    {
      if: 'flag.shenyan_told && (visited.a2k_12 || visited.a2r_11) && !flag.shenyan_left && !flag.fin_s && !flag.fin_away',
      title: '沈砚 · 歪字',
      text: ['沈砚没有把你供出去，断了两根手指。他后来教书，字写得歪歪扭扭，学生学他，也都是歪的。有一年官府来对笔迹抓人，对了三天，满街七千个人的字一模一样，气得走了。']
    },
    {
      if: 'flag.shenyan_forgiven && !flag.shenyan_told && !flag.shenyan_left && !flag.fin_rw_r && !flag.fin_gd_r',
      title: '沈砚 · 主桌',
      text: ['沈砚四十岁上成了亲，新娘是个带孩子的寡妇，知道他小时候净过身，说家里缺的是个会念书的。那天他请你坐主桌。司仪问你跟新郎是什么关系，你说他卖过我。满屋子的筷子都停了。沈砚站起来给你倒酒，手抖，倒了一桌子：“卖亏了，卖亏了。”']
    },
    {
      if: 'flag.shenyan_cursed && !flag.shenyan_told && !flag.shenyan_left && !flag.fin_rw_r && !flag.fin_gd_r',
      title: '沈砚 · 没有回信',
      text: ['沈砚每年给你写一封信赔不是，写得像律文，一条一条的。你一封没有回，也一封没有扔。第十五年的信最短：我收养了一个女儿，会说的第一个字是饭。你去街上买了一双小鞋，包好，叫常顺送去，没有留名字。']
    },
    {
      if: 'flag.shenyan_left && !flag.fin_rw_r && !flag.fin_gd_r',
      title: '沈砚 · 一只包袱',
      text: ['沈砚跑了以后，有人在北边见过他，改了姓，替人抄状子。1770年你收到一只包袱，没有写谁寄的。里面是一本手抄的名册，一万五千多个名字，一个不缺。翻到你那一页，名字上的红叉让人拿小刀一点一点刮掉了，纸都快刮穿了。']
    },
    {
      if: 'met.belan && !flag.belan_dead && (is.immortal || is.longlived)',
      title: '贝兰 · 叫对的那天',
      text: ['贝兰活到一百六十一岁，给三条河装过水车，每台上面都有一颗螺丝，刻着他老婆朵拉的名字。他叫了你七十多年，不是小王就是小赵。1824年冬天他睁开眼，叫了一声{pc}。你一下就明白了，拉着他的手坐到天亮。']
    },
    {
      if: 'met.belan && !flag.belan_dead && !is.immortal && !is.longlived',
      title: '贝兰 · 小王',
      text: ['贝兰活到一百六十一岁，给三条河装过水车，每台上面都有一颗螺丝，刻着他老婆朵拉的名字。他比你活得长，每年清明坐着轮椅来看你，把酒往地上一倒：“小王！”碑上刻着那么大的字，他还是{?flag.arm_broken:叫错。只有从巷道里把你刨出来那天，他叫对过|一次也没有叫对过}。']
    },
    {
      if: 'flag.belan_dead && !flag.fin_rw_k',
      title: '贝兰 · 一张图纸',
      text: ['贝兰死在巷道里。收拾他的工具箱，最下面有一张没有画完的图纸，是一把会喷气的椅子，带四个轮子。旁边注着一行字：小王老了坐。没有人知道小王是谁。你把图纸折好，揣进了怀里。']
    },
    // 对头
    {
      if: 'flag.fin_s && !flag.rw_won && !flag.gd_won && flag.lu_lives',
      title: '陆承礼 · 咸了',
      text: ['陆承礼一家一家去赔，赔到第七年，走到汊津，龙令的老兵请他坐下喝碗汤。他端着碗没有敢喝，问是不是有毒。罗大勺说，你自己尝。他尝了，说咸了。满桌的人都看着他，他低下头，把汤喝完了。']
    },
    {
      if: 'flag.fin_s && !flag.gd_won && !flag.kasira_free',
      title: '希纳加 · 退休的狗',
      text: ['鬼居立国以后，希纳加养了一条狗，跟谁说话都用您。他叫它坐，它不坐，他很高兴。有一天它自己坐下了，他蹲下来看了半天，问它：“您是不是不舒服？”']
    },
    {
      if: 'flag.fin_rw_k',
      title: '1752年 · 老秦的驴',
      text: ['赶车的秦二死在灯里，走以前跟他爹说了一句，把驴卖了吧，它踢你。老秦到死也没有卖。那头驴一年踢他两三回，踢完了他蹲在地上骂：“秦二说得对，你就是个畜生。”骂完给它添料，添双份。']
    },
    {
      if: 'flag.fin_gd_k',
      title: '1783年 · 星税',
      text: ['三十二年没有人敢收星星的钱。有个新上任的税官想试试，说照着谁家谁家交。当天夜里，他家屋顶上那一片天黑了，别人家都亮着。他站在院子里喊了一声不收了，头顶上那颗慢慢亮了起来，先亮了一半，等他又喊了一声，才全亮。']
    },
    // 路上的人
    {
      if: '(visited.a1_13 || visited.a2k_06) && !flag.fin_away && !flag.fin_gd_r && !flag.gd_k_cooper && !flag.fin_rw_r',
      title: '箍桶的 · 新褂子',
      text: ['箍桶的没有从灯里出来。{?visited.a2k_06:那件喝喜酒穿的新褂子，你送到了罗邑，交给他闺女桃枝。她舍不得穿，拆开给儿子改了件小的。|他说喜糖给你留着，你把这句话带给了他闺女桃枝。她进屋把办喜事剩下的糖端出来，早化成了一团，拿锤子敲下来一块塞给你。}你走的时候，看见她家的水桶漏，最下面那道箍是松的。她说别修，她爹每次都留一道松的，好让人家再来找他。']
    },
    {
      if: 'flag.widow_saved && !flag.lost_eye && !flag.fin_rw_r',
      title: '烟中的寡妇 · 喜酒',
      text: ['寡妇后来嫁了个补锅的。婚礼上司仪叫她的名字，她先愣了一下，摸摸自己的脸，才答应，答应得比谁都响，把司仪吓得退了一步。{?flag.a1_let_go:喜酒上的鱼是饭铺那个跑堂的送来的，他不杀人了，改行打鱼。|}每年他们都来给你补锅，不要钱，你家的锅补得比新的还重。']
    },
    {
      if: 'flag.crowd_saved && !flag.fin_rw_s && !flag.fin_gd_s',
      title: '抱鸡的老太太 · 涨水税',
      text: ['大水来的那天，三万人在河滩上捡鱼，是你把他们弄上岸的。抱鸡的老太太从此每年二月挨家收一回涨水税，一家一个鸡蛋，全送到你家来。没有人敢不给，怕她喊。{?flag.guests_freed:你从宴席上放走的那个挑鱼刺的老头，每年多交一包挑干净刺的鱼。|}那只鸡活了十一年，她说它也算纳税的。']
    },
    {
      if: 'flag.guests_freed && !flag.crowd_saved && !flag.fin_rw_s && !flag.fin_gd_s && !flag.fin_rw_r && !flag.fin_gd_r',
      title: '挑鱼刺的老头 · 没有刺',
      text: ['那天晚上你放走的客人里，有个老头在怀里揣着一包挑干净刺的鱼。他孙子后来开了家鱼丸铺，招牌就叫没有刺。你去吃过一回，卡着了。老头拄着拐杖从后面冲出来，要打他孙子，八十岁的人，追了两条街。']
    },
    {
      if: 'flag.a1_let_go && !flag.widow_saved && !flag.lost_eye && !flag.fin_rw_r && !flag.fin_gd_r',
      title: '改行的刺客 · 打鱼',
      text: ['你在城南饭铺放走的那个刺客，后来打了一辈子鱼。鱼贩子不爱收他的货，条条都是一个毛病，心口上一个小洞，扎得端端正正。他托人给你送来一条大的，没有洞，他说这条是自己跳上来的，不算他杀的。']
    },
    {
      if: 'flag.order_safe && !flag.widow_saved',
      title: '五十六个逃工 · 草鞋',
      text: ['你在河滩上叫希纳加护着走的那五十六个人里，有个孩子，每年给你编一双草鞋。他照自己的脚编，前面七年的你只能挂在墙上。第八年那双，你穿上正好。第九年大了。']
    },
    {
      if: 'flag.order_lost',
      title: '五十六双草鞋',
      text: ['一月你在河滩上喊了一声别让他们回来，五十六个人就没有回来。你每年一月去芦苇荡，摆五十六双新草鞋。有一年开春去看，少了一双，雪地里有一串小脚印，往村子那边去了。第二年你摆了五十七双，那双照着孩子的脚打的。']
    },
    {
      if: 'flag.fin_s && flag.s_boxiu_lives',
      title: '波休 · 那道疤',
      text: ['副帅波休逢人就掀衣裳，给人看肚子上那道疤，说是你拿手给他按住的。掀了三十年，下雪天也掀，军医骂他，他也掀给军医看。临死他嘱咐，入殓的时候那两颗扣子别扣。']
    },
    {
      if: 'flag.fin_s && visited.a2s_04 && flag.s_thief_freed && !flag.t_s24god',
      title: '丁阿谷 · 粮仓',
      text: ['丁阿谷偷过半袋米，{?flag.s_thief_beaten:你打了他二十棍，没有把他送走|你放了他}，罗小勺替他坐进了灯里。他后来管粮仓，管了三十年，没有少过一粒，因为什么法子他都试过。每年清明他背着半袋米去给罗小勺上坟，背去，再背回来入库。']
    },
    {
      if: 'flag.fin_s && visited.a2s_04 && !flag.s_thief_freed',
      title: '罗小勺 · 葱',
      text: ['罗大勺的徒弟罗小勺接了那口锅，葱切了一辈子，粗的像手指头，细的找不着。有人劝他练练，他说我师父也这么说。罗大勺留给他的那把刀，他舍不得用，挂在墙上，旁边挂着他切得最好的一根葱，早就干了。']
    },
    {
      if: 'flag.lost_eye && !flag.fin_rw_s && !flag.fin_gd_s && !flag.cellar_killed',
      title: '那只眼睛',
      text: ['你押在赌桌上的那只眼睛没有要回来，脸上一直系着柳七娘那条绿头巾。有一年你们在街上碰见，她少一只，你少一只，并排走了一路，谁也没有撞着墙。']
    },
    {
      if: 'flag.cellar_killed && origin == \'keeper\'',
      title: '许妈妈 · 多一把米',
      text: ['许妈妈死在地窖里，是你下的手。你煮饭每次都多放一把米，那是她教的，说万一有人来。多出来的那碗，你端到地窖门口放着，第二天早上自己去收，自己吃掉。']
    },
    {
      if: 'flag.cellar_killed && origin == \'wuhyun\'',
      title: '老葛 · 一双鞋',
      text: ['老葛死在地窖里，是你下的手。他家里有个老娘，不识字，你每月给她寄二两银子，落款写老葛。寄了九年，她托人回了封信：“我知道你不是他。你别来，我怕我骂你。鞋给你做了一双，不知道你脚多大，照他的做的。”']
    }
  ]
};
