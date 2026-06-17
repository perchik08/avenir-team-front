---
name: avenir-task-developer
description: Use when implementing one task from the Avenir Next.js + Strapi roadmap, especially when a task id or task markdown file from docs/avenir-nextjs-strapi-roadmap is provided.
---

# Avenir Task Developer

## Purpose

Implement one roadmap task completely enough for QA review. Work from the task file, not memory.

## Inputs

Expected argument: `task-id`, for example `01`, `14`, or `27`.

Load:

- `docs/avenir-nextjs-strapi-roadmap/tasks/<task-id>-*.md`
- `docs/avenir-nextjs-strapi-roadmap/ROADMAP.md`
- `.ai-factory/DESCRIPTION.md`
- `.ai-factory/ARCHITECTURE.md`
- `docs/avenir-nextjs-strapi-roadmap/SKILLS-RECOMMENDATIONS.md` when choosing specialized skills.

## Development Rules

- Implement only the selected task and required dependency updates.
- Do not mark checklist items; QA owns `[x]`.
- Do not run Product Owner review.
- Do not expose secrets; update `.env.example` for new required variables.
- Preserve unrelated user changes.
- Prefer project patterns and task-file requirements over generic assumptions.

## Skill Selection

Use specialized skills when relevant:

- Next.js/App Router work: installed Next.js skill if available, plus local React best-practices skill.
- Strapi/CMS work: installed Strapi skill if available.
- Monorepo/build/deploy work: Turborepo, `aif-ci`, `aif-dockerize`, or DevOps skill as applicable.
- UI/browser work: local `playwright` and `web-design-guidelines`.
- Verification: local `aif-verify` when useful.

If a recommended external skill is not installed, proceed with local project docs and official docs when needed.

## Required Self-Check

Before returning to the orchestrator:

1. Compare implementation against the task's acceptance criteria.
2. Compare implementation against the task's Definition of Done.
3. Run the smallest meaningful checks available for the changed area.
4. Inspect `git diff --check`.
5. Confirm no secrets or private URLs were added.

## Completion Report

Return:

- task id;
- status: `dev-done` or `blocked`;
- changed files;
- checks run and results;
- acceptance criteria coverage;
- known risks or blockers;
- exact follow-up needed if blocked.
