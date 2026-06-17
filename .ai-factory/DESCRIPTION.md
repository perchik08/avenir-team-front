# Project: Avenir Team Front Landing

## Overview
A marketing and portfolio frontend for Avenir Team built as a client-side React application. The site presents services, projects, team members, legal pages, and SEO metadata for public-facing discovery.

## Core Features
- Landing page composed from reusable content blocks
- Routed pages for projects, team members, services, and company information
- Static content modules for projects, team, and about sections
- SEO metadata and canonical tags for route-level discoverability
- Production deployment pipeline through GitHub Actions and container delivery

## Tech Stack
- **Language:** TypeScript and JavaScript
- **Framework:** React 19 with Create React App
- **Routing:** React Router 6
- **Styling:** Plain CSS per component/page
- **Testing:** React Testing Library with Jest via `react-scripts`
- **Animation:** `motion` and `gsap`
- **Database:** None detected
- **ORM:** None
- **Integrations:** GitHub Actions, GHCR deployment, browser SEO metadata

## Architecture Notes
- The application is a single client-rendered frontend with route-based page composition.
- `src/components` contains reusable UI sections and shared behavior.
- `src/pages` contains route targets that assemble page-specific content.
- `src/data` stores static content used to drive portfolio and team pages.
- `src/config` stores route SEO configuration and other app-level constants.
- Mixed `.tsx` and `.jsx` files are currently allowed by the CRA toolchain and `tsconfig.json`.

## Non-Functional Requirements
- Logging: Keep browser logging minimal and remove debug noise from production bundles.
- Error handling: Route/page code should degrade safely when static data is missing or malformed.
- SEO: Every public route should have title, description, canonical URL, and indexability rules.
- Performance: Keep media-heavy pages optimized because the site ships many static assets.
- Maintainability: Prefer extending existing block/page/data patterns over introducing a second UI architecture.

## Architecture
See `.ai-factory/ARCHITECTURE.md` for detailed architecture guidelines.
Pattern: Layered Architecture
