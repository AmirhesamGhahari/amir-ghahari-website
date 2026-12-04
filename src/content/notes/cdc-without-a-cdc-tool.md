---
title: "Price history without a CDC tool: close the row, open a row"
description: "How I keep full version history of scraped listings in plain Postgres — and why the pattern makes pipelines idempotent."
date: 2026-11-20
tags: ["CDC", "SCD2", "PostgreSQL", "idempotency"]
---

Both of my marketplace pipelines ingest listings that change over time — a seller drops the price, edits a title, moves city. Overwriting rows loses exactly the signal I want. The fix is a slowly-changing-dimension (type 2) pattern implemented in the loader itself.

## The rule

For each incoming record, look up the **current** version (`valid_to IS NULL`) by its natural key:

| Situation | Action |
|---|---|
| No current row | insert with `valid_from = now()`, `valid_to = NULL` |
| Current row, tracked fields unchanged | do nothing |
| Current row, price / title / location changed | set `valid_to = now()` on the old row, insert a new current row |

```sql
-- close changed versions
UPDATE facebook.raw r
SET    valid_to = now()
FROM   staging s
WHERE  r.listing_id = s.listing_id
  AND  r.valid_to IS NULL
  AND  (r.price, r.title, r.location) IS DISTINCT FROM (s.price, s.title, s.location);

-- open new versions (new listings + just-closed ones)
INSERT INTO facebook.raw (...)
SELECT ...
FROM   staging s
LEFT   JOIN facebook.raw r
       ON r.listing_id = s.listing_id AND r.valid_to IS NULL
WHERE  r.listing_id IS NULL;
```

## Why it makes the job idempotent

Re-running the same batch finds every record already current and unchanged, so nothing is written. A crash halfway is safe: the next run completes the remaining changes. Idempotency is the property that lets me schedule the job aggressively and re-run it without fear.

## Details that bite

- Compare only **business-meaningful** columns. Including a "last seen" timestamp would create a new version every run.
- Use `IS DISTINCT FROM`, not `<>`, so `NULL` changes are detected.
- Run the close and open steps in **one transaction**, or readers can briefly see zero current rows.
- Index `(natural_key) WHERE valid_to IS NULL` — the hot lookup — as a partial index.
