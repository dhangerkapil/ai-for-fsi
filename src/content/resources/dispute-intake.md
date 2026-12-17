---
status: published
title: Triage a card dispute
summary: Follow a cardholder notice from raw text to a review ticket. Find the dates that need a rule rather than a model.
kind: Lab
sectors: [banking]
cases: [card-dispute]
source: foundry-compute-finetuning
file: docs/labs/lab03a.md
reviewed: "2026-12-17"
minutes: 60
topic: Payments
audience: Disputes teams and AI engineers
needs: "For the offline path, use the workshop setup and saved Track A results. Live model runs require separate Azure resources and can incur charges."
limit: A dispute intake exercise, not a refund engine or a legal determination. A missing date needs attention, not an automatic denial.
tags: [chargeback, financial operations, evaluation, fine-tuning, Reg E, Reg Z]
---

Use the saved answers in Lab 3A. Start with a case where a required date is unknown. Check whether the extractor leaves it unknown, then follow the rule that routes the exception.

## Bring back to your team

Write one test for an ambiguous notice and another for a known late notice. Compare the reviewer’s ticket with the reference fields. Track missed dates separately from a well-written summary.
