// s1444《送神》承嗣的凡人改写《二十氏族之父》和神的改写《断链》。
// 骨架：正文都是“（待写）”，写手只改文字。选项、旗标、出口按 ROUTES.md 和 SCENES_*.md，改动见 ROUTES.md 末尾的“骨架说明”。
export const SCENES = {
  rw_h_01: {
    id: 'rw_h_01', title: '别在圈里打', chapter: '改写 · 承嗣', art: 'ev_orc_with_axe', loc: '卡斯托纳斯白墙外 · 火圈', date: '1445年卡斯坦月1日',
    first: ['level 9', 'rest long', 'world days =0'],
    text: ['（待写）'],
    choices: [
      { text: '把他的斧子拔出来，扔还给他', result: ['（待写）'], goto: 'rw_h_02' },
      { text: '露出断肩：我一只手都敢去，你两只手不敢？', result: ['（待写）'], goto: 'rw_h_02' },
      { text: '叫大酋长骂他两句', result: ['（待写）'], goto: 'rw_h_02' },
      { text: '对老死语者说：圈子我画，从这里一直画到城那头，谁先到头谁赢', effects: ['rep clans +1'], result: ['（待写）'], goto: 'rw_h_02' },
    ],
  },
  rw_h_02: {
    id: 'rw_h_02', title: '白墙', art: 'ev_wex_precipice', loc: '卡斯托纳斯 · 白墙下', date: '1445年卡斯坦月1日',
    first: ['var h_step =0'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '第一个爬梯子', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '白墙', intro: '（待写）', enemies: [{ id: 'carleon_guard', n: 3 }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 3', text: ['（待写）'] }], fleeable: false, rounds: 3, roundsOutcome: 'lose',
          win: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'rw_h_02' },
          lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'rw_h_02' },
        },
      },
      {
        text: '护着伤兵往回退', if: 'var.h_step == 0', effects: ['rep clans +1', 'var h_step +1'], result: ['（待写）'],
        combat: {
          title: '白墙', intro: '（待写）', enemies: [{ id: 'carleon_guard', n: 3 }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 3', text: ['（待写）'] }], fleeable: false, rounds: 3, roundsOutcome: 'lose',
          win: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'rw_h_02' },
          lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'rw_h_02' },
        },
      },
      {
        text: '朝城头喊：下来跟我单挑！', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '白墙', intro: '（待写）', enemies: [{ id: 'carleon_guard', n: 3 }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 3', text: ['（待写）'] }], fleeable: false, rounds: 3, roundsOutcome: 'lose',
          win: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'rw_h_02' },
          lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'rw_h_02' },
        },
      },
      {
        text: '叫莫古妮娅还人情', if: 'var.h_step == 0 && flag.h_x_maug_free', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '白墙', intro: '（待写）', enemies: [{ id: 'carleon_guard', n: 3 }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 3', text: ['（待写）'] }], fleeable: false, rounds: 3, roundsOutcome: 'lose',
          win: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'rw_h_02' },
          lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'rw_h_02' },
        },
      },
      // 第二步
      { text: '抱住那只手，整个人吊在上面', if: 'var.h_step == 1', result: ['（待写）'], goto: 'rw_h_03' },
      { text: '对古尔赞喊：那是吉布他们死以前笑的样子，你看看后面！', if: 'var.h_step == 1 && visited.a2h_04', result: ['（待写）'], goto: 'rw_h_03' },
      { text: '对古尔赞喊：你看看他们的脸！', if: 'var.h_step == 1 && !visited.a2h_04', result: ['（待写）'], goto: 'rw_h_03' },
      { text: '跑到鼓边敲退兵的号', if: 'var.h_step == 1', result: ['（待写）'], goto: 'rw_h_03' },
    ],
  },
  rw_h_03: {
    id: 'rw_h_03', title: '背他上墙', art: 'ev_castellos_is_dead', loc: '卡斯托纳斯 · 白墙上', date: '1445年卡斯坦月1日',
    first: ['var h_step =0'],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '走排水沟的石缝，你在前面', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'rw_h_03' },
      { text: '让古尔赞踩着你的肩膀，再拉你上去', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'rw_h_03' },
      {
        text: '叫妮克西把三百口锅系成一串当梯子', if: 'var.h_step == 0 && flag.h_deed_paid && !flag.nixee_cold', effects: ['var h_step +1'],
        result: ['（待写）'], goto: 'rw_h_03',
      },
      {
        text: '加二十个金冠，叫妮克西把三百口锅系成一串当梯子', if: 'var.h_step == 0 && flag.nixee_cold', effects: ['gold -20', 'var h_step +1'], result: ['（待写）'],
        goto: 'rw_h_03',
      },
      // 第二步
      {
        text: '把他放在垛口上，守在他前面', if: 'var.h_step == 1', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '背他上墙', intro: '（待写）', enemies: [{ id: 'wall_guard', n: 4 }],
          beats: [{ when: 'round 1', text: ['（待写）'] }, { when: 'round 2', text: ['（待写）'] }, { when: 'round 3', text: ['（待写）'] }],
          fleeable: false, rounds: 3, roundsOutcome: 'win', win: { text: ['（待写）'], goto: 'rw_h_03' },
          lose: { text: ['（待写）'], goto: 'rw_h_03' },
        },
      },
      // 第三步
      {
        text: '接过斧子，替他砍', if: 'var.h_step == 2',
        effects: [
          'flag rw_won',
          'flag rw_h_won',
          'world word +3',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
        ],
        result: ['（待写）'], goto: 'rw_h_04',
      },
      {
        text: '摇头，把斧子推回去：你自己来', if: 'var.h_step == 2',
        effects: [
          'flag rw_won',
          'flag rw_h_won',
          'world word +3',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
        ],
        result: ['（待写）'], goto: 'rw_h_04',
      },
      {
        text: '对那只手说：下来', if: 'var.h_step == 2',
        effects: [
          'flag rw_won',
          'flag rw_h_won',
          'world word +3',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
        ],
        result: ['（待写）'], goto: 'rw_h_04',
      },
    ],
  },
  rw_h_04: {
    id: 'rw_h_04', title: '钥匙', art: 'ev_far_and_wide', loc: '卡斯托纳斯 · 护城河边', date: '1445年卡斯坦月1日',
    first: [{ if: '!flag.horn_told', then: ['flag horn_told'] }, 'rest short', 'var h_step =0'],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '迎着箭一头扎进去', if: 'var.h_step == 0', effects: ['damage 2d6', 'var h_step +1'], result: ['（待写）'], goto: 'rw_h_04' },
      { text: '抱着大酋长跳下去，死人沉得快', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'rw_h_04' },
      { text: '叫妮克西的五个地精连成一串，你打头', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'rw_h_04' },
      // 第二步
      { text: '攥死钥匙，不抓绳子', if: 'var.h_step == 1', effects: ['var h_step +1'], result: ['（待写）'], goto: 'rw_h_04' },
      { text: '拿牙咬住钥匙，去抓绳子', if: 'var.h_step == 1', effects: ['var h_step +1'], result: ['（待写）'], goto: 'rw_h_04' },
      { text: '把钥匙塞进空袖子，打个死结，再抓绳子', if: 'var.h_step == 1', effects: ['var h_step +1'], result: ['（待写）'], goto: 'rw_h_04' },
      // 第三步
      { text: '扶他起来：门你守得好，往后接着守', if: 'var.h_step == 2', effects: ['flag carleon_yield', 'rep clans -1'], result: ['（待写）'], goto: 'rw_h_05' },
      { text: '把斧子接过来，自己砍', if: 'var.h_step == 2', effects: ['flag carleon_dead', 'rep clans +1'], result: ['（待写）'], goto: 'rw_h_05' },
      {
        text: '对他说：你今天一次也没有拔剑。拔一次', if: 'var.h_step == 2 && !flag.h_x_drew', effects: ['flag h_x_drew'], result: ['（待写）'],
        combat: {
          title: '拔一次剑', intro: '（待写）', enemies: [{ id: 'carleon', hpMult: 0.55 }, { id: 'carleon_guard', hpMult: 0.6 }],
          beats: [{ when: 'round 1', text: ['（待写）'] }, { when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false, win: { text: ['（待写）'], goto: 'rw_h_04' },
          lose: { effects: ['flag carleon_yield', 'var h_step +1'], text: ['（待写）'], goto: 'rw_h_04' },
        },
      },
      // 第四步
      { text: '推着大酋长往城门走', if: 'var.h_step == 3', result: ['（待写）'], goto: 'rw_h_05' },
    ],
  },
  rw_h_05: {
    id: 'rw_h_05', title: '正门', art: 'ev_diverse_court', loc: '卡斯托纳斯 · 上城区正门', date: '1445年卡斯坦月1日',
    first: ['level 10', 'var h_step =0'],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '开大点，后面还有六万人', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'rw_h_05' },
      { text: '叫那个守门的公子哥：你从那个洞里出来迎', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'rw_h_05' },
      { text: '让马布格先进', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'rw_h_05' },
      // 第二步
      { text: '对他说：他们不归我，他们住我家', if: 'var.h_step == 1', effects: ['var h_step +1'], result: ['（待写）'], goto: 'rw_h_05' },
      { text: '问他：你送给我？那你先说，进门的第一个人叫什么', if: 'var.h_step == 1', effects: ['var h_step +1'], result: ['（待写）'], goto: 'rw_h_05' },
      { text: '把三摞信塞进他怀里：念你自己写的', if: 'var.h_step == 1 && flag.h_letters', effects: ['var h_step +1'], result: ['（待写）'], goto: 'rw_h_05' },
      // 第三步
      { text: '叫奥特拉克把那罐汤喝干', if: 'var.h_step == 2', effects: ['flag ottrac_dead', 'var h_step +1'], result: ['（待写）'], goto: 'rw_h_05' },
      { text: '叫奥特拉克去给他送过人的那些家干活', if: 'var.h_step == 2', effects: ['flag ottrac_jailed', 'var h_step +1'], result: ['（待写）'], goto: 'rw_h_05' },
      // 第四步
      {
        text: '朝洛朗点头：腿还了，你走吧', if: 'var.h_step == 3',
        effects: [
          'flag laurens_walks',
          'var h_step +1',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
        ],
        result: ['（待写）'], goto: 'rw_h_05',
      },
      {
        text: '朝洛朗点头：他求你动手，你动手', if: 'var.h_step == 3',
        effects: [
          'flag laurens_dead',
          'var h_step +1',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
        ],
        result: ['（待写）'], goto: 'rw_h_05',
      },
      // 第五步
      {
        text: '把手还给大酋长，看着他自己走进火里', if: 'var.h_step == 4',
        effects: ['flag korgus_burned', 'unflag korgus_here', 'quest q_korgus done', 'item +corin_sword', 'flag gurzan_marshal'],
        result: ['（待写）'], goto: 'rw_h_end',
      },
    ],
  },
  rw_h_end: {
    id: 'rw_h_end', title: '二十氏族之父', chapter: '结局', art: 'ev_orc_with_axe', loc: '卡斯托纳斯', date: '1445年卡斯坦月',
    enter: ['flag fin_rw_h', 'quest q_h done'],
    ending: 'father_of_clans',
    text: ['（待写）'],
  },
  gd_h_01: {
    id: 'gd_h_01', title: '神走进火圈', chapter: '神的改写 · 承嗣', art: 'ev_big_star_in_sky', loc: '兽人营地 · 火圈',
    first: ['companion +ushka'],
    text: ['（待写）'],
    choices: [
      { text: '都起来，地上凉', if: 'is.god', result: ['（待写）'], goto: 'gd_h_02' },
      { text: '先治伤', if: 'is.god', result: ['（待写）'], goto: 'gd_h_02' },
      { text: '问古尔赞：你疼不疼', if: 'is.god', result: ['（待写）'], goto: 'gd_h_02' },
      { text: '让老死语者拿骨头杖敲你试试', if: 'is.god', result: ['（待写）'], goto: 'gd_h_02' },
      {
        text: '回到一万人中间', if: '!is.god && flag.gd_from_a1', effects: ['unflag rt_h', 'unflag rt_t', 'unflag rt_c', 'unflag gd_from_a1'],
        goto: 'a1_18',
      },
      { text: '接着走原来的路', if: '!is.god && flag.gd_from_a2', goto: 'a2h_06' },
      { text: '回去打你的仗', if: '!is.god && flag.gd_from_f', goto: 'f_h_02' },
      { text: '回到决战前夜', if: '!is.god', goto: 'a3h_09' },
    ],
  },
  gd_h_02: {
    id: 'gd_h_02', title: '没人敢去的那一层', art: 'ev_dwarven_dungeon_ongoing', loc: '灰岩山底 · 胡尔-乔卡德第四层',
    first: ['var h_step =0', 'quest q_proof done', 'quest q_corin done'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '叫他们放下刀', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '没人敢去的那一层', intro: '（待写）', enemies: [{ id: 'black_orc_raider', n: 3 }],
          beats: [{ when: 'round 1', end: 'win', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'gd_h_02' },
          lose: { text: ['（待写）'], goto: 'gd_h_02' },
        },
      },
      {
        text: '先问：你们守的是谁', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '没人敢去的那一层', intro: '（待写）', enemies: [{ id: 'black_orc_raider', n: 3 }],
          beats: [{ when: 'round 1', end: 'win', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'gd_h_02' },
          lose: { text: ['（待写）'], goto: 'gd_h_02' },
        },
      },
      {
        text: '站着让他们砍，砍够了再说话', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '没人敢去的那一层', intro: '（待写）', enemies: [{ id: 'black_orc_raider', n: 3 }],
          beats: [{ when: 'round 1', end: 'win', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'gd_h_02' },
          lose: { text: ['（待写）'], goto: 'gd_h_02' },
        },
      },
      // 第二步
      { text: '告诉他们：换班了，上去晒太阳', if: 'var.h_step == 1', effects: ['flag gd_x_black'], result: ['（待写）'], goto: 'gd_h_03' },
      { text: '问他们叫什么，一个一个', if: 'var.h_step == 1', effects: ['flag gd_x_black'], result: ['（待写）'], goto: 'gd_h_03' },
      { text: '叫乌什卡和古尔赞上前认亲', if: 'var.h_step == 1', effects: ['flag gd_x_black'], result: ['（待写）'], goto: 'gd_h_03' },
    ],
  },
  gd_h_03: {
    id: 'gd_h_03', title: '造你们的人', art: 'ev_dwarven_rail', loc: '灰岩山底 · 崖边',
    first: ['var h_step =0', 'codex ducaniel'],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '朝他敬个礼：报告将军，打赢了', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'gd_h_03' },
      { text: '比他还大声：立正！', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'gd_h_03' },
      {
        text: '说实话：仗早就打完了，没有人记得你。你的兵队伍后面跟着三百个孩子，正往崖下走', if: 'var.h_step == 0', effects: ['flag h_x_sorry', 'var h_step +1'],
        result: ['（待写）'], goto: 'gd_h_03',
      },
      { text: '把古尔赞推到他眼前：看看他的脸，你给他取过名字吗？', if: 'var.h_step == 0', effects: ['flag h_x_sorry', 'var h_step +1'], result: ['（待写）'], goto: 'gd_h_03' },
      // 第二步
      { text: '让古尔赞砍', if: 'var.h_step == 1', result: ['（待写）'], goto: 'gd_h_04' },
      { text: '把钉子拔出来：你自己走过去指给我看', if: 'var.h_step == 1', result: ['（待写）'], goto: 'gd_h_04' },
      { text: '把钉子往里推一寸：说', if: 'var.h_step == 1', result: ['（待写）'], goto: 'gd_h_04' },
    ],
  },
  gd_h_04: {
    id: 'gd_h_04', title: '扯断它', art: 'ev_god_fragment', loc: '灰岩山底 · 崖边',
    first: ['var h_step =0'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '攥住链子这一头，把六万把刀一起捏弯', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '扯断它', intro: '（待写）', enemies: [{ id: 'crow_king' }],
          beats: [{ when: 'round 1', text: ['（待写）'] }, { when: 'foe 50%', text: ['（待写）'] }], fleeable: false, noAwe: true,
          win: { text: ['（待写）'], goto: 'gd_h_04' }, lose: { text: ['（待写）'], goto: 'gd_h_04' },
        },
      },
      {
        text: '把链子变成一条河', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '扯断它', intro: '（待写）', enemies: [{ id: 'crow_king' }],
          beats: [{ when: 'round 1', text: ['（待写）'] }, { when: 'foe 50%', text: ['（待写）'] }], fleeable: false, noAwe: true,
          win: { text: ['（待写）'], goto: 'gd_h_04' }, lose: { text: ['（待写）'], goto: 'gd_h_04' },
        },
      },
      {
        text: '一脚踹翻他的椅子：站着说话', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '扯断它', intro: '（待写）', enemies: [{ id: 'crow_king' }],
          beats: [{ when: 'round 1', text: ['（待写）'] }, { when: 'foe 50%', text: ['（待写）'] }], fleeable: false, noAwe: true,
          win: { text: ['（待写）'], goto: 'gd_h_04' }, lose: { text: ['（待写）'], goto: 'gd_h_04' },
        },
      },
      {
        text: '把他学来的嗓子收走：你父亲的，拿来', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '扯断它', intro: '（待写）', enemies: [{ id: 'crow_king' }],
          beats: [{ when: 'round 1', text: ['（待写）'] }, { when: 'foe 50%', text: ['（待写）'] }], fleeable: false, noAwe: true,
          win: { text: ['（待写）'], goto: 'gd_h_04' }, lose: { text: ['（待写）'], goto: 'gd_h_04' },
        },
      },
      // 第二步
      { text: '扯断', if: 'var.h_step == 1', effects: ['flag gd_won', 'flag gd_h_won'], result: ['（待写）'], goto: 'gd_h_05' },
      { text: '先让古尔赞和乌什卡一人攥一头，三个人一起扯', if: 'var.h_step == 1', effects: ['flag gd_won', 'flag gd_h_won'], result: ['（待写）'], goto: 'gd_h_05' },
      { text: '轻轻拽一下试试', if: 'var.h_step == 1', effects: ['flag gd_won', 'flag gd_h_won'], result: ['（待写）'], goto: 'gd_h_05' },
    ],
  },
  gd_h_05: {
    id: 'gd_h_05', title: '两份祷告', art: 'ev_piety', loc: '兽人营地',
    first: [
      { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
      { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
      { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
      { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
      { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
    ],
    text: ['（待写）'],
    choices: [
      { text: '让他睡，自己去跟三千家说为什么', effects: ['flag gd_x_sleep'], result: ['（待写）'], goto: 'gd_h_end' },
      { text: '让他醒着，替三千家干一百年的活，古尔赞陪着', effects: ['flag gd_x_work'], result: ['（待写）'], goto: 'gd_h_end' },
      { text: '把刀给她们，让她们自己定', effects: ['flag gd_x_knife'], result: ['（待写）'], goto: 'gd_h_end' },
      { text: '让他活过来，一家一家去磕头', effects: ['flag gd_x_kneel'], result: ['（待写）'], goto: 'gd_h_end' },
    ],
  },
  gd_h_end: {
    id: 'gd_h_end', title: '断链', chapter: '结局', art: 'ev_big_star_in_sky', loc: '兽人营地', date: '1445年春',
    enter: ['flag fin_gd_h', 'quest q_h done', 'quest q_korgus done'],
    ending: 'chainbreaker',
    text: ['（待写）'],
  },
};
