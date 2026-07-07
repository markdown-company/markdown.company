import { useState } from 'react';
import { createPortal } from 'react-dom';
import type { GuideNavSection } from '@/lib/guide';

interface Props {
  nav: GuideNavSection[];
  currentSlug: string;
}

export default function GuideSidebarMobile({ nav, currentSlug }: Props) {
  const [open, setOpen] = useState(false);
  const currentSection = nav.find((section) => section.items.some((item) => item.slug === currentSlug));

  return (
    <>
      <div className="sticky top-16 z-30 -mx-4 mb-6 border-b border-border bg-background/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:hidden">
        <button
          type="button"
          className="group flex w-full items-center justify-between gap-3 text-xs font-bold uppercase tracking-widest text-foreground"
          aria-controls="guide-mobile-nav"
          aria-expanded={open}
          aria-label="Open guide navigation"
          onClick={() => setOpen(true)}
        >
          <span className="flex items-center gap-3">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span>Guide{currentSection ? <span className="text-stone"> / {currentSection.label}</span> : null}</span>
          </span>
          <span className="text-stone transition group-hover:text-primary">→</span>
        </button>
      </div>
      {open &&
        createPortal(
          <div className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm" onClick={() => setOpen(false)}>
            <div
              id="guide-mobile-nav"
              className="absolute right-0 top-0 h-full w-[min(88vw,24rem)] overflow-y-auto border-l border-border bg-background p-6 shadow-ink"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-6 flex items-center justify-between">
                <button type="button" className="button-secondary px-4 py-2" onClick={() => setOpen(false)}>
                  Close
                </button>
              </div>
              <div className="space-y-6">
                {nav.map((section) => (
                  <section key={section.label}>
                    <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">{section.label}</h2>
                    <ul className="mt-3 space-y-1">
                      {section.items.map((item) => {
                        const isActive = currentSlug === item.slug;
                        return (
                          <li key={item.slug}>
                            <a
                              href={`/guide/${item.slug}`}
                              className={
                                isActive
                                  ? 'block bg-foreground px-4 py-3 text-sm text-background'
                                  : 'block px-4 py-3 text-sm text-stone transition hover:bg-primary hover:text-background'
                              }
                            >
                              {item.title}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
