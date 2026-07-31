import yaml from 'js-yaml';
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const SITE = (process.env.PUBLIC_SITE_URL ?? 'https://markdown.company').replace(/\/$/, '');
const GUIDE_DIR = join(ROOT, 'src/content/guide');
const BLOG_DIR = join(ROOT, 'src/content/blog');
const NAV_PATH = join(GUIDE_DIR, '_nav.yaml');
const OUT = join(ROOT, 'public/llms.txt');

function readFrontmatter(file) {
  const raw = readFileSync(file, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return {};
  return yaml.load(m[1]) ?? {};
}

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith('.md') && !entry.name.startsWith('_')) out.push(full);
  }
  return out;
}

function buildGuideMap() {
  const map = new Map();
  for (const file of walk(GUIDE_DIR)) {
    const fm = readFrontmatter(file);
    if (fm.slug) map.set(fm.slug, fm);
  }
  return map;
}

function publishedArticles() {
  return walk(BLOG_DIR)
    .map((file) => readFrontmatter(file))
    .filter((fm) => fm.slug && fm.draft !== true && fm.noindex !== true)
    .sort((a, b) => String(b.date ?? '').localeCompare(String(a.date ?? '')));
}

function render() {
  const nav = existsSync(NAV_PATH) ? yaml.load(readFileSync(NAV_PATH, 'utf8')) : [];
  const guideMap = buildGuideMap();
  const articles = publishedArticles();

  const lines = [];
  lines.push('# Markdown.company');
  lines.push('');
  lines.push(
    '> Markdown.company helps lean teams and freelancers own their data and run AI-native operations on plain text. We publish guides, templates, and consulting for migrating off SaaS silos into Markdown-based, AI-readable systems. Markdown is the native language of intelligence: when your operations live in plain text, AI can read, reason with, and automate your company without custom integrations or vendor permission.'
  );
  lines.push('');
  lines.push('## Start here');
  lines.push('');
  lines.push(`- ${SITE}/ - Homepage. The AI-native shift in one page.`);
  lines.push(`- ${SITE}/contact - Contact founder Charles for custom AI-system consulting (LinkedIn or email, no calendar links).`);
  lines.push('');

  for (const section of nav) {
    lines.push(`## ${section.label}`);
    lines.push('');
    for (const item of section.items ?? []) {
      const fm = guideMap.get(item.slug) ?? {};
      const desc = fm.description ?? item.title ?? '';
      lines.push(`- ${SITE}/guide/${item.slug} - ${desc}`);
    }
    lines.push('');
  }

  if (articles.length) {
    lines.push('## Articles');
    lines.push('');
    for (const a of articles) {
      lines.push(`- ${SITE}/articles/${a.slug} - ${a.description ?? a.title ?? ''}`);
    }
    lines.push('');
  }

  lines.push('## Optional');
  lines.push('');
  lines.push(
    '- https://github.com/markdown-company/ai-native-migration-templates - The Migration Toolkit: open-source scripts and templates for AI-native transitions (CRM kit, Pandoc/LaTeX, Marp, frontmatter schemas, conversion scripts).'
  );
  lines.push(`- ${SITE}/rss.xml - RSS feed of new guides and articles.`);
  lines.push(`- ${SITE}/guide/ - Full guide index.`);
  lines.push(`- ${SITE}/articles/ - Full article index.`);
  lines.push('');

  writeFileSync(OUT, lines.join('\n'));
  console.log(`llms.txt generated → ${OUT} (${nav.length} guide sections, ${articles.length} articles)`);
}

render();
