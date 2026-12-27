---
title: Merchant and counterparty data enrichment at scale
summary: Match merchants against a licensed directory with Azure OpenAI Batch. Check duplicate locations, false matches and cost per accepted record before scaling up.
segments: [Payments, Banking]
pattern: Data enrichment
capabilities: [Batch, Foundry Models, Observability]
stages: ['1', '2']
job: A data team needs to fill gaps in merchant records without merging two branches that share a name. Each accepted category or website must trace back to a permitted directory entry.
acceptance: "Data operations tests an exact duplicate, two branches with the same name and a missing merchant on synthetic records with independently approved labels. Only the duplicate shares a lookup. Reconcile every input, send unknowns to review and reject the run if it merges the branches. Exclude Web IQ results, links and derived data from this test."
built:
  - step: Approve the data source
    detail: "Have the data owner verify rights for bulk lookup, model processing, retention and evaluation. Use a separately licensed directory or synthetic records throughout. Keep Web IQ out of this pipeline. Its web results are for an end-user search experience. For a separate permitted search, show attribution and a link to each source used near the displayed answer."
    learn: [U11]
  - step: Count distinct lookups before spending
    detail: "Group exact matches on the permitted lookup fields, including location. Keep the input row IDs for each group. Add lookup fees, retries and model tokens to the forecast. Have the application stop before submission if the estimate exceeds the approved limit."
    learn: [H2, G4]
  - step: Match by ID and check exceptions
    detail: "Give each Batch request a unique custom_id, permitted directory fields and a rule to return unresolved if the evidence conflicts. Disable tools in this design. Join responses by custom_id because the order can change. Send missing or ambiguous matches to an analyst."
    learn: [G4]
  - step: Score independent examples and verify cleanup
    detail: "Compare predictions on held-out synthetic or separately licensed records with independently approved labels. Measure false matches and cost per accepted record. Keep only authorized records and metrics. Verify deletion of local working files and remote input, output and error files separately. File expiry grants no reuse rights."
    learn: [P4, G4, U11]
hard:
  - text: "A forecast can miss retries. Test the stop rule with a deliberately low limit and check that the application sends no requests."
    pillar: cost-billing
  - text: "Check enqueued-token quota for Batch before scheduling a rerun."
    pillar: capacity-throughput
  - text: "Web IQ result URLs count as grounding content. The exception for links in qualifying internal work product allows storage solely for display with the corresponding summaries. Keep results, attribution links and derived decisions out of bulk records and evaluation."
    pillar: governance-risk
workshops: []
samples: [batch-web-iq-search-optimization]
evidence:
  challenge: grounded-batch-cost
  basis: customers
  count: 2
---
