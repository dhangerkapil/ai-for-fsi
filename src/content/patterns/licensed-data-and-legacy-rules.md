---
title: "Licensed market data and legacy decision rules as agent context"
pillar: knowledge-retrieval
secondary: []
segments: ["Capital Markets", Insurance]
stage: Explore
evidence: { basis: customers-at-least, count: 4 }
quote: "Our agents need licensed market data and legacy decision rules as context."
why: "Market data comes under license terms, and many decision rules still live in mainframe systems that agents cannot read."
worked: "Ground market-intelligence agents on licensed data through the provider's APIs, never by scraping: expose the API as a tool and keep its credentials on the tool connection. Check the license before indexing licensed content into a search index. A remote knowledge source or a tool call avoids a local copy of the corpus, but not of what it returns: results are retrieved at query time and passed back into the response, and tool-call results can be recorded in traces. So the license owner confirms what the license permits for retrieval, display to users and retention, and the team runs one query against a fictional record and checks both the answer and the trace for licensed content, turning off or redacting content capture where the license doesn't allow retention. For insurers, plan modernization of actuarial and decision rules held in mainframe systems before expecting agents to use them."
learn: [B4, T2, M2, J2]
repos: []
---
