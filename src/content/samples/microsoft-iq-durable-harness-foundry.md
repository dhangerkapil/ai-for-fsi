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
  - Owner on the Azure subscription, in a region with Foundry hosted agents (default eastus2).
  - A Microsoft 365 demo or developer tenant with Exchange Online, SharePoint, OneDrive and Teams, two licensed users, and an advisor user who is a Global Administrator.
  - Work IQ API usage-based billing; optional Microsoft Fabric capacity (F2 or larger, default F8) and an optional Web IQ API key.
  - 'Models: gpt-5.6-luna for the lead and specialist agents (100K TPM each), gpt-5.5 for the judge (150K TPM) and text-embedding-3-large (50K TPM), plus Azure AI Search Basic with semantic ranker.'
  - Windows with PowerShell 7.4 or later, Azure CLI, Python 3.12 or later, Node.js 20 or later and Git. Terraform is installed by the deploy script if missing.
  - For the optional Purview add-on, Microsoft Purview pay-as-you-go billing for AI apps on a subscription in the tenant, and a Compliance Administrator to create the DLP policy.
  - Depends on preview services (Web IQ, Work IQ features, the Foundry durable state store and the optimizer).
cost: Deploying creates billable Azure resources (model tokens, Fabric capacity while running, Azure AI Search, Container Apps, Cosmos DB, Container Registry and Application Insights) plus Work IQ and Web IQ usage, and Purview pay-as-you-go charges if you turn on the Purview add-on. Pause Fabric when idle and tear down with scripts/Remove-AdvisorTeam.ps1.
status: current
reviewed: "2026-12-19"
---
