import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, relative } from 'node:path';

const root = process.cwd();
const requiredRootEnv = [
  'STRAPI_URL=',
  'STRAPI_API_TOKEN=',
  'AVENIR_ENABLE_BLOG_FALLBACK=',
  'REVALIDATION_SECRET=',
  'PREVIEW_SECRET=',
  'API_TOKEN_SALT=',
  'ENCRYPTION_KEY=',
  'CLIENT_URL=',
  'S3_ENDPOINT=',
  'S3_REGION=',
  'S3_BUCKET=',
  'S3_ACCESS_KEY_ID=',
  'S3_SECRET_ACCESS_KEY=',
  'S3_PUBLIC_URL=',
];
const requiredCmsEnv = [
  'CLIENT_URL=',
  'PREVIEW_SECRET=',
  'REVALIDATION_SECRET=',
  'API_TOKEN_SALT=',
  'ENCRYPTION_KEY=',
  'S3_ENDPOINT=',
  'S3_REGION=',
  'S3_BUCKET=',
  'S3_ACCESS_KEY_ID=',
  'S3_SECRET_ACCESS_KEY=',
  'S3_PUBLIC_URL=',
];
const requiredDocs = [
  'nextjs-web-readonly',
  'Article: find, findOne',
  'Case: find, findOne',
  'Author: find, findOne',
  'Tag: find, findOne',
  'Upload files: read',
  'nextjs-revalidate',
  'x-revalidation-secret',
  'entry.create',
  'entry.update',
  'entry.delete',
  'entry.publish',
  'entry.unpublish',
  '/api/preview?secret={PREVIEW_SECRET}&collection=articles&slug={slug}',
  '/api/preview?secret={PREVIEW_SECRET}&collection=cases&slug={slug}',
];
const publicStrapiTokenName = ['NEXT', 'PUBLIC', 'STRAPI', 'API', 'TOKEN'].join('_');

function readRequired(path) {
  const fullPath = join(root, path);
  if (!existsSync(fullPath)) {
    throw new Error(`Missing required file: ${path}`);
  }
  return readFileSync(fullPath, 'utf8');
}

function assertIncludes(contents, expected, path) {
  const missing = expected.filter((value) => !contents.includes(value));
  if (missing.length > 0) {
    throw new Error(`${path} is missing: ${missing.join(', ')}`);
  }
}

function walkFiles(dir, skip = new Set()) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    const rel = relative(root, path);
    if (skip.has(entry) || skip.has(rel)) {
      continue;
    }
    const stats = statSync(path);
    if (stats.isDirectory()) {
      out.push(...walkFiles(path, skip));
    } else {
      out.push(path);
    }
  }
  return out;
}

const rootEnv = readRequired('.env.example');
const cmsEnv = readRequired('apps/cms/.env.example');
const integrationDoc = readRequired('docs/deployment/strapi-next-integration.md');

assertIncludes(rootEnv, requiredRootEnv, '.env.example');
assertIncludes(cmsEnv, requiredCmsEnv, 'apps/cms/.env.example');
assertIncludes(integrationDoc, requiredDocs, 'docs/deployment/strapi-next-integration.md');

if (rootEnv.includes(publicStrapiTokenName) || cmsEnv.includes(publicStrapiTokenName)) {
  throw new Error('STRAPI_API_TOKEN must never use a NEXT_PUBLIC_ prefix.');
}

function gitFiles(args) {
  try {
    return execFileSync('git', args, { cwd: root, encoding: 'utf8' })
      .split('\n')
      .filter(Boolean);
  } catch {
    return [];
  }
}

const committedEnvFiles = [
  ...gitFiles(['ls-files']),
  ...gitFiles(['ls-files', '--others', '--exclude-standard']),
]
  .filter((path) => /(^|\/)\.env(\..*)?$/.test(path) && !path.endsWith('.example'));

if (committedEnvFiles.length > 0) {
  throw new Error(`Unexpected env files present: ${committedEnvFiles.join(', ')}`);
}

const webSrcPath = join(root, 'apps/web/src');
if (existsSync(webSrcPath)) {
  const webSourceFiles = walkFiles(webSrcPath, new Set(['.next', 'node_modules']));
  const exposed = [];
  for (const path of webSourceFiles) {
    const contents = readFileSync(path, 'utf8');
    const isClientComponent = /^['"]use client['"]/m.test(contents);
    const hasPublicTokenName = contents.includes(publicStrapiTokenName);
    const hasServerTokenReference = /process\.env\.STRAPI_API_TOKEN/.test(contents);
    if (hasPublicTokenName || (isClientComponent && hasServerTokenReference)) {
      exposed.push(relative(root, path));
    }
  }
  if (exposed.length > 0) {
    throw new Error(`Server-only Strapi token referenced in web source: ${exposed.join(', ')}`);
  }
}

console.log('env and Strapi integration guardrails passed');
