import type { StrapiApp } from '@strapi/strapi/admin';

const MarkdownIcon = () => <span aria-hidden="true">MD</span>;

export default {
  config: {
    locales: [],
  },
  register(app: StrapiApp) {
    app.customFields.register({
      name: 'markdown-content',
      type: 'text',
      intlLabel: {
        id: 'global.markdown-content.label',
        defaultMessage: 'Markdown content',
      },
      intlDescription: {
        id: 'global.markdown-content.description',
        defaultMessage: 'Paste Markdown; the public site renders it as formatted content.',
      },
      icon: MarkdownIcon,
      components: {
        Input: async () => import('./components/MarkdownContentInput'),
      },
      options: {
        advanced: [
          {
            sectionTitle: null,
            items: [
              {
                name: 'required',
                type: 'checkbox',
                intlLabel: {
                  id: 'global.markdown-content.options.required.label',
                  defaultMessage: 'Required field',
                },
                description: {
                  id: 'global.markdown-content.options.required.description',
                  defaultMessage: 'Editors must fill this field before saving.',
                },
              },
              {
                name: 'private',
                type: 'checkbox',
                intlLabel: {
                  id: 'global.markdown-content.options.private.label',
                  defaultMessage: 'Private field',
                },
                description: {
                  id: 'global.markdown-content.options.private.description',
                  defaultMessage: 'Do not expose this field through the content API.',
                },
              },
            ],
          },
        ],
      },
    });
  },
};
