---
title: Underwriting submission intake
summary: Read broker submissions, extract exposures, limits and terms, and pre-fill the underwriting workbench for the underwriter to review.
segments: [Insurance]
pattern: Document intelligence
capabilities: [Content Understanding, Foundry Models, Evaluations]
stages: ['2']
job: An underwriter needs applications, schedules, loss runs and emails turned into one reconciled view of the risk, so the time goes into judgment instead of data entry.
acceptance: "Underwriting operations supplies two documents with conflicting insured values. Confirm that the application preserves both sources and holds prefill until the underwriter records a correction."
built:
  - step: Extraction pipeline with a schema per document type
    detail: Each document type (application, schedule, loss run, email) gets its own extraction schema, with confidence and source turned on (estimateFieldSourceAndConfidence=true on the analyzer, or estimateSourceAndConfidence=true per field). Candidate models are compared on accuracy, completeness, consistency, latency and cost with the same evaluation set.
    learn: [M6, W76, I1, N1]
  - step: Reconcile across documents
    detail: A reconciliation step compares values that appear in more than one document and flags conflicts.
    learn: [W18]
  - step: Pre-fill the workbench, never guess
    detail: Your application writes each reconciled value into its workbench field with its source and confidence; blank or conflicting values stay empty and flagged.
    learn: [W76, W3]
  - step: The underwriter reviews and decides
    detail: Underwriters check each field against its highlighted source and correct it, low-confidence, blank and conflicting values first; nothing binds automatically.
    learn: [M6, W3]
hard:
  - text: Weighted accuracy, with more weight on high-value fields such as limits and exposures.
    pillar: evaluation-quality
  - text: Swapping a model without re-running the whole project, by keeping the evaluation set and pipeline model-agnostic.
    pillar: model-lifecycle
  - text: Regional capacity for teams that work across several geographies.
    pillar: capacity-throughput
  - text: Acceptance evidence that your team produces on its own approved data.
    pillar: poc-to-production
workshops: []
samples: []
evidence:
  challenge: next-day-model-swap
  basis: customers
  count: 3
---
