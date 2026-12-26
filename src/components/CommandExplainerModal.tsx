import { BookMarked, Play, Search, TerminalSquare, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CERT_CHEAT_SHEETS } from '../data/cheatSheetsData';
import { CHEAT_SHEET, explainCommand, type ExplainedStage } from '../data/commandExplainer';

interface CommandExplainerModalProps {
  initialCommand?: string;
  onClose: () => void;
  onTryCommand?: (cmd: string, env: 'linux' | 'windows') => void;
}

const DEFAULT_SAMPLE = 'find /lab/bin_audit -type f -perm -4000 | xargs chmod u-s';

export function CommandExplainerModal({
  initialCommand,
  onClose,
  onTryCommand,
}: CommandExplainerModalProps) {
  const startCmd = initialCommand?.trim() || DEFAULT_SAMPLE;
  const [command, setCommand] = useState(startCmd);
  const [stages, setStages] = useState<ExplainedStage[]>(() =>
    explainCommand(startCmd).stages
  );
  const [tab, setTab] = useState<'explain' | 'cheatsheet'>('explain');
  const [selectedCert, setSelectedCert] = useState<string>(CERT_CHEAT_SHEETS[0].cert);

  useEffect(() => {
    if (initialCommand?.trim()) {
      const clean = initialCommand.trim();
      setCommand(clean);
      setStages(explainCommand(clean).stages);
      setTab('explain');
    }
  }, [initialCommand]);

  const runExplain = (cmdToExplain: string) => {
    setStages(explainCommand(cmdToExplain).stages);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
          <div className="flex items-center gap-2 text-base font-semibold text-white">
            <TerminalSquare className="h-5 w-5 text-sky-400" />
            Explicador de Comandos &amp; Chuleta Rápida
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex gap-2 border-b border-slate-800 bg-slate-950/60 px-5 py-2 text-xs">
          <button
            onClick={() => setTab('explain')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium ${
              tab === 'explain' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Search className="h-3.5 w-3.5" />
            Analizar Comando
          </button>
          <button
            onClick={() => setTab('cheatsheet')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-medium ${
              tab === 'cheatsheet' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <BookMarked className="h-3.5 w-3.5" />
            Chuleta Rápida
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {tab === 'explain' ? (
            <div className="space-y-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void runExplain(command);
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  placeholder="Pega cualquier comando Linux o PowerShell (ej. tar -czvf backup.tar.gz /etc)"
                  className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-emerald-300 focus:border-sky-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500"
                >
                  Explicar
                </button>
              </form>

              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {[
                  'tar -xzvf backup.tar.gz -C /tmp',
                  'ss -tulnp | grep 8080',
                  'icacls C:\\Datos /grant BUILTIN\\Users:RX',
                  'New-NetFirewallRule -DisplayName WinRM -Direction Inbound -Protocol TCP -LocalPort 5985 -Action Allow',
                ].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => {
                      setCommand(sample);
                      void runExplain(sample);
                    }}
                    className="rounded border border-slate-800 bg-slate-950 px-2 py-1 font-mono text-slate-300 hover:border-sky-500/50"
                  >
                    {sample}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {stages.map((st, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-slate-800 bg-slate-950/80 p-3.5 text-xs"
                  >
                    <div className="mb-1 font-mono text-sky-300">
                      {stages.length > 1 ? `Etapa ${idx + 1}: ` : ''}
                      {st.command}
                    </div>
                    <p className="mb-3 text-slate-400">{st.summary}</p>
                    <div className="space-y-1.5">
                      {st.parts.map((p, pIdx) => (
                        <div
                          key={pIdx}
                          className="flex items-start gap-3 rounded bg-slate-900 px-2.5 py-1.5"
                        >
                          <code className="min-w-28 shrink-0 font-mono font-semibold text-emerald-300">
                            {p.token}
                          </code>
                          <span className="text-slate-200">{p.meaning}</span>
                        </div>
                      ))}
                    </div>

                    {(st.syntax || st.example) && (
                      <div className="mt-3 space-y-1.5 rounded-lg border border-slate-800 bg-slate-900/60 p-2.5 text-xs">
                        {st.syntax && (
                          <div>
                            <span className="font-semibold text-slate-400">Sintaxis: </span>
                            <code className="font-mono text-sky-300">{st.syntax}</code>
                          </div>
                        )}
                        {st.example && (
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="min-w-0">
                              <span className="font-semibold text-slate-400">Ejemplo: </span>
                              <code className="font-mono text-emerald-300">{st.example}</code>
                            </div>
                            {onTryCommand && (
                              <button
                                type="button"
                                onClick={() => {
                                  onTryCommand(st.example!, st.env ?? 'linux');
                                  onClose();
                                }}
                                className="inline-flex shrink-0 items-center gap-1 rounded bg-sky-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-sky-500"
                              >
                                <Play className="h-3 w-3" />
                                Probar ejemplo
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {st.availableOptions && st.availableOptions.length > 0 && (
                      <div className="mt-3">
                        <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                          Opciones y flags principales (toca una para añadirla y analizar)
                        </p>
                        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {st.availableOptions.map((opt) => (
                            <button
                              key={opt.flag}
                              type="button"
                              onClick={() => {
                                const updated = `${command.trim()} ${opt.flag}`.trim();
                                setCommand(updated);
                                runExplain(updated);
                              }}
                              className="flex items-start gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1.5 text-left text-xs hover:border-sky-500/50"
                            >
                              <code className="shrink-0 font-mono font-semibold text-amber-300">
                                {opt.flag}
                              </code>
                              <span className="text-slate-300">{opt.desc}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {CERT_CHEAT_SHEETS.map((g) => (
                  <button
                    key={g.cert}
                    onClick={() => setSelectedCert(g.cert)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                      selectedCert === g.cert
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-950 text-slate-400 hover:text-white'
                    }`}
                  >
                    {g.cert}
                  </button>
                ))}
              </div>

              {CERT_CHEAT_SHEETS.filter((g) => g.cert === selectedCert).map((group) => (
                <div
                  key={group.cert}
                  className="rounded-lg border border-slate-800 bg-slate-950/70 p-3.5"
                >
                  <h3 className={`mb-2 text-xs font-semibold uppercase tracking-wide ${group.badgeColor}`}>
                    Comandos clave · {group.cert}
                  </h3>
                  <div className="space-y-2">
                    {group.items.map((it) => (
                      <div
                        key={it.cmd}
                        className="flex items-center justify-between gap-2 rounded bg-slate-900 px-3 py-2 text-xs"
                      >
                        <div className="min-w-0">
                          <code className="block truncate font-mono text-emerald-300">{it.cmd}</code>
                          <span className="text-slate-400">{it.title} · {it.desc}</span>
                        </div>
                        {onTryCommand && (
                          <button
                            onClick={() => {
                              onTryCommand(it.cmd, it.env);
                              onClose();
                            }}
                            className="inline-flex shrink-0 items-center gap-1 rounded bg-sky-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-sky-500"
                          >
                            <Play className="h-3 w-3" />
                            Probar ahora
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {CHEAT_SHEET.map((cat) => (
                <div
                  key={cat.category}
                  className="rounded-lg border border-slate-800 bg-slate-950/70 p-3.5"
                >
                  <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-sky-400">
                    {cat.category}
                  </h3>
                  <div className="space-y-1.5">
                    {cat.items.map((it) => (
                      <div
                        key={it.cmd}
                        className="flex flex-col gap-0.5 rounded bg-slate-900 px-2.5 py-1.5 text-xs"
                      >
                        <code className="font-mono text-emerald-300">{it.cmd}</code>
                        <span className="text-slate-400">{it.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
