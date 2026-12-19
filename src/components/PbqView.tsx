import { ArrowDown, ArrowUp, CheckCircle2, HelpCircle, RotateCcw, ShieldCheck, XCircle } from 'lucide-react';
import { useState } from 'react';
import { gradePbq, PBQ_CHALLENGES, type PbqChallenge, type PbqGradeResult } from '../data/pbqData';

interface PbqViewProps {
  solvedIds: string[];
  onSolved: (pbqId: string) => void;
}

function buildInitialAnswer(c: PbqChallenge): Record<string, string> | string[] {
  if (c.kind === 'ordering') return [...c.initialOrder];
  if (c.kind === 'matching') return Object.fromEntries(c.pairs.map((p) => [p.id, '']));
  if (c.kind === 'firewall') return Object.fromEntries(c.rules.map((r) => [r.id, 'Allow']));
  return Object.fromEntries(c.rows.map((r) => [r.id, '']));
}

export function PbqView({ solvedIds, onSolved }: PbqViewProps) {
  const [selectedId, setSelectedId] = useState(PBQ_CHALLENGES[0].id);
  const [answers, setAnswers] = useState<Record<string, Record<string, string> | string[]>>(() =>
    Object.fromEntries(PBQ_CHALLENGES.map((c) => [c.id, buildInitialAnswer(c)]))
  );
  const [results, setResults] = useState<Record<string, PbqGradeResult | undefined>>({});

  const active = PBQ_CHALLENGES.find((c) => c.id === selectedId) ?? PBQ_CHALLENGES[0];
  const currentAns = answers[active.id] ?? buildInitialAnswer(active);
  const currentRes = results[active.id];
  const solvedSet = new Set(solvedIds);

  const updateMap = (key: string, val: string) => {
    const prev = (Array.isArray(currentAns) ? {} : currentAns) as Record<string, string>;
    setAnswers((all) => ({ ...all, [active.id]: { ...prev, [key]: val } }));
  };

  const moveOrder = (idx: number, dir: -1 | 1) => {
    const arr = Array.isArray(currentAns) ? [...currentAns] : [];
    const target = idx + dir;
    if (target < 0 || target >= arr.length) return;
    [arr[idx], arr[target]] = [arr[target], arr[idx]];
    setAnswers((all) => ({ ...all, [active.id]: arr }));
  };

  const handleGrade = () => {
    const res = gradePbq(active, currentAns);
    setResults((r) => ({ ...r, [active.id]: res }));
    if (res.passed) onSolved(active.id);
  };

  const handleReset = () => {
    setAnswers((all) => ({ ...all, [active.id]: buildInitialAnswer(active) }));
    setResults((r) => ({ ...r, [active.id]: undefined }));
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div className="space-y-2 lg:col-span-4">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-3 text-xs text-slate-400">
          Superados: <strong className="text-emerald-400">{solvedSet.size}/{PBQ_CHALLENGES.length}</strong> ejercicios PBQ
        </div>
        {PBQ_CHALLENGES.map((c) => {
          const isSel = c.id === active.id;
          const isDone = solvedSet.has(c.id);
          return (
            <button
              key={c.id}
              onClick={() => setSelectedId(c.id)}
              className={`w-full rounded-xl border p-3 text-left transition ${
                isSel ? 'border-sky-500 bg-sky-500/10' : 'border-slate-800 bg-slate-900 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between text-[10px]">
                <span className="rounded bg-slate-800 px-2 py-0.5 font-semibold text-sky-300">{c.cert}</span>
                {isDone && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
              </div>
              <div className="mt-1.5 text-xs font-semibold text-slate-100">{c.title}</div>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <span className="rounded bg-sky-500/20 px-2 py-0.5 text-[11px] font-semibold text-sky-300">
              {active.cert}
            </span>
            <h3 className="mt-1.5 text-base font-semibold text-white">{active.title}</h3>
            <p className="mt-1 text-xs text-slate-400">{active.instructions}</p>
          </div>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reiniciar
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {active.kind === 'matching' &&
            active.pairs.map((p) => {
              const map = currentAns as Record<string, string>;
              return (
                <div
                  key={p.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-xs"
                >
                  <span className="font-medium text-slate-100">{p.left}</span>
                  <select
                    value={map[p.id] ?? ''}
                    onChange={(e) => updateMap(p.id, e.target.value)}
                    className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-sky-200 focus:border-sky-500 focus:outline-none"
                  >
                    <option value="">-- Selecciona --</option>
                    {active.rightOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}

          {active.kind === 'ordering' &&
            (currentAns as string[]).map((step, idx, arr) => (
              <div
                key={step}
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-800 font-mono text-[11px] font-bold text-sky-300">
                    {idx + 1}
                  </span>
                  <span className="text-slate-100">{step}</span>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => moveOrder(idx, -1)}
                    disabled={idx === 0}
                    className="rounded border border-slate-700 bg-slate-900 p-1 text-slate-300 hover:bg-slate-800 disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => moveOrder(idx, 1)}
                    disabled={idx === arr.length - 1}
                    className="rounded border border-slate-700 bg-slate-900 p-1 text-slate-300 hover:bg-slate-800 disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}

          {active.kind === 'firewall' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 pr-3">Flujo</th>
                    <th className="py-2 pr-3">Origen</th>
                    <th className="py-2 pr-3">Destino</th>
                    <th className="py-2 pr-3">Puerto</th>
                    <th className="py-2">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {active.rules.map((r) => {
                    const map = currentAns as Record<string, string>;
                    const action = map[r.id] ?? 'Allow';
                    return (
                      <tr key={r.id}>
                        <td className="py-2.5 pr-3 text-slate-100">{r.label}</td>
                        <td className="py-2.5 pr-3 font-mono text-slate-300">{r.source}</td>
                        <td className="py-2.5 pr-3 font-mono text-slate-300">{r.dest}</td>
                        <td className="py-2.5 pr-3 font-mono text-sky-300">{r.port}</td>
                        <td className="py-2.5">
                          <div className="inline-flex rounded-md border border-slate-700 bg-slate-950 p-0.5">
                            {(['Allow', 'Deny'] as const).map((opt) => (
                              <button
                                key={opt}
                                onClick={() => updateMap(r.id, opt)}
                                className={`rounded px-2.5 py-1 text-[11px] font-semibold ${
                                  action === opt
                                    ? opt === 'Allow'
                                      ? 'bg-emerald-600 text-white'
                                      : 'bg-rose-600 text-white'
                                    : 'text-slate-400'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {active.kind === 'config-table' &&
            active.rows.map((row) => {
              const map = currentAns as Record<string, string>;
              return (
                <div
                  key={row.id}
                  className="flex flex-col gap-2 rounded-lg border border-slate-800 bg-slate-950/70 p-3 text-xs sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="font-medium text-slate-100">{row.prompt}</span>
                  <select
                    value={map[row.id] ?? ''}
                    onChange={(e) => updateMap(row.id, e.target.value)}
                    className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-sky-200 focus:border-sky-500 focus:outline-none"
                  >
                    <option value="">-- Elegir valor --</option>
                    {row.options.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
        </div>

        <div className="mt-5 flex items-center justify-end">
          <button
            onClick={handleGrade}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500"
          >
            <ShieldCheck className="h-4 w-4" />
            Evaluar PBQ
          </button>
        </div>

        {currentRes && (
          <div
            className={`mt-4 rounded-xl border p-4 text-xs ${
              currentRes.passed
                ? 'border-emerald-500/40 bg-emerald-950/20 text-emerald-200'
                : 'border-amber-500/40 bg-amber-950/20 text-amber-200'
            }`}
          >
            <div className="flex items-center justify-between font-semibold">
              <span>
                Resultado: {currentRes.score}/{currentRes.total} correctos
              </span>
              <span>{currentRes.passed ? 'PBQ Superado' : 'Revisa los elementos marcados'}</span>
            </div>
            <div className="mt-2.5 space-y-1">
              {currentRes.details.map((d) => (
                <div key={d.label} className="flex items-center gap-2">
                  {d.correct ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <XCircle className="h-3.5 w-3.5 text-rose-400" />
                  )}
                  <span>
                    {d.label}: <strong className="font-mono">{d.expected}</strong>
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-2.5 flex items-start gap-1.5 border-t border-slate-800/80 pt-2 text-slate-300">
              <HelpCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
              {active.explanation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
