import {FormEvent, useState} from 'react';
import {
  Activity,
  ArrowRight,
  Calculator,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import {GYM_CONTACT} from '../data/gymData';

interface BmiCalculatorSectionProps {
  onBookTrial: () => void;
}

interface BmiCategoryInfo {
  label: string;
  message: string;
  textColorClass: string;
  borderColorClass: string;
  badgeBgClass: string;
}

interface BmiResult {
  bmi: number;
  bmiFormatted: string;
  category: BmiCategoryInfo;
  pointerPercent: number;
  summaryText: string;
}

interface CalorieResult {
  maintenance: number;
  fatLoss: number;
  muscleGain: number;
  summaryText: string;
}

const ACTIVITY_OPTIONS = [
  {value: '1.2', label: 'Sedentary (No Exercise)'},
  {value: '1.375', label: 'Light (1-2 days)'},
  {value: '1.55', label: 'Moderate (3-4 days)'},
  {value: '1.725', label: 'Active (5-6 days)'},
  {value: '1.9', label: 'Very Active (Daily + Job)'},
] as const;

function getBmiCategory(bmi: number): BmiCategoryInfo {
  if (bmi < 18.5) {
    return {
      label: 'Underweight',
      message: 'Aapko Muscle Gain + Diet ki zarurat hai',
      textColorClass: 'text-blue-400',
      borderColorClass: 'border-blue-500/50',
      badgeBgClass: 'bg-blue-500/15 border-blue-500/40 text-blue-300',
    };
  }
  if (bmi < 25) {
    return {
      label: 'Healthy / Fit',
      message: 'Great! Aap fit ho, ise maintain karo',
      textColorClass: 'text-emerald-400',
      borderColorClass: 'border-emerald-500/50',
      badgeBgClass: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300',
    };
  }
  if (bmi < 30) {
    return {
      label: 'Overweight',
      message: 'Fat Loss Training shuru karo',
      textColorClass: 'text-orange-400',
      borderColorClass: 'border-orange-500/50',
      badgeBgClass: 'bg-orange-500/15 border-orange-500/40 text-orange-300',
    };
  }
  return {
    label: 'Obese',
    message: 'Abhi Trainer se baat karo, hum plan banayenge',
    textColorClass: 'text-red-400',
    borderColorClass: 'border-red-500/50',
    badgeBgClass: 'bg-red-500/15 border-red-500/40 text-red-300',
  };
}

export function BmiCalculatorSection({onBookTrial}: BmiCalculatorSectionProps) {
  // BMI Calculator State (exact same logic preserved)
  const [heightUnit, setHeightUnit] = useState<'feet' | 'cm'>('feet');
  const [feet, setFeet] = useState('');
  const [inches, setInches] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female'>('Male');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<BmiResult | null>(null);

  // Calorie Calculator State (new side-by-side card)
  const [calWeightKg, setCalWeightKg] = useState('');
  const [calHeightCm, setCalHeightCm] = useState('');
  const [calAge, setCalAge] = useState('');
  const [calGender, setCalGender] = useState<'Male' | 'Female'>('Male');
  const [calActivity, setCalActivity] = useState('1.55');
  const [calErrorMsg, setCalErrorMsg] = useState<string | null>(null);
  const [calResult, setCalResult] = useState<CalorieResult | null>(null);

  const handleCalculateBmi = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const parsedWeight = Number(weightKg);
    let heightMeters = 0;
    let heightDisplay = '';

    if (heightUnit === 'feet') {
      const parsedFeet = feet.trim() === '' ? NaN : Number(feet);
      const parsedInches = inches.trim() === '' ? 0 : Number(inches);

      if (
        !Number.isFinite(parsedFeet) ||
        parsedFeet <= 0 ||
        !Number.isFinite(parsedInches) ||
        parsedInches < 0 ||
        parsedInches >= 12 ||
        !weightKg.trim() ||
        !Number.isFinite(parsedWeight) ||
        parsedWeight <= 0
      ) {
        setErrorMsg('Please enter Height & Weight');
        return;
      }

      const totalInches = parsedFeet * 12 + parsedInches;
      heightMeters = (totalInches * 2.54) / 100;
      heightDisplay = `${parsedFeet} ft ${parsedInches} in`;
    } else {
      const parsedCm = heightCm.trim() === '' ? NaN : Number(heightCm);
      if (
        !Number.isFinite(parsedCm) ||
        parsedCm <= 0 ||
        !weightKg.trim() ||
        !Number.isFinite(parsedWeight) ||
        parsedWeight <= 0
      ) {
        setErrorMsg('Please enter Height & Weight');
        return;
      }

      heightMeters = parsedCm / 100;
      heightDisplay = `${parsedCm} cm`;
    }

    if (heightMeters <= 0) {
      setErrorMsg('Please enter Height & Weight');
      return;
    }

    const rawBmi = parsedWeight / (heightMeters * heightMeters);
    const roundedBmi = Math.round(rawBmi * 10) / 10;
    const clampedForBar = Math.min(40, Math.max(12, roundedBmi));
    const pointerPercent = ((clampedForBar - 12) / (40 - 12)) * 100;
    const category = getBmiCategory(roundedBmi);

    const agePart = age.trim() ? `, Age: ${age.trim()} yrs` : '';
    const summaryText = `Height: ${heightDisplay}, Weight: ${parsedWeight} kg, Gender: ${gender}${agePart}`;

    setResult({
      bmi: roundedBmi,
      bmiFormatted: roundedBmi.toFixed(1),
      category,
      pointerPercent,
      summaryText,
    });
  };

  const handleResetBmi = () => {
    setFeet('');
    setInches('');
    setHeightCm('');
    setWeightKg('');
    setAge('');
    setGender('Male');
    setErrorMsg(null);
    setResult(null);
  };

  const handleCalculateCalories = (e: FormEvent) => {
    e.preventDefault();
    setCalErrorMsg(null);

    const parsedWeight = Number(calWeightKg);
    const parsedHeight = Number(calHeightCm);
    const parsedAge = Number(calAge);
    const factor = Number(calActivity);

    if (
      !calWeightKg.trim() ||
      !calHeightCm.trim() ||
      !calAge.trim() ||
      !Number.isFinite(parsedWeight) ||
      parsedWeight <= 0 ||
      !Number.isFinite(parsedHeight) ||
      parsedHeight <= 0 ||
      !Number.isFinite(parsedAge) ||
      parsedAge <= 0
    ) {
      setCalErrorMsg('Please enter Weight, Height & Age');
      return;
    }

    const baseBmr =
      10 * parsedWeight +
      6.25 * parsedHeight -
      5 * parsedAge +
      (calGender === 'Male' ? 5 : -161);

    const maintenance = Math.round(baseBmr * factor);
    const fatLoss = Math.max(1200, maintenance - 500);
    const muscleGain = maintenance + 500;
    const activityLabel =
      ACTIVITY_OPTIONS.find((opt) => opt.value === calActivity)?.label ??
      calActivity;

    setCalResult({
      maintenance,
      fatLoss,
      muscleGain,
      summaryText: `Weight: ${parsedWeight} kg, Height: ${parsedHeight} cm, Age: ${parsedAge} yrs, Gender: ${calGender}, Activity: ${activityLabel}`,
    });
  };

  const handleResetCalories = () => {
    setCalWeightKg('');
    setCalHeightCm('');
    setCalAge('');
    setCalGender('Male');
    setCalActivity('1.55');
    setCalErrorMsg(null);
    setCalResult(null);
  };

  const whatsappBmiDietHref = result
    ? `https://wa.me/${GYM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
        `Hi RAV GYM! I checked my BMI on your website.\nBMI: ${result.bmiFormatted} (${result.category.label})\n${result.summaryText}\nPlease share my FREE Diet & Workout Plan.`
      )}`
    : `https://wa.me/${GYM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
        'Hi RAV GYM! I want a FREE Diet Plan on WhatsApp.'
      )}`;

  const whatsappCalDietHref = calResult
    ? `https://wa.me/${GYM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
        `Hi RAV GYM! I checked my Daily Calories on your website.\nMaintenance: ${calResult.maintenance} Calories / Day\nFat Loss: ${calResult.fatLoss} Calories / Day\nMuscle Gain: ${calResult.muscleGain} Calories / Day\n${calResult.summaryText}\nPlease share my FREE Diet Plan.`
      )}`
    : `https://wa.me/${GYM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
        'Hi RAV GYM! I want a FREE Diet Plan on WhatsApp.'
      )}`;

  return (
    <section
      id="calorie-calculator"
      className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 text-yellow-400">
            <Activity className="h-4 w-4" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-wide">
              RAV GYM · Free Tools
            </span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Free Fitness Tools
          </h2>
          <p className="mt-3 text-base text-zinc-300">
            Apna BMI aur Daily Calories 10 second me check karo
          </p>
        </div>

        {/* 2 Cards Side-by-Side on Desktop, Stacked on Mobile */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {/* LEFT CARD: BMI Calculator */}
          <div className="flex flex-col rounded-xl border-2 border-yellow-400/80 bg-zinc-900/90 p-6 shadow-xl sm:p-8">
            <div className="mb-6 flex items-center gap-3 border-b border-zinc-800 pb-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-yellow-400/40 bg-yellow-400/10 text-yellow-400">
                <Activity className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-extrabold text-white">
                  BMI Calculator
                </h3>
                <p className="text-xs text-zinc-400">
                  Check your body mass index &amp; fitness category
                </p>
              </div>
            </div>

            <form
              onSubmit={handleCalculateBmi}
              noValidate
              className="flex flex-1 flex-col space-y-5"
            >
              {/* 1. Height with Feet / CM toggle */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-semibold text-zinc-200">
                    Height
                  </label>
                  <div
                    role="group"
                    aria-label="Select height unit"
                    className="inline-flex rounded-md border border-zinc-700 bg-zinc-950 p-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setHeightUnit('feet');
                        setErrorMsg(null);
                      }}
                      className={`rounded px-3 py-1 text-xs font-bold transition-colors cursor-pointer ${
                        heightUnit === 'feet'
                          ? 'bg-yellow-400 text-zinc-950'
                          : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      Feet
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setHeightUnit('cm');
                        setErrorMsg(null);
                      }}
                      className={`rounded px-3 py-1 text-xs font-bold transition-colors cursor-pointer ${
                        heightUnit === 'cm'
                          ? 'bg-yellow-400 text-zinc-950'
                          : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      CM
                    </button>
                  </div>
                </div>

                {heightUnit === 'feet' ? (
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="bmi-feet"
                        className="block text-[11px] font-medium text-zinc-400"
                      >
                        Feet
                      </label>
                      <input
                        id="bmi-feet"
                        type="number"
                        min={1}
                        max={8}
                        value={feet}
                        onChange={(e) => setFeet(e.target.value)}
                        placeholder="e.g. 5"
                        className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-yellow-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="bmi-inches"
                        className="block text-[11px] font-medium text-zinc-400"
                      >
                        Inches
                      </label>
                      <input
                        id="bmi-inches"
                        type="number"
                        min={0}
                        max={11}
                        value={inches}
                        onChange={(e) => setInches(e.target.value)}
                        placeholder="e.g. 8"
                        className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-yellow-400 focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="mt-2">
                    <input
                      id="bmi-cm"
                      type="number"
                      min={50}
                      max={250}
                      value={heightCm}
                      onChange={(e) => setHeightCm(e.target.value)}
                      placeholder="Height in CM (e.g. 173)"
                      aria-label="Height in CM"
                      className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-yellow-400 focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* 2. Weight & 3. Age */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="bmi-weight"
                    className="block text-xs font-semibold text-zinc-200"
                  >
                    Weight (KG)
                  </label>
                  <input
                    id="bmi-weight"
                    type="number"
                    min={15}
                    max={300}
                    step="0.1"
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    placeholder="e.g. 72"
                    className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-yellow-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bmi-age"
                    className="block text-xs font-semibold text-zinc-200"
                  >
                    Age (Years)
                  </label>
                  <input
                    id="bmi-age"
                    type="number"
                    min={10}
                    max={100}
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="e.g. 24"
                    className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-yellow-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* 4. Gender (2 Buttons) */}
              <div>
                <span className="block text-xs font-semibold text-zinc-200">
                  Gender
                </span>
                <div
                  role="group"
                  aria-label="Select gender for BMI"
                  className="mt-1.5 grid grid-cols-2 gap-3"
                >
                  {(['Male', 'Female'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setGender(option)}
                      className={`rounded-md border px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                        gender === option
                          ? 'border-yellow-400 bg-yellow-400 text-zinc-950'
                          : 'border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-zinc-500 hover:text-white'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="rounded-md border border-red-500/50 bg-red-950/50 px-4 py-2.5 text-sm font-semibold text-red-200"
                >
                  {errorMsg}
                </p>
              )}

              <div className="mt-auto pt-2">
                <button
                  type="submit"
                  className="w-full rounded-md bg-yellow-400 px-6 py-3.5 text-base font-extrabold text-zinc-950 hover:bg-yellow-300 active:scale-[0.99] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
                >
                  Calculate My BMI
                </button>
              </div>
            </form>

            {/* BMI Result Card */}
            {result && (
              <div
                className={`mt-7 rounded-xl border ${result.category.borderColorClass} bg-zinc-950 p-5 sm:p-6`}
              >
                <div className="flex flex-col items-center text-center">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Your BMI Score
                  </p>
                  <p
                    className={`mt-1 font-display text-6xl font-extrabold tabular-nums ${result.category.textColorClass}`}
                  >
                    {result.bmiFormatted}
                  </p>

                  <span
                    className={`mt-3 inline-flex items-center rounded-md border px-3.5 py-1 text-sm font-bold ${result.category.badgeBgClass}`}
                  >
                    {result.category.label}
                  </span>

                  <p className="mt-3 text-base font-semibold text-white">
                    {result.category.message}
                  </p>
                </div>

                {/* BMI Scale Bar with Pointer */}
                <div className="mt-7">
                  <div className="relative pt-6">
                    <div
                      style={{left: `${result.pointerPercent}%`}}
                      className="absolute top-0 -translate-x-1/2 flex flex-col items-center"
                    >
                      <span className="rounded bg-yellow-400 px-1.5 py-0.5 font-mono text-[11px] font-bold text-zinc-950 tabular-nums">
                        {result.bmiFormatted}
                      </span>
                      <span
                        className="h-0 w-0 border-x-4 border-t-4 border-x-transparent border-t-yellow-400"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="flex h-3 w-full overflow-hidden rounded-full border border-zinc-800">
                      <div
                        className="w-[23.2%] bg-blue-500"
                        title="Underweight (<18.5)"
                      />
                      <div
                        className="w-[23.2%] bg-emerald-500"
                        title="Healthy / Fit (18.5 - 24.9)"
                      />
                      <div
                        className="w-[17.9%] bg-orange-500"
                        title="Overweight (25 - 29.9)"
                      />
                      <div
                        className="w-[35.7%] bg-red-500"
                        title="Obese (30+)"
                      />
                    </div>

                    <div className="mt-2 grid grid-cols-4 gap-1 text-center text-[10px] font-semibold sm:text-xs">
                      <span className="text-blue-400">&lt;18.5</span>
                      <span className="text-emerald-400">18.5–24.9</span>
                      <span className="text-orange-400">25–29.9</span>
                      <span className="text-red-400">30+</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons Below BMI Result */}
                <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={whatsappBmiDietHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-500 px-4 py-3 text-sm font-bold text-zinc-950 hover:bg-emerald-400 transition-colors text-center"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Get FREE Diet Plan on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={onBookTrial}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-yellow-400 px-4 py-3 text-sm font-bold text-zinc-950 hover:bg-yellow-300 transition-colors cursor-pointer"
                  >
                    <span>Book FREE Trial</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-4 text-center">
                  <button
                    type="button"
                    onClick={handleResetBmi}
                    className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-200 hover:border-yellow-400 hover:text-yellow-400 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Calculate Again</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT CARD: Calorie Calculator */}
          <div className="flex flex-col rounded-xl border-2 border-yellow-400/80 bg-zinc-900/90 p-6 shadow-xl sm:p-8">
            <div className="mb-6 flex items-center gap-3 border-b border-zinc-800 pb-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-yellow-400/40 bg-yellow-400/10 text-yellow-400">
                <Calculator className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-extrabold text-white">
                  Calorie Calculator
                </h3>
                <p className="text-xs text-zinc-400">
                  Estimate daily calories for fat loss or muscle gain
                </p>
              </div>
            </div>

            <form
              onSubmit={handleCalculateCalories}
              noValidate
              className="flex flex-1 flex-col space-y-5"
            >
              {/* 1. Weight (KG) & 2. Height (CM) */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="tool-cal-weight"
                    className="block text-xs font-semibold text-zinc-200"
                  >
                    Weight (KG)
                  </label>
                  <input
                    id="tool-cal-weight"
                    type="number"
                    min={15}
                    max={300}
                    step="0.1"
                    value={calWeightKg}
                    onChange={(e) => setCalWeightKg(e.target.value)}
                    placeholder="e.g. 72"
                    className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-yellow-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="tool-cal-height"
                    className="block text-xs font-semibold text-zinc-200"
                  >
                    Height (CM)
                  </label>
                  <input
                    id="tool-cal-height"
                    type="number"
                    min={50}
                    max={250}
                    value={calHeightCm}
                    onChange={(e) => setCalHeightCm(e.target.value)}
                    placeholder="e.g. 173"
                    className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-yellow-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* 3. Age (Years) */}
              <div>
                <label
                  htmlFor="tool-cal-age"
                  className="block text-xs font-semibold text-zinc-200"
                >
                  Age (Years)
                </label>
                <input
                  id="tool-cal-age"
                  type="number"
                  min={10}
                  max={100}
                  value={calAge}
                  onChange={(e) => setCalAge(e.target.value)}
                  placeholder="e.g. 24"
                  className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-yellow-400 focus:outline-none"
                />
              </div>

              {/* 4. Gender (2 Buttons) */}
              <div>
                <span className="block text-xs font-semibold text-zinc-200">
                  Gender
                </span>
                <div
                  role="group"
                  aria-label="Select gender for calorie calculator"
                  className="mt-1.5 grid grid-cols-2 gap-3"
                >
                  {(['Male', 'Female'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setCalGender(option)}
                      className={`rounded-md border px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                        calGender === option
                          ? 'border-yellow-400 bg-yellow-400 text-zinc-950'
                          : 'border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-zinc-500 hover:text-white'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* 5. Activity Level Dropdown */}
              <div>
                <label
                  htmlFor="tool-cal-activity"
                  className="block text-xs font-semibold text-zinc-200"
                >
                  Activity Level
                </label>
                <select
                  id="tool-cal-activity"
                  value={calActivity}
                  onChange={(e) => setCalActivity(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-yellow-400 focus:outline-none"
                >
                  {ACTIVITY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {calErrorMsg && (
                <p
                  role="alert"
                  className="rounded-md border border-red-500/50 bg-red-950/50 px-4 py-2.5 text-sm font-semibold text-red-200"
                >
                  {calErrorMsg}
                </p>
              )}

              <div className="mt-auto pt-2">
                <button
                  type="submit"
                  className="w-full rounded-md bg-yellow-400 px-6 py-3.5 text-base font-extrabold text-zinc-950 hover:bg-yellow-300 active:scale-[0.99] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
                >
                  Calculate My Calories
                </button>
              </div>
            </form>

            {/* Calorie Result Card */}
            {calResult && (
              <div className="mt-7 rounded-xl border border-yellow-400/50 bg-zinc-950 p-5 sm:p-6">
                <div className="space-y-4">
                  <div className="rounded-lg border border-yellow-400/40 bg-zinc-900 p-4 text-center">
                    <p className="text-xs font-semibold uppercase tracking-wider text-yellow-400">
                      Daily Maintenance Calories
                    </p>
                    <p className="mt-1 font-display text-4xl font-extrabold text-white tabular-nums">
                      {calResult.maintenance} Calories / Day
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-orange-500/40 bg-orange-950/20 p-4">
                      <p className="text-xs font-semibold text-orange-400">
                        For Fat Loss
                      </p>
                      <p className="mt-1 font-mono text-sm font-bold text-white tabular-nums">
                        {calResult.fatLoss} Calories / Day - 500 kam khao
                      </p>
                    </div>

                    <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/20 p-4">
                      <p className="text-xs font-semibold text-emerald-400">
                        For Muscle Gain
                      </p>
                      <p className="mt-1 font-mono text-sm font-bold text-white tabular-nums">
                        {calResult.muscleGain} Calories / Day - 500 zyada khao
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons Below Calorie Result */}
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={whatsappCalDietHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-500 px-4 py-3 text-sm font-bold text-zinc-950 hover:bg-emerald-400 transition-colors text-center"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Get FREE Diet Plan on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={onBookTrial}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-yellow-400 px-4 py-3 text-sm font-bold text-zinc-950 hover:bg-yellow-300 transition-colors cursor-pointer"
                  >
                    <span>Book FREE Trial</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-4 text-center">
                  <button
                    type="button"
                    onClick={handleResetCalories}
                    className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-200 hover:border-yellow-400 hover:text-yellow-400 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Calculate Again</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
