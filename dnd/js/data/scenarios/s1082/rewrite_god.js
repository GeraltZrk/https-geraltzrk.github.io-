// s1082《日尽之城》rewrite_god.js：骨架。场景表见 ROUTES.md 第4.10节，旗标见第5节。
// 出口、旗标、检定、战斗已经按场景表搭好，正文是占位（待写）。写手要补的：正文、选项结果、检定失败的代价、战斗的特殊动作、出身专属内容、神格的段落。
export const SCENES = {
  gd_c_01: {
    id: 'gd_c_01',
    title: '走到天楼城下',
    chapter: '神的改写 · 日光所及',
    text: ['（待写）', { text: '（待写）', if: 'is.god' }],
    choices: [
      { text: '走过去', tag: '神', if: 'is.god', goto: 'gd_c_02' },
      {
        text: '神性已经褪去，回到第一幕的路上',
        if: '!is.god && flag.gd_from_a1',
        goto: 'a1_12',
        effects: ['unflag rt_c', 'unflag rt_w', 'unflag rt_h', 'unflag gd_from_a1'],
      },
      {
        text: '神性已经褪去，回到第二幕的路上',
        if: '!is.god && flag.gd_from_a2',
        goto: 'a2c_07',
        effects: ['unflag gd_from_a2'],
      },
      {
        text: '神性已经褪去，回到围城的前夜',
        if: '!is.god && flag.gd_from_a3',
        goto: 'a3c_08',
        effects: ['unflag gd_from_a3'],
      },
      {
        text: '神性已经褪去，回到终章的城下',
        if: '!is.god && flag.gd_from_f',
        goto: 'f_c_02',
        effects: ['unflag gd_from_f'],
      },
      { text: '神性已经褪去，回到围城的前夜', if: '!is.god', goto: 'a3c_08' },
    ],
  },
  gd_c_02: {
    id: 'gd_c_02',
    title: '自己打开的城门',
    text: ['（待写）'],
    choices: [{ text: '带军团进城', goto: 'gd_c_03', effects: ['flag gd_c_tianlou', 'world advance +3'] }],
  },
  gd_c_03: {
    id: 'gd_c_03',
    title: '泰博',
    text: ['（待写）'],
    choices: [
      {
        text: '收下他的刀',
        goto: 'gd_c_04',
        effects: ['flag gd_won', 'flag gd_c_won', 'world advance =10', 'item +s1082_lemang_blade'],
      },
    ],
  },
  gd_c_04: { id: 'gd_c_04', title: '日光所及', text: ['（待写）'], choices: [{ text: '说出自己要的', goto: 'gd_c_end' }] },
  gd_c_end: {
    id: 'gd_c_end',
    title: '日光所及',
    text: ['（待写）'],
    enter: ['flag fin_sunbound'],
    ending: 'sunbound',
  },
  gd_w_01: {
    id: 'gd_w_01',
    title: '走上城头',
    chapter: '神的改写 · 不破之城',
    text: ['（待写）', { text: '（待写）', if: 'is.god' }],
    choices: [
      { text: '等他们来', tag: '神', if: 'is.god', goto: 'gd_w_02' },
      {
        text: '神性已经褪去，回到第一幕的路上',
        if: '!is.god && flag.gd_from_a1',
        goto: 'a1_12',
        effects: ['unflag rt_c', 'unflag rt_w', 'unflag rt_h', 'unflag gd_from_a1'],
      },
      {
        text: '神性已经褪去，回到第二幕的路上',
        if: '!is.god && flag.gd_from_a2',
        goto: 'a2w_07',
        effects: ['unflag gd_from_a2'],
      },
      {
        text: '神性已经褪去，回到围城的前夜',
        if: '!is.god && flag.gd_from_a3',
        goto: 'a3w_08',
        effects: ['unflag gd_from_a3'],
      },
      {
        text: '神性已经褪去，回到终章的城下',
        if: '!is.god && flag.gd_from_f',
        goto: 'f_w_02',
        effects: ['unflag gd_from_f'],
      },
      { text: '神性已经褪去，回到围城的前夜', if: '!is.god', goto: 'a3w_08' },
    ],
  },
  gd_w_02: {
    id: 'gd_w_02',
    title: '一个人的城墙',
    text: ['（待写）'],
    choices: [{ text: '等贾赫', goto: 'gd_w_03', effects: ['flag gd_w_wall', 'world advance -3'] }],
  },
  gd_w_03: {
    id: 'gd_w_03',
    title: '贾赫的旗',
    text: ['（待写）'],
    choices: [
      {
        text: '送他出城门十里',
        goto: 'gd_w_04',
        effects: ['flag gd_won', 'flag gd_w_won', 'world advance =0'],
      },
    ],
  },
  gd_w_04: {
    id: 'gd_w_04',
    title: '守城的人说的和约',
    text: ['（待写）'],
    choices: [{ text: '在约上按印', goto: 'gd_w_end' }],
  },
  gd_w_end: {
    id: 'gd_w_end',
    title: '不破之城',
    text: ['（待写）'],
    enter: ['flag fin_unbroken'],
    ending: 'unbroken',
  },
  gd_h_01: {
    id: 'gd_h_01',
    title: '走到渡口',
    chapter: '神的改写 · 无兵之渡',
    text: ['（待写）', { text: '（待写）', if: 'is.god' }],
    choices: [
      { text: '上岸', tag: '神', if: 'is.god', goto: 'gd_h_02' },
      {
        text: '神性已经褪去，回到第一幕的路上',
        if: '!is.god && flag.gd_from_a1',
        goto: 'a1_12',
        effects: ['unflag rt_c', 'unflag rt_w', 'unflag rt_h', 'unflag gd_from_a1'],
      },
      {
        text: '神性已经褪去，回到第二幕的路上',
        if: '!is.god && flag.gd_from_a2',
        goto: 'a2h_08',
        effects: ['unflag gd_from_a2'],
      },
      {
        text: '神性已经褪去，回到围城的前夜',
        if: '!is.god && flag.gd_from_a3',
        goto: 'a3h_08',
        effects: ['unflag gd_from_a3'],
      },
      {
        text: '神性已经褪去，回到终章的城下',
        if: '!is.god && flag.gd_from_f',
        goto: 'f_h_02',
        effects: ['unflag gd_from_f'],
      },
      { text: '神性已经褪去，回到围城的前夜', if: '!is.god', goto: 'a3h_08' },
    ],
  },
  gd_h_02: {
    id: 'gd_h_02',
    title: '铁链与船',
    text: ['（待写）'],
    choices: [{ text: '等第一个来试的人', goto: 'gd_h_03', effects: ['flag gd_h_chain', 'var h_saved +10'] }],
  },
  gd_h_03: {
    id: 'gd_h_03',
    title: '带刀的人上不了岸',
    text: ['（待写）'],
    choices: [{ text: '和他说话', goto: 'gd_h_04', effects: ['flag gd_won', 'flag gd_h_won', 'world folk +4'] }],
  },
  gd_h_04: { id: 'gd_h_04', title: '所有的路', text: ['（待写）'], choices: [{ text: '回到雾洲', goto: 'gd_h_end' }] },
  gd_h_end: {
    id: 'gd_h_end',
    title: '无兵之渡',
    text: ['（待写）'],
    enter: ['flag fin_open_road'],
    ending: 'open_road',
  },
};
