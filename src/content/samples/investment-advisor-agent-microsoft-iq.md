---
title: Advisor meeting-prep research agent
summary: A single research agent that prepares a wealth advisor for a client meeting by combining Microsoft 365 work, the portfolio system of record, firm policies and public market news into one cited brief, with a guard that keeps client data inside the compliance boundary.
repo: investment-advisor-agent-microsoft-iq
startHere: https://github.com/dhangerkapil/investment-advisor-agent-microsoft-iq#deploy-it-to-your-tenant
type: Use-case sample
level: '400'
segments: [Wealth & Asset Management]
capabilities: [Hosted agents, Foundry IQ, Tools and MCP, Web grounding, Evaluations, Observability, Guardrails]
pillars: [agent-design, knowledge-retrieval, governance-risk, data-residency]
does:
  - Builds a cited meeting brief from Work IQ, Fabric IQ, Foundry IQ and optional Web IQ, cross-checking positions against the portfolio system of record.
  - Looks up firm policies with citations and compares investment policy statement versions.
  - Keeps client data out of public news searches, and can block sensitive personal data with Microsoft Purview DLP.
  - Drafts client emails only after approval, and includes an evaluate-and-optimize loop before promotion, with a React chat UI and a scripted demo.
doesNot:
  - It is not investment advice, and all data is fictional.
  - It is one agent; for a checkpointed multi-agent version with a compliance review step, see the durable harness sample.
prerequisites:
  - A Microsoft 365 tenant where you are Global Administrator (the advisor), with a second licensed user as the analyst.
  - An Azure subscription with model quota, Work IQ API usage-based billing and optionally a Web IQ API key.
  - A Windows machine with PowerShell 7, Azure CLI, Python, Node.js and Git. The deploy script creates the Foundry account with its models and the Fabric capacity, or reuses yours.
  - For the optional Purview check, Purview's pay-as-you-go billing and a compliance administrator for the DLP policy.
  - Uses Foundry hosted agents, the durable state store and Web IQ; check each against your approval policy.
cost: Deployment can create resources or reuse a Foundry account and Fabric capacity. Budget for model calls, Search, Container Apps, Cosmos DB, registry and telemetry usage, Fabric while running, and Work IQ or Web IQ usage. Pause only a dedicated demo capacity after checking no other workload needs it. Before cleanup, confirm the selected tenant, subscription, resource group and Terraform state, then preview scripts/Remove-AdvisorDemo.ps1 with -WhatIf. Verify that shared resources are retained and review the deployment guide for manual cleanup. Proceed only for verified sample-owned additions.
status: current
reviewed: "2026-12-19"
sources: [W78, W79, M1, Y6, I6, X13]
---
