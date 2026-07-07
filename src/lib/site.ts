const rawKeywords = import.meta.env.PUBLIC_SEO_KEYWORDS ??
  'ai-native company,ai-first company,ai-powered company,AI sovereign,AI migration,knowledge management,LLM wiki,AI knowledge base,markdown company,markdown crm,SaaS migration,data sovereignty';

export const founderName = 'Charles Henri Gayot';

export const siteConfig = {
  url: import.meta.env.PUBLIC_SITE_URL ?? 'https://markdown.company',
  title: import.meta.env.PUBLIC_SEO_TITLE ?? 'Markdown.company',
  description:
    import.meta.env.PUBLIC_SEO_DESCRIPTION ??
    'Guides for building an AI-native, AI-first company: AI migration, knowledge management, LLM wikis, Markdown CRM, and sovereign company data.',
  keywords: rawKeywords.split(',').map((item) => item.trim()).filter(Boolean),
  author: import.meta.env.PUBLIC_SEO_AUTHOR ?? 'Markdown.company',
  linkedinUrl: import.meta.env.PUBLIC_LINKEDIN_URL ?? 'https://linkedin.com/in/gayot/',
  contactEmail: import.meta.env.PUBLIC_CONTACT_EMAIL ?? 'hello@markdown.company',
  githubUrl: import.meta.env.PUBLIC_GITHUB_URL ?? 'https://github.com/markdown-company/markdown.company',
  twitterHandle: import.meta.env.PUBLIC_TWITTER_HANDLE ?? '@markdowncompany',
  locale: import.meta.env.PUBLIC_OG_LOCALE ?? 'en',
  ogImage: import.meta.env.PUBLIC_OG_DEFAULT ?? '/og-default.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
};

export function absoluteUrl(path = '/') {
  return new URL(path, siteConfig.url).toString();
}

export function openGraphImagePath(canonicalPath = '/') {
  const slug = cleanSlug(canonicalPath) || 'index';
  return `/open-graph/${slug}.png`;
}

export function cleanSlug(value: string) {
  return value.replace(/^\/+|\/+$/g, '');
}

export function entrySlug(entry: { data: { slug?: string }; id: string }) {
  return entry.data.slug ?? cleanSlug(entry.id.replace(/\.md$/, ''));
}

export function categoryLabel(value: string) {
  return value
    .split(/[-\s]+/)
    .filter(Boolean)
    .map((item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase())
    .join(' ');
}

export function formatDate(value: Date | string) {
  const date = value instanceof Date ? value : new Date(value);
  return new Intl.DateTimeFormat('en', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
