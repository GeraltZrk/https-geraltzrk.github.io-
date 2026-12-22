export const SCENES = {
  a2k_01: {
    id: 'a2k_01',
    title: '胳膊卡在门里',
    chapter: '第二幕 · 护庙 · 庙给你，你来挑谁去死',
    art: 'ev_high_temple_in_distance',
    loc: '天楼高庙正门',
    date: '1751年3月24日夜',
    first: ['level 4', 'world truce -1', 'companion -baiwei', 'quest q_keep start', 'quest q_main stage 3', 'quest q_temples stage 3'],
    text: ['（待写）'],
    choices: [
      {
        text: '砍断钟绳，让大钟滚下楼梯',
        check: { skill: 'athletics', dc: 13 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '高庙大门',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_temple_captain', name: '鲁大成' }, { id: 's1751_temple_soldier', name: '庙兵' }],
            allies: [{ id: 's1751_cen_ally', name: '石老六' }],
            specials: [
              {
                id: 'kick_stairs',
                name: '踹翻楼梯',
                desc: '把楼梯上的庙兵连人带梯子掀下去',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', dmgAll: '2d6' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 3', summon: [{ id: 's1751_temple_soldier', n: 1, name: '听见钟声赶来的庙兵' }], text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2k_02' },
            lose: { effects: ['hp -12'], text: ['（待写）'], goto: 'a2k_02' }
          }
        },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '高庙大门',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_temple_captain', name: '鲁大成' }, { id: 's1751_temple_soldier', n: 3, name: '庙兵' }],
            allies: [{ id: 's1751_cen_ally', name: '石老六' }],
            specials: [
              {
                id: 'kick_stairs',
                name: '踹翻楼梯',
                desc: '把楼梯上的庙兵连人带梯子掀下去',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', dmgAll: '2d6' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 3', summon: [{ id: 's1751_temple_soldier', n: 1, name: '听见钟声赶来的庙兵' }], text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2k_02' },
            lose: { effects: ['hp -12'], text: ['（待写）'], goto: 'a2k_02' }
          }
        }
      },
      {
        text: '冲鲁大成喊：你侄子鲁平进了灯，他死了',
        effects: ['flag k_lu_nephew'],
        result: ['（待写）'],
        combat: {
          title: '高庙大门',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_temple_soldier', n: 3, name: '庙兵' }],
          allies: [{ id: 's1751_cen_ally', name: '石老六' }],
          specials: [
            {
              id: 'kick_stairs',
              name: '踹翻楼梯',
              desc: '把楼梯上的庙兵连人带梯子掀下去',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d6' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 3', summon: [{ id: 's1751_temple_soldier', n: 1, name: '听见钟声赶来的庙兵' }], text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2k_02' },
          lose: { effects: ['hp -12'], text: ['（待写）'], goto: 'a2k_02' }
        }
      },
      {
        text: '先跟石老六一起扛门，让他抽出胳膊',
        effects: ['hp -8'],
        result: ['（待写）'],
        combat: {
          title: '高庙大门',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_temple_captain', name: '鲁大成' }, { id: 's1751_temple_soldier', n: 3, name: '庙兵' }],
          allies: [{ id: 's1751_cen_ally', name: '石老六' }],
          specials: [
            {
              id: 'kick_stairs',
              name: '踹翻楼梯',
              desc: '把楼梯上的庙兵连人带梯子掀下去',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d6' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 3', summon: [{ id: 's1751_temple_soldier', n: 1, name: '听见钟声赶来的庙兵' }], text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2k_02' },
          lose: { effects: ['hp -12'], text: ['（待写）'], goto: 'a2k_02' }
        }
      },
      {
        text: '喊门后那个师弟的小名：这次给我开门',
        tag: '出身',
        if: 'origin == \'keeper\'',
        result: ['（待写）'],
        combat: {
          title: '高庙大门',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_temple_captain', name: '鲁大成' }, { id: 's1751_temple_soldier', n: 2, name: '庙兵' }],
          allies: [{ id: 's1751_cen_ally', name: '石老六' }],
          specials: [
            {
              id: 'kick_stairs',
              name: '踹翻楼梯',
              desc: '把楼梯上的庙兵连人带梯子掀下去',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d6' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 3', summon: [{ id: 's1751_temple_soldier', n: 1, name: '听见钟声赶来的庙兵' }], text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2k_02' },
          lose: { effects: ['hp -12'], text: ['（待写）'], goto: 'a2k_02' }
        }
      },
      { text: '用一根手指把庙门托上去', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'a2k_02' }
    ]
  },

  a2k_02: {
    id: 'a2k_02',
    title: '我替你坐一夜',
    art: 'ev_priest_phantom',
    loc: '蓝巾府高庙，第七座',
    date: '1751年3月27日',
    text: ['（待写）'],
    choices: [
      {
        text: '抱住罗婆婆的腰硬拔',
        if: '!flag.t_k22',
        check: { skill: 'athletics', dc: 15 },
        ok: { text: ['（待写）'], effects: ['flag t_k22', 'world tide +1'], goto: 'a2k_02' },
        fail: { text: ['（待写）'], effects: ['flag t_k22', 'hp -4'], goto: 'a2k_02' }
      },
      { text: '抓着官差头子的手按在石座上，按满三口气', if: '!flag.t_k22', effects: ['flag t_k22', 'rep tianlou -1'], result: ['（待写）'], goto: 'a2k_02' },
      { text: '告诉她：我的命在灯里烧了三年，我坐得住', if: '!flag.t_k22', effects: ['flag t_k22'], result: ['（待写）'], goto: 'a2k_02' },
      { text: '坐进去，跟她拉钩：二十天之内来接你', if: 'flag.t_k22', effects: ['flag k_granny_word', 'hp -8'], result: ['（待写）'], goto: 'a2k_03' },
      { text: '坐进去，叫韩肃点九炷香，烧完就拽我出来', if: 'flag.t_k22', effects: ['hp -4', 'world tide +1'], result: ['（待写）'], goto: 'a2k_03' },
      { text: '一边坐一边冲椅子下面喊：吃，吃饱点', if: 'flag.t_k22', effects: ['flag k_granny_word', 'hp -10'], result: ['（待写）'], goto: 'a2k_03' },
      { text: '坐进去，反过来喝它一口', tag: '神', if: 'flag.t_k22 && is.god', effects: ['flag k_granny_word'], result: ['（待写）'], goto: 'a2k_03' }
    ]
  },

  a2k_03: {
    id: 'a2k_03',
    title: '拿真刀教',
    art: 'ev_female_spy',
    loc: '天楼高庙后院',
    date: '1751年4月2日清晨',
    first: ['rest long'],
    text: ['（待写）'],
    shop: {
      name: '师娘留下的药箱',
      blurb: '药瓶上贴着岑九老婆写的条子，字很小。用了要往箱子里放钱，这是她定的规矩。',
      stock: ['healing_potion', 'greater_healing_potion', 'antidote', 'bandage', 'longsword', 'studded', 'shortbow', 'wand']
    },
    choices: [
      {
        text: '照他喊的步子走，把手腕扳正',
        effects: ['flag k_robe'],
        result: ['（待写）'],
        combat: {
          title: '后院的刺客',
          intro: ['（待写）'],
          enemies: [{ id: 'assassin', name: '陆承礼的刺客' }],
          specials: [{ id: 'follow_steps', name: '照他喊的走', desc: '石老六在旁边报步子，照着走', success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } } }],
          beats: [{ when: 'round 1', applyFoes: { cond: 'stunned', turns: 2 }, text: ['（待写）'] }, { when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2k_04' },
          lose: { effects: ['hp -10'], text: ['（待写）'], goto: 'a2k_04' }
        }
      },
      {
        text: '不听他的，照岑九骂了八年的歪手腕捅过去',
        effects: ['flag k_crooked'],
        result: ['（待写）'],
        combat: {
          title: '后院的刺客',
          intro: ['（待写）'],
          enemies: [{ id: 'assassin', name: '陆承礼的刺客' }],
          specials: [{ id: 'follow_steps', name: '照他喊的走', desc: '石老六在旁边报步子，照着走', success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } } }],
          beats: [{ when: 'round 1', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] }, { when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2k_04' },
          lose: { effects: ['hp -10'], text: ['（待写）'], goto: 'a2k_04' }
        }
      },
      {
        text: '问刺客：陆承礼给你多少，我出双倍',
        check: { skill: 'persuasion', dc: 13 },
        ok: { text: ['（待写）'], effects: ['gold -20', 'flag k_robe'], goto: 'a2k_04' },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '后院的刺客',
            intro: ['（待写）'],
            enemies: [{ id: 'assassin', name: '陆承礼的刺客' }],
            specials: [{ id: 'follow_steps', name: '照他喊的走', desc: '石老六在旁边报步子，照着走', success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } } }],
            beats: [{ when: 'foe 50%', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2k_04' },
            lose: { effects: ['hp -10'], text: ['（待写）'], goto: 'a2k_04' }
          }
        }
      },
      { text: '背过身去，先给石老六拔箭包手', effects: ['hp -6', 'flag k_robe'], result: ['（待写）'], goto: 'a2k_04' }
    ]
  },

  a2k_04: {
    id: 'a2k_04',
    title: '抢着去死',
    art: 'ev_high_temple_city',
    loc: '高庙前的广场',
    date: '1751年4月6日',
    text: ['（待写）'],
    choices: [
      { text: '把手伸给最前面的人：摸摸，刻了名字就这样', effects: ['flag k_crowd_told'], result: ['（待写）'], goto: 'a2k_05' },
      {
        text: '举起名册残页，让他们自己来找红叉',
        check: { skill: 'persuasion', dc: 13 },
        ok: { text: ['（待写）'], effects: ['flag k_crowd_told'], goto: 'a2k_05' },
        fail: { text: ['（待写）'], goto: 'a2k_05' }
      },
      { text: '行，先交二两棺材钱，再进来试坐一炷香', effects: ['rep commons +1'], result: ['（待写）'], goto: 'a2k_05' },
      { text: '念庙里寄给你娘的那张报丧帖', tag: '出身', if: 'origin == \'hunter\'', effects: ['flag k_crowd_told'], result: ['（待写）'], goto: 'a2k_05' },
      { text: '在每个人手心里放一眼灯座里面的样子', tag: '神', if: 'is.god', effects: ['flag k_crowd_told', 'world folk +2'], result: ['（待写）'], goto: 'a2k_05' }
    ]
  },

  a2k_05: {
    id: 'a2k_05',
    title: '写你自己的名字',
    art: 'ev_sarhel_mengi_temple',
    loc: '高庙正殿',
    date: '1751年4月9日',
    first: ['rep tianlou +1', 'world folk +1', 'flag k_lu_carved'],
    text: ['（待写）'],
    choices: [
      {
        text: '攥住他的手，一笔一笔带着他刻',
        check: { skill: 'intimidation', dc: 14, adv: 'flag.asked_signer' },
        ok: { text: ['（待写）'], goto: 'a2k_06' },
        fail: { text: ['（待写）'], effects: ['hp -6'], goto: 'a2k_06' }
      },
      { text: '把自己的名字又刻一遍，再把刀递给他：敢不敢', effects: ['hp -6'], result: ['（待写）'], goto: 'a2k_06' },
      { text: '叫他当着一屋子人说“我不敢”，说了我就替你挑', result: ['（待写）'], goto: 'a2k_06' },
      { text: '把卖身契拍在桌上：你在这面签过字，再签一次', tag: '出身', if: 'origin == \'keeper\'', result: ['（待写）'], goto: 'a2k_06' }
    ]
  },

  a2k_06: {
    id: 'a2k_06',
    title: '老虎骨头',
    art: 'ev_tiger_throne',
    loc: '天楼高庙最深处，主座',
    date: '1751年4月20日夜',
    first: ['level 5'],
    text: ['（待写）'],
    choices: [
      {
        text: '走下石阶，迎上活过来的石像',
        if: '!flag.t_k26',
        result: ['（待写）'],
        combat: {
          title: '主座前的石像',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_chamber_guard', name: '石像' }, { id: 's1751_ward_echo', n: 2, name: '守着椅子的回声' }],
          specials: [
            {
              id: 'axle',
              name: '拔掉石像腿上的轴',
              desc: '钻到它两条腿中间，把铜轴拽出来',
              check: { skill: 'sleight', dc: 13 },
              success: { text: '（待写）', dmgAll: '3d6' },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2k_06', effects: ['flag t_k26'] },
          lose: { effects: ['flag t_k26', 'hp -6'], text: ['（待写）'], goto: 'a2k_06' }
        }
      },
      {
        text: '催沈砚把落款再念一遍',
        if: 'flag.t_k26',
        effects: ['flag k_named', 'world wards =2', 'codex s1751_harimar', 'quest q_main stage 4', 'quest q_temples stage 4', 'quest q_keep stage 2'],
        result: ['（待写）'],
        goto: 'a2k_07'
      },
      {
        text: '一剑劈向椅子上的骨头',
        if: 'flag.t_k26',
        effects: ['flag k_named', 'world wards =2', 'codex s1751_harimar', 'quest q_main stage 4', 'quest q_temples stage 4', 'quest q_keep stage 2'],
        check: { skill: 'athletics', dc: 15 },
        ok: { text: ['（待写）'], goto: 'a2k_07' },
        fail: { text: ['（待写）'], goto: 'a2k_07' }
      },
      {
        text: '掐住他的脖子，叫他从师父身上滚出来',
        if: 'flag.t_k26',
        effects: ['flag k_named', 'world wards =2', 'codex s1751_harimar', 'quest q_main stage 4', 'quest q_temples stage 4', 'quest q_keep stage 2'],
        result: ['（待写）'],
        goto: 'a2k_07'
      },
      {
        text: '跪下谢他救命之恩，先套他的话',
        if: 'flag.t_k26',
        effects: ['flag k_named', 'world wards =2', 'codex s1751_harimar', 'quest q_main stage 4', 'quest q_temples stage 4', 'quest q_keep stage 2'],
        check: { skill: 'deception', dc: 14 },
        ok: { text: ['（待写）'], goto: 'a2k_07' },
        fail: { text: ['（待写）'], goto: 'a2k_07' }
      }
    ]
  },

  a2k_07: {
    id: 'a2k_07',
    title: '借我一天',
    art: 'ev_mages_estate',
    loc: '天楼城墙',
    date: '1751年4月20日后半夜',
    text: ['（待写）'],
    choices: [
      { text: '借，条件是不许动我的人', effects: ['unflag k_refused', 'flag k_lent'], result: ['（待写）'], goto: 'a2k_08' },
      { text: '借，条件是沈砚拿着刀跟你一天', effects: ['unflag k_refused', 'flag k_lent'], result: ['（待写）'], goto: 'a2k_08' },
      { text: '不借，把茶泼在他脸上', effects: ['unflag k_lent', 'flag k_refused'], result: ['（待写）'], goto: 'a2k_08' },
      { text: '神不用睡觉，陪他喝一夜', tag: '神', if: 'is.god', effects: ['unflag k_lent', 'flag k_refused'], result: ['（待写）'], goto: 'a2k_08' }
    ]
  },

  a2k_08: {
    id: 'a2k_08',
    title: '昨天的我',
    art: 'ev_the_heroine',
    loc: '天楼高庙正殿',
    date: '1751年4月22日',
    first: ['level 6', 'world wards =1', 'world folk +1', 'quest q_temples stage 5'],
    text: ['（待写）'],
    choices: [
      {
        text: '歪着头，只用右眼看刽子手，学诃利秣说话',
        check: { skill: 'deception', dc: 13, adv: 'flag.k_robe' },
        ok: { text: ['（待写）'], goto: 'a2k_09' },
        fail: { text: ['（待写）'], effects: ['flag k_shenyan_neck'], goto: 'a2k_09' }
      },
      { text: '把那道手令塞进嘴里，嚼了咽下去', effects: ['world folk -1'], result: ['（待写）'], goto: 'a2k_09' },
      { text: '一脚踹断绞架', effects: ['hp -5', 'flag k_shenyan_neck', 'rep commons -1'], result: ['（待写）'], goto: 'a2k_09' },
      { text: '照军法，下令的人当面说：收回', tag: '出身', if: 'origin == \'wuhyun\'', result: ['（待写）'], goto: 'a2k_09' },
      { text: '摊开左手，念手心里自己写的口令：花开', if: 'flag.k_refused', result: ['（待写）'], goto: 'a2k_09' },
      { text: '看那张手令一眼，叫上面的字自己走回笔筒', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'a2k_09' }
    ]
  },

  a2k_09: {
    id: 'a2k_09',
    title: '问三句',
    art: 'ev_adventurers_estate',
    loc: '高庙厢房',
    date: '1751年5月20日早晨',
    first: ['quest q_belan stage 2'],
    text: ['（待写）'],
    choices: [
      { text: '趁他还在想自己哪里说错了，抢先喊真名', if: '!flag.t_k29', effects: ['flag t_k29', 'flag belan_dora'], result: ['（待写）'], goto: 'a2k_09' },
      { text: '端起滚油要泼他，逼他松手', if: '!flag.t_k29', effects: ['flag t_k29', 'flag belan_dora', 'hp -8'], result: ['（待写）'], goto: 'a2k_09' },
      {
        text: '先叫整间屋子没有一点声音，再放开三声一起喊',
        tag: '专长',
        if: '!flag.t_k29 && (class == \'wizard\' || class == \'sorcerer\' || class == \'bard\')',
        effects: ['flag t_k29', 'flag belan_dora'],
        result: ['（待写）'],
        goto: 'a2k_09'
      },
      {
        text: '把拴你的绳子交给沈砚',
        if: 'flag.t_k29',
        effects: ['unflag rope_hansu', 'unflag rope_belan', 'flag rope_shenyan'],
        result: ['（待写）'],
        goto: 'a2k_10'
      },
      {
        text: '把拴你的绳子硬塞给韩肃',
        if: 'flag.t_k29',
        effects: ['unflag rope_shenyan', 'unflag rope_belan', 'flag rope_hansu'],
        result: ['（待写）'],
        goto: 'a2k_10'
      },
      {
        text: '把拴你的绳子交给贝兰',
        if: 'flag.t_k29',
        effects: ['unflag rope_shenyan', 'unflag rope_hansu', 'flag rope_belan'],
        result: ['（待写）'],
        goto: 'a2k_10'
      }
    ]
  },

  a2k_10: {
    id: 'a2k_10',
    title: '绑了',
    art: 'load_12',
    loc: '岑九的旧屋',
    date: '1751年5月24日夜',
    text: ['（待写）'],
    choices: [
      { text: '把阿照的凿子举到他眼前：她凿了三年', effects: ['flag cen_spoken'], result: ['（待写）'], goto: 'a2k_11' },
      { text: '告诉他：她走的时候说，饭给她留着', effects: ['flag cen_spoken'], result: ['（待写）'], goto: 'a2k_11' },
      { text: '骂他：你刻了九个名字，刻死了自己的女儿', effects: ['hp -2'], result: ['（待写）'], goto: 'a2k_11' },
      {
        text: '挣开绳子冲出去',
        check: { skill: 'athletics', dc: 15 },
        ok: { text: ['（待写）'], goto: 'a2k_11' },
        fail: { text: ['（待写）'], effects: ['hp -5'], goto: 'a2k_11' }
      }
    ]
  },

  a2k_11: {
    id: 'a2k_11',
    title: '第三声',
    art: 'ev_tiger_throne',
    loc: '高庙台阶',
    date: '1751年5月24日后半夜',
    text: ['（待写）'],
    choices: [
      {
        text: '捡起地上的剑，拦在他前面',
        if: '!flag.t_k211 && !flag.k_shenyan_neck',
        result: ['（待写）'],
        combat: {
          title: '高庙台阶',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar_host', name: '诃利秣' }],
          rounds: 4,
          roundsOutcome: 'win',
          specials: [
            {
              id: 'call_1',
              name: '喊他的名字：第一声',
              desc: '冲着他喊诃利秣',
              check: { skill: 'persuasion', dc: 13, alt: ['intimidation'] },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'call_2',
              name: '喊他的名字：第二声',
              desc: '再喊一声，他会先来砸你的嗓子',
              check: { skill: 'persuasion', dc: 14, alt: ['intimidation'] },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2k_11', effects: ['flag t_k211'] },
          lose: { effects: ['flag t_k211', 'hp -8'], text: ['（待写）'], goto: 'a2k_11' }
        }
      },
      {
        text: '捡起地上的剑，拦在他前面',
        if: '!flag.t_k211 && flag.k_shenyan_neck',
        result: ['（待写）'],
        combat: {
          title: '高庙台阶',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_harimar_host', name: '诃利秣' }],
          rounds: 3,
          roundsOutcome: 'win',
          specials: [
            {
              id: 'call_1',
              name: '喊他的名字：第一声',
              desc: '冲着他喊诃利秣',
              check: { skill: 'persuasion', dc: 13, alt: ['intimidation'] },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'call_2',
              name: '喊他的名字：第二声',
              desc: '再喊一声，他会先来砸你的嗓子',
              check: { skill: 'persuasion', dc: 14, alt: ['intimidation'] },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2k_11', effects: ['flag t_k211'] },
          lose: { effects: ['flag t_k211', 'hp -8'], text: ['（待写）'], goto: 'a2k_11' }
        }
      },
      { text: '把手腕往外一歪，照自己的老毛病捅过去', if: 'flag.t_k211 && flag.k_crooked', result: ['（待写）'], goto: 'a2k_11b' },
      {
        text: '把手腕往外一歪，照自己的老毛病捅过去',
        if: 'flag.t_k211 && !flag.k_crooked',
        check: { skill: 'sleight', dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag k_crooked'], goto: 'a2k_11b' },
        fail: { text: ['（待写）'], effects: ['approval shenyan +1'], goto: 'a2k_11b' }
      },
      { text: '砍他掐人的那条胳膊', if: 'flag.t_k211', result: ['（待写）'], goto: 'a2k_11b' },
      { text: '扔了剑，去掰他的手指头', if: 'flag.t_k211', effects: ['hp -5'], result: ['（待写）'], goto: 'a2k_11b' },
      { text: '用砸不坏的嗓子，自己喊第三声', tag: '神', if: 'flag.t_k211 && is.god', result: ['（待写）'], goto: 'a2k_11b' }
    ]
  },

  a2k_11b: {
    id: 'a2k_11b',
    title: '剑拿歪了',
    art: 'load_14',
    loc: '高庙台阶',
    date: '1751年5月24日后半夜',
    first: ['rep tianlou -1', 'world folk -1'],
    text: ['（待写）'],
    choices: [
      { text: '把剑拔出来，拿自己的衣裳堵住', effects: ['unflag sword_pushed', 'flag sword_pulled'], result: ['（待写）'], goto: 'a2k_12' },
      { text: '推进去，别让他再疼了', effects: ['unflag sword_pulled', 'flag sword_pushed', 'rep tianlou -2'], result: ['（待写）'], goto: 'a2k_12' },
      {
        text: '把剑身折断，留着剑尖堵血',
        check: { skill: 'athletics', dc: 13 },
        ok: { text: ['（待写）'], goto: 'a2k_12' },
        fail: { text: ['（待写）'], goto: 'a2k_12' }
      },
      { text: '追那个裁缝', effects: ['unflag sword_pushed', 'flag sword_pulled'], result: ['（待写）'], goto: 'a2k_12' }
    ]
  },

  a2k_12: {
    id: 'a2k_12',
    title: '别怪我徒弟',
    art: 'ev_high_temple_city',
    loc: '天楼码头',
    date: '1751年5月30日',
    text: ['（待写）'],
    choices: [
      {
        text: '用绑着的两只手把沈砚拉起来',
        if: '!flag.t_k212',
        effects: ['flag t_k212', 'unflag shenyan_cursed', 'flag shenyan_forgiven', 'approval shenyan +1'],
        result: ['（待写）'],
        goto: 'a2k_12'
      },
      {
        text: '一口血啐在沈砚脸上',
        if: '!flag.t_k212',
        effects: ['flag t_k212', 'unflag shenyan_forgiven', 'flag shenyan_cursed', 'approval shenyan -1'],
        result: ['（待写）'],
        goto: 'a2k_12'
      },
      {
        text: '一头撞在诃利秣脸上',
        if: 'flag.t_k212',
        check: { skill: 'athletics', dc: 14 },
        ok: { text: ['（待写）'], goto: 'a2k_13' },
        fail: { text: ['（待写）'], effects: ['hp -6'], goto: 'a2k_13' }
      },
      { text: '夺过庙丁的刀，横在自己脖子上', if: 'flag.t_k212', effects: ['hp -5'], result: ['（待写）'], goto: 'a2k_13' },
      { text: '蘸着血在码头的木板上写：他是诃利秣', if: 'flag.t_k212', result: ['（待写）'], goto: 'a2k_13' },
      { text: '站在水面上，叫全城看清担架上躺的是谁', tag: '神', if: 'flag.t_k212 && is.god', result: ['（待写）'], goto: 'a2k_13' }
    ]
  },

  a2k_13: {
    id: 'a2k_13',
    title: '三口气',
    art: 'ev_priest_phantom',
    loc: '鳝鱼田，第四座',
    date: '1751年6月3日夜',
    text: ['（待写）'],
    choices: [
      { text: '哪里也不去，握着师父的手听他说完', result: ['（待写）'], goto: 'a3k_01' },
      { text: '背起师父，顺着排水道钻进河里', tag: '换路', effects: ['unflag rt_k', 'flag rt_r', 'flag crossed', 'world truce -1'], result: ['（待写）'], goto: 'a3r_01' },
      { text: '背起师父，从工兵挖的地道爬出去', tag: '换路', effects: ['unflag rt_k', 'flag rt_s', 'flag crossed', 'world tide +1'], result: ['（待写）'], goto: 'a3s_01' },
      {
        text: '把手伸进石头：九座庙的人，今晚我全拉出来',
        tag: '神',
        if: 'is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a3', 'flag gd_from_a2'],
        result: ['（待写）'],
        goto: 'gd_k_01'
      },
      { text: '不坐，也不打了，背着师父走，去海边（故事到此结束）', tag: '出海', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_away' }
    ]
  }
};
