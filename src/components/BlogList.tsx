import { useMemo, useState } from 'react';
import CategoryFilter from '@/components/CategoryFilter';

export type BlogListPost = {
  slug: string;
  url: string;
  title: string;
  description: string;
  date?: string;
  dateLabel?: string;
  category: string;
  tags: string[];
  contentType?: string;
};

function tagSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

interface Props {
  posts: BlogListPost[];
  categories: string[];
  enableSearch?: boolean;
  initialLimit?: number;
  label?: string;
  searchLabel?: string;
  searchPlaceholder?: string;
}

export default function BlogList({
  posts,
  categories,
  enableSearch = true,
  initialLimit,
  label = 'Browse Articles',
  searchLabel = 'Search titles, summaries, and keywords',
  searchPlaceholder = 'Search Markdown workflows',
}: Props) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const lowerQuery = query.trim().toLowerCase();
    return posts
      .filter((post) => (activeCategory === 'All' ? true : post.category === activeCategory))
      .filter((post) => {
        if (!lowerQuery) return true;
        return [post.title, post.description, ...post.tags].some((value) =>
          value.toLowerCase().includes(lowerQuery),
        );
      })
      .slice(0, initialLimit ?? posts.length);
  }, [activeCategory, initialLimit, posts, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <p className="eyebrow">{label}</p>
          <CategoryFilter categories={categories} active={activeCategory} onChange={setActiveCategory} />
        </div>
        {enableSearch && (
          <label className="flex min-w-[280px] flex-col gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-stone lg:min-w-[360px]">
            {searchLabel}
            <div className="flex border border-border bg-background transition focus-within:border-primary/60">
              <span className="border-r border-border px-4 py-3 font-mono text-sm text-primary">/</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={searchPlaceholder}
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm font-medium normal-case tracking-normal text-foreground outline-none placeholder:text-stone/60"
              />
            </div>
          </label>
        )}
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredPosts.map((post) => (
          <article
            key={post.slug}
            className="panel group relative flex h-full min-h-72 flex-col overflow-hidden p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-ink"
          >
            <div className="flex items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-[0.22em] text-stone">
              <span className="flex items-center gap-2">
                {post.contentType && <span className="border border-border bg-muted px-2 py-1 text-foreground">{post.contentType}</span>}
                <span>{post.category}</span>
              </span>
              {post.date && post.dateLabel ? <time dateTime={post.date}>{post.dateLabel}</time> : <span>Evergreen</span>}
            </div>
            <h3 className="mt-5 font-display text-2xl leading-tight text-foreground">
              <a href={post.url} className="after:absolute after:inset-0">
                {post.title}
              </a>
            </h3>
            <p className="mt-3 text-sm leading-7 text-stone">{post.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags.slice(0, 3).map((keyword) => (
                <a
                  key={keyword}
                  href={`/tags/${tagSlug(keyword)}`}
                  className="relative z-10 border border-border/80 bg-background/80 px-3 py-1 text-xs text-stone hover:border-primary/50 hover:text-primary"
                >
                  {keyword}
                </a>
              ))}
            </div>
            <span className="mt-auto pt-6 text-xs font-bold uppercase tracking-[0.2em] text-primary opacity-80 transition group-hover:opacity-100">
              Read entry
            </span>
          </article>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="panel px-6 py-8 text-center text-stone">
          No articles match that filter. Try a broader keyword or switch categories.
        </div>
      )}
    </div>
  );
}
