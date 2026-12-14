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
  {
    id: 'sunday',
    title: 'SUNDAY',
    hours: GYM_TIMINGS.sunday,
    days: 'Sunday Morning Only',
  },
];

export function TimingsBanner() {
  return (
    <section
      id="timings"
      aria-label="Gym Timings"
      className="w-full border-y-2 border-yellow-400 bg-[#0A0A0A] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-zinc-300 uppercase">
            RAV GYM - GORAKHPUR
          </p>
          <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-yellow-400 uppercase sm:text-5xl">
            GYM TIMINGS
          </h2>
        </div>

        {/* 3 Cards in one row on desktop, stacked centered with big readable font on mobile */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 items-stretch">
          {TIMING_CARDS.map((card) => (
            <article
              key={card.id}
              className="flex h-full flex-col items-center justify-center rounded-xl border border-yellow-400 bg-zinc-950 px-6 py-7 text-center shadow-[0_0_20px_rgba(250,204,21,0.1)]"
            >
              <div className="inline-flex items-center gap-2 text-yellow-400">
                <Clock className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h3 className="font-display text-2xl font-extrabold tracking-wider uppercase">
                  {card.title}
                </h3>
              </div>

              <p className="mt-3 font-mono text-2xl font-extrabold tracking-tight text-white tabular-nums sm:text-[26px]">
                {card.hours}
              </p>

              <p className="mt-2 text-sm font-semibold text-zinc-300">
                {card.days}
              </p>
            </article>
          ))}
        </div>

        {/* Below cards: Yellow strip with blinking green dot */}
        <div className="mt-7 flex justify-center">
          <div className="inline-flex w-full max-w-2xl items-center justify-center gap-3 rounded-lg bg-yellow-400 px-5 py-3.5 text-center text-sm font-extrabold tracking-wide text-zinc-950 shadow-md sm:text-base">
            <span
              className="relative flex h-3.5 w-3.5 shrink-0 items-center justify-center"
              aria-hidden="true"
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-600 opacity-85" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-600 ring-2 ring-zinc-950" />
            </span>
            <span>OPEN NOW - Open 7 Days A Week</span>
          </div>
        </div>
      </div>
    </section>
  );
}
