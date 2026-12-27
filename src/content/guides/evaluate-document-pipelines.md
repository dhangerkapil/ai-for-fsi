---
title: Evaluate document-processing pipelines
summary: Build a human-validated golden set per document type, weight fields by business impact, score per field and per document type, and compare extraction options on the same set.
audience: [Data scientists, Architects, Business owners]
pillars: [evaluation-quality, poc-to-production]
whenYouNeedIt: You extract fields from claims, submissions, contracts or statements, and nobody trusts the accuracy number.
checks:
  - Field-level scores above agreed thresholds for every high-impact field on every document type.
  - An error analysis of the 20 worst documents, with each error assigned a cause.
  - A full re-run of the golden set after any model, analyzer or prompt change.
  - Acceptance run by the business team in their own environment.
traps:
  - Using the legacy system's raw output as ground truth, so you measure agreement with old errors.
  - One accuracy number for the whole pipeline that hides failures on amounts, limits or dates.
  - Testing only clean, typical documents and none of the scans, handwriting or long tables.
  - Using the same dataset to choose a model and to sign off the end-to-end system.
learn: [M6, I1, I2, P4, O1]
stepRefs: [[I1], [I1], [I1], [P4], [M6, O1], [I2], [P4]]
reviewed: "2026-12-19"
---
## Steps

1. Build a golden set per document type, with expected values per field validated by people who know the documents. Don't use the legacy system's raw output as ground truth.
2. Weight fields by business impact. Amounts, limits, dates and parties count more than descriptive text.

   *Example weights from the maintainer, not a product requirement. Set your own with the business owners of each document type.*

   | Field type | Example | Weight |
   | --- | --- | --- |
   | Financial values | Amounts, limits, rates | High |
   | Dates and parties | Effective date, counterparty | High |
   | Identifiers | Reference numbers | Medium |
   | Descriptive text | Summaries, notes | Low |

3. Measure accuracy, completeness and consistency per field and per document type. Track latency and cost per document alongside them.
4. Keep model evaluation separate from end-to-end system testing, and use different datasets for the two decisions.
5. Compare options on the same golden set. For schema-based field extraction, use the 2025-11-01 Content Understanding API and evaluate the capabilities in API version 2026-06-01-preview separately against your approval policy. Compare model options the same way, and consider fine-tuning only when task examples no longer fit a practical prompt or repeated examples drive up cost.
6. Where an agent drives the pipeline, measure the workflow steps separately from the final outcome. The Task Completion evaluator scores whether the agent finished the task.
7. Let the business team run acceptance in their environment with their tooling, against thresholds agreed before the run.
