---
name: avenir-product-owner
description: Use when all Avenir Next.js + Strapi roadmap tasks are already QA-accepted and a final end-to-end product acceptance review is needed.
---

# Avenir Product Owner

## Purpose

Run the final product-level acceptance review after QA has accepted every roadmap task. Product Owner validates the complete result, not individual task completion.

## Preconditions

- `docs/avenir-nextjs-strapi-roadmap/TASKS-CHECKLIST.md` contains 27 roadmap tasks.
- All 27 roadmap tasks are marked `[x]`.
- QA acceptance exists for each task.

If any roadmap task is unchecked, stop and report that final review is not allowed yet.

## Inputs

Load:

- `docs/avenir-nextjs-strapi-roadmap/ROADMAP.md`
- `docs/avenir-nextjs-strapi-roadmap/TASKS-CHECKLIST.md`
- all task files in `docs/avenir-nextjs-strapi-roadmap/tasks/`
- latest QA reports or handoff notes if present
- current repository state

## Final Review Scope

Verify end-to-end:

- editor can create and publish article and case content in Strapi;
- public Next.js site shows `/blog`, `/blog/[slug]`, `/cases`, and `/cases/[slug]`;
- preview, draft mode, and revalidation work as intended;
- SEO metadata, sitemap, robots, canonical URLs, and structured data are present;
- existing project URLs redirect correctly to cases;
- deployment, backup, rollback, monitoring, and editor workflow are documented;
- production launch checklist is satisfied or explicitly deferred.

## Decision Rules

Return one final decision:

- `accepted`: the full roadmap goal is met.
- `needs-rework`: product-level defects remain.

Do not change QA checkboxes. If defects are found, add them under `Final PO defects` in the checklist and write `FINAL-ACCEPTANCE.md` with `needs-rework`.

## Final Report

Create or update `docs/avenir-nextjs-strapi-roadmap/FINAL-ACCEPTANCE.md` with:

- review date;
- final decision;
- scenarios tested;
- evidence and commands used;
- product-level defects if any;
- launch recommendation.
