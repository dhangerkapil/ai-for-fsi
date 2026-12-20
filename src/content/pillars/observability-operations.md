---
title: "Observability and operations"
short: "Observability & ops"
order: 8
icon: activity
summary: "Production agents need one telemetry estate with an owner, settings that are verified end to end, and a recovery plan that has actually been rehearsed."
whyItHappens: "Telemetry ends up in several places and nobody owns the dashboard. An integration switched on broadly floods log volume. Settings drift between infrastructure code and the portal, and recovery plans assume one paired region works for every service when each service has its own recovery model."
whatWorks:
  - step: "Send telemetry to one estate"
    detail: "Hosted agents send traces, logs and metrics to the project's Application Insights by default; use OpenTelemetry to export elsewhere. Keep the correlation ID from the gateway through every tool call."
    learn: [J1]
  - step: "Protect sensitive content in traces"
    detail: "Decide what trace content is captured and restrict access to sensitive fields (preview). Check where sensitive fields land until dedicated routing takes effect."
    learn: [J2]
  - step: "Give every setting an owner"
    detail: "Treat telemetry and data-collection settings as configuration items. Check what each integration collects before enabling it, keep settings consistent with Azure Policy, and set ingestion caps and alerts."
    learn: [K6, J5]
  - step: "Review recurring issues weekly"
    detail: "Use Insights to find recurring failures and token spikes, and turn each one into a test. Sending an insight to Agent Optimizer for a candidate fix is in preview."
    learn: [I5, I3]
  - step: "Rehearse recovery per component"
    detail: "Plan recovery time, recovery point and must-work tasks per dependency. Standard Agent Service deployments have no built-in state replication or point-in-time restore, so rehearse until an authorized user can complete the task again."
    learn: [J6]
checklist:
  - "All agent and gateway telemetry lands in one Application Insights and Log Analytics estate."
  - "A correlation ID follows each request from the gateway through every tool call."
  - "Dashboards and alerts have a named owner, and log workspaces have ingestion caps."
  - "Recovery has been rehearsed per component, not assumed from region pairing."
learn: [J1, J2, J6, I5, K6]
guides: [hosted-agents-in-production, attribute-and-cap-cost]
selfCheck:
  - id: one-estate
    question: "Does all agent telemetry land in one place with a named owner?"
    fix: "Route hosted-agent telemetry through OpenTelemetry to one estate and assign the dashboard an owner."
  - id: correlation
    question: "Can you follow one request from the gateway through every tool call?"
    fix: "Propagate a correlation ID from the gateway and log it on every hop."
  - id: settings-owner
    question: "Does every telemetry and data-collection setting have an owner?"
    fix: "Track settings as configuration items in code and enforce them with Azure Policy."
  - id: recovery
    question: "Have you rehearsed recovery for every component?"
    fix: "Write per-component recovery targets and run a rehearsal in a second region."
---
