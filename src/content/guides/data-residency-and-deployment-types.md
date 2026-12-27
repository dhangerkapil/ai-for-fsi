---
title: Decide data residency and deployment types
summary: Separate data at rest from where inference runs, pick a deployment type per workload, build a per-region bill of materials, and decide where every stored item may live.
audience: [Architects, Compliance teams, Legal teams]
pillars: [data-residency]
whenYouNeedIt: Before you approve regions or sign off a design with legal and compliance.
checks:
  - Every workload has a deployment type with a written reason.
  - A per-region bill of materials shows every model version, feature, tool and dependency as available in each approved region.
  - Every feature that stores content has an agreed storage location.
  - At least two regions are approved, and availability is re-checked after each design change.
traps:
  - Treating the resource's region as the place where inference happens.
  - Choosing a region because it supports Foundry, then finding a required feature or model version is missing there.
  - Forgetting features that store content, such as conversations, files and traces.
  - Approving one region only, then having nowhere to go when capacity or a model is missing.
learn: [F1, F2, F3, F4, F5, F6]
stepRefs: [[F1], [F1], [F2, F4, F5], [F3], [F6], [F4]]
reviewed: "2026-12-19"
---
## Steps

1. Separate data at rest, which stays in the resource's Azure geography, from where inference is processed.
2. Pick the deployment type per workload:

   | Deployment type | Where inference can be processed | Fits |
   | --- | --- | --- |
   | Global | Across supported regions | Workloads with no processing-location constraint. |
   | Data Zone | Within the specified data zone | Workloads that must stay in a zone such as the EU or US. |
   | Geography-based options | Within the selected geography | Workloads with a single-geography requirement. |

   The availability tables place Standard/Regional inference in the deployment region, while the privacy guidance for models sold by Azure allows processing across regions within the selected geography. Have compliance review both pages.

3. Build a per-region bill of materials: every model version, deployment type, feature, tool and dependency the design needs, checked against the model availability tables, the feature availability page and the Agent Service region support list. A region that supports Foundry can still lack a feature you need.
4. List every feature that stores content (responses, conversations, files, traces) and decide where each may live.
5. Review data terms per model family. For both Claude hosting options, the provider is the seller, operator and independent data processor under its own terms. Hosted on Azure keeps prompts and outputs on Azure. Provider-hosted processing can occur outside Azure and outside the selected geography.
6. Approve at least two regions early, and re-check availability whenever the design changes.
