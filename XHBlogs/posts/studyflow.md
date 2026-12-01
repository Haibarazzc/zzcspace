---
title: "StudyFlow：一个会跟着你调整节奏的 AI 学习技能"
date: "2026-12-01 19:33:00"
description: "我做了一个开源 Agent Skill，帮你理解难懂的概念、按目标制定学习路线，也能和你一起精读书籍和论文。"
cover: "/images/studyflow-cover.webp"
tags: ["ai-agent", "开源", "学习"]
---

听懂了一个例题，换个问法却还是卡住，这时候再看一遍原解法，往往也不知道自己漏了哪一步。我做了 **StudyFlow**，想让 AI 在这种时候换个例子，帮你找出卡住的地方，也能在你想系统学一门东西时，陪你从第一小节开始。

StudyFlow 采用开放的 Agent Skills 格式。把它装进支持该格式的 AI 客户端，就能让客户端在需要时按这套规则讲解、安排练习或带你读资料。核心教学规则用 Markdown 编写，无需额外配置 API 或数据库。 [查看 Agent Skills 规范](https://agentskills.io/specification)

## 三种用法，从一句话开始

- **弄懂一个概念。** “我会算导数，但看不懂它为什么是瞬时变化率。能先用速度举个例子吗？” 可以先从平均速度讲起，再把时间间隔缩小。如果你愿意练习，可以接着试一道短题，让 AI 根据你的解法指出具体卡在哪一步。
- **按目标学一门东西。** “我会一点 Python，每天有 20 分钟，想用两周学会清洗和汇总 CSV。” StudyFlow 可以把目标拆成几个能动手验证的阶段，比如先读入表格，再处理空值，最后按类别汇总，并在当前对话开始第一节。
- **精读一份资料。** “这段论文里，作者用了哪些假设？哪个结论依赖它们？” 把相关段落贴进对话，StudyFlow 会区分原文的说法、帮助理解的解释，以及根据原文作出的推断。

学到一半也可以临时改主意。比如说“先暂停学习路线，用一句话回答就好”，或者“这个例子还没懂，换一个”。你可以随时决定讲到哪一步、要不要练习。

## 用一份 Markdown 接着学

如果想下次继续，可以让 StudyFlow 在对话里整理一份 Markdown 学习记录，写下讲过的内容、你独立完成了什么，以及还有哪一步要练。比如，“看过按类别分组汇总的例子”和“能独立写出按月份汇总的代码”是两条不同的记录。

你可以自己保存这份记录，也可以明确指定位置让客户端写入文件。下次想接着学时，把记录贴到新对话即可。

## 安装与试用

从发布页下载并解压安装包，将完整的 `studyflow/` 文件夹放进客户端的技能目录。安装好后，在 Codex 中可以输入 `$studyflow`，在 Claude Code 中输入 `/studyflow`，在 Cursor 中从 `/` 菜单选择 `studyflow`。各平台的目录和分步安装方法见中文说明。 [下载 v1.0.0](https://github.com/Haibarazzc/studyflow/releases/tag/v1.0.0) · [中文安装说明](https://github.com/Haibarazzc/studyflow/blob/main/README.zh-CN.md)

StudyFlow 以 MIT 许可证开源。仓库里也有中文对话示例，可以先看看一段学习对话是怎么展开的。 [GitHub 项目](https://github.com/Haibarazzc/studyflow) · [中文对话示例](https://github.com/Haibarazzc/studyflow/blob/main/examples/zh-CN.md)
