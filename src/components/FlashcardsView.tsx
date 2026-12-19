import { Brain, Check, RotateCw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  BUILTIN_FLASHCARDS,
  buildDynamicWrongFlashcards,
  scheduleFlashcard,
  type FlashcardItem,
} from '../data/flashcardsData';
import type { FlashcardReviewState, UsageStats } from '../types';

interface FlashcardsViewProps {
  stats: UsageStats | null;
  onSaveCard: (state: FlashcardReviewState) => void;
}

export function FlashcardsView({ stats, onSaveCard }: FlashcardsViewProps) {
  const [certFilter, setCertFilter] = useState<string>('all');
  const [wrongOnly, setWrongOnly] = useState(false);
  const [dueOnly, setDueOnly] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [index, setIndex] = useState(0);

  const wrongIds = useMemo(
    () => [...(stats?.wrongQuestionIds ?? []), ...(stats?.practiceWrongIds ?? [])],
    [stats?.wrongQuestionIds, stats?.practiceWrongIds]
  );

  const allCards = useMemo<FlashcardItem[]>(() => {
    const wrongCards = buildDynamicWrongFlashcards(wrongIds);
    return [...wrongCards, ...BUILTIN_FLASHCARDS];
  }, [wrongIds]);

  const certList = useMemo(
    () => Array.from(new Set(allCards.map((c) => c.cert))),
    [allCards]
  );

  const progress = stats?.flashcardProgress ?? {};
  const nowIso = new Date().toISOString();

  const deck = useMemo(() => {
    return allCards.filter((c) => {
      if (wrongOnly && !c.isWrongReview) return false;
      if (certFilter !== 'all' && c.cert !== certFilter) return false;
      if (dueOnly) {
        const st = progress[c.id];
        if (st && st.dueAt > nowIso) return false;
      }
      return true;
    });
  }, [allCards, wrongOnly, certFilter, dueOnly, progress, nowIso]);

  const currentCard = deck[index % Math.max(1, deck.length)];

  useEffect(() => {
    setFlipped(false);
  }, [currentCard?.id]);

  const handleRate = (rating: 1 | 2 | 3 | 4) => {
    if (!currentCard) return;
    const next = scheduleFlashcard(progress[currentCard.id], currentCard.id, rating);
    onSaveCard(next);
    setFlipped(false);
    setIndex((i) => i + 1);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900 p-4 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <Brain className="h-4 w-4 text-fuchsia-400" />
          <span className="font-semibold text-white">Mazo SM-2:</span>
          <select
            value={certFilter}
            onChange={(e) => {
              setCertFilter(e.target.value);
              setIndex(0);
            }}
            className="rounded-md border border-slate-700 bg-slate-950 px-2.5 py-1 text-slate-200 focus:border-sky-500 focus:outline-none"
          >
            <option value="all">Todas las certificaciones ({allCards.length})</option>
            {certList.map((cert) => (
              <option key={cert} value={cert}>
                {cert}
              </option>
            ))}
          </select>

          <button
            onClick={() => {
              setDueOnly((d) => !d);
              setIndex(0);
            }}
            className={`rounded-md border px-2.5 py-1 font-medium ${
              dueOnly ? 'border-sky-500/50 bg-sky-500/15 text-sky-300' : 'border-slate-700 bg-slate-950 text-slate-400'
            }`}
          >
            {dueOnly ? 'Pendientes hoy' : 'Mostrar todas'}
          </button>

          <button
            onClick={() => {
              setWrongOnly((w) => !w);
              setIndex(0);
            }}
            className={`rounded-md border px-2.5 py-1 font-medium ${
              wrongOnly
                ? 'border-rose-500/50 bg-rose-500/15 text-rose-300'
                : 'border-slate-700 bg-slate-950 text-slate-400'
            }`}
          >
            Solo preguntas falladas ({wrongIds.length})
          </button>
        </div>

        <span className="text-slate-400">
          En cola: <strong className="text-white">{deck.length}</strong> tarjetas · Repasadas:{' '}
          <strong className="text-emerald-400">{Object.keys(progress).length}</strong>
        </span>
      </div>

      {!currentCard ? (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/15 p-8 text-center">
          <Check className="mx-auto h-8 w-8 text-emerald-400" />
          <h3 className="mt-2 text-base font-semibold text-white">¡Todas las tarjetas pendientes repasadas!</h3>
          <p className="mt-1 text-xs text-slate-400">
            Cambia a &quot;Mostrar todas&quot; si deseas seguir practicando tarjetas ya programadas para próximos días.
          </p>
        </div>
      ) : (
        <div className="mx-auto max-w-2xl space-y-4">
          <div
            onClick={() => setFlipped((f) => !f)}
            className="cursor-pointer rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-xl transition hover:border-sky-500/60"
          >
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="rounded bg-fuchsia-500/20 px-2 py-0.5 font-semibold text-fuchsia-300">
                  {currentCard.cert}
                </span>
                {currentCard.isWrongReview && (
                  <span className="rounded bg-rose-500/20 px-2 py-0.5 text-rose-300">Fallada antes</span>
                )}
              </div>
              <span className="inline-flex items-center gap-1 text-slate-400">
                <RotateCw className="h-3.5 w-3.5" />
                {flipped ? 'Respuesta' : 'Clic para girar'}
              </span>
            </div>

            <div className="my-6 min-h-[110px]">
              <p className="text-base font-medium leading-relaxed text-white">{currentCard.front}</p>
              {flipped && (
                <div className="mt-4 border-t border-slate-800 pt-4">
                  <p className="whitespace-pre-line text-sm leading-relaxed text-emerald-300">
                    {currentCard.back}
                  </p>
                  {currentCard.command && (
                    <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-950 px-3 py-2 font-mono text-xs text-sky-300">
                      {currentCard.command}
                    </pre>
                  )}
                </div>
              )}
            </div>
          </div>

          {flipped && (
            <div className="grid grid-cols-4 gap-2 text-xs">
              <button
                onClick={() => handleRate(1)}
                className="rounded-lg border border-rose-500/40 bg-rose-500/15 py-2.5 font-semibold text-rose-200 hover:bg-rose-500/25"
              >
                Otra vez · 10m
              </button>
              <button
                onClick={() => handleRate(2)}
                className="rounded-lg border border-amber-500/40 bg-amber-500/15 py-2.5 font-semibold text-amber-200 hover:bg-amber-500/25"
              >
                Difícil · 1d
              </button>
              <button
                onClick={() => handleRate(3)}
                className="rounded-lg border border-sky-500/40 bg-sky-500/15 py-2.5 font-semibold text-sky-200 hover:bg-sky-500/25"
              >
                Bien · 3-7d
              </button>
              <button
                onClick={() => handleRate(4)}
                className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 py-2.5 font-semibold text-emerald-200 hover:bg-emerald-500/25"
              >
                Fácil · 7-14d
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
