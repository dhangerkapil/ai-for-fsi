---
title: "We compared the new pipeline to the wrong baseline"
pillar: evaluation-quality
secondary: []
segments: [Insurance]
stage: PoC
evidence: { source: C-F-17, basis: customers, count: 3 }
quote: "The extraction scores looked bad until we checked what we were scoring against."
why: "The reference was raw output from the legacy OCR system rather than human-validated ground truth, and every field counted the same."
worked: "Build a human-validated golden set with expected outputs. Weight the fields that drive decisions (limits, dates, amounts, parties). Compare candidates on accuracy, completeness, consistency, latency and cost, and report by document type and source."
learn: [I1, I2, P4]
repos: []
---
