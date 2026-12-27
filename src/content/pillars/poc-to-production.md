---
title: "PoC-to-production delivery"
short: "PoC to production"
order: 13
icon: rocket
summary: "Approvals, environment access and a missing serving foundation set the pace far more often than the model does."
whyItHappens: "Teams build the demo first and the foundation later. Foundry is a set of capabilities with dependencies that security teams approve one by one, environment access arrives in weeks rather than days, and custom stacks get built before the native option is tested. The pilot then stalls while the platform is retrofitted."
whatWorks:
  - step: "Serve models well first"
    detail: "Put a gateway in front of the model service. Use managed identity, a Foundry account and private endpoint per region, and per-request usage records. Test spillover inside an account separately from failover to another region. Add knowledge, then agents."
    learn: [E3, G3, P2]
  - step: "Start approvals in week 1"
    detail: "List the exact capabilities and dependencies the first use case needs (standard agent setup uses your own Storage, Foundry IQ (Azure AI Search), Azure Cosmos DB and Key Vault) and submit them before you build, not after the demo."
    learn: [C2, A1]
  - step: "Ask for environment access at kickoff"
    detail: "Bring network, DevOps and security teams into the kickoff and request the subscription, network path, identities and deployment pipeline in week 1. Keep a blocker list with named owners."
    learn: [P3]
  - step: "Test the simplest native option first"
    detail: "Measure a prompt agent with Foundry IQ and built-in tools against the requirement, and build custom components only where it fails a measured test."
    learn: [B1, M1, P1]
  - step: "Agree the acceptance evidence up front"
    detail: "Agree with risk and InfoSec which evaluation results and test runs count as evidence for go-live, and review readiness with the Well-Architected AI assessment."
    learn: [I1, P5]
checklist:
  - "A named owner for the platform, the use case and the go-live decision."
  - "The services, features and dependencies you need are approved for your environment."
  - "Subscription, network path, identities and pipeline were requested in week 1."
  - "The native option was measured before any custom component was built."
  - "Acceptance evidence is agreed with risk and InfoSec before the pilot starts."
learn: [A1, A2, P2, P3, P5]
guides: [poc-to-production-handover, security-and-architecture-review, throughput-and-429s]
selfCheck:
  - id: owner
    question: "Is there a named owner for the go-live decision?"
    fix: "Name one accountable owner and a backup before the pilot starts."
  - id: approvals
    question: "Are the services, features and dependencies you need approved for your environment?"
    fix: "Submit the full capability and dependency list to security review in week 1."
  - id: foundation
    question: "Do model calls go through a gateway with managed identity and private endpoints?"
    fix: "Build the stage 1 serving foundation before agents."
  - id: environment
    question: "Did the team have subscription, network and pipeline access in the first weeks?"
    fix: "Request environment access at kickoff and track blockers with named owners."
  - id: evidence
    question: "Has risk agreed what evidence will count for go-live?"
    fix: "Agree the golden set, evaluators and thresholds with risk up front."
---
