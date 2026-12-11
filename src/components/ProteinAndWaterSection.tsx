import {FormEvent, useState} from 'react';
import {Droplets, Utensils} from 'lucide-react';

type ProteinGoal = 'Fat Loss' | 'Muscle Gain' | 'Maintenance';

const GOAL_MULTIPLIER: Record<ProteinGoal, number> = {
  'Fat Loss': 1.8,
  'Muscle Gain': 2.0,
  Maintenance: 1.4,
};

const PROTEIN_SOURCES = [
  {name: 'Egg', detail: '~6g protein per whole egg'},
  {name: 'Paneer', detail: '~18g protein per 100g'},
  {name: 'Chicken', detail: '~27g protein per 100g cooked breast'},
  {name: 'Lentils', detail: '~9g protein per 100g cooked'},
];

export function ProteinAndWaterSection() {
  // Protein Calculator state
  const [proteinWeight, setProteinWeight] = useState('70');
  const [proteinGoal, setProteinGoal] = useState<ProteinGoal>('Muscle Gain');
  const [proteinGrams, setProteinGrams] = useState<number>(140);
  const [proteinError, setProteinError] = useState<string | null>(null);

  // Water Intake Calculator state
  const [waterWeight, setWaterWeight] = useState('70');
  const [waterLitres, setWaterLitres] = useState<number>(2.5);
  const [waterError, setWaterError] = useState<string | null>(null);

  const handleCalculateProtein = (e: FormEvent) => {
    e.preventDefault();
    setProteinError(null);
    const kg = Number(proteinWeight);
    if (!Number.isFinite(kg) || kg < 30 || kg > 250) {
      setProteinError('Please enter a valid weight between 30 kg and 250 kg.');
      return;
    }
    setProteinGrams(Math.round(kg * GOAL_MULTIPLIER[proteinGoal]));
  };

  const handleCalculateWater = (e: FormEvent) => {
    e.preventDefault();
    setWaterError(null);
    const kg = Number(waterWeight);
    if (!Number.isFinite(kg) || kg < 30 || kg > 250) {
      setWaterError('Please enter a valid weight between 30 kg and 250 kg.');
      return;
    }
    const litres = Math.round(kg * 0.035 * 10) / 10;
    setWaterLitres(litres);
  };

  return (
    <section
      id="protein-water"
      className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* 3. Protein Calculator */}
          <div
            id="protein-calculator"
            className="flex flex-col justify-between rounded-lg border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center gap-2 text-yellow-400">
                <Utensils className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide">
                  Protein Calculator
                </span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                Daily Protein Calculator
              </h2>

              <form onSubmit={handleCalculateProtein} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="protein-weight"
                      className="block text-xs font-semibold text-zinc-300"
                    >
                      Weight in kg
                    </label>
                    <input
                      id="protein-weight"
                      type="number"
                      min={30}
                      max={250}
                      value={proteinWeight}
                      onChange={(e) => setProteinWeight(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white focus:border-yellow-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="protein-goal"
                      className="block text-xs font-semibold text-zinc-300"
                    >
                      Goal
                    </label>
                    <select
                      id="protein-goal"
                      value={proteinGoal}
                      onChange={(e) => setProteinGoal(e.target.value as ProteinGoal)}
                      className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-yellow-400 focus:outline-none"
                    >
                      <option value="Fat Loss">Fat Loss</option>
                      <option value="Muscle Gain">Muscle Gain</option>
                      <option value="Maintenance">Maintenance</option>
                    </select>
                  </div>
                </div>

                {proteinError && (
                  <p
                    role="alert"
                    className="rounded-md border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200"
                  >
                    {proteinError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-md bg-yellow-400 px-5 py-3 text-sm font-bold text-zinc-950 hover:bg-yellow-300 transition-colors cursor-pointer sm:w-auto"
                >
                  Calculate Protein
                </button>
              </form>

              <div className="mt-6 rounded-md border border-yellow-400/50 bg-zinc-950 p-5">
                <p className="text-xs font-semibold text-zinc-400">
                  Daily Protein Needed
                </p>
                <p className="mt-1 font-display text-4xl font-extrabold text-yellow-400 tabular-nums">
                  {proteinGrams}g Protein / Day
                </p>
                <p className="mt-1.5 text-xs text-zinc-300">
                  Example: 70kg Muscle Gain = 140g Protein Per Day
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-zinc-800 pt-5">
              <p className="text-xs font-semibold text-zinc-300 mb-3">
                Recommended Protein Sources
              </p>
              <div className="grid grid-cols-2 gap-3">
                {PROTEIN_SOURCES.map((source) => (
                  <div
                    key={source.name}
                    className="rounded-md border border-zinc-800 bg-zinc-950/70 px-3.5 py-2.5"
                  >
                    <p className="text-sm font-bold text-yellow-400">
                      {source.name}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-400">{source.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Water Intake Calculator */}
          <div
            id="water-calculator"
            className="flex flex-col justify-between rounded-lg border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center gap-2 text-yellow-400">
                <Droplets className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide">
                  Hydration Calculator
                </span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                Daily Water Intake
              </h2>

              <form onSubmit={handleCalculateWater} className="mt-6 space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="water-weight"
                    className="block text-xs font-semibold text-zinc-300"
                  >
                    Weight in kg
                  </label>
                  <input
                    id="water-weight"
                    type="number"
                    min={30}
                    max={250}
                    value={waterWeight}
                    onChange={(e) => setWaterWeight(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white focus:border-yellow-400 focus:outline-none"
                  />
                </div>

                {waterError && (
                  <p
                    role="alert"
                    className="rounded-md border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200"
                  >
                    {waterError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-md bg-yellow-400 px-5 py-3 text-sm font-bold text-zinc-950 hover:bg-yellow-300 transition-colors cursor-pointer sm:w-auto"
                >
                  Calculate Water
                </button>
              </form>

              <div className="mt-6 rounded-md border border-yellow-400/50 bg-zinc-950 p-5">
                <p className="text-xs font-semibold text-zinc-400">
                  Recommended Daily Water Intake
                </p>
                <p className="mt-1 font-display text-4xl font-extrabold text-yellow-400 tabular-nums">
                  {waterLitres.toFixed(1)} Litres / Day
                </p>
                <p className="mt-1.5 text-xs text-zinc-300 tabular-nums">
                  On workout days: {(waterLitres + 0.5).toFixed(1)} Litres / Day
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-md border border-zinc-800 bg-zinc-950/80 p-4">
              <p className="text-xs font-semibold text-yellow-400">
                Hydration Tip
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-200">
                Drink 500ml extra on workout days
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Proper hydration supports muscle recovery, joint lubrication, and
                workout stamina.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
