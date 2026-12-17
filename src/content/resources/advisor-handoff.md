---
status: published
title: Resume an interrupted advisor brief
summary: Follow a meeting pack through a reviewer checkpoint. Inspect which work can be resumed and which evidence should be refreshed.
kind: Sample
sectors: [capital-markets]
cases: [advisor-prep]
source: microsoft-iq-durable-harness-foundry
file: docs/PATTERNS.md
reviewed: "2026-12-17"
topic: Wealth management
audience: Advisor technology teams and solution architects
needs: Review the workflow patterns and checkpoint examples first. A live deployment depends on the author’s documented Azure and data prerequisites.
limit: A fictional meeting-preparation sample. It does not authorize trades or establish suitability.
tags: [wealth, advisor, workflow, agent framework, maker checker, orchestration, multi-agent]
---

Look at the human checkpoint and recovery examples. Imagine the advisor returns a day later. Separate completed work from evidence that could have changed while the review was on hold.

## Bring back to your team

Define a resume test: change the signed mandate between draft and approval. Verify that current evidence and permissions are checked again before the draft can be used.
