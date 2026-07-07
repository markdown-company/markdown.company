# markdown.company Website Specifications

## Purpose

Public-facing lead-generation site for Markdown.company.

- Audience: freelancers and SMEs
- Goal: teach Markdown-first operations and convert consulting leads
- Publishing model: static-first, Markdown-authored, SEO-visible HTML

## Architecture

- Framework: Astro 5
- Interactive islands: React
- Styling: Tailwind CSS v3 + typography plugin
- Blog and guide content: Astro Content Collections
- Project carousel content: Markdown content collection
- Sitemap: `@astrojs/sitemap`
- Robots: static `public/robots.txt`
- OTel: optional browser-side initialization through `src/otel/OtelInit.tsx`

## Routes

- `/`
- `/blog`
- `/blog/[slug]`
- `/guide`
- `/guide/[...slug]`
- `/404`

## Content Conventions

### Blog

Frontmatter fields:

- `title`
- `description`
- `date`
- `category`
- `keywords`
- `coverImage` optional
- `coverAlt` optional
- `draft` optional
- `slug` optional via Astro frontmatter override

### Guide

Frontmatter fields:

- `title`
- `description` optional
- `order`
- `draft`
- `slug` optional for clean nested routes

Guide ordering is controlled by `src/content/guide/_nav.yaml`.

### Projects

Project carousel cards are stored as Markdown files under `src/content/projects/`.

## SEO

SEO is server-rendered in Astro layouts.

- `<title>`
- canonical URL
- description and keywords
- OpenGraph and Twitter cards
- JSON-LD on homepage and article pages

## Deployment Notes

- `nginx.conf` serves static HTML with `try_files $uri $uri/ $uri.html =404;`
- Mermaid rendering requires Playwright plus Chromium during build
- Final production image stays Nginx-only
