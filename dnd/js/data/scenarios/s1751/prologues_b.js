// 这是骨架。带“（待写”的文字都要换成正文，检定和战斗的占位要换成真正的 check 和 combat。
// 骨架和大纲不一致的地方以大纲为准，并写进交付说明。
// 本文件：BIBLE.md §11.3 武勋兵序章 p_wuhyun_01—08。
export const SCENES = {
  p_wuhyun_01: {
    id: 'p_wuhyun_01',
    title: '最后一车货',
    chapter: '序章 · 武勋兵',
    loc: '通往剑虚寺的军道', date: '1750年12月12日',
    text: ['（待写）一句话提要：车队在结霜的军道上停下，卸货前须按军需册点清寇拉希。民夫想离开带金属粉末的车去睡，两匹马不肯靠近末箱，主角决定先顾人还是先顾账。'],
    first: ['quest q_main start', 'codex dragon_command', 'codex wuhyun', 'codex korashi'],
    choices: [
      { text: '（待写）先让民夫离车吃完热饭', effects: ['rep commons +1'], goto: 'p_wuhyun_02' },
      { text: '（待写）先列齐货号再交下一班', effects: ['rep dragon +1'], goto: 'p_wuhyun_02' },
    ],
  },

  p_wuhyun_02: {
    id: 'p_wuhyun_02',
    title: '轻了的铅封箱',
    loc: '剑虚寺外卸货棚', date: '1750年12月13日',
    text: ['（待写）一句话提要：末车一箱封条齐全却比军需册轻，车夫怕被冤枉摊开铺盖。主角要查清缺的是外壳、石块还是寇拉希，选择自己拆查还是请另一班复称。'],
    choices: [
      // 检定：investigation DC11（失败另有 hp -2，由正文作者补）
      { text: '（待写·检定成功）拆出衬板，逐块对照刻号', effects: ['flag p_wuhyun_shortfall', 'rep dragon +1'], goto: 'p_wuhyun_03' },
      { text: '（待写·检定失败）拆出衬板，逐块对照刻号', effects: ['flag p_wuhyun_shortfall'], goto: 'p_wuhyun_03' },
      { text: '（待写）请另一班复称并共同签名', effects: ['flag p_wuhyun_shortfall', 'gold -6'], goto: 'p_wuhyun_03' },
    ],
  },

  p_wuhyun_03: {
    id: 'p_wuhyun_03',
    title: '病倒的押车人',
    loc: '剑虚寺外军棚', date: '1750年12月14日',
    text: ['（待写）一句话提要：睡在货边的同袍指甲下有蓝痕，起不了身。下一班未到，主角要现在安排确定的接手者，用自己的绷带陪军医搬人，或付钱请军医整夜看护。'],
    choices: [
      // 没有绷带时改为主角 hp -2，由正文作者补
      { text: '（待写）留下自己的绷带，陪军医搬人', effects: [{ if: 'item.bandage >= 1', then: ['item -bandage'] }, 'flag p_wuhyun_comrade_saved', 'rep commons +1'], goto: 'p_wuhyun_04' },
      { text: '（待写）付清夜诊，请军医一直看护', effects: ['gold -6', 'flag p_wuhyun_comrade_saved', 'rep dragon +1'], goto: 'p_wuhyun_04' },
    ],
  },

  p_wuhyun_04: {
    id: 'p_wuhyun_04',
    title: '不肯放松的手',
    loc: '剑虚寺外军医棚', date: '1750年12月15日',
    text: ['（待写）一句话提要：同袍脱险却握不紧碗，怕被记作逃班。棚外又来两个接触过蓝雾的民夫。主角替他写清经过，或接过整夜看护，神可以直接抽走三人身体里的冷雾。'],
    choices: [
      { text: '（待写）替他把经过写给接班军士', effects: ['rep dragon +1'], goto: 'p_wuhyun_05' },
      // 另有 hp -2，由正文作者补
      { text: '（待写）接过整夜看护，让军医休息', effects: ['rep commons +1'], goto: 'p_wuhyun_05' },
      { text: '（待写·神）将三人身体里的冷雾带走', tag: '神', if: 'is.god && !flag.p_wuhyun_god_healing', once: true, effects: ['flag p_wuhyun_god_healing', 'world folk +2'], goto: 'p_wuhyun_05' },
    ],
  },

  p_wuhyun_05: {
    id: 'p_wuhyun_05',
    title: '卸货闸边的雾',
    loc: '剑虚寺外卸货棚', date: '1750年12月16日',
    text: ['（待写）一句话提要：蓝雾小灵从棚底冲出撞歪卸货板，两名民夫挂在倾斜的车沿上。主角守着车沿把人拉上来，或割断货绳把末箱丢进干沟压住闸板。两份短缺记录仍在各自保管者手里。'],
    choices: [
      // 战斗：s1751_mistling×1（§16.3），special 拉开卸货闸（athletics DC10，成功 end:win，失败自己受 1d4 钝击）
      { text: '（待写·战斗胜）守着车沿把人拉上来', goto: 'p_wuhyun_06' },
      // 败或逃：另有 hp -2，由正文作者补
      { text: '（待写·战斗败）守着车沿把人拉上来', goto: 'p_wuhyun_06' },
      // 另有 hp -2，由正文作者补
      { text: '（待写）割断货绳，把末箱丢进干沟', effects: ['rep dragon -1'], goto: 'p_wuhyun_06' },
    ],
  },

  p_wuhyun_06: {
    id: 'p_wuhyun_06',
    title: '交出来的锁链',
    loc: '剑虚寺前院', date: '1750年12月17日',
    text: ['（待写）一句话提要：剑虚寺门上两条直线相交，院墙有黑剑浮雕。希纳加·卡西拉接待主角，交出领用数和牵车的锁链，指着主庙封令说深处的供气装置归看守负责。内庙不开放，宝石仍灭。'],
    first: ['codex temple_jianxusi', 'codex genchu', 'codex azjakuma', 'codex devouring_path'],
    choices: [
      { text: '（待写）逐项记录他说已经交出的东西', effects: ['rep tianlou +1'], goto: 'p_wuhyun_07' },
      { text: '（待写）先让他派人照顾卸货伤员', effects: ['rep dragon +1'], goto: 'p_wuhyun_07' },
    ],
  },

  p_wuhyun_07: {
    id: 'p_wuhyun_07',
    title: '缺额由谁签',
    loc: '剑虚寺外军需棚', date: '1750年12月19日',
    text: ['（待写）一句话提要：希纳加的领用单和军需官的运货册加起来对不上数，有人提议把差额记作受潮损耗。主角查领用时刻，或拒签损耗并把两份记录送往天楼。主角知道寇拉希在库账外被另行调动。'],
    // 本场不推进 q_main，序章停在第 1 阶段，到 a1_01 再推进（二-19）。
    choices: [
      // 检定：insight DC11
      { text: '（待写·检定成功）对照三人的领用时刻', effects: ['rep dragon +1'], goto: 'p_wuhyun_08' },
      { text: '（待写·检定失败）对照三人的领用时刻', effects: ['rep dragon -1'], goto: 'p_wuhyun_08' },
      { text: '（待写）拒签损耗，写清两份记录各是谁给的', effects: ['rep tianlou +1'], goto: 'p_wuhyun_08' },
    ],
  },

  p_wuhyun_08: {
    id: 'p_wuhyun_08',
    title: '同袍与军令',
    loc: '剑虚寺至天楼官道', date: '1750年12月20日清晨',
    text: ['（待写）一句话提要：天楼停火联络处愿收短缺报告，车队也得按时交货。主角清早随军需车送账，或留到午后等病人安顿再骑马进城。两条路都保住同袍，都当日抵达天楼。'],
    first: ['level 2'],
    choices: [
      { text: '（待写）按时随车送账，由军医接手病人', effects: ['rep dragon +1'], goto: 'a1_01' },
      { text: '（待写）留到接班医士到齐，再骑马进城', effects: ['rep commons +1'], goto: 'a1_01' },
    ],
  },
};
