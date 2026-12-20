---
title: Benefits cost analysis with two hosted agents
summary: Two hosted agents on Microsoft Foundry that analyze and benchmark employee-benefits cost, one as a structured batch pipeline and one as a conversational advisor, so you can compare the Invocations and Responses protocols on the same problem.
repo: benefits-intelligence-agents
startHere: https://github.com/dhangerkapil/benefits-intelligence-agents#getting-started
type: Use-case sample
level: '200'
segments: [Insurance, Wealth & Asset Management]
capabilities: [Hosted agents, Tools and MCP, Web grounding, Observability, Foundry Models]
pillars: [agent-design, observability-operations]
does:
  - Analyzes and benchmarks employee-benefits cost, and projects cost under different scenarios.
  - Runs a structured batch review agent on the Invocations protocol and a conversational advisor on the Responses protocol, side by side.
  - Uses Foundry skills, web search and code interpreter, with OpenTelemetry tracing to Application Insights.
doesNot:
  - It uses synthetic benefits data and is not production guidance.
  - Its statutory guidance covers one country's rules only (Singapore).
prerequisites:
  - An Azure subscription with a Microsoft Foundry project and an Azure Container Registry.
  - 'Roles: AcrPull for the project managed identity, Foundry User and Cognitive Services OpenAI User for the agent identity, and Azure AI User on the project for the advisor.'
  - 'Models: a chat model for the review agent (example gpt-5.4) and gpt-4.1-mini (2025-04-14) for the advisor.'
  - Azure CLI and Python 3.12 or later; optionally azd with the ai agent extension.
  - Uses preview hosted-agent APIs.
cost: Deploying creates billable Azure resources (hosted-agent compute, model tokens, web search and code interpreter usage, and the container registry); the repo gives no estimate, so delete them when you finish.
status: current
reviewed: "2026-12-19"
---
