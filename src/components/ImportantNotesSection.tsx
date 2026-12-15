import {AlertTriangle, ShieldAlert} from 'lucide-react';
import {motion} from 'motion/react';

const IMPORTANT_NOTES = [
  {
    id: 'supplements',
    text: 'All Supplements Available at Wholesale Prices',
    isCritical: false,
  },
  {
    id: 'treadmill',
    text: 'Treadmill Usage Limited to 10 Minutes',
    isCritical: false,
  },
  {
    id: 'towel',
    text: 'No Towel - No Training',
    isCritical: true,
  },
  {
    id: 'duration',
    text: 'Please Avoid Spending More Than 1 Hour 30 Minutes in Gym',
    isCritical: false,
  },
  {
    id: 'risk',
    text: 'Use Equipment & Facilities at Your Own Risk',
    isCritical: false,
  },
];

export function ImportantNotesSection() {
  return (
    <section
      id="important-notes"
      className="border-t border-zinc-800/80 bg-[#000000] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.1}}
          transition={{duration: 0.45, ease: 'easeOut'}}
          className="mx-auto max-w-3xl rounded-2xl border border-[#FFC46B]/50 bg-[#111111] p-6 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <span
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#FFC46B]/70 bg-[#FFC46B]/15 text-[#FFC46B]"
              aria-hidden="true"
            >
              <ShieldAlert className="h-4 w-4" />
            </span>
            <span className="text-xs font-extrabold tracking-widest text-[#FFC46B] uppercase">
              Important Notes
            </span>
          </div>

          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#FFC46B] uppercase sm:text-4xl">
            Gym Rules - Please Read
          </h2>

          <ul className="mt-6 divide-y divide-zinc-800 border-t border-zinc-800">
            {IMPORTANT_NOTES.map((note) => (
              <li
                key={note.id}
                className={`flex items-start gap-3.5 py-4 ${
                  note.isCritical
                    ? 'my-1 rounded-2xl border border-[#FFC46B] bg-[#FFC46B]/10 px-4'
                    : ''
                }`}
              >
                <span
                  className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                    note.isCritical
                      ? 'border-red-500 bg-red-600 text-[#FFC46B]'
                      : 'border-[#FFC46B]/70 bg-[#FFC46B]/15 text-[#FFC46B]'
                  }`}
                  aria-hidden="true"
                >
                  <AlertTriangle className="h-4 w-4" />
                </span>

                <div className="min-w-0 flex-1 flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span
                    className={`text-sm sm:text-base leading-snug break-words ${
                      note.isCritical
                        ? 'font-extrabold text-[#FFC46B]'
                        : 'font-semibold text-white'
                    }`}
                  >
                    {note.text}
                  </span>
                  {note.isCritical && (
                    <span className="rounded bg-red-600 px-2.5 py-0.5 text-[11px] font-extrabold tracking-wider text-white uppercase">
                      Mandatory
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
