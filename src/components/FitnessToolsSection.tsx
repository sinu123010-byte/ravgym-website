import {FormEvent, useState} from 'react';
import {
  Activity,
  Calculator,
  Dumbbell,
  Droplets,
  Flame,
  MessageCircle,
  Plus,
  RotateCcw,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import {GYM_CONTACT} from '../data/gymData';

type HeightUnit = 'cm' | 'ft';
type Gender = 'Male' | 'Female';
type ActivityMultiplierKey =
  | 'sedentary'
  | 'light'
  | 'moderate'
  | 'active'
  | 'very_active';
type ProteinGoal = 'fat_loss' | 'maintain' | 'muscle_gain';

interface BmiResult {
  bmi: number;
  category: string;
  advice: string;
  colorClass: string;
  badgeBgClass: string;
  markerPercent: number;
}

interface BmrResult {
  bmr: number;
  maintainCalories: number;
  gainMuscleCalories: number;
}

interface CalorieResult {
  maintenance: number;
  fatLoss: number;
  muscleGain: number;
}

interface ProgressEntry {
  id: string;
  date: string;
  weight: string;
  chest: string;
  arms: string;
  waist: string;
}

const ACTIVITY_OPTIONS: Array<{
  key: ActivityMultiplierKey;
  label: string;
  factor: number;
}> = [
  {key: 'sedentary', label: 'Sedentary (No Exercise)', factor: 1.2},
  {key: 'light', label: 'Light (1-2 days / week)', factor: 1.375},
  {key: 'moderate', label: 'Moderate (3-4 days / week)', factor: 1.55},
  {key: 'active', label: 'Active (5-6 days / week)', factor: 1.725},
  {key: 'very_active', label: 'Very Active (Daily + Active Job)', factor: 1.9},
];

const EXERCISE_GUIDE_DATA = [
  {
    id: 'bench-press',
    name: 'Bench Press',
    target: 'Chest, Front Shoulders & Triceps',
    setsReps: '4 Sets × 8–10 Reps',
    cues: [
      'Retract shoulder blades firmly into the bench and plant both feet flat on the floor.',
      'Lower the barbell with control to mid-chest with elbows tucked roughly 45 degrees.',
      'Drive up explosively without bouncing the bar off your chest.',
    ],
    tip: 'Use a spotter or safety pins on heavy top sets.',
  },
  {
    id: 'squats',
    name: 'Squats',
    target: 'Quads, Glutes, Hamstrings & Core',
    setsReps: '4 Sets × 6–10 Reps',
    cues: [
      'Set feet shoulder-width apart with toes slightly flared out and brace your core hard.',
      'Sit hips back and down until thighs reach at least parallel while keeping heels grounded.',
      'Push the floor away evenly through mid-foot and drive knees in line with toes.',
    ],
    tip: 'Keep chest proud and neutral spine throughout every rep.',
  },
  {
    id: 'deadlift',
    name: 'Deadlift',
    target: 'Posterior Chain, Lower/Upper Back & Glutes',
    setsReps: '3 Sets × 5–8 Reps',
    cues: [
      'Stand with bar directly over mid-foot and grip just outside your shins.',
      'Pull slack out of the barbell, flatten your back, and lock lats down before lifting.',
      'Push legs into the floor and bring hips forward to stand tall—never yank with a rounded spine.',
    ],
    tip: 'Reset your brace between reps instead of bouncing plates.',
  },
  {
    id: 'pull-ups',
    name: 'Pull Ups',
    target: 'Lats, Upper Back, Rear Delts & Biceps',
    setsReps: '3–4 Sets × Max Clean Reps',
    cues: [
      'Start from a controlled hang with hands slightly wider than shoulder width.',
      'Pull elbows down toward your pockets while driving chest up toward the bar.',
      'Lower slowly to full arm extension before starting the next rep.',
    ],
    tip: 'Avoid swinging your legs—use assisted bands if building up to strict reps.',
  },
  {
    id: 'shoulder-press',
    name: 'Shoulder Press',
    target: 'Anterior & Lateral Deltoids, Triceps & Core',
    setsReps: '3–4 Sets × 8–12 Reps',
    cues: [
      'Keep forearms vertical under the barbell or dumbbells and squeeze glutes + abs tight.',
      'Press straight overhead until biceps align next to your ears without flaring ribs.',
      'Control the eccentric lowering back to upper-chest / shoulder height.',
    ],
    tip: 'Do not over-arch your lower back as the weights get heavier.',
  },
  {
    id: 'plank',
    name: 'Plank',
    target: 'Deep Core, Abs, Lower Back Stability & Shoulders',
    setsReps: '3 Sets × 45–60 Seconds',
    cues: [
      'Place elbows directly beneath shoulders and form a straight line from head to heels.',
      'Squeeze glutes, quads, and brace abs as if preparing to take a light punch.',
      'Breathe steadily through your nose without letting hips sag or pike upward.',
    ],
    tip: 'Quality tension for 45 seconds beats sloppy 3-minute holds.',
  },
];

const PROTEIN_GOALS: Array<{
  key: ProteinGoal;
  label: string;
  gramsPerKg: number;
  note: string;
}> = [
  {
    key: 'fat_loss',
    label: 'Fat Loss',
    gramsPerKg: 1.8,
    note: 'Higher protein preserves lean muscle while staying in a calorie deficit.',
  },
  {
    key: 'maintain',
    label: 'Maintain / Fitness',
    gramsPerKg: 1.4,
    note: 'Supports recovery, energy, and daily strength maintenance.',
  },
  {
    key: 'muscle_gain',
    label: 'Muscle Gain',
    gramsPerKg: 2.0,
    note: 'Optimal daily target for hypertrophy and heavy progressive overload.',
  },
];

const PROGRESS_STORAGE_KEY = 'rav_gym_progress_logs_v1';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function FitnessToolsSection() {
  // 1. BMI Calculator State
  const [heightUnit, setHeightUnit] = useState<HeightUnit>('cm');
  const [bmiHeightCm, setBmiHeightCm] = useState('');
  const [bmiFeet, setBmiFeet] = useState('');
  const [bmiInches, setBmiInches] = useState('');
  const [bmiWeightKg, setBmiWeightKg] = useState('');
  const [bmiError, setBmiError] = useState<string | null>(null);
  const [bmiResult, setBmiResult] = useState<BmiResult | null>(null);

  // 2. BMR Calculator State
  const [bmrAge, setBmrAge] = useState('');
  const [bmrHeightCm, setBmrHeightCm] = useState('');
  const [bmrWeightKg, setBmrWeightKg] = useState('');
  const [bmrGender, setBmrGender] = useState<Gender>('Male');
  const [bmrError, setBmrError] = useState<string | null>(null);
  const [bmrResult, setBmrResult] = useState<BmrResult | null>(null);

  // 3. Calorie Calculator State
  const [calAge, setCalAge] = useState('');
  const [calHeightCm, setCalHeightCm] = useState('');
  const [calWeightKg, setCalWeightKg] = useState('');
  const [calGender, setCalGender] = useState<Gender>('Male');
  const [calActivity, setCalActivity] =
    useState<ActivityMultiplierKey>('moderate');
  const [calError, setCalError] = useState<string | null>(null);
  const [calResult, setCalResult] = useState<CalorieResult | null>(null);

  // 3. Exercise Guide State
  const [activeExerciseId, setActiveExerciseId] = useState(
    EXERCISE_GUIDE_DATA[0].id
  );

  // 4. Daily Protein Calculator State
  const [proteinWeight, setProteinWeight] = useState('');
  const [proteinGoal, setProteinGoal] = useState<ProteinGoal>('muscle_gain');
  const [proteinError, setProteinError] = useState<string | null>(null);
  const [proteinGrams, setProteinGrams] = useState<number | null>(null);

  // 5. Daily Water Intake State
  const [waterWeight, setWaterWeight] = useState('');
  const [waterError, setWaterError] = useState<string | null>(null);
  const [waterLitres, setWaterLitres] = useState<number | null>(null);

  // 6. Track Your Progress State
  const [progDate, setProgDate] = useState(getTodayIso);
  const [progWeight, setProgWeight] = useState('');
  const [progChest, setProgChest] = useState('');
  const [progArms, setProgArms] = useState('');
  const [progWaist, setProgWaist] = useState('');
  const [progError, setProgError] = useState<string | null>(null);
  const [progressLogs, setProgressLogs] = useState<ProgressEntry[]>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ProgressEntry[]) : [];
    } catch {
      return [];
    }
  });

  // Handlers — 1. BMI
  const handleCalculateBmi = (e: FormEvent) => {
    e.preventDefault();
    setBmiError(null);

    const weight = Number(bmiWeightKg);
    let heightMeters = 0;

    if (heightUnit === 'cm') {
      const cm = Number(bmiHeightCm);
      if (!bmiHeightCm.trim() || Number.isNaN(cm) || cm < 90 || cm > 250) {
        setBmiError('Please enter a valid Height in CM (90 - 250).');
        return;
      }
      heightMeters = cm / 100;
    } else {
      const ft = Number(bmiFeet);
      const inch = bmiInches.trim() ? Number(bmiInches) : 0;
      if (
        !bmiFeet.trim() ||
        Number.isNaN(ft) ||
        Number.isNaN(inch) ||
        ft < 3 ||
        ft > 8 ||
        inch < 0 ||
        inch > 11
      ) {
        setBmiError('Please enter valid Feet (3 - 8) and Inches (0 - 11).');
        return;
      }
      heightMeters = (ft * 12 + inch) * 0.0254;
    }

    if (!bmiWeightKg.trim() || Number.isNaN(weight) || weight < 20 || weight > 250) {
      setBmiError('Please enter a valid Weight in KG (20 - 250).');
      return;
    }

    const bmi = Number((weight / (heightMeters * heightMeters)).toFixed(1));
    const clampedPercent = Math.min(Math.max(((bmi - 12) / 26) * 100, 4), 96);

    if (bmi < 18.5) {
      setBmiResult({
        bmi,
        category: 'Underweight',
        advice: 'Focus on Muscle Gain + Surplus Diet with strength training.',
        colorClass: 'text-sky-400',
        badgeBgClass: 'border-sky-400/50 bg-sky-400/15 text-sky-300',
        markerPercent: clampedPercent,
      });
    } else if (bmi < 25) {
      setBmiResult({
        bmi,
        category: 'Healthy / Fit',
        advice: 'Great! You are in the healthy range—maintain strength & conditioning.',
        colorClass: 'text-emerald-400',
        badgeBgClass: 'border-emerald-400/50 bg-emerald-400/15 text-emerald-300',
        markerPercent: clampedPercent,
      });
    } else if (bmi < 30) {
      setBmiResult({
        bmi,
        category: 'Overweight',
        advice: 'Start structured Fat Loss Training + calorie deficit nutrition.',
        colorClass: 'text-orange-400',
        badgeBgClass: 'border-orange-400/50 bg-orange-400/15 text-orange-300',
        markerPercent: clampedPercent,
      });
    } else {
      setBmiResult({
        bmi,
        category: 'Obese',
        advice: 'Talk to Coach Kushagra Ardhendu today for a guided transformation plan.',
        colorClass: 'text-red-400',
        badgeBgClass: 'border-red-400/50 bg-red-400/15 text-red-300',
        markerPercent: clampedPercent,
      });
    }
  };

  // Handlers — 2. BMR Calculator
  const handleCalculateBmr = (e: FormEvent) => {
    e.preventDefault();
    setBmrError(null);

    const age = Number(bmrAge);
    const height = Number(bmrHeightCm);
    const weight = Number(bmrWeightKg);

    if (
      !bmrAge.trim() ||
      !bmrHeightCm.trim() ||
      !bmrWeightKg.trim() ||
      Number.isNaN(age) ||
      Number.isNaN(height) ||
      Number.isNaN(weight) ||
      age < 12 ||
      age > 90 ||
      height < 100 ||
      height > 250 ||
      weight < 25 ||
      weight > 250
    ) {
      setBmrError('Please enter valid Age, Height (cm), and Weight (kg).');
      return;
    }

    const bmr = Math.round(
      10 * weight + 6.25 * height - 5 * age + (bmrGender === 'Male' ? 5 : -161)
    );
    const maintainCalories = Math.round(bmr * 1.45);
    const gainMuscleCalories = maintainCalories + 450;

    setBmrResult({
      bmr,
      maintainCalories,
      gainMuscleCalories,
    });
  };

  // Handlers — 3. Calorie Calculator
  const handleCalculateCalories = (e: FormEvent) => {
    e.preventDefault();
    setCalError(null);

    const age = Number(calAge);
    const height = Number(calHeightCm);
    const weight = Number(calWeightKg);

    if (
      !calAge.trim() ||
      !calHeightCm.trim() ||
      !calWeightKg.trim() ||
      Number.isNaN(age) ||
      Number.isNaN(height) ||
      Number.isNaN(weight) ||
      age < 12 ||
      age > 90 ||
      height < 100 ||
      height > 250 ||
      weight < 25 ||
      weight > 250
    ) {
      setCalError('Please enter valid Age, Height (cm), and Weight (kg).');
      return;
    }

    const bmr =
      10 * weight +
      6.25 * height -
      5 * age +
      (calGender === 'Male' ? 5 : -161);
    const factor =
      ACTIVITY_OPTIONS.find((item) => item.key === calActivity)?.factor ?? 1.55;
    const maintenance = Math.round(bmr * factor);

    setCalResult({
      maintenance,
      fatLoss: Math.max(1200, maintenance - 500),
      muscleGain: maintenance + 500,
    });
  };

  // Handlers — 4. Protein Calculator
  const handleCalculateProtein = (e: FormEvent) => {
    e.preventDefault();
    setProteinError(null);

    const w = Number(proteinWeight);
    if (!proteinWeight.trim() || Number.isNaN(w) || w < 25 || w > 250) {
      setProteinError('Please enter a valid Weight in KG (25 - 250).');
      return;
    }

    const goalObj =
      PROTEIN_GOALS.find((item) => item.key === proteinGoal) ?? PROTEIN_GOALS[2];
    setProteinGrams(Math.round(w * goalObj.gramsPerKg));
  };

  // Handlers — 5. Water Calculator
  const handleCalculateWater = (e: FormEvent) => {
    e.preventDefault();
    setWaterError(null);

    const w = Number(waterWeight);
    if (!waterWeight.trim() || Number.isNaN(w) || w < 25 || w > 250) {
      setWaterError('Please enter a valid Weight in KG (25 - 250).');
      return;
    }

    setWaterLitres(Number((w * 0.035).toFixed(1)));
  };

  // Handlers — 6. Progress Tracker
  const saveLogsToStorage = (nextLogs: ProgressEntry[]) => {
    setProgressLogs(nextLogs);
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(nextLogs));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSaveProgress = (e: FormEvent) => {
    e.preventDefault();
    setProgError(null);

    if (!progDate || !progWeight.trim()) {
      setProgError('Please enter at least Date and Weight (kg) to save.');
      return;
    }

    const entry: ProgressEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      date: progDate,
      weight: progWeight.trim(),
      chest: progChest.trim() || '-',
      arms: progArms.trim() || '-',
      waist: progWaist.trim() || '-',
    };

    saveLogsToStorage([entry, ...progressLogs]);
    setProgWeight('');
    setProgChest('');
    setProgArms('');
    setProgWaist('');
  };

  const activeExercise =
    EXERCISE_GUIDE_DATA.find((ex) => ex.id === activeExerciseId) ??
    EXERCISE_GUIDE_DATA[0];

  const activeProteinGoalObj =
    PROTEIN_GOALS.find((g) => g.key === proteinGoal) ?? PROTEIN_GOALS[2];

  const buildDietWhatsapp = (contextText: string) =>
    `https://wa.me/${GYM_CONTACT.whatsappNumber}?text=${encodeURIComponent(
      `Hi ${GYM_CONTACT.ownerName} (RAV GYM)! ${contextText}`
    )}`;

  return (
    <section
      id="tools"
      className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-yellow-400 uppercase">
            <Calculator className="h-4 w-4" aria-hidden="true" />
            <span>Free Fitness Tools</span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            FITNESS &amp; NUTRITION TOOLS
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Check your BMI, BMR, daily calories, exercise form, protein, water
            intake, and body measurements in one place.
          </p>
        </div>

        <div className="mt-10 space-y-6">
          {/* ROW A: Tool 1 (BMI), Tool 2 (BMR), Tool 3 (Calorie Calculator) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 items-stretch">
            {/* 01. BMI CALCULATOR */}
            <article className="flex flex-col justify-between rounded-xl border border-yellow-400/60 bg-zinc-900/80 p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-yellow-400 uppercase">
                    01 · BMI Calculator
                  </span>
                  <div className="inline-flex rounded-md border border-zinc-700 bg-zinc-950 p-0.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setHeightUnit('cm')}
                      className={`rounded px-2.5 py-1 font-bold cursor-pointer ${
                        heightUnit === 'cm'
                          ? 'bg-yellow-400 text-zinc-950'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      CM
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeightUnit('ft')}
                      className={`rounded px-2.5 py-1 font-bold cursor-pointer ${
                        heightUnit === 'ft'
                          ? 'bg-yellow-400 text-zinc-950'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      Feet / In
                    </button>
                  </div>
                </div>

                <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                  BMI CALCULATOR
                </h3>

                <form
                  onSubmit={handleCalculateBmi}
                  noValidate
                  className="mt-5 space-y-4"
                >
                  {heightUnit === 'cm' ? (
                    <div>
                      <label
                        htmlFor="bmi-cm"
                        className="block text-xs font-semibold text-zinc-300"
                      >
                        Height (cm)
                      </label>
                      <input
                        id="bmi-cm"
                        type="number"
                        inputMode="decimal"
                        value={bmiHeightCm}
                        onChange={(e) => setBmiHeightCm(e.target.value)}
                        placeholder="e.g. 173"
                        className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                      />
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="bmi-ft"
                          className="block text-xs font-semibold text-zinc-300"
                        >
                          Feet
                        </label>
                        <input
                          id="bmi-ft"
                          type="number"
                          inputMode="numeric"
                          value={bmiFeet}
                          onChange={(e) => setBmiFeet(e.target.value)}
                          placeholder="e.g. 5"
                          className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="bmi-in"
                          className="block text-xs font-semibold text-zinc-300"
                        >
                          Inches
                        </label>
                        <input
                          id="bmi-in"
                          type="number"
                          inputMode="numeric"
                          value={bmiInches}
                          onChange={(e) => setBmiInches(e.target.value)}
                          placeholder="e.g. 8"
                          className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="bmi-weight"
                      className="block text-xs font-semibold text-zinc-300"
                    >
                      Weight (kg)
                    </label>
                    <input
                      id="bmi-weight"
                      type="number"
                      inputMode="decimal"
                      value={bmiWeightKg}
                      onChange={(e) => setBmiWeightKg(e.target.value)}
                      placeholder="e.g. 72"
                      className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                    />
                  </div>

                  {bmiError && (
                    <p
                      role="alert"
                      className="rounded-md border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200"
                    >
                      {bmiError}
                    </p>
                  )}

                  <div className="flex gap-2.5">
                    <button
                      type="submit"
                      className="hover-iron-shake flex-1 rounded-md bg-yellow-400 px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-zinc-950 hover:bg-yellow-300 transition-colors cursor-pointer"
                    >
                      Calculate BMI
                    </button>
                    {bmiResult && (
                      <button
                        type="button"
                        onClick={() => {
                          setBmiHeightCm('');
                          setBmiFeet('');
                          setBmiInches('');
                          setBmiWeightKg('');
                          setBmiResult(null);
                          setBmiError(null);
                        }}
                        className="rounded-md border border-zinc-700 bg-zinc-950 px-3 py-3 text-xs font-semibold text-zinc-300 hover:text-white cursor-pointer"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {bmiResult && (
                <div className="mt-5 rounded-lg border border-zinc-800 bg-zinc-950 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold text-zinc-400 uppercase">
                        Your BMI
                      </p>
                      <p
                        className={`font-mono text-3xl font-extrabold tabular-nums ${bmiResult.colorClass}`}
                      >
                        {bmiResult.bmi}
                      </p>
                    </div>
                    <span
                      className={`rounded border px-2.5 py-1 text-xs font-bold ${bmiResult.badgeBgClass}`}
                    >
                      {bmiResult.category}
                    </span>
                  </div>

                  {/* BMI Scale Bar */}
                  <div className="relative mt-3 h-2.5 w-full overflow-hidden rounded-full bg-zinc-800">
                    <div className="grid h-full w-full grid-cols-4">
                      <div className="bg-sky-500/80" />
                      <div className="bg-emerald-500/80" />
                      <div className="bg-orange-500/80" />
                      <div className="bg-red-500/80" />
                    </div>
                    <span
                      style={{left: `${bmiResult.markerPercent}%`}}
                      className="absolute top-0 h-full w-1.5 -translate-x-1/2 bg-white shadow"
                    />
                  </div>

                  <p className="mt-2.5 text-xs text-zinc-300">
                    {bmiResult.advice}
                  </p>

                  <a
                    href={buildDietWhatsapp(
                      `My BMI is ${bmiResult.bmi} (${bmiResult.category}). Please guide me with a workout & diet plan.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-iron-shake mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-500 px-4 py-2.5 text-xs font-bold text-zinc-950 hover:bg-emerald-400 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Get Diet Plan on WhatsApp
                  </a>
                </div>
              )}
            </article>

            {/* 02. BMR CALCULATOR */}
            <article className="flex flex-col justify-between rounded-xl border border-yellow-400/60 bg-zinc-900/80 p-6 sm:p-7">
              <div>
                <span className="font-mono text-xs font-bold text-yellow-400 uppercase">
                  02 · BMR Calculator
                </span>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                  BMR CALCULATOR
                </h3>

                <form
                  onSubmit={handleCalculateBmr}
                  noValidate
                  className="mt-5 space-y-4"
                >
                  <div className="grid grid-cols-2 gap-2.5">
                    {(['Male', 'Female'] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setBmrGender(g)}
                        aria-pressed={bmrGender === g}
                        className={`rounded-md py-2 text-xs font-bold cursor-pointer ${
                          bmrGender === g
                            ? 'bg-yellow-400 text-zinc-950'
                            : 'border border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-yellow-400/60'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label
                        htmlFor="bmr-age"
                        className="block text-xs font-semibold text-zinc-300"
                      >
                        Age
                      </label>
                      <input
                        id="bmr-age"
                        type="number"
                        inputMode="numeric"
                        value={bmrAge}
                        onChange={(e) => setBmrAge(e.target.value)}
                        placeholder="24"
                        className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="bmr-height"
                        className="block text-xs font-semibold text-zinc-300"
                      >
                        Height (cm)
                      </label>
                      <input
                        id="bmr-height"
                        type="number"
                        inputMode="decimal"
                        value={bmrHeightCm}
                        onChange={(e) => setBmrHeightCm(e.target.value)}
                        placeholder="175"
                        className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="bmr-weight"
                        className="block text-xs font-semibold text-zinc-300"
                      >
                        Weight (kg)
                      </label>
                      <input
                        id="bmr-weight"
                        type="number"
                        inputMode="decimal"
                        value={bmrWeightKg}
                        onChange={(e) => setBmrWeightKg(e.target.value)}
                        placeholder="72"
                        className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  {bmrError && (
                    <p
                      role="alert"
                      className="rounded-md border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200"
                    >
                      {bmrError}
                    </p>
                  )}

                  <div className="flex gap-2.5">
                    <button
                      type="submit"
                      className="hover-iron-shake flex-1 rounded-md bg-yellow-400 px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-zinc-950 hover:bg-yellow-300 transition-colors cursor-pointer"
                    >
                      Calculate BMR
                    </button>
                    {bmrResult && (
                      <button
                        type="button"
                        onClick={() => {
                          setBmrAge('');
                          setBmrHeightCm('');
                          setBmrWeightKg('');
                          setBmrResult(null);
                          setBmrError(null);
                        }}
                        className="rounded-md border border-zinc-700 bg-zinc-950 px-3 py-3 text-xs font-semibold text-zinc-300 hover:text-white cursor-pointer"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {bmrResult && (
                <div className="mt-5 rounded-lg border border-zinc-800 bg-zinc-950 p-4">
                  <dl className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded bg-zinc-900 p-2.5">
                      <dt className="text-[11px] text-zinc-400">BMR / day</dt>
                      <dd className="mt-0.5 font-mono text-base font-extrabold text-yellow-400 tabular-nums">
                        {bmrResult.bmr}
                      </dd>
                    </div>
                    <div className="rounded bg-zinc-900 p-2.5">
                      <dt className="text-[11px] text-zinc-400">Maintain</dt>
                      <dd className="mt-0.5 font-mono text-base font-extrabold text-emerald-400 tabular-nums">
                        {bmrResult.maintainCalories}
                      </dd>
                    </div>
                    <div className="rounded bg-zinc-900 p-2.5">
                      <dt className="text-[11px] text-zinc-400">Gain Muscle</dt>
                      <dd className="mt-0.5 font-mono text-base font-extrabold text-white tabular-nums">
                        {bmrResult.gainMuscleCalories}
                      </dd>
                    </div>
                  </dl>
                </div>
              )}
            </article>

            {/* 03. CALORIE CALCULATOR */}
            <article className="flex flex-col justify-between rounded-xl border border-yellow-400/60 bg-zinc-900/80 p-6 sm:p-7">
              <div>
                <span className="font-mono text-xs font-bold text-yellow-400 uppercase">
                  03 · Calorie Calculator
                </span>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                  CALORIE CALCULATOR
                </h3>

                <form
                  onSubmit={handleCalculateCalories}
                  noValidate
                  className="mt-5 space-y-4"
                >
                  <div className="grid grid-cols-2 gap-2.5">
                    {(['Male', 'Female'] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setCalGender(g)}
                        aria-pressed={calGender === g}
                        className={`rounded-md py-2 text-xs font-bold cursor-pointer ${
                          calGender === g
                            ? 'bg-yellow-400 text-zinc-950'
                            : 'border border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-yellow-400/60'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label
                        htmlFor="cal-age"
                        className="block text-xs font-semibold text-zinc-300"
                      >
                        Age
                      </label>
                      <input
                        id="cal-age"
                        type="number"
                        inputMode="numeric"
                        value={calAge}
                        onChange={(e) => setCalAge(e.target.value)}
                        placeholder="24"
                        className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cal-height"
                        className="block text-xs font-semibold text-zinc-300"
                      >
                        Height (cm)
                      </label>
                      <input
                        id="cal-height"
                        type="number"
                        inputMode="decimal"
                        value={calHeightCm}
                        onChange={(e) => setCalHeightCm(e.target.value)}
                        placeholder="175"
                        className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cal-weight"
                        className="block text-xs font-semibold text-zinc-300"
                      >
                        Weight (kg)
                      </label>
                      <input
                        id="cal-weight"
                        type="number"
                        inputMode="decimal"
                        value={calWeightKg}
                        onChange={(e) => setCalWeightKg(e.target.value)}
                        placeholder="72"
                        className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cal-activity"
                      className="block text-xs font-semibold text-zinc-300"
                    >
                      Activity Level
                    </label>
                    <select
                      id="cal-activity"
                      value={calActivity}
                      onChange={(e) =>
                        setCalActivity(e.target.value as ActivityMultiplierKey)
                      }
                      className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-white focus:border-yellow-400 focus:outline-none"
                    >
                      {ACTIVITY_OPTIONS.map((opt) => (
                        <option key={opt.key} value={opt.key}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {calError && (
                    <p
                      role="alert"
                      className="rounded-md border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200"
                    >
                      {calError}
                    </p>
                  )}

                  <div className="flex gap-2.5">
                    <button
                      type="submit"
                      className="hover-iron-shake flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-yellow-400 px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-zinc-950 hover:bg-yellow-300 transition-colors cursor-pointer"
                    >
                      <Flame className="h-4 w-4" aria-hidden="true" />
                      Calculate Calories
                    </button>
                    {calResult && (
                      <button
                        type="button"
                        onClick={() => {
                          setCalAge('');
                          setCalHeightCm('');
                          setCalWeightKg('');
                          setCalResult(null);
                          setCalError(null);
                        }}
                        className="rounded-md border border-zinc-700 bg-zinc-950 px-3 py-3 text-xs font-semibold text-zinc-300 hover:text-white cursor-pointer"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {calResult && (
                <div className="mt-5 rounded-lg border border-zinc-800 bg-zinc-950 p-4">
                  <dl className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded bg-zinc-900 p-2.5">
                      <dt className="text-[11px] text-zinc-400">Maintain</dt>
                      <dd className="mt-0.5 font-mono text-base font-extrabold text-yellow-400 tabular-nums">
                        {calResult.maintenance}
                      </dd>
                    </div>
                    <div className="rounded bg-zinc-900 p-2.5">
                      <dt className="text-[11px] text-zinc-400">Fat Loss</dt>
                      <dd className="mt-0.5 font-mono text-base font-extrabold text-emerald-400 tabular-nums">
                        {calResult.fatLoss}
                      </dd>
                    </div>
                    <div className="rounded bg-zinc-900 p-2.5">
                      <dt className="text-[11px] text-zinc-400">Muscle Gain</dt>
                      <dd className="mt-0.5 font-mono text-base font-extrabold text-white tabular-nums">
                        {calResult.muscleGain}
                      </dd>
                    </div>
                  </dl>

                  <a
                    href={buildDietWhatsapp(
                      `My Maintenance Calories are ${calResult.maintenance} kcal/day (Fat Loss: ${calResult.fatLoss}, Muscle Gain: ${calResult.muscleGain}). Please help me with a diet plan.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-iron-shake mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-500 px-4 py-2.5 text-xs font-bold text-zinc-950 hover:bg-emerald-400 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Ask {GYM_CONTACT.ownerName} for Diet Plan
                  </a>
                </div>
              )}
            </article>
          </div>

          {/* ROW B: Tool 4 (Exercise Guide) */}
          <article className="rounded-xl border border-zinc-800 bg-zinc-900/75 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <span className="font-mono text-xs font-bold text-yellow-400 uppercase">
                  04 · Exercise Guide
                </span>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  EXERCISE GUIDE — FORM &amp; TECHNIQUE
                </h3>
              </div>

              <div
                role="tablist"
                aria-label="Exercise Guide selector"
                className="flex flex-wrap gap-2"
              >
                {EXERCISE_GUIDE_DATA.map((exercise) => (
                  <button
                    key={exercise.id}
                    type="button"
                    role="tab"
                    aria-selected={activeExercise.id === exercise.id}
                    onClick={() => setActiveExerciseId(exercise.id)}
                    className={`rounded-md px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
                      activeExercise.id === exercise.id
                        ? 'bg-yellow-400 text-zinc-950'
                        : 'border border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-yellow-400/60 hover:text-white'
                    }`}
                  >
                    {exercise.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 rounded-lg border border-zinc-800 bg-zinc-950/85 p-5 lg:grid-cols-12">
              <div className="lg:col-span-4 border-b border-zinc-800 pb-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-yellow-400/40 bg-yellow-400/10 text-yellow-400">
                  <Dumbbell className="h-5 w-5" aria-hidden="true" />
                </div>
                <h4 className="mt-3 font-display text-2xl font-extrabold text-white">
                  {activeExercise.name}
                </h4>
                <p className="mt-1 text-xs font-semibold text-yellow-400">
                  Target: {activeExercise.target}
                </p>
                <p className="mt-2 font-mono text-xs font-bold text-zinc-300">
                  Recommended: {activeExercise.setsReps}
                </p>
                <p className="mt-3 rounded border border-yellow-400/30 bg-yellow-400/10 px-3 py-2 text-xs text-yellow-200">
                  Coach Tip: {activeExercise.tip}
                </p>
              </div>

              <div className="lg:col-span-8">
                <p className="text-xs font-bold tracking-wider text-zinc-400 uppercase">
                  Key Form Cues
                </p>
                <ul className="mt-3 space-y-3">
                  {activeExercise.cues.map((cue, idx) => (
                    <li
                      key={cue}
                      className="flex items-start gap-3 text-sm text-zinc-200"
                    >
                      <span className="mt-0.5 font-mono text-xs font-bold text-yellow-400">
                        0{idx + 1}.
                      </span>
                      <span>{cue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          {/* ROW C: Tool 5 (Daily Protein Calculator) & Tool 6 (Daily Water Intake) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 items-stretch">
            {/* 05. DAILY PROTEIN CALCULATOR */}
            <article className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/75 p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-2 text-yellow-400">
                  <Activity className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold uppercase">
                    05 · Daily Protein Calculator
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                  DAILY PROTEIN CALCULATOR
                </h3>

                <form
                  onSubmit={handleCalculateProtein}
                  noValidate
                  className="mt-5 space-y-4"
                >
                  <div>
                    <label
                      htmlFor="protein-weight"
                      className="block text-xs font-semibold text-zinc-300"
                    >
                      Body Weight (kg)
                    </label>
                    <input
                      id="protein-weight"
                      type="number"
                      inputMode="decimal"
                      value={proteinWeight}
                      onChange={(e) => setProteinWeight(e.target.value)}
                      placeholder="e.g. 70"
                      className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-zinc-300">
                      Fitness Goal
                    </span>
                    <div className="mt-1.5 grid grid-cols-3 gap-2">
                      {PROTEIN_GOALS.map((g) => (
                        <button
                          key={g.key}
                          type="button"
                          onClick={() => setProteinGoal(g.key)}
                          className={`rounded-md px-2.5 py-2 text-xs font-bold cursor-pointer ${
                            proteinGoal === g.key
                              ? 'bg-yellow-400 text-zinc-950'
                              : 'border border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-yellow-400/60'
                          }`}
                        >
                          {g.label}
                        </button>
                      ))}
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
                    className="hover-iron-shake w-full rounded-md bg-yellow-400 px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-zinc-950 hover:bg-yellow-300 transition-colors cursor-pointer"
                  >
                    Calculate Protein (g/day)
                  </button>
                </form>
              </div>

              {proteinGrams !== null && (
                <div className="mt-5 rounded-lg border border-yellow-400/40 bg-zinc-950 p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold text-zinc-400 uppercase">
                        Daily Protein Target
                      </p>
                      <p className="font-mono text-3xl font-extrabold text-yellow-400 tabular-nums">
                        {proteinGrams} g / day
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] text-zinc-400">Per Meal (×4)</p>
                      <p className="font-mono text-lg font-bold text-white tabular-nums">
                        ~{Math.round(proteinGrams / 4)} g
                      </p>
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-zinc-300">
                    {activeProteinGoalObj.note}
                  </p>
                </div>
              )}
            </article>

            {/* 06. DAILY WATER INTAKE */}
            <article className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/75 p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-2 text-yellow-400">
                  <Droplets className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold uppercase">
                    06 · Daily Water Intake
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
                  DAILY WATER INTAKE
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  Stay hydrated during heavy lifting sets and cardio sessions.
                </p>

                <form
                  onSubmit={handleCalculateWater}
                  noValidate
                  className="mt-5 space-y-4"
                >
                  <div>
                    <label
                      htmlFor="water-weight"
                      className="block text-xs font-semibold text-zinc-300"
                    >
                      Body Weight (kg)
                    </label>
                    <input
                      id="water-weight"
                      type="number"
                      inputMode="decimal"
                      value={waterWeight}
                      onChange={(e) => setWaterWeight(e.target.value)}
                      placeholder="e.g. 72"
                      className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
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
                    className="hover-iron-shake w-full rounded-md bg-yellow-400 px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-zinc-950 hover:bg-yellow-300 transition-colors cursor-pointer"
                  >
                    Calculate Water (Litres/day)
                  </button>
                </form>
              </div>

              {waterLitres !== null && (
                <div className="mt-5 rounded-lg border border-yellow-400/40 bg-zinc-950 p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold text-zinc-400 uppercase">
                        Daily Water Goal
                      </p>
                      <p className="font-mono text-3xl font-extrabold text-yellow-400 tabular-nums">
                        {waterLitres} L / day
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] text-zinc-400">Gym Day (+500ml)</p>
                      <p className="font-mono text-lg font-bold text-white tabular-nums">
                        {(waterLitres + 0.5).toFixed(1)} L
                      </p>
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-zinc-300">
                    Approx. {Math.round((waterLitres * 1000) / 250)} glasses
                    (250 ml each) spread through the day.
                  </p>
                </div>
              )}
            </article>
          </div>

          {/* ROW D: Tool 7 (Track Your Progress) */}
          <article className="rounded-xl border border-zinc-800 bg-zinc-900/75 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-yellow-400">
                  <TrendingUp className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold uppercase">
                    07 · Track Your Progress
                  </span>
                </div>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  TRACK YOUR PROGRESS
                </h3>
              </div>

              {progressLogs.length > 0 && (
                <button
                  type="button"
                  onClick={() => saveLogsToStorage([])}
                  className="self-start rounded-md border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:border-red-500/60 hover:text-red-300 cursor-pointer"
                >
                  Clear All Entries
                </button>
              )}
            </div>

            <form
              onSubmit={handleSaveProgress}
              noValidate
              className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6 items-end"
            >
              <div>
                <label
                  htmlFor="prog-date"
                  className="block text-xs font-semibold text-zinc-300"
                >
                  Date
                </label>
                <input
                  id="prog-date"
                  type="date"
                  value={progDate}
                  onChange={(e) => setProgDate(e.target.value)}
                  className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2.5 font-mono text-xs text-white focus:border-yellow-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="prog-weight"
                  className="block text-xs font-semibold text-zinc-300"
                >
                  Weight (kg)
                </label>
                <input
                  id="prog-weight"
                  type="number"
                  step="0.1"
                  inputMode="decimal"
                  value={progWeight}
                  onChange={(e) => setProgWeight(e.target.value)}
                  placeholder="e.g. 74.5"
                  className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="prog-chest"
                  className="block text-xs font-semibold text-zinc-300"
                >
                  Chest (in)
                </label>
                <input
                  id="prog-chest"
                  type="number"
                  step="0.1"
                  inputMode="decimal"
                  value={progChest}
                  onChange={(e) => setProgChest(e.target.value)}
                  placeholder="e.g. 40"
                  className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="prog-arms"
                  className="block text-xs font-semibold text-zinc-300"
                >
                  Arms (in)
                </label>
                <input
                  id="prog-arms"
                  type="number"
                  step="0.1"
                  inputMode="decimal"
                  value={progArms}
                  onChange={(e) => setProgArms(e.target.value)}
                  placeholder="e.g. 15"
                  className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="prog-waist"
                  className="block text-xs font-semibold text-zinc-300"
                >
                  Waist (in)
                </label>
                <input
                  id="prog-waist"
                  type="number"
                  step="0.1"
                  inputMode="decimal"
                  value={progWaist}
                  onChange={(e) => setProgWaist(e.target.value)}
                  placeholder="e.g. 32"
                  className="mt-1 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="hover-iron-shake inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-yellow-400 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-zinc-950 hover:bg-yellow-300 transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Save Entry
              </button>
            </form>

            {progError && (
              <p
                role="alert"
                className="mt-3 rounded-md border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200"
              >
                {progError}
              </p>
            )}

            {/* Saved Progress List */}
            {progressLogs.length > 0 ? (
              <div className="mt-6 overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-zinc-800 bg-zinc-900/90 text-zinc-400 uppercase">
                    <tr>
                      <th className="px-4 py-3">Date</th>
                      <th className="px-4 py-3">Weight</th>
                      <th className="px-4 py-3">Chest</th>
                      <th className="px-4 py-3">Arms</th>
                      <th className="px-4 py-3">Waist</th>
                      <th className="px-4 py-3 text-right">Remove</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/80 text-zinc-200 font-mono">
                    {progressLogs.map((entry) => (
                      <tr key={entry.id}>
                        <td className="px-4 py-3 whitespace-nowrap">{entry.date}</td>
                        <td className="px-4 py-3 font-bold text-yellow-400 whitespace-nowrap">
                          {entry.weight} kg
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          {entry.chest === '-' ? '-' : `${entry.chest} in`}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          {entry.arms === '-' ? '-' : `${entry.arms} in`}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          {entry.waist === '-' ? '-' : `${entry.waist} in`}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              saveLogsToStorage(
                                progressLogs.filter((item) => item.id !== entry.id)
                              )
                            }
                            aria-label={`Delete entry from ${entry.date}`}
                            className="inline-flex items-center justify-center rounded p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="mt-5 rounded-lg border border-dashed border-zinc-800 bg-zinc-950/60 px-4 py-4 text-center text-xs text-zinc-400">
                No entries saved yet. Log your Date, Weight, Chest, Arms &amp;
                Waist above to start tracking your progress.
              </p>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
