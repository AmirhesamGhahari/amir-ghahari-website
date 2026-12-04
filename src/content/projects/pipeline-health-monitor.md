---
title: "Data Pipeline Health Monitor"
summary: "A lightweight observability product concept: check whether pipelines are fresh, correctly sized and schema-stable, score each 0–100, and alert before dashboards break."
kind: personal
period: "2026"
status: "Early stage"
featured: false
order: 11
stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Docker Compose"]
metrics:
  - { label: "Checks", value: "freshness · volume · schema" }
  - { label: "Score", value: "0–100" }
---

## Idea

Pipelines fail silently: row counts drop, schemas change, jobs run late — and nobody knows until a business user complains. Enterprise tools exist, but small data teams (1–10 people) on Postgres, Airflow, dbt and AWS rarely can justify them.

## What exists

A FastAPI service with a strict layering rule — **routers contain no logic, services know nothing about HTTP, models never talk to routers** — plus SQLAlchemy models for pipelines, runs and anomalies, and Docker Compose for one-command local runs. Freshness and volume checks feed a pipeline health score.

## Next

Schema-drift detection, Slack alerting and a small dashboard. It is deliberately early: it is where I practise product thinking for data-reliability problems.
