# Mert Kuzey Çetin — Portfolio

Next.js (App Router) · TypeScript · Tailwind CSS 4 · Motion · three.js · Lenis · Lucide

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Edit content (no code changes needed)

| What | File |
| --- | --- |
| Email, GitHub, CV, portrait, location | `src/content/site.ts` |
| Projects + case studies | `src/content/projects.ts` |
| Career timeline | `src/content/experience.ts` |
| Skills | `src/content/skills.ts` |
| Certifications (section hidden while empty) | `src/content/certifications.ts` |
| "What I'm building" | `src/content/building.ts` |
| All interface text (EN / TR) | `src/content/ui.ts` |

- **Photo:** put it in `public/images/` and set `portrait` in `site.ts`.
- **CV:** put the PDF in `public/cv/` and set `cvUrl` in `site.ts`.
- **Project images / screenshots:** put them in `public/images/projects/<slug>/` and set `image` / `screenshots` in `projects.ts`.
- **Results:** add only verified outcomes to `results`.

## GetLayers

The hero uses the GetLayers scene **Aether Flux** (`src/components/three/aether-flux.ts`), recoloured only through its
`CONFIG` (see `AETHER_SITE_TINT`). Every immersive visual renders through a named slot in
`src/components/getlayers/registry.ts` — to use another GetLayers asset, download it into `public/getlayers/` and change the
slot (`scene`, `video`, `image`). `getlayers.json` records the choices.

Heavy 3D is lazy-loaded, paused offscreen, reduced on mobile, and replaced by a static SVG on low-power devices or when
`prefers-reduced-motion` is on.

## Deploy (Vercel)

1. Push this folder to a GitHub repository.
2. Import it in Vercel (framework: Next.js, no settings needed).
3. Set environment variables from `.env.example`:
   - `NEXT_PUBLIC_SITE_URL` — your domain (used for SEO, sitemap, OG)
   - `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` — optional (Formspree etc.). Without it the form opens the visitor's mail app.
4. Add a custom domain in Vercel → Settings → Domains.

## Prepared for later

- Blog / more case studies: add routes under `src/app/` and entries in `src/content/`.
- CMS: content is plain typed data, so it can be swapped for a CMS fetch without touching components.
- Analytics: add `@vercel/analytics` to `src/app/layout.tsx`.
- AI assistant / demos: new routes + an API route under `src/app/api/` with keys in env vars.
