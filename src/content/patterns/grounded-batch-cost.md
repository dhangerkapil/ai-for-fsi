---
title: "Grounded batch jobs cost more than the model calls"
pillar: cost-billing
secondary: [knowledge-retrieval]
segments: [Payments]
stage: Pilot
evidence: { basis: customers, count: 2 }
quote: "Enriching a large record set with web search turned out slow and expensive."
why: "Each record triggered its own lookup. Duplicate inputs multiplied the calls, and nobody saw the total until the run finished."
worked: "Start with synthetic records or a directory licensed for the job. Deduplicate permitted inputs before lookup, budget for retries and cap output tokens. Have an owner approve the forecast before submitting a batch without tools. Keep Web IQ results, links and derived data out of bulk enrichment, caches and evaluation."
learn: [U11, G4, H2]
repos: [batch-web-iq-search-optimization]
---
