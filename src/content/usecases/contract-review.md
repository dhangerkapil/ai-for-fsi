---
title: Contract and agreement review with evidence-grounded answers
summary: Answer questions about obligations, fees, renewal terms and exceptions across many agreements, and show the exact clause behind every answer.
segments: [Banking, Insurance, Payments]
pattern: Document intelligence
capabilities: [Foundry IQ, Foundry Models, Evaluations]
stages: ['2', '3']
job: A reviewer needs a fast answer about an agreement and the clause that proves it, so they can check it in seconds instead of rereading the contract.
acceptance: "Legal operations removes one required clause from a fictional agreement. Verify that the review flags the omission without inventing a citation. For the remaining clauses, compare every quoted passage with its source."
built:
  - step: An obligation set and the agreement
    detail: "Reconcile the active commitment count with the submitted rows before review. Keep the agreement version and the obligation set together so a later comparison uses the right pair."
    learn: [M6]
  - step: One check per commitment, as a durable orchestration
    detail: "Test a retry after a check finishes. Match the exported results to the active commitment IDs and investigate duplicate or missing results."
    learn: [W133]
  - step: Cited retrieval
    detail: "Include a clause that appears in two versions with different amounts. Reviewers should check the cited version, paragraph and amount before accepting a redline."
    learn: [M1]
  - step: The reviewer decides, and the run is exported
    detail: "Save the audited JSON alongside the unchanged agreement. Assign a person to carry the approved changes into the next draft and reconcile them against the export."
    learn: [Y19]
  - step: 'Your addition: questions across agreements, with permissions'
    detail: The sample checks one agreement against its commitments. To answer questions across many agreements, index clause-level chunks in a knowledge base that enforces each user's document access at query time.
    learn: [M1, M3]
  - step: Check every claim against the clause
    detail: An acceptance rule your application defines. Each claim must quote a clause from the current version of the agreement; an answer with an unsupported claim goes back to the reviewer marked "not supported" instead of being shown as an answer. Score the rule offline with Foundry evaluations, including groundedness and the Task Completion evaluator, before each release.
    learn: [I1, I2]
hard:
  - text: Citation faithfulness, and stale or superseded contract versions.
    pillar: knowledge-retrieval
  - text: Per-user document access carried through retrieval and tools.
    pillar: identity-access
  - text: A golden set built from human-reviewed answers, compared against the right baseline.
    pillar: evaluation-quality
samples: [ai-agents-contract-review-evidence-grounded]
workshops: [agentic-ai-immersion]
evidence:
  challenge: wrong-evaluation-baseline
  basis: customers
  count: 3
---
