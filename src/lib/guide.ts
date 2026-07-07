import { readFile } from 'node:fs/promises';
import path from 'node:path';
import yaml from 'js-yaml';
import { getCollection, type CollectionEntry } from 'astro:content';
import { cleanSlug, entrySlug } from '@/lib/site';

export type GuideEntry = CollectionEntry<'guide'>;

export type GuideNavItem = {
  slug: string;
  title: string;
  sectionLabel: string;
  entry: GuideEntry;
};

export type GuideNavSection = {
  label: string;
  items: GuideNavItem[];
};

type GuideNavSource = {
  label: string;
  items: Array<{
    slug: string;
    title: string;
  }>;
};

async function getGuideEntries() {
  const entries = await getCollection('guide', ({ data }) => !data.draft);
  return entries.sort((a, b) => {
    const byOrder = a.data.order - b.data.order;
    if (byOrder !== 0) return byOrder;
    return a.data.title.localeCompare(b.data.title);
  });
}

async function readGuideNavSource(): Promise<GuideNavSource[]> {
  const navPath = path.join(process.cwd(), 'src', 'content', 'guide', '_nav.yaml');
  const raw = await readFile(navPath, 'utf8');
  const parsed = yaml.load(raw);

  if (!Array.isArray(parsed)) {
    throw new Error('Guide navigation file must export an array.');
  }

  return parsed as GuideNavSource[];
}

export async function getGuideNav() {
  const [entries, navSource] = await Promise.all([getGuideEntries(), readGuideNavSource()]);
  const entryMap = new Map(entries.map((entry) => [entrySlug(entry), entry]));

  return navSource.map((section) => ({
    label: section.label,
    items: section.items.map((item) => {
      const slug = cleanSlug(item.slug);
      const entry = entryMap.get(slug);
      if (!entry) {
        throw new Error(`Guide nav references missing slug: ${slug}`);
      }
      return {
        slug,
        title: item.title,
        sectionLabel: section.label,
        entry,
      } satisfies GuideNavItem;
    }),
  })) satisfies GuideNavSection[];
}

export function flattenGuideNav(nav: GuideNavSection[]) {
  return nav.flatMap((section) => section.items);
}

export async function getGuideContext(currentSlug: string) {
  const nav = await getGuideNav();
  const flat = flattenGuideNav(nav);
  const normalized = cleanSlug(currentSlug);
  const currentIndex = flat.findIndex((item) => item.slug === normalized);

  return {
    nav,
    current: flat[currentIndex],
    previous: currentIndex > 0 ? flat[currentIndex - 1] : undefined,
    next: currentIndex >= 0 ? flat[currentIndex + 1] : undefined,
  };
}

export async function getGuideBySlug(slug: string) {
  const entries = await getGuideEntries();
  const normalized = cleanSlug(slug);
  return entries.find((entry) => entrySlug(entry) === normalized);
}

export async function getAllGuides() {
  return getGuideEntries();
}
