<div class="perspective-contents" role="navigation" aria-label="本页目录">
  <strong>本页目录</strong>
  <ul>
    <li><a href="#ml-machine-learning-zh">ML — 机器学习</a></li>
    <li><a href="#dl-deep-learning-zh">DL — 深度学习</a></li>
    <li><a href="#rl-reinforcement-learning-zh">RL — 强化学习</a></li>
    <li><a href="#rsi-recursive-self-improvement-zh">RSI — 递归自我改进</a></li>
  </ul>
</div>

上一篇文章里，我探讨了 AI 背后的各类处理器。这一次，我们来看看 AI 是如何学习的——以及它未来可能如何帮助自己不断变强。

这几个词经常同时出现，但它们描述的其实是不同层面的概念。

{% include perspective-figure.html src="/assets/blog/ai-jargon-101/ml-dl-rl-and-rsi.jpg" alt="图解机器学习、深度学习、强化学习和递归自我改进。" caption="理解 AI 如何学习与进化的四个视角" %}

## 📚 ML — 机器学习（Machine Learning）
{: #ml-machine-learning-zh }

从数据和经验中学习规律或行为的广义理念。

比如，一个系统通过阅读历史邮件来学会识别垃圾邮件。

## 🕸️ DL — 深度学习（Deep Learning）
{: #dl-deep-learning-zh }

ML 的一个分支，利用包含很多层的神经网络来学习复杂模式。

它驱动了图像识别、语音处理和大语言模型等诸多能力。

## 🎯 RL — 强化学习（Reinforcement Learning）
{: #rl-reinforcement-learning-zh }

ML 中的一种方法，让系统通过试错学会哪些动作能获得更高的奖励。

想象一台机器人在反复练习动作，每当保持平衡或成功抵达目标时就会获得奖励。

DL 和 RL 可以结合使用：**深度强化学习（Deep RL）就是用深度神经网络通过奖励信号来学习策略。**

## 🔄 RSI — 递归自我改进（Recursive Self-Improvement）
{: #rsi-recursive-self-improvement-zh }

指 AI 系统先改进自身，再使用改进后的版本继续进行下一轮自我改进的过程。

想象一个编程智能体先优化自己的工具，对改动进行测试，再用更好的工具进一步改进自己。

“递归”二字是关键：每一次改进都会反过来促成下一次改进。

**我一直在关注的一个趋势，正是向 RSI 的演进。**

AI 正越来越多地被探索作为自身研发的参与者——协助优化代码、工具、实验设计和学习方法。

Sakana AI 的 Darwin Gödel Machine 就是一个研究实例：它会修改自身的编程智能体软件，并在编程基准测试上评估改动效果。

这是一种有边界的自我改进演示，并不意味着系统可以无限制地自我提升，也不代表每次改动都会变得更好。

在我看来，**提出改进、验证改进并在此基础上持续迭代**的能力将会变得越来越重要。可靠的评估体系，与提出新想法本身同等关键。

有一个区分值得记住：**ML 是大伞；DL 和 RL 可以结合；RSI 则是一种可能运用到它们的自我改进过程。**

因此，这并不是一条 RSI 取代 ML、DL 或 RL 的简单时间线，而是在 AI 系统的开发方式中引入了另一层反馈闭环。

如果每一次改动都必须通过独立测试，你会放心让 AI 自己改进自己的软件吗？

研究示例：<https://sakana.ai/dgm/>

#AIJargon101 #MachineLearning #DeepLearning #ReinforcementLearning #RecursiveSelfImprovement

[LinkedIn 原文](https://www.linkedin.com/posts/caleb-liu-6a361011a_aijargon101-machinelearning-deeplearning-activity-7505423874449276928-O4oF)
