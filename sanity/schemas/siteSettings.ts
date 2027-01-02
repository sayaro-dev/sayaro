import { defineType, defineField } from 'sanity'
import { defaultSiteSettings } from '../../src/lib/site-defaults'
import { socialIcons } from '../../src/lib/social-icons'
import { imageField, portrait, withKeys } from './fields'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  initialValue: {
    ...defaultSiteSettings,
    socialLinks: withKeys(defaultSiteSettings.socialLinks),
  },
  fields: [
    defineField({
      name: 'socialLinks',
      title: 'Social Links',
      type: 'array',
      description: 'Shown as icons in the footer, mobile menu and contact sections. Leave a link empty to hide its icon. Drag to reorder.',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Platform', type: 'string', description: 'Picks the icon', options: { list: [...Object.keys(socialIcons), 'IndiaMART', 'Website'] }, validation: (Rule) => Rule.required() }),
            defineField({ name: 'url', title: 'Link', type: 'url', description: 'Empty = not shown on the site', validation: (Rule) => Rule.uri({ scheme: ['https', 'http'] }) }),
          ],
          preview: { select: { title: 'label', subtitle: 'url' } },
        },
      ],
    }),
    defineField({ name: 'email', title: 'Email', type: 'string', description: 'Shown on the site. Enquiry forms are sent here.', validation: (Rule) => Rule.required().email() }),
    defineField({ name: 'phone', title: 'Phone', type: 'string' }),
    defineField({ name: 'address', title: 'Address', type: 'text', rows: 3 }),
    defineField({ name: 'hours', title: 'Opening Hours', type: 'text', rows: 2 }),
    defineField({ name: 'personName', title: 'Contact Person', type: 'string', description: 'Shown on the "Ask Questions" cards' }),
    defineField({ name: 'personRole', title: 'Contact Person Role', type: 'string' }),
    imageField('personImageUrl', 'Contact Person Photo', portrait),
    defineField({ name: 'enquiryTitle', title: 'Enquiry Form Heading', type: 'string', description: 'Heading of the blue enquiry section on every page' }),
  ],
  preview: { prepare: () => ({ title: 'Site Settings' }) },
})
