---
number: 2
title: "Map every identity in a request's path before you assign a permission"
part: "Design and security"
pillar: identity-access
summary: "A single request passes through several identities: the caller, the principal that deploys the image and the one that pulls it, the runtime, the end user when work is delegated, and each tool service. Map them all before granting anything. When downstream work must act for the user, use the on-behalf-of flow properly: validate the token issued for your API and exchange it for a delegated token scoped to the downstream service, never forward the original. Keep MCP and Toolbox clients that carry identity scoped to one request, and enforce ownership of stores on the server."
watchFor:
  - "Forwarding the user's original token or a user ID and assuming that performs the on-behalf-of exchange."
  - "Trusting client headers that can be spoofed, or quietly falling back to app-only access for deferred work."
  - "Process-wide MCP connections that keep one user's identity for the next request."
check: "Two differently entitled test users probe history, files, retrieval, tool results and delayed callbacks, including guessed IDs, reused connections and resumed sessions."
learn: [D3, D6, D5]
post: multi-agent-production-part-1
---
