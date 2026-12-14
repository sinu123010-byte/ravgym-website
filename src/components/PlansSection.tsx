import {Check, MessageCircle} from 'lucide-react';
import {motion} from 'motion/react';
import {GYM_CONTACT, UNIFIED_PLANS, UnifiedPlanItem} from '../data/gymData';

const PLAN_ROWS: Array<{
  rowKey: UnifiedPlanItem['row'];
  label: string;
}> = [
  {rowKey: 'Membership', label: 'Membership Plans'},
  {rowKey: 'Special Programs', label: 'Special Programs'},
];

function WeightPlateIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className="h-7 w-7 shrink-0 text-yellow-400 transition-transform duration-500 group-hover:rotate-180"
      fill="none"
    >
      <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="2.4" />
      <circle
        cx="16"
        cy="16"
        r="8.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <circle cx="16" cy="16" r="3.2" fill="currentColor" />
    </svg>
  );
}

export function PlansSection() {
  const buildWhatsappHref = (plan: UnifiedPlanItem) =>
    `https://wa.me/${GYM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
      `Hi RAV GYM! I want to join ${plan.name} (${plan.price}${plan.period ? ` ${plan.period}` : ''}). Please share registration details.`
    )}`;

  let globalCardIndex = 0;

  return (
    <section
      id="plans"
      className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-yellow-400 uppercase">
              Memberships &amp; Coaching
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              CHOOSE YOUR PLAN
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Transparent pricing across memberships and special coaching
            programs at RAV GYM, Vikas Nagar.
          </p>
        </div>

        <div className="mt-10 space-y-12">
          {PLAN_ROWS.map(({rowKey, label}) => {
            const items = UNIFIED_PLANS.filter((item) => item.row === rowKey);

            return (
              <div key={rowKey}>
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className="h-5 w-1 rounded-full bg-yellow-400"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-xl font-extrabold tracking-wide text-white uppercase sm:text-2xl">
                    {label}
                  </h3>
                </div>

                <div
                  className={`grid grid-cols-1 gap-5 sm:grid-cols-2 items-stretch ${
                    items.length === 5
                      ? 'lg:grid-cols-3 xl:grid-cols-5'
                      : 'lg:grid-cols-4'
                  }`}
                >
                  {items.map((plan) => {
                    const cardDelay = (globalCardIndex++ % 5) * 0.07;

                    return (
                      <motion.article
                        key={plan.id}
                        initial={{opacity: 0, y: 24}}
                        whileInView={{opacity: 1, y: 0}}
                        viewport={{once: true, amount: 0.1}}
                        transition={{
                          duration: 0.4,
                          delay: cardDelay,
                          ease: 'easeOut',
                        }}
                        className={`group relative flex h-full flex-col justify-between rounded-xl border p-6 transition-all duration-200 hover:-translate-y-1.5 ${
                          plan.badge
                            ? 'border-yellow-400 bg-zinc-900/80 shadow-[0_0_24px_rgba(250,204,21,0.16)] hover:shadow-[0_0_30px_rgba(250,204,21,0.28)]'
                            : 'border-zinc-800 bg-zinc-900/75 hover:border-yellow-400 hover:shadow-[0_0_22px_rgba(250,204,21,0.2)]'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <WeightPlateIcon />
                            {plan.badge && (
                              <span className="rounded bg-yellow-400 px-2.5 py-1 text-[11px] font-extrabold tracking-wider text-zinc-950 uppercase shadow-sm">
                                {plan.badge}
                              </span>
                            )}
                          </div>

                          <h4 className="mt-4 font-display text-2xl font-extrabold leading-tight text-white">
                            {plan.name}
                          </h4>
                          <p className="mt-1 min-h-[2.5rem] text-xs leading-relaxed text-zinc-400">
                            {plan.subtitle}
                          </p>

                          <div className="mt-4 flex flex-wrap items-baseline gap-1.5 border-y border-zinc-800/90 py-3.5">
                            <span className="font-mono text-2xl sm:text-3xl font-extrabold tracking-tight text-yellow-400 tabular-nums">
                              {plan.price}
                            </span>
                            {plan.period && (
                              <span className="text-xs font-medium text-zinc-400">
                                {plan.period}
                              </span>
                            )}
                          </div>

                          <ul className="mt-4 space-y-2.5 text-xs text-zinc-200">
                            {plan.features.map((feat) => (
                              <li key={feat} className="flex items-start gap-2">
                                <Check
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-yellow-400"
                                  aria-hidden="true"
                                />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <a
                          href={buildWhatsappHref(plan)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover-iron-shake mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-yellow-400 px-4 py-3 text-xs font-extrabold uppercase tracking-wide text-zinc-950 hover:bg-yellow-300 transition-colors duration-150"
                        >
                          <MessageCircle
                            className="h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>Join on WhatsApp</span>
                        </a>
                      </motion.article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
