---
title: Forecast batch costs with the Web IQ sample
summary: Study the sample’s plan command to count distinct inputs and estimate costs without calling search or a model. Keep Web IQ results, links and derived data out of bulk enrichment and evaluation.
repo: batch-web-iq-search-optimization
startHere: https://github.com/dhangerkapil/batch-web-iq-search-optimization#quick-start
type: Solution accelerator
level: '300'
segments: [Banking, Payments, Capital Markets, Insurance, Wealth & Asset Management]
capabilities: [Batch, Web grounding, Tools and MCP, Foundry Models]
pillars: [cost-billing, capacity-throughput]
does:
  - Shows how the sample plans searches in code, forecasts cost and checks a spending limit before submitting work.
  - Illustrates a separate batch stage with decision rules and no tools. For merchant matching, adapt the planning logic to synthetic or separately licensed data.
doesNot:
  - The repository and its diagrams describe the example. They grant no rights to reuse Web IQ content. Use only the planning exercise here.
  - Web IQ web results are for an end-user search experience. Show attribution and links near the corresponding answer in a permitted search. Keep that display separate from evaluation.
prerequisites:
  - Python 3.10 or later and the packages in requirements.txt for the planning exercise.
  - In Quick start, use the plan command on the sample records. Inspect the proposed lookups before considering any live service.
cost: The plan command calls no model or search service. Live model and Web IQ calls can incur separate charges.
status: current
reviewed: "2026-12-23"
sources: [U11, G4, W75, S46]
---
