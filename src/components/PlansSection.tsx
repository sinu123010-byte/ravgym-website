import {Check, MessageCircle} from 'lucide-react';
import {motion} from 'motion/react';
import {GYM_CONTACT, UNIFIED_PLANS, UnifiedPlanItem} from '../data/gymData';
import {
  PersonalTrainingHighlightCard,
  TransformationServicesBlock,
} from './ServicesSection';

const PLAN_ROWS: Array<{
  rowKey: UnifiedPlanItem['row'];
  label: string;
}> = [
  {rowKey: 'Membership', label: 'Membership Plans'},
  {rowKey: 'Special Programs', label: 'Special Programs'},
];

function WeightPlateIcon() {
  return (
    <span
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#FFC46B]/70 bg-[#FFC46B]/15 text-[#FFC46B]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-5 w-5 transition-transform duration-500 group-hover:rotate-180"
        fill="none"
      >
        <circle cx="16" cy="16" r="12.5" stroke="currentColor" strokeWidth="2.4" />
        <circle
          cx="16"
          cy="16"
          r="8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <circle cx="16" cy="16" r="3" fill="currentColor" />
      </svg>
    </span>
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
      className="border-b border-zinc-800/80 bg-[#000000] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-extrabold tracking-widest text-[#FFC46B] uppercase">
              Memberships, Coaching &amp; Services
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#FFC46B] uppercase sm:text-5xl">
              CHOOSE YOUR PLAN
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white">
            Transparent pricing across memberships, personal training, and
            fitness transformation services at RAV GYM, Vikas Nagar.
          </p>
        </div>

        <div className="mt-10 space-y-12">
          {/* Top Highlight inside Plans Section: Personal Training ₹5999 */}
          <PersonalTrainingHighlightCard />

          {/* Membership Plans & Special Programs */}
          {PLAN_ROWS.map(({rowKey, label}) => {
            const items = UNIFIED_PLANS.filter((item) => item.row === rowKey);

            return (
              <div key={rowKey}>
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className="h-5 w-1 rounded-full bg-[#FFC46B]"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-xl font-extrabold tracking-wide text-[#FFC46B] uppercase sm:text-2xl">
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
                        className={`group relative flex h-full min-w-0 flex-col justify-between rounded-[20px] bg-[#111111] p-6 transition-all duration-200 hover:-translate-y-1.5 ${
                          plan.badge
                            ? 'border-2 border-[#FFC46B] shadow-[0_0_26px_rgba(255,196,107,0.2)] hover:shadow-[0_0_32px_rgba(255,196,107,0.3)]'
                            : 'border-[1.5px] border-[#FFC46B] shadow-[0_0_20px_rgba(255,196,107,0.12)] hover:shadow-[0_0_28px_rgba(255,196,107,0.22)]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <WeightPlateIcon />
                            {plan.badge && (
                              <span className="rounded-full bg-gradient-to-r from-[#FFC46B] to-[#F59E0B] px-3 py-1 text-[11px] font-extrabold tracking-wider text-black uppercase shadow-sm">
                                {plan.badge}
                              </span>
                            )}
                          </div>

                          <h4 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#FFC46B] uppercase break-words">
                            {plan.name}
                          </h4>
                          <p className="mt-1 min-h-[2.5rem] text-xs leading-relaxed text-white">
                            {plan.subtitle}
                          </p>

                          <div className="mt-4 flex flex-wrap items-baseline gap-1.5 border-y border-zinc-800/90 py-3.5">
                            <span className="font-mono text-3xl sm:text-4xl font-extrabold tracking-tight text-[#FFC46B] tabular-nums">
                              {plan.price}
                            </span>
                            {plan.period && (
                              <span className="text-xs font-medium text-white">
                                {plan.period}
                              </span>
                            )}
                          </div>

                          <ul className="mt-4 space-y-2.5 text-xs text-white">
                            {plan.features.map((feat) => (
                              <li key={feat} className="flex items-start gap-2">
                                <Check
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC46B]"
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
                          className="hover-iron-shake mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#FFC46B] to-[#F59E0B] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-black hover:brightness-105 transition-all duration-150"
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

          {/* Fitness & Transformation Services inside Plans Section */}
          <TransformationServicesBlock />
        </div>
      </div>
    </section>
  );
}
