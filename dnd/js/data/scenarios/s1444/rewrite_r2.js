// s1444《送神》试炼的凡人改写《卡斯坦》和神的改写《诸神之王》。
// 骨架：正文都是“（待写）”，写手只改文字。选项、旗标、出口按 ROUTES.md 和 SCENES_*.md，改动见 ROUTES.md 末尾的“骨架说明”。
export const SCENES = {
  rw_t_01: {
    id: 'rw_t_01', title: '把人还给她', chapter: '改写 · 试炼', art: 'ev_the_heroine', loc: '试炼山 · 山顶，椅子前', date: '1445年卡斯坦月1日',
    first: ['level 9', 'rest long', 'world days =0'],
    text: ['（待写）'],
    choices: [
      { text: '掀开车上的布：哪个是真的，你们自己看', result: ['（待写）'], goto: 'rw_t_02' },
      { text: '朝两边各扔一块馅饼', result: ['（待写）'], goto: 'rw_t_02' },
      { text: '把罐子放进洛朗手里', result: ['（待写）'], goto: 'rw_t_02' },
      { text: '叫蓝牙把她的遗言当众念完', if: 'flag.brandoc_spoke', result: ['（待写）'], goto: 'rw_t_02' },
      { text: '跟洛朗说：我不恨你', if: 'flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', result: ['（待写）'], goto: 'rw_t_02' },
    ],
  },
  rw_t_02: {
    id: 'rw_t_02', title: '十二个人', art: 'ev_undead_army', loc: '试炼山 · 山顶，椅子前', date: '1445年卡斯坦月1日',
    first: [{ if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] }],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '问那个马尔科：你给他吹一段，他最爱听你吹的那段', if: '!flag.t_w02_b', effects: ['flag t_w02_b'], result: ['（待写）'],
        combat: {
          title: '十二个人', intro: '（待写）', enemies: [{ id: 'jar_dead', n: 5 }], allies: [{ id: 'laurens', hpMult: 0.5 }],
          beats: [{ when: 'round 2', dmgFoes: '4d6 slashing', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_t_02' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'rw_t_02' },
        },
      },
      {
        text: '冲他吼：你算错了！算错了就改', if: '!flag.t_w02_b', effects: ['flag t_w02_b'], result: ['（待写）'],
        combat: {
          title: '十二个人', intro: '（待写）', enemies: [{ id: 'jar_dead', n: 5 }], allies: [{ id: 'laurens', hpMult: 0.5 }],
          beats: [{ when: 'round 2', dmgFoes: '4d6 slashing', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_t_02' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'rw_t_02' },
        },
      },
      {
        text: '对洛朗说：她饶过你。我没有。你要是点头，我做鬼也天天坐在你床头', if: '!flag.t_w02_b', effects: ['flag t_w02_b'], result: ['（待写）'],
        combat: {
          title: '十二个人', intro: '（待写）', enemies: [{ id: 'jar_dead', n: 5 }], allies: [{ id: 'laurens', hpMult: 0.5 }],
          beats: [{ when: 'round 2', dmgFoes: '4d6 slashing', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_t_02' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'rw_t_02' },
        },
      },
      {
        text: '一剑砍翻那个假马尔科', if: '!flag.t_w02_b', check: { skill: 'athletics', dc: 15 }, effects: ['flag t_w02_b'],
        ok: {
          text: ['（待写）'],
          combat: {
            title: '十二个人', intro: '（待写）', enemies: [{ id: 'jar_dead', n: 5 }], allies: [{ id: 'laurens', hpMult: 0.5 }],
            beats: [{ when: 'round 2', dmgFoes: '4d6 slashing', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }], fleeable: false,
            win: { text: ['（待写）'], goto: 'rw_t_02' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'rw_t_02' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['damage 2d6'],
          combat: {
            title: '十二个人', intro: '（待写）', enemies: [{ id: 'jar_dead', n: 5 }], allies: [{ id: 'laurens', hpMult: 0.5 }],
            beats: [{ when: 'round 2', dmgFoes: '4d6 slashing', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }], fleeable: false,
            win: { text: ['（待写）'], goto: 'rw_t_02' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'rw_t_02' },
          },
        },
      },
      {
        text: '一把托住他的下巴，不让他点头', tag: '左手', if: '!flag.t_w02_b', effects: [{ if: '!is.god', then: ['world white +1'] }, 'flag t_w02_b'],
        result: ['（待写）'],
        combat: {
          title: '十二个人', intro: '（待写）', enemies: [{ id: 'jar_dead', n: 5 }], allies: [{ id: 'laurens', hpMult: 0.5 }],
          beats: [{ when: 'round 2', dmgFoes: '4d6 slashing', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_t_02' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'rw_t_02' },
        },
      },
      {
        text: '跟他说：他真能还你', if: '!flag.t_w02_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', effects: ['flag t_w02_b'],
        result: ['（待写）'], goto: 'rw_t_02',
      },
      // 第二步
      { text: '替他按住腿', if: 'flag.t_w02_b', effects: ['flag laurens_walks'], result: ['（待写）'], goto: 'rw_t_03' },
      { text: '背过身，挡住三路大军的眼睛', if: 'flag.t_w02_b', effects: ['flag laurens_walks'], result: ['（待写）'], goto: 'rw_t_03' },
      { text: '把那条木腿放在他旁边：这条才是你的', if: 'flag.t_w02_b', effects: ['flag laurens_walks'], result: ['（待写）'], goto: 'rw_t_03' },
    ],
  },
  rw_t_03: {
    id: 'rw_t_03', title: '有吃的吗', art: 'ev_priest_phantom', loc: '试炼山 · 北要塞大厅，封神大会', date: '1445年卡斯坦月1日',
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '冲里面喊：正主到了', if: '!flag.t_w03_b', effects: ['flag t_w03_b'], result: ['（待写）'], goto: 'rw_t_03' },
      { text: '你们问过她没有？', if: '!flag.t_w03_b', effects: ['flag t_w03_b'], result: ['（待写）'], goto: 'rw_t_03' },
      { text: '让一让，我身后这位饿了', if: '!flag.t_w03_b', effects: ['flag t_w03_b'], result: ['（待写）'], goto: 'rw_t_03' },
      {
        text: '一句话不说，把大门连门框一起拆下来，靠在墙上', tag: '左手', if: '!flag.t_w03_b',
        effects: [{ if: '!is.god', then: ['world white +1'] }, 'flag t_w03_b'], result: ['（待写）'], goto: 'rw_t_03',
      },
      {
        text: '接着投，我路过', if: '!flag.t_w03_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', effects: ['flag t_w03_b'],
        result: ['（待写）'], goto: 'rw_t_03',
      },
      // 第二步
      {
        text: '那就重新投。不赞成的举手', if: 'flag.t_w03_b',
        effects: ['flag rw_won', 'flag rw_t_won', 'world word =10', 'rep corintar +3', 'rep temples -1'], result: ['（待写）'], goto: 'rw_t_04',
      },
      {
        text: '走上台，把他的锤子拿过来，递给科琳', if: 'flag.t_w03_b',
        effects: ['flag rw_won', 'flag rw_t_won', 'world word =10', 'rep corintar +3', 'rep temples -1'], result: ['（待写）'], goto: 'rw_t_04',
      },
      {
        text: '问奥斯温：你要是她，你愿意叫三百个人跪着啃你的骨头吗', if: 'flag.t_w03_b',
        effects: ['flag rw_won', 'flag rw_t_won', 'world word =10', 'rep corintar +3', 'rep temples -1'], result: ['（待写）'], goto: 'rw_t_04',
      },
      {
        text: '把自己的手举起来：我是神，我反对', tag: '神', if: 'flag.t_w03_b && is.god',
        effects: ['flag rw_won', 'flag rw_t_won', 'world word =10', 'rep corintar +3', 'rep temples -1'], result: ['（待写）'], goto: 'rw_t_04',
      },
    ],
  },
  rw_t_04: {
    id: 'rw_t_04', title: '皇帝来了', art: 'ev_hre', loc: '试炼山 · 山顶平台', date: '1445年卡斯坦月1日',
    first: ['level 10'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '应战：来', if: '!flag.t_w04_b && !flag.t_w04_c', effects: ['flag t_w04_b'], result: ['（待写）'],
        combat: {
          title: '皇帝来了', intro: '（待写）', enemies: [{ id: 'lothane_iii' }],
          specials: [
            {
              id: 'hand', name: '用左手撑着地站起来，扯住他的披风', check: { skill: 'athletics', dc: 16 },
              success: { text: '（待写）', dmgAll: '6d8', type: 'bludgeoning', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '2d8' },
            },
          ],
          beats: [
            { when: 'round 2', applyParty: { cond: 'slowed', turns: 1 }, text: ['（待写）'] },
            { when: 'hero 40%', effects: ['heal 20'], text: ['（待写）'] },
            { when: 'foe 50%', end: 'win', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'rw_t_04' },
          lose: { effects: ['damage 2d6', 'flag t_w04_lost'], text: ['（待写）'], goto: 'rw_t_04' },
        },
      },
      {
        text: '先去按那块石头，说说你是怎么赢阿登的', if: '!flag.t_w04_b && !flag.t_w04_c', effects: ['flag t_w04_b'], result: ['（待写）'],
        combat: {
          title: '皇帝来了', intro: '（待写）', enemies: [{ id: 'lothane_iii' }],
          specials: [
            {
              id: 'hand', name: '用左手撑着地站起来，扯住他的披风', check: { skill: 'athletics', dc: 16 },
              success: { text: '（待写）', dmgAll: '6d8', type: 'bludgeoning', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '2d8' },
            },
          ],
          beats: [
            { when: 'round 2', applyParty: { cond: 'slowed', turns: 1 }, text: ['（待写）'] },
            { when: 'hero 40%', effects: ['heal 20'], text: ['（待写）'] },
            { when: 'foe 50%', end: 'win', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'rw_t_04' },
          lose: { effects: ['damage 2d6', 'flag t_w04_lost'], text: ['（待写）'], goto: 'rw_t_04' },
        },
      },
      {
        text: '把大公阿登的罐子举起来', if: '!flag.t_w04_b && !flag.t_w04_c', effects: ['flag t_w04_b'], result: ['（待写）'],
        combat: {
          title: '皇帝来了', intro: '（待写）', enemies: [{ id: 'lothane_iii' }],
          specials: [
            {
              id: 'hand', name: '用左手撑着地站起来，扯住他的披风', check: { skill: 'athletics', dc: 16 },
              success: { text: '（待写）', dmgAll: '6d8', type: 'bludgeoning', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '2d8' },
            },
          ],
          beats: [
            { when: 'round 2', applyParty: { cond: 'slowed', turns: 1 }, text: ['（待写）'] },
            { when: 'hero 40%', effects: ['heal 20'], text: ['（待写）'] },
            { when: 'foe 50%', end: 'win', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'rw_t_04' },
          lose: { effects: ['damage 2d6', 'flag t_w04_lost'], text: ['（待写）'], goto: 'rw_t_04' },
        },
      },
      {
        text: '科琳叼着馅饼要上，你伸手拦住：别动，这是我的椅子', if: '!flag.t_w04_b && !flag.t_w04_c', effects: ['flag t_w04_b'], result: ['（待写）'],
        combat: {
          title: '皇帝来了', intro: '（待写）', enemies: [{ id: 'lothane_iii' }],
          specials: [
            {
              id: 'hand', name: '用左手撑着地站起来，扯住他的披风', check: { skill: 'athletics', dc: 16 },
              success: { text: '（待写）', dmgAll: '6d8', type: 'bludgeoning', applyAll: { cond: 'dazed', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '2d8' },
            },
          ],
          beats: [
            { when: 'round 2', applyParty: { cond: 'slowed', turns: 1 }, text: ['（待写）'] },
            { when: 'hero 40%', effects: ['heal 20'], text: ['（待写）'] },
            { when: 'foe 50%', end: 'win', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'rw_t_04' },
          lose: { effects: ['damage 2d6', 'flag t_w04_lost'], text: ['（待写）'], goto: 'rw_t_04' },
        },
      },
      {
        text: '恭维他：陛下的决斗，天下闻名', if: '!flag.t_w04_b && !flag.t_w04_c && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话',
        effects: ['flag t_w04_b'], result: ['（待写）'], goto: 'rw_t_04',
      },
      // 第二步
      {
        text: '问他：阿登是谁杀的？', if: 'flag.t_w04_b && !flag.t_w04_c',
        effects: [
          'flag t_w04_c',
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
        ],
        result: ['（待写）'], goto: 'rw_t_04',
      },
      {
        text: '问他：你敢不敢再说一遍，是你决斗赢的？', if: 'flag.t_w04_b && !flag.t_w04_c',
        effects: [
          'flag t_w04_c',
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
        ],
        result: ['（待写）'], goto: 'rw_t_04',
      },
      {
        text: '不问，让大公自己问他', tag: '达梅里亚之子', if: "flag.t_w04_b && !flag.t_w04_c && origin == 'sons'",
        effects: [
          'flag t_w04_c',
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
        ],
        result: ['（待写）'], goto: 'rw_t_04',
      },
      {
        text: '不握他的手，自己爬起来，推车下山（故事到此结束）', if: 'flag.t_w04_b && !flag.t_w04_c && flag.t_w04_lost', effects: ['flag walked_away'], result: ['（待写）'],
        goto: 'end_cart',
      },
      // 第三步
      { text: '放他回去，告诉帝国他是怎么当上皇帝的', if: 'flag.t_w04_c', effects: ['flag rw_t_emp_home'], result: ['（待写）'], goto: 'rw_t_05' },
      { text: '留下。给波利劈柴', if: 'flag.t_w04_c', effects: ['flag rw_t_emp_stay'], result: ['（待写）'], goto: 'rw_t_05' },
      { text: '叫罗吉尔来定', if: 'flag.t_w04_c', effects: ['flag rw_t_emp_home'], result: ['（待写）'], goto: 'rw_t_05' },
    ],
  },
  rw_t_05: {
    id: 'rw_t_05', title: '椅子', art: 'ev_the_covenant', loc: '试炼山 · 山顶，椅子', date: '1445年卡斯坦月1日',
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '对鸦王说：你先站起来，给我让座', if: '!flag.t_w05_b && !flag.t_w05_c', effects: ['flag t_w05_b'], result: ['（待写）'], goto: 'rw_t_05' },
      { text: '一屁股坐到他身上', if: '!flag.t_w05_b && !flag.t_w05_c', effects: ['flag t_w05_b'], result: ['（待写）'], goto: 'rw_t_05' },
      { text: '先请科琳坐', if: '!flag.t_w05_b && !flag.t_w05_c', effects: ['flag t_w05_b'], result: ['（待写）'], goto: 'rw_t_05' },
      {
        text: '我不想坐，我就是上来看看', if: '!flag.t_w05_b && !flag.t_w05_c && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话',
        effects: ['flag t_w05_b'], result: ['（待写）'], goto: 'rw_t_05',
      },
      // 第二步
      {
        text: '第一道旨：把四千只罐子全打开', if: 'flag.t_w05_b && !flag.t_w05_c && !flag.jars_smashed',
        effects: [
          'flag t_w05_c',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
        ],
        result: ['（待写）'], goto: 'rw_t_05',
      },
      {
        text: '第一道旨：每个死人写对名字，送回家', if: 'flag.t_w05_b && !flag.t_w05_c',
        effects: [
          'flag t_w05_c',
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
        ],
        result: ['（待写）'], goto: 'rw_t_05',
      },
      // 第三步
      { text: '把奥特拉克扔下山', if: 'flag.t_w05_c', effects: ['flag ottrac_dead'], result: ['（待写）'], goto: 'rw_t_end' },
      { text: '把奥特拉克关起来，每天给他一碗他自己熬的汤', if: 'flag.t_w05_c', effects: ['flag ottrac_jailed'], result: ['（待写）'], goto: 'rw_t_end' },
    ],
  },
  rw_t_end: {
    id: 'rw_t_end', title: '卡斯坦', chapter: '结局', art: 'ev_the_covenant', loc: '试炼山 · 北要塞', date: '1445年卡斯坦月',
    enter: ['flag fin_rw_t', 'quest q_t done', 'quest q_korgus done'],
    ending: 'castan_again',
    text: ['（待写）'],
  },
  gd_t_01: {
    id: 'gd_t_01', title: '台阶', chapter: '神的改写 · 试炼', art: 'ev_big_star_in_sky', loc: '试炼山 · 通天的台阶',
    first: ['companion +garaele'],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '带上大酋长：你求了他二十年，去当面问他', if: '!flag.t_g01_b && is.god', effects: ['flag gd_t_korgus', 'flag t_g01_b'], result: ['（待写）'], goto: 'gd_t_01' },
      { text: '把石像扶起来：你跪够了，跟我走', if: '!flag.t_g01_b && is.god', effects: ['flag gd_t_golem', 'flag t_g01_b'], result: ['（待写）'], goto: 'gd_t_01' },
      { text: '谁也不叫，一个人先上', if: '!flag.t_g01_b && is.god', effects: ['flag t_g01_b'], result: ['（待写）'], goto: 'gd_t_01' },
      {
        text: '冲下面喊：我就上去看看风景', if: '!flag.t_g01_b && flag.t_oath && is.god', req: '!flag.t_oath', reqText: '誓石不让你说假话',
        effects: ['flag t_g01_b'], result: ['（待写）'], goto: 'gd_t_01',
      },
      // 第二步
      { text: '刻上自己的名字', if: 'flag.t_g01_b && is.god', result: ['（待写）'], goto: 'gd_t_02' },
      { text: '不刻。回过头，把前面的名字一个一个念出来：都起来，跟我一起上', if: 'flag.t_g01_b && is.god', effects: ['flag gd_t_climbers'], result: ['（待写）'], goto: 'gd_t_02' },
      { text: '一脚把刻刀踢下去：没有人要死在这一级', if: 'flag.t_g01_b && is.god', result: ['（待写）'], goto: 'gd_t_02' },
      {
        text: '回到一万人中间', if: '!is.god && flag.gd_from_a1', effects: ['unflag rt_h', 'unflag rt_t', 'unflag rt_c', 'unflag gd_from_a1'],
        goto: 'a1_18',
      },
      { text: '接着走原来的路', if: '!is.god && flag.gd_from_a2', goto: 'a2t_08' },
      { text: '回去打你的仗', if: '!is.god && flag.gd_from_f', goto: 'f_t_02' },
      { text: '回到决战前夜', if: '!is.god', goto: 'a3t_09' },
    ],
  },
  gd_t_02: {
    id: 'gd_t_02', title: '爹？', art: 'ev_god_fragment', loc: '众神的家',
    first: ['quest q_proof done', 'quest q_corin done'],
    text: ['（待写）'],
    choices: [
      { text: '不进去，拿那只手在门板上敲两下', result: ['（待写）'], goto: 'gd_t_03' },
      { text: '伸出一根手指，挨个点过去', result: ['（待写）'], goto: 'gd_t_03' },
      { text: '推开门，让他们看清楚：我不是你们的爹，他的手在我身上', result: ['（待写）'], goto: 'gd_t_03' },
      { text: '让大酋长冲门缝里喊：那二十年跟我说话的是谁？', if: 'flag.gd_t_korgus', result: ['（待写）'], goto: 'gd_t_03' },
      { text: '学神王的口气：是我，我回来了', if: 'flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', result: ['（待写）'], goto: 'gd_t_03' },
    ],
  },
  gd_t_03: {
    id: 'gd_t_03', title: '坐着的人', art: 'ev_castellos_is_dead', loc: '众神的家',
    text: ['（待写）'],
    choices: [
      { text: '不挡，一个一个听', result: ['（待写）'], goto: 'gd_t_04' },
      { text: '先答离得最近的那一个', result: ['（待写）'], goto: 'gd_t_04' },
      { text: '抓起一把，塞进每个神手里：都来干活', result: ['（待写）'], goto: 'gd_t_04' },
      { text: '让跟你上来的那些人自己去翻，翻到自己家里人写的', if: 'flag.gd_t_climbers', result: ['（待写）'], goto: 'gd_t_04' },
      { text: '问鸦王：你听过几个', result: ['（待写）'], goto: 'gd_t_04' },
      { text: '跪下：您辛苦了', if: 'flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', result: ['（待写）'], goto: 'gd_t_04' },
    ],
  },
  gd_t_04: {
    id: 'gd_t_04', title: '你站起来', art: 'ev_dragon_fly', loc: '众神的家',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '抓住他两边翅膀，把他按回椅子上', if: '!flag.t_g04_b', effects: ['flag t_g04_b'], result: ['（待写）'],
        combat: {
          title: '你站起来', intro: '（待写）', enemies: [{ id: 'crow_king' }],
          specials: [
            {
              id: 'wings', name: '抓住他两边翅膀，把他按回椅子上', check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', dmgAll: '8d8', type: 'bludgeoning' }, fail: { text: '（待写）', selfDmg: '1d6' },
            },
            {
              id: 'plume', name: '拔一根羽毛，念一个他害死的人的名字', check: { skill: 'sleight', dc: 12 },
              success: { text: '（待写）', dmgAll: '8d8', type: 'psychic' }, fail: { text: '（待写）', selfDmg: '1d6' },
            },
            {
              id: 'prayers', name: '踹倒那座祷告山', check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', dmgAll: '6d8', type: 'force', applyAll: { cond: 'blinded', turns: 2 } },
              fail: { text: '（待写）', selfDmg: '1d6' },
            },
            { id: 'curse', name: '叫大酋长骂他', success: { text: '（待写）', dmgAll: '6d8', type: 'psychic' } },
          ],
          beats: [{ when: 'foe 70%', text: ['（待写）'] }, { when: 'foe 40%', text: ['（待写）'] }, { when: 'foe 10%', text: ['（待写）'] }],
          fleeable: false, noAwe: true, win: { text: ['（待写）'], goto: 'gd_t_04' }, lose: { text: ['（待写）'], goto: 'gd_t_04' },
        },
      },
      {
        text: '拔羽毛，拔一根念一个他害死的人的名字', if: '!flag.t_g04_b', effects: ['flag t_g04_b'], result: ['（待写）'],
        combat: {
          title: '你站起来', intro: '（待写）', enemies: [{ id: 'crow_king' }],
          specials: [
            {
              id: 'wings', name: '抓住他两边翅膀，把他按回椅子上', check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', dmgAll: '8d8', type: 'bludgeoning' }, fail: { text: '（待写）', selfDmg: '1d6' },
            },
            {
              id: 'plume', name: '拔一根羽毛，念一个他害死的人的名字', check: { skill: 'sleight', dc: 12 },
              success: { text: '（待写）', dmgAll: '8d8', type: 'psychic' }, fail: { text: '（待写）', selfDmg: '1d6' },
            },
            {
              id: 'prayers', name: '踹倒那座祷告山', check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', dmgAll: '6d8', type: 'force', applyAll: { cond: 'blinded', turns: 2 } },
              fail: { text: '（待写）', selfDmg: '1d6' },
            },
            { id: 'curse', name: '叫大酋长骂他', success: { text: '（待写）', dmgAll: '6d8', type: 'psychic' } },
          ],
          beats: [{ when: 'foe 70%', text: ['（待写）'] }, { when: 'foe 40%', text: ['（待写）'] }, { when: 'foe 10%', text: ['（待写）'] }],
          fleeable: false, noAwe: true, win: { text: ['（待写）'], goto: 'gd_t_04' }, lose: { text: ['（待写）'], goto: 'gd_t_04' },
        },
      },
      {
        text: '一脚踹倒那座没人拆过的祷告山', if: '!flag.t_g04_b', effects: ['flag t_g04_b'], result: ['（待写）'],
        combat: {
          title: '你站起来', intro: '（待写）', enemies: [{ id: 'crow_king' }],
          specials: [
            {
              id: 'wings', name: '抓住他两边翅膀，把他按回椅子上', check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', dmgAll: '8d8', type: 'bludgeoning' }, fail: { text: '（待写）', selfDmg: '1d6' },
            },
            {
              id: 'plume', name: '拔一根羽毛，念一个他害死的人的名字', check: { skill: 'sleight', dc: 12 },
              success: { text: '（待写）', dmgAll: '8d8', type: 'psychic' }, fail: { text: '（待写）', selfDmg: '1d6' },
            },
            {
              id: 'prayers', name: '踹倒那座祷告山', check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', dmgAll: '6d8', type: 'force', applyAll: { cond: 'blinded', turns: 2 } },
              fail: { text: '（待写）', selfDmg: '1d6' },
            },
            { id: 'curse', name: '叫大酋长骂他', success: { text: '（待写）', dmgAll: '6d8', type: 'psychic' } },
          ],
          beats: [{ when: 'foe 70%', text: ['（待写）'] }, { when: 'foe 40%', text: ['（待写）'] }, { when: 'foe 10%', text: ['（待写）'] }],
          fleeable: false, noAwe: true, win: { text: ['（待写）'], goto: 'gd_t_04' }, lose: { text: ['（待写）'], goto: 'gd_t_04' },
        },
      },
      {
        text: '叫大酋长骂他', if: '!flag.t_g04_b', effects: ['flag t_g04_b'], result: ['（待写）'],
        combat: {
          title: '你站起来', intro: '（待写）', enemies: [{ id: 'crow_king' }],
          specials: [
            {
              id: 'wings', name: '抓住他两边翅膀，把他按回椅子上', check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', dmgAll: '8d8', type: 'bludgeoning' }, fail: { text: '（待写）', selfDmg: '1d6' },
            },
            {
              id: 'plume', name: '拔一根羽毛，念一个他害死的人的名字', check: { skill: 'sleight', dc: 12 },
              success: { text: '（待写）', dmgAll: '8d8', type: 'psychic' }, fail: { text: '（待写）', selfDmg: '1d6' },
            },
            {
              id: 'prayers', name: '踹倒那座祷告山', check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', dmgAll: '6d8', type: 'force', applyAll: { cond: 'blinded', turns: 2 } },
              fail: { text: '（待写）', selfDmg: '1d6' },
            },
            { id: 'curse', name: '叫大酋长骂他', success: { text: '（待写）', dmgAll: '6d8', type: 'psychic' } },
          ],
          beats: [{ when: 'foe 70%', text: ['（待写）'] }, { when: 'foe 40%', text: ['（待写）'] }, { when: 'foe 10%', text: ['（待写）'] }],
          fleeable: false, noAwe: true, win: { text: ['（待写）'], goto: 'gd_t_04' }, lose: { text: ['（待写）'], goto: 'gd_t_04' },
        },
      },
      // 第二步
      {
        text: '掐死他', if: 'flag.t_g04_b', effects: ['flag gd_t_kaz_dead', 'flag gd_won', 'flag gd_t_won', 'world word =10'], result: ['（待写）'],
        goto: 'gd_t_05',
      },
      {
        text: '塞进罐子里，盖上', if: 'flag.t_g04_b', effects: ['flag gd_t_kaz_jar', 'flag gd_won', 'flag gd_t_won', 'world word =10'],
        result: ['（待写）'], goto: 'gd_t_05',
      },
      {
        text: '把他埋在他父亲旁边，挨着', if: 'flag.t_g04_b', effects: ['flag gd_t_kaz_home', 'flag gd_won', 'flag gd_t_won', 'world word =10'],
        result: ['（待写）'], goto: 'gd_t_05',
      },
      {
        text: '跟他说：没关系，我不怪你', if: 'flag.t_g04_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话',
        effects: ['flag gd_won', 'flag gd_t_won', 'world word =10'], result: ['（待写）'], goto: 'gd_t_05',
      },
    ],
  },
  gd_t_05: {
    id: 'gd_t_05', title: '一张病床', art: 'ev_piety', loc: '卡斯托纳斯 · 下城',
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '拽住不放，跟奈拉特一人拽一只手', if: '!flag.t_g05_b', effects: ['flag t_g05_b'], result: ['（待写）'], goto: 'gd_t_05' },
      { text: '把他的簿子拿过来，撕掉那一页', if: '!flag.t_g05_b', effects: ['flag t_g05_b'], result: ['（待写）'], goto: 'gd_t_05' },
      { text: '问奈拉特：你多久没歇过了？明天歇一天', if: '!flag.t_g05_b', effects: ['flag t_g05_b'], result: ['（待写）'], goto: 'gd_t_05' },
      { text: '跟那个母亲说：一命换一命这条规矩，从今天起没有了', if: '!flag.t_g05_b', effects: ['flag t_g05_b'], result: ['（待写）'], goto: 'gd_t_05' },
      {
        text: '哄她：你儿子一声都没哭', if: '!flag.t_g05_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', effects: ['flag t_g05_b'],
        result: ['（待写）'], goto: 'gd_t_05',
      },
      // 第二步
      {
        text: '捞他，先让他游一会儿', if: 'flag.t_g05_b',
        effects: [
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
        ],
        result: ['（待写）'], goto: 'gd_t_end',
      },
      {
        text: '捞上来，叫他推一天尸车，翻了自己一具一具捡', if: 'flag.t_g05_b',
        effects: [
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
        ],
        result: ['（待写）'], goto: 'gd_t_end',
      },
      {
        text: '回他：我没听见', if: 'flag.t_g05_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话',
        effects: [
          { if: "origin == 'corintar' && !flag.own_done", then: ['flag own_done', 'quest q_o_corintar stage 3', 'quest q_o_corintar done'] },
          { if: "origin == 'sons' && !flag.own_done", then: ['flag own_done', 'quest q_o_sons stage 3', 'quest q_o_sons done'] },
          { if: "origin == 'wex' && !flag.own_done", then: ['flag own_done', 'quest q_o_wex stage 3', 'quest q_o_wex done'] },
          { if: "origin == 'grudge' && !flag.own_done", then: ['flag own_done', 'quest q_o_grudge stage 3', 'quest q_o_grudge done'] },
          { if: "origin == 'tide' && !flag.own_done", then: ['flag own_done', 'quest q_o_tide stage 3', 'quest q_o_tide done'] },
        ],
        result: ['（待写）'], goto: 'gd_t_end',
      },
    ],
  },
  gd_t_end: {
    id: 'gd_t_end', title: '诸神之王', chapter: '结局', art: 'ev_big_star_in_sky', loc: '众神的家', date: '1445年春',
    enter: ['flag fin_gd_t', 'quest q_t done', 'quest q_korgus done'],
    ending: 'king_of_gods',
    text: ['（待写）'],
  },
};
