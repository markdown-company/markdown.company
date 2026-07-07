import { getPublishedPosts } from '@/lib/blog';
import { flattenGuideNav, getGuideNav } from '@/lib/guide';
import { categoryLabel, entrySlug } from '@/lib/site';

export type TaxonomyItem = {
  slug: string;
  url: string;
  title: string;
  description: string;
  date?: Date;
  dateLabel?: string;
  category: string;
  tags: string[];
  contentType: 'Article' | 'Guide';
};

const dateFormatter = new Intl.DateTimeFormat('en', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
});

export function taxonomySlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function itemTags(data: { tags?: string[] }) {
  return data.tags ?? [];
}

export async function getAllTaxonomyItems() {
  const [posts, nav] = await Promise.all([getPublishedPosts(), getGuideNav()]);
  const guides = flattenGuideNav(nav);

  return [
    ...posts.map((post) => {
      const slug = entrySlug(post);
      return {
        slug,
        url: `/articles/${slug}`,
        title: post.data.title,
        description: post.data.description,
        date: post.data.date,
        dateLabel: dateFormatter.format(post.data.date),
        category: categoryLabel(post.data.category),
        tags: itemTags(post.data),
        contentType: 'Article' as const,
      };
    }),
    ...guides.map((item) => ({
      slug: item.slug,
      url: `/guide/${item.slug}`,
      title: item.entry.data.title,
      description: item.entry.data.description,
      date: item.entry.data.date,
      dateLabel: dateFormatter.format(item.entry.data.date),
      category: categoryLabel(item.entry.data.category ?? item.sectionLabel),
      tags: itemTags(item.entry.data),
      contentType: 'Guide' as const,
    })),
  ] satisfies TaxonomyItem[];
}

export async function getAllTags() {
  const items = await getAllTaxonomyItems();
  const tags = new Map<string, string>();
  for (const item of items) {
    for (const tag of item.tags) tags.set(taxonomySlug(tag), tag);
  }
  return Array.from(tags.entries())
    .map(([slug, label]) => ({ slug, label }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

export async function getAllCategories() {
  const items = await getAllTaxonomyItems();
  const categories = new Map<string, string>();
  for (const item of items) categories.set(taxonomySlug(item.category), item.category);
  return Array.from(categories.entries())
    .map(([slug, label]) => ({ slug, label }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

export function relatedItems(items: TaxonomyItem[], currentUrl: string, tags: string[], category?: string, limit = 3) {
  const tagSet = new Set(tags.map(taxonomySlug));
  return items
    .filter((item) => item.url !== currentUrl)
    .map((item) => {
      const sharedTags = item.tags.filter((tag) => tagSet.has(taxonomySlug(tag))).length;
      const categoryScore = category && item.category === category ? 1 : 0;
      return { item, score: sharedTags * 2 + categoryScore };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => item);
}
