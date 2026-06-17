# Release Process

This document covers task 24 CI/CD for the Avenir Next.js and Strapi monorepo.

## Branch Strategy

| Branch | Purpose | Automation |
| --- | --- | --- |
| `feature/*` | Development branches | Pull requests into `staging` or `main` run PR checks. |
| `staging` | Staging integration | Push runs checks, builds the CMS image, deploys the web preview, and deploys CMS staging. |
| `main` | Production | Push runs checks, builds the CMS image, deploys web production, and deploys CMS production through the protected GitHub environment. |

Production releases must be promoted from a green staging branch unless an emergency fix is explicitly approved.

## Pull Request Checks

The GitHub Actions workflow at `.github/workflows/ci-cd.yml` runs the required roadmap checks on every pull request to `main` or `staging`:

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm test
pnpm build:web
pnpm build:cms
pnpm check:deployment
```

The same sequence is available locally through:

```bash
pnpm check:ci
```

## GitHub Environments And Secrets

Create GitHub environments named `staging` and `production`. Configure production with required reviewers before deployment.

Use environment-specific secret values. Do not store secret values in the repository, workflow files, or docs.

| Name | Type | Environment | Purpose |
| --- | --- | --- | --- |
| `VERCEL_TOKEN` | Secret | `staging`, `production` | Vercel CLI token for web deployments. |
| `VERCEL_ORG_ID` | Secret | `staging`, `production` | Vercel organization id for `apps/web`. |
| `VERCEL_PROJECT_ID` | Secret | `staging`, `production` | Vercel project id for `apps/web`. |
| `VERCEL_STAGING_ALIAS` | Variable | `staging` | Optional custom alias for the staging preview deployment. |
| `SSH_HOST` | Secret | `staging`, `production` | VPS host for the Strapi CMS deployment. |
| `SSH_USER` | Secret | `staging`, `production` | SSH user allowed to run Docker Compose in the deploy directory. |
| `SSH_PORT` | Secret | `staging`, `production` | SSH port. |
| `SSH_PRIVATE_KEY` | Secret | `staging`, `production` | SSH private key for deployment. |
| `CMS_DEPLOY_PATH` | Variable | `staging`, `production` | Absolute path to the checked-out repository on the VPS. |
| `GHCR_PAT` | Secret | `staging`, `production` | Optional read-only GHCR token if the package is private. |

The VPS deploy path must contain a git checkout of this repository, Docker, Docker Compose, and an uncommitted `apps/cms/.env.production` file with environment-specific values from `apps/cms/.env.production.example`.

## Staging Deploy

Merging to `staging` is the normal integration path.

1. PR checks pass.
2. Merge the PR into `staging`.
3. GitHub Actions rebuilds and pushes the CMS image as `ghcr.io/<owner>/<repo>-cms:sha-<git-sha>`.
4. GitHub Actions deploys `apps/web` to a Vercel preview deployment. If `VERCEL_STAGING_ALIAS` is configured, the workflow aliases the preview to that host.
5. GitHub Actions deploys the CMS image over SSH with:

```bash
AVENIR_CMS_IMAGE=ghcr.io/<owner>/<repo>-cms:sha-<git-sha> \
  docker compose --env-file apps/cms/.env.production -f compose.production.yml up -d --no-build cms
```

6. The workflow verifies `http://127.0.0.1:1337/_health` on the CMS host.

Run the staging smoke checklist after deployment:

- staging web renders `/blog` and `/cases`;
- staging CMS opens over HTTPS;
- a draft/publish webhook reaches the staging web revalidation endpoint;
- media URLs load from the configured staging `S3_PUBLIC_URL`;
- invalid revalidation and preview secrets are rejected.

## Production Release Checklist

Before merging to `main`:

- CI is green on the release PR;
- the same commit or release candidate passed staging deploy;
- staging smoke tests are green;
- Strapi schema changes were checked with representative data;
- required runtime env vars and GitHub environment secrets are configured;
- CMS migration or content scripts were tested with `--dry-run` where available;
- a fresh CMS backup exists if schema or content storage changes are included;
- rollback owner and verification steps are known.

Merge to `main` only after this checklist is complete. The `production` GitHub environment should require reviewer approval.

## Production Deploy

On push to `main`, the workflow:

1. runs the same checks as pull requests;
2. builds and pushes the immutable CMS image tagged by git SHA;
3. deploys `apps/web` to Vercel with `--prod`;
4. deploys CMS over SSH using the immutable image;
5. verifies the local CMS health endpoint.

After the workflow succeeds, run the production smoke checklist from `docs/deployment/production-runbook.md`.

For the launch cutover release, complete `docs/deployment/launch-cutover-monitoring.md` before announcing production as stable.

## Rollback

Prefer rolling back the app version before restoring data.

Frontend rollback:

1. In Vercel, promote the previous successful deployment for `avenir-team.ru`.
2. Verify:

```bash
curl -fsS https://avenir-team.ru
curl -fsS -X POST https://avenir-team.ru/api/revalidate \
  -H "x-revalidation-secret: invalid"
```

CMS rollback:

1. Find the previous successful CMS image tag from GitHub Actions or GHCR.
2. On the VPS, redeploy that image:

```bash
AVENIR_CMS_IMAGE=ghcr.io/<owner>/<repo>-cms:sha-<previous-git-sha> \
  docker compose --env-file apps/cms/.env.production -f compose.production.yml up -d --no-build cms
curl -fsS http://127.0.0.1:1337/_health
curl -fsS https://cms.avenir-team.ru/_health
```

3. Keep the current database. Restore from backup only when a schema migration or data operation damaged data, and take a fresh backup before restoring.

## Release Ordering

If a release changes Strapi schema and frontend fields, deploy CMS to staging first and verify that old frontend code still tolerates the schema. Then deploy web staging. For production, merge the compatible CMS change first when possible, then deploy web changes. Avoid frontend code that requires fields not yet present in production Strapi.
