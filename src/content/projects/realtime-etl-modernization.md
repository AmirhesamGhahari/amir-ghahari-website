---
title: "Real-Time ETL Modernisation"
summary: "Migrated legacy batch ETL to event-driven, serverless streaming with AWS DMS, Kinesis and Lambda — cutting data latency by 95% while making operations calmer."
kind: work
period: "2022 – present"
status: "TELUS Health"
featured: false
order: 8
stack: ["AWS DMS", "Kinesis Data Streams", "Lambda", "Docker", "CI/CD", "CloudWatch", "Python"]
metrics:
  - { label: "Data latency", value: "−95%" }
  - { label: "Manual intervention", value: "reduced" }
---

## Context

Legacy ETL moved data on a schedule, so downstream reporting was always behind and failures needed people. The brief: get fresher data with fewer moving parts and more resilience.

## Approach

```text
Source DBs ──▶ AWS DMS (CDC) ──▶ Kinesis Data Streams ──▶ Lambda (serverless processing) ──▶ lake / warehouse
                                          │                         │
                                          └───── retries ───────┴──▶ CloudWatch alarms
```

- **Migrated ingestion** to AWS DMS change capture feeding Kinesis Data Streams.
- **Designed serverless processing layers** with Lambda so capacity follows load.
- **Built fault-tolerant retries and monitoring**, so transient failures heal themselves and persistent ones page the right person.
- **Automated deployments and pipeline management** with Docker and CI/CD.

## Outcomes

- Data latency reduced by **95%**.
- Improved processing efficiency and reliability, with less manual intervention.

Internal system details are confidential; this is a high-level description.
