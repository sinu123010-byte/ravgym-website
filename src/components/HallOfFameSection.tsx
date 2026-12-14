import {useEffect, useRef, useState} from 'react';
import {Award, Dumbbell, ShieldCheck} from 'lucide-react';
import {useInView} from 'motion/react';
import {GYM_CONTACT, REAL_STATS} from '../data/gymData';

function AnimatedCounter({
  target,
  suffix,
  active,
}: {
  target: number;
  suffix: string;
  active: boolean;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const durationMs = 1100;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [active, target]);

  return (
    <span className="font-mono text-4xl font-extrabold text-white tabular-nums sm:text-5xl">
      {value}
      <span className="text-yellow-400">{suffix}</span>
    </span>
  );
}

const JOURNEY_STEPS = [
  {
    icon: ShieldCheck,
    title: 'Started in Vikas Nagar',
    detail: `Founded by ${GYM_CONTACT.ownerName} to give Gorakhpur lifters a disciplined, clean gym near Khaitan Hospital.`,
  },
  {
    icon: Dumbbell,
    title: 'Real Floor Coaching',
    detail:
      'Every member trains with practical form checks from our 2 dedicated coaches—no guesswork, no overcrowded gimmicks.',
  },
  {
    icon: Award,
    title: 'Measurable Progress',
    detail:
      'Consistent strength records, fat-loss transformations, and structured morning, evening, and Sunday sessions.',
  },
];

export function HallOfFameSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(sectionRef, {once: true, amount: 0.2});

  return (
    <section
      id="hall-of-fame"
      ref={sectionRef}
      className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-yellow-400 uppercase">
              Built On Real Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Hall of Fame &amp; RAV GYM Journey
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Real numbers from our Vikas Nagar training floor—built through
            discipline, consistent coaching, and daily effort.
          </p>
        </div>

        {/* Real Stats Animated Counters */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {REAL_STATS.map((stat) => (
            <div
              key={stat.id}
              className="rounded-xl border border-yellow-400/50 bg-zinc-900/80 p-6 text-center shadow-[0_0_24px_rgba(250,204,21,0.1)]"
            >
              <AnimatedCounter
                target={stat.target}
                suffix={stat.suffix}
                active={inView}
              />
              <p className="mt-2 font-display text-xl font-extrabold text-white uppercase">
                {stat.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>

        {/* RAV GYM Journey Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {JOURNEY_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-yellow-400/45 bg-yellow-400/15 text-yellow-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {step.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
