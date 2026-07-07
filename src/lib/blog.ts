import { getCollection, type CollectionEntry } from 'astro:content';
import { categoryLabel, cleanSlug, entrySlug } from '@/lib/site';

export type BlogEntry = CollectionEntry<'blog'>;

export type BlogListItem = {
  slug: string;
  url: string;
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  category: string;
  tags: string[];
};

function sortByDateDesc(a: BlogEntry, b: BlogEntry) {
  return b.data.date.getTime() - a.data.date.getTime();
}

export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort(sortByDateDesc);
}

export async function getBlogCategories() {
  const posts = await getPublishedPosts();
  return Array.from(new Set(posts.map((post) => categoryLabel(post.data.category)))).sort();
}

export function serializeBlogPost(post: BlogEntry): BlogListItem {
  const slug = entrySlug(post);
  return {
    slug,
    url: `/articles/${slug}`,
    title: post.data.title,
    description: post.data.description,
    date: post.data.date.toISOString(),
    dateLabel: new Intl.DateTimeFormat('en', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(post.data.date),
    category: categoryLabel(post.data.category),
    tags: post.data.tags,
  };
}

export async function getSerializedBlogPosts() {
  const posts = await getPublishedPosts();
  return posts.map(serializeBlogPost);
}

export async function getPostBySlug(slug: string) {
  const normalized = cleanSlug(slug);
  const posts = await getPublishedPosts();
  return posts.find((post) => entrySlug(post) === normalized);
}
