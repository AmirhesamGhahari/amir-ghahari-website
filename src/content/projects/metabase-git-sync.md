---
title: "Metabase Git Sync — BI as Code"
summary: "Put Metabase dashboards, questions and collections under version control with Git sync, so BI content is reviewed, promoted and recovered like any other code."
kind: work
period: "2022 – present"
status: "TELUS Health"
featured: true
order: 7
stack: ["Metabase", "Git", "GitHub", "CI/CD", "Docker", "Python", "SQL"]
metrics:
  - { label: "BI content", value: "Versioned in Git" }
  - { label: "Promotion", value: "Reviewed, not manual" }
---

## Context

Dashboards are part of the data product, yet they are often edited live in the browser with no history. When something breaks, nobody can say who changed what, and moving a dashboard from a test environment to production means rebuilding it by hand.

## What I built

- **Git sync for Metabase content** — collections, saved questions and dashboards are exported to a repository and kept in step with the running instance.
- **Review through pull requests** — changes to important dashboards and SQL are visible, discussed and approved before they reach users.
- **Promotion across environments** with CI/CD, so the same reviewed content goes from development to production rather than being recreated.
- **History and recovery** — every change is a commit, so a bad edit can be traced and rolled back.

## Why it matters

- Analysts keep a fast, self-service tool; engineering gets the controls it expects.
- Fewer "who changed this dashboard?" surprises and less manual copying between environments.
- BI treated as part of the platform, alongside dbt models and infrastructure as code.

Internal system details are confidential; this is a high-level description.
