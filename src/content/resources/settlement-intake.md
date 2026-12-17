---
status: published
title: Route a settlement exception
summary: Compare a custodian message with the expected instruction. Decide what belongs in the ticket and who needs to see it.
kind: Lab
sectors: [capital-markets]
cases: [capital-markets]
source: foundry-compute-finetuning
file: docs/labs/lab03b.md
reviewed: "2026-12-17"
minutes: 60
topic: Post-trade
audience: Trade Support and platform engineers
needs: Use Lab 3B with the saved Track A runs and workshop environment. A live rerun requires separate Azure resources and can incur charges.
limit: The exercise compares settlement instructions, not fund allocations. It cannot demonstrate a reduction in real settlement failures.
tags: [T+1, breaks, reconciliation, evaluation, fine-tuning]
---

Read one status message side by side with the expected fields. Mark unknown values before looking at the predicted code. Follow the path for an explicit hold even when the predicted reason is wrong.

## Bring back to your team

Create a sample exception ticket that keeps facts separate from suspected causes. Require a named desk, evidence for any mismatch and a distinct route for missing fields. Compare the realistic examples with the larger synthetic set before drawing conclusions.
