// s1447《盟主》/ finale.js：终章《盟主》与四个正史线结局场。神的结局在 rewrite_god.js（gd_end）。
// 自检：node tools/check-part.mjs s1447 finale.js
//
// 提纲（对照 BIBLE.md 第 11.5 节、第 16 节）：
//   f_01  三天            断云寨被围，三天后攻寨。按四条局势写眼前的样子。枢纽：库房、长休、三件一次性的事。→ f_02
//   f_02  最后一次正道大会  这一千二百人后天听谁的。接（pc_leader）／推陆真（luzhen_leader）／不立盟主。[神] 接下（god_leader）。→ f_03
//   f_03  名册            柳蘅：鳝鱼田的名册刻石、东去、登记三选一。她不在时写带来的话。→ f_03b
//   f_03b 操典与斧谱       罗怙交操典。斧谱传给谁。室利的丝旗。→ f_04
//   f_04  药箱            耆婆的去向和他留下的药箱。他不在时写他教的裹法。→ f_04b
//   f_04b 镣              雅泽或卡祖的去向。崖下的工兵在打桩，看清桩位对寨破那一仗有用。→ f_05
//   f_05  劝降            朱掌门和狮令的传令官。检定多争一条（terms_school／terms_amnesty）。[神] 掰断镣：下山去见大元帅（→ gd_01），或添两条（god_broke_box）。→ f_06
//   f_06  寨破            守的是时间。战斗，胜设 stockade_held。[济世] 老弱先走，[雪耻] 最后一个下墙。[神] 一个人守三面墙（f_god_wall）。→ f_07
//   f_07  山后的岔路       活着的人分开，同伴各一句。→ f_08
//   f_08  你的路          四条路。[神] 下山往北去侠岛（→ gd_01）。→ end_*
//   end_blade／end_ember／end_ferry／end_reform
// 本段自设自读的标记：f_counted、f_wall_drilled、f_saw_stakes、f_mage_read、f_raghu_calls、f_clause_found、
//   f_manual_passed、f_manual_kept、f_banner_wall、f_early_out、f_last_down、f_god_wall。

const PARLEY_CHECK = {
  skill: 'persuasion', dc: 16, alt: ['insight'], party: true,
  mods: [
    { if: 'flag.barugi_offer', n: 2, why: '巴鲁吉给过你位子' },
    { if: 'flag.barugi_met && !flag.barugi_offer', n: 1, why: '你同巴鲁吉当面谈过' },
    { if: 'flag.plague_helped', n: 1, why: '你护送僧医进过疫区' },
    { if: 'flag.pc_leader', n: 2, why: '你是寨里推出来的盟主' },
    { if: 'flag.drew_half_step', n: 1, why: '你让大元帅退过半步' },
    { if: 'flag.f_clause_found', n: 2, why: '木牌比条令少写了一项' },
    { if: 'party.yaze', n: 1, why: '雅泽替你核过条令' },
    { if: 'flag.settlers_burned', n: -3, why: '屯垦村是你们烧的' },
    { if: 'flag.plague_raid', n: -2, why: '你趁疫攻过营' },
    { if: 'flag.depot_burned', n: -1, why: '侠岛的粮台是你烧的' },
  ],
};

const PARLEY_FAIL = {
  text: '传令官听你说完，把木牌扶正了。他说元帅给他的权限到这块牌子为止，牌子上的字他一个也添不了。朱掌门看了你一眼，跟着他下了山。傍晚有几十个人放下兵器走了，他们领到的只有木牌上原有的那几条。',
  goto: 'f_06',
};

const WALL_SPECIALS = [
  {
    id: 'stakes', name: '砍断攀崖的桩索',
    desc: '桩索上还挂着后续的步军。成功时，所有敌人受到 3d8 点钝击伤害并倒地 1 回合。失败时，行动者受到 1d8 点穿刺伤害。',
    check: {
      skill: 'athletics', dc: 15, alt: ['acrobatics'],
      mods: [
        { if: 'flag.f_saw_stakes', n: 3, why: '你事先看清了桩位' },
        { if: 'flag.f_wall_drilled', n: 1, why: '守墙的人替你挡住了盾手' },
        { if: "origin == 'sect'", n: 1, why: '你砍了半辈子的树' },
      ],
    },
    success: { text: '你探出墙垛，两斧砍断了主索。整排桩索带着人荡了出去，挂在上面的步军摔在崖腰的石台上，已经翻上墙的几个被扯得站不住脚。', dmgAll: '3d8', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
    fail: { text: '主索是浸过油的三股麻绳，里面还绞着一根铁丝。你砍到一半，崖下的弩箭先到了。', selfDmg: '1d8', type: 'piercing' },
  },
  {
    id: 'mist', name: '请云雾师门放雾',
    desc: '云雾师门的人会借气养雾。成功时，所有敌人目盲 2 回合。失败时无事发生。',
    check: {
      skill: 'survival', dc: 17, alt: ['nature'],
      mods: [
        { if: 'flag.spring_saved', n: 5, why: '灵泉还在，他们的气养得足' },
        { if: 'flag.f_mage_read', n: 2, why: '你清楚那个法师会从哪里破雾' },
        { if: 'item.mist_mask', n: 1, why: '你有鱼鳔面罩，敢站进雾里指路' },
      ],
    },
    success: { text: '墙根下坐着的六个云雾师门弟子同时吐了一口气。雾从石缝里漫上来，转眼没过了墙垛。大地精的哨音乱了，盾手找不到自己那一排。', applyAll: { cond: 'blinded', turns: 2 } },
    fail: { text: '雾刚起来，就被柴棚的火头和山风冲散了，只在墙根留下薄薄一层。' },
  },
];

const WALL_FIGHT = {
  title: '寨破',
  intro: '第一排盾从墙垛外面冒了出来。寨门下面，披甲的战猪开始撞门。',
  enemies: [
    { id: 'hobgoblin_banneret', name: '旗官' },
    { id: 'hobgoblin_legionary', n: 2, name: '步军老兵' },
    { id: 'boar_rider' },
    { id: 'command_guard' },
  ],
  specials: WALL_SPECIALS,
  noAwe: true,
  win: {
    effects: ['flag stockade_held', 'world folk +1', { if: 'flag.f_last_down', then: ['world order -1'] }, 'xp 900'],
    goto: 'f_07',
  },
  lose: {
    effects: [{ if: '!flag.f_early_out', then: ['world folk -1'] }, 'hp 1'],
    goto: 'f_07',
  },
};

export const SCENES = {
  f_01: {
    id: 'f_01',
    title: '三天',
    chapter: '终章 · 盟主',
    loc: '仙界最南端 · 断云寨',
    date: '1461年10月',
    text: [
      '断云寨修在仙界最南端的一道山梁上，三面是崖，上山只有一条窄道。十月初，命令秩序的兵到了山下。命令秩序是大地精的军国，十四年前从北边打进仙界，如今城镇、关口和侠岛都在他们手里。这座寨子是最后一处没有向他们登记的地方。',
      '你站在寨墙上往下看。山脚扎着两个团的步军，营帐排成笔直的行列，旁边是血歌兽人的窝棚，血歌是替大地精打头阵的奴隶氏族。一队工兵拉着绳尺在量山梁的崖壁。照他们的章法，营盘扎稳、崖壁量完就攻寨，算下来还有三天。',
      '寨里有三百个能打的，九百个老弱，粮够吃九天。侠客是仙界修正道的各门各派，十四年前在侠岛开会的掌门有四十多位，今天在这道山梁上的只剩四个。那场大会你也在场，从那里一路退到了这里。',
      { if: 'world.league >= 6', text: '寨墙上的岗是混着排的。御犛门的斧手旁边站着鳝鱼田的矛手，室利的老兵替傲山的弟子看着背后。换岗的时候，没有人先问对方是哪一派的。' },
      { if: 'world.league < 6', text: '寨墙被分成了几段，御犛门守东墙，傲山守西墙，段与段之间留着几步没有人站的空当。各派换岗的时辰也不一样。' },
      { if: 'world.folk >= 5', text: '天黑以后，山下的村民背着粮袋从后山的小路摸了上来。他们放下粮食就走，不留名字，只说家里有人在寨里。' },
      { if: 'world.folk < 5', text: '后山的小路上没有人来。山下的村子大半空了，剩下的人家不敢往寨里送一粒粮。' },
      { if: 'world.order >= 9', text: '守后山的人回报，通往茫檀河谷的小路口也立起了大地精的哨棚。茫檀在仙界以南，那条小路是寨里人唯一的退路。' },
      { if: 'is.immortal', text: '十四年了。同你一起下山的人，有的埋在鳝鱼田，有的埋在江流堡，活着的都添了白发和伤。你还是1447年的样子，寨里新来的孩子以为你是谁家的后生。' },
      { if: 'is.god', text: '山下的营盘比寻常离山脚远了半里。那是他们量出来的，量的是你够得到多远。夜里他们的哨比平常多一倍，没有一个哨兵肯背对着山站。' },
    ],
    first: [
      'world order +1',
      { if: 'world.order < 6', then: ['world order +1'] }, { if: 'world.order < 6', then: ['world order +1'] },
      { if: 'world.order < 6', then: ['world order +1'] }, { if: 'world.order < 6', then: ['world order +1'] },
      { if: 'world.order < 6', then: ['world order +1'] },
      { if: 'world.gates > 5', then: ['world gates -1'] }, { if: 'world.gates > 5', then: ['world gates -1'] },
      { if: 'world.gates > 5', then: ['world gates -1'] },
      'quest q_main stage 7',
    ],
    shop: {
      name: '断云寨的库房',
      blurb: '守库的是傲山的弟子。各派带上山的药和兵器都堆在这里，拿钱换，也收东西。',
      stock: ['healing_potion', 'greater_healing_potion', 'superior_healing_potion', 'bandage', 'antidote', 'alchemist_fire', 'yanshen_tea', 'command_halberd', 'command_scale'],
      markup: 1.2,
    },
    choices: [
      {
        text: '劝各派把岗混着排，别各守各的一段',
        if: 'world.league < 6', once: true,
        check: {
          skill: 'persuasion', dc: 15, alt: ['intimidation'], party: true,
          mods: [
            { if: 'rep.sects >= 3', n: 2, why: '各派掌门信得过你' },
            { if: 'flag.saved_rearguard', n: 1, why: '鳝鱼田你带住过断后的队列' },
            { if: 'party.raghu', n: 2, why: '罗怙替你排好了岗表' },
          ],
        },
        ok: { text: '你拿着岗表一段一段走过去，把道理说了三遍：他们攀墙专找两派中间的空当。到天黑，东墙和西墙之间的空当里站上了人，御犛门和傲山的弟子第一次用了同一个口令。', effects: ['world league +1'] },
        fail: { text: '御犛门的人说傲山的弟子打起来先看师兄的脸色，傲山的人说御犛门只会往前冲。两边都给了你面子，各挪了三步，中间的空当还在。背后有人说你管得太宽。', effects: ['rep sects -1'] },
      },
      {
        text: '数清山下的营盘和旗号，看他们来了哪些兵',
        once: true,
        check: {
          skill: 'perception', dc: 15, alt: ['history'], party: true,
          mods: [
            { if: "origin == 'deserter'", n: 3, why: '你在这样的营里住过' },
            { if: 'item.drill_manual', n: 2, why: '操典上写着扎营的规矩' },
            { if: 'flag.knows_command_way', n: 1, why: '你弄清过他们的编制' },
          ],
        },
        ok: { text: '你在墙上趴到了后半夜。两个团的步军是猪令的，猪令是命令秩序三令里管步卒和先锋的一令。营门右手另有一小队黑甲，那是大元帅的亲军，腰上挂着寇拉希的粉囊。寇拉希是黑魔晶，粉末撒开，法术和外放的气都使不出来。崖脚还有一个戴镣的法师。你把这些都告诉了守墙的人。', effects: ['flag f_counted'] },
        fail: { text: '你探出墙垛想看清营门右手那一小队是什么兵，山腰的斥候先看见了你。一支箭擦着你的肩膀钉进了木桩。你只数清了两个团的步军，别的没有看明白。', effects: ['hp -6'] },
      },
      {
        text: '教守墙的人怎样对付攀上来的盾手',
        if: 'is.martial', tag: '习武', once: true,
        effects: ['flag f_wall_drilled', { if: 'party.raghu', then: ['approval raghu +1'] }],
        result: '盾手翻墙垛的那一下，盾是举不稳的。你让守墙的人两个一组，一个用长杆顶盾沿，一个往盾下面扎。练到第二天傍晚，连傲山那几个只练过剑的弟子也能顶住了。{?party.raghu:罗怙在旁边看完，只改了一处：顶盾的人站左边。|}',
      },
      {
        text: '回棚里睡足一觉，把伤养好',
        once: true,
        effects: ['rest long'],
        result: '你睡了一整夜，又睡了半个白天。醒来的时候，有人在你的草铺旁边放了一碗栗子粥，已经凉了。',
      },
      { text: '去晒谷场：萧英派人来请你', goto: 'f_02' },
    ],
  },

  f_02: {
    id: 'f_02',
    title: '最后一次正道大会',
    art: 'ev_multi_racial_merc',
    loc: '断云寨 · 晒谷场',
    text: [
      '晒谷场在寨子中央，是寨里唯一的一块平地。萧英让人把她抬到了这里。她是义贼坞的坞主，今年七十九岁，她那一派几代人替百姓偷运粮和人，如今只剩她和几条船。场上坐着四位掌门和各派领头的弟子，三十来个人，围着一盘石碾。其中有御犛门的掌门陆真，她在南边打了九年游击，左眼已经看不见了。',
      { speaker: '萧英', text: '照规矩，正道大会要首座来召。首座的位子现在在一个大地精手里，那今天就不叫正道大会，叫几个老家伙坐一坐。要定的只有一件事：后天寨子破了，这一千二百个人听谁的。' },
      '首座是武林名义上的共主。九年前，命令秩序的大元帅莫古翁攻破江流堡，照“胜了首座就是首座”的规矩拿走了这个名分。盟主是另一回事，那是战时号令各派的人，三百多年没有立过。十四年前各派为它争了一个月，没有争出结果。',
      { if: 'flag.seal_kept', text: '你把首座的旧印从怀里取出来，放在石碾中间。它是江流堡陷落前从静思堂带出来的，侠岛上那位大元帅用的印是后来另刻的。场上的人都看着它，没有一个人伸手去碰。' },
      { if: '(world.league >= 6 || rep.sects >= 4) && !is.god', speaker: '陆真', text: '我只会打，不会管人。这十四年是谁把各派的人拢在一起的，在座的都看见了。我推{pc}。' },
      { if: '(world.league >= 6 || rep.sects >= 4) && !is.god', text: '陆真说完就坐了回去。萧英说她也是这个意思。场上没有人反对。十四年里，各派第一次没有为这件事吵起来。' },
      { if: '!(world.league >= 6 || rep.sects >= 4) && !is.god', text: '御犛门的掌门陆真要带能打的人进山接着打。傲山的继任掌门要趁还有价可谈，带人下山登记。两个人各说了一遍，谁也没有说服谁。场上静了下来，三十来个人都看着你。' },
      { if: 'is.god', text: '后排有人说，还议什么，仙人就在这里，仙人不会输，盟主自然是仙人。附和的人很多，连傲山那位想下山登记的继任掌门也点了头。' },
      { if: 'is.god', speaker: '陆真', text: '你当盟主，我没有二话。我只问一句：你当了盟主，那我们干什么。' },
      { if: 'party.liuheng', speaker: '柳蘅', text: '十四年前我会说，谁打得赢谁当。后来我带过四十个人从山里撤下来，才清楚那是两件事。你定吧，鳝鱼田的人听得进你的话。' },
      { if: 'party.raghu', speaker: '罗怙', text: '谁当都行，今晚就得定。队伍最怕的是后天早上有两个人同时喊号。' },
    ],
    first: ['codex mengzhu'],
    choices: [
      {
        text: '接下盟主：后天这一千二百人听你的号令',
        if: 'world.league >= 6 || rep.sects >= 4',
        effects: ['flag pc_leader', 'world league +1'],
        result: [
          { if: "faction == 'mountain'", text: '你对众人说，寨子守不住，要守的是各派的师承。后天谁走哪条路你不拦，可是每一派都得有人带着功夫活着走出去。' },
          { if: "faction == 'people'", text: '你对众人说，后天先走的是老人和孩子。能打的人留在墙上，替他们多守一个时辰算一个时辰。' },
          { if: "faction == 'vengeance'", text: '你对众人说，寨子会丢，仗没有打完。后天从墙上撤下来的人，愿意接着打的跟你进山。' },
          '陆真第一个站起来，照侠客的礼数向你抱拳，然后是傲山的继任掌门，然后是各派的弟子。萧英坐在椅子上欠了欠身。仙界三百多年来的第一个盟主，手下不到一千三百人，其中九百个拿不动兵器。当晚的岗是你排的。',
        ],
        goto: 'f_03',
      },
      {
        text: '推举陆真：墙上的事该由最会打的人定',
        effects: ['flag leader_declined', 'flag luzhen_leader', 'rep sects +1'],
        result: '你说后天是一场硬仗，喊号的应该是打了九年仗的人。陆真盯着你看了一会儿，说她接，可她只管墙上的事，下了墙各人去哪里，她不管，也管不了。傲山的继任掌门没有反对。散会时萧英拉住你的袖子，说你躲得倒快。',
        goto: 'f_03',
      },
      {
        text: '主张不立盟主：你去把每条路问清楚，各人自己选',
        effects: ['flag leader_declined', 'rep commons +1'],
        result: [
          '你说，这一千二百人里有想打的，有想回家的，有想坐船走的，没有一个号令能让他们都服气。后天墙上听陆真的，下了墙各走各的路。哪条路通到哪里、要付什么价，你今明两天替大家问清楚。',
          { if: "faction == 'vengeance'", text: '陆真问，你不是说过不能降吗，怎么替要下山的人也问起路来了。你说，路问清楚了，留下来的人才是自己愿意留的。' },
          '萧英说这话在理，她的船能装多少人，今晚就报给你。',
        ],
        goto: 'f_03',
      },
      {
        text: '接下盟主：他们认定仙人不会输，那就由你来当',
        if: 'is.god', tag: '神',
        effects: ['flag pc_leader', 'flag god_leader', 'world league +2', { if: 'party.raghu', then: ['approval raghu +1'] }],
        result: '没有人反对。陆真把那句话又问了一遍：你当了盟主，那她们干什么。你没有答，拿过岗表开始排岗。排到一半，她把岗表拿了过去，说东墙她熟。傲山的继任掌门凑过来，认下了西墙。当晚的岗是三十来个人围着石碾一起排完的，没有人先去睡。{?party.raghu:罗怙把排好的岗表从头看到尾，只改了一处换岗的时辰。|}',
        goto: 'f_03',
      },
    ],
  },

  f_03: {
    id: 'f_03',
    title: '名册',
    loc: '断云寨 · 西寨墙',
    text: [
      '散会后你上了西寨墙。从这里往北，天晴时能望见几重山，山的另一边是北方的水田，鳝鱼田原先的山门就在那里。鳝鱼田是北方的大派，十三年前在自家的田里迎战命令秩序，一天之内败了，靳掌门死在田埂上。',
      { if: 'party.liuheng', text: '柳蘅是靳掌门的大弟子，今年四十一岁。她在墙垛上铺开一卷油布，里面是鳝鱼田的名册：二百年来每一个弟子的名字，一代一代抄下来。最后一页是她的字迹，四十个名字，是她这些年在山里收的人。{?flag.liuheng_maimed:她翻页用的是左手。九年前在静思堂门前，她的右腕被莫古翁拧断了，一直没有长好。|}' },
      { if: 'party.liuheng', speaker: '柳蘅', text: '后天以后，鳝鱼田没有山门，也没有田，只剩这卷东西和四十个人。你说，它往后放在哪里。' },
      { if: 'party.liuheng', text: '她说了三个去处。刻在断云岭的石壁上，人走散了，名字还在仙界。带去东边的烟州，在那里重立山门。或者交给侠岛的登记处，换北边那片水田上还有人能顶着鳝鱼田的名号种地、教枪。' },
      { if: 'party.liuheng && !flag.ferry_route && !flag.bianfang_passage', text: '去烟州要有船路，眼下没有谈成，这一条她只是提了一句。' },
      { if: 'party.liuheng && is.god', speaker: '柳蘅', text: '我师父练了四十年，死在自己的田埂上。那年背着伤员走的人里有你。名册的事我听你的，这同你是不是仙没有关系。' },
      { if: '!party.liuheng && flag.liuheng_left', text: '墙垛旁边没有人。柳蘅是靳掌门的大弟子，九年前在静思堂门前同你翻了脸，带着鳝鱼田的名册独自去了北边。前几天有人从北边带来一句话：她在侠岛的登记处教了八年枪，教的是命令秩序操典里的枪法，没有教过一式滑鳝道。' },
      { if: '!party.liuheng', text: '守这段墙的是鳝鱼田剩下的几个弟子。他们用矛尖在墙垛的木头上刻字，刻的是自己记得的师兄师姐的名字，刻了十几个就想不起来了。' },
    ],
    choices: [
      {
        text: '询问柳蘅：她自己想把名册放在哪里',
        if: 'party.liuheng', once: true,
        check: {
          skill: 'insight', dc: 14,
          mods: [
            { if: 'approval.liuheng >= 3', n: 2, why: '她肯同你说心里话' },
            { if: 'flag.saved_eel_disciples', n: 1, why: '鳝鱼田的人是你接应出来的' },
          ],
        },
        ok: { text: '她把名册翻回第一页，手指按在开派祖师的名字上。她说，师父交给她的时候只说了两个字：带走。没有说带到哪里。她怕的是无论放在哪里，往后的人翻开它，只当它是一卷旧纸。她说，你选的那一处，要有人肯每年去看它一眼。', effects: ['approval liuheng +1'] },
        fail: { text: '她把名册合上了一半。她说，问你是因为她自己想了三天没有想出来，你倒反过来问她。鳝鱼田的人从不把难处推回给别人，这一条你记着。', effects: ['approval liuheng -1'] },
      },
      {
        text: '主张刻上石壁：人走散了，名字留在仙界的山里',
        if: 'party.liuheng',
        effects: ['flag roster_stone', 'quest q_liuheng done', 'rep sects +1'],
        result: '柳蘅当晚就带着四十个人去了后山的石壁。她不让别人代刻，自己拿凿子从开派祖师的名字刻起，弟子在旁边举着火把念。刻到靳掌门那一行，她停了很久，然后把这三个字刻得比别的深了一倍。',
        goto: 'f_03b',
      },
      {
        text: '主张带去烟州：在那边重立鳝鱼田的山门',
        if: 'party.liuheng && (flag.ferry_route || flag.bianfang_passage)',
        effects: ['flag roster_east', 'quest q_liuheng done', 'approval liuheng +1'],
        result: '柳蘅把名册重新裹好，在油布外面又缠了一层防水的鱼皮。她说烟州没有水田，滑鳝道的步法得在河滩上重新练。她问你烟州的泥是什么颜色，你答不上来。她说没关系，到了就见到了。',
        goto: 'f_03b',
      },
      {
        text: '主张交去登记：让北边的水田上还有人姓鳝鱼田',
        if: 'party.liuheng',
        effects: ['flag roster_registered', 'quest q_liuheng done', 'rep command +1', 'rep sects -1'],
        result: '柳蘅的手在名册上按了很久。她说，登了记，鳝鱼田的弟子要去操盾列，教的枪也得是操典上的枪，可是那片田里还会有人自称鳝鱼田的人。她说骂名她来担，这是大弟子该担的。旁边几个别派的弟子听见了，走开了。',
        goto: 'f_03b',
      },
      {
        text: '帮鳝鱼田的弟子回想名字，把墙垛刻满',
        if: '!party.liuheng',
        effects: ['rep sects +1'],
        result: '你记得的名字比他们多。鳝鱼田战前的大会上你见过他们的师兄师姐，有几个还同你动过手。你一个一个报出来，他们一个一个刻上去。这段墙后天就要丢，他们还是刻得很深。',
        goto: 'f_03b',
      },
      { text: '离开西墙，去柴门的柴棚', if: '!party.liuheng', goto: 'f_03b' },
    ],
  },

  f_03b: {
    id: 'f_03b',
    title: '操典与斧谱',
    loc: '断云寨 · 柴棚',
    text: [
      '寨子北角的柴棚归柴门用。柴门是北边斧柯山上砍柴的小门派，{?origin == \'sect\':也是你的师门|十四年前收留了你}。全派的功夫只有三斧：劈、斩、挑。到了断云寨，他们每天的早课没有变，每人一千斧，全寨烧的柴都是这样劈出来的。',
      '棚里年纪最小的弟子是个十一岁的女孩，三年前在逃难的山道上被柴门捡回来。天快黑了，她还在对着一段栗木较劲，斧子落下去总是偏半寸。',
      { if: 'item.axe_manual', text: '斧谱在你的行囊里。它是柴门二百年的功夫，用炭画在树皮上，一共三十几张。后天以后它跟着谁走，要在今天定下来。' },
      { if: '!item.axe_manual', text: '柴门的斧谱没有带到这里。三斧的练法如今只在活人身上，寨里会全套的不到十个人，你是其中一个。' },
      { if: 'party.raghu && flag.raghu_stayed', text: '罗怙坐在棚口的柴墩上等你。他是室利的老校尉，今年七十二岁，大半辈子都在琢磨大地精的操典。他把一本手抄的册子放在你手里，页边密密地写着他的批注。' },
      { if: 'party.raghu && flag.raghu_stayed && !is.god', speaker: '罗怙', text: '这十四年，我教会了大概两百个人一件事：前面的人倒了，往前走一步。别的都在这本册子里。我七十二岁了，等不到你们立起下一座寨子，这本册子等得到。' },
      { if: 'party.raghu && flag.raghu_stayed && is.god', speaker: '罗怙', text: '你守的口子我从来不派人，省下来的人我都教了队列。这本册子你替我交给学得最好的那一个。' },
      { if: '!party.raghu && flag.raghu_west', text: '室利的老校尉罗怙两年前回了西边，去打他自己国家的最后一仗。{?item.drill_manual:他留下的操典抄本在你的行囊里，页边的批注你已经背得出来。|他教过的那两百来人，如今散在寨墙的各段上。}' },
      { if: "origin == 'sir' && (flag.r_banner || item.sir_banner)", text: '你的行囊最下面还压着一面旗。那是广室城陷落前最后一面义军的丝旗，你从室利把它带出来，背了十四年。' },
    ],
    first: [
      { if: 'party.raghu && flag.raghu_stayed', then: [{ if: 'item.drill_manual < 1', then: ['item +drill_manual'] }, 'quest q_raghu done'] },
      'quest q_home done',
    ],
    choices: [
      {
        text: '请罗怙后天坐镇寨门，替你喊换排的号',
        if: 'party.raghu', once: true,
        effects: ['flag f_raghu_calls', 'approval raghu +1'],
        result: '罗怙说他上不了墙了，可是嗓子还在。他让人把柴墩搬到寨门后面的土台上，说从那里听得见对面的哨音，他们换排，他就喊。他把缺了半只的左耳朝向山下，试了试风向。',
      },
      {
        text: '把室利的丝旗挂上北寨墙，让山下的人看见',
        if: "origin == 'sir' && (flag.r_banner || item.sir_banner)", tag: '室利', once: true,
        effects: ['flag f_banner_wall', 'rep sir +1'],
        result: '旗已经褪成了灰白色，旗边缺了几块。你把它系在北墙最高的那根木桩上。寨里还活着的室利遗民一个一个走过来，在旗下面站了一会儿。山下营里有老兵认得它，十四年前他们在广室城的城头见过同样的一面。',
      },
      {
        text: '把斧谱交给最小的弟子：让它跟着最年轻的人走',
        if: 'item.axe_manual',
        effects: ['flag f_manual_passed', 'rep home +1'],
        result: '女孩两只手接过那卷树皮，不敢用力，怕把炭画蹭掉。她一张一张翻到最后，问你第四斧画在哪一张上。你说谱上只有三斧，第四斧画不出来。她把斧谱贴身捆好，又去劈那段栗木了。',
        goto: 'f_04',
      },
      {
        text: '把斧谱留在自己身上：你走到哪里，柴门就在哪里',
        if: 'item.axe_manual',
        effects: ['flag f_manual_kept'],
        result: '你把斧谱重新包好，放回行囊。然后你站到女孩身后，握住她的手腕，带着她劈了一斧。落下去的时候吐气，提起来的时候吸气。木头从正中裂开了。她回头看你，你让她照这个样子再劈九百斧。',
        goto: 'f_04',
      },
      {
        text: '把会全套三斧的人叫来，凭记忆重画一份斧谱',
        if: '!item.axe_manual',
        check: {
          skill: 'history', dc: 15, alt: ['performance'], party: true,
          mods: [
            { if: "origin == 'sect'", n: 3, why: '你是照着原谱练出来的' },
            { if: 'flag.s_thousand_cuts', n: 1, why: '一千斧你一斧也没有省过' },
            { if: 'rep.home >= 3', n: 1, why: '柴门的人都肯来帮你' },
          ],
        },
        ok: { text: '九个人围着火堆画了一夜。一个人比划，其余的人挑错，吵到天亮，三十四张树皮画齐了。挑斧的收势有两种说法，你让人把两种都画了上去。女孩替你们磨了一夜的炭条。', effects: ['item +axe_manual', 'flag f_manual_passed', 'rep home +1'], goto: 'f_04' },
        fail: { text: '九个人围着火堆画了一夜，劈和斩画齐了，挑斧的后半截各人记的都不一样，谁也说服不了谁。画出来的二十张你交给了女孩，缺的那些，只能等她自己砍出来。', effects: ['flag f_manual_passed'], goto: 'f_04' },
      },
      {
        text: '陪女孩劈完今天的一千斧，别的不去想',
        if: '!item.axe_manual',
        effects: ['rep home +1', 'flag f_manual_kept'],
        result: '你站到她身后，握住她的手腕带了一斧。落下去的时候吐气，提起来的时候吸气。劈到六百多斧，她的胳膊开始发抖，你没有让她停。最后一斧落下去的时候天已经黑透，木头是从正中裂开的。',
        goto: 'f_04',
      },
    ],
  },

  f_04: {
    id: 'f_04',
    title: '药箱',
    loc: '断云寨 · 伤棚',
    text: [
      '伤棚搭在寨子背风的一面，三十几张草铺，躺着这些年在山里攒下来的伤员，还有上个月在山道上断后的人。棚里烧着艾草，熬药的锅从早到晚没有离过火。后天这些人怎么走，是寨里最难办的一件事。',
      { if: 'party.jivaka', text: '耆婆在给一个断了腿的少年换夹板。他是行脚的虎人僧医，走的是谦仆道：替人做事，不问对方是谁。今年他五十八岁，胡须白了一半，藤药箱已经换到第三只。他换完夹板，洗了手，把另一只没有用过的药箱推到你面前。' },
      { if: 'party.jivaka', speaker: '耆婆', text: '这一只给你，里面的东西你都见我用过。后天有人进山，有人往别处去，我只能跟一边。进山的人里有十一个走不了路，要人背，也要人治。{?flag.ferry_route:坐船的人更多，到了烟州，等着看病的比整个仙界的人还多。|}我两边都放不下，你替我拿个主意。' },
      { if: 'party.jivaka && is.god', speaker: '耆婆', text: '你一晚上治得好这一棚的人，我见过。所以我得挑一个你不在的地方待着，那里才用得上我。挑好了我告诉你。' },
      { if: '!party.jivaka && flag.jivaka_left', text: '伤棚里管事的是一个傲山的女弟子。她裹伤的手法你认得：布条先绕两圈固定，再斜着往上走，结打在伤口的对侧。那是虎人僧医耆婆的裹法。{?flag.prisoners_killed:九年前你在江流堡下令杀俘，他当场离开了你。|三年前你趁疫攻打营寨，他离开了你。}她说教她的是金虎寺的一个和尚，那个和尚又是跟一个老虎人学的。' },
      { if: '!party.jivaka && !flag.jivaka_left', text: '伤棚里管事的是一个傲山的女弟子，手下只有两个半大的孩子。药不够用，她把用过的绷带煮了又煮，晾满了棚子后面的绳子。' },
    ],
    first: [{ if: 'party.jivaka', then: ['item +healers_satchel', 'quest q_jivaka done'] }],
    choices: [
      {
        text: '留下帮忙：给草铺上的伤员换一遍药',
        once: true,
        check: {
          skill: 'medicine', dc: 14, party: true,
          mods: [
            { if: 'party.jivaka', n: 2, why: '耆婆在旁边指点' },
            { if: 'item.healers_satchel', n: 1, why: '你手边有一只齐全的药箱' },
          ],
        },
        ok: { text: '你从棚口换到棚尾，三十几个人，换完时天已经亮了。有两处伤口开始发黑，你剜掉了烂肉，重新上了药。管事的人说，这两个人后天能自己走了。', effects: ['rep commons +1', 'world folk +1'] },
        fail: { text: '换到第十几个人的时候，你的手已经不稳了。一罐熬了半天的药被你碰翻在火塘里，滚烫的药汁溅在你的手背上。剩下的人只能用清水洗一洗伤口。', effects: ['hp -5'] },
      },
      {
        text: '同耆婆分吃行囊里最后一块肉干',
        if: "party.jivaka && race == 'harimari'", tag: '虎人', once: true,
        effects: ['approval jivaka +1'],
        result: '寨里断肉已经半个月了。虎人不吃肉撑不住，这件事只有虎人自己清楚。耆婆接过半块肉干，嚼得很慢。他说金虎寺的斋堂每逢初一炖一锅羊骨，全寺的虎人排着队等。金虎寺今年夏天陷落了。',
      },
      {
        text: '请耆婆留在山里：走不了路的人离不开他',
        if: 'party.jivaka',
        effects: ['flag jivaka_hills', 'approval jivaka +1'],
        result: '耆婆点了头，开始把药分成小包，一个伤员一包，包上用炭写着一天吃几次。他说山里采得到七成的药，剩下三成他想办法。他又说，往后山里要是抬来了大地精的伤兵，他也是要治的，这一条你事先同进山的人讲明白。',
        goto: 'f_04b',
      },
      {
        text: '请耆婆跟船去烟州：那边等着看病的人更多',
        if: 'party.jivaka && flag.ferry_route',
        effects: ['flag jivaka_east'],
        result: '耆婆想了一会儿，说好。他花了一夜，把裹伤、正骨、退热的办法教给了管伤棚的傲山女弟子，又把自己那只用旧的药箱留给了她。那十一个走不了路的人，他一个一个去看了一遍，每人的草铺边都留下了药。',
        goto: 'f_04b',
      },
      { text: '离开伤棚，去北面的崖边', if: '!party.jivaka', goto: 'f_04b' },
    ],
  },

  f_04b: {
    id: 'f_04b',
    title: '镣',
    loc: '断云寨 · 北崖',
    text: [
      '从伤棚出来，你走到了北面的崖边。崖下六七丈的地方，命令秩序的工兵吊着绳子，正往石缝里打铁桩。工兵营多是女兵，领头的照例是女军官。铁桩是给步军攀崖用的，桩打到哪里，后天的人就从哪里上来。',
      { if: 'party.yaze', text: '雅泽蹲在崖沿上看了很久。她是大地精，原先是狼令工兵营的队正，今年四十五岁。她的弟弟天生会法术，照军法要锁上寇拉希的镣，寇拉希是能让法术失效的黑魔晶。当年是她亲手把弟弟交了出去，弟弟死在镣里，她是在那以后走出军营的。' },
      { if: 'party.yaze', speaker: '雅泽', text: '桩距四尺，斜向上，每排七根。带队的人学的是我那一期的教程。逃官自首，照条令降三等，不处死。{?flag.barugi_offer:狮令给了你位子，章程里也许真有我这种人的位置。|}我可以留在山里教人筑寨，也可以等寨里的人走完，下山去领处分。两条路我都算过，算不出哪一条是对的。' },
      { if: 'party.kazu', text: '卡祖站在你旁边，袖口挽着，手腕上两圈旧疤露在外面。他是大地精，天生会法术。命令秩序把一切施法者叫作萨满，要用寇拉希的镣锁起来，寇拉希是能让法术失效的黑魔晶。十四年前你从军营里把他带了出来，那年他十六岁，今年三十。' },
      { if: 'party.kazu', text: '崖脚有一个戴镣的法师，由两个兵牵着，在驱散山腰的雾。卡祖一直看着那个人。' },
      { if: 'party.kazu', speaker: '卡祖', text: '我要是没走，现在就是他。{?flag.ferry_route:萧坞主的船去烟州，听说那边的法师不用上镣，还能自己收徒弟。|}我想留在山里，这里有人教会了我不用别人牵着也能有用。可我在山里待一天，追我的兵就在山里多搜一天。这次我想先听你的。' },
      { if: '!party.kazu && flag.kazu_returned', text: '崖脚有一个戴镣的法师，由两个兵牵着，在驱散山腰的雾。卡祖是你当年从军营带出来的大地精少年，天生会法术。九年前在江流堡，他自己走回对岸换老弱出堡，重新上了镣。他今年该三十岁了。隔得太远，你看不清那个人的脸。' },
      { if: '!party.yaze && flag.yaze_traded', text: '打桩的工兵里有一个人手脚比别人都准，肩上是什长的军阶。雅泽是当年走出军营、投到你们这边的工兵军官，原先是队正。九年前在江流堡，她自己同意被交回去，换了老弱出堡。逃官被交回去，照条令降三等，队正降下来正是什长。隔着六七丈，你认不出那个人是不是她。' },
      { if: '!party.yaze && flag.yaze_left', text: '看着那些桩，你想起了雅泽。她是当年走出军营、投到你们这边的工兵军官，这样的桩距她一眼就报得出来。四年前你们烧了屯垦村，她当天就走了，此后再没有她的消息。' },
      { if: 'is.god', text: '打桩的工兵抬头看见了你，手里的锤子停了。领头的军官吹了三次哨，才把人重新赶回桩位上。' },
    ],
    first: [
      { if: 'party.yaze', then: ['quest q_yaze done', 'flag f_saw_stakes'] },
      { if: 'party.kazu', then: ['quest q_kazu done'] },
    ],
    choices: [
      {
        text: '趴在崖沿数桩位，记下他们打算从哪几处上来',
        if: '!party.yaze', once: true,
        check: {
          skill: 'perception', dc: 15, alt: ['investigation'], party: true,
          mods: [
            { if: 'flag.f_counted', n: 2, why: '你数过山下的营盘' },
            { if: "origin == 'deserter'", n: 1, why: '你见过工兵营怎样干活' },
            { if: 'item.drill_manual', n: 1, why: '操典里有攀城的章法' },
          ],
        },
        ok: { text: '你趴到了天黑。桩一共三路，每路七根一排，斜着往上，三路的顶端都对着寨门两侧的墙垛。你用炭把三处位置画在了墙垛背面，告诉守墙的人：后天主索会系在这里。', effects: ['flag f_saw_stakes'] },
        fail: { text: '你刚把半个身子探出崖沿，下面就有人吹了哨。一支弩箭钉进你手边的石缝，崩起的碎石划破了你的额角。你只看见了最近的一路桩。', effects: ['hp -6'] },
      },
      {
        text: '辨认崖脚那个戴镣的法师练的是哪一路法术',
        if: 'is.caster', tag: '施法者', once: true,
        check: { skill: 'arcana', dc: 14, mods: [{ if: 'party.kazu', n: 2, why: '卡祖认得镣环解开一环是什么样子' }] },
        ok: { text: '他的手势是引风的一路，口诀念得很快，每念完一段，拿钥匙的兵就把镣环合上。他破雾靠的是把风从崖脚往上赶。后天要是起雾，得从背风的墙根起。你把这一点告诉了云雾师门的人。', effects: ['flag f_mage_read'] },
        fail: { text: '隔得太远，他的手势被牵着他的兵挡住了一半。你盯得太久，那个法师抬起头，朝你站的地方看了一眼，很快又低了下去。' },
      },
      {
        text: '请雅泽留在山里：往后的寨子要靠她教人筑',
        if: 'party.yaze',
        effects: ['flag yaze_hills', 'approval yaze +1'],
        result: '雅泽说好。她用炭在墙垛背面画出了三路桩的位置，告诉守墙的人主索会系在哪里。然后她说，断云寨的毛病是只有一条退路，下一座寨子她来选地方，要有水，要有两条以上的路，崖得是打不进桩的页岩。',
        goto: 'f_05',
      },
      {
        text: '准雅泽寨破后下山自首：让她去看章程里有没有她',
        if: 'party.yaze',
        effects: ['flag yaze_surrendered'],
        result: '雅泽说，后天她守完墙再走，这是两件事，不能混在一起。她用炭在墙垛背面画出了三路桩的位置。画完，她把这些年攒下的筑寨图样卷成一卷交给你，说降三等是什长，她当过，她知道怎么从那里重新做起。',
        goto: 'f_05',
      },
      {
        text: '告诉卡祖：这件事该由他自己定，你听他的',
        if: 'party.kazu',
        effects: ['flag kazu_hills', 'approval kazu +2'],
        result: '卡祖愣了一下，然后笑了。他说十四年前他问过你他该站在哪里，你说了他就站。现在你让他自己说。他看着崖脚那个戴镣的人，说他留在山里。追他的兵多搜一天，别处的人就能多走一天。他说这一次没有人替他拿主意，是他自己愿意留下的。',
        goto: 'f_05',
      },
      {
        text: '劝卡祖留在山里：这里的雾和人都用得着他',
        if: 'party.kazu',
        effects: ['flag kazu_hills', 'approval kazu +1'],
        result: '卡祖点了点头。他说云雾师门的人教过他养雾，那是气，不是法术，镣锁不住。往后他想两样一起用，看看命令秩序的条令里有没有管这个的。他把袖口放了下来，遮住了手腕上的疤。',
        goto: 'f_05',
      },
      {
        text: '送卡祖上去烟州的船：那边的法师不用上镣',
        if: 'party.kazu && flag.ferry_route',
        effects: ['flag kazu_east'],
        result: '卡祖很久没有出声，手指一直摸着腕上的疤。然后他说好，他去。他想看看一个法师不戴镣、也不用躲的地方是什么样子。他问你，到了那边要是有人问他从哪里来，他该说仙界，还是说翠玉矿都，大地精在山腹里的老家。你说随他。',
        goto: 'f_05',
      },
      { text: '回寨门去：山道上来了打白旗的人', if: '!party.yaze && !party.kazu', goto: 'f_05' },
    ],
  },

  f_05: {
    id: 'f_05',
    title: '劝降',
    loc: '断云寨 · 寨门外',
    text: [
      '攻寨的前一天午后，山道上来了两个人，前面的举着一面白旗。守门的弟子拉开了弓，你让他们把弓放下。',
      '举旗的是狮令的传令官，一个中年的大地精，甲片擦得很亮。狮令是命令秩序三令里管外交和招降的一令，元帅叫巴鲁吉。走在后面的是朱掌门。她原是戟林的掌门，枪法曾是武林第一，九年前在静思堂前跪了，此后在侠岛当协理，替命令秩序管各派的名册。她胖了，没有带枪。',
      '传令官把一块木牌立在寨门前。上面是巴鲁吉的条件：放下兵器，登记，各回各的山门，每旬点名，领头的人去侠岛住三年。他说这是最后一次开价，明天拂晓以后，木牌上的话作废。',
      { speaker: '朱掌门', text: '我不是来替他们说话的。我来告诉你，这块牌子上写的，他们都会照办，我看了九年。牌子上没写的，你现在不争，以后就没有地方争了。' },
      { if: "origin == 'deserter'", text: '传令官看了你一会儿，叫出了你十四年前的军阶和番号。他问你当年为什么走。{?flag.d_why_order:你说，“就地处置”那道命令，你执行不下去。|}{?flag.d_why_shears:你说，为了一个老织工，她手里只有一把剪刀。|}{?flag.d_why_self:你说，你算出来下一个轮到的就是你自己。|}他听完说，逃兵的案子不归他管，今天他只管这块牌子。' },
      { if: 'party.yaze', speaker: '雅泽', text: '木牌上的条件我核过了，每一条都在招降条令的范围以内。条令允许的比这多。他带的那个本子里有全文。' },
      { if: 'is.god', text: '传令官身后还跟着两个兵，抬着一只木箱。箱盖打开，里面是一副寇拉希的镣，比寻常的宽出一倍。寇拉希是黑魔晶，锁得住法术和外放的气。' },
      { if: 'is.god', speaker: '传令官', text: '大元帅有一句话带给你：这是照你的尺寸打的。你戴上它，走下山，寨里愿意下山的人全放，不拦，不搜身，木牌上另添两条。' },
    ],
    first: ['level 9'],
    choices: [
      {
        text: '指出木牌比招降条令少写了一项',
        if: 'is.hobgoblin', tag: '大地精', once: true,
        effects: ['flag f_clause_found'],
        result: '你用军中的话对他说，招降条令里，归顺的一方可以保留原有的名号和师承的称谓，木牌上没有写。传令官翻开手里的本子，找到那一页，看了两遍。他说是少了一项，他可以添上，别的条件既然要谈，他也可以听一听。',
      },
      {
        text: '争一条：登记的山门可以公开教拳脚',
        check: PARLEY_CHECK,
        ok: {
          text: '你说，缴的是兵器，山门里的人总得有一样东西可教，否则登记的只是一座空房子。传令官同朱掌门低声说了几句，在木牌下面添了一行：登记之山门，许授拳脚，不得持械。傍晚有一百多人放下兵器，跟着朱掌门下了山。',
          effects: ['flag terms_school', 'world gates +1'], goto: 'f_06',
        },
        fail: PARLEY_FAIL,
      },
      {
        text: '争一条：下山的人不追究这些年的旧事',
        check: PARLEY_CHECK,
        ok: {
          text: '你说，寨里的人打了十四年，谁手上都有账。要他们下山，就得把账勾掉，否则下去也是死。传令官想了很久，在木牌下面添了一行：登记以前之事，不问。傍晚有一百多人放下兵器，跟着朱掌门下了山，其中有抱着孩子的。',
          effects: ['flag terms_amnesty', 'world folk +1'], goto: 'f_06',
        },
        fail: PARLEY_FAIL,
      },
      {
        text: '两条都争：山门要能教拳脚，下山的人不问旧事',
        if: "faction == 'mountain'", tag: '守山',
        check: PARLEY_CHECK,
        ok: {
          text: '你说，山门在，师承才在，人回得去，山门才开得了，这两条少一条都是空的。你一条一条同他磨，从午后磨到太阳落山。传令官最后在木牌下面添了两行。朱掌门走的时候说，她当了九年协理，没有一次谈下过两条。',
          effects: ['flag terms_school', 'flag terms_amnesty', 'world gates +1', 'world folk +1'], goto: 'f_06',
        },
        fail: PARLEY_FAIL,
      },
      {
        text: '一个字也不谈：请他们下山，寨里人去留自便',
        effects: ['rep sects +1', 'rep command -1', { if: 'party.liuheng', then: ['approval liuheng +1'] }],
        result: '你说，寨里的人要下山的，自己会下，用不着你替他们讲价。传令官把木牌留在了寨门前，说牌子到明天拂晓都算数。朱掌门走出十几步，回头看了一眼寨墙。傍晚有几十个人走到木牌前面，放下了兵器。',
        goto: 'f_06',
      },
      {
        text: '把那副镣掰成两截，跟传令官下山去见大元帅',
        if: 'is.god', tag: '神',
        effects: ['flag gd_late', 'flag god_broke_box', 'flag god_revealed'],
        result: '你把镣拿起来掂了掂，掰成了两截，放回箱子里。传令官盯着箱子看了很久。你对他说，大元帅带来的那句话，你自己下山去当面回他，请他带路。传令官收起白旗，走在了前面。朱掌门跟在你后面下了山道，走得比上来时快。',
        goto: 'gd_01',
      },
      {
        text: '把那副镣掰成两截，请传令官带回去，木牌上添两条',
        if: 'is.god', tag: '神',
        effects: ['flag god_broke_box', 'flag terms_school', 'flag terms_amnesty', 'world gates +1', 'world folk +1', 'world order -2', 'rep sects +2', 'rep command +1'],
        result: [
          '你把镣拿起来掂了掂，掰成了两截，放回箱子里。你请传令官把箱子抬回去，再在木牌上添两条：登记的山门许教拳脚，下山的人不问旧事。传令官看了看箱子里的两截镣，又看了看你，一个字也没有还价，提笔在木牌下面添了两行。',
          '朱掌门说她当了九年协理，没有一次谈下过两条，也没有见过这样谈的。傍晚有一百多人放下兵器，跟着她下了山，没有人拦，也没有人搜身。抬箱子的两个兵走在最前面，一路没有回头。',
        ],
        goto: 'f_06',
      },
    ],
  },

  f_06: {
    id: 'f_06',
    title: '寨破',
    art: 'ev_fireball',
    loc: '断云寨 · 寨墙',
    date: '1461年11月',
    text: [
      '第三天，离天亮还有一个时辰，崖下响起了铜哨。工兵在夜里钉完了最后一排桩，步军背着盾，从三面沿着桩索往上攀。寨门前的窄道上是骑披甲战猪的猪骑和旗官的本队，后面压阵的是大元帅亲军的甲士。山腰有火光一亮，戴镣的法师把一团火抛过了寨墙，柴棚烧了起来。',
      '寨墙守不住，这一点寨里人人清楚。要守的是时间。背后通往茫檀河谷的小路只容一个人走，一千多个人，老的要搀，小的要抱，走完得大半天。墙上多守一个时辰，小路上就多走出去两百人。',
      { if: 'flag.terms_school || flag.terms_amnesty', text: '昨天傍晚有一百多人放下兵器下了山。墙上空出来的位置，由年纪大的老兵补上了。' },
      { if: 'flag.god_broke_box', text: '木牌上添的那两条，对昨天下山的人都算数。那只装着断镣的箱子抬回去以后，山下的营盘连夜又往后挪了半里。' },
      { if: 'flag.pc_leader && !flag.god_leader', text: '三百个能打的人都在看你站在哪里。你前天排的岗，今天没有一个人站错。' },
      { if: 'flag.god_leader', text: '岗是前天夜里排好的，今天没有一个人站错。各派的人都清楚，仙人守的是寨门上方那一段，另外两面是他们自己的。' },
      { if: 'flag.luzhen_leader', text: '陆真提着斧子守在东墙。她喊的号各派的人都应，这是你前天替她争来的。' },
      { if: 'flag.f_raghu_calls && party.raghu', speaker: '罗怙', text: '听哨音。两长一短是换排，他们换排的时候，盾墙有三息的空当。我喊，你们就打那三息。' },
      { if: 'party.liuheng', speaker: '柳蘅', text: '四十个人我带着，守到你喊撤。撤的时候一个不丢，这个我现在会了。' },
    ],
    choices: [
      {
        text: '下令老弱现在就走，不等天亮',
        if: "faction == 'people'", tag: '济世', once: true,
        effects: ['flag f_early_out', 'rep commons +1'],
        result: '你让人挨个棚子去叫。摸黑走山路要摔人，有人不肯，说等天亮看得见路再走。你没有答应。攀崖的步军还没有翻上墙垛，第一批老人和孩子已经进了小路，每十个人拿一根绳子牵着。',
      },
      {
        text: '当众立誓：你最后一个下墙',
        if: "faction == 'vengeance'", tag: '雪耻', once: true,
        effects: ['flag f_last_down', 'rep sects +1'],
        result: '你站在寨门上方，对两边墙上的人说，今天谁都可以先撤，你最后一个走。这句话顺着墙传了一圈。山下的旗官听不懂仙界的话，可是他看得见所有人都往你这里看了一眼。',
      },
      {
        text: '一个人守三面墙，守到最后一个老人走出小路',
        if: 'is.god', tag: '神',
        effects: ['flag stockade_held', 'flag f_god_wall', 'world folk +2', 'world order -1', 'xp 900'],
        result: [
          '你让三面墙上的人都撤下来，去后山搀老人、抱孩子。陆真不肯走，你把斧子递回她手里，说小路上还缺一个压队的。然后你沿着寨墙走了起来，从东墙走到寨门，再从寨门走到西墙。',
          '攀上来的步军没有一个翻得过墙垛，盾刚冒出垛口，人就被你按回了桩索上。旗官吹了换面的哨，东面的人换去西面，西面的人换到正面，一共吹了三次，三面都一样。寨门下面的战猪撞到第四下，自己掉头走了，骑手怎么勒也勒不回来。压阵的亲军甲士始终站在窄道上，他们没有接到往前走的命令。',
          '午后，最后一个老人拄着拐杖走出了小路口。一千二百人全数下了山梁，没有一个是被抬着的。你最后一个下墙。人走完了，一座空寨不值得守，这是你定的。',
        ],
        goto: 'f_07',
      },
      {
        text: '守住寨门上方的墙',
        if: '!flag.pc_leader && !party.raghu',
        combat: { ...WALL_FIGHT, allies: [{ id: 'xia_disciple', n: 2 }] },
      },
      {
        text: '守住寨门上方的墙',
        if: 'flag.pc_leader && !party.raghu',
        combat: { ...WALL_FIGHT, allies: [{ id: 'xia_disciple', n: 3 }] },
      },
      {
        text: '守住寨门上方的墙',
        if: '!flag.pc_leader && party.raghu',
        combat: { ...WALL_FIGHT, allies: [{ id: 'xia_disciple', n: 2 }, { id: 'sir_veteran' }] },
      },
      {
        text: '守住寨门上方的墙',
        if: 'flag.pc_leader && party.raghu',
        combat: { ...WALL_FIGHT, allies: [{ id: 'xia_disciple', n: 3 }, { id: 'sir_veteran' }] },
      },
    ],
  },

  f_07: {
    id: 'f_07',
    title: '山后的岔路',
    loc: '断云岭南坡 · 岔路口',
    text: [
      '小路在南坡走到了头，是一个岔口，路边有一棵被雷劈过的老松。你是最后一批到的。身后的山梁上，断云寨在烧，烟柱几十里外都看得见。仙界最后一处没有登记的地方，今天没有了。',
      { if: 'flag.f_god_wall', text: '墙没有丢。你一个人在三面墙上守到了午后，一千二百人全数走出了小路口。你下墙以后，他们才进了寨门，进去的是一座空寨。' },
      { if: 'flag.stockade_held && !flag.f_god_wall', text: '墙守到了午后。最后一批老弱走出小路口，墙上的人才分批撤下来。走在最后的人是自己走下来的，没有一个是被抬着的。' },
      { if: '!flag.stockade_held', text: '墙丢得比预想的早。{?flag.f_early_out:好在老弱夜里就动了身，大半已经过了山口，折在小路上的是断后的人。|队尾的两百来人还在小路上，追兵就上来了。他们没有走出来。}' },
      '活着的人在岔口分开，各派的人混在一起，按要去的方向重新站成了几堆。',
      { if: 'flag.ferry_route', text: '萧英的船等在南边的河口，顺水三天能进烟河，再往东就是烟州。愿意走的人在路边排着队，一家一家地报人数。' },
      { if: 'flag.terms_school || flag.terms_amnesty', text: '有人在老松下面挖了坑，把兵器用油布裹好埋了进去，然后空着手往北走，去赶侠岛登记处的点名。' },
      { if: '!flag.pc_leader', text: '陆真没有同谁道别。她带着不肯下山的人往南，进了更深的山，一百多个人，走得很快。' },
      { if: 'flag.pc_leader', text: '不肯下山的人没有动。陆真同他们一起站在路口，等你说往哪里走。' },
      { if: 'flag.gao_escaped', text: '路口站着一个背锄头的老和尚。他是高首座，江流寺的掌门，九年前带着首座的印从江流堡走脱，此后在南边一座小庙里种菜。他是来送行的，每个孩子路过，他都往孩子手里塞一把炒豆。' },
      { if: 'party.liuheng && flag.roster_stone', speaker: '柳蘅', text: '四十个人我带进山。石壁上的名字，往后每年有人去描一遍。砍柴的，你那一斧我到今天也接不住，这话我只说一次。' },
      { if: 'party.liuheng && flag.roster_east', speaker: '柳蘅', text: '名册我带上船。到了烟州，山门的第一块匾我来写，就写鳝鱼田，那边没有田也这么写。' },
      { if: 'party.liuheng && flag.roster_registered', speaker: '柳蘅', text: '我往北走。名册交上去，那片田里就还有人姓鳝鱼田。骂我的人会有，你不用替我分辩。' },
      { if: 'party.raghu && !is.god', speaker: '罗怙', text: '我跟走得最慢的那一队。七十二岁的人，正好同他们一个步子。队列的事，往后你自己喊号。' },
      { if: 'party.raghu && is.god', speaker: '罗怙', text: '山里的口子你去守，队列我接着教。你守得住口子，守不住他们偷懒，那是我的事。' },
      { if: 'party.jivaka && flag.jivaka_hills && !is.god', text: '耆婆背着药箱跟进山的人走了，背上还驮着那个断了腿的少年。他走出几步，回头朝你喊了一句，要你别死在他赶不到、救不了的地方。' },
      { if: 'party.jivaka && flag.jivaka_east && !is.god', speaker: '耆婆', text: '船上有四个发热的孩子，我先走了。药箱里最下面一层是针，你认穴还不准，少用。' },
      { if: 'party.jivaka && is.god', speaker: '耆婆', text: '你往哪里走，病人就往哪里抬。到了地方捎个信，我带着药箱去给你打下手。' },
      { if: 'party.yaze && is.god', speaker: '雅泽', text: '他们的条令里迟早会有你的名字。照我看，那一条只写得出两个字：绕行。' },
      { if: 'party.yaze && !is.god && flag.yaze_hills', speaker: '雅泽', text: '往南第二道山梁能筑寨，有水，崖是页岩，打不进桩。我去那里等人。' },
      { if: 'party.yaze && !is.god && flag.yaze_surrendered', speaker: '雅泽', text: '我下山了。军法我背了一辈子，这一次我去看看它怎样用在我身上。你们筑寨，记得留两条路。' },
      { if: 'party.kazu && is.god', speaker: '卡祖', text: '他们的条令里迟早会有你的名字。到时候我去问问，旁边能不能添一个小的。' },
      { if: 'party.kazu && !is.god && flag.kazu_hills', speaker: '卡祖', text: '我跟陆掌门走。雾我会放了，没有人牵着我。你要是碰见我姐姐，告诉她我不怪她。' },
      { if: 'party.kazu && !is.god && flag.kazu_east', speaker: '卡祖', text: '我上船。到了那边，我想先看看不戴镣的法师是怎么过日子的。看明白了，我写信告诉你。' },
    ],
    first: [
      { if: 'party.jivaka && !flag.jivaka_hills && !flag.jivaka_east', then: ['flag jivaka_hills'] },
      { if: 'party.yaze && !flag.yaze_hills && !flag.yaze_surrendered', then: ['flag yaze_hills'] },
      { if: 'party.kazu && !flag.kazu_hills && !flag.kazu_east', then: ['flag kazu_hills'] },
      'quest q_main done',
    ],
    next: 'f_08',
  },

  f_08: {
    id: 'f_08',
    title: '你的路',
    text: [
      '人渐渐走散了，岔口只剩下你和那棵老松。十四年前你下山的时候，仙界有四十多派，有首座，有一场吵了一个月的大会。现在这些都不在了，你要选的只是自己往哪里走。',
      '往南是更深的山，不肯下山的人走的就是这条路。它没有条件，也没有尽头。',
      '往北是登了记的山门。回去要缴械，要每旬点名，功夫只能藏着教。往东是河口的船，三天进烟河，烟州没有命令秩序的兵，也没有人等着你们。',
      '山下的营门口，巴鲁吉的木牌还挂着。走下去，就是进到命令秩序里面做事，替本地人争条令上的一字一句。',
      { if: "faction == 'mountain'", text: '你说过，山门在，师承就在。' },
      { if: "faction == 'people'", text: '你说过，先有种田的人，才有练武的人。' },
      { if: "faction == 'vengeance'", text: '你说过，跪着传下去的功夫，不叫功夫。' },
      { if: 'is.god', text: '还有一条路只有你走得了：下山，往北，去侠岛。十四年前就该了结的事，现在去了结也不晚。' },
    ],
    choices: [
      { text: '进山：带着不肯下山的人接着打', goto: 'end_blade' },
      { text: '回山门：登记、缴械，把功夫藏着教下去', req: 'flag.gate_registered || flag.gate_hidden || flag.terms_school || world.gates >= 3', reqText: '需要一座还开着的山门', goto: 'end_ember' },
      { text: '上船：带着人和名册去烟州重立山门', req: 'flag.ferry_route || flag.bianfang_passage || world.folk >= 5', reqText: '需要一条通往烟州的路', goto: 'end_ferry' },
      { text: '下山：进命令秩序里面，替本地人争章程', req: 'flag.barugi_offer || flag.pc_knelt || rep.command >= 3', reqText: '需要命令秩序肯同你谈', goto: 'end_reform' },
      { text: '下山往北，去侠岛，把十四年前的事了结', if: 'is.god', tag: '神', effects: ['flag gd_late'], goto: 'gd_01' },
    ],
  },

  end_blade: {
    id: 'end_blade',
    title: '不降',
    art: 'ev_excalibur',
    loc: '仙界南部的深山',
    date: '1462年以后',
    text: [
      '你带着不肯下山的人进了仙界南部更深的山。第一个冬天最难熬。没有寨子，没有存粮，一百多个人分成几股住在岩洞里，吃橡子和套来的野物，隔几天换一个地方。{?flag.rearguard_won:断云岭山道上那一仗，追兵记了很久。他们进山搜剿时不敢分得太散，你们因此多出了不少空隙。|}',
      { if: 'flag.spring_saved', text: '西边云雾师门的那条山谷还有雾。灵泉没有被吸干，雾里的路只有自己人认得，那里成了你们过冬和养伤的地方。' },
      { if: 'item.mist_mask', text: '那只浸过药的鱼鳔面罩你一直带着。后来山里的人照着它做了几十只，进雾出雾的人一人一只。' },
      { if: 'flag.yaze_hills', text: '雅泽选的第二道山梁上后来真的筑起了寨子，有水，有两条退路。命令秩序的工兵来看过一次崖壁，没有打桩就走了。' },
      { if: 'flag.kazu_hills', text: '卡祖学会了把法术藏在雾里用。搜山的兵带着寇拉希的粉囊，撒出去压得住他的法术，压不住雾。' },
      { if: 'world.league >= 6', text: '山里的各路人马没有断了消息。每年秋收以后，各路派一个人到约好的山口碰头，报一遍谁还在，谁没了，明年的盐从哪里来。{?flag.pc_leader:碰头的人还叫你盟主。|}' },
      { if: 'world.league < 6', text: '山里的人马是一路一路断了消息的。有的被围了，有的散了，有的下山登了记。到后来，你只能确定自己这一路还在。{?flag.pc_leader:这一路的人还叫你盟主。|}' },
      '你们打的都是小仗：烧哨棚，截粮车，把不肯按手印的人接进山。十年里接出来的有四百多人，他们的孩子是在山里出生的。可是命令秩序在仙界的每一座营寨，入夜以后都要多派一倍的哨。官道以外的山路，大地精的税吏从不敢单独走。',
      { if: "faction == 'vengeance'", text: '在岩洞里长大的那一代孩子没有见过山门，也没有见过谁下跪。' },
      { if: 'is.immortal', text: '跟你进山的人换了三代。第一代战死、老死，第二代是在岩洞里长大的，第三代把你当成传说里的人。他们不大相信，每天夜里来查哨的就是故事里的那一个。' },
      '每年开春，你们在新的营地劈第一堆柴。斧声传不到山外。山里的孩子是听着它长大的。',
    ],
    ending: 'blade',
  },

  end_ember: {
    id: 'end_ember',
    title: '留种',
    art: 'ev_feyforest',
    loc: '仙界北部 · 一座登了记的山门',
    date: '1462年以后',
    text: [
      { if: 'flag.gate_registered', text: '你回了斧柯山。柴门九年前就登了记，山门口挂着狮令的木牌，写着三样：登记，缴械，每旬点名。樵斧算农具，不在缴械之列。白天弟子们在劈柴场上操盾列，教头是侠岛派来的。每旬点名，你站在第一排应到。' },
      { if: '!flag.gate_registered && flag.gate_hidden', text: '你回了斧柯山。山门早就空了，柴门的人九年前躲进了后山，住在烧炭的旧窑和岩洞里，名册上没有他们。你下山登了记，领了一块木牌，名下只报了自己一个人。后山的洞里每年多出一两个孩子，都是山下养不活、托人送上来的。' },
      { if: '!flag.gate_registered && !flag.gate_hidden', text: '柴门的山门没有了。你往北走，在一座登了记的山门里挂单，住柴房，干杂役。{?flag.terms_school:照断云寨前谈下的那一条，登记的山门可以公开教拳脚，只是不许碰兵器。你教的就是拳脚。|这座山门白天教的是命令秩序的操典。你教的东西不在课上。}' },
      '仙界的寺院后来都成了教操典的地方。功夫得藏起来教：藏在劈柴里，藏在插秧的步子里，藏在挑水上山时怎样换气里。巡查的军官看见的是一群干活的人。{?flag.terms_school:拳脚可以明着教，斧子不行，你把斧路一式一式拆进了拳路。|}{?is.immortal:几十年下来|到你头发白的时候}，从你手里学过斧的有一百多人，没有一个在名册上。',
      { if: 'flag.roster_padded', text: '当年登记时多报的那一倍名额还留在册上。空着的名字一个一个有了人顶，顶名的多是别派的遗孤。' },
      { if: 'flag.orphans_enrolled', text: '记在柴门名下的别派孤儿长大了。他们白天是柴门的人，夜里各练各家的功夫，有伏虎道的，也有滑鳝道的。' },
      { if: 'flag.night_school || flag.schools_open', text: '北边还有十几座山门夜里开着课。各家彼此不通姓名，只在每年送炭的时候捎一句话：还在教。' },
      { if: 'flag.changluo_alive', text: '掌门常洛还活着，八十五岁，劈不动柴了，每天坐在场边的木墩上听斧声。哪一斧落得不对，他就用拐杖敲一下地。' },
      { if: 'is.immortal', text: '来点名的军官从父亲换成了儿子。名册上你的年岁一栏，几十年没有人敢改，也没有人敢问。' },
      '有一年冬天，一个孩子劈完了她的第一千斧。她放下斧子，喘匀了气，跑来问你：谱上只有三斧，祖师说的第四斧到底是什么。',
      '你把她的斧子拿过来，看了看刃口，又递了回去。你说，等她砍到了，自己就会知道。',
    ],
    ending: 'ember',
  },

  end_ferry: {
    id: 'end_ferry',
    title: '东渡',
    art: 'load_12',
    loc: '烟州 · 北渡港',
    date: '1462年以后',
    text: [
      '你带着人、名册和秘笈上了船，顺着游侠河进了烟河，往东漂了十几天，到了北渡港。烟州是仙界以东的大河平原，城多，人多，官也多。烟州人管仙界来的侠客一概叫和尚，北渡港的衙门不许带兵器的和尚上岸。你们把矛头卸下来压在舱底，对查船的差役说，斧子是砍柴用的。',
      { if: 'flag.bianfang_passage', text: '你手里有边方的路引，过关卡容易些。代价是码头上等着边方的募兵官，他只要能打的人，条件是编进边方王的军里。有人跟他走了，你没有拦。' },
      '山门立在城外一座废窑旁边，匾是自己写的。烟州的年轻人慕名来学，嫌站桩苦，嫌劈柴没有用，多半学三个月就走。本地的武馆说你们是逃来的败军，官府隔几个月就来点一次人数。',
      { if: 'flag.roster_east', text: '柳蘅在隔壁的河滩上立起了鳝鱼田的匾。那里没有田，她让弟子在齐膝深的河泥里练步法。' },
      { if: 'flag.kazu_east', text: '卡祖进了城里的一家法师行会。那里的法师不戴镣，收徒要交束脩。他第一次领到酬金那天，买了一包糖回来分给山门里的孩子。' },
      { if: 'flag.jivaka_east', text: '耆婆在码头旁边支了一个棚子看病，不收钱，不问来历。排队的人从早到晚没有断过。' },
      { if: 'flag.sent_to_bianfang || flag.manuals_to_bianfang', text: '早年送去边方的人和秘笈都在边方王的军营里。你去看过一次。人练的是军阵，秘笈锁在库里。管库的军官让你抄走了三卷，他说这些东西本来就是你们的。' },
      { if: 'is.immortal', text: '北渡港收的第一批徒弟老了。你送走了其中最早的几个，抬棺的是他们自己的徒弟。你还是上岸那天的样子。' },
      '第六年，一个烟州本地的孩子劈完了第一千斧。他是码头上搬货人家的儿子，没有见过仙界的雾，也分不清各派的名号。他放下斧子问你，仙界在哪一边。你朝西指了指。',
    ],
    ending: 'ferry',
  },

  end_reform: {
    id: 'end_reform',
    title: '入令',
    art: 'ev_oni_think_hobgoblin',
    loc: '侠岛',
    date: '1462年以后',
    text: [
      { if: 'flag.barugi_offer', text: '你走下了山，在营门口交出兵器，报了姓名。狮令元帅巴鲁吉给的位子是真的：管北边七座山门的登记和点名，条令之内的事你说了算。' },
      { if: '!flag.barugi_offer && flag.pc_knelt', text: '你走下了山，在营门口交出兵器，报了姓名。九年前你在静思堂前跪过，侠岛的名册上有你，这次只是补了手续。狮令把你派在朱掌门手下，管几座山门的登记和点名。' },
      { if: '!flag.barugi_offer && !flag.pc_knelt', text: '你走下了山，在营门口交出兵器，报了姓名。狮令的军官核了三天你的来历，把你派去侠岛，在朱掌门手下当书办，管几座山门的登记和点名。' },
      '条令也是真的。你每天做的事是点名和核册：哪座山门到了多少人，缺的人去了哪里，缴上来的兵器有几件。山门里的人见了你就停下话头。',
      { if: "origin == 'deserter'", text: '逃兵自首，照条令降三等。你领了处分，回原先那一什吃了一顿饭。{?flag.d_team_warned:当年你走之前让人递了话，全什只降了一等，人都活着，桌边坐满了。|当年全什因为你受了连坐。桌边空着几个位子，没有人提起他们。}' },
      { if: 'flag.yaze_surrendered', text: '雅泽同你一起下的山。她降了三等，回工兵营当什长，带着十个新兵修路。{?flag.barugi_offer:章程里有她的位置，比她原先的低得多，是真的。|}' },
      '你能改的是条令怎样执行。条令写着，擅自授武的山门“烧或罚”，选哪一个，由核册的人拟。你任上拟过十一次，十一次都是罚。那十一座山门今天都还开着，骂你的人就住在里面。{?flag.terms_school:断云寨前谈下的那一条，你一座一座山门去核，核的时候把“拳脚”两个字往宽处解。|}',
      '朱掌门当了十九年协理。她死的那年，位子空了出来。照章程，协理由本地人出任，狮令核准。侠岛上的人都在等核准的文书上写谁的名字，骂过她的人和谢过她的人都在等。',
      { if: 'is.immortal', text: '文书上写的是你。你在协理的位子上坐了五十年，上面换了六任元帅。每一任到任，都要先看一眼名册上你的年岁，然后照常议事。' },
    ],
    ending: 'reform',
  },
};
