---
title: "Our approved region did not have everything the design needed"
pillar: data-residency
secondary: [capacity-throughput]
segments: [Insurance, Banking]
stage: Pilot
evidence: { basis: customers, count: 4 }
quote: "The models were fine. Then the database, search or GPU service we needed was not available there."
why: "Teams check model availability and forget that every dependency (databases, search, GPUs, container hosting) has its own regional availability and capacity."
worked: "Check every dependency, not just models. Approve at least two regions early. When asking for quota, give business context (use case, criticality, timeline), not only a number. For your own data stores, consider multi-region configurations. Agent Service state does not replicate or fail over, so plan to rebuild agents in the second region, without their earlier threads."
learn: [F4, F2, F5, J6]
repos: []
---
