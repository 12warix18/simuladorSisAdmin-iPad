import {
  Award,
  BookOpen,
  CheckCircle2,
  Eye,
  FileText,
  Filter,
  RotateCcw,
  Shuffle,
  Sparkles,
  Terminal as TerminalIcon,
  Trash2,
  Upload,
  XCircle,
} from 'lucide-react';
import { Fragment, useCallback, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { createPracticeSandboxSim, type LinuxSimulator } from '../engines/linuxSim';
import { webLabManager } from '../services/webLabManager';
import type {
  PracticeExamLevel,
  PracticeGradeResult,
  PracticeQuestion,
  UsageStats,
} from '../types';
import { TerminalPane } from './TerminalPane';

interface PracticeViewProps {
  stats: UsageStats | null;
  onProgressUpdated?: () => void;
}

type ExamFilter = 'all' | PracticeExamLevel;
type PracticeModeKind = 'section' | 'random' | 'wrong' | 'subset';
type CorrectionMode = 'immediate' | 'end';

interface CheckedResult {
  correct: boolean;
  correctAnswers: string[];
  correctLetters: string[];
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function PracticeView({ stats, onProgressUpdated }: PracticeViewProps) {
  const [customVersion, setCustomVersion] = useState(0);
  const [importNotice, setImportNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const csvInputRef = useRef<HTMLInputElement | null>(null);

  const allSections = useMemo(() => {
    void customVersion;
    return webLabManager.listPracticeSections();
  }, [customVersion]);
  const customSets = useMemo(() => {
    void customVersion;
    return webLabManager.listCustomPracticeSets();
  }, [customVersion]);
  const initialSectionId = allSections[0]?.id ?? '';

  const [examFilter, setExamFilter] = useState<ExamFilter>('all');
  const [modeKind, setModeKind] = useState<PracticeModeKind>('section');
  const [activeSectionId, setActiveSectionId] = useState<string>(initialSectionId);
  const [correctionMode, setCorrectionMode] = useState<CorrectionMode>('immediate');

  const [questions, setQuestions] = useState<PracticeQuestion[]>(() =>
    initialSectionId ? webLabManager.getPracticeQuestions({ sectionId: initialSectionId }) : []
  );
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [checkedById, setCheckedById] = useState<Record<string, CheckedResult>>({});
  const [revealedById, setRevealedById] = useState<Record<string, boolean>>({});
  const [openDrafts, setOpenDrafts] = useState<Record<string, string>>({});
  const [isShuffled, setIsShuffled] = useState(false);
  const [summary, setSummary] = useState<PracticeGradeResult | null>(null);
  const [sessionRecorded, setSessionRecorded] = useState(false);

  const [showTerminal, setShowTerminal] = useState(false);
  const sandboxSimRef = useRef<LinuxSimulator | null>(null);
  const subscribersRef = useRef(new Set<(text: string) => void>());

  const getSandboxSim = useCallback((): LinuxSimulator => {
    if (!sandboxSimRef.current) {
      sandboxSimRef.current = createPracticeSandboxSim();
    }
    return sandboxSimRef.current;
  }, []);

  const subscribeSandboxOutput = useCallback((cb: (text: string) => void) => {
    subscribersRef.current.add(cb);
    return () => {
      subscribersRef.current.delete(cb);
    };
  }, []);

  const getSandboxPrompt = useCallback(() => {
    const sim = getSandboxSim();
    return `${sim.currentUser}@lpic-practica:${sim.cwd}# `;
  }, [getSandboxSim]);

  const runSandboxCommand = useCallback(
    async (line: string) => {
      const sim = getSandboxSim();
      const res = sim.execute(line);
      return {
        output: [res.stdout, res.stderr].filter(Boolean).join('\n'),
        exitCode: res.exitCode,
        clear: res.clear,
      };
    },
    [getSandboxSim]
  );

  const restartSandbox = useCallback(() => {
    const fresh = createPracticeSandboxSim();
    sandboxSimRef.current = fresh;
    const prompt = `${fresh.currentUser}@lpic-practica:${fresh.cwd}# `;
    const msg = `\x1b[2J\x1b[H\x1b[36m[Sandbox Bash reiniciado — archivos de práctica restaurados]\x1b[0m\r\n${prompt}`;
    for (const cb of subscribersRef.current) cb(msg);
  }, []);

  const practiceProgress = stats?.practiceProgress ?? {};
  const wrongBankCount = stats?.practiceWrongIds?.length ?? 0;

  const totalQuestionsCount = useMemo(
    () => allSections.reduce((acc, s) => acc + s.questionCount, 0),
    [allSections]
  );
  const completedSectionsCount = useMemo(
    () => allSections.filter((s) => practiceProgress[s.id]?.completed).length,
    [allSections, practiceProgress]
  );

  const visibleSections = useMemo(() => {
    if (examFilter === 'all') return allSections;
    return allSections.filter((s) => s.exam === examFilter);
  }, [allSections, examFilter]);

  const examCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const s of allSections) counts[s.exam] = (counts[s.exam] ?? 0) + 1;
    return counts;
  }, [allSections]);

  const EXAM_FILTER_BUTTONS: Array<{ id: ExamFilter; label: string; activeCls: string }> = [
    { id: 'all', label: `Todos (${allSections.length})`, activeCls: 'bg-sky-600 text-white' },
    { id: 'LPIC-1', label: `LPIC-1 (${examCounts['LPIC-1'] ?? 0})`, activeCls: 'bg-sky-600 text-white' },
    { id: 'LPIC-2', label: `LPIC-2 (${examCounts['LPIC-2'] ?? 0})`, activeCls: 'bg-violet-600 text-white' },
    { id: 'LPIC-3', label: `LPIC-3 (${examCounts['LPIC-3'] ?? 0})`, activeCls: 'bg-amber-600 text-white' },
    { id: 'MD-102', label: `MD-102 (${examCounts['MD-102'] ?? 0})`, activeCls: 'bg-cyan-600 text-white' },
    { id: 'CCNA', label: `CCNA (${examCounts['CCNA'] ?? 0})`, activeCls: 'bg-teal-600 text-white' },
    { id: 'AZ-900', label: `AZ-900 (${examCounts['AZ-900'] ?? 0})`, activeCls: 'bg-blue-600 text-white' },
    { id: 'AZ-104', label: `AZ-104 (${examCounts['AZ-104'] ?? 0})`, activeCls: 'bg-indigo-600 text-white' },
    { id: 'Security+', label: `Sec+ (${examCounts['Security+'] ?? 0})`, activeCls: 'bg-rose-600 text-white' },
    { id: 'AWS SAA-C03', label: `AWS SAA (${examCounts['AWS SAA-C03'] ?? 0})`, activeCls: 'bg-orange-600 text-white' },
    { id: 'Custom', label: `CSV (${examCounts['Custom'] ?? 0})`, activeCls: 'bg-emerald-600 text-white' },
  ];

  const handleImportCsvFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const imported = webLabManager.importCustomPracticeCsv(text, file.name);
      setCustomVersion((v) => v + 1);
      const firstSec = imported.sections[0];
      if (firstSec) {
        setExamFilter('Custom');
        setModeKind('section');
        setActiveSectionId(firstSec.id);
        resetRunState(webLabManager.getPracticeQuestions({ sectionId: firstSec.id }), false);
      }
      setImportNotice({
        kind: 'ok',
        text: `Importado "${imported.name}" (${imported.questions.length} preguntas).`,
      });
      onProgressUpdated?.();
    } catch (err) {
      setImportNotice({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Error al leer el archivo CSV.',
      });
    }
  };

  const handleDeleteCustomSet = (setId: string) => {
    const target = customSets.find((s) => s.id === setId);
    webLabManager.removeCustomPracticeSet(setId);
    setCustomVersion((v) => v + 1);
    setImportNotice({ kind: 'ok', text: `Banco "${target?.name ?? 'Custom'}" eliminado.` });
    if (target?.sections.some((s) => s.id === activeSectionId)) {
      const fallback = webLabManager.listPracticeSections()[0];
      setExamFilter('all');
      if (fallback) {
        setModeKind('section');
        setActiveSectionId(fallback.id);
        resetRunState(webLabManager.getPracticeQuestions({ sectionId: fallback.id }), false);
      }
    }
    onProgressUpdated?.();
  };

  const resetRunState = (nextQuestions: PracticeQuestion[], shuffled = false) => {
    setQuestions(nextQuestions);
    setAnswers({});
    setCheckedById({});
    setRevealedById({});
    setOpenDrafts({});
    setIsShuffled(shuffled);
    setSummary(null);
    setSessionRecorded(false);
  };

  const selectSection = (sectionId: string) => {
    setModeKind('section');
    setActiveSectionId(sectionId);
    resetRunState(webLabManager.getPracticeQuestions({ sectionId }), false);
  };

  const startRandomPractice = () => {
    setModeKind('random');
    resetRunState(webLabManager.getPracticeQuestions({ exam: examFilter, randomCount: 20 }), false);
  };

  const startWrongReview = () => {
    setModeKind('wrong');
    resetRunState(webLabManager.getPracticeQuestions({ exam: examFilter, wrongOnly: true }), false);
  };

  const handleRestart = () => {
    if (modeKind === 'section') {
      resetRunState(webLabManager.getPracticeQuestions({ sectionId: activeSectionId }), false);
    } else if (modeKind === 'random') {
      resetRunState(webLabManager.getPracticeQuestions({ exam: examFilter, randomCount: 20 }), false);
    } else if (modeKind === 'wrong') {
      resetRunState(webLabManager.getPracticeQuestions({ exam: examFilter, wrongOnly: true }), false);
    } else {
      resetRunState(questions, false);
    }
  };

  const handleShuffleCurrent = () => {
    resetRunState(shuffleArray(questions), true);
  };

  const handlePracticeFailedFromRun = () => {
    if (!summary) return;
    const failedIds = new Set(summary.details.filter((d) => !d.correct).map((d) => d.id));
    const subset = questions.filter((q) => failedIds.has(q.id));
    if (subset.length === 0) return;
    setModeKind('subset');
    resetRunState(subset, false);
  };

  const toggleOption = (q: PracticeQuestion, optIdx: string) => {
    if (summary || checkedById[q.id]) return;
    setAnswers((prev) => {
      if (q.type === 'single') {
        return { ...prev, [q.id]: [optIdx] };
      }
      const nextSet = new Set(prev[q.id] ?? []);
      if (nextSet.has(optIdx)) nextSet.delete(optIdx);
      else nextSet.add(optIdx);
      return { ...prev, [q.id]: Array.from(nextSet) };
    });
  };

  const handleCheckSingle = (q: PracticeQuestion) => {
    if (checkedById[q.id] || summary) return;
    const userAns = answers[q.id] ?? [];
    if (userAns.length === 0) return;

    const graded = webLabManager.gradePracticeQuestion(q.id, userAns);
    const nextChecked = { ...checkedById, [q.id]: graded };
    setCheckedById(nextChecked);

    if (Object.keys(nextChecked).length === questions.length && !sessionRecorded) {
      const result = webLabManager.gradePracticeSession(
        modeKind === 'section' ? activeSectionId : modeKind,
        answers,
        questions.map((item) => item.id),
        modeKind === 'section'
      );
      setSummary(result);
      setSessionRecorded(true);
    }

    onProgressUpdated?.();
  };

  const handleSelfEvaluateOpen = (q: PracticeQuestion, choice: 'self-correct' | 'self-wrong') => {
    if (checkedById[q.id] || summary) return;
    const nextAnswers = { ...answers, [q.id]: [choice] };
    setAnswers(nextAnswers);
    setRevealedById((prev) => ({ ...prev, [q.id]: true }));

    const graded = webLabManager.gradePracticeQuestion(q.id, [choice]);
    const nextChecked = { ...checkedById, [q.id]: graded };
    setCheckedById(nextChecked);

    if (Object.keys(nextChecked).length === questions.length && !sessionRecorded) {
      const result = webLabManager.gradePracticeSession(
        modeKind === 'section' ? activeSectionId : modeKind,
        nextAnswers,
        questions.map((item) => item.id),
        modeKind === 'section'
      );
      setSummary(result);
      setSessionRecorded(true);
    }

    onProgressUpdated?.();
  };

  const handleRevealAllOpen = () => {
    const next: Record<string, boolean> = { ...revealedById };
    for (const q of questions) {
      if (q.type === 'open') {
        next[q.id] = true;
      }
    }
    setRevealedById(next);
  };

  const handleGradeAllAtEnd = () => {
    if (questions.length === 0 || summary) return;
    const result = webLabManager.gradePracticeSession(
      modeKind === 'section' ? activeSectionId : modeKind,
      answers,
      questions.map((item) => item.id),
      modeKind === 'section'
    );

    const nextChecked: Record<string, CheckedResult> = {};
    const nextRevealed: Record<string, boolean> = { ...revealedById };
    for (const q of questions) {
      if (q.type === 'open') {
        nextRevealed[q.id] = true;
      }
    }
    for (const d of result.details) {
      nextChecked[d.id] = {
        correct: d.correct,
        correctAnswers: d.correctAnswers,
        correctLetters: d.correctLetters,
      };
    }

    setRevealedById(nextRevealed);
    setCheckedById(nextChecked);
    setSummary(result);
    setSessionRecorded(true);
    onProgressUpdated?.();
  };

  const activeSectionMeta = allSections.find((s) => s.id === activeSectionId);
  const filterLabel = examFilter === 'all' ? 'LPIC, MD-102 & Custom' : examFilter;
  const activeTitle =
    modeKind === 'section'
      ? `${activeSectionMeta?.exam ?? 'Práctica'} · ${activeSectionMeta?.title ?? 'Sección'}`
      : modeKind === 'random'
        ? `Práctica Aleatoria (20 preguntas · ${filterLabel})`
        : modeKind === 'wrong'
          ? `Repasar Preguntas Falladas (${filterLabel})`
          : 'Repaso de Fallos de la Sesión';

  const allOpen = questions.length > 0 && questions.every((q) => q.type === 'open');
  const answeredCount = questions.filter((q) => (answers[q.id]?.length ?? 0) > 0).length;
  const checkedCount = Object.keys(checkedById).length;
  const failedInRunCount = summary ? summary.details.filter((d) => !d.correct).length : 0;

  return (
    <div className="grid h-full min-h-0 grid-cols-12 gap-3 p-3">
      {/* Sidebar izquierdo: selector de examen y capítulos */}
      <aside className="col-span-12 flex min-h-0 flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900 lg:col-span-4 xl:col-span-3">
        <div className="space-y-3 border-b border-slate-800 p-3.5">
          <div>
            <div className="flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-1.5 text-sm font-semibold text-white">
                <BookOpen className="h-4 w-4 text-sky-400" />
                Prácticas Multi-Certificación
              </h2>
              <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                {completedSectionsCount}/{allSections.length}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-400">
              Banco de {totalQuestionsCount} preguntas por capítulos y escenarios prácticos.
            </p>
          </div>

          <div className="flex flex-wrap gap-1 rounded-lg border border-slate-800 bg-slate-950 p-1.5 text-[11px]">
            {EXAM_FILTER_BUTTONS.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setExamFilter(btn.id)}
                className={`rounded-md px-2 py-1 font-medium transition ${
                  examFilter === btn.id ? btn.activeCls : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="space-y-1.5">
            <input
              ref={csvInputRef}
              type="file"
              accept=".csv,text/csv"
              className="hidden"
              onChange={(e) => void handleImportCsvFile(e)}
            />
            <button
              type="button"
              onClick={() => csvInputRef.current?.click()}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 hover:bg-emerald-500/20"
              title="Sube un CSV propio (formato LPIC 10 cols o Escenarios 7 cols)"
            >
              <Upload className="h-3.5 w-3.5" />
              Importar CSV propio
            </button>
            {importNotice && (
              <div
                className={`rounded-md border px-2.5 py-1.5 text-[11px] ${
                  importNotice.kind === 'ok'
                    ? 'border-emerald-500/40 bg-emerald-950/40 text-emerald-200'
                    : 'border-rose-500/40 bg-rose-950/40 text-rose-200'
                }`}
              >
                {importNotice.text}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
            <button
              type="button"
              onClick={startRandomPractice}
              className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${
                modeKind === 'random'
                  ? 'border-sky-500 bg-sky-500/15 text-white'
                  : 'border-slate-800 bg-slate-950/70 text-slate-200 hover:border-slate-700'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-sky-400" />
                Práctica Aleatoria (20 preg)
              </span>
              <span className="text-[10px] text-slate-400">Mix</span>
            </button>

            <button
              type="button"
              onClick={startWrongReview}
              className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${
                modeKind === 'wrong'
                  ? 'border-amber-500 bg-amber-500/15 text-white'
                  : 'border-slate-800 bg-slate-950/70 text-slate-200 hover:border-slate-700'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <Filter className="h-3.5 w-3.5 text-amber-400" />
                Repasar Falladas
              </span>
              <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300">
                {wrongBankCount}
              </span>
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-1.5 overflow-y-auto p-2.5">
          {visibleSections.length === 0 && (
            <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-center text-xs text-slate-400">
              No hay secciones en esta categoría. Puedes importar un CSV con el botón superior.
            </div>
          )}
          {visibleSections.map((sec) => {
            const selected = modeKind === 'section' && activeSectionId === sec.id;
            const prog = practiceProgress[sec.id];
            const owningCustomSet =
              sec.exam === 'Custom' ? customSets.find((cs) => sec.id.startsWith(`${cs.id}-`)) : undefined;
            const badgeColor =
              sec.exam === 'LPIC-1'
                ? 'bg-sky-500/20 text-sky-300'
                : sec.exam === 'LPIC-2'
                  ? 'bg-violet-500/20 text-violet-300'
                  : sec.exam === 'LPIC-3'
                    ? 'bg-amber-500/20 text-amber-300'
                    : sec.exam === 'CCNA'
                      ? 'bg-teal-500/20 text-teal-300'
                      : sec.exam === 'AZ-900'
                        ? 'bg-blue-500/20 text-blue-300'
                        : sec.exam === 'AZ-104'
                          ? 'bg-indigo-500/20 text-indigo-300'
                          : sec.exam === 'Security+'
                            ? 'bg-rose-500/20 text-rose-300'
                            : sec.exam === 'AWS SAA-C03'
                              ? 'bg-orange-500/20 text-orange-300'
                              : sec.exam === 'Custom'
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : 'bg-cyan-500/20 text-cyan-300';

            return (
              <div
                key={sec.id}
                className={`group flex items-start gap-1 rounded-lg border px-3 py-2 transition ${
                  selected
                    ? 'border-sky-500 bg-sky-500/15 text-white'
                    : 'border-slate-800/80 bg-slate-950/60 text-slate-300 hover:border-slate-700 hover:bg-slate-950'
                }`}
              >
                <button
                  type="button"
                  onClick={() => selectSection(sec.id)}
                  className="min-w-0 flex-1 text-left"
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${badgeColor}`}>
                      {sec.exam}
                    </span>
                    <div className="flex items-center gap-1.5 text-[10px]">
                      {prog?.completed ? (
                        <span className="inline-flex items-center gap-0.5 rounded bg-emerald-500/20 px-1.5 py-0.5 font-semibold text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          {prog.bestPercentage}%
                        </span>
                      ) : prog ? (
                        <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-semibold text-amber-300">
                          {prog.bestPercentage}%
                        </span>
                      ) : null}
                      <span className="text-slate-400">
                        {sec.scenarioCount
                          ? `${sec.scenarioCount} esc · ${sec.questionCount} preg`
                          : `${sec.questionCount} preg`}
                      </span>
                    </div>
                  </div>
                  <div className="text-xs font-medium leading-snug">{sec.title}</div>
                </button>
                {owningCustomSet && (
                  <button
                    type="button"
                    onClick={() => handleDeleteCustomSet(owningCustomSet.id)}
                    className="mt-0.5 shrink-0 rounded p-1 text-slate-500 hover:bg-rose-500/20 hover:text-rose-300"
                    title={`Eliminar banco CSV "${owningCustomSet.name}"`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </aside>

      {/* Panel derecho: zona de práctica */}
      <section className="col-span-12 flex min-h-0 flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900 lg:col-span-8 xl:col-span-9">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-4 py-3">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-white">{activeTitle}</h3>
            <p className="text-xs text-slate-400">
              {allOpen
                ? `Evaluadas ${checkedCount} / ${questions.length}`
                : `Respondidas ${answeredCount} / ${questions.length}${
                    correctionMode === 'immediate' && questions.length > 0
                      ? ` · Comprobadas ${checkedCount} / ${questions.length}`
                      : ''
                  }`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {allOpen ? (
              <button
                type="button"
                onClick={handleRevealAllOpen}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-1.5 text-xs font-medium text-cyan-200 hover:bg-cyan-500/20"
              >
                <Eye className="h-3.5 w-3.5" />
                Revelar todas
              </button>
            ) : (
              <div className="flex rounded-lg border border-slate-800 bg-slate-950 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setCorrectionMode('immediate')}
                  className={`rounded-md px-2.5 py-1 font-medium transition ${
                    correctionMode === 'immediate'
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Corrección inmediata
                </button>
                <button
                  type="button"
                  onClick={() => setCorrectionMode('end')}
                  className={`rounded-md px-2.5 py-1 font-medium transition ${
                    correctionMode === 'end'
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Corregir al final
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={handleShuffleCurrent}
              disabled={questions.length < 2}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 disabled:opacity-40"
              title="Mezclar el orden de las preguntas"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Mezclar
            </button>

            <button
              type="button"
              onClick={handleRestart}
              disabled={questions.length === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reiniciar
            </button>

            {!allOpen && correctionMode === 'end' && !summary && questions.length > 0 && (
              <button
                type="button"
                onClick={handleGradeAllAtEnd}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-500"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Corregir Práctica
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowTerminal((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                showTerminal
                  ? 'border-emerald-500 bg-emerald-600 text-white'
                  : 'border-slate-700 bg-slate-800 text-emerald-300 hover:bg-slate-700'
              }`}
              title="Abrir o cerrar la terminal Bash con todos los comandos en esta práctica"
            >
              <TerminalIcon className="h-3.5 w-3.5" />
              Terminal Bash
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4">
          {questions.length === 0 ? (
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-8 text-center">
              <p className="text-sm font-medium text-slate-200">
                {modeKind === 'wrong'
                  ? 'No tienes preguntas falladas pendientes en esta categoría.'
                  : 'No hay preguntas disponibles para esta selección.'}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Selecciona cualquier capítulo del menú izquierdo o inicia una Práctica Aleatoria.
              </p>
            </div>
          ) : (
            <>
              {summary && (
                <div
                  className={`rounded-xl border p-4 ${
                    summary.passed
                      ? 'border-emerald-500/40 bg-emerald-950/30'
                      : 'border-amber-500/40 bg-amber-950/30'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Award
                        className={`h-8 w-8 shrink-0 ${
                          summary.passed ? 'text-emerald-400' : 'text-amber-400'
                        }`}
                      />
                      <div>
                        <div className="text-base font-bold text-white">
                          Resultado: {summary.percentage}% ({summary.correctCount}/{summary.total})
                        </div>
                        <div className="text-xs text-slate-300">
                          {summary.passed
                            ? 'Práctica superada (≥ 70%). Progreso guardado en tus estadísticas.'
                            : 'Por debajo del 70%. Puedes repasar las preguntas falladas al instante.'}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {failedInRunCount > 0 && (
                        <button
                          type="button"
                          onClick={handlePracticeFailedFromRun}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-500"
                        >
                          <Filter className="h-3.5 w-3.5" />
                          Practicar solo las falladas ({failedInRunCount})
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleRestart}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-slate-700"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Repetir práctica
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {questions.map((q, idx) => {
                const selected = answers[q.id] ?? [];
                const checked = checkedById[q.id];
                const isLocked = Boolean(checked || summary);
                const isRevealed = Boolean(revealedById[q.id] || checked || summary);

                const groupScenarios = modeKind === 'section' && !isShuffled;
                const prevScenario = idx > 0 ? questions[idx - 1].scenarioTitle : undefined;
                const showScenarioBanner =
                  groupScenarios &&
                  q.type === 'open' &&
                  Boolean(q.scenarioTitle) &&
                  q.scenarioTitle !== prevScenario;

                return (
                  <Fragment key={q.id}>
                    {showScenarioBanner && (
                      <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-4">
                        <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-cyan-300">
                          <FileText className="h-4 w-4" />
                          {q.scenarioTitle} · Contexto del caso
                        </div>
                        <p className="text-sm leading-relaxed text-slate-200">{q.scenarioContext}</p>
                      </div>
                    )}

                    <article className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-sky-400">
                            Pregunta {idx + 1} de {questions.length}
                          </span>
                          <span className="text-slate-500">·</span>
                          <span className="text-slate-400">
                            {q.exam} · {q.section}
                            {q.scenarioTitle ? ` · ${q.scenarioTitle}` : ''} (#{q.number})
                          </span>
                        </div>
                        <span
                          className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                            q.type === 'open'
                              ? 'bg-cyan-500/20 text-cyan-300'
                              : q.type === 'multi'
                                ? 'bg-violet-500/20 text-violet-300'
                                : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {q.type === 'open'
                            ? 'Caso práctico (autoevaluación)'
                            : q.type === 'multi'
                              ? `Selección múltiple (${q.correctAnswers.length})`
                              : 'Opción única'}
                        </span>
                      </div>

                      {!groupScenarios && q.type === 'open' && q.scenarioContext && (
                        <div className="mb-3 rounded-lg border border-cyan-500/25 bg-cyan-950/15 px-3 py-2.5 text-xs leading-relaxed text-slate-300">
                          <span className="font-semibold text-cyan-300">
                            {q.scenarioTitle ?? 'Escenario'}:{' '}
                          </span>
                          {q.scenarioContext}
                        </div>
                      )}

                      <p className="mb-3 text-sm leading-relaxed text-slate-100">{q.prompt}</p>

                      {q.type === 'open' ? (
                        <div className="space-y-3">
                          <textarea
                            rows={3}
                            disabled={isLocked}
                            value={openDrafts[q.id] ?? ''}
                            onChange={(e) =>
                              setOpenDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                            }
                            placeholder="Escribe tu respuesta o puntos clave antes de revelar la solución..."
                            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none disabled:opacity-70"
                          />

                          {!isRevealed ? (
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedById((prev) => ({ ...prev, [q.id]: true }))
                              }
                              className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-cyan-500"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              Revelar respuesta modelo
                            </button>
                          ) : (
                            <div className="space-y-2.5">
                              <div className="rounded-lg border border-cyan-500/30 bg-slate-900/90 p-3">
                                <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-cyan-300">
                                  Respuesta modelo oficial
                                </div>
                                <p className="text-sm leading-relaxed text-slate-100">
                                  {q.modelAnswer}
                                </p>
                                {q.explanation && (
                                  <div className="mt-2.5 border-t border-slate-800 pt-2">
                                    <div className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-amber-300">
                                      Comandos y procedimiento paso a paso
                                    </div>
                                    <pre className="whitespace-pre-wrap rounded bg-slate-950 p-2 font-mono text-xs leading-relaxed text-emerald-200">
                                      {q.explanation}
                                    </pre>
                                  </div>
                                )}
                              </div>

                              {!checked ? (
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-xs text-slate-400">Autoevaluación:</span>
                                  <button
                                    type="button"
                                    onClick={() => handleSelfEvaluateOpen(q, 'self-correct')}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/50 bg-emerald-600/20 px-3 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-600/35"
                                  >
                                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                                    La sabía / Correcta
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleSelfEvaluateOpen(q, 'self-wrong')}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/50 bg-rose-600/20 px-3 py-1.5 text-xs font-semibold text-rose-200 hover:bg-rose-600/35"
                                  >
                                    <XCircle className="h-3.5 w-3.5 text-rose-400" />
                                    Necesito repasar
                                  </button>
                                </div>
                              ) : (
                                <div
                                  className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold ${
                                    checked.correct
                                      ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                                      : 'border-rose-500/40 bg-rose-950/30 text-rose-200'
                                  }`}
                                >
                                  {checked.correct ? (
                                    <>
                                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                                      Marcada como correcta
                                    </>
                                  ) : (
                                    <>
                                      <XCircle className="h-4 w-4 text-rose-400" />
                                      Añadida a &quot;Repasar Falladas&quot;
                                    </>
                                  )}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      ) : (
                        <>
                          <div className="space-y-2">
                            {q.options.map((opt, optIdx) => {
                              const idxStr = String(optIdx);
                              const isSelected = selected.includes(idxStr);
                              const isCorrectOption =
                                checked?.correctAnswers.includes(idxStr) ?? false;
                              const isWrongSelected = Boolean(
                                checked && isSelected && !isCorrectOption
                              );

                              let cardStyle =
                                'border-slate-800 bg-slate-900/90 text-slate-200 hover:border-slate-700';
                              let badgeStyle = 'border-slate-600 bg-slate-950 text-slate-300';

                              if (checked) {
                                if (isCorrectOption) {
                                  cardStyle =
                                    'border-emerald-500/70 bg-emerald-950/40 text-emerald-100';
                                  badgeStyle = 'border-emerald-400 bg-emerald-600 text-white';
                                } else if (isWrongSelected) {
                                  cardStyle = 'border-rose-500/70 bg-rose-950/40 text-rose-100';
                                  badgeStyle = 'border-rose-400 bg-rose-600 text-white';
                                } else {
                                  cardStyle = 'border-slate-800/70 bg-slate-900/40 text-slate-400';
                                }
                              } else if (isSelected) {
                                cardStyle = 'border-sky-500 bg-sky-500/15 text-white';
                                badgeStyle = 'border-sky-400 bg-sky-600 text-white';
                              }

                              return (
                                <button
                                  key={idxStr}
                                  type="button"
                                  disabled={isLocked}
                                  onClick={() => toggleOption(q, idxStr)}
                                  className={`flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-sm leading-relaxed transition ${cardStyle}`}
                                >
                                  <span
                                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border text-[11px] font-bold ${
                                      q.type === 'single' ? 'rounded-full' : 'rounded'
                                    } ${badgeStyle}`}
                                  >
                                    {OPTION_LETTERS[optIdx]}
                                  </span>
                                  <span className="flex-1">{opt}</span>
                                </button>
                              );
                            })}
                          </div>

                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                            {correctionMode === 'immediate' && !checked && (
                              <button
                                type="button"
                                disabled={selected.length === 0}
                                onClick={() => handleCheckSingle(q)}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Comprobar respuesta
                              </button>
                            )}

                            {checked && (
                              <div
                                className={`w-full space-y-1.5 rounded-lg border px-3 py-2 text-xs ${
                                  checked.correct
                                    ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                                    : 'border-rose-500/40 bg-rose-950/30 text-rose-200'
                                }`}
                              >
                                <div className="inline-flex items-center gap-1.5 font-semibold">
                                  {checked.correct ? (
                                    <>
                                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                                      Respuesta correcta ({checked.correctLetters.join(', ')})
                                    </>
                                  ) : (
                                    <>
                                      <XCircle className="h-4 w-4 text-rose-400" />
                                      Incorrecto — Correcta: {checked.correctLetters.join(', ')}
                                    </>
                                  )}
                                </div>
                                {q.explanation && (
                                  <p className="text-xs leading-relaxed text-slate-200/95">
                                    {q.explanation}
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        </>
                      )}
                    </article>
                  </Fragment>
                );
              })}
            </>
          )}
        </div>

        {showTerminal && (
          <div className="h-80 shrink-0 border-t border-slate-800 bg-slate-950/60 p-2">
            <TerminalPane
              activeLab={null}
              session={null}
              envMode="linux"
              headerTitle="Terminal Bash de Práctica"
              getPrompt={getSandboxPrompt}
              onCompletePath={(p) => getSandboxSim().completePath(p)}
              onRunCommand={runSandboxCommand}
              subscribeOutput={subscribeSandboxOutput}
              onRestartLab={restartSandbox}
            />
          </div>
        )}
      </section>
    </div>
  );
}
