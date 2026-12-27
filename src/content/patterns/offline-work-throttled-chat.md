---
title: "Batch jobs waited and interactive traffic got throttled"
pillar: capacity-throughput
secondary: []
segments: [Payments, "Capital Markets"]
stage: Pilot
evidence: { basis: customers, count: 2 }
quote: "Our batch job sat in validation for hours, and the offline work slowed the chat app down."
why: "Batch has its own limit on enqueued tokens, and offline work that shares a deployment or quota with interactive traffic competes with it."
worked: "Give offline work its own deployment and quota. Check the enqueued-token limit before submitting large batches and split jobs to fit. Consider Flex on a supported Global Standard deployment only if the work can tolerate delays and temporary unavailability. Retry 408, 429 and 5xx with backoff, honor retry-after, and cap retries so a backlog does not become a storm."
learn: [G4, G6, G1, G5]
repos: [batch-web-iq-search-optimization]
---
