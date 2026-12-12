import {useState} from 'react';
import {Dumbbell} from 'lucide-react';
import {GymImage} from './GymImage';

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
  // Exercise Guide filter state
  const [muscleFilter, setMuscleFilter] = useState<MuscleFilter>('All');

  const filteredExercises =
    muscleFilter === 'All'
      ? EXERCISE_LIBRARY
      : EXERCISE_LIBRARY.filter((item) => item.muscleGroup === muscleFilter);

  return (
    <section
      id="exercise-guide"
      className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Exercise Library */}
        <div>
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
