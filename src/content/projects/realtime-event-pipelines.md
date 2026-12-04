---
title: "Real-Time, Event-Based Pipeline Platform"
summary: "A reusable pattern for event-driven pipelines — change-data-capture and event streams on managed AWS services — applied across many data domains so every new feed starts from a proven, monitored design."
kind: work
period: "2022 – present"
status: "TELUS Health"
featured: true
order: 4
stack: ["AWS DMS", "Kinesis Data Streams", "Kinesis Firehose", "Lambda", "SQS", "SNS", "EventBridge", "Step Functions", "S3", "DynamoDB", "CloudWatch", "Python", "Docker", "CI/CD"]
metrics:
  - { label: "Data latency (CDC path)", value: "−80%" }
  - { label: "Pattern", value: "Reusable" }
---

## Context

Reporting and downstream systems were waiting on scheduled batch jobs. Rather than build one-off streaming jobs per source, the goal was a **repeatable event-based design** that any new data domain could adopt quickly and operate calmly.

## The pattern

```text
 Source DB ──▶ AWS DMS (CDC) ─┐
 App events ──▶ SNS / SQS ────┼──▶ Kinesis Data Streams ──▶ Lambda (validate · enrich · route) ──▶ S3 / warehouse
 Schedules ──▶ EventBridge ───┘                                     │
                                                                    └──▶ CloudWatch metrics · alarms · runbooks
```

- **Capture** changes with DMS and application events, rather than polling tables on a timer.
- **Buffer and fan out** with Kinesis, SQS and SNS so producers and consumers scale and fail independently.
- **Process serverlessly** with Lambda for validation, enrichment and routing; Step Functions where a workflow needs state.
- **Land data in layers** — raw first, then curated models in the lake and warehouse — so every step can be replayed.
- **Operate it**: fault-tolerant retries, freshness and volume monitoring, alerts that go to the right person.
- **Ship it like software**: containerised code, Git workflows and CI/CD for every pipeline.

## Design principles

| Principle | What it means in practice |
|---|---|
| Idempotent consumers | Re-delivering an event or re-running a job never double-counts |
| Raw first | Keep what arrived, so fixes and backfills don't depend on the source |
| Small blast radius | One domain's failure doesn't stall the others |
| Observable by default | Every pipeline emits the same health signals |

## Outcomes

- Data latency reduced by **80%** on the CDC-based path (see the [real-time ETL modernisation](/projects/realtime-etl-modernization/) case study).
- A shared blueprint that shortens the path from "new data source" to "monitored production pipeline".

Internal system details are confidential; this is a high-level description.
