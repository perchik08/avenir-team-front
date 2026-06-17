import { createStrapi } from '@strapi/strapi';
import path from 'node:path';

const tags = [
  { title: 'CRM', slug: 'crm', scope: 'shared' },
  { title: 'Автоматизация', slug: 'automation', scope: 'shared' },
  { title: 'BI', slug: 'bi', scope: 'shared' },
  { title: 'Финансы', slug: 'finance', scope: 'shared' },
  { title: 'Продажи', slug: 'sales', scope: 'shared' },
  { title: 'Логистика', slug: 'logistics', scope: 'shared' },
] as const;

const seed = async () => {
  const app = await createStrapi({
    appDir: process.cwd(),
    distDir: path.resolve(process.cwd(), 'dist'),
  }).load();

  try {
    const authors = await app.documents('api::author.author').findMany({
      filters: { slug: { $eq: 'avenir-team' } },
      fields: ['documentId'],
      limit: 1,
    });

    if (authors.length === 0) {
      await app.documents('api::author.author').create({
        data: {
          name: 'Avenir Team',
          slug: 'avenir-team',
          isActive: true,
        },
      });
    }

    for (const tag of tags) {
      const existing = await app.documents('api::tag.tag').findMany({
        filters: { slug: { $eq: tag.slug } },
        fields: ['documentId'],
        limit: 1,
      });

      if (existing.length === 0) {
        await app.documents('api::tag.tag').create({ data: tag });
      }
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
