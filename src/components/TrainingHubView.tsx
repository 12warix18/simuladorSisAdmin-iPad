import { BookMarked, Brain, Play, Puzzle, Search } from 'lucide-react';
import { useState } from 'react';
import { CERT_CHEAT_SHEETS } from '../data/cheatSheetsData';
import type { FlashcardReviewState, UsageStats } from '../types';
import { FlashcardsView } from './FlashcardsView';
import { PbqView } from './PbqView';

interface TrainingHubViewProps {
  stats: UsageStats | null;
  onPbqSolved: (pbqId: string) => void;
  onSaveFlashcard: (state: FlashcardReviewState) => void;
  onTryCommand: (cmd: string, env: 'linux' | 'windows') => void;
}

export function TrainingHubView({
  stats,
  onPbqSolved,
  onSaveFlashcard,
  onTryCommand,
}: TrainingHubViewProps) {
  const [tab, setTab] = useState<'pbq' | 'flashcards' | 'cheatsheets'>('pbq');
  const [selectedCert, setSelectedCert] = useState<string>(CERT_CHEAT_SHEETS[0].cert);
  const [search, setSearch] = useState('');

  const q = search.trim().toLowerCase();
  const visibleGroups = CERT_CHEAT_SHEETS.filter((g) => (q ? true : g.cert === selectedCert));

  return (
    <div className="mx-auto flex h-full max-w-6xl flex-col gap-4 overflow-y-auto p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900 px-5 py-3.5">
        <div>
          <h2 className="text-base font-semibold text-white">
            Entrenamiento Avanzado: PBQ, Repetición Espaciada y Chuletas
          </h2>
          <p className="text-xs text-slate-400">
            Ejercicios tipo Performance-Based Question, tarjetas SM-2 con fallos reales y comandos ejecutables al instante.
          </p>
        </div>

        <div className="flex rounded-lg border border-slate-800 bg-slate-950 p-1 text-xs">
          <button
            onClick={() => setTab('pbq')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium ${
              tab === 'pbq' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Puzzle className="h-3.5 w-3.5" />
            PBQ Interactivos
          </button>
          <button
            onClick={() => setTab('flashcards')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium ${
              tab === 'flashcards' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Brain className="h-3.5 w-3.5" />
            Flashcards SM-2
          </button>
          <button
            onClick={() => setTab('cheatsheets')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium ${
              tab === 'cheatsheets' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <BookMarked className="h-3.5 w-3.5" />
            Chuletas Certificación
          </button>
        </div>
      </div>

      {tab === 'pbq' ? (
        <PbqView solvedIds={stats?.pbqSolvedIds ?? []} onSolved={onPbqSolved} />
      ) : tab === 'flashcards' ? (
        <FlashcardsView stats={stats} onSaveCard={onSaveFlashcard} />
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900 p-4">
            <div className="flex flex-wrap gap-1.5">
              {CERT_CHEAT_SHEETS.map((g) => (
                <button
                  key={g.cert}
                  onClick={() => {
                    setSelectedCert(g.cert);
                    setSearch('');
                  }}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                    selectedCert === g.cert && !q
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-950 text-slate-400 hover:text-white'
                  }`}
                >
                  {g.cert}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar comando o concepto..."
                className="w-full rounded-md border border-slate-700 bg-slate-950 py-1.5 pl-8 pr-3 text-xs text-slate-200 focus:border-sky-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-4">
            {visibleGroups.map((group) => {
              const items = group.items.filter(
                (i) =>
                  !q ||
                  i.cmd.toLowerCase().includes(q) ||
                  i.title.toLowerCase().includes(q) ||
                  i.desc.toLowerCase().includes(q)
              );
              if (items.length === 0) return null;
              return (
                <div key={group.cert} className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                  <h3 className={`mb-3 text-xs font-semibold uppercase tracking-wide ${group.badgeColor}`}>
                    {group.cert}
                  </h3>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {items.map((item) => (
                      <div
                        key={`${group.cert}-${item.cmd}`}
                        className="flex flex-col justify-between rounded-lg border border-slate-800 bg-slate-950/70 p-3 text-xs"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-white">{item.title}</span>
                            <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] uppercase text-slate-300">
                              {item.env}
                            </span>
                          </div>
                          <p className="mt-1 text-slate-400">{item.desc}</p>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2 rounded bg-slate-900 px-2.5 py-1.5">
                          <code className="overflow-x-auto font-mono text-[11px] text-emerald-300">
                            {item.cmd}
                          </code>
                          <button
                            onClick={() => onTryCommand(item.cmd, item.env)}
                            className="inline-flex shrink-0 items-center gap-1 rounded bg-sky-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-sky-500"
                          >
                            <Play className="h-3 w-3" />
                            Probar ahora
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
