---
title: "Agent telemetry without one estate or one owner"
pillar: observability-operations
secondary: []
segments: [Cross-FSI]
stage: Production
evidence: { source: C-F-29, basis: customers, count: 3 }
quote: "Agent telemetry is in three places and nobody owns the dashboard."
why: "Gateway, agent and tool telemetry were set up by different teams with no shared correlation ID and no owner for the whole view."
worked: "Send hosted-agent telemetry through OpenTelemetry to one Application Insights and Log Analytics estate, keep the correlation ID from the gateway through every tool call, restrict sensitive content in traces (preview), and give the dashboard and alerts a named owner. Review recurring issues weekly with Insights (preview) and turn each into a test."
learn: [J1, J2, I5]
repos: [agentic-ai-immersion]
---
