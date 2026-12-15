import {ArrowRight, Award, Check, Dumbbell, MessageCircle} from 'lucide-react';
import {motion} from 'motion/react';
import {GYM_CONTACT} from '../data/gymData';

interface TransformationService {
  id: string;
  title: string;
  price: string;
  subtitle?: string;
  badge?: string;
}

const TRANSFORMATION_SERVICES: TransformationService[] = [
  {
    id: 'diet-chart',
    title: 'Customized Fat Loss / Muscle Gain Diet Chart',
    price: '₹500',
    badge: 'MOST POPULAR',
  },
  {
    id: 'workout-plan',
    title: 'Customized Workout Plan',
    price: '₹500',
  },
  {
    id: 'stretching',
    title: 'Full Body Stretching',
    price: '₹500 / Month',
    subtitle: '5 Sessions Included',
  },
  {
    id: 'bmi-bmr-check',
    title: 'BMI, BMR, Body Fat Check',
    price: '₹300',
  },
  {
    id: 'body-measurements',
    title: 'Electronic Body Measurements',
    price: '₹100',
  },
];

const buildWhatsappHref = (title: string, price: string) =>
  `https://wa.me/${GYM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    `Hi RAV GYM! I want to book ${title} (${price}). Please share details.`
  )}`;

export function PersonalTrainingHighlightCard() {
  return (
    <motion.article
      initial={{opacity: 0, y: 24}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.1}}
      transition={{duration: 0.4, ease: 'easeOut'}}
      className="relative rounded-[20px] border-2 border-[#FFC46B] bg-[#111111] p-6 shadow-[0_0_28px_rgba(255,196,107,0.2)] sm:p-8"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="min-w-0 max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#FFC46B]/70 bg-[#FFC46B]/15 text-[#FFC46B]"
              aria-hidden="true"
            >
              <Dumbbell className="h-4 w-4" />
            </span>
            <span className="rounded-full bg-gradient-to-r from-[#FFC46B] to-[#F59E0B] px-3 py-1 text-[11px] font-extrabold tracking-wider text-black uppercase">
              MOST POPULAR
            </span>
            <span className="text-xs font-extrabold tracking-widest text-[#FFC46B] uppercase">
              1-on-1 PERSONAL ATTENTION
            </span>
          </div>

          <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#FFC46B] uppercase sm:text-4xl">
            Personal Training
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-white sm:text-base">
            Certified trainer ke saath 1-on-1 personal training - aapka goal,
            aapka plan, fast result.
          </p>
        </div>

        <div className="flex w-full flex-col items-start gap-4 border-t border-zinc-800 pt-5 lg:w-auto lg:min-w-[260px] lg:items-end lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
          <div className="lg:text-right">
            <p className="text-xs font-bold tracking-wider text-white uppercase">
              Complete Coaching Package
            </p>
            <p className="mt-1 font-mono text-4xl font-extrabold tracking-tight text-[#FFC46B] tabular-nums sm:text-5xl">
              ₹5999
            </p>
          </div>

          <a
            href={buildWhatsappHref('Personal Training', '₹5999')}
            target="_blank"
            rel="noopener noreferrer"
            className="hover-iron-shake inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#FFC46B] to-[#F59E0B] px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-black transition-all hover:brightness-105 sm:text-sm"
          >
            <span>Book Personal Training</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function TransformationServicesBlock() {
  return (
    <div id="services" className="pt-4">
      <div className="mb-5 flex items-center gap-3">
        <span className="h-5 w-1 rounded-full bg-[#FFC46B]" aria-hidden="true" />
        <div>
          <p className="text-xs font-extrabold tracking-widest text-[#FFC46B] uppercase">
            Fitness &amp; Transformation Services
          </p>
          <h3 className="font-display text-2xl font-extrabold tracking-wide text-[#FFC46B] uppercase sm:text-3xl">
            Train Smart. Transform Faster.
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
        {TRANSFORMATION_SERVICES.map((service, idx) => (
          <motion.article
            key={service.id}
            initial={{opacity: 0, y: 22}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.1}}
            transition={{
              duration: 0.4,
              delay: idx * 0.06,
              ease: 'easeOut',
            }}
            className={`flex h-full min-w-0 flex-col justify-between rounded-[20px] bg-[#111111] p-6 transition-all duration-200 hover:-translate-y-1 ${
              service.badge
                ? 'border-2 border-[#FFC46B] shadow-[0_0_26px_rgba(255,196,107,0.2)]'
                : 'border-[1.5px] border-[#FFC46B] shadow-[0_0_20px_rgba(255,196,107,0.12)] hover:shadow-[0_0_26px_rgba(255,196,107,0.22)]'
            }`}
          >
            <div className="min-w-0">
              <div className="flex items-start justify-between gap-2 min-h-[36px]">
                <span
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#FFC46B]/70 bg-[#FFC46B]/15 text-[#FFC46B]"
                  aria-hidden="true"
                >
                  <Award className="h-4 w-4" />
                </span>
                {service.badge && (
                  <span className="rounded-full bg-gradient-to-r from-[#FFC46B] to-[#F59E0B] px-3 py-1 text-[11px] font-extrabold tracking-wider text-black uppercase">
                    {service.badge}
                  </span>
                )}
              </div>

              <h4 className="mt-4 font-display text-2xl font-extrabold leading-snug tracking-tight text-[#FFC46B] uppercase break-words">
                {service.title}
              </h4>

              {service.subtitle && (
                <p className="mt-2 flex items-center gap-2 text-xs font-semibold text-white">
                  <Check
                    className="h-3.5 w-3.5 shrink-0 text-[#FFC46B]"
                    aria-hidden="true"
                  />
                  <span>{service.subtitle}</span>
                </p>
              )}

              <p className="mt-4 border-t border-zinc-800 pt-4 font-mono text-3xl font-extrabold text-[#FFC46B] tabular-nums sm:text-4xl">
                {service.price}
              </p>
            </div>

            <a
              href={buildWhatsappHref(service.title, service.price)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-iron-shake mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#FFC46B] to-[#F59E0B] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-black hover:brightness-105 transition-all"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Book Now</span>
            </a>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
