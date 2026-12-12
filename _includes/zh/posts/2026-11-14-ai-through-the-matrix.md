<div class="perspective-contents" role="navigation" aria-label="本页目录">
  <strong>本页目录</strong>
  <ul>
    <li><a href="#ai-model-the-brain-zh">AI 模型 = 大脑</a></li>
    <li><a href="#training-building-those-capabilities-zh">训练 = 习得这些能力</a></li>
    <li><a href="#inference-our-daily-use-of-ai-zh">推理 = 我们日常使用 AI</a></li>
    <li><a href="#rag-the-mission-briefing-zh">RAG = 任务简报</a></li>
    <li><a href="#mcp-the-standard-connector-zh">MCP = 标准连接器</a></li>
    <li><a href="#skills-the-mission-playbooks-zh">Skills = 任务操作手册</a></li>
    <li><a href="#ai-agent-neo-on-a-mission-zh">AI 智能体 = 执行任务的尼奥</a></li>
  </ul>
</div>

“我会功夫了。（I know kung fu.）”

这一幕让下载一项新技能看起来轻而易举。但它也引出了一个很有价值的问题：学会一项能力、运用这项能力，以及借助外力完成一项任务，这三者之间究竟有什么区别？

下面我就以尼奥（Neo）为向导，把这些概念串联起来。

{% include perspective-figure.html src="/assets/blog/ai-jargon-101/ai-through-the-matrix.jpg" alt="用《黑客帝国》来解释 AI。信息图对比了预训练、后训练和推理，随后将 RAG 比作任务简报、MCP 比作标准连接器、Skills 比作操作手册，并将 AI 智能体比作执行任务的人。" caption="用《黑客帝国》理解 AI 模型、训练、推理与智能体" %}

## 🧠 AI 模型 = 大脑
{: #ai-model-the-brain-zh }

把模型想象成尼奥的“大脑”，里面存储着通过训练习得的各种能力。

## 🥋 训练 = 习得这些能力
{: #training-building-those-capabilities-zh }

训练大致分为两个阶段：

- 预训练（Pre-training）：通识教育——从海量数据中学习语言、知识与规律。
- 后训练（Post-training）：专项演练与指导——就像和墨菲斯（Morpheus）对练，通过示例与反馈不断精进。

这两个阶段都会更新模型学到的参数，也就是“权重（weights）”。

## 💬 推理 = 我们日常使用 AI
{: #inference-our-daily-use-of-ai-zh }

尼奥在执行任务时施展自己的本领；而我们则用训练好的模型来回答问题、编写代码或分析信息。

无论你是通过订阅制应用聊天，还是通过 API 调用模型，本质上都在使用**推理（Inference）**。在这个过程中，模型的权重通常保持不变。

## 📚 RAG = 任务简报
{: #rag-the-mission-briefing-zh }

想象一下坦克（Tank）找到相关的大楼结构图，并实时传给尼奥。

检索增强生成（RAG，Retrieval-Augmented Generation）会将公司文档、书籍或网页中的相关信息引入模型上下文，辅助模型作答，而无需重新训练模型。

## 🔌 MCP = 标准连接器
{: #mcp-the-standard-connector-zh }

想象一个通用接口，把尼奥的后勤支援系统与各类数据库和装备连接起来。

模型上下文协议（MCP，Model Context Protocol）为 AI 应用提供了一种标准化的方式，用于连接外部数据源和工具。

## 📋 Skills = 任务操作手册
{: #skills-the-mission-playbooks-zh }

一份救援清单会说明执行任务的具体步骤。类似地，Agent Skills 将可复用的指令、脚本和资源打包在一起。

Skill 负责指导怎么做，智能体负责去执行。

## 🛠️ AI 智能体 = 执行任务的尼奥
{: #ai-agent-neo-on-a-mission-zh }

给系统设定一个目标，并配齐合适的工具。它就能自主规划步骤、采取行动、检查结果并动态调整：

**规划（Plan）→ 执行（Act）→ 检查（Check）→ 调整（Adapt）**

模型负责决策，工具负责执行动作，智能体负责统筹协调整个流程。

关于“学会功夫”那一幕，还有一个细节值得注意：直接下载一项已经学成的技能，更接近于**部署已训练好的能力**，而不是训练本身。同样，加载一份 Skill 操作手册也不会自动改写模型的大脑。

这些概念环环相扣：通过训练获得能力，通过推理加以运用，再借助信息、连接、工具与操作手册协同完成任务。

下一期你想看我用哪部电影来解释哪个 AI 术语？

#AIJargon101 #ArtificialIntelligence #AIAgents #RAG #MCP

[LinkedIn 原文](https://www.linkedin.com/posts/caleb-liu-6a361011a_aijargon101-artificialintelligence-aiagents-share-7503444254946410496-G_lY/)
