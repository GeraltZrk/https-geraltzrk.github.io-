// s1444《送神》/ rewrite_god.js：神的改写线《诸神之王》（任何一幕都进得来，入口见 docs/design/s1444/rewrite.md 3.1）。
// 场景表在 3.2，结局要点和卡片在 3.3。早到（没有 gd_late）是事先阻止，晚到（gd_late）是翻盘收复。
// 骨架：每个场景只有占位正文，由本线的写手照方案写。gd_01 的 first 要设 flag gd_line。
export const SCENES = {
  gd_01: { id: 'gd_01', title: '不等了', text: ['（待写）'], next: 'gd_02' },
  gd_02: { id: 'gd_02', title: '熊心', text: ['（待写）'], next: 'gd_03' },
  gd_03: { id: 'gd_03', title: '一季', text: ['（待写）'], next: 'gd_04' },
  gd_04: { id: 'gd_04', title: '过海', text: ['（待写）'], next: 'gd_05' },
  gd_05: { id: 'gd_05', title: '第四十一句', text: ['（待写）'], next: 'gd_end' },
  gd_end: { id: 'gd_end', title: '诸神之王', text: ['（待写）'], ending: 'fourth' },
};
