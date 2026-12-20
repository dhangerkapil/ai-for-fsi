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
  - None for offline mode beyond Python 3.11 or later, Node.js and npm.
  - For live mode, an Azure subscription with an existing Foundry project, a serverless Cosmos DB account, Azure AI Search, Application Insights and a container registry, plus Azure CLI and the Azure Developer CLI.
  - 'Roles: Foundry User (or Azure AI User) on the project, Cosmos DB Built-in Data Contributor on each solution database, Cognitive Services OpenAI User, and AcrPull for the app identity.'
  - 'Existing model deployments it reuses: a chat model (reference gpt-5.4), gpt-4.1-mini as judge, gpt-5.4-mini as challenger and text-embedding-3-large; optionally Microsoft-Decision-1 for routing.'
  - Uses preview hosted agents and beta hosting packages. Use a chat deployment with tokens-per-minute headroom.
cost: Offline mode costs nothing. Live mode creates billable Azure resources (model tokens, Cosmos DB, Azure AI Search, Container Apps and Application Insights); remove them when you finish.
status: current
reviewed: "2026-12-19"
---
