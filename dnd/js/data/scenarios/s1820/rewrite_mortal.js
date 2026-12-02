// s1820《泪尽》/ rewrite_mortal.js：凡人改写线《开闩》（1834 年伊什达月至 1838 年泪落月，9 级进，10 级出）。
// 方案见 docs/design/s1820/rewrite.md 第 2 节。入口：a4_05（早，进 rw_01）和 f_09（晚，带 rw_late，进 rw_05）。
// 岔出去以后不回主线，一路走到 rw_end（结局 threelines）。
//
// 场景：
// rw_01  第四份草约   峰会上否掉三份草约，三种提法加神的一种，都通过，只定票数。
// rw_02  谁跟来了     港口枢纽：十四年里帮过的人各自带着人和船来了（var rw_fleet）。下漩涡。
// rw_03  平潮庭       抽气船停泵，仙子开庭念账，只同公司一家签。
// rw_03b 青铜的翅膀   阿赫特来要授权。打、算账、念欠饷三条路，结果都是他说“平手”跟去门前。
// rw_03f 泽拉特以后   同青铜龙的战斗（输赢都往前走）。
// rw_04  排队的人     红衣审计的催缴状，四十一个天使拔桩跟来。
// rw_05  一掌宽       两个入口汇合。门只开一掌宽，司库塞瑞安开价，四种回绝。
// rw_06  司库起身     他握一下手收空一支船队，然后离开椅子走到门槛上。战斗（输赢都进门）。
// rw_07  门闩         主角一个人进门。七种拔闩的办法加神的一种，全部成功，差别只在代价。
// rw_07b 过门槛       扛着黑闩出门，他伸手收了一下，什么也没有收到。
// rw_08  两扇都开     战果逐条兑现，处置塞瑞安三选一。
// rw_09  三行约       1838 年返港复会，桌上只有一页纸。
// rw_09b 九方落笔     三方反对，事实回答，九方签字，队长最后落笔。
// rw_end 数不过来     铸炉街的屋顶。

// 跟来的各路人马（方案 2.2）。晚入口没有船队，rw_05 以后读这些条件时一律并上 FLEET。
const G_STRIKE = '(flag.strike_settled || flag.strike_held)';
const G_LINE = '(flag.contract_line || flag.bura_line || flag.bura_armed || flag.town_shelters || flag.levee_sanctuary)';
const G_LIANNE = '(flag.lianne_freed || flag.lianne_supplied)';
const G_ISA = '(flag.isa_owes_company || flag.hoard_sealed)';
const G_MECH = '(flag.ruling_cores || flag.ruling_both || flag.m_member || flag.cores_saved || flag.seat_delegation)';
const G_DRUZ = '(flag.plates_printed || flag.box_plates)';
const G_LEDGER = '(flag.ledger_copied || flag.yamina_ledger_read || flag.engine_ledger || flag.box_plates || flag.plates_printed)';
const FLEET = '!flag.rw_late';
const DRAGON = '(!flag.rw_late && flag.partner_draw)';

const VOTE_NARROW = '动议照样通过了，五比四。多出来的只有一条附款：卡拉桑尼的抽气船红利号随船队同行，名义是“观察”。西尔卡拉斯收起船期表，说他的人会把看到的都记下来。';

// rw_03f：青铜龙。输赢都进 rw_04，他都说“平手”，都以股东身份跟去门前。
const DRAGON_FIGHT = {
  title: '青铜的翅膀',
  intro: '阿赫特腾空而起，身下的水面塌出一个大坑。他胸口一亮，雷声紧跟着到了。',
  noAwe: true,
  fleeable: false,
  specials: [
    {
      id: 'zerat', name: '冲他喊“泽拉特”',
      desc: '1790 年在泽拉特，他被专打龙鳞的炮轰进了湖里。成功时，所有敌人陷入「束缚」，持续 1 回合。失败时，行动者受到 2d8 点钝击伤害。',
      check: { skill: 'intimidation', dc: 18 },
      success: { text: '他一听见这三个字，翅膀就收了一下，不敢再往高处飞，贴着水面兜了一圈，是在找炮口。', applyAll: { cond: 'restrained', turns: 1 } },
      fail: { text: '他笑了，笑声就是雷。他说泽拉特那一仗是平手，下一口吐息冲着你来了。', selfDmg: '2d8' },
    },
    {
      id: 'wing', name: '让迟到号的炮手瞄他的左翼',
      desc: '他左翼有旧伤，每扇三下就歪一次。成功时，所有敌人受到 6d8 点穿刺伤害。失败时，行动者受到 1d10 点钝击伤害。',
      check: { skill: 'perception', dc: 16 },
      success: { text: '你数得很准，就是第三下。你一声喊，迟到号的两门炮同时响了，炮弹从他左肋下面掀起一片鳞。', dmgAll: '6d8', type: 'piercing' },
      fail: { text: '你数到第三下，他偏偏又扇了第四下。炮弹打空了，他的尾巴扫过来，把你扫得在甲板上滚了两圈。', selfDmg: '1d10' },
    },
  ],
  win: { effects: ['flag fx_dragon_won', 'flag partner_draw', 'rep partner +1', 'xp 1500'], goto: 'rw_04' },
  lose: { effects: ['flag rw_cost_wounded', 'flag partner_draw', 'hp full'], goto: 'rw_04' },
};
const GUNS_2 = [{ id: 'airship_marine', n: 2, name: '船队的枪手' }];
const GUNS_4 = [{ id: 'airship_marine', n: 4, name: '船队的枪手' }];
// rw_06：司库和门卫。输赢都进 rw_07。var rw_sill 记这一仗怎么收的场：1 打退了他，2 被拖下坡，3 神没有动手。
const SERIAN_FIGHT = {
  title: '司库起身',
  intro: '塞瑞安拄着闩杖站在门槛上，黑晶门卫从他两侧走下台阶。他握了一下手，你身上的力气少了一截。',
  noAwe: true,
  fleeable: false,
  specials: [
    {
      id: 'jar', name: '拧开罐盖，让别摇放出妖精界的风',
      desc: '量潮使随身带着一口妖精界的空气，司库的账上从来没有这一项。所有敌人受到 4d10 点雷鸣伤害。',
      success: { text: '别摇从罐口放出了一阵风。那是妖精界的空气，从来没有进过他的账。他握了一下手，没能把它收走，风把门卫刮得退了三步，他自己的袍角也掀了起来。', dmgAll: '4d10', type: 'thunder' },
    },
    {
      id: 'count', name: '跟着门里的声音数到四十',
      desc: '门里的四十个守门人数到四十就停。成功时，所有敌人陷入「震慑」，持续 1 回合。失败时，行动者受到 1d10 点钝击伤害。',
      check: { skill: 'perception', alt: ['performance'], dc: 16 },
      success: { text: '你跟着门里的声音数。数到四十，门里的四十个人同你一起停了。塞瑞安回头看了一眼门缝，门卫全都定在了原地。', applyAll: { cond: 'stunned', turns: 1 } },
      fail: { text: '你数岔了一拍。闩杖横着扫过来，把你打下了两级台阶。', selfDmg: '1d10' },
    },
  ],
  win: { effects: ['var rw_sill =1', 'xp 2500', 'hp full'], goto: 'rw_07' },
  lose: { effects: ['var rw_sill =2', 'flag rw_cost_wounded', 'hp full'], goto: 'rw_07' },
};
const SILL_TEXT = '守住门槛：同司库和他的门卫打到底';
const SILL_FULL = [{ id: 'serian_bursar' }, { id: 'null_sentinel', n: 3 }];
const SILL_THREE = [{ id: 'serian_bursar', hpMult: 0.85 }, { id: 'null_sentinel', n: 2 }];
const SILL_FEW = [{ id: 'serian_bursar', hpMult: 0.6 }, { id: 'null_sentinel' }];
const SILL_FLEET = [{ id: 'exile_angel', n: 2 }, { id: 'airship_marine', n: 2, name: '筑路工和老兵' }];
const SILL_ANGELS = [{ id: 'exile_angel', n: 2 }];
const LATE_ANGELS = 'flag.rw_late && flag.angels_follow';
const LATE_ALONE = 'flag.rw_late && !flag.angels_follow';

const DRAGON_TEXT ='迎战青铜龙：在这片海上把授权的事了结';

export const SCENES = {
  rw_01: {
    id: 'rw_01',
    title: '第四份草约',
    chapter: '改写线 · 开闩',
    art: 'ev_hre',
    loc: '阿兰蒂尔塔 · 大厅',
    date: '1834年伊什达月',
    text: [
      '阿兰蒂尔塔的大厅里坐着九方代表，他们来开第二次大峰会，要把世上剩下的魔力分掉。桌上摆着三份草约：一份按人头配给，一份禁掉破魔弹、把魔力交给法师托管，一份把通往别的位面的门特许给商行。你手里这一页是第四份，只有三行，是照迟到者公司的章程改的。',
      '你要的东西不多。峰会休会。给公司一纸授权，再把揭秘教会地窖里那块神之碎片借给公司，它是开天国那扇门的钥匙。公司出海，把少掉的魔力讨回来，回来以后九方签这三行。{?is.god:卖破魔弹的拉姆斯盖特没有笑，可该问的话他照问。|大厅里静了一会儿，然后卖破魔弹的拉姆斯盖特笑出了声。}',
      { speaker: '拉姆斯盖特', text: '讨回来。向谁讨？我卖了三十年子弹，这本账我比你清楚：魔晶是天上掉下来的，天上不掉了，就是没有了。你出海要几年？这几年里，面包师的儿子拿什么顶我的子弹，拿你这页纸吗？' },
      { speaker: '西尔卡拉斯', text: '我是卡拉桑尼的当家，那片海上现在有我三条抽气船，一条二十万金冠。休会可以，船停一天的损失记在谁头上，请队长先说清楚。要不然就在特许那一份上签字，公司的船跟在我的船后面走。' },
      '洛伦特女王卡斯蒂娜开了口，声音却不是她自己的。借她的嘴说话的是王冠里的伊奥瑞尔，一位八百年前的精灵太后，死后在王冠里留下了一道回声，历代君主都替她传过话。',
      { speaker: '伊奥瑞尔', text: '{?is.god:阁下|孩子}，八百年里说过这种话的人，我见过四个。四个都出了海，没有一个把魔力带回来。魔力该交给懂它的人看管，一向如此。' },
      { if: 'is.god', text: '礼宾官把座次表翻了三遍，找不到该把一位神排在哪里，你就一直站着。你说话的时候，九方的席上没有人翻纸，也没有人咳嗽。王冠里的那一位八百年来管谁都叫孩子，今天第一次改了口。' },
      { if: 'flag.rw_tally_printed', text: '回答他们的先是旁听席。一个码头工举起一本史家会的历书，接着是第二本、第三本，半边旁听席都举了起来。历书上有你十四年前请史家会加印的那一栏：每年泪落月数到的流星，一年一个数，十四个数没有一年比上一年多。' },
      { if: G_DRUZ, text: '暗望所的矮人天文学家德鲁兹纳走到桌前，把十三张底片一张一张排开。十三张拍的是同一片天，一张比一张黑。他说他不会讲话，请各位自己看。' },
      { if: G_MECH, text: '后排有九台机械人同时站了起来，为首的一台说，机械人代表团附议。礼宾官手里的座次表这是第四次重排，他还没排完，北方联盟的代表已经在抗议了。' },
      '贾德教的观察员一直没有说话，这时候朝你点了点头：三个礼拜了，总算有一份不是在分死人的钱包。',
      { if: 'party.bura', speaker: '布拉', text: '那个卖子弹的说得在理。现在轮到我们说得在理了。' },
      { if: 'party.guilhem', speaker: '吉列姆', text: '授权书我替你起了个头：“兹授权迟到者公司代九方出海，追讨”。理论上，“追讨”后面该写欠账人的名字。我们先空着，回来再填。' },
    ],
    first: ['codex c_three_lines', 'flag rw_line', 'level 9', 'item +three_lines_draft'],
    choices: [
      {
        text: '把二十五年的账一笔一笔念给九方听',
        check: {
          skill: 'investigation', alt: ['persuasion'], dc: 16,
          mods: [
            { if: 'flag.yamina_ledger_read || flag.ledger_copied', n: 2, why: '你抄过雅米娜的账' },
            { if: 'flag.plates_understood', n: 2, why: '你看得懂那些底片' },
          ],
        },
        ok: {
          text: '你念了一个钟头，从 1810 年的第一批破魔弹念到今年陆军部的“损耗”卷，九方的顾问没能挑出一个错数。表决是八比一，只有北方联盟反对。书记官当场誊清了授权书，教廷的观察员答应把碎片装匣送到港口。拉姆斯盖特没有鼓掌，可他把你念的数目抄了一份带走。',
          effects: ['flag rw_vote_wide', 'world press +1'],
          goto: 'rw_02',
        },
        fail: {
          text: '你念到一半，北方联盟的顾问挑出两处年份对不上。埃塔在后排替你更正了，旁听席上已经有人在笑。' + VOTE_NARROW,
          effects: ['rep charter -1'],
          goto: 'rw_02',
        },
      },
      {
        text: '请旁听席上工棚、码头和暗线的人挨个报出工号',
        tag: '盾', if: "faction == 'shield'",
        effects: ['flag rw_vote_wide', 'rep union +1'],
        result: '第一个站起来的是轨头工棚的筑路工。他报了工号，说棚里的魔晶灯去年撤了，夜班改点油灯。接着是码头的、七号线的，还有从巨魔湾逃出来的，他们没有工号，报的是拘票号。报到第四十几个，共和国的代表举了手，说可以表决了。八比一，只有北方联盟反对。',
        goto: 'rw_02',
      },
      {
        text: '当场把提议写成七条一页的授权书，请九方逐条挑错',
        tag: '印', if: "faction == 'seal'",
        effects: ['flag rw_vote_wide', 'rep republic +1'],
        result: '你借了书记官的笔，当场写了七条：授权的范围和期限，碎片由谁保管，船队的开支谁出，回来以后向谁报账。九方的法律顾问传着看了一圈，只改了两个字。能挑的错都挑完了，剩下的只有表决。八比一，只有北方联盟反对。',
        goto: 'rw_02',
      },
      {
        text: '把二十五年的汇总表交给报馆，赶在表决前印成号外',
        tag: '灯', if: "faction == 'lantern'",
        effects: ['flag rw_vote_wide', 'world press +1'],
        result: '报馆的人抄得比书记官还快。午休还没结束，号外已经在塔下叫卖，头版是一张从 1809 年排到今年的表。代表们回到大厅的时候人人手里有一份，旁听席上也是。表决是八比一，只有北方联盟反对。',
        goto: 'rw_02',
      },
      {
        text: '质问九方：哪一家敢保证自己那份撑得过二十年',
        check: { skill: 'intimidation', dc: 17, mods: [{ if: 'flag.wastage_read', n: 2, why: '你当众报过“损耗”卷' }] },
        ok: {
          text: '你一家一家问过去。共和国的代表看了一眼陆军部的人，没有答。安卡迪亚说十五年。魔法领地说，那要看别人省不省。问到第九家，没有一家说得出“二十年”三个字。表决是八比一，只有北方联盟反对。',
          effects: ['flag rw_vote_wide', 'rep republic +1'],
          goto: 'rw_02',
        },
        fail: {
          text: '你一家一家问过去，问到北方联盟，对方反问了一句：公司自己撑得过三年吗。旁听席上有人笑了。' + VOTE_NARROW,
          effects: ['rep charter -1'],
          goto: 'rw_02',
        },
      },
      {
        text: '请九方现在就表决',
        tag: '神', if: 'is.god',
        effects: ['flag rw_vote_wide', 'var cult +1'],
        result: '你说，表决吧。书记官从共和国念起，九方一家一家举了手，北方联盟的代表举得最慢，可也举了。九比零。拉姆斯盖特在座位上坐了一会儿，说他这辈子没投过赞成票，今天这一票他会记到账上。',
        goto: 'rw_02',
      },
    ],
  },

  rw_02: {
    id: 'rw_02',
    title: '谁跟来了',
    art: 'ev_far_and_wide',
    text: [
      '托拉普里亚卡是南海边的港口，往外三天水路，就是那个通往妖精界的漩涡。公司的船泊在三号码头，船名是埃塔定的，叫迟到号。船是史家会代收的认捐买的，一人一个铜板，认捐簿写满了三本，埃塔把三本都锁进了铁箱。',
      '从泪落月到年底，码头上一批一批来人。半身人领航员诺罗每天早上数一遍桅杆，在棚子的门板上添一道。今天是卡斯坦月一日，船队要在今天下漩涡。',
      { if: G_STRIKE, text: '轨头工棚来了二百名筑路工，领头的是那个缺耳朵的女人。当年工棚的罢工是你去谈的。她说铺轨的人没上过船，可是拉纤、起锚、抬重东西，没有人比他们在行。' },
      { if: G_LINE, text: '暗线的乌戈撑来了一条洇河驳船，船帮上漆着船名“不认拘票号”。船上是六十个从巨魔湾的庄园里逃出来的自由人，人人带着自己的桨。' },
      { if: G_LIANNE, text: '前战斗法师莉安娜带来了三十名退役法师。她肩里嵌着三粒寇拉希，那是东洲人对黑魔晶的叫法，是一发破魔弹留给她的。从中弹那天起，她没有施出过一道完整的咒。' },
      { if: G_ISA, text: '伊萨是洪裔，你认识她的时候她十二岁，是个快被抽干的学徒。她今年二十三岁，押着四十箱魔晶上了码头，是从卡斯托纳斯那座封存的窖藏里拨出来的，箱箱都是白的。' },
      { if: G_MECH, text: '机械人代表团九台都来了，没有带行李。为首的一台问迟到号的锅炉归谁管，问完就领着另外八台下了舱。' },
      { if: "origin == 'anbennar'", text: '马洛少校带着第三连的老兵到了。他们穿的还是 1810 年的旧军装，扣子擦过，枪是自己带的。' },
      { if: "origin == 'lorent'", text: '一条洛伦特快船进了港，船长递上艾莉丝公主的一封信。信很短：船和水手借给你，不必还。' },
      { if: "origin == 'concord'", text: '老家来了一条渔船。镇议会为这件事表决过，十一票对零票，派船的理由一栏写的是“自己人”。' },
      { if: "origin == 'unowned'", text: '七号线下了夜班的工友来了一车人，身后跟着三台机器。它们是自己走来的，没有人押送。' },
      { if: "origin == 'karshyr'", text: '游学团那位老水术师带着一条卡尔希尔商船到了，他说水术师在那片海上认得路。' },
      { if: G_STRIKE + ' || ' + G_LINE + ' || ' + G_LIANNE + ' || ' + G_ISA + ' || ' + G_MECH, text: '诺罗今早在门板上添了最后一道，回头说了一句：公司十四年没发过财，原来钱都存在这里了。' },
      '教廷的匣子是昨天夜里到的，里面是神之碎片，一块拳头大的菱形魔晶。{?flag.rector_erudite:总院长是开着地窖的门把它借出来的，还派了两个修士帮着抬。|教廷并不情愿，是峰会的授权压着，才把它交了出来。}{?party.narwen:保管人一栏签的是娜尔雯的名字。|}',
      { if: '!flag.rw_vote_wide', text: '红利号泊在港外，没有进港。它是照峰会那条附款专程折回来“观察”的，船头那台撞锤蒙着帆布。' },
      { if: 'party.middlesday', speaker: '礼拜三', text: '（清点。）认捐簿三本，一共十一万四千个名字。有九个名字是编号。' },
      { if: 'is.god', text: '码头上的人给你让出一条路。有人跪下，被旁边的人拉了起来：筑路工们说，队长不兴这个。' },
    ],
    first: [
      'codex c_latecomer_fleet',
      'date 1835年卡斯坦月1日', 'loc 托拉普里亚卡港',
      'var rw_fleet +1',
      { if: G_STRIKE, then: ['var rw_fleet +1'] },
      { if: G_LINE, then: ['var rw_fleet +1'] },
      { if: G_LIANNE, then: ['var rw_fleet +1'] },
      { if: G_ISA, then: ['var rw_fleet +1'] },
      { if: G_MECH, then: ['var rw_fleet +1'] },
      { if: G_DRUZ, then: ['var rw_fleet +1'] },
      'flag fragment_aboard', 'flag pilots_paid', 'flag ship_own',
      { if: 'party.narwen', then: ['flag narwen_custodian'] },
      'quest q_knock start', 'rest long',
    ],
    shop: {
      name: '诺罗的棚子',
      blurb: '领航员的棚子兼卖补给。价钱写在门板上，就在那排桅杆数的旁边。',
      stock: ['healing_potion', 'greater_healing_potion', 'superior_healing_potion', 'scroll_mass_healing', 'haste_potion', 'heroism_draught', 'antidote', 'bandage'],
      markup: 1.1,
    },
    choices: [
      {
        text: '询问缺耳朵的女人：二百个筑路工打算怎么上船',
        if: G_STRIKE, once: true,
        effects: ['rep union +1'],
        result: '她说已经分好了，五十人一班，四班轮换，哪条船缺人就补到哪条船上。她又说，铺轨的人抬枕木有个法子，腰不使劲，腿使劲，几个人喊一个号子。路上有空，她教你。',
      },
      {
        text: '询问乌戈：驳船为什么叫“不认拘票号”',
        if: G_LINE, once: true,
        effects: ['rep union +1', { if: 'party.bura', then: ['approval bura +1'] }],
        result: '乌戈说，船上六十个人，人人身上背着一张庄园开的拘票，追奴的拿着它，到哪个邦都能抓人。这条船不认那张纸，所以叫这个名字。他说等回来的时候，想请人把“不认”两个字刮掉，因为到那时已经没有拘票了。',
      },
      {
        text: '询问莉安娜：三十个施不了整咒的法师来做什么',
        if: G_LIANNE, once: true,
        effects: ['rep wand +1', { if: 'party.guilhem', then: ['approval guilhem +1'] }],
        result: '莉安娜说，她的人咒是施不全了，可认得出法术是怎么没的。谁在收魔力，收到哪里去了，三十个人里总有一个看得出来。她按了按右肩，说这笔账她等了很多年，她要到场。',
      },
      {
        text: '同伊萨点收四十箱魔晶，分装到各船当灯油',
        if: G_ISA, once: true,
        effects: ['rep wand +1', 'xp 150'],
        result: '四十箱分到了每一条船上，每条船的桅灯和舱灯都换成了魔晶灯。伊萨在每只箱子上签了名。她说窖藏一共四百一十箱，这是其中四十箱，剩下的要等你们回来才动。',
      },
      {
        text: '询问机械人代表团：九台机器为什么都来',
        if: G_MECH, once: true,
        effects: ['rep union +1', { if: 'party.middlesday', then: ['approval middlesday +1'] }],
        result: '为首的那一台说，峰会上有一份草约把芯核算作燃料，一颗一个价。他们想亲眼看看另一种算法。它停了一下，又说：我们不用睡觉，夜里的锅炉和瞭望，都归我们。',
      },
      {
        text: '问别摇：肯不肯飞上桅顶，出那个开漩涡的音',
        once: true,
        effects: ['flag jar_asked', 'var jar_trust +1'],
        result: '漩涡要听见一个音才肯张开，仙子的翅膀扇得出那个音。别摇在罐子里把你看了很久。她这一族做什么都要开价，一个音值多少，她心里有数。她说：这次不开价。记总账上。',
      },
      {
        text: '敲桅杆，下漩涡',
        check: { skill: 'athletics', alt: ['survival'], dc: 16, party: true, mods: [{ if: 'flag.noro_warned', n: 2, why: '诺罗教过你：海一平就抓牢' }] },
        ok: {
          text: '诺罗拿量深锤在桅杆上敲了三下，全船的人都找东西抓牢了。{?flag.jar_asked:别摇飞上桅顶|没等你开口，别摇已经飞上了桅顶}，扇了三下翅膀，那个音出来了。海面先平下去，然后朝下张开。迟到号第一个下去，后面的船一条跟着一条，没有一条掉队，连一根缆绳也没有断。',
          effects: ['xp 300'],
          goto: 'rw_03',
        },
        fail: {
          text: '诺罗拿量深锤在桅杆上敲了三下。{?flag.jar_asked:别摇飞上桅顶|没等你开口，别摇已经飞上了桅顶}，扇了三下翅膀，那个音出来了。海面朝下张开的时候，迟到号横了一下，船尾的舢板被整个扯走了，你被缆绳抽在肋上，疼得很久直不起腰。船都下来了，人一个没少。',
          effects: ['hp -8', 'flag fx_boat_lost'],
          goto: 'rw_03',
        },
      },
      {
        text: '从船舷迈下去，让漩涡自己张开',
        tag: '神', if: 'is.god',
        effects: ['rep south +1', 'var cult +1'],
        result: '你从迟到号的船舷迈了下去，水面托住了你。你朝前走了二十步，漩涡在你脚前张开，口子不大不小，正好容下这支船队。诺罗把量深绳收了起来，说家里七代人领航，第一次见这片海给人让路。最后一条船过去以后，海在后面合上了。',
        goto: 'rw_03',
      },
    ],
  },

  rw_03: {
    id: 'rw_03',
    title: '平潮庭',
    art: 'load_20',
    text: [
      '漩涡下面是妖精界的海。这片海没有岸，水下有一条发亮的径，船只能沿着它走。第三天，前方升起了烟柱：{?flag.rw_vote_wide:卡拉桑尼的三条抽气船|红利号抢到了前面，同卡拉桑尼的另外两条抽气船}一字排开，横在径上。每条船顶竖着一根比桅杆还高的管子，把这里的空气抽下来压成魔晶，泵声咚咚不停。',
      '船队的总办站在红利号的船头，举着特许草约喊话：这片海是卡拉桑尼先到的，后来的请绕行。你把峰会的授权书展开给他看。他看完授权书，又抬头把你身后的桅杆数了一遍，转身下了令。三台泵一台接一台停了。抽工们从舱里钻出来，咳着蓝色的痰，那是这一行人人都有的蓝肺。他们顺着跳板上了迟到号，红利号上没有人拦。',
      { if: 'party.bura', speaker: '布拉', text: '工钱三倍，咳出来的是蓝的。让他们上来，舱里挤一挤，睡得下。' },
      '第五天，潮水停了，海面平得没有一丝波纹。水上站着一圈光，近看是巴掌大的仙子，一个挨一个排了半里。这是平潮庭，别摇的氏族开的庭，这片海同谁签约由它说了算。仙子们朝罐子行礼，叫的是一个官衔：量潮使。十五年前别摇是故意让人抓走的，仙子们要看看后来的这批人说话算不算数。',
      '庭上不念草约，只念她十五年里记你的那本账。{?flag.rw_jar_ledger:你问过她怎么记账：一件事记一笔，好的坏的都记，从不写原因。|她怎么记账，你从来没问过。}念的仙子每念完一笔就停下来看着你，等你自己说那是哪一年、在哪里、为了什么。',
      { if: 'party.middlesday', speaker: '礼拜三', text: '（意外。）她也记了我的，十一笔。我以为她在罐子里什么都看不见。' },
      { if: 'is.god', text: '主持的老仙子先向你行了礼。她说，照彼岸的公约，神不在签约方里，因为神说的话用不着签，你点头就算数。要落到纸上的，请你身边会死的人代笔。埃塔听完，当场削了一支新笔。' },
    ],
    first: ['level 10', 'loc 妖精界 · 潮水停住的地方', 'flag went_beyond', 'flag fx_pumps_paused', 'flag court_signs', 'item +jam_jar', 'codex c_slack_tide'],
    choices: [
      {
        text: '当庭作答：把账上每一笔的来由讲清楚',
        check: {
          skill: 'persuasion', alt: ['history'], dc: 16,
          mods: [
            { if: 'flag.rw_jar_ledger', n: 2, why: '你问过她怎么记账' },
            { if: 'flag.jar_asked', n: 1, why: '开漩涡的音你是先问过的' },
          ],
        },
        ok: {
          text: '你一笔一笔答了，没有一笔答错年份。老仙子合上账，说：账够了。这片海的份额平潮庭肯签，只同迟到者公司一家签。红利号上的总办听见了，派人回舱去拿保单。别摇把空罐子留给了你，盖子拧松了半圈。她要以量潮使的身份随船去门前，替这本账作证。',
          effects: ['var jar_trust +1', 'xp 400'],
          goto: 'rw_03b',
        },
        fail: {
          text: '有两笔你记错了年份，别摇替你更正了，说这个不另收费。老仙子合上账，说：账够了，记性另算。这片海的份额平潮庭肯签，只同迟到者公司一家签。红利号上的总办派人回舱去拿保单。别摇把空罐子留给了你，她要以量潮使的身份随船去门前作证。',
          effects: ['xp 150'],
          goto: 'rw_03b',
        },
      },
      {
        text: '请庭上问那些抽工：公司的船是怎样待他们的',
        effects: ['rep union +1', { if: 'party.bura', then: ['approval bura +1'] }],
        result: '仙子们飞到了迟到号的甲板上。抽工们说得很简单：泵停了，有人给了热水，没有人问他们要船钱。老仙子在账上添了今天这一笔，然后说：账够了。这片海的份额平潮庭肯签，只同迟到者公司一家签。别摇把空罐子留给了你，她要以量潮使的身份随船去门前作证。',
        goto: 'rw_03b',
      },
    ],
  },

  rw_03b: {
    id: 'rw_03b',
    title: '青铜的翅膀',
    art: 'ev_dragon_fly',
    text: [
      '庭还没有散，头顶的云层裂开了。一个青铜色的身影坠下来，在半空展开翅膀，翼展有三条船那么长。他是青铜龙阿赫特，三千零二十岁。在人间，他是共和国的德希尔德将军，也是公司那位持股五成一、十五年没露过面的匿名大股东。',
      '他左边那只翅膀每扇三下就歪一次。1790 年在泽拉特，他被专打龙鳞的炮轰了下来，从那以后这是他第一次飞。他在桅顶上兜了两圈，落到水上。水只没到他胸口，四周直冒白汽。',
      { speaker: '阿赫特', text: '十五年的报告我全看过，字写得难看，数目都对。门后那份魔力够一头龙飞升成神，我等了三千年。授权书转到大股东名下，你们回港，分红照发。这是五成一的意思，我没有同你商量。' },
      '{?var.rw_fleet >= 4:各船的炮手|迟到号的炮手}已经站到了炮位上。阿赫特看了一眼抬起来的炮口，往旁边挪了半个身位，然后才想起来挺直脖子。',
      { if: 'party.bura', speaker: '布拉', text: '将军。1810 年我们团的花名册是你签的字，欠饷那一栏也是你签的。那张纸我带着。' },
      { if: 'party.narwen', speaker: '娜尔雯', text: '他等了三千年，我等了一百六十九年。你问问他，肯不肯排队？' },
      { if: 'party.guilhem', speaker: '吉列姆', text: '一头成年的青铜龙，一口吐息能击沉一条巡洋舰。理论上。实际上他一口气只够对付一条船，我们来的不止一条。' },
      { if: 'is.god', text: '他说话的时候谁也不看，只看着你。说完授权书的事，他又添了一句：我让人拜了三千年也没成，你倒先成了。这件事，我们另算。' },
    ],
    choices: [
      { text: DRAGON_TEXT, goto: 'rw_03f', result: '你说，授权书上写的是公司的名字，不转。阿赫特笑了一声，笑声在水面上滚了很远。他说很好，他四十五年没活动过筋骨了。' },
      {
        text: '同他算账：三千年里，你赢过哪一仗',
        check: {
          skill: 'persuasion', alt: ['history'], dc: 18,
          mods: [
            { if: 'flag.partner_known', n: 2, why: '你早就认出了他是谁' },
            { if: 'flag.partner_is_general', n: 1, why: '你查过将军的履历' },
            { if: 'rep.partner >= 3', n: 2, why: '他信得过你报的数' },
          ],
        },
        ok: {
          text: '你从泽拉特问起。1790 年他被炮打进湖里，报上写的是平手。1810 年他签字欠下一个团十一个月的饷，账上记的是暂缓。三千年里他想飞升试过多少次，哪一次成了？他在水里站了很久，白汽慢慢散了。然后他缩成一个穿旧军装的高个子，自己攀着绳梯上了迟到号。他说：平手。门他要亲眼看着你们去开，以股东的身份。',
          effects: ['flag partner_draw', 'rep partner +1', 'xp 600'],
          goto: 'rw_04',
        },
        fail: {
          text: '你从泽拉特问起，问到第二句，他的胸口就亮了。他说泽拉特是平手，谁再提这两个字，他就同谁再打一次平手。',
          goto: 'rw_03f',
        },
      },
      {
        text: '念 1810 年的花名册：欠饷那一栏是他签的字',
        tag: '盾', if: "faction == 'shield' || party.bura",
        effects: ['flag partner_draw', { if: 'party.bura', then: ['approval bura +2'] }, 'rep union +1'],
        result: '{?party.bura:布拉从怀里掏出一张折了二十五年的纸，站到船头念。|你让埃塔从铁箱里取出那份 1810 年花名册的抄件，站到船头念。}念的是欠饷那一栏：一个团，十一个月，经手人德希尔德。阿赫特没有打断。念完，他收了翅膀，过了一会儿才说，这笔钱他从来没说过不给。他缩成一个穿旧军装的高个子，自己攀着绳梯上了迟到号，对你说：平手。门他要亲眼看着你们去开，以股东的身份。',
        goto: 'rw_04',
      },
      {
        text: '站着不动，让他把那口雷吐完',
        tag: '神', if: 'is.god',
        effects: ['flag partner_draw', 'rep partner +1', 'var cult +1'],
        result: '你说，授权书不转。他吸了一口气，胸口亮了，一口雷正对着你吐了出来。这样一口雷劈得断巡洋舰的龙骨。它到你面前就散了，甲板上连一块焦印也没有留下。阿赫特合上嘴，把你从头到脚看了一遍，缩成一个穿旧军装的高个子，自己攀着绳梯上了船。他说：这个也算平手。门他要跟去看，以股东的身份。船上的炮手们这才想起来把火绳掐灭。',
        goto: 'rw_04',
      },
    ],
  },

  rw_03f: {
    id: 'rw_03f',
    title: '泽拉特以后',
    art: 'ev_dragon_attack',
    text: [
      '阿赫特腾空的时候，身下的海面凹了下去。第一口吐息带着雷，把迟到号的前桅劈成了两半，船上每个人的头发都竖了起来。照共和国海军的教范，一支木壳船队遇上成年的龙，上报时填的是“损失”，不填“交战”。',
      '可他飞得不稳。左翼每扇三下就歪一次，每次往下扑之前，他都要先看一眼哪条船的炮口抬着。{?var.rw_fleet >= 4:各船的枪手都上了桅盘，舷墙后面伏着一排一排装弹的人。|迟到号的枪手上了桅盘。}',
      { if: 'party.middlesday', speaker: '礼拜三', text: '他的左翼每扇三下歪一次。请在第三下开炮。' },
      { if: 'is.god', text: '他朝你又吐了一口雷，雷到你面前就散了。他在半空停了一下，还是扑了下来：三千年的脾气不许他就这样收手。' },
    ],
    choices: [
      { text: DRAGON_TEXT, if: 'partysize >= 4 && var.rw_fleet >= 4', combat: { ...DRAGON_FIGHT, enemies: [{ id: 'aakhet_bronze' }], allies: GUNS_4 } },
      { text: DRAGON_TEXT, if: 'partysize >= 4 && var.rw_fleet < 4', combat: { ...DRAGON_FIGHT, enemies: [{ id: 'aakhet_bronze' }], allies: GUNS_2 } },
      { text: DRAGON_TEXT, if: 'partysize == 3 && var.rw_fleet >= 4', combat: { ...DRAGON_FIGHT, enemies: [{ id: 'aakhet_bronze', hpMult: 0.8 }], allies: GUNS_4 } },
      { text: DRAGON_TEXT, if: 'partysize == 3 && var.rw_fleet < 4', combat: { ...DRAGON_FIGHT, enemies: [{ id: 'aakhet_bronze', hpMult: 0.8 }], allies: GUNS_2 } },
      { text: DRAGON_TEXT, if: 'partysize == 2 && var.rw_fleet >= 4', combat: { ...DRAGON_FIGHT, enemies: [{ id: 'aakhet_bronze', hpMult: 0.6 }], allies: GUNS_4 } },
      { text: DRAGON_TEXT, if: 'partysize == 2 && var.rw_fleet < 4', combat: { ...DRAGON_FIGHT, enemies: [{ id: 'aakhet_bronze', hpMult: 0.6 }], allies: GUNS_2 } },
      { text: DRAGON_TEXT, if: 'partysize <= 1 && var.rw_fleet >= 4', combat: { ...DRAGON_FIGHT, enemies: [{ id: 'aakhet_bronze', hpMult: 0.4 }], allies: GUNS_4 } },
      { text: DRAGON_TEXT, if: 'partysize <= 1 && var.rw_fleet < 4', combat: { ...DRAGON_FIGHT, enemies: [{ id: 'aakhet_bronze', hpMult: 0.4 }], allies: GUNS_2 } },
    ],
  },

  rw_04: {
    id: 'rw_04',
    title: '排队的人',
    art: 'ev_looming_death',
    text: [
      { if: 'flag.fx_dragon_won', text: '那一仗是你们赢的。阿赫特的左翼中了两炮，他落进水里，再浮上来已经是一个穿旧军装的高个子。他自己攀着绳梯上了迟到号，坐在缆桩上拧衣服，说：平手。门他要亲眼看着你们去开，以股东的身份。' },
      { if: 'flag.rw_cost_wounded', text: '那一仗你们没有打赢。你倒在甲板上的时候，船队的排枪响了，一轮接着一轮，把他从半空逼回了水面。他看着那些还在装弹的枪口，收了翅膀，缩成一个穿旧军装的高个子，自己攀着绳梯上了迟到号。他说：平手。门他要亲眼看着你们去开。舱里躺着十几个被雷燎伤的人，伤得最重的那个水手到现在还没有醒。' },
      '又走了十一天，雾里现出一座城。这里是暗影位面的归寂领，死者待的地方。满街都是排队的死人，人人手里捏着一张写了号的纸条。队伍最前面摆着一排桌子，桌后没有人。队尾的人说，这条队已经一百多年没往前挪过了。',
      '管这条队的是穿红袍的办事员，肩上扛着镰刀。他们的审计拦住了船队，要查船上有没有“该死没死的”。{?flag.reaper_file:他认得你，你的卷宗就摆在他手边。|}你没有等他翻花名册，先问了他一句：你账上最老的一笔是谁的？',
      '审计把簿子翻回第一页。那一行没有名字，只写着：门内，欠一千八百年，无法送达。他说这一笔压在最上面，后面的就全都过不去，队伍是这样停住的。你说，这一笔公司替他送达。',
      { speaker: '红衣审计', text: '代收可以。在这里签字，写正楷。送达以后把回执带回来。我认章，不认人。' },
      '他开了一张催缴状，欠账人一栏空着，又派了两个办事员随船。再往外是天界的浅滩，水只有齐膝深。一道长墙沿着浅滩伸出去，两头望不到尽头，墙脚下扎着打满补丁的帆布帐篷。住帐篷的是天使，个子很高，羽毛脏了。他们被关在门外不知多少年，围上来只问一件事：老家有没有消息。',
      '你照实说了：门是从里面闩上的，公司去拔闩。翅膀断过一次的那位天使听完，弯腰拔起了自己帐篷的第一根桩。',
      { speaker: '断翅的天使', text: '我们等的是门，没有等过神迹。带路吧。我们四十一个都跟你走。' },
      { if: 'party.narwen', speaker: '娜尔雯', text: '1666 年，托丽丝院长提着灯从这片水里蹚了过去，再没有回音。那盏灯是我替她举到门口的。这次我想问问，门里当时有没有人接。' },
      { if: 'party.bura', speaker: '布拉', text: '排头卡着一笔烂账，后面的人就都领不到。陆军部用的也是这个办法。' },
      { if: 'is.god', text: '审计原先把你记作“呆账”：带不走，也销不掉。这次他把整本簿子倒转过来推到你面前，请你过目。天使们没有跪，断过翅膀的那位只问了一句：今天有什么吩咐？' },
    ],
    first: ['loc 暗影位面 · 归寂领', 'item +serian_writ', 'flag angels_follow', 'flag angels_truth', 'codex c_crumbling_city'],
    choices: [
      {
        text: '在队伍里找一个认识的人，问他一句话',
        check: { skill: 'religion', dc: 17, party: true, mods: [{ if: 'flag.reaper_file', n: 2, why: '审计认得你，肯放你到前面去' }] },
        ok: {
          text: [
            '办事员放你到了前面。',
            { if: 'flag.volleys', text: '康威尔广场上扔砖的那个孩子还是十四五岁的样子，那块砖还攥在手里。你告诉他，队伍要动了。他问那一枪的事还有没有人在查，你说公司的报告里写着。他把攥了十五年的砖放在了脚边。' },
            { if: '!flag.volleys && flag.yamina_spent', text: '王家巫师雅米娜站在队伍里，死了也还是站着。你问她，账上怎么也对不平的那一栏，差的数去了哪里。她说：不在这一边。我查到门口，线就断了。年轻人，你替我往下查。' },
            { if: '!flag.volleys && !flag.yamina_spent', text: '已故的总院长贝尔纳二世坐在队伍里，捧着一本祈祷书。你问他，碎片那句话他当年是怎么读的。他想了很久才说：门。我们都当它是在吩咐我们把门关上。没有人想过，它是在告诉我们，门已经被人关上了。' },
          ],
          effects: ['flag dead_asked', 'flag reaper_file', 'xp 400'],
          goto: 'rw_05',
        },
        fail: {
          text: '办事员不肯放你到前面去，第一条规矩就是不许插队。你隔着三条街喊了一句：队伍要动了。有人回了头，你看不清是谁。这地方的寒气从脚底往上爬，回到船上的时候，你的两条腿已经没有知觉了。',
          effects: ['flag reaper_file', 'hp -6'],
          goto: 'rw_05',
        },
      },
      {
        text: '告诉排队的人：门开以后队伍会动，把号码捏好',
        effects: ['flag reaper_file', 'rep church +1', { if: 'party.narwen', then: ['approval narwen +1'] }],
        result: '这句话是从队尾一个一个往前传的。传到你看不见的地方以后，队尾那个穿短褂的男人把纸条举过了头顶，他前面的人也举了起来。一百多年来，这条队里第一次有人把自己的号码亮给别人看。',
        goto: 'rw_05',
      },
      {
        text: '不耽搁：让船队在长墙下歇一夜，天亮就走',
        effects: ['flag reaper_file', 'rest short'],
        result: '船队在长墙脚下歇了一夜。天使替你们守夜，守得很认真，四十一个人一整夜没有一个坐下。天亮的时候，他们的帐篷已经全拆了，捆好了背在背上。',
        goto: 'rw_05',
      },
    ],
  },

  rw_05: {
    id: 'rw_05',
    title: '一掌宽',
    art: 'load_3',
    text: [
      { if: FLEET, text: '浅滩的尽头是一道坡，坡顶立着天国的门：两扇，青灰色，高得看不见门楣，门上没有把手，只有一个菱形的钥匙孔。船队在坡下抛了锚。你把神之碎片从匣里取出来，它在你手里亮了，响的是一个很高的纯音。' },
      { if: 'flag.rw_late', text: '门还是那扇门：两扇，青灰色，高得看不见门楣，门上只有一个菱形的钥匙孔。你没有敲。你把神之碎片从匣里取出来，对船上的人说，这次不止开一条缝，里面那根闩也要拔掉。甲板上的人都站了起来。' },
      '碎片按进钥匙孔，门朝里开了一掌宽就卡住了。{?party.bura:你和布拉|你和几个水手}用肩膀去顶，它一分也不再动。{?flag.jar_sold:你把眼睛凑到门缝上，过了很久才看清里面的东西。|别摇只有巴掌大，她从门缝飞进去看了一眼，回来的时候翅膀上落了一层灰。}',
      { if: '!flag.jar_sold', speaker: '别摇', text: '里面横着一根闩，黑的，一个人抱不过来。四十只手按着闩扣。闩后面有一把椅子，椅子上坐着一个人。' },
      { if: 'flag.jar_sold', text: '里面横着一根黑的闩，一个人抱不过来。四十只手按着闩扣。闩后面有一把椅子，椅子上坐着一个人。' },
      { if: '!flag.gauge_sold', text: '公司的侏儒奇械师蒂尔妲把魂秤搬上了坡。那杆秤量的是魔力从哪里漏走。她把秤口对准门缝，指针一下倒向门里，倒到了头，还在往里顶。她说：这东西不漏。它在收。' },
      '门缝里一直有许多声音在数数，这时换了一个人说话。他的声音不高，很客气，像柜台后面的人在念账。他说他叫塞瑞安，是先驱精灵帝国的司库。一千八百多年前，先驱精灵从天国偷走了魔力，主意是他出的。别人得手以后都走了，他没有走：他把门从里面闩上，在闩后面坐了下来。',
      { speaker: '塞瑞安', text: '这根闩是黑魔晶铸的，你们的破魔弹用的都是从它身上削下来的料。被它归零的魔力并没有消失，都顺着它回到了我这里。你们每开一枪，我这里就多一笔。二十五年，四亿笔。我没有抢过任何一位户头，是你们自己存进来的。' },
      { speaker: '塞瑞安', text: '再过四十年，外面用光了，世上就只剩我这一口井。我不贪。这一掌宽我按年放，够外面用一千年，由贵公司独家经手，五成一归公司。贵公司立了三百八十九年，没有发过财。今天可以了。' },
      { if: DRAGON, text: '阿赫特站在你身后，听到“五成一”哼了一声。这个数他听着耳熟。' },
      { if: 'party.narwen', speaker: '娜尔雯', text: '“开了门，里面的人就成了矿。”这句话我抄过十一遍，一直以为是门里的人在求我们。原来是他借了他们的嗓子。' },
      { if: 'party.bura', speaker: '布拉', text: '我打出去的每一发，都是替他存的钱。这件事，他应该早点告诉我。' },
      { if: 'is.god', text: '他开价之前，先隔着门缝朝你握了一下手。什么也没有发生。门里静了一会儿，他问：阁下是哪一年成的？我的账上没有你这一户。' },
    ],
    first: ['flag rw_line', 'level 10', 'loc 天门前', 'flag gate_key', 'codex c_gate'],
    choices: [
      {
        text: '回绝他：公司不做把人当井使的买卖',
        effects: ['rep union +1', { if: 'party.bura', then: ['approval bura +1'] }],
        result: '你说，公司不做把人当井使的买卖，替谁经手都不做。门里说：很遗憾，这是我一千八百年里开过的最好的价，只开这一次。他的口气没有变，像是在一笔坏账后面画了个记号。',
        goto: 'rw_06',
      },
      {
        text: '把红衣审计的催缴状从门缝递进去',
        if: 'item.serian_writ',
        effects: ['xp 300', 'rep church +1'],
        result: '你把催缴状卷起来，从门缝塞了进去。里面有纸展开的声音，那个念账的嗓子第一次停了下来。过了一会儿他才说：这一位的账，我没有算进去。然后他又恢复了原样：无妨，欠条送得进来，收账的人进不来。',
        goto: 'rw_06',
      },
      {
        text: '问他：按着闩扣的那四十个人叫什么名字',
        effects: [{ if: 'party.narwen', then: ['approval narwen +1'] }, { if: 'party.middlesday', then: ['approval middlesday +1'] }, 'xp 200'],
        result: '你问他，按着闩扣的那四十个人叫什么名字。他说名字由他保管，保管得很好，不劳过问。门里的数数声原本一下一下很齐，这时乱了一拍：有一个声音数到十七，又数了一遍十七。',
        goto: 'rw_06',
      },
      {
        text: '什么也不答，把手伸进门缝去摸那根闩',
        effects: ['hp -6', 'xp 200'],
        result: '你把手伸进门缝，够到了那根闩。它比冰还冷，你的指尖立刻没了知觉，抽回来的时候，三根手指上各留下一道灰印，后来再也没有褪掉。门里说：它不认人的手。可你已经摸清了：它是实心的，有棱，握得住。',
        goto: 'rw_06',
      },
    ],
  },

  rw_06: {
    id: 'rw_06',
    title: '司库起身',
    art: 'ev_god_fragment',
    text: [
      '门里安静了一会儿。然后塞瑞安在椅子上握了一下手，像柜上的人收起一把零钱。坡下，每一盏魔晶灯在同一刻灭了：桅灯，舱灯，水手挂在腰上的提灯，没有剩下一盏。',
      { if: FLEET + ' && ' + G_ISA, text: '伊萨掀开了离她最近的一只箱子。里面的魔晶早上还是白的，现在成了暗绿色的废晶。她一连掀了六箱，然后停了手。卡斯托纳斯攒了几代人的窖藏，四十箱，他握一下手就收空了。' },
      { if: 'party.guilhem', speaker: '吉列姆', text: '我在念一道护盾咒，念到第三个音节，后面的词没有了。我背得出来。可它不在了。' },
      { if: FLEET + ' && ' + G_LIANNE, text: '莉安娜肩里的三粒寇拉希烫了起来。她一声没出，单膝跪在了坡上。她带来的退役法师里有人看懂了：嵌在人身上的，他也在收。' },
      { if: DRAGON, text: '阿赫特变回了龙形，朝门缝吐了一口雷。那口雷进了门缝，没有出来，里面连一声响也没有。三千零二十岁的青铜龙往后退了一步，这一步他没有来得及掩饰。' },
      { if: 'party.bura', text: '布拉端起枪，朝门缝打了一发破魔弹。门里的声音很客气：存进来的，记上了。多谢这位户头。布拉把枪放下了。她当兵以来，第一次不知道下一发该不该装。' },
      { if: 'party.middlesday', speaker: '礼拜三', text: '（警报。）我的芯核在往门那边偏。他也在收我。我站得住。' },
      { if: 'flag.angels_follow', text: '四十一个天使齐齐跪倒了。他们不想跪，是膝盖里的力气被抽走了。断过翅膀的那位用两只手撑着地，还在往起站。' },
      '然后他站了起来。一千八百多年里，这是他第一次离开那把椅子。门被他从里面拉开到够一个人侧身通过的宽度，他走到了门槛上：一个高个子的先驱精灵，眼睛是魔晶那种青白色，手里拄着一截从黑闩上削下来的料，当手杖用。黑魔晶铸的门卫跟在他身后走了出来，它们没有脸。',
      { speaker: '塞瑞安', text: '我本来不必起身。贵公司拒了一笔好买卖，照规矩，拒付的户头由司库当面销户。各位身上还有的，我一并收走。' },
      { if: FLEET + ' && (' + G_STRIKE + ' || ' + G_LINE + ')', text: '坡上没有人往后退。{?flag.strike_settled || flag.strike_held:筑路工把撬棍和道钉锤横在了手里。|}{?flag.contract_line || flag.bura_line || flag.bura_armed || flag.town_shelters || flag.levee_sanctuary:乌戈带来的六十个人握着桨，站到了跪倒的天使前面。|}灯灭了也一样：这些人干活，本来就没有靠过魔力。' },
      { if: '!flag.jar_sold', text: '别摇落到你肩上，说了一句只有你听得见的话：他出来了。里面那四十个人，现在没有人看着。' },
      { if: 'flag.jar_sold', text: '你越过他的肩膀朝门里看了一眼。他出来了，里面那四十个人现在没有人看着。' },
      { if: 'is.god', text: '第一尊门卫走到你面前三步，自己碎了，碎成一地灰石子。塞瑞安朝你握了第二次手，又握了第三次。他脸上第一次有了表情，是算账的人发现总数对不上时的那一种。' },
    ],
    first: ['loc 天门 · 门槛'],
    choices: [
      { text: SILL_TEXT, if: 'partysize >= 4 && ' + FLEET, combat: { ...SERIAN_FIGHT, enemies: SILL_FULL, allies: SILL_FLEET } },
      { text: SILL_TEXT, if: 'partysize == 3 && ' + FLEET, combat: { ...SERIAN_FIGHT, enemies: SILL_THREE, allies: SILL_FLEET } },
      { text: SILL_TEXT, if: 'partysize <= 2 && ' + FLEET, combat: { ...SERIAN_FIGHT, enemies: SILL_FEW, allies: SILL_FLEET } },
      { text: SILL_TEXT, if: 'partysize >= 4 && ' + LATE_ANGELS, combat: { ...SERIAN_FIGHT, enemies: SILL_FULL, allies: SILL_ANGELS } },
      { text: SILL_TEXT, if: 'partysize == 3 && ' + LATE_ANGELS, combat: { ...SERIAN_FIGHT, enemies: SILL_THREE, allies: SILL_ANGELS } },
      { text: SILL_TEXT, if: 'partysize <= 2 && ' + LATE_ANGELS, combat: { ...SERIAN_FIGHT, enemies: SILL_FEW, allies: SILL_ANGELS } },
      { text: SILL_TEXT, if: 'partysize >= 4 && ' + LATE_ALONE, combat: { ...SERIAN_FIGHT, enemies: SILL_FULL } },
      { text: SILL_TEXT, if: 'partysize == 3 && ' + LATE_ALONE, combat: { ...SERIAN_FIGHT, enemies: SILL_THREE } },
      { text: SILL_TEXT, if: 'partysize <= 2 && ' + LATE_ALONE, combat: { ...SERIAN_FIGHT, enemies: SILL_FEW } },
      {
        text: '从他身边走过去，进门',
        tag: '神', if: 'is.god',
        effects: ['var rw_sill =3', 'xp 2500', 'var cult +1'],
        result: '你朝门槛走了过去。剩下的门卫一尊接一尊迎上来，都在三步以外碎了。塞瑞安举起闩杖，照着你的肩膀砸了下来，闩杖断成两截，短的那一截滚下了坡。他看了看手里剩下的半截，把它靠在门框上，退进门里，坐回了椅子。天使们的膝盖有了力气，一个一个站了起来。断过翅膀的那位替你扶住了门边。',
        goto: 'rw_07',
      },
    ],
  },

  rw_07: {
    id: 'rw_07',
    title: '门闩',
    art: 'load_17',
    text: [
      { if: 'var.rw_sill == 1', text: '最后一尊门卫倒下的时候，闩杖从塞瑞安手里脱了出去，顺着台阶滚下了坡。他没有去捡。他退进门里，坐回了那把椅子。门缝还留着，够一个人侧身。' },
      { if: 'var.rw_sill == 2', text: '你是被人拖下坡的。{?flag.rw_late:同伴们|天使和筑路工}架着伤员往后撤，有人伤得很重。塞瑞安没有追。他在门槛上站了一会儿，回头朝门里看了一眼，转身回去了：他离开椅子太久，门里的数数声已经乱了。门缝还留着，够一个人侧身。你从坡下站起来，自己走了回去。' },
      '门缝只容一个人通过。你让所有人都留在门槛外面，自己侧着身进去了。',
      '里面没有殿堂，也没有光，地方不比一间库房的门厅大。正中是一把木头椅子，扶手上的漆磨掉了一块，塞瑞安坐在上面。椅子前面横着黑闩：一人合抱粗，插在门后的四十个闩扣里，每个闩扣上按着一只手。那是四十个守门人，造门的那一位留下的，名字都攥在塞瑞安手里。他们在数数，数到四十停下，再从一数起。他们身后的暗处还站着数不清的人影。',
      '第一排坐着一位老妇人，脚边放着一盏没有点的灯，膝上摊着一本账。她是 1666 年走到门前的前任院长托丽丝。当年门给她开过一掌宽，塞瑞安请她进来当书记，她在这里又记了一百六十九年。',
      { speaker: '托丽丝', text: '我的账记到第一百六十九年。我以为门外已经没有人数数了。' },
      { speaker: '塞瑞安', text: '请便。这根闩有一千八百年的分量，世上被归零的每一份魔力都压在上面。上一个想抬它的，是造这扇门的那一位。' },
      { if: 'is.god', text: '他说完，又朝你握了一次手，还是空的。他说：阁下不在账上，我拿阁下没有办法。这句话他说得很轻，托丽丝把它记了下来。' },
    ],
    first: ['loc 天门 · 门内', { if: '!var.rw_sill', then: ['var rw_sill =1'] }],
    choices: [
      {
        text: '握住黑闩，从四十个闩扣里往上抬',
        check: {
          skill: 'athletics', dc: 18,
          mods: [
            { if: 'is.martial', n: 2, why: '你练的就是力气' },
            { if: FLEET + ' && ' + G_STRIKE, n: 1, why: '筑路工教过你怎么起枕木' },
          ],
        },
        ok: {
          text: [
            '你蹲下去，两条胳膊兜住闩身，腰不使劲，腿使劲。冷从手掌一直钻到肩膀。第一下它没有动。塞瑞安握了一下手，它在你怀里又沉了一截。你没有松。',
            '第二下，最左边的闩扣响了一声，按在上面的那只手松开了。然后是第二只，第三只，四十只手一只接一只松开，数数声停了。黑闩离了扣，整个压进你的怀里。你抱着一千八百年的分量站直了。塞瑞安从椅子上欠起身，又坐了回去。他说：从来没有人这样取过款。',
          ],
          effects: ['flag rw_bar_force', 'xp 800'],
          goto: 'rw_07b',
        },
        fail: {
          text: [
            '你蹲下去，两条胳膊兜住闩身往上抬。第一下它没有动。塞瑞安握了一下手，它又沉了一截。第二下，你听见自己右手里有东西响了一声，响的不是闩扣。你没有松。',
            '第三下，最左边的闩扣开了，按在上面的手一只接一只松开，数数声停了。黑闩离了扣，压进你的怀里，你抱着它站直了。你的右手从这一天起再也握不紧东西，这是你自己认的价。塞瑞安从椅子上欠起身，又坐了回去。他说：从来没有人这样取过款。',
          ],
          effects: ['flag rw_bar_force', 'flag rw_cost_arm', 'xp 800'],
          goto: 'rw_07b',
        },
      },
      {
        text: '把二十五年的账摆到他面前，照司库的规矩要他兑付',
        req: G_LEDGER,
        reqText: '需要一本对得上的账：雅米娜的账本、德鲁兹纳的底片或者机房的流水账',
        check: {
          skill: 'investigation', alt: ['persuasion'], dc: 18,
          mods: [{ if: 'flag.court_signs', n: 2, why: '量潮使当庭作证：账是平的' }],
        },
        ok: {
          text: [
            '你把账摊在椅子前面的地上。二十五年，四亿发破魔弹，每一发归零了多少，你一栏一栏加给他看，总数同他簿子上的进项一文不差。你说：存进来的是户头的。户头现在要取。',
            '量潮使{?flag.jar_sold:|别摇}在门槛上作了证：彼岸核过，账是平的。司库上任的时候起过誓，平账必须兑付，这条誓比他闩门的日子还早。塞瑞安坐了很久，把你的账又从头看了一遍。然后他站起来，走到闩前，亲手把它从四十个闩扣里一个一个退了出来，两只手托着，递到你的手上。他说：兑讫。',
          ],
          effects: ['flag rw_bar_ledger', 'xp 800'],
          goto: 'rw_07b',
        },
        fail: {
          text: [
            '你把账摊在椅子前面的地上，一栏一栏加给他看。他只看了一遍，就用指甲在第九年那一栏划了一道：这一笔不平，差一年。量潮使核了一遍，他说得对。',
            '账上差一年，你就拿自己的一年补上了，由量潮使当场过户。你记忆里有一整年被取走了，是哪一年，你后来再也没能想起来。这是你自己认的价。账平了。司库起过誓，平账必须兑付。塞瑞安站起来，亲手把闩从四十个闩扣里退了出来，递到你的手上。他说：兑讫。',
          ],
          effects: ['flag rw_bar_ledger', 'flag rw_cost_year', 'xp 800'],
          goto: 'rw_07b',
        },
      },
      {
        text: '对四十个守门人说话：门外有人在等他们回家',
        check: {
          skill: 'persuasion', alt: ['insight'], dc: 17,
          mods: [{ if: 'flag.angels_follow', n: 2, why: '四十一个天使就等在门外' }],
        },
        ok: {
          text: [
            '你没有理会椅子上的人。你走到第一个守门人面前，对他说：门开着一道缝，外面的浅滩上有人在等你们回家，等了不知多少年。{?flag.angels_follow:门外，断过翅膀的那位天使隔着门缝喊了一个名字。那是一个很老的名字，守门人里有一个抬起了头。|}',
            '数数声停了。第一只手离开了闩扣。塞瑞安说，名字都在他手里，谁松手，他就销掉谁的。第二只手也松开了，然后是第三只。四十个人里，没有一个回去按。你弯下腰，把没有人按着的黑闩从扣里抱了出来。',
          ],
          effects: ['flag rw_bar_count', 'xp 800'],
          goto: 'rw_07b',
        },
        fail: {
          text: [
            '你走到第一个守门人面前，对他说：门开着一道缝，外面有人在等你们回家。他们没有马上松手。塞瑞安念出了第一个守门人的名字，那个人疼得弯下了腰。可他的手还是离开了闩扣，后面的人一个跟着一个，也都松开了。',
            '你弯腰去抱闩的时候，塞瑞安把火气撒在了你身上。他握了一下手，你眼前黑了一阵，跪在地上喘了很久。闩已经在你怀里了，你抱着它站了起来。',
          ],
          effects: ['flag rw_bar_count', 'hp -8', 'xp 500'],
          goto: 'rw_07b',
        },
      },
      {
        text: '站着等他再握一次手，趁闩扣松开的那一下抽闩',
        check: {
          skill: 'sleight', alt: ['acrobatics', 'perception'], dc: 17,
          mods: [{ if: '!flag.gauge_sold', n: 2, why: '蒂尔妲的秤指给你看过：他收的时候闩是通的' }],
        },
        ok: {
          text: '门槛上那一仗你看出了一件事：他每握一次手，四十个闩扣就一齐松一下，有东西从闩里流过去。你站在闩前不动，也不答话。他等得不耐烦了，握了一下手，要收走你身上剩下的那点力气。闩扣松了。你等的就是这一下：两条胳膊一兜，把整根闩从扣里抽了出来。他再握紧的时候，握住的只有空气，闩在你怀里。',
          effects: ['flag rw_bar_force', 'xp 800'],
          goto: 'rw_07b',
        },
        fail: {
          text: '他每握一次手，四十个闩扣就一齐松一下。你等到了这一下，可是抽慢了半拍：闩出来一半，闩扣重新咬紧，夹住了你的右手。你没有撒手，把闩连同自己的手一起硬拽了出来。闩在你怀里了。你的右手从这一天起再也握不紧东西，这是你自己认的价。',
          effects: ['flag rw_bar_force', 'flag rw_cost_arm', 'xp 800'],
          goto: 'rw_07b',
        },
      },
      {
        text: '跟门里的人一起数到四十，让四十只手自己松开',
        if: 'party.middlesday || is.mechanim',
        check: { skill: 'performance', alt: ['perception'], dc: 16, party: true, mods: [{ if: FLEET + ' && ' + G_MECH, n: 2, why: '九台机械人在门外齐声报拍子' }] },
        ok: {
          text: '{?is.mechanim:他们数数用的是芯核的拍子，你胸口那一颗从进门起就在跟着走。|礼拜三站在门槛外面，隔着门缝替你报拍子。他们数数用的是芯核的拍子，这个它听得懂。}你开口跟着数。一，二，三。数到十七，先前数错的那个声音跟上了。数到四十，没有人再从一数起。四十只手同时松开了闩扣，黑闩落下来，落进了你的怀里。塞瑞安说，他们的名字还在他手里。最前面的守门人一千八百年来第一次说了数目以外的话：数完了。',
          effects: ['flag rw_bar_count', 'xp 800', { if: 'party.middlesday', then: ['approval middlesday +2'] }],
          goto: 'rw_07b',
        },
        fail: {
          text: '{?is.mechanim:他们数数用的是芯核的拍子，你胸口那一颗在跟着走。|礼拜三站在门槛外面，隔着门缝替你报拍子。}你抢了半拍，第一轮数乱了，第二轮又有两个声音掉了队，塞瑞安在椅子上笑了一声。第三轮齐了。数到四十，没有人再从一数起，四十只手同时松开了闩扣，黑闩落进了你的怀里。最前面的守门人说了一句数目以外的话：数完了。',
          effects: ['flag rw_bar_count', 'xp 500', { if: 'party.middlesday', then: ['approval middlesday +2'] }],
          goto: 'rw_07b',
        },
      },
      {
        text: '叫布拉挤进来搭把手：两个人抬',
        if: 'party.bura',
        effects: ['flag rw_bar_force', 'approval bura +2', 'xp 800'],
        result: [
          '布拉把枪靠在门框上，侧着身子硬挤了进来，肩甲在门边刮掉了一层漆。她看了看椅子上的人，说：共和国欠我十一个月。这一位欠世上一千八百年。排我后面。',
          '她抬左头，你抬右头。塞瑞安握了一下手，闩沉了一截，布拉骂了一句兵营里的话，没有松。第二下，闩扣上的手一只接一只松开了，数数声停了。黑闩离了扣。布拉把她那一头也让到了你的肩上：门缝只过得去一个人，这一趟该你扛。她先退了出去，在外面替你扶着门。',
        ],
        goto: 'rw_07b',
      },
      {
        text: '让娜尔雯隔着门缝问出等了一百六十九年的那句话',
        if: 'party.narwen && !flag.narwen_dead',
        check: { skill: 'religion', dc: 17, party: true },
        ok: {
          text: [
            '娜尔雯站在门槛上，隔着门缝问了那一句：院长，那边有人接吗？托丽丝抬起头，认出了这个声音。她说：有。接我的人请我坐下记账。我记了一百六十九年，记的是他每一次收账的时辰。他握手收账的时候，闩扣是松的。',
            '她低头看了一眼账：他刚在门槛上收过一轮，现在就是。你抱住黑闩往上一抬。四十个闩扣果然都是松的，四十只手顺势让开，它整个离了扣，压进你的怀里。塞瑞安看着他的书记。托丽丝合上账本，说她的活干完了。',
          ],
          effects: ['flag rw_bar_torrieth', 'approval narwen +2', 'quest q_narwen done', 'xp 800'],
          goto: 'rw_07b',
        },
        fail: {
          text: [
            '娜尔雯站在门槛上，隔着门缝问了那一句：院长，那边有人接吗？托丽丝说：有。接我的人请我坐下记账。我记的是他每一次收账的时辰，他握手收账的时候，闩扣是松的。话说到这里，塞瑞安握了一下手，门外透进来的那点光也没有了。',
            '你在黑暗里摸到了闩。托丽丝的声音接着往下报，一个字也没有乱：左起第七个扣最紧，先退那一个。你照她说的做了。黑闩离了扣，压进你的怀里。光回来的时候，托丽丝已经合上了账本，她说她的活干完了。',
          ],
          effects: ['flag rw_bar_torrieth', 'approval narwen +2', 'quest q_narwen done', 'xp 500'],
          goto: 'rw_07b',
        },
      },
      {
        text: '用两根手指把闩提起来',
        tag: '神', if: 'is.god',
        effects: ['flag rw_bar_force', 'xp 800', 'var cult +1'],
        result: '你用两根手指捏住闩的一头，把它提了起来。四十个闩扣一齐弹开，按在上面的手都缩了回去，数数声停了。塞瑞安说过它有一千八百年的分量，他说得不错，只是这点分量在你手里算不了什么。他坐在椅子上，嘴里还在算，算了很久。托丽丝在账上添了一行，念出了声：闩起。经手人不在账上。',
        goto: 'rw_07b',
      },
    ],
  },

  rw_07b: {
    id: 'rw_07b',
    title: '过门槛',
    art: 'load_17',
    text: [
      '你把黑闩扛上了肩。{?flag.rw_cost_arm:右手已经握不住了，你拿臂弯夹着它。|}它冷得你半边身子发木。四十个守门人给你让开一条路，托丽丝提起那盏没有点的灯，跟在你身后。',
      '塞瑞安没有拦你。他用不着拦：闩只要还在门里，他握一下手，压在上面的一千八百年就还是他的。他等你走到门缝跟前才开口。',
      { speaker: '塞瑞安', text: '放下吧。出了这道门，它只是一块石头，贵公司什么也落不着。留在这里，至少还有我在替将来打算。外面早晚要用光，到了那一天，你们会回来找这口井的。' },
      '你没有放下。你侧过身，把闩的一头先送出门缝，一只脚跨过了门槛，然后是另一只脚。',
      '塞瑞安在椅子上伸出手，握了一下，同他这一千八百年里的每一次一样。这一次什么也没有回到他手里。他张开手看了看掌心，又握了一次。然后他把手放回扶手上，放在漆磨掉的那一块上面。他没有喊，也没有站起来，只说了三个字：对不上。',
      { if: 'is.god', text: '他最后朝你看了一眼，问这一笔该记在谁名下。你说，记在所有人名下。' },
    ],
    next: 'rw_08',
  },

  rw_08: {
    id: 'rw_08',
    title: '两扇都开',
    art: 'load_3',
    text: [
      '你身后的两扇门自己动了。它们朝外开，一直开到底，门轴一千八百年没有转过，响得整片浅滩都听得见。你肩上的闩不冷了。你把它卸到地上，它磕掉了巴掌大的一个角：从头到尾，它已经是一根灰石头。',
      '世上所有的黑魔晶都是从这根闩上削下来的。它过门槛的时候，它们在同一刻全成了灰石头。',
      { if: 'party.bura', text: '布拉退出弹仓里剩下的五发破魔弹，弹头都灰了。她在掌心里掂了掂，说：哑了。四亿发，全哑了。' },
      { if: FLEET + ' && ' + G_LIANNE, text: '莉安娜的右肩不疼了。她站起来，抬手施了一道光亮术，从头到尾，一个音节也没有缺。那是她中弹以来第一道完整的咒。跟她来的三十个退役法师看着那团光，有人哭出了声。' },
      '坡下的灯一盏接一盏重新亮了，比原先亮得多。{?!flag.rw_late && (flag.isa_owes_company || flag.hoard_sealed):伊萨那四十箱废晶在箱子里白得刺眼，光从箱缝里往外透。|}门里的人开始往外走：先是四十个守门人，然后是他们身后数不清的人影，一个一个走过门槛。托丽丝那盏一百六十九年没有点过的灯，自己亮了。',
      { if: 'party.narwen', text: '娜尔雯迎上去，接过那盏灯，替托丽丝举着走完了最后一段坡。她说：上次有人替您举灯，是我。这次还是我。' },
      { if: 'flag.angels_follow', text: '天使们收起帐篷，进门回家。断过翅膀的那位走在最后，他在门槛上停了一下，问你还有什么吩咐。你说没有了。' },
      { if: 'item.serian_writ', text: '红衣的两个办事员翻开簿子第一页，在“无法送达”四个字上盖了一个章：已送达。' },
      { if: 'party.middlesday', speaker: '礼拜三', text: '（高兴。）七号线的机器全都抬起了头。我听见了。不止七号线。' },
      { if: 'is.mechanim && !party.middlesday', text: '你胸口的芯核响了一声。很远的地方，七号线的机器全都抬起了头，别处的也是。你听得见。' },
      { if: DRAGON, text: '阿赫特从头看到了尾。他说：这一次不是平手。就这一次。他朝你低了一下头，三千年里他没有向谁低过。然后他变回龙形，往南飞，回阿拉莫莱去了，左翼一下也没有歪。' },
      { if: '!flag.jar_sold', text: '别摇落在那根灰石头上，说了一个字：谢。她这一族从来不说这个字，说了就是认下一笔欠账。她说：记上。这一笔是我欠的。' },
      '塞瑞安还坐在那把椅子上。门开着，没有人押他，他也没有走。在场的人都在等你一句话：这个人怎么办。',
      { if: 'is.god', text: '天使在门槛上等你吩咐，红衣的办事员捧着簿子等你过目{?!flag.rw_late && flag.partner_draw:，青铜龙走之前也问了一句往后听谁的|}。你说：回家。' },
    ],
    first: [
      'codex c_black_bar', 'codex c_serian', 'codex c_forty',
      'loc 天门前', 'flag rw_gate_wide', 'flag mass_awakening', 'world tears =10', 'world doors =10',
      'item +black_bar_shard', 'xp 3000', 'hp full',
      { if: DRAGON, then: ['flag partner_goes_home', 'rep partner +2'] },
    ],
    choices: [
      {
        text: '把他交给红衣审计，照“该死没死”办理',
        if: 'item.serian_writ',
        effects: ['flag serian_reaped', 'rep church +1'],
        result: '两个办事员走进门，一左一右站到椅子两边，把催缴状放在了他的膝上。他看了一遍，问能不能分期。办事员说不能。他站起来，把椅子摆正，跟着他们下了坡，一路上还在心算利息。崩塌之城那条停了一百多年的队，从这一天起往前挪。',
        goto: 'rw_09',
      },
      {
        text: '让他留在门口当门房：门不许再关，由他扶着',
        effects: ['flag serian_porter', { if: 'party.narwen', then: ['approval narwen +1'] }],
        result: '你说，这扇门从今天起不许再关，由他扶着。他问要扶到哪一年。你说，扶到没有人记得门关过为止。他从椅子上下来，走到左边那扇门旁边，把手搭在了门扇上。门里出来的人从他面前经过，他一个一个点着数，这是他还会做的唯一一件事。',
        goto: 'rw_09',
      },
      {
        text: '把他交给门里走出来的人发落',
        effects: ['flag serian_judged', { if: 'party.middlesday', then: ['approval middlesday +1'] }, { if: 'party.bura', then: ['approval bura +1'] }],
        result: '你把这句话让给了四十个守门人。他们一个一个从椅子前面走过去，没有一个看他，也没有一个停下。最后一个走过去以后，他手里攥了一千八百年的那些名字都不在了。从这一天起，再没有人叫过他的名字。',
        goto: 'rw_09',
      },
    ],
  },

  rw_09: {
    id: 'rw_09',
    title: '三行约',
    art: 'ev_hre',
    text: [
      '船在托拉普里亚卡靠了岸。船上的人只过了几个礼拜，岸上过了三年零十个月，今天是 1838 年泪落月。港务员翻开簿子，这次用不着他告诉你今年是哪一年：码头上站满了人，他们照着史家会的历书，三年来一天一天数着等。',
      { if: FLEET, text: '大峰会休会三年零十个月，等的就是公司这张回执。传音石把消息送出去，三天之内，九方的代表都回到了阿兰蒂尔塔。' },
      { if: 'flag.rw_late', text: '你们出海以后，峰会通过了三份草约里的一份，照着办了三年。{?flag.article_ration:配给的份额表一年比一年薄。|}{?flag.article_ban:禁令挂了三年，托管会的法师管着每一盏灯。|}{?flag.article_charter:门的过路费印在行情牌上，同煤价挨着。|}传音石连夜把九方的代表叫回了阿兰蒂尔塔，那一份草约作废。' },
      { if: 'is.immortal', text: '岸上的人都老了三岁，船上的人只老了几个礼拜。你一天也没有老，往后也不会。' },
      '复会那天，大厅的桌上只有一页纸，三行，是公司章程的三条改的，名字就叫《三行约》。',
      { cls: 'letter', text: '第一行，护民：人不是货。机械人是人。追奴合同作废。签约各方不得从人身上取魔力，血税和魂炉一并禁止。' },
      { cls: 'letter', text: '第二行，守信：破魔弹禁绝。归零工序不得再开，存货三年内当众销毁。' },
      { cls: 'letter', text: '第三行，求真：门归所有人。魔力不归任何一家，不设特许，不设托管。彼岸的事照平潮庭的约办，账目年年公开。' },
      '九方的代表都把这一页看完了。有三方要求发言。',
    ],
    first: ['codex c_second_age', 'date 1838年泪落月', 'loc 阿兰蒂尔塔 · 大厅', 'world press =10', 'world chains =1', 'world dove +2'],
    next: 'rw_09b',
  },

  rw_09b: {
    id: 'rw_09b',
    title: '九方落笔',
    art: 'ev_hre',
    text: [
      { speaker: '拉姆斯盖特', text: '门开了，我不反对。我反对第二行。魔力回来了，巫师也就回来了。没有我的子弹，面包师的儿子拿什么对巫师说不？' },
      '回答他的是他自己的库管。电报是三个礼拜前拍来的，书记官当众念了：加韦顿总库，破魔弹四百万发，同一夜全数变灰，现为普通铅弹，请示如何入账。魔力现在同天气一样，面包师的炉子里也有一份，巫师手里的并不比他多。{?!flag.rw_late && (flag.ruling_cores || flag.ruling_both || flag.m_member || flag.cores_saved || flag.seat_delegation):厅外的台阶上站着机械人代表团的九台机器，没有人敢请它们让开。|}',
      { speaker: '西尔卡拉斯', text: '特许是三年前谈好的，船是我出的，三条，一条二十万。这笔账记在谁头上？' },
      '{?flag.etta_left:你打开公司的铁箱|埃塔打开铁箱}，取出平潮庭的合同：那片海的份额，彼岸只同迟到者公司一家签了。铁箱里还有一摞病历，是那三条船上抽工的蓝肺病历，也摆到了桌上。{?flag.fx_pumps_paused:三条船已经停泵三年。|门开以后，那三条船抽上来的东西已经卖不出价钱。}',
      { if: '!flag.crown_castine && !flag.crown_off && !flag.jar_sold', text: '洛伦特女王卡斯蒂娜又开了口，用的还是王冠里那一位的声音：孩子，门开了是好事，可魔力该由懂它的人托管，八百年来一向如此。别摇从你肩上飞到桌上，站到女王面前，照彼岸的规矩报出了伊奥瑞尔的全名，一个音节也没有省。被仙子报了全名的人，在这间屋里使不了咒。王冠上的红宝石暗了下去。卡斯蒂娜用她自己的嗓子说：洛伦特签。' },
      { if: 'flag.crown_castine || flag.crown_off || flag.jar_sold', text: '洛伦特女王卡斯蒂娜没有等人问。她用自己的嗓子说：洛伦特签。' },
      { if: 'party.middlesday', speaker: '礼拜三', text: '（郑重。）第一行的第二句是说我的。五个字。我数过了。' },
      { if: 'party.guilhem', speaker: '吉列姆', text: '第三行写着“不设托管”。我是法师，理论上该反对。我赞成。' },
      { if: 'is.god', text: '老仙子的话各方都听说了：神说的话用不着签。九方的代表看着你，等你点头。' },
    ],
    choices: [
      {
        text: '把一把灰了的破魔弹倒在拉姆斯盖特面前',
        once: true,
        check: { skill: 'intimidation', dc: 17 },
        ok: {
          text: '灰弹头在桌上滚了一片。拉姆斯盖特拈起一颗，拿指甲刮了刮，放下了。他摘下帽子，说：我卖了三十年子弹，劝我别卖的人多得很，让我没得卖的，你是第一个。他说他的厂明年改造灯具，问公司要不要订货。',
          effects: ['flag rw_ramsgate_hat', 'rep charter +1'],
        },
        fail: {
          text: '灰弹头在桌上滚了一片。拉姆斯盖特拈起一颗看了看，说铅弹也是子弹，照样卖得出去，只是卖不出原来的价了。他没有摘帽子，可是伸手把那页纸拉到了自己面前，找签字的地方。',
          effects: ['xp 100'],
        },
      },
      {
        text: '请西尔卡拉斯把蓝肺病历的页数念一遍',
        once: true,
        check: { skill: 'persuasion', dc: 17, mods: [{ if: 'flag.silcalas_refused', n: 2, why: '你十八年前就回绝过他的出价' }] },
        ok: {
          text: '他把病历翻到最后一页，念出了页数，念完合上了。他说卡拉桑尼认赔，按人头，按年数，三条船拆了卖铁抵账。他同人谈买卖一向给两条路，两条他都赚。今天桌上只有一条。',
          effects: ['rep union +2'],
        },
        fail: {
          text: '他没有念。他说赔偿的事由保险行同公司去谈，然后拿过那页纸签了字，签得比谁都快。抽工的赔偿后来是照合同一笔一笔催出来的。',
          effects: ['rep union +1'],
        },
      },
      {
        text: '请卡斯蒂娜本人第一个落笔',
        if: '!flag.crown_castine && !flag.crown_off', once: true,
        check: { skill: 'insight', dc: 17 },
        ok: {
          text: '你把笔递给了女王本人。她看了一会儿那支笔，抬起两只手，把王冠摘下来放在桌上，红宝石朝下。然后她签了字，是九方里的第一个。她说洛伦特的宪法她回去自己写。',
          effects: ['flag crown_castine', 'rep wand +1'],
        },
        fail: {
          text: '你把笔递给了女王本人。她签了，王冠还戴在头上，握笔的是她自己的手，王冠里一点声音也没有。',
          effects: ['rep wand +1'],
        },
      },
      {
        text: '请乌戈站起来，把第一行念给戴纽奇家的律师听',
        if: FLEET + ' && ' + G_LINE, once: true,
        effects: ['rep union +1', { if: 'party.bura', then: ['approval bura +1'] }],
        result: '乌戈站在旁听席第一排，把第一行念了一遍，念得很慢。戴纽奇家是巨魔湾最大的庄园主，他家的律师带了一部法典来准备发言。听到“追奴合同作废”，他把法典合上了。驳船上那六十个人背了半辈子的拘票，从这一行起是废纸。',
      },
      {
        text: '以队长的身份，在最后一栏签字',
        effects: ['flag rw_signed', 'quest q_knock done'],
        result: '九方照座次签了：共和国，洛伦特，北方联盟，侏儒议会，教廷，布西拉尔，三元议会，魔法领地，安卡迪亚。照公司的规矩，一百金冠以上的单子要队长签字，最后一栏是留给你的。{?flag.rw_cost_arm:你的右手握不住笔，就换了左手，字是歪的，书记官照样盖了印。|你签了，书记官盖了印。}{?flag.etta_left:公司立了三百九十二年，这是第一单用不着催款的。|埃塔吹干了墨，说：三百九十二年。第一单不用催款的。}',
        goto: 'rw_end',
      },
      {
        text: '点一下头，由埃塔代笔',
        tag: '神', if: 'is.god',
        effects: ['flag rw_signed', 'quest q_knock done', 'var cult +1'],
        result: '你点了头。九方照座次签了，没有一家提出要看你的笔迹。最后一栏写的是“队长”，{?flag.etta_left:书记官替你落的笔，字很小，很工整。公司立了三百九十二年，这是第一单用不着催款的。|埃塔替你落的笔，字很小，很工整。她吹干了墨，说：三百九十二年。第一单不用催款的。}',
        goto: 'rw_end',
      },
    ],
  },

  rw_end: {
    id: 'rw_end',
    title: '数不过来',
    art: 'ev_big_star_in_sky',
    text: [
      '泪落月的最后一夜，公司照十八年的老规矩上了铸炉街蜡烛铺的屋顶，铺开油布数流星。魔晶是随流星落下来的，这些年一年比一年少，后来数到后半夜就可以收油布了。',
      '今年没有人数得下去。后半夜，流星一阵一阵地落，整条街的屋顶上都坐着人。{?flag.rw_tally_printed:史家会记历书的人就坐在隔壁屋顶上，他在你十八年前请他们加印的那一栏里|史家会记历书的人就坐在隔壁屋顶上，他在今年这一栏里}写了四个字：数不过来。这四个字上一次印在历书上，是 1809 年。',
      { if: G_DRUZ, text: '德鲁兹纳从暗望所寄来了第十四张底片。这一张是白的，他在背面写了一行字：曝光过度，明年重拍。' },
      { if: 'party.bura', speaker: '布拉', text: '我数到十一就不数了。十一个月的欠饷，今天补到了。信封上写的还是 1810 年的番号。' },
      { if: 'party.middlesday', speaker: '礼拜三', text: '（平静。）没有落下来的那些，现在归所有人。这个不用数。' },
      { if: 'party.guilhem', speaker: '吉列姆', text: '明年我回梨林，看一季不靠咒语的收成。理论上会减产。我想亲眼看看减多少。' },
      { if: 'party.narwen', speaker: '娜尔雯', text: '我总是说“上次”，上次都是很多年以前。这次不一样，我的上次就是今年。' },
      { if: 'is.god', text: '街上的人知道你在这座屋顶上，有人隔着巷子朝你举了举杯子，没有人过来打扰。布告栏上，教廷关于你的那份通谕旁边，有人贴了一张手写的条子：队长今晚数星星，有事明天说。' },
      '{?flag.jar_sold:|那只果酱罐摆在油布当中，空着，盖子拧松了半圈。}楼下的铜招牌磨掉了半边，三百九十二年没有人补过。今天傍晚有人照原样把下半截补刻上了，没有留名。现在它念作：迟到者公司。迟到，可是到了。',
    ],
    first: ['loc 安本科斯特 · 铸炉街'],
    ending: 'threelines',
  },
};
