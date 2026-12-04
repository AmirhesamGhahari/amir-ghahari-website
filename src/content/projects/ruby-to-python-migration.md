---
title: "Ruby → Python Pipeline Migration"
summary: "Moved legacy Ruby data pipelines onto maintainable, tested and containerised Python, as part of a wider ETL modernisation programme."
kind: work
period: "2022 – present"
status: "TELUS Health"
featured: true
order: 5
stack: ["Python", "Ruby (legacy)", "SQL", "dbt", "Airflow", "Docker", "Git", "CI/CD", "AWS"]
metrics:
  - { label: "Runtime", value: "Ruby → Python" }
  - { label: "Delivery", value: "Containers + CI/CD" }
---

## Context

Some data pipelines lived as hand-deployed Ruby scripts that only a few people understood. They worked, but each change was risky, testing was thin and operating them took manual effort. The goal was to move them to **Python** — the team's common language for data — without losing trust in the numbers.

## Approach

1. **Inventory and characterise** every pipeline: inputs, outputs, schedules and downstream consumers.
2. **Port in small slices**, keeping the business logic identical first and improving structure second.
3. **Prove parity** by comparing the old and new outputs on the same inputs before switching consumers.
4. **Modernise the delivery**: packaged code, Docker images, Git workflows and CI/CD instead of manual deploys.
5. **Fold into the platform**: scheduling and transformations move into Airflow and dbt, with monitoring in place.
6. **Retire the old code** once the new path has proven itself.

## Why it matters

- One primary language for pipelines means any engineer can review, run and fix them.
- Tested, containerised code turns releases into routine, repeatable events.
- Less manual intervention and a smaller bus factor.

Internal system details are confidential; this is a high-level description.
