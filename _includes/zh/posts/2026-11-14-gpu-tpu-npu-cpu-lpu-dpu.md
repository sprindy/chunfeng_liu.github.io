<div class="perspective-contents" role="navigation" aria-label="本页目录">
  <strong>本页目录</strong>
  <ul>
    <li><a href="#cpu-the-orchestrator-zh">CPU — 总指挥</a></li>
    <li><a href="#gpu-the-parallel-engine-zh">GPU — 并行计算引擎</a></li>
    <li><a href="#tpu-googles-ai-specialist-zh">TPU — Google 的 AI 专用芯片</a></li>
    <li><a href="#npu-the-efficient-ai-engine-zh">NPU — 高能效 AI 引擎</a></li>
    <li><a href="#lpu-groqs-inference-specialist-zh">LPU — Groq 的推理专才</a></li>
    <li><a href="#dpu-the-infrastructure-engine-zh">DPU — 基础设施引擎</a></li>
    <li><a href="#how-do-they-fit-together-zh">它们如何协同工作？</a></li>
  </ul>
</div>

我们常把 AI 模型比作“大脑”，但真正运行这些模型的硬件究竟是什么？

作为嵌入式软件出身的工程师，我觉得把这些处理器看作一支各司其职的团队会更容易理解。

{% include perspective-figure.html src="/assets/blog/ai-jargon-101/gpu-tpu-npu-cpu-lpu-dpu.jpg" alt="对比 CPU、GPU、TPU、NPU、LPU 和 DPU 及其在 AI 系统中各自角色的插画。" caption="CPU、GPU、TPU、NPU、LPU 和 DPU 如何协同工作" %}

## 🧠 CPU — 总指挥
{: #cpu-the-orchestrator-zh }

中央处理器（Central Processing Unit）。

负责运行软件、调度任务以及协调各类加速器；它本身也可以运行 AI 模型。

最擅长：通用计算任务和控制逻辑。

代表产品：Intel Xeon、AMD EPYC。

## 💪 GPU — 并行计算引擎
{: #gpu-the-parallel-engine-zh }

图形处理器（Graphics Processing Unit）。

最初是为图形渲染而设计的，但其大规模并行计算能力同样非常适合 AI 任务。

最擅长：大模型训练与高吞吐量推理。

代表产品：GB300 系统中的 NVIDIA Blackwell Ultra GPU、AMD Instinct MI455X。

## 🧮 TPU — Google 的 AI 专用芯片
{: #tpu-googles-ai-specialist-zh }

张量处理器（Tensor Processing Unit）。

Google 专为神经网络背后的张量计算打造的定制加速器。

最擅长：在 Google 的 AI 生态中进行模型训练与部署服务。

代表产品：Google Cloud TPU。

## 🔋 NPU — 高能效 AI 引擎
{: #npu-the-efficient-ai-engine-zh }

神经网络处理器（Neural Processing Unit）。

专注于以高能效加速神经网络运算——在续航和散热受限的场景下尤为重要。

最擅长：端侧语音、视觉和 AI 助手等本地任务。

代表产品：Apple Neural Engine、高通 Hexagon NPU。

## ⚡ LPU — Groq 的推理专才
{: #lpu-groqs-inference-specialist-zh }

语言处理器（Language Processing Unit）。

这里的 LPU 指的是 Groq 的芯片架构，专为高速、可预测的 AI 推理而设计。

最擅长：低延迟的大语言模型响应。

顺便一提，Groq 和 xAI 的 Grok 不是一回事！

## 🚦 DPU — 基础设施引擎
{: #dpu-the-infrastructure-engine-zh }

数据处理器（Data Processing Unit）。

用于卸载网络、存储和安全相关任务，让系统其他部分能够专注于核心计算。

最擅长：在数据中心里高效地搬运和保护数据。

代表产品：NVIDIA BlueField。

## 它们如何协同工作？
{: #how-do-they-fit-together-zh }

CPU 负责运行编排与调度软件，AI 加速器承担适配的计算负载，DPU 则支撑外围的数据基础设施。

一个云端系统可能会根据架构设计，用 CPU 搭配 GPU、TPU 或 LPU。

这些名称并不是六个界限分明、可以随意互换的类别：有些是通用的处理器大类，有些则是特定厂商的专属架构；一套系统也不需要把这六种全部配齐。

“最擅长”只是一个不错的起点——实际选型还要综合考量模型特点、软件生态支持、内存、功耗与成本。

接下来你想深入了解哪一种“PU”？

#AIJargon101 #AIInfrastructure #Semiconductors #EdgeAI

[LinkedIn 原文](https://www.linkedin.com/posts/caleb-liu-6a361011a_aijargon101-aiinfrastructure-semiconductors-activity-7505285708572409856-oWUU)
