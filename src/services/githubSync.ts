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
    let gistId = cfg.gistId.trim();

    if (gistId) {
      const getRes = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
        method: 'GET',
        headers,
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
        files?: Record<string, { content?: string }>;
      };
      const remoteFile = gistJson.files?.[filename];
      if (remoteFile?.content) {
        try {
          const remoteParsed = JSON.parse(remoteFile.content) as Partial<PersistedWebStore>;
          localData = mergeWebStores(localData, remoteParsed, webLabManager.activeLabId);
          webLabManager.store.importData(localData);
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
  } catch {
    return { ok: false, message: 'No se pudo conectar con GitHub. Revisa tu conexión.' };
  }
}
