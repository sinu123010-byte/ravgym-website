import {useState} from 'react';
import {MessageCircle} from 'lucide-react';
import {GYM_CONTACT} from '../data/gymData';
import {GymImage} from './GymImage';

const DEMO_FEE_OPTIONS = [
  {id: 'day-pass', label: 'Day Pass / Trial - ₹100'},
  {id: 'basic', label: 'Basic Plan - ₹1,599 / Month'},
  {id: 'transformation', label: 'Transformation Plan (BEST SELLER) - ₹4,199'},
  {id: 'premium', label: 'Premium Fitness Plan - ₹7,499'},
  {id: 'yearly', label: '1 Year Plan (BEST VALUE) - ₹13,000'},
  {id: 'athletic', label: 'Athletic Conditioning Program - ₹4,000'},
  {id: 'personal-training', label: 'Personal Training - ₹5,000 / Month'},
  {id: 'personal-training-person', label: 'Personal Training (Per Person) - ₹5,000 / Month'},
  {id: 'physio', label: 'Physiotherapy & Injury Rehabilitation - ₹1,000'},
];

export function PayFeesSection() {
  const [selectedFee, setSelectedFee] = useState(DEMO_FEE_OPTIONS[0].label);

  const whatsappScreenshotHref = `https://wa.me/${GYM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    `Hello RAV GYM! I am sending my ${selectedFee} fee payment screenshot.`
  )}`;

  return (
    <section
      id="pay-fees"
      className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-bold tracking-widest text-yellow-400 uppercase">
            UPI Fee Payment · Demo
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Pay Fees
          </h2>
        </div>

        <div className="mx-auto mt-10 max-w-md rounded-xl border border-yellow-400/50 bg-zinc-900/90 p-6 text-center shadow-[0_0_24px_rgba(250,204,21,0.12)] sm:p-8">
          <p className="font-display text-2xl font-bold tracking-wide text-yellow-400 sm:text-3xl">
            Scan to Pay - Demo
          </p>

          <div className="mx-auto mt-6 inline-flex items-center justify-center rounded-xl bg-white p-4 shadow-lg sm:p-5">
            <GymImage
              src="/assets/aistudio/IMG-20261211-WA0008_4637f65d.jpg"
              alt="RAV GYM Demo UPI QR Code for fee payment"
              className="h-60 w-60 object-contain sm:h-72 sm:w-72"
              fallbackLabel="Scan to Pay - Demo QR"
            />
          </div>

          <div className="mt-5">
            <label htmlFor="demo-fee-plan" className="sr-only">
              Select fee plan
            </label>
            <select
              id="demo-fee-plan"
              value={selectedFee}
              onChange={(e) => setSelectedFee(e.target.value)}
              className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-center text-xs font-semibold text-zinc-200 focus:border-yellow-400 focus:outline-none"
            >
              {DEMO_FEE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.label}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4 space-y-1.5">
            <p className="font-display text-2xl font-extrabold text-white tabular-nums sm:text-3xl">
              {selectedFee}
            </p>
            <p className="text-sm font-medium text-zinc-300">
              Pay via any UPI App - GPay / PhonePe / Paytm
            </p>
          </div>

          <div className="mt-6">
            <a
              href={whatsappScreenshotHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-iron-shake inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-emerald-500 px-5 py-3.5 text-sm font-bold text-zinc-950 hover:bg-emerald-400 active:scale-[0.99] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Send Payment Screenshot on WhatsApp</span>
            </a>
          </div>

          <p className="mt-5 border-t border-zinc-800 pt-4 text-xs text-zinc-400">
            Demo QR for testing only - Final QR will be updated
          </p>
        </div>
      </div>
    </section>
  );
}
