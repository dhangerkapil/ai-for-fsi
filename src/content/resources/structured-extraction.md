---
status: published
title: Keep missing fields missing
summary: Use a KYC extraction example to separate a valid data structure from a fact actually supported by a document.
kind: Workshop
sectors: [banking, insurance]
cases: [banking, credit-memo, submission]
source: foundry-claude-workshop
file: docs/04-structured-outputs.md
reviewed: "2026-12-17"
topic: Document extraction
audience: Engineers and document review teams
needs: Read the structured output chapter first. For live notebooks, follow the project setup and check model access and usage costs.
limit: An extraction pattern, not a complete ownership verification system. A schema can accept an incorrect number.
tags: [KYC, KYB, Claude, onboarding, schema, Microsoft Foundry, citations, JSON]
---

Read the industry application and the two-pass pattern. Take one field such as the owner’s interest. Decide how an absent figure differs from a reported zero, then specify the source excerpt needed to support the value.

## Bring back to your team

Keep three test records: the figure is present, it is missing, and two records disagree. For each, define the expected value, evidence and reviewer action before trying a model.
