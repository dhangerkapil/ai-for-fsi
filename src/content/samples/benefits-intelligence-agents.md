---
title: Benefits cost analysis with two hosted agents
summary: Two hosted agents on Microsoft Foundry that analyze and benchmark employee-benefits cost, one as a structured batch pipeline and one as a conversational analyst, so you can compare the Invocations and Responses protocols on the same problem.
repo: benefits-intelligence-agents
startHere: https://github.com/dhangerkapil/benefits-intelligence-agents#getting-started
type: Use-case sample
level: '200'
segments: [Insurance, Wealth & Asset Management]
capabilities: [Hosted agents, Tools and MCP, Web grounding, Observability, Foundry Models]
pillars: [agent-design, observability-operations]
does:
  - Analyzes and benchmarks employee-benefits cost, and projects cost under different scenarios.
  - Runs a structured batch review agent on the Invocations protocol and a conversational analyst on the Responses protocol, side by side.
  - Uses Foundry skills, web search and code interpreter, with OpenTelemetry tracing to Application Insights.
doesNot:
  - It uses synthetic benefits data and is not production guidance.
  - Its statutory guidance covers one country's rules only (Singapore).
prerequisites:
  - An Azure subscription with an existing Microsoft Foundry project, model deployments and Azure Container Registry. The documented deployment builds images in that registry and registers hosted agents in the project.
  - 'Roles: AcrPull for the project managed identity, Foundry User and Cognitive Services OpenAI User for the agent identity; to run the advisor locally, Foundry User (formerly Azure AI User) on the Foundry project.'
  - 'Models: a chat model deployment for the review agent (the README''s example is gpt-5.4), and a gpt-4.1-mini deployment for the advisor (its deployment steps use it; its local setup gives it as an example).'
  - Azure CLI 2.80 or later and Python 3.12 or later. The advisor also supports azd with the ai agent extension.
  - Uses the hosted-agent APIs; pin versions, since they change often.
cost: Budget for hosted-agent compute, model tokens, tool use and any configured telemetry, plus charges for the existing container registry. The documented deployment reuses the registry and Foundry resources, and the repo gives no estimate. After testing, identify the sample-owned agent deployments, image versions, skills, toolbox configuration and role assignments, then check dependencies before removing them. Retain required evidence and preserve shared projects, model deployments, registries and monitoring resources.
status: current
reviewed: "2026-12-19"
sources: [J3, B3, J1]
---
