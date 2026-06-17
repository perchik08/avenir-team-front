const UID_PATTERN = /^[A-Za-z0-9-_.~]*$/;
const PUBLIC_CONTENT_SLUG_PATTERN = /^[A-Za-z0-9-]+$/;

export const validateAsciiUidSlug = (slug: unknown, fieldName = 'slug') => {
  if (typeof slug !== 'string' || slug.length === 0) {
    return;
  }

  if (!UID_PATTERN.test(slug)) {
    throw new Error(
      `${fieldName} can only contain ASCII letters, numbers, hyphens, underscores, dots, and tildes. Spaces and Cyrillic characters are not allowed.`
    );
  }
};

export const validateSlugLifecycleEvent = (event: { params?: { data?: Record<string, unknown> } }) => {
  validateAsciiUidSlug(event.params?.data?.slug);
};

export const validateArticleSlug = (slug: unknown, fieldName = 'slug') => {
  if (typeof slug !== 'string' || slug.length === 0) {
    return;
  }

  if (!PUBLIC_CONTENT_SLUG_PATTERN.test(slug)) {
    throw new Error(
      `${fieldName} can only contain ASCII letters, numbers, and hyphens. Spaces, Cyrillic characters, underscores, dots, tildes, and special characters are not allowed.`
    );
  }
};

export const validateArticleSlugLifecycleEvent = (event: { params?: { data?: Record<string, unknown> } }) => {
  validateArticleSlug(event.params?.data?.slug);
};

export const validateCaseSlug = validateArticleSlug;

export const validateCaseSlugLifecycleEvent = (event: { params?: { data?: Record<string, unknown> } }) => {
  validateCaseSlug(event.params?.data?.slug);
};
