import { mergeWebStores, type PersistedWebStore } from './browserStore';
import type { GitHubSyncConfig, UserProfile } from './userProfiles';
import { updateUserGitHubSync } from './userProfiles';
import { webLabManager } from './webLabManager';

export interface GitHubSyncResult {
  ok: boolean;
  gistId?: string;
  syncedAt?: string;
  message: string;
}

function normalizeGistId(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.includes('/')) {
    const parts = trimmed.split('/').filter(Boolean);
    return parts[parts.length - 1]?.split('#')[0]?.split('?')[0] ?? trimmed;
  }
  return trimmed;
}

function gistFilenameForUser(user: UserProfile): string {
  return `sysadmin-sim-${user.id}.json`;
}

export async function syncUserWithGitHub(
  user: UserProfile,
  configOverride?: GitHubSyncConfig
): Promise<GitHubSyncResult> {
  const cfg = configOverride ?? user.githubSync;
  if (!cfg || !cfg.token.trim()) {
    return { ok: false, message: 'Introduce un Personal Access Token de GitHub con permiso gist.' };
  }
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return { ok: false, message: 'Sin conexión a internet. Tu progreso sigue guardado localmente.' };
  }

  const token = cfg.token.trim();
  const filename = gistFilenameForUser(user);
  const headers: Record<string, string> = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json',
  };

  try {
    let localData = webLabManager.store.getData();
    let gistId = normalizeGistId(cfg.gistId);

    if (gistId) {
      const getRes = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
        method: 'GET',
        headers,
        cache: 'no-store',
      });
      if (!getRes.ok) {
        if (getRes.status === 401 || getRes.status === 403) {
          return { ok: false, message: 'Token de GitHub inválido o sin permiso de gist.' };
        }
        if (getRes.status === 404) {
          return { ok: false, message: 'No se encontró el Gist ID indicado (verifica si es correcto).' };
        }
        return { ok: false, message: `Error de GitHub al leer el Gist (${getRes.status}).` };
      }
      const gistJson = (await getRes.json()) as {
        files?: Record<string, { content?: string; truncated?: boolean; raw_url?: string }>;
      };
      const filesMap = gistJson.files ?? {};
      const fallbackKey = Object.keys(filesMap).find((k) => k.startsWith('sysadmin-sim-') && k.endsWith('.json'));
      const remoteFile = filesMap[filename] ?? (fallbackKey ? filesMap[fallbackKey] : undefined);
      if (remoteFile) {
        try {
          let rawContent = remoteFile.content ?? '';
          if (remoteFile.truncated && remoteFile.raw_url) {
            const rawRes = await fetch(remoteFile.raw_url, { cache: 'no-store' });
            if (rawRes.ok) rawContent = await rawRes.text();
          }
          if (rawContent) {
            const remoteParsed = JSON.parse(rawContent) as Partial<PersistedWebStore>;
            localData = mergeWebStores(localData, remoteParsed, webLabManager.activeLabId);
            webLabManager.store.importData(localData);
          }
        } catch {
          // Si el archivo remoto estaba corrupto, prevalece el local
        }
      }

      const patchRes = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({
          description: 'Simulador SysAdmin - Progreso sincronizado por usuario',
          files: {
            [filename]: {
              content: JSON.stringify(localData, null, 2),
            },
          },
        }),
      });
      if (!patchRes.ok) {
        return { ok: false, message: `Error al actualizar el Gist (${patchRes.status}).` };
      }
    } else {
      const createRes = await fetch('https://api.github.com/gists', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          description: 'Simulador SysAdmin - Progreso sincronizado por usuario',
          public: false,
          files: {
            [filename]: {
              content: JSON.stringify(localData, null, 2),
            },
          },
        }),
      });
      if (!createRes.ok) {
        if (createRes.status === 401 || createRes.status === 403) {
          return { ok: false, message: 'Token de GitHub inválido o sin permiso gist.' };
        }
        return { ok: false, message: `No se pudo crear el Gist privado (${createRes.status}).` };
      }
      const created = (await createRes.json()) as { id: string };
      gistId = created.id;
    }

    const syncedAt = new Date().toISOString();
    updateUserGitHubSync(user.id, {
      token,
      gistId,
      autoSync: cfg.autoSync,
      lastSyncedAt: syncedAt,
    });

    return {
      ok: true,
      gistId,
      syncedAt,
      message: 'Progreso fusionado y sincronizado con GitHub.',
    };
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    return { ok: false, message: `No se pudo conectar con GitHub (${detail}). Revisa tu conexión.` };
  }
}
