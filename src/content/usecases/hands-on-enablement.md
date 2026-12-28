---
title: Hands-on enablement for platform and application teams
summary: Get architects and developers productive on Foundry with financial-services scenarios, in their own subscription and security posture.
segments: [Banking, Payments, Capital Markets, Insurance, Wealth & Asset Management]
pattern: Enablement
capabilities: [Foundry Models, Prompt agents, Foundry IQ, Evaluations, Guardrails, Observability]
stages: ['1', '2', '3', 'scale']
crossStage: true
job: Platform and application teams need hands-on time with models, knowledge, agents, evaluation, guardrails and AgentOps, then a first application of their own, rather than slides.
acceptance: "The enablement lead asks a second builder to recreate the example in a fresh sandbox. Record the first failing step, the permission or dependency it required and who will update the instructions."
built:
  - step: A named readiness owner and a separate sandbox
    detail: One named owner prepares a sandbox the firm owns, never production. It covers the subscription, the roles each person needs, model deployments with enough quota, and network access in the team's own security posture.
    learn: [A2, D2, G1]
  - step: Every participant tested before the day
    detail: A few days before the session, every participant signs in and makes a test call to each deployment from the network they will use on the day; the owner checks each feature against your approval policy.
    learn: [A2, D2]
  - step: Immersion workshop on fictional data
    detail: Use the immersion tracks on models, knowledge, agents, evaluation and guardrails. For a first exercise, give a prompt agent a fictional policy question. Compare its answer before and after adding a knowledge source, then have a second builder check the cited passage and trace.
    learn: [GH:agentic-ai-immersion, A6, R1, B1]
  - step: A PoC with an owner and a measure
    detail: The team closes with a PoC on the same platform that has a named business-owner role and one measured outcome, with the workshop patterns as a starting point.
    learn: [W32, P6]
hard:
  - text: Environment access (subscription, roles, quota) slows teams more than the model does.
    pillar: poc-to-production
  - text: Turning workshop time into skills the team keeps and uses on its own application.
    pillar: skills-enablement
  - text: Workshop modules use features that change often; check each against the linked documentation and your approval policy before you build on it.
    pillar: model-lifecycle
workshops: [agentic-ai-immersion, foundry-claude-workshop, foundry-compute-finetuning, foundry-operations-deep-dives]
samples: []
evidence:
  challenge: hands-on-not-slides
  basis: customers-at-least
  count: 6
---
