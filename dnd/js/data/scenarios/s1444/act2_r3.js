// s1444《送神》第二幕，无冕：渎神。
// 骨架：正文都是“（待写）”，写手只改文字。选项、旗标、出口按 ROUTES.md 和 SCENES_*.md，改动见 ROUTES.md 末尾的“骨架说明”。
export const SCENES = {
  a2c_01: {
    id: 'a2c_01', title: '尸车下石阶', chapter: '第二幕 · 无冕', art: 'ev_high_temple_city', loc: '卡斯托纳斯 · 神殿石阶', date: '1444年奈拉月23日',
    first: [
      'world days =39',
      'companion -garaele',
      'companion -belgrak',
      'companion +tan',
      'companion +nixee',
      'companion +ushka',
      'quest q_proof done',
      'quest q_c start',
    ],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '把车头对准石阶，跳到大酋长身上，松手', if: '!flag.c01_b', effects: ['damage 1d6', 'flag c01_b', 'flag c_preached', 'world word +1'],
        result: ['（待写）'], goto: 'a2c_01',
      },
      {
        text: '摘下手套举起白手：谁碰我，谁瞎', if: '!flag.c01_b', check: { skill: 'intimidation', dc: 14 },
        effects: ['flag c01_b', 'flag c_preached', 'world word +1'], ok: { text: ['（待写）'], goto: 'a2c_01' },
        fail: { text: ['（待写）'], effects: ['damage 2d6'], goto: 'a2c_01' },
      },
      {
        text: '把科琳那条木腿扔给多米尼克：你拜的女神，有条腿是假的', if: '!flag.c01_b && item.wooden_leg',
        effects: ['item -wooden_leg', 'flag c_leg_given', 'flag c01_b', 'flag c_preached', 'world word +1'], result: ['（待写）'],
        goto: 'a2c_01',
      },
      {
        text: '捞起地上那个孩子，塞进大酋长怀里，再跳上车', if: '!flag.c01_b',
        effects: ['flag c_boy', 'damage 1d6', 'flag c01_b', 'flag c_preached', 'world word +1'], result: ['（待写）'], goto: 'a2c_01',
      },
      {
        text: '掀翻桥头的铁火盆架，拿火拦住他们', tag: '左手', if: '!flag.c01_b',
        effects: [{ if: '!is.god', then: ['world white +1'] }, 'flag c01_b', 'flag c_preached', 'world word +1'], result: ['（待写）'],
        goto: 'a2c_01',
      },
      // 第二步
      { text: '冲铁门里面喊：把车放进去，我留在外面！', if: 'flag.c01_b', result: ['（待写）'], goto: 'a2c_02' },
      { text: '冲铁门里面喊：大酋长是我杀的！你们躲他躲了二十年，他现在归我管！', if: 'flag.c01_b', result: ['（待写）'], goto: 'a2c_02' },
      { text: '让大酋长自己喊门', if: 'flag.c01_b', effects: ['rep clans -1', 'approval ushka +1'], result: ['（待写）'], goto: 'a2c_02' },
      { text: '用兽人话报出自己被人拴过几年', tag: '绿皮', if: "flag.c01_b && (is.greenskin || origin == 'tide')", result: ['（待写）'], goto: 'a2c_02' },
    ],
  },
  a2c_02: {
    id: 'a2c_02', title: '他疼不疼', art: 'ev_cave', loc: '卡斯托纳斯 · 地下通道', date: '1444年奈拉月24日',
    text: ['（待写）'],
    choices: [
      { text: '掀开毯子，对大酋长说：你儿子问你话，睁眼', effects: ['flag gurzan_joined', 'item +kill_token'], result: ['（待写）'], goto: 'a2c_03' },
      { text: '扯开领口让古尔赞看你脖子上的五个指印：他疼得把我掐成这样', effects: ['flag gurzan_joined', 'item +kill_token'], result: ['（待写）'], goto: 'a2c_03' },
      { text: '把凶器塞回他手里，抵住自己的喉咙：这么深，你自己试', effects: ['damage 1d8', 'flag gurzan_joined', 'item +kill_token'], result: ['（待写）'], goto: 'a2c_03' },
      {
        text: '一点不瞒，把那天怎么杀的从头讲给他听', check: { skill: 'persuasion', dc: 13 }, effects: ['flag gurzan_joined', 'item +kill_token'],
        ok: { text: ['（待写）'], effects: ['rep clans +1'], goto: 'a2c_03' }, fail: { text: ['（待写）'], goto: 'a2c_03' },
      },
      { text: '把手放在古尔赞额头上，让他自己看见那天', tag: '神', if: 'is.god', effects: ['flag gurzan_joined', 'item +kill_token'], result: ['（待写）'], goto: 'a2c_03' },
    ],
  },
  a2c_03: {
    id: 'a2c_03', title: '抄自己的罪状', art: 'ev_female_spy', loc: '卡斯托纳斯 · 抄书楼', date: '1444年奈拉月30日',
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '照着他念的写，一个字不错', if: '!flag.c03_b', effects: ['flag c03_b'], result: ['（待写）'], goto: 'a2c_03' },
      {
        text: '把“同归于尽”写成“被人从背后捅死”', if: '!flag.c03_b', check: { skill: 'deception', dc: 13, adv: "bg in ['scholar','scribe']" },
        effects: ['flag c03_b'], ok: { text: ['（待写）'], effects: ['flag c_altered'], goto: 'a2c_03' },
        fail: { text: ['（待写）'], effects: ['damage 1d4'], goto: 'a2c_03' },
      },
      { text: '把“无名”两个字，写成小威尔·霍恩', if: '!flag.c03_b', effects: ['damage 1d4', 'rep companies +1', 'flag c03_b'], result: ['（待写）'], goto: 'a2c_03' },
      { text: '停下笔，抬起头：你漏了一句，大酋长是我杀的', if: '!flag.c03_b', effects: ['flag c03_b'], result: ['（待写）'], goto: 'a2c_03' },
      { text: '抠下桌上的封蜡，塞进乌什卡的耳朵', if: '!flag.c03_b && !flag.ushka_wax', once: true, effects: ['flag ushka_wax'], result: ['（待写）'] },
      // 第二步
      { text: '在他背后说：我不走。二十一日我自己来', if: 'flag.c03_b', effects: ['rep temples +1', 'world word +1'], result: ['（待写）'], goto: 'a2c_04' },
      { text: '踢翻油灯，烧了这栋楼', if: 'flag.c03_b', effects: ['rep temples -2', 'flag c_burned', 'world word +1'], result: ['（待写）'], goto: 'a2c_04' },
      {
        text: '趁黑抽走奥特拉克写的那张底稿', if: 'flag.c03_b', check: { skill: 'sleight', dc: 14 }, effects: ['world word +1'],
        ok: { text: ['（待写）'], effects: ['flag c_script'], goto: 'a2c_04' },
        fail: { text: ['（待写）'], effects: ['damage 1d6', 'flag c_script', 'rep temples -1'], goto: 'a2c_04' },
      },
      {
        text: '扯断加莱尔的锁链带她走', tag: '左手', if: 'flag.c03_b',
        effects: ['approval garaele +2', { if: '!is.god', then: ['world white +1'] }, 'world word +1'], result: ['（待写）'], goto: 'a2c_04',
      },
    ],
  },
  a2c_04: {
    id: 'a2c_04', title: '一段记忆', art: 'ev_magical_forest_animated', loc: '卡斯托纳斯 · 妖精守着的门', date: '1444年真霜月1日',
    text: ['（待写）'],
    choices: [
      { text: '忘掉阿坦', effects: ['flag forgot_tan'], result: ['（待写）'], goto: 'a2c_05' },
      { text: '忘掉妮克西', effects: ['flag forgot_nixee'], result: ['（待写）'], goto: 'a2c_05' },
      { text: '忘掉乌什卡', effects: ['flag forgot_ushka'], result: ['（待写）'], goto: 'a2c_05' },
      { text: '谁也不忘，拿功劳付账：我杀了大酋长这件事，你拿去', effects: ['flag sold_deed'], result: ['（待写）'], goto: 'a2c_05' },
      { text: '拿自己跟妖精的契约抵一半，剩下的一半再从人里挑', tag: '邪术师', if: "class == 'warlock'", once: true, effects: ['flag c_half_price'], result: ['（待写）'] },
    ],
  },
  a2c_05: {
    id: 'a2c_05', title: '神王死的那天', art: 'ev_castellos_is_dead', loc: '卡斯托纳斯 · 壁画神殿', date: '1444年真霜月1日',
    first: ['flag c_mural', 'flag arm_truth', 'codex kings_limbs', 'codex mural', 'quest q_korgus stage 2', 'codex ashen_skies'],
    text: ['（待写）'],
    choices: [
      { text: '让阿坦自己念完', effects: ['approval tan +2'], result: ['（待写）'], goto: 'a2c_06' },
      { text: '捂住他的眼睛，替他念', check: { skill: 'religion', dc: 13 }, ok: { text: ['（待写）'], goto: 'a2c_06' }, fail: { text: ['（待写）'], goto: 'a2c_06' } },
      { text: '把左手按在画里的断口上', tag: '左手', effects: [{ if: '!is.god', then: ['world white +1'] }], result: ['（待写）'], goto: 'a2c_06' },
      { text: '问大酋长：你那条胳膊是哪来的', result: ['（待写）'], goto: 'a2c_06' },
      { text: '伸手到画里，把他翻过来，让他脸朝上躺着', tag: '神', if: 'is.god', effects: ['approval tan +2'], result: ['（待写）'], goto: 'a2c_06' },
    ],
  },
  a2c_06: {
    id: 'a2c_06', title: '画里的龙', art: 'ev_dragon_fly', loc: '卡斯托纳斯 · 画里面', date: '1444年真霜月1日',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '从它两个脖子中间冲过去', if: '!flag.c06_b', effects: ['flag c06_b'], result: ['（待写）'],
        combat: {
          title: '画里的龙', intro: '（待写）', enemies: [{ id: 'mural_warden_c' }],
          specials: [
            {
              id: 'knot', name: '把一个脖子绕到另一个上', check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'restrained', turns: 1 } }, fail: { text: '（待写）', selfDmg: '2d6' },
            },
          ],
          beats: [{ when: 'foe 50%', end: 'win', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a2c_06' },
          lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2c_06' },
        },
      },
      {
        text: '冲两个头喊：你们俩，谁咬的胳膊，谁咬的腿？', if: '!flag.c06_b', check: { skill: 'deception', dc: 14 }, effects: ['flag c06_b'],
        ok: {
          text: ['（待写）'],
          combat: {
            title: '画里的龙', intro: '（待写）', enemies: [{ id: 'mural_warden_c' }],
            specials: [
              {
                id: 'knot', name: '把一个脖子绕到另一个上', check: { skill: 'athletics', dc: 14 },
                success: { text: '（待写）', applyAll: { cond: 'restrained', turns: 1 } }, fail: { text: '（待写）', selfDmg: '2d6' },
              },
            ],
            beats: [{ when: 'foe 50%', end: 'win', text: ['（待写）'] }, { when: 'round 1', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] }],
            fleeable: false, win: { text: ['（待写）'], goto: 'a2c_06' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2c_06' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['damage 1d8'],
          combat: {
            title: '画里的龙', intro: '（待写）', enemies: [{ id: 'mural_warden_c' }],
            specials: [
              {
                id: 'knot', name: '把一个脖子绕到另一个上', check: { skill: 'athletics', dc: 14 },
                success: { text: '（待写）', applyAll: { cond: 'restrained', turns: 1 } }, fail: { text: '（待写）', selfDmg: '2d6' },
              },
            ],
            beats: [{ when: 'foe 50%', end: 'win', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a2c_06' },
            lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2c_06' },
          },
        },
      },
      {
        text: '让古尔赞抱住一个头，你对付另一个', if: '!flag.c06_b', effects: ['flag c06_b'], result: ['（待写）'],
        combat: {
          title: '画里的龙', intro: '（待写）', enemies: [{ id: 'mural_warden_c' }],
          specials: [
            {
              id: 'knot', name: '把一个脖子绕到另一个上', check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'restrained', turns: 1 } }, fail: { text: '（待写）', selfDmg: '2d6' },
            },
          ],
          beats: [{ when: 'foe 50%', end: 'win', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a2c_06' },
          lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2c_06' },
        },
      },
      {
        text: '自己把白手塞进它嘴里', tag: '左手', if: '!flag.c06_b', effects: [{ if: '!is.god', then: ['world white +1'] }, 'flag c06_b'],
        result: ['（待写）'],
        combat: {
          title: '画里的龙', intro: '（待写）', enemies: [{ id: 'mural_warden_c' }],
          specials: [
            {
              id: 'knot', name: '把一个脖子绕到另一个上', check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'restrained', turns: 1 } }, fail: { text: '（待写）', selfDmg: '2d6' },
            },
          ],
          beats: [{ when: 'foe 50%', end: 'win', text: ['（待写）'] }, { when: 'round 1', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] }],
          fleeable: false, win: { text: ['（待写）'], goto: 'a2c_06' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2c_06' },
        },
      },
      // 第二步
      {
        text: '一只手拽着他，一只手从身边的画上掰下一块，跑', if: 'flag.c06_b',
        effects: ['damage 1d8', 'flag c_rubbing', 'item +mural_piece', { if: '!is.god', then: ['world white +2'] }], result: ['（待写）'],
        goto: 'a2c_07',
      },
      {
        text: '什么也不拿，两只手抱起他就跑', if: 'flag.c06_b', effects: ['approval tan +2', { if: '!is.god', then: ['world white +2'] }],
        result: ['（待写）'], goto: 'a2c_07',
      },
      {
        text: '回头问椅子上那个人：你怎么不站起来追我们？', if: 'flag.c06_b',
        effects: ['flag c_rubbing', 'item +mural_piece', { if: '!is.god', then: ['world white +2'] }], result: ['（待写）'], goto: 'a2c_07',
      },
    ],
  },
  a2c_07: {
    id: 'a2c_07', title: '他叫什么', art: 'ev_goblin_ambush', loc: '卡斯托纳斯 · 下城，马棚', date: '1444年真霜月7日',
    first: ['level 5', 'rest long', 'world days =25'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '从四个名字里喊一个：阿坦！', if: '!flag.c07_b && !flag.sold_deed',
        effects: [{ if: 'flag.forgot_tan', then: ['flag c_recalled', 'approval tan +3'], else: ['damage 1d8'] }, 'flag c07_b'],
        result: ['（待写）'], goto: 'a2c_07',
      },
      {
        text: '从四个名字里喊一个：妮克西！', if: '!flag.c07_b && !flag.sold_deed',
        effects: [{ if: 'flag.forgot_nixee', then: ['flag c_recalled', 'approval nixee +3'], else: ['damage 1d8'] }, 'flag c07_b'],
        result: ['（待写）'], goto: 'a2c_07',
      },
      {
        text: '从四个名字里喊一个：乌什卡！', if: '!flag.c07_b && !flag.sold_deed',
        effects: [{ if: 'flag.forgot_ushka', then: ['flag c_recalled', 'approval ushka +3'], else: ['damage 1d8'] }, 'flag c07_b'],
        result: ['（待写）'], goto: 'a2c_07',
      },
      { text: '从四个名字里喊一个：波利！', if: '!flag.c07_b && !flag.sold_deed', effects: ['damage 1d8', 'flag c07_b'], result: ['（待写）'], goto: 'a2c_07' },
      {
        text: '扑上去拿自己的脖子顶住刀：我不知道他叫什么，他是我的人！', if: '!flag.c07_b && !flag.sold_deed',
        effects: [
          'damage 1d6',
          { if: 'flag.forgot_tan', then: ['approval tan +2'] },
          { if: 'flag.forgot_nixee', then: ['approval nixee +2'] },
          { if: 'flag.forgot_ushka', then: ['approval ushka +2'] },
          'flag c07_b',
        ],
        result: ['（待写）'], goto: 'a2c_07',
      },
      {
        text: '兵认不出大酋长是谁杀的。你说：我杀的', if: '!flag.c07_b && flag.sold_deed', effects: ['flag c_recalled', 'flag c07_b'], result: ['（待写）'],
        goto: 'a2c_07',
      },
      // 第二步
      { text: '去车上看大酋长', if: 'flag.c07_b', effects: ['flag c_korgus_count'], result: ['（待写）'], goto: 'a2c_08' },
      { text: '去找乌什卡', if: 'flag.c07_b', effects: ['flag ushka_love'], result: ['（待写）'], goto: 'a2c_08' },
      { text: '告诉阿坦：墙上写的是真的', if: 'flag.c07_b', effects: ['approval tan +2'], result: ['（待写）'], goto: 'a2c_08' },
      { text: '告诉阿坦：是画画的人瞎编的', if: 'flag.c07_b', effects: ['var tan_lies +1'], result: ['（待写）'], goto: 'a2c_08' },
    ],
  },
  a2c_08: {
    id: 'a2c_08', title: '一句谎话', art: 'ev_piety', loc: '卡斯托纳斯 · 神殿塔顶', date: '1444年真霜月8日',
    text: ['（待写）'],
    choices: [
      {
        text: '打他', result: ['（待写）'],
        combat: {
          title: '一句谎话', intro: '（待写）', enemies: [{ id: 'dominic' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 3', end: 'win', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a2c_09' }, lose: { effects: ['damage 1d10'], text: ['（待写）'], goto: 'a2c_09' },
        },
      },
      { text: '冲到墙垛边往下喊：神王死了！', effects: ['world word +2', 'rep companies -1', 'flag c_shouted'], result: ['（待写）'], goto: 'a2c_09' },
      {
        text: '问他：他们睡得着，你呢？', check: { skill: 'insight', dc: 14 }, ok: { text: ['（待写）'], effects: ['flag c_dominic_key'], goto: 'a2c_09' },
        fail: { text: ['（待写）'], effects: ['damage 1d8'], goto: 'a2c_09' },
      },
      { text: '说出你自己撒过的那一句谎', effects: ['rep temples +1'], result: ['（待写）'], goto: 'a2c_09' },
      {
        text: '你问我拿什么换？跟我上去看', tag: '神', if: 'is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_a2'], result: ['（待写）'], goto: 'gd_c_01',
      },
      { text: '告诉他：那张是描的，我还有一块真的', if: 'flag.c_rubbing', effects: ['world word +1'], result: ['（待写）'], goto: 'a2c_09' },
    ],
  },
  a2c_09: {
    id: 'a2c_09', title: '一屋子的手', art: 'ev_the_covenant', loc: '卡斯托纳斯 · 地下通道', date: '1444年真霜月10日',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '不出声，一个一个看脸，找没喝汤的', if: '!flag.c09_b', check: { skill: 'perception', dc: 14 },
        effects: ['flag c09_b', 'flag c_pact', 'rep clans +1'],
        ok: {
          text: ['（待写）'],
          combat: {
            title: '一屋子的手', intro: '（待写）', enemies: [{ id: 'black_feather', n: 3 }],
            beats: [
              { when: 'round 1', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] },
              { when: 'round 2', dmgFoes: '2d6 bludgeoning', text: ['（待写）'] },
            ],
            fleeable: false, win: { text: ['（待写）'], goto: 'a2c_09' }, lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2c_09' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['damage 1d8'],
          combat: {
            title: '一屋子的手', intro: '（待写）', enemies: [{ id: 'black_feather', n: 3 }],
            beats: [{ when: 'round 2', dmgFoes: '2d6 bludgeoning', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a2c_09' },
            lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2c_09' },
          },
        },
      },
      {
        text: '大喊：趴下，有炸药！', if: '!flag.c09_b', effects: ['damage 2d6', 'rep companies -1', 'flag c09_b', 'flag c_pact', 'rep clans +1'],
        result: ['（待写）'],
        combat: {
          title: '一屋子的手', intro: '（待写）', enemies: [{ id: 'black_feather', n: 3 }],
          beats: [{ when: 'round 2', dmgFoes: '2d6 bludgeoning', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a2c_09' },
          lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2c_09' },
        },
      },
      {
        text: '嘴里接着念约书，手在桌子下面顺着引线往前摸', if: '!flag.c09_b', check: { skill: 'sleight', dc: 15 },
        effects: ['flag c09_b', 'flag c_pact', 'rep clans +1'],
        ok: {
          text: ['（待写）'],
          combat: {
            title: '一屋子的手', intro: '（待写）', enemies: [{ id: 'black_feather', n: 3 }],
            beats: [{ when: 'round 2', dmgFoes: '2d6 bludgeoning', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a2c_09' },
            lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2c_09' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['damage 2d6'],
          combat: {
            title: '一屋子的手', intro: '（待写）', enemies: [{ id: 'black_feather', n: 3 }],
            beats: [{ when: 'round 2', dmgFoes: '2d6 bludgeoning', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a2c_09' },
            lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2c_09' },
          },
        },
      },
      {
        text: '按住左耳，听屋里谁在求神', tag: '左手', if: '!flag.c09_b',
        effects: [{ if: '!is.god', then: ['world white +1'] }, 'flag c09_b', 'flag c_pact', 'rep clans +1'], result: ['（待写）'],
        combat: {
          title: '一屋子的手', intro: '（待写）', enemies: [{ id: 'black_feather', n: 3 }],
          beats: [{ when: 'round 2', dmgFoes: '2d6 bludgeoning', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a2c_09' },
          lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2c_09' },
        },
      },
      {
        text: '鼻子一抽就知道火药在哪只桶里', tag: '地精、矿工、奇械师', if: "!flag.c09_b && (race == 'goblin' || bg == 'miner' || class == 'artificer')",
        effects: ['flag c09_b', 'flag c_pact', 'rep clans +1'], result: ['（待写）'],
        combat: {
          title: '一屋子的手', intro: '（待写）', enemies: [{ id: 'black_feather', n: 3 }],
          beats: [{ when: 'round 2', dmgFoes: '2d6 bludgeoning', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a2c_09' },
          lose: { effects: ['damage 2d6'], text: ['（待写）'], goto: 'a2c_09' },
        },
      },
      // 第二步
      { text: '对妮克西说：今年给寡妇，明年开春我赔你一条', if: 'flag.c09_b', effects: ['flag c_told_nixee'], result: ['（待写）'], goto: 'a2c_10' },
      { text: '装没听见妮克西，接着念约书，念得飞快', if: 'flag.c09_b', effects: ['approval nixee -3'], result: ['（待写）'], goto: 'a2c_10' },
      { text: '告诉妮克西：你自己跟她要', if: 'flag.c09_b', effects: ['flag c_told_nixee', 'approval nixee +1'], result: ['（待写）'], goto: 'a2c_10' },
    ],
  },
  a2c_10: {
    id: 'a2c_10', title: '三百张床', art: 'ev_priest_phantom', loc: '卡斯托纳斯 · 瘟疫营', date: '1444年真霜月15日',
    first: ['rest short'],
    text: ['（待写）'],
    choices: [
      {
        text: '对阿坦说实话：不是王，是个骗子。你别答应', effects: ['flag c_tan_truth', 'flag tan_voice', 'item +tan_book', 'companion -tan'], result: ['（待写）'],
        goto: 'a2c_11',
      },
      { text: '骗阿坦：是王，他回你话了', effects: ['var tan_lies +1', 'flag tan_voice', 'item +tan_book', 'companion -tan'], result: ['（待写）'], goto: 'a2c_11' },
      {
        text: '扑过去捂住他的嘴', check: { skill: 'athletics', dc: 14 },
        effects: ['approval tan -1', 'flag tan_voice', 'item +tan_book', 'companion -tan'], ok: { text: ['（待写）'], goto: 'a2c_11' },
        fail: { text: ['（待写）'], goto: 'a2c_11' },
      },
      { text: '对着空气喊：要嘴，拿我的去！', effects: ['approval tan +2', 'flag tan_voice', 'item +tan_book', 'companion -tan'], result: ['（待写）'], goto: 'a2c_11' },
      {
        text: '一张床一张床走过去，摸一下额头', tag: '神', if: 'is.god',
        effects: ['flag c_god_beds', 'rep temples +2', 'flag tan_voice', 'item +tan_book', 'companion -tan'], result: ['（待写）'],
        goto: 'a2c_11',
      },
    ],
  },
  a2c_11: {
    id: 'a2c_11', title: '妮克西把你卖了', art: 'ev_cave', loc: '卡斯托纳斯 · 地下通道，水闸', date: '1444年真霜月17日',
    first: ['flag nixee_sold', 'flag nixee_hand', 'companion -nixee'],
    text: ['（待写）'],
    choices: [
      {
        text: '先砸西门，救三百个地精', effects: ['flag c_west'], result: ['（待写）'],
        combat: {
          title: '妮克西把你卖了', intro: '（待写）', enemies: [{ id: 'black_feather', n: 3 }], allies: [{ id: 'gurzan' }],
          specials: [
            {
              id: 'drown', name: '拽他下水', check: { skill: 'athletics', dc: 13 }, success: { text: '（待写）', dmgAll: '3d8', type: 'bludgeoning' },
              fail: { text: '（待写）', selfDmg: '1d8' },
            },
          ],
          beats: [{ when: 'round 2', dmgParty: '1d6', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a2c_12' },
          lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a2c_12' },
        },
      },
      {
        text: '先开东门，救你带来的三千人', effects: ['flag c_east'], result: ['（待写）'],
        combat: {
          title: '妮克西把你卖了', intro: '（待写）', enemies: [{ id: 'black_feather', n: 3 }], allies: [{ id: 'gurzan' }],
          specials: [
            {
              id: 'drown', name: '拽他下水', check: { skill: 'athletics', dc: 13 }, success: { text: '（待写）', dmgAll: '3d8', type: 'bludgeoning' },
              fail: { text: '（待写）', selfDmg: '1d8' },
            },
          ],
          beats: [{ when: 'round 2', dmgParty: '1d6', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a2c_12' },
          lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a2c_12' },
        },
      },
      {
        text: '潜到水闸去，把水关了', check: { skill: 'athletics', dc: 15, adv: "flag.c_told_nixee || bg == 'sailor'" },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '妮克西把你卖了', intro: '（待写）', enemies: [{ id: 'black_feather', n: 3 }], allies: [{ id: 'gurzan' }],
            specials: [
              {
                id: 'drown', name: '拽他下水', check: { skill: 'athletics', dc: 13 }, success: { text: '（待写）', dmgAll: '3d8', type: 'bludgeoning' },
                fail: { text: '（待写）', selfDmg: '1d8' },
              },
            ],
            beats: [{ when: 'round 2', dmgParty: '1d6', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a2c_12' },
            lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a2c_12' },
          },
        },
        fail: {
          text: ['（待写）'], effects: ['damage 2d8'],
          combat: {
            title: '妮克西把你卖了', intro: '（待写）', enemies: [{ id: 'black_feather', n: 3 }], allies: [{ id: 'gurzan' }],
            specials: [
              {
                id: 'drown', name: '拽他下水', check: { skill: 'athletics', dc: 13 }, success: { text: '（待写）', dmgAll: '3d8', type: 'bludgeoning' },
                fail: { text: '（待写）', selfDmg: '1d8' },
              },
            ],
            beats: [{ when: 'round 2', dmgParty: '1d6', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a2c_12' },
            lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a2c_12' },
          },
        },
      },
      {
        text: '让妮克西从通风口钻过去，从里面拔门闩：你欠我的，现在就还', effects: ['flag c_west', 'approval nixee +2'], result: ['（待写）'],
        combat: {
          title: '妮克西把你卖了', intro: '（待写）', enemies: [{ id: 'black_feather', n: 3 }], allies: [{ id: 'gurzan' }],
          specials: [
            {
              id: 'drown', name: '拽他下水', check: { skill: 'athletics', dc: 13 }, success: { text: '（待写）', dmgAll: '3d8', type: 'bludgeoning' },
              fail: { text: '（待写）', selfDmg: '1d8' },
            },
          ],
          beats: [{ when: 'round 2', dmgParty: '1d6', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a2c_12' },
          lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a2c_12' },
        },
      },
      {
        text: '一只手撑住塌下来的闸门，让两边的人都从你胳膊下面过', tag: '左手', effects: [{ if: '!is.god', then: ['world white +1'] }], result: ['（待写）'],
        combat: {
          title: '妮克西把你卖了', intro: '（待写）', enemies: [{ id: 'black_feather', n: 3 }], allies: [{ id: 'gurzan' }],
          specials: [
            {
              id: 'drown', name: '拽他下水', check: { skill: 'athletics', dc: 13 }, success: { text: '（待写）', dmgAll: '3d8', type: 'bludgeoning' },
              fail: { text: '（待写）', selfDmg: '1d8' },
            },
          ],
          beats: [{ when: 'round 2', dmgParty: '1d6', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a2c_12' },
          lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a2c_12' },
        },
      },
    ],
  },
  a2c_12: {
    id: 'a2c_12', title: '白袍子', art: 'ev_diverse_court', loc: '卡斯托纳斯 · 神殿审判厅', date: '1444年真霜月19日',
    first: ['quest q_c stage 2', 'unflag c_pact'],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '冲着队伍喊：说！都给我说！活着出去！', if: '!flag.c12_b', effects: ['flag c_recant', 'flag c12_b'], result: ['（待写）'], goto: 'a2c_12' },
      { text: '一声不吭，看着他们一个一个走回去', if: '!flag.c12_b', effects: ['world word +1', 'rep clans +1', 'flag c12_b'], result: ['（待写）'], goto: 'a2c_12' },
      {
        text: '指着多米尼克：塔顶上你亲口跟我说，你早就知道神王死了！', if: '!flag.c12_b', effects: ['damage 1d8', 'world word +1', 'flag c12_b'], result: ['（待写）'],
        goto: 'a2c_12',
      },
      {
        text: '请大酋长作证，扯掉他嘴里塞的布', if: '!flag.c12_b', check: { skill: 'sleight', dc: 14 }, effects: ['flag c12_b'],
        ok: { text: ['（待写）'], goto: 'a2c_12' }, fail: { text: ['（待写）'], goto: 'a2c_12' },
      },
      {
        text: '举起那块壁画：神王死的那天，自己看！', if: '!flag.c12_b && flag.c_rubbing',
        effects: ['world word +2', 'unflag c_rubbing', 'item -mural_piece', 'flag c12_b'], result: ['（待写）'], goto: 'a2c_12',
      },
      { text: '认下那三条人命：是我在塔顶喊的', if: '!flag.c12_b && flag.c_shouted', effects: ['flag c12_b'], result: ['（待写）'], goto: 'a2c_12' },
      // 第二步
      { text: '对阿坦说：你今天念到第几句了？', if: 'flag.c12_b', effects: ['approval tan +1'], result: ['（待写）'], goto: 'a2c_13' },
      { text: '对柱子后面拄拐的洛朗喊：你把她的腿给了谁？', if: 'flag.c12_b', result: ['（待写）'], goto: 'a2c_13' },
      {
        text: '冲上去把阿坦抢下来', if: 'flag.c12_b', check: { skill: 'athletics', dc: 16 }, ok: { text: ['（待写）'], goto: 'a2c_13' },
        fail: { text: ['（待写）'], effects: ['damage 2d6'], goto: 'a2c_13' },
      },
    ],
  },
  a2c_13: {
    id: 'a2c_13', title: '火刑柱', art: 'ev_looming_death', loc: '卡斯托纳斯 · 神殿广场，火刑台', date: '1444年真霜月21日',
    first: ['level 6', 'rest long', 'world days =11'],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '对阿坦说：不怪你。闭上眼睛，扔吧', if: '!flag.c13_b', effects: ['approval tan +2', 'flag c13_b'], result: ['（待写）'], goto: 'a2c_13' },
      { text: '对阿坦说：你念了六年，今天轮到我求你一次：别扔', if: '!flag.c13_b', effects: ['approval tan +1', 'flag c13_b'], result: ['（待写）'], goto: 'a2c_13' },
      { text: '看着他，一声不吭', if: '!flag.c13_b', effects: ['flag c13_b'], result: ['（待写）'], goto: 'a2c_13' },
      // 第二步
      { text: '谁也不求，张嘴念死人的名字', if: 'flag.c13_b', result: ['（待写）'], goto: 'a3c_01' },
      {
        text: '点头让斯劳的人割断绳子，价钱是左手', if: 'flag.c13_b', effects: ['flag crossed', 'flag one_arm', 'world white =0', 'rep temples -2'],
        result: ['（待写）'], goto: 'a3h_01',
      },
      {
        text: '抓住贝尔格拉克的吊车钩子，上试炼山', if: 'flag.c13_b', effects: ['flag crossed', 'rep temples -1', 'companion -ushka'], result: ['（待写）'],
        goto: 'a3t_01',
      },
      { text: '趁着浓烟钻出去，谁也不找了（故事到此结束）', if: 'flag.c13_b', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_cart' },
    ],
  },
};
