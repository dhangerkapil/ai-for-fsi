---
title: Employee benefits benchmarking and plan analysis
summary: Compare plan designs, costs and provisions across employers and markets, and draft a benchmark summary that an analyst finishes and signs off.
segments: [Insurance, Wealth & Asset Management]
pattern: Multi-agent workflow
capabilities: [Content Understanding, Agent Framework workflows, Prompt agents, Evaluations, Observability]
stages: ['2', '3']
job: An analyst needs a like-for-like comparison of benefit plans from documents in many formats, with every number traceable to its source, so the first draft of a benchmark takes hours instead of days.
built:
  - step: Extract plan provisions
    detail: Structured extraction from plan documents with a fixed schema per document type, so the same provision lands in the same field every time.
    learn: [M6]
  - step: Curate a benchmark dataset
    detail: Extracted values go into a curated dataset with the source document and page kept beside each value.
    learn: []
  - step: Specialist agents for extraction, comparison and narrative
    detail: One agent per job, coordinated by a workflow, so each step can be tested and swapped on its own.
    learn: [P1, B2]
  - step: Human review before anything leaves the firm
    detail: The analyst reviews and edits the draft; nothing is sent to a client without that approval.
    learn: [K3]
hard:
  - text: Data lineage for every number in the benchmark, back to the document and page it came from.
    pillar: governance-risk
  - text: Consistent extraction across document formats, measured per field rather than as one average.
    pillar: evaluation-quality
  - text: Keeping each client's data separate per engagement, in storage, indexes and agent context.
    pillar: identity-access
  - text: Logging and tracing that never capture personal data from plan documents.
    pillar: observability-operations
workshops: [agentic-ai-immersion]
samples: [benefits-intelligence-agents]
evidence:
  source: C-F-21
  basis: customers
  count: 2
---
