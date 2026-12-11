import {useEffect, useState} from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  CERTIFIED_TRAINER,
  GYM_CONTACT,
  HERO_SLIDES,
  KEY_HIGHLIGHTS,
} from '../data/gymData';
import {GymImage} from './GymImage';

interface HeroSectionProps {
  onJoinClick: () => void;
}

export function HeroSection({onJoinClick}: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const whatsappUrl = `https://wa.me/${GYM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hi RAV GYM! I want to join / book a ₹100 trial pass at Vikas Nagar, Gorakhpur.'
  )}`;

  useEffect(() => {
    if (isPaused || HERO_SLIDES.length <= 1) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveSlide(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="home"
      className="relative border-b border-zinc-800/80 bg-zinc-950"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative overflow-hidden">
        {/* Background Real Gym Photos Slideshow with measured contrast scrim */}
        <div className="absolute inset-0">
          {HERO_SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              aria-hidden={index !== activeSlide}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                index === activeSlide ? 'opacity-65' : 'opacity-0 pointer-events-none'
              }`}
            >
              <GymImage
                src={slide.src}
                alt={slide.alt}
                eager={index === 0}
                className={`h-full w-full object-cover ${
                  slide.objectPosition ?? 'object-center'
                }`}
                fallbackLabel={slide.label}
              />
            </div>
          ))}
          <div
            className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/88 to-zinc-950/45"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/60"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            {/* Primary Hero Proposition */}
            <div className="lg:col-span-8">
              <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-zinc-300">
                <span className="text-yellow-400 font-semibold">
                  {GYM_CONTACT.gymType}
                </span>
                <span aria-hidden="true">·</span>
                <span>{GYM_CONTACT.addressLine}</span>
                <span aria-hidden="true">·</span>
                <span>Owner: {GYM_CONTACT.ownerName}</span>
              </div>

              <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl leading-[1.02]">
                RAV GYM —{' '}
                <span className="text-yellow-400">{GYM_CONTACT.tagline}</span>
              </h1>

              <p className="mt-4 font-display text-xl font-bold tracking-wider text-yellow-400 sm:text-2xl">
                {GYM_CONTACT.slogan}
              </p>

              <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-200 sm:text-lg">
                Modern strength &amp; cardio training at 104 G, Vikas Nagar, Near
                Khaitan Hospital, Gorakhpur. Result-oriented transformation programs
                guided by a Certified Trainer—built for beginners, athletes, and
                serious lifters.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onJoinClick}
                  className="inline-flex items-center gap-2 rounded-md bg-yellow-400 px-6 py-3.5 text-sm font-bold text-zinc-950 hover:bg-yellow-300 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
                >
                  Join Now
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={GYM_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 rounded-md border border-zinc-700 bg-zinc-900/90 px-5 py-3.5 text-sm font-semibold text-zinc-100 hover:border-yellow-400 hover:text-yellow-400 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
                >
                  <Phone className="h-4 w-4 text-yellow-400" aria-hidden="true" />
                  Call {GYM_CONTACT.phoneDisplay}
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-emerald-500 px-5 py-3.5 text-sm font-bold text-zinc-950 hover:bg-emerald-400 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>

              {/* Slideshow Controls Bar */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-zinc-800/90 bg-zinc-950/75 px-3.5 py-2.5 backdrop-blur-sm max-w-xl">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-yellow-400">
                    Real Gym Photo {activeSlide + 1} / {HERO_SLIDES.length}
                  </p>
                  <p className="truncate text-xs font-medium text-zinc-200">
                    {HERO_SLIDES[activeSlide].label}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="flex items-center gap-1.5 mr-1" role="tablist" aria-label="Hero gym photo slides">
                    {HERO_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeSlide}
                        aria-label={`Show photo ${idx + 1}: ${slide.label}`}
                        onClick={() => setActiveSlide(idx)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === activeSlide
                            ? 'w-6 bg-yellow-400'
                            : 'w-2 bg-zinc-600 hover:bg-zinc-400'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous gym photo"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-yellow-400 hover:text-yellow-400 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next gym photo"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-yellow-400 hover:text-yellow-400 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Certified Trainer Intro Card */}
            <div className="lg:col-span-4">
              <a
                href="#trainers"
                className="group block rounded-lg border border-zinc-800 bg-zinc-900/90 p-4 backdrop-blur-sm hover:border-yellow-400/60 transition-colors duration-150"
              >
                <div className="flex items-center gap-4">
                  <div className="h-20 w-16 shrink-0 overflow-hidden rounded-md border border-zinc-800">
                    <GymImage
                      src={CERTIFIED_TRAINER.imageSrc}
                      alt={CERTIFIED_TRAINER.imageAlt}
                      eager
                      className="h-full w-full object-cover object-top"
                      fallbackLabel={CERTIFIED_TRAINER.title}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-yellow-400">
                      {CERTIFIED_TRAINER.title}
                    </p>
                    <p className="mt-0.5 font-display text-xl font-bold text-white truncate">
                      {CERTIFIED_TRAINER.name}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-400 line-clamp-2">
                      {CERTIFIED_TRAINER.experience}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-zinc-800 pt-2.5 text-xs text-zinc-300">
                  <span>Trainer &amp; Timings</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-yellow-400 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column Highlights Strip directly below Hero split */}
      <div className="border-t border-zinc-800 bg-zinc-900/60">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-zinc-800 sm:grid-cols-4 sm:divide-x sm:divide-y-0 px-4 sm:px-6 lg:px-8">
          {KEY_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="py-4 sm:px-5 first:pl-0 last:pr-0">
              <p className="text-xs font-medium text-zinc-400">{item.label}</p>
              <p className="mt-1 font-mono text-sm font-bold text-white tabular-nums sm:text-base">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
