import { useCallback, useEffect, useRef, useState } from 'react';
import { storageKeyForUser } from '../services/browserStore';
import { syncUserWithGitHub } from '../services/githubSync';
import { getActiveUser } from '../services/userProfiles';
import { webLabManager } from '../services/webLabManager';
import type { LabSummary, SessionState, UsageStats, UserPreferences } from '../types';

const CHANNEL_NAME = 'sysadmin-sim-web-sync';

type SyncBroadcast =
  | { type: 'popout-status'; panel: 'terminal' | 'editor'; open: boolean }
  | { type: 'script-draft'; content: string; scriptPath: string }
  | { type: 'state-changed' }
  | { type: 'terminal-echo'; text: string };

export function useSimSync(trackStudyTime = false) {
  const [labs] = useState<LabSummary[]>(() => webLabManager.listLabs());
  const [session, setSession] = useState<SessionState>(() => webLabManager.getSessionState());
  const [preferences, setPreferences] = useState<UserPreferences>(
    () => webLabManager.store.getData().preferences
  );
  const [stats, setStats] = useState<UsageStats>(() => webLabManager.store.getData().stats);
  const [startingLab, setStartingLab] = useState(false);
  const [grading, setGrading] = useState(false);
  const [topologyRevision, setTopologyRevision] = useState(0);
  const [terminalPopped, setTerminalPopped] = useState(false);
  const [editorPopped, setEditorPopped] = useState(false);

  const channelRef = useRef<BroadcastChannel | null>(null);
  const terminalListenersRef = useRef(new Set<(text: string) => void>());

  const syncFromStore = useCallback(() => {
    webLabManager.hydrateFromStore();
    const data = webLabManager.store.getData();
    setSession(webLabManager.getSessionState());
    setPreferences(data.preferences);
    setStats({ ...data.stats });
  }, []);

  const switchUserStorage = useCallback(
    (storageKey: string) => {
      webLabManager.switchStorageKey(storageKey);
      const data = webLabManager.store.getData();
      setSession(webLabManager.getSessionState());
      setPreferences(data.preferences);
      setStats({ ...data.stats });
      setTopologyRevision((r) => r + 1);
      channelRef.current?.postMessage({ type: 'state-changed' });
    },
    []
  );

  useEffect(() => {
    const active = getActiveUser();
    const expectedKey = storageKeyForUser(active.id);
    if (webLabManager.store.getStorageKey() !== expectedKey) {
      switchUserStorage(expectedKey);
    }
    if (active.githubSync?.autoSync && active.githubSync?.token && typeof navigator !== 'undefined' && navigator.onLine) {
      void syncUserWithGitHub(active).then((res) => {
        if (res.ok) syncFromStore();
      });
    }
  }, [switchUserStorage, syncFromStore]);

  const postSync = useCallback((msg: SyncBroadcast) => {
    channelRef.current?.postMessage(msg);
  }, []);

  useEffect(() => {
    const bc = new BroadcastChannel(CHANNEL_NAME);
    channelRef.current = bc;
    bc.onmessage = (ev: MessageEvent<SyncBroadcast>) => {
      const msg = ev.data;
      if (msg.type === 'popout-status') {
        if (msg.panel === 'terminal') setTerminalPopped(msg.open);
        if (msg.panel === 'editor') setEditorPopped(msg.open);
      } else if (msg.type === 'script-draft') {
        setSession((prev) => ({
          ...prev,
          scriptContent: msg.content,
          scriptPath: msg.scriptPath,
        }));
      } else if (msg.type === 'state-changed') {
        syncFromStore();
      } else if (msg.type === 'terminal-echo') {
        for (const cb of terminalListenersRef.current) cb(msg.text);
      }
    };

    const onStorage = () => syncFromStore();
    window.addEventListener('storage', onStorage);

    return () => {
      bc.close();
      window.removeEventListener('storage', onStorage);
    };
  }, [syncFromStore]);

  useEffect(() => {
    if (!trackStudyTime) return;
    const id = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      const updated = webLabManager.store.addStudySeconds(30);
      setStats({ ...updated });
      postSync({ type: 'state-changed' });
    }, 30000);
    return () => window.clearInterval(id);
  }, [trackStudyTime, postSync]);

  const subscribeTerminalOutput = useCallback((cb: (text: string) => void) => {
    terminalListenersRef.current.add(cb);
    return () => {
      terminalListenersRef.current.delete(cb);
    };
  }, []);

  const emitTerminalEcho = useCallback(
    (text: string) => {
      for (const cb of terminalListenersRef.current) cb(text);
      postSync({ type: 'terminal-echo', text });
    },
    [postSync]
  );

  const announcePopout = useCallback(
    (panel: 'terminal' | 'editor', open: boolean) => {
      postSync({ type: 'popout-status', panel, open });
      if (panel === 'terminal') setTerminalPopped(open);
      if (panel === 'editor') setEditorPopped(open);
    },
    [postSync]
  );

  const updatePreferences = useCallback(
    async (patch: Partial<UserPreferences>) => {
      const updated = webLabManager.store.updatePreferences(patch);
      setPreferences({ ...updated });
      postSync({ type: 'state-changed' });
      return updated;
    },
    [postSync]
  );

  const refreshStats = useCallback(() => {
    setStats({ ...webLabManager.store.getData().stats });
    postSync({ type: 'state-changed' });
  }, [postSync]);

  const resetStats = useCallback(async () => {
    const updated = webLabManager.store.resetStats();
    setStats({ ...updated });
    postSync({ type: 'state-changed' });
  }, [postSync]);

  const importStats = useCallback(
    async (raw: unknown) => {
      const imported = webLabManager.store.importData(raw as Record<string, unknown>);
      setStats({ ...imported.stats });
      setPreferences({ ...imported.preferences });
      syncFromStore();
      postSync({ type: 'state-changed' });
    },
    [postSync, syncFromStore]
  );

  const startLab = useCallback(
    async (labId: string, reset = false) => {
      setStartingLab(true);
      try {
        const next = webLabManager.startLab(labId, reset, true);
        setSession(next);
        setStats({ ...webLabManager.store.getData().stats });
        setTopologyRevision((r) => r + 1);
        postSync({ type: 'state-changed' });
        emitTerminalEcho(
          `\x1b[2J\x1b[H\x1b[36m[Entorno Web listo: ${labId}]\x1b[0m\r\n${webLabManager.getPrompt()}`
        );
        return next;
      } finally {
        setStartingLab(false);
      }
    },
    [emitTerminalEcho, postSync]
  );

  const startChaos = useCallback(
    async (os: 'linux' | 'windows') => {
      setStartingLab(true);
      try {
        const next = webLabManager.startChaos(os);
        setSession(next);
        setTopologyRevision((r) => r + 1);
        postSync({ type: 'state-changed' });
        emitTerminalEcho(
          `\x1b[2J\x1b[H\x1b[33m[Avería Aleatoria ${os.toUpperCase()} iniciada]\x1b[0m\r\n${webLabManager.getPrompt()}`
        );
        return next;
      } finally {
        setStartingLab(false);
      }
    },
    [emitTerminalEcho, postSync]
  );

  const startIncident = useCallback(
    async (ticketId: string) => {
      setStartingLab(true);
      try {
        const next = webLabManager.startIncidentTicket(ticketId);
        setSession(next);
        setTopologyRevision((r) => r + 1);
        postSync({ type: 'state-changed' });
        const code = next.activeIncident?.code ?? ticketId;
        emitTerminalEcho(
          `\x1b[2J\x1b[H\x1b[31m[Ticket Producción ${code} asignado]\x1b[0m\r\n${webLabManager.getPrompt()}`
        );
        return next;
      } finally {
        setStartingLab(false);
      }
    },
    [emitTerminalEcho, postSync]
  );

  const revealIncidentHint = useCallback(() => {
    webLabManager.revealIncidentHint();
    setSession(webLabManager.getSessionState());
    postSync({ type: 'state-changed' });
  }, [postSync]);

  const runCheatCommand = useCallback(
    async (cmd: string, env: 'linux' | 'windows') => {
      const res = await webLabManager.runSandboxCommand(cmd, env);
      setSession(webLabManager.getSessionState());
      setTopologyRevision((r) => r + 1);
      postSync({ type: 'state-changed' });
      const prompt = webLabManager.getPrompt();
      const outFmt = res.output ? `${res.output.replace(/\r?\n/g, '\r\n')}\r\n` : '';
      emitTerminalEcho(`\r\n${prompt}${cmd}\r\n${outFmt}${prompt}`);
      return res;
    },
    [emitTerminalEcho, postSync]
  );

  const updateScriptDraft = useCallback(
    (content: string, scriptPath: string) => {
      webLabManager.updateScriptDraft(content, scriptPath);
      setSession((prev) => ({ ...prev, scriptContent: content, scriptPath }));
      postSync({ type: 'script-draft', content, scriptPath });
    },
    [postSync]
  );

  const runScript = useCallback(
    async (content: string, scriptPath: string, argsRaw = '') => {
      const res = await webLabManager.runScript(content, scriptPath, argsRaw);
      setStats({ ...webLabManager.store.getData().stats });
      setTopologyRevision((r) => r + 1);
      postSync({ type: 'state-changed' });
      const out = [res.stdout, res.stderr].filter(Boolean).join('\n');
      if (out) {
        emitTerminalEcho(
          `\r\n\x1b[36m[Ejecutando ${scriptPath}${argsRaw ? ` ${argsRaw}` : ''}]\x1b[0m\r\n${out.replace(/\r?\n/g, '\r\n')}\r\n${webLabManager.getPrompt()}`
        );
      }
      return res;
    },
    [emitTerminalEcho, postSync]
  );

  const runPlaygroundScript = useCallback(
    async (language: 'bash' | 'python' | 'powershell', content: string, argsRaw = '') => {
      const res = await webLabManager.runPlaygroundScript(language, content, argsRaw);
      setStats({ ...webLabManager.store.getData().stats });
      postSync({ type: 'state-changed' });
      return res;
    },
    [postSync]
  );

  const runTerminalCommand = useCallback(
    async (line: string) => {
      const res = await webLabManager.runCommandLine(line);
      setTopologyRevision((r) => r + 1);
      postSync({ type: 'state-changed' });
      return res;
    },
    [postSync]
  );

  const gradeLab = useCallback(async () => {
    setGrading(true);
    try {
      const res = await webLabManager.gradeActive();
      setSession(webLabManager.getSessionState());
      setStats({ ...webLabManager.store.getData().stats });
      postSync({ type: 'state-changed' });
      return res;
    } finally {
      setGrading(false);
    }
  }, [postSync]);

  const activeLab = labs.find((l) => l.id === session.activeLabId) ?? labs[0] ?? null;

  return {
    sessionId: 'web',
    labs,
    activeLab,
    session,
    preferences,
    stats,
    startingLab,
    grading,
    topologyRevision,
    terminalPopped,
    editorPopped,
    subscribeTerminalOutput,
    announcePopout,
    updatePreferences,
    refreshStats,
    syncFromStore,
    switchUserStorage,
    resetStats,
    importStats,
    startChaos,
    startIncident,
    revealIncidentHint,
    runCheatCommand,
    startLab,
    updateScriptDraft,
    runScript,
    runPlaygroundScript,
    runTerminalCommand,
    gradeLab,
  };
}
