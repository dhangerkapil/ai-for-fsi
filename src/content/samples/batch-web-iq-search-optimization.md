---
title: Search once, then batch, with Web IQ
summary: Cut the cost of web-grounded Azure OpenAI batch jobs by planning searches in code, running each unique search once with Web IQ, then submitting a batch with no tools, with a cost forecast before you spend.
repo: batch-web-iq-search-optimization
startHere: https://github.com/dhangerkapil/batch-web-iq-search-optimization#quick-start
type: Solution accelerator
level: '300'
segments: [Banking, Payments, Capital Markets, Insurance, Wealth & Asset Management]
capabilities: [Batch, Web grounding, Tools and MCP, Foundry Models]
pillars: [cost-billing, capacity-throughput]
does:
  - Plans the web searches a batch job needs in code and runs each unique search once with Web IQ before the batch.
  - Forecasts cost offline before any spend, and stops a run whose forecast exceeds the --max-cost limit you set.
  - Publishes measured results and a labeled-set evaluation; measured cost on the sample was about 10 to 45 USD per 1,000 records depending on design, at 31 Oct 2026 list prices.
  - Applies to bulk entity checks, data enrichment and supplier or counterparty checks.
doesNot:
  - The sample data checks public facts about consumer brands, not FSI data.
  - It does not use Foundry evaluations; the evaluation is a custom labeled set.
prerequisites:
  - A paid Azure subscription (Web IQ needs one; Azure credits do not apply).
  - Foundry User on the project for the toolbox, and Cognitive Services OpenAI Contributor (or a role with file and batch data actions) on the Foundry resource.
  - A Global Batch (or Data Zone Batch) deployment of gpt-5.4-mini or gpt-5.4; for Flex, a Global Standard deployment of a Flex-capable model such as gpt-6-sol. The two-stage option also needs a Web IQ resource, connection and toolbox.
  - Global Batch enqueued-token quota (200 million by default for gpt-5.4 and gpt-5.4-mini per the repo docs) and the Web IQ default of 15 queries per second.
  - Python 3.10 or later and Azure CLI. Flex processing is in preview.
  - Review the Web IQ terms for data that leaves the Azure compliance boundary before you use it with your own data.
cost: Offline tests and the forecast command cost nothing. Live runs and deployments create billable Azure resources (batch model tokens and Web IQ calls); delete the deployments and Web IQ resource when you finish.
status: current
reviewed: "2026-12-19"
---
