<div class="perspective-contents" role="navigation" aria-label="本页目录">
  <strong>本页目录</strong>
  <ul>
    <li><a href="#image-1-meet-the-different-types-zh">图 1：认识几种不同的内存与存储</a></li>
    <li><a href="#why-does-hbm-matter-so-much-for-ai-zh">为什么 HBM 对 AI 如此重要？</a></li>
    <li><a href="#image-2-put-them-together-inside-an-ai-factory-zh">图 2：把它们放进一座 AI 工厂里</a></li>
  </ul>
</div>

上一篇文章里，我探讨了 AI 背后的各类处理器。这一次，我们来看看支撑它们运转的内存与存储体系。

## 📷 图 1：认识几种不同的内存与存储
{: #image-1-meet-the-different-types-zh }

{% include perspective-figure.html src="/assets/blog/ai-jargon-101/ai-memory-and-storage.jpg" alt="对比 SRAM、HBM、DDR、NAND 闪存与 SSD 存储。" caption="SRAM、HBM、DDR、NAND 闪存与 SSD 各自的角色" %}

- **SRAM** — 集成在处理器内部、容量小但速度极快的内存，用作缓存（cache）和本地工作缓冲区。
- **HBM** — 高带宽内存（High Bandwidth Memory）：将多层 DRAM 堆叠并紧挨加速器封装在一起，为计算引擎源源不断地输送海量数据。
- **DDR** — 广泛用于服务器和 PC 中 CPU 的主工作内存。
- **NAND 闪存（NAND flash）** — 断电后仍能保留数据的存储技术。
- **SSD** — 由 NAND 闪存、主控芯片和固件共同构成的完整存储设备。

一个实用的区分：**NAND 是器件，SSD 是成品设备。**

## 🔍 为什么 HBM 对 AI 如此重要？
{: #why-does-hbm-matter-so-much-for-ai-zh }

一颗强大的 GPU 既需要足够大的内存来装下工作数据，也需要足够高的带宽来快速读写这些数据。

HBM 在紧邻处理器的位置提供了极宽的数据通道。尽管它并非 AI 或 GPU 专属，但在 AI 加速器和高性能计算领域得到了极为广泛的应用。

**在相同数值精度下，越大的模型通常需要越多的内存。** 训练阶段还需要额外空间来存放梯度、优化器状态和中间计算结果；而在推理阶段，更长的上下文窗口和更高的并发请求同样会推高内存需求。

HBM 在制造层面也存在取舍。美光（Micron）曾指出，**在相同制程节点下，生产同等比特数（bits）的 HBM3E 所需的晶圆产能大约是 DDR5 的三倍。** 这里比较的是制造端的产能消耗，而非与 SRAM 的对比或零售价格。

**叠加激增的 AI 需求，更高的晶圆消耗也在推高整个 DRAM 市场的供应紧张。** 随着厂商把更多产能倾斜给 HBM，留给服务器、PC 和智能手机常规内存的产能就相应减少。当然，HBM 需求只是因素之一，其他内存产品的需求增长以及晶圆厂扩产限制同样在起作用。

## 📷 图 2：把它们放进一座 AI 工厂里
{: #image-2-put-them-together-inside-an-ai-factory-zh }

{% include perspective-figure.html src="/assets/blog/ai-jargon-101/memory-inside-an-ai-factory.jpg" alt="展示模型训练过程中，数据如何在存储系统、CPU 内存、GPU HBM 和片上 SRAM 之间流动。" caption="数据在 AI 训练系统中的流动路径" %}

想象一下训练一个模型的过程：

1. 可选的 **HDD 机械硬盘存储** 用于存放海量数据集和备份，在需要时将活跃数据调度到更高速的存储层。
2. **网络闪存与本地 SSD** 负责提供数据集和模型文件。
3. **CPU 与 DDR 内存** 负责数据预处理与整体任务协调。
4. 数据进入 **GPU HBM**，模型权重和工作数据就驻留在这里。
5. **片上 SRAM** 将高频访问的数据留在紧贴计算单元的位置。
6. 训练检查点（checkpoints）再被写回持久化存储中。

在支持 GPU Direct Storage 的路径下，数据可以直接从存储传输到 GPU 显存，绕过 CPU 内存的中转缓冲。

作为嵌入式软件与传感器出身的工程师，我深知内存约束会如何深刻塑造整个系统。AI 基础设施，正是把同样的挑战放大到了截然不同的量级。

**容量决定能装下多少，带宽决定搬运有多快——两者对 AI 都至关重要。**

#AIJargon101 #AIInfrastructure #HBM #Semiconductors #DataCenters

[LinkedIn 原文](https://www.linkedin.com/posts/caleb-liu-6a361011a_aijargon101-aiinfrastructure-hbm-activity-7505630351818526720-FJjq)
