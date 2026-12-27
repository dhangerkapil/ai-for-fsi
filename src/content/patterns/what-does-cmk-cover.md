---
title: "Does our customer-managed key actually cover this?"
pillar: governance-risk
secondary: [security-networking]
segments: [Banking, "Capital Markets"]
stage: Production
evidence: { basis: customers, count: 3 }
quote: "We do not use any service without our own keys. Then the question became: what does the key actually encrypt here?"
why: "Fully managed hosting stores session $HOME or memory snapshots without customer-managed keys. On your own AKS cluster, the session archive can contain files the agent framework wrote to $HOME, even when the application saves its business data elsewhere."
worked: "List each store and its key. Keep data that requires your key out of fully managed session state. On customer-managed AKS, configure and verify Storage CMK on the hosting account for session $HOME archives. Record its account ID and key separately from application storage. For the standard agent setup, also verify the key on each of your Azure Cosmos DB, Storage and Foundry IQ (Azure AI Search) resources."
learn: [C6, C2, Z17]
repos: []
---
