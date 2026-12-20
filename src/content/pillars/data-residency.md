---
title: "Data residency and model availability"
short: "Data residency"
order: 3
icon: globe
summary: "Where prompts are processed and where data rests are design decisions. So is checking that every model, feature and dependency exists in the regions you approved."
whyItHappens: "Deployment types set processing scope (Global, Data Zone, or Standard deployed in a region with processing that may occur within the selected geography), and teams sometimes pick one for capacity without deciding residency. Model, feature and quota availability differ by region and change over time, and the gap often shows up in a dependency (database, search, GPU or container hosting) rather than the model."
whatWorks:
  - step: "Decide residency explicitly"
    detail: "Record where prompts, retrieved content and diagnostic copies may be processed and stored. Then choose the deployment type that matches: Global processes across supported regions and Data Zone limits processing to the zone. Standard (Regional) deploys in a region, but processing may occur within the selected geography for operational reasons. Confirm the processing scope for each model and deployment before you promise it to a reviewer."
    learn: [F1, F2, F3]
  - step: "Keep a bill of materials per region"
    detail: "List every model version, deployment type, Foundry feature, tool and dependency the design needs and check each against the availability tables before committing to a region."
    learn: [F2, F4, F5]
  - step: "Approve at least two regions early"
    detail: "A second approved region gives you capacity headroom and a recovery option. Plan recovery per dependency, since standard Agent Service deployments have no built-in state replication."
    learn: [J6]
  - step: "Check per-model data terms"
    detail: "Data handling can differ by model and hosting option. For partner models such as Claude, check whether processing stays on Azure for the option you deploy."
    learn: [F6, N4]
checklist:
  - "Residency for prompts, outputs, retrieved content and telemetry is written down and approved."
  - "The deployment type for each model matches the residency decision."
  - "A per-region bill of materials has been checked for every model, feature and dependency."
  - "At least two regions are approved for the workload."
learn: [F1, F2, F3, F4, F5, F6]
guides: [data-residency-and-deployment-types, throughput-and-429s]
selfCheck:
  - id: residency-decision
    question: "Is the residency of prompts, outputs and telemetry an explicit, approved decision?"
    fix: "Write down where each kind of data may be processed and stored and get risk sign-off."
  - id: deployment-type
    question: "Does each deployment type match that residency decision?"
    fix: "Review each deployment against Global, Data Zone and Standard processing scopes and redeploy where needed."
  - id: region-bom
    question: "Have you checked every model, feature and dependency in each target region?"
    fix: "Build a per-region bill of materials from the availability tables before committing."
  - id: second-region
    question: "Is a second region approved and tested?"
    fix: "Approve a second region now and run the region path tests there."
---
