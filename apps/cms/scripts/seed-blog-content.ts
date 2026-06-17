import { createStrapi } from '@strapi/strapi';
import path from 'node:path';

const articleContent = (text: string) => [
  {
    type: 'paragraph',
    children: [
      {
        type: 'text',
        text,
      },
    ],
  },
];

const tags = [
  { title: 'CRM', slug: 'crm', scope: 'shared' },
  { title: 'Автоматизация', slug: 'automation', scope: 'shared' },
] as const;

const findOneBySlug = async (app: Awaited<ReturnType<ReturnType<typeof createStrapi>['load']>>, uid: string, slug: string) => {
  const records = await app.documents(uid as never).findMany({
    filters: { slug: { $eq: slug } },
    fields: ['documentId'],
    limit: 1,
  } as never);

  return records[0] as { documentId: string } | undefined;
};

const seed = async () => {
  const app = await createStrapi({
    appDir: process.cwd(),
    distDir: path.resolve(process.cwd(), 'dist'),
  }).load();

  try {
    let author = await findOneBySlug(app, 'api::author.author', 'avenir-team');

    if (!author) {
      author = (await app.documents('api::author.author').create({
        data: {
          name: 'Avenir Team',
          slug: 'avenir-team',
          isActive: true,
        },
        fields: ['documentId'],
      })) as { documentId: string };
    }

    const seededTags: Array<{ documentId: string }> = [];

    for (const tag of tags) {
      let seededTag = await findOneBySlug(app, 'api::tag.tag', tag.slug);

      if (!seededTag) {
        seededTag = (await app.documents('api::tag.tag').create({
          data: tag,
          fields: ['documentId'],
        })) as { documentId: string };
      }

      seededTags.push(seededTag);
    }

    const publishedSlug = 'published-blog-article';
    const draftSlug = 'draft-blog-article';

    const publishedArticle = await findOneBySlug(app, 'api::article.article', publishedSlug);

    if (!publishedArticle) {
      await app.documents('api::article.article').create({
        status: 'published',
        data: {
          title: 'Published Blog Article',
          slug: publishedSlug,
          excerpt: 'Deterministic published blog article for local API smoke tests.',
          author: { connect: [{ documentId: author.documentId }] },
          publishedAtDisplay: '2026-01-15',
          content: articleContent('This article is published and should be returned by the default REST API status.'),
          additionalLinks: [
            {
              label: 'Avenir',
              url: '/',
              isExternal: false,
            },
          ],
          tags: { connect: seededTags.map((tag) => ({ documentId: tag.documentId })) },
          category: 'MVP',
          seo: {
            metaTitle: 'Published Blog Article',
            metaDescription: 'A deterministic published article for local Strapi testing.',
          },
          isFeatured: true,
        },
      } as never);
    }

    const draftArticle = await findOneBySlug(app, 'api::article.article', draftSlug);

    if (!draftArticle) {
      await app.documents('api::article.article').create({
        data: {
          title: 'Draft Blog Article',
          slug: draftSlug,
          excerpt: 'Deterministic draft blog article for local API smoke tests.',
          author: { connect: [{ documentId: author.documentId }] },
          content: articleContent('This article remains a draft and should require status=draft to fetch.'),
          tags: { connect: seededTags.map((tag) => ({ documentId: tag.documentId })) },
          category: 'MVP',
          isFeatured: false,
        },
      } as never);
    }
  } finally {
    await app.destroy();
  }
};

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
