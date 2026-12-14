import {FormEvent, useEffect, useState} from 'react';
import {APIProvider} from '@vis.gl/react-google-maps';
import {
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from 'lucide-react';
import {GYM_CONTACT, GYM_TIMINGS, MEMBERSHIP_PLANS} from '../data/gymData';
import {LocationMap} from './LocationMap';

interface TrialBooking {
  name: string;
  phone: string;
  planInterest: string;
  submittedAt: string;
}

interface ContactSectionProps {
  selectedPlan: string;
}

const STORAGE_KEY = 'rav_gym_trial_booking_v2';

export function ContactSection({selectedPlan}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [planInterest, setPlanInterest] = useState(
    selectedPlan || 'Day Pass / Trial - ₹100'
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedBooking, setSavedBooking] = useState<TrialBooking | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as TrialBooking) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (selectedPlan) {
      setPlanInterest(selectedPlan);
    }
  }, [selectedPlan]);

  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as
    | string
    | undefined;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    const normalizedTenDigit =
      digitsOnly.startsWith('91') && digitsOnly.length === 12
        ? digitsOnly.slice(2)
        : digitsOnly.startsWith('0') && digitsOnly.length === 11
        ? digitsOnly.slice(1)
        : digitsOnly;

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name (at least 2 characters).');
      return;
    }

    if (!/^[6-9]\d{9}$/.test(normalizedTenDigit)) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    const booking: TrialBooking = {
      name: trimmedName,
      phone: `+91 ${normalizedTenDigit.slice(0, 5)} ${normalizedTenDigit.slice(5)}`,
      planInterest,
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(booking));
    } catch {
      // Ignore storage quota errors
    }

    setSavedBooking(booking);
    setName('');
    setPhone('');
  };

  const whatsappTrialHref = savedBooking
    ? `https://wa.me/${GYM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
        `Hi RAV GYM! I want to join / book a session.\nName: ${savedBooking.name}\nPhone: ${savedBooking.phone}\nPlan: ${savedBooking.planInterest}`
      )}`
    : `https://wa.me/${GYM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
        'Hi RAV GYM! I want to know more about membership plans at 104 G, Vikas Nagar, Gorakhpur.'
      )}`;

  return (
    <section id="contact" className="bg-zinc-950 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-yellow-400 uppercase">
              Visit &amp; Enquire
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {GYM_CONTACT.tagline}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Visit {GYM_CONTACT.addressLine} or send an enquiry directly to owner{' '}
            <span className="font-semibold text-zinc-200">
              {GYM_CONTACT.ownerName}
            </span>{' '}
            on {GYM_CONTACT.phoneDisplay}.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Enquiry / Join Form + Direct Contact */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div
              id="trial-form"
              className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-6"
            >
              <h3 className="font-display text-2xl font-extrabold text-white">
                Join RAV GYM / Send Enquiry
              </h3>
              <p className="mt-1 text-xs font-medium text-yellow-400">
                Morning {GYM_TIMINGS.morning} · Evening {GYM_TIMINGS.evening} ·
                Sunday {GYM_TIMINGS.sunday}
              </p>

              {savedBooking ? (
                <div className="mt-5 rounded-md border border-yellow-400/50 bg-zinc-950 p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-yellow-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-xl font-bold text-white">
                        Request Saved for {savedBooking.name}
                      </p>
                      <p className="mt-1 text-xs text-zinc-300">
                        Phone: <span className="font-mono">{savedBooking.phone}</span>{' '}
                        · {savedBooking.planInterest}
                      </p>
                      <p className="mt-2 text-xs text-zinc-400">
                        Tap below to send your request straight to WhatsApp (
                        {GYM_CONTACT.phoneDisplay}) and confirm your slot.
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={whatsappTrialHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-iron-shake inline-flex items-center gap-2 rounded-md bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-emerald-400 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Confirm on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSavedBooking(null);
                        try {
                          localStorage.removeItem(STORAGE_KEY);
                        } catch {
                          // ignore
                        }
                      }}
                      className="rounded-md border border-zinc-700 px-3 py-2 text-xs font-medium text-zinc-300 hover:border-zinc-500 hover:text-white cursor-pointer"
                    >
                      Submit Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="trial-name"
                      className="block text-xs font-semibold text-zinc-300"
                    >
                      Full Name
                    </label>
                    <input
                      id="trial-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="trial-phone"
                      className="block text-xs font-semibold text-zinc-300"
                    >
                      Phone Number
                    </label>
                    <input
                      id="trial-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="trial-plan"
                      className="block text-xs font-semibold text-zinc-300"
                    >
                      Select Plan / Program
                    </label>
                    <select
                      id="trial-plan"
                      value={planInterest}
                      onChange={(e) => setPlanInterest(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-yellow-400 focus:outline-none"
                    >
                      {MEMBERSHIP_PLANS.map((p) => {
                        const val = `${p.name} - ${p.price}`;
                        return (
                          <option key={p.id} value={val}>
                            {val} ({p.duration})
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-md border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="hover-iron-shake w-full rounded-md bg-yellow-400 px-5 py-3 text-sm font-extrabold uppercase tracking-wider text-zinc-950 hover:bg-yellow-300 active:scale-[0.99] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
                  >
                    Submit Enquiry
                  </button>
                </form>
              )}

              <p className="mt-4 border-t border-zinc-800 pt-3.5 text-center text-xs text-zinc-300">
                Or mail us at:{' '}
                <a
                  href={GYM_CONTACT.emailHref}
                  className="font-semibold text-yellow-400 hover:text-yellow-300 underline underline-offset-4 break-all"
                >
                  {GYM_CONTACT.email}
                </a>
              </p>
            </div>

            {/* Direct Address, Owner, Call, WhatsApp, Instagram */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 space-y-4">
              <div className="flex items-start gap-3">
                <User
                  className="mt-0.5 h-5 w-5 shrink-0 text-yellow-400"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-bold text-yellow-400">Owner</p>
                  <p className="mt-0.5 text-sm font-bold text-white">
                    {GYM_CONTACT.ownerName}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-yellow-400"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-yellow-400">
                    Gym Address
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    {GYM_CONTACT.fullAddress}
                  </p>
                  <a
                    href={GYM_CONTACT.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-yellow-400 hover:text-yellow-300 underline underline-offset-4"
                  >
                    Get Directions on Google Maps
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-yellow-400"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-yellow-400">Email</p>
                  <a
                    href={GYM_CONTACT.emailHref}
                    className="mt-0.5 block text-base font-bold text-white hover:text-yellow-400 transition-colors break-all sm:text-lg"
                  >
                    Email: {GYM_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                <a
                  href={GYM_CONTACT.phoneHref}
                  className="hover-iron-shake inline-flex items-center justify-center gap-2 rounded-md border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:border-yellow-400 hover:text-yellow-400 transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-yellow-400" aria-hidden="true" />
                  Call {GYM_CONTACT.phoneDisplay}
                </a>

                <a
                  href={whatsappTrialHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-iron-shake inline-flex items-center justify-center gap-2 rounded-md bg-emerald-500 px-4 py-2.5 text-sm font-bold text-zinc-950 hover:bg-emerald-400 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp {GYM_CONTACT.phoneDisplay}
                </a>
              </div>

              <div className="border-t border-zinc-800 pt-3">
                <a
                  href={GYM_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-300 hover:text-yellow-400 transition-colors"
                >
                  <Instagram className="h-4 w-4 text-yellow-400" aria-hidden="true" />
                  Follow {GYM_CONTACT.instagramHandle} on Instagram
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Google Map */}
          <div className="lg:col-span-7">
            {mapsApiKey ? (
              <APIProvider
                apiKey={mapsApiKey}
                language="en"
                region="IN"
                libraries={['places', 'marker']}
              >
                <LocationMap />
              </APIProvider>
            ) : (
              <div className="flex h-[360px] flex-col items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-center">
                <MapPin
                  className="h-8 w-8 text-yellow-400 mb-3"
                  aria-hidden="true"
                />
                <p className="font-display text-2xl font-bold text-white">
                  {GYM_CONTACT.addressLine}
                </p>
                <a
                  href={GYM_CONTACT.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-md bg-yellow-400 px-4 py-2.5 text-xs font-bold text-zinc-950 hover:bg-yellow-300"
                >
                  Open in Google Maps
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
