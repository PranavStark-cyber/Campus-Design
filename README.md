# Nova 782 Campus Website

A responsive website for Nova 782 Campus, presenting its study programmes, admissions information, campus life, news, and student support resources. The site is built with Next.js, React, and TypeScript. Most site content is maintained as JSON in the `content/` directory.

## Requirements

- Node.js 20.9 or newer
- npm

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and set the values needed for your environment. The site can be viewed locally without configuring enquiry delivery; sending enquiries requires SMTP or a webhook configuration.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Available commands

- `npm run dev` — start the local development server.
- `npm run build` — create a production build.
- `npm run start` — serve the production build.
- `npm run typecheck` — run the TypeScript check.
- `npm run check:content` — validate programme, news, event, FAQ, and testimonial content.

## Project structure

- `app/` — Next.js routes, layouts, global styles, and the enquiry API route.
- `components/` — reusable page sections and interface components.
- `content/` — campus details and structured programme, news, event, FAQ, and other site content.
- `lib/` — content loading, admissions, SEO, media, and enquiry utilities.
- `public/` — images, illustrations, and other static assets.
- `scripts/` — content validation and asset utilities.

## Environment configuration

See `.env.example` for all supported settings. `NEXT_PUBLIC_SITE_URL` sets the public site address. `NEXT_PUBLIC_REVIEW_MODE` defaults to `true`, which displays review notes and prevents search engines from indexing the site. Set it to `false` only after the content is approved and ready to launch, then rebuild.

Enquiry delivery can be configured with SMTP (`SMTP_*`, `INQUIRY_TO`, and `INQUIRY_FROM`) or with `INQUIRY_WEBHOOK_URL` and the optional `INQUIRY_WEBHOOK_TOKEN`. Keep credentials in `.env.local`; do not commit secrets.

## Content updates

Update the relevant JSON files in `content/`. Programme records live in `content/programs/`, with their listing maintained in `content/programs/index.ts`. Run `npm run check:content` after content edits to check for missing fields and inconsistent records.
