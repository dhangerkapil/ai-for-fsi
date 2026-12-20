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
  - An Azure subscription with an existing Microsoft Foundry account and project, an Azure Container Registry and a storage account with input and output containers.
  - 'Rights to create role assignments. The agent identity needs Foundry User, Cognitive Services OpenAI User, Azure AI Developer and Storage Blob Data Contributor; the project managed identity needs AcrPull.'
  - A gpt-5.4 GlobalStandard deployment with quota in the target region.
  - Azure CLI 2.80 or later and azd with the azure.ai.agents extension (or az acr build plus REST registration). Local Docker is not required.
  - Uses preview hosted-agent packages.
cost: Deploying creates billable Azure resources (model tokens, hosted agent compute, container registry and blob storage); the repo gives no estimate, so delete them when you finish.
status: current
reviewed: "2026-12-19"
---
