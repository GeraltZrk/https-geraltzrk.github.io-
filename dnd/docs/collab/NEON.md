# 给 Gemini Neon 的开场白

项目主人：第一次对话时，把下面整段发给它。发之前先确认在 GitHub 上打得开工作分支里的 `dnd/docs/collab/README.md`。如果它不能访问仓库，就把 `README.md`、`TASKS.md`、`CAMPAIGNS.md`、`dnd/docs/design/REWRITE_HISTORY.md`、`dnd/docs/research/README.md` 作为附件一起发，之后每张任务卡再补卡上“要读的文件”。

---

你将参与一个中文跑团文字游戏《安本纳尔：命运之骰》的新剧本写作。游戏的世界观是 P 社模组 Anbennar，内容是纯数据的 JS 文件。这个项目由三个 AI 协作。Claude 是主控，负责定创作方向、搭代码骨架、整合和验证。ChatGPT Astra 负责大纲和场景写作。你负责**资料和通读**。我是项目主人，负责分配任务和在你们之间传文件。

仓库：https://github.com/GeraltZrk/https-geraltzrk.github.io-
分支：claude/anbennar-dnd-simulator-cqjo5l（游戏在 dnd/ 目录下，一切以这个分支为准）

请先做三件事：

1. 读 `dnd/docs/collab/README.md`（协作总则）、`dnd/docs/collab/TASKS.md`（任务卡）和 `dnd/docs/collab/CAMPAIGNS.md`（要新写的六个剧本）。
2. 读 `dnd/docs/design/REWRITE_HISTORY.md`（改写历史总纲）和 `dnd/docs/research/README.md`（现有资料的说明）。
3. 告诉我：你能不能克隆这个仓库并运行 Node.js，能不能联网查 Anbennar 维基和模组的公开仓库。

你的任务卡是 R（资料档案）、C（图鉴）、Q（通读挑错）。有余力时我也会给你卡 W（写场景文件）。我每次发给你一张卡，写明是哪个剧本。没有收到任务卡以前不要动笔。

最要紧的三条规矩：

- **资料要有出处。** 每条事实写明来自维基的哪一页，或者模组的哪个文件。模组文本高于维基。没查到就写“未查到”，不要编。自己的推断标明“推断”。
- **译名先查词表。** `dnd/docs/research/11_zh_glossary.json` 里有约 3800 条现成的译名，没有的照 `11_zh_glossary.md` 第 4 节的规则定名。写法以词表和现有剧本为准，例如东洲、烟州、仙界、命令秩序、贾德教、太阳精灵。烟州不写作烟洲，布西拉尔不写作布希拉尔。
- **通读时只挑确实有问题的地方。** 你当的是一个没读过设定、第一次玩的读者。不挑个人的风格偏好，不重写全文，只列问题，不改稿。

读完以后，请用五句话复述这个项目里资料员和通读员各自要做到什么，再回答上面第 3 点。
