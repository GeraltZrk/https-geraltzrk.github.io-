// s1444《送神》第三幕和终章，承嗣。
// 骨架：正文都是“（待写）”，写手只改文字。选项、旗标、出口按 ROUTES.md 和 SCENES_*.md，改动见 ROUTES.md 末尾的“骨架说明”。
export const SCENES = {
  a3h_01: {
    id: 'a3h_01', title: '一只手推车', chapter: '第三幕 · 承嗣', art: 'ev_undead_army', loc: '长者郡 · 雪路', date: '1444年真霜月22日',
    first: [
      'world days =10',
      {
        if: 'flag.crossed',
        then: [
          'companion +ushka',
          'companion +nixee',
          'flag one_arm',
          'flag arm_truth',
          'flag laurens_chained',
          'unflag korgus_here',
          'quest q_h start',
          'quest q_h stage 2',
          { if: 'flag.rt_t', then: ['quest q_t fail'] },
          { if: 'flag.rt_c', then: ['quest q_c fail'] },
        ],
      },
      { if: 'flag.crossed && !flag.belgrak_dead', then: ['companion +belgrak'] },
      { if: "origin == 'grudge' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_grudge start', 'quest q_o_grudge stage 2'] },
      { if: "origin == 'tide' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_tide start', 'quest q_o_tide stage 2'] },
    ],
    text: ['（待写）'],
    choices: [
      { text: '把空车掉过头，推下坡去砸他们', result: ['（待写）'], goto: 'a3h_02' },
      { text: '解开洛朗一只手', effects: ['flag h_x_unlock'], result: ['（待写）'], goto: 'a3h_02' },
      { text: '坐在车把上等他们走近，说：你们酋长叫我等他问话。他自己怎么不来', result: ['（待写）'], goto: 'a3h_02' },
      {
        text: '抢过一把汤勺，跟她们一起上', check: { skill: 'athletics', dc: 13 }, ok: { text: ['（待写）'], goto: 'a3h_02' },
        fail: { text: ['（待写）'], effects: ['damage 1d8'], goto: 'a3h_02' },
      },
    ],
  },
  a3h_02: {
    id: 'a3h_02', title: '我再问你一遍', art: 'ev_multi_racial_merc', loc: '碎剑者的营地', date: '1444年真霜月23日',
    first: ['var h_step =0'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '凭我没有手了，还是来了', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '凭什么', intro: '（待写）', enemies: [{ id: 'bladebreaker_chief' }],
          specials: [
            {
              id: 'stump', name: '拿断肩撞他的脸', check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '4d8', type: 'bludgeoning', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
            {
              id: 'braid', name: '踩住他的长辫子', check: { skill: 'acrobatics', dc: 14 },
              success: { text: '（待写）', dmgAll: '2d8', type: 'bludgeoning', applyAll: { cond: 'restrained', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
            {
              id: 'sleeve', name: '把空袖子绕上他脖子', check: { skill: 'sleight', dc: 15 }, success: { text: '（待写）', dmgAll: '5d8', type: 'bludgeoning' },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
          ],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'emboldened', turns: 3 }, text: ['（待写）'] },
            { when: 'foe 50%', text: ['（待写）'] },
            { when: 'foe 20%', end: 'win', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'a3h_02' }, lose: { effects: ['flag h_x_loan'], text: ['（待写）'], goto: 'a3h_02' },
        },
      },
      {
        text: '凭你们两只手也没拦住我进这个圈', if: 'var.h_step == 0', effects: ['rep clans +1', 'var h_step +1'], result: ['（待写）'],
        combat: {
          title: '凭什么', intro: '（待写）', enemies: [{ id: 'bladebreaker_chief' }, { id: 'orc_berserker', n: 2 }],
          specials: [
            {
              id: 'stump', name: '拿断肩撞他的脸', check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '4d8', type: 'bludgeoning', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
            {
              id: 'braid', name: '踩住他的长辫子', check: { skill: 'acrobatics', dc: 14 },
              success: { text: '（待写）', dmgAll: '2d8', type: 'bludgeoning', applyAll: { cond: 'restrained', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
            {
              id: 'sleeve', name: '把空袖子绕上他脖子', check: { skill: 'sleight', dc: 15 }, success: { text: '（待写）', dmgAll: '5d8', type: 'bludgeoning' },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
          ],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'emboldened', turns: 3 }, text: ['（待写）'] },
            { when: 'foe 50%', text: ['（待写）'] },
            { when: 'foe 20%', end: 'win', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'a3h_02' }, lose: { effects: ['flag h_x_loan'], text: ['（待写）'], goto: 'a3h_02' },
        },
      },
      {
        text: '不凭什么。打赢你再告诉你', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '凭什么', intro: '（待写）', enemies: [{ id: 'bladebreaker_chief' }, { id: 'orc_berserker', n: 2 }],
          specials: [
            {
              id: 'stump', name: '拿断肩撞他的脸', check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '4d8', type: 'bludgeoning', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
            {
              id: 'braid', name: '踩住他的长辫子', check: { skill: 'acrobatics', dc: 14 },
              success: { text: '（待写）', dmgAll: '2d8', type: 'bludgeoning', applyAll: { cond: 'restrained', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
            {
              id: 'sleeve', name: '把空袖子绕上他脖子', check: { skill: 'sleight', dc: 15 }, success: { text: '（待写）', dmgAll: '5d8', type: 'bludgeoning' },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
          ],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'emboldened', turns: 3 }, text: ['（待写）'] },
            { when: 'foe 50%', text: ['（待写）'] },
            { when: 'foe 20%', end: 'win', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'a3h_02' }, lose: { effects: ['flag h_x_loan'], text: ['（待写）'], goto: 'a3h_02' },
        },
      },
      {
        text: '凭我在鼓车上锁了三年，还是把锁我的人勒死了', tag: '退潮的人', if: "var.h_step == 0 && origin == 'tide'", effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '凭什么', intro: '（待写）', enemies: [{ id: 'bladebreaker_chief' }, { id: 'orc_berserker', n: 2 }],
          specials: [
            {
              id: 'stump', name: '拿断肩撞他的脸', check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '4d8', type: 'bludgeoning', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
            {
              id: 'braid', name: '踩住他的长辫子', check: { skill: 'acrobatics', dc: 14 },
              success: { text: '（待写）', dmgAll: '2d8', type: 'bludgeoning', applyAll: { cond: 'restrained', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
            {
              id: 'sleeve', name: '把空袖子绕上他脖子', check: { skill: 'sleight', dc: 15 }, success: { text: '（待写）', dmgAll: '5d8', type: 'bludgeoning' },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
          ],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'emboldened', turns: 3 }, text: ['（待写）'] },
            { when: 'foe 50%', text: ['（待写）'] },
            { when: 'foe 20%', end: 'win', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'a3h_02' }, lose: { effects: ['flag h_x_loan'], text: ['（待写）'], goto: 'a3h_02' },
        },
      },
      // 第二步
      { text: '收紧，勒死他', if: 'var.h_step == 1 && !flag.h_x_loan', effects: ['flag h_x_blade_dead', 'rep clans -1'], result: ['（待写）'], goto: 'a3h_03' },
      { text: '松开，伸出你的右手：我缺一只左手', if: 'var.h_step == 1', effects: ['flag h_x_blade_hand', 'rep clans +2'], result: ['（待写）'], goto: 'a3h_03' },
      { text: '松开一点，问他：桥上那六十个人，你到底打算吃吗', if: 'var.h_step == 1', effects: ['flag h_x_blade_hand'], result: ['（待写）'], goto: 'a3h_03' },
    ],
  },
  a3h_03: {
    id: 'a3h_03', title: '缝尸铺', art: 'ev_cave', loc: '南山的山洞', date: '1444年真霜月24日',
    first: ['rest short', 'var h_step =0'],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '躺进送货的尸堆里，让人抬进去', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'a3h_03' },
      { text: '先冲过去剪开大酋长的嘴', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'a3h_03' },
      { text: '一把火烧了皮子堆', if: 'var.h_step == 0', effects: ['damage 1d8', 'var h_step +1'], result: ['（待写）'], goto: 'a3h_03' },
      { text: '叫洛朗动手', if: 'var.h_step == 0 && (flag.laurens_chained || flag.crossed)', effects: ['var h_step +1'], result: ['（待写）'], goto: 'a3h_03' },
      // 第二步
      {
        text: '喊他：马布格！你抬那头！', if: 'var.h_step == 1 && flag.mabug_dead',
        effects: ['flag h_x_mabug_lift', 'var h_step +1', 'flag h_korgus_back', 'flag korgus_here'], result: ['（待写）'],
        combat: {
          title: '缝尸铺', intro: '（待写）', enemies: [{ id: 'slaugh', hpMult: 0.7 }, { id: 'stitched_guard', hpMult: 0.6 }],
          specials: [
            {
              id: 'wall', name: '叫满墙的手揪住他的头发', check: { skill: 'persuasion', dc: 14 },
              success: { text: '（待写）', dmgAll: '3d8', type: 'bludgeoning', applyAll: { cond: 'restrained', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '1d6' },
            },
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a3h_03' }, lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a3h_03' },
        },
      },
      {
        text: '不敢认，先挡这一刀', if: 'var.h_step == 1 && flag.mabug_dead', effects: ['var h_step +1', 'flag h_korgus_back', 'flag korgus_here'],
        result: ['（待写）'],
        combat: {
          title: '缝尸铺', intro: '（待写）', enemies: [{ id: 'slaugh', hpMult: 0.7 }, { id: 'stitched_guard', n: 2, hpMult: 0.6 }],
          specials: [
            {
              id: 'wall', name: '叫满墙的手揪住他的头发', check: { skill: 'persuasion', dc: 14 },
              success: { text: '（待写）', dmgAll: '3d8', type: 'bludgeoning', applyAll: { cond: 'restrained', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '1d6' },
            },
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a3h_03' }, lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a3h_03' },
        },
      },
      {
        text: '迎着卫兵的刀冲上去', if: 'var.h_step == 1 && !flag.mabug_dead', effects: ['var h_step +1', 'flag h_korgus_back', 'flag korgus_here'],
        result: ['（待写）'],
        combat: {
          title: '缝尸铺', intro: '（待写）', enemies: [{ id: 'slaugh', hpMult: 0.7 }, { id: 'stitched_guard', n: 2, hpMult: 0.6 }],
          specials: [
            {
              id: 'wall', name: '叫满墙的手揪住他的头发', check: { skill: 'persuasion', dc: 14 },
              success: { text: '（待写）', dmgAll: '3d8', type: 'bludgeoning', applyAll: { cond: 'restrained', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '1d6' },
            },
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 50%', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a3h_03' }, lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a3h_03' },
        },
      },
      // 第三步
      { text: '杀了他', if: 'var.h_step == 2', result: ['（待写）'], goto: 'a3h_04' },
      { text: '叫他把一百多只手一只一只写上是谁的，送回家去', if: 'var.h_step == 2', effects: ['flag h_x_slaugh_works', 'rep clans +1'], result: ['（待写）'], goto: 'a3h_04' },
      { text: '叫他把花裤子换给自己穿，绑在车头', if: 'var.h_step == 2', result: ['（待写）'], goto: 'a3h_04' },
    ],
  },
  a3h_04: {
    id: 'a3h_04', title: '十二副鞍', art: 'ev_far_and_wide', loc: '血腐阶梯 · 河边', date: '1444年真霜月26日',
    first: [
      { if: "origin == 'sons' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_sons start', 'quest q_o_sons stage 2'] },
      { if: "origin == 'corintar' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_corintar start', 'quest q_o_corintar stage 2'] },
      'var h_step =0',
    ],
    text: ['（待写）'],
    shop: {
      name: '逃出城的地精货郎', blurb: '锅碗瓢盆，药水火药，全挂在一根扁担上',
      stock: ['healing_potion', 'greater_healing_potion', 'strong_antitoxin', 'healers_satchel', 'goblin_bomb', 'heroism_draught', 'half_plate', 'greataxe'],
      markup: 1.1,
    },
    choices: [
      // 第一步
      {
        text: '把断肩送过去，让他一链子打空，趁空勒住他的脖子', if: 'var.h_step == 0', effects: ['flag h_x_bait', 'damage 1d6', 'var h_step +1'], result: ['（待写）'],
        goto: 'a3h_04',
      },
      { text: '踩死他的脚，把他绊倒在水里', if: 'var.h_step == 0', effects: ['flag h_x_foot', 'damage 1d6', 'var h_step +1'], result: ['（待写）'], goto: 'a3h_04' },
      { text: '用牙咬住铁链，腾出右手抓他', if: 'var.h_step == 0', effects: ['flag h_x_teeth', 'damage 1d6', 'var h_step +1'], result: ['（待写）'], goto: 'a3h_04' },
      // 第二步
      { text: '改一拍！随便改哪一拍！', if: 'var.h_step == 1', effects: ['var h_step +1', 'flag h_drum'], result: ['（待写）'], goto: 'a3h_04' },
      { text: '别停！你一停他就沉了！', if: 'var.h_step == 1', effects: ['var h_step +1', 'flag h_drum'], result: ['（待写）'], goto: 'a3h_04' },
      { text: '让三个聋鼓手下水！', if: 'var.h_step == 1', effects: ['var h_step +1', 'flag h_drum'], result: ['（待写）'], goto: 'a3h_04' },
      // 第三步
      { text: '从他腰上摘下一只空罐子递给他：往后这里面装点别的', if: 'var.h_step == 2', effects: ['item +empty_jar'], result: ['（待写）'], goto: 'a3h_05' },
      { text: '把鼓槌捡起来还给乌什卡：改过的那一支，再敲一遍', if: 'var.h_step == 2', effects: ['approval ushka +2'], result: ['（待写）'], goto: 'a3h_05' },
      { text: '一拳打在洛朗脸上：你拿命去试，怎么不先告诉我？', if: 'var.h_step == 2', result: ['（待写）'], goto: 'a3h_05' },
    ],
  },
  a3h_05: {
    id: 'a3h_05', title: '汤喝了没有', art: 'ev_castellos_is_dead', loc: '河边营地', date: '1444年真霜月27日',
    first: [
      'level 7',
      'rest long',
      'world days =5',
      { if: "origin == 'wex' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_wex start', 'quest q_o_wex stage 2'] },
      'var h_step =0',
      'codex ducaniel',
      'codex hul_jorkad',
    ],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '小声传下去：汤倒进靴子里，挨个装睡', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'a3h_05' },
      { text: '当着他的面自己喝一大口，含在嘴里不咽', if: 'var.h_step == 0', effects: ['damage 1d4', 'var h_step +1'], result: ['（待写）'], goto: 'a3h_05' },
      { text: '让碎剑者的酋长带头倒下', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'a3h_05' },
      // 第二步
      {
        text: '问他：手我送。你先告诉我，梦里那个人到底是谁', if: 'var.h_step == 1',
        effects: ['var h_step +1', 'flag h_letters', 'flag ottrac_talk', 'item +voice_letters', 'item +one_sleeve_coat', 'codex kazraiel'],
        result: ['（待写）'], goto: 'a3h_05',
      },
      {
        text: '假装站不住，揪住他的衣襟：让我死个明白', if: 'var.h_step == 1',
        effects: ['var h_step +1', 'flag h_letters', 'flag ottrac_talk', 'item +voice_letters', 'item +one_sleeve_coat', 'codex kazraiel'],
        result: ['（待写）'], goto: 'a3h_05',
      },
      {
        text: '告诉他：你不说他是谁，我就不点头，你回去没法交差', if: 'var.h_step == 1',
        effects: ['var h_step +1', 'flag h_letters', 'flag ottrac_talk', 'item +voice_letters', 'item +one_sleeve_coat', 'codex kazraiel'],
        result: ['（待写）'], goto: 'a3h_05',
      },
      // 第三步
      { text: '扣下，锁在洛朗旁边', if: 'var.h_step == 2', effects: ['flag ottrac_held'], result: ['（待写）'], goto: 'a3h_06' },
      { text: '放他回去，让他告诉鸦王：我吓破了胆，往南边跑了', if: 'var.h_step == 2', effects: ['flag h_x_south'], result: ['（待写）'], goto: 'a3h_06' },
      { text: '先堵住粮车，再让他把自己那碗汤喝完', if: 'var.h_step == 2', effects: ['flag h_x_grain', 'flag ottrac_held'], result: ['（待写）'], goto: 'a3h_06' },
    ],
  },
  a3h_06: {
    id: 'a3h_06', title: '他求你', art: 'ev_piety', loc: '河边营地', date: '1444年真霜月27日',
    text: ['（待写）'],
    choices: [
      { text: '接过斧子，砍', effects: ['flag gurzan_begged'], result: ['（待写）'], goto: 'a3h_07' },
      { text: '叫乌什卡拿弓弦来，再捆一遍，三个人坐到天亮', effects: ['approval ushka +1', 'flag gurzan_begged'], result: ['（待写）'], goto: 'a3h_07' },
      { text: '告诉他：新年那天进圈，它要动手，冲我来。我来管它', effects: ['flag h_x_promise', 'flag gurzan_begged'], result: ['（待写）'], goto: 'a3h_07' },
      { text: '问他：是谁告诉你手可以缝上的', effects: ['world word +1', 'flag gurzan_begged'], result: ['（待写）'], goto: 'a3h_07' },
    ],
  },
  a3h_07: {
    id: 'a3h_07', title: '灰烬玫瑰回来了', art: 'ev_wex_precipice', loc: '长者郡 · 过冬的城', date: '1444年真霜月28日',
    first: ['var h_step =0'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '大开城门，在街上摆三百口盖着盖子的锅', if: 'var.h_step == 0 && !flag.h_x_grain', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '灰烬玫瑰回来了', intro: '（待写）', enemies: [{ id: 'maugunia', hpMult: 1.4 }, { id: 'knight', n: 3 }],
          allies: [{ id: 'orc_berserker', n: 2 }],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'frightened', turns: 2 }, text: ['（待写）'] },
            { when: 'round 2', text: ['（待写）'] },
            { when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, dmgFoes: '2d6 bludgeoning', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'a3h_07' }, lose: { effects: ['damage 1d12'], text: ['（待写）'], goto: 'a3h_07' },
        },
      },
      {
        text: '大开城门，在街上摆三百口锅，揭开盖子请他们吃肉', if: 'var.h_step == 0 && flag.h_x_grain', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '灰烬玫瑰回来了', intro: '（待写）', enemies: [{ id: 'maugunia', hpMult: 1.4 }, { id: 'knight', n: 2 }],
          allies: [{ id: 'orc_berserker', n: 2 }],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'frightened', turns: 2 }, text: ['（待写）'] },
            { when: 'round 2', text: ['（待写）'] },
            { when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, dmgFoes: '2d6 bludgeoning', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'a3h_07' }, lose: { effects: ['damage 1d12'], text: ['（待写）'], goto: 'a3h_07' },
        },
      },
      {
        text: '把她的先锋引进茅坑那条石洞，洞口堵死', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '灰烬玫瑰回来了', intro: '（待写）', enemies: [{ id: 'maugunia', hpMult: 1.4 }, { id: 'knight', n: 2 }],
          allies: [{ id: 'orc_berserker', n: 2 }],
          beats: [
            { when: 'round 2', text: ['（待写）'] },
            { when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, dmgFoes: '2d6 bludgeoning', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'a3h_07' }, lose: { effects: ['damage 1d12'], text: ['（待写）'], goto: 'a3h_07' },
        },
      },
      {
        text: '从墙上往下倒滚油', if: 'var.h_step == 0', check: { skill: 'sleight', dc: 14 }, effects: ['var h_step +1'],
        ok: {
          text: ['（待写）'],
          combat: {
            title: '灰烬玫瑰回来了', intro: '（待写）', enemies: [{ id: 'maugunia', hpMult: 1.2 }, { id: 'knight', n: 3 }],
            allies: [{ id: 'orc_berserker', n: 2 }],
            beats: [
              { when: 'round 2', text: ['（待写）'] },
              { when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, dmgFoes: '2d6 bludgeoning', text: ['（待写）'] },
            ],
            fleeable: false, win: { text: ['（待写）'], goto: 'a3h_07' }, lose: { effects: ['damage 1d12'], text: ['（待写）'], goto: 'a3h_07' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['damage 1d10'],
          combat: {
            title: '灰烬玫瑰回来了', intro: '（待写）', enemies: [{ id: 'maugunia', hpMult: 1.4 }, { id: 'knight', n: 3 }],
            allies: [{ id: 'orc_berserker', n: 2 }],
            beats: [
              { when: 'round 2', text: ['（待写）'] },
              { when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, dmgFoes: '2d6 bludgeoning', text: ['（待写）'] },
            ],
            fleeable: false, win: { text: ['（待写）'], goto: 'a3h_07' }, lose: { effects: ['damage 1d12'], text: ['（待写）'], goto: 'a3h_07' },
          },
        },
      },
      {
        text: '一个人下去叫阵：你的马在拉大粪，我替你养得很胖', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '灰烬玫瑰回来了', intro: '（待写）', enemies: [{ id: 'maugunia', hpMult: 1.4 }, { id: 'knight', n: 2 }],
          allies: [{ id: 'orc_berserker', n: 2 }],
          beats: [
            { when: 'round 2', text: ['（待写）'] },
            { when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, dmgFoes: '2d6 bludgeoning', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'a3h_07' }, lose: { effects: ['damage 1d12'], text: ['（待写）'], goto: 'a3h_07' },
        },
      },
      // 第二步
      { text: '放莫古妮娅走，叫她把马牵上', if: 'var.h_step == 1', effects: ['flag h_x_maug_free', 'var h_step +1'], result: ['（待写）'], goto: 'a3h_07' },
      { text: '把莫古妮娅关进她自己的厨房洗锅', if: 'var.h_step == 1', effects: ['flag h_x_maug_cook', 'var h_step +1'], result: ['（待写）'], goto: 'a3h_07' },
      { text: '杀了莫古妮娅', if: 'var.h_step == 1', effects: ['flag h_x_maug_dead', 'rep league -1', 'var h_step +1'], result: ['（待写）'], goto: 'a3h_07' },
      // 第三步
      { text: '把尸车推到石洞口，对冈瑟说：臭的来接你了', if: 'var.h_step == 2', effects: ['flag gunther_hid'], result: ['（待写）'], goto: 'a3h_08' },
      { text: '盖上木盖，一屁股坐在上面敲两下：里面有活的没有', if: 'var.h_step == 2', effects: ['flag gunther_hid'], result: ['（待写）'], goto: 'a3h_08' },
      { text: '叫冈瑟上来，今晚把满城的尸首一具一具抬完，不许捂鼻子', if: 'var.h_step == 2', effects: ['flag gunther_hid'], result: ['（待写）'], goto: 'a3h_08' },
      {
        text: '告诉老霍恩：你儿子埋在哪，我知道', if: 'var.h_step == 2 && !flag.horn_told', once: true,
        effects: ['flag horn_told', { if: '!flag.name_will', then: ['flag name_will', 'var names +1'] }], result: ['（待写）'],
      },
    ],
  },
  a3h_08: {
    id: 'a3h_08', title: '二十个酋长', art: 'ev_castellos_is_dead', loc: '卡斯托纳斯白墙外 · 河滩', date: '1444年真霜月30日',
    first: ['quest q_h stage 3', 'var h_step =0'],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '一个一个叫他们的名字，说他们各欠我什么', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'a3h_08' },
      { text: '叫大酋长坐起来说一句', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'a3h_08' },
      { text: '脱掉外衣，把断肩给他们看', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'a3h_08' },
      { text: '一个字也不说，站着等', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'a3h_08' },
      {
        text: '把那节锁链扔在雪里：我是鼓车上的', tag: '退潮的人', if: "var.h_step == 0 && origin == 'tide'", effects: ['var h_step +1'], result: ['（待写）'],
        goto: 'a3h_08',
      },
      // 第二步
      { text: '自己伸手把火把掐灭：不用等了', if: 'var.h_step == 1', effects: ['flag h_moot'], result: ['（待写）'], goto: 'a3h_09' },
      { text: '站到它自己烧完', if: 'var.h_step == 1', effects: ['flag h_moot'], result: ['（待写）'], goto: 'a3h_09' },
      { text: '对刽子手说：你先数数我背后几个，再砍', if: 'var.h_step == 1', effects: ['flag h_moot'], result: ['（待写）'], goto: 'a3h_09' },
    ],
  },
  a3h_09: {
    id: 'a3h_09', title: '决斗前夜', art: 'ev_multi_racial_merc', loc: '卡斯托纳斯白墙外 · 河滩营地', date: '1444年真霜月31日',
    first: ['level 8', 'rest long', 'world days =1', 'var night =0', 'var h_step =0'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '掀开被子，先抓住刺客握刀的手', if: 'var.h_step == 0 && !flag.h_x_south', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '黑羽刺客', intro: '（待写）', enemies: [{ id: 'black_feather', n: 4 }],
          beats: [{ when: 'round 2', dmgFoes: '2d6 slashing', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a3h_09' },
          lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a3h_09' },
        },
      },
      {
        text: '掀开被子，先抓住刺客握刀的手', if: 'var.h_step == 0 && flag.h_x_south', effects: ['var h_step +1'], result: ['（待写）'],
        combat: {
          title: '黑羽刺客', intro: '（待写）', enemies: [{ id: 'black_feather', n: 2 }],
          beats: [{ when: 'round 2', dmgFoes: '2d6 slashing', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a3h_09' },
          lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a3h_09' },
        },
      },
      // 第二步
      { text: '陪乌什卡', if: 'var.h_step == 1', effects: ['approval ushka +1', 'var h_step +1'], result: ['（待写）'], goto: 'a3h_09' },
      { text: '跟大酋长喝最后一碗', if: 'var.h_step == 1', effects: ['flag h_x_dad', 'var h_step +1'], result: ['（待写）'], goto: 'a3h_09' },
      { text: '隔着帐篷布，陪古尔赞坐着', if: 'var.h_step == 1', effects: ['flag h_x_song', 'var h_step +1'], result: ['（待写）'], goto: 'a3h_09' },
      // 第三步
      { text: '在圈里打，日出见', if: 'var.h_step == 2', result: ['（待写）'], goto: 'f_h_01' },
      {
        text: '不在圈里打。带六万人去打那座城', if: 'var.h_step == 2', req: 'is.god || (flag.h_moot && flag.h_korgus_back && flag.horn_told)',
        reqText: '需要：二十个酋长认了你，大酋长的尸首抢回来了，并且你告诉过老霍恩他儿子埋在哪', result: ['（待写）'], goto: 'rw_h_01',
      },
      {
        text: '不打了，今晚就去把链子扯断', tag: '神', if: 'var.h_step == 2 && is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_f', 'flag gd_from_a3'], result: ['（待写）'], goto: 'gd_h_01',
      },
      { text: '我不争了，把车推走（故事到此结束）', if: 'var.h_step == 2', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_cart' },
    ],
  },
  f_h_01: {
    id: 'f_h_01', title: '一拳一问', chapter: '终章 · 承嗣', art: 'ev_orc_with_axe', loc: '卡斯托纳斯白墙外 · 火圈', date: '1445年卡斯坦月1日',
    first: [
      'level 9', 'rest short',
      'world days =0',
      { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
      'var h_step =0',
    ],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '不怕。他一直说他没吃早饭', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'f_h_01' },
      { text: '怕。他掐着我不松手，掐出了五个印子', if: 'var.h_step == 0', effects: ['damage 1d8', 'var h_step +1'], result: ['（待写）'], goto: 'f_h_01' },
      { text: '他喊了你的名字', if: 'var.h_step == 0', effects: ['var h_step +1'], result: ['（待写）'], goto: 'f_h_01' },
      {
        text: '叫古尔赞歇着，我下去一趟', tag: '神', if: 'var.h_step == 0 && is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'flag gd_from_f', 'var h_step +1'], result: ['（待写）'],
        goto: 'gd_h_01',
      },
      // 第二步
      { text: '你想不想让我赢？', if: 'var.h_step == 1', effects: ['var h_step +1'], result: ['（待写）'], goto: 'f_h_01' },
      { text: '疼不疼？', if: 'var.h_step == 1', effects: ['var h_step +1'], result: ['（待写）'], goto: 'f_h_01' },
      { text: '你第一天跪下来喊我什么，还记得吗？', if: 'var.h_step == 1 && flag.h_knelt', effects: ['var h_step +1'], result: ['（待写）'], goto: 'f_h_01' },
      // 第三步
      {
        text: '动手', if: 'var.h_step == 2 && flag.h_x_bait',
        effects: ['companion -ushka', 'companion -belgrak', 'companion -nixee', 'var h_step +1'],
        combat: {
          title: '火圈', intro: '（待写）', enemies: [{ id: 'gurzan_white', hpMult: 0.3 }],
          specials: [
            {
              id: 'bait', name: '让他打空，趁空勒他脖子', check: { skill: 'acrobatics', dc: 15 },
              success: { text: '（待写）', dmgAll: '6d8', type: 'bludgeoning' }, fail: { text: '（待写）', selfDmg: '2d8' },
            },
            {
              id: 'name', name: '喊他的名字', check: { skill: 'persuasion', dc: 15 },
              success: { text: '（待写）', dmgAll: '3d8', type: 'psychic', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '1d8' },
            },
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 60%', text: ['（待写）'] }, { when: 'foe 30%', text: ['（待写）'] }],
          fleeable: false, win: { text: ['（待写）'], goto: 'f_h_01' }, lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'f_h_01' },
        },
      },
      {
        text: '动手', if: 'var.h_step == 2 && !flag.h_x_bait && flag.h_x_foot',
        effects: ['companion -ushka', 'companion -belgrak', 'companion -nixee', 'var h_step +1'],
        combat: {
          title: '火圈', intro: '（待写）', enemies: [{ id: 'gurzan_white', hpMult: 0.3 }],
          specials: [
            {
              id: 'foot', name: '踩住他的脚', check: { skill: 'athletics', dc: 15 },
              success: { text: '（待写）', dmgAll: '3d8', type: 'bludgeoning', applyAll: { cond: 'restrained', turns: 2 } },
              fail: { text: '（待写）', selfDmg: '2d8' },
            },
            {
              id: 'name', name: '喊他的名字', check: { skill: 'persuasion', dc: 15 },
              success: { text: '（待写）', dmgAll: '3d8', type: 'psychic', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '1d8' },
            },
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 60%', text: ['（待写）'] }, { when: 'foe 30%', text: ['（待写）'] }],
          fleeable: false, win: { text: ['（待写）'], goto: 'f_h_01' }, lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'f_h_01' },
        },
      },
      {
        text: '动手', if: 'var.h_step == 2 && !flag.h_x_bait && !flag.h_x_foot && flag.h_x_teeth',
        effects: ['companion -ushka', 'companion -belgrak', 'companion -nixee', 'var h_step +1'],
        combat: {
          title: '火圈', intro: '（待写）', enemies: [{ id: 'gurzan_white', hpMult: 0.3 }],
          specials: [
            {
              id: 'teeth', name: '用牙咬住那圈铁链', check: { skill: 'athletics', dc: 15 },
              success: { text: '（待写）', dmgAll: '4d8', type: 'bludgeoning', applyAll: { cond: 'dazed', turns: 2 } },
              fail: { text: '（待写）', selfDmg: '2d8' },
            },
            {
              id: 'name', name: '喊他的名字', check: { skill: 'persuasion', dc: 15 },
              success: { text: '（待写）', dmgAll: '3d8', type: 'psychic', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '1d8' },
            },
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 60%', text: ['（待写）'] }, { when: 'foe 30%', text: ['（待写）'] }],
          fleeable: false, win: { text: ['（待写）'], goto: 'f_h_01' }, lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'f_h_01' },
        },
      },
      {
        text: '动手', if: 'var.h_step == 2 && !flag.h_x_bait && !flag.h_x_foot && !flag.h_x_teeth',
        effects: ['companion -ushka', 'companion -belgrak', 'companion -nixee', 'var h_step +1'],
        combat: {
          title: '火圈', intro: '（待写）', enemies: [{ id: 'gurzan_white', hpMult: 0.3 }],
          specials: [
            {
              id: 'name', name: '喊他的名字', check: { skill: 'persuasion', dc: 15 },
              success: { text: '（待写）', dmgAll: '3d8', type: 'psychic', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '1d8' },
            },
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 60%', text: ['（待写）'] }, { when: 'foe 30%', text: ['（待写）'] }],
          fleeable: false, win: { text: ['（待写）'], goto: 'f_h_01' }, lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'f_h_01' },
        },
      },
      // 第四步
      { text: '告诉他：还姓杜坎森，那是你父亲的姓', if: 'var.h_step == 3', result: ['（待写）'], goto: 'f_h_02' },
      { text: '告诉他：自己取一个', if: 'var.h_step == 3', effects: ['flag h_x_name_bear'], result: ['（待写）'], goto: 'f_h_02' },
      { text: '告诉他：跟我姓', if: 'var.h_step == 3', result: ['（待写）'], goto: 'f_h_02' },
    ],
  },
  f_h_02: {
    id: 'f_h_02', title: '那只手认得我', art: 'ev_looming_death', loc: '卡斯托纳斯白墙外 · 火圈', date: '1445年卡斯坦月1日',
    first: ['companion +ushka', { if: '!flag.belgrak_dead', then: ['companion +belgrak'] }, 'companion +nixee', 'var h_step =0'],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '回来', if: 'var.h_step == 0', effects: ['var h_step +1', 'flag f_voice'], result: ['（待写）'], goto: 'f_h_02' },
      { text: '松开他', if: 'var.h_step == 0', effects: ['var h_step +1', 'flag f_voice'], result: ['（待写）'], goto: 'f_h_02' },
      { text: '疼不疼', if: 'var.h_step == 0', effects: ['var h_step +1', 'flag f_voice'], result: ['（待写）'], goto: 'f_h_02' },
      { text: '放下', if: 'var.h_step == 0', effects: ['var h_step +1', 'flag f_voice'], result: ['（待写）'], goto: 'f_h_02' },
      // 第二步
      { text: '站着，朝他喊：我没收过你的信！', if: 'var.h_step == 1', result: ['（待写）'], goto: 'f_h_03' },
      { text: '冲到三个聋鼓手旁边，敲鼓！', if: 'var.h_step == 1', result: ['（待写）'], goto: 'f_h_03' },
      { text: '转身去推大酋长的车，从跪着的人中间推过去', if: 'var.h_step == 1', result: ['（待写）'], goto: 'f_h_03' },
      { text: '用鼓车上的号子喊他们起来', tag: '退潮的人', if: "var.h_step == 1 && origin == 'tide'", result: ['（待写）'], goto: 'f_h_03' },
    ],
  },
  f_h_03: {
    id: 'f_h_03', title: '我不是杜坎的儿子', art: 'ev_castellos_is_dead', loc: '卡斯托纳斯白墙外 · 火圈', date: '1445年卡斯坦月1日',
    first: ['var h_step =0'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '一只手攥住剑柄，一口气拔', if: 'var.h_step == 0', effects: ['item +corin_sword', 'var h_step +1'], result: ['（待写）'],
        combat: {
          title: '鸦王的嘴', intro: '（待写）', enemies: [{ id: 'crow_mouth' }], allies: [{ id: 'korgus_ally' }],
          beats: [
            { when: 'round 2', summon: [{ id: 'orc_berserker', n: 2, name: '跪昏了头的兽人' }], applyParty: { cond: 'slowed', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 50%', end: 'win', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'f_h_03' }, lose: { effects: ['damage 1d10'], text: ['（待写）'], goto: 'f_h_03' },
        },
      },
      {
        text: '叫声爹再拔', if: 'var.h_step == 0', effects: ['item +corin_sword', 'var h_step +1'], result: ['（待写）'],
        combat: {
          title: '鸦王的嘴', intro: '（待写）', enemies: [{ id: 'crow_mouth' }], allies: [{ id: 'korgus_ally' }],
          beats: [
            { when: 'round 2', summon: [{ id: 'orc_berserker', n: 2, name: '跪昏了头的兽人' }], applyParty: { cond: 'slowed', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 50%', end: 'win', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'f_h_03' }, lose: { effects: ['damage 1d10'], text: ['（待写）'], goto: 'f_h_03' },
        },
      },
      {
        text: '让乌什卡握住你的手一起拔', if: 'var.h_step == 0 && party.ushka', effects: ['item +corin_sword', 'var h_step +1'], result: ['（待写）'],
        combat: {
          title: '鸦王的嘴', intro: '（待写）', enemies: [{ id: 'crow_mouth' }], allies: [{ id: 'korgus_ally' }],
          beats: [
            { when: 'round 2', summon: [{ id: 'orc_berserker', n: 2, name: '跪昏了头的兽人' }], applyParty: { cond: 'slowed', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 50%', end: 'win', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'f_h_03' }, lose: { effects: ['damage 1d10'], text: ['（待写）'], goto: 'f_h_03' },
        },
      },
      // 第二步
      { text: '指着碎心者的老太太问他：她两个儿子都是听你的话死的，老大叫什么？', if: 'var.h_step == 1', result: ['（待写）'], goto: 'f_h_04' },
      { text: '问他：你正占着古尔赞的身子。他父亲在家里叫他什么？', if: 'var.h_step == 1', result: ['（待写）'], goto: 'f_h_04' },
      { text: '认账：我害死过三个人，有一个叫吉布。你害死了几万，你说一个出来', if: 'var.h_step == 1 && visited.a2h_04', result: ['（待写）'], goto: 'f_h_04' },
    ],
  },
  f_h_04: {
    id: 'f_h_04', title: '送他走', art: 'ev_dragon_fly', loc: '卡斯托纳斯白墙外 · 河滩', date: '1445年卡斯坦月1日',
    first: ['level 10', 'rest short', 'var h_step =0'],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '让奥特拉克把他自己那罐汤喝干', if: 'var.h_step == 0', effects: ['flag ottrac_dead', 'var h_step +1'], result: ['（待写）'], goto: 'f_h_04' },
      {
        text: '把三摞信挂在奥特拉克脖子上，去给他送过人的那些家干活', if: 'var.h_step == 0', effects: ['flag ottrac_jailed', 'var h_step +1'], result: ['（待写）'],
        goto: 'f_h_04',
      },
      // 第二步
      { text: '让洛朗走', if: 'var.h_step == 1', effects: ['flag laurens_walks', 'var h_step +1'], result: ['（待写）'], goto: 'f_h_04' },
      { text: '他求你动手，你动手', if: 'var.h_step == 1', effects: ['flag laurens_dead', 'var h_step +1'], result: ['（待写）'], goto: 'f_h_04' },
      // 第三步
      {
        text: '让多米尼克自己喊完十二营', if: 'var.h_step == 2',
        effects: [
          'flag dominic_placard',
          'var h_step +1',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
        ],
        result: ['（待写）'], goto: 'f_h_04',
      },
      {
        text: '替多米尼克把木牌摘下来：够了，去认认真真写一遍名字', if: 'var.h_step == 2',
        effects: [
          'var h_step +1',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
        ],
        result: ['（待写）'], goto: 'f_h_04',
      },
      // 第四步
      { text: '砍下去', if: 'var.h_step == 3', effects: ['flag gurzan_dead', 'var h_step +1'], result: ['（待写）'], goto: 'f_h_04' },
      { text: '走吧，别回头', if: 'var.h_step == 3', effects: ['flag gurzan_free', 'var h_step +1'], result: ['（待写）'], goto: 'f_h_04' },
      { text: '你活着还。六万人的春耕归你管', if: 'var.h_step == 3', effects: ['flag gurzan_marshal', 'var h_step +1'], result: ['（待写）'], goto: 'f_h_04' },
      // 第五步
      {
        text: '给你了，带走', if: 'var.h_step == 4', effects: ['flag korgus_burned', 'unflag korgus_here', 'quest q_korgus done', 'var h_step +1'],
        result: ['（待写）'], goto: 'f_h_04',
      },
      {
        text: '先问他：拿了想干什么', if: 'var.h_step == 4',
        effects: ['flag korgus_burned', 'unflag korgus_here', 'quest q_korgus done', 'var h_step +1'], result: ['（待写）'], goto: 'f_h_04',
      },
      {
        text: '打完欠的那一架', if: 'var.h_step == 4',
        effects: [
          'companion -ushka',
          'companion -belgrak',
          'companion -nixee',
          'flag korgus_fought',
          'flag korgus_burned',
          'unflag korgus_here',
          'quest q_korgus done',
          'var h_step +1',
        ],
        result: ['（待写）'],
        combat: {
          title: '欠的那一架', intro: '（待写）', enemies: [{ id: 'korgus_dead', hpMult: 0.3 }], beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false, noAwe: true,
          win: {
            effects: ['companion +ushka', { if: '!flag.belgrak_dead', then: ['companion +belgrak'] }, 'companion +nixee'], text: ['（待写）'],
            goto: 'f_h_04',
          },
          lose: {
            effects: ['companion +ushka', { if: '!flag.belgrak_dead', then: ['companion +belgrak'] }, 'companion +nixee'], text: ['（待写）'],
            goto: 'f_h_04',
          },
        },
      },
      { text: '按回自己肩上试一试', if: 'var.h_step == 4', once: true, result: ['（待写）'] },
      // 第六步
      { text: '把弓递给她：这次你来射', if: 'var.h_step == 5', result: ['（待写）'], goto: 'end_h' },
      { text: '你右手，她左手，一起拉这张弓', if: 'var.h_step == 5', result: ['（待写）'], goto: 'end_h' },
    ],
  },
  end_h: {
    id: 'end_h', title: '长者郡', chapter: '结局', art: 'ev_adventurers_estate', loc: '长者郡', date: '1445年春',
    enter: ['flag fin_h', 'quest q_h done'],
    ending: 'elderlan',
    text: ['（待写）'],
  },
};
