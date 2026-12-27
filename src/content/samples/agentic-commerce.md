---
title: Agentic commerce concierges with an approval gate
summary: Two reference AI concierges, one for travel and one for shopping, on Microsoft Foundry hosted agents that plan, compare and price a purchase, then stop for the customer's approval before any payment.
repo: agentic-commerce
startHere: https://github.com/dhangerkapil/agentic-commerce#quick-start--no-azure-account-needed
type: Solution accelerator
level: '400'
segments: [Payments, Banking]
capabilities: [Hosted agents, Agent Framework workflows, Tools and MCP, Web grounding, Evaluations, Observability]
pillars: [agent-design, governance-risk, security-networking, evaluation-quality]
does:
  - Plans, compares and prices a travel booking or a shopping basket with a coordinator agent and four specialists.
  - Stops at a server-enforced consent gate, so nothing is paid until the customer approves.
  - Defends agents that can spend money against prompt injection, and keeps a payment ledger with reversal and recovery from ambiguous writes.
  - Runs fully offline for a first look, then deploys to Foundry hosted agents and Azure Container Apps with azd, with evaluations, tracing and KPIs included.
doesNot:
  - It is a reference sample with test payment data; it does not move real money.
  - The business KPIs it shows are simulated.
prerequisites:
  - None for offline mode beyond Python and Node.js with npm.
  - 'For live mode, existing Azure resources: a Foundry project, an Azure Cosmos DB account, Foundry IQ (Azure AI Search), Application Insights. The deployment creates its own container registry.'
  - 'Four existing model deployments. Optional: Microsoft-Decision-1 for routing, ranking and action checks, in a configuration that enables it.'
cost: Offline mode makes no Azure calls. Live mode consumes model tokens and uses shared Foundry, Cosmos DB, Azure AI Search and Application Insights services. It also adds solution-specific resources, including a hosted agent and Container App infrastructure, with compute, registry, storage and telemetry charges. Before cleanup, identify what this deployment added and check its dependencies. Remove only verified sample-owned additions. Never delete shared services, model deployments or a shared resource group.
status: current
reviewed: "2026-12-19"
sources: [J3, B2, W72, V2]
---
