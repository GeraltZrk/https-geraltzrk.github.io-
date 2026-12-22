export const SCENES = {
  a2d_01: {
    id: 'a2d_01',
    title: '按打仗该升',
    chapter: '第二幕 · 军 · 五百零一颗人头',
    art: 'ev_undead_army',
    loc: '山剌坡下，沟前面',
    date: '1559年4月',
    text: ['（待写）'],
    first: ['quest q_duty start', { if: 'party.viraj', then: ['companion -viraj'] }, 'flag viraj_foe', 'world peril -2'],
    choices: [
      { text: '吹开饭号', effects: ['world host +1', 'item +s1551_horn'], result: ['（待写）'], goto: 'a2d_02' },
      { text: '吹前进号，叫四百人转身对着督战队', effects: ['rep legion -1', 'flag a2d_01_ladder', 'item +s1551_horn'], result: ['（待写）'], goto: 'a2d_02' },
      { text: '把号还给他，当众问：填沟的名单是谁拟的？', effects: ['world peril +1', 'item +s1551_horn'], result: ['（待写）'], goto: 'a2d_02' },
      {
        text: '跟他开价：三顿饱饭，二十架云梯',
        check: { skill: 'intimidation', dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag a2d_01_fed', 'item +s1551_horn'], goto: 'a2d_02' },
        fail: { text: ['（待写）'], goto: 'a2d_02', effects: ['item +s1551_horn'] }
      }
    ]
  },

  a2d_02: {
    id: 'a2d_02',
    title: '军令上有你的名字',
    loc: '你的帐篷',
    date: '1559年4月，当天夜里',
    text: ['（待写）'],
    first: ['quest q_sahrek start', 'quest q_sahrek stage 2'],
    choices: [
      {
        text: '指着军令抬头告诉沙雷克：这几行是我爹写的',
        tag: '出身',
        if: "origin == 'book'",
        once: true,
        effects: ['approval sahrek +1'],
        result: ['（待写）']
      },
      { text: '拿那块没药布捂住沙雷克的嘴', effects: ['flag kill_order', 'item +s1551_kill_order', 'approval sahrek +1'], result: ['（待写）'], goto: 'a2d_03' },
      {
        text: '叫他现在就动身，去告诉塞利姆的母亲',
        effects: ['flag kill_order', 'item +s1551_kill_order', 'flag sahrek_mother', 'companion -sahrek'],
        result: ['（待写）'],
        goto: 'a2d_03'
      },
      { text: '闯进中军帐，把军令拍在贾希德面前', effects: ['gold +30'], result: ['（待写）'], goto: 'a2d_03' },
      { text: '收起军令，叫他从今晚起睡在你帐篷门口', effects: ['flag kill_order', 'item +s1551_kill_order'], result: ['（待写）'], goto: 'a2d_03' }
    ]
  },

  a2d_03: {
    id: 'a2d_03',
    title: '三百个蒙眼的虎人',
    loc: '山剌关城里',
    date: '1559年4月，第三天夜里',
    text: ['（待写）'],
    choices: [
      {
        text: '把铃铛、饭勺、厨子的锅全扔下山去',
        if: 'flag.a2d_01_ladder',
        result: ['（待写）'],
        combat: {
          title: '蒙眼的虎卫',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_blind_guard', n: 4, name: '蒙眼虎卫' }],
          specials: [{ id: 'pot', name: '敲锅', desc: '敲响厨子的锅，他们靠耳朵认人', success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } } }],
          beats: [{ when: 'foes 1', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2d_04' },
          lose: { effects: ['world host -1'], text: ['（待写）'], goto: 'a2d_04' }
        }
      },
      {
        text: '把铃铛、饭勺、厨子的锅全扔下山去',
        if: '!flag.a2d_01_ladder',
        result: ['（待写）'],
        combat: {
          title: '蒙眼的虎卫',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_blind_guard', n: 3, name: '蒙眼虎卫' }],
          specials: [{ id: 'pot', name: '敲锅', desc: '敲响厨子的锅，他们靠耳朵认人', success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } } }],
          beats: [{ when: 'foes 1', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2d_04' },
          lose: { effects: ['world host -1'], text: ['（待写）'], goto: 'a2d_04' }
        }
      },
      {
        text: '往悬崖边走，大声报自己的名字',
        if: 'flag.a2d_01_ladder',
        check: { skill: 'athletics', dc: 15, adv: 'flag.a2d_01_fed' },
        ok: { text: ['（待写）'], goto: 'a2d_04' },
        fail: {
          text: ['（待写）'],
          effects: ['hp -6'],
          combat: {
            title: '蒙眼的虎卫',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_blind_guard', n: 4, name: '蒙眼虎卫' }],
            specials: [{ id: 'pot', name: '敲锅', desc: '敲响厨子的锅，他们靠耳朵认人', success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } } }],
            beats: [{ when: 'foes 1', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2d_04' },
            lose: { effects: ['world host -1'], text: ['（待写）'], goto: 'a2d_04' }
          }
        }
      },
      {
        text: '往悬崖边走，大声报自己的名字',
        if: '!flag.a2d_01_ladder',
        check: { skill: 'athletics', dc: 15, adv: 'flag.a2d_01_fed' },
        ok: { text: ['（待写）'], goto: 'a2d_04' },
        fail: {
          text: ['（待写）'],
          effects: ['hp -6'],
          combat: {
            title: '蒙眼的虎卫',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_blind_guard', n: 3, name: '蒙眼虎卫' }],
            specials: [{ id: 'pot', name: '敲锅', desc: '敲响厨子的锅，他们靠耳朵认人', success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } } }],
            beats: [{ when: 'foes 1', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2d_04' },
            lose: { effects: ['world host -1'], text: ['（待写）'], goto: 'a2d_04' }
          }
        }
      },
      {
        text: '叫五百人一起敲锅，敲到谁也听不见谁',
        if: 'flag.a2d_01_ladder',
        effects: ['world host -1'],
        result: ['（待写）'],
        combat: {
          title: '蒙眼的虎卫',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_blind_guard', n: 4, name: '蒙眼虎卫' }],
          specials: [{ id: 'pot', name: '敲锅', desc: '敲响厨子的锅，他们靠耳朵认人', success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } } }],
          beats: [{ when: 'round 1', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2d_04' },
          lose: { effects: ['world host -1'], text: ['（待写）'], goto: 'a2d_04' }
        }
      },
      {
        text: '叫五百人一起敲锅，敲到谁也听不见谁',
        if: '!flag.a2d_01_ladder',
        effects: ['world host -1'],
        result: ['（待写）'],
        combat: {
          title: '蒙眼的虎卫',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_blind_guard', n: 3, name: '蒙眼虎卫' }],
          specials: [{ id: 'pot', name: '敲锅', desc: '敲响厨子的锅，他们靠耳朵认人', success: { text: '（待写）', applyAll: { cond: 'dazed', turns: 1 } } }],
          beats: [{ when: 'round 1', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2d_04' },
          lose: { effects: ['world host -1'], text: ['（待写）'], goto: 'a2d_04' }
        }
      },
      { text: '走进三百把刀中间，挨个替他们解下蒙眼布', tag: '神', if: 'is.god', effects: ['world host +2'], result: ['（待写）'], goto: 'a2d_04' }
    ]
  },

  a2d_04: {
    id: 'a2d_04',
    title: '屋顶上那个',
    art: 'ev_tiger_bodyguard',
    loc: '山剌关楼屋顶',
    date: '1559年4月，天亮前',
    text: ['（待写）'],
    choices: [
      {
        text: '把羊骨头踢回去：拿好，哪天我自己认',
        effects: [
          { if: 'party.layena', then: ['flag duel_layena', 'companion -layena'] },
          { if: 'party.kamala', then: ['flag duel_kamala', 'companion -kamala'] },
          { if: 'party.sahrek', then: ['flag duel_sahrek', 'companion -sahrek'] },
          { if: 'party.viraj', then: ['flag duel_viraj', 'companion -viraj'] }
        ],
        result: ['（待写）'],
        combat: {
          title: '关楼屋顶',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_viraj_foe', hpMult: 0.4 }],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }, { when: 'foe 20%', end: 'win', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] },
              'flag viraj_duel_won',
              'world host +1'
            ],
            text: ['（待写）'],
            goto: 'a2d_05'
          },
          lose: {
            text: ['（待写）'],
            goto: 'a2d_05',
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] }
            ]
          }
        }
      },
      {
        text: '假装答应，走到跟前再动手',
        check: { skill: 'deception', dc: 14 },
        ok: {
          text: ['（待写）'],
          effects: [
            { if: 'party.layena', then: ['flag duel_layena', 'companion -layena'] },
            { if: 'party.kamala', then: ['flag duel_kamala', 'companion -kamala'] },
            { if: 'party.sahrek', then: ['flag duel_sahrek', 'companion -sahrek'] },
            { if: 'party.viraj', then: ['flag duel_viraj', 'companion -viraj'] }
          ],
          combat: {
            title: '关楼屋顶',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_viraj_foe', hpMult: 0.4 }],
            beats: [{ when: 'foe 50%', text: ['（待写）'] }, { when: 'foe 20%', end: 'win', text: ['（待写）'] }],
            fleeable: false,
            win: {
              effects: [
                { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
                { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
                { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
                { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] },
                'flag viraj_duel_won',
                'world host +1'
              ],
              text: ['（待写）'],
              goto: 'a2d_05'
            },
            lose: {
              text: ['（待写）'],
              goto: 'a2d_05',
              effects: [
                { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
                { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
                { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
                { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] }
              ]
            }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: [
            { if: 'party.layena', then: ['flag duel_layena', 'companion -layena'] },
            { if: 'party.kamala', then: ['flag duel_kamala', 'companion -kamala'] },
            { if: 'party.sahrek', then: ['flag duel_sahrek', 'companion -sahrek'] },
            { if: 'party.viraj', then: ['flag duel_viraj', 'companion -viraj'] },
            'hp -5'
          ],
          combat: {
            title: '关楼屋顶',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_viraj_foe', hpMult: 0.4 }],
            beats: [{ when: 'foe 50%', text: ['（待写）'] }, { when: 'foe 20%', end: 'win', text: ['（待写）'] }],
            fleeable: false,
            win: {
              effects: [
                { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
                { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
                { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
                { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] },
                'flag viraj_duel_won',
                'world host +1'
              ],
              text: ['（待写）'],
              goto: 'a2d_05'
            },
            lose: {
              text: ['（待写）'],
              goto: 'a2d_05',
              effects: [
                { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
                { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
                { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
                { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] }
              ]
            }
          }
        }
      },
      { text: '告诉他：叫你的人快走，我数一百再打', effects: ['rep raj +1', 'rep legion -1'], result: ['（待写）'], goto: 'a2d_05' }
    ]
  },

  a2d_05: {
    id: 'a2d_05',
    title: '念出来',
    loc: '军团营场',
    date: '1559年4月，第二天早操',
    text: ['（待写）'],
    first: ['rest long'],
    choices: [
      {
        text: '叫泽隆达尔对着全营喊十遍：达里安没有抄错',
        tag: '出身',
        if: 'origin == \'book\'',
        result: ['（待写）'],
        combat: {
          title: '泽隆达尔拔刀了',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_zelondar' }],
          specials: [],
          beats: [{ when: 'foe:s1551_zelondar 40%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2d_06'
          },
          lose: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2d_06'
          }
        }
      },
      {
        text: '叫那罗延掏出钥匙，把项圈锁到自己脖子上',
        tag: '出身',
        if: 'origin == \'clerk\'',
        result: ['（待写）'],
        combat: {
          title: '那罗延叫来了家丁',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_narayana' }, { id: 'thug', n: 2, name: '那罗延的打手' }],
          specials: [],
          beats: [{ when: 'foe:s1551_narayana 40%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2d_06'
          },
          lose: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2d_06'
          }
        }
      },
      {
        text: '叫拉津咬断铁钳，再叫卡尔宗张嘴',
        tag: '出身',
        if: 'origin == \'convert\'',
        result: ['（待写）'],
        combat: {
          title: '卡尔宗抡起了铁钳',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_karzon' }],
          specials: [],
          beats: [{ when: 'foe:s1551_karzon 40%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2d_06'
          },
          lose: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2d_06'
          }
        }
      },
      {
        text: '要过军册，在自己名字后面写：到',
        tag: '出身',
        if: 'origin == \'book\'',
        effects: ['hp -4', 'world host +1'],
        result: ['（待写）'],
        combat: {
          title: '泽隆达尔拔刀了',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_zelondar' }],
          specials: [],
          beats: [{ when: 'foe:s1551_zelondar 40%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2d_06'
          },
          lose: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2d_06'
          }
        }
      },
      {
        text: '要过军册，在自己名字后面写：到',
        tag: '出身',
        if: 'origin == \'clerk\'',
        effects: ['hp -4', 'world host +1'],
        result: ['（待写）'],
        combat: {
          title: '那罗延叫来了家丁',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_narayana' }, { id: 'thug', n: 2, name: '那罗延的打手' }],
          specials: [],
          beats: [{ when: 'foe:s1551_narayana 40%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2d_06'
          },
          lose: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2d_06'
          }
        }
      },
      {
        text: '要过军册，在自己名字后面写：到',
        tag: '出身',
        if: 'origin == \'convert\'',
        effects: ['hp -4', 'world host +1'],
        result: ['（待写）'],
        combat: {
          title: '卡尔宗抡起了铁钳',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_karzon' }],
          specials: [],
          beats: [{ when: 'foe:s1551_karzon 40%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2d_06'
          },
          lose: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2d_06'
          }
        }
      },
      {
        text: '转头问贾希德：我死没死，你最清楚',
        tag: '出身',
        if: 'origin == \'book\'',
        effects: ['world peril +1'],
        result: ['（待写）'],
        combat: {
          title: '泽隆达尔拔刀了',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_zelondar' }],
          specials: [],
          beats: [{ when: 'round 1', applyFoes: { cond: 'frightened', turns: 1 }, text: ['（待写）'] }, { when: 'foe:s1551_zelondar 40%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2d_06'
          },
          lose: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2d_06'
          }
        }
      },
      {
        text: '转头问贾希德：我死没死，你最清楚',
        tag: '出身',
        if: 'origin == \'clerk\'',
        effects: ['world peril +1'],
        result: ['（待写）'],
        combat: {
          title: '那罗延叫来了家丁',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_narayana' }, { id: 'thug', n: 2, name: '那罗延的打手' }],
          specials: [],
          beats: [{ when: 'round 1', applyFoes: { cond: 'frightened', turns: 1 }, text: ['（待写）'] }, { when: 'foe:s1551_narayana 40%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2d_06'
          },
          lose: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2d_06'
          }
        }
      },
      {
        text: '转头问贾希德：我死没死，你最清楚',
        tag: '出身',
        if: 'origin == \'convert\'',
        effects: ['world peril +1'],
        result: ['（待写）'],
        combat: {
          title: '卡尔宗抡起了铁钳',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_karzon' }],
          specials: [],
          beats: [{ when: 'round 1', applyFoes: { cond: 'frightened', turns: 1 }, text: ['（待写）'] }, { when: 'foe:s1551_karzon 40%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2d_06'
          },
          lose: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2d_06'
          }
        }
      }
    ]
  },

  a2d_06: {
    id: 'a2d_06',
    title: '他没有心跳',
    art: 'ev_centaur_campfire',
    loc: '山剌山口南面',
    date: '1560年夏',
    text: ['（待写）'],
    first: [
      'quest q_kamala start',
      'quest q_kamala stage 2',
      { if: 'flag.kamala_left && !party.kamala', then: ['companion +kamala', 'unflag kamala_left', 'flag kamala_back', 'item +s1551_autopsy'] },
      { if: 'flag.sahrek_mother && !party.sahrek', then: ['companion +sahrek'] },
      'codex s1551_three_thousand',
      'codex s1551_hemantsen'
    ],
    choices: [
      {
        text: '挡在埃兰多身边，跟追兵打',
        if: '!flag.elando_heart',
        result: ['（待写）'],
        combat: {
          title: '小路上等着的骑兵',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_rider', n: 2, name: '罗阇骑兵' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2d_06', effects: ['flag elando_heart'] },
          lose: { effects: ['flag elando_heart', 'hp -6'], text: ['（待写）'], goto: 'a2d_06' }
        }
      },
      { text: '捂住旗手的嘴，等他不挣了再松开', if: 'flag.elando_heart', effects: ['approval sahrek -1'], result: ['（待写）'], goto: 'a2d_07' },
      { text: '拉过埃兰多的手，按在自己胸口上', if: 'flag.elando_heart', effects: ['approval kamala +1'], result: ['（待写）'], goto: 'a2d_07' },
      {
        text: '编个谎：枪是从肋下过去的，你眼花了',
        if: 'flag.elando_heart',
        check: { skill: 'deception', dc: 14 },
        ok: { text: ['（待写）'], goto: 'a2d_07' },
        fail: { text: ['（待写）'], effects: ['world host -1'], goto: 'a2d_07' }
      },
      { text: '拉着埃兰多去问贾希德，他到底是什么', if: 'flag.elando_heart', effects: ['world peril +1'], result: ['（待写）'], goto: 'a2d_07' }
    ]
  },

  a2d_07: {
    id: 'a2d_07',
    title: '军情是统帅卖的',
    loc: '贾希德的帅帐',
    date: '1560年冬，夜',
    text: ['（待写）'],
    first: ['quest q_main stage 3', 'quest q_duty stage 2'],
    choices: [
      { text: '一刀捅进去', effects: ['flag jahid_stabbed'], result: ['（待写）'], goto: 'a2d_08' },
      { text: '把锅扣在他桌上：你卖掉的人，一个一个背给我听', effects: ['flag names_recited', 'rep commons +1'], result: ['（待写）'], goto: 'a2d_08' },
      { text: '掀开帐帘，喊给全营听', effects: ['world host -1'], result: ['（待写）'], goto: 'a2d_08' },
      { text: '跟他做交易：我的人，你一个都不许再卖', effects: ['rep legion -1', 'world host +1'], result: ['（待写）'], goto: 'a2d_08' }
    ]
  },

  a2d_08: {
    id: 'a2d_08',
    title: '收尸号',
    art: 'ev_piety',
    loc: '两军之间',
    date: '1561年春，休战第一天',
    text: ['（待写）'],
    first: ['rest long'],
    shop: {
      name: '跟营的货郎',
      blurb: '两边的钱他都收，两边的货他都卖。',
      stock: [
        'healing_potion',
        'greater_healing_potion',
        'antidote',
        'strong_antitoxin',
        'bandage',
        'alchemist_fire',
        'flash_powder',
        'heroism_draught',
        'longbow',
        'scimitar',
        'greatsword',
        'halberd',
        'scale',
        'breastplate',
        'half_plate',
        'chain_mail',
        'shield',
        'elven_cloak'
      ]
    },
    choices: [
      { text: '把开饭号吹慢一倍，自己先空手走出去', if: '!flag.a2d_08_night', effects: ['flag a2d_08_night', 'flag truce_call'], result: ['（待写）'], goto: 'a2d_08' },
      { text: '叫埃兰多先走，反正他死不了', if: '!flag.a2d_08_night', effects: ['flag a2d_08_night'], result: ['（待写）'], goto: 'a2d_08' },
      {
        text: '喊毗罗阇出来，两个人一起插刀',
        if: '!flag.a2d_08_night',
        check: { skill: 'persuasion', dc: 15 },
        ok: { text: ['（待写）'], effects: ['flag a2d_08_night', 'flag truce_call'], goto: 'a2d_08' },
        fail: { text: ['（待写）'], effects: ['flag a2d_08_night', 'hp -3'], goto: 'a2d_08' }
      },
      {
        text: '叫莱耶娜坐到你旁边来',
        if: 'flag.a2d_08_night && !flag.layena_table',
        once: true,
        effects: ['flag layena_table', 'approval layena +2', 'quest q_layena start'],
        result: ['（待写）']
      },
      { text: '去看看对岸那座插着勺子的坟', if: 'flag.a2d_08_night', once: true, effects: ['rep raj +1'], result: ['（待写）'] },
      { text: '天亮了，拔营', if: 'flag.a2d_08_night', result: ['（待写）'], goto: 'a2d_09' }
    ]
  },

  a2d_09: {
    id: 'a2d_09',
    title: '有人冒你的号',
    art: 'ev_harpy_town',
    loc: '红岩峡谷',
    date: '1561年夏',
    text: ['（待写）'],
    choices: [
      { text: '吹开饭号，把假号压下去', effects: ['flag prince_saved', 'approval layena -1'], result: ['（待写）'], goto: 'a2d_10' },
      {
        text: '冲上山顶，先救莱耶娜和睡着的兵',
        effects: ['approval layena +2'],
        result: ['（待写）'],
        combat: {
          title: '山顶上的埋伏',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_plunderer', n: 3, name: '蒙面弓手' }],
          specials: [
            {
              id: 'shove',
              name: '把他推下山坡',
              desc: '山坡很陡，推一把就滚到底',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foes 1', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2d_10' },
          lose: { effects: ['rep raj -1'], text: ['（待写）'], goto: 'a2d_10' }
        }
      },
      { text: '跟王子换衣服，穿他的金甲往东跑', effects: ['flag prince_saved', 'hp -6'], result: ['（待写）'], goto: 'a2d_10' },
      { text: '把手往下一按，让山头矮下来', tag: '神', if: 'is.god', effects: ['flag prince_saved', 'world host +1'], result: ['（待写）'], goto: 'a2d_10' }
    ]
  },

  a2d_10: {
    id: 'a2d_10',
    title: '还缺两个人',
    art: 'ev_piety',
    loc: '罗耶瓦沙帕尔城外，营场',
    date: '1561年秋，夜',
    text: ['（待写）'],
    choices: [
      {
        text: '去找埃兰多',
        if: '!flag.a2d_10_n2',
        once: true,
        effects: [{ if: 'flag.a2d_10_n1', then: ['flag a2d_10_n2'], else: ['flag a2d_10_n1'] }, 'flag told_elando'],
        result: ['（待写）']
      },
      {
        text: '去找阿莉亚斯拉，告诉她父亲早就死了',
        if: '!flag.a2d_10_n2',
        once: true,
        effects: [{ if: 'flag.a2d_10_n1', then: ['flag a2d_10_n2'], else: ['flag a2d_10_n1'] }, 'flag told_ari'],
        result: ['（待写）']
      },
      {
        text: '去找沙雷克',
        if: '!flag.a2d_10_n2',
        once: true,
        effects: [{ if: 'flag.a2d_10_n1', then: ['flag a2d_10_n2'], else: ['flag a2d_10_n1'] }, 'flag told_sahrek'],
        result: ['（待写）']
      },
      {
        text: '去找替贾希德举蜡烛的苏尼塔',
        if: '!flag.a2d_10_n2',
        once: true,
        effects: [{ if: 'flag.a2d_10_n1', then: ['flag a2d_10_n2'], else: ['flag a2d_10_n1'] }, 'flag told_suneta'],
        result: ['（待写）']
      },
      {
        text: '去找你的老仇人',
        if: '!flag.a2d_10_n2',
        once: true,
        effects: [{ if: 'flag.a2d_10_n1', then: ['flag a2d_10_n2'], else: ['flag a2d_10_n1'] }, 'flag told_bully', 'rep legion +1', 'world peril +1'],
        result: ['（待写）']
      },
      { text: '名字快念完了，回帐篷等四更', if: 'world.peril < 3', result: ['（待写）'], goto: 'a2d_10b' },
      {
        text: '名字快念完了，躲开督战官回帐篷',
        if: 'world.peril >= 3',
        check: { skill: 'deception', dc: 13, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: { text: ['（待写）'], goto: 'a2d_10b' },
        fail: { text: ['（待写）'], effects: ['hp -4', 'world peril +1'], goto: 'a2d_10b' }
      },
      {
        text: '走到蜡烛跟前，叫他把名册放下',
        tag: '神',
        if: 'is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_a2'],
        result: ['（待写）'],
        goto: 'gd_d_01'
      }
    ]
  },

  a2d_10b: {
    id: 'a2d_10b',
    title: '桌子下面五把刀',
    loc: '你的帐篷',
    date: '1561年秋，四更前',
    text: ['（待写）'],
    choices: [
      {
        text: '把豆子一推，掏出骰子：来一把？',
        check: { skill: 'deception', dc: 14 },
        ok: { text: ['（待写）'], effects: ['gold +3'], goto: 'a2d_11' },
        fail: { text: ['（待写）'], effects: ['world peril +1'], goto: 'a2d_11' }
      },
      { text: '在桌子下面把刀顶上他的肚子', effects: ['approval sahrek +1', 'rep legion -1'], result: ['（待写）'], goto: 'a2d_11' },
      { text: '告诉他：我们在商量怎么抓你', effects: ['world peril +1', 'world host +1'], result: ['（待写）'], goto: 'a2d_11' },
      { text: '问他：你到底哪天才肯停？', effects: ['flag a2d_10b_asked'], result: ['（待写）'], goto: 'a2d_11' }
    ]
  },

  a2d_11: {
    id: 'a2d_11',
    title: '满地的油',
    art: 'ev_looming_death',
    loc: '罗耶瓦沙帕尔，两道城门中间',
    date: '1561年秋，次日',
    text: ['（待写）'],
    choices: [
      {
        text: '站在油里吹收尸号，停一口气，再吹第二声',
        if: 'flag.truce_call',
        effects: ['flag d_vanguard', 'world host +1'],
        result: ['（待写）'],
        combat: {
          title: '督战队堵在闸口',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_provost', n: 3, name: '督战队' }],
          specials: [
            {
              id: 'oil',
              name: '一脚油泼过去',
              desc: '把脚边的油朝督战队泼过去',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 3', dmgFoes: '2d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2d_12' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2d_12' }
        }
      },
      {
        text: '站在油里吹号，叫四千人踮着脚往外走',
        if: '!flag.truce_call',
        check: { skill: 'performance', dc: 15 },
        effects: ['flag d_vanguard', 'world host +1'],
        ok: {
          text: ['（待写）'],
          combat: {
            title: '督战队堵在闸口',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_provost', n: 3, name: '督战队' }],
            specials: [
              {
                id: 'oil',
                name: '一脚油泼过去',
                desc: '把脚边的油朝督战队泼过去',
                check: { skill: 'athletics', dc: 14 },
                success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 3', dmgFoes: '2d8', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2d_12' },
            lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2d_12' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -4'],
          combat: {
            title: '督战队堵在闸口',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_provost', n: 3, name: '督战队' }],
            specials: [
              {
                id: 'oil',
                name: '一脚油泼过去',
                desc: '把脚边的油朝督战队泼过去',
                check: { skill: 'athletics', dc: 14 },
                success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 3', dmgFoes: '2d8', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2d_12' },
            lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2d_12' }
          }
        }
      },
      {
        text: '把撞城门的大车推到铁闸下面卡住它',
        check: { skill: 'athletics', dc: 15 },
        effects: ['flag d_vanguard', 'world host +1'],
        ok: {
          text: ['（待写）'],
          combat: {
            title: '督战队堵在闸口',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_provost', n: 3, name: '督战队' }],
            specials: [
              {
                id: 'oil',
                name: '一脚油泼过去',
                desc: '把脚边的油朝督战队泼过去',
                check: { skill: 'athletics', dc: 14 },
                success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 3', dmgFoes: '2d8', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2d_12' },
            lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2d_12' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -8', 'world host +1'],
          combat: {
            title: '督战队堵在闸口',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_provost', n: 3, name: '督战队' }],
            specials: [
              {
                id: 'oil',
                name: '一脚油泼过去',
                desc: '把脚边的油朝督战队泼过去',
                check: { skill: 'athletics', dc: 14 },
                success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 3', dmgFoes: '2d8', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2d_12' },
            lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2d_12' }
          }
        }
      },
      {
        text: '用豺狼话喊：别走，背！',
        tag: '出身',
        if: 'origin == \'convert\'',
        effects: ['rep faithful +1', 'flag d_vanguard', 'world host +1'],
        result: ['（待写）'],
        combat: {
          title: '督战队堵在闸口',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_provost', n: 3, name: '督战队' }],
          specials: [
            {
              id: 'oil',
              name: '一脚油泼过去',
              desc: '把脚边的油朝督战队泼过去',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 3', dmgFoes: '2d8', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2d_12' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2d_12' }
        }
      },
      {
        text: '跺了一下脚，让油倒着流回墙头',
        tag: '神',
        if: 'is.god',
        effects: ['world host +2', 'flag d_vanguard', 'world host +1'],
        result: ['（待写）'],
        goto: 'a2d_12'
      }
    ]
  },

  a2d_12: {
    id: 'a2d_12',
    title: '骨头跟你一起埋',
    loc: '罗耶瓦沙帕尔外城，中军帐',
    date: '1561年秋，当天夜里',
    text: ['（待写）'],
    first: [{ if: '!flag.layena_table && party.layena', then: ['companion -layena', 'flag layena_gone'] }],
    choices: [
      { text: '把骨头举到火苗上：再过来一步我就烧了它', effects: ['rep legion +1'], result: ['（待写）'], goto: 'a2d_13' },
      { text: '喊外面的四千前锋进来', effects: ['world host +1', 'hp -5'], result: ['（待写）'], goto: 'a2d_13' },
      { text: '全认下来：是我要抓你，别人都是我骗来的', effects: ['hp -8', 'approval sahrek +1'], result: ['（待写）'], goto: 'a2d_13' },
      { text: '说：行，再给我一袋', tag: '神', if: 'is.god', effects: ['flag gd_night'], result: ['（待写）'], goto: 'a2d_13' }
    ]
  },

  a2d_13: {
    id: 'a2d_13',
    title: '往前走，别回头',
    art: 'ev_undead_army',
    loc: '罗耶瓦沙帕尔内城，沟前三百步',
    date: '1561年秋，天亮前',
    text: ['（待写）'],
    first: ['level 6', 'rest short', 'world shadow 2', 'item +s1551_collar_note'],
    choices: [
      { text: '走三步停一步，喊出来，让五十个人跟着踩', if: '!flag.a2d_13_ditch', effects: ['flag a2d_13_ditch', 'hp -4'], result: ['（待写）'], goto: 'a2d_13' },
      {
        text: '用自己的土袋挡住身边的木匠',
        if: '!flag.a2d_13_ditch',
        check: { abil: 'con', save: true, dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag a2d_13_ditch', 'flag carpenter_alive'], goto: 'a2d_13' },
        fail: { text: ['（待写）'], effects: ['flag a2d_13_ditch', 'hp -4'], goto: 'a2d_13' }
      },
      {
        text: '走得比谁都慢，挺着胸口，让箭都朝你来',
        if: '!flag.a2d_13_ditch',
        effects: ['flag a2d_13_ditch', 'hp -8', 'world host +1'],
        result: ['（待写）'],
        goto: 'a2d_13'
      },
      { text: '回头看埃兰多一眼', if: '!flag.a2d_13_ditch', effects: ['flag a2d_13_ditch', 'approval sahrek +1'], result: ['（待写）'], goto: 'a2d_13' },
      { text: '把土倒进沟里，回头再去背一袋', if: 'flag.a2d_13_ditch', result: ['（待写）'], goto: 'a3d_01' },
      {
        text: '翻进外城，去钟楼告诉阿莉亚斯拉她爹的事',
        if: 'flag.a2d_13_ditch',
        effects: ['flag crossed', 'rep faithful +1', 'rep raj -1'],
        result: ['（待写）'],
        goto: 'a3l_01'
      },
      { text: '跳进护城河，游到对岸投国王', if: 'flag.a2d_13_ditch', effects: ['flag crossed', 'rep raj +1', 'rep legion -2'], result: ['（待写）'], goto: 'a3h_01' },
      { text: '喊住贾希德：拿钱来换骨头，我不走了', if: 'flag.a2d_13_ditch', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_away' }
    ]
  }
};
