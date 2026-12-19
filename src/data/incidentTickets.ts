import type { LinuxSimulator } from '../engines/linuxSim';
import type { WindowsSimulator } from '../engines/windowsSim';
import type { IncidentTicket, LabCheckResult } from '../types';

export interface WebIncidentCheck {
  id: string;
  label: string;
  checkLinux?: (sim: LinuxSimulator) => LabCheckResult;
  checkWindows?: (sim: WindowsSimulator) => LabCheckResult;
}

export interface WebIncidentScenario {
  ticket: IncidentTicket;
  setupLinux?: (sim: LinuxSimulator) => void;
  setupWindows?: (sim: WindowsSimulator) => void;
  checks: WebIncidentCheck[];
}

function ok(id: string, label: string, passed: boolean): LabCheckResult {
  return { id, label, passed, detail: passed ? 'Resuelto' : 'Pendiente' };
}

export const INCIDENT_TICKETS: WebIncidentScenario[] = [
  {
    ticket: {
      id: 'inc-nginx-502',
      code: 'INC-101',
      severity: 'P1',
      domain: 'SRE / Linux Web',
      os: 'linux',
      title: '502 Bad Gateway en portal de pagos en producción',
      slaSeconds: 600,
      description:
        'Monitorización reporta HTTP 502 en pagos.corp.local. El balanceador nginx no levanta tras el último despliegue y el backend escucha realmente en el puerto 8080 (revisa /etc/nginx/sites-enabled/pagos.conf y /var/run/).',
      hints: [
        'Elimina el lock residual /var/run/pagos.lock y arranca nginx con systemctl start nginx.',
        'Reemplaza el puerto erróneo 9999 por 8080 en /etc/nginx/sites-enabled/pagos.conf (por ejemplo con sed -i "s/9999/8080/g" ...).',
      ],
      checks: [
        { id: 'nginx-up', label: 'nginx activo y /var/run/pagos.lock eliminado' },
        { id: 'upstream-8080', label: 'pagos.conf apunta al upstream 8080 (sin 9999)' },
      ],
    },
    setupLinux: (sim) => {
      sim.services.set('nginx', { active: false, enabled: true });
      sim.writeFile('/var/run/pagos.lock', 'pid=4102\n');
      sim.ensureDir('/etc/nginx/sites-enabled');
      sim.writeFile(
        '/etc/nginx/sites-enabled/pagos.conf',
        'server {\n  listen 80;\n  server_name pagos.corp.local;\n  location / {\n    proxy_pass http://127.0.0.1:9999;\n  }\n}\n'
      );
    },
    checks: [
      {
        id: 'nginx-up',
        label: 'nginx activo y /var/run/pagos.lock eliminado',
        checkLinux: (sim) =>
          ok(
            'nginx-up',
            'nginx activo y /var/run/pagos.lock eliminado',
            sim.services.get('nginx')?.active === true && !sim.nodes.has('/var/run/pagos.lock')
          ),
      },
      {
        id: 'upstream-8080',
        label: 'pagos.conf apunta al upstream 8080 (sin 9999)',
        checkLinux: (sim) => {
          const cfg = sim.readFile('/etc/nginx/sites-enabled/pagos.conf') ?? '';
          return ok('upstream-8080', 'pagos.conf apunta al upstream 8080 (sin 9999)', cfg.includes('8080') && !cfg.includes('9999'));
        },
      },
    ],
  },
  {
    ticket: {
      id: 'inc-k8s-crashloop',
      code: 'INC-102',
      severity: 'P1',
      domain: 'Kubernetes CKA',
      os: 'linux',
      title: 'Pods de api-checkout en CrashLoopBackOff tras canary fallido',
      slaSeconds: 600,
      description:
        'El servicio de carrito no tiene endpoints disponibles. La nueva imagen desplegada en api-checkout entra en bucle de reinicio. Restaura la imagen estable checkout:v2 y asegura al menos 2 réplicas listas.',
      hints: [
        'Inspecciona con kubectl get pods y kubectl logs api-checkout-9c4a.',
        'Ejecuta kubectl set image deployment/api-checkout app=checkout:v2 y kubectl scale deployment api-checkout --replicas=2.',
      ],
      checks: [
        { id: 'dep-v2', label: 'Deployment api-checkout restaurado a checkout:v2' },
        { id: 'dep-rep2', label: '2 réplicas Running activas para api-checkout' },
      ],
    },
    setupLinux: (sim) => {
      sim.k8sState.deployments = [
        { name: 'api-checkout', namespace: 'default', image: 'checkout:broken', replicas: 1, ready: 0 },
      ];
      sim.k8sState.pods = [
        {
          name: 'api-checkout-9c4a',
          namespace: 'default',
          image: 'checkout:broken',
          status: 'CrashLoopBackOff',
          logs: 'FATAL: checkout:broken failed healthcheck',
          deployment: 'api-checkout',
        },
      ];
    },
    checks: [
      {
        id: 'dep-v2',
        label: 'Deployment api-checkout restaurado a checkout:v2',
        checkLinux: (sim) =>
          ok(
            'dep-v2',
            'Deployment api-checkout restaurado a checkout:v2',
            sim.k8sState.deployments.some((d) => d.name === 'api-checkout' && d.image === 'checkout:v2')
          ),
      },
      {
        id: 'dep-rep2',
        label: '2 réplicas Running activas para api-checkout',
        checkLinux: (sim) =>
          ok(
            'dep-rep2',
            '2 réplicas Running activas para api-checkout',
            sim.k8sState.deployments.some((d) => d.name === 'api-checkout' && d.replicas >= 2 && d.ready >= 2) &&
              sim.k8sState.pods.filter((p) => p.deployment === 'api-checkout' && p.status === 'Running').length >= 2
          ),
      },
    ],
  },
  {
    ticket: {
      id: 'inc-ccna-ospf-ssh',
      code: 'INC-103',
      severity: 'P2',
      domain: 'Redes CCNA',
      os: 'linux',
      title: 'Sucursal aislada: pérdida de adyacencia OSPF, trunk VLANs y acceso SSH',
      slaSeconds: 600,
      description:
        'Tras sustituir un switch-router de distribución, los usuarios de VLAN 10 y 20 no alcanzan la red 10.20.0.0/24 ni es posible gestionarlo por SSH. Reconfigura IOS mediante iosctl.',
      hints: [
        'Activa el trunk en Gi0/1 con iosctl "switchport trunk Gi0/1 allowed 10,20" y SSH con iosctl "enable-ssh".',
        'Anuncia la subred en OSPF: iosctl "router ospf 1 network 10.20.0.0 0.0.0.255 area 0".',
      ],
      checks: [
        { id: 'ccna-ospf-inc', label: 'Red 10.20.0.0 anunciada en OSPF Area 0' },
        { id: 'ccna-trunk-ssh', label: 'Trunk Gi0/1 (10,20) y SSHv2 habilitados en IOS' },
      ],
    },
    setupLinux: (sim) => {
      sim.ciscoState.sshEnabled = false;
      sim.ciscoState.trunks = [];
      sim.ciscoState.ospf = undefined;
    },
    checks: [
      {
        id: 'ccna-ospf-inc',
        label: 'Red 10.20.0.0 anunciada en OSPF Area 0',
        checkLinux: (sim) =>
          ok(
            'ccna-ospf-inc',
            'Red 10.20.0.0 anunciada en OSPF Area 0',
            Boolean(sim.ciscoState.ospf?.networks.some((n) => n.includes('10.20.0.0')))
          ),
      },
      {
        id: 'ccna-trunk-ssh',
        label: 'Trunk Gi0/1 (10,20) y SSHv2 habilitados en IOS',
        checkLinux: (sim) =>
          ok(
            'ccna-trunk-ssh',
            'Trunk Gi0/1 (10,20) y SSHv2 habilitados en IOS',
            sim.ciscoState.sshEnabled &&
              (sim.ciscoState.trunks ?? []).some((t) => t.iface === 'Gi0/1' && t.allowedVlans.includes('10') && t.allowedVlans.includes('20'))
          ),
      },
    ],
  },
  {
    ticket: {
      id: 'inc-win-compliance',
      code: 'INC-104',
      severity: 'P1',
      domain: 'Windows MD-102',
      os: 'windows',
      title: 'Endpoint bloqueado en Intune (Acceso Condicional denegado)',
      slaSeconds: 600,
      description:
        'Un equipo directivo perdió acceso a Microsoft 365 tras marcarse como NonCompliant en Intune. Audita el endpoint con Test-DeviceCompliance y corrige todas las desviaciones de seguridad.',
      hints: [
        'Ejecuta Test-DeviceCompliance para detectar los controles en Fail (Defender, BitLocker C:, Firewall Telnet).',
        'Aplica Set-MpPreference -DisableRealtimeMonitoring $false, Enable-BitLocker -MountPoint C: y Disable-NetFirewallRule -DisplayName Permitir-Telnet.',
      ],
      checks: [
        { id: 'win-def-bl', label: 'Defender RTP activo y BitLocker C: al 100%' },
        { id: 'win-tel-off', label: 'Regla insegura Permitir-Telnet deshabilitada' },
      ],
    },
    setupWindows: (sim) => {
      sim.defender.RealTimeProtectionEnabled = false;
      sim.bitlocker[0] = { MountPoint: 'C:', ProtectionStatus: 'Off', EncryptionPercentage: 0 };
      const tel = sim.firewallRules.find((r) => r.DisplayName === 'Permitir-Telnet');
      if (tel) tel.Enabled = 'True';
    },
    checks: [
      {
        id: 'win-def-bl',
        label: 'Defender RTP activo y BitLocker C: al 100%',
        checkWindows: (sim) => {
          const cVol = sim.bitlocker.find((b) => b.MountPoint === 'C:');
          return ok(
            'win-def-bl',
            'Defender RTP activo y BitLocker C: al 100%',
            sim.defender.RealTimeProtectionEnabled && cVol?.ProtectionStatus === 'On' && cVol.EncryptionPercentage === 100
          );
        },
      },
      {
        id: 'win-tel-off',
        label: 'Regla insegura Permitir-Telnet deshabilitada',
        checkWindows: (sim) =>
          ok(
            'win-tel-off',
            'Regla insegura Permitir-Telnet deshabilitada',
            sim.firewallRules.find((r) => r.DisplayName === 'Permitir-Telnet')?.Enabled === 'False'
          ),
      },
    ],
  },
  {
    ticket: {
      id: 'inc-multinode-web01',
      code: 'INC-105',
      severity: 'P1',
      domain: 'Multi-Nodo SSH',
      os: 'linux',
      title: 'Frontend web01 fuera de balanceo tras mantenimiento nocturno',
      slaSeconds: 600,
      description:
        'El nodo remoto web01 sigue sin servir tráfico y su archivo de healthcheck /etc/app/status marca DOWN. Conéctate por SSH desde el bastión, levanta el servicio web, actualiza /etc/app/status a healthy y vuelve al bastión.',
      hints: [
        'Entra con ssh web01, ejecuta systemctl start nginx y echo "healthy" > /etc/app/status.',
        'Sal del nodo remoto con exit para devolver la sesión al bastión.',
      ],
      checks: [
        { id: 'rem-nginx', label: 'nginx activo en el nodo remoto web01' },
        { id: 'rem-health', label: '/etc/app/status en web01 contiene healthy y sesión devuelta (exit)' },
      ],
    },
    setupLinux: (sim) => {
      sim.remoteNodes = {
        web01: {
          hostname: 'web01',
          ip: '10.10.1.10',
          role: 'Frontend',
          files: { '/etc/app/status': 'DOWN\n' },
          services: { nginx: false },
        },
      };
    },
    checks: [
      {
        id: 'rem-nginx',
        label: 'nginx activo en el nodo remoto web01',
        checkLinux: (sim) =>
          ok('rem-nginx', 'nginx activo en el nodo remoto web01', sim.remoteNodes.web01?.services.nginx === true),
      },
      {
        id: 'rem-health',
        label: '/etc/app/status en web01 contiene healthy y sesión devuelta (exit)',
        checkLinux: (sim) =>
          ok(
            'rem-health',
            '/etc/app/status en web01 contiene healthy y sesión devuelta (exit)',
            (sim.remoteNodes.web01?.files['/etc/app/status'] ?? '').includes('healthy') && sim.activeRemoteHost === null
          ),
      },
    ],
  },
  {
    ticket: {
      id: 'inc-sec-tls-bruteforce',
      code: 'INC-106',
      severity: 'P2',
      domain: 'Security+ / Blue Team',
      os: 'linux',
      title: 'Certificado TLS ausente y pico de fuerza bruta SSH activa',
      slaSeconds: 600,
      description:
        'El SOC alerta de múltiples fallos SSH en /var/log/auth.log y el portal TLS carece de certificado válido en /lab/certs/server.pem. Contén la IP atacante en UFW y emite un certificado para CN=portal.corp.local.',
      hints: [
        'Inspecciona /var/log/auth.log para localizar la IP con fallos repetidos (198.51.100.99) y bloquéala con ufw enable && ufw deny from 198.51.100.99.',
        'Emite el certificado con openssl req -x509 -nodes -days 365 -subj /CN=portal.corp.local -out /lab/certs/server.pem.',
      ],
      checks: [
        { id: 'sec-ufw-block', label: 'UFW habilitado bloqueando 198.51.100.99' },
        { id: 'sec-cert-ok', label: 'Certificado /lab/certs/server.pem válido con CN=portal.corp.local' },
      ],
    },
    setupLinux: (sim) => {
      sim.ensureDir('/lab/certs');
      sim.ensureDir('/var/log');
      sim.writeFile(
        '/var/log/auth.log',
        [
          'Dec 16 13:10:01 edge sshd[401]: Failed password for root from 198.51.100.99 port 51011 ssh2',
          'Dec 16 13:10:02 edge sshd[401]: Failed password for admin from 198.51.100.99 port 51012 ssh2',
          'Dec 16 13:10:04 edge sshd[401]: Failed password for ops from 198.51.100.99 port 51013 ssh2',
        ].join('\n') + '\n'
      );
    },
    checks: [
      {
        id: 'sec-ufw-block',
        label: 'UFW habilitado bloqueando 198.51.100.99',
        checkLinux: (sim) =>
          ok(
            'sec-ufw-block',
            'UFW habilitado bloqueando 198.51.100.99',
            sim.ufwState.enabled && sim.ufwState.rules.some((r) => r.includes('198.51.100.99') && r.includes('DENY'))
          ),
      },
      {
        id: 'sec-cert-ok',
        label: 'Certificado /lab/certs/server.pem válido con CN=portal.corp.local',
        checkLinux: (sim) => {
          const pem = sim.readFile('/lab/certs/server.pem') ?? '';
          return ok(
            'sec-cert-ok',
            'Certificado /lab/certs/server.pem válido con CN=portal.corp.local',
            pem.includes('BEGIN CERTIFICATE') && pem.includes('portal.corp.local')
          );
        },
      },
    ],
  },
  {
    ticket: {
      id: 'inc-win-iis-dns',
      code: 'INC-107',
      severity: 'P1',
      domain: 'Windows Server IIS/DNS',
      os: 'windows',
      title: 'Intranet IIS caída y registro DNS intranet desaparecido',
      slaSeconds: 600,
      description:
        'Usuarios corporativos no resuelven ni cargan intranet.corp.local. Se detecta que el Application Pool IntranetPool y el sitio IIS Intranet están detenidos, y falta el registro DNS A intranet -> 10.20.0.15 en corp.local.',
      hints: [
        'Inicia pool y sitio con Restart-WebAppPool -Name IntranetPool y Start-Website -Name Intranet.',
        'Registra el host con Add-DnsServerResourceRecordA -Name intranet -ZoneName corp.local -IPv4Address 10.20.0.15.',
      ],
      checks: [
        { id: 'inc-iis-ok', label: 'IntranetPool y sitio Intranet en estado Started' },
        { id: 'inc-dns-ok', label: 'Registro DNS intranet -> 10.20.0.15 en corp.local' },
      ],
    },
    setupWindows: (sim) => {
      sim.iisAppPools.push({ Name: 'IntranetPool', State: 'Stopped' });
      sim.iisSites.push({
        Name: 'Intranet',
        State: 'Stopped',
        Port: 80,
        PhysicalPath: 'C:\\inetpub\\intranet',
        AppPool: 'IntranetPool',
      });
    },
    checks: [
      {
        id: 'inc-iis-ok',
        label: 'IntranetPool y sitio Intranet en estado Started',
        checkWindows: (sim) =>
          ok(
            'inc-iis-ok',
            'IntranetPool y sitio Intranet en estado Started',
            sim.iisAppPools.some((p) => p.Name === 'IntranetPool' && p.State === 'Started') &&
              sim.iisSites.some((s) => s.Name === 'Intranet' && s.State === 'Started')
          ),
      },
      {
        id: 'inc-dns-ok',
        label: 'Registro DNS intranet -> 10.20.0.15 en corp.local',
        checkWindows: (sim) => {
          const z = sim.dnsZones.find((x) => x.ZoneName === 'corp.local');
          return ok(
            'inc-dns-ok',
            'Registro DNS intranet -> 10.20.0.15 en corp.local',
            Boolean(z?.Records.some((r) => r.HostName === 'intranet' && r.RecordData === '10.20.0.15'))
          );
        },
      },
    ],
  },
  {
    ticket: {
      id: 'inc-linux-fstab-disk',
      code: 'INC-108',
      severity: 'P1',
      domain: 'Linux Server Storage',
      os: 'linux',
      title: 'Fallo de montaje en /etc/fstab, volcado gigante y nginx detenido',
      slaSeconds: 600,
      description:
        'El servidor de datos no montó /mnt/data tras mantenimiento (ext99 en /etc/fstab), tiene /var/log/crash.dump ocupando espacio y el servicio nginx permanece caído.',
      hints: [
        'Elimina /var/log/crash.dump, corrige ext99 a ext4 en /etc/fstab y ejecuta mount -a.',
        'Levanta nginx con systemctl start nginx.',
      ],
      checks: [
        { id: 'inc-fstab-m', label: '/mnt/data montado como ext4 tras corregir /etc/fstab' },
        { id: 'inc-disk-web', label: '/var/log/crash.dump eliminado y nginx activo' },
      ],
    },
    setupLinux: (sim) => {
      sim.ensureDir('/mnt/data');
      sim.ensureDir('/var/log');
      sim.writeFile('/etc/fstab', '/dev/sda1 / ext4 defaults 1 1\n/dev/sdb1 /mnt/data ext99 defaults 0 2\n');
      sim.writeFile('/var/log/crash.dump', 'LARGE_DUMP_FILE\n');
      sim.services.set('nginx', { active: false, enabled: true });
    },
    checks: [
      {
        id: 'inc-fstab-m',
        label: '/mnt/data montado como ext4 tras corregir /etc/fstab',
        checkLinux: (sim) =>
          ok(
            'inc-fstab-m',
            '/mnt/data montado como ext4 tras corregir /etc/fstab',
            sim.mountedFs.some((m) => m.mountPoint === '/mnt/data' && m.fsType === 'ext4')
          ),
      },
      {
        id: 'inc-disk-web',
        label: '/var/log/crash.dump eliminado y nginx activo',
        checkLinux: (sim) =>
          ok(
            'inc-disk-web',
            '/var/log/crash.dump eliminado y nginx activo',
            !sim.nodes.has('/var/log/crash.dump') && sim.services.get('nginx')?.active === true
          ),
      },
    ],
  },
];
