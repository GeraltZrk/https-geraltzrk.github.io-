// s1687《八席》/ rewrite_r3.js：骨架。每一场照 SCENES_3.md 的同名条目写满正文，去向和标记照这里。
export const SCENES = {

rw_h_01: {
  id: 'rw_h_01',
  title: '先别回家',
  chapter: '改写 · 先别回家',
  text: ['（待写）'],
  first: ['flag rw_h'],
  choices: [
    { text: '答老兵彼得：想回家的现在就走，我不拦', if: '!flag.rw_h_01_s2', once: true, effects: ['flag rw_h_01_s2'], result: ['（待写）'] },
    { text: '扯开领子：明年躺在那张床上的，就是你闺女', if: '!flag.rw_h_01_s2', once: true, effects: ['flag rw_h_01_s2'], result: ['（待写）'] },
    { text: '跳下桥栏，自己一个人先朝东走', if: '!flag.rw_h_01_s2', once: true, effects: ['flag rw_h_01_s2'], result: ['（待写）'] },
    { text: '走大路，过一个村敲一次锣', if: 'flag.rw_h_01_s2', goto: 'rw_h_02' },
    { text: '走水路，母亲领着三百条渔船', if: 'flag.rw_h_01_s2', goto: 'rw_h_02', effects: ['flag rw_early'] },
    { text: '派伊迪丝带二十个人先去摸炮台', if: 'flag.rw_h_01_s2 && party.edith', goto: 'rw_h_02', effects: ['flag rw_battery'] },
  ],
},

// 待写战斗：link_officer×1，royal_fusilier×2
rw_h_02: {
  id: 'rw_h_02',
  title: '又卖了你一次',
  text: ['（待写）'],
  choices: [
    { text: '跳起来就打', if: '!flag.rw_h_02_s2', once: true, effects: ['flag rw_h_02_s2'], result: ['（待写）'] },
    { text: '躺着不动，等四个人都绑好了再动手', if: '!flag.rw_h_02_s2', once: true, effects: ['flag rw_h_02_s2'], result: ['（待写）'] },
    {
      text: '用脚一蹬，连人带床冲下坡',
      if: '!flag.rw_h_02_s2',
      once: true,
      check: { skill: 'athletics', dc: 13 },
      ok: { text: '（待写）', effects: ['flag rw_h_02_s2'] },
      fail: { text: '（待写）', effects: ['hp -4', 'flag rw_h_02_s2'] },
    },
    { text: '叫四个君主接着抬，把空床抬到王都去砸', if: 'flag.rw_h_02_s2', goto: 'rw_h_03', effects: ['flag rw_five_flags'] },
    { text: '叫斯拉克把卖人的册子吃了，从头吃', if: 'flag.rw_h_02_s2', goto: 'rw_h_03', effects: ['flag rw_five_flags'] },
    {
      text: '骗他们：谁先冲上王都城墙，王都归谁',
      if: 'flag.rw_h_02_s2',
      check: { skill: 'deception', dc: 15 },
      ok: { text: '（待写）', effects: ['flag rw_five_flags'], goto: 'rw_h_03' },
      fail: { text: '（待写）', goto: 'rw_h_03' },
    },
    { text: '皮带先不解，让他们躺到天亮', if: 'flag.rw_h_02_s2', goto: 'rw_h_03' },
  ],
},

// 待写战斗：link_officer×2，royal_fusilier×2，ludan×1
rw_h_03: {
  id: 'rw_h_03',
  title: '鱼市那边的门',
  art: 'ev_female_spy',
  text: ['（待写）'],
  choices: [
    { text: '握住丹的手，把火把按进鱼桶', if: '!flag.rw_h_03_s2', once: true, effects: ['flag rw_h_03_s2'], result: ['（待写）'] },
    { text: '坐到玛歌旁边：要烧，连我一起烧', if: '!flag.rw_h_03_s2', once: true, effects: ['flag rw_h_03_s2'], result: ['（待写）'] },
    { text: '把玛歌那句口信念给他听：回来吃饭', if: '!flag.rw_h_03_s2', once: true, effects: ['flag rw_h_03_s2'], result: ['（待写）'] },
    { text: '朝城头喊：水在城外！开门！', if: 'flag.rw_h_03_s2', goto: 'rw_h_04' },
    { text: '趁炮手都在找水，抢上炮台', if: 'flag.rw_h_03_s2', goto: 'rw_h_04', effects: ['flag rw_battery'] },
    { text: '叫扎斯拉拿断了的圣剑去撬水闸', if: 'flag.rw_h_03_s2 && flag.zath_back', goto: 'rw_h_04' },
  ],
},

rw_h_04: {
  id: 'rw_h_04',
  title: '把椅子扔出窗户',
  text: ['（待写）'],
  choices: [
    { text: '拉住埃蕾洛娜的手，两个人一起下去', if: '!flag.rw_h_04_s2', once: true, effects: ['flag ere_up', 'flag rw_h_04_s2'], result: ['（待写）'] },
    { text: '夺过钥匙，让她留在上面', if: '!flag.rw_h_04_s2', once: true, effects: ['flag ere_up', 'flag rw_h_04_s2'], result: ['（待写）'] },
    { text: '告诉她：你锁的，你自己去开', if: '!flag.rw_h_04_s2', once: true, effects: ['flag ere_up', 'flag rw_h_04_s2'], result: ['（待写）'] },
    { text: '不等她，用刀割皮带', if: '!flag.rw_h_04_s2', once: true, effects: ['hp -8', 'flag rw_h_04_s2'], result: ['（待写）'] },
    { text: '把买人的金冠照名册一家一家还回去', if: 'flag.rw_h_04_s2', goto: 'rw_h_05' },
    { text: '把金冠熔了，铸五块界碑', if: 'flag.rw_h_04_s2', goto: 'rw_h_05', effects: ['flag rw_gold_stones'] },
    { text: '先不分钱，叫席主阿莉亚念出床上躺过的人', if: 'flag.rw_h_04_s2', goto: 'rw_h_05' },
  ],
},

// 待写战斗：camir×1
rw_h_05: {
  id: 'rw_h_05',
  title: '只剩一把剑',
  art: 'ev_mages_estate',
  text: ['（待写）'],
  first: ['quest q_debt done', { if: 'flag.altan_dead', then: ['flag altan_cleared'] }],
  choices: [
    { text: '站起来，问所有人：下一场雨，谁替他淹？', if: '!flag.rw_h_05_s2', once: true, effects: ['flag rw_h_05_s2'], result: ['（待写）'] },
    {
      text: '先念完那十一个孩子，再问：第十二个是谁？',
      if: '!flag.rw_h_05_s2 && flag.names11',
      once: true,
      effects: ['flag camir_heard11', 'flag rw_h_05_s2'],
      result: ['（待写）'],
    },
    { text: '叫人把那张水床抬进来，放在他面前，再问', if: '!flag.rw_h_05_s2', once: true, effects: ['flag rw_h_05_s2'], result: ['（待写）'] },
    { text: '把披风给他披上：外面冷，回家吧', if: 'flag.rw_h_05_s2', goto: 'rw_h_06', effects: ['flag camir_home'] },
    { text: '放他一个人走：下一场雨，你自己想办法', if: 'flag.rw_h_05_s2', goto: 'rw_h_06', effects: ['flag camir_alone'] },
    { text: '杀了他', if: 'flag.rw_h_05_s2', goto: 'rw_h_06', effects: ['flag camir_dead'] },
    { text: '推开窗，问楼下的人：叫他回家，还是抵命？', if: 'flag.rw_h_05_s2', goto: 'rw_h_06', effects: ['flag camir_home'] },
  ],
},

rw_h_06: {
  id: 'rw_h_06',
  title: '界碑',
  art: 'load_21',
  text: ['（待写）'],
  choices: [
    { text: '挽起袖子，跟扎斯拉一起推界碑', if: '!flag.rw_h_06_s2', once: true, effects: ['flag rw_h_06_s2'], result: ['（待写）'] },
    { text: '问斯拉克：坟里的人叫什么？', if: '!flag.rw_h_06_s2', once: true, effects: ['flag rw_h_06_s2'], result: ['（待写）'] },
    { text: '坟地谁家都不归，碑绕着走，留一条路', if: '!flag.rw_h_06_s2', once: true, effects: ['flag rw_h_06_s2'], result: ['（待写）'] },
    { text: '王都归住在里面的人，玛歌当市长', if: 'flag.rw_h_06_s2', goto: 'rw_h_end', effects: ['flag rw_city_free'] },
    { text: '王都归五家轮流，一家管一年', if: 'flag.rw_h_06_s2', goto: 'rw_h_end' },
    { text: '王都拆了，一人一块砖背回家', if: 'flag.rw_h_06_s2', goto: 'rw_h_end', effects: ['flag rw_city_gone'] },
  ],
},

rw_h_end: {
  id: 'rw_h_end',
  title: '牵手夜',
  chapter: '尾声 · 牵手夜',
  art: 'load_21',
  enter: [
    'flag fin_rwh',
    'flag rw_won',
    'flag rw_h_won',
    'quest q_home done',
    'quest q_main done',
    { if: 'quest.q_tryan', then: [{ if: 'flag.tryan_dead', then: ['quest q_tryan fail'], else: ['quest q_tryan done'] }] },
    { if: 'quest.q_edith', then: ['quest q_edith done'] },
    { if: 'quest.q_tilda', then: ['quest q_tilda done'] },
    { if: 'quest.q_zathra', then: [{ if: 'flag.mog_dead', then: ['quest q_zathra fail'], else: ['quest q_zathra done'] }] },
  ],
  text: ['（待写）'],
  ending: 'rw_h',
},

gd_h_01: {
  id: 'gd_h_01',
  title: '提起艾伦河',
  chapter: '神线 · 提起艾伦河',
  text: ['（待写）'],
  first: ['flag gd_h'],
  choices: [
    { text: '喊一声：都别开枪，下来捡鱼', tag: '神', if: 'is.god', goto: 'gd_h_02' },
    { text: '提着河，一个人走到河床中间坐下', tag: '神', if: 'is.god', goto: 'gd_h_02' },
    { text: '把河举高一点，从下面看看有没有洞', tag: '神', if: 'is.god', goto: 'gd_h_02' },
    { text: '把手放下来', if: 'flag.gd_from_a1', goto: 'a2h_01' },
    { text: '把手放下来', if: 'flag.gd_from_a2', goto: 'a2h_10' },
    { text: '把手放下来', if: 'flag.gd_from_n', goto: 'a2h_12' },
    { text: '把手放下来', if: 'flag.gd_from_a3', goto: 'a3h_09' },
    { text: '把手放下来', if: '!flag.gd_from_a1 && !flag.gd_from_a2 && !flag.gd_from_n && !flag.gd_from_a3', goto: 'f_h_02' },
  ],
},

gd_h_02: {
  id: 'gd_h_02',
  title: '对面是我表兄',
  art: 'ev_adeanic_war',
  text: ['（待写）'],
  first: ['level 10', 'flag truth_shared', 'codex share'],
  choices: [
    { text: '帮扎斯拉找莫格', goto: 'gd_h_03' },
    { text: '帮母亲找她嫁到对岸的妹妹', goto: 'gd_h_03' },
    { text: '走到第九团面前：谁第一个放下枪？', goto: 'gd_h_03' },
  ],
},

gd_h_03: {
  id: 'gd_h_03',
  title: '全军，前进',
  text: ['（待写）'],
  choices: [
    { text: '走过去，陪卡米尔站着', goto: 'gd_h_04' },
    { text: '问卡米尔：你问过哪一个兵的家在哪里？', goto: 'gd_h_04' },
    { text: '把他按进一条小船，叫他去十一个孩子家敲门', goto: 'gd_h_04', effects: ['flag gd_eleven'] },
  ],
},

gd_h_04: {
  id: 'gd_h_04',
  title: '迎亲的船',
  art: 'load_21',
  text: ['（待写）'],
  choices: [
    { text: '留一座桥：办喜事丧事就放，带刀的走不过来', goto: 'gd_h_05', effects: ['flag gd_bridge'] },
    { text: '一个口子都不留，河收窄到能隔岸说话', goto: 'gd_h_05', effects: ['flag gd_closed'] },
    { text: '交给你母亲：全河一条渡船，她来撑', goto: 'gd_h_05', effects: ['flag gd_ferry'] },
  ],
},

gd_h_05: {
  id: 'gd_h_05',
  title: '五个名字',
  art: 'load_8',
  text: ['（待写）'],
  first: ['quest q_debt done'],
  choices: [
    { text: '一脚把船蹬开：转到卖你的人肯说为止', if: '!flag.gd_h_05_s2', once: true, effects: ['flag gd_h_05_s2'], result: ['（待写）'] },
    { text: '拉他上岸，叫他自己一家一家去认账', if: '!flag.gd_h_05_s2', once: true, effects: ['flag gd_h_05_s2'], result: ['（待写）'] },
    { text: '叫他进屋吃饭', if: '!flag.gd_h_05_s2', once: true, effects: ['flag gd_h_05_s2'], result: ['（待写）'] },
    { text: '在最后一块石头上写：苇渡', if: 'flag.gd_h_05_s2', goto: 'gd_h_end' },
    { text: '写自己的名字，扔回河里', if: 'flag.gd_h_05_s2', goto: 'gd_h_end' },
    { text: '把石头给卡米尔：你也写个家', if: 'flag.gd_h_05_s2', goto: 'gd_h_end' },
  ],
},

gd_h_end: {
  id: 'gd_h_end',
  title: '艾伦河',
  chapter: '尾声 · 艾伦河',
  art: 'ev_mage_moon',
  enter: [
    'flag fin_gdh',
    'flag gd_won',
    'flag gd_h_won',
    'quest q_home done',
    'quest q_main done',
    { if: 'quest.q_tryan', then: [{ if: 'flag.tryan_dead', then: ['quest q_tryan fail'], else: ['quest q_tryan done'] }] },
    { if: 'quest.q_edith', then: ['quest q_edith done'] },
    { if: 'quest.q_tilda', then: ['quest q_tilda done'] },
    { if: 'quest.q_zathra', then: [{ if: 'flag.mog_dead', then: ['quest q_zathra fail'], else: ['quest q_zathra done'] }] },
  ],
  text: ['（待写）'],
  ending: 'gd_h',
},

};
