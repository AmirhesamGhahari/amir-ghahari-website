---
title: "Robust price stats: exclude outliers with median multiples"
description: "Why I trim listings outside 0.3×–3× the median before computing averages and percentile cutoffs."
date: 2026-10-28
tags: ["data quality", "dbt", "SQL", "statistics"]
---

Scraped prices contain placeholders ($1, $9,999), bundles and typos. A plain average of that is meaningless, and a single $1 listing can drag a "cheapest 25%" cutoff to nothing.

## The approach

Before computing daily statistics per product model, I drop listings that fall outside a band around that model's **median**:

```sql
with med as (
  select product_model,
         percentile_cont(0.5) within group (order by price) as median_price
  from   {{ ref('dim_classified_listings') }}
  group  by 1
)
select l.*
from   {{ ref('dim_classified_listings') }} l
join   med using (product_model)
where  l.price between 0.3 * med.median_price and 3.0 * med.median_price
  and  l.condition <> 'Poor'
  and  not l.has_defect_keyword
```

Why the **median** and not the mean: it isn't dragged by the very outliers I'm trying to remove. Why **multiples** rather than standard deviations: marketplace prices are skewed, and a ratio band is easier to explain to non-statisticians.

## Keep it honest

- Put the thresholds in dbt vars, not buried in SQL.
- Add a dbt test that fails when too many rows are excluded for a model — it usually means the *classifier* drifted, not the market.
- Report "all configurations" on any average that mixes variants, so the number isn't over-read.
