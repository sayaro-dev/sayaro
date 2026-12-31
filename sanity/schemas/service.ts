import { defineType, defineField } from 'sanity'
import { imageField } from './fields'

export const service = defineType({
  name: 'service',
  title: 'What We Offer',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'One or two sentences, shown when the item is open',
    }),
    imageField('imageUrl', 'Photo', { width: 1200, height: 900, fit: 'contain', folder: 'offer', hint: 'Shown on white, next to the list on computers and inside the open item on phones.' }),
    defineField({
      name: 'categories',
      title: 'Product Categories',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'industry' }] }],
      validation: (Rule) => Rule.unique(),
      description: 'Shown as links to the matching products',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first',
      initialValue: 0,
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})
