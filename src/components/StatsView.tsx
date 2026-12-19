import {
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  Download,
  Flame,
  MonitorCog,
  Play,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { useRef } from 'react';
import { webLabManager } from '../services/webLabManager';
import type { LabSummary, UsageStats } from '../types';
import { ReadinessRadar } from './ReadinessRadar';

interface StatsViewProps {
  labs: LabSummary[];
  stats: UsageStats | null;
  onResetStats: () => Promise<void>;
  onImportStats: (raw: unknown) => Promise<void>;
  onOpenLab: (labId: string) => void;
  onOpenPractice?: () => void;
}

function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  return hrs > 0 ? `${hrs}h ${remMins}m` : `${mins}m`;
}

export function StatsView({
  labs,
  stats,
  onResetStats,
  onImportStats,
  onOpenLab,
  onOpenPractice,
}: StatsViewProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const safeStats: UsageStats = stats ?? {
    totalStudySeconds: 0,
    labStartsCount: 0,
    scriptsExecutedCount: 0,
    chaosSolvedCount: 0,
    labProgress: {},
    examHistory: [],
  };

  const handleExport = () => {
    const data = webLabManager.store.getData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sysadmin-sim-progreso-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const completedCount = labs.filter((l) => safeStats.labProgress[l.id]?.completed).length;
  const bestExam =
    safeStats.examHistory.length > 0
      ? Math.max(...safeStats.examHistory.map((e) => e.percentage))
      : null;

  const osGroups = [
    {
      label: 'Linux (Debian + Rocky + Kali)',
      items: labs.filter(
        (l) => l.environment === 'debian' || l.environment === 'rocky' || l.environment === 'kali'
      ),
      color: 'bg-sky-500',
    },
    {
      label: 'Windows (PowerShell 7)',
      items: labs.filter((l) => l.environment === 'winps' || l.environment === 'windows-sim'),
      color: 'bg-indigo-500',
    },
  ];

  const levelGroups = (['Básico', 'Intermedio', 'Avanzado'] as const).map((level) => ({
    level,
    items: labs.filter((l) => l.difficulty === level),
  }));

  const topicAgg: Record<string, { correct: number; total: number }> = {};
  for (const attempt of safeStats.examHistory) {
    for (const [topic, val] of Object.entries(attempt.byTopic)) {
      if (!topicAgg[topic]) topicAgg[topic] = { correct: 0, total: 0 };
      topicAgg[topic].correct += val.correct;
      topicAgg[topic].total += val.total;
    }
  }

  const practiceSections = webLabManager.listPracticeSections();
  const practiceProgress = safeStats.practiceProgress ?? {};
  const practiceCards = (
    [
      { exam: 'LPIC-1', label: 'LPIC-1', color: 'text-sky-300' },
      { exam: 'LPIC-2', label: 'LPIC-2', color: 'text-violet-300' },
      { exam: 'LPIC-3', label: 'LPIC-3', color: 'text-amber-300' },
      { exam: 'MD-102', label: 'MD-102', color: 'text-cyan-300' },
      { exam: 'CCNA', label: 'CCNA', color: 'text-teal-300' },
      { exam: 'AZ-900', label: 'AZ-900', color: 'text-blue-300' },
      { exam: 'AZ-104', label: 'AZ-104', color: 'text-indigo-300' },
      { exam: 'Security+', label: 'Security+', color: 'text-rose-300' },
      { exam: 'AWS SAA-C03', label: 'AWS SAA', color: 'text-orange-300' },
    ] as const
  ).map((cfg) => {
    const secs = practiceSections.filter((s) => s.exam === cfg.exam);
    const done = secs.filter((s) => practiceProgress[s.id]?.completed).length;
    return { ...cfg, total: secs.length, done };
  });
  const practiceWrongCount = safeStats.practiceWrongIds?.length ?? 0;

  return (
    <div className="mx-auto flex h-full max-w-5xl flex-col gap-4 overflow-y-auto p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <BarChart3 className="h-5 w-5 text-sky-400" />
          <div>
            <h2 className="text-base font-semibold text-white">
              Estadísticas de Uso y Progreso
            </h2>
            <p className="text-xs text-slate-400">
              Tu progreso y última sesión se guardan automáticamente en disco.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => void handleExport()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
          >
            <Download className="h-3.5 w-3.5" />
            Exportar (.json)
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
          >
            <Upload className="h-3.5 w-3.5" />
            Importar
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              void file.text().then((txt) => onImportStats(JSON.parse(txt)));
            }}
          />
          <button
            onClick={() => {
              if (window.confirm('¿Seguro que quieres reiniciar todas tus estadísticas?')) {
                void onResetStats();
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Reiniciar estadísticas
          </button>
        </div>
      </div>

      {/* KPIs principales */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            Labs completados
          </div>
          <div className="mt-2 text-2xl font-bold text-white">
            {completedCount} <span className="text-sm font-normal text-slate-400">/ {labs.length}</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Clock className="h-4 w-4 text-sky-400" />
            Tiempo de estudio
          </div>
          <div className="mt-2 text-2xl font-bold text-white">
            {formatDuration(safeStats.totalStudySeconds)}
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Code2 className="h-4 w-4 text-violet-400" />
            Scripts ejecutados
          </div>
          <div className="mt-2 text-2xl font-bold text-white">
            {safeStats.scriptsExecutedCount}
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Award className="h-4 w-4 text-amber-400" />
            Mejor nota LPIC-101
          </div>
          <div className="mt-2 text-2xl font-bold text-white">
            {bestExam !== null ? `${bestExam}%` : '—'}
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Flame className="h-4 w-4 text-orange-400" />
            Averías · Tickets · PBQ
          </div>
          <div className="mt-2 text-2xl font-bold text-white">
            {safeStats.chaosSolvedCount ?? 0}
            <span className="ml-1.5 text-sm font-normal text-slate-400">
              · {safeStats.incidentsSolvedCount ?? 0}T · {safeStats.pbqSolvedIds?.length ?? 0}P
            </span>
          </div>
        </div>
      </div>

      <ReadinessRadar labs={labs} stats={safeStats} />

      {/* Progreso por SO y Nivel */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
          <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-300">
            <MonitorCog className="h-4 w-4 text-sky-400" />
            Progreso por Sistema Operativo
          </h3>
          <div className="space-y-3">
            {osGroups.map((g) => {
              const done = g.items.filter((l) => safeStats.labProgress[l.id]?.completed).length;
              const pct = g.items.length > 0 ? Math.round((done / g.items.length) * 100) : 0;
              return (
                <div key={g.label}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-slate-200">{g.label}</span>
                    <span className="text-slate-400">
                      {done}/{g.items.length} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                    <div className={`h-full ${g.color}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
          <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-300">
            <RotateCcw className="h-4 w-4 text-violet-400" />
            Progreso por Nivel de Aprendizaje
          </h3>
          <div className="space-y-3">
            {levelGroups.map((g) => {
              const done = g.items.filter((l) => safeStats.labProgress[l.id]?.completed).length;
              const pct = g.items.length > 0 ? Math.round((done / g.items.length) * 100) : 0;
              return (
                <div key={g.level}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-slate-200">{g.level}</span>
                    <span className="text-slate-400">
                      {done}/{g.items.length} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full bg-emerald-500" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Progreso en Prácticas (LPIC & MD-102) */}
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-300">
            <BookOpen className="h-4 w-4 text-sky-400" />
            Progreso en Prácticas Multi-Certificación
          </h3>
          {onOpenPractice && (
            <button
              onClick={onOpenPractice}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1 text-xs font-medium text-white hover:bg-sky-500"
            >
              <Play className="h-3 w-3" />
              Ir a Prácticas
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {practiceCards.map((c) => (
            <div
              key={c.exam}
              className="rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2.5 text-xs"
            >
              <div className="text-slate-400">Capítulos {c.label}</div>
              <div className={`mt-1 text-lg font-bold ${c.color}`}>
                {c.done} / {c.total}
              </div>
            </div>
          ))}
          <div className="rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2.5 text-xs">
            <div className="text-slate-400">Falladas por repasar</div>
            <div className="mt-1 text-lg font-bold text-amber-300">{practiceWrongCount}</div>
          </div>
        </div>
      </div>

      {/* Estado detallado por Laboratorio */}
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-300">
          Detalle por Laboratorio ({safeStats.labStartsCount} sesiones iniciadas)
        </h3>
        <div className="space-y-2">
          {labs.map((lab) => {
            const p = safeStats.labProgress[lab.id];
            return (
              <div
                key={lab.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs"
              >
                <div>
                  <div className="font-medium text-slate-100">{lab.title}</div>
                  <div className="text-[11px] text-slate-400">
                    {lab.environment} · Nivel {lab.difficulty}
                    {p ? ` · ${p.attempts} comprobaciones` : ' · Sin iniciar'}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {p?.completed ? (
                    <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-medium text-emerald-300">
                      Completado
                    </span>
                  ) : p ? (
                    <span className="rounded bg-amber-500/20 px-2 py-0.5 font-medium text-amber-300">
                      En progreso ({p.passedChecks}/{p.totalChecks || lab.objectives.length})
                    </span>
                  ) : (
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-400">
                      Pendiente
                    </span>
                  )}
                  <button
                    onClick={() => onOpenLab(lab.id)}
                    className="inline-flex items-center gap-1 rounded bg-sky-600 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-sky-500"
                  >
                    <Play className="h-3 w-3" />
                    Abrir
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Historial de Simulacros LPIC-101 */}
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-300">
          Historial de Simulacros LPIC-101 ({safeStats.examHistory.length})
        </h3>
        {safeStats.examHistory.length === 0 ? (
          <p className="text-xs text-slate-400">
            Todavía no has completado ningún simulacro de examen LPIC-101.
          </p>
        ) : (
          <div className="space-y-2">
            {Object.keys(topicAgg).length > 0 && (
              <div className="mb-3 flex flex-wrap gap-2">
                {Object.entries(topicAgg)
                  .sort(([a], [b]) => a.localeCompare(b))
                  .map(([topic, t]) => (
                    <div
                      key={topic}
                      className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs"
                    >
                      <span className="font-semibold text-sky-400">Tema {topic}: </span>
                      <span className="text-slate-200">
                        {Math.round((t.correct / Math.max(1, t.total)) * 100)}% ({t.correct}/{t.total})
                      </span>
                    </div>
                  ))}
              </div>
            )}
            {safeStats.examHistory.slice(0, 10).map((ex) => (
              <div
                key={ex.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs"
              >
                <span className="text-slate-300">
                  {new Date(ex.date).toLocaleString('es-ES')} · {formatDuration(ex.durationSeconds)}
                </span>
                <span
                  className={`font-semibold ${
                    ex.passed ? 'text-emerald-400' : 'text-amber-300'
                  }`}
                >
                  {ex.percentage}% ({ex.correctCount}/{ex.total}) ·{' '}
                  {ex.passed ? 'Aprobado' : 'Repasar'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
