import {FileText} from 'lucide-react';
import {TERMS_AND_CONDITIONS} from '../data/gymData';

export function RulesAndTermsSection() {
  return (
    <section
      id="rules"
      className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
          <div className="flex items-center gap-2 text-yellow-400">
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span className="text-xs font-bold tracking-widest uppercase">
              Membership Policy
            </span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-white">
            Terms &amp; Conditions
          </h2>

          <ul className="mt-6 space-y-3 border-t border-zinc-800 pt-5">
            {TERMS_AND_CONDITIONS.map((term, idx) => (
              <li
                key={term}
                className="flex items-start gap-3 text-sm text-zinc-200"
              >
                <span className="mt-0.5 font-mono text-xs font-bold text-yellow-400 tabular-nums">
                  0{idx + 1}.
                </span>
                <span>{term}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
