import {useState} from 'react';
import {ArrowUpRight, Check} from 'lucide-react';
import {
  MEMBERSHIP_PLANS,
  REGISTRATION_FEE_NOTE,
  TESTIMONIALS,
  TRANSFORMATIONS,
} from '../data/gymData';

interface PlansAndProofSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function PlansAndProofSection({onSelectPlan}: PlansAndProofSectionProps) {
  const [viewMode, setViewMode] = useState<'after' | 'before'>('after');
  const corePlans = MEMBERSHIP_PLANS.slice(0, 4);
  const athleticProgram = MEMBERSHIP_PLANS[4];

  return (
    <section id="plans" className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Plans Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-yellow-400">
              Membership Plans
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Choose Your Membership Plan
            </h2>
          </div>

          <div className="rounded-md border border-yellow-400/50 bg-zinc-900 px-4 py-2.5">
            <p className="font-mono text-sm font-bold text-yellow-400 tabular-nums">
              {REGISTRATION_FEE_NOTE}
            </p>
          </div>
        </div>

        {/* 4 Core Membership Plans */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {corePlans.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col justify-between rounded-lg border p-6 transition-colors duration-150 ${
                plan.highlight
                  ? 'border-yellow-400 bg-zinc-900'
                  : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold text-white leading-tight">
                    {plan.name}
                  </h3>
                  {plan.highlight && (
                    <span className="text-xs font-bold text-yellow-400 whitespace-nowrap shrink-0">
                      Most Popular
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-extrabold text-yellow-400 tabular-nums">
                    {plan.price}
                  </span>
                  <span className="text-xs font-medium text-zinc-400">
                    / {plan.duration}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  {plan.subtitle}
                </p>

                <ul className="mt-5 space-y-2 border-t border-zinc-800 pt-4">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan(`${plan.name} - ${plan.price}`)}
                className={`mt-7 inline-flex w-full items-center justify-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-bold transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400 ${
                  plan.highlight
                    ? 'bg-yellow-400 text-zinc-950 hover:bg-yellow-300'
                    : 'border border-zinc-700 bg-zinc-950 text-white hover:border-yellow-400 hover:text-yellow-400'
                }`}
              >
                {plan.ctaLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        {/* Featured Athletic Conditioning Program */}
        {athleticProgram && (
          <div className="mt-6 rounded-lg border border-zinc-800 bg-zinc-900/70 p-6 sm:p-8">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold text-yellow-400">
                  Specialized Sports Track
                </p>
                <h3 className="mt-1 font-display text-3xl font-extrabold text-white">
                  {athleticProgram.name}
                </h3>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-extrabold text-yellow-400 tabular-nums">
                    {athleticProgram.price}
                  </span>
                  <span className="text-xs font-medium text-zinc-400">
                    / {athleticProgram.subtitle}
                  </span>
                </div>
              </div>

              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-5">
                {athleticProgram.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-zinc-200"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="lg:col-span-3 lg:text-right">
                <button
                  type="button"
                  onClick={() =>
                    onSelectPlan(`${athleticProgram.name} - ${athleticProgram.price}`)
                  }
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-yellow-400/70 bg-zinc-950 px-5 py-3 text-sm font-bold text-yellow-400 hover:bg-yellow-400 hover:text-zinc-950 transition-colors duration-150 whitespace-nowrap cursor-pointer lg:w-auto"
                >
                  {athleticProgram.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Before / After Transformations */}
        <div className="mt-20 border-t border-zinc-800 pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-yellow-400">
                Before &amp; After Results
              </p>
              <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Measured Member Transformations
              </h3>
            </div>

            <div
              role="group"
              aria-label="Toggle transformation view between Before and After"
              className="inline-flex items-center rounded-md border border-zinc-800 bg-zinc-900 p-1 self-start sm:self-auto"
            >
              <button
                type="button"
                onClick={() => setViewMode('before')}
                className={`rounded px-4 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  viewMode === 'before'
                    ? 'bg-zinc-700 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Before Starting
              </button>
              <button
                type="button"
                onClick={() => setViewMode('after')}
                className={`rounded px-4 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  viewMode === 'after'
                    ? 'bg-yellow-400 text-zinc-950 font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                After Training
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TRANSFORMATIONS.map((item) => {
              const activeStats =
                viewMode === 'after' ? item.afterStats : item.beforeStats;
              const minVal = Math.min(...item.trendPoints);
              const maxVal = Math.max(...item.trendPoints);
              const range = maxVal - minVal || 1;
              const pointsAttr = item.trendPoints
                .map((val, idx) => {
                  const x = (idx / (item.trendPoints.length - 1)) * 220;
                  const y = 44 - ((val - minVal) / range) * 34;
                  return `${x.toFixed(1)},${y.toFixed(1)}`;
                })
                .join(' ');

              return (
                <div
                  key={item.id}
                  className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-display text-2xl font-bold text-white">
                        {item.memberName}
                      </h4>
                      <p className="text-xs text-zinc-400">
                        {item.ageAndTrack} · {item.timeframe}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-bold text-yellow-400 whitespace-nowrap">
                      {viewMode === 'after' ? 'AFTER' : 'BEFORE'}
                    </span>
                  </div>

                  <p className="mt-3 text-sm font-semibold text-yellow-400">
                    {item.headlineMetric}
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-3 border-y border-zinc-800 py-4">
                    <div>
                      <p className="text-xs text-zinc-400">Weight</p>
                      <p className="mt-0.5 font-mono text-base font-bold text-white tabular-nums">
                        {activeStats.weight}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-400">Waist</p>
                      <p className="mt-0.5 font-mono text-base font-bold text-white tabular-nums">
                        {activeStats.waist}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-400">Lift</p>
                      <p className="mt-0.5 font-mono text-base font-bold text-white tabular-nums">
                        {activeStats.strength}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs text-zinc-400 mb-1.5">
                      <span>Weight Curve ({item.timeframe})</span>
                      <span className="font-mono tabular-nums text-zinc-300">
                        {item.beforeStats.weight} → {item.afterStats.weight}
                      </span>
                    </div>
                    <svg
                      viewBox="0 0 220 50"
                      className="h-12 w-full overflow-visible"
                      aria-label={`Progress curve for ${item.memberName}`}
                    >
                      <polyline
                        fill="none"
                        stroke={viewMode === 'after' ? '#facc15' : '#71717a'}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={pointsAttr}
                      />
                    </svg>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {activeStats.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3 Member Testimonials */}
        <div className="mt-20 border-t border-zinc-800 pt-16">
          <p className="text-xs font-semibold tracking-wide text-yellow-400">
            Member Stories
          </p>
          <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            What Gorakhpur Members Say
          </h3>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="flex flex-col justify-between rounded-lg border border-zinc-800 bg-zinc-900/40 p-6"
              >
                <div>
                  <p className="font-mono text-xs font-bold text-yellow-400">
                    {t.outcomeMetric}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-200">
                    “{t.quote}”
                  </p>
                </div>

                <footer className="mt-6 border-t border-zinc-800 pt-4">
                  <p className="text-sm font-bold text-white">{t.name}</p>
                  <p className="mt-0.5 text-xs text-zinc-400">{t.role}</p>
                  <p className="mt-0.5 text-xs text-zinc-500">{t.planUsed}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
