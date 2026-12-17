---
status: published
title: Trace a finding to a source paragraph
summary: Inspect how an obligation, a document excerpt and a proposed correction stay connected through review.
kind: Sample
sectors: [banking, capital-markets, insurance]
cases: [banking, credit-memo, advisor-prep, insurance]
source: ai-agents-contract-review-evidence-grounded
file: docs/data-contracts.md
reviewed: "2026-12-17"
topic: Evidence review
audience: Architects, reviewers and risk teams
needs: Inspect the published contracts without deploying anything. Running the full sample requires its separate setup.
limit: The example uses a synthetic procurement agreement. It is not a policy interpretation or legal advice tool for your institution.
tags: [RAG, retrieval augmented generation, source grounding, enterprise knowledge agent, citations, contract, human review, document comparison]
---

Follow an obligation into the verifier output and then to the reviewer decision. Notice the difference between identifying a source location and proving that the wording supports the conclusion.

For a knowledge agent, repeat the question with a reviewer who cannot see the source. The claim and excerpt should both be withheld. A citation is not permission to disclose a document.

## Bring back to your team

Sketch one review row with the claim, source ID, excerpt, uncertainty and named reviewer. Remove the excerpt. The reviewer should be able to leave the finding unresolved instead of accepting an unsupported correction.
