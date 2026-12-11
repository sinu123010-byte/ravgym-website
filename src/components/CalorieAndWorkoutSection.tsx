import {FormEvent, useState} from 'react';
import {Calculator, CalendarDays, Dumbbell} from 'lucide-react';
import {GymImage} from './GymImage';

interface CalorieResult {
  maintenance: number;
  fatLoss: number;
  muscleGain: number;
}

const WEEKLY_WORKOUT_DAYS = [
  {day: 'Monday', focus: 'Chest + Triceps', meta: '5 Exercises | 60 Mins', isRest: false},
  {day: 'Tuesday', focus: 'Back + Biceps', meta: '5 Exercises | 60 Mins', isRest: false},
  {day: 'Wednesday', focus: 'Legs + Abs', meta: '5 Exercises | 60 Mins', isRest: false},
  {day: 'Thursday', focus: 'Shoulders + Arms', meta: '5 Exercises | 60 Mins', isRest: false},
  {day: 'Friday', focus: 'Full Body + Cardio', meta: '5 Exercises | 60 Mins', isRest: false},
  {day: 'Saturday', focus: 'Cardio + Core', meta: '5 Exercises | 60 Mins', isRest: false},
  {day: 'Sunday', focus: 'Rest Day', meta: 'Recovery & Stretching', isRest: true},
];

interface ExerciseItem {
  name: string;
  muscleGroup: 'Chest' | 'Legs' | 'Back' | 'Shoulder' | 'Core';
  prescription: string;
  tip: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition: string;
}

const EXERCISE_LIBRARY: ExerciseItem[] = [
  {
    name: 'Bench Press',
    muscleGroup: 'Chest',
    prescription: '4 Sets x 12 Reps',
    tip: 'Keep shoulder blades retracted, feet planted flat, and lower the bar cleanly to mid-chest.',
    imageSrc: '/assets/aistudio/motion_photo_2668151687613812027_17ce4bd9.jpg',
    imageAlt: 'Barbell bench press stations at RAV GYM Gorakhpur',
    objectPosition: 'object-left',
  },
  {
    name: 'Squats',
    muscleGroup: 'Legs',
    prescription: '4 Sets x 12 Reps',
    tip: 'Brace your core, keep chest tall, track knees over toes, and drive smoothly through mid-foot.',
    imageSrc: '/assets/aistudio/motion_photo_419228907756202432_9364bb87.jpg',
    imageAlt: 'Squat rack and leg press training zone at RAV GYM',
    objectPosition: 'object-center',
  },
  {
    name: 'Deadlift',
    muscleGroup: 'Back',
    prescription: '4 Sets x 10 Reps',
    tip: 'Keep the barbell close to your shins, maintain a neutral spine, and lock hips at the top.',
    imageSrc: '/assets/aistudio/IMG-20261211-WA0105_0a8163e3.jpg',
    imageAlt: 'Barbell and plates on the strength floor at RAV GYM',
    objectPosition: 'object-top',
  },
  {
    name: 'Pull Ups',
    muscleGroup: 'Back',
    prescription: '3 Sets x 10 Reps',
    tip: 'Start from a dead hang, pull elbows down toward your ribs, and control the descent.',
    imageSrc: '/assets/aistudio/IMG-20261211-WA0107_0b3d4202.jpg',
    imageAlt: 'Cable and pull-up frame station inside RAV GYM',
    objectPosition: 'object-top',
  },
  {
    name: 'Shoulder Press',
    muscleGroup: 'Shoulder',
    prescription: '4 Sets x 12 Reps',
    tip: 'Keep glutes and abs tight so your lower back stays neutral while pressing overhead.',
    imageSrc: '/assets/aistudio/motion_photo_2668151687613812027_17ce4bd9.jpg',
    imageAlt: 'Overhead pressing benches and machine floor at RAV GYM',
    objectPosition: 'object-right',
  },
  {
    name: 'Plank',
    muscleGroup: 'Core',
    prescription: '3 Sets x 60 Seconds',
    tip: 'Align elbows beneath shoulders, squeeze glutes, and avoid letting hips sag or pike.',
    imageSrc: '/assets/aistudio/motion_photo_419228907756202432_9364bb87.jpg',
    imageAlt: 'Floor mat and core training space inside RAV GYM',
    objectPosition: 'object-left',
  },
];

type MuscleFilter = 'All' | ExerciseItem['muscleGroup'];

const MUSCLE_FILTERS: MuscleFilter[] = ['All', 'Chest', 'Back', 'Legs', 'Shoulder', 'Core'];

export function CalorieAndWorkoutSection() {
  // Calorie Calculator state
  const [age, setAge] = useState('24');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [heightCm, setHeightCm] = useState('172');
  const [weightKg, setWeightKg] = useState('70');
  const [activityFactor, setActivityFactor] = useState('1.55');
  const [calorieError, setCalorieError] = useState<string | null>(null);
  const [calorieResult, setCalorieResult] = useState<CalorieResult>({
    maintenance: 2609,
    fatLoss: 2209,
    muscleGain: 2909,
  });

  // Exercise Guide filter state
  const [muscleFilter, setMuscleFilter] = useState<MuscleFilter>('All');

  const handleCalculateCalories = (e: FormEvent) => {
    e.preventDefault();
    setCalorieError(null);

    const parsedAge = Number(age);
    const parsedHeight = Number(heightCm);
    const parsedWeight = Number(weightKg);
    const parsedActivity = Number(activityFactor);

    if (
      !Number.isFinite(parsedAge) ||
      parsedAge < 12 ||
      parsedAge > 90 ||
      !Number.isFinite(parsedHeight) ||
      parsedHeight < 100 ||
      parsedHeight > 240 ||
      !Number.isFinite(parsedWeight) ||
      parsedWeight < 30 ||
      parsedWeight > 250
    ) {
      setCalorieError('Please enter valid numbers for age, height (cm), and weight (kg).');
      return;
    }

    const baseBmr =
      10 * parsedWeight +
      6.25 * parsedHeight -
      5 * parsedAge +
      (gender === 'male' ? 5 : -161);

    const maintenance = Math.round(baseBmr * parsedActivity);
    setCalorieResult({
      maintenance,
      fatLoss: Math.max(1200, maintenance - 400),
      muscleGain: maintenance + 300,
    });
  };

  const filteredExercises =
    muscleFilter === 'All'
      ? EXERCISE_LIBRARY
      : EXERCISE_LIBRARY.filter((item) => item.muscleGroup === muscleFilter);

  return (
    <section
      id="calorie-calculator"
      className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* 0. Calorie Calculator */}
        <div>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2 text-yellow-400">
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide">
                  Daily Nutrition Baseline
                </span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Calorie Calculator
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-400">
              Estimate your daily maintenance, fat loss, and muscle gain calorie
              targets before starting your diet plan.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleCalculateCalories}
              className="lg:col-span-7 rounded-lg border border-zinc-800 bg-zinc-900/60 p-6"
              noValidate
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                    min={30}
                    max={250}
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white focus:border-yellow-400 focus:outline-none"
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
                    min={100}
                    max={240}
                    value={heightCm}
                    onChange={(e) => setHeightCm(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white focus:border-yellow-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cal-age"
                    className="block text-xs font-semibold text-zinc-300"
                  >
                    Age (Years)
                  </label>
                  <input
                    id="cal-age"
                    type="number"
                    min={12}
                    max={90}
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white focus:border-yellow-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cal-gender"
                    className="block text-xs font-semibold text-zinc-300"
                  >
                    Gender
                  </label>
                  <select
                    id="cal-gender"
                    value={gender}
                    onChange={(e) =>
                      setGender(e.target.value === 'female' ? 'female' : 'male')
                    }
                    className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-yellow-400 focus:outline-none"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="cal-activity"
                    className="block text-xs font-semibold text-zinc-300"
                  >
                    Weekly Activity Level
                  </label>
                  <select
                    id="cal-activity"
                    value={activityFactor}
                    onChange={(e) => setActivityFactor(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-yellow-400 focus:outline-none"
                  >
                    <option value="1.2">Sedentary (Desk work, minimal exercise)</option>
                    <option value="1.375">Lightly Active (1 to 3 workouts per week)</option>
                    <option value="1.55">Moderately Active (4 to 5 workouts per week)</option>
                    <option value="1.725">Very Active (6 workouts per week)</option>
                  </select>
                </div>
              </div>

              {calorieError && (
                <p
                  role="alert"
                  className="mt-4 rounded-md border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200"
                >
                  {calorieError}
                </p>
              )}

              <button
                type="submit"
                className="mt-5 w-full rounded-md bg-yellow-400 px-5 py-3 text-sm font-bold text-zinc-950 hover:bg-yellow-300 transition-colors cursor-pointer sm:w-auto"
              >
                Calculate Calories
              </button>
            </form>

            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              <div className="rounded-lg border border-yellow-400/60 bg-zinc-900 p-5">
                <p className="text-xs font-semibold text-yellow-400">
                  Maintenance Calories
                </p>
                <p className="mt-1 font-display text-4xl font-extrabold text-white tabular-nums">
                  {calorieResult.maintenance} kcal / day
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  Estimated daily intake to maintain current body weight.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-5">
                  <p className="text-xs font-semibold text-zinc-400">Fat Loss Goal</p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-yellow-400 tabular-nums">
                    {calorieResult.fatLoss} kcal
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">Moderate daily deficit</p>
                </div>

                <div className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-5">
                  <p className="text-xs font-semibold text-zinc-400">
                    Muscle Gain Goal
                  </p>
                  <p className="mt-1 font-display text-3xl font-extrabold text-white tabular-nums">
                    {calorieResult.muscleGain} kcal
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">Clean lean surplus</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 1. Weekly Workout Plan */}
        <div id="weekly-workout-plan" className="border-t border-zinc-800 pt-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2 text-yellow-400">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide">
                  Structured 6-Day Training Split
                </span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Weekly Workout Plan
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-400">
              Follow this balanced 6-day split with a dedicated Sunday recovery day
              for consistent strength and fat-loss results.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WEEKLY_WORKOUT_DAYS.slice(0, 6).map((item, index) => (
              <div
                key={item.day}
                className="flex flex-col justify-between rounded-lg border border-zinc-800 bg-zinc-900/60 p-6 hover:border-yellow-400/60 transition-colors duration-150"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-yellow-400 tabular-nums">
                      0{index + 1}. {item.day}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-bold text-white">
                    {item.focus}
                  </h3>
                </div>

                <p className="mt-5 border-t border-zinc-800 pt-4 font-mono text-xs font-semibold text-zinc-300 tabular-nums">
                  {item.meta}
                </p>
              </div>
            ))}
          </div>

          {/* Sunday Rest Day Card */}
          <div className="mt-4 rounded-lg border border-zinc-800 bg-zinc-900/40 p-5 sm:flex sm:items-center sm:justify-between">
            <div>
              <span className="font-mono text-xs font-bold text-yellow-400">
                07. {WEEKLY_WORKOUT_DAYS[6].day}
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-white">
                {WEEKLY_WORKOUT_DAYS[6].focus}
              </h3>
            </div>
            <p className="mt-2 text-sm text-zinc-400 sm:mt-0">
              Full muscle recovery, light walking, hydration, and mobility preparation
              for Monday.
            </p>
          </div>
        </div>

        {/* 2. Exercise Library */}
        <div id="exercise-guide" className="border-t border-zinc-800 pt-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2 text-yellow-400">
                <Dumbbell className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide">
                  Exercise Library
                </span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Exercise Guide
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter exercises by muscle group"
              className="flex flex-wrap gap-2"
            >
              {MUSCLE_FILTERS.map((muscle) => (
                <button
                  key={muscle}
                  type="button"
                  onClick={() => setMuscleFilter(muscle)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    muscleFilter === muscle
                      ? 'bg-yellow-400 text-zinc-950 font-bold'
                      : 'border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-white'
                  }`}
                >
                  {muscle}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredExercises.map((ex) => (
              <article
                key={ex.name}
                className="flex flex-col overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/60"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-zinc-800 bg-zinc-950">
                  <GymImage
                    src={ex.imageSrc}
                    alt={ex.imageAlt}
                    className={`h-full w-full object-cover ${ex.objectPosition}`}
                    fallbackLabel={ex.name}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-yellow-400">
                        {ex.muscleGroup}
                      </span>
                      <span className="font-mono text-xs font-bold text-zinc-200 tabular-nums">
                        {ex.prescription}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white">
                      {ex.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {ex.tip}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
