**当 AI 助手敲出下一个词时，芯片内部究竟在发生什么？**

过去我看待 AI 芯片，主要盯着处理器本身：NVIDIA GPU、AMD GPU 还是 Google TPU。但多年的嵌入式系统经验让我养成了多问两个问题的习惯：处理器从哪里获取数据？当多颗芯片协同分担任务时，它们有多少时间花在彼此等待上？

这也是我拆解 AI 五层架构蛋糕第二层的方式：**计算（Computation）负责执行运算，互联（Connection）负责在芯片之间搬运数据，内存（Memory）负责存放并供给数据。**

| 计算（Computation） | 互联（Connection） | 内存（Memory） |
|---|---|---|
| **谁来做运算？** | **芯片之间如何协同？** | **数据如何送到处理器面前？** |
| NVIDIA GPU、AMD Instinct GPU、Google TPU 以及 AWS 自研加速器 | NVIDIA NVLink 与 ConnectX、Broadcom 以太网交换芯片、Marvell 光互联方案 | 来自 SK hynix、Samsung 与 Micron 的高带宽内存（HBM）及其他 DRAM |
| 关注模型所用数值精度下的计算吞吐量。 | 关注扩展芯片数量时的带宽与延迟。 | 关注内存容量与内存带宽。 |

![工程测试台上的加速器模块。]({{ '/assets/blog/five-layer-ai-cake/accelerator-test-bench.jpg' | relative_url }})

*加速器测试台。在不同硬件上运行同一个模型，有助于看清究竟是哪个环节限制了性能。配图由 AI 生成。*

## 1. 计算 — 谁来做运算？

想象一下，你让 AI 助手总结一份报告。为了生成每一个新的 Token，模型都要反复对庞大的数值矩阵做乘法运算。完成这项计算有多种技术路线。

**NVIDIA 和 AMD 提供可编程 GPU。** NVIDIA 将 GPU 与 CUDA 及 cuBLAS 等高度优化的函数库绑定；AMD 则为其 Instinct GPU 配套了 ROCm。对于积累了多年定制 CUDA 代码的团队来说，迁移到其他 GPU 意味着需要重新测试与适配软件栈；而对于从零起步的团队，更务实的做法是直接对比各平台运行自身模型的实际表现。[NVIDIA cuBLAS](https://developer.nvidia.com/cublas) · [AMD ROCm](https://rocm.docs.amd.com/)

**Google 和 AWS 也自研专用 AI 芯片。** Google 的张量处理单元（**TPU**）是 **ASIC**（专用集成电路）的典型代表，其矩阵计算单元专门围绕机器学习中常见的运算而打造。AWS 则走了另一条路：用 **Trainium** 承担包括训练在内的工作负载，用 **Inferentia** 专注推理，并通过 Neuron 软件栈帮助开发者在这些芯片上运行模型。[Google Cloud TPU](https://docs.cloud.google.com/tpu/docs/intro-to-tpu) · [AWS Neuron](https://aws.amazon.com/ai/machine-learning/neuron/)

## 2. 互联 — 当一颗芯片需要另一颗芯片时，会发生什么？

现在设想把模型切分到多颗 GPU 上运行。一颗 GPU 算完了自己的部分，但下一步需要相邻 GPU 的计算结果。在结果送达之前，你花钱买来的部分算力就只能空转等待。

互联技术覆盖了不同的传输距离。**NVIDIA NVLink** 负责 GPU 之间的直连或通过交换机互联；**ConnectX** 网卡将服务器接入网络；**Broadcom** 提供调度流量的以太网交换芯片；**Marvell** 则提供用于光纤链路传输数据的光通信组件。这些技术共同解决同一个核心问题：把正确的计算结果及时送达下一颗处理器。

## 3. 内存 — 芯片获取数据的速度够快吗？

一个 700 亿参数（70B）的模型能帮我们建立直观的体量感。按每个参数占 2 字节计算，仅模型权重本身就需要大约 **140 GB** 空间，这还不算对话上下文和运行时的工作空间。一颗 AMD Instinct MI300X 配备 **192 GB HBM3**，这给了我们第一道明确检验：模型权重可以完整装进单颗加速器。[AMD Instinct MI300X specifications](https://instinct.docs.amd.com/projects/system-acceptance/en/latest/gpus/mi300x.html)

但紧接着就是另一个问题：**容量（Capacity）**决定装不装得下，**带宽（Bandwidth）**决定处理器读得有多快。哪怕模型在内存里放得绰绰有余，只要处理器大部分时间都在等权重数据送过来，Token 生成速度依然会很慢。正因如此，**SK hynix、Samsung 和 Micron** 等内存厂商，完全应当与加速器设计公司一起，放在 AI 芯片版图的核心位置来讨论。

![加速器封装上由多组高带宽内存堆栈环绕的中央计算芯片。]({{ '/assets/blog/five-layer-ai-cake/chip-package.jpg' | relative_url }})

*中央计算芯片与周围环绕的内存堆栈，直观说明了为什么计算与内存必须放在一起看。配图由 AI 生成。*

**我的收获：** 每当看到新芯片发布时，我会把三个数字放在一起看：峰值算力、芯片间互联带宽，以及内存容量。然后再问一个务实的问题：**对于我要跑的模型，这颗芯片究竟会把时间花在等什么上？**

#FiveLayerAICake #AIChips #Semiconductors #AIInfrastructure
