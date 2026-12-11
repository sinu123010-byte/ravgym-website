import {Check, MessageCircle} from 'lucide-react';
import {
  COACHING_PACKAGES,
  FITNESS_TRANSFORMATION_SERVICES,
  GYM_CONTACT,
} from '../data/gymData';

export function ServicesSection() {
  const buildServiceWhatsappHref = (serviceTitle: string) =>
    `https://wa.me/${GYM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
      `Hi RAV GYM! I am interested in ${serviceTitle}. Please share more details.`
    )}`;

  return (
    <section
      id="services"
      className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-yellow-400">
              Specialized Coaching &amp; Add-Ons
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              RAV GYM Services
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            From one-to-one premium coaching and small-group batches to custom
            diet charts, stretching, and body composition checks.
          </p>
        </div>

        {/* Coaching Packages: A) Personal Training, B) Group Training, D) Movement & Performance */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {COACHING_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="flex flex-col justify-between rounded-lg border border-zinc-800 bg-zinc-900/60 p-6"
            >
              <div>
                <p className="font-mono text-xs font-bold text-yellow-400">
                  {pkg.code} {pkg.subtitle}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-extrabold text-white">
                  {pkg.title}
                </h3>
                <p className="mt-2 font-display text-3xl font-extrabold text-yellow-400 tabular-nums">
                  {pkg.price}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-zinc-800 pt-5">
                  {pkg.features.map((feat) => (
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

              <a
                href={buildServiceWhatsappHref(`${pkg.title} (${pkg.price})`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm font-bold text-white hover:border-yellow-400 hover:text-yellow-400 transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
            </div>
          ))}
        </div>

        {/* C) Fitness & Transformation Services */}
        <div className="mt-8 rounded-lg border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs font-bold text-yellow-400">
                C) Individual Assessment &amp; Planning
              </p>
              <h3 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                FITNESS &amp; TRANSFORMATION SERVICES
              </h3>
            </div>
            <a
              href={buildServiceWhatsappHref('Fitness & Transformation Services')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-yellow-400 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-yellow-300 transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              Book Assessment
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
            {FITNESS_TRANSFORMATION_SERVICES.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 rounded-md border border-zinc-800 bg-zinc-950/70 px-4 py-3.5"
              >
                <span className="text-sm font-medium text-zinc-200">
                  {item.name}
                </span>
                <span className="font-mono text-sm font-bold text-yellow-400 tabular-nums whitespace-nowrap shrink-0">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
