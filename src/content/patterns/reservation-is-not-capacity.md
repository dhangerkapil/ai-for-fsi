---
title: "A reservation is a billing discount, not capacity"
pillar: capacity-throughput
secondary: [data-residency]
segments: [Cross-FSI]
stage: Production
evidence: { source: C-F-14, basis: customers, count: 3 }
quote: "We bought provisioned throughput and then could not deploy it where we wanted."
why: "A reservation is a billing discount. It does not reserve capacity in a region."
worked: "Deploy the provisioned capacity first, confirm it is running in the region you need, then buy the reservation to match. Keep spillover to standard deployments for peaks, and plan quota per subscription and region (moving quota means lowering it in one subscription before raising it in another)."
learn: [G2, G3, G1]
repos: []
---
