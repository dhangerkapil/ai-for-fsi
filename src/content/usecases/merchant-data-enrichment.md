---
title: Merchant and counterparty data enrichment at scale
summary: Clean and enrich millions of merchant or counterparty records with model reasoning and web grounding, at low cost and with an audit trail.
segments: [Payments, Banking]
pattern: Data enrichment
capabilities: [Batch, Web grounding, Foundry Models, Observability]
stages: ['1', '2']
job: A data team needs names, categories, websites and status filled in and checked for millions of records, cheaply enough to rerun, with a record of where every value came from.
built:
  - step: Deduplicate and cache before the run
    detail: Remove duplicate records and reuse earlier results so you only pay for records that changed.
    learn: []
  - step: Batch deployments for model calls
    detail: Send the offline volume through Batch deployments, kept apart from interactive traffic.
    learn: [G4]
  - step: Web grounding with capped tool calls
    detail: Ground only the records that need it and cap the number of search calls per record, with strict JSON outputs.
    learn: [B5]
  - step: Cost preview and safe retries
    detail: Someone approves an estimated cost before the run starts, and retries honor the Retry-After header.
    learn: [H2, G1]
hard:
  - text: Grounded calls can cost more than the model calls; estimate both before the run.
    pillar: cost-billing
  - text: Enqueued-token limits for Batch, and keeping offline work from throttling interactive traffic.
    pillar: capacity-throughput
  - text: What data goes into each search query, and the data terms of the grounding service you choose.
    pillar: governance-risk
workshops: []
samples: [batch-web-iq-search-optimization]
evidence:
  source: C-F-12
  basis: customers
  count: 2
---
