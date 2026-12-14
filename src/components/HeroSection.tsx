import {ArrowRight, Dumbbell, MapPin, MessageCircle, Phone} from 'lucide-react';
import {motion} from 'motion/react';
import {GYM_CONTACT} from '../data/gymData';
import {GymImage} from './GymImage';

interface HeroSectionProps {
  onJoinClick: () => void;
}

const HERO_THUMBNAIL_SRC = '/assets/aistudio/image_edf3a766.png';

const HERO_CHIPS = [
  '📍 104 G, Vikas Nagar, Near Khaitan Hospital, Gorakhpur',
  "⭐ Gorakhpur's Premium Fitness Destination",
  `👑 Owner: ${GYM_CONTACT.ownerName}`,
];

export function HeroSection({onJoinClick}: HeroSectionProps) {
  const whatsappUrl = `https://wa.me/${GYM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hi RAV GYM! I want to join / book a session at 104 G, Vikas Nagar, Gorakhpur.'
  )}`;

  const words = GYM_CONTACT.tagline.split(' ');
  let letterCounter = 0;

  return (
    <section
      id="home"
      className="relative border-b border-zinc-800/80 bg-zinc-950"
    >
      {/* Full-Width Hero Background with Uploaded Custom Thumbnail */}
      <div className="relative w-full overflow-hidden bg-zinc-950">
        <div className="relative aspect-video w-full max-h-[620px] overflow-hidden bg-black">
          <GymImage
            src={HERO_THUMBNAIL_SRC}
            alt="RAV GYM — Energize Your Daily Life"
            eager
            className="h-full w-full object-contain object-center md:object-cover"
            fallbackLabel="RAV GYM"
          />
          {/* 60% dark overlay + seamless bottom fade into text area */}
          <div
            className="absolute inset-0 bg-zinc-950/60"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zinc-950 via-zinc-950/85 to-transparent"
            aria-hidden="true"
          />

          {/* Slow floating dumbbell accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-4 sm:right-8 sm:top-6 flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-yellow-400/60 bg-zinc-950/80 text-yellow-400 shadow-[0_0_24px_rgba(250,204,21,0.3)] animate-iron-float"
          >
            <Dumbbell className="h-5 w-5 sm:h-7 sm:w-7" />
          </div>
        </div>

        {/* Hero Text, 3 Clean Address/Info Chips, Get Direction & CTA Buttons Below Logo */}
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-4 pb-12 pt-4 text-center sm:px-6 md:pb-14 md:pt-5 lg:px-8">
          <div className="flex w-full max-w-full flex-col items-center justify-center gap-2 md:flex-row md:flex-wrap md:gap-2.5">
            {HERO_CHIPS.map((chip) => (
              <span
                key={chip}
                className="inline-flex max-w-full items-center justify-center rounded-md border border-zinc-800 bg-zinc-900/95 px-3 py-1.5 text-center text-[12px] font-medium leading-[1.6] text-zinc-100 shadow-sm break-words"
              >
                {chip}
              </span>
            ))}
            <a
              href={GYM_CONTACT.emailHref}
              className="inline-flex max-w-full items-center justify-center rounded-md border border-yellow-400/50 bg-zinc-900/95 px-3 py-1.5 text-center text-[12px] font-semibold leading-[1.6] text-yellow-400 hover:border-yellow-400 hover:text-yellow-300 transition-colors shadow-sm break-all"
            >
              ✉️ {GYM_CONTACT.email}
            </a>
          </div>

          <a
            href={GYM_CONTACT.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-yellow-400 hover:text-yellow-300 underline underline-offset-4 transition-colors"
          >
            <MapPin className="h-3.5 w-3.5 text-yellow-400" aria-hidden="true" />
            Get Direction
          </a>

          {/* Letter-by-letter slide-up Hero title */}
          <h1
            aria-label={GYM_CONTACT.tagline}
            className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            <span className="sr-only">{GYM_CONTACT.tagline}</span>
            <span
              aria-hidden="true"
              className="inline-flex flex-wrap justify-center gap-x-2.5 sm:gap-x-3.5"
            >
              {words.map((word, wordIdx) => (
                <span key={`${word}-${wordIdx}`} className="inline-flex">
                  {Array.from(word).map((char) => {
                    const currentIdx = letterCounter++;
                    return (
                      <motion.span
                        key={`${currentIdx}-${char}`}
                        initial={{opacity: 0, y: 18}}
                        animate={{opacity: 1, y: 0}}
                        transition={{
                          duration: 0.35,
                          delay: Math.min(currentIdx * 0.022, 0.75),
                          ease: 'easeOut',
                        }}
                        className="inline-block"
                      >
                        {char}
                      </motion.span>
                    );
                  })}
                </span>
              ))}
            </span>
          </h1>

          <p className="mt-2.5 font-display text-lg font-extrabold tracking-widest text-yellow-400 sm:text-2xl">
            {GYM_CONTACT.slogan}
          </p>

          <div className="mt-7 flex w-full flex-wrap items-center justify-center gap-3.5 sm:w-auto">
            <button
              type="button"
              onClick={onJoinClick}
              className="animate-iron-heartbeat hover-iron-shake inline-flex items-center justify-center gap-2 rounded-md bg-yellow-400 px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-zinc-950 hover:bg-yellow-300 active:scale-[0.98] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
            >
              JOIN NOW
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={GYM_CONTACT.phoneHref}
              className="hover-iron-shake inline-flex items-center justify-center gap-2 rounded-md border border-zinc-700 bg-zinc-900/90 px-5 py-3.5 text-sm font-semibold text-zinc-100 hover:border-yellow-400 hover:text-yellow-400 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
            >
              <Phone className="h-4 w-4 text-yellow-400" aria-hidden="true" />
              Call {GYM_CONTACT.phoneDisplay}
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-iron-shake inline-flex items-center justify-center gap-2 rounded-md bg-emerald-500 px-5 py-3.5 text-sm font-bold text-zinc-950 hover:bg-emerald-400 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
