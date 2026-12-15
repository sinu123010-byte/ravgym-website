import {Check} from 'lucide-react';
import {motion} from 'motion/react';

const WHY_CHOOSE_POINTS = [
  {title: 'Certified Trainer', isHighlighted: false},
  {title: 'Result Oriented Training', isHighlighted: false},
  {title: 'Modern Strength & Cardio Equipment', isHighlighted: false},
  {title: 'Clean & Friendly Environment', isHighlighted: false},
  {title: 'Professional Guidance', isHighlighted: false},
  {title: 'Fat Loss | Muscle Gain | Fitness Transformation', isHighlighted: false},
  {title: 'Affordable Membership Plans', isHighlighted: false},
  {title: 'Longer Plan = Lower Monthly Cost', isHighlighted: true},
];

export function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="border-b border-zinc-800/80 bg-[#000000] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-extrabold tracking-widest text-[#FFC46B] uppercase">
            WHY CHOOSE US
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#FFC46B] uppercase sm:text-5xl">
            Why Choose RAV GYM?
          </h2>
        </div>

        {/* 8 Points Grid Cards (1 col mobile, 2 col tablet, 4 col desktop) */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
          {WHY_CHOOSE_POINTS.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.1}}
              transition={{duration: 0.4, delay: index * 0.05, ease: 'easeOut'}}
              className={`flex h-full items-start gap-3.5 rounded-2xl bg-[#111111] p-6 transition-transform duration-200 hover:-translate-y-1 ${
                point.isHighlighted
                  ? 'border-2 border-[#FFC46B] shadow-[0_0_24px_rgba(255,196,107,0.22)]'
                  : 'border border-[#FFC46B]/50 hover:border-[#FFC46B]'
              }`}
            >
              <span
                className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#FFC46B]/70 bg-[#FFC46B]/15 text-[#FFC46B]"
                aria-hidden="true"
              >
                <Check className="h-4 w-4 stroke-[3]" />
              </span>
              <p
                className={`text-sm font-bold leading-snug break-words sm:text-base ${
                  point.isHighlighted ? 'text-[#FFC46B]' : 'text-white'
                }`}
              >
                {point.title}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bold Center Label */}
        <div className="mt-10 text-center">
          <p className="inline-block rounded-2xl border border-[#FFC46B]/60 bg-[#111111] px-7 py-3.5 font-display text-xl font-extrabold tracking-[0.2em] text-[#FFC46B] uppercase sm:text-2xl">
            A UNISEX GYM
          </p>
        </div>
      </div>
    </section>
  );
}
