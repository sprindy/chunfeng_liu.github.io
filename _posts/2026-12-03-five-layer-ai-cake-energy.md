---
layout: article
title: "The Five-Layer AI Cake — Layer 1 | Energy"
date: 2026-12-03 22:00:00 +0800
series: five-layer-ai-cake
topic: The Five-Layer AI Cake
reading_layout: true
reading_label: The Five-Layer AI Cake · Layer 1
reading_title: Energy
description: "The chips have arrived. Can the grid deliver enough power to switch them on?"
title_zh: "AI 五层架构蛋糕 — 第一层 | 能源"
topic_zh: "AI 五层架构蛋糕"
reading_label_zh: "AI 五层架构蛋糕 · 第一层"
reading_title_zh: "能源"
description_zh: "芯片已经到位，电网能提供足够的电力把它们点亮吗？"
zh_include: "zh/posts/2026-12-03-five-layer-ai-cake-energy.md"
---

**Imagine the servers have arrived, the racks are installed, and the model is ready. How many racks can you actually switch on?**

Start at the electricity meter. A data center has to power its chips, memory, networking, and cooling at the same time. In the five-layer AI cake — **energy → chips → infrastructure → models → applications** — the first layer sets a physical limit on what the others can do.

## Supply — How much electricity does the site need?

Suppose a site draws **10 megawatts (MW)** continuously. MW measures power at a moment in time. Over 24 hours, the site consumes **240 megawatt-hours (MWh)** of energy. The electricity bill depends partly on how much energy it uses. The grid connection must also handle the power it draws at its busiest moment.

Where those MWh come from matters too. Solar and wind output varies with the weather and time of day. A site that runs through the night depends on whatever combination of generation, grid imports, and stored energy is available in those hours. [IEA research on energy and AI](https://www.iea.org/reports/key-questions-on-energy-and-ai)

## Delivery — Can the power reach this site?

A region can generate enough electricity over a year and still have too little grid capacity at the location where a new data center wants to connect. Transmission lines carry power over distance. At the substation, transformers change the voltage so power can travel onward to the facility. If the connection needs an upgrade, its completion date can determine when the servers start earning revenue. [IEA analysis of grid capacity and connection queues](https://www.iea.org/reports/electricity-2026/grids)

![Data center beside a substation with transformers and incoming transmission lines.]({{ '/assets/blog/five-layer-ai-cake/grid-connection.png' | relative_url }})

*Follow the route from the transmission towers on the right, through the substation, to the data center. AI-generated illustration.*

## Continuity — What happens when the grid supply drops?

An uninterruptible power supply (UPS) can draw on batteries to keep critical equipment running while the facility switches to another supply. Battery sizing brings us back to MW and MWh. Supporting a **10 MW critical load for six minutes** takes **1 MWh of usable energy** before losses and reserve margins. The system also needs to deliver the full **10 MW** immediately.

![Battery cabinets and electrical equipment in a data center UPS room.]({{ '/assets/blog/five-layer-ai-cake/backup-power.png' | relative_url }})

*These cabinets illustrate how stored energy can bridge a short interruption. The load and the required backup time determine how much storage is needed. AI-generated illustration.*

**My takeaway:** In embedded engineering, I learned to start with the power budget. I’d ask the same questions about an AI campus before counting its GPUs: **How many megawatts can the site draw, on what date, and how much of that power reaches the computing equipment?** Those answers turn a proposed chip purchase into a realistic deployment plan.

[Next in the series — Layer 2: Chips]({{ '/blog/five-layer-ai-cake-chips/' | relative_url }})
