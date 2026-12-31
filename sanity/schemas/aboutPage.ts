import { defineType, defineField } from 'sanity'
import { defaultAboutPage } from '../../src/lib/site-defaults'
import { cardField, imageField, withKeys } from './fields'

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  initialValue: {
    ...defaultAboutPage,
    cards: withKeys(defaultAboutPage.cards),
  },
  groups: [
    { name: 'intro', title: 'Intro', default: true },
    { name: 'cards', title: 'Cards' },
    { name: 'range', title: 'Our range' },
    { name: 'approach', title: 'Our approach' },
    { name: 'closing', title: 'Closing' },
  ],
  fields: [
    defineField({ name: 'title', title: 'Page Title', type: 'string', group: 'intro', validation: (Rule) => Rule.required() }),
    defineField({ name: 'introHeading', title: 'Intro Heading', type: 'text', rows: 3, group: 'intro' }),
    defineField({ name: 'introText', title: 'Intro Text', type: 'text', rows: 4, group: 'intro' }),
    imageField('introImageUrl', 'Intro Image', { width: 1600, height: 1200, fit: 'cover', folder: 'about' }, 'intro'),
    cardField('cards', 'Cards', 'cards'),
    defineField({ name: 'rangeText', title: 'Text', type: 'text', rows: 3, group: 'range' }),
    imageField('rangeImageUrl', 'Image', { width: 2100, height: 900, fit: 'cover', folder: 'about', hint: 'Wide banner. Text covers the bottom on computers, so keep the subject near the top.' }, 'range'),
    defineField({ name: 'approachHeading', title: 'Heading', type: 'text', rows: 3, group: 'approach' }),
    defineField({ name: 'approachText', title: 'Text', type: 'text', rows: 3, group: 'approach' }),
    imageField('approachImageUrl', 'Image', { width: 1600, height: 1200, fit: 'cover', folder: 'about' }, 'approach'),
    defineField({ name: 'closingText', title: 'Closing Text', type: 'text', rows: 4, group: 'closing' }),
  ],
  preview: { prepare: () => ({ title: 'About Page' }) },
})
