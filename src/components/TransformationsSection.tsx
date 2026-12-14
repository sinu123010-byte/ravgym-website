import {useState} from 'react';
import {TRANSFORMATIONS, TransformationCase} from '../data/gymData';

function WeightTrendChart({points}: {points: number[]}) {
  const width = 240;
  const height = 56;
  const pad = 6;
  const minVal = Math.min(...points) - 1;
  const maxVal = Math.max(...points) + 1;
  const range = maxVal - minVal || 1;

  const coords = points.map((val, idx) => {
    const x = pad + (idx / (points.length - 1)) * (width - pad * 2);
    const y = height - pad - ((val - minVal) / range) * (height - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const lastPoint = coords[coords.length - 1].split(',');

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-14 w-full"
      role="img"
      aria-label="Member weekly weight progression trend"
    >
      <polyline
        fill="none"
        stroke="#27272a"
        strokeWidth="1"
        points={`${pad},${height - pad} ${width - pad},${height - pad}`}
      />
      <polyline
        fill="none"
        stroke="#facc15"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={coords.join(' ')}
      />
      <circle cx={lastPoint[0]} cy={lastPoint[1]} r="3.5" fill="#facc15" />
    </svg>
  );
}

function TransformationCard({item}: {item: TransformationCase}) {
  const [phase, setPhase] = useState<'after' | 'before'>('after');
  const active = phase === 'after' ? item.afterStats : item.beforeStats;

  return (
    <article className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/75 p-5 transition-all duration-200 hover:border-yellow-400/80 hover:shadow-[0_0_24px_rgba(250,204,21,0.16)]">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-2xl font-extrabold text-white">
              {item.memberName}
            </h3>
            <p className="text-xs text-zinc-400">{item.ageAndTrack}</p>
          </div>
          <span className="font-mono text-xs font-bold text-yellow-400 tabular-nums">
            {item.timeframe}
          </span>
        </div>

        <p className="mt-3 font-display text-lg font-extrabold text-white">
          {item.headlineMetric}
        </p>

        <div
          role="group"
          aria-label={`Toggle Before and After measurements for ${item.memberName}`}
          className="mt-4 inline-flex rounded-md border border-zinc-800 bg-zinc-950 p-1"
        >
          <button
            type="button"
            onClick={() => setPhase('before')}
            className={`rounded px-3 py-1 text-xs font-bold transition-colors cursor-pointer ${
              phase === 'before'
                ? 'bg-zinc-800 text-white'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Before
          </button>
          <button
            type="button"
            onClick={() => setPhase('after')}
            className={`rounded px-3 py-1 text-xs font-bold transition-colors cursor-pointer ${
              phase === 'after'
                ? 'bg-yellow-400 text-zinc-950'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            After ({item.timeframe})
          </button>
        </div>

        <dl className="mt-4 grid grid-cols-3 gap-2 rounded-lg border border-zinc-800 bg-zinc-950/90 p-3 text-center">
          <div>
            <dt className="text-[11px] text-zinc-500">Weight</dt>
            <dd className="mt-0.5 font-mono text-sm font-bold text-white tabular-nums">
              {active.weight}
            </dd>
          </div>
          <div className="border-x border-zinc-800">
            <dt className="text-[11px] text-zinc-500">Waist</dt>
            <dd className="mt-0.5 font-mono text-sm font-bold text-white tabular-nums">
              {active.waist}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] text-zinc-500">Lift</dt>
            <dd className="mt-0.5 font-mono text-sm font-bold text-white tabular-nums">
              {active.strength}
            </dd>
          </div>
        </dl>

        <p className="mt-3 text-xs leading-relaxed text-zinc-300">
          {active.note}
        </p>
      </div>

      <div className="mt-4 border-t border-zinc-800 pt-3">
        <p className="text-[11px] font-medium text-zinc-500">
          Weekly Weight Curve ({item.beforeStats.weight} →{' '}
          {item.afterStats.weight})
        </p>
        <WeightTrendChart points={item.trendPoints} />
      </div>
    </article>
  );
}

export function TransformationsSection() {
  return (
    <section
      id="transformations"
      className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-yellow-400 uppercase">
              Measured Results
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Member Transformations
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Toggle Before and After check-ins to track real strength gains,
            waist inches dropped, and body weight progression at RAV GYM.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TRANSFORMATIONS.map((item) => (
            <TransformationCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
