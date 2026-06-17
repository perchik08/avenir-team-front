# AGENTS.md

> Project map for AI agents. Keep this file up-to-date as the project evolves.

## Project Overview
Avenir Team Front Landing is a client-side React marketing site and portfolio. It serves public pages for services, projects, team members, company information, and legal content with route-level SEO support.

## Tech Stack
- **Language:** TypeScript and JavaScript
- **Framework:** React 19 with Create React App
- **Routing:** React Router 6
- **Styling:** Plain CSS
- **Database:** None detected
- **ORM:** None

## Project Structure
```text
.
├── .ai-factory/              # AI project context and architecture documents
├── .agents/skills/           # Project-level external skills installed for Codex
├── .github/workflows/        # CI/CD automation
├── public/                   # Static files served without bundling
│   ├── icons/                # Public icon assets
│   ├── fon/                  # Background/public art assets
│   ├── sitemap.xml           # SEO sitemap
│   └── robots.txt            # Search crawler rules
├── src/
│   ├── assets/               # Imported media bundled by the app
│   ├── components/           # Reusable UI blocks, SEO helpers, shared widgets
│   ├── config/               # App-level configuration such as SEO route mapping
│   ├── data/                 # Static content for projects, team, and about pages
│   ├── pages/                # Route-level page components
│   ├── App.tsx               # Router and page composition
│   └── index.tsx             # React bootstrap entry point
├── package.json              # Scripts and frontend dependencies
├── tsconfig.json             # TypeScript compiler configuration
└── README.md                 # Default CRA readme, still needs project-specific docs
```

## Key Entry Points
| File | Purpose |
|------|---------|
| `src/index.tsx` | Boots the React application into the browser DOM |
| `src/App.tsx` | Defines client-side routes and the landing page composition |
| `src/components/SEO/RouteSEO.tsx` | Applies route-specific metadata |
| `src/config/seo.ts` | Central SEO titles and descriptions for known routes |
| `src/data/projects.js` | Static portfolio content used by project views |
| `.github/workflows/ci-cd.yml` | Build and deployment automation |
| `public/sitemap.xml` | Search engine sitemap for the public site |

## Documentation
| Document | Path | Description |
|----------|------|-------------|
| README | `README.md` | Default Create React App instructions |
| Project Description | `.ai-factory/DESCRIPTION.md` | Project specification and detected stack |
| Architecture | `.ai-factory/ARCHITECTURE.md` | Architecture decisions and development rules |

## AI Context Files
| File | Purpose |
|------|---------|
| `AGENTS.md` | This file, the project structure map |
| `.ai-factory/DESCRIPTION.md` | Project specification and tech stack |
| `.ai-factory/ARCHITECTURE.md` | Architecture decisions and guidelines |
