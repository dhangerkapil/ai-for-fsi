---
title: Claims intake and first notice of loss
summary: Turn emails, forms, photos and attachments into a structured claim record, route it, and flag missing information so adjusters start with a complete file.
segments: [Insurance]
pattern: Document intelligence
capabilities: [Content Understanding, Prompt agents, Tools and MCP, Evaluations, Observability]
stages: ['2']
job: An adjuster needs a complete, structured claim file on day one, with gaps flagged, instead of reading every email and attachment to build it by hand.
acceptance: "The claims owner submits a packet with a missing identifier and conflicting dates. Verify that the reviewer receives both source passages and that the claim stays incomplete until the conflict is resolved."
built:
  - step: Analyze documents and images, with confidence and source on
    detail: Content Understanding analyzers pull the claim fields from forms, emails, photos and attachments. Confidence and source are opt-in, so estimateFieldSourceAndConfidence=true (analyzer) or estimateSourceAndConfidence=true (per field) is set before anything routes by score.
    learn: [M6, W76]
  - step: Low scores and blanks handled as separate rules
    detail: "Test a blank loss date, two conflicting amounts and a low-confidence policy number separately. Record which rule sends each case to the adjuster."
    learn: [M6, W3]
  - step: Validate against policy data through approved tools
    detail: "Limit the lookup to the policy being reviewed. Try a mismatched policy number and verify the claims record stays unchanged until an adjuster resolves it."
    learn: [B4, B1]
  - step: A person confirms before the record posts
    detail: "Your firm's procedure: the adjuster confirms the record before it is written to the claims system. If the intake runs as an Agent Framework workflow, a human-in-the-loop step sends the draft record to the adjuster and waits for the answer before the write step runs."
    learn: [W132]
hard:
  - text: Field-level accuracy on the fields that drive decisions, compared against the right baseline.
    pillar: evaluation-quality
  - text: Personal data in logs and traces; restrict access to sensitive content in traces.
    pillar: observability-operations
  - text: Throughput at peak events such as storms, when claim volume arrives all at once.
    pillar: capacity-throughput
workshops: []
samples: []
evidence:
  challenge: wrong-evaluation-baseline
  basis: customers
  count: 3
---
