---
title: How AI Agents Are Changing Finance Workflows
description: The Agentic Shift in Finance · Agentic AI Club · 18 November 2026
series: finance-fintech
---
![Event poster for The Agentic Shift in Finance]({{ '/assets/images/agentic-shift-finance/poster.webp' | relative_url }})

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

Putting agents into everyday operations requires connecting them to business systems, defining their responsibilities, and evaluating their work through testing and human review.

## ST Engineering AI Orchestration Platform

![ST Engineering presentation slide showing the Genie Studio AI orchestration platform]({{ '/assets/images/agentic-shift-finance/IMG_3091.jpg' | relative_url }})

An AI orchestration platform coordinates agents, models, tools, and data so they can work together across enterprise workflows.

## Agentic AI in FSI

In financial services, agentic AI can connect information gathering, analysis, and action across workflows, with accountability and controls built into each stage.

*The remaining three session summaries are provisional.*
