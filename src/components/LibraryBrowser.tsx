import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type LibraryItem = {
  slug: string;
  url: string;
  title: string;
  description: string;
  date?: string;
  dateLabel?: string;
  category: string;
  tags: string[];
  contentType: 'Guide' | 'Article';
  featured?: boolean;
};

type Mode = 'showcase' | 'archive';
type TypeFilter = 'All' | 'Guide' | 'Article';

interface Props {
  items: LibraryItem[];
  categories: string[];
  perPage?: number;
}

const ARROW_RIGHT = (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);
const ARROW_LEFT = (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

export default function LibraryBrowser({ items, categories, perPage = 9 }: Props) {
  const [mode, setMode] = useState<Mode>('showcase');
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [activeType, setActiveType] = useState<TypeFilter>('All');
  const [activeCategory, setActiveCategory] = useState('All');

  const didMount = useRef(false);

  // Read initial state from URL hash
  useEffect(() => {
    if (!window.location.hash) return;
    const params = new URLSearchParams(window.location.hash.slice(1));
    if (![...params.keys()].length) return;
    setMode('archive');
    if (params.get('page')) setPage(Number(params.get('page')) || 1);
    if (params.get('q')) setQuery(params.get('q') || '');
    if (params.get('type')) setActiveType((params.get('type') as TypeFilter) || 'All');
    if (params.get('cat')) setActiveCategory(params.get('cat') || 'All');
  }, []);

  // Sync URL hash when in archive mode
  useEffect(() => {
    if (!didMount.current) {
      didMount.current = true;
      return;
    }
    if (mode !== 'archive') {
      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      return;
    }
    const params = new URLSearchParams();
    if (page > 1) params.set('page', String(page));
    if (query) params.set('q', query);
    if (activeType !== 'All') params.set('type', activeType);
    if (activeCategory !== 'All') params.set('cat', activeCategory);
    const newHash = params.toString();
    const currentHash = window.location.hash.slice(1);
    if (newHash !== currentHash) {
      if (newHash) {
        window.location.hash = newHash;
      } else {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }
  }, [mode, page, query, activeType, activeCategory]);

  const counts = useMemo(() => {
    const playbooks = items.filter((i) => i.contentType === 'Guide').length;
    const articles = items.filter((i) => i.contentType === 'Article').length;
    const useCases = items.filter((i) => i.category.toLowerCase() === 'use case').length;
    return { playbooks, articles, useCases, all: items.length };
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((i) => activeType === 'All' || i.contentType === activeType)
      .filter((i) => activeCategory === 'All' || i.category === activeCategory)
      .filter((i) => !q || [i.title, i.description, ...i.tags].some((v) => v.toLowerCase().includes(q)));
  }, [items, activeType, activeCategory, query]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / perPage));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const pageItems = filteredItems.slice((currentPage - 1) * perPage, currentPage * perPage);
  const start = filteredItems.length === 0 ? 0 : (currentPage - 1) * perPage + 1;
  const end = Math.min(currentPage * perPage, filteredItems.length);

  function enterArchive() {
    setMode('archive');
  }
  function resetPage() {
    setPage(1);
  }
  function handleQueryChange(v: string) {
    setQuery(v);
    enterArchive();
    resetPage();
  }
  function handleTypeChange(t: TypeFilter) {
    setActiveType(t);
    resetPage();
    if (t === 'All') {
      // Clicking the type "All" button reverts to the showcase view
      setMode('showcase');
      setQuery('');
      setActiveCategory('All');
    } else {
      setMode('archive');
    }
  }
  function handleCategoryChange(c: string) {
    setActiveCategory(c);
    enterArchive();
    resetPage();
  }
  function browseAll() {
    setQuery('');
    setActiveType('All');
    setActiveCategory('All');
    resetPage();
    setMode('archive');
  }
  function backToFeatured() {
    setMode('showcase');
    setQuery('');
    setActiveType('All');
    setActiveCategory('All');
    resetPage();
  }

  return (
    <div className="space-y-8">
      <ControlBar
        query={query}
        onQueryChange={handleQueryChange}
        activeType={activeType}
        onTypeChange={handleTypeChange}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        categories={categories}
        counts={counts}
      />

      {mode === 'showcase' ? (
        <Showcase
          items={items}
          totalCount={counts.all}
          onBrowseAll={browseAll}
        />
      ) : (
        <Archive
          items={pageItems}
          currentPage={currentPage}
          totalPages={totalPages}
          totalCount={filteredItems.length}
          start={start}
          end={end}
          onPageChange={setPage}
          onBackToFeatured={backToFeatured}
        />
      )}
    </div>
  );
}

function ControlBar({
  query,
  onQueryChange,
  activeType,
  onTypeChange,
  activeCategory,
  onCategoryChange,
  categories,
  counts,
}: {
  query: string;
  onQueryChange: (v: string) => void;
  activeType: TypeFilter;
  onTypeChange: (t: TypeFilter) => void;
  activeCategory: string;
  onCategoryChange: (c: string) => void;
  categories: string[];
  counts: { playbooks: number; articles: number; useCases: number; all: number };
}) {
  const typeOptions: Array<{ key: TypeFilter; label: string; count: number }> = [
    { key: 'All', label: 'All', count: counts.all },
    { key: 'Guide', label: 'Guide', count: counts.playbooks },
    { key: 'Article', label: 'Article', count: counts.articles },
  ];

  return (
    <div className="space-y-5">
      <label className="flex flex-col gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-stone">
        <span>Search the archive</span>
        <div className="flex border border-border bg-background transition focus-within:border-primary/60">
          <span className="border-r border-border px-4 py-3 font-mono text-sm text-primary">/</span>
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search guides, use cases, articles"
            className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm font-medium normal-case tracking-normal text-foreground outline-none placeholder:text-stone/60"
          />
        </div>
      </label>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {typeOptions.map((opt) => {
            const isActive = activeType === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => onTypeChange(opt.key)}
                className={cn(
                  'border px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] transition',
                  isActive
                    ? 'border-primary bg-primary text-primary-foreground shadow-ink'
                    : 'border-border bg-background text-stone hover:border-primary/35 hover:text-foreground',
                )}
              >
                {opt.label} <span className="ml-1 opacity-70">{opt.count}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-2">
          {['All', ...categories].map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={cn(
                  'border px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] transition',
                  isActive
                    ? 'border-primary bg-primary text-primary-foreground shadow-ink'
                    : 'border-border bg-background text-stone hover:border-primary/35 hover:text-foreground',
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Showcase({
  items,
  totalCount,
  onBrowseAll,
}: {
  items: LibraryItem[];
  totalCount: number;
  onBrowseAll: () => void;
}) {
  const caseStudies = useMemo(
    () => items.filter((i) => i.featured && i.category.toLowerCase() === 'case study'),
    [items],
  );
  const articles = useMemo(() => items.filter((i) => i.contentType === 'Article'), [items]);
  const useCases = useMemo(
    () => items.filter((i) => i.featured && i.category.toLowerCase() !== 'case study'),
    [items],
  );

  return (
    <div className="space-y-10">
      {caseStudies.length > 0 && (
        <ShowcaseSection label="The two flagship builds">
          <div className="grid gap-5 lg:grid-cols-2">
            {caseStudies.map((post, index) => (
              <a
                key={post.slug}
                href={post.url}
                className="panel group relative flex min-h-[24rem] overflow-hidden bg-foreground p-6 text-background hover:-translate-y-1 hover:border-primary/50 sm:p-8"
              >
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,hsl(var(--primary)/0.24),transparent_45%)]" />
                <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-background/10" />
                <div className="pointer-events-none absolute bottom-6 right-6 hidden font-mono text-[9rem] font-bold leading-none text-background/[0.04] sm:block">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className="relative flex h-full max-w-3xl flex-col">
                  <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-background/65">
                    <span className="border-l-2 border-primary bg-background/10 px-3 py-1 text-background">Case Study</span>
                    <span>{post.tags[0]}</span>
                  </div>
                  <h3 className="mt-6 font-display text-3xl leading-tight tracking-tight sm:text-4xl">
                    {post.title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-background/75 sm:text-base sm:leading-8">
                    {post.description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-8 text-xs font-bold uppercase tracking-[0.22em] text-background transition group-hover:text-primary">
                    Read the build
                    {ARROW_RIGHT}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </ShowcaseSection>
      )}

      {articles.length > 0 && (
        <ShowcaseSection label="From the blog">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {articles.map((post) => (
              <a
                key={post.slug}
                href={post.url}
                className="panel group relative flex h-full min-h-72 flex-col overflow-hidden p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-ink"
              >
                <div className="flex items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-[0.22em] text-stone">
                  <span className="flex items-center gap-2">
                    <span className="border border-primary bg-primary px-2 py-1 text-primary-foreground">
                      {post.contentType}
                    </span>
                    <span>{post.category}</span>
                  </span>
                  {post.date && post.dateLabel ? (
                    <time dateTime={post.date}>{post.dateLabel}</time>
                  ) : (
                    <span>Evergreen</span>
                  )}
                </div>
                <h3 className="mt-5 font-display text-2xl leading-tight text-foreground">
                  <span className="after:absolute after:inset-0">{post.title}</span>
                </h3>
                <p className="mt-3 text-sm leading-7 text-stone">{post.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="border border-border/80 bg-background/80 px-3 py-1 text-xs text-stone">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="mt-auto pt-6 text-xs font-bold uppercase tracking-[0.2em] text-primary opacity-80 transition group-hover:opacity-100">
                  Read entry
                </span>
              </a>
            ))}
          </div>
        </ShowcaseSection>
      )}

      {useCases.length > 0 && (
        <ShowcaseSection label="Featured use cases">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {useCases.map((post, index) => (
              <a
                key={post.slug}
                href={post.url}
                className="panel group flex min-h-40 flex-col p-5 hover:-translate-y-1 hover:border-primary/40 hover:shadow-ink"
              >
                <div className="flex items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-stone">
                  <span>
                    {String(index + 1).padStart(2, '0')} / {post.category}
                  </span>
                  <span className="text-primary/60 transition group-hover:text-primary">Open</span>
                </div>
                <h3 className="mt-4 font-display text-2xl leading-tight text-foreground">{post.title}</h3>
                <p className="mt-3 line-clamp-2 text-sm leading-7 text-stone">{post.description}</p>
                <span className="mt-auto pt-5 text-xs font-bold uppercase tracking-[0.2em] text-primary">Read workflow</span>
              </a>
            ))}
          </div>
        </ShowcaseSection>
      )}

      <div className="flex justify-center">
        <button
          type="button"
          onClick={onBrowseAll}
          className="button-secondary inline-flex items-center gap-2"
        >
          Browse all {totalCount} entries
          {ARROW_RIGHT}
        </button>
      </div>
    </div>
  );
}

function ShowcaseSection({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-5">
      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-stone">{label}</p>
      {children}
    </div>
  );
}

function Archive({
  items,
  currentPage,
  totalPages,
  totalCount,
  start,
  end,
  onPageChange,
  onBackToFeatured,
}: {
  items: LibraryItem[];
  currentPage: number;
  totalPages: number;
  totalCount: number;
  start: number;
  end: number;
  onPageChange: (p: number) => void;
  onBackToFeatured: () => void;
}) {
  return (
    <div className="space-y-8">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {items.map((post) => (
          <article
            key={post.slug}
            className="panel group relative flex h-full min-h-72 flex-col overflow-hidden p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-ink"
          >
            <div className="flex items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-[0.22em] text-stone">
              <span className="flex items-center gap-2">
                <span
                  className={cn(
                    'px-2 py-1',
                    post.contentType === 'Article'
                      ? 'border border-primary bg-primary text-primary-foreground'
                      : 'border border-border bg-muted text-foreground',
                  )}
                >
                  {post.contentType}
                </span>
                <span>{post.category}</span>
              </span>
              {post.date && post.dateLabel ? (
                <time dateTime={post.date}>{post.dateLabel}</time>
              ) : (
                <span>Evergreen</span>
              )}
            </div>
            <h3 className="mt-5 font-display text-2xl leading-tight text-foreground">
              <a href={post.url} className="after:absolute after:inset-0">
                {post.title}
              </a>
            </h3>
            <p className="mt-3 text-sm leading-7 text-stone">{post.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="border border-border/80 bg-background/80 px-3 py-1 text-xs text-stone">
                  {tag}
                </span>
              ))}
            </div>
            <span className="mt-auto pt-6 text-xs font-bold uppercase tracking-[0.2em] text-primary opacity-80 transition group-hover:opacity-100">
              Read entry
            </span>
          </article>
        ))}
      </div>

      {items.length === 0 && (
        <div className="panel px-6 py-8 text-center text-stone">
          No entries match that filter. Try a broader keyword or switch categories.
        </div>
      )}

      <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-stone">
          {totalCount > 0 ? `Showing ${start}–${end} of ${totalCount}` : 'No entries'}
        </p>
        {totalPages > 1 && (
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={onPageChange} />
        )}
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={onBackToFeatured}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-stone transition hover:text-primary"
        >
          {ARROW_LEFT}
          Back to featured
        </button>
      </div>
    </div>
  );
}

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (p: number) => void;
}) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <nav className="flex items-center gap-1" aria-label="Pagination">
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className="border border-border bg-background p-2 text-stone transition hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border disabled:hover:text-stone"
        aria-label="Previous page"
      >
        {ARROW_LEFT}
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onPageChange(p)}
          className={cn(
            'border px-3 py-2 text-xs font-bold transition',
            p === currentPage
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-border bg-background text-stone hover:border-primary/40 hover:text-primary',
          )}
          aria-current={p === currentPage ? 'page' : undefined}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className="border border-border bg-background p-2 text-stone transition hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border disabled:hover:text-stone"
        aria-label="Next page"
      >
        {ARROW_RIGHT}
      </button>
    </nav>
  );
}
