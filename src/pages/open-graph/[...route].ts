import { OGImageRoute } from 'astro-og-canvas';
import { getPublishedPosts } from '@/lib/blog';
import { flattenGuideNav, getGuideNav } from '@/lib/guide';
import { categoryLabel, entrySlug, siteConfig } from '@/lib/site';
import { getAllCategories, getAllTags } from '@/lib/taxonomy';

type OgPage = {
  title: string;
  description: string;
  category?: string;
};

const posts = await getPublishedPosts();
const guideNav = await getGuideNav();
const [tags, categories] = await Promise.all([getAllTags(), getAllCategories()]);
const guideItems = flattenGuideNav(guideNav);

const pages: Record<string, OgPage> = {
  index: {
    title: 'AI-Native Operations',
    description: 'Own your data. Run your company on plain text.',
    category: 'Markdown.company',
  },
  articles: {
    title: 'Articles',
    description: 'Sharp notes on AI-native operations, Markdown, and data sovereignty.',
    category: 'Articles',
  },
  contact: {
    title: 'Contact',
    description: 'Talk to Charles Henri Gayot about AI-native operations and plain-text systems.',
    category: 'Contact',
  },
  tags: {
    title: 'Tags',
    description: 'Browse Markdown.company guides and articles by topic.',
    category: 'Topics',
  },
  '404': {
    title: 'Page not found',
    description: 'The route is missing, or the document has moved.',
    category: '404',
  },
  ...Object.fromEntries(
    tags.map((tag) => [
      `tags/${tag.slug}`,
      {
        title: tag.label,
        description: `Markdown.company resources tagged ${tag.label}.`,
        category: 'Tag',
      },
    ]),
  ),
  ...Object.fromEntries(
    categories.map((category) => [
      `category/${category.slug}`,
      {
        title: category.label,
        description: `Markdown.company ${category.label.toLowerCase()} resources.`,
        category: 'Category',
      },
    ]),
  ),
  ...Object.fromEntries(
    posts.map((post) => [
      `articles/${entrySlug(post)}`,
      {
        title: post.data.title,
        description: post.data.description,
        category: categoryLabel(post.data.category),
      },
    ]),
  ),
  ...Object.fromEntries(
    guideItems.map((item) => [
      `guide/${item.slug}`,
      {
        title: item.entry.data.title,
        description: item.entry.data.description ?? item.title,
        category: item.sectionLabel,
      },
    ]),
  ),
};

export const { getStaticPaths, GET } = await OGImageRoute({
  pages,
  getImageOptions: (_path, page) => ({
    title: page.title,
    description: page.description,
    logo: {
      path: './public/home_page/logo.png',
      size: [72],
    },
    bgGradient: [[255, 255, 255], [245, 245, 245]],
    border: {
      color: [0, 102, 255],
      width: 12,
      side: 'inline-start',
    },
    padding: 80,
    font: {
      title: { color: [17, 17, 17], size: 70, weight: 'Bold', lineHeight: 1.05, families: ['Inter'] },
      description: { color: [90, 90, 90], size: 34, weight: 'Regular', lineHeight: 1.35, families: ['Inter'] },
    },
    fonts: [
      './node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2',
      './node_modules/@fontsource/inter/files/inter-latin-700-normal.woff2',
    ],
  }),
});
