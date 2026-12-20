import { storageKeyForUser } from './browserStore';

export interface GitHubSyncConfig {
  token: string;
  gistId: string;
  autoSync: boolean;
  lastSyncedAt?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  avatarColor: string;
  pinHash?: string;
  createdAt: string;
  githubSync?: GitHubSyncConfig;
}

interface ProfileRegistry {
  activeUserId: string;
  users: UserProfile[];
}

const PROFILES_KEY = 'sysadmin-sim-profiles-v1';

const AVATAR_COLORS = [
  'bg-sky-600',
  'bg-emerald-600',
  'bg-indigo-600',
  'bg-amber-600',
  'bg-rose-600',
  'bg-violet-600',
];

export function hashPin(pin: string): string {
  // Deterministic lightweight hash (works offline and in non-HTTPS contexts too)
  let h = 2166136261;
  for (let i = 0; i < pin.length; i++) {
    h ^= pin.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `pin:${(h >>> 0).toString(16)}`;
}

function slugifyId(name: string): string {
  const base = name
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || `user-${Date.now()}`;
}

function defaultRegistry(): ProfileRegistry {
  return {
    activeUserId: 'default',
    users: [
      {
        id: 'default',
        name: 'Principal',
        avatarColor: 'bg-sky-600',
        createdAt: new Date().toISOString(),
      },
    ],
  };
}

export function loadProfileRegistry(): ProfileRegistry {
  if (typeof window === 'undefined' || !window.localStorage) {
    return defaultRegistry();
  }
  try {
    const raw = window.localStorage.getItem(PROFILES_KEY);
    if (!raw) {
      const def = defaultRegistry();
      window.localStorage.setItem(PROFILES_KEY, JSON.stringify(def));
      return def;
    }
    const parsed = JSON.parse(raw) as Partial<ProfileRegistry>;
    const users = Array.isArray(parsed.users) && parsed.users.length > 0 ? parsed.users : defaultRegistry().users;
    const activeUserId = users.some((u) => u.id === parsed.activeUserId)
      ? (parsed.activeUserId as string)
      : users[0].id;
    return { activeUserId, users };
  } catch {
    return defaultRegistry();
  }
}

export function saveProfileRegistry(registry: ProfileRegistry): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(PROFILES_KEY, JSON.stringify(registry));
  } catch {
    // ignore quota errors
  }
}

export function getActiveUser(): UserProfile {
  const reg = loadProfileRegistry();
  return reg.users.find((u) => u.id === reg.activeUserId) ?? reg.users[0];
}

export function createUserProfile(name: string, pin?: string): { registry: ProfileRegistry; created: UserProfile } {
  const reg = loadProfileRegistry();
  const baseId = slugifyId(name);
  let id = baseId;
  let n = 2;
  while (reg.users.some((u) => u.id === id)) {
    id = `${baseId}-${n++}`;
  }
  const created: UserProfile = {
    id,
    name: name.trim() || 'Usuario',
    avatarColor: AVATAR_COLORS[reg.users.length % AVATAR_COLORS.length],
    ...(pin?.trim() ? { pinHash: hashPin(pin.trim()) } : {}),
    createdAt: new Date().toISOString(),
  };
  const next: ProfileRegistry = {
    activeUserId: created.id,
    users: [...reg.users, created],
  };
  saveProfileRegistry(next);
  return { registry: next, created };
}

export function switchActiveUser(userId: string, pinAttempt?: string): { ok: boolean; error?: string; user?: UserProfile } {
  const reg = loadProfileRegistry();
  const target = reg.users.find((u) => u.id === userId);
  if (!target) return { ok: false, error: 'Usuario no encontrado.' };
  if (target.pinHash) {
    if (!pinAttempt || hashPin(pinAttempt.trim()) !== target.pinHash) {
      return { ok: false, error: 'PIN incorrecto.' };
    }
  }
  saveProfileRegistry({ ...reg, activeUserId: target.id });
  return { ok: true, user: target };
}

export function deleteUserProfile(userId: string): { ok: boolean; error?: string; registry: ProfileRegistry } {
  const reg = loadProfileRegistry();
  if (reg.users.length <= 1) {
    return { ok: false, error: 'Debe existir al menos un usuario.', registry: reg };
  }
  const remaining = reg.users.filter((u) => u.id !== userId);
  const nextActive = reg.activeUserId === userId ? remaining[0].id : reg.activeUserId;
  const next: ProfileRegistry = { activeUserId: nextActive, users: remaining };
  saveProfileRegistry(next);
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.removeItem(storageKeyForUser(userId));
    } catch {
      // ignore
    }
  }
  return { ok: true, registry: next };
}

export function updateUserGitHubSync(userId: string, config: GitHubSyncConfig): UserProfile | undefined {
  const reg = loadProfileRegistry();
  const users = reg.users.map((u) => (u.id === userId ? { ...u, githubSync: config } : u));
  saveProfileRegistry({ ...reg, users });
  return users.find((u) => u.id === userId);
}
