import {MessageCircle, Phone} from 'lucide-react';
import {GYM_CONTACT} from '../data/gymData';

export function FloatingActions() {
  const whatsappUrl = `https://wa.me/${GYM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hi RAV GYM Gorakhpur! I want to know more about memberships and training.'
  )}`;

  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5"
    >
      <a
        href={GYM_CONTACT.phoneHref}
        aria-label="Call RAV GYM Now"
        className="hover-iron-shake inline-flex h-11 items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/95 px-4 text-xs font-bold text-white shadow-lg backdrop-blur-sm hover:border-yellow-400 hover:text-yellow-400 transition-colors"
      >
        <Phone className="h-4 w-4 text-yellow-400" aria-hidden="true" />
        <span>Call Now</span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with RAV GYM"
        className="hover-iron-shake inline-flex h-11 items-center gap-2 rounded-full bg-emerald-500 px-4 text-xs font-bold text-zinc-950 shadow-lg hover:bg-emerald-400 transition-colors"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
