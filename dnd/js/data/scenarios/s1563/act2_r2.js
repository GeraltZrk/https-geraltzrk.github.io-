export const SCENES = {

a2c_01: {
  id: 'a2c_01',
  title: '踩着冰过河',
  chapter: '第二幕 · 踩着冰过河',
  text: ['（待写）'],
  first: ['date 1565年3月', 'companion -talren', 'flag talren_forest', 'flag c_fort', 'quest q_main_c start'],
  choices: [
    { text: '一个人走上石阶，问他：皇帝这次叫你杀谁？', effects: ['rep blade +1', 'rep hero -1', 'damage 1d6'], goto: 'a2c_02' },
    {
      text: '潜到闸门下面，从里面把门打开',
      check: { skill: 'athletics', dc: 13 },
      ok: { text: '（待写）', goto: 'a2c_02' },
      fail: {
        text: '（待写）',
        combat: {
          title: '水门堡',
          intro: '（待写）',
          enemies: [{ id: 's1563_river_guard' }, { id: 'crossbowman', n: 2 }, { id: 'man_at_arms' }],
          specials: [
            {
              id: 'sp1',
              name: '砍断闸门的配重',
              desc: '配重一落，闸门砸在他们中间。',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d6' },
              fail: { text: '（待写）' },
            },
          ],
          fleeable: false,
          beats: [{ when: 'round 2', applyFoes: { cond: 'restrained', turns: 1 }, text: ['（待写）'] }, { when: 'foe 40%', dmgFoes: '1d8', text: ['（待写）'] }],
          win: { goto: 'a2c_02', text: '（待写）' },
          lose: { effects: ['damage 2d6'], goto: 'a2c_02', text: '（待写）' },
        },
      },
    },
    {
      text: '放火烧吊桥，把他们熏出来',
      effects: ['world war +1', 'world trust -1'],
      combat: {
        title: '水门堡',
        intro: '（待写）',
        enemies: [{ id: 's1563_river_guard' }, { id: 'crossbowman', n: 2 }, { id: 'man_at_arms' }],
        specials: [
          {
            id: 'sp1',
            name: '砍断闸门的配重',
            desc: '配重一落，闸门砸在他们中间。',
            check: { skill: 'athletics', dc: 13 },
            success: { text: '（待写）', dmgAll: '2d6' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'round 2', applyFoes: { cond: 'restrained', turns: 1 }, text: ['（待写）'] }, { when: 'foe 40%', dmgFoes: '1d8', text: ['（待写）'] }],
        win: { goto: 'a2c_02', text: '（待写）' },
        lose: { effects: ['damage 2d6'], goto: 'a2c_02', text: '（待写）' },
      },
    },
    { text: '把追兵引到最先塌的那段冰面上，不用打', if: "origin == 'coast'", tag: '血林', effects: ['rep kwineh +1'], goto: 'a2c_02' },
  ],
},

a2c_02: {
  id: 'a2c_02',
  title: '碰到我一下就算你赢',
  text: ['（待写）'],
  first: ['item +s1563_frostblade'],
  choices: [
    { text: '把她拽进怀里，替她挨这一刀，然后吻她', effects: ['damage 2d6', 'unflag love_varila', 'unflag love_talren', 'flag love_lithiel'], goto: 'a2c_03' },
    {
      text: '把剑掷出去，钉住刺客',
      check: { skill: 'athletics', alt: ['sleight'], dc: 13 },
      ok: { text: '（待写）', effects: ['rep hero +1'], goto: 'a2c_03' },
      fail: { text: '（待写）', effects: ['damage 2d6', 'rep hero +1'], goto: 'a2c_03' },
    },
    { text: '不出声，看她自己怎么躲', effects: ['rep hero -2'], goto: 'a2c_03' },
    { text: '白天练剑时告诉哈兹格：玛茹那句誓按的是我的手', if: '!flag.gurzan_told', effects: ['flag gurzan_told', 'damage 1d6'], once: true, result: ['（待写）'] },
  ],
},

a2c_03: {
  id: 'a2c_03',
  title: '一句话折断的旗',
  text: ['（待写）'],
  choices: [
    {
      text: '念出他的原话：我的矛不指向塞拉人',
      if: '!flag.called_sic',
      effects: ['flag called_sic', { if: 'world.rings > 2', then: ['world rings -1'] }],
      goto: 'a2c_04',
    },
    { text: '贴着矛尖从第一个走到最后一个：你怎么不喊冲锋？', if: 'flag.called_sic', effects: ['rep spear -1'], goto: 'a2c_04' },
    {
      text: '对他的兵喊：他有不发饷的怪物兵，明年你们全滚蛋',
      check: { skill: 'persuasion', dc: 15 },
      ok: { text: '（待写）', effects: ['rep spear +2'], goto: 'a2c_04' },
      fail: { text: '（待写）', effects: ['damage 2d8'], goto: 'a2c_04' },
    },
    { text: '退到莉希尔身后，让她数到三', effects: ['world war +2', 'rep spear -3', 'rep hero +1'], goto: 'a2c_04' },
    { text: '抓住第一根矛，折了，还给他', if: "class in ['fighter','barbarian']", tag: '战士', effects: ['rep spear +1', 'damage 1d6'], goto: 'a2c_04' },
    { text: '看一眼那五千个矛尖', if: 'is.god', tag: '神', effects: ['world war -2'], goto: 'a2c_04' },
  ],
},

a2c_04: {
  id: 'a2c_04',
  title: '赔罪的盔甲',
  text: ['（待写）'],
  first: ['codex blood_frenzy'],
  choices: [
    { text: '把它们装回礼车，原样退给西克雷奥', effects: ['flag c_beasts_used', 'world war +1', 'flag varila_left', 'companion -varila'], goto: 'a2c_05' },
    {
      text: '一顶一顶摘下头盔，放它们回林子',
      combat: {
        title: '半夜的营门',
        intro: '（待写）',
        enemies: [{ id: 'merc_captain', name: '西克雷奥的副将' }, { id: 'sellsword', n: 3 }],
        specials: [
          {
            id: 'sp1',
            name: '夺下他手里的哨子',
            desc: '哨子一响，怪物就咬人。',
            check: { skill: 'sleight', dc: 14 },
            success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foes 1', end: 'win', text: ['（待写）'] }],
        win: { effects: ['flag c_beasts_freed', 'world groves +1'], goto: 'a2c_05', text: '（待写）' },
        lose: { effects: ['flag c_beasts_freed', 'world groves +1', 'damage 2d6'], goto: 'a2c_05', text: '（待写）' },
      },
    },
    {
      text: '叫它们自己挑：想算账的站着，想回家的坐下',
      check: { skill: 'animal', alt: ['persuasion'], dc: 14 },
      ok: { text: '（待写）', effects: ['flag c_beasts_freed', 'world groves +1'], goto: 'a2c_05' },
      fail: { text: '（待写）', effects: ['flag c_beasts_freed', 'rep blade -1'], goto: 'a2c_05' },
    },
  ],
},

a2c_05: {
  id: 'a2c_05',
  title: '两口油锅',
  text: ['（待写）'],
  first: ['codex maru', 'codex dahvar'],
  choices: [
    {
      text: '手停在锅边，念出他的原话：我不说一句假神谕',
      if: '!flag.called_dah',
      effects: ['flag called_dah', { if: 'world.rings > 2', then: ['world rings -1'] }, 'flag maru_broken', 'rep zeal +2'],
      goto: 'a2c_06',
    },
    {
      text: '念完他那句，把台子让给玛茹：讲你自己的事',
      if: '!flag.called_dah',
      effects: ['flag called_dah', { if: 'world.rings > 2', then: ['world rings -1'] }, 'flag maru_free'],
      goto: 'a2c_06',
    },
    { text: '对他说：换一口，我用你那口', effects: ['flag maru_broken', 'rep zeal -1'], goto: 'a2c_06' },
    { text: '贴着他的耳朵说：夜里那个姑娘，也跟我说话了', effects: ['flag maru_free', 'rep zeal +1'], goto: 'a2c_06' },
  ],
},

a2c_06: {
  id: 'a2c_06',
  title: '咬手掌',
  text: ['（待写）'],
  first: [
    'date 1565年头场雪',
    'codex green_trade',
    'codex ozgarom',
    'rest short',
    { if: 'world.rings > 2', then: ['world rings -1'] },
    { if: '!flag.gurzan_told', then: ['flag gurzan_angry'] },
    'codex bramash',
    { if: 'flag.maru_free', then: ['quest q_gurzan done'] },
  ],
  choices: [
    { text: '咬下去：我坐上那把椅子那天，海上再没有一个奴隶', effects: ['flag c_bram', 'damage 1d6'], goto: 'a2c_07' },
    {
      text: '先把右手放到他的斧子下面：那三百条命，你先砍',
      check: { abil: 'con', dc: 14, save: true },
      ok: { text: '（待写）', effects: ['flag c_bram', 'damage 1d6'], goto: 'a2c_07' },
      fail: { text: '（待写）', effects: ['flag c_bram', 'damage 2d6'], goto: 'a2c_07' },
    },
    { text: '不咬，拿钱买他的船', effects: [{ if: 'gold >= 80', then: ['gold -80'], else: ['rep commons -1'] }], goto: 'a2c_07' },
    { text: '报出四十一号，再咬', if: "origin == 'chain'", tag: '锁链', effects: ['flag c_bram'], goto: 'a2c_07' },
    {
      text: '不等了，今晚就去把塞拉的事了结',
      tag: '神',
      if: 'is.god',
      goto: 'gd_c_01',
      effects: ['unflag gd_from_a1', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_a2'],
    },
  ],
},

a2c_07: {
  id: 'a2c_07',
  title: '煮开的港湾',
  text: ['（待写）'],
  first: ['date 1566年6月', 'codex cascolunn', 'flag own_oath_c', { if: 'flag.felian_debt', then: ['flag c_colonel'] }, 'quest q_main_c stage 2'],
  choices: [
    {
      text: '伸出右手，自己去拉烧红的闸',
      check: { abil: 'con', dc: 14, save: true },
      ok: { text: '（待写）', goto: 'a2c_08' },
      fail: { text: '（待写）', effects: ['damage 2d8'], goto: 'a2c_08' },
    },
    { text: '叫怪物兵从海底走过去，爬洛伦特人的锚链', if: 'flag.c_beasts_used', effects: ['world trust -1', 'rep blade -1'], goto: 'a2c_08' },
    {
      text: '自己掌舵撞住旗舰，把整支舰队卡在湾口',
      combat: {
        title: '旗舰的甲板',
        intro: '（待写）',
        enemies: [{ id: 's1563_marine', n: 2, hpMult: 0.6 }, { id: 'archer', n: 2 }],
        specials: [
          {
            id: 'sp1',
            name: '砍断帆索，盖住炮手',
            desc: '主帆就挂在他们头顶。',
            check: { skill: 'sleight', dc: 14 },
            success: { text: '（待写）', dmgAll: '2d6' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'round 3', dmgFoes: '3d6 fire', dmgParty: '1d6 fire', text: ['（待写）'] }],
        win: { goto: 'a2c_08', text: '（待写）' },
        lose: { effects: ['damage 2d6'], goto: 'a2c_08', text: '（待写）' },
      },
    },
    { text: '去开那道你从小擦到大的闸：它往左拧', if: "origin == 'craft'", tag: '工坊', goto: 'a2c_08' },
  ],
},

a2c_08: {
  id: 'a2c_08',
  title: '抵债人',
  text: ['（待写）'],
  first: ['codex endral', 'flag know_debt', 'codex debt_1494'],
  choices: [
    { text: '把十一行抄在手心里，没名字的去问凯德', effects: ['flag c_eleven'], goto: 'a2c_09' },
    { text: '抓起借据冲到火堆前，当着全军揭穿她', effects: ['rep hero -1'], goto: 'a2c_09' },
    {
      text: '把剑匣锁好，回去坐到她身边，替她倒酒',
      check: { skill: 'deception', dc: 14 },
      ok: { text: '（待写）', goto: 'a2c_09' },
      fail: { text: '（待写）', effects: ['rep hero -1'], goto: 'a2c_09' },
    },
  ],
},

a2c_09: {
  id: 'a2c_09',
  title: '一条鱼的时间',
  text: ['（待写）'],
  first: [
    'flag nikki_confessed',
    { if: 'flag.gurzan_angry', then: ['flag gurzan_left', 'companion -gurzan'], else: ['flag gurzan_oath'] },
    'quest q_nikki stage 2',
  ],
  choices: [
    {
      text: '打翻酒杯，让妮姬趁乱开剑匣',
      if: 'var.c_days < 2',
      check: { skill: 'sleight', dc: 15 },
      ok: { text: '（待写）', effects: ['var c_days +1', 'flag c_note', 'item +s1563_note'] },
      fail: { text: '（待写）', effects: ['var c_days +1'] },
      once: true,
    },
    {
      text: '贴着凯德耳朵问：明天她动手，你的弩对着谁？',
      if: 'var.c_days < 2',
      check: { skill: 'persuasion', dc: 14, adv: 'flag.c_eleven' },
      ok: { text: '（待写）', effects: ['var c_days +1', 'flag kayd_told'] },
      fail: { text: '（待写）', effects: ['var c_days +1'] },
      once: true,
    },
    {
      text: '对上校夫人说：明晚叫你丈夫把船停到下游去',
      if: 'var.c_days < 2',
      check: { skill: 'persuasion', dc: 13, adv: 'flag.felian_debt' },
      ok: { text: '（待写）', effects: ['var c_days +1', 'flag c_ship_out', 'flag c_colonel'] },
      fail: { text: '（待写）', effects: ['var c_days +1'] },
      once: true,
    },
    { text: '当面问她：要是有人替你死，你睡得着吗？', if: 'var.c_days < 2 && flag.love_lithiel', effects: ['var c_days +1'], once: true, result: ['（待写）'] },
    { text: '把鱼吃完，跟她碰杯', goto: 'a2c_10' },
  ],
},

a2c_10: {
  id: 'a2c_10',
  title: '庆功宴',
  text: ['（待写）'],
  first: ['codex star_elf'],
  choices: [
    { text: '跪下去', effects: ['flag c_knelt'], goto: 'a2c_11' },
    { text: '站着，满嘴是血也把话说完', effects: ['damage 2d6', 'rep blade +1'], goto: 'a2c_11' },
    { text: '先跪一下，再站起来：我当时说的是，就这一次', if: 'flag.swore_once', effects: ['rep blade +1'], goto: 'a2c_11' },
    {
      text: '念出她那句：我不让任何人替我死',
      if: '!flag.called_lith',
      effects: ['flag called_lith', { if: 'world.rings > 2', then: ['world rings -1'] }, 'damage 1d6'],
      goto: 'a2c_11',
    },
    {
      text: '说：不跪',
      if: 'is.god',
      tag: '神',
      effects: ['flag c_saved_men', 'flag c_no_dead', { if: 'flag.gurzan_oath', then: ['flag gurzan_spared'] }],
      goto: 'a2c_12',
    },
  ],
},

a2c_11: {
  id: 'a2c_11',
  title: '冰里的人',
  text: ['（待写）'],
  choices: [
    {
      text: '先凿上校的船',
      if: '!flag.t_a2c_11_2 && !flag.c_ship_out',
      effects: ['flag c_saved_col', 'flag c_colonel', 'flag t_a2c_11_2'],
      once: true,
      result: ['（待写）'],
    },
    { text: '先凿你最怕失去的那个人', if: '!flag.t_a2c_11_2', effects: ['flag c_saved_dear', 'flag t_a2c_11_2'], once: true, result: ['（待写）'] },
    { text: '先凿最靠边的两百个新兵', if: '!flag.t_a2c_11_2', effects: ['flag c_saved_men', 'flag t_a2c_11_2'], once: true, result: ['（待写）'] },
    { text: '对哈兹格说：你说过不丢下我。他会死', if: 'flag.t_a2c_11_2 && flag.gurzan_oath', effects: ['flag gurzan_dead', 'companion -gurzan'], goto: 'a2c_12' },
    {
      text: '自己挡住冰甲兵，让岸上的人下来凿',
      if: 'flag.t_a2c_11_2',
      effects: [{ if: 'flag.gurzan_oath', then: ['flag gurzan_spared'] }],
      combat: {
        title: '河面',
        intro: '（待写）',
        enemies: [{ id: 's1563_ice_guard', n: 2 }],
        specials: [
          {
            id: 'sp1',
            name: '把宴会的酒泼上去点着',
            desc: '三十桌的酒还冻在桌上。',
            check: { skill: 'athletics', dc: 14 },
            success: { text: '（待写）', dmgAll: '3d6', type: 'fire' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'round 4', end: 'win', text: ['（待写）'] }, { when: 'foe 50%', text: ['（待写）'] }],
        win: { goto: 'a2c_12', text: '（待写）' },
        lose: { effects: ['damage 2d6'], goto: 'a2c_12', text: '（待写）' },
      },
    },
    {
      text: '扔了斧子走到她面前：化开，我跟你走',
      if: 'flag.t_a2c_11_2',
      effects: [{ if: 'flag.gurzan_oath', then: ['flag gurzan_spared'] }, 'rep blade -1'],
      goto: 'a2c_12',
    },
  ],
},

a2c_12: {
  id: 'a2c_12',
  title: '拿去',
  text: ['（待写）'],
  first: ['flag life_paid', 'companion -varila', 'companion -gurzan', 'companion -nikki', 'companion -talren', 'companion -sena'],
  choices: [
    { text: '把她的剑尖拉到自己胸口：你说这条命是你的，拿去', effects: ['damage 1d6'], goto: 'a2c_13' },
    { text: '跪直了，对着对岸喊：替她数，数到三请她动手', effects: ['flag c_counted', 'rep blade +2'], goto: 'a2c_13' },
    { text: '抱住她，把剑夹在两个人中间：你来', if: 'flag.love_lithiel', goto: 'a2c_13' },
    { text: '抱住她一起往山谷里跳：要我的命，自己下来拿', effects: ['damage 3d6'], goto: 'a2c_13' },
  ],
},

a2c_13: {
  id: 'a2c_13',
  title: '头场雪，谷底',
  text: ['（待写）'],
  first: ['date 1566年头场雪', 'level 6', 'rest long'],
  choices: [
    { text: '让她按：你要的是我的命，还是我的胳膊？', if: '!flag.ring_done', once: true, effects: ['flag ring_done', 'flag ring_let'], result: ['（待写）'] },
    {
      text: '推开她的手：离我远一点',
      if: '!flag.ring_done',
      once: true,
      effects: ['flag ring_done', 'flag ring_refused', { if: 'world.rings > 2', then: ['world rings -1'] }],
      result: ['（待写）'],
    },
    { text: '反过来攥住她的手，把它焐热', if: '!flag.ring_done', once: true, effects: ['flag ring_done', 'flag ring_warmed', 'damage 1d8'], result: ['（待写）'] },
    {
      text: '趁她弯腰，夺她的剑',
      if: '!flag.ring_done',
      once: true,
      check: { skill: 'athletics', alt: ['sleight'], dc: 16 },
      ok: { text: '（待写）', effects: ['flag ring_done', 'flag ring_seized', { if: 'world.rings > 2', then: ['world rings -1'] }] },
      fail: { text: '（待写）', effects: ['flag ring_done', 'flag ring_seized', 'damage 2d8', { if: 'world.rings > 2', then: ['world rings -1'] }] },
    },
    { text: '朝那个喘气的东西爬过去', if: 'flag.ring_done', goto: 'a3c_01' },
    { text: '剁下右手扔给她，空着袖子回下城', if: 'flag.ring_done', goto: 'a3b_01', effects: ['flag crossed', 'flag lost_hand', 'damage 3d6', 'rep hero -2'] },
    { text: '丢下冰里的三千人进林子，哪怕背了自己的誓', if: 'flag.ring_done', goto: 'a3g_01', effects: ['flag crossed', 'flag fangs', 'rep blade -2'] },
    { text: '不打了，上归潮号', goto: 'end_away', effects: ['flag walked_away'] },
  ],
},

};
