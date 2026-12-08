# saoko.xyz

Personal site of Jorge Montañez (Saoko). Next.js 16, fully static, Tailwind v4, Geist.

- Content: `src/data/site.ts` (the only place to edit projects, experience and links).
- Screenshots: `public/work/` (1600px JPEG).
- SEO: metadata in `src/app/layout.tsx`, per-project in `src/app/work/[slug]/page.tsx`, plus `sitemap.ts`, `robots.ts` and generated OG images.

```sh
pnpm install
pnpm dev
pnpm build
```
