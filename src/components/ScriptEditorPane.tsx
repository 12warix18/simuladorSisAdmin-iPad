import { StreamLanguage } from '@codemirror/language';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import { keymap } from '@codemirror/view';
import CodeMirror from '@uiw/react-codemirror';
import { Code2, ExternalLink, FileCode2, FolderOpen, Play, RotateCcw, Save, Sparkles, TerminalSquare } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { webLabManager } from '../services/webLabManager';
import type { ScriptLanguage } from '../types';

const bashLanguage = StreamLanguage.define({
  token(stream) {
    if (stream.eatSpace()) return null;
    if (stream.match(/#.*/)) return 'comment';
    if (stream.match(/"([^"\\]|\\.)*"/) || stream.match(/'[^']*'/)) return 'string';
    if (stream.match(/\$\{?\w+\}?|\$\([^)]+\)|\$[0-9@#?*]/)) return 'variableName';
    if (stream.match(/\b(if|then|else|elif|fi|for|in|do|done|case|esac|while|function|local|export|return|exit|set|trap)\b/)) {
      return 'keyword';
    }
    if (stream.match(/\b(echo|printf|cat|grep|awk|sed|jq|find|tar|chmod|chown|mkdir|rm|mv|cp|tr|sort|uniq|wc)\b/)) {
      return 'builtin';
    }
    if (stream.match(/\b\d+\b/)) return 'number';
    stream.next();
    return null;
  },
});

const powershellLanguage = StreamLanguage.define({
  token(stream) {
    if (stream.eatSpace()) return null;
    if (stream.match(/#.*/)) return 'comment';
    if (stream.match(/"([^"`]|`.)*"/) || stream.match(/'[^']*'/)) return 'string';
    if (stream.match(/\$[a-zA-Z_][\w:]*/)) return 'variableName';
    if (stream.match(/\b(function|param|try|catch|finally|if|else|elseif|foreach|for|while|return|throw|switch)\b/i)) {
      return 'keyword';
    }
    if (stream.match(/\b(Get|Set|New|Remove|Start|Stop|Restart|Add|Disable|Enable|Test|Where|Select|Sort|Measure|ConvertTo|Import|Write|Register)-[A-Za-z]+\b/)) {
      return 'builtin';
    }
    if (stream.match(/\[(CmdletBinding|PSCustomObject|string|int|bool)\]/i)) return 'typeName';
    if (stream.match(/\b\d+\b/)) return 'number';
    stream.next();
    return null;
  },
});

const PLAYGROUND_SNIPPETS: Record<ScriptLanguage, string> = {
  python: `import json, platform\n\ninfo = {\n    "runtime": platform.python_version(),\n    "status": "ok",\n    "items": [x * 2 for x in range(1, 5)]\n}\nprint(json.dumps(info, indent=2))\n`,
  bash: `#!/usr/bin/env bash\nset -euo pipefail\n\necho "Usuario: $(whoami) | Dir: $(pwd)"\nfor srv in sshd nginx cron; do\n  echo "Comprobando servicio: $srv"\ndone\n`,
  powershell: `# Playground PowerShell 7\n$servicios = Get-Service | Where-Object { $_.Status -eq "Running" }\nWrite-Output "Servicios activos:"\n$servicios | Select-Object -Property Name,Status\n`,
};

interface ScriptEditorPaneProps {
  scriptContent: string;
  scriptPath: string;
  language: ScriptLanguage;
  starterScript?: string;
  isStandalone?: boolean;
  onChange: (content: string, path: string) => void;
  onRun: (
    content: string,
    path: string,
    argsRaw?: string
  ) => Promise<{ stdout: string; stderr: string; exitCode: number }>;
  onRunPlayground?: (
    language: ScriptLanguage,
    content: string,
    argsRaw?: string
  ) => Promise<{ stdout: string; stderr: string; exitCode: number }>;
  onPopOut?: () => void;
}

export function ScriptEditorPane({
  scriptContent,
  scriptPath,
  language,
  starterScript,
  isStandalone = false,
  onChange,
  onRun,
  onRunPlayground,
  onPopOut,
}: ScriptEditorPaneProps) {
  const [editorMode, setEditorMode] = useState<'lab' | 'playground' | 'file'>('lab');
  const [pgLang, setPgLang] = useState<ScriptLanguage>(language);
  const [pgCode, setPgCode] = useState<string>(() => PLAYGROUND_SNIPPETS[language]);
  const [cliArgs, setCliArgs] = useState('');
  const [selectedFile, setSelectedFile] = useState('');
  const [fileContent, setFileContent] = useState('');
  const [fileSavedMsg, setFileSavedMsg] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [runResult, setRunResult] = useState<{
    stdout: string;
    stderr: string;
    exitCode: number;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const labFiles = useMemo(() => webLabManager.listEditableFiles(), [scriptPath, scriptContent, editorMode]);

  useEffect(() => {
    setRunResult(null);
    setErrorMsg(null);
  }, [scriptPath]);

  const handleRun = async () => {
    setRunning(true);
    setErrorMsg(null);
    try {
      if (editorMode === 'playground') {
        const res = onRunPlayground
          ? await onRunPlayground(pgLang, pgCode, cliArgs)
          : await webLabManager.runPlaygroundScript(pgLang, pgCode, cliArgs);
        setRunResult(res);
      } else {
        const res = await onRun(scriptContent, scriptPath, cliArgs);
        setRunResult(res);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : String(err));
    } finally {
      setRunning(false);
    }
  };

  const handleRunRef = useRef(handleRun);
  handleRunRef.current = handleRun;

  const activeLang: ScriptLanguage =
    editorMode === 'playground'
      ? pgLang
      : editorMode === 'file'
        ? selectedFile.endsWith('.py')
          ? 'python'
          : selectedFile.endsWith('.ps1')
            ? 'powershell'
            : 'bash'
        : language;

  const extensions = useMemo(() => {
    const langExt =
      activeLang === 'python'
        ? python()
        : activeLang === 'powershell'
          ? powershellLanguage
          : bashLanguage;
    const runKeymap = keymap.of([
      {
        key: 'Mod-Enter',
        run: () => {
          void handleRunRef.current();
          return true;
        },
      },
    ]);
    return [langExt, runKeymap];
  }, [activeLang]);

  const handleOpenFile = (path: string) => {
    setSelectedFile(path);
    setFileContent(webLabManager.readEditableFile(path));
    setFileSavedMsg(null);
  };

  const handleSaveFile = () => {
    if (!selectedFile) return;
    webLabManager.writeEditableFile(selectedFile, fileContent);
    setFileSavedMsg('Guardado');
    window.setTimeout(() => setFileSavedMsg(null), 2000);
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/95 px-3 py-2">
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-200">
          <Code2 className="h-4 w-4 text-violet-400" />
          <div className="flex rounded-md border border-slate-800 bg-slate-950 p-0.5 text-[11px]">
            <button
              onClick={() => setEditorMode('lab')}
              className={`rounded px-2 py-0.5 ${editorMode === 'lab' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Script Lab
            </button>
            <button
              onClick={() => setEditorMode('playground')}
              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 ${
                editorMode === 'playground' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="h-3 w-3" />
              Playground
            </button>
            <button
              onClick={() => {
                setEditorMode('file');
                const first = selectedFile || labFiles[0] || '';
                if (first) handleOpenFile(first);
              }}
              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 ${
                editorMode === 'file' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <FolderOpen className="h-3 w-3" />
              Archivos
            </button>
          </div>
          <span className="rounded bg-violet-500/20 px-1.5 py-0.5 text-[10px] uppercase text-violet-300">
            {activeLang}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {editorMode !== 'file' && (
            <button
              onClick={() => void handleRun()}
              disabled={running}
              title="Ejecutar script (Ctrl+Enter)"
              className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
            >
              <Play className="h-3.5 w-3.5" />
              {running ? 'Ejecutando...' : 'Ejecutar (Ctrl+↵)'}
            </button>
          )}
          {!isStandalone && onPopOut && (
            <button
              onClick={onPopOut}
              className="inline-flex items-center gap-1 rounded-md border border-violet-500/40 bg-violet-500/10 px-2 py-1 text-xs text-violet-300 hover:bg-violet-500/20"
              title="Abrir editor en otra ventana para tu segunda pantalla"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Pantalla 2
            </button>
          )}
        </div>
      </div>

      {/* Sub-barra contextual */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 bg-slate-950/70 px-3 py-1.5 text-xs">
        {editorMode === 'lab' && (
          <>
            <FileCode2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <input
              type="text"
              value={scriptPath}
              onChange={(e) => onChange(scriptContent, e.target.value)}
              className="min-w-0 flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-200 focus:border-violet-400 focus:outline-none"
              title="Ruta donde se guardará y ejecutará el script"
            />
            <input
              type="text"
              value={cliArgs}
              onChange={(e) => setCliArgs(e.target.value)}
              placeholder="Args CLI (ej: -d /etc -n prod)"
              className="w-44 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-sky-200 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
              title="Argumentos posicionales ($1, sys.argv, $args)"
            />
            {starterScript !== undefined && (
              <button
                onClick={() => onChange(starterScript, scriptPath)}
                className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 text-[11px] text-slate-300 hover:bg-slate-800"
                title="Restaurar plantilla inicial del laboratorio"
              >
                <RotateCcw className="h-3 w-3" />
                Plantilla
              </button>
            )}
          </>
        )}

        {editorMode === 'playground' && (
          <>
            <span className="text-[11px] text-slate-400">Lenguaje:</span>
            {(['python', 'bash', 'powershell'] as const).map((langOpt) => (
              <button
                key={langOpt}
                onClick={() => {
                  setPgLang(langOpt);
                  setPgCode(PLAYGROUND_SNIPPETS[langOpt]);
                }}
                className={`rounded px-2 py-0.5 text-[11px] font-medium uppercase ${
                  pgLang === langOpt ? 'bg-sky-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                {langOpt}
              </button>
            ))}
            <input
              type="text"
              value={cliArgs}
              onChange={(e) => setCliArgs(e.target.value)}
              placeholder="Args CLI opcionales..."
              className="ml-auto w-44 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-sky-200 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
            />
          </>
        )}

        {editorMode === 'file' && (
          <>
            <select
              value={selectedFile}
              onChange={(e) => handleOpenFile(e.target.value)}
              className="min-w-0 flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-200 focus:border-amber-500 focus:outline-none"
            >
              {labFiles.length === 0 ? (
                <option value="">Sin archivos disponibles</option>
              ) : (
                labFiles.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))
              )}
            </select>
            <button
              onClick={handleSaveFile}
              disabled={!selectedFile}
              className="inline-flex items-center gap-1 rounded bg-amber-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-amber-500 disabled:opacity-40"
            >
              <Save className="h-3 w-3" />
              {fileSavedMsg ?? 'Guardar archivo'}
            </button>
          </>
        )}
      </div>

      <div className="min-h-0 flex-1 overflow-auto">
        <CodeMirror
          value={editorMode === 'playground' ? pgCode : editorMode === 'file' ? fileContent : scriptContent}
          height="100%"
          theme={oneDark}
          extensions={extensions}
          onChange={(val) => {
            if (editorMode === 'playground') setPgCode(val);
            else if (editorMode === 'file') setFileContent(val);
            else onChange(val, scriptPath);
          }}
          className="h-full text-sm"
        />
      </div>

      {editorMode !== 'file' && (runResult || errorMsg) && (
        <div className="max-h-40 overflow-auto border-t border-slate-800 bg-slate-950 p-3 font-mono text-xs">
          <div className="mb-1 flex items-center justify-between text-slate-400">
            <span className="inline-flex items-center gap-1">
              <TerminalSquare className="h-3.5 w-3.5" />
              Salida del script
            </span>
            {runResult && (
              <span className={runResult.exitCode === 0 ? 'text-emerald-400' : 'text-rose-400'}>
                exit code: {runResult.exitCode}
              </span>
            )}
          </div>
          {errorMsg && <pre className="whitespace-pre-wrap text-rose-400">{errorMsg}</pre>}
          {runResult?.stdout && <pre className="whitespace-pre-wrap text-slate-200">{runResult.stdout}</pre>}
          {runResult?.stderr && <pre className="whitespace-pre-wrap text-amber-300">{runResult.stderr}</pre>}
          {runResult && !runResult.stdout && !runResult.stderr && (
            <span className="text-slate-500">(Sin salida en stdout/stderr)</span>
          )}
        </div>
      )}
    </div>
  );
}
