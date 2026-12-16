# YGTM

Vite + React + Tailwind v4 + React Router.

    npm install
    npm run dev      # local
    npm run build    # production build in dist/

## Before going live

1. **Form.** Applications go to a Google Apps Script web app (code in `apps-script/Code.gs`: it saves a row to a Google Sheet
   and emails you). Deploy it as a web app, then copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT` to its `/exec` URL.
   In dev the form works without it; in a production build it shows an error until the endpoint is set.
   On the host (Cloudflare Pages etc.) add `VITE_FORM_ENDPOINT` in the project's environment variables, then redeploy.
2. **Images.** By default they load from `https://ygtm.io/assets`. When you have your own files, put them in
   `public/assets/` (same names: `portrait.png`, `ygtm-wordmark.png`, `logos/*.png`, `avatars/*.png`) and set `VITE_ASSET_BASE=/assets`.
3. **Hosting.** The site has two routes (`/` and `/apply`), so the host must serve `index.html` for every path.
   `public/_redirects` (Netlify, Cloudflare Pages) and `vercel.json` (Vercel) are included.

Content lives in `src/data.js` (logos, testimonials); copy is in `src/pages/`; colors and fonts in `src/index.css`.
