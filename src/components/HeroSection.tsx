import {ArrowRight, MessageCircle, Phone} from 'lucide-react';
import {GYM_CONTACT, KEY_HIGHLIGHTS} from '../data/gymData';
import {GymImage} from './GymImage';

interface HeroSectionProps {
  onJoinClick: () => void;
}

const HERO_THUMBNAIL_SRC = '/assets/aistudio/image_edf3a766.png';

export function HeroSection({onJoinClick}: HeroSectionProps) {
  const whatsappUrl = `https://wa.me/${GYM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hi RAV GYM! I want to join / book a ₹100 trial pass at Vikas Nagar, Gorakhpur.'
  )}`;

  return (
    <section
      id="home"
      className="relative border-b border-zinc-800/80 bg-zinc-950"
    >
      {/* Full-Width Hero Background with Uploaded Custom Thumbnail & Centered Gold Logo */}
      <div className="relative w-full overflow-hidden bg-zinc-950">
        <div className="relative aspect-video w-full max-h-[640px] overflow-hidden bg-black">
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
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Hero Text & Buttons Below the Centered Gold Logo */}
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-4 pb-12 pt-4 text-center sm:px-6 md:pb-14 md:pt-5 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-zinc-200 sm:text-sm">
            <span className="text-yellow-400">
              GORAKHPUR&apos;S PREMIUM FITNESS DESTINATION
            </span>
            <span className="mx-2 text-zinc-500" aria-hidden="true">
              •
            </span>
            <span>104 G, Vikas Nagar, Near Khaitan Hospital, Gorakhpur</span>
            <span className="mx-2 text-zinc-500" aria-hidden="true">
              •
            </span>
            <span>Owner: {GYM_CONTACT.ownerName}</span>
          </p>

          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {GYM_CONTACT.tagline}
          </h1>

          <p className="mt-2 font-display text-lg font-bold tracking-widest text-yellow-400 sm:text-2xl">
            NO EXCUSE, JUST RESULTS
          </p>

          <div className="mt-7 flex w-full flex-wrap items-center justify-center gap-3.5 sm:w-auto">
            <button
              type="button"
              onClick={onJoinClick}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-yellow-400 px-6 py-3.5 text-sm font-bold text-zinc-950 hover:bg-yellow-300 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
            >
              Join Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={GYM_CONTACT.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-700 bg-zinc-900/90 px-5 py-3.5 text-sm font-semibold text-zinc-100 hover:border-yellow-400 hover:text-yellow-400 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
            >
              <Phone className="h-4 w-4 text-yellow-400" aria-hidden="true" />
              Call {GYM_CONTACT.phoneDisplay}
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-500 px-5 py-3.5 text-sm font-bold text-zinc-950 hover:bg-emerald-400 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Full-width 4-column Highlights Strip directly below Hero */}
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
