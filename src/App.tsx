import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  Code2,
  ExternalLink,
  Flame,
  Globe,
  GraduationCap,
  Layers,
  Map as MapIcon,
  Monitor,
  Network,
  Puzzle,
  Search,
  Terminal as TerminalIcon,
  User,
  X,
} from 'lucide-react';
import { Suspense, lazy, useEffect, useState } from 'react';
import { LabGuidePanel, type RoadmapContext } from './components/LabGuidePanel';
import { ScriptEditorPane } from './components/ScriptEditorPane';
import { TerminalPane } from './components/TerminalPane';
import { LEARNING_ROADMAPS } from './data/roadmaps';
import { useSimSync } from './hooks/useSimSync';
import { useVirtualKeyboard } from './hooks/useVirtualKeyboard';
import { getActiveUser } from './services/userProfiles';
import { webLabManager } from './services/webLabManager';
import type { LevelFilter, OsFilter, TrackFilter } from './types';

const CommandExplainerModal = lazy(() =>
  import('./components/CommandExplainerModal').then((m) => ({ default: m.CommandExplainerModal }))
);
const ExamView = lazy(() =>
  import('./components/ExamView').then((m) => ({ default: m.ExamView }))
);
const IncidentsView = lazy(() =>
  import('./components/IncidentsView').then((m) => ({ default: m.IncidentsView }))
);
const LiveTopologyPanel = lazy(() =>
  import('./components/LiveTopologyPanel').then((m) => ({ default: m.LiveTopologyPanel }))
);
const PracticeView = lazy(() =>
  import('./components/PracticeView').then((m) => ({ default: m.PracticeView }))
);
const RoadmapsView = lazy(() =>
  import('./components/RoadmapsView').then((m) => ({ default: m.RoadmapsView }))
);
const StatsView = lazy(() =>
  import('./components/StatsView').then((m) => ({ default: m.StatsView }))
);
const TrainingHubView = lazy(() =>
  import('./components/TrainingHubView').then((m) => ({ default: m.TrainingHubView }))
);
const UserSyncModal = lazy(() =>
  import('./components/UserSyncModal').then((m) => ({ default: m.UserSyncModal }))
);

function ViewFallback() {
  return (
    <div className="flex h-full items-center justify-center p-8 text-xs text-slate-400">
      Cargando módulo...
    </div>
  );
}

function StandaloneTerminalView() {
  const {
    activeLab,
    session,
    announcePopout,
    startLab,
    runTerminalCommand,
    subscribeTerminalOutput,
  } = useSimSync();

  useEffect(() => {
    document.title = 'Terminal · Simulador SysAdmin (Pantalla 2)';
    announcePopout('terminal', true);
    const onUnload = () => announcePopout('terminal', false);
    window.addEventListener('beforeunload', onUnload);
    return () => {
      window.removeEventListener('beforeunload', onUnload);
      announcePopout('terminal', false);
    };
  }, [announcePopout]);

  return (
    <div className="flex h-dvh flex-col bg-slate-950 p-3">
      <TerminalPane
        activeLab={activeLab}
        session={session}
        isStandalone
        onRunCommand={runTerminalCommand}
        subscribeOutput={subscribeTerminalOutput}
        onRestartLab={() => {
          if (activeLab) void startLab(activeLab.id, true);
        }}
      />
    </div>
  );
}

function StandaloneEditorView() {
  const { session, activeLab, announcePopout, updateScriptDraft, runScript, runPlaygroundScript } = useSimSync();

  useEffect(() => {
    document.title = 'Editor de Scripts · Simulador SysAdmin (Pantalla 2)';
    announcePopout('editor', true);
    const onUnload = () => announcePopout('editor', false);
    window.addEventListener('beforeunload', onUnload);
    return () => {
      window.removeEventListener('beforeunload', onUnload);
      announcePopout('editor', false);
    };
  }, [announcePopout]);

  return (
    <div className="flex h-dvh flex-col bg-slate-950 p-3">
      <ScriptEditorPane
        scriptContent={session.scriptContent ?? activeLab?.starterScript ?? ''}
        scriptPath={
          session.scriptPath ?? activeLab?.defaultScriptPath ?? '/home/student/script.sh'
        }
        language={session.scriptLanguage ?? activeLab?.programmingLanguage ?? 'bash'}
        starterScript={activeLab?.starterScript}
        isStandalone
        onChange={updateScriptDraft}
        onRun={runScript}
        onRunPlayground={runPlaygroundScript}
      />
    </div>
  );
}

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const view = params.get('view');
  const pathname = window.location.pathname;
  if (view === 'terminal' || pathname.endsWith('/terminal')) return <StandaloneTerminalView />;
  if (view === 'editor' || pathname.endsWith('/editor')) return <StandaloneEditorView />;
  return <MainWorkspace />;
}

function MainWorkspace() {
  const {
    labs,
    activeLab,
    session,
    preferences,
    stats,
    startingLab,
    grading,
    topologyRevision,
    terminalPopped,
    editorPopped,
    subscribeTerminalOutput,
    updatePreferences,
    refreshStats,
    syncFromStore,
    switchUserStorage,
    resetStats,
    importStats,
    startChaos,
    startIncident,
    revealIncidentHint,
    runCheatCommand,
    startLab,
    updateScriptDraft,
    runScript,
    runPlaygroundScript,
    runTerminalCommand,
    gradeLab,
  } = useSimSync(true);

  const [mode, setMode] = useState<'labs' | 'incidents' | 'training' | 'roadmaps' | 'practice' | 'exam' | 'stats'>('labs');
  const [rightTab, setRightTab] = useState<'terminal' | 'editor' | 'topology'>('terminal');
  const [showExplainer, setShowExplainer] = useState(false);
  const [showUserSync, setShowUserSync] = useState(false);
  const [activeUser, setActiveUser] = useState(() => getActiveUser());
  const [activeRoadmapId, setActiveRoadmapId] = useState<string | null>(null);
  const [labSearch, setLabSearch] = useState('');
  const { isKeyboardOpen, viewportHeight } = useVirtualKeyboard();
  const [manualKeyboardFocus, setManualKeyboardFocus] = useState(false);
  const [focusDismissed, setFocusDismissed] = useState(false);

  useEffect(() => {
    setFocusDismissed(false);
  }, [isKeyboardOpen]);

  const keyboardFocusActive =
    mode === 'labs' &&
    rightTab === 'terminal' &&
    !terminalPopped &&
    !focusDismissed &&
    (isKeyboardOpen || manualKeyboardFocus);

  const activeRoadmap = activeRoadmapId
    ? LEARNING_ROADMAPS.find((r) => r.id === activeRoadmapId) ?? null
    : null;
  const roadmapStepIdx =
    activeRoadmap && activeLab ? activeRoadmap.labIds.indexOf(activeLab.id) : -1;
  const nextRoadmapLabId =
    activeRoadmap && roadmapStepIdx >= 0 && roadmapStepIdx + 1 < activeRoadmap.labIds.length
      ? activeRoadmap.labIds[roadmapStepIdx + 1]
      : null;
  const roadmapContext: RoadmapContext | null =
    activeRoadmap && roadmapStepIdx >= 0 && !session.activeChaos && !session.activeIncident
      ? {
          roadmapTitle: activeRoadmap.title,
          stepNumber: roadmapStepIdx + 1,
          totalSteps: activeRoadmap.labIds.length,
          hasNext: Boolean(nextRoadmapLabId),
        }
      : null;

  const handleNextRoadmapLab = async () => {
    try {
      await gradeLab();
    } catch {
      // Continuar aunque alguna comprobación falle para no bloquear el avance
    }
    if (nextRoadmapLabId) {
      await startLab(nextRoadmapLabId);
    } else {
      setActiveRoadmapId(null);
      setMode('roadmaps');
    }
  };

  useEffect(() => {
    if (activeLab?.programmingLanguage && !session.activeChaos && !session.activeIncident) {
      setRightTab('editor');
    } else {
      setRightTab('terminal');
    }
  }, [activeLab?.id, activeLab?.programmingLanguage, session.activeChaos?.id, session.activeIncident?.id]);

  const handleTryCheatCommand = (cmd: string, env: 'linux' | 'windows') => {
    setMode('labs');
    setRightTab('terminal');
    void runCheatCommand(cmd, env);
  };

  const openPopout = (viewName: 'terminal' | 'editor', name: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set('view', viewName);
    window.open(url.toString(), name, 'width=1080,height=760,menubar=no,toolbar=no,location=no');
  };

  const searchQ = labSearch.trim().toLowerCase();
  const filteredLabs = labs.filter((l) => {
    if (preferences.trackFilter !== 'all' && l.track !== preferences.trackFilter) return false;
    if (preferences.levelFilter !== 'all' && l.difficulty !== preferences.levelFilter) return false;
    if (searchQ) {
      const hay = [
        l.id,
        l.title,
        l.mission,
        l.lpicObjective ?? '',
        ...l.theory.keyCommands.map((k) => k.cmd),
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(searchQ)) return false;
    }
    if (preferences.osFilter === 'linux') {
      return l.environment === 'debian' || l.environment === 'rocky' || l.environment === 'kali';
    }
    if (preferences.osFilter === 'debian') return l.environment === 'debian';
    if (preferences.osFilter === 'rocky') return l.environment === 'rocky';
    if (preferences.osFilter === 'kali') return l.environment === 'kali';
    if (preferences.osFilter === 'windows') {
      return l.environment === 'winps' || l.environment === 'windows-sim';
    }
    return true;
  });

  const showRightPane = !terminalPopped || !editorPopped;

  return (
    <div
      className="flex h-dvh flex-col overflow-hidden bg-slate-950 text-slate-100"
      style={viewportHeight ? { height: `${viewportHeight}px` } : undefined}
    >
      {!keyboardFocusActive && (
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/95 px-4 py-2.5">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600 font-mono text-sm font-bold text-white">
            &gt;_
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-white">Simulador SysAdmin</h1>
            <p className="text-[11px] text-slate-400">
              LPIC 1-3 · RHCSA · K8s · Terraform/Ansible · MD-102 · CCNA · Azure · AWS · GCP · Sec+
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-lg border border-slate-800 bg-slate-950 p-0.5 text-xs">
            <button
              onClick={() => setMode('labs')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium ${
                mode === 'labs' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Labs
            </button>
            <button
              onClick={() => setMode('incidents')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium ${
                mode === 'incidents' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              Incidentes
            </button>
            <button
              onClick={() => setMode('training')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium ${
                mode === 'training' ? 'bg-fuchsia-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Puzzle className="h-3.5 w-3.5" />
              PBQ &amp; Cards
            </button>
            <button
              onClick={() => setMode('roadmaps')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium ${
                mode === 'roadmaps' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <MapIcon className="h-3.5 w-3.5" />
              Rutas
            </button>
            <button
              onClick={() => setMode('practice')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 font-medium ${
                mode === 'practice' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Prácticas
            </button>
            <button
              onClick={() => setMode('exam')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 font-medium ${
                mode === 'exam' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" />
              Exámenes
            </button>
            <button
              onClick={() => setMode('stats')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 font-medium ${
                mode === 'stats' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              Estadísticas
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowUserSync(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
            title="Cambiar de perfil o sincronizar progreso con GitHub (iPad ↔ PC)"
          >
            <User className="h-3.5 w-3.5 text-sky-400" />
            <span>{activeUser.name}</span>
            <span
              className={`h-2 w-2 rounded-full ${
                activeUser.githubSync?.gistId ? 'bg-emerald-400' : 'bg-slate-500'
              }`}
            />
          </button>

          <button
            onClick={() => openPopout('terminal', 'sysadmin-terminal-win')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
              terminalPopped
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                : 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
            title="Abre la Terminal en otra ventana para tu segundo monitor"
          >
            <Monitor className="h-3.5 w-3.5" />
            {terminalPopped ? 'Terminal en Pantalla 2' : 'Desacoplar Terminal'}
            <ExternalLink className="h-3 w-3 opacity-75" />
          </button>

          <button
            onClick={() => openPopout('editor', 'sysadmin-editor-win')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
              editorPopped
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                : 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
            title="Abre el Editor de Scripts en otra ventana para tu segundo monitor"
          >
            <Code2 className="h-3.5 w-3.5" />
            {editorPopped ? 'Editor en Pantalla 2' : 'Desacoplar Editor'}
            <ExternalLink className="h-3 w-3 opacity-75" />
          </button>

          <button
            onClick={() => setShowExplainer(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
            title="Explicador de comandos y chuleta rápida"
          >
            <BookOpenCheck className="h-3.5 w-3.5 text-sky-400" />
            Explicar Comando
          </button>

          <span
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-medium text-emerald-300"
            title="Ejecución 100% en navegador (sin servidor ni Docker en tu PC)"
          >
            <Globe className="h-3.5 w-3.5" />
            100% Web
          </span>
        </div>
      </header>
      )}

      {mode === 'incidents' ? (
        <main className="min-h-0 flex-1 overflow-hidden">
          <Suspense fallback={<ViewFallback />}>
            <IncidentsView
              stats={stats}
              onStartIncident={(ticketId) => {
                setMode('labs');
                setRightTab('terminal');
                void startIncident(ticketId);
              }}
              onStartRandomChaos={(os) => {
                setMode('labs');
                setRightTab('terminal');
                void startChaos(os);
              }}
            />
          </Suspense>
        </main>
      ) : mode === 'training' ? (
        <main className="min-h-0 flex-1 overflow-hidden">
          <Suspense fallback={<ViewFallback />}>
            <TrainingHubView
              stats={stats}
              onPbqSolved={(pbqId) => {
                webLabManager.store.recordPbqSolved(pbqId);
                refreshStats();
              }}
              onSaveFlashcard={(cardState) => {
                webLabManager.store.saveFlashcardState(cardState);
                refreshStats();
              }}
              onTryCommand={handleTryCheatCommand}
            />
          </Suspense>
        </main>
      ) : mode === 'roadmaps' ? (
        <main className="min-h-0 flex-1 overflow-hidden">
          <Suspense fallback={<ViewFallback />}>
            <RoadmapsView
              labs={labs}
              stats={stats}
              onOpenLab={(labId, roadmapId) => {
                setActiveRoadmapId(roadmapId ?? null);
                setMode('labs');
                void startLab(labId);
              }}
            />
          </Suspense>
        </main>
      ) : mode === 'practice' ? (
        <main className="min-h-0 flex-1 overflow-hidden">
          <Suspense fallback={<ViewFallback />}>
            <PracticeView stats={stats} onProgressUpdated={refreshStats} />
          </Suspense>
        </main>
      ) : mode === 'exam' ? (
        <main className="min-h-0 flex-1 overflow-hidden">
          <Suspense fallback={<ViewFallback />}>
            <ExamView
              wrongCount={stats?.wrongQuestionIds?.length ?? 0}
              onExamGraded={refreshStats}
            />
          </Suspense>
        </main>
      ) : mode === 'stats' ? (
        <main className="min-h-0 flex-1 overflow-hidden">
          <Suspense fallback={<ViewFallback />}>
            <StatsView
              labs={labs}
              stats={stats}
              onResetStats={resetStats}
              onImportStats={importStats}
              onOpenLab={(labId) => {
                setMode('labs');
                void startLab(labId);
              }}
              onOpenPractice={() => setMode('practice')}
            />
          </Suspense>
        </main>
      ) : (
        <main className={`grid min-h-0 flex-1 grid-cols-12 ${keyboardFocusActive ? 'gap-0 p-1.5' : 'gap-3 p-3'}`}>
          {/* Sidebar de Laboratorios con menú SO y Nivel */}
          {!keyboardFocusActive && (
          <aside className="col-span-12 flex min-h-0 flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900 lg:col-span-3">
            <div className="space-y-2.5 border-b border-slate-800 p-3">
              <div className="grid grid-cols-2 gap-2">
                <label className="block text-[11px]">
                  <span className="mb-1 block font-medium text-slate-400">Sistema Operativo</span>
                  <select
                    value={preferences.osFilter}
                    onChange={(e) =>
                      void updatePreferences({ osFilter: e.target.value as OsFilter })
                    }
                    className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1.5 text-xs text-slate-200 focus:border-sky-500 focus:outline-none"
                  >
                    <option value="all">Todos los SO</option>
                    <option value="linux">Linux (Todos)</option>
                    <option value="debian">Linux · Debian</option>
                    <option value="rocky">Linux · Rocky</option>
                    <option value="kali">Linux · Kali</option>
                    <option value="windows">Windows (PS)</option>
                  </select>
                </label>

                <label className="block text-[11px]">
                  <span className="mb-1 block font-medium text-slate-400">Nivel</span>
                  <select
                    value={preferences.levelFilter}
                    onChange={(e) =>
                      void updatePreferences({ levelFilter: e.target.value as LevelFilter })
                    }
                    className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1.5 text-xs text-slate-200 focus:border-sky-500 focus:outline-none"
                  >
                    <option value="all">Todos</option>
                    <option value="Básico">Básico</option>
                    <option value="Intermedio">Intermedio</option>
                    <option value="Avanzado">Avanzado</option>
                  </select>
                </label>
              </div>

              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-500" />
                <input
                  type="text"
                  value={labSearch}
                  onChange={(e) => setLabSearch(e.target.value)}
                  placeholder="Buscar laboratorio (docker, wifi, ad, git)..."
                  className="w-full rounded-md border border-slate-700 bg-slate-950 py-1.5 pl-8 pr-7 text-xs text-slate-200 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
                />
                {labSearch && (
                  <button
                    type="button"
                    onClick={() => setLabSearch('')}
                    className="absolute right-2 top-1.5 text-slate-400 hover:text-white"
                    title="Limpiar búsqueda"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1 rounded-lg bg-slate-950 p-1 text-[10px]">
                {(
                  [
                    ['all', 'Todos'],
                    ['lpic-101', 'LPIC'],
                    ['lpic-3', 'LPIC-3'],
                    ['cloud-net', 'Cloud/Red'],
                    ['devops', 'DevOps'],
                    ['security', 'Kali'],
                    ['programming', 'Código'],
                    ['windows', 'Win'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    onClick={() => void updatePreferences({ trackFilter: val as TrackFilter })}
                    className={`rounded px-2 py-1 font-medium ${
                      preferences.trackFilter === val
                        ? 'bg-sky-600 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                <button
                  onClick={() => void startChaos('linux')}
                  disabled={startingLab}
                  className="inline-flex items-center justify-center gap-1 rounded-md border border-orange-500/40 bg-orange-500/10 px-2 py-1.5 text-[11px] font-semibold text-orange-300 hover:bg-orange-500/20 disabled:opacity-50"
                  title="Lanza un escenario Linux roto al azar con 10 minutos"
                >
                  <Flame className="h-3.5 w-3.5" />
                  Avería Linux
                </button>
                <button
                  onClick={() => void startChaos('windows')}
                  disabled={startingLab}
                  className="inline-flex items-center justify-center gap-1 rounded-md border border-orange-500/40 bg-orange-500/10 px-2 py-1.5 text-[11px] font-semibold text-orange-300 hover:bg-orange-500/20 disabled:opacity-50"
                  title="Lanza un escenario Windows roto al azar con 10 minutos"
                >
                  <Flame className="h-3.5 w-3.5" />
                  Avería Win
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-1.5 overflow-y-auto p-2.5">
              {filteredLabs.length === 0 ? (
                <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 text-center text-xs text-slate-400">
                  No hay laboratorios para esa combinación de SO, nivel y pista.
                </div>
              ) : (
                filteredLabs.map((lab) => {
                  const isSelected = !session.activeChaos && !session.activeIncident && lab.id === activeLab?.id;
                  const isCompleted = Boolean(stats?.labProgress[lab.id]?.completed);
                  return (
                    <button
                      key={lab.id}
                      onClick={() => void startLab(lab.id)}
                      className={`w-full rounded-lg border p-2.5 text-left transition ${
                        isSelected
                          ? 'border-sky-500 bg-sky-500/10'
                          : 'border-slate-800/80 bg-slate-950/60 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 text-[10px]">
                        <div className="flex items-center gap-1">
                          <span
                            className={`rounded px-1.5 py-0.5 font-semibold uppercase ${
                              lab.environment === 'windows-sim' || lab.environment === 'winps'
                                ? 'bg-indigo-500/20 text-indigo-300'
                                : lab.environment === 'kali'
                                  ? 'bg-fuchsia-500/20 text-fuchsia-300'
                                  : lab.environment === 'rocky'
                                    ? 'bg-emerald-500/20 text-emerald-300'
                                    : 'bg-sky-500/20 text-sky-300'
                            }`}
                          >
                            {lab.environment === 'windows-sim' || lab.environment === 'winps'
                              ? 'Windows'
                              : lab.environment}
                          </span>
                          <span className="rounded bg-slate-800 px-1.5 py-0.5 text-slate-300">
                            {lab.difficulty}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          {lab.programmingLanguage && (
                            <span className="rounded bg-violet-500/20 px-1.5 py-0.5 font-mono text-violet-300">
                              {lab.programmingLanguage}
                            </span>
                          )}
                          {isCompleted && (
                            <CheckCircle2
                              className="h-3.5 w-3.5 text-emerald-400"
                              aria-label="Completado"
                            />
                          )}
                        </div>
                      </div>
                      <div className="mt-1.5 text-xs font-medium text-slate-100">{lab.title}</div>
                    </button>
                  );
                })
              )}
            </div>
          </aside>
          )}

          {/* Guía del Laboratorio */}
          {!keyboardFocusActive && (
          <section
            className={`col-span-12 min-h-0 ${
              showRightPane ? 'lg:col-span-4' : 'lg:col-span-9'
            }`}
          >
            {activeLab && (
              <LabGuidePanel
                lab={activeLab}
                activeChaos={session.activeChaos}
                activeIncident={session.activeIncident}
                incidentHintsUsed={session.incidentHintsUsed ?? 0}
                dockerReady={true}
                starting={startingLab}
                grading={grading}
                lastChecks={session.lastChecks ?? []}
                roadmapContext={roadmapContext}
                onNextRoadmapLab={handleNextRoadmapLab}
                onStartOrReset={() =>
                  session.activeIncident
                    ? void startIncident(session.activeIncident.id)
                    : session.activeChaos
                      ? void startChaos(session.activeChaos.os)
                      : void startLab(activeLab.id, true)
                }
                onRevealIncidentHint={revealIncidentHint}
                onGrade={async () => {
                  await gradeLab();
                }}
              />
            )}
          </section>
          )}

          {/* Terminal / Editor acoplado */}
          {showRightPane && (
            <section
              className={`col-span-12 flex min-h-0 flex-col gap-1.5 ${
                keyboardFocusActive ? 'lg:col-span-12' : 'lg:col-span-5'
              }`}
            >
              {keyboardFocusActive && (
                <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/95 px-2.5 py-1.5 text-xs">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="truncate font-semibold text-white">
                      {session.activeIncident
                        ? `${session.activeIncident.code}: ${session.activeIncident.title}`
                        : session.activeChaos
                          ? `Avería ${session.activeChaos.os.toUpperCase()}`
                          : activeLab?.title ?? 'Terminal'}
                    </span>
                    {roadmapContext && (
                      <span className="shrink-0 rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
                        {roadmapContext.stepNumber}/{roadmapContext.totalSteps}
                      </span>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void gradeLab()}
                      disabled={grading}
                      className="inline-flex items-center gap-1 rounded-md bg-sky-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-sky-500 disabled:opacity-50"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {grading ? 'Evaluando...' : 'Comprobar'}
                    </button>
                    {roadmapContext && (
                      <button
                        type="button"
                        onClick={() => void handleNextRoadmapLab()}
                        disabled={startingLab || grading}
                        className="rounded-md bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
                      >
                        {roadmapContext.hasNext ? 'Siguiente →' : 'Fin ruta'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setManualKeyboardFocus(false);
                        setFocusDismissed(true);
                      }}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-[11px] text-slate-200 hover:bg-slate-700"
                    >
                      <X className="h-3.5 w-3.5" />
                      Ver guía
                    </button>
                  </div>
                </div>
              )}
              {!keyboardFocusActive && !terminalPopped && !editorPopped && (
                <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 p-1 text-xs">
                  <button
                    onClick={() => setRightTab('terminal')}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 font-medium ${
                      rightTab === 'terminal'
                        ? 'bg-slate-800 text-sky-300'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <TerminalIcon className="h-3.5 w-3.5" />
                    Terminal
                  </button>
                  <button
                    onClick={() => setRightTab('editor')}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 font-medium ${
                      rightTab === 'editor'
                        ? 'bg-slate-800 text-violet-300'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    Editor
                  </button>
                  <button
                    onClick={() => setRightTab('topology')}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 font-medium ${
                      rightTab === 'topology'
                        ? 'bg-slate-800 text-emerald-300'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Network className="h-3.5 w-3.5" />
                    Topología
                  </button>
                </div>
              )}

              <div className="min-h-0 flex-1">
                {rightTab === 'topology' ? (
                  <Suspense fallback={<ViewFallback />}>
                    <LiveTopologyPanel revision={topologyRevision} />
                  </Suspense>
                ) : (rightTab === 'terminal' && !terminalPopped) ||
                (editorPopped && !terminalPopped) ? (
                  <TerminalPane
                    activeLab={activeLab}
                    session={session}
                    keyboardFocusMode={keyboardFocusActive}
                    onToggleKeyboardFocus={(active) => {
                      const next = active ?? !keyboardFocusActive;
                      setManualKeyboardFocus(next);
                      setFocusDismissed(!next);
                    }}
                    onRunCommand={runTerminalCommand}
                    subscribeOutput={subscribeTerminalOutput}
                    onPopOut={() => openPopout('terminal', 'sysadmin-terminal-win')}
                    onRestartLab={() => {
                      if (activeLab) void startLab(activeLab.id, true);
                    }}
                  />
                ) : (
                  <ScriptEditorPane
                    scriptContent={session.scriptContent ?? activeLab?.starterScript ?? ''}
                    scriptPath={
                      session.scriptPath ??
                      activeLab?.defaultScriptPath ??
                      '/home/student/script.sh'
                    }
                    language={
                      session.scriptLanguage ?? activeLab?.programmingLanguage ?? 'bash'
                    }
                    starterScript={activeLab?.starterScript}
                    onChange={updateScriptDraft}
                    onRun={runScript}
                    onRunPlayground={runPlaygroundScript}
                    onPopOut={() => openPopout('editor', 'sysadmin-editor-win')}
                  />
                )}
              </div>
            </section>
          )}
        </main>
      )}

      {showExplainer && (
        <Suspense fallback={null}>
          <CommandExplainerModal
            onClose={() => setShowExplainer(false)}
            onTryCommand={handleTryCheatCommand}
          />
        </Suspense>
      )}

      {showUserSync && (
        <Suspense fallback={null}>
          <UserSyncModal
            onClose={() => setShowUserSync(false)}
            onUserChanged={(user, storageKey) => {
              setActiveUser(user);
              switchUserStorage(storageKey);
            }}
            onSynced={() => {
              setActiveUser(getActiveUser());
              syncFromStore();
            }}
          />
        </Suspense>
      )}
    </div>
  );
}
