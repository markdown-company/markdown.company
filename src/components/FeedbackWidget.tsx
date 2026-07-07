import { useState } from 'react';

interface FeedbackWidgetProps {
  pageUrl: string;
  contactEmail: string;
}

export default function FeedbackWidget({ pageUrl, contactEmail }: FeedbackWidgetProps) {
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [showModal, setShowModal] = useState(false);
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const activeRating = hoverRating || rating;

  const trackEvent = (ratingValue: number, reasonValue: string) => {
    if (typeof window !== 'undefined' && Array.isArray((window as any)._paq)) {
      (window as any)._paq.push([
        'trackEvent',
        'Article Rating',
        'Star Rating',
        pageUrl,
        ratingValue,
      ]);
      if (reasonValue) {
        (window as any)._paq.push([
          'trackEvent',
          'Article Rating',
          'Rating Reason',
          pageUrl,
          undefined,
          reasonValue,
        ]);
      }
    }
  };

  const handleStarClick = (value: number) => {
    setRating(value);
    if (value <= 4) {
      setShowModal(true);
    } else {
      trackEvent(value, '');
      setSubmitted(true);
    }
  };

  const handleModalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    trackEvent(rating, reason);
    setShowModal(false);
    setSubmitted(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    if (rating > 0 && !submitted) {
      trackEvent(rating, '');
    }
  };

  if (submitted) {
    return (
      <section className="panel relative mt-10 overflow-hidden border-border/80 bg-card shadow-card">
        <FeedbackGlow />
        <div className="relative flex flex-col items-center gap-7 p-5 sm:p-7">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
            <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            Thanks — noted.
          </p>
          <FeedbackActions contactEmail={contactEmail} />
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="panel relative mt-10 overflow-hidden border-border/80 bg-card shadow-card">
        <FeedbackGlow />
        <div className="relative flex flex-col items-center gap-7 p-5 sm:p-7">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 border border-border/80 bg-background/80 px-3 py-2 shadow-[0_12px_40px_hsl(var(--foreground)/0.04)]" role="radiogroup" aria-label="Rate this article">
            <span className="pr-1 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Rate</span>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => handleStarClick(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="group rounded-full p-0.5 transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-primary/40"
                aria-label={`Rate ${star} stars`}
                aria-checked={rating === star}
                role="radio"
              >
                <svg
                  className={`h-5 w-5 transition duration-200 group-hover:scale-110 ${
                    star <= activeRating
                      ? 'fill-yellow-400 text-yellow-400 drop-shadow-[0_3px_10px_rgba(250,204,21,0.35)]'
                      : 'fill-background text-muted-foreground/35 group-hover:text-yellow-400/75'
                  }`}
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path stroke="currentColor" strokeWidth="1.25" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </button>
            ))}
          </div>
          <FeedbackActions contactEmail={contactEmail} />
        </div>
      </section>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={handleCloseModal}
          />
          <div className="panel relative z-10 mx-4 w-full max-w-md overflow-hidden bg-card p-6 shadow-2xl">
            <FeedbackGlow />
            <button
              type="button"
              onClick={handleCloseModal}
              className="absolute right-4 top-4 z-10 text-muted-foreground transition hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              aria-label="Close"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="relative mb-5 flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className={`h-5 w-5 ${
                    star <= rating
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'fill-muted text-muted-foreground/30'
                  }`}
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
              <span className="ml-2 text-sm text-muted-foreground">
                {rating <= 2 ? "We can do better!" : "Thanks for the feedback!"}
              </span>
            </div>

            <form className="relative" onSubmit={handleModalSubmit}>
              <div className="mb-4">
                <label htmlFor="reason" className="mb-2 block text-sm font-semibold text-foreground">
                  What could we improve?
                </label>
                <textarea
                  id="reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Tell us what was missing or could be better..."
                  className="w-full border border-border bg-background/90 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  rows={3}
                  required
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  Skip
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-foreground px-4 py-3 text-sm font-semibold text-background transition hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
                >
                  Submit feedback
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

function FeedbackGlow() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,hsl(var(--primary)/0.13),transparent_34%),linear-gradient(135deg,hsl(var(--muted)/0.85),transparent_48%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute right-6 top-6 hidden h-16 w-16 border border-primary/20 sm:block" aria-hidden="true" />
      <div className="pointer-events-none absolute right-12 top-12 hidden h-16 w-16 border border-foreground/10 sm:block" aria-hidden="true" />
    </>
  );
}

function FeedbackActions({ contactEmail }: { contactEmail: string }) {
  return (
    <div className="grid w-full gap-3 sm:grid-cols-3">
      <a
        className="group flex items-center justify-between gap-3 border border-foreground bg-foreground px-4 py-3 text-sm font-bold text-background shadow-[0_18px_60px_hsl(var(--primary)/0.16)] transition hover:-translate-y-0.5 hover:border-primary hover:bg-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
        href={`mailto:${contactEmail}`}
      >
        <span>
          <span className="block text-[10px] uppercase tracking-[0.24em] text-background/65">Need help? Free audit</span>
          <span className="mt-1 block">Email me</span>
        </span>
        <span className="text-xl leading-none transition group-hover:translate-x-1" aria-hidden="true">→</span>
      </a>
      <a
        className="group flex items-center justify-between gap-3 border border-border bg-background px-4 py-3 text-sm font-bold text-foreground transition hover:-translate-y-0.5 hover:border-primary/40 hover:bg-muted/40 focus:outline-none focus:ring-2 focus:ring-primary/30"
        href="https://github.com/markdown-company/markdown.company/discussions"
        target="_blank"
        rel="noreferrer"
      >
        <span>
          <span className="block text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Question, mistake or improvement?</span>
          <span className="mt-1 block">GitHub Discussion</span>
        </span>
        <span className="text-xl leading-none transition group-hover:translate-x-1" aria-hidden="true">→</span>
      </a>
      <a
        className="group flex items-center justify-between gap-3 border border-border bg-background px-4 py-3 text-sm font-bold text-foreground transition hover:-translate-y-0.5 hover:border-primary/40 hover:bg-muted/40 focus:outline-none focus:ring-2 focus:ring-primary/30"
        href="https://ko-fi.com/chgayot"
        target="_blank"
        rel="noreferrer"
      >
        <span>
          <span className="block text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Helpful?</span>
          <span className="mt-1 block">Buy me a coffee</span>
        </span>
        <span className="text-xl leading-none transition group-hover:translate-x-1" aria-hidden="true">→</span>
      </a>
    </div>
  );
}
