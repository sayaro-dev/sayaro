import { defineType, defineField } from 'sanity'
import { imageField } from './fields'

export const industry = defineType({
  name: 'industry',
  title: 'Industry',
  type: 'document',
  fields: [
    defineField({
      name: 'sector',
      title: 'Industry Sector',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'sector',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      description: 'One sentence about this category',
    }),
    imageField('imageUrl', 'Category Image', { width: 900, height: 1200, fit: 'cover', folder: 'industries', hint: 'Shown as a tall card.' }),
  ],
  preview: {
    select: {
      title: 'sector',
    },
  },
})
