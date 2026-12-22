import { FitAddon } from '@xterm/addon-fit';
import { Terminal } from '@xterm/xterm';
import '@xterm/xterm/css/xterm.css';
import {
  BookOpen,
  ExternalLink,
  Keyboard,
  RefreshCw,
  Search,
  Terminal as TerminalIcon,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ALL_BASH_COMMAND_NAMES,
  BASH_COMMANDS,
  BASH_COMMAND_CATEGORIES,
  type BashCommandCategory,
} from '../data/bashCommands';
import {
  ALL_POWERSHELL_COMMAND_NAMES,
  POWERSHELL_COMMANDS,
  POWERSHELL_COMMAND_CATEGORIES,
  type PowerShellCommandCategory,
} from '../data/powershellCommands';
import { webLabManager } from '../services/webLabManager';
import type { LabSummary, SessionState } from '../types';

interface TerminalPaneProps {
  activeLab: LabSummary | null;
  session: SessionState | null;
  isStandalone?: boolean;
  getPrompt?: () => string;
  onCompletePath?: (partial: string) => string[];
  envMode?: 'linux' | 'windows';
  headerTitle?: string;
  onRunCommand: (line: string) => Promise<{ output: string; exitCode: number; clear?: boolean }>;
  subscribeOutput: (cb: (text: string) => void) => () => void;
  onPopOut?: () => void;
  onRestartLab?: () => void;
  keyboardFocusMode?: boolean;
  onToggleKeyboardFocus?: (active?: boolean) => void;
}

function longestCommonPrefix(items: string[], caseInsensitive = false): string {
  if (items.length === 0) return '';
  let prefix = items[0];
  for (let i = 1; i < items.length; i++) {
    const candidate = caseInsensitive ? items[i].toLowerCase() : items[i];
    while (!(caseInsensitive ? candidate.startsWith(prefix.toLowerCase()) : candidate.startsWith(prefix))) {
      prefix = prefix.slice(0, -1);
      if (!prefix) return '';
    }
  }
  return prefix;
}

export function TerminalPane({
  activeLab,
  session,
  isStandalone = false,
  getPrompt,
  onCompletePath,
  envMode,
  headerTitle = 'Terminal Interactiva',
  onRunCommand,
  subscribeOutput,
  onPopOut,
  onRestartLab,
  keyboardFocusMode = false,
  onToggleKeyboardFocus,
}: TerminalPaneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const fitAddonRef = useRef<FitAddon | null>(null);
  const onRunRef = useRef(onRunCommand);
  onRunRef.current = onRunCommand;

  const getPromptRef = useRef<() => string>(() =>
    getPrompt ? getPrompt() : webLabManager.getPrompt()
  );
  getPromptRef.current = () => (getPrompt ? getPrompt() : webLabManager.getPrompt());

  const onCompletePathRef = useRef<(partial: string) => string[]>((p) =>
    onCompletePath ? onCompletePath(p) : webLabManager.completePath(p)
  );
  onCompletePathRef.current = (p) =>
    onCompletePath ? onCompletePath(p) : webLabManager.completePath(p);

  const resolvedEnv: 'linux' | 'windows' =
    envMode ??
    (session?.activeIncident
      ? session.activeIncident.os
      : session?.activeChaos
        ? session.activeChaos.os
        : activeLab?.environment === 'winps' || activeLab?.environment === 'windows-sim'
          ? 'windows'
          : 'linux');
  const isLinuxEnv = resolvedEnv === 'linux';
  const isLinuxRef = useRef(isLinuxEnv);
  isLinuxRef.current = isLinuxEnv;

  const terminalActionsRef = useRef<{
    insertText: (cmdText: string, executeImmediately?: boolean) => void;
    sendKey: (seq: string) => void;
    focus: () => void;
  } | null>(null);

  const [showCommands, setShowCommands] = useState(false);
  const [showTouchBar, setShowTouchBar] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      navigator.maxTouchPoints > 0 ||
      window.matchMedia?.('(pointer: coarse)').matches === true
    );
  });
  const [cmdSearch, setCmdSearch] = useState('');
  const [cmdCategory, setCmdCategory] = useState<'Todos' | BashCommandCategory | PowerShellCommandCategory>('Todos');

  useEffect(() => {
    setCmdCategory('Todos');
    setCmdSearch('');
  }, [isLinuxEnv]);

  const activeCatalog = isLinuxEnv ? BASH_COMMANDS : POWERSHELL_COMMANDS;
  const activeCategories = isLinuxEnv ? BASH_COMMAND_CATEGORIES : POWERSHELL_COMMAND_CATEGORIES;

  const filteredCommands = useMemo(() => {
    const q = cmdSearch.trim().toLowerCase();
    return activeCatalog.filter((entry) => {
      if (cmdCategory !== 'Todos' && entry.category !== cmdCategory) return false;
      if (!q) return true;
      return (
        entry.cmd.toLowerCase().includes(q) ||
        entry.desc.toLowerCase().includes(q) ||
        entry.syntax.toLowerCase().includes(q)
      );
    });
  }, [activeCatalog, cmdSearch, cmdCategory]);

  useEffect(() => {
    if (!containerRef.current) return;

    const term = new Terminal({
      cursorBlink: true,
      fontFamily: 'Consolas, "Cascadia Code", "Fira Code", monospace',
      fontSize: 14,
      theme: {
        background: '#090d16',
        foreground: '#e2e8f0',
        cursor: '#38bdf8',
      },
    });
    const fitAddon = new FitAddon();
    fitAddonRef.current = fitAddon;
    term.loadAddon(fitAddon);
    term.open(containerRef.current);
    fitAddon.fit();

    let buffer = '';
    const history: string[] = [];
    let histIdx = -1;
    let busy = false;

    const writePrompt = () => {
      term.write(getPromptRef.current());
    };

    const replaceLine = (text: string) => {
      buffer = text;
      term.write(`\r\x1b[K${getPromptRef.current()}${text}`);
    };

    const envLabel = session?.activeChaos
      ? `Avería Aleatoria (${session.activeChaos.os.toUpperCase()})`
      : resolvedEnv === 'windows'
        ? 'Windows PowerShell (Web)'
        : activeLab?.environment === 'kali'
          ? 'Linux Kali (Web)'
          : activeLab?.environment === 'rocky'
            ? 'Linux Rocky (Web)'
            : 'Linux Bash (Web)';

    term.write(`\x1b[36m[Simulador 100% Web — ${envLabel}]\x1b[0m\r\n`);
    writePrompt();

    const unsub = subscribeOutput((text) => {
      buffer = '';
      term.write(text);
    });

    const runLine = async (line: string) => {
      busy = true;
      try {
        if (line.trim()) {
          history.push(line);
          const res = await onRunRef.current(line);
          if (res.clear) {
            term.write('\x1b[2J\x1b[H');
          } else if (res.output) {
            const formatted = res.output.replace(/\r?\n/g, '\r\n');
            const colored = res.exitCode !== 0 ? `\x1b[31m${formatted}\x1b[0m` : formatted;
            term.write(`${colored}\r\n`);
          }
        }
      } finally {
        busy = false;
        writePrompt();
      }
    };

    const handleInputData = (data: string) => {
      if (busy) return;
      if (data === '\x1b[A') {
        if (history.length === 0) return;
        if (histIdx < history.length - 1) histIdx++;
        replaceLine(history[history.length - 1 - histIdx] ?? '');
        return;
      }
      if (data === '\x1b[B') {
        if (histIdx <= 0) {
          histIdx = -1;
          replaceLine('');
          return;
        }
        histIdx--;
        replaceLine(history[history.length - 1 - histIdx] ?? '');
        return;
      }
      if (data === '\x0c') {
        term.write('\x1b[2J\x1b[H');
        term.write(`${getPromptRef.current()}${buffer}`);
        return;
      }

      if (data === '\t') {
        const caseInsensitive = !isLinuxRef.current;
        if (!buffer.includes(' ')) {
          const catalog = isLinuxRef.current ? ALL_BASH_COMMAND_NAMES : ALL_POWERSHELL_COMMAND_NAMES;
          const matches = catalog.filter((c) =>
            caseInsensitive ? c.toLowerCase().startsWith(buffer.toLowerCase()) : c.startsWith(buffer)
          );
          if (matches.length === 1) {
            replaceLine(`${matches[0]} `);
          } else if (matches.length > 1) {
            const lcp = longestCommonPrefix(matches, caseInsensitive);
            if (lcp.length > buffer.length) {
              replaceLine(lcp);
            } else {
              term.write(`\r\n${matches.slice(0, 24).join('  ')}${matches.length > 24 ? '  ...' : ''}\r\n`);
              term.write(`${getPromptRef.current()}${buffer}`);
            }
          }
          return;
        }

        const lastSpace = buffer.lastIndexOf(' ');
        const beforeToken = buffer.slice(0, lastSpace + 1);
        const token = buffer.slice(lastSpace + 1);
        const pathMatches = onCompletePathRef.current(token);
        if (pathMatches.length === 1) {
          const hit = pathMatches[0];
          const suffix = hit.endsWith('/') || hit.endsWith('\\') ? '' : ' ';
          replaceLine(`${beforeToken}${hit}${suffix}`);
        } else if (pathMatches.length > 1) {
          const lcp = longestCommonPrefix(pathMatches, caseInsensitive);
          if (lcp.length > token.length) {
            replaceLine(`${beforeToken}${lcp}`);
          } else {
            term.write(`\r\n${pathMatches.slice(0, 24).join('  ')}${pathMatches.length > 24 ? '  ...' : ''}\r\n`);
            term.write(`${getPromptRef.current()}${buffer}`);
          }
        }
        return;
      }

      for (const ch of data) {
        if (ch === '\r' || ch === '\n') {
          const cmd = buffer;
          buffer = '';
          histIdx = -1;
          term.write('\r\n');
          void runLine(cmd);
          return;
        } else if (ch === '\x7f' || ch === '\b') {
          if (buffer.length > 0) {
            buffer = buffer.slice(0, -1);
            term.write('\b \b');
          }
        } else if (ch === '\x03') {
          buffer = '';
          term.write(`^C\r\n${getPromptRef.current()}`);
        } else if (ch >= ' ') {
          buffer += ch;
          term.write(ch);
        }
      }
    };

    terminalActionsRef.current = {
      insertText: (cmdText: string, executeImmediately = false) => {
        if (busy) return;
        term.focus();
        replaceLine(cmdText);
        if (executeImmediately) {
          const toRun = cmdText;
          buffer = '';
          histIdx = -1;
          term.write('\r\n');
          void runLine(toRun);
        }
      },
      sendKey: (seq: string) => {
        term.focus();
        handleInputData(seq);
      },
      focus: () => {
        term.focus();
      },
    };

    const disposable = term.onData(handleInputData);

    const resizeObs = new ResizeObserver(() => {
      fitAddon.fit();
    });
    resizeObs.observe(containerRef.current);

    const onViewportResize = () => fitAddon.fit();
    window.visualViewport?.addEventListener('resize', onViewportResize);

    return () => {
      fitAddonRef.current = null;
      terminalActionsRef.current = null;
      unsub();
      disposable.dispose();
      resizeObs.disconnect();
      window.visualViewport?.removeEventListener('resize', onViewportResize);
      term.dispose();
    };
  }, [subscribeOutput]);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      fitAddonRef.current?.fit();
    });
    return () => window.cancelAnimationFrame(id);
  }, [showTouchBar, keyboardFocusMode]);

  const handleToggleTouchBar = () => {
    const next = !showTouchBar;
    setShowTouchBar(next);
    if (next) {
      terminalActionsRef.current?.focus();
    }
    onToggleKeyboardFocus?.(next);
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#090d16]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/90 px-3 py-2">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
          <TerminalIcon className="h-4 w-4 text-sky-400" />
          <span>{headerTitle}</span>
          {activeLab ? (
            <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
              {session?.activeChaos
                ? `Avería (${session.activeChaos.os})`
                : activeLab.environment === 'windows-sim' || activeLab.environment === 'winps'
                  ? 'Windows PowerShell (Web)'
                  : activeLab.environment === 'kali'
                    ? 'Linux Kali (Web)'
                    : `Linux (${activeLab.environment})`}
            </span>
          ) : (
            <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-sky-300">
              Sandbox Bash (Tab + man)
            </span>
          )}
          <span className="h-2 w-2 rounded-full bg-emerald-400" title="Motor Web activo" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onPointerDown={(e) => e.preventDefault()}
            onClick={handleToggleTouchBar}
            className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium transition ${
              showTouchBar
                ? 'border-emerald-500 bg-emerald-600/90 text-white'
                : 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
            title="Activar/desactivar teclado táctil iPad y modo enfoque"
          >
            <Keyboard className="h-3.5 w-3.5" />
            Teclado iPad
          </button>
          <button
            type="button"
            onClick={() => setShowCommands((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium transition ${
              showCommands
                ? 'border-sky-500 bg-sky-600 text-white'
                : 'border-slate-700 bg-slate-800 text-sky-300 hover:bg-slate-700'
            }`}
            title={
              isLinuxEnv
                ? 'Explorar e insertar todos los comandos Bash disponibles'
                : 'Explorar e insertar todos los cmdlets PowerShell disponibles'
            }
          >
            <BookOpen className="h-3.5 w-3.5" />
            {isLinuxEnv
              ? `Comandos Bash (${BASH_COMMANDS.length})`
              : `Comandos PowerShell (${POWERSHELL_COMMANDS.length})`}
          </button>
          {!keyboardFocusMode && onRestartLab && (
            <button
              type="button"
              onClick={onRestartLab}
              className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-xs text-slate-200 hover:bg-slate-700"
              title="Reiniciar entorno del laboratorio"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Reiniciar
            </button>
          )}
          {!keyboardFocusMode && !isStandalone && onPopOut && (
            <button
              type="button"
              onClick={onPopOut}
              className="inline-flex items-center gap-1 rounded-md border border-sky-500/40 bg-sky-500/10 px-2 py-1 text-xs text-sky-300 hover:bg-sky-500/20"
              title="Abrir terminal en otra ventana para tu segunda pantalla"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Pantalla 2
            </button>
          )}
        </div>
      </div>

      {showCommands && (
        <div className="flex max-h-60 flex-col border-b border-slate-800 bg-slate-950/95">
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-800/80 px-3 py-2">
            <div className="relative min-w-[200px] flex-1">
              <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-500" />
              <input
                type="text"
                value={cmdSearch}
                onChange={(e) => setCmdSearch(e.target.value)}
                placeholder={
                  isLinuxEnv
                    ? 'Buscar comando bash (ej. grep, docker, git, mysql, nginx)...'
                    : 'Buscar cmdlet PowerShell (ej. Get-Service, icacls, New-ADUser)...'
                }
                className="w-full rounded-md border border-slate-700 bg-slate-900 py-1 pl-8 pr-7 text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
              />
              {cmdSearch && (
                <button
                  type="button"
                  onClick={() => setCmdSearch('')}
                  className="absolute right-2 top-1.5 text-slate-400 hover:text-white"
                  title="Limpiar búsqueda"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <span className="text-[11px] text-slate-400">
              {filteredCommands.length} resultados · clic para insertar
            </span>
          </div>

          <div className="flex flex-wrap gap-1 border-b border-slate-800/80 px-3 py-1.5 text-[11px]">
            {(['Todos', ...activeCategories] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCmdCategory(cat)}
                className={`rounded px-2 py-0.5 font-medium transition ${
                  cmdCategory === cat
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid flex-1 grid-cols-1 gap-1.5 overflow-y-auto p-2.5 sm:grid-cols-2">
            {filteredCommands.map((entry) => (
              <div
                key={entry.cmd}
                className="flex items-start justify-between gap-2 rounded-lg border border-slate-800/90 bg-slate-900/70 p-2 text-xs hover:border-sky-500/50"
              >
                <button
                  type="button"
                  onClick={() => terminalActionsRef.current?.insertText(entry.example, false)}
                  className="min-w-0 flex-1 text-left"
                  title={`Insertar ejemplo: ${entry.example}`}
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono font-bold text-emerald-300">{entry.cmd}</span>
                    <span className="truncate font-mono text-[11px] text-slate-300">
                      {entry.syntax}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-400">{entry.desc}</p>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    terminalActionsRef.current?.insertText(
                      isLinuxEnv ? `man ${entry.cmd}` : `Get-Help ${entry.cmd}`,
                      true
                    )
                  }
                  className="shrink-0 rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-sky-300 hover:bg-slate-700"
                  title={isLinuxEnv ? `Ver manual: man ${entry.cmd}` : `Ver ayuda: Get-Help ${entry.cmd}`}
                >
                  {isLinuxEnv ? 'man' : 'help'}
                </button>
              </div>
            ))}
            {filteredCommands.length === 0 && (
              <div className="col-span-full py-4 text-center text-xs text-slate-400">
                No hay comandos que coincidan con &quot;{cmdSearch}&quot;.
              </div>
            )}
          </div>
        </div>
      )}

      <div ref={containerRef} className="min-h-0 flex-1" />

      {showTouchBar && (
        <div className="sticky bottom-0 z-10 flex shrink-0 items-center gap-1.5 overflow-x-auto border-t border-slate-800 bg-slate-900/95 px-2.5 py-2">
          {[
            { label: 'Tab', seq: '\t', accent: true },
            { label: '↑', seq: '\x1b[A', accent: false },
            { label: '↓', seq: '\x1b[B', accent: false },
            { label: 'Ctrl+C', seq: '\x03', accent: true },
            { label: 'Ctrl+L', seq: '\x0c', accent: false },
            { label: 'Enter', seq: '\r', accent: true },
            { label: '/', seq: '/', accent: false },
            { label: '-', seq: '-', accent: false },
            { label: '|', seq: '|', accent: false },
            { label: '>', seq: '>', accent: false },
            { label: '~', seq: '~', accent: false },
            { label: '&', seq: '&', accent: false },
            { label: '*', seq: '*', accent: false },
            { label: '"', seq: '"', accent: false },
            { label: '⌫', seq: '\x7f', accent: false },
          ].map((k) => (
            <button
              key={k.label}
              type="button"
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => terminalActionsRef.current?.sendKey(k.seq)}
              className={`min-h-[38px] shrink-0 rounded-lg border px-3 font-mono text-xs font-semibold active:scale-95 ${
                k.accent
                  ? 'border-sky-500/50 bg-sky-500/15 text-sky-200'
                  : 'border-slate-700 bg-slate-800 text-slate-200'
              }`}
            >
              {k.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
