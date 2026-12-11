import {Check} from 'lucide-react';
import {ABOUT_IMAGE, GYM_CONTACT, WHY_CHOOSE_POINTS} from '../data/gymData';
import {GymImage} from './GymImage';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Facility Photo */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 min-h-[340px]">
              <GymImage
                src={ABOUT_IMAGE.src}
                alt={ABOUT_IMAGE.alt}
                className="h-full w-full object-cover"
                fallbackLabel="RAV GYM Equipment"
              />
              <div
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/70 to-transparent p-6"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs font-semibold text-yellow-400">
                  {GYM_CONTACT.addressLine}
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-white">
                  {GYM_CONTACT.slogan}
                </p>
                <p className="mt-1 text-xs text-zinc-300">
                  {GYM_CONTACT.gymType} · By {GYM_CONTACT.ownerName}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Why Choose RAV GYM (All 15 Points) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-yellow-400">
                Why Choose RAV GYM?
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Result-Oriented Unisex Gym in Vikas Nagar, Gorakhpur
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-300">
                Built around modern strength and cardio equipment, clean floors,
                and measurable transformation tracking—with longer plans lowering
                your monthly cost.
              </p>
            </div>

            <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-zinc-800 pt-7 sm:grid-cols-2">
              {WHY_CHOOSE_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-medium text-zinc-200"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
