---
title: "Evaluation and quality"
short: "Evaluation & quality"
order: 6
icon: check-check
summary: "Trusted evaluation is what lets you change models, cut cost and take a person out of the loop. It starts with a human-validated golden set and the right baseline."
whyItHappens: "Teams compare a new pipeline with the legacy system's raw output instead of validated ground truth, weight every field the same, and keep results in spreadsheets. Without a repeatable test, every model change becomes a project, and the customer will not accept a vendor's test run as acceptance evidence."
whatWorks:
  - step: "Build a human-validated golden set"
    detail: "Collect documents and conversations with expected outputs checked by people. Weight the fields that drive decisions (limits, dates, amounts, parties) and report by document type and source."
    learn: [I1, P4]
  - step: "Evaluate the parts and the outcome separately"
    detail: "Measure workflow steps, tool calls and the final business outcome separately, and break results down by cohort. Agent evaluators such as Task Completion are in preview."
    learn: [I2, P4]
  - step: "Make model change a next-day test"
    detail: "Run the current and candidate models on the same frozen dataset with identical evaluators and produce a report of quality, cost and latency deltas. Store datasets and results in a repository."
    learn: [L3, I1]
  - step: "Evaluate continuously in production"
    detail: "Use continuous rules to score completed agent responses and scheduled rules to replay fixed queries. Rubric evaluators are generally available for evaluation rules."
    learn: [I3, I5]
  - step: "Agree acceptance evidence before the build"
    detail: "Agree criteria, datasets and thresholds with risk up front, and let the customer's team run the acceptance evaluation in their environment. Skipped checks are not passes."
    learn: [I1]
checklist:
  - "A human-validated golden set exists, with weighted decision-critical fields."
  - "Acceptance thresholds are agreed with risk and the business before the build."
  - "Candidate models are compared on quality, cost and latency with identical evaluators."
  - "Datasets and evaluation results are versioned in a repository."
  - "Continuous or scheduled evaluation runs against production traffic."
learn: [I1, I2, I3, L3, P4]
guides: [evaluate-document-pipelines, model-change-and-retirement]
selfCheck:
  - id: golden-set
    question: "Do you have a human-validated golden set rather than legacy output as the baseline?"
    fix: "Have domain experts validate expected outputs for a representative sample before comparing models."
  - id: weighted-fields
    question: "Are decision-critical fields weighted above the rest?"
    fix: "Weight limits, dates, amounts and parties and report by document type."
  - id: model-swap
    question: "Can you evaluate a candidate model within a day?"
    fix: "Automate a run on the frozen golden set that outputs quality, cost and latency deltas."
  - id: acceptance
    question: "Has risk agreed which evaluation results count as acceptance evidence?"
    fix: "Agree datasets and thresholds before the build and have the customer team run acceptance."
  - id: continuous
    question: "Is production quality evaluated continuously?"
    fix: "Set up continuous and scheduled evaluation rules on production traces."
---
