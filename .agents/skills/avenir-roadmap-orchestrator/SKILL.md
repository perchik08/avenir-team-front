---
name: avenir-roadmap-orchestrator
description: Use when executing, resuming, or coordinating the Avenir Next.js + Strapi roadmap, including task selection, developer and QA delegation, checklist updates, and final review readiness.
---

# Avenir Roadmap Orchestrator

## Purpose

Coordinate the roadmap in `docs/avenir-nextjs-strapi-roadmap` from task selection through QA acceptance. The orchestrator owns progress state and delegation, not implementation details.

## Inputs

Supported arguments:

- `all`: process the next unchecked task, then continue until blocked or complete.
- `resume`: inspect current state and continue the next actionable task.
- `task-id`: process one task such as `01`, `14`, or `27`.
- `final-review`: run Product Owner review only after all 27 tasks are `[x]`.

## Source of Truth

- Roadmap: `docs/avenir-nextjs-strapi-roadmap/ROADMAP.md`
- Task files: `docs/avenir-nextjs-strapi-roadmap/tasks/*.md`
- Checklist: `docs/avenir-nextjs-strapi-roadmap/TASKS-CHECKLIST.md`
- Final Product Owner report: `docs/avenir-nextjs-strapi-roadmap/FINAL-ACCEPTANCE.md`

## State Rules

- `[ ]` means the task is not accepted by QA.
- `[x]` means QA accepted that task.
- Product Owner does not accept individual tasks.
- Product Owner runs only when all 27 roadmap tasks are `[x]`.
- If final Product Owner review finds defects, preserve existing `[x]` marks and add follow-up tasks under `Final PO defects`.

Intermediate labels may be used in handoff notes: `todo`, `in-progress`, `dev-done`, `qa-failed`, `qa-passed`, `final-review`, `accepted`, `needs-rework`.

## Workflow

1. Load the checklist, roadmap, and selected task file.
2. Refuse `final-review` if any roadmap task is still unchecked.
3. For a normal task, spawn or hand off to `avenir-task-developer` with the exact task file path and acceptance criteria.
4. When developer reports done, run `avenir-qa-engineer` against the changed state and the task file.
5. Mark `[x]` only after QA returns `qa-passed`.
6. If QA returns defects, keep the task unchecked and send the defect list back to the developer.
7. Keep changes scoped to the selected task unless the task file explicitly requires dependency updates.

## Delegation Contract

Developer prompt must include:

- task id and task file path;
- expected deliverables;
- current repository context;
- required checks to run;
- instruction not to revert unrelated work.

QA prompt must include:

- task id and task file path;
- developer summary and changed files;
- acceptance criteria and Definition of Done;
- requirement to return `qa-passed` or `qa-failed`.

Product Owner prompt must include:

- all 27 tasks are already `[x]`;
- full roadmap goal;
- production-level user workflows to verify;
- requirement to write or update `FINAL-ACCEPTANCE.md`.

## Completion Output

For each orchestration step, report:

- task id and status;
- agents used;
- files changed by agents;
- checks run;
- next action.
