---
title: "Identity and access"
short: "Identity & access"
order: 2
icon: key-round
summary: "A single request crosses several identities: the user, the app, the agent, the image pull and each tool. Map them all before you assign a permission."
whyItHappens: "Teams grant one role and miss another. Hosted agents need permission to pull their image, run under their own identity and call models and tools with a third set of permissions. API keys still in use hide who called what. Security reviews then ask for exact least-privilege roles for every tool, and the answer does not exist yet."
whatWorks:
  - step: "Replace API keys with Microsoft Entra ID"
    detail: "Use managed identities and role-based access control for every model, agent and tool call. API keys lack per-user traceability, and the Agent Service requires Entra ID."
    learn: [D1, D2]
  - step: "Map every identity in the request path"
    detail: "Write down who pulls the image (AcrPull), who runs the agent, who calls models and tools, and who reads traces. A user-assigned managed identity for image pull keeps permissions stable across redeployments."
    learn: [D3, D4]
  - step: "Scope Foundry roles to the smallest resource"
    detail: "Match responsibilities to Foundry User, Foundry Project Manager, Foundry Owner or Foundry Account Owner, scoped to the project or resource rather than the subscription."
    learn: [D2]
  - step: "Carry the user identity to data and tools"
    detail: "Prefer managed user delegation through a toolbox. Where a backend needs on-behalf-of, validate the incoming token for that API and exchange it for a delegated one. Probe with two test users with different entitlements."
    learn: [D6, D5]
  - step: "Federate when the identity provider is not Entra"
    detail: "Federate workload identities from the existing identity provider or Kubernetes into Microsoft Entra ID, and keep policy decision points separate from enforcement points."
    learn: [D1]
checklist:
  - "No API keys are used for model, agent or tool calls in any environment."
  - "Every identity in the deployment and request path is documented with its exact roles."
  - "Role assignments are scoped to the project or resource, not the subscription."
  - "A denied-user test proves that one user cannot see another user's data or sessions."
learn: [D1, D2, D3, D4, D5, D6]
guides: [security-and-architecture-review, hosted-agents-in-production]
selfCheck:
  - id: keyless
    question: "Have API keys been replaced by Entra ID and managed identities everywhere?"
    fix: "Disable local key auth and move every caller to managed identities with RBAC."
  - id: identity-map
    question: "Is every identity in the request and deployment path documented with its roles?"
    fix: "Draw the path (image pull, runtime, models, tools, traces) and list the exact role per identity."
  - id: least-privilege
    question: "Are role assignments scoped to the project or resource?"
    fix: "Reassign broad subscription roles to the narrowest Foundry role and scope."
  - id: user-context
    question: "Do tools and retrieval act with the user's own permissions?"
    fix: "Use toolbox delegation or on-behalf-of and test with two differently entitled users."
---
