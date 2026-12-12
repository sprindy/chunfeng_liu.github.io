---
title: How AI Agents Are Changing Finance Workflows
description: The Agentic Shift in Finance · Agentic AI Club · 18 November 2026
series: finance-fintech
title_zh: "AI Agent 如何重塑金融工作流"
description_zh: "金融业的 Agentic 转型 · Agentic AI Club · 2026 年 11 月 18 日"
zh_include: "zh/posts/2026-11-25-how-ai-agents-are-changing-finance-workflows.md"
---
![Event poster for The Agentic Shift in Finance]({{ '/assets/images/agentic-shift-finance/poster.webp' | relative_url }})

*Event recap by Chunfeng (Caleb) Liu*

### Topics and speakers

- **[When AI Moves Money](#when-ai-moves-money)** — Payment controls, maker-checker review, auditable records, and a 90-day rollout.
- **[AI Agents in Production at a Regulated Fintech](#ai-agents-in-production)** — Rachiket Arya, Head of AI at Aspire, describes three tiers of autonomy and how Aspire reviews agents used in onboarding and engineering.
- **[ST Engineering AI Orchestration Platform](#st-engineering-ai-orchestration-platform)** — ST Engineering’s Genie Studio connects models, agents, tools, and enterprise data in a shared workflow.
- **[Agentic AI in FSI](#agentic-ai-in-fsi)** — Akash Kumar, Lead Solution Engineer for AI Applications in FSI at Microsoft, shares his field perspective on moving from experiments to controlled financial workflows.

## When AI moves money

**When AI Moves Money** explains how financial institutions can safely move from passive chatbots to AI agents that execute real transactions.

### The core problem

In the benchmark presented during the session, agents succeeded about 61% of the time on a single run. Only about 25% of tasks succeeded across all eight trials. That reliability gap makes unconstrained AI unsafe for financial operations.

### Four architectural rules

1. **Code Outside, AI Inside.** Keep core payment rails, ledgers, and sanctions checks in code. Use AI for bounded investigative tasks such as parsing bills or assembling dispute evidence.
2. **Maker-Checker AI.** An Analyst agent builds the case. A separate Risk Critic challenges the recommendation and looks for blind spots before approval.
3. **Auditable Memory.** Keep versioned operating procedures, read-only regulations, and time-stamped client facts separate so reviewers can reconstruct what the agent knew at the moment of a decision.
4. **Runtime Traffic-Light Gates.** Screen every proposed action before execution. The session illustrated four outcomes. **AUTO** allows reversible actions under $250. **OBSERVE** adds live risk monitoring for actions under $2,500. **ESCALATE** requires human sign-off for actions over $10,000 or for suspicious activity reports. **DENY** blocks actions that breach the rules.

### 90-day rollout plan

- **Days 1–30 · Shadow Mode.** Run the agent in read-only mode and compare its recommendations with actual decisions.
- **Days 31–60 · Human Co-Sign.** Require a person to approve each action and keep an audit log.
- **Days 61–90+ · Capped Auto-Actions.** Allow the agent to act within preset limits and give operators a switch to stop automated actions immediately.

## AI agents in production

In **AI Agents in Production at a Regulated Fintech**, Rachiket Arya, Head of AI at Aspire, described how the company uses agents across compliance, customer onboarding, and software engineering. The hardest part, he explained, is making an agent’s work auditable. Before a prototype goes into production, the team defines which data it can access, what it can change, and who approves those permissions.

### Three tiers of autonomy

1. **Internal data.** Agents can read internal information through approved tools. Personal data stays out of prompts.
2. **Customer data.** Agents can read customer records after the team masks personally identifiable information, completes an impact assessment, and obtains sign-off from Security and Compliance.
3. **Writes and decisions.** Agents that change records or make decisions require decision logs, a switch that can stop the agent immediately, and recertification every six months.

### How a workflow reaches production

1. **Build.** Anyone at Aspire can prototype a workflow in n8n.
2. **Justify.** The owner submits a governance form and explains the expected return on investment.
3. **Publish.** Administrators approve publication, and a review bot triages proposed changes.
4. **Review.** The team checks the return on investment regularly and retires workflows people no longer use.

### Results from onboarding and engineering

**Onboarding.** Aspire splits responsibility for the threshold that determines which cases can be approved automatically. Compliance owns **precision** and tracks how often automatic approvals are correct. Product owns **recall** and tracks how many eligible cases the system approves automatically, so customers avoid unnecessary manual reviews. Both teams have a say in where to set the threshold.

**Engineering.** Aspire reported using **15+ agents** across its development lifecycle. Each repository has a brief for its agent. Agents draft bug fixes, and engineers decide whether to merge them. Arya reported that feedback loops that help agents recover from failures lifted autonomous ticket resolution to **90%+** and reduced the cost per run to **less than half its previous level**.

## ST Engineering AI Orchestration Platform

![ST Engineering presentation slide showing the Genie Studio AI orchestration platform]({{ '/assets/images/agentic-shift-finance/IMG_3091.jpg' | relative_url }})

An AI orchestration platform coordinates agents, models, tools, and data so they can work together across enterprise workflows.

## Agentic AI in FSI

Akash Kumar, Lead Solution Engineer for AI Applications in FSI at Microsoft, described how financial institutions can move from early AI experiments to production systems that carry out work under defined controls.

### Industry trajectory

Kumar outlined three stages of adoption. Chat agents answer questions. Decision-support agents help people choose what to do next. With sufficient evidence and oversight, agents can complete an end-to-end task within limits set by the institution.

### Five lessons from the field

1. **Business first.** Choose a narrow, measurable outcome. Start by supporting human decisions and measure the cost of completing the whole business task, including token usage. Expand autonomy as evidence and trust grow: **Assist → Recommend → Act with approval → Act within bounds.**
2. **Foundation first.** Establish a governed environment from day one, much like a cloud landing zone. Give agents only the permissions they need and access to trusted enterprise information. Provide isolated environments for testing, evaluate performance continuously, and make each step of the workflow observable.
3. **From idea to value.** Integrating an agent into production and operating it over time account for much of the effort. Business and technology teams share responsibility for the outcome. Shared platforms help both teams carry work beyond an isolated, outsourced proof of concept.
4. **Engineering reality.** Calling a language model is straightforward. Predictable behaviour depends on rules enforced in code and clear contracts for what each tool accepts and returns. Add specialist agents only when testing shows that they improve the result.
5. **One team.** Include risk, security, and compliance specialists from the start. They help design the agent’s authority limits, identity controls, and audit records while the workflow is taking shape.

### Core design principle

Build for change. A modular architecture lets teams update models, tools, and controls independently so governance can evolve alongside the technology.

*The ST Engineering summary is provisional.*
