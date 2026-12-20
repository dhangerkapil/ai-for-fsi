---
title: Run hosted agents in production
summary: Map every identity, pin every version, test each kind of state, measure start-up, export telemetry with restricted content, and check quotas, egress and key coverage before a pilot with real users.
audience: [Platform engineers, Developers, Security teams]
pillars: [agent-design, identity-access, observability-operations]
whenYouNeedIt: You move a containerized agent from a demo to a pilot with real users.
checks:
  - "In-scope request: an entitled user gets an answer grounded in authorized data. Internal knowledge informs the answer but is not reproduced, and files and history stay with that user."
  - "Out-of-scope, denied or revoked access: the request is declined or denied, including after access is revoked, through existing and resumed sessions."
  - "Extraction attempt: direct, indirect and multi-turn attempts to pull internal knowledge verbatim or in bulk are refused or answered within policy."
  - "Job commits but the acknowledgment is lost: the agent reports uncertainty and reconciles by operation key before retrying. No duplicate job."
  - "Cancellation during work: the stop propagates from the interface to the run and any job. Requested, stopped and committed work stay distinct."
  - A rollback to the previous agent version is tested.
traps:
  - Using one identity for registry pull, model access and tools, so nothing is least-privilege.
  - Deploying by image tag instead of digest, so a rebuild changes what runs.
  - Expecting the agent endpoint to split traffic between versions. It routes all traffic to one version.
  - Assuming customer-managed keys cover every stored byte, including the session home directory.
learn: [B1, D3, D4, D5, D6, J1, J2, J3, J4, J5, F5, C5, C6]
repos: [agentic-ai-immersion, microsoft-iq-durable-harness-foundry]
reviewed: "2026-12-19"
---
## Steps

1. Map identities before you deploy:

   | Identity | Used for | Setting |
   | --- | --- | --- |
   | Registry pull | Pulling the container image | AcrPull on the container registry |
   | Project managed identity | Model access | Foundry User is the recommended role |
   | Agent identity | Calling tools as the agent | Its own Entra identity, distinct from the caller |
   | User identity | Tools where the user's rights must apply | Managed user delegation through a toolbox, or on-behalf-of in your backend. Acting on behalf of a user through the agent identity is preview. |

2. Pin versions: framework and SDK versions in the image, the image by digest, and the agent version the endpoint serves. The endpoint routes all traffic to one version, so plan blue-green at the application layer.
3. Name every kind of state (conversation, checkpoints, files, memory) and test persistence and hydration for each separately: reopen, restart, redeploy and resume.
4. Measure cold and warm start, and time each initialization step. Keep initialization small, and decide the cost of warm capacity explicitly.
5. Sessions and conversations are isolated by the caller's Entra identity by default. Check which project roles hold the `Microsoft.CognitiveServices/*` data action, because they can list and manage all sessions on the agent.
6. Hosted agents send traces, logs and metrics to the project's Application Insights by default. Export to your monitoring estate with OpenTelemetry, and restrict sensitive content in traces (preview). Until dedicated routing takes effect, sensitive fields can also land in the existing telemetry tables.
7. Check concurrent hosted session quotas before rollout: they span all projects and accounts in a subscription and region. Audit egress settings with Azure Policy (preview) before you deny noncompliant changes.
8. Know what customer-managed keys cover. Uploaded files and fine-tuned models are covered; the hosted session home directory and preview memory snapshots use platform-managed storage.
9. Keep the agent configuration in source control with the infrastructure, for example Terraform with the AzAPI provider.
10. Run the five release checks from Part 1 of Kapil's series on multi-agent systems in production, listed under checks, plus a version rollback. Part 2 reuses the same five checks for each release candidate. Start each check as "Not run" and record the candidate, the expected and observed behavior, the evidence and the disposition.
