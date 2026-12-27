---
title: Small, fine-tuned models for high-volume classification and extraction
summary: Run a narrow task such as complaints triage, transaction categorization or document classification millions of times at low latency and cost.
segments: [Banking, Payments, Insurance]
pattern: Model customization
capabilities: [Fine-tuning, Foundry Models, Evaluations]
stages: ['1']
job: A team needs a narrow task done at very high volume, with accuracy that matches or beats a large model at a fraction of the latency and cost.
acceptance: "The model owner compares the base and tuned models on one frozen, held-out set. Record quality, latency and cost against thresholds set before training. Review failed cases before switching traffic."
built:
  - step: A frozen test set and a baseline first
    detail: "Include rare labels and near misses in the frozen set. Record a baseline for each class so a gain on the most common category cannot hide a regression on disputes."
    learn: [I1]
  - step: Training data kept out of the test set
    detail: "Check for near duplicates across splits. Keep every revision of a complaint in the same split and retain a record of the approved training sources."
    learn: [O2, O3]
  - step: Supervised fine-tuning, with the training cost recorded
    detail: "Record the training charge against the candidate version. Include unsuccessful runs when estimating the cost of repeating the exercise."
    learn: [O1, O2, S33]
  - step: A test deployment the candidate supports
    detail: "A Developer deployment is removed after 24 hours and has no availability or data-residency guarantees. Use approved evaluation data and save results before the deployment expires."
    learn: [O4, S33]
  - step: Base and candidate on the same cases
    detail: "Pair each candidate result with the baseline for the same input. Review disagreements and measure tail latency before routing traffic."
    learn: [I1, O4]
  - step: Price it, then decide
    detail: Price training, hourly hosting and inference tokens over a stated horizon against the large-model baseline, record the decision, and only then deploy behind the same front door as your other models.
    learn: [S33, E1]
hard:
  - text: Governance of training data, including where it came from and who approved its use.
    pillar: governance-risk
  - text: Evaluation against the right baseline, not only the untuned small model.
    pillar: evaluation-quality
  - text: Lifecycle of the base model, and clear triggers for retraining.
    pillar: model-lifecycle
workshops: [foundry-compute-finetuning]
samples: []
evidence:
  challenge: do-we-need-a-large-model
  basis: customers
  count: 3
---
