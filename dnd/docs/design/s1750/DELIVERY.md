# s1750《玫瑰航路》交付说明

【交付说明】

任务卡：R、B、W、C及完整制作授权范围内的整合与自查。

剧本和文件：s1750全包，八场景文件、meta/codex/items/enemies/index、plan.json、十八节BIBLE，以及research/21_lorent_haless_company.md、design/s1750/design.md。

完成情况：114场，三出身各8场、三幕22/22/18、终章8与4个正史结局、凡人10、神6。运行数据有273个选择、55个场外检定、16场战斗、35条图鉴、7条任务、6位预设、4位同伴、41张后日谈。检定数不含战斗环境动作时为55，check-part的分项口径含这些动作。BIBLE约79,677汉字，正文普通/改写的实际路径字数已抽样覆盖114场，无越界。

底本：分支claude/anbennar-dnd-simulator-cqjo5l，提交63d67d4。开始制作前已执行git pull --ff-only。只新增本剧专属文件，公共引擎与已有剧本没有改动，未推送、未上线。

## 运行检查

validate 0 error，0文风warning。保留两条结构提示，分别为rw_01与gd_01的全部选择带条件。两场均采用穷尽互斥条件：凡人准备齐/不齐，神完成/未完成及四个来源回退。27项定向引擎审计确认始终能前进或返回，不是未排除的死路。

360次随机实走覆盖114/114场、1914次战斗、41次败退，六个结局全部出现，0 problem。八文件check-part均errors 0、walk problems 0。test-core通过。

独立审计含：九出身×阵营组合正常同局取得三准备，九组合每场把现金归零仍可完成；rw_06三种方法分别强制掷1/20、以1HP入场仍取得胜利；四神入口的来源互清、决定性神迹之前回原场、完成后五个节点褪神仍到结局；零准备神入凡人线后立即褪神；四同伴主动道德离队后不重招；局部神迹保留和后日谈兑现；早晚接管事实及六结局后日谈排除。

原始输出在交付包“检查记录/s1750/”。复查脚本保留在工作区，通用复查命令随总包提供。界面另已实看剧本选择、三个出身、阵营、预设、开局、一次选择结果与同伴入队。

## 与创作方向及大纲的差异

本次授权包括设计和大纲，最终BIBLE按实际数据同步，不存在需要主控补齐的缺场景或缺标记。实现时做了以下澄清：

- 枢纽使用visited与once，不引入未使用的a1_errands/a2_ports计数器。
- 普通入口与神补备入口分成两个选项，合起来保持设计的“神或三准备齐”算法，神援助实际产生并持久写入。
- 神的决定性动作放在gd_01，登旗舰当面缴下雷诺的剑，同时完成解武装、释人、护港。后续展示已完成神迹的结果，褪神后没有再次凭空施法。
- 第二幕可自由访问的港口支线使用日期区间，避免选择支线的顺序导致日期倒退。
- 凡人决斗的奥秘方法使用护符和可理解的护幕结构，任何职业都能依准备尝试，不强迫非法师突然拥有法术位。
- 闻澜的长归号始终由船员共同决定，后半本地行动使用贝拉的小艇。跳章也不会重新招回永久离队者。

全部126项剧情标记已登记plan.json与BIBLE第14节，含初值、具体范围、写入/删除、读取及互斥关系。没有要求Claude另行手补的未登记标记。

## 设定边界与待审判断

洛伦特东洲公司海外中心是罗祆巨港城，非烟州天楼；俱茶租地和哈派内属于布西拉尔相关史，未混为洛伦特殖民地。1759烟河洪灾以远方消息与亲友遭遇进入，本地卡鲁尼亚纳河危机没有冒用其死亡规模。

公司准确成立日期、1750年真实总管及吞并部缚乌离的精确年月没有被来源确认。本剧1759夺港、1762强迁阶段、雷诺等人物与所有合同细节均登记为虚构。WFTC前身的Wineport/Winebay异称与巨港城旧庙毁坏时间的来源问题在资料档案保留，不自行编成新史实。

需要主控修改的共享文件：剧本注册表一处。总包integration/registration.patch给出五部的完整注册提案；本剧数据可由检查工具按文件夹直接加载。最终审稿、中文文学润色与正式部署由Claude进行。

## BIBLE SHA-256

`662944063e441fd81a035d00fcf21daf7f771bb8dd32214ee76209ffea338d35`

## 八文件检查汇总

### prologues_a.js

```text
   errors 0, warnings 0, walk problems 0 (of 80 runs, 80 reached an exit)
```

### prologues_b.js

```text
   errors 0, warnings 0, walk problems 0 (of 40 runs, 40 reached an exit)
```

### act1.js

```text
   errors 0, warnings 0, walk problems 0 (of 40 runs, 40 reached an exit)
```

### act2.js

```text
   errors 0, warnings 0, walk problems 0 (of 40 runs, 40 reached an exit)
```

### act3.js

```text
   errors 0, warnings 0, walk problems 0 (of 40 runs, 40 reached an exit)
```

### finale.js

```text
   errors 0, warnings 0, walk problems 0 (of 40 runs, 40 reached an exit)
```

### rewrite_mortal.js

```text
   errors 0, warnings 1, walk problems 0 (of 40 runs, 40 reached an exit)
```

### rewrite_god.js

```text
   errors 0, warnings 1, walk problems 0 (of 40 runs, 40 reached an exit)
```

最终战后显示复查：补齐返回枢纽或战后场景的可见因果，未改编号、效果、门槛或标记。更新后的场景已重新通过check-part与路径检查，BIBLE及SHA同步。
