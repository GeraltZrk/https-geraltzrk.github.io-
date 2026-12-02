// s1447《盟主》/ rewrite_mortal.js：凡人改写线《石堤之战》（1452 年 4 月至 7 月，5 级进，8 级出）。
// 方案见 docs/design/s1447/rewrite.md 第 2 节，本文件的场景表在 2.3，结局要点在 2.4，口吻在第 7 节。
// 入口：a2_19（墙塌以前）和 a2_20（北墙刚塌，带 rw_late）。岔出去以后不回主线，一路走到 rw_end。
//
// 提纲：
// rw_01 第四条路   高首座当夜召齐各派，推主角当盟主。朱掌门的三枪。设 rw_route、rw_leader（rw_zhu_sworn）。→ 02
// rw_02 三堆火     兑现堡外的人：南岸举火，南边的大队、义贼坞的船、木场里的柴门、室利遗民。阵营专属各一条。→ 03
// rw_03 点兵       兑现堡里的人：罗怙编队，舞镝门和内奸（rw_archers、rw_feint），俘虏与血歌（rw_brovag_word），同伴各一句。店，长休。→ 04
// rw_04 断堤       夜里断石堤，主角亲自带一路（rw_dived）。高首座的口诀。石堤中段塌进江里（rw_dike_clean），大元帅被隔在堤头。→ 05
// rw_05 堤头       拂晓出堡列阵，打亲军。战斗，胜设 rw_head_won，败也照样推进到黑狼旗下。7 级。→ 06
// rw_06 黑狼       莫古翁先放倒朱掌门和陆真，然后提出公斗和赌注。主角亲手打赢，三种打法（rw_duel_blade／craft／friend，rw_scarred）。→ 07
// rw_07 刀下       他败了。阵斩（rw_moguwon_slain）或生擒（rw_moguwon_taken）。两岸的反应。→ 08
// rw_08 江心之约   巴鲁吉和基托坎过江。立约，多争几条（rw_chains_off、rw_orcs_free、rw_grain_terms）。三令拔营。设 rw_won。→ 09
// rw_09 石坪       1452 年 7 月，侠岛重开正道大会。盟约刻石，首座的印（rw_seal_taken），同伴的去向，各任务收尾。8 级。→ end
// rw_end 盟主      ending: 'mengzhu'。
//
// 自检：node tools/check-part.mjs s1447 rewrite_mortal.js

export const SCENES = {
  rw_01: { id: 'rw_01', title: '第四条路', text: ['（待写）'], first: ['flag rw_route', 'flag rw_leader'], next: 'rw_02' },
  rw_02: { id: 'rw_02', title: '三堆火', text: ['（待写）'], next: 'rw_03' },
  rw_03: { id: 'rw_03', title: '点兵', text: ['（待写）'], next: 'rw_04' },
  rw_04: { id: 'rw_04', title: '断堤', text: ['（待写）'], next: 'rw_05' },
  rw_05: { id: 'rw_05', title: '堤头', text: ['（待写）'], next: 'rw_06' },
  rw_06: { id: 'rw_06', title: '黑狼', text: ['（待写）'], next: 'rw_07' },
  rw_07: {
    id: 'rw_07', title: '刀下', text: ['（待写）'],
    choices: [
      { text: '（待写）阵斩莫古翁', effects: ['flag rw_moguwon_slain'], goto: 'rw_08' },
      { text: '（待写）生擒莫古翁', effects: ['flag rw_moguwon_taken'], goto: 'rw_08' },
    ],
  },
  rw_08: { id: 'rw_08', title: '江心之约', text: ['（待写）'], first: ['flag rw_won'], next: 'rw_09' },
  rw_09: { id: 'rw_09', title: '石坪', text: ['（待写）'], next: 'rw_end' },
  rw_end: { id: 'rw_end', title: '盟主', text: ['（待写）'], ending: 'mengzhu' },
};
