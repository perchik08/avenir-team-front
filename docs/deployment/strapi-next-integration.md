# Strapi to Next.js Integration

This runbook documents the safe Strapi to Next.js integration contract. It stores no real tokens, webhook secrets, admin credentials, or generated `.env` files in git.

## Server-Side Content API Token

Create the Content API token in the Strapi admin UI:

1. Open `Settings -> Global settings -> API Tokens`.
2. Create a token named `nextjs-web-readonly`.
3. Prefer `Read-only` type for MVP.
4. Store the generated value in the Next.js runtime secret `STRAPI_API_TOKEN`.
5. Do not prefix the variable with `NEXT_PUBLIC_`.

Required read scope:

```text
Article: find, findOne
Case: find, findOne
Author: find, findOne
Tag: find, findOne
Upload files: read
```

The token is for server-side code only: Server Components, Route Handlers, server actions, or other server-only functions. Client Components must never read `process.env.STRAPI_API_TOKEN` or receive the raw token as props.

Strapi's `config/admin.ts` already reads `API_TOKEN_SALT` and `ENCRYPTION_KEY`. Keep both values generated per environment. The encryption key allows API token values to remain viewable to the token owner in the admin panel; without it, Strapi only shows token values immediately after creation or regeneration.

## Public Role

Keep the unauthenticated Public role closed by default. The preferred path is:

```text
Next.js server -> Authorization: Bearer STRAPI_API_TOKEN -> Strapi Content API
```

If unauthenticated public API access is intentionally enabled later, open only:

```text
Article: find, findOne
Case: find, findOne
Author: find, findOne
Tag: find, findOne
Upload: read
```

Do not enable create, update, delete, upload writes, admin routes, users-permissions auth routes, or draft access for the Public role.

## Revalidation Webhook

Create the webhook in the Strapi admin UI:

```text
Name: nextjs-revalidate
URL: ${CLIENT_URL}/api/revalidate
Headers:
  x-revalidation-secret: <REVALIDATION_SECRET>
Events:
  entry.create
  entry.update
  entry.delete
  entry.publish
  entry.unpublish
```

For production, use the production site URL instead of a local `CLIENT_URL`. Store the same generated value in the web runtime as `REVALIDATION_SECRET` and in the Strapi webhook header. Do not commit generated webhook secrets or webhook database exports.

The `/api/revalidate` Route Handler accepts POST requests only, checks `x-revalidation-secret`, parses Strapi webhook payloads, and revalidates the `articles`, `article:{slug}`, `cases`, `case:{slug}`, and `sitemap` tags when applicable.

## Preview Contract

Use:

```text
CLIENT_URL=http://localhost:3000
PREVIEW_SECRET=<generated secret>
```

Configure these preview URL templates in Strapi:

```text
Article: {CLIENT_URL}/api/preview?secret={PREVIEW_SECRET}&collection=articles&slug={slug}
Case: {CLIENT_URL}/api/preview?secret={PREVIEW_SECRET}&collection=cases&slug={slug}
```

The Next.js preview endpoint compares the incoming secret with `process.env.PREVIEW_SECRET`, verifies that the target Article or Case exists in Strapi including draft content, enables Draft Mode, and redirects to `/blog/{slug}` or `/cases/{slug}`. Invalid secrets, invalid params, or missing records must not enable Draft Mode.

## Security Checks

Before shipping CMS integration changes, verify:

```bash
pnpm check:env
rg "STRAPI_API_TOKEN" apps/web/src --glob '*.tsx'
```

Expected result for the `rg` command is no matches in Client Components. Server-only usage is acceptable only inside the Strapi access layer.

Relevant Strapi docs:

- API tokens: https://docs.strapi.io/cms/features/api-tokens
- Admin API token config: https://docs.strapi.io/cms/configurations/admin-panel#api-tokens
- Environment variables: https://docs.strapi.io/cms/configurations/environment
