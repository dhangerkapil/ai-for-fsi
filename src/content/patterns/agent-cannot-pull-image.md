---
title: "Our new agent could not pull its own container image"
pillar: identity-access
secondary: []
segments: [Insurance]
stage: Pilot
evidence: { basis: customers, count: 1 }
quote: "The deployment failed with an authorization error on the registry."
why: "Hosted agents need permission to pull from the container registry, run under their own identity, and call models and tools with a third set of permissions. Teams often grant one and miss another."
worked: "Map every identity in the deployment path before assigning roles: who pulls the image, who runs the agent, who calls models and tools, who reads traces. If you want a user-assigned managed identity for the project, choose it when you create the project (you can't switch the identity type later), then grant it AcrPull on the registry, or Container Registry Repository Reader if the registry uses ABAC repository permissions. Keep the role list per identity in the release record."
learn: [D3, D4, D1, D2]
repos: []
---
