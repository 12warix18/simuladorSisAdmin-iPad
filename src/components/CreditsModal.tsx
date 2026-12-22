import { Code2, ExternalLink, Heart, Terminal, X } from 'lucide-react';

interface CreditsModalProps {
  onClose: () => void;
}

export function CreditsModal({ onClose }: CreditsModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 text-slate-100 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-sky-400" />
            <h2 className="text-sm font-bold text-white">Créditos</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            aria-label="Cerrar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5 text-xs">
          <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
              Desarrollador
            </p>
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <span className="text-base font-bold text-white">Héctor Sierra</span>
              <a
                href="https://github.com/12warix18"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-sky-500/40 bg-slate-900/80 px-2.5 py-1 text-[11px] font-medium text-sky-300 hover:bg-slate-800"
              >
                GitHub
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 text-slate-300">
            <div className="flex items-center gap-1.5 font-semibold text-white">
              <Code2 className="h-3.5 w-3.5 text-emerald-400" />
              Simulador SysAdmin
            </div>
            <p className="leading-relaxed text-slate-400">
              Entorno interactivo 100 % cliente para practicar administración Linux, Windows PowerShell, redes, ciberseguridad, contenedores, cloud y programación sin servidor ni conexión.
            </p>
            <p className="text-[11px] text-slate-500">
              Stack: React · TypeScript · Tailwind CSS · xterm.js · CodeMirror · Vite · PWA Offline
            </p>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1">
              Hecho con <Heart className="h-3 w-3 text-rose-400" /> para estudiar SysAdmin
            </span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-slate-800 px-3 py-1.5 font-medium text-slate-200 hover:bg-slate-700"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
