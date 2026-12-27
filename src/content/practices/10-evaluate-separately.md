---
number: 10
title: "Evaluate the agent, its tools and the business outcome separately"
part: "Release and operations"
pillar: evaluation-quality
summary: "A convincing answer can hide an unauthorized lookup, wrong tool arguments or a failed business action, so test the agent, each tool and the end-to-end outcome on their own terms. Use a versioned dataset that covers languages, user entitlements, ambiguity, adversarial content, dependency failures and rare high-impact cases, and break results down by group so an average does not hide a failure. Combine deterministic checks, human review and calibrated model judges, and rerun regression tests whenever a prompt, model, tool, policy or schema changes."
watchFor:
  - "Counting a skipped or not-applicable check as a pass."
  - "Accepting a release on one good demo or a high model-judge score."
  - "Copying unrestricted production content into an evaluation dataset because it is convenient."
check: "Thresholds agreed before the run, with versioned results, cohort breakdowns, reviewed disagreements and skipped checks attached to the release."
learn: [I2, I1, P4]
post: multi-agent-production-part-2
features: ["Several agent evaluators, including the Output Quality and Tool Use Quality composite evaluators"]
---
