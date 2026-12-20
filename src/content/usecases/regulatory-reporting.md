---
title: Regulatory and financial reporting copilot
summary: Help analysts assemble regulatory and management reports from governed sources, draft commentary, reconcile changes and show the evidence behind each statement.
segments: [Banking, Capital Markets]
pattern: Multi-agent workflow
capabilities: [Prompt agents, Agent Framework workflows, Tools and MCP, Foundry IQ, Evaluations]
stages: ['3']
job: A reporting analyst needs figures pulled from governed sources, commentary drafted and period-over-period changes explained, with evidence a reviewer can check before sign-off.
built:
  - step: Governed data tools, not free-text SQL
    detail: Agents call published data tools with fixed queries and permissions instead of writing their own SQL.
    learn: [B4]
  - step: Retrieval over prior filings and policies
    detail: Prior filings, policies and definitions are indexed so commentary follows the firm's own wording.
    learn: [M1]
  - step: Evaluators for numbers and citations
    detail: Evaluators check numeric faithfulness and citation coverage on every draft before review.
    learn: [I1, I2]
  - step: Human sign-off
    detail: A named reviewer signs off before any figure or statement is used.
    learn: [K3]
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
