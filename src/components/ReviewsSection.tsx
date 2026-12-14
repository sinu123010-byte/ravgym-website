import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Quote} from 'lucide-react';
import {TESTIMONIALS} from '../data/gymData';

export function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = TESTIMONIALS.length;

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const goTo = (index: number) => {
    setActiveIndex(((index % total) + total) % total);
  };

  const activeReview = TESTIMONIALS[activeIndex];

  return (
    <section
      id="reviews"
      className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-yellow-400 uppercase">
              Real Member Feedback
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              What Gorakhpur Members Say
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous member review"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-yellow-400 hover:text-yellow-400 transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next member review"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 text-zinc-200 hover:border-yellow-400 hover:text-yellow-400 transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Auto-sliding Featured Review Carousel (4s interval) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className="mt-10 rounded-xl border border-yellow-400/50 bg-zinc-900/80 p-6 sm:p-10 shadow-[0_0_24px_rgba(250,204,21,0.12)]"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-yellow-400/15 border border-yellow-400/50 text-yellow-400">
                  <Quote className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-bold tracking-wider text-yellow-400 uppercase">
                  {activeReview.outcomeMetric}
                </span>
              </div>

              <blockquote className="mt-5 text-base leading-relaxed text-zinc-100 sm:text-xl">
                “{activeReview.quote}”
              </blockquote>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-zinc-800 pt-4">
                <p className="font-display text-2xl font-extrabold text-white">
                  {activeReview.name}
                </p>
                <span className="text-xs text-zinc-400">{activeReview.role}</span>
                <span className="rounded border border-yellow-400/40 bg-yellow-400/10 px-2.5 py-0.5 text-xs font-bold text-yellow-300">
                  {activeReview.planUsed}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start md:self-end">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`Show review by ${item.name}`}
                  aria-current={idx === activeIndex ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-8 bg-yellow-400'
                      : 'w-2.5 bg-zinc-700 hover:bg-zinc-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((review, idx) => (
            <button
              key={review.id}
              type="button"
              onClick={() => goTo(idx)}
              className={`rounded-lg border p-4 text-left transition-all duration-200 cursor-pointer ${
                idx === activeIndex
                  ? 'border-yellow-400 bg-zinc-900 text-white'
                  : 'border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
              }`}
            >
              <p className="font-mono text-[11px] font-bold text-yellow-400">
                {review.outcomeMetric}
              </p>
              <p className="mt-1 font-display text-lg font-bold text-white">
                {review.name}
              </p>
              <p className="mt-0.5 text-xs text-zinc-400 truncate">{review.planUsed}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
