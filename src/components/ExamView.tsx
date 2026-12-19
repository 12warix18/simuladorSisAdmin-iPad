import { Award, CheckCircle2, Clock, RotateCcw, Send, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { webLabManager } from '../services/webLabManager';
import type { ExamGradeResult, ExamQuestionClient, ExamTrack } from '../types';

interface ExamViewProps {
  wrongCount?: number;
  onExamGraded?: () => void;
}

const EXAM_TRACKS: Array<{ id: ExamTrack; label: string; limitMinutes?: number }> = [
  { id: 'lpic-101', label: 'LPIC-101 Oficial Sim (60 preg · 90m)', limitMinutes: 90 },
  { id: 'lpic-102', label: 'LPIC-102 Redes y Seguridad (20 preg)', limitMinutes: 35 },
  { id: 'lpic-1-csv', label: 'LPIC-1 Banco 230 (60 preg · 90m)', limitMinutes: 90 },
  { id: 'lpic-2-csv', label: 'LPIC-2 Banco 270 (60 preg · 90m)', limitMinutes: 90 },
  { id: 'lpic-3', label: 'LPIC-3 300-306 (60 preg · 90m)', limitMinutes: 90 },
  { id: 'ccna', label: 'CCNA 200-301 (60 preg · 90m)', limitMinutes: 90 },
  { id: 'az-900', label: 'AZ-900 Azure Fund. (50 preg · 45m)', limitMinutes: 45 },
  { id: 'az-104', label: 'AZ-104 Azure Admin (60 preg · 100m)', limitMinutes: 100 },
  { id: 'sec-plus', label: 'Security+ SY0-701 (60 preg · 90m)', limitMinutes: 90 },
  { id: 'aws-saa', label: 'AWS SAA-C03 (65 preg · 130m)', limitMinutes: 130 },
  { id: 'windows-admin', label: 'Windows Admin & PowerShell (20 preg)', limitMinutes: 35 },
  { id: 'wrong-review', label: 'Repasar Preguntas Falladas' },
];

export function ExamView({ wrongCount = 0, onExamGraded }: ExamViewProps) {
  const [track, setTrack] = useState<ExamTrack>('lpic-101');
  const [questions, setQuestions] = useState<ExamQuestionClient[]>([]);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [result, setResult] = useState<ExamGradeResult | null>(null);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const loadQuestions = (selectedTrack: ExamTrack) => {
    setQuestions(webLabManager.getExamQuestions(selectedTrack));
    setAnswers({});
    setResult(null);
    setSecondsElapsed(0);
  };

  useEffect(() => {
    loadQuestions(track);
  }, [track]);

  useEffect(() => {
    if (result || questions.length === 0) return;
    const id = window.setInterval(() => setSecondsElapsed((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [result, questions.length]);

  const toggleSingle = (qId: string, optionIdx: string) => {
    if (result) return;
    setAnswers((prev) => ({ ...prev, [qId]: [optionIdx] }));
  };

  const toggleMulti = (qId: string, optionIdx: string) => {
    if (result) return;
    setAnswers((prev) => {
      const current = new Set(prev[qId] ?? []);
      if (current.has(optionIdx)) current.delete(optionIdx);
      else current.add(optionIdx);
      return { ...prev, [qId]: Array.from(current) };
    });
  };

  const setFill = (qId: string, text: string) => {
    if (result) return;
    setAnswers((prev) => ({ ...prev, [qId]: [text] }));
  };

  const handleSubmit = () => {
    setSubmitting(true);
    try {
      const data = webLabManager.gradeExam(
        answers,
        secondsElapsed,
        track,
        questions.map((q) => q.id)
      );
      setResult(data);
      onExamGraded?.();
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    loadQuestions(track);
  };

  const activeMeta = EXAM_TRACKS.find((t) => t.id === track);
  const limitSecs = (activeMeta?.limitMinutes ?? 0) * 60;
  const displaySecs = limitSecs > 0 ? Math.max(0, limitSecs - secondsElapsed) : secondsElapsed;
  const mins = String(Math.floor(displaySecs / 60)).padStart(2, '0');
  const secs = String(displaySecs % 60).padStart(2, '0');
  const detailMap = new Map(result?.details.map((d) => [d.id, d]) ?? []);

  return (
    <div className="mx-auto flex h-full max-w-4xl flex-col overflow-hidden p-4">
      <div className="mb-4 space-y-3 rounded-xl border border-slate-800 bg-slate-900 px-5 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-white">
              Simulacro de Certificación Multi-Track
            </h2>
            <p className="text-xs text-slate-400">
              Exámenes cronometrados oficiales de LPIC 1-3, CCNA 200-301, Azure (AZ-900/104), AWS SAA-C03, Security+ y Windows Admin.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs ${
                limitSecs > 0 && displaySecs < 300
                  ? 'border-rose-500/60 bg-rose-950/60 text-rose-300'
                  : 'border-slate-700 bg-slate-950 text-sky-300'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {limitSecs > 0 ? `Restante ${mins}:${secs}` : `${mins}:${secs}`}
            </div>
            {!result ? (
              <button
                onClick={handleSubmit}
                disabled={submitting || questions.length === 0}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-sky-500 disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
                Finalizar Examen
              </button>
            ) : (
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Repetir Simulacro
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {EXAM_TRACKS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTrack(t.id)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                track === t.id
                  ? 'border-sky-500 bg-sky-600 text-white'
                  : 'border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700'
              }`}
            >
              {t.id === 'wrong-review' ? `${t.label} (${wrongCount})` : t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto pr-1">
        {questions.length === 0 && (
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-center text-sm text-slate-300">
            {track === 'wrong-review'
              ? '¡Enhorabuena! No tienes preguntas pendientes por repasar.'
              : 'Cargando preguntas...'}
          </div>
        )}

        {result && (
          <div
            className={`rounded-xl border p-4 ${
              result.passed
                ? 'border-emerald-500/40 bg-emerald-950/30'
                : 'border-amber-500/40 bg-amber-950/30'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Award
                  className={`h-8 w-8 ${result.passed ? 'text-emerald-400' : 'text-amber-400'}`}
                />
                <div>
                  <div className="text-lg font-bold text-white">
                    Resultado: {result.percentage}% ({result.correctCount}/{result.total})
                  </div>
                  <div className="text-xs text-slate-300">
                    {result.passed
                      ? 'Nivel aprobado (≥ 65% requerido como referencia).'
                      : 'Necesitas repasar algunos objetivos (< 65%). Las preguntas falladas quedan guardadas en "Repasar Preguntas Falladas".'}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {Object.entries(result.byTopic)
                  .sort(([a], [b]) => a.localeCompare(b))
                  .map(([topic, stats]) => (
                    <div
                      key={topic}
                      className="rounded-lg border border-slate-700 bg-slate-900/90 px-3 py-1.5 text-xs"
                    >
                      <span className="font-semibold text-sky-300">{topic}: </span>
                      <span className="text-slate-200">
                        {stats.correct}/{stats.total}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {questions.map((q, idx) => {
          const detail = detailMap.get(q.id);
          const userAns = answers[q.id] ?? [];

          return (
            <div
              key={q.id}
              className="rounded-xl border border-slate-800 bg-slate-900 p-4 text-sm"
            >
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-semibold text-sky-400">
                  Pregunta {idx + 1} · Objetivo {q.objective}
                </span>
                <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                  {q.type === 'single'
                    ? 'Opción única'
                    : q.type === 'multi'
                      ? 'Selección múltiple'
                      : 'Respuesta escrita'}
                </span>
              </div>

              <p className="mb-3 leading-relaxed text-slate-100">{q.prompt}</p>

              {q.type === 'fill' ? (
                <input
                  type="text"
                  disabled={Boolean(result)}
                  value={userAns[0] ?? ''}
                  onChange={(e) => setFill(q.id, e.target.value)}
                  placeholder="Escribe el comando o ruta exacta..."
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-emerald-300 focus:border-sky-400 focus:outline-none"
                />
              ) : (
                <div className="space-y-2">
                  {q.options?.map((opt, optIdx) => {
                    const idxStr = String(optIdx);
                    const selected = userAns.includes(idxStr);
                    return (
                      <button
                        key={idxStr}
                        type="button"
                        disabled={Boolean(result)}
                        onClick={() =>
                          q.type === 'single'
                            ? toggleSingle(q.id, idxStr)
                            : toggleMulti(q.id, idxStr)
                        }
                        className={`flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-xs transition ${
                          selected
                            ? 'border-sky-500 bg-sky-500/15 text-white'
                            : 'border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center border text-[10px] ${
                            q.type === 'single' ? 'rounded-full' : 'rounded'
                          } ${
                            selected
                              ? 'border-sky-400 bg-sky-500 text-white'
                              : 'border-slate-600'
                          }`}
                        >
                          {selected ? '✓' : ''}
                        </span>
                        <span className="font-mono">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {detail && (
                <div
                  className={`mt-3 rounded-lg border p-3 text-xs ${
                    detail.correct
                      ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                      : 'border-rose-500/40 bg-rose-950/30 text-rose-200'
                  }`}
                >
                  <div className="mb-1 flex items-center gap-1.5 font-semibold">
                    {detail.correct ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                        Correcto
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-rose-400" />
                        Incorrecto — Respuesta esperada:{' '}
                        <code className="font-mono text-white">
                          {q.type === 'fill'
                            ? detail.correctAnswers[0]
                            : detail.correctAnswers
                                .map((i) => q.options?.[Number(i)] ?? i)
                                .join(' | ')}
                        </code>
                      </>
                    )}
                  </div>
                  <p className="text-slate-300">{detail.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
