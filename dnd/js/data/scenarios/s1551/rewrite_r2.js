export const SCENES = {
  rw_h_01: {
    id: 'rw_h_01',
    title: '两万把锄头',
    chapter: '改写 · 守 · 两万把锄头',
    art: 'ev_elephants_and_peasants',
    loc: '加马克里特，右翼的空营地',
    date: '1562年3月，清早',
    text: ['（待写）'],
    first: [
      'level 10',
      'quest q_main stage 4',
      'quest q_home stage 4',
      { if: '!party.viraj', then: ['companion +viraj', 'unflag viraj_foe'] },
      { if: '!party.layena', then: ['companion +layena', 'unflag layena_gone'] }
    ],
    choices: [
      {
        text: '抄起一把锄头，站到第一排最前面',
        if: 'flag.hoes_ready',
        effects: ['hp -4'],
        result: ['（待写）'],
        combat: {
          title: '两万把锄头',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_rider', n: 3, name: '军团骑兵' }],
          allies: [{ id: 'village_militia', n: 3, name: '须摩提的农民' }],
          specials: [
            {
              id: 'hook',
              name: '钩马腿',
              desc: '拿锄头钩住冲过来的马腿',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'prone', turns: 1 }, text: ['（待写）'] },
            { when: 'round 2', dmgParty: '1d8', text: ['（待写）'] },
            { when: 'foes 1', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_h_02' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'rw_h_02' }
        }
      },
      {
        text: '抄起一把锄头，站到第一排最前面',
        if: '!flag.hoes_ready',
        effects: ['hp -4'],
        result: ['（待写）'],
        combat: {
          title: '两万把锄头',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_rider', n: 3, name: '军团骑兵' }],
          allies: [{ id: 'village_militia', n: 3, name: '须摩提的农民' }],
          specials: [
            {
              id: 'hook',
              name: '钩马腿',
              desc: '拿锄头钩住冲过来的马腿',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', dmgParty: '1d8', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_h_02' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'rw_h_02' }
        }
      },
      {
        text: '让两万人趴进麦茬里，马到跟前再站起来',
        if: 'flag.hoes_ready',
        result: ['（待写）'],
        combat: {
          title: '两万把锄头',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_rider', n: 2, name: '军团骑兵' }],
          allies: [{ id: 'village_militia', n: 2, name: '须摩提的农民' }],
          specials: [
            {
              id: 'hook',
              name: '钩马腿',
              desc: '拿锄头钩住冲过来的马腿',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'prone', turns: 1 }, text: ['（待写）'] },
            { when: 'round 2', dmgParty: '1d8', text: ['（待写）'] },
            { when: 'foes 1', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_h_02' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'rw_h_02' }
        }
      },
      {
        text: '让两万人趴进麦茬里，马到跟前再站起来',
        if: '!flag.hoes_ready',
        result: ['（待写）'],
        combat: {
          title: '两万把锄头',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_rider', n: 2, name: '军团骑兵' }],
          allies: [{ id: 'village_militia', n: 2, name: '须摩提的农民' }],
          specials: [
            {
              id: 'hook',
              name: '钩马腿',
              desc: '拿锄头钩住冲过来的马腿',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', dmgParty: '1d8', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_h_02' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'rw_h_02' }
        }
      },
      {
        text: '把右翼那几面大鼓抬到阵前，自己敲',
        if: 'flag.a3h_09_goats && flag.hoes_ready',
        result: ['（待写）'],
        combat: {
          title: '两万把锄头',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_rider', n: 3, name: '军团骑兵' }],
          allies: [{ id: 'village_militia', n: 2, name: '须摩提的农民' }],
          specials: [
            {
              id: 'hook',
              name: '钩马腿',
              desc: '拿锄头钩住冲过来的马腿',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 1', applyFoes: { cond: 'prone', turns: 1 }, text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_h_02' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'rw_h_02' }
        }
      },
      {
        text: '把右翼那几面大鼓抬到阵前，自己敲',
        if: 'flag.a3h_09_goats && !flag.hoes_ready',
        result: ['（待写）'],
        combat: {
          title: '两万把锄头',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_rider', n: 3, name: '军团骑兵' }],
          allies: [{ id: 'village_militia', n: 2, name: '须摩提的农民' }],
          specials: [
            {
              id: 'hook',
              name: '钩马腿',
              desc: '拿锄头钩住冲过来的马腿',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foes 1', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_h_02' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'rw_h_02' }
        }
      },
      {
        text: '把右翼交给须摩提，跟毗罗阇去追那八千人',
        effects: ['rep commons -1', 'flag claw_by_you'],
        result: ['（待写）'],
        combat: {
          title: '血爪家的旗',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_claw_elite', n: 2, name: '毗罗阇的堂兄弟' }],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_h_02' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'rw_h_02' }
        }
      }
    ]
  },

  rw_h_02: {
    id: 'rw_h_02',
    title: '十万只耳朵',
    art: 'ev_invasion_allies',
    loc: '两军之间的浅滩',
    date: '1562年3月，正午前',
    text: ['（待写）'],
    choices: [
      { text: '张大嘴不出声地喊，指着头排一个兵笑', effects: ['rep legion +1'], result: ['（待写）'], goto: 'rw_h_03' },
      { text: '把六双死人靴子一双一双摆在浅滩上', effects: ['rep legion +1', 'world host +1'], result: ['（待写）'], goto: 'rw_h_03' },
      { text: '抱起圣羊，举过头顶', effects: ['rep faithful +1'], result: ['（待写）'], goto: 'rw_h_03' },
      { text: '顶着枪尖，伸手替头排的兵把蜡抠出来', effects: ['hp -8', 'rep commons +1'], result: ['（待写）'], goto: 'rw_h_03' }
    ]
  },

  rw_h_03: {
    id: 'rw_h_03',
    title: '是谁吃了谁',
    art: 'ev_sun_cult_debate',
    loc: '圣骨车前',
    date: '1562年3月，正午',
    text: ['（待写）'],
    choices: [
      { text: '照王后的字条念：一四四六年，是谁吃了谁？', effects: ['flag rw_won', 'flag rw_h_won', 'flag ask_note'], result: ['（待写）'], goto: 'rw_h_04' },
      { text: '先请阿莉亚斯拉当众说出那句谎话，再问', effects: ['flag rw_won', 'flag rw_h_won', 'flag ask_cat'], result: ['（待写）'], goto: 'rw_h_04' },
      {
        text: '先亮出你家的凭据，再问',
        if: 'flag.father_line || flag.suneta_print || flag.granny_song',
        effects: ['flag rw_won', 'flag rw_h_won', 'flag ask_proof'],
        result: ['（待写）'],
        goto: 'rw_h_04'
      },
      { text: '先对她说：塞利姆不是你杀的。再问', effects: ['flag rw_won', 'flag rw_h_won', 'flag ask_pity'], result: ['（待写）'], goto: 'rw_h_04' }
    ]
  },

  rw_h_04: {
    id: 'rw_h_04',
    title: '十万人打成一团',
    art: 'ev_undead_army',
    loc: '浅滩和河堤',
    date: '1562年3月，午后',
    text: ['（待写）'],
    choices: [
      {
        text: '骑着头象直冲圣骨车',
        check: { skill: 'animal', dc: 14 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '抢圣骨车',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_jahid_2' }, { id: 's1551_rider', name: '军团骑兵' }],
            noAwe: true,
            specials: [
              {
                id: 'finger',
                name: '掰他的小指头',
                desc: '这一招是他教你的',
                check: { skill: 'sleight', dc: 15 },
                success: { text: '（待写）', applyAll: { cond: 'sundered', turns: 2 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [
              { when: 'round 1', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] },
              { when: 'round 2', applyParty: { cond: 'dazed', turns: 1 }, text: ['（待写）'] },
              { when: 'foe:s1551_jahid_2 50%', end: 'win', text: ['（待写）'] }
            ],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'rw_h_05' },
            lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'rw_h_05' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -6'],
          combat: {
            title: '抢圣骨车',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_jahid_2' }, { id: 's1551_rider', name: '军团骑兵' }],
            noAwe: true,
            specials: [
              {
                id: 'finger',
                name: '掰他的小指头',
                desc: '这一招是他教你的',
                check: { skill: 'sleight', dc: 15 },
                success: { text: '（待写）', applyAll: { cond: 'sundered', turns: 2 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [
              { when: 'round 2', applyParty: { cond: 'dazed', turns: 1 }, text: ['（待写）'] },
              { when: 'foe:s1551_jahid_2 50%', end: 'win', text: ['（待写）'] }
            ],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'rw_h_05' },
            lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'rw_h_05' }
          }
        }
      },
      {
        text: '让两万农民横着锄头，插进两拨人中间',
        effects: ['flag hoe_wedge', 'rep commons +1'],
        result: ['（待写）'],
        combat: {
          title: '抢圣骨车',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_jahid_2' }, { id: 's1551_rider', n: 2, name: '军团骑兵' }],
          noAwe: true,
          specials: [
            {
              id: 'finger',
              name: '掰他的小指头',
              desc: '这一招是他教你的',
              check: { skill: 'sleight', dc: 15 },
              success: { text: '（待写）', applyAll: { cond: 'sundered', turns: 2 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'round 2', applyParty: { cond: 'dazed', turns: 1 }, text: ['（待写）'] },
            { when: 'foe:s1551_jahid_2 50%', end: 'win', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_h_05' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'rw_h_05' }
        }
      },
      {
        text: '冲进豺狼人那一圈，叫他们一起去堵车',
        result: ['（待写）'],
        combat: {
          title: '抢圣骨车',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_jahid_2' }],
          noAwe: true,
          specials: [
            {
              id: 'finger',
              name: '掰他的小指头',
              desc: '这一招是他教你的',
              check: { skill: 'sleight', dc: 15 },
              success: { text: '（待写）', applyAll: { cond: 'sundered', turns: 2 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'round 2', applyParty: { cond: 'dazed', turns: 1 }, text: ['（待写）'] },
            { when: 'foe:s1551_jahid_2 50%', end: 'win', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'rw_h_05' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'rw_h_05' }
        }
      }
    ]
  },

  rw_h_05: {
    id: 'rw_h_05',
    title: '用你自己的脸',
    art: 'ev_genie_ruins',
    loc: '圣骨车上',
    date: '1562年3月，午后到日落',
    text: ['（待写）'],
    choices: [
      { text: '叫她摘下贾达尔的脸，用自己的脸去说', once: true, effects: ['flag kalesh_true_face'], result: ['（待写）'] },
      {
        text: '把骨头放在车轮上砸碎，放她走',
        effects: ['flag kalesh_freed', 'item -s1551_finger', 'unflag has_finger', 'world shadow 0'],
        result: ['（待写）'],
        goto: 'rw_h_06'
      },
      { text: '骨头不砸，锁住她，让三千老兵接着活', effects: ['flag kalesh_bound'], result: ['（待写）'], goto: 'rw_h_06' },
      {
        text: '把骨头递给贾希德：愿是你许的，你来',
        effects: ['flag kalesh_freed', 'item -s1551_finger', 'unflag has_finger', 'world shadow 0', 'flag jahid_broke_bone'],
        result: ['（待写）'],
        goto: 'rw_h_06'
      }
    ]
  },

  rw_h_06: {
    id: 'rw_h_06',
    title: '王后的案子',
    art: 'ev_raj_settings',
    loc: '雄流城，莲花宫廷',
    date: '1562年4月',
    text: ['（待写）'],
    choices: [
      { text: '扯下阇耶僧的杯子，把杯沿塞进国王嘴里', if: '!flag.rw_h_06_out', effects: ['flag rw_h_06_out'], result: ['（待写）'], goto: 'rw_h_06' },
      { text: '坐着不动，问阇耶僧：我数到十，你救不救？', if: '!flag.rw_h_06_out', effects: ['flag rw_h_06_out'], result: ['（待写）'], goto: 'rw_h_06' },
      {
        text: '把瓶底剩的那口也喝了：要死一起死',
        if: '!flag.rw_h_06_out',
        effects: ['flag rw_h_06_out', 'hp -10', 'approval viraj +1'],
        result: ['（待写）'],
        goto: 'rw_h_06'
      },
      { text: '摊开一四四五年的契约，请毗罗阇认爪印', if: 'flag.rw_h_06_out && flag.contract_kept', once: true, effects: ['approval viraj +1'], result: ['（待写）'] },
      { text: '请抄经人上堂，重念你父亲那句话', tag: '出身', if: 'flag.rw_h_06_out && origin == \'book\'', once: true, result: ['（待写）'] },
      { text: '请姐姐苏尼塔上堂作证', tag: '出身', if: 'flag.rw_h_06_out && origin == \'clerk\'', once: true, result: ['（待写）'] },
      { text: '请祖母黛瓦上堂唱歌', tag: '出身', if: 'flag.rw_h_06_out && origin == \'convert\'', once: true, result: ['（待写）'] },
      {
        text: '把王冠戴回国王头上：你接着当，拿下半辈子还',
        if: 'flag.rw_h_06_out',
        effects: [
          'flag crown_keeps',
          'quest q_main done',
          'quest q_home done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'rw_h_end'
      },
      {
        text: '把王冠扔给王子提婆佉伽',
        if: 'flag.rw_h_06_out',
        effects: [
          'flag crown_prince',
          'quest q_main done',
          'quest q_home done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'rw_h_end'
      },
      {
        text: '请台阶下的须摩提上来审',
        if: 'flag.rw_h_06_out',
        effects: [
          'flag crown_tried',
          'quest q_main done',
          'quest q_home done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: ['（待写）'],
        goto: 'rw_h_end'
      }
    ]
  },

  rw_h_end: {
    id: 'rw_h_end',
    title: '谁吃了谁',
    loc: '雄流城',
    date: '1563年春',
    text: ['（待写）'],
    enter: ['flag fin_who_ate_whom'],
    ending: 'who_ate_whom'
  },

  gd_h_01: {
    id: 'gd_h_01',
    title: '你走进正午的大营',
    chapter: '神 · 守 · 正午的大营',
    art: 'ev_looming_death',
    loc: '贾达尔军团大营',
    date: '正午',
    text: ['（待写）'],
    first: [
      'level 10',
      'quest q_main stage 4',
      'quest q_home start',
      'quest q_home stage 4',
      { if: '!party.viraj', then: ['companion +viraj', 'unflag viraj_foe'] },
      { if: '!party.layena', then: ['companion +layena', 'unflag layena_gone'] }
    ],
    choices: [
      { text: '一步不停，照直走过去', tag: '神', if: 'is.god', effects: ['world realm +1'], result: ['（待写）'], goto: 'gd_h_02' },
      { text: '把埃兰多盾牌上的泥擦掉：站累了吧', tag: '神', if: 'is.god', effects: ['rep legion +1'], result: ['（待写）'], goto: 'gd_h_02' },
      { text: '让三千人跟在你身后，一起去见先知', tag: '神', if: 'is.god', effects: ['world radiance +1'], result: ['（待写）'], goto: 'gd_h_02' },
      {
        text: '松开手：你又是个会流血的人了，今晚救不了她',
        if: '!is.god && flag.gd_from_a1 && flag.queen_saved',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f', 'unflag queen_saved', 'unflag rt_h', 'flag named_none'],
        result: ['（待写）'],
        goto: 'a1_16'
      },
      {
        text: '退回庙里，照凡人的办法再走三年',
        if: 'flag.gd_from_a1 && !flag.queen_saved',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f', 'unflag rt_l', 'unflag rt_h', 'unflag rt_d'],
        result: ['（待写）'],
        goto: 'a1_19'
      },
      {
        text: '收回手，照凡人的办法把眼前的事办完',
        if: 'flag.gd_from_a2',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f'],
        result: ['（待写）'],
        goto: 'a2h_10'
      },
      {
        text: '抹掉脸上的血，接着打这一仗',
        if: '!is.god && flag.gd_from_f',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f'],
        result: ['（待写）'],
        goto: 'f_h_02'
      },
      {
        text: '先不出手，照凡人的办法打',
        if: '!flag.gd_from_a1 && !flag.gd_from_a2',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f'],
        result: ['（待写）'],
        goto: 'f_h_01'
      }
    ]
  },

  gd_h_02: {
    id: 'gd_h_02',
    title: '把脸给我',
    art: 'ev_genie_ruins',
    loc: '先知大帐前',
    date: '同一天',
    text: ['（待写）'],
    choices: [
      { text: '把手伸进沙墙，捏住她的耳根，揭', result: ['（待写）'], goto: 'gd_h_03' },
      { text: '先把天上的人一个一个接下来，再去揭', effects: ['flag gd_caught_all', 'rep legion +2'], result: ['（待写）'], goto: 'gd_h_03' },
      { text: '朝她摊开手：自己给我', effects: ['flag gd_gave_face'], result: ['（待写）'], goto: 'gd_h_03' }
    ]
  },

  gd_h_03: {
    id: 'gd_h_03',
    title: '下一张',
    loc: '两军之间',
    date: '同一天',
    text: ['（待写）'],
    choices: [
      { text: '伸手揭下阇耶僧的脸', effects: ['flag gd_won', 'flag gd_h_won'], result: ['（待写）'], goto: 'gd_h_04' },
      {
        text: '握住毗罗阇的手，让他来揭',
        effects: ['flag gd_won', 'flag gd_h_won', 'flag gd_viraj_peeled', 'approval viraj +2'],
        result: ['（待写）'],
        goto: 'gd_h_04'
      },
      { text: '请王后来揭', if: 'flag.queen_saved', effects: ['flag gd_won', 'flag gd_h_won'], result: ['（待写）'], goto: 'gd_h_04' },
      { text: '不揭，就站在他面前看到他笑不动', effects: ['flag gd_won', 'flag gd_h_won'], result: ['（待写）'], goto: 'gd_h_04' }
    ]
  },

  gd_h_04: {
    id: 'gd_h_04',
    title: '十万个反戴的头盔',
    art: 'ev_undead_army',
    loc: '两军之间的河滩',
    date: '第二天清早',
    text: ['（待写）'],
    choices: [
      { text: '揭下国王的脸', effects: ['flag gd_king_peeled'], result: ['（待写）'], goto: 'gd_h_05' },
      { text: '按住国王的手：不用抠，你自己说', effects: ['flag gd_king_spoke'], result: ['（待写）'], goto: 'gd_h_05' },
      { text: '把手收进袖子：从今天起，谁的脸我都不揭了', effects: ['flag gd_no_more_faces'], result: ['（待写）'], goto: 'gd_h_05' },
      { text: '先揭自己的脸给大家看', effects: ['flag gd_own_face'], result: ['（待写）'], goto: 'gd_h_05' }
    ]
  },

  gd_h_05: {
    id: 'gd_h_05',
    title: '你问她了没有',
    art: 'ev_piety',
    loc: '雄流城，王后灵堂',
    date: '当天夜里',
    text: ['（待写）'],
    first: [
      'world shadow 0',
      'quest q_main done',
      'quest q_home done',
      'quest q_layena done',
      'quest q_kamala done',
      'quest q_sahrek done',
      'quest q_viraj done',
      { if: 'origin == \'book\'', then: ['quest q_book done'] },
      { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
      { if: 'origin == \'convert\'', then: ['quest q_convert done'] },
      'codex s1551_1446'
    ],
    choices: [
      { text: '替国王答：倒了，每个月一次', effects: ['flag gd_84_cups'], result: ['（待写）'], goto: 'gd_h_06' },
      { text: '不替国王答，把灯放在他旁边，出去等', result: ['（待写）'], goto: 'gd_h_06' },
      { text: '先问王后：你想活过来吗？', result: ['（待写）'], goto: 'gd_h_06' }
    ]
  },

  gd_h_06: {
    id: 'gd_h_06',
    title: '三千个寡妇坐在关口',
    art: 'ev_war_elephant',
    loc: '山剌山口',
    date: '十天以后',
    text: ['（待写）'],
    choices: [
      { text: '揭下贾希德的脸，让她们自己看', if: '!flag.gd_h_06_face', effects: ['flag gd_h_06_face'], result: ['（待写）'], goto: 'gd_h_06' },
      { text: '拦在中间：先听他说一句，再动手', if: '!flag.gd_h_06_face', effects: ['flag gd_h_06_face'], result: ['（待写）'], goto: 'gd_h_06' },
      { text: '让开，不拦', if: '!flag.gd_h_06_face', effects: ['flag gd_h_06_face'], result: ['（待写）'], goto: 'gd_h_06' },
      { text: '指给他看：明见山脚下有顶旧帐篷', if: 'flag.gd_h_06_face', result: ['（待写）'], goto: 'gd_h_end' },
      { text: '吹响他的号：脱甲，刀枪盔甲全留给她们', if: 'flag.gd_h_06_face', effects: ['flag gd_horn_blown', 'item +s1551_horn'], result: ['（待写）'], goto: 'gd_h_end' },
      { text: '叫他先把插过的旗一面一面拔下来', if: 'flag.gd_h_06_face', effects: ['flag gd_flags_back', 'world host -1'], result: ['（待写）'], goto: 'gd_h_end' }
    ]
  },

  gd_h_end: {
    id: 'gd_h_end',
    title: '揭面',
    loc: '山剌山口',
    date: '许多年以后',
    text: ['（待写）'],
    enter: ['flag fin_unmasked'],
    ending: 'unmasked'
  }
};
