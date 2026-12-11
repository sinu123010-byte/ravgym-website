import {FormEvent, useCallback, useEffect, useRef, useState} from 'react';
import {Activity, Pause, Play, RotateCcw, Timer, Trash2} from 'lucide-react';

interface ProgressEntry {
  id: string;
  date: string;
  weightKg: string;
  chestIn: string;
  waistIn: string;
}

const PROGRESS_STORAGE_KEY = 'rav_gym_progress_tracker_v1';

const TIMER_PRESETS = [
  {seconds: 30, label: '30 Sec (Between Sets)'},
  {seconds: 60, label: '60 Sec (Normal)'},
  {seconds: 90, label: '90 Sec (Heavy Lift)'},
];

function playBeepSound() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext?: typeof AudioContext})
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const beepTimes = [0, 0.22, 0.44];
    beepTimes.forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime + offset);
      gain.gain.setValueAtTime(0.25, ctx.currentTime + offset);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + offset + 0.16
      );
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + offset);
      osc.stop(ctx.currentTime + offset + 0.17);
    });
  } catch {
    // Ignore audio context restriction errors
  }
}

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function TimerAndProgressSection() {
  // Rest Timer state
  const [selectedPreset, setSelectedPreset] = useState(60);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [finishedAlert, setFinishedAlert] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isRunning) {
      clearTimer();
      return;
    }

    intervalRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearTimer();
          setIsRunning(false);
          setFinishedAlert(true);
          playBeepSound();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearTimer();
  }, [isRunning, clearTimer]);

  const handleSelectPreset = (sec: number) => {
    clearTimer();
    setIsRunning(false);
    setFinishedAlert(false);
    setSelectedPreset(sec);
    setSecondsLeft(sec);
  };

  const handleStartPause = () => {
    setFinishedAlert(false);
    if (isRunning) {
      setIsRunning(false);
      return;
    }
    if (secondsLeft === 0) {
      setSecondsLeft(selectedPreset);
    }
    setIsRunning(true);
  };

  const handleReset = () => {
    clearTimer();
    setIsRunning(false);
    setFinishedAlert(false);
    setSecondsLeft(0);
  };

  // Progress Tracker state
  const todayIso = new Date().toISOString().split('T')[0];
  const [entryDate, setEntryDate] = useState(todayIso);
  const [entryWeight, setEntryWeight] = useState('');
  const [entryChest, setEntryChest] = useState('');
  const [entryWaist, setEntryWaist] = useState('');
  const [progressError, setProgressError] = useState<string | null>(null);
  const [entries, setEntries] = useState<ProgressEntry[]>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ProgressEntry[]) : [];
    } catch {
      return [];
    }
  });

  const persistEntries = (updated: ProgressEntry[]) => {
    setEntries(updated);
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSaveProgress = (e: FormEvent) => {
    e.preventDefault();
    setProgressError(null);

    const w = Number(entryWeight);
    const c = Number(entryChest);
    const wa = Number(entryWaist);

    if (!entryDate) {
      setProgressError('Please choose a valid date.');
      return;
    }
    if (
      !entryWeight.trim() ||
      !Number.isFinite(w) ||
      w < 25 ||
      w > 250 ||
      !entryChest.trim() ||
      !Number.isFinite(c) ||
      c < 20 ||
      c > 70 ||
      !entryWaist.trim() ||
      !Number.isFinite(wa) ||
      wa < 18 ||
      wa > 70
    ) {
      setProgressError(
        'Please enter valid measurements for Weight (kg), Chest (inches), and Waist (inches).'
      );
      return;
    }

    const newEntry: ProgressEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      date: entryDate,
      weightKg: w.toFixed(1),
      chestIn: c.toFixed(1),
      waistIn: wa.toFixed(1),
    };

    persistEntries([newEntry, ...entries]);
    setEntryWeight('');
    setEntryChest('');
    setEntryWaist('');
  };

  const handleDeleteEntry = (id: string) => {
    persistEntries(entries.filter((item) => item.id !== id));
  };

  return (
    <section
      id="timer-progress"
      className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 5. Rest Timer */}
          <div
            id="rest-timer"
            className="lg:col-span-5 flex flex-col justify-between rounded-lg border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center gap-2 text-yellow-400">
                <Timer className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide">
                  Set Recovery Countdown
                </span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                Rest Timer
              </h2>

              {/* Big Timer Display */}
              <div className="mt-6 rounded-lg border border-zinc-800 bg-zinc-950 py-8 text-center">
                <p
                  aria-live="polite"
                  className="font-mono text-6xl font-bold tracking-tight text-yellow-400 tabular-nums sm:text-7xl"
                >
                  {formatTime(secondsLeft)}
                </p>
                <p className="mt-2 text-xs font-medium text-zinc-400">
                  {finishedAlert
                    ? 'Rest complete — start your next set.'
                    : isRunning
                    ? 'Counting down...'
                    : `Selected preset: ${selectedPreset} Seconds`}
                </p>
              </div>

              {/* Preset Buttons */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                {TIMER_PRESETS.map((preset) => (
                  <button
                    key={preset.seconds}
                    type="button"
                    onClick={() => handleSelectPreset(preset.seconds)}
                    className={`rounded-md px-4 py-2.5 text-xs font-bold transition-colors duration-150 cursor-pointer ${
                      selectedPreset === preset.seconds && secondsLeft === preset.seconds
                        ? 'bg-yellow-400 text-zinc-950'
                        : 'border border-zinc-800 bg-zinc-950 text-zinc-200 hover:border-yellow-400/60 hover:text-yellow-400'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Start & Reset Controls */}
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-zinc-800 pt-5">
              <button
                type="button"
                onClick={handleStartPause}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-yellow-400 px-4 py-3 text-sm font-bold text-zinc-950 hover:bg-yellow-300 transition-colors cursor-pointer"
              >
                {isRunning ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    <span>Start</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-700 bg-zinc-950 px-4 py-3 text-sm font-semibold text-white hover:border-yellow-400 hover:text-yellow-400 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* 6. Progress Tracker */}
          <div
            id="progress-tracker"
            className="lg:col-span-7 flex flex-col justify-between rounded-lg border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center gap-2 text-yellow-400">
                <Activity className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide">
                  Body Measurement Log
                </span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                Track Your Progress
              </h2>

              <form onSubmit={handleSaveProgress} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="progress-date"
                      className="block text-xs font-semibold text-zinc-300"
                    >
                      Date
                    </label>
                    <input
                      id="progress-date"
                      type="date"
                      value={entryDate}
                      onChange={(e) => setEntryDate(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white focus:border-yellow-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="progress-weight"
                      className="block text-xs font-semibold text-zinc-300"
                    >
                      Weight in kg
                    </label>
                    <input
                      id="progress-weight"
                      type="number"
                      step="0.1"
                      placeholder="e.g. 72.5"
                      value={entryWeight}
                      onChange={(e) => setEntryWeight(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="progress-chest"
                      className="block text-xs font-semibold text-zinc-300"
                    >
                      Chest in inches
                    </label>
                    <input
                      id="progress-chest"
                      type="number"
                      step="0.1"
                      placeholder="e.g. 39.5"
                      value={entryChest}
                      onChange={(e) => setEntryChest(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="progress-waist"
                      className="block text-xs font-semibold text-zinc-300"
                    >
                      Waist in inches
                    </label>
                    <input
                      id="progress-waist"
                      type="number"
                      step="0.1"
                      placeholder="e.g. 32.0"
                      value={entryWaist}
                      onChange={(e) => setEntryWaist(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder-zinc-500 focus:border-yellow-400 focus:outline-none"
                    />
                  </div>
                </div>

                {progressError && (
                  <p
                    role="alert"
                    className="rounded-md border border-red-500/40 bg-red-950/40 px-3 py-2 text-xs text-red-200"
                  >
                    {progressError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="rounded-md bg-yellow-400 px-5 py-3 text-sm font-bold text-zinc-950 hover:bg-yellow-300 transition-colors cursor-pointer"
                  >
                    Save Progress
                  </button>
                  <p className="text-xs text-zinc-400">
                    Your data will be saved on your device
                  </p>
                </div>
              </form>
            </div>

            {/* Saved Entries List */}
            <div className="mt-6 border-t border-zinc-800 pt-5">
              <p className="text-xs font-semibold text-zinc-300 mb-3">
                Saved Progress Entries
              </p>

              {entries.length === 0 ? (
                <div className="rounded-md border border-zinc-800 bg-zinc-950/70 p-4 text-xs text-zinc-400">
                  No measurements logged yet. Enter your stats above and click Save
                  Progress.
                </div>
              ) : (
                <div className="max-h-60 space-y-2.5 overflow-y-auto pr-1">
                  {entries.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-zinc-800 bg-zinc-950/80 px-4 py-3"
                    >
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                        <span className="font-mono font-bold text-yellow-400 tabular-nums">
                          {entry.date}
                        </span>
                        <span className="font-mono text-zinc-200 tabular-nums">
                          Weight: {entry.weightKg} kg
                        </span>
                        <span className="font-mono text-zinc-200 tabular-nums">
                          Chest: {entry.chestIn} in
                        </span>
                        <span className="font-mono text-zinc-200 tabular-nums">
                          Waist: {entry.waistIn} in
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteEntry(entry.id)}
                        aria-label={`Delete entry from ${entry.date}`}
                        className="rounded p-1.5 text-zinc-400 hover:bg-zinc-900 hover:text-red-400 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
