---
title: "We need agents to run in our own runtime"
pillar: agent-design
secondary: [security-networking]
segments: [Banking, "Capital Markets"]
stage: Pilot
evidence: { basis: customers-at-least, count: 4 }
quote: "Our controls for keys, network and logging already apply to our container platforms, so that is where agents should run."
why: "Managed agent hosting removes platform work, but some regulated controls are easier to prove on infrastructure the firm already runs and audits."
worked: "Decide where agent compute runs per workload: managed hosted agents when their identity, isolation, versioning and tracing meet your controls; hosted agents on your own AKS cluster, or your own container platform, when you must bring specific encryption, network or audit controls. Validate the encryption and isolation boundary of each option and test cold and resumed sessions."
learn: [J3, D5, C6, J1]
repos: [microsoft-iq-durable-harness-foundry]
---
