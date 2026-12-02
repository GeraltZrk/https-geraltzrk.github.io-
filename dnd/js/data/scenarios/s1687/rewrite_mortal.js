// s1687《八席》/ rewrite_mortal.js：凡人改写线《约法元年》（5 级进入，rw_01 升 6 级）。
// 方案见 docs/design/s1687/rewrite.md 第 2 节：入口和门槛在 2.1，场景表在 2.3，结局要点在 2.4，口吻在第 7 节，数字和人名在第 9 节。
// 入口：a2_21（早，1688年奈拉月15日）和 a3_01（晚，1689年埃斯玛月9日，设 rw_late）。两个入口以后场景相同，只有日期和季节按 flag.rw_late 写。
//
// 场景：
// rw_01  第四遍      地图室。卡米尔讲完三遍道理，不抓你，给你一季。设 rw_route。
// rw_02  塔里的话    焦塔。摄政答应等到判词念完。设 rw_regent_word。
// rw_03  努尔塞德    旧议会厅重开，各邦带人来，七条约法通过。设 rw_assembly。
// rw_04  纸坊原      王军一万四千到了。写足卡米尔凭什么强。三件准备。
// rw_05  火边        开战前夜，卡米尔一个人过河开价。
// rw_06  两军之间    唯一的一场战斗：守住接缝。输赢都往前走。
// rw_07  卸杖        主角亲手做成：武、技、同伴三类办法都成，各设 rw_deed_*。
// rw_07b 卸杖（续）  共用的结果：连心契断了，卡米尔溺亡发作，你托住他，他把手杖放在约法上。设 rw_won。
// rw_08  银龙厅      卡米尔当众摘冠认输，八席署名，你照阵营登位。设 rw_crowned。
// rw_09  第九把椅子  弑君案，摄政的发落，回绝选帝侯的信，同伴的封赏。
// rw_end 约法元年    ending: 'compact'。
//
// 这条线上的检定和战斗只决定代价和细节，失败照样往前走。自检：node tools/check-part.mjs s1687 rewrite_mortal.js

export const SCENES = {
  rw_01: { id: 'rw_01', title: '第四遍', text: ['（待写）'], first: ['flag rw_route'], next: 'rw_02' },
  rw_02: { id: 'rw_02', title: '塔里的话', text: ['（待写）'], next: 'rw_03' },
  rw_03: { id: 'rw_03', title: '努尔塞德', text: ['（待写）'], next: 'rw_04' },
  rw_04: { id: 'rw_04', title: '纸坊原', text: ['（待写）'], next: 'rw_05' },
  rw_05: { id: 'rw_05', title: '火边', text: ['（待写）'], next: 'rw_06' },
  rw_06: { id: 'rw_06', title: '两军之间', text: ['（待写）'], next: 'rw_07' },
  rw_07: { id: 'rw_07', title: '卸杖', text: ['（待写）'], next: 'rw_07b' },
  rw_07b: { id: 'rw_07b', title: '卸杖', text: ['（待写）'], first: ['flag rw_won'], next: 'rw_08' },
  rw_08: { id: 'rw_08', title: '银龙厅', text: ['（待写）'], next: 'rw_09' },
  rw_09: { id: 'rw_09', title: '第九把椅子', text: ['（待写）'], next: 'rw_end' },
  rw_end: { id: 'rw_end', title: '约法元年', text: ['（待写）'], first: ['quest q_main done'], ending: 'compact' },
};
