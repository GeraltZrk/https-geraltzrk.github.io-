# 资料包说明

这个压缩包给不能联网克隆仓库的协作者用。它是仓库的快照，外加当前任务要用的原始资料。解压以后有两个目录：

- `dnd/`：仓库里的游戏目录，去掉了图片。文档在 `dnd/docs/`，检查工具在 `dnd/tools/`，剧本数据在 `dnd/js/data/scenarios/`。文档里写的路径都以这个目录为准。
- `sources/`：原始资料。`sources/<剧本id>/eu4/` 是 EU4 模组仓库里的文件，目录结构和模组仓库一样。`sources/<剧本id>/wiki/` 是 Anbennar 维基的页面，每页一个 `.wiki` 文件，第一行是页名。

## 先读什么

1. `dnd/docs/collab/README.md`（总则）、`dnd/docs/collab/TASKS.md`（任务卡）、`dnd/docs/collab/CAMPAIGNS.md`（六个新剧本）。
2. `dnd/docs/design/REWRITE_HISTORY.md`（改写历史总纲）和 `dnd/docs/research/README.md`（现有资料的说明）。
3. 你领到的任务卡上“要读的文件”。

## 怎么用工具

在 `dnd/` 目录下运行。只需要 Node.js 18 以上，不用安装依赖。

```bash
node tools/check-part.mjs <剧本id> <场景文件>      # 检查一个场景文件
node tools/wf/render.mjs <剧本id> <输出目录>       # 生成阅读稿
node tools/validate.mjs <剧本id>                  # 检查整个剧本
```

## 出处怎么写

- 引用 `sources/` 里的模组文件时，写它在模组仓库里的相对路径，例如 `[eu4: localisation/anb_rending_l_english.yml]`，不带 `sources/s1751/eu4/` 这一段。
- 引用维基页面写 `[wiki: 页名]`。
- 资料包里没有的模组文件，你读不到原文，就只引维基，并在档案第 8 节注明“未对照模组”。需要哪个文件，可以列给项目主人，由 Claude 补进下一个资料包。

## 怎么交付

按总则第 5 节的方式 B：生成完整的文件交给项目主人。能在本地运行检查工具的，把输出贴进交付说明。
