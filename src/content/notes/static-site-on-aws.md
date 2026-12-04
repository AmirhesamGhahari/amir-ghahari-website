---
title: "A static site on AWS the right way: private S3, OAC, CloudFront"
description: "Why this site uses an Origin Access Control bucket instead of S3 website hosting, plus the cache and security-header choices."
date: 2026-12-01
tags: ["AWS", "CloudFront", "CloudFormation", "S3"]
---

My previous site served from an S3 *website endpoint* with a public bucket policy. It worked — and it needed public access switched on, couldn't use HTTPS to the origin and made redirect logic awkward. The rebuild uses the current recommended pattern.

## The shape

```text
Route 53 ─▶ CloudFront ─▶ (Origin Access Control, SigV4) ─▶ private S3 bucket
```

- **Bucket is private** — all four public-access blocks on; the bucket policy allows only `cloudfront.amazonaws.com` *for this distribution's ARN*.
- **OAC replaces the older OAI**; it supports SSE-KMS and signs every request.
- **S3 REST endpoint, not website endpoint** — so directory URLs (`/projects/`) need help.

## Directory URLs: a 6-line CloudFront Function

```js
function handler(event) {
  var r = event.request, uri = r.uri;
  if (uri.endsWith('/')) r.uri = uri + 'index.html';
  else if (!uri.split('/').pop().includes('.')) r.uri = uri + '/index.html';
  return r;
}
```

The same function redirects `www` to the apex domain with a 301.

## Caching

- `/_astro/*` files are content-hashed → `Cache-Control: public, max-age=31536000, immutable`.
- HTML → `max-age=0, must-revalidate`, and each deploy invalidates `/*`.

## Headers at the edge

HSTS, `X-Content-Type-Options`, `X-Frame-Options: DENY`, a strict referrer policy and a Content-Security-Policy are set by a **response headers policy**, so no application code has to remember them.

## Deploying it

Three small CloudFormation stacks — DNS, site, CI/CD — keep each blast radius small and avoid the classic problem where an ACM certificate can't validate until the nameservers exist.
