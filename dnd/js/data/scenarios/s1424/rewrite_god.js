// s1424《潮信》/ rewrite_god.js：神的改写线《潮头》（gd_01 … gd_end）。
// 方案见 docs/design/s1424/rewrite.md 第 3 节。下面是骨架，正文待写。
// 自检：node tools/check-part.mjs s1424 rewrite_god.js
//
// 入口设的标记：gd_folly（第一幕愚猎谷，王军未败）、gd_siege（第二幕钟响以前，城未破）、gd_late（其余：城已破）。
// gd_01  一个人出去：出发，把话说完的人各说各的。→ 02
// gd_02  让开一条路：穿过古鲁克的军阵。求死的战士没有死成，围城九年的手艺一样也没用上。→ 03
// gd_03  杜坎之子：杜坎森亲自来。他打，你接。照夺斗的规矩，他的军队归你。跪下还是死。→ 04
// gd_04  山门：把几万兽人领回玛瑙之门。封路、立誓，或者把他们留下干活。→ 05
// gd_05  回城：王冠、神殿、龙炉、同伴的话。→ gd_end
// gd_end 结局 crest《潮头》。
export const SCENES = {
  // gd_01 的 first：进线标记；入口选项没有设时机标记时（比如跳转、存档改动），按去过的场景补一个，三个里只留一个。
  gd_01: {
    id: 'gd_01', title: '一个人出去', text: ['（待写）'],
    first: [
      'flag gd_line', 'flag god_revealed',
      { if: '!flag.gd_folly && !flag.gd_siege && !flag.gd_late',
        then: [{ if: 'visited.a2_11', then: ['flag gd_late'], else: [{ if: 'visited.a1_18 && !visited.a1_19', then: ['flag gd_folly'], else: ['flag gd_siege'] }] }] },
    ],
    next: 'gd_02',
  },
  gd_02: { id: 'gd_02', title: '让开一条路', text: ['（待写）'], next: 'gd_03' },
  gd_03: { id: 'gd_03', title: '杜坎之子', text: ['（待写）'], next: 'gd_04' },
  gd_04: { id: 'gd_04', title: '山门', text: ['（待写）'], next: 'gd_05' },
  gd_05: { id: 'gd_05', title: '回城', text: ['（待写）'], next: 'gd_end' },
  gd_end: { id: 'gd_end', title: '潮头', text: ['（待写）'], first: ['quest q_main done'], ending: 'crest' },
};
