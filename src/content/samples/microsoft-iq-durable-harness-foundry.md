---
title: Investment advisor team with durable multi-agent workflows
summary: Deploy a multi-agent investment advisor assistant on Microsoft Foundry that prepares client meeting briefs from Work IQ, Fabric IQ, Foundry IQ and Web IQ, with compliance review, checkpointed workflows and an optional Microsoft Purview add-on.
repo: microsoft-iq-durable-harness-foundry
startHere: https://github.com/dhangerkapil/microsoft-iq-durable-harness-foundry#quick-start
type: Solution accelerator
level: '400'
segments: [Wealth & Asset Management]
capabilities: [Hosted agents, Agent Framework workflows, Foundry IQ, Tools and MCP, Web grounding, Evaluations, Observability, Guardrails]
pillars: [agent-design, knowledge-retrieval, governance-risk, observability-operations, data-residency]
does:
  - Prepares client meeting briefs with liquidity analysis, single-stock concentration and investment policy limit checks, then sends them through a compliance maker-checker review.
  - Runs multi-client review packs as durable, checkpointed workflows that resume after a failure.
  - Drafts follow-up emails only after approval.
  - Optionally adds Microsoft Purview data loss prevention for sensitive client identifiers. It is off by default in a deployment and turned on for the demo walkthrough.
  - Records an audit trail of agent access to Microsoft 365 data, with rubric evaluation and recurring evaluation of production traces.
doesNot:
  - It does not give investment advice; a no-advice guard is part of the compliance review.
  - It is not a quick demo to stand up. It needs a Microsoft 365 demo tenant with a Global Administrator and manual consent steps.
  - All client names and data are fictional; it does not connect to a real portfolio system.
prerequisites:
  - 'A Microsoft 365 tenant (a demo or developer tenant is best) with two licensed users: you, a Global Administrator, as the advisor, and a second user as the analyst.'
  - Work IQ API usage-based billing, and an Azure subscription where you are Owner with model quota; optionally a Fabric capacity and a Web IQ API key.
  - A Windows machine with PowerShell 7, Azure CLI, Python 3.12 or later, Node.js and Git.
  - Depends on Web IQ, Work IQ features, the Foundry durable state store and the optimizer; check each against your approval policy.
cost: Deployment can create resources or reuse Foundry, Search and Fabric services. Budget for model calls, Fabric while running, Search, Container Apps, Cosmos DB, registry and telemetry usage, plus Work IQ or Web IQ usage. Pause only a dedicated demo capacity after checking no other workload needs it. Before cleanup, confirm the selected tenant, subscription, resource group and Terraform state, then preview scripts/Remove-AdvisorTeam.ps1 with -WhatIf. Verify that shared resources are retained and review the deployment guide for manual cleanup. Proceed only for verified sample-owned additions.
status: current
reviewed: "2026-12-19"
sources: [X13, B2, W78, I3]
---
