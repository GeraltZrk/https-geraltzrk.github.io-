// s1444《送神》第二幕，试炼：上山。
// 骨架：正文都是“（待写）”，写手只改文字。选项、旗标、出口按 ROUTES.md 和 SCENES_*.md，改动见 ROUTES.md 末尾的“骨架说明”。
export const SCENES = {
  a2t_01: {
    id: 'a2t_01', title: '誓石亮了', chapter: '第二幕 · 试炼', art: 'ev_high_temple_in_distance', loc: '试炼山 · 山脚，誓石', date: '1444年奈拉月23日',
    first: [
      'world days =39',
      'companion -ushka',
      'companion -nixee',
      'companion +garaele',
      'companion +belgrak',
      'companion +tan',
      'quest q_proof done',
      'quest q_t start',
    ],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '大酋长是我杀的', if: '!flag.t01_b', effects: ['rep companies +1', 'flag t01_b', 'flag t_oath', 'world word +1', 'codex oathstone'],
        result: ['（待写）'], goto: 'a2t_01',
      },
      {
        text: '我叫{pc}，我是来当皇帝的', if: '!flag.t01_b',
        effects: ['rep throne -1', 'flag t01_b', 'flag t_oath', 'world word +1', 'codex oathstone'], result: ['（待写）'], goto: 'a2t_01',
      },
      {
        text: '科琳是洛朗杀的', if: '!flag.t01_b',
        effects: ['flag t_said_laurens', 'rep corintar -1', 'world word +1', 'flag t01_b', 'flag t_oath', 'world word +1', 'codex oathstone'],
        result: ['（待写）'], goto: 'a2t_01',
      },
      {
        text: '我怕得要命，我还是要上去', if: '!flag.t01_b',
        effects: ['approval tan +1', 'flag t01_b', 'flag t_oath', 'world word +1', 'codex oathstone'], result: ['（待写）'], goto: 'a2t_01',
      },
      // 第二步
      { text: '冲洛朗喊：你自己的手呢？按啊', if: 'flag.t01_b', effects: ['approval belgrak +1'], result: ['（待写）'], goto: 'a2t_02' },
      {
        text: '不管他，趁他们喝彩先跑上山', if: 'flag.t01_b', check: { skill: 'athletics', dc: 13 }, ok: { text: ['（待写）'], goto: 'a2t_02' },
        fail: { text: ['（待写）'], effects: ['damage 1d6'], goto: 'a2t_02' },
      },
      { text: '蹲下来问罐子里的死人：你叫什么', if: 'flag.t01_b', result: ['（待写）'], goto: 'a2t_02' },
      { text: '冲八千人喊：我一点都不怕他', if: 'flag.t01_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', result: ['（待写）'], goto: 'a2t_02' },
    ],
  },
  a2t_02: {
    id: 'a2t_02', title: '听见了，别喊了', art: 'ev_far_and_wide', loc: '试炼山 · 第一道试炼，山门', date: '1444年奈拉月24日',
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '开门！我是来当皇帝的！', if: '!flag.t02_b', effects: ['flag t02_b'], result: ['（待写）'], goto: 'a2t_02' },
      { text: '科琳是被人捅死的！', if: '!flag.t02_b', effects: ['world word +1', 'flag t02_b'], result: ['（待写）'], goto: 'a2t_02' },
      { text: '我是推尸车的！你们的人死在外面，都是我拉回来的！', if: '!flag.t02_b', effects: ['rep companies +1', 'flag t02_b'], result: ['（待写）'], goto: 'a2t_02' },
      { text: '圣手有令，速速应答！', if: '!flag.t02_b && flag.holy_used', effects: ['flag t02_b'], result: ['（待写）'], goto: 'a2t_02' },
      {
        text: '洛朗让我替他喊的！', if: '!flag.t02_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', effects: ['flag t02_b'],
        result: ['（待写）'], goto: 'a2t_02',
      },
      // 第二步
      { text: '接着喊，喊到哑为止', if: 'flag.t02_b', effects: ['damage 1d4', 'flag t_cook', 'codex north_garrison'], result: ['（待写）'], goto: 'a2t_03' },
      { text: '把大酋长的头扶起来，让他喊', if: 'flag.t02_b', effects: ['flag t_cook', 'codex north_garrison'], result: ['（待写）'], goto: 'a2t_03' },
      {
        text: '捡根骨头敲铁锅，边敲边喊饿了', if: 'flag.t02_b', check: { skill: 'performance', dc: 12 }, effects: ['flag t_cook', 'codex north_garrison'],
        ok: { text: ['（待写）'], goto: 'a2t_03' }, fail: { text: ['（待写）'], goto: 'a2t_03' },
      },
      {
        text: '不喊了，坐下来，对着山小声说一句：有人吗，我好累', if: 'flag.t02_b', effects: ['approval garaele +1', 'flag t_cook', 'codex north_garrison'],
        result: ['（待写）'], goto: 'a2t_03',
      },
    ],
  },
  a2t_03: {
    id: 'a2t_03', title: '谁家的石头', art: 'ev_wex_precipice', loc: '试炼山 · 第二道试炼，石堆', date: '1444年奈拉月26日',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '抱起一块兽人的石头', if: '!flag.t03_b', effects: ['flag t_map_orc', 'rep clans +2', 'rep league -2', 'flag t03_b', 'world word +1'],
        result: ['（待写）'], goto: 'a2t_03',
      },
      {
        text: '抱起一块人类的石头', if: '!flag.t03_b',
        effects: ['flag t_map_human', 'rep corintar +1', 'approval garaele -2', 'flag t03_b', 'world word +1'], result: ['（待写）'],
        goto: 'a2t_03',
      },
      {
        text: '捡一块什么也没刻的：不分哪家，都算', if: '!flag.t03_b',
        effects: ['flag t_map_one', 'rep league -3', 'rep throne -1', 'flag t03_b', 'world word +1'], result: ['（待写）'], goto: 'a2t_03',
      },
      {
        text: '跟他们保证：你们的石头，我都带上去', if: '!flag.t03_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话',
        effects: ['flag t03_b', 'world word +1'], result: ['（待写）'], goto: 'a2t_03',
      },
      // 第二步
      {
        text: '把石头顶在头上当盔，踩着他们的肩膀往上爬', if: 'flag.t03_b', check: { skill: 'athletics', dc: 14 }, ok: { text: ['（待写）'], goto: 'a2t_04' },
        fail: { text: ['（待写）'], effects: ['damage 2d6'], goto: 'a2t_04' },
      },
      {
        text: '冲冈瑟的兵喊：你们团长收了两家的钱，一家也没跟你们说', if: 'flag.t03_b', check: { skill: 'insight', dc: 13 }, ok: { text: ['（待写）'], goto: 'a2t_04' },
        fail: { text: ['（待写）'], effects: ['damage 1d8'], goto: 'a2t_04' },
      },
      {
        text: '一手抱石头，一手拿剑，自己上', if: 'flag.t03_b', result: ['（待写）'],
        combat: {
          title: '谁家的石头', intro: '（待写）', enemies: [{ id: 'morningstar_young', n: 2 }, { id: 'thug', n: 2, name: '领主的打手' }],
          beats: [{ when: 'round 2', dmgFoes: '2d6 slashing', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a2t_04' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2t_04' },
        },
      },
      { text: '站在堆脚下，把石头扔上去', tag: '左手', if: 'flag.t03_b', effects: [{ if: '!is.god', then: ['world white +1'] }], result: ['（待写）'], goto: 'a2t_04' },
    ],
  },
  a2t_04: {
    id: 'a2t_04', title: '先站起来的是腿', art: 'ev_dark_forest', loc: '试炼山 · 第三道试炼到第五道的路上', date: '1444年奈拉月29日',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '我要抓你', if: '!flag.t04_b', effects: ['flag t04_b'], result: ['（待写）'],
        combat: {
          title: '先站起来的是腿', intro: '（待写）', enemies: [{ id: 'laurens_white', hpMult: 0.6 }],
          beats: [
            { when: 'foe 0%', even_if_dead: true, healFoe: '5d10', text: ['（待写）'] },
            { when: 'foe 0%', even_if_dead: true, healFoe: '4d10', text: ['（待写）'] },
            { when: 'foe 0%', even_if_dead: true, end: 'win', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'a2t_04' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2t_04' },
        },
      },
      {
        text: '不答话，一脚把火堆踢到他脸上', if: '!flag.t04_b', check: { skill: 'sleight', dc: 13 }, effects: ['flag t04_b'],
        ok: {
          text: ['（待写）'],
          combat: {
            title: '先站起来的是腿', intro: '（待写）', enemies: [{ id: 'laurens_white', hpMult: 0.6 }],
            beats: [
              { when: 'foe 0%', even_if_dead: true, healFoe: '5d10', text: ['（待写）'] },
              { when: 'foe 0%', even_if_dead: true, healFoe: '4d10', text: ['（待写）'] },
              { when: 'foe 0%', even_if_dead: true, end: 'win', text: ['（待写）'] },
            ],
            fleeable: false, win: { text: ['（待写）'], goto: 'a2t_04' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2t_04' },
          },
        },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '先站起来的是腿', intro: '（待写）', enemies: [{ id: 'laurens_white', hpMult: 0.6 }],
            beats: [
              { when: 'foe 0%', even_if_dead: true, healFoe: '5d10', text: ['（待写）'] },
              { when: 'foe 0%', even_if_dead: true, healFoe: '4d10', text: ['（待写）'] },
              { when: 'foe 0%', even_if_dead: true, end: 'win', text: ['（待写）'] },
            ],
            fleeable: false, win: { text: ['（待写）'], goto: 'a2t_04' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2t_04' },
          },
        },
      },
      {
        text: '问他：磨剑的时候你想没想过捅我', if: '!flag.t04_b', effects: ['flag t04_b'], result: ['（待写）'],
        combat: {
          title: '先站起来的是腿', intro: '（待写）', enemies: [{ id: 'laurens_white', hpMult: 0.6 }],
          beats: [
            { when: 'foe 0%', even_if_dead: true, healFoe: '5d10', text: ['（待写）'] },
            { when: 'foe 0%', even_if_dead: true, healFoe: '4d10', text: ['（待写）'] },
            { when: 'foe 0%', even_if_dead: true, end: 'win', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'a2t_04' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2t_04' },
        },
      },
      {
        text: '答应他：我不往上走了', if: '!flag.t04_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', effects: ['flag t04_b'],
        result: ['（待写）'],
        combat: {
          title: '先站起来的是腿', intro: '（待写）', enemies: [{ id: 'laurens_white', hpMult: 0.6 }],
          beats: [
            { when: 'foe 0%', even_if_dead: true, healFoe: '5d10', text: ['（待写）'] },
            { when: 'foe 0%', even_if_dead: true, healFoe: '4d10', text: ['（待写）'] },
            { when: 'foe 0%', even_if_dead: true, end: 'win', text: ['（待写）'] },
          ],
          fleeable: false, win: { text: ['（待写）'], goto: 'a2t_04' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2t_04' },
        },
      },
      // 第二步
      { text: '抱住那条腿，把他拽回来', if: 'flag.t04_b', result: ['（待写）'], goto: 'a2t_05' },
      {
        text: '趁他昏着，割他腰上的罐子', if: 'flag.t04_b', check: { skill: 'sleight', dc: 15 }, ok: { text: ['（待写）'], goto: 'a2t_05' },
        fail: { text: ['（待写）'], effects: ['damage 1d8'], goto: 'a2t_05' },
      },
      { text: '一剑砍他的脖子', if: 'flag.t04_b', result: ['（待写）'], goto: 'a2t_05' },
      { text: '解下皮带，把那条腿绑在树上', if: 'flag.t04_b', result: ['（待写）'], goto: 'a2t_05' },
      { text: '对他说：它就走了两步', if: 'flag.t04_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', result: ['（待写）'], goto: 'a2t_05' },
    ],
  },
  a2t_05: {
    id: 'a2t_05', title: '别拜我', art: 'ev_the_heroine', loc: '试炼山 · 第六道试炼，灰烬坑', date: '1444年真霜月2日',
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '问那只手：你在哪', if: '!flag.t05_b', effects: ['flag t_boots', 'flag t05_b'], result: ['（待写）'], goto: 'a2t_05' },
      { text: '问那只手：谁捅的你', if: '!flag.t05_b', effects: ['flag t05_b'], result: ['（待写）'], goto: 'a2t_05' },
      { text: '问那只手：你要什么', if: '!flag.t05_b', effects: ['approval tan +1', 'flag t05_b'], result: ['（待写）'], goto: 'a2t_05' },
      { text: '告诉她：再撑几天，我去接你', if: '!flag.t05_b', effects: ['damage 1', 'flag t05_b'], result: ['（待写）'], goto: 'a2t_05' },
      {
        text: '骗她：大家都好着呢，没人拜你', if: '!flag.t05_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', effects: ['flag t05_b'],
        result: ['（待写）'], goto: 'a2t_05',
      },
      // 第二步
      { text: '伸手扶蓝牙起来', if: 'flag.t05_b', effects: ['flag tusk_knelt', 'rep corintar +3', 'world word +1'], result: ['（待写）'], goto: 'a2t_06' },
      {
        text: '叫蓝牙大点声，再说一遍', if: 'flag.t05_b', effects: ['rep companies +2', 'flag tusk_knelt', 'rep corintar +3', 'world word +1'],
        result: ['（待写）'], goto: 'a2t_06',
      },
      {
        text: '告诉蓝牙：她说别拜她。你也别拜我，起来', if: 'flag.t05_b', effects: ['rep temples -1', 'flag tusk_knelt', 'rep corintar +3', 'world word +1'],
        result: ['（待写）'], goto: 'a2t_06',
      },
      { text: '问蓝牙：剑呢', if: 'flag.t05_b', effects: ['flag tusk_knelt', 'rep corintar +3', 'world word +1'], result: ['（待写）'], goto: 'a2t_06' },
    ],
  },
  a2t_06: {
    id: 'a2t_06', title: '背他上山', art: 'ev_undead_army', loc: '试炼山 · 第八道试炼，雪坡', date: '1444年真霜月5日',
    first: ['flag arm_truth', 'codex kings_limbs', 'quest q_korgus stage 2', 'codex ashen_skies'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '拿绳子把大酋长的两只手绑在胸前，背着他跑', if: '!flag.t06_b', check: { skill: 'athletics', dc: 14 }, effects: ['flag t06_b'],
        ok: { text: ['（待写）'], goto: 'a2t_06' }, fail: { text: ['（待写）'], effects: ['damage 2d6'], goto: 'a2t_06' },
      },
      { text: '让他骂古尔赞，拖住他们', if: '!flag.t06_b', effects: ['rep clans +1', 'flag t06_b'], result: ['（待写）'], goto: 'a2t_06' },
      { text: '冲古尔赞喊实话：你父亲醒着，是他自己要上山', if: '!flag.t06_b', effects: ['flag t06_b'], result: ['（待写）'], goto: 'a2t_06' },
      { text: '把大酋长放下来，坐在雪地里等他们', if: '!flag.t06_b', effects: ['approval ushka +1', 'flag t06_b'], result: ['（待写）'], goto: 'a2t_06' },
      {
        text: '喊：别追了，你父亲早掉下山了！', if: '!flag.t06_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', effects: ['flag t06_b'],
        result: ['（待写）'], goto: 'a2t_06',
      },
      // 第二步
      { text: '回身空手接住飞来的斧子', tag: '左手', if: 'flag.t06_b', effects: [{ if: '!is.god', then: ['world white +1'] }], result: ['（待写）'], goto: 'a2t_07' },
      {
        text: '抱着大酋长往旁边滚', if: 'flag.t06_b', check: { skill: 'acrobatics', dc: 14 }, ok: { text: ['（待写）'], goto: 'a2t_07' },
        fail: { text: ['（待写）'], effects: ['damage 2d8'], goto: 'a2t_07' },
      },
      { text: '转过去，让大酋长胸口的剑柄去挡', if: 'flag.t06_b', result: ['（待写）'], goto: 'a2t_07' },
    ],
  },
  a2t_07: {
    id: 'a2t_07', title: '第九道', art: 'ev_necorin', loc: '试炼山 · 山顶平台', date: '1444年真霜月7日',
    first: ['level 5', 'rest long', 'world days =25'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '直接上', if: '!flag.t07_b', effects: ['flag t07_b'], result: ['（待写）'],
        combat: {
          title: '第九道', intro: '（待写）', enemies: [{ id: 'golem_ninth' }],
          specials: [
            {
              id: 'wall', name: '诱它把矛捅进石屋的墙', check: { skill: 'performance', dc: 13 },
              success: { text: '（待写）', dmgAll: '4d8', type: 'bludgeoning', applyAll: { cond: 'restrained', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
            { id: 'curse', name: '让大酋长骂它', success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } } },
            {
              id: 'climb', name: '爬到它背上', check: { skill: 'athletics', dc: 14 }, success: { text: '（待写）', dmgAll: '5d8', type: 'bludgeoning' },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
          ],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }, { when: 'foe 20%', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a2t_07' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2t_07' },
        },
      },
      {
        text: '先给它鞠一躬', if: '!flag.t07_b', effects: ['flag t07_b'], result: ['（待写）'],
        combat: {
          title: '第九道', intro: '（待写）', enemies: [{ id: 'golem_ninth' }],
          specials: [
            {
              id: 'wall', name: '诱它把矛捅进石屋的墙', check: { skill: 'performance', dc: 13 },
              success: { text: '（待写）', dmgAll: '4d8', type: 'bludgeoning', applyAll: { cond: 'restrained', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
            { id: 'curse', name: '让大酋长骂它', success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } } },
            {
              id: 'climb', name: '爬到它背上', check: { skill: 'athletics', dc: 14 }, success: { text: '（待写）', dmgAll: '5d8', type: 'bludgeoning' },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
          ],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }, { when: 'foe 20%', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a2t_07' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2t_07' },
        },
      },
      {
        text: '让大酋长骂它', if: '!flag.t07_b', effects: ['flag t07_b'], result: ['（待写）'],
        combat: {
          title: '第九道', intro: '（待写）', enemies: [{ id: 'golem_ninth' }],
          specials: [
            {
              id: 'wall', name: '诱它把矛捅进石屋的墙', check: { skill: 'performance', dc: 13 },
              success: { text: '（待写）', dmgAll: '4d8', type: 'bludgeoning', applyAll: { cond: 'restrained', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
            { id: 'curse', name: '让大酋长骂它', success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } } },
            {
              id: 'climb', name: '爬到它背上', check: { skill: 'athletics', dc: 14 }, success: { text: '（待写）', dmgAll: '5d8', type: 'bludgeoning' },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
          ],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }, { when: 'foe 20%', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a2t_07' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2t_07' },
        },
      },
      {
        text: '石像，起来，陪我上去', tag: '神', if: '!flag.t07_b && is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_a2', 'flag t_golem', 'flag t07_b'],
        result: ['（待写）'], goto: 'gd_t_01',
      },
      {
        text: '告诉它：我就是杜坎森', if: '!flag.t07_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', effects: ['flag t07_b'],
        result: ['（待写）'],
        combat: {
          title: '第九道', intro: '（待写）', enemies: [{ id: 'golem_ninth' }],
          specials: [
            {
              id: 'wall', name: '诱它把矛捅进石屋的墙', check: { skill: 'performance', dc: 13 },
              success: { text: '（待写）', dmgAll: '4d8', type: 'bludgeoning', applyAll: { cond: 'restrained', turns: 1 } },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
            { id: 'curse', name: '让大酋长骂它', success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } } },
            {
              id: 'climb', name: '爬到它背上', check: { skill: 'athletics', dc: 14 }, success: { text: '（待写）', dmgAll: '5d8', type: 'bludgeoning' },
              fail: { text: '（待写）', selfDmg: '2d6' },
            },
          ],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }, { when: 'foe 20%', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a2t_07' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2t_07' },
        },
      },
      // 第二步
      { text: '对它说：跪到我死', if: 'flag.t07_b', effects: ['flag t_golem', 'rep companies +2', 'world word +1'], result: ['（待写）'], goto: 'a2t_08' },
      {
        text: '对它说：你起来吧，怪累的', if: 'flag.t07_b', effects: ['approval tan +1', 'flag t_golem', 'rep companies +2', 'world word +1'],
        result: ['（待写）'], goto: 'a2t_08',
      },
      {
        text: '我要是死了，你就去守着那把椅子，别让人坐', if: 'flag.t07_b', effects: ['flag t_golem', 'rep companies +2', 'world word +1'], result: ['（待写）'],
        goto: 'a2t_08',
      },
    ],
  },
  a2t_08: {
    id: 'a2t_08', title: '那九个字', art: 'ev_female_spy', loc: '试炼山 · 北要塞', date: '1444年真霜月8日',
    first: [{ if: '!flag.t_golem', then: ['flag t_golem'] }],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '骂她，骂到嗓子哑', if: '!flag.t08_b', effects: ['approval garaele +1', 'flag garaele_told', 'flag t08_b'], result: ['（待写）'], goto: 'a2t_08' },
      { text: '问她：为什么瞒到今天', if: '!flag.t08_b', effects: ['flag garaele_told', 'flag t08_b'], result: ['（待写）'], goto: 'a2t_08' },
      {
        text: '把笔塞给加莱尔：写真的，现在就写', if: '!flag.t08_b', effects: ['flag t_truepage', 'approval garaele +2', 'flag garaele_told', 'flag t08_b'],
        result: ['（待写）'], goto: 'a2t_08',
      },
      {
        text: '说实话：我恨你这只手。你要是走了，我更恨', if: '!flag.t08_b', req: 'approval.garaele >= 1', reqText: '加莱尔跟你还没有熟到这一步',
        effects: ['flag garaele_told', 'flag garaele_love', 'flag t08_b'], result: ['（待写）'], goto: 'a2t_08',
      },
      {
        text: '说：没关系，我早忘了', if: '!flag.t08_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话',
        effects: ['flag garaele_told', 'flag t08_b'], result: ['（待写）'], goto: 'a2t_08',
      },
      // 第二步
      {
        text: '坐着锅盖从雪坡上一路滑下去，把她扑倒', if: 'flag.t08_b', check: { skill: 'acrobatics', dc: 14 }, ok: { text: ['（待写）'], goto: 'a2t_09' },
        fail: { text: ['（待写）'], effects: ['damage 2d6'], goto: 'a2t_09' },
      },
      { text: '躺进尸车，蒙上白布，叫贝尔格拉克把你推到刺客跟前', if: 'flag.t08_b', result: ['（待写）'], goto: 'a2t_09' },
      { text: '把大酋长扶到崖边，叫他替你喊', if: 'flag.t08_b', result: ['（待写）'], goto: 'a2t_09' },
      {
        text: '捡起一块磨盘大的石头，朝求神的声音扔过去', tag: '左手', if: 'flag.t08_b', effects: [{ if: '!is.god', then: ['world white +1'] }], result: ['（待写）'],
        goto: 'a2t_09',
      },
    ],
  },
  a2t_09: {
    id: 'a2t_09', title: '谁告的密', art: 'ev_undead_army', loc: '试炼山 · 火道的石门外', date: '1444年真霜月8日',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '叫他们的名字', if: '!flag.t09_b && var.names >= 1', effects: ['flag t09_b'], result: ['（待写）'],
        combat: {
          title: '谁告的密', intro: '（待写）', enemies: [{ id: 'jar_dead', n: 3 }],
          beats: [{ when: 'round 2', text: [{ if: 'flag.ottog_dead', text: '（待写）' }] }, { when: 'foes 1', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a2t_09' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2t_09' },
        },
      },
      {
        text: '直扑领头的那个', if: '!flag.t09_b', effects: ['flag t09_b'], result: ['（待写）'],
        combat: {
          title: '谁告的密', intro: '（待写）', enemies: [{ id: 'jar_dead', n: 4 }],
          beats: [{ when: 'round 2', text: [{ if: 'flag.ottog_dead', text: '（待写）' }] }, { when: 'foes 1', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a2t_09' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2t_09' },
        },
      },
      {
        text: '带大家退进火道的石门，一个一个往里推', if: '!flag.t09_b', check: { skill: 'survival', dc: 14 }, effects: ['flag t09_b'],
        ok: {
          text: ['（待写）'],
          combat: {
            title: '谁告的密', intro: '（待写）', enemies: [{ id: 'jar_dead', n: 2 }],
            beats: [{ when: 'round 2', text: [{ if: 'flag.ottog_dead', text: '（待写）' }] }, { when: 'foes 1', text: ['（待写）'] }], fleeable: false,
            win: { text: ['（待写）'], goto: 'a2t_09' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2t_09' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['damage 3d6'],
          combat: {
            title: '谁告的密', intro: '（待写）', enemies: [{ id: 'jar_dead', n: 3 }],
            beats: [{ when: 'round 2', text: [{ if: 'flag.ottog_dead', text: '（待写）' }] }, { when: 'foes 1', text: ['（待写）'] }], fleeable: false,
            win: { text: ['（待写）'], goto: 'a2t_09' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2t_09' },
          },
        },
      },
      {
        text: '一掌拍在雪坡上', tag: '左手', if: '!flag.t09_b', effects: [{ if: '!is.god', then: ['world white +1'] }, 'flag t09_b'],
        result: ['（待写）'],
        combat: {
          title: '谁告的密', intro: '（待写）', enemies: [{ id: 'jar_dead', n: 2 }],
          beats: [{ when: 'round 2', text: [{ if: 'flag.ottog_dead', text: '（待写）' }] }, { when: 'foes 1', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a2t_09' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2t_09' },
        },
      },
      {
        text: '冲死人喊：{pc}不在这里！', if: '!flag.t09_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', effects: ['flag t09_b'],
        result: ['（待写）'], goto: 'a2t_09',
      },
      // 第二步
      {
        text: '抱住阿坦：不是。可你不知道，不怪你', if: 'flag.t09_b',
        effects: [{ if: 'var.tan_lies < 3', then: ['flag t_tan_told', 'approval tan +2'], else: ['companion -tan'] }], result: ['（待写）'],
        goto: 'a2t_10',
      },
      {
        text: '骂阿坦：你差点把我们全害死', if: 'flag.t09_b', effects: [{ if: 'var.tan_lies < 3', then: ['flag t_tan_told'], else: ['companion -tan'] }],
        result: ['（待写）'], goto: 'a2t_10',
      },
      {
        text: '对阿坦说：不是神，是个骗子。骗子还会来问你，下次你就骂他', if: 'flag.t09_b',
        effects: [{ if: 'var.tan_lies < 3', then: ['flag t_tan_told', 'approval tan +1'], else: ['companion -tan'] }], result: ['（待写）'],
        goto: 'a2t_10',
      },
      { text: '对阿坦说：是神，神也有弄错的时候', if: 'flag.t09_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', result: ['（待写）'], goto: 'a2t_10' },
    ],
  },
  a2t_10: {
    id: 'a2t_10', title: '三道门', art: 'ev_dwarven_dungeon_ongoing', loc: '试炼山 · 火道', date: '1444年真霜月18日',
    first: ['rest short', { if: "origin == 'grudge' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_grudge start', 'quest q_o_grudge stage 2'] }],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '你是传令的，下令的是国王', if: "!flag.t10_b && origin != 'grudge'", effects: ['approval belgrak +2', 'flag t10_b'], result: ['（待写）'],
        goto: 'a2t_10',
      },
      { text: '省点力气，出去再认', if: "!flag.t10_b && origin != 'grudge'", effects: ['flag t10_b'], result: ['（待写）'], goto: 'a2t_10' },
      { text: '你现在说这个，是想让我心软，还是想死得舒服？', if: "!flag.t10_b && origin != 'grudge'", effects: ['flag t10_b'], result: ['（待写）'], goto: 'a2t_10' },
      { text: '告诉他：我父亲就是照你那封信关的门', tag: '负怨者兵团', if: "!flag.t10_b && origin == 'grudge'", effects: ['flag t10_b'], result: ['（待写）'], goto: 'a2t_10' },
      {
        text: '告诉他：我怪你。可我现在要你活着', tag: '负怨者兵团', if: "!flag.t10_b && origin == 'grudge'", effects: ['approval belgrak +1', 'flag t10_b'],
        result: ['（待写）'], goto: 'a2t_10',
      },
      {
        text: '告诉他：我不怪你', tag: '负怨者兵团', if: "!flag.t10_b && origin == 'grudge' && flag.t_oath", req: '!flag.t_oath', reqText: '誓石不让你说假话',
        effects: ['flag t10_b'], result: ['（待写）'], goto: 'a2t_10',
      },
      // 第二步
      {
        text: '冲回去拽阿坦', if: 'flag.t10_b', effects: ['flag belgrak_dead', 'companion -belgrak gone', 'companion +tan', 'flag t_tan_told'],
        result: ['（待写）'], goto: 'a2t_11',
      },
      { text: '先把贝尔格拉克拽出来', if: 'flag.t10_b', effects: ['flag tan_lost', 'companion -tan'], result: ['（待写）'], goto: 'a2t_11' },
      { text: '把大酋长塞到门缝里当楔子', if: 'flag.t10_b', effects: ['flag korgus_wedge', 'rep clans -1', 'companion +tan'], result: ['（待写）'], goto: 'a2t_11' },
      {
        text: '托住门，喊他们从你胳膊下面钻过去', tag: '左手', if: 'flag.t10_b', effects: [{ if: '!is.god', then: ['world white +2'] }, 'companion +tan'],
        result: ['（待写）'], goto: 'a2t_11',
      },
    ],
  },
  a2t_11: {
    id: 'a2t_11', title: '最后一剑', art: 'ev_excalibur', loc: '试炼山 · 山顶平台', date: '1444年真霜月18日',
    first: [
      'quest q_t stage 2',
      { if: "origin == 'corintar' && !flag.own_turn", then: ['flag own_turn', 'quest q_o_corintar start', 'quest q_o_corintar stage 2'] },
    ],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '接住他扔来的剑，叫同伴都退到平台下面去', if: '!flag.t11_b',
        effects: ['companion -garaele', 'companion -belgrak', 'companion -tan', 'flag t11_b'], result: ['（待写）'],
        combat: {
          title: '最后一剑', intro: '（待写）', enemies: [{ id: 'laurens_duel', hpMult: 0.25 }],
          specials: [
            {
              id: 'half', name: '往前那半步', check: { skill: 'athletics', dc: 14, adv: 'flag.laurens_lesson' },
              success: { text: '（待写）', dmgAll: '4d8', type: 'slashing' }, fail: { text: '（待写）', selfDmg: '1d8' },
            },
            {
              id: 'foul', name: '趁他倒下补一剑', check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', dmgAll: '6d8', type: 'slashing', effects: ['rep companies -1'] }, fail: { text: '（待写）', selfDmg: '1d8' },
            },
          ],
          beats: [{ when: 'foe 60%', text: ['（待写）'] }, { when: 'foe 25%', text: ['（待写）'] }], fleeable: false, noAwe: true,
          win: { text: ['（待写）'], goto: 'a2t_11' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2t_11' },
        },
      },
      // 第二步
      { text: '杀了他', if: 'flag.t11_b', effects: ['flag laurens_stabbed'], result: ['（待写）'], goto: 'a2t_12' },
      { text: '叫他认罪', if: 'flag.t11_b', effects: ['flag laurens_stabbed'], result: ['（待写）'], goto: 'a2t_12' },
      { text: '伸手拉他起来', if: 'flag.t11_b', effects: ['flag t_gave_hand', 'flag laurens_stabbed'], result: ['（待写）'], goto: 'a2t_12' },
      { text: '不看他，转身往椅子走', if: 'flag.t11_b', effects: ['flag laurens_stabbed'], result: ['（待写）'], goto: 'a2t_12' },
      {
        text: '告诉他：我原谅你', if: 'flag.t11_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', effects: ['flag laurens_stabbed'],
        result: ['（待写）'], goto: 'a2t_12',
      },
    ],
  },
  a2t_12: {
    id: 'a2t_12', title: '冥路', art: 'ev_priest_phantom', loc: '冥路', date: '1444年真霜月18日',
    first: ['rest long'],
    text: ['（待写）'],
    choices: [
      { text: '让给她：你先走', result: ['（待写）'], goto: 'a2t_13' },
      {
        text: '打一架，赢的出去', result: ['（待写）'],
        combat: {
          title: '打一架', intro: '（待写）', enemies: [{ id: 'corin_shade', hpMult: 0.4 }], beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false, noAwe: true, win: { text: ['（待写）'], goto: 'a2t_13' }, lose: { text: ['（待写）'], goto: 'a2t_13' },
        },
      },
      { text: '两个人一起挤', result: ['（待写）'], goto: 'a2t_13' },
      { text: '问她：那天到底怎么回事', result: ['（待写）'], goto: 'a2t_13' },
      { text: '告诉她：外面没有人拜你', if: 'flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', result: ['（待写）'], goto: 'a2t_13' },
    ],
  },
  a2t_13: {
    id: 'a2t_13', title: '棺材里', art: 'ev_undead_army', loc: '试炼山 · 山脚老坟地', date: '1444年真霜月21日',
    first: ['level 6', 'rest long', 'world days =11', 'unflag korgus_here'],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '敲敲石头，纠正他：念错了！我不是那年生的！', if: '!flag.t13_b', effects: ['flag t13_b'], result: ['（待写）'], goto: 'a2t_13' },
      { text: '忍着，听他念完', if: '!flag.t13_b', effects: ['flag t13_b'], result: ['（待写）'], goto: 'a2t_13' },
      {
        text: '大喊救命，拿头去顶盖子', if: '!flag.t13_b', check: { skill: 'athletics', dc: 15 }, effects: ['flag t13_b'],
        ok: { text: ['（待写）'], goto: 'a2t_13' }, fail: { text: ['（待写）'], goto: 'a2t_13' },
      },
      {
        text: '敲敲石头说：没事，我死透了', if: '!flag.t13_b && flag.t_oath', req: '!flag.t_oath', reqText: '誓石不让你说假话', effects: ['flag t13_b'],
        result: ['（待写）'], goto: 'a2t_13',
      },
      // 第二步
      { text: '自己顶开棺材盖，爬出去找洛朗算账', if: 'flag.t13_b', result: ['（待写）'], goto: 'a3t_01' },
      {
        text: '握住古尔赞的手，照他的规矩来', if: 'flag.t13_b',
        effects: ['flag crossed', 'unflag t_oath', 'flag one_arm', 'world white =0', 'rep corintar -2', 'companion -garaele', 'companion -tan'],
        result: ['（待写）'], goto: 'a3h_01',
      },
      {
        text: '叫来盗墓的妮克西拉我上去，进地下通道', if: 'flag.t13_b',
        effects: ['flag crossed', 'unflag t_oath', 'rep corintar -1', 'companion -belgrak', 'companion -tan', 'companion -garaele'],
        result: ['（待写）'], goto: 'a3c_01',
      },
      { text: '从坟的另一头挖出去，走得远远的（故事到此结束）', if: 'flag.t13_b', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_cart' },
    ],
  },
};
