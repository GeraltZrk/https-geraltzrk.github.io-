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

两位的情况已经问清（2026 年 12 月 2 日）：

- **Astra**：能克隆仓库，能运行 Node.js，按方式 A。它可以自己读仓库里的文件、自己跑检查工具。
- **Neon**：本地能运行 Node.js，但不能联网克隆，也读不到模组仓库的原文，按方式 B。每次给它派任务时，附上 Claude 打好的资料包，见下面“给 Neon 的资料包”一节。

等资料的这段时间，可以先让 Astra 把规范读完，顺便听听它觉得哪里没说清楚：

```
在等第一张任务卡的这段时间，请把剩下的规范读完：dnd/docs/collab/TASKS.md（卡 B、W、F）、dnd/docs/STYLE_GUIDE.md、dnd/docs/design/REWRITE_HISTORY.md、dnd/docs/CONTENT_GUIDE.md、dnd/docs/collab/IDS.md，再看范本 dnd/js/data/scenarios/s1447/ 里的 BIBLE.md、act2.js、rewrite_mortal.js、rewrite_god.js。
读完告诉我：照这些规范写大纲和场景文件，你觉得哪里没说清楚，哪里可能写错。先不要动笔。
```

## 九步一览

| 步 | 谁做 | 你发什么 | 收回什么 |
|---|---|---|---|
| 1 | Neon | 第 1 步的话 | 资料档案 `17_rending_of_realms.md` |
| 2 | Claude | 把资料档案交给 Claude | Claude 提交创作方向 `design.md` |
| 3 | Astra | 第 3 步的话 | 大纲 `BIBLE.md` |
| 4 | Claude | 把大纲交给 Claude | Claude 审大纲，提交代码骨架 |
| 4b | Astra | 第 4 步之二的话 | 修订过的大纲 `BIBLE.md` |
| 5 | Astra、Neon | 第 5 步的话，八个文件各发一次，图鉴一次 | 八个场景文件，`codex.js` |
| 6 | Claude | 把文件交给 Claude | Claude 整合，跑验证，生成阅读稿 |
| 7 | Neon | 第 7 步的话，八个文件各发一次 | 八份问题清单 |
| 8 | Astra | 第 8 步的话，八个文件各发一次 | 改过的场景文件 |
| 9 | Claude | 把改过的文件交给 Claude | 终稿润色，上线 |

## 第 1 步：资料（发给 Neon）

把资料包 `协作资料包-s1751.zip` 作为附件，连同下面这段话一起发：

```
附件是协作资料包，里面有仓库的文档、工具和这次任务要用的原始资料。请先读压缩包根目录的“先读我.md”，再读 dnd/docs/collab/README.md、TASKS.md 里的“卡 R”、dnd/docs/design/REWRITE_HISTORY.md 和 dnd/docs/research/README.md。
任务：为新剧本“烟州灵乱”做资料档案。它的已知情况、已定的时段、相关文件和待查问题，见 dnd/docs/collab/CAMPAIGNS.md 的第 4 节。
原始资料在 sources/s1751/ 里：eu4/ 是 EU4 模组的事件、任务和本地化文本，wiki/ 是维基的相关页面。以这些原文为准，模组文本高于维基。还缺哪个文件，列给我。
产出文件：dnd/docs/research/17_rending_of_realms.md，十二节，照卡 R 的顺序。时段已经定在 1750 年到 1762 年，不用再交候选时段。
每条事实都要带出处，没查到的写“未查到”，不要编。
完成后生成完整的文件交给我，并附交付说明。
```

## 第 2 步：创作方向（Claude）

把 Neon 交回的资料档案交给 Claude，办法见最后一节。Claude 会抽查出处，然后写 `dnd/docs/design/s1751/design.md` 并提交，再告诉你可以走第 3 步。

## 第 3 步：大纲（发给 Astra）

```
你是《安本纳尔：命运之骰》项目的大纲作者。开始以前，先把你克隆的仓库更新到最新（分支 claude/anbennar-dnd-simulator-cqjo5l，执行 git pull）。创作方向、资料档案和任务卡都改过。
请先读仓库 dnd/docs/collab/README.md 和 TASKS.md 里的“卡 B”，以及卡上列的必读文件。
任务：为剧本 s1751《庙心》写大纲 dnd/js/data/scenarios/s1751/BIBLE.md。
创作方向是 dnd/docs/design/s1751/design.md，必须遵守。它的“固定的 id”“贯穿全剧的线”“局势条、声望、阵营”“凡人改写线”“神的改写线”五节里的表和算法不能改，“本作的虚构”一节列的十六条照用，“大纲要特别写清的事”一节列的六件事要逐条写到。
资料档案是 dnd/docs/research/17_rending_of_realms.md。第 13 节是核查记录，第 14 节是主控从模组和维基原文补的材料，九座卫星高庙的符号和壁画、烟河说话的口气都在那里。
分十八节，编号固定，照卡 B。先写第 1 到 10 节，再写第 11 到 18 节。写完照卡上的自查清单过一遍。
你认为创作方向有错或者做不到的地方，不要自己改，写进交付说明。
完成后按 README.md 第 5 节交付，并附交付说明。
```

## 第 4 步：审大纲，搭骨架（Claude）

把大纲交给 Claude。Claude 审过以后搭代码骨架并提交，再告诉你可以走第 5 步。大纲有要改的地方，Claude 会列出来，由你转给 Astra。

## 第 4 步之二：修订大纲（发给 Astra）

Claude 审完大纲，把意见写在 `dnd/docs/design/s1751/bible_review.md`。小的改动 Claude 已经直接改进了大纲，要重写场景的地方留给 Astra。把下面这段话发给 Astra：

```
你是《安本纳尔：命运之骰》项目的大纲作者。请先拉取分支 claude/anbennar-dnd-simulator-cqjo5l 的最新提交，再读 dnd/docs/design/s1751/bible_review.md 全文。
任务：照审稿意见的第三部分修订大纲 dnd/js/data/scenarios/s1751/BIBLE.md。主控已经按第一、二部分直接改进了大纲，以改过的大纲为底稿。
只改第三部分列出的场景条目，以及它们牵动的第 2、8、9、14、17、18 节的对应行。固定的 id、表、算法和十六条虚构不动。新标记照第 14 节的格式登记。
完成后按 README.md 第 5 节交付。交付说明里逐条写这次改了哪些场景、新增了哪些标记，并附修订后 BIBLE.md 的 SHA-256。
```

收回以后交给 Claude。Claude 核对，更新骨架，再告诉你可以发第 5 步的场景文件。第 5 步的图鉴不受这次修订影响，可以先发给 Neon。

## 第 5 步：写场景和图鉴

八个场景文件互不依赖，可以同时发。每个文件发一次下面这段话，把方括号换成表里对应的一行：

```
你是《安本纳尔：命运之骰》项目的场景作者。请先读仓库 dnd/docs/collab/README.md 和 TASKS.md 里的“卡 W”，再按卡上的顺序读必读文件。
任务：写剧本 s1751 的场景文件 dnd/js/data/scenarios/s1751/【文件名】，把里面的占位全部换成写好的场景。
你的场景在大纲 BIBLE.md 的【大纲的哪一部分】。另读 dnd/docs/design/s1751/bible_review.md 的第四部分“给场景作者的提醒”。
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

发给 Neon 的两个序章文件，要附上 Claude 打好的资料包 `协作资料包-s1751-序章.zip`，并在那段话最前面加一句：

```
附件是协作资料包，里面有仓库的快照和这次任务要用的原始资料。请先读压缩包根目录的“先读我.md”。
```

图鉴发给 Neon，附上 Claude 打好的资料包 `协作资料包-s1751-图鉴.zip`：

```
附件是协作资料包，里面有仓库的快照和这次任务要用的原始资料。请先读压缩包根目录的“先读我.md”。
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

## 给 Neon 的资料包

Neon 克隆不了仓库，所以每次给它派任务，都要附一个资料包。资料包是仓库的快照（去掉了图片），外加这一步要用的原始资料，由 Claude 用 `python3 tools/pack-collab.py` 打好发给你。

- 第 1 步的包里有灵乱的模组文本 25 个文件和维基页面 42 页。
- 第 5 步和第 7 步的包里有大纲、骨架和已经写好的场景文件，Neon 可以在本地跑检查工具和生成阅读稿。

到了这几步，先向 Claude 要最新的包，再发给 Neon。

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
