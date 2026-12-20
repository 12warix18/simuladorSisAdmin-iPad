import { generateChaosIncident, type WebChaosScenario } from '../data/chaosScenarios';
import { INCIDENT_TICKETS, type WebIncidentScenario } from '../data/incidentTickets';
import { EXAM_QUESTIONS } from '../data/examQuestions';
import { parseCustomPracticeCsv } from '../data/lpicCsvParser';
import {
  EXTRA_CERT_PRACTICE_QUESTIONS,
  EXTRA_CERT_PRACTICE_SECTIONS,
} from '../data/certPracticeData';
import { LPIC_PRACTICE_QUESTIONS, LPIC_PRACTICE_SECTIONS } from '../data/lpicPracticeData';
import { LPIC3_PRACTICE_QUESTIONS, LPIC3_PRACTICE_SECTIONS } from '../data/lpic3PracticeData';
import { MD102_PRACTICE_QUESTIONS, MD102_PRACTICE_SECTIONS } from '../data/md102PracticeData';
import { LABS, toLabSummary, type AnyWebLab } from '../data/labs';
import type { WebLabDefinition } from '../data/labsLinux';
import type { WebWindowsLabDefinition } from '../data/labsWindows';
import { LinuxSimulator } from '../engines/linuxSim';
import { runPythonScript } from '../engines/pythonRunner';
import { WindowsSimulator } from '../engines/windowsSim';
import type {
  CustomPracticeSet,
  ExamGradeResult,
  ExamQuestion,
  ExamQuestionClient,
  ExamTrack,
  IncidentTicket,
  LabCheckResult,
  LabSummary,
  PracticeExamLevel,
  PracticeGradeResult,
  PracticeQuestion,
  PracticeSectionMeta,
  ScriptLanguage,
  SessionState,
} from '../types';

export interface TopologyNode {
  id: string;
  label: string;
  sublabel?: string;
  group: 'core' | 'compute' | 'network' | 'storage' | 'security' | 'external';
  status: 'ok' | 'warn' | 'err' | 'active';
}

export interface TopologyEdge {
  from: string;
  to: string;
  label?: string;
}

export interface TopologySnapshot {
  kind:
    | 'multinode'
    | 'k8s'
    | 'ccna'
    | 'azure'
    | 'aws'
    | 'gcp'
    | 'terraform'
    | 'ansible'
    | 'docker'
    | 'ha'
    | 'rhcsa'
    | 'linux'
    | 'windows';
  title: string;
  subtitle: string;
  nodes: TopologyNode[];
  edges: TopologyEdge[];
  badges: string[];
}
import { BrowserStore } from './browserStore';

const BUILTIN_PRACTICE_SECTIONS: PracticeSectionMeta[] = [
  ...LPIC_PRACTICE_SECTIONS,
  ...LPIC3_PRACTICE_SECTIONS,
  ...MD102_PRACTICE_SECTIONS,
  ...EXTRA_CERT_PRACTICE_SECTIONS,
];

const BUILTIN_PRACTICE_QUESTIONS: PracticeQuestion[] = [
  ...LPIC_PRACTICE_QUESTIONS,
  ...LPIC3_PRACTICE_QUESTIONS,
  ...MD102_PRACTICE_QUESTIONS,
  ...EXTRA_CERT_PRACTICE_QUESTIONS,
];

type CsvExamTrack =
  | 'lpic-1-csv'
  | 'lpic-2-csv'
  | 'lpic-3'
  | 'ccna'
  | 'az-900'
  | 'az-104'
  | 'sec-plus'
  | 'aws-saa';

const CSV_TRACK_QUESTION_COUNTS: Record<CsvExamTrack, number> = {
  'lpic-1-csv': 60,
  'lpic-2-csv': 60,
  'lpic-3': 60,
  ccna: 60,
  'az-900': 50,
  'az-104': 60,
  'sec-plus': 60,
  'aws-saa': 65,
};

const CERT_EXAM_TO_TRACK: Partial<Record<PracticeExamLevel, CsvExamTrack>> = {
  CCNA: 'ccna',
  'AZ-900': 'az-900',
  'AZ-104': 'az-104',
  'Security+': 'sec-plus',
  'AWS SAA-C03': 'aws-saa',
};

function toTimedExamQuestion(q: PracticeQuestion, track: CsvExamTrack): ExamQuestion {
  const capMatch = q.section.match(/Cap\.\s*(\d+)|^LPIC-3\s+(\d{3})/i);
  const tag = capMatch?.[1] ? `Cap.${capMatch[1]}` : capMatch?.[2] ? `${capMatch[2]}` : (q.domain ?? '');
  const objective = tag ? `${q.exam} · ${tag}` : q.exam;
  return {
    id: q.id,
    examTrack: track,
    objective,
    type: q.type === 'multi' ? 'multi' : 'single',
    prompt: q.prompt,
    options: q.options,
    correctAnswers: q.correctAnswers,
    explanation: q.explanation || `Sección: ${q.section} · Respuesta correcta: ${q.correctLetters.join(', ')}`,
  };
}

const CSV_EXAM_QUESTIONS: ExamQuestion[] = [
  ...LPIC_PRACTICE_QUESTIONS.map((q) =>
    toTimedExamQuestion(q, q.exam === 'LPIC-1' ? 'lpic-1-csv' : 'lpic-2-csv')
  ),
  ...LPIC3_PRACTICE_QUESTIONS.filter((q) => q.type !== 'open').map((q) =>
    toTimedExamQuestion(q, 'lpic-3')
  ),
  ...EXTRA_CERT_PRACTICE_QUESTIONS.map((q) =>
    toTimedExamQuestion(q, CERT_EXAM_TO_TRACK[q.exam] ?? 'ccna')
  ),
];

const ALL_EXAM_POOL: ExamQuestion[] = [...EXAM_QUESTIONS, ...CSV_EXAM_QUESTIONS];

export class WebLabManager {
  public store: BrowserStore;
  public linuxSim?: LinuxSimulator;
  public windowsSim?: WindowsSimulator;
  public activeChaosScenario?: WebChaosScenario;
  public activeIncidentScenario?: WebIncidentScenario;
  public incidentHintsUsed = 0;
  public activeLabId: string;
  public scriptContent = '';
  public scriptPath = '';
  public scriptLanguage: ScriptLanguage = 'bash';
  public lastChecks: LabCheckResult[] = [];

  constructor(store?: BrowserStore) {
    this.store = store ?? new BrowserStore(LABS[0].id);
    const data = this.store.getData();
    this.activeLabId = data.lastSession.activeLabId || LABS[0].id;
    this.hydrateFromStore();
  }

  public switchStorageKey(storageKey: string): void {
    this.store.setStorageKey(storageKey);
    this.activeChaosScenario = undefined;
    this.activeIncidentScenario = undefined;
    this.incidentHintsUsed = 0;
    this.linuxSim = undefined;
    this.windowsSim = undefined;
    const data = this.store.getData();
    this.activeLabId = data.lastSession.activeLabId || LABS[0].id;
    this.hydrateFromStore();
  }

  public hydrateFromStore(): void {
    const data = this.store.reload();
    const rt = data.runtime;
    if (rt) {
      this.activeLabId = rt.activeLabId;
      this.activeIncidentScenario = rt.activeIncident
        ? INCIDENT_TICKETS.find((t) => t.ticket.id === rt.activeIncident?.id)
        : undefined;
      this.incidentHintsUsed = rt.incidentHintsUsed ?? 0;
      this.scriptContent = rt.scriptContent;
      this.scriptPath = rt.scriptPath;
      this.scriptLanguage = rt.scriptLanguage;
      if (rt.envKind === 'linux' && rt.linuxState) {
        this.linuxSim = LinuxSimulator.fromJSON(rt.linuxState);
        this.windowsSim = undefined;
      } else if (rt.envKind === 'windows' && rt.windowsState) {
        this.windowsSim = WindowsSimulator.fromJSON(rt.windowsState);
        this.linuxSim = undefined;
      }
      this.lastChecks = data.lastSession.lastChecks ?? [];
      return;
    }

    // First run ever: boot default first lab silently
    this.startLab(this.activeLabId, false, false);
  }

  public listLabs(): LabSummary[] {
    return LABS.map(toLabSummary);
  }

  public getLab(labId: string): AnyWebLab | undefined {
    return LABS.find((l) => l.id === labId);
  }

  public getSessionState(): SessionState {
    return {
      sessionId: 'web',
      activeLabId: this.activeLabId,
      activeChaos: this.activeChaosScenario?.incident,
      activeIncident: this.activeIncidentScenario?.ticket,
      incidentHintsUsed: this.incidentHintsUsed,
      dockerReady: true,
      scriptContent: this.scriptContent,
      scriptPath: this.scriptPath,
      scriptLanguage: this.scriptLanguage,
      lastChecks: this.lastChecks,
    };
  }

  public persistRuntime(): void {
    this.store.saveRuntime({
      activeLabId: this.activeLabId,
      activeChaos: this.activeChaosScenario?.incident,
      activeIncident: this.activeIncidentScenario?.ticket,
      incidentHintsUsed: this.incidentHintsUsed,
      envKind: this.windowsSim ? 'windows' : 'linux',
      linuxState: this.linuxSim?.toJSON(),
      windowsState: this.windowsSim?.toJSON(),
      scriptContent: this.scriptContent,
      scriptPath: this.scriptPath,
      scriptLanguage: this.scriptLanguage,
    });
  }

  public startLab(labId: string, reset = false, recordStats = true): SessionState {
    const lab = this.getLab(labId) ?? LABS[0];
    this.activeLabId = lab.id;
    this.activeChaosScenario = undefined;
    this.activeIncidentScenario = undefined;
    this.incidentHintsUsed = 0;

    if (reset) {
      this.store.clearDraft(lab.id);
    }
    const savedDraft = this.store.getDraft(lab.id);
    const isWin = lab.environment === 'winps' || lab.environment === 'windows-sim';

    const defaultPath =
      lab.defaultScriptPath ?? (isWin ? 'C:\\Empresa\\Scripts\\script.ps1' : '/home/student/script.sh');

    this.scriptContent = savedDraft?.content ?? lab.starterScript ?? '';
    this.scriptPath = savedDraft?.path ?? defaultPath;
    this.scriptLanguage = lab.programmingLanguage ?? (isWin ? 'powershell' : 'bash');
    this.lastChecks = reset
      ? []
      : this.store.getData().lastSession.activeLabId === lab.id
        ? this.store.getData().lastSession.lastChecks
        : [];

    if (isWin) {
      const wLab = lab as WebWindowsLabDefinition;
      this.windowsSim = new WindowsSimulator(wLab.windowsScenario ?? lab.id);
      if (wLab.setupWindows) wLab.setupWindows(this.windowsSim);
      this.linuxSim = undefined;
    } else {
      const lLab = lab as WebLabDefinition;
      const distro = lab.environment === 'kali' ? 'kali' : lab.environment === 'rocky' ? 'rocky' : 'debian';
      this.linuxSim = new LinuxSimulator(distro);
      if (lLab.setupLinux) lLab.setupLinux(this.linuxSim);
      this.windowsSim = undefined;
    }

    if (recordStats) {
      this.store.recordLabStart(lab.id);
    }
    this.store.saveLastSession(lab.id, this.lastChecks);
    this.persistRuntime();
    return this.getSessionState();
  }

  public startChaos(os: 'linux' | 'windows'): SessionState {
    const scenario = generateChaosIncident(os);
    this.activeChaosScenario = scenario;
    this.activeIncidentScenario = undefined;
    this.incidentHintsUsed = 0;
    this.lastChecks = [];

    if (os === 'linux') {
      this.linuxSim = new LinuxSimulator('debian');
      scenario.setupLinux?.(this.linuxSim);
      this.windowsSim = undefined;
      this.scriptLanguage = 'bash';
      this.scriptPath = '/home/student/reparar.sh';
      this.scriptContent = '#!/usr/bin/env bash\n# Repara las averías en /lab/app\n';
    } else {
      this.windowsSim = new WindowsSimulator('default');
      scenario.setupWindows?.(this.windowsSim);
      this.linuxSim = undefined;
      this.scriptLanguage = 'powershell';
      this.scriptPath = 'C:\\Empresa\\Scripts\\reparar.ps1';
      this.scriptContent = '# Repara el servidor Windows usando PowerShell\n';
    }

    this.persistRuntime();
    return this.getSessionState();
  }

  public listIncidentTickets(): IncidentTicket[] {
    return INCIDENT_TICKETS.map((s) => s.ticket);
  }

  public startIncidentTicket(ticketId: string): SessionState {
    const scenario = INCIDENT_TICKETS.find((t) => t.ticket.id === ticketId) ?? INCIDENT_TICKETS[0];
    this.activeIncidentScenario = scenario;
    this.activeChaosScenario = undefined;
    this.incidentHintsUsed = 0;
    this.lastChecks = [];

    if (scenario.ticket.os === 'linux') {
      this.linuxSim = new LinuxSimulator('debian');
      scenario.setupLinux?.(this.linuxSim);
      this.windowsSim = undefined;
      this.scriptLanguage = 'bash';
      this.scriptPath = '/home/student/diagnostico.sh';
      this.scriptContent = `#!/usr/bin/env bash\n# Ticket ${scenario.ticket.code}: ${scenario.ticket.title}\n`;
    } else {
      this.windowsSim = new WindowsSimulator('default');
      scenario.setupWindows?.(this.windowsSim);
      this.linuxSim = undefined;
      this.scriptLanguage = 'powershell';
      this.scriptPath = 'C:\\Empresa\\Scripts\\remediar_ticket.ps1';
      this.scriptContent = `# Ticket ${scenario.ticket.code}: ${scenario.ticket.title}\n`;
    }

    this.persistRuntime();
    return this.getSessionState();
  }

  public revealIncidentHint(): number {
    if (!this.activeIncidentScenario) return 0;
    const maxHints = this.activeIncidentScenario.ticket.hints.length;
    this.incidentHintsUsed = Math.min(maxHints, this.incidentHintsUsed + 1);
    this.persistRuntime();
    return this.incidentHintsUsed;
  }

  public async runSandboxCommand(
    cmd: string,
    env: 'linux' | 'windows'
  ): Promise<{ output: string; exitCode: number; switchedEnv: boolean }> {
    this.hydrateFromStore();
    let switchedEnv = false;
    if (env === 'windows' && !this.windowsSim) {
      this.startLab('win-basico-archivos-sistema', false, false);
      switchedEnv = true;
    } else if (env === 'linux' && !this.linuxSim) {
      this.startLab('linux-basico-fhs-archivos', false, false);
      switchedEnv = true;
    }
    const res = await this.runCommandLine(cmd);
    return { output: res.output, exitCode: res.exitCode, switchedEnv };
  }

  public updateScriptDraft(content: string, scriptPath: string): void {
    this.scriptContent = content;
    this.scriptPath = scriptPath;
    if (!this.activeChaosScenario && !this.activeIncidentScenario) {
      this.store.saveDraft(this.activeLabId, content, scriptPath);
    }
    this.persistRuntime();
  }

  public async runCommandLine(line: string): Promise<{ output: string; exitCode: number; clear?: boolean }> {
    this.hydrateFromStore();

    if (this.windowsSim) {
      const res = this.windowsSim.executeLine(line);
      this.persistRuntime();
      return res;
    }

    if (this.linuxSim) {
      const trimmed = line.trim();
      // Support running python3 script directly from terminal
      const pyMatch = trimmed.match(/^python3\s+(?:-m\s+unittest\s+(?:-v\s+)?)?([^\s]+)(.*)$/);
      if (pyMatch) {
        const scriptFile = pyMatch[1];
        const code = this.linuxSim.readFile(scriptFile);
        if (code === undefined) {
          return { output: `python3: can't open file '${scriptFile}': No such file or directory`, exitCode: 2 };
        }
        const extraArgs = pyMatch[2].trim() ? pyMatch[2].trim().split(/\s+/) : [];
        const res = await runPythonScript(this.linuxSim, code, [scriptFile, ...extraArgs]);
        this.persistRuntime();
        return {
          output: [res.stdout, res.stderr].filter(Boolean).join('\n'),
          exitCode: res.exitCode,
        };
      }

      const res = this.linuxSim.execute(line);
      this.persistRuntime();
      const combined = [res.stdout, res.stderr].filter(Boolean).join('\n');
      return { output: combined, exitCode: res.exitCode, clear: res.clear };
    }

    return { output: 'Entorno no inicializado', exitCode: 1 };
  }

  public async runScript(
    content: string,
    scriptPath: string,
    argsRaw = ''
  ): Promise<{ stdout: string; stderr: string; exitCode: number }> {
    this.hydrateFromStore();
    this.updateScriptDraft(content, scriptPath);
    this.store.recordScriptRun();

    const parsedArgs = argsRaw
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (this.windowsSim) {
      this.windowsSim.setFile(scriptPath, content);
      if (parsedArgs.length > 0) {
        this.windowsSim.vars.set('$args', parsedArgs);
      }
      const res = this.windowsSim.executeScript(content);
      this.persistRuntime();
      return {
        stdout: res.exitCode === 0 ? res.output : '',
        stderr: res.exitCode !== 0 ? res.output : '',
        exitCode: res.exitCode,
      };
    }

    if (this.linuxSim) {
      const cleanPath = scriptPath.startsWith('/') ? scriptPath : `/home/student/${scriptPath}`;
      this.linuxSim.writeFile(cleanPath, content, false, 0o755);

      if (this.scriptLanguage === 'python') {
        const res = await runPythonScript(this.linuxSim, content, [cleanPath, ...parsedArgs]);
        this.persistRuntime();
        return { stdout: res.stdout, stderr: res.stderr, exitCode: res.exitCode };
      }

      const res = this.linuxSim.execute(content, parsedArgs);
      this.persistRuntime();
      return { stdout: res.stdout, stderr: res.stderr, exitCode: res.exitCode };
    }

    return { stdout: '', stderr: 'Sin entorno activo', exitCode: 1 };
  }

  public async runPlaygroundScript(
    language: ScriptLanguage,
    content: string,
    argsRaw = ''
  ): Promise<{ stdout: string; stderr: string; exitCode: number }> {
    this.hydrateFromStore();
    this.store.recordScriptRun();
    const parsedArgs = argsRaw.trim().split(/\s+/).filter(Boolean);

    if (language === 'powershell') {
      const win = this.windowsSim ?? new WindowsSimulator('default');
      if (parsedArgs.length > 0) win.vars.set('$args', parsedArgs);
      const res = win.executeScript(content);
      if (this.windowsSim) this.persistRuntime();
      return {
        stdout: res.exitCode === 0 ? res.output : '',
        stderr: res.exitCode !== 0 ? res.output : '',
        exitCode: res.exitCode,
      };
    }

    const lx = this.linuxSim ?? new LinuxSimulator('debian');
    if (language === 'python') {
      const res = await runPythonScript(lx, content, ['/tmp/playground.py', ...parsedArgs]);
      if (this.linuxSim) this.persistRuntime();
      return { stdout: res.stdout, stderr: res.stderr, exitCode: res.exitCode };
    }
    const res = lx.execute(content, parsedArgs);
    if (this.linuxSim) this.persistRuntime();
    return { stdout: res.stdout, stderr: res.stderr, exitCode: res.exitCode };
  }

  public listEditableFiles(): string[] {
    this.hydrateFromStore();
    if (this.windowsSim) {
      return Array.from(this.windowsSim.nodes.values())
        .filter((n) => !n.isDir)
        .map((n) => {
          for (const [k, v] of this.windowsSim!.nodes.entries()) {
            if (v === n) return k;
          }
          return '';
        })
        .filter(Boolean)
        .sort()
        .slice(0, 40);
    }
    if (this.linuxSim) {
      return Array.from(this.linuxSim.nodes.entries())
        .filter(([p, n]) => n.type === 'file' && (p.startsWith('/lab/') || p.startsWith('/home/') || p.startsWith('/etc/')))
        .map(([p]) => p)
        .sort()
        .slice(0, 50);
    }
    return [];
  }

  public readEditableFile(filePath: string): string {
    this.hydrateFromStore();
    if (this.windowsSim) return this.windowsSim.getFileContent(filePath) ?? '';
    if (this.linuxSim) return this.linuxSim.readFile(filePath) ?? '';
    return '';
  }

  public writeEditableFile(filePath: string, content: string): void {
    this.hydrateFromStore();
    if (this.windowsSim) this.windowsSim.setFile(filePath, content);
    else if (this.linuxSim) this.linuxSim.writeFile(filePath, content);
    this.persistRuntime();
  }

  public async gradeActive(): Promise<{ checks: LabCheckResult[]; allPassed: boolean }> {
    this.hydrateFromStore();

    if (this.activeIncidentScenario) {
      const results = this.activeIncidentScenario.checks.map((c) => {
        if (this.linuxSim && c.checkLinux) return c.checkLinux(this.linuxSim);
        if (this.windowsSim && c.checkWindows) return c.checkWindows(this.windowsSim);
        return { id: c.id, label: c.label, passed: false, detail: 'Entorno no activo' };
      });
      this.lastChecks = results;
      const allPassed = results.length > 0 && results.every((r) => r.passed);
      if (allPassed) this.store.recordIncidentSolved(this.activeIncidentScenario.ticket.id);
      this.store.saveLastSession(this.activeLabId, results);
      return { checks: results, allPassed };
    }

    if (this.activeChaosScenario) {
      const results = this.activeChaosScenario.checks.map((c) => {
        if (this.linuxSim && c.checkLinux) return c.checkLinux(this.linuxSim);
        if (this.windowsSim && c.checkWindows) return c.checkWindows(this.windowsSim);
        return { id: c.id, label: c.label, passed: false, detail: 'Entorno no activo' };
      });
      this.lastChecks = results;
      const allPassed = results.length > 0 && results.every((r) => r.passed);
      if (allPassed) this.store.recordChaosSolved();
      this.store.saveLastSession(this.activeLabId, results);
      return { checks: results, allPassed };
    }

    const lab = this.getLab(this.activeLabId);
    if (!lab) throw new Error('Laboratorio no encontrado');

    let results: LabCheckResult[] = [];
    if (this.windowsSim && 'windowsChecks' in lab && lab.windowsChecks) {
      results = lab.windowsChecks.map((chk) => chk.check(this.windowsSim!));
    } else if (this.linuxSim && 'linuxChecks' in lab && lab.linuxChecks) {
      results = await Promise.all(lab.linuxChecks.map((chk) => chk.checkLinux!(this.linuxSim!)));
    }

    this.lastChecks = results;
    this.store.recordLabGrade(lab.id, results);
    this.persistRuntime();
    return { checks: results, allPassed: results.length > 0 && results.every((r) => r.passed) };
  }

  public getPrompt(): string {
    if (this.windowsSim) {
      return `PS ${this.windowsSim.cwd}> `;
    }
    const sim = this.linuxSim;
    if (sim?.activeRemoteHost && sim.remoteNodes[sim.activeRemoteHost]) {
      return `${sim.currentUser}@${sim.activeRemoteHost}:~# `;
    }
    const host =
      sim?.distro === 'kali'
        ? 'kali-lab'
        : sim?.distro === 'rocky'
          ? 'lpic-rocky'
          : 'lpic-debian';
    return `${sim?.currentUser ?? 'root'}@${host}:${sim?.cwd ?? '/home/student'}# `;
  }

  public getTopologySnapshot(): TopologySnapshot {
    if (this.windowsSim) {
      const w = this.windowsSim;
      const cVol = w.bitlocker.find((b) => b.MountPoint.toUpperCase() === 'C:');
      const defOk = w.defender.RealTimeProtectionEnabled;
      const blOk = Boolean(cVol && cVol.ProtectionStatus === 'On');
      const winrmOn = w.services.find((s) => s.Name === 'WinRM')?.Status === 'Running';
      return {
        kind: 'windows',
        title: 'Endpoint Corporativo Windows / MD-102',
        subtitle: `Host: ${w.cwd} · Servicios Running: ${w.services.filter((s) => s.Status === 'Running').length}`,
        nodes: [
          { id: 'host', label: 'WORKSTATION-01', sublabel: 'Windows 11 / Server', group: 'compute', status: defOk && blOk ? 'ok' : 'warn' },
          { id: 'def', label: 'Defender RTP', sublabel: defOk ? 'Protected' : 'Disabled', group: 'security', status: defOk ? 'ok' : 'err' },
          { id: 'bl', label: 'BitLocker C:', sublabel: blOk ? 'On 100%' : 'Off', group: 'storage', status: blOk ? 'ok' : 'err' },
          { id: 'winrm', label: 'WinRM / AD', sublabel: winrmOn ? 'WinRM Active' : 'Local Only', group: 'network', status: winrmOn ? 'ok' : 'warn' },
        ],
        edges: [
          { from: 'host', to: 'def', label: 'AV' },
          { from: 'host', to: 'bl', label: 'TPM' },
          { from: 'host', to: 'winrm', label: '5985' },
        ],
        badges: [`Defender: ${defOk ? 'ON' : 'OFF'}`, `BitLocker: ${blOk ? 'ON' : 'OFF'}`, `Shares: ${w.shares.length}`],
      };
    }

    const sim = this.linuxSim;
    if (!sim) {
      return { kind: 'linux', title: 'Sin sesión activa', subtitle: '', nodes: [], edges: [], badges: [] };
    }

    const remoteKeys = Object.keys(sim.remoteNodes ?? {});
    if (remoteKeys.length > 0) {
      const nodes: TopologyNode[] = [
        {
          id: 'bastion',
          label: sim.hostnameVal || 'bastion',
          sublabel: 'Control / Bastión',
          group: 'core',
          status: sim.activeRemoteHost === null ? 'active' : 'ok',
        },
        ...remoteKeys.map((k): TopologyNode => {
          const rn = sim.remoteNodes[k];
          const allSvcsUp = Object.values(rn.services).length > 0 && Object.values(rn.services).every(Boolean);
          const isCurrent = sim.activeRemoteHost === k;
          return {
            id: k,
            label: rn.hostname,
            sublabel: `${rn.ip} · ${Object.entries(rn.services).map(([s, v]) => `${s}:${v ? 'ON' : 'OFF'}`).join(', ') || 'idle'}`,
            group: 'compute',
            status: isCurrent ? 'active' : allSvcsUp ? 'ok' : 'warn',
          };
        }),
      ];
      return {
        kind: 'multinode',
        title: 'Topología Multi-Nodo SSH',
        subtitle: sim.activeRemoteHost ? `Sesión SSH activa en: ${sim.activeRemoteHost}` : 'Sesión local en Bastión',
        nodes,
        edges: remoteKeys.map((k) => ({ from: 'bastion', to: k, label: 'SSH 22' })),
        badges: [`Nodos: ${remoteKeys.length + 1}`, sim.activeRemoteHost ? `SSH: ${sim.activeRemoteHost}` : 'Local'],
      };
    }

    if (
      sim.k8sState.deployments.length > 0 ||
      sim.k8sState.pods.length > 0 ||
      sim.k8sState.helmReleases.length > 0 ||
      sim.k8sState.networkPolicies.length > 0
    ) {
      const nodes: TopologyNode[] = [
        { id: 'cp', label: 'Control Plane', sublabel: `etcd snapshots: ${sim.k8sState.etcdSnapshots.length}`, group: 'core', status: 'ok' },
        ...sim.k8sState.ingresses.map((i): TopologyNode => ({
          id: `ing-${i.name}`, label: `Ingress: ${i.name}`, sublabel: i.host, group: 'network', status: 'ok',
        })),
        ...sim.k8sState.services.map((s): TopologyNode => ({
          id: `svc-${s.name}`, label: `Svc: ${s.name}`, sublabel: `${s.type} :${s.port}`, group: 'network', status: 'ok',
        })),
        ...sim.k8sState.deployments.map((d): TopologyNode => ({
          id: `dep-${d.name}`,
          label: `Deploy: ${d.name}`,
          sublabel: `${d.ready}/${d.replicas} · ${d.image}`,
          group: 'compute',
          status: d.ready === d.replicas && d.replicas > 0 ? 'ok' : 'err',
        })),
        ...sim.k8sState.pods.slice(0, 6).map((p): TopologyNode => ({
          id: `pod-${p.name}`,
          label: p.name,
          sublabel: p.status,
          group: 'compute',
          status: p.status === 'Running' ? 'ok' : 'err',
        })),
      ];
      const edges: TopologyEdge[] = [
        ...sim.k8sState.ingresses.map((i) => ({ from: `ing-${i.name}`, to: `svc-${i.service}`, label: 'HTTP' })),
        ...sim.k8sState.deployments.map((d) => ({ from: 'cp', to: `dep-${d.name}`, label: d.namespace })),
        ...sim.k8sState.pods.slice(0, 6).filter((p) => p.deployment).map((p) => ({ from: `dep-${p.deployment}`, to: `pod-${p.name}`, label: 'RS' })),
      ];
      return {
        kind: 'k8s',
        title: 'Clúster Kubernetes (CKA / CKAD)',
        subtitle: `Namespaces: ${sim.k8sState.namespaces.join(', ')}`,
        nodes,
        edges,
        badges: [`Deployments: ${sim.k8sState.deployments.length}`, `Pods: ${sim.k8sState.pods.length}`, `Helm: ${sim.k8sState.helmReleases.length}`],
      };
    }

    if (
      sim.ciscoState.vlans.length > 1 ||
      (sim.ciscoState.trunks?.length ?? 0) > 0 ||
      Boolean(sim.ciscoState.ospf) ||
      (sim.ciscoState.etherChannels?.length ?? 0) > 0 ||
      (sim.ciscoState.hsrp?.length ?? 0) > 0 ||
      Boolean(sim.ciscoState.natOverload?.enabled)
    ) {
      const nodes: TopologyNode[] = [
        { id: 'sw', label: sim.ciscoState.hostname, sublabel: sim.ciscoState.sshEnabled ? 'SSHv2 Active' : 'Console Only', group: 'core', status: sim.ciscoState.sshEnabled ? 'ok' : 'warn' },
        ...sim.ciscoState.vlans.map((v): TopologyNode => ({
          id: `vlan-${v.id}`, label: `VLAN ${v.id}`, sublabel: v.name, group: 'network', status: 'ok',
        })),
        ...(sim.ciscoState.ospf ? [{
          id: 'ospf', label: `OSPF #${sim.ciscoState.ospf.processId}`, sublabel: `Area ${sim.ciscoState.ospf.area}`, group: 'network' as const, status: 'ok' as const,
        }] : []),
        ...(sim.ciscoState.hsrp ?? []).map((h): TopologyNode => ({
          id: `hsrp-${h.group}`, label: `HSRP Grp ${h.group}`, sublabel: `${h.vip} (Prio ${h.priority})`, group: 'network', status: 'ok',
        })),
      ];
      return {
        kind: 'ccna',
        title: 'Topología Cisco IOS (CCNA 200-301)',
        subtitle: `VLANs: ${sim.ciscoState.vlans.length} · ACLs: ${sim.ciscoState.acls.length} · DAI: ${(sim.ciscoState.arpInspectionVlans ?? []).length}`,
        nodes,
        edges: nodes.slice(1).map((n) => ({ from: 'sw', to: n.id })),
        badges: [`Trunks: ${sim.ciscoState.trunks?.length ?? 0}`, `EtherChannel: ${sim.ciscoState.etherChannels?.length ?? 0}`, sim.ciscoState.natOverload?.enabled ? 'NAT/PAT ON' : 'L2/L3'],
      };
    }

    if (
      sim.azureState.groups.length > 0 ||
      sim.azureState.vnets.length > 0 ||
      sim.azureState.vms.length > 0 ||
      sim.azureState.storageAccounts.length > 0 ||
      (sim.azureState.keyVaults?.length ?? 0) > 0
    ) {
      const nodes: TopologyNode[] = [
        { id: 'az-sub', label: 'Suscripción Azure', sublabel: `RGs: ${sim.azureState.groups.length}`, group: 'core', status: 'ok' },
        ...sim.azureState.vnets.map((v): TopologyNode => ({
          id: `vnet-${v.name}`, label: v.name, sublabel: v.prefix, group: 'network', status: 'ok',
        })),
        ...sim.azureState.vms.map((vm): TopologyNode => ({
          id: `vm-${vm.name}`, label: vm.name, sublabel: `${vm.size} (${vm.state})`, group: 'compute', status: vm.state === 'running' ? 'ok' : 'warn',
        })),
        ...sim.azureState.storageAccounts.map((st): TopologyNode => ({
          id: `st-${st.name}`, label: st.name, sublabel: st.sku, group: 'storage', status: 'ok',
        })),
        ...(sim.azureState.webapps ?? []).map((w): TopologyNode => ({
          id: `web-${w.name}`, label: w.name, sublabel: w.plan, group: 'compute', status: 'ok',
        })),
        ...(sim.azureState.keyVaults ?? []).map((kv): TopologyNode => ({
          id: `kv-${kv.name}`, label: kv.name, sublabel: 'Key Vault', group: 'security', status: 'ok',
        })),
      ];
      return {
        kind: 'azure',
        title: 'Arquitectura Microsoft Azure',
        subtitle: `Peerings: ${sim.azureState.peerings?.length ?? 0} · Policies: ${sim.azureState.policies?.length ?? 0} · Locks: ${sim.azureState.locks.length}`,
        nodes,
        edges: [
          ...nodes.slice(1).map((n) => ({ from: 'az-sub', to: n.id })),
          ...(sim.azureState.peerings ?? []).map((p) => ({ from: `vnet-${p.vnet}`, to: `vnet-${p.remoteVnet}`, label: 'Peering' })),
        ],
        badges: [`RGs: ${sim.azureState.groups.length}`, `VNets: ${sim.azureState.vnets.length}`, `Storage: ${sim.azureState.storageAccounts.length}`],
      };
    }

    if (
      Object.keys(sim.awsState.buckets).length > 0 ||
      sim.awsState.instances.length > 0 ||
      (sim.awsState.snsTopics?.length ?? 0) > 0 ||
      (sim.awsState.sqsQueues?.length ?? 0) > 0 ||
      (sim.awsState.rdsInstances?.length ?? 0) > 0
    ) {
      const nodes: TopologyNode[] = [
        { id: 'aws-acct', label: 'Cuenta AWS', sublabel: 'eu-west-1', group: 'core', status: 'ok' },
        ...Object.keys(sim.awsState.buckets).map((b): TopologyNode => ({
          id: `s3-${b}`, label: `S3: ${b}`, sublabel: sim.awsState.bucketSettings?.[b]?.encryption ?? 'Standard', group: 'storage', status: 'ok',
        })),
        ...sim.awsState.instances.map((i): TopologyNode => ({
          id: `ec2-${i.name}`, label: `EC2: ${i.name}`, sublabel: `${i.type} (${i.state})`, group: 'compute', status: i.state === 'running' ? 'ok' : 'warn',
        })),
        ...(sim.awsState.snsTopics ?? []).map((t): TopologyNode => ({
          id: `sns-${t.name}`, label: `SNS: ${t.name}`, sublabel: `${t.subscriptions.length} subs`, group: 'network', status: 'ok',
        })),
        ...(sim.awsState.sqsQueues ?? []).map((q): TopologyNode => ({
          id: `sqs-${q.name}`, label: `SQS: ${q.name}`, sublabel: q.dlq ? `DLQ: ${q.dlq}` : 'Queue', group: 'network', status: 'ok',
        })),
        ...(sim.awsState.rdsInstances ?? []).map((db): TopologyNode => ({
          id: `rds-${db.id}`, label: `RDS: ${db.id}`, sublabel: db.multiAz ? `${db.engine} Multi-AZ` : db.engine, group: 'storage', status: 'ok',
        })),
      ];
      return {
        kind: 'aws',
        title: 'Arquitectura AWS Cloud',
        subtitle: `IAM Roles: ${sim.awsState.iamRoles.length} · VPC Endpoints: ${sim.awsState.vpcEndpoints?.length ?? 0}`,
        nodes,
        edges: nodes.slice(1).map((n) => ({ from: 'aws-acct', to: n.id })),
        badges: [`S3: ${Object.keys(sim.awsState.buckets).length}`, `RDS: ${sim.awsState.rdsInstances?.length ?? 0}`, `SQS: ${sim.awsState.sqsQueues?.length ?? 0}`],
      };
    }

    if (sim.gcpState.project !== 'unset' || sim.gcpState.instances.length > 0 || sim.gcpState.buckets.length > 0) {
      const nodes: TopologyNode[] = [
        { id: 'gcp-proj', label: `GCP: ${sim.gcpState.project}`, sublabel: `IAM: ${sim.gcpState.iamBindings.length}`, group: 'core', status: 'ok' },
        ...sim.gcpState.instances.map((i): TopologyNode => ({
          id: `gce-${i.name}`, label: i.name, sublabel: `${i.machineType} (${i.zone})`, group: 'compute', status: 'ok',
        })),
        ...sim.gcpState.buckets.map((b): TopologyNode => ({
          id: `gcs-${b}`, label: `gs://${b}`, sublabel: 'Cloud Storage', group: 'storage', status: 'ok',
        })),
      ];
      return {
        kind: 'gcp',
        title: 'Google Cloud Project',
        subtitle: `Proyecto: ${sim.gcpState.project}`,
        nodes,
        edges: nodes.slice(1).map((n) => ({ from: 'gcp-proj', to: n.id })),
        badges: [`GCE: ${sim.gcpState.instances.length}`, `GCS: ${sim.gcpState.buckets.length}`, `IAM: ${sim.gcpState.iamBindings.length}`],
      };
    }

    if (sim.tfState.initialized || sim.tfState.resources.length > 0) {
      const nodes: TopologyNode[] = [
        { id: 'tf-state', label: 'Terraform State', sublabel: sim.tfState.initialized ? 'Initialized' : 'Not init', group: 'core', status: sim.tfState.initialized ? 'ok' : 'warn' },
        ...sim.tfState.resources.map((r): TopologyNode => ({
          id: `${r.type}-${r.name}`, label: `${r.type}.${r.name}`, sublabel: Object.values(r.attrs)[0] ?? 'managed', group: 'compute', status: 'ok',
        })),
      ];
      return {
        kind: 'terraform',
        title: 'Infraestructura Terraform IaC',
        subtitle: `Recursos en State: ${sim.tfState.resources.length}`,
        nodes,
        edges: nodes.slice(1).map((n) => ({ from: 'tf-state', to: n.id })),
        badges: [sim.tfState.initialized ? 'init: OK' : 'init: pending', `Resources: ${sim.tfState.resources.length}`],
      };
    }

    if (sim.dockerContainers.length > 0 || sim.rhcsaState.podmanContainers.length > 0) {
      const allConts = [
        ...sim.dockerContainers.map((c) => ({ name: `docker:${c.name}`, img: c.image, up: c.status === 'Up' })),
        ...sim.rhcsaState.podmanContainers.map((c) => ({ name: `podman:${c.name}`, img: c.image, up: c.status === 'running' })),
      ];
      return {
        kind: 'docker',
        title: 'Contenedores Runtime (Docker / Podman)',
        subtitle: `Redes: ${sim.dockerNetworks.length} · Volúmenes: ${sim.dockerVolumes.length}`,
        nodes: [
          { id: 'eng', label: 'Container Host', sublabel: sim.hostnameVal, group: 'core', status: 'ok' },
          ...allConts.map((c): TopologyNode => ({ id: c.name, label: c.name, sublabel: c.img, group: 'compute', status: c.up ? 'ok' : 'warn' })),
        ],
        edges: allConts.map((c) => ({ from: 'eng', to: c.name })),
        badges: [`Contenedores: ${allConts.length}`, `Volúmenes: ${sim.dockerVolumes.length}`],
      };
    }

    const activeSvcs = Array.from(sim.services.entries()).slice(0, 4);
    return {
      kind: sim.distro === 'rocky' ? 'rhcsa' : 'linux',
      title: `Host Linux (${sim.distro.toUpperCase()})`,
      subtitle: `${sim.currentUser}@${sim.hostnameVal} · SELinux: ${sim.selinuxMode}`,
      nodes: [
        { id: 'host', label: sim.hostnameVal, sublabel: '172.28.0.2/24', group: 'core', status: 'active' },
        ...activeSvcs.map(([sName, st]): TopologyNode => ({
          id: `svc-${sName}`, label: sName, sublabel: st.active ? 'active' : 'inactive', group: 'compute', status: st.active ? 'ok' : 'err',
        })),
        { id: 'fw', label: sim.distro === 'rocky' ? 'firewalld' : 'UFW / nftables', sublabel: sim.ufwState.enabled ? 'Enabled' : `${sim.rhcsaState.firewalldServices.join(',')}`, group: 'security', status: 'ok' },
      ],
      edges: [
        ...activeSvcs.map(([sName]) => ({ from: 'host', to: `svc-${sName}` })),
        { from: 'host', to: 'fw' },
      ],
      badges: [`Distro: ${sim.distro}`, `Ceph Pools: ${sim.cephState.pools.length}`, `NFT Rules: ${sim.nftRuleset.length}`],
    };
  }

  public completePath(partial: string): string[] {
    if (this.windowsSim) return this.windowsSim.completePath(partial);
    if (this.linuxSim) return this.linuxSim.completePath(partial);
    return [];
  }

  public getExamQuestions(track: ExamTrack): ExamQuestionClient[] {
    let pool: ExamQuestion[];
    if (track === 'wrong-review') {
      const wrongSet = new Set(this.store.getData().stats.wrongQuestionIds ?? []);
      pool = ALL_EXAM_POOL.filter((q) => wrongSet.has(q.id));
    } else if (track in CSV_TRACK_QUESTION_COUNTS) {
      const csvTrack = track as CsvExamTrack;
      const matching = CSV_EXAM_QUESTIONS.filter((q) => q.examTrack === csvTrack);
      const copy = [...matching];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      pool = copy.slice(0, CSV_TRACK_QUESTION_COUNTS[csvTrack]);
    } else {
      pool = EXAM_QUESTIONS.filter((q) => q.examTrack === track);
    }
    return pool.map(({ id, examTrack, objective, type, prompt, options }) => ({
      id,
      examTrack,
      objective,
      type,
      prompt,
      options,
    }));
  }

  public gradeExam(
    answers: Record<string, string[]>,
    durationSeconds: number,
    examTrack: ExamTrack,
    questionIds?: string[]
  ): ExamGradeResult {
    let target: ExamQuestion[] = EXAM_QUESTIONS;
    if (Array.isArray(questionIds) && questionIds.length > 0) {
      const byId = new Map(ALL_EXAM_POOL.map((q) => [q.id, q]));
      target = questionIds.map((id) => byId.get(id)).filter((q): q is ExamQuestion => Boolean(q));
    } else if (examTrack in CSV_TRACK_QUESTION_COUNTS) {
      target = CSV_EXAM_QUESTIONS.filter((q) => q.examTrack === examTrack);
    } else if (examTrack !== 'wrong-review') {
      target = EXAM_QUESTIONS.filter((q) => q.examTrack === examTrack);
    }

    const details = target.map((q) => {
      const userAns = (answers?.[q.id] ?? []).map((a) => a.trim()).filter(Boolean);
      let correct = false;
      if (q.type === 'fill') {
        const provided = userAns[0] ?? '';
        correct = q.correctAnswers.some((e) => e.toLowerCase() === provided.toLowerCase());
      } else {
        const exp = [...q.correctAnswers].sort();
        const usr = [...new Set(userAns)].sort();
        correct = exp.length === usr.length && exp.every((v, i) => v === usr[i]);
      }
      return {
        id: q.id,
        objective: q.objective,
        correct,
        userAnswers: userAns,
        correctAnswers: q.correctAnswers,
        explanation: q.explanation,
      };
    });

    const correctCount = details.filter((d) => d.correct).length;
    const total = details.length;
    const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const passed = percentage >= 65;

    const byTopic: Record<string, { correct: number; total: number }> = {};
    for (const d of details) {
      const topic = d.objective.split('.')[0];
      if (!byTopic[topic]) byTopic[topic] = { correct: 0, total: 0 };
      byTopic[topic].total++;
      if (d.correct) byTopic[topic].correct++;
    }

    if (total > 0) {
      this.store.recordExamAttempt(
        {
          id: Math.random().toString(36).slice(2, 10),
          examTrack,
          date: new Date().toISOString(),
          correctCount,
          total,
          percentage,
          passed,
          durationSeconds: Math.max(0, Math.floor(durationSeconds)),
          byTopic,
        },
        details.filter((d) => d.correct).map((d) => d.id),
        details.filter((d) => !d.correct).map((d) => d.id)
      );
    }

    return { correctCount, total, percentage, passed, byTopic, details };
  }

  private getAllPracticeSections(): PracticeSectionMeta[] {
    const custom = (this.store.getData().customPracticeSets ?? []).flatMap((s) => s.sections);
    return [...BUILTIN_PRACTICE_SECTIONS, ...custom];
  }

  private getAllPracticeQuestions(): PracticeQuestion[] {
    const custom = (this.store.getData().customPracticeSets ?? []).flatMap((s) => s.questions);
    return [...BUILTIN_PRACTICE_QUESTIONS, ...custom];
  }

  public listCustomPracticeSets(): CustomPracticeSet[] {
    return this.store.getData().customPracticeSets ?? [];
  }

  public importCustomPracticeCsv(csvText: string, fileName: string): CustomPracticeSet {
    const parsed = parseCustomPracticeCsv(csvText, fileName);
    this.store.addCustomPracticeSet(parsed);
    return parsed;
  }

  public removeCustomPracticeSet(setId: string): void {
    this.store.removeCustomPracticeSet(setId);
  }

  public listPracticeSections(exam?: PracticeExamLevel): PracticeSectionMeta[] {
    const all = this.getAllPracticeSections();
    if (!exam) return all;
    return all.filter((s) => s.exam === exam);
  }

  public getPracticeQuestions(options: {
    sectionId?: string;
    exam?: PracticeExamLevel | 'all';
    wrongOnly?: boolean;
    randomCount?: number;
  }): PracticeQuestion[] {
    const { sectionId, exam = 'all', wrongOnly, randomCount } = options;
    const allQuestions = this.getAllPracticeQuestions();

    if (wrongOnly) {
      const wrongSet = new Set(this.store.getData().stats.practiceWrongIds ?? []);
      return allQuestions.filter(
        (q) => wrongSet.has(q.id) && (exam === 'all' || q.exam === exam)
      );
    }

    if (sectionId) {
      return allQuestions.filter((q) => q.sectionId === sectionId);
    }

    const pool = allQuestions.filter((q) => exam === 'all' || q.exam === exam);
    if (randomCount && randomCount > 0) {
      const copy = [...pool];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy.slice(0, Math.min(randomCount, copy.length));
    }

    return pool;
  }

  public gradePracticeQuestion(
    questionId: string,
    userAnswers: string[]
  ): { correct: boolean; correctAnswers: string[]; correctLetters: string[] } {
    const q = this.getAllPracticeQuestions().find((item) => item.id === questionId);
    if (!q) {
      throw new Error(`Practice question not found: ${questionId}`);
    }
    const exp = [...q.correctAnswers].sort();
    const usr = [...new Set(userAnswers.map((a) => a.trim()).filter(Boolean))].sort();
    const correct = exp.length === usr.length && exp.every((v, i) => v === usr[i]);
    this.store.recordSinglePracticeAnswer(questionId, correct);
    return {
      correct,
      correctAnswers: q.correctAnswers,
      correctLetters: q.correctLetters,
    };
  }

  public gradePracticeSession(
    sectionId: string,
    answers: Record<string, string[]>,
    questionIds: string[],
    isFullSection: boolean
  ): PracticeGradeResult {
    const questionById = new Map(this.getAllPracticeQuestions().map((q) => [q.id, q]));
    const details = questionIds
      .map((id) => questionById.get(id))
      .filter((q): q is PracticeQuestion => Boolean(q))
      .map((q) => {
        const userAns = (answers?.[q.id] ?? []).map((a) => a.trim()).filter(Boolean);
        const exp = [...q.correctAnswers].sort();
        const usr = [...new Set(userAns)].sort();
        const correct = exp.length === usr.length && exp.every((v, i) => v === usr[i]);
        return {
          id: q.id,
          correct,
          userAnswers: usr,
          correctAnswers: q.correctAnswers,
          correctLetters: q.correctLetters,
        };
      });

    const correctCount = details.filter((d) => d.correct).length;
    const total = details.length;
    const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const passed = percentage >= 70;

    if (total > 0) {
      this.store.recordPracticeResult(
        sectionId,
        details.filter((d) => d.correct).map((d) => d.id),
        details.filter((d) => !d.correct).map((d) => d.id),
        total,
        isFullSection
      );
    }

    return {
      sectionId,
      correctCount,
      total,
      percentage,
      passed,
      details,
    };
  }
}

export const webLabManager = new WebLabManager();
