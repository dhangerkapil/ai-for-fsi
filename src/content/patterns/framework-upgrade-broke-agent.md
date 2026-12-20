---
title: "A minor framework upgrade broke our agent"
pillar: model-lifecycle
secondary: [agent-design]
segments: [Cross-FSI]
stage: Production
evidence: { source: C-F-2, basis: customers, count: 1 }
quote: "We took a point release and the agent could no longer read its own checkpoints."
why: "Agent frameworks and protocols move fast. A release can change defaults, storage paths or protocol versions, and the identity that reads stored state can lose access when a path changes."
worked: "Pin framework, SDK and container base-image versions. Read release notes, upgrade in staging first, and replay saved sessions and the golden evaluation set against the new build. Release the exact image you tested (pinned by digest) and keep the previous version deployable for rollback."
learn: [J3, J5]
repos: [agentic-ai-immersion]
---
