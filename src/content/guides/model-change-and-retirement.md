---
title: Change or retire a model without a fire drill
summary: Keep a frozen golden dataset and agreed evaluators per use case, compare current and candidate models on them, re-check data terms, promote in stages and track retirement dates early.
audience: [Platform engineers, Data scientists, Model risk teams]
pillars: [model-lifecycle, evaluation-quality]
whenYouNeedIt: A model version is retiring, a better or cheaper model ships, or a provider changes its terms.
checks:
  - Pass thresholds for quality, safety, latency and cost are agreed before the comparison runs.
  - Skipped checks count as failures, not as passes.
  - A rollback to the previous deployment is tested, not just planned.
  - Every production deployment has a known retirement date and upgrade policy on file.
traps:
  - Changing the dataset or evaluators between the baseline and candidate runs.
  - Reading only the average score and missing a regression on one document type or cohort.
  - Leaving a deployment on manual upgrade and finding out it stopped working when the model retired.
  - Promoting straight to all traffic with no previous deployment left to roll back to.
learn: [L1, L2, L3, L4, I1, I3, F3]
stepRefs: [[I1], [L3], [F3], [L3], [L1, L2], [L4], [I3]]
reviewed: "2026-12-19"
---
## Steps

1. Keep a frozen golden dataset per use case, with expected outputs and agreed evaluators. Decide whether each use case needs single-turn or whole-conversation evaluation.
2. Run the current model and the candidate on the same dataset with identical evaluators. Compare quality, safety, latency and cost, and break the results down by cohort and document type.
3. Re-check the data, privacy and abuse-monitoring terms for the candidate model. Note when abuse monitoring can lead to human review of flagged data.
4. Promote in stages: shadow traffic or a small share first, then wider. Keep the previous deployment for rollback until the new one has run cleanly for an agreed period.
5. Track lifecycle dates. Look up each model version's lifecycle stage, retirement date and suggested replacement, and schedule the work well before the date.
6. Set the upgrade behavior per deployment on purpose. The version upgrade policy (`versionUpgradeOption`) applies to Standard deployments only; provisioned deployments don't take it, so plan a manual migration for each one: deploy the new version, test it, and move traffic yourself.

   | Version setting | What happens | Use it when |
   | --- | --- | --- |
   | `OnceNewDefaultVersionAvailable` (Standard only) | The deployment moves to the new default version | Low-risk workloads where you accept changes you have not tested. |
   | `OnceCurrentVersionExpired` (Standard only) | The deployment moves when its version expires | You want a safety net but will test ahead of the date. |
   | `NoAutoUpgrade` (Standard only) | Nothing changes until you upgrade | Regulated workloads that need tested, approved changes. The deployment stops working if the model retires first. |

7. Run the same suite on a schedule with continuous or scheduled evaluation, so drift shows up before users notice.
