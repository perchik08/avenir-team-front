import { createStrapi } from '@strapi/strapi';
import fs from 'node:fs/promises';
import path from 'node:path';

type LoadedStrapi = Awaited<ReturnType<ReturnType<typeof createStrapi>['load']>>;

type SourceCase = {
  sourceDir: string;
  markdownFile: string;
  slug: string;
  projectType: string;
  industry: string;
  isFeatured?: boolean;
  date?: string;
};

type UploadFile = {
  id: number;
  documentId?: string;
  name: string;
  url?: string;
};

type CaseData = Record<string, unknown>;

const repoRoot = path.resolve(process.cwd(), '../..');
const casesRoot = path.resolve(
  process.env.CASES_SOURCE_DIR ?? path.resolve(repoRoot, 'case-studies-source')
);

const sourceCases: SourceCase[] = [
  {
    sourceDir: 'aipsaund',
    markdownFile: 'aipsound_case.md',
    slug: 'aipsaund-recording-studio-website',
    projectType: 'Продающий сайт',
    industry: 'Музыка и звукозапись',
    isFeatured: true,
  },
  {
    sourceDir: 'annapolis',
    markdownFile: 'keys_annapolis_case.md',
    slug: 'annapolis-tourism-mobile-app',
    projectType: 'Мобильное приложение',
    industry: 'Туризм и муниципальные сервисы',
    isFeatured: true,
  },
  {
    sourceDir: 'winbi',
    markdownFile: 'case_winbi_auction_real_estate.md',
    slug: 'winbi-real-estate-auction-app',
    projectType: 'Мобильное и веб-приложение',
    industry: 'Недвижимость',
    isFeatured: true,
  },
  {
    sourceDir: 'devops-remote-workspace',
    markdownFile: 'devops_remote_workspace_case.md',
    slug: 'remote-workspace-logistics-devops',
    projectType: 'DevOps и инфраструктура',
    industry: 'Логистика',
  },
  {
    sourceDir: 'minzdrav-nutrition-questionnaire',
    markdownFile: 'case_oprosnik_pitaniya_minzdrav.md',
    slug: 'nutrition-questionnaire-minzdrav-university',
    projectType: 'Веб-система',
    industry: 'Медицина и образование',
  },
  {
    sourceDir: 'construction-estimate-app',
    markdownFile: 'case_mobile_app_smeta_stroitelstvo.md',
    slug: 'construction-estimate-mobile-app',
    projectType: 'Мобильное приложение',
    industry: 'Строительство',
  },
  {
    sourceDir: 'animal-recognition-ai',
    markdownFile: 'keis_ii_raspoznavanie_zhivotnyh_fotolovushki.md',
    slug: 'ai-camera-trap-animal-recognition',
    projectType: 'ИИ-сервис',
    industry: 'Экология и исследования',
    isFeatured: true,
  },
  {
    sourceDir: 'tvoya-kolyma',
    markdownFile: 'case_tvoya_kolyma.md',
    slug: 'tvoya-kolyma-travel-agency-website',
    projectType: 'Сайт с админ-панелью',
    industry: 'Туризм',
  },
  {
    sourceDir: 'panoramic-paddle',
    markdownFile: 'keis_tennis_panoramic_paddle.md',
    slug: 'panoramic-paddle-court-booking-app',
    projectType: 'Мобильное приложение',
    industry: 'Спорт и бронирование',
    isFeatured: true,
  },
];

const tagAliases: Record<string, { title: string; slug: string }> = {
  'разработка сайта': { title: 'Разработка сайта', slug: 'website-development' },
  'разработка мобильного приложения': { title: 'Разработка мобильного приложения', slug: 'mobile-app-development' },
  'ux/ui-дизайн': { title: 'UX/UI-дизайн', slug: 'ux-ui-design' },
  'ui/ux-дизайн': { title: 'UX/UI-дизайн', slug: 'ux-ui-design' },
  'автоматизация бизнес-процессов': { title: 'Автоматизация бизнес-процессов', slug: 'business-process-automation' },
  'оптимизация бизнес-процессов': { title: 'Оптимизация бизнес-процессов', slug: 'business-process-optimization' },
  'искусственный интеллект': { title: 'Искусственный интеллект', slug: 'ai' },
  'машинное обучение': { title: 'Машинное обучение', slug: 'machine-learning' },
  'devops': { title: 'DevOps', slug: 'devops' },
};

function plainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_>#-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncateAtSentence(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }

  const slice = text.slice(0, maxLength - 1);
  const sentenceEnd = Math.max(slice.lastIndexOf('.'), slice.lastIndexOf('!'), slice.lastIndexOf('?'));

  return `${slice.slice(0, sentenceEnd > 180 ? sentenceEnd + 1 : maxLength - 1).trim()}…`;
}

function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength - 1).trim()}…`;
}

function extractSection(markdown: string, sectionNumber: number): string {
  const start = markdown.match(new RegExp(`^##\\s+${sectionNumber}\\.\\s+.+$`, 'm'));

  if (!start || start.index === undefined) {
    return '';
  }

  const rest = markdown.slice(start.index + start[0].length);
  const next = rest.search(/^##\s+\d+\.\s+.+$/m);

  return (next === -1 ? rest : rest.slice(0, next)).trim();
}

function extractRecommendedTitle(markdown: string): string {
  const titleSection = extractSection(markdown, 1);
  const recommended = titleSection.match(/\*\*Рекомендуемое название:\*\*\s*([\s\S]+?)(?:\n\s*\n|$)/);
  const fallback = markdown.match(/^#\s+(.+)$/m);

  return plainText(recommended?.[1] ?? fallback?.[1] ?? 'Кейс Avenir Team');
}

function extractClientName(markdown: string): string | undefined {
  const clientSection = extractSection(markdown, 4);
  const explicit = clientSection.match(/\*\*Заказчик:\*\*\s*([\s\S]+?)(?:\n\s*\n|$)/);
  const value = plainText(explicit?.[1] ?? clientSection.split('\n')[0] ?? '');

  if (!value || /информация не указана/i.test(value)) {
    return undefined;
  }

  return value;
}

function extractTags(markdown: string): Array<{ title: string; slug: string; scope: 'case' }> {
  const tagSection = extractSection(markdown, 3);
  const rawTags = [...tagSection.matchAll(/^\s*\d+\.\s+(.+)$/gm)]
    .map((match) => plainText(match[1]))
    .filter(Boolean);

  return rawTags.map((title) => {
    const normalized = title.toLowerCase();
    const knownTag = tagAliases[normalized];

    return {
      ...(knownTag ?? { title, slug: slugifyAscii(title) }),
      scope: 'case' as const,
    };
  });
}

function extractTechnologies(markdown: string): string[] {
  const technologySection = extractSection(markdown, 8);
  const subsection = technologySection.match(/###\s+8\.4\.[\s\S]+?(?=\n###|\n##|$)/)?.[0] ?? technologySection;
  const candidates = [...subsection.matchAll(/^\s*[-*]\s+\*\*?([^—\n*]+)\*\*?/gm)]
    .map((match) => plainText(match[1]))
    .filter((item) => item.length > 1 && item.length < 60);

  return [...new Set(candidates)].slice(0, 12);
}

function extractDuration(markdown: string): string | undefined {
  const text = plainText(markdown);
  const duration = text.match(/(?:за|около|занял[аио]?|заняла|заняло)\s+((?:\d+|одну|две|три|четыре|пять)\s+(?:недел[июьи]|месяц[аев]?))/i);

  return duration?.[1];
}

function extractPublicationNotes(markdown: string): string | undefined {
  const notesStart = markdown.search(/^##\s+(?:1[5-7]\.|Примеч|Отдельный блок|Противоречия)/m);

  if (notesStart === -1) {
    return undefined;
  }

  return truncateAtSentence(plainText(markdown.slice(notesStart)), 1200);
}

function buildContentMarkdown(markdown: string): string {
  const bodyStart = markdown.search(/^##\s+5\.\s+/m);
  const notesStart = markdown.search(/^##\s+1[3-7]\.\s+|^##\s+(?:Примеч|Отдельный блок|Противоречия)/m);
  const content = markdown
    .slice(bodyStart === -1 ? 0 : bodyStart, notesStart === -1 ? undefined : notesStart)
    .replace(/^\[Место для изображения:.+?\]\s*$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return content;
}

function slugifyAscii(value: string): string {
  const translit: Record<string, string> = {
    а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y',
    к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f',
    х: 'h', ц: 'c', ч: 'ch', ш: 'sh', щ: 'sch', ы: 'y', э: 'e', ю: 'yu', я: 'ya',
  };

  return value
    .toLowerCase()
    .replace(/[а-яё]/g, (char) => translit[char] ?? '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'case';
}

function getMimeType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();

  if (ext === '.jpg' || ext === '.jpeg') {
    return 'image/jpeg';
  }

  if (ext === '.webp') {
    return 'image/webp';
  }

  return 'image/png';
}

function omitUndefined<T extends CaseData>(data: T): T {
  return Object.fromEntries(Object.entries(data).filter(([, value]) => value !== undefined)) as T;
}

async function findOneBySlug(app: LoadedStrapi, uid: string, slug: string) {
  const records = await app.documents(uid as never).findMany({
    filters: { slug: { $eq: slug } },
    fields: ['documentId'],
    limit: 1,
  } as never);

  return records[0] as { documentId: string } | undefined;
}

async function ensureTags(app: LoadedStrapi, tags: Array<{ title: string; slug: string; scope: 'case' }>) {
  const connectedTags: Array<{ documentId: string }> = [];

  for (const tag of tags) {
    let existingTag = await findOneBySlug(app, 'api::tag.tag', tag.slug);

    if (!existingTag) {
      existingTag = await app.documents('api::tag.tag').create({
        data: tag,
        fields: ['documentId'],
      } as never) as { documentId: string };
    }

    connectedTags.push({ documentId: existingTag.documentId });
  }

  return connectedTags;
}

async function listImages(caseDir: string): Promise<string[]> {
  const entries = await fs.readdir(caseDir, { withFileTypes: true });
  const imageDirs = entries.filter((entry) => entry.isDirectory() && entry.name.toLowerCase() === 'image');
  const rootImages = entries
    .filter((entry) => entry.isFile() && /\.(png|jpe?g|webp)$/i.test(entry.name))
    .map((entry) => path.join(caseDir, entry.name));

  const nestedImages = (
    await Promise.all(
      imageDirs.map(async (entry) => {
        const imageDir = path.join(caseDir, entry.name);
        const imageEntries = await fs.readdir(imageDir, { withFileTypes: true });

        return imageEntries
          .filter((image) => image.isFile() && /\.(png|jpe?g|webp)$/i.test(image.name))
          .map((image) => path.join(imageDir, image.name));
      }),
    )
  ).flat();

  return [...rootImages, ...nestedImages].sort((left, right) => left.localeCompare(right, 'ru', { numeric: true }));
}

async function uploadImage(app: LoadedStrapi, filePath: string, name: string): Promise<UploadFile> {
  const existing = await app.db.query('plugin::upload.file').findOne({ where: { name } }) as UploadFile | null;

  if (existing) {
    return existing;
  }

  const stats = await fs.stat(filePath);
  const uploaded = await app.plugin('upload').service('upload').upload({
    data: {
      fileInfo: {
        name,
        alternativeText: name.replace(/\.[^.]+$/, '').replace(/-/g, ' '),
      },
    },
    files: {
      filepath: filePath,
      originalFilename: name,
      mimetype: getMimeType(filePath),
      size: stats.size,
    },
  });

  return uploaded[0] as UploadFile;
}

async function uploadCaseImages(app: LoadedStrapi, caseStudy: SourceCase) {
  const caseDir = path.join(casesRoot, caseStudy.sourceDir);
  const images = await listImages(caseDir);
  const uploadedImages: UploadFile[] = [];

  for (let index = 0; index < images.length; index += 1) {
    const ext = path.extname(images[index]).toLowerCase();
    const name = `case-${caseStudy.slug}-${String(index + 1).padStart(2, '0')}${ext}`;

    uploadedImages.push(await uploadImage(app, images[index], name));
  }

  return uploadedImages;
}

async function seedCase(app: LoadedStrapi, caseStudy: SourceCase) {
  const sourcePath = path.join(casesRoot, caseStudy.sourceDir, caseStudy.markdownFile);
  const markdown = await fs.readFile(sourcePath, 'utf8');
  const title = extractRecommendedTitle(markdown);
  const description = truncateAtSentence(plainText(extractSection(markdown, 2)), 600);
  const metaTitle = truncateText(title, 70);
  const metaDescription = truncateAtSentence(description, 160);
  const tags = await ensureTags(app, extractTags(markdown));
  const images = await uploadCaseImages(app, caseStudy);
  const existingCase = await findOneBySlug(app, 'api::case.case', caseStudy.slug);
  const data = omitUndefined({
    title,
    slug: caseStudy.slug,
    description,
    contentMarkdown: buildContentMarkdown(markdown),
    clientName: extractClientName(markdown),
    industry: caseStudy.industry,
    projectType: caseStudy.projectType,
    duration: extractDuration(markdown),
    technologies: extractTechnologies(markdown),
    publicationNotes: extractPublicationNotes(markdown),
    date: caseStudy.date,
    coverImage: images[0]?.id,
    gallery: images.map((image) => image.id),
    tags: {
      set: tags,
    },
    seo: {
      metaTitle,
      metaDescription,
    },
    isFeatured: caseStudy.isFeatured ?? false,
  });

  if (existingCase) {
    await app.documents('api::case.case').update({
      documentId: existingCase.documentId,
      status: 'published',
      data,
    } as never);
    return 'updated';
  }

  await app.documents('api::case.case').create({
    status: 'published',
    data,
  } as never);
  return 'created';
}

async function seed() {
  try {
    await fs.access(casesRoot);
  } catch {
    throw new Error(
      `Cases source directory is not available: ${casesRoot}. ` +
        'Mount it into the CMS container or set CASES_SOURCE_DIR to an existing directory.'
    );
  }

  const app = await createStrapi({
    appDir: process.cwd(),
    distDir: path.resolve(process.cwd(), 'dist'),
  }).load();

  try {
    for (const caseStudy of sourceCases) {
      const result = await seedCase(app, caseStudy);
      console.log(`${result}: ${caseStudy.slug}`);
    }
  } finally {
    await app.destroy();
  }
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    if (error?.details) {
      console.error(JSON.stringify(error.details, null, 2));
    }
    process.exit(1);
  });
