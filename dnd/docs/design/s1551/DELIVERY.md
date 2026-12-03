# s1551《同日之下》交付说明

【交付说明】
任务卡：R、B、F、W（本次用户授权完整制作）
剧本和文件：s1551 / 全部专属文件，以及 research/19_jadd_empire.md、design/s1551/design.md。
完成情况：114 场，场景叙述约 24,270 字，248 选择，63 检定，13 战，6 结局，3 出身、3 阵营、6 预设、4 同伴、32 图鉴。大纲18节，中文汉字 55,812 字。
检查结果：validate 0 errors；8 个 check-part 均 errors 0、walk problems 0；240 次随机走访覆盖114/114，0问题；17组出身阵营/神入口/正史结局 reach 与末次凡人入口成功；20条专门审计全过。原始输出附在 checks/。
和大纲不一致的地方：没有。自审中为准备项补充零现金、有实际民生代价的确定选择，已同步大纲与创作方向。
需要主控改的文件：在公共剧本目录加入 s1551 注册项并运行整站检查。此包不改公共引擎、索引或其他剧本。
待定问题：见下方已知边界，正式文学审读与上线仍交 Claude。

## 已修正的自审问题

- 护卫与船队现金不足时不能虚构已经付款。现金选项现在要求20/25银钱，并分别提供让出救护物资、承担救济运输的代价路线。9种出身阵营、零现金路径已直接验证。
- 检定失败按事件代价处理，只有文本实际写出受伤或花费时才扣对应资源。
- 离队同伴的后续同行发言改为party条件，神线解决个人困难不自动抹掉其离队决定。
- 王后、国王、城市陷落的标记保留，四个神入口分别说明已发生与尚未发生的损失。
- 凡人决战的武艺、绳索环境、公开指挥三种公共打法均确定成功，施法职业另有真实法术办法，决定历史的胜局不由随机骰判。
- 完成gd_won后不再依赖is.god；中途褪神仍能进入已赢得的神线结局。完成前褪神返回原入口。
- 所有非系统标记登记并有读取，删去没有作用的记录项。系统ascended由引擎识别。

## 保留的检查提示与来源边界

validate只余gd_01和gd_02全条件选项的2条警告。它们分别覆盖is.god/!is.god以及四个互斥来路加无来路兜底，不存在无出口状态。四入口失神回退与胜后褪神已作定向测试。这是对README“无条件出口”字面形式的说明性例外，功能上穷尽覆盖；不为消除警告而添加跨年代跳转。

本作采用官方EU4与设定Wiki相关材料，资料附URL、版本、键名、冲突表。1247军团统一有Wiki原文；1310.2.1为EU4脚本日期。1555、1559、1561、1562、1563为史实框架，所有本地场景月份、人物私语、战斗细节、救护/护卫联络安排与两条改写明确列为本作虚构。贾达尔身世和1563死因不作伪定论。未把EU4任务可触发时间混作固定年表，未把Reddit评论用作定史证据。汉化公开页面实际查阅，未声称完整汉化包已取得。

人工重点复读a3_13国王之死、rw_07贾达尔当面对决、gd_02破军。普通线胜利不取消1562建国，改写线明确阻止同形征服帝国，后日谈分流互斥。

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

   errors 0, warnings 0, walk problems 0 (of 80 runs, 80 reached an exit)

### rewrite_god.js

   errors 0, warnings 2, walk problems 0 (of 80 runs, 80 reached an exit)


## 独立复核后的最终版本

神迹提交时点、永久离队重招、早晚入口叙述、合同准备兑现、11处空效果检定和rw_02现金门槛已修正。三幕补齐种族专属选择。rw_patrol/rw_teachers、gd_travel/gd_stayed两组互斥标记兑现四种多年后的生活。32图鉴现为两段151—183汉字，符合卡C。全部变化已同步BIBLE与design。

新增复核共30项命令（其中2项为s1082联查）均返回0；s1551最终120局114/114覆盖，567战（165败）、六结局、0问题；9种凡人组合、4神入口、4正史结局均reach。1HP与零现金、胜前后褪神、永久离队、后日谈互斥、种族条件有独立引擎断言。详细发现与证据见独立审查audit-s1551.md。

修订后BIBLE SHA-256：`3da75eec576c5c4dfefd9a712c8946988c93ecedfa67fdaf6694e0cf35584c0d`。完整最终hash列表另附s1551-files-sha256.json。

图鉴中涉及未来史的条目已在BIBLE第15节登记并以标题明确标注“后世回看”；它们属于编者资料，不是角色在当年预知后世。

联合纯汉字复核补充：rw_09补入清点新药的自然收束；BIBLE55,812汉字，全部场景采样叙述长度、卡C与标准数组均无问题。状态断言和变更文件check-part复核通过。

最终战后显示复查：补齐返回枢纽或战后场景的可见因果，未改编号、效果、门槛或标记。更新后的场景已重新通过check-part与路径检查，BIBLE及SHA同步。
