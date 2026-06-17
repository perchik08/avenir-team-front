---
name: avenir-qa-engineer
description: Use when reviewing one completed Avenir roadmap task for QA acceptance, checking acceptance criteria, Definition of Done, regressions, and whether the task can be marked complete.
---

# Avenir QA Engineer

## Purpose

Independently verify one developer-completed roadmap task. QA decides whether the task can be marked `[x]`.

## Inputs

Expected argument: `task-id`, for example `01`, `14`, or `27`.

Load:

- selected task file in `docs/avenir-nextjs-strapi-roadmap/tasks/`;
- developer completion report;
- relevant changed files and diffs;
- checklist state from `TASKS-CHECKLIST.md`.

## QA Rules

- `[x]` is allowed only when the task passes QA.
- Do not run Product Owner final acceptance.
- Do not accept partial implementation as passed.
- Do not require work outside the selected task unless it is necessary for the task's stated dependencies or Definition of Done.
- Treat missing tests/checks as a finding when the task risk requires them.

## Review Checklist

Verify:

- all acceptance criteria in the task file;
- all Definition of Done bullets in the task file;
- no secrets, tokens, passwords, or private URLs in git;
- new environment variables are documented in `.env.example`;
- relevant build, lint, unit, integration, or browser checks were run;
- user-facing routes and flows behave as the task describes;
- changed code follows project architecture and does not regress earlier accepted tasks.

## Defect Format

For each defect, report:

- severity: `blocker`, `major`, `minor`;
- file/path or route;
- expected behavior;
- actual behavior;
- reproduction or verification step;
- required fix.

## Completion Report

Return exactly one status:

- `qa-passed`: all criteria pass and the orchestrator may mark `[x]`.
- `qa-failed`: defects remain and the task must stay unchecked.

Also include checks run, evidence, residual risks, and the exact checklist line that may be updated if passed.
