import { defineField } from 'sanity'
import { imageInput, type ImageSpec } from '../components/R2ImageInput'

export const portrait: ImageSpec = {
  width: 400,
  height: 400,
  fit: 'cover',
  folder: 'people',
  hint: 'Shown in a small circle. Keep the face in the middle.',
}

export const imageField = (name: string, title: string, spec: ImageSpec, group?: string) =>
  defineField({
    name,
    title,
    type: 'url',
    group,
    components: { input: imageInput(spec) },
    // The starting content uses images bundled with the site
    validation: (Rule) => Rule.uri({ allowRelative: true }),
  })

export const cardField = (name: string, title: string, group: string, image?: ImageSpec) =>
  defineField({
    name,
    title,
    type: 'array',
    group,
    of: [
      {
        type: 'object',
        fields: [
          defineField({ name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() }),
          defineField({ name: 'text', title: 'Text', type: 'text', rows: 3 }),
          ...(image ? [imageField('imageUrl', 'Image', image)] : []),
        ],
        preview: { select: { title: 'title', subtitle: 'text' } },
      },
    ],
  })

/** Sanity needs a _key on every array item */
export const withKeys = <T extends object>(items: T[]) =>
  items.map((item, i) => ({ _key: `item${i}`, ...item }))
