---
title: Document translation for global operations
summary: Translate policies, contracts and customer communications with the firm's terminology, and keep a reviewer in the loop for anything customer-facing.
segments: [Banking, Payments, Capital Markets, Insurance, Wealth & Asset Management]
pattern: Document intelligence
capabilities: [Foundry Models, Batch, Evaluations]
stages: ['1', '2']
job: Global teams need documents translated with the firm's own terms and style, fast enough for volume, with a person checking anything a customer will read.
built:
  - step: Model-based translation with glossaries
    detail: Translation prompts carry the firm's glossary and style rules.
    learn: [N1]
  - step: Quality evaluator per language pair
    detail: Each language pair has its own evaluation set and threshold.
    learn: [I1]
  - step: Batch for large volumes
    detail: Large, non-urgent volumes go through Batch deployments.
    learn: [G4]
  - step: Route to human translators below the threshold
    detail: Output that scores below the threshold, and anything customer-facing, goes to a human translator.
    learn: []
hard:
  - text: Data residency for documents in transit and at rest; pick deployment types that keep processing where it must stay.
    pillar: data-residency
  - text: Terminology drift as glossaries and models change.
    pillar: model-lifecycle
  - text: Evaluation per language pair rather than one average across languages.
    pillar: evaluation-quality
workshops: []
samples: []
---
