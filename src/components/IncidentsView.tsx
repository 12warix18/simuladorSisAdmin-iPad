import { AlertTriangle, CheckCircle2, Clock, Flame, Play, Terminal } from 'lucide-react';
import { webLabManager } from '../services/webLabManager';
import type { UsageStats } from '../types';

interface IncidentsViewProps {
  stats: UsageStats | null;
  onStartIncident: (ticketId: string) => void;
  onStartRandomChaos: (os: 'linux' | 'windows') => void;
}

export function IncidentsView({
  stats,
  onStartIncident,
  onStartRandomChaos,
}: IncidentsViewProps) {
  const tickets = webLabManager.listIncidentTickets();
  const solvedIds = new Set(stats?.solvedIncidentIds ?? []);

  return (
    <div className="mx-auto flex h-full max-w-5xl flex-col gap-4 overflow-y-auto p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-500/30 bg-slate-900 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-500/15 text-rose-400">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-white">
              Centro de Tickets de Producción (Incident Response)
            </h2>
            <p className="text-xs text-slate-400">
              Diagnóstico real sin paso a paso guiado · Cuenta atrás SLA de 10 min · Pistas opcionales (-15 pts)
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-slate-300">
            Resueltos: <strong className="text-emerald-400">{solvedIds.size}/{tickets.length}</strong>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {tickets.map((t) => {
          const isSolved = solvedIds.has(t.id);
          return (
            <div
              key={t.id}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900 p-4 transition hover:border-slate-700"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded px-2 py-0.5 font-mono font-bold ${
                        t.severity === 'P1'
                          ? 'bg-rose-500/20 text-rose-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {t.code} · {t.severity}
                    </span>
                    <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">{t.domain}</span>
                    <span className="rounded bg-slate-800 px-2 py-0.5 uppercase text-sky-300">
                      {t.os}
                    </span>
                  </div>
                  {isSolved ? (
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Cerrado
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-slate-400">
                      <Clock className="h-3.5 w-3.5" />
                      {Math.round(t.slaSeconds / 60)}m SLA
                    </span>
                  )}
                </div>

                <h3 className="mt-2.5 text-sm font-semibold text-white">{t.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{t.description}</p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3">
                <span className="text-[11px] text-slate-500">
                  {t.checks.length} validaciones automáticas
                </span>
                <button
                  onClick={() => onStartIncident(t.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  Atender Ticket
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-orange-500/30 bg-orange-950/15 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <Flame className="h-5 w-5 text-orange-400" />
          <div>
            <h3 className="text-sm font-semibold text-white">Generador de Averías Aleatorias (Chaos Mode)</h3>
            <p className="text-xs text-slate-400">
              Combina 3 fallos aleatorios de sistema cada vez para entrenar reflejos de troubleshooting.
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onStartRandomChaos('linux')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-orange-500/40 bg-orange-500/15 px-3 py-1.5 text-xs font-semibold text-orange-200 hover:bg-orange-500/25"
          >
            <Play className="h-3.5 w-3.5" />
            Avería Linux
          </button>
          <button
            onClick={() => onStartRandomChaos('windows')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-orange-500/40 bg-orange-500/15 px-3 py-1.5 text-xs font-semibold text-orange-200 hover:bg-orange-500/25"
          >
            <Play className="h-3.5 w-3.5" />
            Avería Windows
          </button>
        </div>
      </div>
    </div>
  );
}
