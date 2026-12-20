---
title: "Our new agent could not pull its own container image"
pillar: identity-access
secondary: []
segments: [Insurance]
stage: Pilot
evidence: { source: C-F-4, basis: customers, count: 1 }
quote: "The deployment failed with an authorization error on the registry."
why: "Hosted agents need permission to pull from the container registry, run under their own identity, and call models and tools with a third set of permissions. Teams often grant one and miss another."
worked: "Map every identity in the deployment path before assigning roles: who pulls the image, who runs the agent, who calls models and tools, who reads traces. A user-assigned managed identity for image pull kept permissions stable across redeployments. Keep the role list per identity in the release record."
learn: [D3, D4, D1, D2]
repos: []
---
