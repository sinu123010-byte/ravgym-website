import {Clock} from 'lucide-react';
import {GYM_TIMINGS} from '../data/gymData';

const TIMING_CARDS = [
  {
    id: 'morning',
    title: 'MORNING',
    hours: GYM_TIMINGS.morning,
    days: 'Monday to Saturday',
  },
  {
    id: 'evening',
    title: 'EVENING',
    hours: GYM_TIMINGS.evening,
    days: 'Monday to Saturday',
  },
];

export function TimingsBanner() {
  return (
    <section
      id="timings"
      aria-label="Gym Timings"
      className="w-full border-y border-[#FFC46B]/50 bg-[#000000] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-extrabold tracking-[0.2em] text-white uppercase">
            RAV GYM - GORAKHPUR
          </p>
          <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#FFC46B] uppercase sm:text-5xl">
            GYM TIMINGS
          </h2>
        </div>

        {/* 2 Centered Cards evenly on desktop, stacked on mobile */}
        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2 items-stretch">
          {TIMING_CARDS.map((card) => (
            <article
              key={card.id}
              className="flex h-full flex-col items-center justify-center rounded-2xl border border-[#FFC46B]/60 bg-[#111111] p-6 text-center shadow-[0_0_20px_rgba(255,196,107,0.08)]"
            >
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FFC46B]/70 bg-[#FFC46B]/15 text-[#FFC46B]"
                aria-hidden="true"
              >
                <Clock className="h-5 w-5" />
              </span>

              <h3 className="mt-3 font-display text-2xl font-extrabold tracking-wider text-[#FFC46B] uppercase">
                {card.title}
              </h3>

              <p className="mt-2 font-mono text-2xl font-extrabold tracking-tight text-white tabular-nums sm:text-[26px]">
                {card.hours}
              </p>

              <p className="mt-1.5 text-sm font-semibold text-zinc-200">
                {card.days}
              </p>
            </article>
          ))}
        </div>

        {/* Bottom: OPEN NOW - Open 6 Days A Week - Sunday Closed - Gold Gradient Banner */}
        <div className="mt-7 flex flex-col items-center justify-center">
          <a
            href="#plans"
            className="hover-iron-shake inline-flex w-full max-w-2xl items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#FFC46B] to-[#F59E0B] px-6 py-3.5 text-center text-sm font-extrabold tracking-wide text-black shadow-[0_0_24px_rgba(255,196,107,0.25)] transition-all duration-150 hover:brightness-105 sm:text-base"
          >
            <span
              className="relative flex h-3.5 w-3.5 shrink-0 items-center justify-center"
              aria-hidden="true"
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-600 opacity-85" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-600 ring-2 ring-black" />
            </span>
            <span>OPEN NOW - Open 6 Days A Week - Sunday Closed</span>
          </a>

          <p className="mt-3 text-center text-xs font-semibold tracking-wide text-zinc-300 sm:text-sm">
            Sunday: Gym Closed
          </p>
        </div>
      </div>
    </section>
  );
}
