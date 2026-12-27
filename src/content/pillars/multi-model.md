---
title: "Multi-model strategy"
short: "Multi-model"
order: 12
icon: layers
summary: "Plan for more than one model and provider, and for a gateway you may already own. Pick the smallest model that passes, and keep the model layer swappable."
whyItHappens: "Teams ask whether they need a large model before the decision, cost and integrations are scoped, build each new provider as a new project, and assume Foundry must replace the gateway, control plane or identity provider they already run. Partner models bring their own terms and billing units."
whatWorks:
  - step: "Choose model size from evidence"
    detail: "Scope the decision, estimate cost and run a PoC against the incumbent process. A smaller or fine-tuned model can meet the bar at lower cost and latency; benefits are not guaranteed, so compare it with your baseline."
    learn: [N1, O1, O2]
  - step: "Route by request where it fits"
    detail: "Model router selects a model per request based on complexity; pin the router version you tested, such as 2025-11-18."
    learn: [N6]
  - step: "Keep one endpoint in front of many models"
    detail: "Use a GenAI gateway in front of every provider for authentication, limits, routing and attribution, whether it is your existing gateway or Azure API Management."
    learn: [E3, E1]
  - step: "Approve providers and deployment types once"
    detail: "Distinguish models sold by Azure from partner and community models, review their license terms, and approve the deployment types and providers you will need up front."
    learn: [N2, N3, N5]
checklist:
  - "Model size was chosen from a measured PoC, not by default."
  - "All providers sit behind one gateway with consistent limits and attribution."
  - "Partner-model terms, hosting option and billing units are reviewed."
  - "A tested fallback model exists for each critical workload."
learn: [N1, N2, N3, N6, O1]
guides: [genai-gateway, claude-consumption-units, model-change-and-retirement]
selfCheck:
  - id: right-size
    question: "Have you tested whether a smaller or fine-tuned model passes?"
    fix: "Run the golden set on smaller and tuned candidates and compare cost and latency."
  - id: one-endpoint
    question: "Do all providers sit behind one gateway?"
    fix: "Route every provider through the GenAI gateway with shared limits and logging."
  - id: partner-terms
    question: "Have partner-model terms and billing units been reviewed?"
    fix: "Check data handling for the hosting option and add the billing unit to the chargeback model."
  - id: fallback
    question: "Is there a tested fallback model for critical paths?"
    fix: "Evaluate and deploy a fallback model and test the switch in the gateway."
---
