---
title: "Paired-region disaster recovery did not hold across services"
pillar: observability-operations
secondary: [data-residency]
segments: [Insurance]
stage: Production
evidence: { source: C-F-16, basis: customers, count: 2 }
quote: "The recovery plan assumed one paired region would work for every service."
why: "Each service has its own recovery model and regional availability, so a design that assumes one paired region for everything breaks somewhere. Standard Agent Service deployments have no built-in state replication or point-in-time restore."
worked: "Design recovery per component from requirements (recovery time, recovery point, which tasks must keep working) and rehearse it. A development or staging estate in another region gives a recovery foundation, but testing there does not reproduce production behavior."
learn: [J6]
repos: []
---
