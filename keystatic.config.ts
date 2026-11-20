import { config, collection, fields } from '@keystatic/core';
import { block, wrapper } from '@keystatic/core/content-components';
import { BLOG_CATEGORIES, SERVICE_AREAS } from './src/config/site';

const IMAGE_DIR = 'src/assets/images/posts';
// Relative to src/content/posts/*.mdx so Astro can optimize the images.
const IMAGE_PUBLIC = '../../assets/images/posts/';

export default config({
  // Local files while developing; GitHub (commits to the repo) on the live site.
  storage: import.meta.env.PROD
    ? { kind: 'github', repo: '10kmillion/loopelectricaz.com' }
    : { kind: 'local' },
  ui: { brand: { name: 'Loop Electric' } },
  collections: {
    posts: collection({
      label: 'Blog posts',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: { contentField: 'body' },
      entryLayout: 'content',
      columns: ['title', 'date'],
      schema: {
        title: fields.slug({
          name: { label: 'Title', validation: { isRequired: true } },
          slug: { label: 'Slug (URL)', description: 'Lowercase words-with-dashes. Changing it changes the URL.' },
        }),
        date: fields.date({ label: 'Publish date', validation: { isRequired: true }, defaultValue: { kind: 'today' } }),
        category: fields.select({
          label: 'Category',
          options: BLOG_CATEGORIES.map((c) => ({ label: c.label, value: c.slug })),
          defaultValue: 'troubleshooting',
        }),
        heroImage: fields.image({
          label: 'Hero image',
          description: 'Landscape, at least 2000px wide.',
          directory: IMAGE_DIR,
          publicPath: IMAGE_PUBLIC,
          validation: { isRequired: true },
        }),
        heroAlt: fields.text({
          label: 'Hero image alt text',
          description: 'Describe the photo for screen readers.',
          validation: { isRequired: true, length: { min: 1 } },
        }),
        excerpt: fields.text({
          label: 'Excerpt',
          description: 'One or two sentences. Shown on cards and as the default meta description.',
          multiline: true,
          validation: { isRequired: true, length: { min: 1, max: 300 } },
        }),
        location: fields.select({
          label: 'Location (city)',
          options: [{ label: '— None —', value: '' }, ...SERVICE_AREAS.map((c) => ({ label: c, value: c }))],
          defaultValue: '',
        }),
        seo: fields.object(
          {
            title: fields.text({ label: 'SEO title', description: 'Optional. Defaults to the post title. ~60 characters.' }),
            description: fields.text({ label: 'SEO description', description: 'Optional. Defaults to the excerpt. ~155 characters.', multiline: true }),
          },
          { label: 'SEO' },
        ),
        body: fields.mdx({
          label: 'Body',
          options: { image: { directory: IMAGE_DIR, publicPath: IMAGE_PUBLIC } },
          components: {
            Tip: wrapper({ label: 'Tip callout', schema: {} }),
            Safety: wrapper({ label: 'Safety callout', schema: {} }),
            PullQuote: wrapper({ label: 'Pull quote', schema: {} }),
            Figure: block({
              label: 'Image with caption',
              schema: {
                src: fields.image({ label: 'Image', directory: IMAGE_DIR, publicPath: IMAGE_PUBLIC, validation: { isRequired: true } }),
                alt: fields.text({ label: 'Alt text', validation: { isRequired: true, length: { min: 1 } } }),
                caption: fields.text({ label: 'Caption' }),
              },
            }),
            BeforeAfter: block({
              label: 'Before / after pair',
              schema: {
                before: fields.image({ label: 'Before image', directory: IMAGE_DIR, publicPath: IMAGE_PUBLIC, validation: { isRequired: true } }),
                beforeAlt: fields.text({ label: 'Before alt text', validation: { isRequired: true, length: { min: 1 } } }),
                after: fields.image({ label: 'After image', directory: IMAGE_DIR, publicPath: IMAGE_PUBLIC, validation: { isRequired: true } }),
                afterAlt: fields.text({ label: 'After alt text', validation: { isRequired: true, length: { min: 1 } } }),
                caption: fields.text({ label: 'Caption' }),
              },
            }),
          },
        }),
      },
    }),
  },
});
