import type { LinuxSimulator } from '../engines/linuxSim';
import type { WindowsSimulator } from '../engines/windowsSim';
import type {
  ChaosIncident,
  CustomPracticeSet,
  ExamAttemptRecord,
  FlashcardReviewState,
  IncidentTicket,
  LabCheckResult,
  ScriptLanguage,
  UsageStats,
  UserPreferences,
} from '../types';

const STORAGE_KEY = 'sysadmin-sim-web-v1';

export interface RuntimeSnapshot {
  activeLabId: string;
  activeChaos?: ChaosIncident;
  activeIncident?: IncidentTicket;
  incidentHintsUsed?: number;
  envKind: 'linux' | 'windows';
  linuxState?: ReturnType<LinuxSimulator['toJSON']>;
  windowsState?: ReturnType<WindowsSimulator['toJSON']>;
  scriptContent: string;
  scriptPath: string;
  scriptLanguage: ScriptLanguage;
}

export interface PersistedWebStore {
  preferences: UserPreferences;
  lastSession: {
    activeLabId: string;
    lastChecks: LabCheckResult[];
    updatedAt: string;
  };
  draftsByLab: Record<string, { content: string; path: string }>;
  stats: UsageStats;
  customPracticeSets?: CustomPracticeSet[];
  runtime?: RuntimeSnapshot;
}

export function createEmptyWebStore(defaultLabId: string): PersistedWebStore {
  return {
    preferences: {
      osFilter: 'all',
      levelFilter: 'all',
      trackFilter: 'all',
    },
    lastSession: {
      activeLabId: defaultLabId,
      lastChecks: [],
      updatedAt: new Date().toISOString(),
    },
    draftsByLab: {},
    stats: {
      totalStudySeconds: 0,
      labStartsCount: 0,
      scriptsExecutedCount: 0,
      chaosSolvedCount: 0,
      incidentsSolvedCount: 0,
      solvedIncidentIds: [],
      pbqSolvedIds: [],
      flashcardProgress: {},
      labProgress: {},
      examHistory: [],
      wrongQuestionIds: [],
      practiceProgress: {},
      practiceWrongIds: [],
    },
    customPracticeSets: [],
  };
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

class MemoryStorage implements StorageLike {
  private map = new Map<string, string>();
  getItem(key: string): string | null {
    return this.map.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.map.set(key, value);
  }
}

export class BrowserStore {
  private storage: StorageLike;
  private defaultLabId: string;
  private data: PersistedWebStore;

  constructor(defaultLabId: string, storage?: StorageLike) {
    this.defaultLabId = defaultLabId;
    this.storage =
      storage ?? (typeof window !== 'undefined' && window.localStorage ? window.localStorage : new MemoryStorage());
    this.data = this.load();
  }

  public reload(): PersistedWebStore {
    this.data = this.load();
    return this.data;
  }

  private load(): PersistedWebStore {
    try {
      const raw = this.storage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedWebStore>;
        const base = createEmptyWebStore(this.defaultLabId);
        return {
          preferences: { ...base.preferences, ...(parsed.preferences ?? {}) },
          lastSession: { ...base.lastSession, ...(parsed.lastSession ?? {}) },
          draftsByLab: parsed.draftsByLab ?? {},
          stats: {
            ...base.stats,
            ...(parsed.stats ?? {}),
            chaosSolvedCount: parsed.stats?.chaosSolvedCount ?? 0,
            incidentsSolvedCount: parsed.stats?.incidentsSolvedCount ?? 0,
            solvedIncidentIds: parsed.stats?.solvedIncidentIds ?? [],
            pbqSolvedIds: parsed.stats?.pbqSolvedIds ?? [],
            flashcardProgress: parsed.stats?.flashcardProgress ?? {},
            labProgress: parsed.stats?.labProgress ?? {},
            examHistory: parsed.stats?.examHistory ?? [],
            wrongQuestionIds: parsed.stats?.wrongQuestionIds ?? [],
            practiceProgress: parsed.stats?.practiceProgress ?? {},
            practiceWrongIds: parsed.stats?.practiceWrongIds ?? [],
          },
          runtime: parsed.runtime,
          customPracticeSets: parsed.customPracticeSets ?? [],
        };
      }
    } catch {
      // ignore corrupted storage
    }
    return createEmptyWebStore(this.defaultLabId);
  }

  private save(): void {
    try {
      this.storage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {
      // ignore storage quota edge cases
    }
  }

  public getData(): PersistedWebStore {
    return this.data;
  }

  public saveRuntime(runtime: RuntimeSnapshot): void {
    this.data.runtime = runtime;
    this.save();
  }

  public updatePreferences(prefs: Partial<UserPreferences>): UserPreferences {
    this.data.preferences = { ...this.data.preferences, ...prefs };
    this.save();
    return this.data.preferences;
  }

  public saveLastSession(activeLabId: string, lastChecks: LabCheckResult[]): void {
    this.data.lastSession = {
      activeLabId,
      lastChecks,
      updatedAt: new Date().toISOString(),
    };
    this.save();
  }

  public saveDraft(labId: string, content: string, scriptPath: string): void {
    this.data.draftsByLab[labId] = { content, path: scriptPath };
    this.save();
  }

  public getDraft(labId: string): { content: string; path: string } | undefined {
    return this.data.draftsByLab[labId];
  }

  public clearDraft(labId: string): void {
    delete this.data.draftsByLab[labId];
    this.save();
  }

  public recordLabStart(labId: string): void {
    const now = new Date().toISOString();
    this.data.stats.labStartsCount += 1;
    this.data.stats.lastActivityAt = now;
    if (!this.data.stats.labProgress[labId]) {
      this.data.stats.labProgress[labId] = {
        labId,
        attempts: 0,
        passedChecks: 0,
        totalChecks: 0,
        completed: false,
        lastPracticedAt: now,
      };
    } else {
      this.data.stats.labProgress[labId].lastPracticedAt = now;
    }
    this.save();
  }

  public recordScriptRun(): void {
    this.data.stats.scriptsExecutedCount += 1;
    this.data.stats.lastActivityAt = new Date().toISOString();
    this.save();
  }

  public recordLabGrade(labId: string, checks: LabCheckResult[]): void {
    const now = new Date().toISOString();
    const passed = checks.filter((c) => c.passed).length;
    const total = checks.length;
    const allPassed = total > 0 && passed === total;

    const prev = this.data.stats.labProgress[labId] ?? {
      labId,
      attempts: 0,
      passedChecks: 0,
      totalChecks: total,
      completed: false,
      lastPracticedAt: now,
    };

    prev.attempts += 1;
    prev.totalChecks = total;
    prev.passedChecks = Math.max(prev.passedChecks, passed);
    prev.lastPracticedAt = now;
    if (allPassed) {
      prev.completed = true;
      if (!prev.firstCompletedAt) prev.firstCompletedAt = now;
    }

    this.data.stats.labProgress[labId] = prev;
    this.data.stats.lastActivityAt = now;
    this.data.lastSession = { activeLabId: labId, lastChecks: checks, updatedAt: now };
    this.save();
  }

  public recordExamAttempt(
    attempt: ExamAttemptRecord,
    correctIds: string[] = [],
    wrongIds: string[] = []
  ): void {
    this.data.stats.examHistory.unshift(attempt);
    if (this.data.stats.examHistory.length > 50) {
      this.data.stats.examHistory = this.data.stats.examHistory.slice(0, 50);
    }
    const wrongSet = new Set(this.data.stats.wrongQuestionIds ?? []);
    for (const cid of correctIds) wrongSet.delete(cid);
    for (const wid of wrongIds) wrongSet.add(wid);
    this.data.stats.wrongQuestionIds = Array.from(wrongSet);
    this.data.stats.lastActivityAt = attempt.date;
    this.save();
  }

  public recordSinglePracticeAnswer(questionId: string, correct: boolean): void {
    const wrongSet = new Set(this.data.stats.practiceWrongIds ?? []);
    if (correct) wrongSet.delete(questionId);
    else wrongSet.add(questionId);
    this.data.stats.practiceWrongIds = Array.from(wrongSet);
    this.data.stats.lastActivityAt = new Date().toISOString();
    this.save();
  }

  public recordPracticeResult(
    sectionId: string,
    correctIds: string[],
    wrongIds: string[],
    total: number,
    isFullSection: boolean
  ): void {
    const now = new Date().toISOString();
    const wrongSet = new Set(this.data.stats.practiceWrongIds ?? []);
    for (const cid of correctIds) wrongSet.delete(cid);
    for (const wid of wrongIds) wrongSet.add(wid);
    this.data.stats.practiceWrongIds = Array.from(wrongSet);

    if (isFullSection && total > 0) {
      if (!this.data.stats.practiceProgress) {
        this.data.stats.practiceProgress = {};
      }
      const correctCount = correctIds.length;
      const percentage = Math.round((correctCount / total) * 100);
      const prev = this.data.stats.practiceProgress[sectionId];
      const bestCorrect = prev ? Math.max(prev.bestCorrect, correctCount) : correctCount;
      const bestPercentage = prev ? Math.max(prev.bestPercentage, percentage) : percentage;

      this.data.stats.practiceProgress[sectionId] = {
        sectionId,
        attempts: (prev?.attempts ?? 0) + 1,
        bestCorrect,
        total,
        bestPercentage,
        completed: bestPercentage >= 70 || Boolean(prev?.completed),
        lastPracticedAt: now,
      };
    }

    this.data.stats.lastActivityAt = now;
    this.save();
  }

  public recordChaosSolved(): void {
    this.data.stats.chaosSolvedCount = (this.data.stats.chaosSolvedCount ?? 0) + 1;
    this.data.stats.lastActivityAt = new Date().toISOString();
    this.save();
  }

  public recordIncidentSolved(ticketId: string): void {
    const solved = new Set(this.data.stats.solvedIncidentIds ?? []);
    if (!solved.has(ticketId)) {
      solved.add(ticketId);
      this.data.stats.incidentsSolvedCount = (this.data.stats.incidentsSolvedCount ?? 0) + 1;
    }
    this.data.stats.solvedIncidentIds = Array.from(solved);
    this.data.stats.lastActivityAt = new Date().toISOString();
    this.save();
  }

  public recordPbqSolved(pbqId: string): void {
    const solved = new Set(this.data.stats.pbqSolvedIds ?? []);
    solved.add(pbqId);
    this.data.stats.pbqSolvedIds = Array.from(solved);
    this.data.stats.lastActivityAt = new Date().toISOString();
    this.save();
  }

  public saveFlashcardState(state: FlashcardReviewState): void {
    if (!this.data.stats.flashcardProgress) {
      this.data.stats.flashcardProgress = {};
    }
    this.data.stats.flashcardProgress[state.cardId] = state;
    this.data.stats.lastActivityAt = new Date().toISOString();
    this.save();
  }

  public addStudySeconds(seconds: number): UsageStats {
    const safe = Math.max(0, Math.min(300, Math.floor(seconds)));
    if (safe > 0) {
      this.data.stats.totalStudySeconds += safe;
      this.data.stats.lastActivityAt = new Date().toISOString();
      this.save();
    }
    return this.data.stats;
  }

  public addCustomPracticeSet(set: CustomPracticeSet): CustomPracticeSet[] {
    const existing = this.data.customPracticeSets ?? [];
    this.data.customPracticeSets = [...existing, set];
    this.save();
    return this.data.customPracticeSets;
  }

  public removeCustomPracticeSet(setId: string): CustomPracticeSet[] {
    const existing = this.data.customPracticeSets ?? [];
    const target = existing.find((s) => s.id === setId);
    this.data.customPracticeSets = existing.filter((s) => s.id !== setId);
    if (target) {
      const qIds = new Set(target.questions.map((q) => q.id));
      const secIds = new Set(target.sections.map((s) => s.id));
      if (this.data.stats.practiceWrongIds) {
        this.data.stats.practiceWrongIds = this.data.stats.practiceWrongIds.filter((id) => !qIds.has(id));
      }
      if (this.data.stats.practiceProgress) {
        for (const secId of secIds) {
          delete this.data.stats.practiceProgress[secId];
        }
      }
    }
    this.save();
    return this.data.customPracticeSets;
  }

  public importData(raw: Partial<PersistedWebStore>): PersistedWebStore {
    const base = createEmptyWebStore(this.defaultLabId);
    this.data = {
      preferences: { ...base.preferences, ...(raw.preferences ?? {}) },
      lastSession: { ...base.lastSession, ...(raw.lastSession ?? {}) },
      draftsByLab: raw.draftsByLab ?? {},
      stats: {
        ...base.stats,
        ...(raw.stats ?? {}),
        chaosSolvedCount: raw.stats?.chaosSolvedCount ?? 0,
        incidentsSolvedCount: raw.stats?.incidentsSolvedCount ?? 0,
        solvedIncidentIds: raw.stats?.solvedIncidentIds ?? [],
        pbqSolvedIds: raw.stats?.pbqSolvedIds ?? [],
        flashcardProgress: raw.stats?.flashcardProgress ?? {},
        labProgress: raw.stats?.labProgress ?? {},
        examHistory: raw.stats?.examHistory ?? [],
        wrongQuestionIds: raw.stats?.wrongQuestionIds ?? [],
        practiceProgress: raw.stats?.practiceProgress ?? {},
        practiceWrongIds: raw.stats?.practiceWrongIds ?? [],
      },
      runtime: raw.runtime,
      customPracticeSets: raw.customPracticeSets ?? [],
    };
    this.save();
    return this.data;
  }

  public resetStats(): UsageStats {
    this.data.stats = {
      totalStudySeconds: 0,
      labStartsCount: 0,
      scriptsExecutedCount: 0,
      chaosSolvedCount: 0,
      incidentsSolvedCount: 0,
      solvedIncidentIds: [],
      pbqSolvedIds: [],
      flashcardProgress: {},
      labProgress: {},
      examHistory: [],
      wrongQuestionIds: [],
      practiceProgress: {},
      practiceWrongIds: [],
    };
    this.save();
    return this.data.stats;
  }
}
