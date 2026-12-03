# s1563《裂冠》作者修订交付

本次以工作分支 `claude/anbennar-dnd-simulator-cqjo5l` 的 `d69114b` 为底稿，逐条处理 `integration.md` 留给作者与疑问的24项原始记录。未运行旧场景生成器，未提交或推送。用户“直接修订五部”的授权覆盖本剧必要接口，因此将通常由主控处理的标记登记和结局卡同步一并完成，供Claude复核。

共10项修改、5项确认已由Claude修复、9项核对后保留。重复问题保留原编号，未当成新的缺陷凑数。

## 交付与主控接口差异

任务卡：F。场景数量仍为114，结局仍为6，四同伴和六预设不变。

- 改动场景文件：`prologues_a.js`、`prologues_b.js`、`act1.js`、`act2.js`、`act3.js`、`rewrite_god.js`。
- 另同步：`BIBLE.md`、`codex.js`、`plan.json`、`meta.js`。
- `meta.js`只增加5条flagNotes，并同步dawn早入结局一句文字，结局算法和后日谈条件不变。
- `plan.json`只登记5个新标记，场景ID、跳转、入口、等级不变。
- `enemies.js`、`items.js`、`index.js`、注册表及引擎界面均未修改。全部16战的intro、敌人、胜败效果与底稿逐对象一致。
- 原有12处不可达的检定加成改为现场协助者的真实条件，沿用原加值和DC。序章战斗环境行动的协助因此可以正常生效，不改变敌人平衡。

|新标记|设置|读取|含义|
|---|---|---|---|
|craft_varila_aid|p_craft_01 first|p_craft_02/05/06|瓦丽拉尚未入队时的工坊协助|
|chain_gurzan_aid|p_chain_01 first|p_chain_02/05/07|古尔赞尚未入队时的逃离协助|
|coast_sena_aid|p_coast_01 first|p_coast_02/04/05|瑟那在当地提供的协助|
|a1_talren_guidance|a1_13 first|a1_13|塔尔伦当面指引，未提前入队|
|craft_seedlings|p_craft_07移苗选项|a1_14/15|妇人、向导记得并回报移苗帮助|

全部登记在plan、meta.flagNotes、BIBLE §14。旧craft_window、chain_family、coast_berth、promised_groves增加可见回响并同步登记读取点。仍然仅记录已发生行动的标记可以保持unused info，不为消除提示凭空奖励。

## 按原幕逐项处理

### 序章和第一幕

**s1563-01｜已修改**

原项：序章里的同伴加成条件（p_craft_02/05/06、p_chain_02/05/07、p_coast_02/04/05）和 a1_04、a1_07、a1_13 的 party.nikki、party.talren 在当时同伴尚未入队，恒为假，玩家看不到这些加成。若想保留，需要给对应 NPC 一个入队前的判定标记。

判定：入队前加成确实不可达。9处序章改读实际在场的瓦丽拉、古尔赞、瑟那的协助标记，a1_04/07改用已经入队的瓦丽拉/古尔赞，a1_13使用塔尔伦当面指引标记。数值不变，不提前招募任何人。

位置：prologues_a.js:p_craft_01/02/05/06,p_chain_01/02/05/07；prologues_b.js:p_coast_01/02/04/05；act1.js:a1_04/07/13；plan.json；meta.js:flagNotes；BIBLE §8/11/14。
验证：T01、T12、T13。

**s1563-02｜已修改**

原项：序章与 a1 里多数选择只改局势或声望，所设标记（craft_window、coast_berth、promised_groves、chain_family 等）没有任何后文读取，p_craft_07 妇人说"林中的向导会认得你"也没有在 a1_14、a1_15 兑现。

判定：补足6处具体回响：窗户补强使学徒安然回来帮助伤员，藏舱父子回来提供转运线索，移苗妇人向向导说明往事并在林道救援接应，瑟那记得返乡承诺，石岸旧许可在搭棚时被承认。promised_groves在end_groves已有回响并保留。其他仅记录已在选项中兑现的行动旗不机械加奖励。

位置：prologues_a.js:p_craft_07；act1.js:a1_02/06/14/15；act3.js:a3_05；plan.json；meta.js:flagNotes；BIBLE §11/14。
验证：T02、T13。

**s1563-03｜保留Claude收尾修复**

原项：act2.js、act3.js 同样有 if_ 的拼写错误，（act2 第 219 行、act3 第 451 行），不在我的文件内，未改。

判定：已在第二、三幕审改修正为 if。确认保留，不重复改。

位置：act2.js:a2_04；act3.js:a3_07。
验证：T05。

**s1563-04｜已修改**

原项：大纲 p_craft_06 第 2 项原文写"钟楼"，我已改为"钟座"，大纲建议同步。

判定：钟楼是过时大纲用词，统一为船上钟座，连同§14标记说明与§17神迹表同步。

位置：BIBLE §11:p_craft_06、§14:p_craft_god、§17；场景保留Claude版本。
验证：T12、文字逐项比对。

**s1563-05｜已修改**

原项：大纲 p_coast_01 的斧、斧鞘表述同样需要按新写法同步。

判定：同步斧鞘在瑟那手中、斧已借给伐木工、选项交付斧鞘三处关系。

位置：BIBLE §11:p_coast_01；场景保留Claude版本。
验证：文字逐项比对。

**s1563-06｜核对后保留**

原项：check-part 与 validate 仍给出 gd_01 的一条 warning，不在我的文件内。

判定：gd_01的所有选项确实有条件，但神、四来源凡人和无来源凡人的条件穷尽，不新增会使凡人误入全胜的无条件出口。

位置：rewrite_god.js:gd_01。
验证：T08、T09；check-part-rewrite_god.log。

### 第二幕、图鉴、物品和敌人

**s1563-07｜保留Claude收尾修复**

原项：act1.js（约第372行）和 act3.js（约第451行）也有同样的 if_ 误写（knows.healing_word、knows.sleep），选项目前对所有人显示，应改为 if。这两个文件不在我的范围内，未改。

判定：已修正healing_word/sleep的if拼写。实测未学会能力不可见、学会能力可见。

位置：act1.js:a1_08；act3.js:a3_07。
验证：T05。

**s1563-08｜保留Claude收尾修复**

原项：图鉴多条（star_elf、dahvar_faith、elissa 等）直接写“模组”“维基”，是出戏的编者口吻。作者既已定为后世回看的规则，我没有动，上线前可再斟酌。

判定：收尾已将图鉴改为世界内后世史述，保留全部框架和条件。仅s1563-13缩小一个史实断言。

位置：codex.js:star_elf、dahvar_faith、elissa等；integration.md收尾记录。
验证：全文核对当前图鉴；T12保护检查。

**s1563-09｜已修改**

原项：a2_05 才解锁 dahvar 图鉴，而 a2_04 已见到他。顺序影响不大，未改。

判定：dahvar图鉴从a2_05前移至首次会面的a2_04；dahvar_faith仍在a2_05解锁。

位置：act2.js:a2_04/05 first；BIBLE §11相应进入与揭示。
验证：T04。

**s1563-10｜已修改**

原项：大纲 a2_18 的神选项结果同样写“离开海岛的会面地”，与该场地点矛盾，大纲应同步改。

判定：大纲神入口从海岛改为城外河汊，保持当前场景与Claude版本一致。

位置：BIBLE §11:a2_18、§17；act2.js保持不动。
验证：T09、文字比对。

**s1563-11｜已修改**

原项：大纲 a2_20 条件为 is.elf，文字写月精灵，我按文字放宽为“精灵”，若作者想限定月精灵应把条件改为 is.moon_elf。

判定：维持现有is.elf广义精灵可用的能力入口，大纲选项改为“以精灵身份”，不收窄为月精灵。

位置：BIBLE §11:a2_20；act2.js保持不动。
验证：条件与文本比对。

**s1563-12｜核对后保留**

原项：a2_16 军官家属被关在艾利安德港口旧库房，而 a2_19 船员家属在塞拉城里，两处“家属人质”地点不同但并不矛盾，仅提示。

判定：a2_16是艾利安德军官家属库房，a2_19是塞拉船员家属关押处。身份、地点与救援对象不同，保留两场，不合并。

位置：act2.js:a2_16/19；BIBLE §11相应场次。
验证：逐场核对人物与地点。

**s1563-13｜已修改**

原项：图鉴 coalition 称“洛伦特随后从海上加入”联军，研究档案只写 1630 洛伦特占血林，未写其加入联军，此句无法在档案内核实，未改。

判定：档案摘要不足以支持加入联军。已读本轮保存的Empire of Aelnar原页：洛伦特看见协约推进，另行宣战并从海上入侵，后来协约无力阻止其占领血林。改为“随后另行对埃纳尔宣战，从海上入侵”，不把同一敌人的交战方写成正式盟友。

位置：codex.js:coalition；BIBLE §15:coalition。
验证：来源714.wiki第36/38/40行；保持改写结局条件。

**s1563-14｜核对后保留**

原项：items.js 与 enemies.js 的名称和描述核对无误，未改。

判定：物品、敌人名称描述核对无新问题，完整保留Claude调整过的序章敌人及全部数值。

位置：items.js；enemies.js。
验证：T12逐对象相等。

### 第三幕和终章

**s1563-15｜核对后保留**

原项：四个正史结局场景的正文与大纲 §10.1 的卡片文字逐字一致，只是 end_harbor 和 end_groves 各多了一句条件句，未发现与大纲相悖之处。

判定：四正史结局与meta卡片主体一致，harbor/groves条件句为相应承诺的额外回响，没有推翻局部胜利或正史收束。

位置：finale.js:end_commons/harbor/groves/exile；meta.js:endings；BIBLE §10.1。
验证：T11、正文人工比对。

**s1563-16｜已修改**

原项：a3_05 的旧门框来自序章 craft 出身线（木匠取回门框），其他出身的玩家看到「早年搬运工带走又一直舍不得卖」会无从对应，也与序章里是木匠取回的说法不完全一致。需要改写成不依赖出身的说法，这超出了小改的范围。

判定：门框归属改回被王宫扩建拆屋的木匠，说明他取回门框、随船带来、现在用于搭棚。三个出身都能理解，只给craft增加认出当年木匠的段落。

位置：act3.js:a3_05；BIBLE §11:a3_05。
验证：T03。

**s1563-17｜保留Claude收尾修复**

原项：a3_14 与 f_05 的正文末句「若你已拥有神的力量……」对非神玩家也显示，是作为提示保留的，读起来略像系统说明，作者可以决定是否改为仅神玩家可见。

判定：两场神提示已拆成is.god条件段，保留，不再改回系统说明。

位置：act3.js:a3_14；finale.js:f_05。
验证：T06。

**s1563-18｜保留Claude收尾修复**

原项：act1.js（约第 372 行）和 act2.js（约第 219 行）也有同样的 `if_:` 误写（knows.healing_word、knows.cure_wounds），对应选项会对所有玩家显示，需要负责这两个文件的人改为 `if`，我没有动这些文件。

判定：healing_word与cure_wounds条件已修正。与s1563-03/07为重复交接项，分别留有判定。

位置：act1.js:a1_08；act2.js:a2_04。
验证：T05。

**s1563-19｜核对后保留**

原项：a3_08 的正文默认塔尔伦在队，没有 party.talren 条件。目前只有 a3_08 本身会让他离队，按现有流程不会出错，但若以后允许他更早离队，此处需要加条件。

判定：现有正常流程在a1_14必定加入塔尔伦，之前没有其他离队出口，a3_08是他的首次离队抉择。9种正常出身/阵营路径证明抵达时在队，原段成立。未按尚未设计的更早离队功能增设空分支。作弊菜单强制跳回旧章不在本条正常叙事保证范围。

位置：act1.js:a1_14；act3.js:a3_08。
验证：T07。

**s1563-20｜核对后保留**

原项：validate 对 gd_01 有一条「所有选项都带条件」的警告，不在我的文件内，之前就存在。

判定：与s1563-06同一结构提示。穷尽32种来源/神性组合，出手前后褪神行为也分别验证。

位置：rewrite_god.js:gd_01。
验证：T08、T09。

### 两条改写线和后日谈

**s1563-21｜核对后保留**

原项：无需重写的问题。凡人线 rw_03、rw_07 战斗胜负后的叙述靠下一场开头的条件段承接，已核对可用。

判定：保留下一场条件首段解释两次败战后主角亲手完成有限目标的写法。真实finishCombat读取目标场正文，未依赖引擎忽略的combat.out.text。

位置：rewrite_mortal.js:rw_03→04、rw_07→08。
验证：T10。

**s1563-22｜核对后保留**

原项：预设、同伴、结局卡与大纲一致，后日谈条件与各旗标设置处（finale、act1、act2、act3）核对无误。

判定：预设、同伴定义、结局映射和后日谈算法均未改动。仅s1563-24同步神线早入卡片一句文字，未改变条件。

位置：meta.js:premades/companions/endings/epilogues；BIBLE §8/10。
验证：T11、T12；validate；300局autoplay。

**s1563-23｜核对后保留**

原项：rw_08 里"达瓦尔的武装被迫放下占城的打算"在 won_rw_07 与 lost_rw_07 两种情况下都成立，大纲如此，已保留。

判定：败战后仍由主角斩断连船绳、缴下领队武器，盟友封锁余下出口，故达瓦尔武装无法继续占城。这是付伤势代价后实现有限目标，不是失败变成正面无损获胜。保留。

位置：rewrite_mortal.js:rw_07/08。
验证：T10胜/败/撤三种实际显示。

**s1563-24｜已修改**

原项：gd_end 的 gd_from_a1 段"海岛也不必再等十年争位战争结束"措辞略绕，因属大纲原句未动。

判定：早入句改成“海岛居民从这一年起便能恢复自由往来，不必再经历争位者相继征发的岁月”，明确1564立即生效，取消绕口的等待十年措辞。同步场景、结局卡和大纲两处。

位置：rewrite_god.js:gd_end；meta.js:endings.dawn；BIBLE §10.1/13。
验证：T09。

## 来源补核

s1563-13核对本轮资料库保存的 [Empire of Aelnar](https://anbennar.fandom.com/wiki/Empire_of_Aelnar) 原文。`work/new-campaigns/sources/wiki/714.wiki`第36行讲协约与遗迹精灵结成联军，第38行另述洛伦特宣战和海上入侵，第40行说协约无力阻止洛伦特占领。故采用“另行宣战”，避免把共同交战写成正式加入联军。这次使用已保存原页，不声称重新抓取了维基当前版本。

来源存档SHA-256：`75cf93c49bb88a6b7e9249d52314a2842859e8e83904c870b35bee023dd4c86d`。

## 检查结果

- `node tools/validate.mjs s1563`：0 errors、1 warning。唯一warning为gd_01全条件入口，T08穷尽32状态且T09走真实入口验证，无卡死。
- 八文件 `check-part`：共360次分段走查，均errors 0、walk problems 0，无文风warn。仅rewrite_god有上述1条结构提示。
- `node tools/autoplay.mjs s1563 --runs=100`：300局、3178场战斗、166次败战，114/114场景、6结局、0 problems。
- `node work/postlaunch-revision/s1563/targeted.mjs`：13组定向报告通过，涵盖12处实际checkSetup、六回响正反条件、三出身门框、法术条件、神入口褪神、九组合塔尔伦在场与离队、六战斗胜败显示、接口保护和标记登记。
- `git diff --check`：通过。

日志和可复现脚本在 `work/postlaunch-revision/s1563/`。定向战斗出口用真实`Engine.finishCombat`检查渲染，不冒充整场战斗模拟，完整战斗回归由autoplay承担。未做浏览器界面或手机视觉检查。

### check-part汇总原文

```text
check-part-act1:
   errors 0, warnings 0, walk problems 0 (of 40 runs, 40 reached an exit)
check-part-act2:
   errors 0, warnings 0, walk problems 0 (of 40 runs, 40 reached an exit)
check-part-act3:
   errors 0, warnings 0, walk problems 0 (of 40 runs, 40 reached an exit)
check-part-finale:
   errors 0, warnings 0, walk problems 0 (of 40 runs, 40 reached an exit)
check-part-prologues_a:
   errors 0, warnings 0, walk problems 0 (of 80 runs, 80 reached an exit)
check-part-prologues_b:
   errors 0, warnings 0, walk problems 0 (of 40 runs, 40 reached an exit)
check-part-rewrite_god:
   errors 0, warnings 1, walk problems 0 (of 40 runs, 40 reached an exit)
check-part-rewrite_mortal:
   errors 0, warnings 0, walk problems 0 (of 40 runs, 40 reached an exit)
```

## 待复核与文件指纹

作者清单24项均有判定，无待作者决定项。另一作者已完成只读交叉复核，17组独立引擎检查全部通过，无未解决阻断。其发现的移苗地点歧义已改为妇人传话与带来幼树成活的消息，避免把同一批树写到两个地点。报告与快照指纹见 work/postlaunch-revision/s1563/cross-review.md、cross-review.json，独立脚本为 cross-review-engine.mjs。

修订后BIBLE.md SHA-256：`58ef550579c520c183543112ce8b37ec830b7228cb6a5a38cc22576eed0f5d87`。
