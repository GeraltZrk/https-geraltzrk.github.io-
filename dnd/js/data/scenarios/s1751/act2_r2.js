export const SCENES = {
  a2r_01: {
    id: 'a2r_01',
    title: '雾里的人报了名',
    chapter: '第二幕 · 共约 · 雾里的人都有名字',
    art: 'ev_great_spirit_yanhe',
    loc: '烟河下游',
    date: '1751年3月24日夜',
    first: ['level 4', 'companion -hansu', 'world tide +1', 'quest q_accord start', 'quest q_main stage 3', 'quest q_temples stage 3'],
    text: ['（待写）'],
    choices: [
      { text: '把火把扔进河里，对雾说：我去拆那座庙', effects: ['unflag r_mist_burnt', 'flag r_mist_friend', 'rep spirits +1'], result: ['（待写）'], goto: 'a2r_02' },
      {
        text: '举着火把冲过去，先活命再说',
        effects: ['unflag r_mist_friend', 'flag r_mist_burnt', 'rep spirits -1'],
        result: ['（待写）'],
        combat: {
          title: '烟河上的追兵',
          intro: ['（待写）'],
          enemies: [{ id: 'man_at_arms', n: 3, name: '庙兵' }],
          specials: [
            {
              id: 'ram',
              name: '拿船头撞过去',
              desc: '叫贝兰拉满船舵，横着撞上去',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d6' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2r_02' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a2r_02' }
        }
      },
      { text: '跪下问周二喜：是谁送你进去的', effects: ['unflag r_mist_burnt', 'flag r_mist_friend', 'hp -6'], result: ['（待写）'], goto: 'a2r_02' },
      {
        text: '掏出赶雾的哨子，倒过来吹',
        tag: '出身',
        if: 'origin == \'hunter\'',
        effects: ['unflag r_mist_burnt', 'flag r_mist_friend', 'approval baiwei +1'],
        result: ['（待写）'],
        goto: 'a2r_02'
      },
      { text: '对三条船说一声：回去', tag: '神', if: 'is.god', effects: ['unflag r_mist_burnt', 'flag r_mist_friend'], result: ['（待写）'], goto: 'a2r_02' }
    ]
  },

  a2r_02: {
    id: 'a2r_02',
    title: '四十双靴子',
    art: 'load_12',
    loc: '芦苇渡口',
    date: '1751年3月29日清晨',
    first: [{ if: 'flag.order_safe', then: ['flag r_boatmen'] }],
    text: ['（待写）'],
    shop: {
      name: '芦苇荡里撑船的',
      blurb: '船老大把药和刀都藏在鱼篓下面，要价比天楼便宜两成。',
      stock: [
        'healing_potion',
        'greater_healing_potion',
        'antidote',
        'bandage',
        'alchemist_fire',
        'longsword',
        'longbow',
        'chain_mail',
        'breastplate',
        'wand'
      ]
    },
    choices: [
      {
        text: '撒谎：没看见，河冲走了',
        check: { skill: 'deception', dc: 13 },
        ok: { text: ['（待写）'], effects: ['flag r_boy_lives'], goto: 'a2r_03' },
        fail: { text: ['（待写）'], effects: ['flag r_boy_lives', 'rep spirits -1'], goto: 'a2r_03' }
      },
      { text: '举起公民牌下令：放了他，往后不许替我杀人', effects: ['flag r_boy_lives', 'flag r_order_nokill'], result: ['（待写）'], goto: 'a2r_03' },
      { text: '把田七从船板下拖出来，交给他', effects: ['flag kasira_thanked', 'approval shenyan -1', 'approval baiwei -1'], result: ['（待写）'], goto: 'a2r_03' },
      { text: '谢他救命，再说这个人我留着问话', effects: ['flag kasira_thanked', 'flag r_boy_lives'], result: ['（待写）'], goto: 'a2r_03' }
    ]
  },

  a2r_03: {
    id: 'a2r_03',
    title: '拔一个人，淹一条街',
    art: 'ev_great_spirit_yanhe_evil',
    loc: '蓝巾府高庙，第七座',
    date: '1751年4月8日',
    first: ['level 5', 'world wards =2', 'world tide +1', 'item +s1751_dragon_scale', 'quest q_temples stage 4', { if: 'origin == \'keeper\'', then: ['rep tianlou +1'] }],
    text: ['（待写）'],
    choices: [
      {
        text: '站到学堂街口，挡住水',
        effects: ['unflag r_street_grain', 'unflag r_street_jail', 'flag r_street_school', 'world folk +1'],
        result: ['（待写）'],
        goto: 'a2r_04'
      },
      {
        text: '站到粮仓街口，挡住水',
        effects: ['unflag r_street_school', 'unflag r_street_jail', 'flag r_street_grain', 'world folk +1'],
        result: ['（待写）'],
        goto: 'a2r_04'
      },
      {
        text: '蹚进监牢街，一拳打穿牢墙',
        effects: ['unflag r_street_grain', 'unflag r_street_school', 'flag r_street_jail', 'rep tianlou -2', 'rep commons +1'],
        result: ['（待写）'],
        goto: 'a2r_04'
      },
      {
        text: '把河提起来一尺，让一万人从水下面走',
        tag: '神',
        if: 'is.god',
        effects: ['flag r_street_school', 'flag r_street_grain', 'flag r_street_jail', 'rep commons +3'],
        result: ['（待写）'],
        goto: 'a2r_04'
      }
    ]
  },

  a2r_04: {
    id: 'a2r_04',
    title: '敲一下是，敲两下不是',
    art: 'ev_priest_phantom',
    loc: '鳝鱼田的地下水道',
    date: '1751年4月12日夜',
    first: ['flag r_azhao_talk'],
    text: ['（待写）'],
    choices: [
      {
        text: '顶住快砌好的墙，跟她说：饭给你留着',
        check: { skill: 'athletics', dc: 13 },
        ok: { text: ['（待写）'], goto: 'a2r_05' },
        fail: { text: ['（待写）'], effects: ['hp -5'], goto: 'a2r_05' }
      },
      { text: '把凿子从墙缝里塞进去还给她', result: ['（待写）'], goto: 'a2r_05' },
      { text: '问她：三年前是谁带你进庙的', result: ['（待写）'], goto: 'a2r_05' },
      { text: '隔着砖告诉砌墙的兵：墙里是去年进来的人', effects: ['rep tianlou +1'], result: ['（待写）'], goto: 'a2r_05' }
    ]
  },

  a2r_05: {
    id: 'a2r_05',
    title: '是我带她进去的',
    art: 'ev_feyforest',
    loc: '木林边的吊桥',
    date: '1751年4月12日夜到天亮',
    first: ['quest q_baiwei stage 2', 'codex s1751_huszien'],
    text: ['（待写）'],
    choices: [
      {
        text: '把白苇挡在身后，迎上梨花巫女',
        if: '!flag.t_r25',
        result: ['（待写）'],
        combat: {
          title: '断桥',
          intro: ['（待写）'],
          enemies: [{ id: 'war_mage', name: '林白蘅' }, { id: 's1751_liho_guard', n: 2, name: '护阵兵', hpMult: 0.6 }],
          specials: [
            {
              id: 'cut_rope',
              name: '砍断左边的桥绳',
              desc: '桥一歪，站在左边的人就得掉下去',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '3d6' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', dmgParty: '1d6', dmgFoes: '1d6', text: ['（待写）'] }, { when: 'foe:war_mage 50%', end: 'win', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2r_05', effects: ['flag t_r25'] },
          lose: { effects: ['flag t_r25', 'hp -8'], text: ['（待写）'], goto: 'a2r_05' }
        }
      },
      {
        text: '把她拉上来：这笔账我不跟你算了',
        if: 'flag.t_r25',
        effects: ['unflag baiwei_owed', 'flag baiwei_forgiven', 'approval baiwei +2'],
        result: ['（待写）'],
        goto: 'a2r_06'
      },
      { text: '把她拉上来：没完，你跟我去还她一条命', if: 'flag.t_r25', effects: ['unflag baiwei_forgiven', 'flag baiwei_owed'], result: ['（待写）'], goto: 'a2r_06' },
      {
        text: '松手',
        if: 'flag.t_r25',
        effects: ['unflag baiwei_forgiven', 'flag baiwei_owed', 'approval baiwei -1'],
        result: ['（待写）'],
        goto: 'a2r_06'
      },
      {
        text: '拉住她问：你跟我好，是不是因为欠她的',
        if: 'flag.t_r25 && flag.love_baiwei',
        effects: ['unflag baiwei_owed', 'flag baiwei_forgiven', 'approval baiwei +3'],
        result: ['（待写）'],
        goto: 'a2r_06'
      }
    ]
  },

  a2r_06: {
    id: 'a2r_06',
    title: '两个死人的名字',
    art: 'ev_tiger_throne',
    loc: '坚墙高庙，莲花双墓',
    date: '1751年4月20日夜',
    first: ['flag r_named', 'codex s1751_harimar', 'quest q_main stage 4', 'quest q_accord stage 2'],
    text: ['（待写）'],
    choices: [
      { text: '当场喊破：这就是她们的爹', effects: ['rep commons +1'], result: ['（待写）'], goto: 'a2r_07' },
      { text: '一剑捅进他肚子', effects: ['hp -4'], result: ['（待写）'], goto: 'a2r_07' },
      { text: '问他：你出来以后吃谁', result: ['（待写）'], goto: 'a2r_07' },
      { text: '告诉他：庙我照拆，你一天也别想出来', effects: ['approval baiwei +1'], result: ['（待写）'], goto: 'a2r_07' }
    ]
  },

  a2r_07: {
    id: 'a2r_07',
    title: '老虎开价',
    art: 'ev_tiger_bodyguard',
    loc: '坚墙迷阵',
    date: '1751年4月20日夜',
    text: ['（待写）'],
    choices: [
      {
        text: '跟诃利秣背靠背，先打石虎',
        if: '!flag.t_r27',
        result: ['（待写）'],
        combat: {
          title: '坚墙迷阵',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_tomb_tiger', n: 2, name: '石虎' }],
          allies: [{ id: 's1751_cen_ally', name: '诃利秣' }],
          specials: [
            {
              id: 'turning_wall',
              name: '把它引到转墙里',
              desc: '迷阵的墙要转了，让它追着你进去',
              check: { skill: 'acrobatics', dc: 14 },
              success: { text: '（待写）', dmgAll: '3d8' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2r_07', effects: ['flag t_r27'] },
          lose: { effects: ['flag t_r27', 'hp -10'], text: ['（待写）'], goto: 'a2r_07' }
        }
      },
      { text: '站着不动，让石虎闻一闻', tag: '神', if: '!flag.t_r27 && is.god', effects: ['flag t_r27'], result: ['（待写）'], goto: 'a2r_07' },
      {
        text: '当面喊他三声真名',
        if: 'flag.t_r27',
        check: { abil: 'con', save: true, dc: 13 },
        ok: { text: ['（待写）'], goto: 'a2r_07b' },
        fail: { text: ['（待写）'], effects: ['hp -8'], goto: 'a2r_07b' }
      },
      { text: '跟他做买卖：你把师父还我，庙我照样拆', if: 'flag.t_r27', effects: ['hp -5', 'approval belan -1'], result: ['（待写）'], goto: 'a2r_07b' },
      { text: '背他自己的军法：点名必到，三声不到者斩', if: 'flag.t_r27 && flag.stele_copied', result: ['（待写）'], goto: 'a2r_07b' },
      { text: '抓住师父那只发抖的左手：你自己把他推出来', if: 'flag.t_r27 && flag.cen_left_hand', effects: ['approval belan +1'], result: ['（待写）'], goto: 'a2r_07b' }
    ]
  },

  a2r_07b: {
    id: 'a2r_07b',
    title: '你救回来的人',
    art: 'ev_great_spirit_yanhe_plain',
    loc: '坚墙外的河边',
    date: '1751年4月21日天亮以后',
    first: ['flag cen_warned', 'world truce -1', 'rest short'],
    text: ['（待写）'],
    choices: [
      {
        text: '跳下河，爬上船，抢他的桨',
        check: { skill: 'athletics', dc: 14 },
        ok: { text: ['（待写）'], effects: ['approval belan +1'], goto: 'a2r_08' },
        fail: { text: ['（待写）'], effects: ['approval belan +1', 'hp -8'], goto: 'a2r_08' }
      },
      { text: '举起阿照的凿子喊：她还在墙里，她跟我说话了', effects: ['flag cen_spoken'], result: ['（待写）'], goto: 'a2r_08' },
      { text: '骂他：你听着她去送死，现在又想扔下我', effects: ['approval shenyan -1'], result: ['（待写）'], goto: 'a2r_08' },
      {
        text: '不拦他，问他：水往哪里去，人才不会死',
        check: { skill: 'persuasion', dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag r_old_channel'], goto: 'a2r_08' },
        fail: { text: ['（待写）'], effects: ['hp -3'], goto: 'a2r_08' }
      },
      { text: '跪在岸边喊：师父，桨拿反了', tag: '出身', if: 'origin == \'keeper\'', result: ['（待写）'], goto: 'a2r_08' }
    ]
  },

  a2r_08: {
    id: 'a2r_08',
    title: '三步之内',
    art: 'ev_mechanim_awakening',
    loc: '朱阁外的山道',
    date: '1751年5月2日',
    first: ['flag belan_dora', 'item +s1751_dora_wrench', 'quest q_belan stage 2', 'rest short'],
    text: ['（待写）'],
    choices: [
      {
        text: '走进那三步，拿肩膀去撞机器',
        result: ['（待写）'],
        combat: {
          title: '钻机旁边三步',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_korashi_drill', name: '寇拉希钻' }, { id: 's1751_drill_raider', n: 2, name: '枪手' }],
          noAwe: true,
          specials: [
            {
              id: 'twist_arm',
              name: '抱住钻臂反着拧',
              desc: '三步以内法术没用，拿力气拧',
              check: { skill: 'athletics', dc: 14, adv: 'flag.belan_chain' },
              success: { text: '（待写）', dmgAll: '3d8' },
              fail: { text: '（待写）' }
            },
            {
              id: 'jam_gun',
              name: '把枪手推进三步以内',
              desc: '他那杆枪靠魔晶粉，进去就炸膛',
              check: { skill: 'sleight', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d8', type: 'fire' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['flag r_drill_taken'], text: ['（待写）'], goto: 'a2r_09' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a2r_09' }
        }
      },
      {
        text: '一把抓住马蒂斯，推着他当盾牌走进去',
        effects: ['rep cannorians -1'],
        result: ['（待写）'],
        combat: {
          title: '钻机旁边三步',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_korashi_drill', name: '寇拉希钻' }, { id: 's1751_drill_raider', name: '枪手' }],
          noAwe: true,
          specials: [
            {
              id: 'twist_arm',
              name: '抱住钻臂反着拧',
              desc: '三步以内法术没用，拿力气拧',
              check: { skill: 'athletics', dc: 14, adv: 'flag.belan_chain' },
              success: { text: '（待写）', dmgAll: '3d8' },
              fail: { text: '（待写）' }
            },
            {
              id: 'jam_gun',
              name: '把枪手推进三步以内',
              desc: '他那杆枪靠魔晶粉，进去就炸膛',
              check: { skill: 'sleight', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d8', type: 'fire' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['flag r_drill_taken'], text: ['（待写）'], goto: 'a2r_09' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a2r_09' }
        }
      },
      {
        text: '让贝兰去拔螺丝，图是他画的',
        check: { skill: 'arcana', dc: 14, alt: ['sleight'], party: true },
        ok: { text: ['（待写）'], effects: ['flag r_drill_taken'], goto: 'a2r_09' },
        fail: {
          text: ['（待写）'],
          effects: ['hp -5'],
          combat: {
            title: '钻机旁边三步',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_korashi_drill', name: '寇拉希钻' }, { id: 's1751_drill_raider', n: 2, name: '枪手' }],
            noAwe: true,
            specials: [
              {
                id: 'twist_arm',
                name: '抱住钻臂反着拧',
                desc: '三步以内法术没用，拿力气拧',
                check: { skill: 'athletics', dc: 14, adv: 'flag.belan_chain' },
                success: { text: '（待写）', dmgAll: '3d8' },
                fail: { text: '（待写）' }
              },
              {
                id: 'jam_gun',
                name: '把枪手推进三步以内',
                desc: '他那杆枪靠魔晶粉，进去就炸膛',
                check: { skill: 'sleight', dc: 13 },
                success: { text: '（待写）', dmgAll: '2d8', type: 'fire' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { effects: ['flag r_drill_taken'], text: ['（待写）'], goto: 'a2r_09' },
            lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a2r_09' }
          }
        }
      },
      { text: '把拉炮的挽具套上钻臂，往后拽', tag: '出身', if: 'origin == \'wuhyun\'', effects: ['flag r_drill_taken'], result: ['（待写）'], goto: 'a2r_09' }
    ]
  },

  a2r_09: {
    id: 'a2r_09',
    title: '咬人的椅子',
    art: 'ev_ogre_feast',
    loc: '朱阁高庙',
    date: '1751年5月6日',
    first: ['flag r_ate_with_kasira'],
    text: ['（待写）'],
    shop: {
      name: '希纳加挂在墙上的刀',
      blurb: '每把刀都擦得干干净净，刀柄上系着小纸条，写着原先是谁的。',
      stock: [
        'greater_healing_potion',
        'healing_potion',
        'antidote',
        'longsword',
        'greatsword',
        'halberd',
        'rapier',
        'longbow',
        'half_plate',
        'splint',
        'chain_mail',
        'wand'
      ]
    },
    choices: [
      { text: '拉开一把椅子，请他坐下一起吃', effects: ['rest long'], result: ['（待写）'], goto: 'a2r_10' },
      { text: '举起公民牌下令：坐下，吃', effects: ['flag r_forced_eat', 'approval baiwei -1', 'rest long'], result: ['（待写）'], goto: 'a2r_10' },
      { text: '上楼给松莉送烟，劝她下来', effects: ['approval belan +1', 'rest long'], result: ['（待写）'], goto: 'a2r_10' },
      { text: '跟他讨一把挂在墙上的刀', effects: ['item +longsword', 'rest long'], result: ['（待写）'], goto: 'a2r_10' }
    ]
  },

  a2r_10: {
    id: 'a2r_10',
    title: '它以为那是给它修的',
    art: 'ev_dragon_attack',
    loc: '朱阁深井，烟河河底',
    date: '1751年5月9日',
    first: ['codex s1751_yanhe_dragon', 'quest q_accord stage 3'],
    text: ['（待写）'],
    choices: [
      { text: '按手印，照它的价：拆庙，加一万个人的血', effects: ['unflag r_dragon_no', 'flag r_dragon_yes'], result: ['（待写）'], goto: 'a2r_11' },
      {
        text: '还价：血没有，我给你三个，三个比一万多',
        check: { skill: 'deception', dc: 14 },
        ok: { text: ['（待写）'], effects: ['unflag r_dragon_no', 'flag r_dragon_yes'], goto: 'a2r_11' },
        fail: { text: ['（待写）'], effects: ['hp -8', 'unflag r_dragon_no', 'flag r_dragon_yes'], goto: 'a2r_11' }
      },
      { text: '说不：庙我拆，是为了下面的人，我不欠你', effects: ['unflag r_dragon_yes', 'flag r_dragon_no', 'hp -12'], result: ['（待写）'], goto: 'a2r_11' },
      {
        text: '伸手把它脖子上那根钉子松了半寸',
        tag: '神',
        if: 'is.god',
        effects: ['unflag r_dragon_no', 'flag r_dragon_yes', 'world tide -2'],
        result: ['（待写）'],
        goto: 'a2r_11'
      }
    ]
  },

  a2r_11: {
    id: 'a2r_11',
    title: '名册在谁手里',
    art: 'ev_leechmen_centipede',
    loc: '下游稻田',
    date: '1751年6月1日夜',
    first: ['world truce -1', 'quest q_shenyan stage 2'],
    text: ['（待写）'],
    choices: [
      {
        text: '踹倒火把，拿田埂当墙，杀出去',
        if: '!flag.t_r211 && (flag.r_dragon_yes || origin == \'wuhyun\')',
        result: ['（待写）'],
        combat: {
          title: '下游稻田',
          intro: ['（待写）'],
          enemies: [{ id: 'man_at_arms', n: 3, name: '庙兵' }, { id: 's1751_temple_captain', name: '鲁大成' }],
          specials: [{ id: 'dike', name: '掘开田埂', desc: '让河水冲进来，把人陷在泥里', success: { text: '（待写）', applyAll: { cond: 'slowed', turns: 3 }, dmgAll: '1d8' } }],
          beats: [{ when: 'foe:s1751_temple_captain 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2r_11', effects: ['flag t_r211'] },
          lose: { effects: ['flag t_r211', 'hp -10'], text: ['（待写）'], goto: 'a2r_11' }
        }
      },
      {
        text: '踹倒火把，拿田埂当墙，杀出去',
        if: '!flag.t_r211 && !flag.r_dragon_yes && origin != \'wuhyun\'',
        result: ['（待写）'],
        combat: {
          title: '下游稻田',
          intro: ['（待写）'],
          enemies: [{ id: 'man_at_arms', n: 3, name: '庙兵' }, { id: 's1751_temple_captain', name: '鲁大成' }],
          specials: [
            {
              id: 'dike',
              name: '掘开田埂',
              desc: '让河水冲进来，把人陷在泥里',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', applyAll: { cond: 'slowed', turns: 3 }, dmgAll: '1d8' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe:s1751_temple_captain 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2r_11', effects: ['flag t_r211'] },
          lose: { effects: ['flag t_r211', 'hp -10'], text: ['（待写）'], goto: 'a2r_11' }
        }
      },
      { text: '说一声：坐下', tag: '神', if: '!flag.t_r211 && is.god', effects: ['flag t_r211'], result: ['（待写）'], goto: 'a2r_11' },
      {
        text: '对他说：是我不对，我该告诉你',
        if: 'flag.t_r211 && !flag.shenyan_told',
        effects: ['unflag shenyan_cursed', 'flag shenyan_forgiven', 'flag shenyan_left', 'companion -shenyan'],
        result: ['（待写）'],
        goto: 'a2r_12'
      },
      {
        text: '骂他：你害死她，又来卖我',
        if: 'flag.t_r211 && !flag.shenyan_told',
        effects: ['unflag shenyan_forgiven', 'flag shenyan_cursed', 'flag shenyan_left', 'companion -shenyan'],
        result: ['（待写）'],
        goto: 'a2r_12'
      },
      {
        text: '翻开名册给他看：他没有划掉你',
        if: 'flag.t_r211 && !flag.shenyan_told',
        effects: ['unflag shenyan_cursed', 'flag shenyan_forgiven', 'flag shenyan_left', 'companion -shenyan', 'hp -6'],
        result: ['（待写）'],
        goto: 'a2r_12'
      },
      {
        text: '把他从水里拉起来：信的事，你自己跟她说',
        if: 'flag.t_r211 && flag.shenyan_told',
        effects: ['unflag shenyan_cursed', 'flag shenyan_forgiven', 'flag shenyan_turned', 'approval shenyan +1'],
        result: ['（待写）'],
        goto: 'a2r_12'
      },
      {
        text: '一拳打在他脸上：这一拳是替她打的',
        if: 'flag.t_r211 && flag.shenyan_told',
        effects: ['unflag shenyan_forgiven', 'flag shenyan_cursed', 'flag shenyan_turned'],
        result: ['（待写）'],
        goto: 'a2r_12'
      }
    ]
  },

  a2r_12: {
    id: 'a2r_12',
    title: '一把椅子，一个盘子',
    art: 'ev_ogre_feast',
    loc: '朱阁地窖',
    date: '1751年6月2日夜',
    text: ['（待写）'],
    choices: [
      { text: '喊：停下！不许吃那条龙！', result: ['（待写）'], goto: 'a2r_13' },
      { text: '喊：告诉我，怎么让你把它吐出来！', effects: ['unflag r_ask_spare', 'unflag r_no_order', 'flag r_ask_truth'], result: ['（待写）'], goto: 'a2r_13' },
      { text: '喊：吃我可以，别动他们！', effects: ['unflag r_ask_truth', 'unflag r_no_order', 'flag r_ask_spare'], result: ['（待写）'], goto: 'a2r_13' },
      { text: '不下令，攥着凿子冲上去', effects: ['unflag r_ask_truth', 'unflag r_ask_spare', 'flag r_no_order'], result: ['（待写）'], goto: 'a2r_13' }
    ]
  },

  a2r_13: {
    id: 'a2r_13',
    title: '欠您一声狗叫',
    art: 'ev_ogre_feast',
    loc: '朱阁地底',
    date: '1751年6月3日凌晨',
    text: ['（待写）'],
    choices: [
      {
        text: '挡在井口前面，不让他过去',
        if: '!flag.t_r213 && !flag.r_no_order',
        result: ['（待写）'],
        combat: {
          title: '朱阁地窖',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_kasira', name: '希纳加·卡西拉' }],
          noAwe: true,
          rounds: 3,
          roundsOutcome: 'lose',
          specials: [
            {
              id: 'wax',
              name: '把他耳朵里的蜡抠出来，喊跪',
              desc: '他听见了就得照办',
              check: { skill: 'acrobatics', dc: 16 },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'dragon_arm',
              name: '用龙借你的力气',
              desc: '答应过龙的人才有，只能用一次，一拳打歪他的下巴',
              check: { skill: 'athletics', dc: 14, adv: 'flag.r_dragon_yes' },
              success: { text: '（待写）', dmgAll: '4d10', effects: ['flag r_dragon_used'] },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: {
            text: ['（待写）'],
            goto: 'a2r_13',
            effects: [
              'flag t_r213',
              'level 6',
              'world wards =1',
              'world tide +2',
              'item -s1751_dragon_scale',
              'quest q_temples stage 5',
              { if: 'flag.kasira_dignity || flag.r_no_order', then: ['flag r_barked'] }
            ]
          },
          lose: {
            effects: [
              'flag t_r213',
              'hp -10',
              'level 6',
              'world wards =1',
              'world tide +2',
              'item -s1751_dragon_scale',
              'quest q_temples stage 5',
              { if: 'flag.kasira_dignity || flag.r_no_order', then: ['flag r_barked'] }
            ],
            text: ['（待写）'],
            goto: 'a2r_13'
          }
        }
      },
      {
        text: '挡在井口前面，不让他过去',
        if: '!flag.t_r213 && flag.r_no_order',
        result: ['（待写）'],
        combat: {
          title: '朱阁地窖',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_kasira', name: '希纳加·卡西拉', hpMult: 0.85 }],
          noAwe: true,
          rounds: 3,
          roundsOutcome: 'lose',
          specials: [
            {
              id: 'wax',
              name: '把他耳朵里的蜡抠出来，喊跪',
              desc: '他听见了就得照办',
              check: { skill: 'acrobatics', dc: 16 },
              success: { text: '（待写）', applyAll: { cond: 'stunned', turns: 1 } },
              fail: { text: '（待写）' }
            },
            {
              id: 'dragon_arm',
              name: '用龙借你的力气',
              desc: '答应过龙的人才有，只能用一次，一拳打歪他的下巴',
              check: { skill: 'athletics', dc: 14, adv: 'flag.r_dragon_yes' },
              success: { text: '（待写）', dmgAll: '4d10', effects: ['flag r_dragon_used'] },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: {
            text: ['（待写）'],
            goto: 'a2r_13',
            effects: [
              'flag t_r213',
              'level 6',
              'world wards =1',
              'world tide +2',
              'item -s1751_dragon_scale',
              'quest q_temples stage 5',
              { if: 'flag.kasira_dignity || flag.r_no_order', then: ['flag r_barked'] }
            ]
          },
          lose: {
            effects: [
              'flag t_r213',
              'hp -10',
              'level 6',
              'world wards =1',
              'world tide +2',
              'item -s1751_dragon_scale',
              'quest q_temples stage 5',
              { if: 'flag.kasira_dignity || flag.r_no_order', then: ['flag r_barked'] }
            ],
            text: ['（待写）'],
            goto: 'a2r_13'
          }
        }
      },
      { text: '用左手扒着石头，往河边爬', if: 'flag.t_r213', result: ['（待写）'], goto: 'a3r_01' },
      {
        text: '庙不能再塌了，我回鳝鱼田去',
        tag: '换路',
        if: 'flag.t_r213',
        effects: ['unflag rt_r', 'flag rt_k', 'flag crossed', 'rep spirits -1'],
        result: ['（待写）'],
        goto: 'a3k_01'
      },
      {
        text: '抓住岸上伸过来的那只手',
        tag: '换路',
        if: 'flag.t_r213',
        effects: ['unflag rt_r', 'flag rt_s', 'flag crossed', 'rep spirits -1'],
        result: ['（待写）'],
        goto: 'a3s_01'
      },
      {
        text: '站起来，去把那座庙连根拔了',
        tag: '神',
        if: 'flag.t_r213 && is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a3', 'flag gd_from_a2'],
        result: ['（待写）'],
        goto: 'gd_r_01'
      },
      { text: '谁也不找了，叫上还活着的人，出海（故事到此结束）', tag: '出海', if: 'flag.t_r213', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_away' }
    ]
  }
};
