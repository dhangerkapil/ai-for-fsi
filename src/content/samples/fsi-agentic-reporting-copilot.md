---
title: Governed retirement-plan reporting agent
summary: Ask for a retirement-plan chart in plain language and get a governed, reproducible Highcharts configuration plus executive commentary, with generated code kept away from storage credentials.
repo: fsi-agentic-reporting-copilot
startHere: https://github.com/dhangerkapil/fsi-agentic-reporting-copilot#getting-started-hosted-agent
type: Use-case sample
level: '300'
segments: [Wealth & Asset Management]
capabilities: [Hosted agents, Foundry Models, Guardrails]
pillars: [agent-design, governance-risk, security-networking]
does:
  - Turns a plain-language request into a chart of a plan metric over a date range, with executive commentary.
  - Uses five agents to transform and merge plan time-series files, generate chart code and run it in a sandbox.
  - Keeps generated code away from storage credentials by using a managed identity, and streams progress to a browser test page.
doesNot:
  - It does not produce regulatory filings; it produces charts and commentary for executive reporting.
  - It is not a general business intelligence tool; it targets retirement-plan time-series data.
prerequisites:
  - An Azure subscription with an existing Microsoft Foundry account and project, a model deployment and an Azure Container Registry. The azd path requires existing infrastructure, including a storage account with input and output containers. The separate deployment walkthrough creates dedicated storage before registering the agent.
  - 'Rights to create role assignments. The agent identity needs Foundry User, Cognitive Services OpenAI User and Storage Blob Data Contributor; the project managed identity (a separate identity) needs AcrPull to pull the image.'
  - A gpt-5.4 GlobalStandard deployment with quota in the target region.
  - Azure CLI 2.80 or later and azd (azd up builds and registers the hosted agent), or az acr build plus REST registration. Local Docker is not required.
  - Uses the hosted-agent packages; pin versions, since they change often.
cost: Budget for model tokens, hosted-agent compute, registry use and blob storage. The walkthrough reuses the Foundry resources, model deployment and registry, then creates dedicated storage and registers the agent. The repo gives no estimate. Before cleanup, identify the sample-owned agent and image versions, storage objects and role assignments and check their dependencies. Retain required evidence, then remove only additions that no other workload needs. Preserve any shared Foundry account, project, model deployment, registry, storage account and resource group.
status: current
reviewed: "2026-12-19"
sources: [J3, D3, T5, F1, G1]
---
