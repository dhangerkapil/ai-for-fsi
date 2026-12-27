---
title: Regulatory and financial reporting copilot
summary: Help analysts assemble regulatory and management reports from governed sources, draft commentary, reconcile changes and show the evidence behind each statement.
segments: [Banking, Capital Markets]
pattern: Multi-agent workflow
capabilities: [Hosted agents, Agent Framework workflows, Foundry Models, Evaluations, Guardrails]
stages: ['3']
job: A reporting analyst needs figures pulled from governed sources, commentary drafted and period-over-period changes explained, with evidence a reviewer can check before sign-off.
acceptance: "The reporting owner supplies a dataset from the wrong period. Check that reconciliation catches the mismatch before sign-off, even if the totals agree. Retain the dataset version, reporting window and approval decision."
built:
  - step: Governed data tools, not free-text SQL
    detail: Agents call published data tools with fixed queries and permissions instead of writing their own SQL, and reach storage through a managed identity.
    learn: [B4, T5]
  - step: Retrieval over prior filings and policies
    detail: Prior filings, policies and definitions are indexed so commentary follows the firm's own wording.
    learn: [M1]
  - step: Every figure reconciled in code
    detail: Checks the firm adds, such as code-based custom evaluators, reconcile each figure to the source dataset, period and definition before review.
    learn: [I3]
  - step: Agent behavior scored separately
    detail: Built-in agent evaluators score how the agent behaved, such as task adherence and tool use; they do not reconcile arithmetic.
    learn: [I2]
  - step: Sign-off the firm adds
    detail: A named preparer's recorded sign-off before any figure or statement is used is a process the firm adds around the sample.
    learn: [Y19]
hard:
  - text: Numeric accuracy, checked against the governed source for every figure.
    pillar: evaluation-quality
  - text: Lineage from each statement back to its source data.
    pillar: governance-risk
  - text: Segregation of duties between the people who prepare, review and approve.
    pillar: identity-access
  - text: Change control for prompts and tools, versioned and released like code.
    pillar: poc-to-production
workshops: []
samples: [fsi-agentic-reporting-copilot]
---
