---
title: "The platform was approved, but the features we needed were not"
pillar: poc-to-production
secondary: [governance-risk]
segments: [Payments, Banking, Insurance]
stage: Explore
evidence: { basis: customers, count: 4 }
quote: "Several services still needed exceptions when the business ran out of patience."
why: "Foundry is a set of capabilities with dependencies (agent hosting, projects, evaluations, tools, knowledge, web grounding, plus storage, databases, search, monitoring and a container registry). Security teams approve them one by one, and one missing dependency blocks the whole design."
worked: "List the exact capabilities and dependencies the first use case needs and start approvals weeks before the build. Check which dependencies each feature requires (the standard agent setup uses your own storage, search, database and Key Vault for secrets) and propose approved alternatives where they exist, for example, send the Foundry resource's logs to an approved Log Analytics workspace through diagnostic settings, or export hosted-agent telemetry with OpenTelemetry to an approved collector."
learn: [C2, D3, Z9, J1]
repos: []
---
