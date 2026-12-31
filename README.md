# Sayaro Scientific Instruments

Website and product catalogue for Sayaro, a laboratory equipment supplier in Chennai, India. Visitors browse products by category and send enquiries. The team edits the content in a built-in CMS.

## How it works

```mermaid
flowchart LR
  Editor([Editor]) --> Studio["Sanity Studio<br/>/studio"]
  Studio -->|text| Sanity[(Sanity)]
  Studio -->|images| Upload["/api/upload-r2<br/>converts to WebP"]
  Upload --> R2[(Cloudflare R2)]
  Sanity --> Site[Next.js site]
  R2 --> Site
  Visitor([Visitor]) --> Site
  Site -->|enquiry form| Enquiry["/api/enquiry"]
  Enquiry --> Sheet[(Google Sheet)]
```

| Area | Tools |
|------|-------|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4 |
| Motion | Framer Motion, Lenis |
| Content | Sanity |
| Images | Cloudflare R2, sharp |
| Enquiries | Google Sheets through Apps Script |

## Getting started

You need Node.js 24 or newer, and access to the Sanity project and the R2 bucket.

```bash
npm ci
cp .env.example .env.local   # then fill it in, see below
npm run dev
```

The site runs at [localhost:3000](http://localhost:3000) and the CMS at [localhost:3000/studio](http://localhost:3000/studio).

### Environment variables

| Variable | Needed for | On the live host |
|----------|------------|:---:|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Reading content | Yes |
| `NEXT_PUBLIC_SANITY_DATASET` | Reading content | Yes |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Reading content | Yes |
| `NEXT_PUBLIC_APP_URL` | Uploads from the standalone Studio | Yes |
| `R2_ACCOUNT_ID` | Image uploads | Yes |
| `R2_ACCESS_KEY_ID` | Image uploads | Yes |
| `R2_SECRET_ACCESS_KEY` | Image uploads | Yes |
| `R2_BUCKET_NAME` | Image uploads | Yes |
| `R2_PUBLIC_URL` | Image uploads | Yes |
| `GOOGLE_SHEET_URL` | Saving enquiries | Yes |
| `GOOGLE_SHEET_SECRET` | Saving enquiries | Yes |
| `SANITY_WRITE_TOKEN` | `npm run migrate:r2` only | **No** |
| `SANITY_API_TOKEN` | Not used by the code | **No** |

Never commit `.env.local`. Values starting with `NEXT_PUBLIC_` are visible to visitors and are fixed at build time, so rebuild after changing one.

### Commands

| Command | What it does |
|---------|--------------|
| `npm run dev` | Start the development server |
| `npm run check` | Lint, type check, test and build. **Run before every push** |
| `npm run build` / `npm start` | Build and run the production site |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm test` | Tests for the upload and enquiry routes |
| `npm run sanity` | Run the Studio on its own |
| `npm run migrate:r2` | One-off script that moves old Sanity images to R2 |

## Project structure

```
src/
  app/                      Pages and API routes
    api/enquiry/            Checks an enquiry and saves it to the Google Sheet
    api/upload-r2/          Converts Studio uploads and stores them in R2
    products/               Catalogue, category and product pages
    studio/                 The CMS
  components/
    sites/resido/           Page sections and shared site components
    ui/                     Header and carousels
    CmsImage.tsx            Shows an R2 image at the right size
  lib/
    sanity-queries.ts       Every content query
    site-defaults.ts        Text used until the CMS has its own
    r2-image.ts             R2 address and stored image sizes
  types/sanity.ts           Content types
sanity/
  schemas/                  What editors can fill in
  components/               Image upload and Markdown fields
scripts/                    Tests, Google Sheet script, image migration
```

### Pages

| Path | Page |
|------|------|
| `/` | Home |
| `/about` | About |
| `/products` | All products, with search, sorting and categories |
| `/products/category/[slug]` | One category |
| `/products/[slug]` | One product |
| `/contact` | Contact details and enquiry form |
| `/legal/privacy-policy`, `/legal/terms-of-use` | Legal |
| `/studio` | CMS |

Old `/works` links redirect to `/products`.

## Editing content

Sign in at `/studio`, make a change and press **Publish**. It appears on the site within about a minute.

- **Home Page**, **About Page** and **Contact & Social Links** are single documents.
- Products, categories, What We Offer items, FAQs and testimonials are lists.
- Product descriptions use Markdown.

**Images:** upload a JPG, PNG, WebP or AVIF up to 10 MB. It is converted to WebP and stored in R2 with smaller copies for phones. Each field shows its recommended size, and the site shows a placeholder where an image is missing.

**New CMS field:** add it to `sanity/schemas/`, `src/types/sanity.ts` and the query in `src/lib/sanity-queries.ts`, then use it in the component.

## Enquiries

All enquiry forms post to `/api/enquiry`, which checks the input, ignores bots, limits repeat sends and adds a row to a Google Sheet. The sheet's owner also gets an email. If saving fails, the visitor is offered email instead.

To connect a sheet:

1. Create a Google Sheet with the account that should own the enquiries, then open **Extensions → Apps Script**.
2. Paste in `scripts/google-sheet.gs`. Set its `SECRET` to the same long random text as `GOOGLE_SHEET_SECRET`. Do this only in Apps Script, never in the repository.
3. Choose `setup`, press **Run** and allow the permissions. This creates the "Enquiries" tab.
4. Press **Deploy → New deployment → Web app**. Execute as **Me**, access **Anyone**. The secret keeps others out.
5. Put the web app URL in `GOOGLE_SHEET_URL`, locally and on the host.

After changing the script, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.

## Deploying

The site needs a host that runs Next.js on a server, such as Vercel.

1. Connect this repository, with `master` as the production branch.
2. Add the variables marked "Yes" above. Set `NEXT_PUBLIC_APP_URL` to the live address.
3. In the Sanity project settings, add the live address as a CORS origin with credentials allowed.
4. Deploy, then send a test enquiry and upload a test image in `/studio`.

## Troubleshooting

| Problem | Check |
|---------|-------|
| "We could not send your enquiry" | Both `GOOGLE_SHEET` values are set and the secret matches the one in Apps Script. The reason is in the server log |
| Studio will not load on a new domain | The domain is a CORS origin in Sanity |
| Image upload says "Unauthorized" | Sign out of the Studio and back in with an account that can edit |
| Images break after changing the R2 domain | Update `R2_PUBLIC_URL`, `src/lib/r2-image.ts` and `next.config.ts`. Image links already saved in Sanity keep the old domain |
| A published change is missing | Wait a minute, then reload twice |
