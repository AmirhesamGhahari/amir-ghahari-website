---
title: "Marketplace Great Deals"
summary: "An end-to-end deal-intelligence platform: scheduled scraping, CDC price history, LLM classification, dbt marts, a read-only API and a static site — engineered to run for a few dollars a month on AWS."
kind: personal
period: "2026 · ongoing"
status: "In progress"
featured: true
order: 1
stack: ["Python 3.12", "PostgreSQL / Aurora Serverless v2", "SQLAlchemy 2", "Alembic", "dbt", "Gemini", "FastAPI + Mangum", "Lambda", "ECS Fargate (ARM64)", "Step Functions", "EventBridge", "DynamoDB", "SNS", "Terraform", "CodePipeline", "Astro", "CloudFront"]
metrics:
  - { label: "Schedule", value: "every 3 h" }
  - { label: "Terraform modules", value: "14" }
  - { label: "Cost ceiling (design)", value: "≈ $15 / mo" }
  - { label: "Commits", value: "97" }
repo: "https://github.com/AmirhesamGhahari/FB-MarketPlace-GreatDeal"
---

## The problem

Second-hand marketplaces are noisy: spam, mis-priced listings, free-text titles and no price history. I wanted to answer one question per product model — *is this a good price right now?* — and be told when a real deal appears. The constraint I set myself: production-grade engineering, but cheap enough to leave running.

## Architecture

```text
EventBridge (every 3h)
   └─ Step Functions
        ├─ Lambda "fan-out"  → reads DynamoDB state (initial | periodic) per category config
        ├─ Map (max 3 concurrent) → ECS Fargate task per category
        │     scrape → Stage 1 CDC → LLM classify → Aurora
        ├─ ECS task: dbt build (once)  → transformed + serving marts
        └─ ECS task: notify            → deal rules → one SNS email digest

Aurora Serverless v2 (PostgreSQL 16, private subnets)
   ├─ facebook.raw         full version history per listing (valid_from / valid_to)
   ├─ facebook.classified  LLM-enriched rows
   └─ transformed.*        dbt marts: daily stats, top deals, product summary

Read path:  CloudFront ─▶ API Gateway ─▶ Lambda (FastAPI via Mangum) ─▶ serving tables
            CloudFront ─▶ S3 (Astro static site)
CI/CD:      GitHub push ─▶ CodePipeline ─▶ CodeBuild ─▶ ECR (ARM64) ─▶ new ECS task definition
```

## Decisions worth explaining

**CDC with closed-and-reopened rows.** Each scrape is compared with the current version of every listing. New listings are inserted; unchanged ones are skipped; if price, title or location changed, the old row is closed (`valid_to = now()`) and a new one is opened. Price history falls out for free and both stages are **idempotent** — re-running is always safe.

**State in DynamoDB, not in code.** The first successful run for a category switches it from *initial* (deep backfill) to *periodic* (recent listings only, with deduplication). Resetting is deleting one item.

**Cost-aware networking.** Fargate tasks run in public subnets with no inbound rules instead of paying for a NAT gateway (~$30/month); the database stays in private subnets reachable only from the task security group. Everything is ARM64 (Graviton), so local images match production.

**Statistics that resist junk.** Daily marts compute rolling 1/3/7/30-day windows with averages and a 25th-percentile "cheapest quarter" cutoff. Outliers (below 0.3× or above 3× the median), "poor" condition items and listings with defect keywords are excluded before the numbers are computed.

**Canonical products, because LLM output is free text.** The classifier's `product_model` can be spelled many ways, so the serving layer maps to a canonical product table with slugs (`iphone-16-pro-max`) — no duplicate pages, stable URLs.

**API contract first.** The frontend and API agree on a written v1 contract: GET-only, snake_case, JSON envelope with `data_as_of`, `null` (never `0` or `""`) for missing values, timestamps in Toronto time with offset, and one uniform error shape with a `request_id`.

**Scale-to-zero vs. a website.** Aurora can auto-pause, but web traffic would keep it awake and a paused cluster takes ~10–15 s to resume. The design leans on aggressive caching and a cache-warm step so visitors rarely touch the database.

## What it demonstrates

- Orchestrating a multi-step pipeline with Step Functions rather than a long-running server.
- Treating an LLM as one *validated, auditable* stage in a pipeline (raw → classified → modelled).
- Infrastructure as code across networking, compute, data, API, CDN, monitoring and CI/CD — all in Terraform modules.
- Designing for cost from day one and writing the trade-offs down.

## Status

Pipeline, dbt marts, API and infrastructure are built; the public frontend and CI/CD hardening are the active work.
