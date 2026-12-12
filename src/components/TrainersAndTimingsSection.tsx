import {useState} from 'react';
import {Clock, MessageCircle, User} from 'lucide-react';
import {
  GYM_CONTACT,
  TIMINGS_SCHEDULE,
  TRAINER_CARDS,
} from '../data/gymData';
import {GymImage} from './GymImage';

type ShiftTab = keyof typeof TIMINGS_SCHEDULE;

export function TrainersAndTimingsSection() {
  const [activeShift, setActiveShift] = useState<ShiftTab>('morning');
  const currentSchedule = TIMINGS_SCHEDULE[activeShift];

  const trainerWhatsappHref = `https://wa.me/${GYM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello RAV GYM! I would like to talk to the Head Coach about training and membership plans.'
  )}`;

  return (
    <section
      id="trainers"
      className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-yellow-400">
              Coaching &amp; Supervision
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Meet Our Trainers
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Guided morning and evening sessions focused on proper lifting form,
            safety, and consistent transformation results.
          </p>
        </div>

        {/* 2 Trainer Cards Side-by-Side on Desktop, Stacked on Mobile */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {TRAINER_CARDS.map((trainer, index) => (
            <article
              key={trainer.id}
              className="flex flex-col justify-between overflow-hidden rounded-lg border border-yellow-400/70 bg-zinc-900/90"
            >
              <div>
                {trainer.photoSrc ? (
                  <div className="aspect-[4/5] w-full overflow-hidden bg-zinc-900">
                    <GymImage
                      src={trainer.photoSrc}
                      alt={trainer.photoAlt || trainer.name}
                      className="h-full w-full object-cover object-top"
                      fallbackLabel={trainer.name}
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center border-b border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-6 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-yellow-400">
                      <User className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <p className="mt-4 font-display text-2xl font-bold tracking-wide text-zinc-200">
                      Photo Coming Soon
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">
                      {GYM_CONTACT.brandName} · {GYM_CONTACT.gymType}
                    </p>
                  </div>
                )}

                <div className="p-5">
                  <p className="text-xs font-semibold text-yellow-400">
                    {trainer.role}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                    {trainer.name}
                  </h3>
                  {trainer.experience && (
                    <p className="mt-1 font-mono text-xs font-semibold text-zinc-300">
                      {trainer.experience}
                    </p>
                  )}

                  <div className="mt-4 border-t border-zinc-800 pt-4">
                    <p className="text-xs font-semibold text-zinc-400">
                      Specialities
                    </p>
                    {trainer.specialtiesList && trainer.specialtiesList.length > 0 ? (
                      <ul className="mt-2.5 flex flex-wrap gap-1.5">
                        {trainer.specialtiesList.map((item) => (
                          <li
                            key={item}
                            className="rounded-md border border-yellow-400/35 bg-yellow-400/10 px-2.5 py-1 text-xs font-semibold text-yellow-300"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1 text-sm leading-relaxed text-zinc-200">
                        {trainer.specialty}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {index === 0 && (
                <div className="px-5 pb-5">
                  <a
                    href={trainerWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-500 px-4 py-3 text-sm font-bold text-zinc-950 hover:bg-emerald-400 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Talk to Trainer on WhatsApp</span>
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Gym Timings Overview + Interactive Batch Schedule */}
        <div className="mt-14 rounded-lg border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Core Hours Summary */}
            <div className="lg:col-span-5 flex flex-col justify-between">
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
            </div>

            {/* Right: Interactive Shift Tabs */}
            <div className="lg:col-span-7">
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
