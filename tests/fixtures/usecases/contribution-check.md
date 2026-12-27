---
title: Contribution check use case
summary: A fictional use case that proves a new entry with its own flow in front matter builds and validates without any other file.
segments: [Banking]
pattern: Knowledge assistant
capabilities: [Foundry IQ, Evaluations]
stages: ['1']
job: A team wants answers grounded in its own policy documents, with each answer checked before it is shown to anyone.
built:
  - step: Grounded answers
    detail: An agent answers from indexed policy documents through Foundry IQ.
    learn: [M1]
  - step: Quality checks
    detail: Evaluations score each answer for groundedness before release.
    learn: [I1]
hard:
  - text: Keeping the indexed documents current and access-controlled.
    pillar: knowledge-retrieval
samples: [investment-advisor-agent-microsoft-iq]
flow:
  id: contribution-check
  title: How the contribution check works
  caption: A question is answered from indexed documents and evaluated before the answer is shown.
  nodes:
    - { id: question, label: Question }
    - { id: retrieve, label: Foundry IQ retrieval }
    - { id: answer, label: Grounded answer }
    - { id: evaluate, label: Evaluation }
  steps:
    - node: question
      check: Question in
      text: A user asks a question about an internal policy document.
      refs: [A1]
    - node: retrieve
      check: Sources found
      text: Foundry IQ retrieves the passages that answer the question.
      refs: [M1]
    - node: answer
      check: Answer drafted
      text: The agent drafts an answer that cites the retrieved passages.
      refs: [GH:investment-advisor-agent-microsoft-iq]
    - node: evaluate
      check: Answer scored
      text: An evaluator scores the answer for groundedness before release.
      refs: [I1]
---

This fixture is copied into src/content/usecases only by `node tests/contribution.check.mjs --build`, which deletes it afterwards.
