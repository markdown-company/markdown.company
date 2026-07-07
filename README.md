# Markdown.company Website (Astro)

This directory contains the Astro-based public site for `markdown.company`.

## Stack

- Astro 7
- React islands for lightweight interactivity
- Tailwind CSS v3
- Astro Content Collections for blog and guide content
- Mermaid rendered at build time via `rehype-mermaid`
- Bun for package management and scripts

## Commands

```bash
bun install
bun run dev
bun run build
bun run check:links   # validate all links in the built site (requires lychee)
bun run preview
```

## Environment Variables

Copy `.env.example` to `.env` if you need overrides.

- `PUBLIC_SITE_URL`
- `SITE_URL`
- `PUBLIC_SEO_TITLE`
- `PUBLIC_SEO_DESCRIPTION`
- `PUBLIC_SEO_KEYWORDS`
- `PUBLIC_SEO_AUTHOR`
- `PUBLIC_OTEL_EXPORTER_OTLP_TRACES_ENDPOINT`
- `PUBLIC_LINKEDIN_URL`
- `PUBLIC_CONTACT_EMAIL`

## Content Model

- `src/content/blog/*.md`: blog posts
- `src/content/guide/**/*.md`: guide pages
- `src/content/guide/_nav.yaml`: guide sidebar order

CTA/contact links are layout-driven. Authors should not repeat the consulting CTA manually inside every Markdown file.

## Images

Images are optimized automatically by Astro. Two rules:

- **Co-locate** the image next to the `.md` file that uses it. Do not put content images in `public/` — that bypasses optimization.
- **Use Markdown syntax** in guide and blog bodies: `![Alt text](./image.png)`. Astro generates WebP output, hashed filenames, and responsive `srcset`/`sizes` (layout is `constrained` by default, set in `astro.config.mjs`).

Blog cover images go in frontmatter, pointing at a co-located file:

```yaml
---
coverImage: ./cover.png
coverAlt: Description of the cover
---
```

The schema uses Astro's `image()` helper, so a missing file fails the build. The cover is rendered by `<Image />` in `BlogPostLayout.astro` with width/height to avoid CLS, and its URL is wired into Open Graph, Twitter card, and JSON-LD tags.

Keep `public/` reserved for truly static assets that must not be transformed: favicons, `robots.txt`, `placeholder.svg`.

## Deployment (example)

A minimal `Dockerfile` and `docker-compose.yml` are included for self-hosting:

```bash
bun run build
docker compose up -d
# → site at http://localhost:8080
```

The Dockerfile installs Chromium for Mermaid diagram rendering during build.

## License

- **Content** (blog posts, guides, articles): CC BY-NC 4.0 — see [`LICENSE`](./LICENSE)
- **Code** (config, components, scripts): MIT — see [`LICENSE-CODE.md`](./LICENSE-CODE.md)

In plain terms: you may reuse and adapt the content, but you must credit the original source (`markdown.company`) and may not use it commercially. Code may be used freely under MIT terms.
