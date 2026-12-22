export const SCENES = {

a3c_01: {
  id: 'a3c_01',
  title: '戴王冠的怪物',
  chapter: '第三幕 · 戴王冠的怪物',
  text: ['（待写）'],
  first: [
    'date 1567年春',
    'flag half_crown',
    'flag emperor_found',
    { if: 'item.s1563_halfcrown < 1', then: ['item +s1563_halfcrown'] },
    'unflag fangs',
    'codex split_crown',
    { if: 'flag.crossed', then: [{ if: 'flag.rt_b', then: ['quest q_main_b fail'] }, { if: 'flag.rt_g', then: ['quest q_main_g fail'] }] },
    'quest q_main_c stage 3',
  ],
  choices: [
    {
      text: '抓住王冠，一把拔出来',
      check: { skill: 'athletics', alt: ['medicine'], dc: 14 },
      ok: { text: '（待写）', goto: 'a3c_02' },
      fail: { text: '（待写）', effects: ['damage 2d8'], goto: 'a3c_02' },
    },
    { text: '跪下来跟它说：陛下，是我，桌子下面那个', goto: 'a3c_02' },
    {
      text: '抄起车轴先下手',
      combat: {
        title: '谷底',
        intro: '（待写）',
        enemies: [{ id: 's1563_emperor' }],
        fleeable: false,
        beats: [{ when: 'foe 60%', end: 'win', text: ['（待写）'] }, { when: 'hero 40%', end: 'win', text: ['（待写）'] }],
        win: { goto: 'a3c_02', text: '（待写）' },
        lose: { effects: ['damage 2d6'], goto: 'a3c_02', text: '（待写）' },
        noAwe: true,
      },
    },
    { text: '拔出来以后，又给它戴回去：这是你的', effects: ['rep crown +1'], goto: 'a3c_02' },
  ],
},

a3c_02: {
  id: 'a3c_02',
  title: '我出一个价',
  text: ['（待写）'],
  first: [
    'companion +kayd',
    'flag met_kayd',
    'companion +nikki',
    { if: '!flag.gurzan_dead && !flag.gurzan_left', then: ['companion +gurzan'] },
    { if: '!flag.varila_left', then: ['companion +varila'] },
    'flag nikki_confessed',
    'flag know_debt',
  ],
  choices: [
    { text: '扯开衣服，让全军看你身上的伤', effects: ['flag c_army', 'rep blade +2'], goto: 'a3c_03' },
    {
      text: '举手：我出一个价，一枚金冠也没有，三千人全带走',
      check: { skill: 'intimidation', dc: 15 },
      ok: { text: '（待写）', effects: ['flag c_army'], goto: 'a3c_03' },
      fail: { text: '（待写）', effects: ['flag c_army', 'damage 2d8'], goto: 'a3c_03' },
    },
    { text: '只带走自己站出来的老兵，别的让他卖', effects: ['gold +60', 'rep commons -2'], goto: 'a3c_03' },
    { text: '坐到拍卖台上：我也卖，谁出价？', if: 'is.god', tag: '神', effects: ['flag c_army'], goto: 'a3c_03' },
  ],
},

a3c_03: {
  id: 'a3c_03',
  title: '守到他闭眼',
  text: ['（待写）'],
  first: ['codex leya'],
  choices: [
    { text: '接过锉刀，替他锉完这一次，听他说女儿', effects: ['flag kayd_forgiven'], goto: 'a3c_04' },
    { text: '把锉刀扔了：他眼睛还睁着，你站起来接着守', effects: ['flag kayd_forgiven', 'approval kayd +2'], goto: 'a3c_04' },
    { text: '告诉他：他不怪你，我怪你，你来杀过我三次', effects: ['rep blade +1'], goto: 'a3c_04' },
    { text: '叫他把苇湾死的人念一遍', if: "origin == 'coast'", tag: '血林', effects: ['flag kayd_forgiven', 'rep kwineh +1'], goto: 'a3c_04' },
  ],
},

a3c_04: {
  id: 'a3c_04',
  title: '他说他不坐',
  text: ['（待写）'],
  choices: [
    { text: '答应他：名字归你记，人归我管', effects: ['flag cala_served', 'flag c_crown', 'item +s1563_crown', 'item -s1563_halfcrown'], goto: 'a3c_05' },
    { text: '不答应，从他怀里把王冠拽出来，他会死', effects: ['flag cala_dead', 'flag c_crown', 'item +s1563_crown', 'item -s1563_halfcrown'], goto: 'a3c_05' },
    {
      text: '叫人把他放到那把椅子上：坐',
      effects: [{ if: '!flag.called_cala', then: ['flag called_cala', { if: 'world.rings > 2', then: ['world rings -1'] }] }],
      combat: {
        title: '坐',
        intro: '（待写）',
        enemies: [{ id: 's1563_cala' }],
        fleeable: false,
        beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foe 70%', end: 'win', text: ['（待写）'] }, { when: 'hero 30%', end: 'win', text: ['（待写）'] }],
        win: { effects: ['flag cala_turned', 'flag c_crown', 'item +s1563_crown', 'item -s1563_halfcrown'], goto: 'a3c_05', text: '（待写）' },
        lose: { effects: ['flag cala_turned', 'flag c_crown', 'item +s1563_crown', 'item -s1563_halfcrown', 'damage 2d6'], goto: 'a3c_05', text: '（待写）' },
      },
    },
    { text: '连人带王冠送给莉希尔，换一个月不打仗', effects: ['world war -2'], goto: 'a3c_05' },
    {
      text: '当场把两半王冠的断口磨平，合给他看',
      if: "origin == 'craft'",
      tag: '工坊',
      effects: ['flag cala_served', 'flag c_crown', 'item +s1563_crown', 'item -s1563_halfcrown', 'rep crown +1'],
      goto: 'a3c_05',
    },
  ],
},

a3c_05: {
  id: 'a3c_05',
  title: '换走三千人',
  text: ['（待写）'],
  first: ['level 8', 'rest long'],
  choices: [
    { text: '咬破手掌答应布拉马什：船只运人，不运奴隶', if: '!flag.c_bram', effects: ['flag c_bram', 'damage 1d6'], once: true, result: ['（待写）'] },
    { text: '一脚把莫雷尔的箱子踹进海里', if: "origin == 'chain' && !flag.t_box", tag: '锁链', effects: ['flag c_bram', 'flag t_box'], once: true, result: ['（待写）'] },
    {
      text: '裹着头巾坐在第一排，等军官走近再掀毯子',
      combat: {
        title: '退潮的沙滩',
        intro: '（待写）',
        enemies: [{ id: 's1563_marine', n: 4 }],
        specials: [
          {
            id: 'sp1',
            name: '往他们脸上扬沙子',
            desc: '退潮的沙子又湿又沉。',
            check: { skill: 'sleight', dc: 14 },
            success: { text: '（待写）', applyAll: { cond: 'blinded', turns: 1 } },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'round 3', applyFoes: { cond: 'slowed', turns: 1 }, text: ['（待写）'] }],
        win: { goto: 'a3c_06', text: '（待写）' },
        lose: { effects: ['damage 2d6'], goto: 'a3c_06', text: '（待写）' },
      },
    },
    {
      text: '装成走不动的老太太，让他们把你抬上炮台',
      check: { skill: 'deception', dc: 15 },
      ok: { text: '（待写）', goto: 'a3c_06' },
      fail: { text: '（待写）', effects: ['damage 2d8'], goto: 'a3c_06' },
    },
    { text: '只换塞拉人，兽人自己想办法', effects: ['rep commons +1', 'world trust -1'], goto: 'a3c_06' },
    { text: '叫第一颗炮弹停下，原路回去', if: 'is.god', tag: '神', effects: ['world war -1'], goto: 'a3c_06' },
  ],
},

a3c_06: {
  id: 'a3c_06',
  title: '把手套摘了',
  text: ['（待写）'],
  first: ['date 1567年秋', 'flag glove_off'],
  choices: [
    {
      text: '攥住她的右手，硬扯',
      check: { skill: 'athletics', dc: 15, adv: 'flag.ring_warmed || flag.ring_seized' },
      ok: { text: '（待写）', goto: 'a3c_07' },
      fail: { text: '（待写）', effects: ['damage 2d8'], goto: 'a3c_07' },
    },
    {
      text: '假装答应，伸手跟她握',
      check: { skill: 'deception', dc: 14 },
      ok: { text: '（待写）', goto: 'a3c_07' },
      fail: { text: '（待写）', effects: ['damage 1d8'], goto: 'a3c_07' },
    },
    { text: '展开借据给两岸看：手放上来，比一比', if: 'flag.c_note', effects: ['rep hero -2'], goto: 'a3c_07' },
    { text: '亲一下她的手背，咬住手套往下拽', if: 'flag.love_lithiel', goto: 'a3c_07' },
  ],
},

a3c_07: {
  id: 'a3c_07',
  title: '满城人挡在她前面',
  text: ['（待写）'],
  first: [{ if: 'flag.crossed && flag.rt_g', then: ['companion +talren'] }, { if: "origin == 'coast'", then: ['flag sena_told'] }],
  choices: [
    { text: '扔了剑，一个人走进人墙', effects: ['flag c_wall_open', 'damage 1d8'], goto: 'a3c_08' },
    {
      text: '跳进护城河，先捞掉下去的人',
      check: { skill: 'athletics', dc: 14 },
      ok: { text: '（待写）', effects: ['flag c_wall_open'], goto: 'a3c_08' },
      fail: { text: '（待写）', effects: ['flag c_wall_open', 'damage 2d6'], goto: 'a3c_08' },
    },
    { text: '下令：冲进去', effects: ['flag c_wall_broken', 'world trust -3', 'world war +1'], goto: 'a3c_08' },
    {
      text: '叫林子边那些摘了头盔的怪物过来认亲',
      if: 'flag.c_beasts_freed || flag.c_beasts_used',
      effects: [{ if: 'flag.c_beasts_used', then: ['flag c_wall_broken', 'world trust -3'], else: ['flag c_wall_open'] }],
      goto: 'a3c_08',
    },
  ],
},

a3c_08: {
  id: 'a3c_08',
  title: '满街的冰',
  text: ['（待写）'],
  first: ['rest short'],
  choices: [
    {
      text: '从案板上扑过去，把她撞下马',
      combat: {
        title: '王宫台阶',
        intro: '（待写）',
        enemies: [{ id: 's1563_lithiel' }, { id: 's1563_ice_guard', n: 2 }],
        specials: [
          {
            id: 'sp1',
            name: '把她的马往冰沟里引',
            desc: '台阶下面全是她自己冻的冰。',
            check: { skill: 'athletics', dc: 15 },
            success: { text: '（待写）', dmgAll: '2d8' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'foe 60%', applyParty: { cond: 'restrained', turns: 1 }, text: ['（待写）'] }, { when: 'foe 30%', end: 'win', text: ['（待写）'] }],
        win: { goto: 'a3c_09', text: '（待写）' },
        lose: { effects: ['damage 3d6'], goto: 'a3c_09', text: '（待写）' },
      },
    },
    {
      text: '叫那两百个新兵抄近路，在前面街口凿一条沟',
      if: 'flag.c_saved_men',
      check: { skill: 'insight', dc: 15, mods: [{ if: "origin == 'coast'", n: 10, why: '你知道她非走那个街口不可' }] },
      ok: {
        text: '（待写）',
        combat: {
          title: '王宫台阶',
          intro: '（待写）',
          enemies: [{ id: 's1563_lithiel' }, { id: 's1563_ice_guard', n: 2 }],
          specials: [
            {
              id: 'sp1',
              name: '把她的马往冰沟里引',
              desc: '台阶下面全是她自己冻的冰。',
              check: { skill: 'athletics', dc: 15 },
              success: { text: '（待写）', dmgAll: '2d8' },
              fail: { text: '（待写）' },
            },
          ],
          fleeable: false,
          beats: [
            { when: 'foe 60%', applyParty: { cond: 'restrained', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 30%', end: 'win', text: ['（待写）'] },
            { when: 'round 1', dmgFoes: '6d8', text: ['（待写）'] },
          ],
          win: { goto: 'a3c_09', text: '（待写）' },
          lose: { effects: ['damage 3d6'], goto: 'a3c_09', text: '（待写）' },
        },
      },
      fail: {
        text: '（待写）',
        combat: {
          title: '王宫台阶',
          intro: '（待写）',
          enemies: [{ id: 's1563_lithiel' }, { id: 's1563_ice_guard', n: 2 }],
          specials: [
            {
              id: 'sp1',
              name: '把她的马往冰沟里引',
              desc: '台阶下面全是她自己冻的冰。',
              check: { skill: 'athletics', dc: 15 },
              success: { text: '（待写）', dmgAll: '2d8' },
              fail: { text: '（待写）' },
            },
          ],
          fleeable: false,
          beats: [{ when: 'foe 60%', applyParty: { cond: 'restrained', turns: 1 }, text: ['（待写）'] }, { when: 'foe 30%', end: 'win', text: ['（待写）'] }],
          win: { goto: 'a3c_09', text: '（待写）' },
          lose: { effects: ['damage 3d6'], goto: 'a3c_09', text: '（待写）' },
        },
      },
    },
    {
      text: '半路跳下来，先砸开冰，把街上的人放出来',
      effects: ['damage 2d8', 'world trust +2'],
      combat: {
        title: '王宫台阶',
        intro: '（待写）',
        enemies: [{ id: 's1563_lithiel' }, { id: 's1563_ice_guard', n: 2 }],
        allies: [{ id: 'man_at_arms', n: 2 }],
        specials: [
          {
            id: 'sp1',
            name: '把她的马往冰沟里引',
            desc: '台阶下面全是她自己冻的冰。',
            check: { skill: 'athletics', dc: 15 },
            success: { text: '（待写）', dmgAll: '2d8' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'foe 60%', applyParty: { cond: 'restrained', turns: 1 }, text: ['（待写）'] }, { when: 'foe 30%', end: 'win', text: ['（待写）'] }],
        win: { goto: 'a3c_09', text: '（待写）' },
        lose: { effects: ['damage 3d6'], goto: 'a3c_09', text: '（待写）' },
      },
    },
    {
      text: '叫上校把船上的锚链横着拉过街',
      if: 'flag.c_saved_col',
      combat: {
        title: '王宫台阶',
        intro: '（待写）',
        enemies: [{ id: 's1563_lithiel' }],
        specials: [
          {
            id: 'sp1',
            name: '把她的马往冰沟里引',
            desc: '台阶下面全是她自己冻的冰。',
            check: { skill: 'athletics', dc: 15 },
            success: { text: '（待写）', dmgAll: '2d8' },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [{ when: 'foe 60%', applyParty: { cond: 'restrained', turns: 1 }, text: ['（待写）'] }, { when: 'foe 30%', end: 'win', text: ['（待写）'] }],
        win: { goto: 'a3c_09', text: '（待写）' },
        lose: { effects: ['damage 3d6'], goto: 'a3c_09', text: '（待写）' },
      },
    },
  ],
},

a3c_09: {
  id: 'a3c_09',
  title: '椅子下面的人',
  text: ['（待写）'],
  first: ['flag know_elissa', 'world rings =1', 'codex mother_tree', 'codex elissa'],
  choices: [
    { text: '问她：这三十七根是谁的？', once: true, result: ['（待写）'] },
    { text: '告诉她：外面过了七十三年', once: true, result: ['（待写）'] },
    {
      text: '告诉她们两个：王冠我戴，债我一个人扛',
      goto: 'rw_c_01',
      req: 'is.god || (flag.c_crown && flag.c_army && flag.c_bram)',
      reqText: '需要：两半王冠都在你手里，凯德和全军咬过手掌认你，布拉马什的船队跟你结了盟',
    },
    { text: '先把莉希尔拉开，别让她碰树根', goto: 'f_c_01' },
    {
      text: '不等头场雪了，现在就去了结',
      tag: '神',
      if: 'is.god',
      goto: 'gd_c_01',
      effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_f', 'flag gd_from_a3'],
    },
  ],
},

f_c_01: {
  id: 'f_c_01',
  title: '就一次，替我按',
  chapter: '终章 · 就一次，替我按',
  text: ['（待写）'],
  first: ['level 10', 'rest long', 'quest q_main_c stage 4'],
  choices: [
    { text: '答应她，把手伸向树根', goto: 'f_c_02' },
    { text: '骂醒她：七十三年了，你自己按！', goto: 'f_c_02' },
    { text: '吻她：我陪你一起按', if: 'flag.love_lithiel', goto: 'f_c_02' },
    { text: '拔剑：我的命早还过了，你没有资格要', effects: ['rep blade +1'], goto: 'f_c_02' },
    { text: '先问她：那天夜里，你为什么下来找我？', if: 'flag.ring_let', once: true, result: ['（待写）'] },
    {
      text: '往宫顶上看了一眼，走进去',
      tag: '神',
      if: 'is.god',
      goto: 'gd_c_01',
      effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'flag gd_from_f'],
    },
  ],
},

f_c_02: {
  id: 'f_c_02',
  title: '水淹大殿',
  text: ['（待写）'],
  choices: [
    {
      text: '背靠洞口站着，一步不退',
      combat: {
        title: '水淹大殿',
        intro: '（待写）',
        enemies: [{ id: 's1563_lithiel' }],
        specials: [
          {
            id: 'sp1',
            name: '把她推进殿门口的激流里',
            desc: '水从门外往里灌，站都站不住。',
            check: { skill: 'athletics', dc: 16 },
            success: { text: '（待写）', dmgAll: '2d8', applyAll: { cond: 'slowed', turns: 2 } },
            fail: { text: '（待写）' },
          },
        ],
        fleeable: false,
        beats: [
          { when: 'round 2', dmgParty: '1d8', applyParty: { cond: 'focused', turns: 3 }, text: ['（待写）'] },
          { when: 'foe 60%', applyParty: { cond: 'restrained', turns: 1 }, text: ['（待写）'] },
          { when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] },
          { when: 'foe 30%', applyFoes: { cond: 'slowed', turns: 2 }, text: ['（待写）'] },
        ],
        win: { goto: 'f_c_03', text: '（待写）' },
        lose: { effects: ['damage 3d6'], goto: 'f_c_03', text: '（待写）' },
      },
    },
    {
      text: '把她引到殿门口，离洞越远越好',
      check: { skill: 'acrobatics', dc: 16 },
      ok: {
        text: '（待写）',
        combat: {
          title: '水淹大殿',
          intro: '（待写）',
          enemies: [{ id: 's1563_lithiel' }],
          specials: [
            {
              id: 'sp1',
              name: '把她推进殿门口的激流里',
              desc: '水从门外往里灌，站都站不住。',
              check: { skill: 'athletics', dc: 16 },
              success: { text: '（待写）', dmgAll: '2d8', applyAll: { cond: 'slowed', turns: 2 } },
              fail: { text: '（待写）' },
            },
          ],
          fleeable: false,
          beats: [
            { when: 'round 1', applyFoes: { cond: 'slowed', turns: 2 }, text: ['（待写）'] },
            { when: 'foe 60%', applyParty: { cond: 'restrained', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 30%', applyFoes: { cond: 'slowed', turns: 2 }, text: ['（待写）'] },
          ],
          win: { goto: 'f_c_03', text: '（待写）' },
          lose: { effects: ['damage 3d6'], goto: 'f_c_03', text: '（待写）' },
        },
      },
      fail: {
        text: '（待写）',
        effects: ['damage 2d8'],
        combat: {
          title: '水淹大殿',
          intro: '（待写）',
          enemies: [{ id: 's1563_lithiel' }],
          specials: [
            {
              id: 'sp1',
              name: '把她推进殿门口的激流里',
              desc: '水从门外往里灌，站都站不住。',
              check: { skill: 'athletics', dc: 16 },
              success: { text: '（待写）', dmgAll: '2d8', applyAll: { cond: 'slowed', turns: 2 } },
              fail: { text: '（待写）' },
            },
          ],
          fleeable: false,
          beats: [
            { when: 'foe 60%', applyParty: { cond: 'restrained', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 30%', applyFoes: { cond: 'slowed', turns: 2 }, text: ['（待写）'] },
          ],
          win: { goto: 'f_c_03', text: '（待写）' },
          lose: { effects: ['damage 3d6'], goto: 'f_c_03', text: '（待写）' },
        },
      },
    },
    {
      text: '学老皇帝那一招：先让她刺中',
      check: { abil: 'con', dc: 16, save: true, mods: [{ if: 'flag.ring_seized', n: 20, why: '剑上那道崩口还在' }] },
      ok: { text: '（待写）', effects: ['damage 2d6'], goto: 'f_c_03' },
      fail: {
        text: '（待写）',
        effects: ['damage 3d8'],
        combat: {
          title: '水淹大殿',
          intro: '（待写）',
          enemies: [{ id: 's1563_lithiel' }],
          specials: [
            {
              id: 'sp1',
              name: '把她推进殿门口的激流里',
              desc: '水从门外往里灌，站都站不住。',
              check: { skill: 'athletics', dc: 16 },
              success: { text: '（待写）', dmgAll: '2d8', applyAll: { cond: 'slowed', turns: 2 } },
              fail: { text: '（待写）' },
            },
          ],
          fleeable: false,
          beats: [
            { when: 'foe 60%', applyParty: { cond: 'restrained', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 50%', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] },
            { when: 'foe 30%', applyFoes: { cond: 'slowed', turns: 2 }, text: ['（待写）'] },
          ],
          win: { goto: 'f_c_03', text: '（待写）' },
          lose: { effects: ['damage 3d6'], goto: 'f_c_03', text: '（待写）' },
        },
      },
    },
  ],
},

f_c_03: {
  id: 'f_c_03',
  title: '是我自己按的',
  text: ['（待写）'],
  choices: [
    { text: '顺着她说：对，她跟我也是这么讲的', effects: ['flag lie_kept', { if: '!flag.called_lith', then: ['flag called_lith'] }], goto: 'f_c_04' },
    { text: '戳破她：她在发烧，是莉希尔掰开她的手按的', effects: ['flag lie_broken', { if: '!flag.called_lith', then: ['flag called_lith'] }], goto: 'f_c_04' },
    {
      text: '问莉希尔：她说的是真的吗？你自己答',
      effects: ['flag lie_broken', 'rep hero +1', { if: '!flag.called_lith', then: ['flag called_lith'] }],
      goto: 'f_c_04',
    },
  ],
},

f_c_04: {
  id: 'f_c_04',
  title: '她抓住了树根',
  text: ['（待写）'],
  first: ['quest q_nikki done'],
  choices: [
    { text: '把艾莉莎往外拉，冲莉希尔喊：轮到你了！', if: '!flag.t_f_c_04_2', effects: ['flag t_f_c_04_2'], once: true, result: ['（待写）'] },
    { text: '自己伸手去抓树根', if: '!flag.t_f_c_04_2', effects: ['damage 1d6', 'flag t_f_c_04_2'], once: true, result: ['（待写）'] },
    {
      text: '把手伸给她，陪她走完这三步',
      if: '!flag.t_f_c_04_2 && (flag.ring_warmed || flag.love_lithiel)',
      effects: ['flag t_f_c_04_2'],
      once: true,
      result: ['（待写）'],
    },
    {
      text: '工坊的旧账：当众砸了刻着自己符纹的母模',
      if: "flag.t_f_c_04_2 && origin == 'craft'",
      tag: '工坊',
      effects: ['flag pv_done', 'flag ise_back', { if: 'item.s1563_crown > 0', then: ['item -s1563_crown', 'item +s1563_halfcrown'] }],
      goto: 'end_c',
    },
    {
      text: '锁链的旧账：当众喊出自己的真名，把歌唱完',
      if: "flag.t_f_c_04_2 && origin == 'chain'",
      tag: '锁链',
      effects: ['flag pv_done', 'flag sawen_back', { if: 'item.s1563_crown > 0', then: ['item -s1563_crown', 'item +s1563_halfcrown'] }],
      goto: 'end_c',
    },
    {
      text: '血林的旧账：把手掌伸给瑟那，让她喝那一口',
      if: "flag.t_f_c_04_2 && origin == 'coast'",
      tag: '血林',
      effects: ['flag pv_done', 'flag sena_paid', { if: 'item.s1563_crown > 0', then: ['item -s1563_crown', 'item +s1563_halfcrown'] }],
      goto: 'end_c',
    },
  ],
},

end_c: {
  id: 'end_c',
  title: '半顶王冠',
  text: ['（待写）'],
  first: [
    'date 1574年头场雪',
    'codex six_paths',
    'codex coalition',
    'quest q_main_c done',
    {
      if: 'flag.pv_done',
      then: [
        { if: "origin == 'craft'", then: ['quest q_craft done'] },
        { if: "origin == 'chain'", then: ['quest q_chain done'] },
        { if: "origin == 'coast'", then: ['quest q_coast done'] },
      ],
    },
  ],
  enter: ['flag fin_half'],
  ending: 'half',
},

};
