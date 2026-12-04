---
title: "AWS Rightsizing & Cost Optimisation"
summary: "Reviewed how the data platform used AWS and rightsized compute, databases and storage, so it costs less to run without giving up reliability or performance."
kind: work
period: "2022 – present"
status: "TELUS Health"
featured: true
order: 6
stack: ["AWS Cost Explorer", "AWS Compute Optimizer", "CloudWatch", "RDS", "Redshift", "Lambda", "Kinesis", "S3", "Athena", "Cost allocation tags"]
metrics:
  - { label: "Focus", value: "Cost per workload" }
  - { label: "Guardrail", value: "No loss of reliability" }
---

## Context

Platforms accumulate cost quietly: instances sized for a peak that never came, streams with more capacity than they use, data that is never queried but always stored. The aim was to make the platform **cheaper to run on purpose**, not by cutting corners.

## Approach

1. **Measure first** — use Cost Explorer and tagging to see cost per service and per workload.
2. **Compare to real usage** — CloudWatch utilisation and Compute Optimizer recommendations against what was provisioned.
3. **Rightsize** databases, compute and stream capacity to match observed load, with headroom for peaks.
4. **Fix the shape of the data** — partitioning, file layout and lifecycle rules so queries scan less and old data moves to cheaper storage.
5. **Tune the heavy queries** that drive warehouse and BI cost.
6. **Keep it that way** — dashboards and alarms so drift shows up before the invoice does.

## Principles

- Never trade away reliability for a lower bill; change one thing at a time and watch the metrics.
- Prefer managed and serverless services where load is spiky.
- Treat cost as a feature that is reviewed, like performance.

Exact savings figures are internal; I'm happy to talk through the approach in an interview.
