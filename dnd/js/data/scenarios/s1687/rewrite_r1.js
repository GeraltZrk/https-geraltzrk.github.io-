// s1687《八席》/ rewrite_r1.js：骨架。每一场照 SCENES_1.md 的同名条目写满正文，去向和标记照这里。
export const SCENES = {

rw_k_01: {
  id: 'rw_k_01',
  title: '从椅子上下来',
  chapter: '改写 · 从椅子上下来',
  text: ['（待写）'],
  first: ['flag rw_k', 'flag line_full'],
  choices: [
    { text: '让他走：明天广场上见', goto: 'rw_k_02' },
    { text: '扣下王冠，叫总管当场重排座次', goto: 'rw_k_02' },
    { text: '憋一口气，叫他在门口跪一下再走', goto: 'rw_k_02' },
    { text: '张开瞬盾堵住大门：谁也不许走', goto: 'rw_k_02' },
  ],
},

rw_k_02: {
  id: 'rw_k_02',
  title: '两声跟我来',
  art: 'ev_corinite_war',
  text: ['（待写）'],
  choices: [
    { text: '把水线全松开：现在爱跟谁跟谁', goto: 'rw_k_03', effects: ['hp -12', 'flag rw_cut_all'] },
    { text: '把手伸给卡米尔：别打了，留下来帮我', goto: 'rw_k_03' },
    { text: '请托比的母亲上来敲鼓', goto: 'rw_k_03' },
    { text: '喊跟我来，用水线压他们全过来', goto: 'rw_k_03', effects: ['flag rw_forced', { if: 'party.edith', then: ['approval edith -3'] }] },
  ],
},

// 待写战斗：erelorna×1
rw_k_03: {
  id: 'rw_k_03',
  title: '两个你',
  text: ['（待写）'],
  choices: [
    { text: '抢过那盆洗衣水，朝自己和她兜头泼下去', if: '!flag.rw_k_03_s2', once: true, effects: ['flag rw_k_03_s2'], result: ['（待写）'] },
    { text: '问她：我上门认账那天，第一家骂了我什么？', if: '!flag.rw_k_03_s2', once: true, effects: ['flag rw_k_03_s2'], result: ['（待写）'] },
    { text: '扔了刀：分不清就两个一起打死', if: '!flag.rw_k_03_s2', once: true, effects: ['flag rw_k_03_s2'], result: ['（待写）'] },
    { text: '站着别动，让雨绕开你', tag: '神', if: '!flag.rw_k_03_s2 && is.god', once: true, effects: ['flag rw_k_03_s2'], result: ['（待写）'] },
    { text: '给她披上外套：后天下雨，你去拉他的手', if: 'flag.rw_k_03_s2 && (flag.love_ere || flag.ere_drank)', goto: 'rw_k_04', effects: ['flag ere_yours'] },
    {
      text: '问她：他知道你来吗？',
      if: 'flag.rw_k_03_s2',
      check: { skill: 'insight', dc: 16 },
      ok: { text: '（待写）', effects: ['flag ere_yours'], goto: 'rw_k_04' },
      fail: { text: '（待写）', effects: ['hp -5', 'flag ere_his'], goto: 'rw_k_04' },
    },
    { text: '动手拿下她', if: 'flag.rw_k_03_s2', goto: 'rw_k_04', effects: ['flag ere_lost'] },
    { text: '放她走：告诉他，炮算我借给他的', if: 'flag.rw_k_03_s2', goto: 'rw_k_04', effects: ['flag ere_his'] },
  ],
},

// 待写战斗：camir×1，ludan×1，ungulan_aux×1
rw_k_04: {
  id: 'rw_k_04',
  title: '这次没有水线',
  text: ['（待写）'],
  choices: [
    { text: '喊：跟我来！这次没有水线，爱来不来！', if: '!flag.rw_k_04_s2', once: true, effects: ['flag rw_cut_all', 'flag rw_k_04_s2'], result: ['（待写）'] },
    { text: '一个字都不喊，一个人往缺口深处走', if: '!flag.rw_k_04_s2', once: true, effects: ['flag rw_k_04_s2'], result: ['（待写）'] },
    { text: '张开瞬盾，替跑不动的伤兵挡住那一轮炮', if: '!flag.rw_k_04_s2', once: true, effects: ['hp -8', 'flag rw_k_04_s2'], result: ['（待写）'] },
    {
      text: '照卡米尔说的，用水线拽',
      if: '!flag.rw_k_04_s2 && !flag.rw_cut_all',
      once: true,
      effects: ['flag rw_forced', 'world consent -2', 'flag rw_k_04_s2'],
      result: ['（待写）'],
    },
    { text: '拉住卡米尔的手：往后你给我当元帅', if: 'flag.rw_k_04_s2', goto: 'rw_k_05', effects: ['flag camir_marshal'] },
    { text: '扯掉他的肩章：回第九团当个兵', if: 'flag.rw_k_04_s2', goto: 'rw_k_05', effects: ['flag camir_soldier'] },
    { text: '等他喘匀了，给他披上披风：井底冷', if: 'flag.rw_k_04_s2', goto: 'rw_k_05', effects: ['flag camir_well'] },
    { text: '拔刀：你说过，想杀你就用这个', if: 'flag.rw_k_04_s2', goto: 'rw_k_05', effects: ['flag camir_dead'] },
  ],
},

rw_k_05: {
  id: 'rw_k_05',
  title: '朝见',
  text: ['（待写）'],
  first: ['quest q_debt done'],
  choices: [
    { text: '穿上奥琪嬷嬷缝的新鞋，叫她管济院', if: '!flag.rw_k_05_s2 && origin == \'wand\'', once: true, effects: ['flag rw_k_05_s2'], result: ['（待写）'] },
    { text: '把十二枚金冠数给她：我把自己赎回来了', if: '!flag.rw_k_05_s2 && origin == \'wand\'', once: true, effects: ['flag rw_k_05_s2'], result: ['（待写）'] },
    { text: '叫亨里克去把卖掉的人全领回来', if: '!flag.rw_k_05_s2 && origin == \'musket\'', once: true, effects: ['flag rw_k_05_s2'], result: ['（待写）'] },
    { text: '请阿尔坦喝那夜没喝完的酒，叫亨里克倒酒', if: '!flag.rw_k_05_s2 && origin == \'musket\'', once: true, effects: ['flag rw_k_05_s2'], result: ['（待写）'] },
    { text: '扶舅舅起来，叫他去舞厅替三十一个人点灯', if: '!flag.rw_k_05_s2 && origin == \'court\'', once: true, effects: ['flag rw_k_05_s2'], result: ['（待写）'] },
    { text: '念舅舅说过的话：我以为你已经淹惯了', if: '!flag.rw_k_05_s2 && origin == \'court\'', once: true, effects: ['flag rw_k_05_s2'], result: ['（待写）'] },
    { text: '当众定法：下雨天，国王先站到街上拉手咳水', if: 'flag.rw_k_05_s2', goto: 'rw_k_06', effects: ['flag rw_law1'] },
    { text: '把菲按到王座上：你坐，我站着答，你说怎么改', if: 'flag.rw_k_05_s2', goto: 'rw_k_06', effects: ['flag rw_law1'] },
    { text: '把刀还给菲：每年今天来问我，答不上就扎', if: 'flag.rw_k_05_s2', goto: 'rw_k_06', effects: ['flag rw_fay_knife', 'flag rw_law1'] },
  ],
},

// 待写战斗：adean_marshal×1，knight×2
rw_k_06: {
  id: 'rw_k_06',
  title: '鸽座',
  art: 'ev_adeanic_war',
  text: ['（待写）'],
  choices: [
    { text: '扔下剑跳进河里，拉住那个小法师的手', if: '!flag.rw_k_06_s2', once: true, effects: ['flag rw_k_06_s2'], result: ['（待写）'] },
    { text: '冲对岸喊：拉住旁边人的手，一人咳一声！', if: '!flag.rw_k_06_s2', once: true, effects: ['flag rw_k_06_s2'], result: ['（待写）'] },
    { text: '抬手张开瞬盾，迎着炮走过去', if: '!flag.rw_k_06_s2', once: true, effects: ['hp -6', 'flag rw_k_06_s2'], result: ['（待写）'] },
    { text: '坐上鸽座，把那张水床也搬来', if: 'flag.rw_k_06_s2', goto: 'rw_k_end', effects: ['flag rw_dove'] },
    { text: '拆了鸽座，回卡斯托纳斯重立卡斯塔诺', if: 'flag.rw_k_06_s2', goto: 'rw_k_end', effects: ['flag rw_castanor'] },
  ],
},

rw_k_end: {
  id: 'rw_k_end',
  title: '井底皇帝',
  chapter: '尾声 · 井底皇帝',
  art: 'ev_looming_death',
  enter: [
    'flag fin_rwk',
    'flag rw_won',
    'flag rw_k_won',
    'quest q_crown done',
    'quest q_main done',
    { if: 'quest.q_tryan', then: [{ if: 'flag.tryan_dead', then: ['quest q_tryan fail'], else: ['quest q_tryan done'] }] },
    { if: 'quest.q_edith', then: ['quest q_edith done'] },
    { if: 'quest.q_tilda', then: ['quest q_tilda done'] },
    { if: 'quest.q_zathra', then: [{ if: 'flag.mog_dead', then: ['quest q_zathra fail'], else: ['quest q_zathra done'] }] },
  ],
  text: ['（待写）'],
  ending: 'rw_k',
},

gd_k_01: {
  id: 'gd_k_01',
  title: '把雨还回去',
  chapter: '神线 · 把雨还回去',
  text: ['（待写）'],
  first: ['flag gd_k'],
  choices: [
    { text: '从自己喝过的那几场开始收', tag: '神', if: 'is.god', goto: 'gd_k_02' },
    { text: '从济院那九十个孩子的肺里开始收', tag: '神', if: 'is.god', goto: 'gd_k_02' },
    { text: '从白墙那片地开始收', tag: '神', if: 'is.god', goto: 'gd_k_02' },
    { text: '把手放下来', if: 'flag.gd_from_a1', goto: 'a2k_01' },
    { text: '把手放下来', if: 'flag.gd_from_a2', goto: 'a2k_10' },
    { text: '把手放下来', if: 'flag.gd_from_n', goto: 'a2k_13' },
    { text: '把手放下来', if: 'flag.gd_from_a3', goto: 'a3k_04' },
    { text: '把手放下来', if: '!flag.gd_from_a1 && !flag.gd_from_a2 && !flag.gd_from_n && !flag.gd_from_a3', goto: 'f_k_02' },
  ],
},

gd_k_02: {
  id: 'gd_k_02',
  title: '一万四千道水线',
  text: ['（待写）'],
  first: ['level 10'],
  choices: [
    { text: '只叫他们喝一场', goto: 'gd_k_03', effects: ['world wand -3'] },
    { text: '叫他们把七十二年的一次喝完，淹死了，再叫醒', goto: 'gd_k_03', effects: ['world wand -4'] },
    { text: '问卡米尔：你替他们求情吗？', goto: 'gd_k_03', effects: ['world consent +3'] },
  ],
},

gd_k_03: {
  id: 'gd_k_03',
  title: '两边都在求',
  text: ['（待写）'],
  first: ['world consent +2'],
  choices: [
    { text: '告诉农夫：照常下，我替每个孩子接住', goto: 'gd_k_04', effects: ['flag gd_farm'] },
    { text: '告诉孩子：再没有大雨，河由我引到田里', goto: 'gd_k_04', effects: ['flag gd_kids'] },
    { text: '叫两边的人站到一块地里，手拉手淋雨', goto: 'gd_k_04', effects: ['flag gd_both'] },
  ],
},

gd_k_04: {
  id: 'gd_k_04',
  title: '离头顶三尺',
  art: 'ev_adeanic_war',
  text: ['（待写）'],
  first: ['world unity +4'],
  choices: [
    { text: '站着等他自己跪', goto: 'gd_k_05' },
    { text: '叫三万人先摘下头盔，抬头看看', goto: 'gd_k_05' },
    { text: '伸手把他头顶那一滴摘下来，放进他手心', goto: 'gd_k_05' },
  ],
},

gd_k_05: {
  id: 'gd_k_05',
  title: '压成一顶冠',
  art: 'load_8',
  text: ['（待写）'],
  first: ['quest q_debt done'],
  choices: [
    { text: '冲摄政喊：科尔万！这次门也没锁！', if: '!flag.gd_k_05_s2', once: true, effects: ['flag gd_k_05_s2'], result: ['（待写）'] },
    { text: '腾不出手，一脚把摄政踹进水里：你去！', if: '!flag.gd_k_05_s2', once: true, effects: ['flag gd_k_05_s2'], result: ['（待写）'] },
    { text: '不喊他，把两只胳膊伸进那条缝里顶住', if: '!flag.gd_k_05_s2', once: true, effects: ['hp -5', 'flag gd_k_05_s2'], result: ['（待写）'] },
    { text: '自己戴上这顶冠', if: 'flag.gd_k_05_s2', goto: 'gd_k_end', effects: ['flag gd_crown_self'] },
    { text: '戴在厨子女儿菲头上，你坐她身后', if: 'flag.gd_k_05_s2', goto: 'gd_k_end', effects: ['flag gd_crown_fay'] },
    { text: '挂在八席厅的门上，谁都够不着', if: 'flag.gd_k_05_s2', goto: 'gd_k_end', effects: ['flag gd_crown_door'] },
  ],
},

gd_k_end: {
  id: 'gd_k_end',
  title: '红冠',
  chapter: '尾声 · 红冠',
  art: 'load_8',
  enter: [
    'flag fin_gdk',
    'flag gd_won',
    'flag gd_k_won',
    'quest q_crown done',
    'quest q_main done',
    { if: 'quest.q_tryan', then: [{ if: 'flag.tryan_dead', then: ['quest q_tryan fail'], else: ['quest q_tryan done'] }] },
    { if: 'quest.q_edith', then: ['quest q_edith done'] },
    { if: 'quest.q_tilda', then: ['quest q_tilda done'] },
    { if: 'quest.q_zathra', then: [{ if: 'flag.mog_dead', then: ['quest q_zathra fail'], else: ['quest q_zathra done'] }] },
  ],
  text: ['（待写）'],
  ending: 'gd_k',
},

};
