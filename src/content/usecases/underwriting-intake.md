---
title: Underwriting submission intake
summary: Read broker submissions, extract exposures, limits and terms, and pre-fill the underwriting workbench for the underwriter to review.
segments: [Insurance]
pattern: Document intelligence
capabilities: [Content Understanding, Foundry Models, Evaluations]
stages: ['2']
job: An underwriter needs applications, schedules, loss runs and emails turned into one reconciled view of the risk, so the time goes into judgment instead of data entry.
built:
  - step: Extraction pipeline with a schema per document type
    detail: Each document type (application, schedule, loss run, email) gets its own extraction schema.
    learn: [M6]
  - step: Reconcile across documents
    detail: A reconciliation step compares values that appear in more than one document and flags conflicts.
    learn: []
  - step: Compare models on the metrics that matter
    detail: Compare candidate models on accuracy, completeness, consistency, latency and cost with the same evaluation set.
    learn: [I1, N1]
  - step: Review UI for underwriters
    detail: Underwriters see each pre-filled field with its source and correct it before it is used.
    learn: []
hard:
  - text: Weighted accuracy, with more weight on high-value fields such as limits and exposures.
    pillar: evaluation-quality
  - text: Swapping a model without re-running the whole project, by keeping the evaluation set and pipeline model-agnostic.
    pillar: model-lifecycle
  - text: Regional capacity for teams that work across several geographies.
    pillar: capacity-throughput
  - text: Acceptance evidence that the customer runs on its own data, not the vendor's test run.
    pillar: poc-to-production
workshops: []
samples: []
evidence:
  source: C-F-18
  basis: customers
  count: 3
---
