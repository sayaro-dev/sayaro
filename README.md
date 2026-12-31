# Sayaro

Architecture, construction, and renovation website built with Next.js 16.

## Tech Stack

- **Framework:** Next.js 16 (App Router, React 19, TypeScript)
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Smooth Scroll:** Lenis
- **CMS:** Sanity, with the Studio at `/studio`
- **Images:** Cloudflare R2
- **Fonts:** Switzer, Inter, Fragment Mono

## Getting Started

```bash
npm ci
cp .env.example .env.local   # then fill it in
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint check |
| `npm run typecheck` | TypeScript check |
| `npm test` | Upload API and enquiry form checks |
| `npm run check` | All of the above plus a build; run before every push |

## Enquiries

Both enquiry forms save to a Google Sheet through `/api/enquiry`. To connect a sheet:

1. Create a Google Sheet with the account that should own the enquiries, then open **Extensions → Apps Script**.
2. Replace the code there with `scripts/google-sheet.gs` and paste the value of `GOOGLE_SHEET_SECRET` (any long random text) into its first constant.
3. Choose `setup` in the toolbar, press **Run** and allow the permissions. This creates the "Enquiries" tab.
4. Press **Deploy → New deployment → Web app**. Execute as **Me**, access **Anyone**. The secret is what keeps others out.
5. Put the web app URL in `GOOGLE_SHEET_URL`, locally and on the host.

After changing the script, use **Deploy → Manage deployments → Edit → New version** so the URL stays the same.

## Deploying

1. Set every variable from `.env.example` on the host, except `SANITY_API_TOKEN` and `SANITY_WRITE_TOKEN` (only the migration script uses a write token). `NEXT_PUBLIC_*` values are baked in at build time.
2. Set `NEXT_PUBLIC_APP_URL` to the live site URL. Only the standalone Studio (`npm run sanity`) uses it, to reach the upload API.
3. In the Sanity project settings, add the live URL as a CORS origin with credentials allowed.
4. If `R2_PUBLIC_URL` changes, update the hostname in `next.config.ts` too.

## Pages

- `/` — Homepage
- `/about` — About
- `/products` — All products, with search and categories
- `/products/category/[slug]` — One category
- `/products/[slug]` — Product detail
- `/contact` — Contact
- `/legal/privacy-policy` — Privacy Policy
- `/legal/terms-of-use` — Terms of Use
