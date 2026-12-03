# s1127《余日》交付说明

【交付说明】
任务卡：R、B、W、F（本次明确授权完整剧本制作）
剧本和文件：s1127 / js/data/scenarios/s1127全部15份专属文件，docs/design/s1127/design.md、REVIEW.md及本说明。资料共用docs/research/18_jaher_and_succession.md，由资料作者统一维护。
完成情况：114场，叙述约24,938汉字，242选择，75检定，13战，6结局，3出身、3阵营、6预设、4同伴、8任务、32图鉴。BIBLE固定18节，共62,749汉字。图鉴每条两段，162—193汉字。99个剧情标记完整登记并实际读取。
检查结果：validate 0 errors，3 warnings；8个check-part均errors 0、walk problems 0。360次自动走访覆盖114/114，六结局均到达，0问题。九出身阵营凡人、四神入口、四正史与末次凡人入口的18组reach全部成功。独立审计32条定向报告全部通过，详见REVIEW.md。
和大纲不一致的地方：没有。自审和独立审计修复均同步BIBLE、plan、meta与实际场景，未改变固定id、三准备条件或六结局结构。
需要主控改的文件：公共剧本注册与离线运行包整合。此专属包不修改公共引擎、UI或其他剧本，不推送、不上线。
待定问题：历史来源冲突与未载细节在下文保留。正式文学终审与上线交由Claude完成。

BIBLE.md SHA-256：`8459fb7eb1dc8d1c14c15d217c619755b8b61591e38f35176a94db62a4174ea3`

## 来源与创作边界

本作采用官方CK3人物记录的1127.12.21贾赫遇刺、1137.12.21贾埃雷尔遇刺，直接复核相应death_murder字段；Wiki人物、塔塔卡页面与官方开发日志、EU4阿兹卡雷文本互相对照。EU4 azkare.1.d仍写贾赫1136死亡，作为跨模组冲突保留，不称其为无效错误。研究18与SOURCE_AUDIT保留访问URL、版本、键名及来源等级。

虚构宫门统领瓦拉丹、私人宿卫网络、行刺地点与手段均为本作创作。没有把他或第二次刺杀强行归给烟心联盟，没有给真实人物捏造已核实的谋杀责任。杰西丝1127为7岁、1137为17岁、1140为20岁，前期不以成年女皇发令。塔塔卡婚期、父国、生卒与埃利扎尔冲突死年不编成确定史实。第一罗阇811已亡，1312的第二罗阇制度不提前出现。

神线1131入口提前拆除尚未成形的谋杀网络，1137入口制止已部署伏手，1138/1140入口则明确在今日复生贾埃雷尔。jaerel_dead保留，jaerel_restored另记，家属与社会的死亡记忆不被抹掉。所有决定性神迹、复生、断桥与家屋恢复一起在gd_02选项提交时完成，此后褪神只接手已经成立的成果。

## 已修正的实际问题

- 换成真实半精灵tag、approval效果指令和现有头像/武僧子职，六预设与四同伴的属性均由标准数组加现有种族加值组成。
- 凡人法术替代仅对已会hold_person者显示，明确先定身再亲手拆弩夺枪；一般施法训练只用于辨识封痕，不凭空宣称会侦测法术。
- 三种公共凡人对决都由主角当面夺械制伏，胜局确定，不以骰运撤回。九组合与零现金路径均可同时完成三准备。
- 同伴离队设置永久left并实际companion移除，普通招募和跳章都不会恢复永久离队。迈拉在a2_03相识，第二幕开头或1131神章不提前加入。
- 13场战斗的败退文字不能放在引擎不显示的combat.lose/fled.text，已经改用retreat_<sid>标记与目标场景条件首段。战败、撤退有具体撤救因果，胜利与同场非战出口清除旧段落。
- 神章节依既有死亡状态选择1131早线或1140晚线，不抹死亡记录，不用虚假的flag ascended替代引擎神格。
- 没有非战叙事直接扣至0生命的hp-效果，战败回续保持最低生命。所有检定失败都继续，获得少量练习经验，实际损失与场面相符。
- 中文分号、指定网文词与待写占位清零；所有选项不超过40字，三幕都具有出身、阵营、职业、种族实际行动。

## 检查说明

三个保留提示为rw_01、gd_01、gd_02全部选项带条件。rw_01完整覆盖准备齐备、神可补备、凡人缺准备回退；gd_01完整覆盖神性、四个来路与无来路兜底；gd_02覆盖早期神、临近行刺神、已死晚期神与非神回退。虽不符合“字面无条件出口”的形式，它们没有遗漏逻辑状态，独立脚本已验证，交付不把三提示写成零提示。

32条独立定向报告不是32局随机战斗：其中包含18条九组合×双凡人入口完整路径、九组合逐场现金归零、四入口各出手前后褪神节点、三公共胜利、四同伴/全部章节永久离队、四入口实际可见文本、13战斗26个败退结束接口。最后26项调用真实finishCombat验证文字，未冒称26场完整随机战斗。

作者检查原始输出在work/new-campaigns/s1127/checks，独立脚本和输出在work/new-campaigns/aelnar/audit-s1127.*及audit-s1127-runtime.txt。独立审读报告已收入本目录REVIEW.md。未在本专属作者阶段声称完成浏览器逐页实玩或上线。

## 分文件检查摘录

### prologues_a.js

   errors 0, warnings 0, walk problems 0 (of 160 runs, 160 reached an exit)

### prologues_b.js

   errors 0, warnings 0, walk problems 0 (of 80 runs, 80 reached an exit)

### act1.js

   errors 0, warnings 0, walk problems 0 (of 80 runs, 80 reached an exit)

### act2.js

   errors 0, warnings 0, walk problems 0 (of 80 runs, 80 reached an exit)

### act3.js

   errors 0, warnings 0, walk problems 0 (of 80 runs, 80 reached an exit)

### finale.js

   errors 0, warnings 0, walk problems 0 (of 80 runs, 80 reached an exit)

### rewrite_mortal.js

   errors 0, warnings 1, walk problems 0 (of 80 runs, 80 reached an exit)

### rewrite_god.js

   errors 0, warnings 2, walk problems 0 (of 80 runs, 80 reached an exit)

