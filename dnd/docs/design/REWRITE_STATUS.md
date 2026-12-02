# 改写历史：进度

2026 年 12 月 2 日全部完成。总纲见 `REWRITE_HISTORY.md`，各剧本的方案见 `<剧本 id>/rewrite.md`。

## 六个剧本的改写结局

| 剧本 | 凡人改写结局 | 神格结局 | 凡人线入口 |
|---|---|---|---|
| s1022《无冕之年》 | crowned_year《有冕之年》 | unseated《主位》 | a2_19 |
| s1424《潮信》 | answer《回信的人》 | crest《潮头》 | a2_04、a2_11 |
| s1444《送神》 | accord《共约》 | fourth《诸神之王》 | f_03、f_06 |
| s1447《盟主》 | mengzhu《盟主》 | immortal《仙界》 | a2_19、a2_20 |
| s1687《八席》 | compact《约法元年》 | throne《主位》 | a2_21、a3_01 |
| s1820《泪尽》 | threelines《三行约》 | seat《座上有人》 | a4_05、f_09 |

每个剧本新增 `rewrite_mortal.js`（场景 `rw_*`）和 `rewrite_god.js`（场景 `gd_*`），各幕都有通向 `gd_01` 的 [神] 选项，原有的 [神] 选项和神格段落全部按总纲第 5 节重写。`meta.js` 的 `chapters` 里各加了两条，可以从作弊菜单直接跳到两条改写线的开头。

## 怎么验证

- `node tools/validate.mjs`：六个剧本 0 错误。
- `node tools/autoplay.mjs --runs=40`：0 问题。
- `node tools/reach.mjs <id> <凡人结局> --mortal --via=rw_01` 和 `node tools/reach.mjs <id> <神格结局> --god --via=gd_01 --at=<入口场景>`：都应输出 REACHED。`--mortal` 走神格结局应输出 NOT REACHED。
- `node tools/wf/render.mjs <id> <输出目录>`：文风硬伤（hard hits）为 0，同时生成各部分的阅读稿。
- `node tools/wf/e2e_rewrite.cjs <单文件版 index.html> <章节标题里的字> [god]`：在浏览器里从作弊菜单跳到《潮信》的改写线并点到结局。

## 以后再加剧本

`tools/wf/rewrite-history.js` 是这次用的工作流脚本（方案、两位路线写手、每个场景文件一位编辑、整合、通读、修订）。新剧本应当从一开始就按总纲设计两条改写线，不必事后补。
