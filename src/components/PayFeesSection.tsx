import {useState} from 'react';
import {MessageCircle} from 'lucide-react';
import {GYM_CONTACT} from '../data/gymData';
import {GymImage} from './GymImage';

const FEE_OPTIONS = [
  {id: 'day-pass', label: 'Day Pass / Trial - ₹100'},
  {id: 'basic', label: 'Basic Plan - ₹1,599 / Month'},
  {id: 'transformation', label: 'Transformation Plan (BEST SELLER) - ₹4,199'},
  {id: 'premium', label: 'Premium Fitness Plan - ₹7,499'},
  {id: 'yearly', label: '1 Year Plan (BEST VALUE) - ₹12,999'},
  {id: 'athletic', label: 'Athletic Conditioning Program - ₹4,000'},
  {id: 'personal-training-person', label: 'Group Personal Training (Per Person) - ₹5999'},
  {id: 'physio', label: 'Physiotherapy & Injury Rehabilitation - ₹1,000'},
];

export function PayFeesSection() {
  const [selectedFee, setSelectedFee] = useState(FEE_OPTIONS[0].label);

  const whatsappScreenshotHref = `https://wa.me/${GYM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    `Hello RAV GYM! I am sending my ${selectedFee} fee payment screenshot.`
  )}`;

  return (
    <section
      id="pay-fees"
      className="border-b border-zinc-800/80 bg-[#000000] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-extrabold tracking-widest text-[#FFC46B] uppercase">
            UPI Fee Payment
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#FFC46B] uppercase sm:text-5xl">
            Pay Fees
          </h2>
        </div>

        <div className="mx-auto mt-10 max-w-md rounded-[20px] border-[1.5px] border-[#FFC46B] bg-[#111111] p-6 text-center shadow-[0_0_24px_rgba(255,196,107,0.16)] sm:p-8">
          <div className="mx-auto inline-flex items-center justify-center rounded-xl border border-[#FFC46B]/60 bg-white p-3 shadow-lg sm:p-4">
            <GymImage
              src="/assets/aistudio/IMG_20261215_171947_7196e916.jpg"
              alt="RAV GYM UPI QR Code for fee payment"
              className="h-60 w-60 object-contain sm:h-72 sm:w-72"
              fallbackLabel="Scan to Pay - RAV GYM"
            />
          </div>

          <div className="mt-5 space-y-1">
            <p className="font-display text-2xl font-extrabold tracking-wide text-[#FFC46B] uppercase sm:text-3xl">
              Scan to Pay - RAV GYM
            </p>
            <p className="text-sm font-bold tracking-wider text-white uppercase">
              UPI Accepted
            </p>
          </div>

          <div className="mt-5">
            <label htmlFor="fee-plan-select" className="sr-only">
              Select fee plan
            </label>
            <select
              id="fee-plan-select"
              value={selectedFee}
              onChange={(e) => setSelectedFee(e.target.value)}
              className="w-full rounded-lg border border-[#FFC46B]/60 bg-[#000000] px-3 py-2.5 text-center text-xs font-semibold text-white focus:border-[#FFC46B] focus:outline-none"
            >
              {FEE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.label}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <p className="mt-4 font-display text-xl font-extrabold text-[#FFC46B] tabular-nums sm:text-2xl">
            {selectedFee}
          </p>

          <div className="mt-6">
            <a
              href={whatsappScreenshotHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-iron-shake inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-gradient-to-r from-[#FFC46B] to-[#F59E0B] px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-black hover:brightness-105 active:scale-[0.99] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC46B] sm:text-sm"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Send Payment Screenshot on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
