---
status: published
title: Read a fine-tuning scorecard
summary: Decide whether a measured change justifies further testing. Start with the realistic examples and look for evidence against the preferred model.
kind: Guide
sectors: [banking, capital-markets, insurance]
cases: [capital-markets, benefits-review]
source: foundry-compute-finetuning
file: docs/concepts/04-reading-the-evidence.md
reviewed: "2026-12-17"
topic: Model evaluation
audience: Model risk reviewers and data scientists
needs: Read the saved scorecards without provisioning infrastructure. Bring a candidate baseline and a business error you care about.
limit: Synthetic wins and small sets of authored examples cannot establish performance on a firm’s own cases.
tags: [model risk, evaluation, validation, fine-tuning, baseline, governance, statistical confidence, generative AI, Microsoft Foundry]
---

Read the scorecard header and the reality check before the headline number. Compare the same cases in both versions. Look for a changed model, environment or evaluation set that could explain the difference.

## Bring back to your team

Write a one-sentence recommendation that states the result, sample size, uncertainty and what remains unknown. Explicitly allow the conclusion that a simpler baseline should stay in place.
