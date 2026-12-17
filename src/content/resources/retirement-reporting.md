---
status: published
title: Review a retirement plan chart
summary: Follow a plain-language request into a dated series and chart configuration, then check it against the underlying data.
kind: Sample
sectors: [capital-markets]
cases: [fund-report]
source: fsi-agentic-reporting-copilot
file: README.md
reviewed: "2026-12-17"
topic: Asset management
audience: Reporting engineers and investment operations
needs: Review the input and output examples. Follow the sample requirements before any separate model or charting setup.
limit: The sample demonstrates retirement plan reporting. It cannot validate actual investment performance or attribute a return to a strategy.
tags: [pension, fund, portfolio, asset management, 401k, chart, reporting, benefits]
---

Take one plan, one variable and a fixed date range. Check the generated chart configuration against the first and last source observations. Read the commentary only after verifying the units and time window.

## Bring back to your team

Design an acceptance row for missing dates, a renamed series and an empty interval. Specify when a chart should be withheld instead of filling in values.
