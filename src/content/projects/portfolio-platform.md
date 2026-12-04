---
title: "This Website & Its AWS Platform"
summary: "A fully static Astro site on S3 + CloudFront with OAC, ACM, Route 53 and a CodePipeline CI/CD — all defined in CloudFormation, rebuilt from a Plasmic + Next.js version with the contact API removed."
kind: personal
period: "2026"
status: "Launching"
featured: true
order: 10
stack: ["Astro", "Tailwind CSS", "CloudFormation", "S3", "CloudFront", "ACM", "Route 53", "CodePipeline", "CodeBuild"]
metrics:
  - { label: "Origin", value: "private S3 + OAC" }
  - { label: "Backend to run", value: "none" }
  - { label: "Stacks", value: "3" }
---

## From dynamic to static

The first version of this site was designed in Plasmic and served by Next.js, with an API Gateway + Lambda + DynamoDB + SNS backend for a contact form, deployed by a three-stack CloudFormation pipeline. Writing that down made the trade-off obvious: a recruiter-facing site is read-mostly, and a form endpoint is attack surface and maintenance for little value.

So the rebuild removed the API entirely. Contact is email, LinkedIn and GitHub; the page content lives in typed data files and Markdown, built to plain HTML.

## Architecture

```text
GitHub push ─▶ CodePipeline ─▶ CodeBuild (npm ci · astro build)
                                   ├─ s3 sync dist/ ─▶ private S3 bucket (no public access)
                                   └─ CloudFront invalidation

Visitor ─▶ Route 53 (A/AAAA alias) ─▶ CloudFront
             ├─ ACM certificate (apex + www), TLS 1.2+, HTTP/2 + HTTP/3
             ├─ CloudFront Function: www → apex redirect, /path/ → /path/index.html
             ├─ Response headers policy: HSTS, CSP, nosniff, frame-deny, referrer, permissions
             └─ Origin Access Control ─▶ S3
```

## Decisions

- **Three small stacks instead of one big one:** DNS (hosted zone), site (bucket + certificate + CDN + records), CI/CD (pipeline). The hosted zone can exist before the certificate can validate, which avoids the classic "stack hangs until nameservers propagate" trap.
- **Private bucket + OAC**, never a public S3 website endpoint.
- **Cache policy by file type:** hashed `/_astro/*` assets are immutable for a year; HTML revalidates and each deploy invalidates `/*`.
- **Security headers at the edge**, not in the app.
- **Everything reproducible:** `infra/deploy.sh` stands the whole thing up from a clean account.
