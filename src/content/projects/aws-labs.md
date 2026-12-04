---
title: "AWS Hands-On Labs"
summary: "The same small web app deployed three ways — EC2, containers on ECS, and fully serverless with Lambda — to compare operations, cost and complexity first-hand."
kind: personal
period: "Learning labs"
status: "Hands-on"
featured: true
order: 9
stack: ["EC2", "ECS", "Docker", "Lambda", "API Gateway", "DynamoDB", "S3", "Flask", "CloudFormation"]
metrics:
  - { label: "Deployment models", value: "3" }
  - { label: "Certs behind it", value: "4× AWS certified" }
repo: "https://github.com/AmirhesamGhahari"
---

## Why

Certification study is more durable when you can feel the trade-offs. I built one small site — profile page and notes — three different ways.

| Variant | Shape | What I learned |
|---|---|---|
| **EC2** | Flask app bootstrapped by user-data on an instance | Simplest mental model; you own patching, scaling and uptime |
| **ECS** | The same app in a Docker image on ECS | Reproducible builds and rollouts; networking and task roles matter |
| **Serverless** | Static pages on S3 + Lambda functions behind API Gateway (get/post notes, get profile) | Near-zero idle cost; cold starts, IAM and CORS become the work |

These labs fed directly into the infrastructure choices in my other projects — Fargate over always-on servers, Lambda for glue, static hosting for anything read-mostly.
