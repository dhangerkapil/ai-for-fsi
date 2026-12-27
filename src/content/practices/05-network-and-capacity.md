---
number: 5
title: "Validate every network path and capacity limit before the first regional rollout"
part: "Design and security"
pillar: security-networking
summary: "Map every path the system uses (image build and pull, ingress, egress, models, tools, retrieval, identity, telemetry and recovery) and validate DNS, routes, private endpoints, firewall rules and TLS for each. Some network choices can only be made when resources are created. Capacity has several separate limits, and concurrent hosted-session quota is shared by every project in a subscription and region. Absorb bursts with bounded admission, queues, a limited number of retries with backoff and jitter, and circuit breakers."
watchFor:
  - "Assuming an inbound private endpoint makes every dependency private."
  - "Expecting another project to add hosted-session quota in the same subscription and region."
  - "Retry layers that multiply each other."
check: "A region, network and capacity matrix that tests throttling, quota exhaustion, DNS failure, denied destinations and resume contention in each region."
learn: [F5, C1, U5]
post: multi-agent-production-part-1
features: ["Network egress controls"]
---
