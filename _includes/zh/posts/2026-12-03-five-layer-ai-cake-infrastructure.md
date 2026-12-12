**是什么将成千上万颗 AI 芯片整合成一套高效运转的系统？**

当你向 AI 助手提问时，你看到的是模型返回的回答。而在幕后，服务器在运行模型，网络在高速搬运数据，制冷系统在持续带走热量——这就是 AI 五层架构蛋糕的第三层：基础设施。

![桥架与制冷设备下方成排排列的服务器机架。]({{ '/assets/blog/five-layer-ai-cake/cluster.png' | relative_url }})

*每一台机架内都装有服务器，依赖机房设施提供电力、制冷与网络连接。（配图由 AI 生成。）*

这五层架构依次为：**能源 → 芯片 → 基础设施 → 模型 → 应用**。基础设施承接第二层的硬件芯片，支撑第四层的模型运行，是将单颗芯片转化为可用算力的关键一环。[Jensen Huang’s five-layer framework](https://blogs.nvidia.com/blog/ai-5-layer-cake/)

以下是必须协同运转的五大要素：

- **计算（Compute）**负责承载工作负载。加速器、CPU 与内存协同工作，完成模型训练与推理请求响应。
- **网络（Networking）**让跨服务器的加速器得以高速交换数据。在分布式训练中，网络一旦偏慢，昂贵的芯片就只能彼此干等。
- **存储（Storage）**负责供给训练数据与模型权重，同时保存检查点（Checkpoint），确保漫长的训练任务在意外中断后能够顺利续训。
- **供配电与制冷（Power delivery and cooling）**保障高密度机架稳定运行。机房不仅要把充足电力送到每一台机架，还得及时排走它产生的巨量热量。
- **编排软件（Orchestration software）**决定哪些任务在何时、何地运行，帮助运维团队跨部门共享硬件资源，并持续提升集群利用率。[NVIDIA’s technical overview](https://developer.nvidia.com/blog/building-token-metered-ai-services-on-telco-ai-factories/)

![加速器服务器内部的铜质冷板与冷却液管路。]({{ '/assets/blog/five-layer-ai-cake/cooling.png' | relative_url }})

*流经冷板的冷却液持续将芯片产生的热量带走。（配图由 AI 生成。）*

从嵌入式系统实践中我得到一条深刻体会：**系统瓶颈往往藏在组件之间。** 只有当整套系统都能让加速器保持满载运转时，更快的芯片才有意义。如果芯片在训练过程中把大量时间耗费在等数据或跨服务器同步上，盲目堆砌更多芯片只会徒增成本。

![连接机架式服务器与网络交换机的光纤线缆。]({{ '/assets/blog/five-layer-ai-cake/network.png' | relative_url }})

*训练期间，加速器需要通过网络频繁交换梯度与参数更新；连接偏慢就会导致芯片空等。（配图由 AI 生成。）*

因此，我习惯从两个截然不同的问题来审视基础设施：**面向训练，跑完一次完整任务需要多久？面向推理，在满足用户预期的响应速度与稳定性前提下，处理请求的成本是多少？** 同样的硬件，交给不同的任务，表现与性价比可能大相径庭。

**如果要由你来扩展一项 AI 服务，你会最先去哪里排查第一个瓶颈？**

#FiveLayerAICake #AIInfrastructure #DataCenters #CloudComputing
