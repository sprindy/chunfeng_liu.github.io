---
layout: article
title: "The Five-Layer AI Cake — Layer 2 | Chips"
date: 2026-12-03 21:30:00 +0800
series: five-layer-ai-cake
topic: The Five-Layer AI Cake
reading_layout: true
reading_label: The Five-Layer AI Cake · Layer 2
reading_title: Chips
description: "How computation, connection, and memory work together in AI accelerators."
title_zh: "AI 五层架构蛋糕 — 第二层 | 芯片"
topic_zh: "AI 五层架构蛋糕"
reading_label_zh: "AI 五层架构蛋糕 · 第二层"
reading_title_zh: "芯片"
description_zh: "计算、互联与内存如何在 AI 加速器中协同工作。"
zh_include: "zh/posts/2026-12-03-five-layer-ai-cake-chips.md"
---

**When an AI assistant writes its next word, what are the chips actually doing?**

I used to look at AI chips mainly through the processor: NVIDIA GPU, AMD GPU, or Google TPU. My embedded-systems experience taught me to ask two more questions. Where does the processor get its data? And when several chips share the work, how long do they spend waiting for one another?

That’s how I break down Layer 2 of the AI cake: **computation performs the calculations, connection moves data between chips, and memory holds and supplies the data.**

| Computation | Connection | Memory |
|---|---|---|
| **Who does the math?** | **How do chips work together?** | **How does data reach the processor?** |
| NVIDIA GPUs, AMD Instinct GPUs, Google TPUs, and AWS custom accelerators | NVIDIA NVLink and ConnectX, Broadcom Ethernet switches, and Marvell optical connectivity | High-bandwidth memory and other DRAM from SK hynix, Samsung, and Micron |
| Watch compute throughput at the precision your model uses. | Watch bandwidth and latency as you add chips. | Watch capacity and memory bandwidth. |

![Accelerator modules on an engineering test bench.]({{ '/assets/blog/five-layer-ai-cake/accelerator-test-bench.jpg' | relative_url }})

*An accelerator test bench. Running the same model on different hardware helps reveal which component limits performance. AI-generated illustration.*

## 1. Computation — Who does the math?

Imagine asking an AI assistant to summarize a report. To produce each new token, the model repeatedly multiplies large arrays of numbers. There are several ways to do that work.

**NVIDIA and AMD offer programmable GPUs.** NVIDIA pairs its GPUs with CUDA and optimized libraries such as cuBLAS. AMD pairs its Instinct GPUs with ROCm. For a team with years of custom CUDA code, moving to another GPU means testing and adapting that software. For a team starting fresh, the more useful comparison is how well each platform runs its model. [NVIDIA cuBLAS](https://developer.nvidia.com/cublas) · [AMD ROCm](https://rocm.docs.amd.com/)

**Google and AWS also design custom AI chips.** Google’s Tensor Processing Unit, or **TPU**, is one example of an **ASIC** (application-specific integrated circuit). Its matrix units are built around calculations common in machine learning. AWS takes another approach with **Trainium** for workloads including training and **Inferentia** for inference. Its Neuron software helps developers run models on those chips. [Google Cloud TPU](https://docs.cloud.google.com/tpu/docs/intro-to-tpu) · [AWS Neuron](https://aws.amazon.com/ai/machine-learning/neuron/)

## 2. Connection — What happens when one chip needs another?

Now imagine splitting the model across several GPUs. One GPU finishes its calculation, but the next step needs a result from a neighboring GPU. Until that result arrives, some of the compute capacity you paid for sits idle.

The connections operate at different distances. **NVIDIA NVLink** connects GPUs directly or through switches. **ConnectX** network adapters connect servers to a network, **Broadcom** supplies Ethernet switch chips that direct traffic, and **Marvell** supplies components for optical links that carry data over fiber. These technologies solve different parts of the same problem: getting the right result to the next processor in time.

## 3. Memory — Can the chip get the numbers fast enough?

A 70-billion-parameter model provides a useful sense of scale. At two bytes per parameter, its weights alone occupy about **140 GB**, before accounting for the conversation history or working space. An AMD Instinct MI300X has **192 GB of HBM3**. That gives us a concrete first check: the weights fit on one accelerator. [AMD Instinct MI300X specifications](https://instinct.docs.amd.com/projects/system-acceptance/en/latest/gpus/mi300x.html)

Then comes a different question. **Capacity** tells us how much fits. **Bandwidth** tells us how quickly the processor can read it. A model can fit comfortably in memory and still generate tokens slowly if the processor spends much of its time waiting for weights to arrive. That’s why memory suppliers such as **SK hynix, Samsung, and Micron** belong in the AI chip conversation alongside the accelerator designers.

![A central compute die flanked by stacks of memory on an accelerator package.]({{ '/assets/blog/five-layer-ai-cake/chip-package.jpg' | relative_url }})

*The central compute die and surrounding memory stacks show why computation and memory are worth studying together. AI-generated illustration.*

**My takeaway:** When I see a new chip announcement, I read three numbers together: peak compute, chip-to-chip bandwidth, and memory capacity. Then I ask one practical question: **for the model I want to run, what will the chip spend its time waiting for?**

#FiveLayerAICake #AIChips #Semiconductors #AIInfrastructure
