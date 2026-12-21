import { CheckCircle2, Circle, Clock, Map as MapIcon, Play } from 'lucide-react';
import { LEARNING_ROADMAPS } from '../data/roadmaps';
import type { LabSummary, UsageStats } from '../types';

interface RoadmapsViewProps {
  labs: LabSummary[];
  stats: UsageStats | null;
  onOpenLab: (labId: string, roadmapId?: string) => void;
}

const ACCENT_CLASSES = {
  sky: {
    badge: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
    bar: 'bg-sky-500',
    btn: 'bg-sky-600 hover:bg-sky-500',
  },
  indigo: {
    badge: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    bar: 'bg-indigo-500',
    btn: 'bg-indigo-600 hover:bg-indigo-500',
  },
  fuchsia: {
    badge: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/30',
    bar: 'bg-fuchsia-500',
    btn: 'bg-fuchsia-600 hover:bg-fuchsia-500',
  },
  emerald: {
    badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    bar: 'bg-emerald-500',
    btn: 'bg-emerald-600 hover:bg-emerald-500',
  },
  amber: {
    badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    bar: 'bg-amber-500',
    btn: 'bg-amber-600 hover:bg-amber-500',
  },
} as const;

export function RoadmapsView({ labs, stats, onOpenLab }: RoadmapsViewProps) {
  const labById = new Map(labs.map((l) => [l.id, l]));
  const progress = stats?.labProgress ?? {};

  return (
    <div className="mx-auto flex h-full max-w-6xl flex-col gap-4 overflow-y-auto p-4">
      <div className="rounded-xl border border-slate-800 bg-slate-900 px-5 py-4">
        <div className="flex items-center gap-2.5">
          <MapIcon className="h-5 w-5 text-sky-400" />
          <div>
            <h2 className="text-base font-semibold text-white">Rutas Guiadas de Aprendizaje</h2>
            <p className="text-xs text-slate-400">
              Itinerarios ordenados paso a paso desde fundamentos hasta administración avanzada. Haz clic en cualquier laboratorio para iniciarlo.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {LEARNING_ROADMAPS.map((roadmap) => {
          const steps = roadmap.labIds
            .map((id) => labById.get(id))
            .filter((l): l is LabSummary => Boolean(l));
          const completedCount = steps.filter((l) => progress[l.id]?.completed).length;
          const pct = steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;
          const totalMins = steps.reduce((acc, l) => acc + l.estimatedMinutes, 0);
          const nextLab = steps.find((l) => !progress[l.id]?.completed) ?? steps[0];
          const colors = ACCENT_CLASSES[roadmap.accent];

          return (
            <section
              key={roadmap.id}
              className="flex flex-col rounded-xl border border-slate-800 bg-slate-900 p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex items-center gap-2">
                    <span className={`rounded border px-2 py-0.5 text-[10px] font-semibold ${colors.badge}`}>
                      {roadmap.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                      <Clock className="h-3 w-3" />
                      {totalMins} min
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white">{roadmap.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{roadmap.subtitle}</p>
                </div>

                {nextLab && (
                  <button
                    type="button"
                    onClick={() => onOpenLab(nextLab.id, roadmap.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition ${colors.btn}`}
                  >
                    <Play className="h-3.5 w-3.5" />
                    {completedCount === 0
                      ? 'Empezar'
                      : completedCount === steps.length
                        ? 'Repasar'
                        : 'Continuar'}
                  </button>
                )}
              </div>

              <div className="mt-3">
                <div className="mb-1 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">
                    Progreso: {completedCount} / {steps.length} laboratorios
                  </span>
                  <span className="font-semibold text-slate-200">{pct}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full transition-all ${colors.bar}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <ol className="mt-4 space-y-1.5">
                {steps.map((lab, idx) => {
                  const done = Boolean(progress[lab.id]?.completed);
                  const isNext = nextLab?.id === lab.id && !done;
                  return (
                    <li key={lab.id}>
                      <button
                        type="button"
                        onClick={() => onOpenLab(lab.id, roadmap.id)}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition ${
                          done
                            ? 'border-emerald-500/30 bg-emerald-950/20 text-slate-200 hover:border-emerald-500/50'
                            : isNext
                              ? 'border-sky-500/50 bg-sky-500/10 text-white hover:border-sky-400'
                              : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          {done ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                          ) : (
                            <Circle
                              className={`h-4 w-4 shrink-0 ${
                                isNext ? 'text-sky-400' : 'text-slate-600'
                              }`}
                            />
                          )}
                          <span className="font-mono text-[11px] text-slate-500">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="truncate font-medium">{lab.title}</span>
                        </div>
                        <span className="shrink-0 rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300">
                          {lab.difficulty}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
