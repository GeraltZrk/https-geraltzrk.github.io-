// s1424《潮信》/ rewrite_mortal.js：凡人改写线《回信的人》（rw_01 … rw_end）。
// 方案见 docs/design/s1424/rewrite.md 第 2 节。下面是骨架，正文待写。
// 自检：node tools/check-part.mjs s1424 rewrite_mortal.js
//
// rw_01  不等钟响：在指挥所说服卡莱昂把城押上，定赌注。→ 02
// rw_02  点名：在北墙缺口把战书送进营里（伊科姆带话／自己喊／见证官的写法；钟响入口先打一场）。→ 03
// rw_03  墙下的一夜（枢纽）：前两幕攒下的人和东西到齐，选谁站在圈边，商店，休整。→ 04
// rw_04  杜坎之子：两军列阵，杜坎森出营，一拳打飞瓦洛克，立约。→ 05
// rw_05  夺斗：一个人进圈（05a → 05b → 05c）／带同伴进圈（战斗，败 → 05x）／照圈边人的办法／[神]。→ 06
// rw_06  输的人走，或者死：杜坎森的处置，当众说出你要的东西。→ 07
// rw_07  散伙：氏族当场分裂，布罗格带死硬的人冲缺口（战斗，只定代价），箭垛砸链。→ 08
// rw_08  山门：跟到玛瑙之门，矮人回山堡，立碑通商还是关门。→ 09
// rw_09  回信：回城，各方的反应和封赏，同伴的去向。→ rw_end
// rw_end 结局 answer《回信的人》。
export const SCENES = {
  // rw_01 的 first：进线标记；钟响以后才来的补上 rw_bells（入口选项也会设，这里保底）；a2_11 可能已经把国王关进了焦塔，改回来。
  rw_01: {
    id: 'rw_01', title: '不等钟响', text: ['（待写）'],
    first: [
      'flag rw_line', 'level 6',
      { if: 'visited.a2_11', then: ['flag rw_bells'] },
      { if: 'flag.king_fell_tower', then: ['unflag king_fell_tower', 'flag king_alive'] },
    ],
    next: 'rw_02',
  },
  rw_02: { id: 'rw_02', title: '点名', text: ['（待写）'], next: 'rw_03' },
  rw_03: { id: 'rw_03', title: '墙下的一夜', text: ['（待写）'], next: 'rw_04' },
  rw_04: { id: 'rw_04', title: '杜坎之子', text: ['（待写）'], next: 'rw_05' },
  rw_05: {
    id: 'rw_05', title: '夺斗', text: ['（待写）'],
    choices: [
      { text: '（待写）一个人进圈', goto: 'rw_05a' },
      { text: '（待写）带同伴进圈，战败时', goto: 'rw_05x' },
    ],
  },
  rw_05a: { id: 'rw_05a', title: '第一合', text: ['（待写）'], next: 'rw_05b' },
  rw_05b: { id: 'rw_05b', title: '第二合', text: ['（待写）'], next: 'rw_05c' },
  rw_05c: { id: 'rw_05c', title: '第三合', text: ['（待写）'], next: 'rw_06' },
  rw_05x: { id: 'rw_05x', title: '倒下以后', text: ['（待写）'], next: 'rw_06' },
  rw_06: { id: 'rw_06', title: '输的人走，或者死', text: ['（待写）'], next: 'rw_07' },
  rw_07: { id: 'rw_07', title: '散伙', text: ['（待写）'], next: 'rw_08' },
  rw_08: { id: 'rw_08', title: '山门', text: ['（待写）'], next: 'rw_09' },
  rw_09: { id: 'rw_09', title: '回信', text: ['（待写）'], next: 'rw_end' },
  rw_end: { id: 'rw_end', title: '回信的人', text: ['（待写）'], first: ['quest q_main done'], ending: 'answer' },
};
