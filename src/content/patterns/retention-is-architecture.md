---
title: "We signed for no retention, but our design stores data"
pillar: governance-risk
secondary: [agent-design]
segments: [Cross-FSI]
stage: Pilot
evidence: { source: C-RA-11, basis: qualitative }
quote: "We thought the contract had already settled data retention."
why: "Stateful features (stored responses, conversations, file stores, tracing) persist content by design, whatever the retention agreement says."
worked: "Treat retention as an architecture property: list every feature that stores content, use stateless options (for example not storing responses) where required, decide trace content capture deliberately, and review the data privacy terms for your workload."
learn: [F3, J2, B3]
repos: []
---
