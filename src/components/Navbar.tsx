import {useState} from 'react';
import {Instagram, Menu, X} from 'lucide-react';
import {GYM_CONTACT} from '../data/gymData';

const NAV_LINKS = [
  {label: 'Plans', href: '#plans'},
  {label: 'Services', href: '#services'},
  {label: 'Tools', href: '#calorie-calculator'},
  {label: 'Pay Fees', href: '#pay-fees'},
  {label: 'Contact', href: '#contact'},
];

interface NavbarProps {
  onJoinClick: () => void;
}

export function Navbar({onJoinClick}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNav = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/90 bg-zinc-950/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="flex flex-col leading-none whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400"
        >
          <span className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-yellow-400">
            {GYM_CONTACT.brandName}{' '}
            <span className="text-xs font-semibold text-zinc-200 sm:text-base">
              - {GYM_CONTACT.headerOwnerLine}
            </span>
          </span>
          <span className="mt-0.5 text-[10px] font-bold tracking-[0.18em] text-zinc-400">
            {GYM_CONTACT.gymType}
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-yellow-400 transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={GYM_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow @ravgym1513 on Instagram"
            title="Instagram @ravgym1513"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 text-yellow-400 hover:border-yellow-400 hover:bg-zinc-800 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
          >
            <Instagram className="h-5 w-5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onJoinClick}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-yellow-400 px-5 py-2.5 text-sm font-bold text-zinc-950 hover:bg-yellow-300 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
          >
            Join Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 p-2.5 text-zinc-100 hover:border-yellow-400/60 hover:text-yellow-400 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-zinc-950 px-4 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            <a
              href="#home"
              onClick={handleMobileNav}
              className="rounded-md px-3 py-2.5 text-base font-medium text-zinc-200 hover:bg-zinc-900 hover:text-yellow-400"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={handleMobileNav}
              className="rounded-md px-3 py-2.5 text-base font-medium text-zinc-200 hover:bg-zinc-900 hover:text-yellow-400"
            >
              Why Choose Us
            </a>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileNav}
                className="rounded-md px-3 py-2.5 text-base font-medium text-zinc-200 hover:bg-zinc-900 hover:text-yellow-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#trainers"
              onClick={handleMobileNav}
              className="rounded-md px-3 py-2.5 text-base font-medium text-zinc-200 hover:bg-zinc-900 hover:text-yellow-400"
            >
              Trainer &amp; Timings
            </a>
            <a
              href="#gallery"
              onClick={handleMobileNav}
              className="rounded-md px-3 py-2.5 text-base font-medium text-zinc-200 hover:bg-zinc-900 hover:text-yellow-400"
            >
              Gallery
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onJoinClick();
              }}
              className="mt-2 w-full rounded-md bg-yellow-400 px-4 py-3 text-center text-sm font-bold text-zinc-950 hover:bg-yellow-300 cursor-pointer"
            >
              Book Trial Pass (₹100)
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
