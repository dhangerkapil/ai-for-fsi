---
title: Hand a PoC over to production
summary: Name an owner for every part, collect evidence against the seven evidence gates, have the receiving team own the first application, and rehearse recovery for every dependency.
audience: [Architects, Product owners, Operations teams]
pillars: [poc-to-production, observability-operations]
whenYouNeedIt: The demo works and someone asks when you can launch.
checks:
  - Every component has a named owner who has accepted it.
  - Evidence is kept for each of the seven evidence gates, and no gate is blank, skipped or "Not run".
  - The receiving team has rebuilt or changed and redeployed the application without help.
  - Recovery is rehearsed for every dependency, with measured recovery times.
  - No secrets in code or configuration; drift checks run on the infrastructure.
traps:
  - Handing over a demo that only its builders can run.
  - Assuming the platform restores agent state. Standard agent deployments have no built-in state replication, backups or point-in-time restore.
  - Keeping PoC shortcuts such as API keys, local logs and portal-created resources.
  - Asking for a launch date before anyone owns evaluation, cost and operations.
learn: [J5, J6, P2, P3, P7, P5, D1]
stepRefs: [[P3], [P7], [P3, P2], [P3], [J5], [J6], [P5]]
reviewed: "2026-12-19"
---
## Steps

1. Name owners for every part: models, gateway, knowledge, agents, tools, evaluation, operations and cost.
2. Keep an evidence pack for the seven gates in [Part 2 of Kapil's series on multi-agent systems in production](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/global-enterprise-multi-agent-systems-in-production-release-and-operations-part-/4564916). The table summarizes the evidence to retain. Review the [stop conditions for each gate](../../production/practices/#gates) before you decide. An exception is not a pass, and a blank, skipped or "Not run" row is not a green gate.

   | Evidence gate | Evidence to keep |
   | --- | --- |
   | Architecture and authority | Owners, trust boundaries, bounded orchestration and denied-access test results |
   | State and actions | Store lifecycles, state hydration, and approval, callback and cancellation tests |
   | Candidate and configuration | The exact manifest, serving pin, effective settings and recovery path |
   | Knowledge and controls | Permissions, deletion, results by cohort and enforcement on each path |
   | Privacy and operations | A review of the first write and every copy, access tests and safe diagnostics |
   | Performance and cost | Matched workloads, bounded retries, capacity and the cost of a useful task |
   | Recovery and handover | Supported restore and reconnection, measured drills, owners and runbooks |

3. Agree with the platform team which shared networking, identity, policy and monitoring resources they operate, using the baseline Foundry chat architecture in an Azure landing zone as the reference.
4. Have the receiving team rebuild or own the first application, so they can operate it on day two.
5. Move secrets to managed identity, logs to the central monitoring estate, and infrastructure to code with drift checks. For hosted agents, Terraform with the AzAPI provider can hold the agent configuration next to the infrastructure.
6. Rehearse recovery for every dependency. Standard agent deployments have no built-in state replication, backups or point-in-time restore, so recovery is your design.
7. Have people who know the architecture run the Well-Architected AI workload assessment before launch.
