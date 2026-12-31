import { defineType, defineField } from 'sanity'
import { defaultHomePage } from '../../src/lib/site-defaults'
import { cardField, imageField, withKeys } from './fields'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  initialValue: {
    ...defaultHomePage,
    heroProducts: withKeys(defaultHomePage.heroProducts),
    stats: withKeys(defaultHomePage.stats),
    whyCards: withKeys(defaultHomePage.whyCards),
    whyImageCards: withKeys(defaultHomePage.whyImageCards),
  },
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'about', title: 'About Sayaro' },
    { name: 'why', title: 'Why Sayaro' },
    { name: 'proof', title: 'Rating' },
    { name: 'contact', title: 'Contact' },
  ],
  fields: [
    defineField({ name: 'heroTitle', title: 'Headline', type: 'string', group: 'hero', validation: (Rule) => Rule.required() }),
    defineField({ name: 'heroText', title: 'Text', type: 'text', rows: 3, group: 'hero' }),
    defineField({
      name: 'heroProducts',
      title: 'Product Categories',
      type: 'array',
      group: 'hero',
      description: 'The equipment line-up. Names also run in the moving strip below it.',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'name', title: 'Name', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'examples', title: 'Examples', type: 'string' }),
            defineField({ name: 'category', title: 'Opens This Category', type: 'reference', to: [{ type: 'industry' }], description: 'Leave empty to open all products' }),
            imageField('imageUrl', 'Image', { width: 800, height: 800, fit: 'contain', folder: 'home', hint: 'Use a PNG or WebP with a transparent background, cropped close to the product.' }),
            defineField({ name: 'height', title: 'Height on Screen (px)', type: 'number', initialValue: 260, validation: (Rule) => Rule.min(80).max(340) }),
          ],
          preview: { select: { title: 'name', subtitle: 'examples' } },
        },
      ],
    }),
    defineField({ name: 'quote', title: 'Quote', type: 'text', rows: 2, group: 'about' }),
    defineField({
      name: 'stats',
      title: 'Numbers',
      type: 'array',
      group: 'about',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'value', title: 'Number', type: 'number', validation: (Rule) => Rule.required() }),
            defineField({ name: 'suffix', title: 'Suffix', type: 'string', description: 'e.g. +' }),
            defineField({ name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required() }),
          ],
          preview: { select: { title: 'label', subtitle: 'value' } },
        },
      ],
    }),
    defineField({ name: 'statement', title: 'Large Statement', type: 'text', rows: 3, group: 'about' }),
    defineField({ name: 'statementText', title: 'Small Text', type: 'text', rows: 3, group: 'about' }),
    defineField({ name: 'whyIntro', title: 'Intro', type: 'text', rows: 3, group: 'why' }),
    cardField('whyCards', 'Cards', 'why'),
    cardField('whyImageCards', 'Image Cards', 'why', { width: 1600, height: 900, fit: 'cover', folder: 'home', hint: 'Text covers the bottom on computers, so keep the subject near the top.' }),
    defineField({ name: 'rating', title: 'Rating', type: 'string', group: 'proof', description: 'Leave empty to hide the rating card' }),
    defineField({ name: 'ratingText', title: 'Rating Text', type: 'string', group: 'proof' }),
    defineField({ name: 'contactTitle', title: 'Heading', type: 'string', group: 'contact' }),
    defineField({ name: 'contactText', title: 'Text', type: 'string', group: 'contact' }),
  ],
  preview: { prepare: () => ({ title: 'Home Page' }) },
})
