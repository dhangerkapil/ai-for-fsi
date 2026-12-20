---
title: "Web grounding as an approved egress path"
pillar: security-networking
secondary: [governance-risk]
segments: [Payments, "Capital Markets"]
stage: Pilot
evidence: { source: C-F-23, basis: customers, count: 2 }
quote: "Web grounding is an internet call. Security wants to know what leaves."
why: "Web grounding calls a public search service, and its terms note that data may leave the Azure compliance boundary. That makes it an egress path, not just a tool."
worked: "Treat web grounding as an approved egress path: decide whether it is allowed per agent, what data may appear in queries, log every call, and review the terms. Hosted agent egress can be audited with Azure Policy (preview). Budget the latency of grounded calls in the user experience."
learn: [B5, C5]
repos: [batch-web-iq-search-optimization]
---
