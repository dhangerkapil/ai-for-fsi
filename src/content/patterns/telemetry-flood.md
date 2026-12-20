---
title: "Turning on a governance integration flooded our telemetry"
pillar: observability-operations
secondary: [governance-risk]
segments: [Insurance]
stage: Production
evidence: { source: C-F-5, basis: customers, count: 1 }
quote: "Log volume jumped overnight and nobody could say which switch caused it."
why: "Governance and observability integrations can collect data at a broad scope once enabled, and nobody had reviewed what each one sends or how much."
worked: "Treat every telemetry and data-collection setting as a configuration item with an owner. Check what an integration collects, where it sends it and at what volume before enabling it broadly. Use Azure Policy to keep settings consistent, and set ingestion caps and alerts on log workspaces."
learn: [J1, J2, K6]
repos: []
---
