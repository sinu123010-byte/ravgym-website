import {MessageCircle, User} from 'lucide-react';
import {GYM_CONTACT, TRAINER_CARDS} from '../data/gymData';
import {GymImage} from './GymImage';

export function TrainersAndTimingsSection() {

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
            <p className="text-xs font-bold tracking-widest text-yellow-400 uppercase">
              Coaching &amp; Supervision
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Meet Our Trainers
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Guided morning, evening, and Sunday sessions focused on proper
            lifting form, safety, and consistent transformation results.
          </p>
        </div>

        {/* Exactly 2 Trainer Cards Side-by-Side on Desktop, Stacked on Mobile */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {TRAINER_CARDS.map((trainer, index) => (
            <article
              key={trainer.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-yellow-400/70 bg-zinc-900/90 shadow-[0_0_24px_rgba(250,204,21,0.1)]"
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
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-yellow-400/50 bg-zinc-900 text-yellow-400">
                      <User className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <p className="mt-4 font-display text-2xl font-bold tracking-wide text-zinc-200">
                      Photo Coming Soon
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">
                      {GYM_CONTACT.brandName} · Vikas Nagar, Gorakhpur
                    </p>
                  </div>
                )}

                <div className="p-5">
                  <p className="text-xs font-bold text-yellow-400 uppercase tracking-wider">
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
                    className="hover-iron-shake inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-500 px-4 py-3 text-sm font-bold text-zinc-950 hover:bg-emerald-400 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Talk to Trainer on WhatsApp</span>
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
