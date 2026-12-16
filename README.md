# YGTM: redesign of ygtm.io

Redesign of the personal website of Yurii Veremchuk (ygtm.io), made as a professional internship project.

Live version: https://ygtm-redesign.pages.dev/

## What it includes

- One-page site: hero, tools and video, client results, call to action
- Separate `/apply` page with an application form
- Light and dark theme (light by default), the choice is remembered
- Form sends applications to a Google Sheet and by e-mail (Google Apps Script)
- Responsive layout, tested in Chrome DevTools and Lighthouse
- Basic SEO: meta tags, schema.org data, `robots.txt`, `sitemap.xml`

## Tech stack

React (Vite), Tailwind CSS v4, React Router, Google Apps Script, Cloudflare Pages

## Run locally

    npm install
    cp .env.example .env
    npm run dev

## Configuration

Set these in `.env`:

- `VITE_FORM_ENDPOINT`: URL of the Google Apps Script web app (code in `apps-script/Code.gs`)
- `VITE_ASSET_BASE`: where images are loaded from. Default is `https://ygtm.io/assets`. If you keep the images in `public/assets`, set it to `/assets`

Images (portrait, logos, avatars) belong to the client and are not stored in this repository.

## Build and deploy

    npm run build

Upload the `dist/` folder to Cloudflare Pages (Direct Upload). Environment variables are read at build time, so nothing needs to be set on the host. `public/_redirects` and `vercel.json` are included for hosts that need a fallback to `index.html`.

## Project structure

- `src/pages/`: pages (home, apply, not found)
- `src/components/`: header, footer, theme toggle, portrait, SEO helper
- `src/data.js`: logos and testimonials
- `src/index.css`: colors and fonts
- `apps-script/Code.gs`: form backend
