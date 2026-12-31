import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { LogoMark } from './src/components/Logo'
import { schemaTypes } from './sanity/schemas'

// One document each: edited in place, never created twice or deleted
const singletons = [
  { id: 'homePage', title: 'Home Page', path: '/' },
  { id: 'aboutPage', title: 'About Page', path: '/about' },
  { id: 'siteSettings', title: 'Contact & Social Links', path: '/contact' },
]
const isSingleton = (type: string) => singletons.some((s) => s.id === type)

const sitePath = (doc: { _type: string; slug?: { current?: string } }) => {
  const slug = doc.slug?.current
  if (doc._type === 'product') return slug && `/products/${slug}`
  if (doc._type === 'industry') return slug && `/products/category/${slug}`
  return singletons.find((s) => s.id === doc._type)?.path ?? '/'
}

export default defineConfig({
  name: 'default',
  title: 'Sayaro CMS',
  icon: LogoMark,

  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'du8mcd05',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  basePath: '/studio',

  // Cookie logins hide the session token, and /api/upload-r2 needs it to check who is uploading.
  auth: { loginMethod: 'token' },

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Website')
          .items([
            ...singletons.map(({ id, title }) =>
              S.listItem().id(id).title(title).child(S.document().schemaType(id).documentId(id).title(title)),
            ),
            S.divider(),
            ...S.documentTypeListItems().filter((item) => !isSingleton(item.getId() ?? '')),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },

  document: {
    newDocumentOptions: (options) => options.filter(({ templateId }) => !isSingleton(templateId)),
    actions: (actions, { schemaType }) =>
      isSingleton(schemaType)
        ? actions.filter(({ action }) => action !== 'duplicate' && action !== 'delete' && action !== 'unpublish')
        : actions,
    // "Open preview" in the document menu opens the matching page
    productionUrl: async (prev, { document }) => {
      const path = sitePath(document as Parameters<typeof sitePath>[0])
      return path ? new URL(path, window.location.origin).href : prev
    },
  },
})
