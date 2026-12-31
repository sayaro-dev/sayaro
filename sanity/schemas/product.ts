import { defineType, defineField } from 'sanity'
import { imageInput } from '../components/R2ImageInput'
import { MarkdownInput } from '../components/MarkdownInput'

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  groups: [
    { name: 'basics', title: 'Basics', default: true },
    { name: 'description', title: 'Description' },
    { name: 'details', title: 'Specs & details' },
  ],
  fields: [
    defineField({
      name: 'title',
      group: 'basics',
      title: 'Product Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      group: 'basics',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      group: 'basics',
      title: 'Product Category',
      type: 'reference',
      to: [{ type: 'industry' }],
      description: 'The category this product is listed under',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'imageUrl',
      group: 'basics',
      title: 'Product Image',
      type: 'url',
      components: {
        input: imageInput({
          width: 1600,
          height: 1200,
          fit: 'contain',
          folder: 'products',
          hint: 'A white or transparent background looks best. Keep the product in the middle: product cards trim the edges.',
        }),
      },
      // Only a warning, so a product without a photo can still be edited. Relative: photos bundled with the site.
      validation: (Rule) => [Rule.uri({ allowRelative: true }), Rule.required().warning('Add a photo of this product')],
    }),
    defineField({
      name: 'featured',
      group: 'basics',
      title: 'Featured Product',
      type: 'boolean',
      description: 'Display this product on homepage and featured sections',
      initialValue: false,
    }),
    defineField({
      name: 'overview',
      group: 'basics',
      title: 'Short Summary',
      type: 'text',
      rows: 4,
      description: 'One or two sentences, shown under the product name and on cards',
    }),
    defineField({
      name: 'description',
      group: 'description',
      title: 'Full Description (Markdown)',
      type: 'text',
      rows: 18,
      components: { input: MarkdownInput },
      description: '## Heading   **bold**   - bullet   1. numbered   [link](https://…)   | table | cells |',
    }),
    defineField({
      name: 'specifications',
      group: 'details',
      title: 'Specifications',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'key',
              title: 'Specification Name',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'value',
              title: 'Specification Value',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
          ],
          preview: {
            select: {
              title: 'key',
              subtitle: 'value',
            },
          },
        },
      ],
    }),
    defineField({
      name: 'applications',
      group: 'details',
      title: 'Applications',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'List of applications for this product',
    }),
    defineField({
      name: 'quickFacts',
      group: 'details',
      title: 'Quick Facts',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Key facts or features',
    }),
    defineField({
      name: 'industries',
      group: 'details',
      title: 'Also Show In',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'industry' }],
        },
      ],
      description: 'Other categories that should list this product too',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category.sector',
      featured: 'featured',
    },
    prepare(selection) {
      const { title, category, featured } = selection
      return {
        title: title,
        subtitle: `${category || 'No category'}${featured ? ' • Featured' : ''}`,
      }
    },
  },
})
