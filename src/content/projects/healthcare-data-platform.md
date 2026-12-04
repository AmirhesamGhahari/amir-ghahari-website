---
title: "Enterprise Healthcare Data Platform"
summary: "A cloud-native analytics platform that centralises multi-source healthcare data, combining batch and streaming pipelines with a governed, dimensional serving layer."
kind: work
period: "2022 – present"
status: "TELUS Health"
featured: true
order: 3
stack: ["AWS Glue", "Kinesis", "Lambda", "S3", "Athena", "Redshift", "RDS", "dbt", "Airflow", "CloudWatch", "Power BI", "Tableau"]
metrics:
  - { label: "Faster analytics reporting", value: "60%" }
  - { label: "Data accessibility", value: "+50%" }
  - { label: "Query execution time", value: "−20%" }
---

## Context

At TELUS Health, analytics and reporting depended on data spread across many systems. The goal was a single, governed foundation that analysts and clinical stakeholders could self-serve from — fast, reliable and compliant.

## What I led

- **Unified lake and warehouse** on Amazon S3, Athena and Redshift, with a multi-layered architecture (raw → curated → serving) built with Lambda, Athena, RDS and Glue.
- **Batch and streaming ingestion** with AWS Glue, Kinesis and Lambda, transformed with dbt.
- **Dimensional modelling** — star and dimensional schemas — so BI users query business concepts rather than source tables.
- **Orchestration and monitoring** with Airflow and CloudWatch, plus Git workflows, Docker, Kubernetes and CI/CD for repeatable releases.
- **Query optimisation** for Power BI and Tableau, shortening dashboard refreshes.

## Outcomes

| Area | Result |
|---|---|
| Analytics reporting speed | 60% faster |
| Data accessibility for analytics teams | +50% |
| Query execution time | −20% |
| Governance | Stronger controls and compliance posture |

Details of the internal system are confidential; this is a high-level description.
