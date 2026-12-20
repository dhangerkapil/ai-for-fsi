---
title: "Old keys, missing logs and crowded subscriptions make incidents hard to contain"
pillar: identity-access
secondary: [observability-operations]
segments: [Cross-FSI]
stage: Production
evidence: { source: C-RA-8, basis: qualitative }
quote: "Keys were still in use, logging was not on everywhere, and too much lived in a few subscriptions."
why: "Early cloud and ML estates were built before current identity and isolation practices, and nobody went back to fix them."
worked: "Replace API keys with Microsoft Entra ID and managed identities (know when to use system-assigned and user-assigned). Enable diagnostic logging for every AI resource from day one. Use subscriptions and resource boundaries to limit blast radius, and apply least privilege to every deployment, runtime and tool identity."
learn: [D1, D2]
repos: []
---
