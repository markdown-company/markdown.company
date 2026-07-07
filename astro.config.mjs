import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import rehypeMermaid from 'rehype-mermaid';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL ?? 'https://markdown.company',
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  image: {
    layout: 'constrained',
    responsiveStyles: true,
  },
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) => !page.endsWith('/guide/') && !page.includes('/open-graph/'),
      serialize: (item) => ({
        ...item,
        lastmod: new Date(),
      }),
    }),
  ],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkGfm, remarkMath],
      rehypePlugins: [
        rehypeRaw,
        [
          rehypeMermaid,
          {
            launchOptions: {
              executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium-browser',
              args: ['--no-sandbox', '--disable-setuid-sandbox'],
            },
            errorFallback: (element) => element,
          },
        ],
        [rehypeKatex, { strict: false, output: 'htmlAndMathml' }],
      ],
    }),
    syntaxHighlight: {
      type: 'shiki',
      excludeLangs: ['mermaid'],
    },
    shikiConfig: {
      theme: 'one-light',
      wrap: true,
    },
  },
  vite: {
    server: {
      host: true,
    },
  },
});
