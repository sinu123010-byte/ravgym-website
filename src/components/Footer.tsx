import {Instagram} from 'lucide-react';
import {GYM_CONTACT, GYM_TIMINGS} from '../data/gymData';

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 py-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-display text-xl font-extrabold tracking-tight text-yellow-400">
              {GYM_CONTACT.brandName}
            </span>
            <span className="text-xs font-semibold text-zinc-300">
              {GYM_CONTACT.headerOwnerLine} · {GYM_CONTACT.destinationTagline}
            </span>
          </div>
          <p className="mt-1 text-xs text-zinc-400">
            {GYM_CONTACT.addressLine} · Morning {GYM_TIMINGS.morning} · Evening{' '}
            {GYM_TIMINGS.evening} · Sunday {GYM_TIMINGS.sunday}
          </p>
          <p className="mt-1.5 text-sm font-bold text-zinc-100">
            Email:{' '}
            <a
              href={GYM_CONTACT.emailHref}
              className="text-yellow-400 hover:text-yellow-300 underline underline-offset-4 break-all"
            >
              {GYM_CONTACT.email}
            </a>
          </p>
          <p className="mt-1 font-display text-sm font-bold tracking-wider text-yellow-400">
            {GYM_CONTACT.slogan}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-400">
          <a href="#plans" className="hover:text-yellow-400 transition-colors">
            Plans
          </a>
          <a href="#reviews" className="hover:text-yellow-400 transition-colors">
            Reviews
          </a>
          <a
            href="#tools"
            className="hover:text-yellow-400 transition-colors"
          >
            Tools
          </a>
          <a href="#gallery" className="hover:text-yellow-400 transition-colors">
            Iron Room
          </a>
          <a
            href="#trainers"
            className="hover:text-yellow-400 transition-colors"
          >
            Trainers
          </a>
          <a
            href="#pay-fees"
            className="hover:text-yellow-400 transition-colors"
          >
            Pay Fees
          </a>
          <a href="#contact" className="hover:text-yellow-400 transition-colors">
            Contact
          </a>
          <a
            href={GYM_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-yellow-400 transition-colors"
          >
            <Instagram className="h-3.5 w-3.5 text-yellow-400" aria-hidden="true" />
            {GYM_CONTACT.instagramHandle}
          </a>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-6xl border-t border-zinc-900 px-4 pt-5 text-xs text-zinc-500 sm:px-6 lg:px-8">
        <p>
          © {new Date().getFullYear()} {GYM_CONTACT.brandName} (
          {GYM_CONTACT.ownerName}) · Call / WhatsApp {GYM_CONTACT.phoneDisplay}.
          Map features powered by Google Maps Platform and subject to{' '}
          <a
            href="https://maps.google.com/help/terms_maps/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-zinc-300"
          >
            Google Maps Additional Terms
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
