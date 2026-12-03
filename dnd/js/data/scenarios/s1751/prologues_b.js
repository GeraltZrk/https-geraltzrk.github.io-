// 这是骨架。带“（待写”的文字都要换成正文，检定和战斗的占位要换成真正的 check 和 combat。
// 骨架和大纲不一致的地方以大纲为准，并写进交付说明。
// 本文件：BIBLE.md §11.3 武勋兵序章 p_wuhyun_01—08。
export const SCENES = {
  p_wuhyun_01: {
    id: 'p_wuhyun_01',
    title: '领货以前',
    chapter: '序章 · 武勋兵',
    loc: '剑虚寺外龙令辎重营', date: '1750年12月12日',
    text: ['（待写）一句话提要：军营早饭刚分完，旗官摊开提货册，主角奉命带空车去剑虚寺领寇拉希再押回军营。民夫想要垫箱子的旧毡，主角要在出发前定清何人称、何人签、何人押车。'],
    first: ['quest q_main start', 'codex dragon_command', 'codex wuhyun', 'codex korashi'],
    choices: [
      { text: '（待写）先给民夫领足垫箱旧毡', effects: ['rep commons +1'], goto: 'p_wuhyun_02' },
      { text: '（待写）先把回营的点验与签收人排定', effects: ['rep dragon +1'], goto: 'p_wuhyun_02' },
    ],
  },

  p_wuhyun_02: {
    id: 'p_wuhyun_02',
    title: '少交的黑石',
    loc: '剑虚寺提货棚', date: '1750年12月14日清晨',
    text: ['（待写）一句话提要：鬼居工人抬出的铅封箱数目相符，秤出的寇拉希却少一截，交货随员拿着希纳加签过的单据不肯另开凭条，车夫怕被算作偷货。主角拆衬板自查，或请另一班复称共同签名。'],
    choices: [
      // 检定：investigation DC11（失败另有 hp -2，由正文作者补）
      { text: '（待写·检定成功）拆出衬板，逐块对照刻号', effects: ['flag p_wuhyun_shortfall', 'rep dragon +1'], goto: 'p_wuhyun_03' },
      { text: '（待写·检定失败）拆出衬板，逐块对照刻号', effects: ['flag p_wuhyun_shortfall'], goto: 'p_wuhyun_03' },
      { text: '（待写）请另一班复称并共同签名', effects: ['flag p_wuhyun_shortfall', 'gold -6'], goto: 'p_wuhyun_03' },
    ],
  },

  p_wuhyun_03: {
    id: 'p_wuhyun_03',
    title: '病倒的领货人',
    loc: '剑虚寺外军医棚', date: '1750年12月14日午后',
    text: ['（待写）一句话提要：参与复称的同袍接触箱底蓝雾后倒下，指甲下有蓝痕。军医能暂时稳住他，夜班却缺帮手。主角留下绷带帮军医稳住伤处，或花钱调担架送他到军医床边，两样都只让病人撑到下一场。'],
    // 本场不设 p_wuhyun_comrade_saved，只在 p_wuhyun_04 神迹或 p_wuhyun_07 留下照护时设。
    choices: [
      // 没有绷带时改为主角 hp -2，由正文作者补
      { text: '（待写）把自己的绷带留下，帮军医稳住伤处', effects: [{ if: 'item.bandage >= 1', then: ['item -bandage'] }, 'rep commons +1'], goto: 'p_wuhyun_04' },
      { text: '（待写）调来担架，把病人送到军医床边', effects: ['gold -6', 'rep dragon +1'], goto: 'p_wuhyun_04' },
    ],
  },

  p_wuhyun_04: {
    id: 'p_wuhyun_04',
    title: '不肯放松的手',
    loc: '剑虚寺外军医棚', date: '1750年12月14日夜',
    text: ['（待写）一句话提要：同袍包扎后仍握不住饭碗，听见缺额就想起身解释。另两名接触蓝雾的民夫也被抬进棚里。主角替他写清受伤经过，或陪军医守完这一夜，神可以把三人体内的冷雾带走。'],
    choices: [
      { text: '（待写）替他把受伤经过写给夜班医士', effects: ['rep dragon +1'], goto: 'p_wuhyun_05' },
      // 另有 hp -2，由正文作者补
      { text: '（待写）陪军医守完这一夜', effects: ['rep commons +1'], goto: 'p_wuhyun_05' },
      { text: '（待写·神）将三人身体里的冷雾带走', tag: '神', if: 'is.god && !flag.p_wuhyun_god_healing', once: true, effects: ['flag p_wuhyun_god_healing', 'flag p_wuhyun_comrade_saved', 'world folk +2'], goto: 'p_wuhyun_05' },
    ],
  },

  p_wuhyun_05: {
    id: 'p_wuhyun_05',
    title: '吊货架下的雾',
    loc: '剑虚寺提货棚', date: '1750年12月15日清晨',
    text: ['（待写）一句话提要：领得的箱子正往回营的车上装，蓝雾小灵从箱座底冲出撞偏滑轮，两名民夫伏在车沿上不敢动。主角守住车沿让民夫退出，或割开吊索把末箱放到空地隔开小灵。短缺的两份签名已经收好。'],
    choices: [
      // 战斗：s1751_mistling×1（§16.3），special 落下吊货隔帘（athletics DC10，成功 end:win，失败自身受 1d4 钝击）
      { text: '（待写·战斗胜）守住车沿，给民夫退到棚外', goto: 'p_wuhyun_06' },
      // 败或逃：伤员增多，另有 hp -2，由正文作者补
      { text: '（待写·战斗败）守住车沿，给民夫退到棚外', goto: 'p_wuhyun_06' },
      // 另有 hp -2，由正文作者补。不追加新的短缺。
      { text: '（待写）割开吊索，把末箱放到空地隔开它', effects: ['rep dragon -1'], goto: 'p_wuhyun_06' },
    ],
  },

  p_wuhyun_06: {
    id: 'p_wuhyun_06',
    title: '打进链节的黑石',
    loc: '剑虚寺内院锻棚', date: '1750年12月15日上午',
    text: ['（待写）一句话提要：希纳加从坚墙赶来，说数目没有错，请主角到内院对照单据。主角在锻棚亲眼看见工人把黑石敲进发红的链节，待用料的箱号与缺额那一批相连。希纳加称这是看庙护具。内院以下不开放，宝石仍灭。'],
    first: ['codex temple_jianxusi', 'codex genchu', 'codex azjakuma', 'codex devouring_path'],
    choices: [
      { text: '（待写）记下黑石箱号与打成的链节', effects: ['rep tianlou +1'], goto: 'p_wuhyun_07' },
      { text: '（待写）请他当着军士重说护具的领用去向', effects: ['rep dragon +1'], goto: 'p_wuhyun_07' },
    ],
  },

  p_wuhyun_07: {
    id: 'p_wuhyun_07',
    title: '上官不下的令',
    loc: '剑虚寺外监运军棚', date: '1750年12月15日午后',
    text: ['（待写）一句话提要：监运旗官收下两份记录，却拒绝下令扣人或搜庙。军医来问主角是否留下帮他把伤员交到真正接班的人手上。主角按点把货押回营领按时奖，或等医士接稳伤员再押货、错过当班结算。'],
    // 本场不推进 q_main，序章停在第 1 阶段，到 a1_01 再推进（二-19）。
    choices: [
      // 检定：insight DC11，可不选，选后留本场，不改变后续决定
      { text: '（待写·检定成功）对照三人的领用时刻', once: true, effects: ['rep dragon +1'] },
      { text: '（待写·检定失败）对照三人的领用时刻', once: true, effects: ['rep dragon -1'] },
      { text: '（待写）按点把现有的货押回营，伤员交下一班', effects: ['gold +10', 'rep dragon +1'], goto: 'p_wuhyun_08' },
      { text: '（待写）等医士接稳伤员，再把货押回营', effects: ['rep commons +1', 'flag p_wuhyun_stayed_for_wounded', 'flag p_wuhyun_comrade_saved'], goto: 'p_wuhyun_08' },
    ],
  },

  p_wuhyun_08: {
    id: 'p_wuhyun_08',
    title: '随使团去天楼',
    loc: '剑虚寺外军营至天楼', date: '1750年12月16日启程，19日抵达',
    text: ['（待写）一句话提要：货已押回军营，旗官安排主角随停火使团去天楼说明两份数字为何不合，希纳加作为看庙随员同队，身边始终有人。主角带着按时交割证明或伤员的信上路，十九日进城，住使团客舍。'],
    first: ['level 2'],
    choices: [
      { text: '（待写）把短缺记录先送停火联络处', effects: ['rep tianlou +1'], goto: 'a1_01' },
      { text: '（待写）先把交割与伤员的信交给留城老兵', effects: ['rep dragon +1'], goto: 'a1_01' },
    ],
  },
};
