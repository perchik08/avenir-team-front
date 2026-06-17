# Architecture: Layered Architecture

## Overview
This project fits a layered frontend structure better than a heavier backend-oriented pattern. The codebase is a small-to-medium React site with static content, route composition, and presentation-focused logic, so the main architectural goal is to keep page assembly, reusable UI blocks, and configuration/data concerns separate without adding ceremony.

The current repository already follows most of this shape. The architecture below formalizes those existing patterns so future work stays consistent as the site grows.

## Decision Rationale
- **Project type:** Public-facing landing and portfolio frontend
- **Tech stack:** React 19, Create React App, React Router 6, TypeScript/JavaScript, CSS
- **Key factor:** The app has moderate UI complexity but limited domain logic, so simple layer boundaries give the best tradeoff

## Folder Structure
```text
src/
├── App.tsx                     # Top-level router and route definitions
├── index.tsx                   # React bootstrap
├── components/                 # Reusable UI blocks and shared behavior
│   ├── SEO/                    # Metadata helpers
│   ├── ScrollToTop/            # Navigation side effects
│   ├── Header/                 # Shared layout/navigation
│   └── Block*/                 # Landing-page sections
├── pages/                      # Route-level page components
├── data/                       # Static content and view-model data
├── config/                     # App-wide configuration such as SEO mappings
├── assets/                     # Imported images and static media
└── *.css                       # Global styling entry points

public/
├── index.html                  # HTML shell
├── sitemap.xml                 # Search engine indexing hints
├── robots.txt                  # Crawl policy
└── icons/, fon/                # Public static assets
```

## Dependency Rules
- ✅ `pages` may depend on `components`, `data`, and `config`
- ✅ `components` may depend on other generic `components`, `config`, and imported assets
- ✅ `config` may be used by any presentation layer
- ✅ `data` may import assets when needed for display-ready content
- ❌ `data` must not import React components
- ❌ `components` should not import route pages
- ❌ `pages` should not duplicate app-wide configuration that belongs in `config`
- ❌ Avoid adding ad hoc global state when route props or static data are sufficient

## Layer Communication
- Routing enters through `App.tsx`, which maps URLs to page components.
- Page components assemble reusable blocks and fetch their route params.
- Reusable components receive display data through props.
- Static content lives in `src/data` and SEO mappings live in `src/config`.
- Cross-cutting browser concerns such as scroll reset or metadata updates live in focused shared components.

## Key Principles
1. Keep route orchestration in `pages` and shared presentation in `components`.
2. Centralize static content and metadata so copy updates do not require component rewrites.
3. Prefer small, composable presentation units over page-specific monolith components.

## Code Examples

### Route Layer Owns URL Mapping
```tsx
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProjectsPage from './pages/ProjectsPage';
import ProjectPage from './pages/ProjectPage';

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:id" element={<ProjectPage />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### Shared Component Receives Prepared Data
```tsx
type ProjectCardProps = {
  title: string;
  description: string;
  href: string;
};

export function ProjectCard({ title, description, href }: ProjectCardProps) {
  return (
    <a href={href}>
      <h3>{title}</h3>
      <p>{description}</p>
    </a>
  );
}
```

## Anti-Patterns
- ❌ Importing page components into reusable blocks to share UI
- ❌ Hardcoding SEO strings directly inside multiple page files
- ❌ Mixing raw route param parsing, content lookup, and large markup trees in one unreadable component
- ❌ Spreading the same business copy across components instead of keeping it in `src/data` or `src/config`
