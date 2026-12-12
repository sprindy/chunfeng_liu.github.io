---
layout: article
title: "The Five-Layer AI Cake — Layer 3 | Infrastructure"
date: 2026-12-03 12:00:00 +0800
series: five-layer-ai-cake
topic: The Five-Layer AI Cake
reading_layout: true
reading_label: The Five-Layer AI Cake · Layer 3
reading_title: Infrastructure
description: "What turns thousands of AI chips into one working system?"
title_zh: "AI 五层架构蛋糕 — 第三层 | 基础设施"
topic_zh: "AI 五层架构蛋糕"
reading_label_zh: "AI 五层架构蛋糕 · 第三层"
reading_title_zh: "基础设施"
description_zh: "是什么将成千上万颗 AI 芯片整合成一套高效运转的系统？"
zh_include: "zh/posts/2026-12-03-five-layer-ai-cake-infrastructure.md"
---

**What turns thousands of AI chips into one working system?**

When you ask an AI assistant a question, you see the model’s response. Behind it, servers run the model, networks move data, and cooling systems carry heat away. That’s Layer 3 of the AI cake.

![Rows of server racks beneath cable trays and cooling equipment.]({{ '/assets/blog/five-layer-ai-cake/cluster.png' | relative_url }})

*Each rack houses servers that depend on the facility for power, cooling, and network connections. (AI-generated illustration.)*

The five layers are **energy → chips → infrastructure → models → applications**. Infrastructure connects the hardware in Layer 2 to the models in Layer 4. It’s where individual chips become usable computing capacity. [Jensen Huang’s five-layer framework](https://blogs.nvidia.com/blog/ai-5-layer-cake/)

Here’s what has to work together.

- **Compute** runs the workload. Accelerators, CPUs, and memory work together to train models and serve requests.
- **Networking** lets accelerators exchange data across servers. In distributed training, a slow network can leave expensive chips waiting for one another.
- **Storage** delivers training data and model weights. It also saves checkpoints so a long training run can resume after an interruption.
- **Power delivery and cooling** keep dense racks operating. The facility has to get enough electricity to each rack and remove the heat it produces.
- **Orchestration software** decides which jobs run where and when. It helps operators share hardware across teams and keep more of it in use. [NVIDIA’s technical overview](https://developer.nvidia.com/blog/building-token-metered-ai-services-on-telco-ai-factories/)

![Copper cold plates and coolant tubes inside an accelerator server.]({{ '/assets/blog/five-layer-ai-cake/cooling.png' | relative_url }})

*Coolant flowing through the plates carries heat away from the chips. (AI-generated illustration.)*

My takeaway from working in embedded systems is that **the bottleneck can sit between components**. A faster accelerator only helps if the rest of the system can keep it busy. If chips spend a training run waiting for data or synchronizing across servers, adding more chips may just add cost.

![Fiber cables connecting rack-mounted servers to network switches.]({{ '/assets/blog/five-layer-ai-cake/network.png' | relative_url }})

*Accelerators exchange updates over the network during training. A slow connection can leave chips waiting. (AI-generated illustration.)*

That’s why I look at infrastructure through two different questions. **For training, how long does it take to finish a run? For inference, how much does it cost to serve requests at the speed and reliability users expect?** The same hardware can look very different depending on which job you ask it to do.

**If you were scaling an AI service, where would you look for the first bottleneck?**

#FiveLayerAICake #AIInfrastructure #DataCenters #CloudComputing
