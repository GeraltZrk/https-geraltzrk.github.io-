// s1447 盟主：序章：命令秩序逃兵；第一幕前三场。骨架，正文待写。场景表见 SCENES_0.md，标记和入口见 ROUTES.md 第5、6节。

export const SCENES = {
  p_deserter_01: {
    id: 'p_deserter_01',
    title: '十六岁的镣',
    chapter: '序章 · 十六岁的镣',
    date: '1447年6月7日夜',
    loc: '命令秩序行营 · 铁匠棚',
    first: ['codex the_command', 'codex command_army'],
    text: ['（待写）'],
    choices: [
      { text: '一锤钉下去', result: ['（待写）'], goto: 'p_deserter_02' },
      {
        text: '假钉，锁舌不送进槽里',
        check: { skill: 'sleight', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag x_des01_fake'], goto: 'p_deserter_02' },
        fail: { text: ['（待写）'], effects: ['damage 1d4'], goto: 'p_deserter_02' },
      },
      { text: '把锤子扔回给他：你自己钉', effects: ['approval kazu +1'], result: ['（待写）'], goto: 'p_deserter_02' },
      { text: '对门口送镣的女队正说：他是你弟弟，你来钉', result: ['（待写）'], goto: 'p_deserter_02' },
    ],
  },

  p_deserter_02: {
    id: 'p_deserter_02',
    title: '明天吊谁',
    date: '1447年6月7日夜',
    loc: '命令秩序行营 · 帐篷',
    text: ['（待写）'],
    choices: [
      { text: '说实话：我今晚带那孩子走', effects: ['flag d_told'], result: ['（待写）'], goto: 'p_deserter_03' },
      { text: '什么也不说，躺下装睡', result: ['（待写）'], goto: 'p_deserter_03' },
      {
        text: '叫他们一起走',
        check: { skill: 'persuasion', dc: 13 },
        ok: { text: ['（待写）'], effects: ['flag d_told'], goto: 'p_deserter_03' },
        fail: { text: ['（待写）'], effects: ['flag d_told'], goto: 'p_deserter_03' },
      },
      { text: '写一张字据，按上手印：是我一个人干的', effects: ['flag x_des02_note'], result: ['（待写）'], goto: 'p_deserter_03' },
    ],
  },

  p_deserter_03: {
    id: 'p_deserter_03',
    title: '劫镣棚',
    date: '1447年6月8日拂晓',
    loc: '命令秩序行营 · 镣棚',
    first: ['companion +kazu', 'quest q_kazu start', 'codex korashi', 'codex kazu'],
    text: ['（待写）'],
    choices: [
      {
        text: '把刀柄递给他：跟我们一起走',
        effects: ['flag d_benan_quiet'],
        combat: {
          title: '劫镣棚',
          intro: ['（待写）'],
          enemies: [{ id: 'command_footman', n: 2 }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'p_deserter_04' },
          lose: { text: ['（待写）'], goto: 'p_deserter_04' },
        },
      },
      {
        text: '说：你吹吧，我不怪你',
        effects: ['flag d_benan_quiet'],
        combat: {
          title: '劫镣棚',
          intro: ['（待写）'],
          enemies: [{ id: 'command_footman', n: 2 }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'p_deserter_04' },
          lose: { text: ['（待写）'], goto: 'p_deserter_04' },
        },
      },
      {
        text: '一锤柄打昏他，往后他好交代',
        check: { skill: 'athletics', dc: 12 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '劫镣棚',
            intro: ['（待写）'],
            enemies: [{ id: 'command_footman', n: 2 }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'p_deserter_04' },
            lose: { text: ['（待写）'], goto: 'p_deserter_04' },
          },
        },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '劫镣棚',
            intro: ['（待写）'],
            enemies: [{ id: 'command_footman', n: 2 }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'p_deserter_04' },
            lose: { text: ['（待写）'], goto: 'p_deserter_04' },
          },
        },
      },
    ],
  },

  p_deserter_04: {
    id: 'p_deserter_04',
    title: '雾里四十个人',
    date: '1447年6月9日',
    loc: '锋爪部城下',
    text: [{ if: '!flag.x_des04_done', text: '（待写）' }, { if: 'flag.x_des04_done', text: '（待写）' }],
    choices: [
      {
        text: '背靠着他打',
        if: '!flag.x_des04_done',
        once: true,
        combat: {
          title: '雾里四十个人',
          intro: ['（待写）'],
          enemies: [{ id: 'command_scout', n: 3, hpMult: 0.7 }],
          fleeable: false,
          win: { text: ['（待写）'], effects: ['flag x_des04_done'], goto: 'p_deserter_04' },
          lose: { text: ['（待写）'], effects: ['flag x_des04_done'], goto: 'p_deserter_04' },
        },
      },
      {
        text: '报一个假番号混过去',
        if: '!flag.x_des04_done',
        once: true,
        check: { skill: 'deception', dc: 12 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '雾里四十个人',
            intro: ['（待写）'],
            enemies: [{ id: 'command_scout', n: 2, hpMult: 0.7 }],
            fleeable: false,
            win: { text: ['（待写）'], effects: ['flag x_des04_done'], goto: 'p_deserter_04' },
            lose: { text: ['（待写）'], effects: ['flag x_des04_done'], goto: 'p_deserter_04' },
          },
        },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '雾里四十个人',
            intro: ['（待写）'],
            enemies: [{ id: 'command_scout', n: 3, hpMult: 0.7 }],
            fleeable: false,
            win: { text: ['（待写）'], effects: ['flag x_des04_done'], goto: 'p_deserter_04' },
            lose: { text: ['（待写）'], effects: ['flag x_des04_done'], goto: 'p_deserter_04' },
          },
        },
      },
      { text: '扔下刀，举起手：我跟你们走，放了孩子', if: '!flag.x_des04_done', once: true, effects: ['flag x_des04_done'], result: ['（待写）'] },
      { text: '告诉他：对，是我杀的，跟这孩子没关系', if: 'flag.x_des04_done', effects: ['approval kazu +2'], result: ['（待写）'], goto: 'p_deserter_05' },
      { text: '让他走，什么也不说', if: 'flag.x_des04_done', result: ['（待写）'], goto: 'p_deserter_05' },
      { text: '举起刀，不能留活口', if: 'flag.x_des04_done', effects: ['approval kazu -1'], result: ['（待写）'], goto: 'p_deserter_05' },
    ],
  },

  p_deserter_05: {
    id: 'p_deserter_05',
    title: '第十个扣',
    date: '1447年6月10日',
    loc: '命令秩序行营外的山坡',
    text: ['（待写）'],
    choices: [
      { text: '站起来，举着手往山下走：我换', result: ['（待写）'], goto: 'p_deserter_06' },
      {
        text: '朝山下喊：雾里那四十个人是我杀的，再动我的人，我今晚回来杀你',
        check: { skill: 'intimidation', dc: 13 },
        ok: { text: ['（待写）'], goto: 'p_deserter_06' },
        fail: { text: ['（待写）'], effects: ['damage 1d6'], goto: 'p_deserter_06' },
      },
      { text: '按住卡祖，趴着看完，把九个名字从头念到尾', effects: ['approval kazu +1'], result: ['（待写）'], goto: 'p_deserter_06' },
    ],
  },

  p_deserter_06: {
    id: 'p_deserter_06',
    title: '军粮饼',
    date: '1447年6月10日夜',
    loc: '仙界的山路',
    text: [{ if: '!flag.x_des06_done', text: '（待写）' }, { if: 'flag.x_des06_done', text: '（待写）' }],
    choices: [
      { text: '脱下军衣，当着他们的面扔进火里', if: '!flag.x_des06_done', once: true, effects: ['rep commons +1', 'flag x_des06_done'], result: ['（待写）'] },
      {
        text: '指着俘虏：打他，别打孩子',
        if: '!flag.x_des06_done',
        once: true,
        effects: ['flag sold_prisoner', 'gold +15', 'flag x_des06_done'],
        result: ['（待写）'],
      },
      {
        text: '举起卡祖手上的半副镣给他们看',
        if: '!flag.x_des06_done',
        once: true,
        check: { skill: 'persuasion', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag x_des06_done'] },
        fail: { text: ['（待写）'], effects: ['damage 1d4', 'flag x_des06_done'] },
      },
      { text: '掰成三份', if: 'flag.x_des06_done', effects: ['flag shared_cake'], result: ['（待写）'], goto: 'p_deserter_07' },
      { text: '只掰两份，你和卡祖吃', if: 'flag.x_des06_done', result: ['（待写）'], goto: 'p_deserter_07' },
      { text: '拿一半饼换他的头巾，给卡祖垫手腕', if: 'flag.x_des06_done', effects: ['flag shared_cake'], result: ['（待写）'], goto: 'p_deserter_07' },
    ],
  },

  p_deserter_07: {
    id: 'p_deserter_07',
    title: '三万人行礼',
    date: '1447年6月11日拂晓',
    loc: '斧柯山下的山梁',
    first: ['level 2', 'rest long', 'quest q_home_deserter start', 'codex moguwon'],
    text: ['（待写）'],
    choices: [
      {
        text: '抡刀就砍，喊卡祖快跑',
        combat: {
          title: '三万人行礼',
          intro: ['（待写）'],
          enemies: [{ id: 'moguwon_stick' }],
          rounds: 3,
          roundsOutcome: 'lose',
          fleeable: false,
          win: { text: ['（待写）'], effects: ['item -command_tally'], goto: 'a1_01' },
          lose: { text: ['（待写）'], effects: ['item -command_tally'], goto: 'a1_01' },
        },
      },
      {
        text: '说：是我，一个人杀的',
        check: { skill: 'deception', dc: 12 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '三万人行礼',
            intro: ['（待写）'],
            enemies: [{ id: 'moguwon_stick' }],
            rounds: 3,
            roundsOutcome: 'lose',
            fleeable: false,
            win: { text: ['（待写）'], effects: ['item -command_tally'], goto: 'a1_01' },
            lose: { text: ['（待写）'], effects: ['item -command_tally'], goto: 'a1_01' },
          },
        },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '三万人行礼',
            intro: ['（待写）'],
            enemies: [{ id: 'moguwon_stick' }],
            rounds: 3,
            roundsOutcome: 'lose',
            fleeable: false,
            win: { text: ['（待写）'], effects: ['item -command_tally'], goto: 'a1_01' },
            lose: { text: ['（待写）'], effects: ['item -command_tally'], goto: 'a1_01' },
          },
        },
      },
      { text: '跪下报军号，请他只吊你一个', effects: ['item -command_tally'], result: ['（待写）'], goto: 'a1_01' },
      {
        text: '伸手一弹，柴火棍断成两截',
        if: 'is.god',
        tag: '神',
        effects: ['flag god_1', 'world folk +1', 'item -command_tally'],
        result: ['（待写）'],
        goto: 'a1_01',
      },
    ],
  },

  a1_01: {
    id: 'a1_01',
    title: '柴房',
    chapter: '第一幕 · 七天的盟主',
    date: '1447年6月11日夜',
    loc: '斧柯山 · 柴房',
    first: ['item +woodcutter_axe', 'codex chaimen', 'codex chi'],
    text: ['（待写）'],
    choices: [
      {
        text: '接过斧子，天亮以前劈完一千斧',
        check: { skill: 'athletics', dc: 13 },
        ok: { text: ['（待写）'], effects: ['flag axe_learned'], goto: 'a1_02' },
        fail: { text: ['（待写）'], goto: 'a1_02' },
      },
      {
        text: '先拆后窗，把后院七个小的送走',
        check: { skill: 'sleight', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag yard_saved'], goto: 'a1_02' },
        fail: { text: ['（待写）'], effects: ['flag yard_saved'], goto: 'a1_02' },
      },
      { text: '只学一斧，剩下的时间磨刃，问他领头的怎么打', effects: ['flag x_a101_sharp'], result: ['（待写）'], goto: 'a1_02' },
      { text: '一斧下去，满屋的柴全开了', if: 'is.god', tag: '神', result: ['（待写）'], goto: 'a1_02' },
    ],
  },

  a1_02: {
    id: 'a1_02',
    title: '火把',
    date: '1447年6月12日拂晓',
    loc: '斧柯山 · 柴门的院子',
    text: ['（待写）'],
    choices: [
      { text: '冲过去挡在师父前面', effects: ['damage 1d6'], result: ['（待写）'], goto: 'a1_03' },
      { text: '喊：留小的！', result: ['（待写）'], goto: 'a1_03' },
      {
        text: '扑上马去打朱掌门',
        check: { skill: 'athletics', dc: 14, adv: 'flag.x_a101_sharp' },
        ok: { text: ['（待写）'], effects: ['flag tried_zhu'], goto: 'a1_03' },
        fail: { text: ['（待写）'], effects: ['flag tried_zhu'], goto: 'a1_03' },
      },
      { text: '走上去，一把掰断她的枪', if: 'is.god', tag: '神', result: ['（待写）'], goto: 'a1_03' },
    ],
  },

  a1_03: {
    id: 'a1_03',
    title: '第一斧',
    date: '1447年6月13日',
    loc: '斧柯山下的石沟',
    first: ['companion +liuheng', 'quest q_liuheng start', 'codex liuheng', 'codex shanyutian'],
    text: ['（待写）'],
    choices: [
      {
        text: '杀回烧光的山门，抢柴门的匾',
        combat: {
          title: '第一斧',
          intro: ['（待写）'],
          enemies: [{ id: 'command_footman', n: 3 }],
          fleeable: false,
          win: { text: ['（待写）'], effects: ['flag chai_plaque'], goto: 'a1_04' },
          lose: { text: ['（待写）'], effects: ['flag chai_plaque'], goto: 'a1_04' },
        },
      },
      {
        text: '堵住沟口，让逃难的人先过',
        combat: {
          title: '第一斧',
          intro: ['（待写）'],
          enemies: [{ id: 'command_scout', n: 2 }, { id: 'worg' }],
          fleeable: false,
          win: { text: ['（待写）'], effects: ['rep commons +1'], goto: 'a1_04' },
          lose: { text: ['（待写）'], effects: ['rep commons +1'], goto: 'a1_04' },
        },
      },
      {
        text: '追旗官的亲兵，问是谁叫他们来的',
        combat: {
          title: '第一斧',
          intro: ['（待写）'],
          enemies: [{ id: 'command_footman', n: 2 }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_04' },
          lose: { text: ['（待写）'], goto: 'a1_04' },
        },
      },
    ],
  },
};
