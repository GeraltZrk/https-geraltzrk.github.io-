# 改写历史：进度（2026 年 12 月 2 日暂停，等额度恢复）

总纲见 `REWRITE_HISTORY.md`。

## 已完成并上线（在线版第 14 版）
- s1022《无冕之年》：凡人结局 crowned_year《有冕之年》，神格结局 unseated《主位》
- s1424《潮信》：answer《回信的人》，crest《潮头》
- s1447《盟主》：mengzhu《盟主》，immortal《仙界》
- s1687《八席》：compact《约法元年》，throne《主位》

## 未完成
- **s1444《送神》**：方案和骨架已完成（`docs/design/s1444/rewrite.md`、`rewrite.json`，凡人结局 accord《共约》，神格结局 fourth《诸神之王》）。写作中途因额度中断：`rewrite_mortal.js` 写到 rw_07，`rewrite_god.js` 写到 gd_04b，其余场景缺失。各幕文件的 [神] 选项重写、两条线的入口、整合、通读都没有做。当前校验：== s1444: 13 error(s), 44 warning(s)  {"
- **s1820《泪尽》**：方案没有做（第一次尝试中断，没有留下文件）。

## 怎么接着做
1. 工作流脚本在 `tools/wf/rewrite-history.js`（用 Workflow 工具的 scriptPath 运行）。参数：
   - s1444：`{"id":"s1444","year":1444,"title":"送神","divine":"fourth","stage":"build","design":"<仓库>/dnd/docs/design/s1444/digest.md","groups":[["prologues_a.js","prologues_b.js"],["act1.js"],["act2.js"],["act3.js"],["act4.js"],["finale.js"]]}`
   - s1820：同上格式，`"id":"s1820","year":1820,"title":"泪尽","divine":"seat"`，先 `"stage":"plan"`，看过方案再 `"stage":"build"`。
2. 运行前改脚本：提交署名换成当时的模型；给两位路线写手加一句“文件里已有中断前写好的场景，先对照方案核对，再接着写缺的”；脚本里 `S` 指向旧容器的临时目录，资料库（wiki 导出）可能已不在，planner 只用仓库里的 BIBLE 和 `docs/research/` 也够。
3. 发布：`node tools/build-standalone.mjs <目录> --artifact`，发到原来的在线版地址。某个剧本还没改完时，从仓库副本构建，把它换回改写前的版本（`git archive 65386fd dnd/js/data/scenarios/<id>`）。
4. 验证：`node tools/validate.mjs`，`node tools/autoplay.mjs <id>`，`node tools/reach.mjs <id> <结局> --mortal --via=rw_01` 和 `--god --via=gd_01 --at=<入口场景>`，`node tools/wf/render.mjs <id> <输出目录>`（文风硬伤必须为 0）。
