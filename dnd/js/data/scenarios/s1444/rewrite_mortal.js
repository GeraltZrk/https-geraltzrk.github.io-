// s1444《送神》/ rewrite_mortal.js：凡人改写线《共约》（10 级，从终章 f_03 或 f_06 进来）。
// 方案见 docs/design/s1444/rewrite.md 第 2 节：场景表在 2.3，结局要点和卡片在 2.4，口吻在第 7 节，必须一致的事实在第 9 节。
// 骨架：每个场景只有占位正文，由本线的写手照方案写。rw_01 的 first 要设 flag rw_line。
export const SCENES = {
  rw_01: { id: 'rw_01', title: '不守门', text: ['（待写）'], next: 'rw_02' },
  rw_02: { id: 'rw_02', title: '来人', text: ['（待写）'], next: 'rw_03' },
  rw_03: { id: 'rw_03', title: '十四堆火', text: ['（待写）'], next: 'rw_04' },
  rw_04: { id: 'rw_04', title: '夺斗', text: ['（待写）'], next: 'rw_05' },
  rw_05: { id: 'rw_05', title: '当夜', text: ['（待写）'], next: 'rw_05b' },
  rw_05b: { id: 'rw_05b', title: '罐子', text: ['（待写）'], next: 'rw_06' },
  rw_06: { id: 'rw_06', title: '誓石', text: ['（待写）'], next: 'rw_07' },
  rw_07: { id: 'rw_07', title: '第四十一句', text: ['（待写）'], next: 'rw_08' },
  rw_08: { id: 'rw_08', title: '十一日', text: ['（待写）'], next: 'rw_09' },
  rw_09: { id: 'rw_09', title: '事毕', text: ['（待写）'], next: 'rw_end' },
  rw_end: { id: 'rw_end', title: '共约', text: ['（待写）'], ending: 'accord' },
};
