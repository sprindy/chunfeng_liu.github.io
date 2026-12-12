---
title: "Intelligence at Scale: How AI Is Reshaping Industries, Organizations, and Governance"
description: "20261113 NTU–CANAAN Joint Collaboration"
series: technology-it
title_zh: "规模化智能：AI 如何重塑产业、组织与治理"
description_zh: "20261113 南洋理工大学（NTU）与嘉楠科技（CANAAN）联合交流活动"
zh_include: "zh/posts/2026-11-28-ntu-canaan-joint-collaboration.md"
---

**Speaker** Zhang Nangen, Founder, Board Chairman & CEO, CANAAN Creative Global Pte. Ltd.


## AI-native workflows

![Input, Execution, Review, and Output, with feedback looping back to Execution and a path to revise success criteria at Input.]({{ '/assets/images/ntu-canaan/ai-native-workflows.webp' | relative_url }} "AI-native workflows")

- AI performs well on well-defined tasks. Humans still need to set the direction and check throughout the work that the agent is pursuing the right objective.
- One example was AI writing a working operating system from scratch. The broader question is how to redesign workflows so people and agents can work together more efficiently.
- Preserve project data, decisions, and lessons from trial and error so work can continue when you switch models or try different versions of the same model.
- Use local LLMs for sensitive data and cloud models when the task calls for greater capabilities.
- Departmental silos can raise coordination costs. Zhang described a case in which one person working with an agent handled a chip design workflow up to the handoff to the physical design team.
- Git can lower coordination costs by giving people and agents a shared record of what changed and why.

## Risks and failure modes

- AI can amplify mistakes. A poorly chosen constraint can block an entire workflow, so review constraints and give agents clear criteria for when to stop and ask for help.
- In one example, an incorrect formula led to an error that the agent flagged. Investigate the model’s behavior as well as the formula or instructions.
- Save the inputs, outputs, and causes of failures so teams can learn from them and turn them into regression tests.

## Employment and education

- Repetitive work in technology and information sales may decline, while employers place more value on creativity.
- Junior staff can work with senior colleagues to challenge established practices. AI makes it faster to test ideas that teams previously rejected or abandoned.
- The talk also touched on NTU’s role in foundational training and education.

## Human oversight and governance

- AI agents pursue the objectives they are given. Humans need to define what success looks like, what constraints apply, and when an agent should escalate.
- When reviewing AI-generated code, check the intended objective, how the code works, and whether the results meet the acceptance criteria. Define those criteria up front and use tests to verify that the code meets them.
- Use sandboxing to limit what agents can access. For example, an agent can run in an environment with internet access disabled.
- The governance discussion also touched on Liang Wenfeng’s views on AGI and world models, Elon Musk’s remarks on AI overriding human decisions, and the possible role of artificial superintelligence in organizational governance.

## Cloud, edge, and devices

- Use cloud models for difficult reasoning and decisions that require a system-wide view.
- Run local models on edge infrastructure or end-user devices where appropriate. A hybrid setup can assign different parts of a workflow to the cloud or the edge.
