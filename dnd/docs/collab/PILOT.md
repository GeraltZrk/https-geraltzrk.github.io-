# 试水：先用《烟州灵乱》把流水线走通

这份文档写给项目主人。六个新剧本里先做第 4 个，烟州灵乱，剧本 id 是 `s1751`。把从资料到上线的九步完整走一遍，走通了再铺开另外五个。

选它的理由：

- 资料最全。维基有专页，EU4 模组里光事件文本就有十一万字节。
- 时段集中，定在 1750 年到 1762 年。
- 最大的那件事和可以当面击败的对手都清楚。
- 第 6 个剧本（洛伦特东洲公司）和它是同一个时代，这份资料以后接着用。

下面每一步写明发给谁、发什么、收回什么。代码块里的话整段复制就行，不用改。

## 开始以前

1. 在 GitHub 上打开工作分支 `claude/anbennar-dnd-simulator-cqjo5l`，确认看得到 `dnd/docs/collab/README.md`。
2. 把 `NEON.md` 里横线以下的整段发给 Gemini Neon，把 `ASTRA.md` 里横线以下的整段发给 ChatGPT Astra。
3. 把两位的回答告诉 Claude：能不能克隆仓库，能不能运行 Node.js，能不能联网查资料。这决定后面用方式 A 还是方式 B。

## 九步一览

| 步 | 谁做 | 你发什么 | 收回什么 |
|---|---|---|---|
| 1 | Neon | 第 1 步的话 | 资料档案 `17_rending_of_realms.md` |
| 2 | Claude | 把资料档案交给 Claude | Claude 提交创作方向 `design.md` |
| 3 | Astra | 第 3 步的话 | 大纲 `BIBLE.md` |
| 4 | Claude | 把大纲交给 Claude | Claude 审大纲，提交代码骨架 |
| 5 | Astra、Neon | 第 5 步的话，八个文件各发一次，图鉴一次 | 八个场景文件，`codex.js` |
| 6 | Claude | 把文件交给 Claude | Claude 整合，跑验证，生成阅读稿 |
| 7 | Neon | 第 7 步的话，八个文件各发一次 | 八份问题清单 |
| 8 | Astra | 第 8 步的话，八个文件各发一次 | 改过的场景文件 |
| 9 | Claude | 把改过的文件交给 Claude | 终稿润色，上线 |

## 第 1 步：资料（发给 Neon）

```
你是《安本纳尔：命运之骰》项目的资料员。请先读仓库 dnd/docs/collab/README.md 和 TASKS.md 里的“卡 R”，然后为新剧本“烟州灵乱”做资料档案。
这个剧本的已知情况、已定的时段、模组里的相关文件和待查问题，见 dnd/docs/collab/CAMPAIGNS.md 的第 4 节。
产出文件：dnd/docs/research/17_rending_of_realms.md，十二节，照卡 R 的顺序。时段已经定在 1750 年到 1762 年，不用再交候选时段。
每条事实都要带出处，没查到的写“未查到”，不要编。
完成后按 README.md 第 5 节交付，并附交付说明。
```

## 第 2 步：创作方向（Claude）

把 Neon 交回的资料档案交给 Claude，办法见最后一节。Claude 会抽查出处，然后写 `dnd/docs/design/s1751/design.md` 并提交，再告诉你可以走第 3 步。

## 第 3 步：大纲（发给 Astra）

```
你是《安本纳尔：命运之骰》项目的大纲作者。请先读仓库 dnd/docs/collab/README.md 和 TASKS.md 里的“卡 B”，以及卡上列的必读文件。
任务：为剧本 s1751 写大纲 dnd/js/data/scenarios/s1751/BIBLE.md。
创作方向是 dnd/docs/design/s1751/design.md，必须遵守。资料档案是 dnd/docs/research/17_rending_of_realms.md。
分十八节，编号固定，照卡 B。先写第 1 到 10 节，再写第 11 到 18 节。写完照卡上的自查清单过一遍。
完成后按 README.md 第 5 节交付，并附交付说明。
```

## 第 4 步：审大纲，搭骨架（Claude）

把大纲交给 Claude。Claude 审过以后搭代码骨架并提交，再告诉你可以走第 5 步。大纲有要改的地方，Claude 会列出来，由你转给 Astra。

## 第 5 步：写场景和图鉴

八个场景文件互不依赖，可以同时发。每个文件发一次下面这段话，把方括号换成表里对应的一行：

```
你是《安本纳尔：命运之骰》项目的场景作者。请先读仓库 dnd/docs/collab/README.md 和 TASKS.md 里的“卡 W”，再按卡上的顺序读必读文件。
任务：写剧本 s1751 的场景文件 dnd/js/data/scenarios/s1751/【文件名】，把里面的占位全部换成写好的场景。
你的场景在大纲 BIBLE.md 的【大纲的哪一部分】。
写完照 README.md 第 7 节自查，按第 5 节交付，并附交付说明。
```

| 文件名 | 大纲的哪一部分 | 建议交给 |
|---|---|---|
| `prologues_a.js` | 第 11 节里前两个出身的序章 | Neon |
| `prologues_b.js` | 第 11 节里第三个出身的序章 | Neon |
| `act1.js` | 第 11 节的第一幕 | Astra |
| `act2.js` | 第 11 节的第二幕 | Astra |
| `act3.js` | 第 11 节的第三幕 | Astra |
| `finale.js` | 第 11 节的终章和四个正史线结局场景 | Astra |
| `rewrite_mortal.js` | 第 12 节，凡人改写线 | Astra |
| `rewrite_god.js` | 第 13 节，神的改写线 | Astra |

图鉴发给 Neon：

```
你是《安本纳尔：命运之骰》项目的图鉴作者。请先读仓库 dnd/docs/collab/README.md 和 TASKS.md 里的“卡 C”。
任务：写剧本 s1751 的图鉴 dnd/js/data/scenarios/s1751/codex.js，条目清单在大纲 BIBLE.md 的第 15 节。
完成后按 README.md 第 5 节交付，并附交付说明。
```

## 第 6 步：整合（Claude）

把九个文件交给 Claude。Claude 整合，跑验证，证明六个结局都走得到，然后生成每个文件的阅读稿（`.txt`）。Neon 不能访问仓库时，Claude 把阅读稿发给你转交。

## 第 7 步：通读（发给 Neon）

每个场景文件发一次，把方括号换成文件名：

```
你是《安本纳尔：命运之骰》项目的通读员。请先读仓库 dnd/docs/collab/README.md 和 TASKS.md 里的“卡 Q”。
任务：通读剧本 s1751 的【文件名】，照卡 Q 的八类挑出确实有问题的地方。
产出 dnd/docs/design/s1751/findings_【文件名去掉 .js】.json。只列问题，不改稿。
完成后按 README.md 第 5 节交付。
```

## 第 8 步：修订（发给 Astra）

每个场景文件发一次：

```
你是《安本纳尔：命运之骰》项目的修订编辑。请先读仓库 dnd/docs/collab/README.md 和 TASKS.md 里的“卡 F”。
任务：按 dnd/docs/design/s1751/findings_【文件名去掉 .js】.json 修订 dnd/js/data/scenarios/s1751/【文件名】。
逐条判断，成立的改，不成立的跳过并说明理由。只改文字。
完成后按 README.md 第 5 节交付，并附交付说明。
```

## 第 9 步：终稿，上线（Claude）

把改过的文件交给 Claude。Claude 做最后一轮验证，润色决战和结局，构建并上线。

## 怎么把文件交给 Claude

- 对方把文件推到了仓库的分支上：把分支名告诉 Claude。
- 对方给的是可下载的文件：直接发到 Claude 的对话里。
- 对方给的是分批的代码块：按批次的顺序贴给 Claude，Claude 来拼。

每次把对方的交付说明一起带上。

## 试水要看什么

- **资料**：出处齐不齐。Claude 会拿本地存的维基和模组文本抽查。
- **大纲**：十八节齐不齐，两条改写线够不够大，引擎表达得了吗。
- **场景文件**：检查工具报多少错，文风有多少硬伤，要 Claude 修多少。
- **花费**：Claude 这边每一步花了多少，和估算差多少。

走完以后 Claude 给一份小结：哪一步顺，哪一步的指令要改，另外五个照什么顺序铺开。
