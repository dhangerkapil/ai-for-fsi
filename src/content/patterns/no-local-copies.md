---
title: "Developers copy documents locally to give agents access"
pillar: agent-design
secondary: [governance-risk, knowledge-retrieval]
segments: [Cross-FSI]
stage: Pilot
evidence: { source: C-RA-14, basis: customers-at-least, count: 3 }
quote: "Agents need the document system and the audit log, and nobody wants to grant broad access."
why: "Agent harnesses default to local files and generic tools, so the quickest route is copying content to where the agent runs."
worked: "Put enterprise integrations in the harness: governed connectors to approved stores (document management, SharePoint, audit layer) with identity and permissions enforced there, exposed through a toolbox so developers never copy content locally. For agent-initiated payments, add strong authorization, limits and tamper-evident records of every action."
learn: [B4, D6, M4]
repos: [decision-model-multi-agent-payments, microsoft-iq-durable-harness-foundry]
---
