import type { LinuxSimulator } from '../engines/linuxSim';
import type { WindowsSimulator } from '../engines/windowsSim';
import type { ChaosIncident, LabCheckResult } from '../types';

export interface WebChaosCheck {
  id: string;
  label: string;
  checkLinux?: (sim: LinuxSimulator) => LabCheckResult;
  checkWindows?: (sim: WindowsSimulator) => LabCheckResult;
}

export interface WebChaosScenario {
  incident: ChaosIncident;
  checks: WebChaosCheck[];
  setupLinux?: (sim: LinuxSimulator) => void;
  setupWindows?: (sim: WindowsSimulator) => void;
}

interface LinuxFaultDef {
  id: string;
  label: string;
  symptomHint: string;
  apply: (sim: LinuxSimulator) => void;
  verify: (sim: LinuxSimulator) => boolean;
}

interface WindowsFaultDef {
  id: string;
  label: string;
  symptomHint: string;
  apply: (sim: WindowsSimulator) => void;
  verify: (sim: WindowsSimulator) => boolean;
}

const LINUX_FAULTS: LinuxFaultDef[] = [
  {
    id: 'chaos-symlink',
    label: '/lab/app/current apunta a /lab/app/v2',
    symptomHint: 'la ruta /lab/app/current no apunta a la versión válida (/lab/app/v2)',
    apply: (sim) => {
      sim.execute('ln -sfn /lab/app/broken_v0 /lab/app/current');
    },
    verify: (sim) => sim.resolveSymlinks('/lab/app/current') === '/lab/app/v2',
  },
  {
    id: 'chaos-script-perms',
    label: '/lab/app/run.sh limpio de CRLF y ejecutable (750) por appgrp',
    symptomHint: 'el script /lab/app/run.sh falla al ejecutarse como appuser (revisa formato y permisos)',
    apply: (sim) => {
      sim.writeFile('/lab/app/run.sh', '#!/bin/bash\r\ncat /lab/app/current/config.txt > /lab/app/data/status.ok\r\n', false, 0o640);
      sim.execute('chown root:appgrp /lab/app/run.sh');
    },
    verify: (sim) => {
      const n = sim.nodes.get('/lab/app/run.sh');
      return Boolean(n && !n.content.includes('\r') && (n.mode & 0o777) === 0o750);
    },
  },
  {
    id: 'chaos-data-owner',
    label: '/lab/app/data pertenece a appuser:appgrp con modo 2770',
    symptomHint: 'appuser recibe Permission denied al escribir en /lab/app/data',
    apply: (sim) => {
      sim.execute('chown root:root /lab/app/data && chmod 700 /lab/app/data');
    },
    verify: (sim) => {
      const n = sim.nodes.get('/lab/app/data');
      return Boolean(n && n.uid === 'appuser' && n.gid === 'appgrp' && n.mode === 0o2770);
    },
  },
  {
    id: 'chaos-suid',
    label: 'Bit SUID retirado de /lab/app/bin/debug_helper',
    symptomHint: 'auditoría alerta de un binario con bit SUID no autorizado en /lab/app/bin/debug_helper',
    apply: (sim) => {
      sim.ensureDir('/lab/app/bin');
      sim.writeFile('/lab/app/bin/debug_helper', '#!/bin/sh\necho debug\n', false, 0o4755);
    },
    verify: (sim) => {
      const n = sim.nodes.get('/lab/app/bin/debug_helper');
      return Boolean(n && (n.mode & 0o4000) === 0);
    },
  },
  {
    id: 'chaos-lock',
    label: 'Archivo residual /lab/app/service.lock eliminado',
    symptomHint: 'existe un archivo de bloqueo residual (/lab/app/service.lock) impidiendo el reinicio',
    apply: (sim) => {
      sim.writeFile('/lab/app/service.lock', 'locked\n');
    },
    verify: (sim) => !sim.nodes.has('/lab/app/service.lock'),
  },
  {
    id: 'chaos-dns-resolv',
    label: '/etc/resolv.conf contiene un servidor nameserver válido',
    symptomHint: 'el sistema ha perdido la resolución DNS en /etc/resolv.conf',
    apply: (sim) => {
      sim.writeFile('/etc/resolv.conf', '# vacio tras incidencia\n');
    },
    verify: (sim) => {
      const txt = sim.readFile('/etc/resolv.conf') ?? '';
      return /^\s*nameserver\s+\d{1,3}(\.\d{1,3}){3}/m.test(txt);
    },
  },
  {
    id: 'chaos-disk-logs',
    label: 'Volcados residuales /var/log/app_dump.tmp y /var/log/orphan.core eliminados',
    symptomHint: 'hay volcados pesados (/var/log/app_dump.tmp y /var/log/orphan.core) saturando el disco',
    apply: (sim) => {
      sim.writeFile('/var/log/app_dump.tmp', 'DUMP_LARGE_BUFFER\n');
      sim.writeFile('/var/log/orphan.core', 'CORE_DUMP\n');
    },
    verify: (sim) => !sim.nodes.has('/var/log/app_dump.tmp') && !sim.nodes.has('/var/log/orphan.core'),
  },
  {
    id: 'chaos-nginx-down',
    label: 'Servicio nginx iniciado y activo',
    symptomHint: 'el servidor web nginx está caído (inactive)',
    apply: (sim) => {
      sim.services.set('nginx', { active: false, enabled: true });
    },
    verify: (sim) => sim.services.get('nginx')?.active === true,
  },
  {
    id: 'chaos-ssh-root',
    label: '/etc/ssh/sshd_config establece PermitRootLogin no',
    symptomHint: 'la auditoría SSH detecta PermitRootLogin yes en /etc/ssh/sshd_config',
    apply: (sim) => {
      sim.writeFile('/etc/ssh/sshd_config', 'Port 22\nPermitRootLogin yes\nPasswordAuthentication no\n');
    },
    verify: (sim) => {
      const txt = sim.readFile('/etc/ssh/sshd_config') ?? '';
      return /^\s*PermitRootLogin\s+no\b/m.test(txt) && !/^\s*PermitRootLogin\s+yes\b/m.test(txt);
    },
  },
];

const WINDOWS_FAULTS: WindowsFaultDef[] = [
  {
    id: 'chaos-win-spooler',
    label: 'Servicio Spooler en estado Running',
    symptomHint: 'el servicio Spooler se ha detenido inesperadamente',
    apply: (sim) => {
      const svc = sim.services.find((s) => s.Name === 'Spooler');
      if (svc) svc.Status = 'Stopped';
    },
    verify: (sim) => sim.services.find((s) => s.Name === 'Spooler')?.Status === 'Running',
  },
  {
    id: 'chaos-win-winrm',
    label: 'WinRM habilitado (no Disabled) y en estado Running',
    symptomHint: 'WinRM no responde y aparece deshabilitado',
    apply: (sim) => {
      const svc = sim.services.find((s) => s.Name === 'WinRM');
      if (svc) {
        svc.Status = 'Stopped';
        svc.StartType = 'Disabled';
      }
    },
    verify: (sim) => {
      const svc = sim.services.find((s) => s.Name === 'WinRM');
      return Boolean(svc && svc.StartType !== 'Disabled' && svc.Status === 'Running');
    },
  },
  {
    id: 'chaos-win-acl',
    label: 'BUILTIN\\Users reducido a ReadAndExecute en C:\\Empresa\\Finanzas',
    symptomHint: 'C:\\Empresa\\Finanzas tiene permisos FullControl expuestos para BUILTIN\\Users',
    apply: (sim) => {
      const node = sim.nodes.get(sim.norm('C:\\Empresa\\Finanzas'));
      if (node) {
        node.acl = [
          { identity: 'BUILTIN\\Administrators', rights: 'FullControl', type: 'Allow' },
          { identity: 'BUILTIN\\Users', rights: 'FullControl', type: 'Allow' },
        ];
      }
    },
    verify: (sim) => {
      const node = sim.nodes.get(sim.norm('C:\\Empresa\\Finanzas'));
      const ace = node?.acl.find((a) => a.identity.toLowerCase() === 'builtin\\users');
      return Boolean(ace && ace.rights === 'ReadAndExecute');
    },
  },
  {
    id: 'chaos-win-telnet',
    label: 'Regla Permitir-Telnet deshabilitada',
    symptomHint: 'el firewall tiene la regla insegura Permitir-Telnet activa',
    apply: (sim) => {
      const r = sim.firewallRules.find((x) => x.DisplayName === 'Permitir-Telnet');
      if (r) r.Enabled = 'True';
    },
    verify: (sim) => sim.firewallRules.find((x) => x.DisplayName === 'Permitir-Telnet')?.Enabled === 'False',
  },
  {
    id: 'chaos-win-ad-temp',
    label: 'Cuenta AD temp.externo deshabilitada',
    symptomHint: 'la cuenta AD de consultor temporal (temp.externo) sigue habilitada tras acabar su contrato',
    apply: (sim) => {
      const u = sim.adUsers.find((x) => x.SamAccountName === 'temp.externo');
      if (u) u.Enabled = true;
    },
    verify: (sim) => sim.adUsers.find((x) => x.SamAccountName === 'temp.externo')?.Enabled === false,
  },
  {
    id: 'chaos-win-defender',
    label: 'Protección en tiempo real de Windows Defender activada',
    symptomHint: 'Windows Defender tiene RealTimeProtectionEnabled desactivada',
    apply: (sim) => {
      sim.defender.RealTimeProtectionEnabled = false;
    },
    verify: (sim) => sim.defender.RealTimeProtectionEnabled === true,
  },
  {
    id: 'chaos-win-bitlocker',
    label: 'Cifrado BitLocker activo (On) en volumen C:',
    symptomHint: 'el volumen C: ha perdido la protección BitLocker (Off)',
    apply: (sim) => {
      const vol = sim.bitlocker.find((b) => b.MountPoint.toUpperCase() === 'C:');
      if (vol) {
        vol.ProtectionStatus = 'Off';
        vol.EncryptionPercentage = 0;
      }
    },
    verify: (sim) => sim.bitlocker.find((b) => b.MountPoint.toUpperCase() === 'C:')?.ProtectionStatus === 'On',
  },
  {
    id: 'chaos-win-rogue-share',
    label: 'Recurso compartido no autorizado TempPublico eliminado',
    symptomHint: 'se ha detectado el recurso SMB temporal no autorizado TempPublico',
    apply: (sim) => {
      sim.shares.push({
        Name: 'TempPublico',
        Path: 'C:\\Empresa',
        FullAccess: ['Everyone'],
        ReadAccess: ['Everyone'],
      });
    },
    verify: (sim) => !sim.shares.some((s) => s.Name.toLowerCase() === 'temppublico'),
  },
  {
    id: 'chaos-win-rdp-reg',
    label: 'Registro fDenyTSConnections establecido en 0 (RDP habilitado)',
    symptomHint: 'el Registro bloquea conexiones RDP (fDenyTSConnections=1)',
    apply: (sim) => {
      sim.registry.set('hklm:\\system\\currentcontrolset\\control\\terminal server', { fDenyTSConnections: 1 });
    },
    verify: (sim) => sim.registry.get('hklm:\\system\\currentcontrolset\\control\\terminal server')?.fDenyTSConnections === 0,
  },
];

function pickRandom<T>(arr: T[], count: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

export function generateChaosIncident(os: 'linux' | 'windows'): WebChaosScenario {
  const id = `chaos-${os}-${Math.random().toString(36).slice(2, 8)}`;

  if (os === 'linux') {
    const picked = pickRandom(LINUX_FAULTS, 3);
    return {
      incident: {
        id,
        os: 'linux',
        title: 'Incidente Aleatorio Linux (Diagnóstico sin pistas)',
        symptom:
          'Se han detectado múltiples fallos en /lab/app tras un despliegue fallido. Inspecciona enlaces, permisos, propietarios, scripts y seguridad: ' +
          picked.map((f) => f.symptomHint).join('; ') +
          '.',
        checks: picked.map((f) => ({ id: f.id, label: f.label })),
      },
      setupLinux: (sim) => {
        sim.reset('debian');
        sim.execute([
          'mkdir -p /lab/app/v2 /lab/app/data /lab/app/bin',
          'groupadd appgrp',
          'useradd -m -g appgrp appuser',
        ].join('\n'));
        sim.writeFile('/lab/app/v2/config.txt', 'OK_V2\n');
        sim.execute('ln -sfn /lab/app/v2 /lab/app/current');
        sim.execute('chown appuser:appgrp /lab/app/data && chmod 2770 /lab/app/data');
        sim.writeFile('/lab/app/run.sh', '#!/bin/bash\ncat /lab/app/current/config.txt > /lab/app/data/status.ok\n', false, 0o750);
        sim.execute('chown root:appgrp /lab/app/run.sh');
        sim.writeFile('/etc/resolv.conf', 'nameserver 1.1.1.1\n');
        sim.writeFile('/etc/ssh/sshd_config', 'Port 22\nPermitRootLogin no\nPasswordAuthentication no\n');
        for (const f of picked) f.apply(sim);
      },
      checks: picked.map((f) => ({
        id: f.id,
        label: f.label,
        checkLinux: (sim) => {
          const passed = f.verify(sim);
          return { id: f.id, label: f.label, passed, detail: passed ? 'Correcto' : 'Condición no cumplida' };
        },
      })),
    };
  }

  const picked = pickRandom(WINDOWS_FAULTS, 3);
  return {
    incident: {
      id,
      os: 'windows',
      title: 'Incidente Aleatorio Windows PowerShell',
      symptom:
        'Auditoría e infraestructura reportan anomalías en el servidor Windows. Diagnostica usando Get-Service, Get-Acl, Get-NetFirewallRule y Get-ADUser: ' +
        picked.map((f) => f.symptomHint).join('; ') +
        '.',
      checks: picked.map((f) => ({ id: f.id, label: f.label })),
    },
    setupWindows: (sim) => {
      sim.reset('default');
      const telnet = sim.firewallRules.find((x) => x.DisplayName === 'Permitir-Telnet');
      if (telnet) telnet.Enabled = 'False';
      const ext = sim.adUsers.find((x) => x.SamAccountName === 'temp.externo');
      if (ext) ext.Enabled = false;
      sim.defender.RealTimeProtectionEnabled = true;
      const cVol = sim.bitlocker.find((b) => b.MountPoint.toUpperCase() === 'C:');
      if (cVol) {
        cVol.ProtectionStatus = 'On';
        cVol.EncryptionPercentage = 100;
      }
      sim.registry.set('hklm:\\system\\currentcontrolset\\control\\terminal server', { fDenyTSConnections: 0 });
      for (const f of picked) f.apply(sim);
    },
    checks: picked.map((f) => ({
      id: f.id,
      label: f.label,
      checkWindows: (sim) => {
        const passed = f.verify(sim);
        return { id: f.id, label: f.label, passed, detail: passed ? 'Correcto' : 'Condición no cumplida' };
      },
    })),
  };
}
