---
title: "Does our customer-managed key actually cover this?"
pillar: governance-risk
secondary: [security-networking]
segments: [Banking, "Capital Markets"]
stage: Production
evidence: { source: C-RA-7, basis: customers, count: 3 }
quote: "We do not use any service without our own keys. Then the question became: what does the key actually encrypt here?"
why: "Customer-managed key coverage differs by feature, some features require your own storage, and some stateful data lives in dependent stores. Session storage may not be covered: fully managed hosted agents store session $HOME and memory snapshots (preview) without customer-managed keys."
worked: "For each feature, ask what data is stored, where, and whether your key covers it, and get the answer in writing. When all stateful agent data must be under your own keys, use the standard agent setup with your own Storage, Search and Cosmos DB resources, and keep that state out of hosted-agent sessions or run the agent on your own compute, because hosted-agent session $HOME and memory snapshots (preview) are not encrypted with your key. Prefer stateless patterns where you can, and document what the key covers rather than treating it as a checkbox."
learn: [C6, C2]
repos: []
---
