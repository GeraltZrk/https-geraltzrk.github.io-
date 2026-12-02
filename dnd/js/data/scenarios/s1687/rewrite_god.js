// s1687《八席》/ rewrite_god.js：神的改写线《主位》（3 级起，任何一幕都进得来，全线不设战斗）。
// 方案见 docs/design/s1687/rewrite.md 第 3 节：入口在 3.1，场景表在 3.2，结局要点在 3.3，口吻在第 7 节。
// 入口选项都带 if: 'is.god'。时点不另设标记，按已有标记判断：
//   早    !flag.regent_caged                        a1_13、a1_17    摄政带兵在大路上。事先阻止。
//   中    flag.regent_caged && !flag.regent_free    a2_15、a2_21、a3_01    摄政在焦塔里。事先阻止。
//   晚    flag.regent_free && !flag.regent_dead     a3_08、a3_16    摄政在银龙厅或炽心堡下的河滩。翻盘。gd_01 设 gd_late。
//   事后  flag.regent_dead                          f_08            摄政已死，跳过 gd_02。翻盘。gd_01 设 gd_late。
//
// 场景：
// gd_01  不等了      不信的人把话说完。设 gd_route。
// gd_02  摄政        他把本事使完，你把跟了他五十年的溺亡拿走。发落。设 gd_regent_done。
// gd_03  主位        八席厅。八位席主合力出手，卡米尔自己摘冠，八人俯首。约章成法。
// gd_04  一季        各邦一个季度里都到了卡斯托纳斯。设 gd_won。
// gd_05  回来以后    旁人的反应、封赏、同伴的话。骨头椅子怎么办（god_sat / god_stood）。
// gd_end 主位        ending: 'throne'。
//
// 玩家可能从作弊菜单直接跳到 gd_01 而没有升神：gd_01 加一段提示，选项不设 req，照样走得通。
// 自检：node tools/check-part.mjs s1687 rewrite_god.js

export const SCENES = {
  gd_01: { id: 'gd_01', title: '不等了', text: ['（待写）'], first: ['flag gd_route', 'flag god_revealed'], next: 'gd_02' },
  gd_02: { id: 'gd_02', title: '摄政', text: ['（待写）'], next: 'gd_03' },
  gd_03: { id: 'gd_03', title: '主位', text: ['（待写）'], next: 'gd_04' },
  gd_04: { id: 'gd_04', title: '一季', text: ['（待写）'], first: ['flag gd_won'], next: 'gd_05' },
  gd_05: { id: 'gd_05', title: '回来以后', text: ['（待写）'], next: 'gd_end' },
  gd_end: { id: 'gd_end', title: '主位', text: ['（待写）'], first: ['quest q_main done'], ending: 'throne' },
};
