// s1447《盟主》/ rewrite_god.js：神的改写线《一个人下山》（3 级起，任何一幕都进得来）。
// 方案见 docs/design/s1447/rewrite.md 第 3 节，本文件的场景表在 3.2，结局要点在 3.3，口吻在第 7 节。
// 入口选项都带 if: 'is.god'，各设一个时点标记：
//   gd_early  a1_18，1448 年 4 月 16 日，鳝鱼田战前。事先阻止：鳝鱼田没有败，江流堡没有被围。
//   gd_siege  a2_19、a2_20，1452 年 4 月至 5 月，江流堡城下。围城当场解掉，北边收复。
//   gd_late   a2_21、a3_01、a3_15、f_05、f_08，江流堡破了以后。地点在侠岛静思堂，翻盘收复。用 visited.a3_01、visited.f_01 再分先后。
//
// 提纲：
// gd_01 一个人去   独自走向对面的大营。哨兵照条令办事，先是不信。顺手做一件事（gd_chains_broken）。设 gd_route。→ 02
// gd_02 三令       三支令军对一个人列阵。血歌先上，布罗瓦格输得很高兴。猪令元帅基托坎不服，当众被破（可设战斗，noAwe）。→ 03
// gd_03 黑狼       大元帅莫古翁把话说完。三招。他当着全军认输。→ 04
// gd_04 立誓       余众的处置：三令立誓不再越界，条令里添一条“绕行”。再要什么（gd_bloodsong_free、gd_sir_free），大元帅怎么发落（gd_moguwon_axe／gd_moguwon_home）。设 gd_won。→ 05
// gd_05 回来       各派、高首座、边方使者的反应，盟主和首座，同伴各一句。→ end
// gd_end 仙界      ending: 'immortal'。
//
// 玩家可能从作弊菜单直接跳到 gd_01 而没有升神：gd_01 的选项都写 req: 'is.god'，另给一段 if: '!is.god' 的提示。
// 自检：node tools/check-part.mjs s1447 rewrite_god.js

export const SCENES = {
  gd_01: { id: 'gd_01', title: '一个人去', text: ['（待写）'], first: ['flag gd_route'], next: 'gd_02' },
  gd_02: { id: 'gd_02', title: '三令', text: ['（待写）'], next: 'gd_03' },
  gd_03: { id: 'gd_03', title: '黑狼', text: ['（待写）'], next: 'gd_04' },
  gd_04: { id: 'gd_04', title: '立誓', text: ['（待写）'], first: ['flag gd_won'], next: 'gd_05' },
  gd_05: { id: 'gd_05', title: '回来', text: ['（待写）'], next: 'gd_end' },
  gd_end: { id: 'gd_end', title: '仙界', text: ['（待写）'], ending: 'immortal' },
};
