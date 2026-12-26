import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Flame,
  HelpCircle,
  Map as MapIcon,
  PlayCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ChaosIncident, IncidentTicket, LabCheckResult, LabSummary } from '../types';

export interface RoadmapContext {
  roadmapTitle: string;
  stepNumber: number;
  totalSteps: number;
  hasNext: boolean;
}

interface LabGuidePanelProps {
  lab: LabSummary;
  activeChaos?: ChaosIncident;
  activeIncident?: IncidentTicket;
  incidentHintsUsed?: number;
  dockerReady: boolean;
  starting: boolean;
  grading: boolean;
  lastChecks: LabCheckResult[];
  roadmapContext?: RoadmapContext | null;
  onNextRoadmapLab?: () => Promise<void>;
  onExplainCommand?: (cmd: string) => void;
  onStartOrReset: () => void;
  onRevealIncidentHint?: () => void;
  onGrade: () => Promise<void>;
}

export function LabGuidePanel({
  lab,
  activeChaos,
  activeIncident,
  incidentHintsUsed = 0,
  dockerReady,
  starting,
  grading,
  lastChecks,
  roadmapContext,
  onNextRoadmapLab,
  onExplainCommand,
  onStartOrReset,
  onRevealIncidentHint,
  onGrade,
}: LabGuidePanelProps) {
  const [revealedHints, setRevealedHints] = useState(0);
  const [gradeError, setGradeError] = useState<string | null>(null);
  const [chaosSecondsLeft, setChaosSecondsLeft] = useState(600);
  const [incidentSecondsLeft, setIncidentSecondsLeft] = useState(600);

  useEffect(() => {
    setRevealedHints(0);
    setGradeError(null);
  }, [lab.id, activeChaos?.id, activeIncident?.id]);

  useEffect(() => {
    if (!activeChaos) return;
    setChaosSecondsLeft(600);
    const id = window.setInterval(() => {
      setChaosSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeChaos?.id]);

  useEffect(() => {
    if (!activeIncident) return;
    setIncidentSecondsLeft(activeIncident.slaSeconds || 600);
    const id = window.setInterval(() => {
      setIncidentSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeIncident?.id, activeIncident?.slaSeconds]);

  const checkMap = new Map(lastChecks.map((c) => [c.id, c]));
  const allPassed = lastChecks.length > 0 && lastChecks.every((c) => c.passed);

  const handleGradeClick = async () => {
    setGradeError(null);
    try {
      await onGrade();
    } catch (err) {
      setGradeError(err instanceof Error ? err.message : String(err));
    }
  };

  if (activeIncident) {
    const mins = String(Math.floor(incidentSecondsLeft / 60)).padStart(2, '0');
    const secs = String(incidentSecondsLeft % 60).padStart(2, '0');
    const slaScore = Math.max(10, 100 - incidentHintsUsed * 15);

    return (
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-rose-500/40 bg-slate-900">
        <div className="border-b border-slate-800 bg-rose-950/20 px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded bg-rose-500/20 px-2 py-0.5 font-mono font-semibold text-rose-300">
              <AlertTriangle className="h-3.5 w-3.5" />
              {activeIncident.code} · {activeIncident.severity} · {activeIncident.domain}
            </span>
            <div className="flex items-center gap-3 font-mono">
              <span className="text-sky-300">SLA Score: {slaScore} pts</span>
              <span className="inline-flex items-center gap-1 text-amber-300">
                <Clock className="h-3.5 w-3.5" />
                {mins}:{secs}
              </span>
            </div>
          </div>
          <h2 className="mt-2 text-lg font-semibold text-white">{activeIncident.title}</h2>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-4 text-sm">
          <section className="rounded-lg border border-rose-500/30 bg-rose-950/15 p-3.5">
            <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-rose-400">
              Ticket de Producción (Sin guía paso a paso)
            </h3>
            <p className="leading-relaxed text-slate-200">{activeIncident.description}</p>
          </section>

          <section>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Validaciones de Cierre
            </h3>
            <div className="space-y-2">
              {activeIncident.checks.map((obj) => {
                const res = checkMap.get(obj.id);
                return (
                  <div
                    key={obj.id}
                    className={`flex items-start gap-2.5 rounded-lg border px-3 py-2 text-xs ${
                      res
                        ? res.passed
                          ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                          : 'border-rose-500/40 bg-rose-950/30 text-rose-200'
                        : 'border-slate-800 bg-slate-950/60 text-slate-300'
                    }`}
                  >
                    {res ? (
                      res.passed ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                      )
                    ) : (
                      <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                    )}
                    <div className="font-medium">{obj.label}</div>
                  </div>
                );
              })}
            </div>

            {allPassed && (
              <div className="mt-3 rounded-lg border border-emerald-500/50 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-300">
                ¡Incidente {activeIncident.code} cerrado con {slaScore} puntos SLA!
              </div>
            )}

            {gradeError && (
              <div className="mt-2 rounded-lg border border-rose-500/40 bg-rose-950/40 p-2.5 text-xs text-rose-200">
                {gradeError}
              </div>
            )}
          </section>

          {activeIncident.hints.length > 0 && (
            <section>
              <div className="mb-2 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  <HelpCircle className="h-3.5 w-3.5" />
                  Pistas opcionales ({incidentHintsUsed}/{activeIncident.hints.length})
                </span>
                {incidentHintsUsed < activeIncident.hints.length && onRevealIncidentHint && (
                  <button
                    onClick={onRevealIncidentHint}
                    className="text-xs text-amber-400 hover:underline"
                  >
                    Pedir pista (-15 pts SLA)
                  </button>
                )}
              </div>
              <div className="space-y-1.5">
                {activeIncident.hints.slice(0, incidentHintsUsed).map((hint, idx) => (
                  <div
                    key={idx}
                    className="rounded border border-slate-800 bg-slate-950 p-2.5 text-xs text-slate-300"
                  >
                    <span className="font-semibold text-amber-400">Pista {idx + 1}: </span>
                    {hint}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-slate-800 bg-slate-900/95 px-4 py-3">
          <button
            onClick={onStartOrReset}
            disabled={starting}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-200 hover:bg-rose-500/20 disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {starting ? 'Reiniciando...' : 'Reiniciar Ticket'}
          </button>

          <button
            onClick={handleGradeClick}
            disabled={grading}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500 disabled:opacity-50"
          >
            <CheckCircle2 className="h-4 w-4" />
            {grading ? 'Evaluando...' : 'Cerrar Ticket'}
          </button>
        </div>
      </div>
    );
  }

  if (activeChaos) {
    const mins = String(Math.floor(chaosSecondsLeft / 60)).padStart(2, '0');
    const secs = String(chaosSecondsLeft % 60).padStart(2, '0');

    return (
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-orange-500/40 bg-slate-900">
        <div className="border-b border-slate-800 bg-orange-950/20 px-4 py-3">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 rounded bg-orange-500/20 px-2 py-0.5 font-semibold text-orange-300">
              <Flame className="h-3.5 w-3.5" />
              Modo Avería Aleatoria ({activeChaos.os === 'linux' ? 'Linux' : 'Windows PS7'})
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-amber-300">
              <Clock className="h-3.5 w-3.5" />
              {mins}:{secs}
            </span>
          </div>
          <h2 className="mt-2 text-lg font-semibold text-white">{activeChaos.title}</h2>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-4 text-sm">
          <section className="rounded-lg border border-amber-500/30 bg-amber-950/20 p-3.5">
            <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-amber-400">
              Síntomas Reportados
            </h3>
            <p className="leading-relaxed text-slate-200">{activeChaos.symptom}</p>
          </section>

          <section>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Validaciones del Incidente
            </h3>
            <div className="space-y-2">
              {activeChaos.checks.map((obj) => {
                const res = checkMap.get(obj.id);
                return (
                  <div
                    key={obj.id}
                    className={`flex items-start gap-2.5 rounded-lg border px-3 py-2 text-xs ${
                      res
                        ? res.passed
                          ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                          : 'border-rose-500/40 bg-rose-950/30 text-rose-200'
                        : 'border-slate-800 bg-slate-950/60 text-slate-300'
                    }`}
                  >
                    {res ? (
                      res.passed ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                      )
                    ) : (
                      <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                    )}
                    <div className="font-medium">{obj.label}</div>
                  </div>
                );
              })}
            </div>

            {allPassed && (
              <div className="mt-3 rounded-lg border border-emerald-500/50 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-300">
                ¡Avería resuelta! Incidente cerrado dentro del tiempo.
              </div>
            )}

            {gradeError && (
              <div className="mt-2 rounded-lg border border-rose-500/40 bg-rose-950/40 p-2.5 text-xs text-rose-200">
                {gradeError}
              </div>
            )}
          </section>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-slate-800 bg-slate-900/95 px-4 py-3">
          <button
            onClick={onStartOrReset}
            disabled={starting}
            className="inline-flex items-center gap-1.5 rounded-lg border border-orange-500/40 bg-orange-500/10 px-3 py-2 text-xs font-medium text-orange-200 hover:bg-orange-500/20 disabled:opacity-50"
          >
            <Flame className="h-3.5 w-3.5" />
            {starting ? 'Generando...' : 'Nueva Avería'}
          </button>

          <button
            onClick={handleGradeClick}
            disabled={grading}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500 disabled:opacity-50"
          >
            <CheckCircle2 className="h-4 w-4" />
            {grading ? 'Evaluando...' : 'Comprobar Incidente'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
      {roadmapContext && (
        <div className="flex items-center justify-between gap-2 border-b border-emerald-500/30 bg-emerald-950/30 px-4 py-2 text-xs">
          <div className="flex min-w-0 items-center gap-2 text-emerald-200">
            <MapIcon className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            <span className="truncate font-medium">{roadmapContext.roadmapTitle}</span>
          </div>
          <span className="shrink-0 rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
            Reto {roadmapContext.stepNumber}/{roadmapContext.totalSteps}
          </span>
        </div>
      )}
      <div className="border-b border-slate-800 px-4 py-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded bg-sky-500/20 px-2 py-0.5 font-medium text-sky-300">
            {lab.track === 'lpic-101'
              ? 'LPIC / RHCSA'
              : lab.track === 'lpic-3'
                ? 'LPIC-3 Enterprise'
                : lab.track === 'cloud-net'
                  ? 'Cloud / Redes / Sec+'
                  : lab.track === 'devops'
                    ? 'DevOps / K8s / IaC'
                    : lab.track === 'security'
                      ? 'Seguridad / Kali'
                      : lab.track === 'programming'
                        ? 'Programación SysAdmin'
                        : 'Windows / MD-102'}
          </span>
          {lab.lpicObjective && (
            <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">
              Objetivo {lab.lpicObjective}
            </span>
          )}
          <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">
            {lab.difficulty} · {lab.estimatedMinutes} min
          </span>
        </div>
        <h2 className="mt-2 text-lg font-semibold text-white">{lab.title}</h2>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto p-4 text-sm">
        <section className="rounded-lg border border-slate-800 bg-slate-950/70 p-3.5">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-sky-400">
            <BookOpen className="h-4 w-4" />
            Concepto Clave
          </div>
          <p className="leading-relaxed text-slate-300">{lab.theory.summary}</p>
          <div className="mt-3 space-y-1.5">
            {lab.theory.keyCommands.map((k) => (
              <button
                key={k.cmd}
                type="button"
                onClick={() => onExplainCommand?.(k.cmd)}
                className="flex w-full items-start justify-between gap-2 rounded border border-slate-800/80 bg-slate-900 px-2.5 py-2 text-left text-xs transition hover:border-sky-500/50 hover:bg-slate-800/80"
                title="Pulsa para ver explicación detallada y opciones"
              >
                <div className="min-w-0 flex-1">
                  <code className="block font-mono text-emerald-300">{k.cmd}</code>
                  <span className="mt-0.5 block text-slate-400">{k.desc}</span>
                </div>
                {onExplainCommand && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded border border-sky-500/30 bg-sky-500/10 px-1.5 py-0.5 text-[10px] font-medium text-sky-300">
                    <HelpCircle className="h-3 w-3" />
                    Explicar
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>

        <section>
          <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-amber-400">
            Misión Práctica
          </h3>
          <p className="leading-relaxed text-slate-200">{lab.mission}</p>
        </section>

        <section>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Criterios de Verificación
          </h3>
          <div className="space-y-2">
            {lab.objectives.map((obj) => {
              const res = checkMap.get(obj.id);
              return (
                <div
                  key={obj.id}
                  className={`flex items-start gap-2.5 rounded-lg border px-3 py-2 text-xs ${
                    res
                      ? res.passed
                        ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                        : 'border-rose-500/40 bg-rose-950/30 text-rose-200'
                      : 'border-slate-800 bg-slate-950/60 text-slate-300'
                  }`}
                >
                  {res ? (
                    res.passed ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    )
                  ) : (
                    <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                  )}
                  <div>
                    <div className="font-medium">{obj.label}</div>
                    {res?.detail && !res.passed && (
                      <div className="mt-0.5 font-mono text-[11px] text-rose-300/90">
                        {res.detail}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {allPassed && (
            <div className="mt-3 rounded-lg border border-emerald-500/50 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-300">
              ¡Misión completada! Todos los checks del laboratorio han pasado correctamente.
            </div>
          )}

          {gradeError && (
            <div className="mt-2 rounded-lg border border-rose-500/40 bg-rose-950/40 p-2.5 text-xs text-rose-200">
              {gradeError}
            </div>
          )}
        </section>

        {lab.hints.length > 0 && (
          <section>
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <HelpCircle className="h-3.5 w-3.5" />
                Pistas ({revealedHints}/{lab.hints.length})
              </span>
              {revealedHints < lab.hints.length && (
                <button
                  onClick={() => setRevealedHints((h) => h + 1)}
                  className="text-xs text-sky-400 hover:underline"
                >
                  Mostrar siguiente pista
                </button>
              )}
            </div>
            <div className="space-y-1.5">
              {lab.hints.slice(0, revealedHints).map((hint, idx) => (
                <div
                  key={idx}
                  className="rounded border border-slate-800 bg-slate-950 p-2.5 text-xs text-slate-300"
                >
                  <span className="font-semibold text-sky-400">Pista {idx + 1}: </span>
                  {hint}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900/95 px-4 py-3">
        <button
          onClick={onStartOrReset}
          disabled={starting}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700 disabled:opacity-50"
        >
          {dockerReady ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" />
              {starting ? 'Reiniciando...' : 'Reiniciar Entorno'}
            </>
          ) : (
            <>
              <PlayCircle className="h-3.5 w-3.5 text-sky-400" />
              {starting ? 'Iniciando...' : 'Iniciar Entorno'}
            </>
          )}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleGradeClick}
            disabled={grading}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500 disabled:opacity-50"
          >
            <CheckCircle2 className="h-4 w-4" />
            {grading ? 'Evaluando...' : 'Comprobar Misión'}
          </button>

          {roadmapContext && onNextRoadmapLab && (
            <button
              type="button"
              onClick={() => void onNextRoadmapLab()}
              disabled={starting || grading}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
              title={
                roadmapContext.hasNext
                  ? 'Guardar progreso actual y pasar al siguiente reto de la ruta'
                  : 'Guardar progreso y volver al resumen de rutas'
              }
            >
              {roadmapContext.hasNext ? 'Siguiente reto' : 'Finalizar ruta'}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
