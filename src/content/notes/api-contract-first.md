---
title: "Write the API contract before the frontend exists"
description: "The conventions I put in a data API's v1 contract — envelopes, nulls, time zones and errors — so the frontend and API never argue."
date: 2026-11-02
tags: ["API design", "FastAPI", "data products"]
---

When a data team ships an API, the dangerous bugs are not crashes — they're quiet misunderstandings: is `0` a price or "unknown"? Which time zone? Is this number fresh? I now write a short contract first and treat it as the agreement between backend and frontend.

## Conventions worth stealing

| Topic | Rule |
|---|---|
| Methods | Read-only data API → every endpoint is `GET`; each page is its own URL |
| Versioning | Path prefix `/v1` |
| Names | `snake_case`, same as the serving-table columns |
| Missing data | `null`, **never** `0` or `""`; the UI decides how to say "not enough data" |
| Time | ISO 8601 in the business time zone *with offset* (`-04:00` / `-05:00`) |
| Units | Currency stated once in the contract, not repeated per row |

## The envelope

```json
{ "data_as_of": "2026-10-23T10:02:11-04:00", "data": { } }
```

`data_as_of` is the **oldest** build time among the tables the endpoint read. A failed model can leave one table stale; the number tells the truth about the weakest link, not the best one.

## Errors have one shape

```json
{ "error": { "code": "invalid_parameter", "message": "window must be one of: 30d, 15d, 7d, 3d, 1d", "request_id": "abc123" } }
```

A stable `code` for machines, a human `message`, and a `request_id` that matches a line in the logs.

## Why bother

The contract lets the dbt serving models, the API and the frontend be built in parallel and reviewed against one document. Disagreements become edits to a file, not debugging sessions.
