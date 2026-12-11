import {useState} from 'react';
import {Clock, ShieldCheck} from 'lucide-react';
import {CERTIFIED_TRAINER, GYM_CONTACT, TIMINGS_SCHEDULE} from '../data/gymData';
import {GymImage} from './GymImage';

type ShiftTab = keyof typeof TIMINGS_SCHEDULE;

export function TrainersAndTimingsSection() {
  const [activeShift, setActiveShift] = useState<ShiftTab>('morning');
  const currentSchedule = TIMINGS_SCHEDULE[activeShift];

  return (
    <section
      id="trainers"
      className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-yellow-400">
              Trainer &amp; Timings
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Certified Trainer &amp; Gym Hours
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Morning and evening training sessions supervised by a Certified
            Trainer focused on proper form, safety, and steady progress.
          </p>
        </div>

        {/* Single Certified Trainer Spotlight + Timings Split */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Certified Trainer Card (No female trainer) */}
          <article className="lg:col-span-5 grid grid-cols-1 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/60 sm:grid-cols-12 lg:grid-cols-1">
            <div className="sm:col-span-5 lg:col-span-1 h-72 sm:h-full lg:h-72 bg-zinc-900">
              <GymImage
                src={CERTIFIED_TRAINER.imageSrc}
                alt={CERTIFIED_TRAINER.imageAlt}
                className="h-full w-full object-cover object-top"
                fallbackLabel={CERTIFIED_TRAINER.title}
              />
            </div>

            <div className="sm:col-span-7 lg:col-span-1 flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-yellow-400">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{GYM_CONTACT.gymType}</span>
                </div>
                <h3 className="mt-1.5 font-display text-3xl font-bold text-white">
                  {CERTIFIED_TRAINER.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-zinc-400">
                  {CERTIFIED_TRAINER.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  {CERTIFIED_TRAINER.description}
                </p>
              </div>

              <div className="mt-5 border-t border-zinc-800 pt-4 text-xs">
                <span className="text-zinc-400">Coaching Hours: </span>
                <span className="font-mono font-medium text-yellow-400 tabular-nums">
                  {CERTIFIED_TRAINER.shift}
                </span>
              </div>
            </div>
          </article>

          {/* Right: Gym Timings Overview + Interactive Batch Schedule */}
          <div className="lg:col-span-7 rounded-lg border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-yellow-400">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide">
                  Gym Timings
                </span>
              </div>
              <h3 className="mt-2 font-display text-3xl font-bold text-white">
                Morning &amp; Evening Batches
              </h3>

              <dl className="mt-5 divide-y divide-zinc-800 border-y border-zinc-800">
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-sm font-medium text-zinc-300">Morning</dt>
                  <dd className="font-mono text-sm font-bold text-yellow-400 tabular-nums">
                    6:00 AM – 10:00 AM
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3.5">
                  <dt className="text-sm font-medium text-zinc-300">Evening</dt>
                  <dd className="font-mono text-sm font-bold text-yellow-400 tabular-nums">
                    4:00 PM – 9:00 PM
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6">
              <div
                role="tablist"
                aria-label="Gym shift schedule"
                className="flex flex-wrap gap-2 border-b border-zinc-800 pb-4"
              >
                {(
                  [
                    {id: 'morning', label: 'Morning (6:00 AM – 10:00 AM)'},
                    {id: 'evening', label: 'Evening (4:00 PM – 9:00 PM)'},
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeShift === tab.id}
                    onClick={() => setActiveShift(tab.id)}
                    className={`rounded-md px-4 py-2 text-xs font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      activeShift === tab.id
                        ? 'bg-yellow-400 text-zinc-950'
                        : 'border border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="mt-4">
                <p className="text-sm text-zinc-300">{currentSchedule.summary}</p>
                <div className="mt-4 divide-y divide-zinc-800 rounded-md border border-zinc-800 bg-zinc-950/70">
                  {currentSchedule.slots.map((slot) => (
                    <div
                      key={slot.time}
                      className="flex flex-col justify-between gap-2 px-4 py-3.5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="font-mono text-xs font-bold text-yellow-400 tabular-nums">
                          {slot.time}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-white">
                          {slot.focus}
                        </p>
                      </div>
                      <span className="text-xs text-zinc-400 whitespace-nowrap">
                        Certified Trainer
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
