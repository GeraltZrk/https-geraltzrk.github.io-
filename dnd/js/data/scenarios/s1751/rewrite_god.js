// 这是骨架。带“（待写”的文字都要换成正文，检定和战斗的占位要换成真正的 check 和 combat。
// 骨架和大纲不一致的地方以大纲为准，并写进交付说明。
// s1751《庙心》/ rewrite_god.js：神的改写线，大纲 BIBLE.md §13（1830–1907），结局见 §10.4，钩子见 §17。
//
// 入口四个，都带 if: 'is.god' 去 gd_01，各自只留一个时期标记和一个来源标记：
//   a1_20 设 gd_early、gd_from_a1（第四庙未败）  a2_18 设 gd_early、gd_from_a2（第四庙已败）
//   a3_12 设 gd_mid、gd_from_a3                   f_01  设 gd_late、gd_from_f
// gd_01 是全线唯一检查 is.god 的地方（主控裁定）。gd_02 以后只读 gd_won 和时期标记，中途褪神照样走完。
// 到场神迹 tide-2 只在 gd_01 结算，入口场景不扣。gd_03 立誓后才设 gd_won。
// 本线不动 wards（§4.3、§17.1），第四庙历史标记 fourth_temple_corrupted 只读不改。

const EARLY = 'flag.gd_early';
const MIDLATE = '!flag.gd_early'; // 中期和晚期共用的分支，写成 EARLY 的补集，任何状态下二者必有其一

// gd_02 三种制伏玄仲的办法共用的结果（§13.3 1874）
const GD02_WIN = [
  'flag gd_genchu_bound', 'quest q_conspiracy done', 'quest q_temples done', 'world folk +2',
  {
    if: EARLY,
    then: [
      'flag gd_hearts_purified',
      'unflag gem_damaogong_out', 'unflag gem_jiantsiang_out', 'unflag gem_jianxusi_out',
      'unflag gem_shanyutian_out', 'unflag gem_lanjincun_out', 'unflag gem_yanzhong_out',
      'unflag gem_luoyip_out', 'unflag gem_zyugok_out', 'unflag gem_lamwun_out',
    ],
    else: ['flag heart_reseated'],
  },
];

// gd_03 三灵立誓（§13.3 1882）
const GD03_OATH = ['flag gd_won', 'world tide -3', 'quest q_main stage 9'];

// gd_04 共同结果（§13.3 1890）。白苇独立在队时狐仙公开承认她的名字。
const GD04_COMMON = [
  'flag gd_powers_submitted', 'world truce +3',
  { if: 'party.baiwei', then: ['flag baiwei_kept_self', 'flag baiwei_task_done', 'quest q_baiwei done'] },
];

// gd_05 交令旗（§13.3 1894）。韩肃在队时监督伤员通行。
const GD05_BANNER = [
  'flag gd_banner_received',
  { if: 'party.hansu', then: ['flag hansu_prisoners_returned', 'flag hansu_task_done', 'quest q_hansu done'] },
];

// gd_05 出口共同结果（§13.3 1898）。沈砚、贝兰在队才代领，未入队或永久离队者不代领。
const GD05_COMMON = [
  'world folk +3', 'quest q_main done',
  { if: 'party.shenyan', then: ['flag shenyan_records_open', 'flag shenyan_task_done', 'quest q_shenyan done'] },
  { if: 'party.belan', then: ['flag belan_task_done', 'quest q_belan done'] },
];

// gd_05 中晚期清债（§13.3 1898）。var.debt_saved 不动，保留此前省借的历史金额。
const GD05_DEBT = [
  'flag gd_debt_repaid', 'flag gd_three_harvests', 'var debt =0',
  { if: 'flag.gd_late', then: ['flag gd_famine_ended'] },
];

export const SCENES = {
  gd_01: {
    id: 'gd_01',
    title: '神到场',
    // 地点按入口时点：a1 鳝鱼田，a2 天楼地下，中期烟河堤上，晚期汊津阵前。写正文时可改成按时期分开的 loc 效果。
    loc: '鳝鱼田／天楼地下／烟河堤上／汊津阵前',
    text: [
      '（待写）一句话提要：神独自出手。a1 钻队试机前钻轴停在半圈，a2 从侧壁走进天楼高庙、钻队无路运心，中期叫烟河停在将要越堤的地方，晚期站到两军中间让灵军止步。不是神时只写守卫拦住，原路退回。',
    ],
    first: [
      // 只是给检查工具用的：工具直接从 gd_01 随机试玩，这时时期标记和来源标记都没有。正常游戏里四个入口都会先设好。
      { if: '!flag.gd_early && !flag.gd_mid && !flag.gd_late', then: ['flag gd_early', 'flag gd_from_a1'] },
    ],
    choices: [
      // 出手：三种都亲手见效，设 gd_arrived，灵潮减 2，去 gd_02（§13.3 1866）。a1、a2 两种早期共用一句按钮。
      { text: '（待写·神）走进庙里，让他们停下', tag: '神', if: 'is.god && !flag.gd_arrived && flag.gd_early',
        effects: ['flag gd_arrived', 'world tide -2'], goto: 'gd_02' },
      { text: '（待写·神）走上堤，叫河水停住', tag: '神', if: 'is.god && !flag.gd_arrived && flag.gd_mid',
        effects: ['flag gd_arrived', 'world tide -2'], goto: 'gd_02' },
      { text: '（待写·神）独自走到两军中间，让它们止步', tag: '神', if: 'is.god && !flag.gd_arrived && flag.gd_late',
        effects: ['flag gd_arrived', 'world tide -2'], goto: 'gd_02' },
      // 已经到场过（回看这一场）：不再结算，直接往下走。不读 is.god。
      { text: '（待写）往下走，去找玄仲', if: 'flag.gd_arrived', goto: 'gd_02' },
      // 兜底：不是神又没有到场，按来源原路退回，不执行神迹（§13.1 1843–1848、§13.2 1854）
      { text: '（待写）神力已经不在了，退回鳝鱼田外哨', if: '!is.god && !flag.gd_arrived && flag.gd_from_a1', goto: 'a1_20' },
      { text: '（待写）神力已经不在了，退回天楼高庙外', if: '!is.god && !flag.gd_arrived && flag.gd_from_a2', goto: 'a2_18' },
      { text: '（待写）神力已经不在了，退回烟河堤下', if: '!is.god && !flag.gd_arrived && flag.gd_from_a3', goto: 'a3_12' },
      { text: '（待写）神力已经不在了，退回汊津营中', if: '!is.god && !flag.gd_arrived && flag.gd_from_f', goto: 'f_01' },
      // 来源标记缺失时大纲规定回 a1_20 并报交接校验错误（§13.2 1854）
      { text: '（待写）神力已经不在了，原路退回', if: '!is.god && !flag.gd_arrived && !flag.gd_from_a1 && !flag.gd_from_a2 && !flag.gd_from_a3 && !flag.gd_from_f', goto: 'a1_20' },
    ],
  },

  gd_02: {
    id: 'gd_02',
    title: '反过来的血锁',
    // 地点按入口时点：a1 鳝鱼田，a2 天楼地下，中期河边高庙，晚期天楼空座。
    loc: '鳝鱼田／天楼地下／河边高庙／天楼空座',
    text: [
      '（待写）一句话提要：玄仲盯住神身上的气，勒紧最后几圈血锁。主角选一种办法让血锁反捆他自己。早期洗净被腐化的庙心、九颗宝石逐颗亮起，第四庙败过的承认当年须补种。中晚期夺回死庙心，让它在掌中重新跳动，亲手按回天楼石座。',
    ],
    choices: [
      // 三项都自动胜利，无骰（§13.3 1872）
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
      '（待写）一句话提要：烟河现身索要跪拜，主角让它把话说完，只说“这一次，你来立誓”。烟河、都伽耶娑、卡鲁尼亚纳三灵依次答誓，不再借水伤人、不再许人取气。早期写沿岸的门重新打开，中期写第九年的灵潮止在堤外，晚期写淹过的地退出来、坟里的人没有回来。',
    ],
    choices: [
      // 三项亲自交锋、无骰，第三项不攻击。三灵立誓后才设 gd_won（§13.3 1878、1882）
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
      '（待写）一句话提要：早期在圣岛会场，伏兵自己放下兵器，诺里科和陆承礼签下边界、查庙、禁钻和撤兵。中晚期在灵域都城，狐仙和四母当着军队低头，冷狐狸的声音第一次盖过其他声音，1751 年扣住的人放回家。白苇独立在队时狐仙公开承认她的名字，已回归或被交出的只写狐仙里她的声音。',
    ],
    choices: [
      { text: '（待写）请三方照已经说定的条件签字', if: EARLY, effects: GD04_COMMON, goto: 'gd_05' },
      { text: '（待写）请狐仙和四母到军前答话', if: MIDLATE, effects: [...GD04_COMMON, 'flag gd_captives_released'], goto: 'gd_05' },
    ],
  },

  gd_05: {
    id: 'gd_05',
    title: '令旗与三季稻',
    loc: '天楼河岸与粮船码头',
    text: [
      '（待写）一句话提要：诺里科亲手把元帅令旗交到主角手中，守路者撤去封锁，伤员和归乡的人先走。早期只确认河岸正常播种，鳝鱼田败过的安排补种。中晚期娜拉摆出天楼仍欠的余额，烟河两岸当年收三季稻，粮交清后她当面撕掉借据，晚期直说饥荒当年停止。在队的沈砚、贝兰交出查封清单和图纸。',
    ],
    choices: [
      // 早期：接旗就是出口
      { text: '（待写）接过令旗，让军队先放行伤员与归乡的人', if: EARLY,
        effects: [...GD05_BANNER, ...GD05_COMMON], goto: 'gd_end' },
      // 中晚期：先接旗，再清债
      { text: '（待写）接过令旗，让军队先放行伤员与归乡的人', if: `${MIDLATE} && !flag.gd_banner_received`, once: true,
        effects: GD05_BANNER },
      // 没先点接旗也要把令旗落实，出口在任何状态下都能点
      { text: '（待写）把约定的粮交清，请她核销全部欠款', if: MIDLATE,
        effects: [{ if: '!flag.gd_banner_received', then: GD05_BANNER }, ...GD05_DEBT, ...GD05_COMMON], goto: 'gd_end' },
    ],
  },

  gd_end: {
    id: 'gd_end',
    title: '止水',
    art: 'ev_dragon_fly',
    loc: '东洲',
    text: [
      '（待写）一句话提要：第一段按 gd_won 与时期立刻分开。早期“灵乱没有发生。”，再按 fourth_temple_corrupted 写补种或第四庙从未失守。中期“灵乱在第九年停了。大水没有来。”晚期“灵乱在第十二年停了。1759年死的那四百多万人没有回来。”归来反应只读实际任务成果，画烟河，后日谈到 1783 年。',
    ],
    ending: 'stillwater',
  },
};
