---
status: published
title: Measure cost per reviewed case
summary: Follow request-level metering behind a custom gateway. Distinguish a usage record from a reconciled bill.
kind: Guide
sectors: [banking, capital-markets, insurance]
source: foundry-usage-metering
file: docs/request-level-metering.md
reviewed: "2026-12-17"
topic: Cost & operations
audience: Platform engineers and FinOps leads
needs: The walkthrough assumes a custom API gateway. Read its role, configuration and logging prerequisites before changing an environment.
limit: A request-level usage record is not an invoice. This guide is not the setup path for Azure API Management.
tags: [Microsoft Foundry, consumption, tokens, usage, pricing, FinOps, observability, cost, capacity, metering, attribution]
---

Inspect how a request is associated with usage. Define a synthetic case identifier that groups retries and review attempts without exposing a client name or document.

## Bring back to your team

Divide attributable model and retrieval costs plus reviewer time cost by accepted cases. Include failed attempts in the numerator. If no cases were accepted, report that fact instead of a zero cost per case.
