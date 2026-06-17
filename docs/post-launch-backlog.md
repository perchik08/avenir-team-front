# Post-Launch Backlog

This backlog captures improvements for after the MVP launch of the Avenir
Next.js + Strapi platform. Items here are explicitly **post-launch** work and
must not block the MVP release unless the team records a separate production
defect or launch risk.

## Scope Boundary

### Out of MVP

- Server-side search and external search indexes.
- Public tag and category landing pages.
- Automatic recommendation algorithms.
- Product analytics dashboards and event pipelines.
- Visual CMS preview beyond the current draft preview path.
- Multi-step editorial approval workflow.
- Moving Team, About, Services, Reviews, and FAQ pages into CMS.
- Internationalized routing and localized CMS schemas.
- Additional performance audits beyond the launch smoke gates.
- Formal content governance program beyond the editor checklist.

### MVP Baseline

- Blog and case content is managed in Strapi.
- Published content is rendered by Next.js.
- Draft preview and webhook revalidation exist for editor verification.
- SEO metadata, sitemap, robots, redirects, launch smoke checks, and rollback
  runbooks are in place.

## Priorities

| ID | Priority | Category | MVP status | Post-launch idea | Rationale | Suggested owner/team | Dependencies | Acceptance signal |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PL-01 | P1 | Content governance | Post-launch; not an MVP blocker. | Create a shared tag dictionary, naming conventions, SEO checklist cadence, quarterly content audit, and broken-link review process. | Prevent CMS taxonomy drift after editors start publishing regularly. | Content lead with SEO and engineering support. | Editors actively publishing blog/case content; current editor workflow adopted. | Team-approved governance checklist exists, editors use it for new content, and the first audit produces recorded actions. |
| PL-02 | P1 | Analytics | Post-launch; not an MVP blocker. | Track article views, case views, TOC clicks, related-content clicks, case search queries, and tag/filter usage. | Gives evidence for prioritizing search, recommendations, and content improvements. | Product/marketing analytics with engineering implementation. | Analytics provider decision, consent/privacy review, event naming plan. | Events are visible in analytics reports with documented definitions and no private data leakage. |
| PL-03 | P1 | Performance | Post-launch; not an MVP blocker. | Run image optimization, font loading, animation cost, cache strategy, and media CDN audits. | Protects Core Web Vitals as CMS content and media volume grow. | Frontend engineering with DevOps support. | Production traffic baseline, media storage/CDN configuration, launch monitoring data. | Audit report has before/after metrics and P1 regressions are converted into separate implementation tickets. |
| PL-04 | P2 | Extended search | Post-launch; not an MVP blocker. | Add server-side search across cases and articles, including body content and URL query params such as `/cases?tag=crm&q=sales`. Evaluate Meilisearch, Algolia, Typesense, or PostgreSQL full-text. | Client-side filtering is sufficient for MVP but will not scale to a larger content library. | Frontend and backend engineering. | Analytics from PL-02, content volume threshold, search provider decision. | Search returns relevant published content, supports shareable URLs, handles empty/no-result states, and excludes drafts. |
| PL-05 | P2 | Tag and category pages | Post-launch; not an MVP blocker. | Add public pages such as `/blog/tags/[slug]`, `/cases/tags/[slug]`, and `/blog/categories/[slug]`. | Improves navigation, SEO entry points, and content discoverability after taxonomy stabilizes. | Frontend engineering with SEO/content input. | Tag/category governance from PL-01, canonical URL rules, sitemap strategy. | Pages render only published content, include metadata, are included in sitemap, and have empty-state behavior. |
| PL-06 | P2 | Automatic recommendations | Post-launch; not an MVP blocker. | Replace manually selected related items with related-by-tag, related-by-category, popular content, and recently updated logic. | Reduces editor maintenance and improves content discovery once there is enough content data. | Frontend/backend engineering with content lead. | Analytics from PL-02, stable taxonomy from PL-01, product decision on ranking rules. | Recommendation blocks are deterministic, exclude the current page, respect publish status, and have documented fallback rules. |
| PL-07 | P2 | Better preview | Post-launch; not an MVP blocker. | Add visual preview inside Strapi, viewport-specific preview checks, and warnings for empty SEO fields. | Makes editor QA faster and catches common publishing mistakes before release. | CMS/backend engineering with editor feedback. | Stable editor workflow, preview endpoint hardening, Strapi admin customization plan. | Editors can preview desktop/mobile states and see blocking or warning indicators for missing required SEO fields. |
| PL-08 | P2 | Roles and workflow | Post-launch; not an MVP blocker. | Formalize Author, Editor, and Admin responsibilities: Author can draft, Editor can publish, Admin manages CMS settings, with approval flow. | Separates content creation from publishing authority as team usage grows. | CMS owner with engineering and content lead. | Team role model, Strapi permissions review, governance from PL-01. | Permission matrix is documented, tested in Strapi, and approval flow is understood by editors. |
| PL-09 | P3 | Static pages in CMS | Post-launch; not an MVP blocker. | Move Team, About, Services, Reviews, and FAQ content into Strapi after blog/case operations are stable. | Gives non-developers more control but expands schema and migration scope. | Product/content team with frontend and CMS engineering. | Stable CMS operations, page schema design, migration plan, editorial ownership. | Selected static pages are editable in CMS, preserve SEO and design constraints, and have rollback/migration notes. |
| PL-10 | P3 | Internationalization | Post-launch; not an MVP blocker. | Evaluate localized routes such as `/ru/blog/[slug]` and `/en/blog/[slug]`, including CMS schema and routing decisions. | Enables multilingual expansion only when business need is clear. | Product owner with architecture, frontend, and CMS engineering. | Market/language requirement, translation workflow, localized SEO strategy. | Architecture decision record is approved before implementation tickets are created. |

## Team Agreement

Use this section to record acceptance of the backlog after team review. An empty
checkbox means agreement has not been recorded yet.

- [ ] Product/marketing reviewed priorities P1/P2/P3.
- [ ] Content/editorial reviewed governance, roles, preview, and static-page
      scope.
- [ ] Engineering reviewed dependencies, feasibility, and MVP boundary.
- [ ] Team agreed that all items in this document are post-launch and not MVP
      blockers.
- [ ] Follow-up tracking location is recorded.

Follow-up tracking location:

```text
TBD
```

Decision notes:

```text
TBD
```
