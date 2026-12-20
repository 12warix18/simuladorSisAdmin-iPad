import {
  Check,
  Cloud,
  Copy,
  KeyRound,
  Lock,
  Plus,
  RefreshCw,
  Trash2,
  User,
  Users,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { storageKeyForUser } from '../services/browserStore';
import { syncUserWithGitHub } from '../services/githubSync';
import {
  createUserProfile,
  deleteUserProfile,
  loadProfileRegistry,
  switchActiveUser,
  updateUserGitHubSync,
  type UserProfile,
} from '../services/userProfiles';

interface UserSyncModalProps {
  onClose: () => void;
  onUserChanged: (user: UserProfile, storageKey: string) => void;
  onSynced: () => void;
}

export function UserSyncModal({ onClose, onUserChanged, onSynced }: UserSyncModalProps) {
  const [tab, setTab] = useState<'users' | 'github'>('users');
  const [registry, setRegistry] = useState(() => loadProfileRegistry());
  const activeUser =
    registry.users.find((u) => u.id === registry.activeUserId) ?? registry.users[0];

  // New user form
  const [newName, setNewName] = useState('');
  const [newPin, setNewPin] = useState('');
  const [pinTargetId, setPinTargetId] = useState<string | null>(null);
  const [pinAttempt, setPinAttempt] = useState('');
  const [userMsg, setUserMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // GitHub sync form
  const [token, setToken] = useState(activeUser.githubSync?.token ?? '');
  const [gistId, setGistId] = useState(activeUser.githubSync?.gistId ?? '');
  const [autoSync, setAutoSync] = useState(activeUser.githubSync?.autoSync ?? true);
  const [showToken, setShowToken] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [copiedGist, setCopiedGist] = useState(false);
  const [syncMsg, setSyncMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const reloadRegistry = (nextActive?: UserProfile) => {
    const fresh = loadProfileRegistry();
    setRegistry(fresh);
    const current = nextActive ?? fresh.users.find((u) => u.id === fresh.activeUserId) ?? fresh.users[0];
    setToken(current.githubSync?.token ?? '');
    setGistId(current.githubSync?.gistId ?? '');
    setAutoSync(current.githubSync?.autoSync ?? true);
  };

  const handleSelectUser = (u: UserProfile) => {
    setUserMsg(null);
    if (u.id === activeUser.id) return;
    if (u.pinHash) {
      setPinTargetId(u.id);
      setPinAttempt('');
      return;
    }
    const res = switchActiveUser(u.id);
    if (res.ok && res.user) {
      reloadRegistry(res.user);
      onUserChanged(res.user, storageKeyForUser(res.user.id));
      setUserMsg({ type: 'ok', text: `Sesión cambiada a ${res.user.name}.` });
    }
  };

  const handleConfirmPin = () => {
    if (!pinTargetId) return;
    const res = switchActiveUser(pinTargetId, pinAttempt);
    if (!res.ok || !res.user) {
      setUserMsg({ type: 'err', text: res.error ?? 'PIN incorrecto.' });
      return;
    }
    setPinTargetId(null);
    setPinAttempt('');
    reloadRegistry(res.user);
    onUserChanged(res.user, storageKeyForUser(res.user.id));
    setUserMsg({ type: 'ok', text: `Sesión cambiada a ${res.user.name}.` });
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    setUserMsg(null);
    if (!newName.trim()) {
      setUserMsg({ type: 'err', text: 'Escribe un nombre para el usuario.' });
      return;
    }
    const { created } = createUserProfile(newName, newPin);
    setNewName('');
    setNewPin('');
    reloadRegistry(created);
    onUserChanged(created, storageKeyForUser(created.id));
    setUserMsg({ type: 'ok', text: `Perfil "${created.name}" creado y activado.` });
  };

  const handleDeleteUser = (u: UserProfile) => {
    const res = deleteUserProfile(u.id);
    if (!res.ok) {
      setUserMsg({ type: 'err', text: res.error ?? 'No se pudo eliminar.' });
      return;
    }
    const nextActive = res.registry.users.find((x) => x.id === res.registry.activeUserId) ?? res.registry.users[0];
    reloadRegistry(nextActive);
    onUserChanged(nextActive, storageKeyForUser(nextActive.id));
    setUserMsg({ type: 'ok', text: `Perfil "${u.name}" eliminado.` });
  };

  const handleSaveGitHubConfig = () => {
    const updated = updateUserGitHubSync(activeUser.id, {
      token: token.trim(),
      gistId: gistId.trim(),
      autoSync,
      lastSyncedAt: activeUser.githubSync?.lastSyncedAt,
    });
    if (updated) reloadRegistry(updated);
    setSyncMsg({ type: 'ok', text: 'Configuración guardada localmente.' });
  };

  const handleSyncNow = async () => {
    setSyncMsg(null);
    setSyncing(true);
    try {
      const result = await syncUserWithGitHub(activeUser, {
        token: token.trim(),
        gistId: gistId.trim(),
        autoSync,
        lastSyncedAt: activeUser.githubSync?.lastSyncedAt,
      });
      if (result.ok) {
        if (result.gistId) setGistId(result.gistId);
        reloadRegistry();
        onSynced();
        setSyncMsg({ type: 'ok', text: result.message });
      } else {
        setSyncMsg({ type: 'err', text: result.message });
      }
    } finally {
      setSyncing(false);
    }
  };

  const handleCopyGistId = () => {
    if (!gistId.trim()) return;
    navigator.clipboard?.writeText(gistId.trim());
    setCopiedGist(true);
    setTimeout(() => setCopiedGist(false), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 text-slate-100 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white ${activeUser.avatarColor}`}>
              {activeUser.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">Usuarios y Sincronización GitHub</h2>
              <p className="text-[11px] text-slate-400">
                Perfil activo: <span className="font-semibold text-sky-300">{activeUser.name}</span>
              </p>
            </div>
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

        <div className="flex border-b border-slate-800 bg-slate-950/60 px-5 pt-2 text-xs font-medium">
          <button
            type="button"
            onClick={() => setTab('users')}
            className={`inline-flex items-center gap-1.5 border-b-2 px-3 py-2 transition ${
              tab === 'users'
                ? 'border-sky-500 text-sky-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            Perfiles ({registry.users.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('github')}
            className={`inline-flex items-center gap-1.5 border-b-2 px-3 py-2 transition ${
              tab === 'github'
                ? 'border-emerald-500 text-emerald-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cloud className="h-3.5 w-3.5" />
            GitHub Sync (iPad ↔ PC)
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {tab === 'users' ? (
            <div className="space-y-4">
              {userMsg && (
                <div
                  className={`rounded-lg border px-3 py-2 text-xs ${
                    userMsg.type === 'ok'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  {userMsg.text}
                </div>
              )}

              {pinTargetId && (
                <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3">
                  <p className="mb-2 text-xs font-medium text-amber-200">
                    Este perfil está protegido con PIN:
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="password"
                      inputMode="numeric"
                      value={pinAttempt}
                      onChange={(e) => setPinAttempt(e.target.value)}
                      placeholder="Introduce el PIN..."
                      className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white focus:border-sky-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleConfirmPin}
                      className="rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-500"
                    >
                      Entrar
                    </button>
                    <button
                      type="button"
                      onClick={() => setPinTargetId(null)}
                      className="rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-800"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                {registry.users.map((u) => {
                  const isActive = u.id === activeUser.id;
                  return (
                    <div
                      key={u.id}
                      className={`flex items-center justify-between gap-2 rounded-xl border p-3 ${
                        isActive
                          ? 'border-sky-500/60 bg-sky-500/10'
                          : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectUser(u)}
                        className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      >
                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${u.avatarColor}`}>
                          {u.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="truncate text-sm font-semibold text-white">{u.name}</span>
                            {u.pinHash && (
                              <span title="Con PIN">
                                <Lock className="h-3 w-3 text-amber-400" />
                              </span>
                            )}
                            {u.githubSync?.gistId && (
                              <span title="GitHub Sync configurado">
                                <Cloud className="h-3 w-3 text-emerald-400" />
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400">
                            ID: <span className="font-mono">{u.id}</span>
                            {isActive && ' · Activo'}
                          </p>
                        </div>
                      </button>
                      {registry.users.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleDeleteUser(u)}
                          className="rounded-lg p-2 text-slate-400 hover:bg-rose-500/10 hover:text-rose-400"
                          title="Eliminar perfil"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              <form onSubmit={handleCreateUser} className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                  <Plus className="h-3.5 w-3.5 text-sky-400" />
                  Crear nuevo usuario
                </h3>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Nombre (ej. Hector, Clase...)"
                    className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
                  />
                  <input
                    type="password"
                    inputMode="numeric"
                    value={newPin}
                    onChange={(e) => setNewPin(e.target.value)}
                    placeholder="PIN opcional (ej. 1234)"
                    className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-500"
                >
                  <User className="h-3.5 w-3.5" />
                  Crear y cambiar a este usuario
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-xs text-slate-300">
                <p className="font-semibold text-white">Cómo sincronizar iPad y PC gratis con GitHub:</p>
                <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-[11px] text-slate-400">
                  <li>
                    En GitHub ve a <strong>Settings → Developer settings → Personal access tokens → Tokens (classic)</strong> y crea un token marcando solo el permiso <code className="text-sky-300">gist</code>.
                  </li>
                  <li>
                    Pega el token abajo y pulsa <strong>Sincronizar ahora</strong> (la 1.ª vez deja el <em>Gist ID</em> vacío para crearlo automáticamente en privado).
                  </li>
                  <li>
                    Copia ese mismo <strong>Token</strong>, <strong>Gist ID</strong> y mismo <strong>ID de perfil</strong> en tu otro dispositivo (PC o iPad) para fusionar el progreso en ambos sentidos.
                  </li>
                </ol>
              </div>

              {syncMsg && (
                <div
                  className={`rounded-lg border px-3 py-2 text-xs ${
                    syncMsg.type === 'ok'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  {syncMsg.text}
                </div>
              )}

              <div className="space-y-3">
                <div>
                  <label className="mb-1 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                    <KeyRound className="h-3.5 w-3.5 text-amber-400" />
                    GitHub Personal Access Token (permiso <code className="text-sky-300">gist</code>)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type={showToken ? 'text' : 'password'}
                      value={token}
                      onChange={(e) => setToken(e.target.value)}
                      placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                      className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-white placeholder:text-slate-600 focus:border-emerald-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowToken((v) => !v)}
                      className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-slate-300 hover:bg-slate-700"
                    >
                      {showToken ? 'Ocultar' : 'Ver'}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Gist ID <span className="text-slate-500">(opcional en el 1.º dispositivo)</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={gistId}
                      onChange={(e) => setGistId(e.target.value)}
                      placeholder="Déjalo vacío para crear uno privado automáticamente"
                      className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-white placeholder:text-slate-600 focus:border-emerald-500 focus:outline-none"
                    />
                    {gistId.trim() && (
                      <button
                        type="button"
                        onClick={handleCopyGistId}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-slate-200 hover:bg-slate-700"
                      >
                        {copiedGist ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                        {copiedGist ? 'Copiado' : 'Copiar'}
                      </button>
                    )}
                  </div>
                </div>

                <label className="flex items-center gap-2 text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={autoSync}
                    onChange={(e) => setAutoSync(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-700 bg-slate-950 accent-emerald-500"
                  />
                  Sincronizar automáticamente al abrir la app (cuando haya conexión)
                </label>

                {activeUser.githubSync?.lastSyncedAt && (
                  <p className="text-[11px] text-slate-400">
                    Última sincronización:{' '}
                    <span className="text-slate-200">
                      {new Date(activeUser.githubSync.lastSyncedAt).toLocaleString()}
                    </span>
                  </p>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    disabled={syncing}
                    onClick={() => void handleSyncNow()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-60"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`} />
                    {syncing ? 'Sincronizando...' : 'Sincronizar y Fusionar ahora'}
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveGitHubConfig}
                    className="rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700"
                  >
                    Guardar sin sincronizar
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
