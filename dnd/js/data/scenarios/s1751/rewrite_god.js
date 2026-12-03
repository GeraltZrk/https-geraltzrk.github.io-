// 这是骨架。带“（待写”的文字都要换成正文，检定和战斗的占位要换成真正的 check 和 combat。
// 骨架和大纲不一致的地方以大纲为准，并写进交付说明。
// s1751《庙心》/ rewrite_god.js：神的改写线，大纲 BIBLE.md §13，结局见 §10.4，钩子见 §17，落定后的局势见 §4.7。
//
// 入口四个，都带 if: 'is.god' 去 gd_01，各自只设一个时期标记和一个来源标记，清同组其余标记，不动局势，不设 once：
//   a1_20 设 gd_early、gd_from_a1（第四庙未败）  a2_18 设 gd_early、gd_from_a2（第四庙已败）
//   a3_12 设 gd_mid、gd_from_a3                   f_01  设 gd_late、gd_from_f
// gd_01 是全线唯一检查 is.god 的地方（裁定 1）：出手选项带 if: 'is.god'，设 gd_arrived、tide -2。
// 不是神又没到场的，按来源退回，退回时清掉三个时期标记和四个来源标记。
// 从 gd_02 起不读 is.god，只读 gd_arrived、时期标记和 gd_won，中途褪神照样走完。gd_03 立誓后才设 gd_won。
// 局势（裁定 2、§4.7）：gd_03 设 gd_won 时 tide =0、wards =10、清九个 gem_*_out，gd_04 和议补到 8，gd_05 民生补到 7。
// 第四庙历史标记 fourth_temple_corrupted 只读不改。

const EARLY = 'flag.gd_early';
// gd_01 退回时清掉的三个时期标记和四个来源标记
const GD_CLEAR = ['unflag gd_early', 'unflag gd_mid', 'unflag gd_late', 'unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f'];
const MIDLATE = '!flag.gd_early'; // 中期和晚期共用的分支，写成 EARLY 的补集，任何状态下二者必有其一

// 九颗宝石全部亮回来（gd_03 立誓时三个时期都清，中晚期靠三灵立誓亮回来）
const ALL_GEMS_LIT = [
  'unflag gem_damaogong_out', 'unflag gem_jiantsiang_out', 'unflag gem_jianxusi_out',
  'unflag gem_shanyutian_out', 'unflag gem_lanjincun_out', 'unflag gem_yanzhong_out',
  'unflag gem_luoyip_out', 'unflag gem_zyugok_out', 'unflag gem_lamwun_out',
];

// gd_02 三种制伏希纳加的办法共用的结果（§13.3）
const GD02_WIN = [
  'flag gd_genchu_bound', 'quest q_conspiracy done', 'quest q_temples done', 'world folk +2',
  {
    if: EARLY,
    then: ['flag gd_hearts_purified', ...ALL_GEMS_LIT],
    else: ['flag heart_reseated'],
  },
];

// gd_03 三灵立誓（§13.3）。设 gd_won 时 tide =0、wards =10、清九个 gem_*_out，三个时期都这样（§4.7、裁定 2）。
const GD03_OATH = ['flag gd_won', 'world tide =0', 'world wards =10', ...ALL_GEMS_LIT, 'quest q_main stage 9'];

// gd_04 共同结果（§13.3）。白苇独立在队时狐仙公开承认她的名字。
const GD04_COMMON = [
  'flag gd_powers_submitted', 'world truce +3',
  { if: 'party.baiwei', then: ['flag baiwei_kept_self', 'flag baiwei_task_done', 'quest q_baiwei done'] },
];
// gd_04 结算以后和议不到 8 的补到 8（§4.7、裁定 2），放在每个出口效果的最后
const GD04_TRUCE_FLOOR = { if: 'world.truce < 8', then: ['world truce =8'] };

// gd_05 交令旗（§13.3）。韩肃在队时监督伤员通行。
const GD05_BANNER = [
  'flag gd_banner_received',
  { if: 'party.hansu', then: ['flag hansu_prisoners_returned', 'flag hansu_task_done', 'quest q_hansu done'] },
];

// gd_05 出口共同结果（§13.3）。沈砚、贝兰在队才代领，未入队或永久离队者不代领。
const GD05_COMMON = [
  'world folk +3', 'quest q_main done',
  { if: 'party.shenyan', then: ['flag shenyan_records_open', 'flag shenyan_task_done', 'quest q_shenyan done'] },
  { if: 'party.belan', then: ['flag belan_task_done', 'quest q_belan done'] },
];

// gd_05 结算以后民生不到 7 的补到 7（§4.7、裁定 2），放在每个出口效果的最后
const GD05_FOLK_FLOOR = { if: 'world.folk < 7', then: ['world folk =7'] };

// gd_05 中晚期清债（§13.3）。var.debt_saved 不动，保留此前省借的历史金额。
// 晚期另设：交旗当月龙令从汊津回到 1751 年停火线、最后一处接防回执到达，饥荒在止水当年停止。中期不设。
const GD05_DEBT = [
  'flag gd_debt_repaid', 'flag gd_three_harvests', 'var debt =0',
  { if: 'flag.gd_late', then: ['flag gd_dragon_line_restored', 'flag gd_famine_ended'] },
];

export const SCENES = {
  gd_01: {
    id: 'gd_01',
    title: '神到场',
    chapter: '改写线 · 止水',
    // 地点按入口时点：a1 鳝鱼田，a2 天楼地下，中期烟河堤上，晚期汊津阵前。写正文时可改成按时期分开的 loc 效果。
    // first 只记地点和日期，不动局势，不设战果（裁定 1）。
    loc: '鳝鱼田／天楼地下／烟河堤上／汊津阵前',
    text: [
      '（待写）一句话提要：神独自出手。a1 钻队试机前钻轴停在半圈，a2 从侧壁走进天楼高庙、钻队无路运心，中期叫烟河停在将要越堤的地方（血索另一头连着烟河边他看管的高庙），晚期站到两军中间让灵军止步。主角独自走到最前面，同伴停在已安全的门外、堤后或军阵边。出手的结果里韩肃在队时先确认守路的人收起兵器，再说“这条路交给我”，守住已打开的通路。不是神时只写守卫拦住，原路退回，不显示韩肃这段。',
    ],
    choices: [
      // 出手：三种都亲手见效，设 gd_arrived，灵潮减 2，去 gd_02（裁定 1）。灵潮 -2 只在这里结算一次。a1、a2 两种早期共用一句按钮。
      { text: '（待写·神）走进庙里，让他们停下', tag: '神', if: 'is.god && !flag.gd_arrived && flag.gd_early',
        effects: ['flag gd_arrived', 'world tide -2'], goto: 'gd_02' },
      { text: '（待写·神）走上堤，叫河水停住', tag: '神', if: 'is.god && !flag.gd_arrived && flag.gd_mid',
        effects: ['flag gd_arrived', 'world tide -2'], goto: 'gd_02' },
      { text: '（待写·神）独自走到两军中间，让它们止步', tag: '神', if: 'is.god && !flag.gd_arrived && flag.gd_late',
        effects: ['flag gd_arrived', 'world tide -2'], goto: 'gd_02' },
      // 已经到场过（回看这一场）：不再结算，直接往下走。不读 is.god。
      { text: '（待写）往下走，去找希纳加', if: 'flag.gd_arrived', goto: 'gd_02' },
      // 退回：不是神又没有到场（!is.god && !flag.gd_arrived），按来源拆成四个选项，同一时刻只显示一个。
      // 退回时清掉三个时期标记和四个来源标记（裁定 1），回到来的那一场，那里的普通出口照旧。
      { text: '（待写）神力已经不在了，退回天楼高庙龙像前', if: '!is.god && !flag.gd_arrived && flag.gd_from_a1', effects: GD_CLEAR, goto: 'a1_20' },
      { text: '（待写）神力已经不在了，退回天楼高庙外街', if: '!is.god && !flag.gd_arrived && flag.gd_from_a2', effects: GD_CLEAR, goto: 'a2_18' },
      { text: '（待写）神力已经不在了，退回烟河主堤', if: '!is.god && !flag.gd_arrived && flag.gd_from_a3', effects: GD_CLEAR, goto: 'a3_12' },
      { text: '（待写）神力已经不在了，退回汊津阵前', if: '!is.god && !flag.gd_arrived && flag.gd_from_f', effects: GD_CLEAR, goto: 'f_01' },
      // 交接兜底（§13.2 调试约定）：入口没设好标记时才出现，正常游戏走不到。不是神而缺来源标记，或是神而缺时期标记，
      // 都清掉同组标记回 a1_20，那里的神入口会重新设好。first 里不补设标记（裁定 1）。
      { text: '（待写）原路退回天楼高庙龙像前', if: '!flag.gd_arrived && ((!is.god && !flag.gd_from_a1 && !flag.gd_from_a2 && !flag.gd_from_a3 && !flag.gd_from_f) || (is.god && !flag.gd_early && !flag.gd_mid && !flag.gd_late))', effects: GD_CLEAR, goto: 'a1_20' },
    ],
  },

  gd_02: {
    id: 'gd_02',
    title: '反过来的血锁',
    // 地点按入口时点：a1 鳝鱼田，a2 天楼地下，中期烟河边他看管的高庙，晚期天楼空座。从这场起不读 is.god（裁定 1）。
    loc: '鳝鱼田／天楼地下／烟河边的高庙／天楼空座',
    text: [
      '（待写）一句话提要：希纳加盯住神身上的气，勒紧最后几圈血锁。主角选一种办法让血锁反捆他自己。早期洗净被腐化的庙心、九颗宝石逐颗亮起，第四庙败过的承认当年须补种。中晚期在烟河边他看管的高庙里夺回死庙心，让它在掌中重新跳动，亲手按回天楼石座。制伏之后贝兰在队时走近已经安全的座基，早期听出各条连线恢复同样的回声，中晚期贴耳听出庙心真在跳，不抢先拆锁或代为按心。',
    ],
    choices: [
      // 三项都自动胜利，无骰（§13.3）
      { text: '（待写）把他递来的锁套回他的手上', effects: GD02_WIN, goto: 'gd_03' },
      { text: '（待写）站着让血锁收紧，等它自己倒转', effects: GD02_WIN, goto: 'gd_03' },
      { text: '（待写）命他把每一条抽气的链交出来', effects: GD02_WIN, goto: 'gd_03' },
    ],
  },

  gd_03: {
    id: 'gd_03',
    title: '诸王之父低头',
    loc: '烟河水面',
    text: [
      '（待写）一句话提要：烟河现身索要跪拜，主角让它把话说完，只说“这一次，你来立誓”。烟河、都伽耶娑、卡鲁尼亚纳三灵依次答誓，不再借水伤人、不再许人取气。早期写沿岸的门重新打开，中期写第九年的灵潮止在堤外，晚期写淹过的地退出来、坟里的人没有回来。立誓的结果里白苇在队时走到主角身侧说“是它自己答应的”，沈砚在队时请去把九处守庙人叫到门前。两段只给实际在队者。',
    ],
    choices: [
      // 三项亲自交锋、无骰，第三项不攻击。三灵立誓后才设 gd_won（§13.3）。中晚期的正文交代九槽是靠三灵立誓亮回来的
      { text: '（待写）请它低头，看清面前的人', effects: GD03_OATH, goto: 'gd_04' },
      { text: '（待写）让河水停在掌边，叫它自己来答', effects: GD03_OATH, goto: 'gd_04' },
      { text: '（待写）把已经解开的锁放下，要它立誓', effects: GD03_OATH, goto: 'gd_04' },
    ],
  },

  gd_04: {
    id: 'gd_04',
    title: '当众答应',
    // 地点按时期：早期圣岛会场，中晚期灵域都城。
    loc: '圣岛会场／灵域都城',
    text: [
      '（待写）一句话提要：早期在圣岛会场，林白蘅不肯只凭会场里的话撤兵，主角带她去西门外三处农庄，只说“把兵器放下”，一百八十人当面缴械，她亲自带队回木林。回会场后诺里科和陆承礼签下边界、查庙、禁钻和撤兵，冷狐狸这才完整听见藏兵的事。中晚期在灵域都城，狐仙和四母当着军队低头，冷狐狸先要求把 1751 年扣住的人送回家。随后撤掉天楼城外围营，灵域退回 1751 年旧界，交还烟河两岸。白苇独立在队时当众承认她的名字，已回归或被交出的只写狐仙里她的声音。',
    ],
    choices: [
      // 早期：先去西门外看一百八十人放下兵器，再回会场签字。gd_shrine_freed 时林白蘅先承认运粮营押送队放下过兵器（只换文字）。
      // 西门这一步不能跳过（主控裁定）：西门放械设 gd_westgate_disarmed，签字按钮只在它为真时显示。
      { text: '（待写）带她去西门外，让她亲眼看完', if: `${EARLY} && !flag.gd_westgate_disarmed`, once: true,
        effects: ['flag gd_westgate_disarmed'] },
      { text: '（待写）请三方照已经说定的条件签字', if: `${EARLY} && flag.gd_westgate_disarmed`, effects: [...GD04_COMMON, GD04_TRUCE_FLOOR], goto: 'gd_05' },
      // 中晚期：先请狐仙和四母答话、放回扣住的人，再撤围营、交还两岸。撤围是出口，交接完成才设 gd_lingyuk_withdrawn。
      { text: '（待写）请狐仙和四母到军前答话', if: `${MIDLATE} && !flag.gd_captives_released`, once: true,
        effects: ['flag gd_captives_released'] },
      // 答话这一步不能跳过（主控裁定）：撤围按钮只在 gd_captives_released 为真时显示。
      { text: '（待写）撤掉围营，把占下的两岸交还', if: `${MIDLATE} && flag.gd_captives_released`,
        effects: ['flag gd_lingyuk_withdrawn', ...GD04_COMMON, GD04_TRUCE_FLOOR], goto: 'gd_05' },
    ],
  },

  gd_05: {
    id: 'gd_05',
    title: '令旗与三季稻',
    loc: '天楼河岸与粮船码头',
    text: [
      '（待写）一句话提要：旗官先说“命令秩序不跪神”，诺里科让他说完，亲自从他手中接旗交给主角，守路者撤掉多余的封锁，伤员和归乡的人先走。早期没有围城外债，行会交出犁、秧苗和运秧车，士兵送秧到田埂，农户当着主角下田，鳝鱼田败过的先清坏秧再补种。中晚期娜拉摆出天楼仍欠的余额，烟河两岸止水当年收三季稻，灵域撤过围营的从白天打开的河门运粮，粮交清后她当面撕掉借据。晚期交旗当月龙令从汊津回到 1751 年停火线，饥荒当年停止。在队的沈砚、贝兰交出查封清单和寇拉希钻的图纸。',
    ],
    choices: [
      // 三个时期都先接旗，接旗不是出口。接旗这一步不能跳过（主控裁定），各出口只在 gd_banner_received 为真时显示。
      { text: '（待写）接过令旗，让军队先放行伤员与归乡的人', if: '!flag.gd_banner_received', once: true,
        effects: GD05_BANNER },
      // 早期出口：按第四庙是否败过二选一，接旗以后必有其一。
      { text: '（待写）把补种要用的人和秧送进田', if: `${EARLY} && flag.gd_banner_received && flag.fourth_temple_corrupted`,
        effects: [...GD05_COMMON, GD05_FOLK_FLOOR], goto: 'gd_end' },
      { text: '（待写）让运秧的人按农时把活做完', if: `${EARLY} && flag.gd_banner_received && !flag.fourth_temple_corrupted`,
        effects: [...GD05_COMMON, GD05_FOLK_FLOOR], goto: 'gd_end' },
      // 中晚期出口：清债，接旗以后才显示
      { text: '（待写）把约定的粮交清，请她核销全部欠款', if: `${MIDLATE} && flag.gd_banner_received`,
        effects: [...GD05_DEBT, ...GD05_COMMON, GD05_FOLK_FLOOR], goto: 'gd_end' },
    ],
  },

  gd_end: {
    id: 'gd_end',
    title: '止水',
    art: 'ev_dragon_fly',
    loc: '东洲',
    text: [
      '（待写）一句话提要：第一段按 gd_won 与时期立刻分开。早期“灵乱没有发生。”，再按 fourth_temple_corrupted 写补种或第四庙从未失守。中期“灵乱在第九年停了。大水没有来。”晚期“灵乱在第十二年停了。1759年死的那四百多万人没有回来。”',
      '（待写）归来反应只读实际任务成果。中晚期读 gd_lingyuk_withdrawn 写城外已无围营、灵域退回隐泉旧界，晚期读 gd_dragon_line_restored 写龙令交旗当月回到停火线。学士坊争主角该列在高等哲学哪一处，满座学士起身让路，不靠说服检定。画烟河，后日谈到 1783 年。',
    ],
    // 解锁灵乱和大水图鉴，条目只写本局已经经历的部分，其余注明未发生或已经提前终止（§15.2、二-15）。晚期已在 a3_13 解锁过大水，重复解锁无害。
    first: ['codex rending', 'codex flood_1759'],
    ending: 'stillwater',
  },
};
