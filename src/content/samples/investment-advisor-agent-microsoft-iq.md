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
  - Subscription Owner, in a region with Foundry hosted agents (default eastus2).
  - A Microsoft 365 demo or developer tenant where the advisor user is Global Administrator, a second licensed user as analyst, and Work IQ API usage-based billing. Compliance Administrator is needed only for the optional Purview DLP policy.
  - 'Models: gpt-5.6-luna for the agent (150K TPM), gpt-5.5 for the optimizer and judges (100K TPM, 300K or more recommended) and text-embedding-3-large (50K TPM), plus Azure AI Search Basic with semantic ranker.'
  - Optional Fabric capacity (F2 or larger) and an optional Web IQ API key.
  - Windows with PowerShell 7.4 or later, Azure CLI 2.70 or later, Python 3.12 or later, Node.js 20 or later and Git. Deployment takes about 50 to 80 minutes.
  - Uses preview Foundry features (hosted agents, durable state store, Web IQ).
cost: Deploying creates billable Azure resources (model tokens, Azure AI Search, Container Apps, Cosmos DB, Container Registry and Fabric capacity while running) plus Work IQ and Web IQ usage. Pause Fabric when idle and remove everything with scripts/Remove-AdvisorDemo.ps1.
status: current
reviewed: "2026-12-19"
---
