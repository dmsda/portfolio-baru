# Dimas Aditya — Full-Stack Web Developer Portfolio

Personal portfolio website for **Dimas Aditya** ([dimasaditya.cv](https://dimasaditya.cv/)), built with [Astro 7](https://astro.build) and Tailwind CSS v4 (adapted from the MIT-licensed [Lucenta](https://github.com/xocothemes/lucenta) theme) and configured for Cloudflare Workers Static Assets.

## Local Development

> Astro 7 requires **Node.js >= 22.23.4** (or Node 24+).

```bash
npm install
npm run dev
```

## Checks & Production Build

```bash
npm run check
npm run build
npm run format:check
```

## Deploy to Cloudflare Workers

Deployment is pre-configured in [wrangler.jsonc](./wrangler.jsonc) (`"directory": "./dist"`, `"not_found_handling": "404-page"`).

1. **Via Wrangler CLI:**
   ```bash
   npx wrangler login
   npx wrangler deploy
   ```
2. **Via Cloudflare Git Integration:**
   - Connect this repository under **Workers & Pages → Create → Workers**.
   - Build command: `npm run build`
   - Assets directory: `./dist` (auto-detected from `wrangler.jsonc`)
   - Set environment variable `NODE_VERSION=24` (or `22` latest `>=22.23.4`) in your build settings.
3. **Custom Domain:**
   - Attach `dimasaditya.cv` under **Settings → Domains & Routes**.

## Before Going Live

Replace the included demo/placeholder items before publishing:

- Update email (`hello@dimasaditya.cv`), phone number, and social links (`GitHub`, `LinkedIn`, `X`, `Instagram`) in [src/config/site.ts](./src/config/site.ts).
- Connect a live contact form endpoint (Formspree, Basin, or a Cloudflare Worker) by setting `contact.enabled: true` and `contact.action` in [src/config/site.ts](./src/config/site.ts).
- Swap the sample case studies in `src/content/work/` with your real client projects when ready.
