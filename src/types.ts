export type LabTrack =
  | 'lpic-101'
  | 'lpic-3'
  | 'cloud-net'
  | 'programming'
  | 'security'
  | 'windows'
  | 'devops';
export type LabEnvironment = 'debian' | 'rocky' | 'kali' | 'winps' | 'windows-sim';
export type ScriptLanguage = 'bash' | 'python' | 'powershell';
export type OsFilter = 'all' | 'linux' | 'debian' | 'rocky' | 'kali' | 'windows';
export type LevelFilter = 'all' | 'Básico' | 'Intermedio' | 'Avanzado';
export type TrackFilter = 'all' | LabTrack;

export interface UserPreferences {
  osFilter: OsFilter;
  levelFilter: LevelFilter;
  trackFilter: TrackFilter;
}

export interface LabProgressRecord {
  labId: string;
  attempts: number;
  passedChecks: number;
  totalChecks: number;
  completed: boolean;
  firstCompletedAt?: string;
  lastPracticedAt: string;
}

export interface ExamAttemptRecord {
  id: string;
  examTrack?: string;
  date: string;
  correctCount: number;
  total: number;
  percentage: number;
  passed: boolean;
  durationSeconds: number;
  byTopic: Record<string, { correct: number; total: number }>;
}

export interface FlashcardReviewState {
  cardId: string;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  dueAt: string;
  lastReviewedAt: string;
}

export interface IncidentTicket {
  id: string;
  code: string;
  severity: 'P1' | 'P2';
  domain: string;
  os: 'linux' | 'windows';
  title: string;
  slaSeconds: number;
  description: string;
  hints: string[];
  checks: Array<{ id: string; label: string }>;
}

export interface UsageStats {
  totalStudySeconds: number;
  labStartsCount: number;
  scriptsExecutedCount: number;
  chaosSolvedCount?: number;
  incidentsSolvedCount?: number;
  solvedIncidentIds?: string[];
  pbqSolvedIds?: string[];
  flashcardProgress?: Record<string, FlashcardReviewState>;
  lastActivityAt?: string;
  labProgress: Record<string, LabProgressRecord>;
  examHistory: ExamAttemptRecord[];
  wrongQuestionIds?: string[];
  practiceProgress?: Record<string, PracticeSectionProgress>;
  practiceWrongIds?: string[];
}

export interface LabCheckResult {
  id: string;
  label: string;
  passed: boolean;
  detail?: string;
}

export interface LabSummary {
  id: string;
  title: string;
  track: LabTrack;
  lpicObjective?: string;
  environment: LabEnvironment;
  difficulty: 'Básico' | 'Intermedio' | 'Avanzado';
  estimatedMinutes: number;
  programmingLanguage?: ScriptLanguage;
  defaultScriptPath?: string;
  starterScript?: string;
  theory: {
    summary: string;
    keyCommands: Array<{ cmd: string; desc: string }>;
  };
  mission: string;
  objectives: Array<{ id: string; label: string }>;
  hints: string[];
}

export interface ChaosIncident {
  id: string;
  os: 'linux' | 'windows';
  title: string;
  symptom: string;
  checks: Array<{ id: string; label: string }>;
}

export interface SessionState {
  sessionId: string;
  activeLabId: string;
  activeChaos?: ChaosIncident;
  activeIncident?: IncidentTicket;
  incidentHintsUsed?: number;
  dockerReady: boolean;
  dockerError?: string;
  scriptContent: string;
  scriptPath: string;
  scriptLanguage: ScriptLanguage;
  lastChecks: LabCheckResult[];
}

export interface DockerStatus {
  installed: boolean;
  running: boolean;
  mode?: 'native' | 'wsl';
  version?: string;
  images: {
    debian: boolean;
    rocky: boolean;
    winps: boolean;
  };
  error?: string;
}

export type ExamTrack =
  | 'lpic-101'
  | 'lpic-102'
  | 'windows-admin'
  | 'lpic-1-csv'
  | 'lpic-2-csv'
  | 'lpic-3'
  | 'ccna'
  | 'az-900'
  | 'az-104'
  | 'sec-plus'
  | 'aws-saa'
  | 'wrong-review';

export interface ExamQuestionClient {
  id: string;
  examTrack:
    | 'lpic-101'
    | 'lpic-102'
    | 'windows-admin'
    | 'lpic-1-csv'
    | 'lpic-2-csv'
    | 'lpic-3'
    | 'ccna'
    | 'az-900'
    | 'az-104'
    | 'sec-plus'
    | 'aws-saa';
  objective: string;
  type: 'single' | 'multi' | 'fill';
  prompt: string;
  options?: string[];
}

export interface ExamQuestion extends ExamQuestionClient {
  correctAnswers: string[];
  explanation: string;
}

export interface ExamGradeResult {
  correctCount: number;
  total: number;
  percentage: number;
  passed: boolean;
  byTopic: Record<string, { correct: number; total: number }>;
  details: Array<{
    id: string;
    objective: string;
    correct: boolean;
    userAnswers: string[];
    correctAnswers: string[];
    explanation: string;
  }>;
}

export type PracticeExamLevel =
  | 'LPIC-1'
  | 'LPIC-2'
  | 'LPIC-3'
  | 'MD-102'
  | 'CCNA'
  | 'AZ-900'
  | 'AZ-104'
  | 'Security+'
  | 'AWS SAA-C03'
  | 'Custom';

export interface PracticeQuestion {
  id: string;
  exam: PracticeExamLevel;
  sectionId: string;
  section: string;
  number: number;
  type: 'single' | 'multi' | 'open';
  prompt: string;
  options: string[];
  correctAnswers: string[];
  correctLetters: string[];
  scenarioTitle?: string;
  scenarioContext?: string;
  modelAnswer?: string;
  explanation?: string;
  domain?: string;
}

export interface PracticeSectionMeta {
  id: string;
  exam: PracticeExamLevel;
  title: string;
  questionCount: number;
  scenarioCount?: number;
}

export interface PracticeSectionProgress {
  sectionId: string;
  attempts: number;
  bestCorrect: number;
  total: number;
  bestPercentage: number;
  completed: boolean;
  lastPracticedAt: string;
}

export interface PracticeGradeResult {
  sectionId: string;
  correctCount: number;
  total: number;
  percentage: number;
  passed: boolean;
  details: Array<{
    id: string;
    correct: boolean;
    userAnswers: string[];
    correctAnswers: string[];
    correctLetters: string[];
  }>;
}

export interface CustomPracticeSet {
  id: string;
  name: string;
  importedAt: string;
  format: 'lpic-mc' | 'md102-open';
  sections: PracticeSectionMeta[];
  questions: PracticeQuestion[];
}
