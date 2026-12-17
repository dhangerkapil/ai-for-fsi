---
status: published
title: Assemble a claims file
summary: Check an initial loss report or commercial submission for missing documents and facts that require a human reviewer.
kind: Lab
sectors: [insurance]
cases: [insurance, submission]
source: foundry-compute-finetuning
file: docs/labs/lab03d.md
reviewed: "2026-12-17"
minutes: 60
topic: Claims & underwriting
audience: Claims leads, underwriters and AI engineers
needs: Use the workshop environment and the saved Track B evidence. The participant steps run locally without new model calls.
limit: The lab prepares an intake ticket. It does not select the responding policy term, decide liability or authorize a payment.
tags: [FNOL, submission, documents, claims, adjuster, evaluation, fine-tuning]
---

Follow the completeness check in Lab 3D. Compare one first notice of loss with one underwriting submission. Note which source supports each field and which questions the ticket leaves open.

## Bring back to your team

List what the handler can retrieve internally before contacting the claimant. Test a missing attachment and an extraction failure. Neither should silently remove a review flag.
