---
title: "Grounded batch jobs cost more than the model calls"
pillar: cost-billing
secondary: [knowledge-retrieval]
segments: [Payments]
stage: Pilot
evidence: { source: C-F-12, basis: customers, count: 2 }
quote: "Enriching a large record set with web search turned out slow and expensive."
why: "Each record triggered its own search and tool calls, with duplicates, no cache and no limit, and nobody saw the cost until the run finished."
worked: "Deduplicate lookups before the run, cache results, cap tool calls per record, limit output tokens, ask for strict JSON, use Batch for the model part, and show a cost preview that someone approves before the run starts. Review what data goes into each search query, since web grounding calls a public service."
learn: [B5, G4]
repos: [batch-web-iq-search-optimization]
---
