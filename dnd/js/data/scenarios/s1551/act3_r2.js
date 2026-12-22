export const SCENES = {
  a3h_01: {
    id: 'a3h_01',
    title: '光落在囚车上',
    chapter: '第三幕 · 守 · 囚车',
    art: 'ev_elephants_and_peasants',
    loc: '罗耶瓦沙帕尔',
    date: '1561年秋，次日正午',
    text: ['（待写）'],
    first: [
      { if: 'flag.crossed && flag.rt_l', then: ['quest q_light fail'] },
      { if: 'flag.crossed && flag.rt_d', then: ['quest q_duty fail'] },
      { if: 'party.sahrek', then: ['companion -sahrek'] },
      { if: '!party.viraj', then: ['companion +viraj', 'unflag viraj_foe'] },
      { if: '!party.layena', then: ['companion +layena', 'unflag layena_gone'] },
      'world realm +1',
      'quest q_home stage 3'
    ],
    choices: [
      { text: '站直了，把镣铐举进光里，让全城看清楚', effects: ['rep commons +2'], result: ['（待写）'], goto: 'a3h_02' },
      { text: '跳车就跑，趁所有人都看呆了', effects: ['rep raj -1', 'flag a3h_01_ran'], result: ['（待写）'], goto: 'a3h_02' },
      { text: '朝广场喊出你家那句话', effects: ['hp -6', 'flag square_shout', 'world host +1'], result: ['（待写）'], goto: 'a3h_02' },
      { text: '叫人把锁重新扣好：国王锁的，让国王来开', effects: ['flag a3h_01_locked', 'rep raj +1'], result: ['（待写）'], goto: 'a3h_02' },
      { text: '牵住那束光绕城一圈，停在先知头顶三尺', tag: '神', if: 'is.god', effects: ['world realm +2'], result: ['（待写）'], goto: 'a3h_02' }
    ]
  },

  a3h_02: {
    id: 'a3h_02',
    title: '埋的是一只猫',
    loc: '罗耶瓦沙帕尔，东门',
    date: '1561年秋，当天夜里',
    text: ['（待写）'],
    choices: [
      { text: '把指骨摊在手心给她看：这是你爹最后一根', once: true, effects: ['flag finger_promised'], result: ['（待写）'] },
      {
        text: '朝她张开胳膊：跳下来，跟我走',
        if: 'flag.a3h_01_ran',
        effects: ['flag ari_out'],
        result: ['（待写）'],
        combat: {
          title: '东门的追兵',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_rider', n: 2, name: '军团追兵' }],
          allies: [{ id: 'archer', name: '阿莉亚斯拉' }],
          specials: [
            {
              id: 'chain',
              name: '砸断铁链',
              desc: '砸断绞盘的铁链，让城门落下来',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3h_03' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a3h_03' }
        }
      },
      {
        text: '朝她张开胳膊：跳下来，跟我走',
        if: '!flag.a3h_01_ran',
        effects: ['flag ari_out'],
        result: ['（待写）'],
        combat: {
          title: '东门的追兵',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_rider', n: 3, name: '军团追兵' }],
          allies: [{ id: 'archer', name: '阿莉亚斯拉' }],
          specials: [
            {
              id: 'chain',
              name: '砸断铁链',
              desc: '砸断绞盘的铁链，让城门落下来',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3h_03' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a3h_03' }
        }
      },
      {
        text: '让她留在贾希德身边，替你看着',
        if: 'flag.a3h_01_ran',
        effects: ['flag ari_inside'],
        result: ['（待写）'],
        combat: {
          title: '东门的追兵',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_rider', name: '军团追兵' }],
          allies: [{ id: 'archer', name: '阿莉亚斯拉' }],
          specials: [
            {
              id: 'chain',
              name: '砸断铁链',
              desc: '砸断绞盘的铁链，让城门落下来',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3h_03' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a3h_03' }
        }
      },
      {
        text: '让她留在贾希德身边，替你看着',
        if: '!flag.a3h_01_ran',
        effects: ['flag ari_inside'],
        result: ['（待写）'],
        combat: {
          title: '东门的追兵',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_rider', n: 2, name: '军团追兵' }],
          allies: [{ id: 'archer', name: '阿莉亚斯拉' }],
          specials: [
            {
              id: 'chain',
              name: '砸断铁链',
              desc: '砸断绞盘的铁链，让城门落下来',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3h_03' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a3h_03' }
        }
      },
      {
        text: '骂她：你那一个对字，死了多少人？',
        result: ['（待写）'],
        combat: {
          title: '东门的追兵',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_rider', name: '军团追兵' }],
          allies: [{ id: 'archer', name: '阿莉亚斯拉' }],
          specials: [
            {
              id: 'chain',
              name: '砸断铁链',
              desc: '砸断绞盘的铁链，让城门落下来',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3h_03' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'a3h_03' }
        }
      }
    ]
  },

  a3h_03: {
    id: 'a3h_03',
    title: '我每个月给他倒酒',
    art: 'ev_tiger_throne',
    loc: '雄流城，黄金宫偏殿',
    date: '1561年冬',
    text: ['（待写）'],
    first: ['flag viraj_told', 'quest q_viraj start', 'quest q_viraj stage 3', 'codex s1551_manava', 'codex s1551_claw'],
    choices: [
      { text: '当着满殿的人揭穿他：王后的蛇毒是你下的', if: '!flag.a3h_03_out', effects: ['flag a3h_03_out', 'rep claw -2'], result: ['（待写）'], goto: 'a3h_03' },
      {
        text: '抢过他的杯子喝一大口，揣进怀里',
        if: '!flag.a3h_03_out',
        effects: ['flag a3h_03_out', 'flag claw_cup', 'item +s1551_claw_cup'],
        result: ['（待写）'],
        goto: 'a3h_03'
      },
      { text: '忍着给他斟满，一滴不洒', if: '!flag.a3h_03_out', effects: ['flag a3h_03_out', 'rep raj +1'], result: ['（待写）'], goto: 'a3h_03' },
      { text: '把国王那杯酒泼在国王脸上', if: '!flag.a3h_03_out', effects: ['flag a3h_03_out', 'rep raj -1'], result: ['（待写）'], goto: 'a3h_03' },
      { text: '拦住毗罗阇：你现在杀了他，八千人今晚就烧城', if: 'flag.a3h_03_out', effects: ['approval viraj +1'], result: ['（待写）'], goto: 'a3h_04' },
      { text: '不拦毗罗阇', if: 'flag.a3h_03_out', effects: ['rep claw -1'], result: ['（待写）'], goto: 'a3h_04' },
      { text: '问国王：那你为什么还让我听见？', if: 'flag.a3h_03_out', result: ['（待写）'], goto: 'a3h_04' }
    ]
  },

  a3h_04: {
    id: 'a3h_04',
    title: '第七双',
    art: 'ev_female_spy',
    loc: '雄流城，王后的暗室',
    date: '1561年冬，当天夜里',
    text: ['（待写）'],
    first: [{ if: 'flag.kamala_jailed', then: ['companion +kamala', 'unflag kamala_jailed'] }],
    choices: [
      { text: '堵住门，抱住麻袋不撒手', if: '!flag.a3h_04_out', effects: ['flag a3h_04_out', 'hp -5'], result: ['（待写）'], goto: 'a3h_04' },
      { text: '指着第七双提醒他：还有一双，王后的', if: '!flag.a3h_04_out', effects: ['flag a3h_04_out', 'rep raj +1'], result: ['（待写）'], goto: 'a3h_04' },
      { text: '把灯台塞进国王手里：您自己看着办', if: '!flag.a3h_04_out', effects: ['flag a3h_04_out'], result: ['（待写）'], goto: 'a3h_04' },
      { text: '把王后的鞋塞进国王怀里：你去给她穿上', if: 'flag.a3h_04_out', once: true, effects: ['flag king_shoes', 'rep raj +2'], result: ['（待写）'] },
      {
        text: '把先知那张没有纹路的掌印摊给国王看',
        tag: '出身',
        if: "flag.a3h_04_out && origin == 'clerk'",
        once: true,
        effects: ['rep raj +1', 'rep commons +1'],
        result: ['（待写）']
      },
      {
        text: '拆开衣领递上字条：我要一个人去问她这一句',
        if: 'flag.a3h_04_out',
        effects: ['flag king_word', 'item +s1551_collar_note'],
        result: ['（待写）'],
        goto: 'a3h_05'
      },
      {
        text: '把这具尸首背回去，放在阇耶僧枕头旁边',
        if: 'flag.a3h_04_out',
        check: { skill: 'stealth', dc: 16, adv: 'flag.king_shoes' },
        ok: { text: ['（待写）'], effects: ['flag claw_marked'], goto: 'a3h_05' },
        fail: { text: ['（待写）'], effects: ['hp -8'], goto: 'a3h_05' }
      },
      { text: '要国王当着全城自己认错', if: 'flag.a3h_04_out', effects: ['flag king_trial'], result: ['（待写）'], goto: 'a3h_05' }
    ]
  },

  a3h_05: {
    id: 'a3h_05',
    title: '田里的两万人',
    art: 'ev_elephants_and_peasants',
    loc: '雄流河边的麦茬地',
    date: '1562年1月',
    text: ['（待写）'],
    choices: [
      { text: '掘开大堤放水救火，淹掉三个村子的麦子', effects: ['flag dike_cut', 'flag farmers', 'rep commons -1', 'world realm -1'], result: ['（待写）'], goto: 'a3h_06' },
      { text: '带头挖一道隔火沟，挖到天亮', effects: ['flag farmers', 'hp -8'], result: ['（待写）'], goto: 'a3h_06' },
      {
        text: '冲出火圈去追那些骑兵',
        effects: ['rep commons +1'],
        result: ['（待写）'],
        combat: {
          title: '放火的骑兵',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_plunderer', n: 3, name: '蒙面骑兵' }],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a3h_06' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a3h_06' }
        }
      },
      { text: '等到正午，举着指骨把骑兵引进沼地', effects: ['world host +1'], result: ['（待写）'], goto: 'a3h_06' },
      { text: '把手伸进火里，像捏蜡烛一样把火捏灭', tag: '神', if: 'is.god', effects: ['flag farmers', 'world realm +2'], result: ['（待写）'], goto: 'a3h_06' }
    ]
  },

  a3h_06: {
    id: 'a3h_06',
    title: '沙子演的那一天',
    art: 'ev_genie_ruins',
    loc: '你的军帐',
    date: '1562年2月，夜',
    text: ['（待写）'],
    first: ['codex s1551_1446', 'codex s1551_zokka'],
    choices: [
      { text: '冲到泉边，抓住那个孩子：别许！', if: '!flag.a3h_06_seen', effects: ['flag a3h_06_seen'], result: ['（待写）'], goto: 'a3h_06' },
      { text: '扑到佐迦面前，把贾达尔推开', if: '!flag.a3h_06_seen', effects: ['flag a3h_06_seen', 'hp -5'], result: ['（待写）'], goto: 'a3h_06' },
      { text: '站着不动，一直看到那个孩子的肚子合上', if: '!flag.a3h_06_seen', effects: ['flag a3h_06_seen', 'hp -4'], result: ['（待写）'], goto: 'a3h_06' },
      { text: '一口回绝：加马克里特我当面问你', if: 'flag.a3h_06_seen', effects: ['world host +1'], result: ['（待写）'], goto: 'a3h_07' },
      { text: '跟她定约：那天你不刮沙，我问完给你个了断', if: 'flag.a3h_06_seen', effects: ['flag kalesh_deal', 'approval viraj -1'], result: ['（待写）'], goto: 'a3h_07' },
      {
        text: '假装递出指骨再攥紧，问她右翼怎么打算',
        if: 'flag.a3h_06_seen',
        check: { skill: 'deception', dc: 16 },
        ok: { text: ['（待写）'], effects: ['flag kalesh_deal'], goto: 'a3h_07' },
        fail: { text: ['（待写）'], effects: ['hp -8'], goto: 'a3h_07' }
      },
      { text: '问她：你疼不疼？', if: 'flag.a3h_06_seen && !flag.asked_pain', effects: ['flag asked_pain'], result: ['（待写）'], goto: 'a3h_07' }
    ]
  },

  a3h_07: {
    id: 'a3h_07',
    title: '给大象耳朵灌蜡',
    art: 'ev_elephant_king',
    loc: '加马克里特，象营',
    date: '1562年2月末',
    text: ['（待写）'],
    first: ['codex s1551_elephants'],
    shop: {
      name: '随军杂货',
      blurb: '价钱贵一点，打起仗来就不贵了。',
      stock: [
        'greater_healing_potion',
        'healing_potion',
        'strong_antitoxin',
        'heroism_draught',
        'healers_satchel',
        'haste_potion',
        'flash_powder',
        'alchemist_fire',
        { id: 's1551_wax_helm', price: 120 },
        'half_plate',
        'splint',
        'shield'
      ],
      markup: 1.2
    },
    choices: [
      {
        text: '把蜡掺进甘蔗渣，先喂饱再灌',
        once: true,
        check: { skill: 'animal', dc: 13 },
        ok: { text: ['（待写）'], effects: ['rep raj +1'] },
        fail: { text: ['（待写）'], effects: ['hp -2'] }
      },
      { text: '让莱耶娜对着象唱两个音', if: 'party.layena', once: true, effects: ['approval layena +1'], result: ['（待写）'] },
      { text: '蹲下来跟头象说了一句话', tag: '神', if: 'is.god', once: true, effects: ['world realm +2'], result: ['（待写）'] },
      { text: '跟王子赌三场：你输了，就替我跟你爹说句话', effects: ['flag king_word'], result: ['（待写）'], goto: 'a3h_08' },
      { text: '让王子赢一场，当着全营挨他一剑', effects: ['hp -5', 'flag king_word', 'rep raj +1'], result: ['（待写）'], goto: 'a3h_08' }
    ]
  },

  a3h_08: {
    id: 'a3h_08',
    title: '圣羊喝了你的酒',
    art: 'ev_centaur_campfire',
    loc: '加马克里特，罗阇大营',
    date: '1562年3月，决战前夜',
    text: ['（待写）'],
    first: ['rest long', 'var eve_n =0', 'quest q_kamala stage 3', 'quest q_layena stage 3'],
    choices: [
      {
        text: '跳进河里，接父亲的老同事上岸',
        tag: '出身',
        if: 'var.eve_n < 2 && origin == \'book\'',
        once: true,
        effects: ['var eve_n +1', 'flag father_line'],
        result: ['（待写）']
      },
      {
        text: '跳进河里，接姐姐苏尼塔上岸',
        tag: '出身',
        if: 'var.eve_n < 2 && origin == \'clerk\'',
        once: true,
        effects: ['var eve_n +1', 'flag suneta_print'],
        result: ['（待写）']
      },
      {
        text: '从罗阇兵手里抢下祖母',
        tag: '出身',
        if: 'var.eve_n < 2 && origin == \'convert\'',
        once: true,
        effects: ['var eve_n +1', 'flag granny_song'],
        result: ['（待写）']
      },
      {
        text: '请全队喝酒，让莱耶娜坐主位，吻她',
        if: 'var.eve_n < 2 && flag.layena_table && !flag.layena_love',
        once: true,
        effects: ['var eve_n +1', 'flag layena_love', 'approval layena +1'],
        result: ['（待写）']
      },
      {
        text: '请全队喝酒，让莱耶娜坐主位',
        if: 'var.eve_n < 2 && (!flag.layena_table || flag.layena_love)',
        once: true,
        effects: ['var eve_n +1', 'approval layena +1'],
        result: ['（待写）']
      },
      { text: '去河滩找毗罗阇，他在挖坑', if: 'var.eve_n < 2', once: true, effects: ['var eve_n +1', 'approval viraj +2'], result: ['（待写）'] },
      { text: '教王子一招真能保命的', if: 'var.eve_n < 2', once: true, effects: ['var eve_n +1', 'flag prince_trick'], result: ['（待写）'] },
      { text: '带须摩提的人去偷血爪家的军械库', if: 'var.eve_n < 2', once: true, effects: ['var eve_n +1', 'flag hoes_ready'], result: ['（待写）'] },
      { text: '拆沙雷克从对面送来的信', if: 'var.eve_n < 2 && flag.sahrek_spy', once: true, effects: ['var eve_n +1', 'flag gnoll_slow'], result: ['（待写）'] },
      { text: '不等了，自己去右翼看', result: ['（待写）'], goto: 'a3h_09' }
    ]
  },

  a3h_09: {
    id: 'a3h_09',
    title: '三只羊在敲鼓',
    loc: '加马克里特，右翼营地',
    date: '1562年3月，后半夜',
    text: ['（待写）'],
    first: ['level 8', 'world shadow 1', 'codex s1551_ghamakrit'],
    choices: [
      { text: '再添三只羊，让鼓敲到天亮', once: true, effects: ['rep raj +1', 'flag a3h_09_goats'], result: ['（待写）'] },
      {
        text: '叫两万把锄头站上右翼，你一个人走出去问她',
        req: 'is.god || (flag.farmers && flag.king_word && flag.viraj_told)',
        reqText: '两万农民答应来，国王准你一个人出阵，毗罗阇说了王后那夜的实话，肯去打自家的右翼',
        result: ['（待写）'],
        goto: 'rw_h_01'
      },
      { text: '照国王的打法，骑头象打中路', result: ['（待写）'], goto: 'f_h_01' },
      {
        text: '说：都别忙，我自己去跟她说',
        tag: '神',
        if: 'is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_a3'],
        result: ['（待写）'],
        goto: 'gd_h_01'
      }
    ]
  },

  f_h_01: {
    id: 'f_h_01',
    title: '铁水浇进浅滩',
    chapter: '终章 · 守 · 铁水浇进浅滩',
    art: 'ev_war_elephant',
    loc: '加马克里特',
    date: '1562年3月，清早',
    text: ['（待写）'],
    first: ['level 10', 'quest q_main stage 4', 'quest q_home stage 4'],
    choices: [
      {
        text: '骑着头象正面撞过去',
        if: 'flag.gnoll_slow',
        check: { skill: 'animal', dc: 14, adv: 'flag.farmers' },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '铁水浇进浅滩',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_ember_mage', n: 2, name: '军团火法师' }, { id: 's1551_veteran', name: '三千老兵' }],
            specials: [
              {
                id: 'ram',
                name: '头象撞阵',
                desc: '催头象撞进对面的盾阵',
                check: { skill: 'animal', dc: 14 },
                success: { text: '（待写）', dmgAll: '4d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', dmgParty: '2d6 fire', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }],
            fleeable: false,
            win: { effects: ['world host +1'], text: ['（待写）'], goto: 'f_h_02' },
            lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'f_h_02' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -6'],
          combat: {
            title: '铁水浇进浅滩',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_ember_mage', n: 2, name: '军团火法师' }, { id: 's1551_veteran', name: '三千老兵' }],
            specials: [
              {
                id: 'ram',
                name: '头象撞阵',
                desc: '催头象撞进对面的盾阵',
                check: { skill: 'animal', dc: 14 },
                success: { text: '（待写）', dmgAll: '4d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', dmgParty: '2d6 fire', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }],
            fleeable: false,
            win: { effects: ['world host +1'], text: ['（待写）'], goto: 'f_h_02' },
            lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'f_h_02' }
          }
        }
      },
      {
        text: '骑着头象正面撞过去',
        if: '!flag.gnoll_slow',
        check: { skill: 'animal', dc: 14, adv: 'flag.farmers' },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '铁水浇进浅滩',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_ember_mage', n: 2, name: '军团火法师' }, { id: 's1551_rider', name: '军团骑兵' }, { id: 's1551_veteran', name: '三千老兵' }],
            specials: [
              {
                id: 'ram',
                name: '头象撞阵',
                desc: '催头象撞进对面的盾阵',
                check: { skill: 'animal', dc: 14 },
                success: { text: '（待写）', dmgAll: '4d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', dmgParty: '2d6 fire', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }],
            fleeable: false,
            win: { effects: ['world host +1'], text: ['（待写）'], goto: 'f_h_02' },
            lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'f_h_02' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -6'],
          combat: {
            title: '铁水浇进浅滩',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_ember_mage', n: 2, name: '军团火法师' }, { id: 's1551_rider', name: '军团骑兵' }, { id: 's1551_veteran', name: '三千老兵' }],
            specials: [
              {
                id: 'ram',
                name: '头象撞阵',
                desc: '催头象撞进对面的盾阵',
                check: { skill: 'animal', dc: 14 },
                success: { text: '（待写）', dmgAll: '4d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', dmgParty: '2d6 fire', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }],
            fleeable: false,
            win: { effects: ['world host +1'], text: ['（待写）'], goto: 'f_h_02' },
            lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'f_h_02' }
          }
        }
      },
      {
        text: '绕到上游，把铁水车掀进他们自己阵里',
        if: 'flag.gnoll_slow',
        result: ['（待写）'],
        combat: {
          title: '铁水浇进浅滩',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_ember_mage', name: '军团火法师' }, { id: 's1551_rider', name: '军团骑兵' }, { id: 's1551_veteran', name: '三千老兵' }],
          specials: [
            {
              id: 'ram',
              name: '头象撞阵',
              desc: '催头象撞进对面的盾阵',
              check: { skill: 'animal', dc: 14 },
              success: { text: '（待写）', dmgAll: '4d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', dmgParty: '2d6 fire', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['world host +1'], text: ['（待写）'], goto: 'f_h_02' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'f_h_02' }
        }
      },
      {
        text: '绕到上游，把铁水车掀进他们自己阵里',
        if: '!flag.gnoll_slow',
        result: ['（待写）'],
        combat: {
          title: '铁水浇进浅滩',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_ember_mage', name: '军团火法师' }, { id: 's1551_rider', n: 2, name: '军团骑兵' }, { id: 's1551_veteran', name: '三千老兵' }],
          specials: [
            {
              id: 'ram',
              name: '头象撞阵',
              desc: '催头象撞进对面的盾阵',
              check: { skill: 'animal', dc: 14 },
              success: { text: '（待写）', dmgAll: '4d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', dmgParty: '2d6 fire', text: ['（待写）'] }, { when: 'foes 1', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['world host +1'], text: ['（待写）'], goto: 'f_h_02' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'f_h_02' }
        }
      },
      {
        text: '等他换炉，让前排弟兄挡最后一炉',
        if: 'flag.gnoll_slow',
        effects: ['rep raj -1'],
        result: ['（待写）'],
        combat: {
          title: '铁水浇进浅滩',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_ember_mage', n: 2, name: '军团火法师' }, { id: 's1551_veteran', name: '三千老兵' }],
          specials: [
            {
              id: 'ram',
              name: '头象撞阵',
              desc: '催头象撞进对面的盾阵',
              check: { skill: 'animal', dc: 14 },
              success: { text: '（待写）', dmgAll: '4d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foes 1', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['world host +1'], text: ['（待写）'], goto: 'f_h_02' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'f_h_02' }
        }
      },
      {
        text: '等他换炉，让前排弟兄挡最后一炉',
        if: '!flag.gnoll_slow',
        effects: ['rep raj -1'],
        result: ['（待写）'],
        combat: {
          title: '铁水浇进浅滩',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_ember_mage', n: 2, name: '军团火法师' }, { id: 's1551_rider', name: '军团骑兵' }, { id: 's1551_veteran', name: '三千老兵' }],
          specials: [
            {
              id: 'ram',
              name: '头象撞阵',
              desc: '催头象撞进对面的盾阵',
              check: { skill: 'animal', dc: 14 },
              success: { text: '（待写）', dmgAll: '4d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foes 1', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['world host +1'], text: ['（待写）'], goto: 'f_h_02' },
          lose: { effects: ['hp -8'], text: ['（待写）'], goto: 'f_h_02' }
        }
      },
      {
        text: '从头象上下来，走着过河',
        tag: '神',
        if: 'is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_f'],
        result: ['（待写）'],
        goto: 'gd_h_01'
      }
    ]
  },

  f_h_02: {
    id: 'f_h_02',
    title: '右翼是空的',
    art: 'ev_undead_army',
    loc: '加马克里特',
    date: '1562年3月，上午',
    text: ['（待写）'],
    choices: [
      {
        text: '护国王',
        effects: ['hp -4', 'flag saved_king_body'],
        result: ['（待写）'],
        combat: {
          title: '贾希德',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_jahid_2' }],
          noAwe: true,
          rounds: 5,
          roundsOutcome: 'win',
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
          beats: [{ when: 'foe 50%', text: ['（待写）'] }, { when: 'round 4', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_h_03' },
          lose: { effects: ['flag f_lost'], text: ['（待写）'], goto: 'f_h_03' }
        }
      },
      {
        text: '护王旗',
        effects: ['flag saved_banner'],
        result: ['（待写）'],
        combat: {
          title: '贾希德',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_jahid_2' }],
          noAwe: true,
          rounds: 5,
          roundsOutcome: 'win',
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
          beats: [{ when: 'foe 50%', text: ['（待写）'] }, { when: 'round 4', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_h_03' },
          lose: { effects: ['flag f_lost'], text: ['（待写）'], goto: 'f_h_03' }
        }
      },
      {
        text: '护王子，连打带骂把他拖出来',
        effects: ['flag prince_alive'],
        result: ['（待写）'],
        combat: {
          title: '贾希德',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_jahid_2' }],
          noAwe: true,
          rounds: 5,
          roundsOutcome: 'win',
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
          beats: [{ when: 'foe 50%', text: ['（待写）'] }, { when: 'round 4', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'f_h_03' },
          lose: { effects: ['flag f_lost'], text: ['（待写）'], goto: 'f_h_03' }
        }
      }
    ]
  },

  f_h_03: {
    id: 'f_h_03',
    title: '最后一问',
    loc: '雄流河渡口的河堤',
    date: '1562年3月，黄昏',
    text: ['（待写）'],
    first: [{ if: 'flag.prince_trick', then: ['flag prince_alive'] }],
    choices: [
      {
        text: '拿这一问换：今晚停兵，停到天亮',
        effects: ['flag dawn_bought', 'var boat_n =4', { if: 'flag.asked_pain', then: ['var boat_n +1'] }],
        result: ['（待写）'],
        goto: 'f_h_04'
      },
      {
        text: '不换，就问：一四四六年，是谁吃了谁？',
        effects: ['flag line_asked', 'var boat_n =3', { if: 'flag.asked_pain', then: ['var boat_n +1'] }],
        result: ['（待写）'],
        goto: 'f_h_04'
      },
      {
        text: '拿这一问换被俘的王子',
        if: '!flag.prince_alive',
        effects: ['flag prince_alive', 'var boat_n =2', { if: 'flag.asked_pain', then: ['var boat_n +1'] }],
        result: ['（待写）'],
        goto: 'f_h_04'
      },
      { text: '不打了，把指骨卖给贾希德', if: 'flag.f_lost', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_away' }
    ]
  },

  f_h_04: {
    id: 'f_h_04',
    title: '一批一批过河',
    art: 'ev_piety',
    loc: '雄流河渡口',
    date: '1562年3月，夜',
    text: ['（待写）'],
    first: [{ if: 'flag.pass_half', then: ['var boat_n +1'] }],
    choices: [
      { text: '送伤兵，缺耳朵的什长也在里面', if: 'var.boat_n > 0', once: true, effects: ['flag sent_wounded', 'var boat_n -1'], result: ['（待写）'] },
      { text: '送学堂的六十个孩子', if: 'var.boat_n > 0', once: true, effects: ['flag sent_school', 'var boat_n -1'], result: ['（待写）'] },
      { text: '送须摩提的农民', if: 'var.boat_n > 0', once: true, effects: ['flag sent_farmers', 'var boat_n -1'], result: ['（待写）'] },
      {
        text: '送宫里的贵族，收他们两百银钱',
        if: 'var.boat_n > 0',
        once: true,
        effects: ['flag sent_nobles', 'gold +200', 'rep commons -2', 'var boat_n -1'],
        result: ['（待写）']
      },
      { text: '送投降过来的豺狼人，拉津也在里面', if: 'var.boat_n > 0', once: true, effects: ['flag sent_gnolls', 'rep raj -1', 'var boat_n -1'], result: ['（待写）'] },
      { text: '送你自己家的人', if: 'var.boat_n > 0', once: true, effects: ['flag sent_own', 'var boat_n -1'], result: ['（待写）'] },
      { text: '把王子打晕了扛上船', if: 'var.boat_n > 0 && flag.prince_alive', once: true, effects: ['flag sent_prince', 'var boat_n -1'], result: ['（待写）'] },
      {
        text: '放圣羊下水，让大家跟着羊走',
        if: 'var.boat_n <= 0 && !flag.f_h_04_sheep',
        once: true,
        effects: ['flag f_h_04_sheep', 'var boat_n +1'],
        result: ['（待写）']
      },
      {
        text: '把手按在河面上，让河水停下来',
        tag: '神',
        if: 'is.god',
        once: true,
        effects: [
          'flag sent_wounded',
          'flag sent_school',
          'flag sent_farmers',
          'flag sent_nobles',
          'flag sent_gnolls',
          'flag sent_own',
          'flag sent_prince',
          'var boat_n =0'
        ],
        result: ['（待写）']
      },
      {
        text: '上最后一船',
        effects: [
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
        goto: 'end_home'
      },
      {
        text: '把最后一个位子让给岸上的人，自己抱着羊蹚过去',
        effects: [
          'quest q_main done',
          'quest q_home done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] },
          'rep commons +1'
        ],
        result: ['（待写）'],
        goto: 'end_home'
      }
    ]
  },

  end_home: {
    id: 'end_home',
    title: '停到天亮',
    loc: '雄流河南岸',
    date: '1562年3月，天亮',
    text: ['（待写）'],
    enter: ['flag fin_till_dawn', 'world shadow 0'],
    ending: 'till_dawn'
  }
};
