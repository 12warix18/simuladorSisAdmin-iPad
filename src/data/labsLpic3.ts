import type { LabCheckResult } from '../types';
import type { WebLabDefinition } from './labsLinux';

function ok(id: string, label: string, passed: boolean, detail?: string): LabCheckResult {
  return { id, label, passed, detail: passed ? 'Correcto' : (detail ?? 'Condición no cumplida') };
}

export const LPIC3_LABS: WebLabDefinition[] = [
  {
    id: 'lpic3-300-samba-ldap-kerberos',
    title: 'LPIC-3 300: Samba, OpenLDAP y Kerberos',
    track: 'lpic-3',
    lpicObjective: 'LPIC-3 300',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    theory: {
      summary:
        'El examen LPIC-3 300 cubre entornos mixtos Windows/Linux mediante Samba (`smb.conf`, `testparm`), directorios OpenLDAP (`ldapsearch`) y autenticación SSO con Kerberos (`kinit`, `klist`).',
      keyCommands: [
        { cmd: 'testparm', desc: 'Valida sintaxis y secciones activas de /etc/samba/smb.conf' },
        { cmd: 'ldapsearch -b dc=corp,dc=local "(objectClass=posixAccount)"', desc: 'Consulta usuarios POSIX en el directorio OpenLDAP' },
        { cmd: 'kinit <usuario>@REALM && klist', desc: 'Obtiene y verifica tickets TGT Kerberos' },
      ],
    },
    mission:
      'Configura y verifica servicios de directorio e interoperabilidad (LPIC-3 300): (1) corrige `/etc/samba/smb.conf` eliminando la línea errónea `INVALID_PARAM = yes` y valida con `testparm > /lab/samba_ok.txt`; (2) consulta cuentas POSIX en OpenLDAP con `ldapsearch -b dc=corp,dc=local "(objectClass=posixAccount)" > /lab/ldap_users.txt`; (3) solicita un ticket Kerberos para `admin@CORP.LOCAL` con `kinit admin@CORP.LOCAL` y guarda `klist > /lab/krb_ticket.txt`.',
    objectives: [
      { id: 'samba-valid', label: 'smb.conf válido y /lab/samba_ok.txt confirma Loaded services file OK' },
      { id: 'ldap-users', label: '/lab/ldap_users.txt contiene las entradas LDAP posixAccount' },
      { id: 'krb-ok', label: 'Ticket admin@CORP.LOCAL activo y registrado en /lab/krb_ticket.txt' },
    ],
    hints: [
      'Elimina la línea inválida con `sed -i "/INVALID_PARAM/d" /etc/samba/smb.conf` y ejecuta `testparm > /lab/samba_ok.txt`.',
      'Ejecuta `ldapsearch -b dc=corp,dc=local "(objectClass=posixAccount)" > /lab/ldap_users.txt`.',
      'Ejecuta `kinit admin@CORP.LOCAL` y luego `klist > /lab/krb_ticket.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
      sim.writeFile(
        '/etc/samba/smb.conf',
        '[global]\nworkgroup = CORP\nserver role = standalone server\nINVALID_PARAM = yes\n\n[corp_share]\npath = /srv/corp\nread only = no\n'
      );
    },
    linuxChecks: [
      {
        id: 'samba-valid',
        label: 'smb.conf válido y /lab/samba_ok.txt confirma Loaded services file OK',
        checkLinux: (sim) => {
          const out = sim.readFile('/lab/samba_ok.txt') ?? '';
          const check = sim.execute('testparm');
          return ok(
            'samba-valid',
            'smb.conf válido y /lab/samba_ok.txt confirma Loaded services file OK',
            check.exitCode === 0 && out.includes('Loaded services file OK')
          );
        },
      },
      {
        id: 'ldap-users',
        label: '/lab/ldap_users.txt contiene las entradas LDAP posixAccount',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/ldap_users.txt') ?? '';
          return ok(
            'ldap-users',
            '/lab/ldap_users.txt contiene las entradas LDAP posixAccount',
            txt.includes('uid=ana') && txt.includes('posixAccount')
          );
        },
      },
      {
        id: 'krb-ok',
        label: 'Ticket admin@CORP.LOCAL activo y registrado en /lab/krb_ticket.txt',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/krb_ticket.txt') ?? '';
          const hasTicket = sim.krbTickets.some((t) => t.principal === 'admin@CORP.LOCAL');
          return ok(
            'krb-ok',
            'Ticket admin@CORP.LOCAL activo y registrado en /lab/krb_ticket.txt',
            hasTicket && txt.includes('admin@CORP.LOCAL')
          );
        },
      },
    ],
  },

  {
    id: 'lpic3-303-selinux-auditd-luks',
    title: 'LPIC-3 303: SELinux, Auditd y Cifrado LUKS',
    track: 'lpic-3',
    lpicObjective: 'LPIC-3 303',
    environment: 'rocky',
    difficulty: 'Intermedio',
    estimatedMinutes: 15,
    theory: {
      summary:
        'LPIC-3 303 profundiza en controles obligatorios MAC con SELinux (`getenforce`, `setenforce`, `restorecon`), auditoría de syscalls con `auditctl`/`ausearch` y cifrado de bloques con `cryptsetup` (LUKS).',
      keyCommands: [
        { cmd: 'setenforce 1', desc: 'Cambia SELinux al modo Enforcing en tiempo de ejecución' },
        { cmd: 'restorecon -v <ruta>', desc: 'Restaura el contexto SELinux correcto del archivo' },
        { cmd: 'auditctl -w <ruta> -p wa -k <clave>', desc: 'Registra escrituras y cambios de atributos en auditd' },
        { cmd: 'cryptsetup luksFormat <archivo|disp>', desc: 'Inicializa cabecera cifrada LUKS2 en un dispositivo/imagen' },
      ],
    },
    mission:
      'Endurece este servidor Rocky Linux (LPIC-3 303): (1) pasa SELinux de `Permissive` a `Enforcing` con `setenforce 1`; (2) corrige el contexto mal etiquetado de `/var/www/html/index.html` usando `restorecon -v /var/www/html/index.html > /lab/selinux_fix.txt`; (3) añade una regla de auditoría sobre `/etc/passwd` con `auditctl -w /etc/passwd -p wa -k identity` y guarda las reglas activas en `/lab/audit_rules.txt` con `auditctl -l`; (4) inicializa LUKS en `/lab/vault.img` con `cryptsetup luksFormat /lab/vault.img`.',
    objectives: [
      { id: 'selinux-enforcing', label: 'SELinux en modo Enforcing y contexto httpd_sys_content_t restaurado' },
      { id: 'audit-rule', label: 'Regla auditd sobre /etc/passwd activa y guardada en /lab/audit_rules.txt' },
      { id: 'luks-ready', label: 'Imagen /lab/vault.img formateada con LUKS' },
    ],
    hints: [
      'Activa SELinux y reetiqueta: `setenforce 1` y `restorecon -v /var/www/html/index.html > /lab/selinux_fix.txt`.',
      'Regla auditd: `auditctl -w /etc/passwd -p wa -k identity` y luego `auditctl -l > /lab/audit_rules.txt`.',
      'Cifra el contenedor de bloques con `cryptsetup luksFormat /lab/vault.img`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
      sim.ensureDir('/var/www/html');
      sim.writeFile('/var/www/html/index.html', '<h1>Portal Seguro</h1>\n');
      sim.writeFile('/lab/vault.img', 'LUKS_RAW_SPACE\n');
      sim.selinuxMode = 'Permissive';
      sim.selinuxContexts['/var/www/html/index.html'] = 'unconfined_u:object_r:user_tmp_t:s0';
    },
    linuxChecks: [
      {
        id: 'selinux-enforcing',
        label: 'SELinux en modo Enforcing y contexto httpd_sys_content_t restaurado',
        checkLinux: (sim) => {
          const ctx = sim.selinuxContexts['/var/www/html/index.html'] ?? '';
          const fixTxt = sim.readFile('/lab/selinux_fix.txt') ?? '';
          return ok(
            'selinux-enforcing',
            'SELinux en modo Enforcing y contexto httpd_sys_content_t restaurado',
            sim.selinuxMode === 'Enforcing' &&
              ctx.includes('httpd_sys_content_t') &&
              fixTxt.includes('httpd_sys_content_t')
          );
        },
      },
      {
        id: 'audit-rule',
        label: 'Regla auditd sobre /etc/passwd activa y guardada en /lab/audit_rules.txt',
        checkLinux: (sim) => {
          const rulesTxt = sim.readFile('/lab/audit_rules.txt') ?? '';
          return ok(
            'audit-rule',
            'Regla auditd sobre /etc/passwd activa y guardada en /lab/audit_rules.txt',
            sim.auditRules.some((r) => r.includes('/etc/passwd') && r.includes('identity')) &&
              rulesTxt.includes('/etc/passwd')
          );
        },
      },
      {
        id: 'luks-ready',
        label: 'Imagen /lab/vault.img formateada con LUKS',
        checkLinux: (sim) =>
          ok('luks-ready', 'Imagen /lab/vault.img formateada con LUKS', Boolean(sim.luksDevices['/lab/vault.img']?.formatted)),
      },
    ],
  },

  {
    id: 'lpic3-305-kvm-virsh-qemu',
    title: 'LPIC-3 305: Virtualización KVM con virsh y qemu-img',
    track: 'lpic-3',
    lpicObjective: 'LPIC-3 305',
    environment: 'rocky',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    theory: {
      summary:
        'En LPIC-3 305 se administra hipervisores KVM/QEMU con `libvirt`: creación de imágenes `qcow2` mediante `qemu-img` y control del ciclo de vida de dominios con `virsh`.',
      keyCommands: [
        { cmd: 'qemu-img create -f qcow2 <ruta> <tamaño>', desc: 'Crea un disco virtual qcow2 con aprovisionamiento fino' },
        { cmd: 'qemu-img info <ruta>', desc: 'Inspecciona formato y tamaño virtual del disco' },
        { cmd: 'virsh start <vm> / virsh autostart <vm>', desc: 'Arranca un dominio KVM y habilita su inicio automático' },
      ],
    },
    mission:
      'Aprovisiona almacenamiento virtual y arranca una VM (LPIC-3 305): (1) crea `/lab/vms/app01.qcow2` en formato `qcow2` de `20G` con `qemu-img create -f qcow2 /lab/vms/app01.qcow2 20G`; (2) inspecciona el disco y guarda la salida en `/lab/disk_info.txt` con `qemu-img info`; (3) arranca la máquina virtual `vm-web01` (`virsh start vm-web01`), activa su arranque automático (`virsh autostart vm-web01`) y guarda el listado en `/lab/vms_status.txt` con `virsh list --all`.',
    objectives: [
      { id: 'qcow-ok', label: 'Disco /lab/vms/app01.qcow2 (qcow2, 20G) creado y verificado en /lab/disk_info.txt' },
      { id: 'vm-running', label: 'Dominio vm-web01 en estado running y con autostart habilitado' },
      { id: 'vms-list', label: '/lab/vms_status.txt registra vm-web01 en ejecución' },
    ],
    hints: [
      'Crea el disco con `qemu-img create -f qcow2 /lab/vms/app01.qcow2 20G` y guarda `qemu-img info /lab/vms/app01.qcow2 > /lab/disk_info.txt`.',
      'Arranca y configura autostart: `virsh start vm-web01` y `virsh autostart vm-web01`.',
      'Exporta estado: `virsh list --all > /lab/vms_status.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/vms');
    },
    linuxChecks: [
      {
        id: 'qcow-ok',
        label: 'Disco /lab/vms/app01.qcow2 (qcow2, 20G) creado y verificado en /lab/disk_info.txt',
        checkLinux: (sim) => {
          const diskRaw = sim.readFile('/lab/vms/app01.qcow2') ?? '';
          const infoTxt = sim.readFile('/lab/disk_info.txt') ?? '';
          return ok(
            'qcow-ok',
            'Disco /lab/vms/app01.qcow2 (qcow2, 20G) creado y verificado en /lab/disk_info.txt',
            diskRaw.includes('"qcow2"') && infoTxt.includes('qcow2') && infoTxt.includes('20G')
          );
        },
      },
      {
        id: 'vm-running',
        label: 'Dominio vm-web01 en estado running y con autostart habilitado',
        checkLinux: (sim) => {
          const vm = sim.vms.find((v) => v.name === 'vm-web01');
          return ok(
            'vm-running',
            'Dominio vm-web01 en estado running y con autostart habilitado',
            Boolean(vm && vm.state === 'running' && vm.autostart)
          );
        },
      },
      {
        id: 'vms-list',
        label: '/lab/vms_status.txt registra vm-web01 en ejecución',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/vms_status.txt') ?? '';
          return ok('vms-list', '/lab/vms_status.txt registra vm-web01 en ejecución', txt.includes('vm-web01') && txt.includes('running'));
        },
      },
    ],
  },

  {
    id: 'lpic3-306-ha-pacemaker-haproxy',
    title: 'LPIC-3 306: Alta Disponibilidad con Pacemaker y HAProxy',
    track: 'lpic-3',
    lpicObjective: 'LPIC-3 306',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    theory: {
      summary:
        'El examen LPIC-3 306 cubre clústeres de alta disponibilidad Pacemaker/Corosync (`pcs`) para failover de IPs virtuales (VIP) y balanceadores L4/L7 como `haproxy`.',
      keyCommands: [
        { cmd: 'haproxy -c -f /etc/haproxy/haproxy.cfg', desc: 'Valida la sintaxis del balanceador HAProxy' },
        { cmd: 'pcs resource create <id> <agente> <params>', desc: 'Registra un recurso gestionado por el clúster Pacemaker' },
        { cmd: 'pcs node unstandby <nodo>', desc: 'Reincorpora un nodo en espera al quórum activo' },
      ],
    },
    mission:
      'Restaura la alta disponibilidad del clúster (LPIC-3 306): (1) elimina la línea `INVALID_DIRECTIVE` de `/etc/haproxy/haproxy.cfg` y valida con `haproxy -c -f /etc/haproxy/haproxy.cfg > /lab/haproxy_ok.txt`; (2) crea la IP virtual flotante en Pacemaker ejecutando `pcs resource create vip_web ocf:heartbeat:IPaddr2 ip=10.20.0.100`; (3) saca el nodo `node2` del modo standby con `pcs node unstandby node2`; (4) guarda el estado final del clúster en `/lab/cluster_status.txt` con `pcs status`.',
    objectives: [
      { id: 'haproxy-ok', label: 'haproxy.cfg válido y registrado en /lab/haproxy_ok.txt' },
      { id: 'vip-started', label: 'Recurso vip_web creado y Started en Pacemaker' },
      { id: 'nodes-online', label: 'node1 y node2 Online en /lab/cluster_status.txt' },
    ],
    hints: [
      'Limpia HAProxy: `sed -i "/INVALID_DIRECTIVE/d" /etc/haproxy/haproxy.cfg` y verifica con `haproxy -c -f /etc/haproxy/haproxy.cfg > /lab/haproxy_ok.txt`.',
      'Crea el recurso y activa node2: `pcs resource create vip_web ocf:heartbeat:IPaddr2 ip=10.20.0.100` y `pcs node unstandby node2`.',
      'Guarda el estado con `pcs status > /lab/cluster_status.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
      sim.writeFile(
        '/etc/haproxy/haproxy.cfg',
        'global\n  maxconn 2048\n  INVALID_DIRECTIVE yes\nfrontend http_front\n  bind *:80\n  default_backend web_back\nbackend web_back\n  server web1 10.20.0.11:80 check\n'
      );
      sim.clusterNodes = [
        { name: 'node1', state: 'online' },
        { name: 'node2', state: 'standby' },
      ];
    },
    linuxChecks: [
      {
        id: 'haproxy-ok',
        label: 'haproxy.cfg válido y registrado en /lab/haproxy_ok.txt',
        checkLinux: (sim) => {
          const out = sim.readFile('/lab/haproxy_ok.txt') ?? '';
          const check = sim.execute('haproxy -c -f /etc/haproxy/haproxy.cfg');
          return ok(
            'haproxy-ok',
            'haproxy.cfg válido y registrado en /lab/haproxy_ok.txt',
            check.exitCode === 0 && out.includes('Configuration file is valid')
          );
        },
      },
      {
        id: 'vip-started',
        label: 'Recurso vip_web creado y Started en Pacemaker',
        checkLinux: (sim) => {
          const res = sim.clusterResources.find((r) => r.id === 'vip_web' && r.state === 'Started');
          return ok('vip-started', 'Recurso vip_web creado y Started en Pacemaker', Boolean(res));
        },
      },
      {
        id: 'nodes-online',
        label: 'node1 y node2 Online en /lab/cluster_status.txt',
        checkLinux: (sim) => {
          const bothOnline = sim.clusterNodes.every((n) => n.state === 'online');
          const txt = sim.readFile('/lab/cluster_status.txt') ?? '';
          return ok(
            'nodes-online',
            'node1 y node2 Online en /lab/cluster_status.txt',
            bothOnline && txt.includes('Online: [ node1 node2 ]') && txt.includes('vip_web')
          );
        },
      },
    ],
  },
  {
    id: 'lpic3-300-freeipa-nfsv4-smb',
    title: 'LPIC-3 300: FreeIPA, NFSv4 y recursos Samba con valid users',
    track: 'lpic-3',
    environment: 'rocky',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    lpicObjective: 'LPIC-3 300',
    theory: {
      summary:
        'En LPIC-3 300 (Mixed Environments) FreeIPA centraliza identidades Kerberos/LDAP (`ipa`), mientras NFSv4 (`exportfs`) y Samba (`smb.conf`) comparten almacenamiento restringido a grupos del dominio.',
      keyCommands: [
        { cmd: 'ipa user-add <user> / ipa group-add <group>', desc: 'Crea usuarios y grupos en FreeIPA' },
        { cmd: 'ipa group-add-member <group> --users=<user>', desc: 'Asigna miembros al grupo de dominio' },
        { cmd: 'exportfs -ra', desc: 'Recarga exportaciones NFSv4 desde /etc/exports' },
      ],
    },
    mission:
      'Configura un entorno mixto corporativo: (1) en FreeIPA crea el usuario `dev1`, el grupo `engineers` y añade `dev1` a `engineers`; (2) configura `/etc/exports` exportando `/srv/nfs/share *(rw,sync,no_subtree_check)` y recárgalo con `exportfs -ra`; (3) añade el recurso `[engineering]` en `/etc/samba/smb.conf` con `path = /srv/samba/engineering` y `valid users = @engineers`.',
    objectives: [
      { id: 'ipa-member', label: 'Usuario dev1 creado y miembro de engineers en FreeIPA' },
      { id: 'nfs-export', label: '/srv/nfs/share exportado en /etc/exports y exportfs -ra activo' },
      { id: 'smb-share', label: 'Recurso [engineering] con valid users = @engineers en smb.conf' },
    ],
    hints: [
      'Ejecuta `ipa user-add dev1`, `ipa group-add engineers` e `ipa group-add-member engineers --users=dev1`.',
      'Crea `/srv/nfs/share`, añádelo a `/etc/exports` con `echo "/srv/nfs/share *(rw,sync,no_subtree_check)" > /etc/exports` y ejecuta `exportfs -ra`.',
      'Añade `[engineering]`, `path = /srv/samba/engineering` y `valid users = @engineers` a `/etc/samba/smb.conf`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/srv/nfs');
      sim.ensureDir('/srv/samba/engineering');
      sim.writeFile('/etc/exports', '# /etc/exports\n');
      sim.writeFile('/etc/samba/smb.conf', '[global]\n   workgroup = CORP\n   security = user\n');
    },
    linuxChecks: [
      {
        id: 'ipa-member',
        label: 'Usuario dev1 creado y miembro de engineers en FreeIPA',
        checkLinux: (sim) =>
          ok(
            'ipa-member',
            'Usuario dev1 creado y miembro de engineers en FreeIPA',
            sim.freeIpaState.users.includes('dev1') &&
              (sim.freeIpaState.groups.engineers ?? []).includes('dev1')
          ),
      },
      {
        id: 'nfs-export',
        label: '/srv/nfs/share exportado en /etc/exports y exportfs -ra activo',
        checkLinux: (sim) => {
          const exp = sim.readFile('/etc/exports') ?? '';
          return ok(
            'nfs-export',
            '/srv/nfs/share exportado en /etc/exports y exportfs -ra activo',
            exp.includes('/srv/nfs/share') &&
              sim.freeIpaState.exportsActive.some((e) => e.includes('/srv/nfs/share'))
          );
        },
      },
      {
        id: 'smb-share',
        label: 'Recurso [engineering] con valid users = @engineers en smb.conf',
        checkLinux: (sim) => {
          const smb = sim.readFile('/etc/samba/smb.conf') ?? '';
          return ok(
            'smb-share',
            'Recurso [engineering] con valid users = @engineers en smb.conf',
            smb.includes('[engineering]') &&
              smb.includes('/srv/samba/engineering') &&
              smb.includes('valid users = @engineers')
          );
        },
      },
    ],
  },
  {
    id: 'lpic3-303-nftables-wireguard-openscap',
    title: 'LPIC-3 303: nftables, VPN WireGuard y auditoría OpenSCAP',
    track: 'lpic-3',
    environment: 'rocky',
    difficulty: 'Avanzado',
    estimatedMinutes: 16,
    lpicObjective: 'LPIC-3 303',
    theory: {
      summary:
        'En LPIC-3 303 (Security) `nftables` unifica el filtrado de paquetes IPv4/IPv6 (`inet`), `WireGuard` cifra túneles punto a punto sobre UDP 51820, y `OpenSCAP` (`oscap`) verifica el cumplimiento CIS/SCAP.',
      keyCommands: [
        { cmd: 'nft add table inet filter / add chain ... / add rule ...', desc: 'Define tablas, cadenas y reglas en nftables' },
        { cmd: 'wg genkey', desc: 'Genera clave privada WireGuard' },
        { cmd: 'oscap xccdf eval --profile cis-level1 --report <html > <xml>', desc: 'Evalúa perfil de endurecimiento SCAP' },
      ],
    },
    mission:
      'Endurece el bastión VPN: (1) en `nftables` crea tabla `inet filter`, cadena `input` y una regla permitiendo tráfico WireGuard `udp dport 51820 accept`; (2) configura `/etc/wireguard/wg0.conf` con `[Interface]`, `ListenPort = 51820` y `[Peer]` con `AllowedIPs = 10.200.0.0/24`; (3) ejecuta `oscap xccdf eval --profile cis-level1 --report /lab/reports/cis-report.html /usr/share/xml/scap/ssg-cis.xml`.',
    objectives: [
      { id: 'nft-wg', label: 'Tabla inet filter, cadena input y regla udp dport 51820 accept en nftables' },
      { id: 'wg-conf', label: '/etc/wireguard/wg0.conf configurado para puerto 51820 y red 10.200.0.0/24' },
      { id: 'oscap-rep', label: 'Informe OpenSCAP generado en /lab/reports/cis-report.html' },
    ],
    hints: [
      'Ejecuta `nft add table inet filter`, `nft add chain inet filter input` y `nft add rule inet filter input udp dport 51820 accept`.',
      'Escribe `[Interface]`, `ListenPort = 51820`, `[Peer]`, `AllowedIPs = 10.200.0.0/24` en `/etc/wireguard/wg0.conf`.',
      'Genera la auditoría con `oscap xccdf eval --profile cis-level1 --report /lab/reports/cis-report.html /usr/share/xml/scap/ssg-cis.xml`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/etc/wireguard');
      sim.ensureDir('/lab/reports');
      sim.ensureDir('/usr/share/xml/scap');
      sim.writeFile('/usr/share/xml/scap/ssg-cis.xml', '<Benchmark id="cis-level1"/>\n');
    },
    linuxChecks: [
      {
        id: 'nft-wg',
        label: 'Tabla inet filter, cadena input y regla udp dport 51820 accept en nftables',
        checkLinux: (sim) =>
          ok(
            'nft-wg',
            'Tabla inet filter, cadena input y regla udp dport 51820 accept en nftables',
            sim.nftRuleset.some((r) => r.family === 'inet' && r.table === 'filter') &&
              sim.nftRuleset.some((r) => r.table === 'filter' && r.chain === 'input' && (r.rule ?? '').includes('51820'))
          ),
      },
      {
        id: 'wg-conf',
        label: '/etc/wireguard/wg0.conf configurado para puerto 51820 y red 10.200.0.0/24',
        checkLinux: (sim) => {
          const cfg = sim.readFile('/etc/wireguard/wg0.conf') ?? '';
          return ok(
            'wg-conf',
            '/etc/wireguard/wg0.conf configurado para puerto 51820 y red 10.200.0.0/24',
            cfg.includes('[Interface]') &&
              cfg.includes('51820') &&
              cfg.includes('[Peer]') &&
              cfg.includes('10.200.0.0/24')
          );
        },
      },
      {
        id: 'oscap-rep',
        label: 'Informe OpenSCAP generado en /lab/reports/cis-report.html',
        checkLinux: (sim) => {
          const rep = sim.readFile('/lab/reports/cis-report.html') ?? '';
          return ok(
            'oscap-rep',
            'Informe OpenSCAP generado en /lab/reports/cis-report.html',
            rep.includes('cis-level1') && rep.includes('Score')
          );
        },
      },
    ],
  },
  {
    id: 'lpic3-305-cloudinit-snapshots-cgroups',
    title: 'LPIC-3 305: Snapshots KVM, Cloud-Init y límites cgroups v2',
    track: 'lpic-3',
    environment: 'rocky',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    lpicObjective: 'LPIC-3 305',
    theory: {
      summary:
        'Antes de actualizar máquinas virtuales en KVM conviene crear instantáneas (`virsh snapshot-create-as`), automatizar el aprovisionamiento con `cloud-init` (`#cloud-config`) y acotar CPU/RAM mediante `cgroups` en drop-ins de systemd.',
      keyCommands: [
        { cmd: 'virsh snapshot-create-as <vm> <snap>', desc: 'Crea snapshot en caliente de una VM libvirt' },
        { cmd: '#cloud-config (user-data)', desc: 'Plantilla YAML declarativa de arranque cloud-init' },
        { cmd: '/etc/systemd/system/<unit>.d/limits.conf', desc: 'Define MemoryMax y CPUQuota con cgroups' },
      ],
    },
    mission:
      'Prepara el mantenimiento del nodo de virtualización: (1) toma el snapshot `pre-upgrade` de la VM `app-node1` con `virsh snapshot-create-as app-node1 pre-upgrade`; (2) redacta `/lab/cloud-init/user-data` comenzando por `#cloud-config` incluyendo `users:` y `packages:`; (3) limita el servicio `app-worker.service` creando `/etc/systemd/system/app-worker.service.d/limits.conf` con `MemoryMax=512M` y `CPUQuota=50%`.',
    objectives: [
      { id: 'vm-snap', label: 'Snapshot pre-upgrade creado para la VM app-node1' },
      { id: 'cloud-init', label: '/lab/cloud-init/user-data válido con #cloud-config, users y packages' },
      { id: 'cgroups-dropin', label: 'Drop-in systemd limits.conf con MemoryMax=512M y CPUQuota=50%' },
    ],
    hints: [
      'Ejecuta `virsh snapshot-create-as app-node1 pre-upgrade`.',
      'Crea `/lab/cloud-init/user-data` con cabecera `#cloud-config`, secciones `users:` y `packages:`.',
      'Crea `/etc/systemd/system/app-worker.service.d/limits.conf` bajo `[Service]` con `MemoryMax=512M` y `CPUQuota=50%`.',
    ],
    setupLinux: (sim) => {
      sim.vms = [{ name: 'app-node1', vcpus: 4, memMB: 8192, state: 'running', autostart: true }];
      sim.ensureDir('/var/lib/libvirt/images');
      sim.writeFile('/var/lib/libvirt/images/app-node1.qcow2', '{"qcow":true,"format":"qcow2","virtualSize":"40G"}');
      sim.ensureDir('/lab/cloud-init');
      sim.ensureDir('/etc/systemd/system/app-worker.service.d');
    },
    linuxChecks: [
      {
        id: 'vm-snap',
        label: 'Snapshot pre-upgrade creado para la VM app-node1',
        checkLinux: (sim) =>
          ok(
            'vm-snap',
            'Snapshot pre-upgrade creado para la VM app-node1',
            sim.vmSnapshots.some((s) => s.vm === 'app-node1' && s.name === 'pre-upgrade')
          ),
      },
      {
        id: 'cloud-init',
        label: '/lab/cloud-init/user-data válido con #cloud-config, users y packages',
        checkLinux: (sim) => {
          const ud = sim.readFile('/lab/cloud-init/user-data') ?? '';
          return ok(
            'cloud-init',
            '/lab/cloud-init/user-data válido con #cloud-config, users y packages',
            ud.startsWith('#cloud-config') && ud.includes('users:') && ud.includes('packages:')
          );
        },
      },
      {
        id: 'cgroups-dropin',
        label: 'Drop-in systemd limits.conf con MemoryMax=512M y CPUQuota=50%',
        checkLinux: (sim) => {
          const lim = sim.readFile('/etc/systemd/system/app-worker.service.d/limits.conf') ?? '';
          return ok(
            'cgroups-dropin',
            'Drop-in systemd limits.conf con MemoryMax=512M y CPUQuota=50%',
            lim.includes('MemoryMax=512M') && lim.includes('CPUQuota=50%')
          );
        },
      },
    ],
  },
  {
    id: 'lpic3-306-drbd-ceph-keepalived',
    title: 'LPIC-3 306: Clúster Ceph/RBD, DRBD y Keepalived VRRP',
    track: 'lpic-3',
    environment: 'rocky',
    difficulty: 'Avanzado',
    estimatedMinutes: 16,
    lpicObjective: 'LPIC-3 306',
    theory: {
      summary:
        'En LPIC-3 306 (High Availability and Storage Clusters) `Ceph` provee pools e imágenes de bloque `RBD` replicadas entre OSDs, `DRBD` replica bloques síncronos entre nodos, y `Keepalived` anuncia la VIP flotante mediante `VRRP`.',
      keyCommands: [
        { cmd: 'ceph osd pool create <pool> <pg_num>', desc: 'Crea un pool distribuido en Ceph' },
        { cmd: 'rbd create <pool>/<img > --size <MB>', desc: 'Aprovisiona un volumen de bloque RBD' },
        { cmd: 'drbdadm primary <res>', desc: 'Promueve un recurso DRBD al rol primario' },
      ],
    },
    mission:
      'Despliega almacenamiento altamente disponible: (1) crea el pool Ceph `vm-pool` con 64 PGs (`ceph osd pool create vm-pool 64`) y la imagen RBD `vm-pool/disk01` de `20480` MB; (2) promueve el recurso DRBD `r0` a primario (`drbdadm primary r0`); (3) configura `/etc/keepalived/keepalived.conf` definiendo `vrrp_instance VI_1` con la VIP `10.10.30.100/24`.',
    objectives: [
      { id: 'ceph-rbd', label: 'Pool vm-pool y volumen RBD vm-pool/disk01 (20480 MB) creados' },
      { id: 'drbd-pri', label: 'Recurso DRBD r0 promovido a estado Primary' },
      { id: 'keepalived-vip', label: 'keepalived.conf define vrrp_instance y VIP 10.10.30.100/24' },
    ],
    hints: [
      'Ejecuta `ceph osd pool create vm-pool 64` y `rbd create vm-pool/disk01 --size 20480`.',
      'Promueve DRBD con `drbdadm primary r0`.',
      'Configura `/etc/keepalived/keepalived.conf` incluyendo `vrrp_instance VI_1` y `10.10.30.100/24`.',
    ],
    setupLinux: (sim) => {
      sim.drbdResources = [{ name: 'r0', role: 'Secondary', peerRole: 'Secondary', diskState: 'UpToDate/UpToDate' }];
      sim.ensureDir('/etc/keepalived');
      sim.writeFile('/etc/keepalived/keepalived.conf', '# keepalived base\n');
    },
    linuxChecks: [
      {
        id: 'ceph-rbd',
        label: 'Pool vm-pool y volumen RBD vm-pool/disk01 (20480 MB) creados',
        checkLinux: (sim) =>
          ok(
            'ceph-rbd',
            'Pool vm-pool y volumen RBD vm-pool/disk01 (20480 MB) creados',
            sim.cephState.pools.some((p) => p.name === 'vm-pool') &&
              sim.cephState.rbds.some((r) => r.pool === 'vm-pool' && r.image === 'disk01' && r.sizeMB === 20480)
          ),
      },
      {
        id: 'drbd-pri',
        label: 'Recurso DRBD r0 promovido a estado Primary',
        checkLinux: (sim) =>
          ok(
            'drbd-pri',
            'Recurso DRBD r0 promovido a estado Primary',
            sim.drbdResources.some((r) => r.name === 'r0' && r.role === 'Primary')
          ),
      },
      {
        id: 'keepalived-vip',
        label: 'keepalived.conf define vrrp_instance y VIP 10.10.30.100/24',
        checkLinux: (sim) => {
          const ka = sim.readFile('/etc/keepalived/keepalived.conf') ?? '';
          return ok(
            'keepalived-vip',
            'keepalived.conf define vrrp_instance y VIP 10.10.30.100/24',
            ka.includes('vrrp_instance') && ka.includes('10.10.30.100/24')
          );
        },
      },
    ],
  },
];
