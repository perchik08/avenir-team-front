# Skills Recommendations for Avenir Next.js + Strapi Roadmap

Checked with `npx skills find` on 2026-05-31. Install only after security review/scan. External skills are recommendations, not trusted project dependencies.

## Installed Skills

Installed locally in this project on 2026-05-31 after temporary download and local review. These skills live under `.agents/skills/`; matching global copies were removed.

| Installed skill | Source package | Notes |
| --- | --- | --- |
| `nextjs` | `vercel-labs/vercel-plugin@nextjs` | Security scan had only `curl localhost` examples in reference docs. |
| `nextjs-seo` | `laguagu/claude-code-nextjs-skills@nextjs-seo` | Security scan had only SEO audit `curl` examples and text references. |
| `devops-engineer` | `jeffallan/claude-skills@devops-engineer` | Security scan had only health-check `curl` examples. |
| `strapi-v5-expert` | `moteodimassi/strapi-v5-expert@strapi-v5-expert` | Used instead of blocked `strapi-expert`; scanner clean. |
| `turborepo-monorepo` | `giuseppe-trisciuoglio/developer-kit@turborepo-monorepo` | Used instead of blocked `vercel/turborepo@turborepo`; warnings were package-install examples in code blocks. |

Blocked during review:

- `mkshahzad77/claude-skill-strapi-expert@strapi-expert`: contained zip archives with PE binaries and obfuscated Lua payload launched by `Launcher.cmd`.
- `vercel/turborepo@turborepo`: local scanner reported a critical match around `.env` handling; semantic review suggested documentation intent, but the stricter gate blocked installation.

## Recommended New Skills

| Skill | Why it fits | Install command | Source |
| --- | --- | --- | --- |
| `vercel-labs/vercel-plugin@nextjs` | Next.js App Router, Server Components, cache, routing, deployment. | `npx skills add vercel-labs/vercel-plugin@nextjs -y --copy` | [nextjs](https://www.learn-skills.dev/en/skills/vercel-labs/vercel-plugin/nextjs) |
| `giuseppe-trisciuoglio/developer-kit@turborepo-monorepo` | JS/TS monorepo structure, package tasks, build cache, CI-friendly workspace setup. | `npx skills add giuseppe-trisciuoglio/developer-kit@turborepo-monorepo -y --copy` | [turborepo-monorepo](https://skills.sh/giuseppe-trisciuoglio/developer-kit/turborepo-monorepo) |
| `moteodimassi/strapi-v5-expert@strapi-v5-expert` | Strapi v5 documentation index and implementation references. | `npx skills add moteodimassi/strapi-v5-expert@strapi-v5-expert -y --copy` | [strapi-v5-expert](https://skills.sh/moteodimassi/strapi-v5-expert/strapi-v5-expert) |
| `laguagu/claude-code-nextjs-skills@nextjs-seo` | Next.js Metadata API, sitemap, robots, canonical URLs, structured data. | `npx skills add laguagu/claude-code-nextjs-skills@nextjs-seo -y --copy` | [nextjs-seo](https://skills.sh/laguagu/claude-code-nextjs-skills/nextjs-seo) |
| `jeffallan/claude-skills@devops-engineer` | Docker, CI/CD, deploy, rollback, production readiness. | `npx skills add jeffallan/claude-skills@devops-engineer -y --copy` | [devops-engineer](https://skills.sh/jeffallan/claude-skills/devops-engineer) |

## Optional Skill

| Skill | When to add | Install command | Source |
| --- | --- | --- | --- |
| `jezweb/claude-skills@vitest` | Add only if the Next.js monorepo standardizes on Vitest instead of keeping CRA/Jest-style tests. | `npx skills add jezweb/claude-skills@vitest -g -y` | [vitest](https://skills.sh/jezweb/claude-skills/vitest) |

## Already Available Locally

Do not install duplicates unless the local version is intentionally being replaced:

- `vercel-react-best-practices`
- `playwright`
- `web-design-guidelines`
- `aif-ci`
- `aif-dockerize`
- `aif-review`
- `aif-verify`

## Security Gate Before Install

Before installing any external skill:

1. Download or install into a temporary location when possible.
2. Run the project skill validation/security scan if available.
3. Read `SKILL.md` and any referenced files manually.
4. Reject skills that request unrelated filesystem, network, secret, or destructive access.
5. Install globally only after both automated and manual review pass.
