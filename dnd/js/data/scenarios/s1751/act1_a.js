export const SCENES = {
  a1_01: {
    id: 'a1_01',
    title: '两门旧炮',
    chapter: '第一幕 · 第四座上是你的名字',
    art: 'ev_invasion_allies',
    loc: '天楼南门外，龙令使团驻地',
    date: '1750年12月14日',
    first: ['item +s1751_citizen_tag', 'quest q_main start', 'quest q_temples start', 'codex s1751_dragon_command', 'codex s1751_noriko'],
    text: ['（待写）'],
    choices: [
      {
        text: '冲她背后喊：你知道是谁在灭灯吗？我去查',
        check: { skill: 'persuasion', dc: 12 },
        ok: { text: ['（待写）'], effects: ['rep tianlou +1'], goto: 'a1_02' },
        fail: { text: ['（待写）'], goto: 'a1_02' }
      },
      { text: '不等他们动手，自己跳进河里', effects: ['rep spirits +1'], result: ['（待写）'], goto: 'a1_02' },
      {
        text: '敲敲左边那门炮：这一门是裂的',
        tag: '出身',
        if: 'origin == \'wuhyun\'',
        effects: ['flag noriko_owes', 'rep dragon +1'],
        result: ['（待写）'],
        goto: 'a1_02'
      },
      {
        text: '敲敲左边那门炮：这一门是裂的',
        if: 'origin != \'wuhyun\'',
        check: { skill: 'insight', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag noriko_owes', 'rep dragon +1'], goto: 'a1_02' },
        fail: { text: ['（待写）'], goto: 'a1_02' }
      },
      { text: '往炮口里吐一口，抬腿就走：不用谁买', effects: ['hp -1', 'rep commons +1'], result: ['（待写）'], goto: 'a1_02' },
      { text: '把抚恤银拍在桌上：我自己买我自己', if: 'flag.p_took_pension', effects: ['gold +10'], result: ['（待写）'], goto: 'a1_02' }
    ]
  },

  a1_02: {
    id: 'a1_02',
    title: '学狗叫',
    art: 'ev_oni_humans',
    loc: '使团营地',
    date: '1750年12月14日夜',
    first: ['codex s1751_oni_oath'],
    text: ['（待写）'],
    choices: [
      { text: '喊：停！', if: '!flag.t_stopped', effects: ['flag t_stopped'], result: ['（待写）'], goto: 'a1_02' },
      { text: '坐着不动，看他能叫多久', if: '!flag.t_stopped', effects: ['flag t_stopped'], result: ['（待写）'], goto: 'a1_02' },
      { text: '起来。今晚起你守我的门', if: 'flag.t_stopped', effects: ['unflag kasira_laughed', 'flag kasira_dignity'], result: ['（待写）'], goto: 'a1_03' },
      {
        text: '摘了醉兵的牌子，叫他趴下叫一声',
        if: 'flag.t_stopped',
        check: { skill: 'intimidation', dc: 12 },
        ok: { text: ['（待写）'], effects: ['unflag kasira_laughed', 'flag kasira_dignity', 'rep spirits +1'], goto: 'a1_03' },
        fail: { text: ['（待写）'], effects: ['hp -3', 'unflag kasira_laughed', 'flag kasira_dignity', 'rep spirits +1'], goto: 'a1_03' }
      },
      {
        text: '闹营酗酒，军规二十棍，叫他自己报数',
        if: 'flag.t_stopped',
        effects: ['unflag kasira_laughed', 'flag kasira_dignity', 'rep dragon +1'],
        result: ['（待写）'],
        goto: 'a1_03'
      },
      {
        text: '笑着说：刚才那声不像，再叫一遍',
        if: 'flag.t_stopped',
        effects: ['unflag kasira_dignity', 'flag kasira_laughed', 'gold +10'],
        result: ['（待写）'],
        goto: 'a1_03'
      }
    ]
  },

  a1_03: {
    id: 'a1_03',
    title: '猫都趴下了',
    art: 'ev_adventurers_estate',
    loc: '城南饭铺',
    date: '1750年12月16日',
    first: ['quest q_conspiracy start'],
    text: ['（待写）'],
    choices: [
      {
        text: '抄起板凳迎上去',
        if: '!flag.t_fought',
        result: ['（待写）'],
        combat: {
          title: '城南饭铺',
          intro: ['（待写）'],
          enemies: [{ id: 'thug', n: 2, name: '刀手', hpMult: 0.6 }, { id: 'assassin', name: '刺客', hpMult: 0.5 }],
          allies: [{ id: 's1751_cen_ally', name: '师父' }],
          beats: [{ when: 'round 2', dmgFoes: '3d6', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_03', effects: ['flag t_fought'] },
          lose: { effects: ['flag t_fought', 'hp -3'], text: ['（待写）'], goto: 'a1_03' }
        }
      },
      {
        text: '把一整锅滚汤泼过去',
        if: '!flag.t_fought',
        check: { skill: 'sleight', dc: 12 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '城南饭铺',
            intro: ['（待写）'],
            enemies: [{ id: 'thug', name: '刀手', hpMult: 0.6 }, { id: 'assassin', name: '刺客', hpMult: 0.5 }],
            allies: [{ id: 's1751_cen_ally', name: '师父' }],
            beats: [{ when: 'round 2', dmgFoes: '3d6', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_03', effects: ['flag t_fought'] },
            lose: { effects: ['flag t_fought', 'hp -3'], text: ['（待写）'], goto: 'a1_03' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -2'],
          combat: {
            title: '城南饭铺',
            intro: ['（待写）'],
            enemies: [{ id: 'thug', n: 2, name: '刀手', hpMult: 0.6 }, { id: 'assassin', name: '刺客', hpMult: 0.5 }],
            allies: [{ id: 's1751_cen_ally', name: '师父' }],
            beats: [{ when: 'round 2', dmgFoes: '3d6', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a1_03', effects: ['flag t_fought'] },
            lose: { effects: ['flag t_fought', 'hp -3'], text: ['（待写）'], goto: 'a1_03' }
          }
        }
      },
      {
        text: '往师父背后一躲：师父，来活了',
        if: '!flag.t_fought',
        result: ['（待写）'],
        combat: {
          title: '城南饭铺',
          intro: ['（待写）'],
          enemies: [{ id: 'thug', n: 2, name: '刀手', hpMult: 0.6 }, { id: 'assassin', name: '刺客', hpMult: 0.5 }],
          allies: [{ id: 's1751_cen_ally', name: '师父' }],
          beats: [{ when: 'round 1', dmgFoes: '1d8', text: ['（待写）'] }, { when: 'round 2', dmgFoes: '3d6', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_03', effects: ['flag t_fought'] },
          lose: { effects: ['flag t_fought', 'hp -3'], text: ['（待写）'], goto: 'a1_03' }
        }
      },
      {
        text: '逼问沈砚：怎么没有一个人回家花过钱',
        if: 'flag.t_fought',
        effects: ['companion +shenyan', 'item +s1751_roster_page', 'quest q_shenyan start', 'approval shenyan +1'],
        result: ['（待写）'],
        goto: 'a1_04'
      },
      {
        text: '放跪着的那个走，只问他一句：你怕什么',
        if: 'flag.t_fought',
        effects: ['companion +shenyan', 'item +s1751_roster_page', 'quest q_shenyan start', 'flag a1_let_go'],
        result: ['（待写）'],
        goto: 'a1_04'
      },
      {
        text: '把刺客的刀钉到陆承礼的轿杆上',
        if: 'flag.t_fought',
        effects: ['companion +shenyan', 'item +s1751_roster_page', 'quest q_shenyan start', 'rep tianlou -1', 'rep dragon +1'],
        result: ['（待写）'],
        goto: 'a1_04'
      },
      {
        text: '把师父的刻刀递给他：刻个字给我看',
        if: 'flag.t_fought && flag.p_took_burin',
        effects: ['companion +shenyan', 'item +s1751_roster_page', 'quest q_shenyan start'],
        result: ['（待写）'],
        goto: 'a1_04'
      }
    ]
  },

  a1_04: {
    id: 'a1_04',
    title: '有一个要抬',
    art: 'load_14',
    loc: '城西驿馆',
    date: '1750年12月18日夜',
    first: ['companion +hansu', 'quest q_hansu start'],
    text: ['（待写）'],
    choices: [
      { text: '叫师父躺到草席上去', effects: ['flag hansu_bowl'], result: ['（待写）'], goto: 'a1_05' },
      {
        text: '当着他们的面关上门，先灌绿豆汤救人',
        check: { skill: 'medicine', dc: 11 },
        ok: { text: ['（待写）'], effects: ['flag hansu_saved', 'flag hansu_bowl'], goto: 'a1_05' },
        fail: { text: ['（待写）'], effects: ['flag hansu_saved', 'flag hansu_bowl', 'hp -1'], goto: 'a1_05' }
      },
      { text: '拿剑顶着韩肃的喉咙，叫他自己跟他们说', effects: ['flag hansu_bowl', 'approval hansu +1'], result: ['（待写）'], goto: 'a1_05' },
      { text: '自己躺上去：行，抬吧', effects: ['flag hansu_bowl', 'gold +15'], result: ['（待写）'], goto: 'a1_05' },
      { text: '告诉骑兵抬错了门，跟韩肃说：我信你，睡吧', result: ['（待写）'], goto: 'a1_05' }
    ]
  },

  a1_05: {
    id: 'a1_05',
    title: '赌一只眼',
    art: 'ev_genie_ruins',
    loc: '烟河上的赌船金燕号',
    date: '1750年12月20日夜',
    text: ['（待写）'],
    choices: [
      {
        text: '第一把：盯着她的手，别看牌',
        if: '!flag.t_r1',
        check: { skill: 'insight', dc: 13 },
        ok: { text: ['（待写）'], effects: ['flag t_r1', 'var a1_dice +1'], goto: 'a1_05' },
        fail: { text: ['（待写）'], goto: 'a1_05', effects: ['flag t_r1'] }
      },
      {
        text: '第一把：袖子里藏一张',
        if: '!flag.t_r1',
        check: { skill: 'sleight', dc: 13, adv: true },
        ok: { text: ['（待写）'], effects: ['flag t_r1', 'var a1_dice +1'], goto: 'a1_05' },
        fail: { text: ['（待写）'], effects: ['flag t_r1', 'hp -2'], goto: 'a1_05' }
      },
      {
        text: '第二把：我输了替你办件事，赢了你说里面有什么',
        if: 'flag.t_r1 && !flag.t_r2',
        check: { skill: 'insight', dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag t_r2', 'var a1_dice +1'], goto: 'a1_05' },
        fail: { text: ['（待写）'], effects: ['flag t_r2', 'flag a1_owes_favor'], goto: 'a1_05' }
      },
      {
        text: '第二把：我赢了，陶家少爷的债一笔勾销',
        if: 'flag.t_r1 && !flag.t_r2',
        check: { skill: 'sleight', dc: 14, adv: true },
        ok: { text: ['（待写）'], effects: ['flag t_r2', 'var a1_dice +1', 'rep commons +1'], goto: 'a1_05' },
        fail: { text: ['（待写）'], goto: 'a1_05', effects: ['flag t_r2'] }
      },
      {
        text: '第二把：抓住她换牌的手腕，把桌子掀了',
        if: 'flag.t_r1 && !flag.t_r2',
        check: { skill: 'athletics', dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag t_r2', 'var a1_dice +2'], goto: 'a1_05' },
        fail: { text: ['（待写）'], effects: ['flag t_r2', 'hp -3'], goto: 'a1_05' }
      },
      {
        text: '第三把：亮牌',
        if: 'flag.t_r2 && !flag.t_r3 && var.a1_dice < 2',
        check: { skill: 'insight', dc: 15 },
        ok: { text: ['（待写）'], effects: ['flag t_r3', 'var a1_dice +1'], goto: 'a1_05' },
        fail: { text: ['（待写）'], goto: 'a1_05', effects: ['flag t_r3'] }
      },
      {
        text: '第三把：出千，赌最后一回',
        if: 'flag.t_r2 && !flag.t_r3 && var.a1_dice < 2',
        check: { skill: 'sleight', dc: 15, adv: true },
        ok: { text: ['（待写）'], effects: ['flag t_r3', 'var a1_dice +1'], goto: 'a1_05' },
        fail: { text: ['（待写）'], goto: 'a1_05', effects: ['flag t_r3'] }
      },
      { text: '把牌扣下：我认输，左眼，拿去', if: 'flag.t_r2 && !flag.t_r3 && var.a1_dice < 2', effects: ['flag lost_eye'], result: ['（待写）'], goto: 'a1_06' },
      { text: '赢满两把，把勺子和彩头一起收下', if: 'flag.t_r2 && var.a1_dice >= 2', effects: ['flag won_dice', 'gold +40'], result: ['（待写）'], goto: 'a1_06' },
      { text: '输了就是输了，把左眼凑过去', if: 'flag.t_r2 && flag.t_r3 && var.a1_dice < 2', effects: ['flag lost_eye'], result: ['（待写）'], goto: 'a1_06' }
    ]
  },

  a1_06: {
    id: 'a1_06',
    title: '小木头',
    art: 'ev_great_spirit_yanhe_plain',
    loc: '烟河上',
    date: '1750年12月22日夜',
    first: ['companion +baiwei', 'quest q_baiwei start', 'codex s1751_blue_mist'],
    text: ['（待写）'],
    choices: [
      { text: '让她把刀架着，照样赶路', result: ['（待写）'], goto: 'a1_07' },
      { text: '老实说：是，夜夜都冷，三年了', effects: ['flag baiwei_truth', 'approval baiwei +1'], result: ['（待写）'], goto: 'a1_07' },
      {
        text: '下水夺了她的刀，再把刀柄递还给她',
        check: { skill: 'athletics', dc: 12 },
        ok: { text: ['（待写）'], effects: ['approval baiwei +1'], goto: 'a1_07' },
        fail: { text: ['（待写）'], effects: ['hp -2', 'approval baiwei +1'], goto: 'a1_07' }
      },
      { text: '抓住她的脚踝，一把拖下河：你沉不沉', result: ['（待写）'], goto: 'a1_07' }
    ]
  },

  a1_07: {
    id: 'a1_07',
    title: '头七',
    art: 'ev_priest_phantom',
    loc: '烟中高庙下的镇子',
    date: '1750年12月25日夜',
    first: ['level 3', 'world wards =4', 'world tide +1', 'quest q_temples stage 2'],
    text: ['（待写）'],
    choices: [
      {
        text: '拔刀拦在寡妇门前：谁点火，我先点谁',
        result: ['（待写）'],
        combat: {
          title: '寡妇门前',
          intro: ['（待写）'],
          enemies: [{ id: 'village_militia', n: 2, name: '举火把的壮丁' }],
          beats: [{ when: 'foe 50%', end: 'win', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['flag widow_saved'], text: ['（待写）'], goto: 'a1_08' },
          lose: { effects: ['flag widow_saved', 'hp -3'], text: ['（待写）'], goto: 'a1_08' }
        }
      },
      {
        text: '夺过镇长的火把，扔进井里',
        check: { skill: 'sleight', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag widow_saved'], goto: 'a1_08' },
        fail: {
          text: ['（待写）'],
          effects: ['hp -2'],
          combat: {
            title: '寡妇门前',
            intro: ['（待写）'],
            enemies: [{ id: 'village_militia', n: 2, name: '举火把的壮丁' }],
            beats: [{ when: 'foe 50%', end: 'win', text: ['（待写）'] }],
            fleeable: false,
            win: { effects: ['flag widow_saved'], text: ['（待写）'], goto: 'a1_08' },
            lose: { effects: ['flag widow_saved', 'hp -3'], text: ['（待写）'], goto: 'a1_08' }
          }
        }
      },
      { text: '撞庙门，趁灯没灭冲进去', effects: [{ if: 'flag.hansu_saved || flag.a1_let_go', then: ['flag widow_saved'] }], result: ['（待写）'], goto: 'a1_08' },
      {
        text: '追上庙墙里冒出来的那团蓝雾',
        effects: ['rep spirits +1', { if: 'flag.hansu_saved || flag.a1_let_go', then: ['flag widow_saved'] }],
        result: ['（待写）'],
        goto: 'a1_08'
      },
      { text: '把那团蓝雾捧在手里，替它敲开窗', tag: '神', if: 'is.god', effects: ['flag widow_saved', 'rep spirits +1'], result: ['（待写）'], goto: 'a1_08' }
    ]
  },

  a1_08: {
    id: 'a1_08',
    title: '照办',
    art: 'ev_leechmen_centipede',
    loc: '烟中去鳝鱼田的河滩',
    date: '1751年1月5日',
    first: ['codex s1751_blood_lock', 'codex s1751_chatzin'],
    text: ['（待写）'],
    choices: [
      {
        text: '喊：护着他们进烟中的空庙，谁也不许死！',
        effects: ['unflag order_lost', 'unflag order_gone', 'flag order_safe'],
        result: ['（待写）'],
        combat: {
          title: '河滩上的骑兵',
          intro: ['（待写）'],
          enemies: [{ id: 'man_at_arms', n: 2, name: '龙令骑兵' }],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_09' },
          lose: { effects: ['hp -5'], text: ['（待写）'], goto: 'a1_09' }
        }
      },
      {
        text: '喊：护着他们下河，送到渡口，谁也不许死！',
        effects: ['unflag order_lost', 'unflag order_gone', 'flag order_safe'],
        result: ['（待写）'],
        combat: {
          title: '河滩上的骑兵',
          intro: ['（待写）'],
          enemies: [{ id: 'man_at_arms', n: 2, name: '龙令骑兵' }],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_09' },
          lose: { effects: ['hp -5'], text: ['（待写）'], goto: 'a1_09' }
        }
      },
      {
        text: '喊：护着他们去汊津找铁匠，谁也不许死！',
        effects: ['unflag order_lost', 'unflag order_gone', 'flag order_safe'],
        result: ['（待写）'],
        combat: {
          title: '河滩上的骑兵',
          intro: ['（待写）'],
          enemies: [{ id: 'man_at_arms', n: 2, name: '龙令骑兵' }],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_09' },
          lose: { effects: ['hp -5'], text: ['（待写）'], goto: 'a1_09' }
        }
      },
      { text: '喊：别让他们回来！', effects: ['unflag order_safe', 'unflag order_gone', 'flag order_lost'], result: ['（待写）'], goto: 'a1_09' },
      {
        text: '骂他：滚！别在这里碍事！',
        effects: ['unflag order_safe', 'unflag order_lost', 'flag order_gone'],
        result: ['（待写）'],
        combat: {
          title: '河滩上的骑兵',
          intro: ['（待写）'],
          enemies: [{ id: 'man_at_arms', n: 2, name: '龙令骑兵' }],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_09' },
          lose: { effects: ['hp -5'], text: ['（待写）'], goto: 'a1_09' }
        }
      }
    ]
  },

  a1_09: {
    id: 'a1_09',
    title: '两只手',
    art: 'ev_dark_forest',
    loc: '鳝鱼田外的破庙',
    date: '1751年1月10日夜',
    first: ['rest short'],
    text: ['（待写）'],
    choices: [
      { text: '握住左手，跟它说：我不跑，我把你弄出来', effects: ['flag cen_left_hand'], result: ['（待写）'], goto: 'a1_10' },
      { text: '叫白苇把手伸过来，让左手写给她', effects: ['flag cen_left_hand', 'flag baiwei_knows'], result: ['（待写）'], goto: 'a1_10' },
      {
        text: '把右手绑在桌腿上，刀尖对着它：你松不松',
        check: { skill: 'athletics', dc: 13 },
        ok: { text: ['（待写）'], effects: ['flag cen_left_hand'], goto: 'a1_10' },
        fail: { text: ['（待写）'], effects: ['flag cen_left_hand', 'hp -3'], goto: 'a1_10' }
      },
      { text: '装作没看见，把萝卜吃完', result: ['（待写）'], goto: 'a1_10' }
    ]
  },

  a1_10: {
    id: 'a1_10',
    title: '我不是你师父',
    art: 'ev_dark_forest',
    loc: '破庙',
    date: '1751年1月10日夜到天亮',
    text: ['（待写）'],
    choices: [
      { text: '你瘸了十几年，那天背着我一步没晃', if: 'var.a1_proofs < 3', once: true, effects: ['var a1_proofs +1'], result: ['（待写）'] },
      { text: '你砸开了缸，没有流过一滴血', if: 'var.a1_proofs < 3 && origin == \'keeper\'', once: true, effects: ['var a1_proofs +1'], result: ['（待写）'] },
      { text: '你从火里走出来，没有流过一滴血', if: 'var.a1_proofs < 3 && origin == \'hunter\'', once: true, effects: ['var a1_proofs +1'], result: ['（待写）'] },
      { text: '你手里嵌着炮弹，没有流过一滴血', if: 'var.a1_proofs < 3 && origin == \'wuhyun\'', once: true, effects: ['var a1_proofs +1'], result: ['（待写）'] },
      { text: '你喝滚茶不怕烫，那个寡妇也不怕', if: 'var.a1_proofs < 3', once: true, effects: ['var a1_proofs +1'], result: ['（待写）'] },
      { text: '你歪着头看人，赌船上那个庄家也歪着头', if: 'var.a1_proofs < 3', once: true, effects: ['var a1_proofs +1'], result: ['（待写）'] },
      { text: '你左手写的是跑', if: 'var.a1_proofs < 3 && flag.cen_left_hand', once: true, effects: ['var a1_proofs +1'], result: ['（待写）'] },
      {
        text: '这三十六封信是你写的，背一句给我听',
        tag: '出身',
        if: 'var.a1_proofs < 3 && origin == \'keeper\' && flag.p_took_letters',
        once: true,
        effects: ['var a1_proofs +1'],
        result: ['（待写）']
      },
      {
        text: '阿照的嫁衣是什么颜色',
        tag: '出身',
        if: 'var.a1_proofs < 3 && origin == \'keeper\' && !flag.p_took_letters && flag.p_wedding_dress',
        once: true,
        effects: ['var a1_proofs +1'],
        result: ['（待写）']
      },
      {
        text: '阿照走的时候带了多少钱',
        tag: '出身',
        if: 'var.a1_proofs < 3 && origin == \'hunter\' && flag.p_money_back',
        once: true,
        effects: ['var a1_proofs +1'],
        result: ['（待写）']
      },
      {
        text: '阿照的箱子为什么埋在我坟里',
        tag: '出身',
        if: 'var.a1_proofs < 3 && origin == \'hunter\' && !flag.p_money_back',
        once: true,
        effects: ['var a1_proofs +1'],
        result: ['（待写）']
      },
      {
        text: '把绣着字的布鞋放在他面前',
        tag: '出身',
        if: 'var.a1_proofs < 3 && origin == \'wuhyun\' && flag.p_shoes',
        once: true,
        effects: ['var a1_proofs +1'],
        result: ['（待写）']
      },
      { text: '你帮我夺庙救人，我替你瞒着他们', if: 'var.a1_proofs >= 3', effects: ['unflag mask_told', 'flag mask_kept'], result: ['（待写）'], goto: 'a1_11' },
      {
        text: '把所有人叫起来，当面揭他的底',
        if: 'var.a1_proofs >= 3',
        effects: ['unflag mask_kept', 'flag mask_told', 'flag baiwei_knows'],
        result: ['（待写）'],
        goto: 'a1_11'
      },
      {
        text: '一剑捅进他的大腿：替我师父捅的',
        if: 'var.a1_proofs >= 3',
        effects: ['unflag mask_kept', 'flag mask_told', 'flag baiwei_knows'],
        result: ['（待写）'],
        goto: 'a1_11'
      },
      { text: '踢开门，现在就去鳝鱼田', if: 'var.a1_proofs >= 3', effects: ['unflag mask_told', 'flag mask_kept', 'hp -2'], result: ['（待写）'], goto: 'a1_11' }
    ]
  },

  a1_11: {
    id: 'a1_11',
    title: '饭给你留着',
    art: 'ev_high_temple_in_distance',
    loc: '鳝鱼田高庙，第四座',
    date: '1751年1月11日',
    first: ['item +s1751_chisel', 'codex s1751_nine_lamps', 'quest q_main stage 2'],
    text: ['（待写）'],
    choices: [
      { text: '把胳膊整个伸进去，抓住她的手腕往外拉', if: '!flag.t_out', effects: ['flag t_out', 'hp -3'], result: ['（待写）'], goto: 'a1_11' },
      { text: '先拿被子把她裹住，再伸手', if: '!flag.t_out', effects: ['flag t_out', 'hp -3'], result: ['（待写）'], goto: 'a1_11' },
      { text: '抢过墙边的锤子砸石座：把她还给我！', if: '!flag.t_out', effects: ['flag t_out', 'hp -5'], result: ['（待写）'], goto: 'a1_11' },
      { text: '把手按在她眼皮上，叫她醒', tag: '神', if: '!flag.t_out && is.god', effects: ['flag t_out'], result: ['（待写）'], goto: 'a1_11' },
      {
        text: '葬在庙墙下，对着墙说：我把下面的人一起接出来',
        if: 'flag.t_out',
        effects: ['unflag azhao_river', 'unflag azhao_vow', 'flag azhao_wall'],
        result: ['（待写）'],
        goto: 'a1_12'
      },
      {
        text: '抱到河边，让她脸朝着水：你说过要看海',
        if: 'flag.t_out',
        effects: ['unflag azhao_wall', 'unflag azhao_vow', 'flag azhao_river'],
        result: ['（待写）'],
        goto: 'a1_12'
      },
      {
        text: '给她盖好被子：等我把庙打开，你自己走出去',
        if: 'flag.t_out',
        effects: ['unflag azhao_wall', 'unflag azhao_river', 'flag azhao_vow'],
        result: ['（待写）'],
        goto: 'a1_12'
      }
    ]
  }
};
