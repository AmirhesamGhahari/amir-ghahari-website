---
title: "Ticket Market Intelligence"
summary: "A config-driven pipeline that tracks resale ticket prices across multiple sources, keeps full price history with CDC, and enriches listings with SQL — add a new event with one YAML file and zero code changes."
kind: personal
period: "2026 · ongoing"
status: "In progress"
featured: true
order: 2
stack: ["Python 3.12", "PostgreSQL", "SQLAlchemy 2", "Alembic", "Pydantic Settings", "Click + Rich", "Apify", "AWS ECS Fargate", "Aurora", "EventBridge", "Lambda", "Terraform", "CodePipeline"]
metrics:
  - { label: "Event configs", value: "19" }
  - { label: "Sources", value: "Marketplace · StubHub · SeatGeek" }
  - { label: "Schedule", value: "every 6 h" }
  - { label: "Commits", value: "88" }
repo: "https://github.com/AmirhesamGhahari/ticket-market-intelligece"
---

## The problem

Resale tickets for festivals and concerts are scattered across marketplaces, groups and resale sites. Each holds part of the market, nobody keeps history, and buyers can't tell whether a price is fair or falling. The product idea is *information, not ticket sales*: discover public listings, normalise them into one database, analyse, and link back to the seller.

## How it works

```text
Source scrapers (Marketplace · StubHub · SeatGeek)
        │   one YAML config per event → one run per city
        ▼
Stage 1  raw_extract         CDC: every listing version kept, valid_from / valid_to
        ▼
Stage 2  transformed         SQL enrichment, idempotent, safe to re-run
                              · quantity extraction ("2x" patterns)
                              · ticket type: VIP / GA
                              · event-day detection (Fri / Sat / Sun)
                              · price-anomaly flags and relevance scoring
```

## Decisions worth explaining

**Config over code.** An event is a YAML file (search terms, cities, run modes, listing limits). Pipelines register the event in the database on first run — no migration, no deploy. Nineteen events are tracked this way.

**Source polymorphism.** Each source has its own scraper and Stage 1 adapter but lands in comparable raw tables, so enrichment and analytics don't care where a listing came from.

**Two run modes.** *Initial* backfills everything the source exposes; *periodic* fetches only recent listings with source-level deduplication — cheap enough to run every few hours.

**Enrichment in SQL.** Stage 2 is SQL on purpose: it is reviewable by analysts, re-runnable after editing a rule, and doesn't need new scraped data to iterate.

**Audit trail.** Every Stage 1 and Stage 2 execution writes to a `pipeline_runs` table with record counts.

**Serverless-style infra.** EventBridge triggers a Lambda fan-out that starts one Fargate task per config; secrets live in Secrets Manager; Aurora sits in private subnets; CloudWatch alarms notify by SNS email. Everything is Terraform modules (networking, ECR, Aurora, secrets, ECS, scheduler, CodePipeline, monitoring).

## What it demonstrates

- Designing for **extensibility**: new events and new sources without touching core code.
- Treating history as a first-class feature (CDC / SCD2) rather than overwriting rows.
- Operating discipline — idempotency, run auditing, alarms, IaC — on a personal project.
