---
title: "Designing a data pipeline to cost a few dollars a month"
description: "The specific AWS choices — no NAT, Graviton, scale-to-zero Aurora, Step Functions instead of servers — and the trade-offs I accepted."
date: 2026-11-14
tags: ["AWS", "cost", "ECS Fargate", "Aurora", "Terraform"]
---

A pipeline you can't afford to leave running isn't a pipeline. For my deal-intelligence project I set a ceiling of "a few dollars to roughly $15 a month" and let it drive the design.

## What I changed, and what it traded away

| Choice | Saves | Trade-off |
|---|---|---|
| **No NAT gateway** — tasks in public subnets with a security group that allows *no inbound* | ~$30/month | Tasks have public IPs; safe only because nothing can connect in |
| **Aurora Serverless v2 with min capacity 0** | Idle database cost | A paused cluster takes ~10–15 s to resume on the first query |
| **ARM64 / Graviton** for builds and tasks | Cheaper compute | Images must be built for arm64 (CodeBuild on arm too) |
| **Step Functions + Fargate tasks** instead of a long-running server | Pay only while jobs run | More moving parts to define (all in Terraform) |
| **DynamoDB for tiny state** (initial vs periodic mode) | No extra service to run | One more table to think about |

## The part people forget: reads

Scale-to-zero is wonderful for batch and awkward for websites — traffic keeps the database awake, and the first visitor pays the resume penalty. So the read path is designed around **precomputed serving tables, API responses cached at the edge**, and a cache-warm step after each pipeline run, so visitors rarely reach Aurora at all.

## Rules I now follow

1. Write the cost ceiling in the README before writing infrastructure.
2. For every saving, write the trade-off next to it.
3. Prefer designs where idle is free over designs where busy is cheap.
4. Put alarms and a budget alert in the first commit, not the last.
