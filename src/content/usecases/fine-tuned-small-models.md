---
title: Small, fine-tuned models for high-volume classification and extraction
summary: Run a narrow task such as complaints triage, transaction categorization or document classification millions of times at low latency and cost.
segments: [Banking, Payments, Insurance]
pattern: Model customization
capabilities: [Fine-tuning, Foundry Models, Evaluations]
stages: ['1']
job: A team needs a narrow task done at very high volume, with accuracy that matches or beats a large model at a fraction of the latency and cost.
built:
  - step: Supervised fine-tuning on curated examples
    detail: Fine-tune a smaller model on curated, labeled examples of the task.
    learn: [O1, O2]
  - step: Synthetic data where real data can't be used
    detail: Generate synthetic training data (preview) when real records can't leave their boundary.
    learn: [O3]
  - step: Deploy the tuned model
    detail: Deploy the fine-tuned model (preview) behind the same front door as your other models.
    learn: [O4]
  - step: Same golden set before and after
    detail: Score the base model and the tuned model on the same golden set, against the large-model baseline.
    learn: [I1]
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
  source: C-F-28
  basis: customers
  count: 3
---
