---
title: Claims intake and first notice of loss
summary: Turn emails, forms, photos and attachments into a structured claim record, route it, and flag missing information so adjusters start with a complete file.
segments: [Insurance]
pattern: Document intelligence
capabilities: [Content Understanding, Prompt agents, Tools and MCP, Evaluations, Observability]
stages: ['2']
job: An adjuster needs a complete, structured claim file on day one, with gaps flagged, instead of reading every email and attachment to build it by hand.
built:
  - step: Analyze documents and images
    detail: Content Understanding analyzers pull the claim fields from forms, emails, photos and attachments.
    learn: [M6]
  - step: Validate against policy data through approved tools
    detail: An agent checks the record against policy data through tools published in Toolbox, rather than direct database access.
    learn: [B4, B1]
  - step: A person confirms before the record posts
    detail: The adjuster confirms the record before it is written to the claims system.
    learn: [K3]
hard:
  - text: Field-level accuracy on the fields that drive decisions, compared against the right baseline.
    pillar: evaluation-quality
  - text: Personal data in logs and traces; restrict access to sensitive content in traces (preview).
    pillar: observability-operations
  - text: Throughput at peak events such as storms, when claim volume arrives all at once.
    pillar: capacity-throughput
workshops: []
samples: []
evidence:
  source: C-F-17
  basis: customers
  count: 3
---
