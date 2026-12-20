---
title: "Do we even need a large model for this?"
pillar: multi-model
secondary: [poc-to-production]
segments: [Insurance, Payments]
stage: Explore
evidence: { source: C-F-28, basis: customers, count: 3 }
quote: "Do we even need a large model for this?"
why: "The question comes up at the Explore stage, before the decision the system supports, its cost and its integrations are scoped, so there is no evidence yet for or against a smaller model."
worked: "Sequence the work: scope the decision the system supports, estimate cost, map integrations, run a PoC against the incumbent process, then decide model size. Smaller or fine-tuned models often meet the bar for classification and extraction at lower cost and latency. Model router can pick a model per request."
learn: [N1, N6, O1, O2]
repos: []
---
