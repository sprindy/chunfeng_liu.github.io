<div class="perspective-contents" role="navigation" aria-label="本页目录">
  <strong>本页目录</strong>
  <ul>
    <li><a href="#inference-cost-zh">推理成本越来越低</a></li>
    <li><a href="#choosing-a-model-zh">最好的模型取决于具体任务</a></li>
    <li><a href="#frontier-models-zh">前沿模型的横向对比</a></li>
    <li><a href="#model-adoption-zh">使用数据告诉我们什么</a></li>
  </ul>
</div>

今天，很高兴宣布一个新系列：**AI 五层架构蛋糕（The Five-Layer AI Cake）🍰**

我们先从**第 4 层 —— 模型：AI 的“大脑” 🧠**讲起。

芯片提供算力，而模型将算力转化为实际能力——理解语言、编写代码、解读图像，以及对物理世界建模。

本文聚焦于**语言模型（Language Models）**。有四个趋势尤为突出：

## 推理成本越来越低
{: #inference-cost-zh }

斯坦福《2025 AI Index》报告显示，2022 年 11 月至 2024 年 10 月间，在 MMLU 基准上达到 GPT-3.5 水平的价格从**每百万 token 20 美元降至 0.07 美元**——**便宜了 280 倍以上**。

这里比较的是不同模型达到同一性能门槛的成本，而非追踪单一模型的降价幅度。

更便宜的 AI 会催生更多应用和更高频的使用。这正呼应了**杰文斯悖论（Jevons paradox）**：效率提升所激发的额外需求，反而可能推高总体的资源消耗。

**单位成本的下降，完全可以与基础设施需求的持续增长并存。**

{% include perspective-figure.html src="/assets/blog/five-layer-ai-cake/models-1.jpg" alt="2022 年至 2026 年公开报道的推理价格与成本趋势，以及用量增长和分析师预测。" caption="推理成本下降、需求增长与未来展望" %}

## 最好的模型取决于具体任务
{: #choosing-a-model-zh }

智能水平、输出速度与单次任务成本是三个不同的维度。在推理榜单上名列前茅的模型，面对常规工作时未必是最快或最划算的选择。

对企业来说，真正有价值的问题是：**哪款模型能在可接受的成本和响应时间内，交付所需的质量？**

{% include perspective-figure.html src="/assets/blog/five-layer-ai-cake/models-3.jpg" alt="Artificial Analysis 柱状图，对比各模型的智能评分、输出速度与单次任务成本。" caption="Artificial Analysis 针对智能、速度与单次任务成本的基准测试" %}

## 前沿模型的横向对比
{: #frontier-models-zh }

下面的基准快照显示，在所列模型中**美国实验室依然处于领先地位**，而**中国模型的竞争力正在迅速提升**。

{% include perspective-figure.html src="/assets/blog/five-layer-ai-cake/models-2.jpg" alt="Artificial Analysis 折线图，展示 14 家模型开发商的基准得分随时间的变化。" caption="截至 2026 年 9 月的前沿语言模型基准得分" %}

## 使用数据告诉我们什么
{: #model-adoption-zh }

OpenRouter 的任务支出图表展示了用户在写作、编程、智能体与数据任务上的付费流向。它反映的是实际使用偏好，但并不能直接证明用得最多的模型在技术上就是最强的。

{% include perspective-figure.html src="/assets/blog/five-layer-ai-cake/models-4.jpg" alt="OpenRouter 在通用、编程、智能体与数据任务上的支出份额分布。" caption="OpenRouter 按任务划分的支出分布（2026 年 9 月）" %}

**我的观察**：美国实验室在前沿能力上依然强势，而中国开源权重（open-weight）模型正在快速缩小能力差距，并赢得越来越多采用。

但 **token 份额和营收份额是两回事**。Menlo 对 2025 年企业级 LLM API 市场的估算显示，Anthropic 占 **40%**，OpenAI 占 **27%**——**两者合计达 67%**。需要注意的是，这只是针对企业级市场的专项估算，并非全球 AI 营收份额。

对于正在落地 AI 的企业来说，**针对具体任务选择并评估最合适的模型**，远比盲目追逐单一排行榜更重要。

在为你的工作挑选 AI 模型时，你最看重哪一点：**质量、速度、成本、生态与集成、安全与可靠性、数据隐私，还是部署可控性？**

#AIJargon101 #AIModels #AIInfrastructure #GenerativeAI

[LinkedIn 原文](https://www.linkedin.com/posts/caleb-liu-6a361011a_aijargon101-aimodels-aiinfrastructure-ugcPost-7507442108442697728-I0v8/)
