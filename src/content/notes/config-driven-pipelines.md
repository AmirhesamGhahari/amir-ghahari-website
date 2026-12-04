---
title: "Config-driven pipelines: add a new event with a YAML file"
description: "Why my ticket pipeline needs no code or migration to track a new event — and the boundaries that keep it that way."
date: 2026-11-08
tags: ["python", "pydantic", "design", "pipelines"]
---

The first event I tracked was one festival. The tenth shouldn't cost an afternoon. The pipeline now treats an **event as data**: a YAML file describing what to search, where, and how often.

```yaml
event_key: "electric_island_sep_2026"
event_name: "Electric Island September 2026"
event_keyword: "electric island"
search_terms: ["electric island", "electric island ticket"]
initial_run:  { cities: ["Toronto, Ontario"], use_deduplication: false, listings_per_search: 50 }
periodic_run: { cities: ["Toronto, Ontario"], use_deduplication: true,  listings_per_search: 24, days_listed: "1" }
```

```bash
run-pipeline from-apify --config electric_island_sep_2026 --mode initial
```

## What makes this work

- **A registry table**: the event is inserted on first run, so there is nothing to migrate.
- **Validated config**: Pydantic models reject unknown or malformed fields at start-up instead of mid-run.
- **Everything source-specific lives behind an adapter** — the transform layer sees the same raw shape regardless of source.
- **Two modes in config, not code**: *initial* (deep backfill) and *periodic* (recent only), with different limits.

## Boundaries I keep

Config may choose **what** and **how much**, never **how to interpret**. The moment a YAML file needs conditional logic, it belongs in code with tests. Nineteen events later, that line has held.
