import type { LabCheckResult } from '../types';
import type { WebLabDefinition } from './labsLinux';

function ok(id: string, label: string, passed: boolean, detail?: string): LabCheckResult {
  return { id, label, passed, detail: passed ? 'Correcto' : (detail ?? 'Condición no cumplida') };
}

export const EXTRA_LINUX_LABS: WebLabDefinition[] = [
  // =====================================================================
  // ADMINISTRACIÓN BÁSICA LINUX (4 LABS)
  // =====================================================================
  {
    id: 'admin-basico-wifi-nmcli',
    title: 'Admin Básico: Escanear y conectarse a Wi-Fi desde terminal (nmcli)',
    track: 'lpic-101',
    lpicObjective: '109.2',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    theory: {
      summary:
        'En servidores sin entorno gráfico o portátiles administrados por consola se utiliza NetworkManager CLI (`nmcli`) o utilidades clásicas (`iwlist`, `iwconfig`) para descubrir redes inalámbricas, autenticarse con WPA2 y verificar el enlace IP.',
      keyCommands: [
        { cmd: 'nmcli device wifi list', desc: 'Escanea redes Wi-Fi disponibles (SSID, señal, seguridad)' },
        { cmd: 'nmcli device wifi connect <SSID> password <CLAVE>', desc: 'Conecta la interfaz wlan0 a un punto de acceso WPA2' },
        { cmd: 'nmcli device status', desc: 'Comprueba el estado de las interfaces eth0 y wlan0' },
      ],
    },
    mission:
      'Conecta este equipo a la red Wi-Fi corporativa: (1) escanea redes y guarda la salida en `/lab/redes_wifi.txt`; (2) conéctate al SSID `Oficina_Corp` usando la contraseña `SysAdmin2026!`; (3) guarda el estado de dispositivos en `/lab/wifi_estado.txt`; (4) verifica conectividad haciendo `ping -c 1 srv-gw > /lab/ping_ok.txt`.',
    objectives: [
      { id: 'wifi-scan', label: '/lab/redes_wifi.txt contiene el escaneo con Oficina_Corp' },
      { id: 'wifi-conn', label: 'La interfaz wlan0 está conectada a Oficina_Corp' },
      { id: 'wifi-status', label: '/lab/wifi_estado.txt confirma el estado connected' },
      { id: 'wifi-ping', label: '/lab/ping_ok.txt verifica respuesta ICMP de srv-gw' },
    ],
    hints: [
      'Ejecuta `nmcli device wifi list > /lab/redes_wifi.txt` para ver los SSID disponibles.',
      'Conéctate con `nmcli device wifi connect Oficina_Corp password SysAdmin2026!`.',
      'Guarda el estado y prueba la red con `nmcli device status > /lab/wifi_estado.txt` y `ping -c 1 srv-gw > /lab/ping_ok.txt`.',
    ],
    setupLinux: (sim) => {
      sim.writeFile('/etc/hosts', '127.0.0.1 localhost\n192.168.50.1 srv-gw\n');
    },
    linuxChecks: [
      {
        id: 'wifi-scan',
        label: '/lab/redes_wifi.txt contiene el escaneo con Oficina_Corp',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/redes_wifi.txt') ?? '';
          return ok('wifi-scan', '/lab/redes_wifi.txt contiene el escaneo con Oficina_Corp', txt.includes('Oficina_Corp') && txt.includes('WPA2'));
        },
      },
      {
        id: 'wifi-conn',
        label: 'La interfaz wlan0 está conectada a Oficina_Corp',
        checkLinux: (sim) =>
          ok('wifi-conn', 'La interfaz wlan0 está conectada a Oficina_Corp', sim.connectedWifi?.ssid === 'Oficina_Corp'),
      },
      {
        id: 'wifi-status',
        label: '/lab/wifi_estado.txt confirma el estado connected',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/wifi_estado.txt') ?? '';
          return ok('wifi-status', '/lab/wifi_estado.txt confirma el estado connected', txt.includes('wlan0') && txt.includes('connected') && txt.includes('Oficina_Corp'));
        },
      },
      {
        id: 'wifi-ping',
        label: '/lab/ping_ok.txt verifica respuesta ICMP de srv-gw',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/ping_ok.txt') ?? '';
          return ok('wifi-ping', '/lab/ping_ok.txt verifica respuesta ICMP de srv-gw', txt.includes('192.168.50.1') && txt.includes('icmp_seq=1'));
        },
      },
    ],
  },
  {
    id: 'admin-basico-red-dns',
    title: 'Admin Básico: Resolución local (/etc/hosts), DNS y rutas IP',
    track: 'lpic-101',
    lpicObjective: '109.1',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    theory: {
      summary:
        'La resolución de nombres en Linux consulta `/etc/hosts` y los servidores definidos en `/etc/resolv.conf` según el orden de `/etc/nsswitch.conf`. Comandos como `host`, `dig` e `ip route` permiten validar nombres e infraestructura de red.',
      keyCommands: [
        { cmd: 'echo "IP nombre" >> /etc/hosts', desc: 'Añade un mapeo estático local sin sobrescribir entradas previas' },
        { cmd: 'host <dominio>', desc: 'Verifica qué dirección IP resuelve un nombre' },
        { cmd: 'ip route', desc: 'Muestra la tabla de enrutamiento activa' },
      ],
    },
    mission:
      'Configura la resolución local y DNS básico: (1) añade `10.10.20.50 intranet.empresa.local` al final de `/etc/hosts`; (2) añade `nameserver 1.1.1.1` a `/etc/resolv.conf`; (3) guarda la resolución de `intranet.empresa.local` en `/lab/dns_check.txt` con `host`; (4) guarda la tabla de rutas en `/lab/rutas_actuales.txt`.',
    objectives: [
      { id: 'hosts-ok', label: '/etc/hosts mapea 10.10.20.50 a intranet.empresa.local' },
      { id: 'resolv-ok', label: '/etc/resolv.conf incluye nameserver 1.1.1.1' },
      { id: 'dns-check', label: '/lab/dns_check.txt muestra la IP 10.10.20.50 resuelta' },
      { id: 'routes-ok', label: '/lab/rutas_actuales.txt contiene la salida de ip route' },
    ],
    hints: [
      'Usa `echo "10.10.20.50 intranet.empresa.local" >> /etc/hosts`.',
      'Usa `echo "nameserver 1.1.1.1" >> /etc/resolv.conf`.',
      'Comprueba con `host intranet.empresa.local > /lab/dns_check.txt` e `ip route > /lab/rutas_actuales.txt`.',
    ],
    setupLinux: (sim) => {
      sim.writeFile('/etc/hosts', '127.0.0.1 localhost\n');
      sim.writeFile('/etc/resolv.conf', 'search empresa.local\n');
    },
    linuxChecks: [
      {
        id: 'hosts-ok',
        label: '/etc/hosts mapea 10.10.20.50 a intranet.empresa.local',
        checkLinux: (sim) => {
          const txt = sim.readFile('/etc/hosts') ?? '';
          return ok('hosts-ok', '/etc/hosts mapea 10.10.20.50 a intranet.empresa.local', txt.includes('10.10.20.50') && txt.includes('intranet.empresa.local'));
        },
      },
      {
        id: 'resolv-ok',
        label: '/etc/resolv.conf incluye nameserver 1.1.1.1',
        checkLinux: (sim) => {
          const txt = sim.readFile('/etc/resolv.conf') ?? '';
          return ok('resolv-ok', '/etc/resolv.conf incluye nameserver 1.1.1.1', /nameserver\s+1\.1\.1\.1/.test(txt));
        },
      },
      {
        id: 'dns-check',
        label: '/lab/dns_check.txt muestra la IP 10.10.20.50 resuelta',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/dns_check.txt') ?? '';
          return ok('dns-check', '/lab/dns_check.txt muestra la IP 10.10.20.50 resuelta', txt.includes('intranet.empresa.local') && txt.includes('10.10.20.50'));
        },
      },
      {
        id: 'routes-ok',
        label: '/lab/rutas_actuales.txt contiene la salida de ip route',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/rutas_actuales.txt') ?? '';
          return ok('routes-ok', '/lab/rutas_actuales.txt contiene la salida de ip route', txt.includes('172.28.0.0/16'));
        },
      },
    ],
  },
  {
    id: 'admin-basico-systemd-logs',
    title: 'Admin Básico: Gestión de servicios systemd y logs con logger',
    track: 'lpic-101',
    lpicObjective: '101.2',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    theory: {
      summary:
        'En distribuciones modernas, `systemctl` controla el ciclo de vida de demonios (`start`, `stop`, `enable`, `status`), mientras que `logger` y `tail /var/log/messages` permiten auditar y dejar constancia de cambios administrativos en syslog.',
      keyCommands: [
        { cmd: 'systemctl start <servicio> && systemctl enable <servicio>', desc: 'Arranca el servicio ahora y lo habilita en el arranque' },
        { cmd: 'systemctl status <servicio>', desc: 'Muestra estado actual (active/inactive) y si está habilitado' },
        { cmd: 'logger "mensaje"', desc: 'Registra un evento personalizado en /var/log/messages' },
      ],
    },
    mission:
      'El servicio web `nginx` está detenido y deshabilitado tras un mantenimiento. (1) Inicia `nginx` y habilítalo con `systemctl`; (2) guarda `systemctl status nginx` en `/lab/nginx_status.txt`; (3) registra en syslog el mensaje `"nginx restaurado por mantenimiento"` con `logger`; (4) guarda las últimas 5 líneas de `/var/log/messages` en `/lab/ultimos_logs.txt`.',
    objectives: [
      { id: 'nginx-active', label: 'El servicio nginx está activo (running) y habilitado (enabled)' },
      { id: 'nginx-status-file', label: '/lab/nginx_status.txt refleja el estado active (running)' },
      { id: 'logs-saved', label: '/lab/ultimos_logs.txt contiene el evento registrado con logger' },
    ],
    hints: [
      'Ejecuta `systemctl start nginx` y `systemctl enable nginx`.',
      'Guarda el estado con `systemctl status nginx > /lab/nginx_status.txt`.',
      'Registra el evento con `logger "nginx restaurado por mantenimiento"` y luego `tail -n 5 /var/log/messages > /lab/ultimos_logs.txt`.',
    ],
    setupLinux: (sim) => {
      sim.services.set('nginx', { active: false, enabled: false });
      sim.writeFile('/var/log/messages', 'Dec 16 11:40:00 lpic-debian systemd[1]: Stopped nginx.service.\n');
    },
    linuxChecks: [
      {
        id: 'nginx-active',
        label: 'El servicio nginx está activo (running) y habilitado (enabled)',
        checkLinux: (sim) => {
          const svc = sim.services.get('nginx');
          return ok('nginx-active', 'El servicio nginx está activo (running) y habilitado (enabled)', Boolean(svc?.active && svc?.enabled));
        },
      },
      {
        id: 'nginx-status-file',
        label: '/lab/nginx_status.txt refleja el estado active (running)',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/nginx_status.txt') ?? '';
          return ok('nginx-status-file', '/lab/nginx_status.txt refleja el estado active (running)', txt.includes('active (running)') && txt.includes('enabled'));
        },
      },
      {
        id: 'logs-saved',
        label: '/lab/ultimos_logs.txt contiene el evento registrado con logger',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/ultimos_logs.txt') ?? '';
          return ok('logs-saved', '/lab/ultimos_logs.txt contiene el evento registrado con logger', txt.includes('nginx restaurado por mantenimiento'));
        },
      },
    ],
  },
  {
    id: 'admin-basico-discos-monitor',
    title: 'Admin Básico: Montaje de particiones y chequeo de recursos (RAM/CPU)',
    track: 'lpic-101',
    lpicObjective: '104.3',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    theory: {
      summary:
        'Montar particiones adicionales (`mount`) y revisar memoria (`free -h`) o carga del sistema (`uptime`) son tareas cotidianas de todo administrador antes de ejecutar copias de seguridad o desplegar aplicaciones.',
      keyCommands: [
        { cmd: 'mkdir -p /mnt/backup && mount /dev/sdb1 /mnt/backup', desc: 'Crea el punto de montaje y monta la partición' },
        { cmd: 'free -h', desc: 'Muestra memoria RAM y swap en formato legible' },
        { cmd: 'uptime', desc: 'Informa del tiempo encendido y load average' },
      ],
    },
    mission:
      'Prepara el almacenamiento de respaldo y documenta el estado del equipo: (1) crea `/mnt/backup` y monta `/dev/sdb1` en `/mnt/backup`; (2) guarda los montajes actuales en `/lab/montajes.txt` usando `mount`; (3) guarda el uso de memoria legible en `/lab/memoria.txt` con `free -h`; (4) guarda la carga promedio en `/lab/carga.txt` con `uptime`.',
    objectives: [
      { id: 'mounted', label: '/dev/sdb1 está montado en /mnt/backup' },
      { id: 'mounts-file', label: '/lab/montajes.txt lista /mnt/backup' },
      { id: 'mem-load', label: '/lab/memoria.txt y /lab/carga.txt contienen métricas válidas' },
    ],
    hints: [
      'Crea la carpeta con `mkdir -p /mnt/backup` y ejecuta `mount /dev/sdb1 /mnt/backup`.',
      'Guarda los montajes con `mount > /lab/montajes.txt`.',
      'Genera los reportes con `free -h > /lab/memoria.txt` y `uptime > /lab/carga.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/dev');
      sim.writeFile('/dev/sdb1', '');
    },
    linuxChecks: [
      {
        id: 'mounted',
        label: '/dev/sdb1 está montado en /mnt/backup',
        checkLinux: (sim) =>
          ok(
            'mounted',
            '/dev/sdb1 está montado en /mnt/backup',
            sim.mountedFs.some((m) => m.mountPoint === '/mnt/backup' && m.dev === '/dev/sdb1')
          ),
      },
      {
        id: 'mounts-file',
        label: '/lab/montajes.txt lista /mnt/backup',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/montajes.txt') ?? '';
          return ok('mounts-file', '/lab/montajes.txt lista /mnt/backup', txt.includes('/mnt/backup') && txt.includes('/dev/sdb1'));
        },
      },
      {
        id: 'mem-load',
        label: '/lab/memoria.txt y /lab/carga.txt contienen métricas válidas',
        checkLinux: (sim) => {
          const mem = sim.readFile('/lab/memoria.txt') ?? '';
          const load = sim.readFile('/lab/carga.txt') ?? '';
          return ok(
            'mem-load',
            '/lab/memoria.txt y /lab/carga.txt contienen métricas válidas',
            mem.includes('Mem:') && mem.includes('Swap:') && load.includes('load average:')
          );
        },
      },
    ],
  },
  {
    id: 'admin-basico-permisos-chmod',
    title: 'Admin Básico: Permisos octales (chmod), grupos (chgrp) y stat',
    track: 'lpic-101',
    lpicObjective: '104.5',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    theory: {
      summary:
        'Controlar quién puede leer (4), escribir (2) o ejecutar (1) archivos es esencial para la seguridad diaria. Con `chmod` ajustas permisos octales, con `chgrp` cambias el grupo propietario y con `stat` verificas los metadatos.',
      keyCommands: [
        { cmd: 'chmod 750 <archivo>', desc: 'Asigna rwx al dueño, r-x al grupo y sin acceso a otros' },
        { cmd: 'chgrp <grupo> <archivo>', desc: 'Cambia el grupo propietario del archivo' },
        { cmd: 'stat -c "%a %G" <archivo>', desc: 'Muestra permisos en octal y grupo propietario' },
      ],
    },
    mission:
      'Asegura los permisos del proyecto: (1) asigna permisos `750` a `/lab/scripts/backup.sh`; (2) restringe `/lab/secretos/api.key` a `600`; (3) cambia el grupo propietario de `/lab/proyecto/datos.txt` a `student` usando `chgrp`; (4) guarda los permisos y grupo de `datos.txt` en `/lab/perm_check.txt` con `stat -c "%a %G" /lab/proyecto/datos.txt`.',
    objectives: [
      { id: 'sh-750', label: '/lab/scripts/backup.sh tiene permisos exactos 750' },
      { id: 'key-600', label: '/lab/secretos/api.key tiene permisos exactos 600' },
      { id: 'grp-student', label: '/lab/proyecto/datos.txt pertenece al grupo student' },
      { id: 'stat-saved', label: '/lab/perm_check.txt muestra 644 student' },
    ],
    hints: [
      'Aplica permisos con `chmod 750 /lab/scripts/backup.sh` y `chmod 600 /lab/secretos/api.key`.',
      'Cambia el grupo con `chgrp student /lab/proyecto/datos.txt`.',
      'Comprueba y guarda con `stat -c "%a %G" /lab/proyecto/datos.txt > /lab/perm_check.txt`.',
    ],
    setupLinux: (sim) => {
      sim.writeFile('/lab/scripts/backup.sh', '#!/usr/bin/env bash\necho ok\n', false, 0o644);
      sim.writeFile('/lab/secretos/api.key', 'SECRET-TOKEN-123\n', false, 0o644);
      sim.writeFile('/lab/proyecto/datos.txt', 'datos compartidos\n', false, 0o644);
    },
    linuxChecks: [
      {
        id: 'sh-750',
        label: '/lab/scripts/backup.sh tiene permisos exactos 750',
        checkLinux: (sim) =>
          ok('sh-750', '/lab/scripts/backup.sh tiene permisos exactos 750', ((sim.nodes.get('/lab/scripts/backup.sh')?.mode ?? 0) & 0o777) === 0o750),
      },
      {
        id: 'key-600',
        label: '/lab/secretos/api.key tiene permisos exactos 600',
        checkLinux: (sim) =>
          ok('key-600', '/lab/secretos/api.key tiene permisos exactos 600', ((sim.nodes.get('/lab/secretos/api.key')?.mode ?? 0) & 0o777) === 0o600),
      },
      {
        id: 'grp-student',
        label: '/lab/proyecto/datos.txt pertenece al grupo student',
        checkLinux: (sim) =>
          ok('grp-student', '/lab/proyecto/datos.txt pertenece al grupo student', sim.nodes.get('/lab/proyecto/datos.txt')?.gid === 'student'),
      },
      {
        id: 'stat-saved',
        label: '/lab/perm_check.txt muestra 644 student',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/perm_check.txt') ?? '';
          return ok('stat-saved', '/lab/perm_check.txt muestra 644 student', txt.includes('644') && txt.includes('student'));
        },
      },
    ],
  },
  {
    id: 'admin-basico-backups-tar-gz',
    title: 'Admin Básico: Empaquetado, listado y restauración con tar (.tar.gz)',
    track: 'lpic-101',
    lpicObjective: '103.3',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    theory: {
      summary:
        'Crear copias de seguridad comprimidas con `tar` es una tarea básica diaria. Las banderas `-c` (crear), `-t` (listar), `-x` (extraer), `-z` (gzip), `-f` (archivo) y `-C` (directorio base) cubren todo el ciclo de respaldo y restauración.',
      keyCommands: [
        { cmd: 'tar -czf archivo.tar.gz -C /origen carpeta', desc: 'Empaqueta y comprime en gzip' },
        { cmd: 'tar -tf archivo.tar.gz', desc: 'Lista el contenido sin extraerlo' },
        { cmd: 'tar -xzf archivo.tar.gz -C /destino', desc: 'Extrae el respaldo en la ruta indicada' },
      ],
    },
    mission:
      'Respalda y verifica la carpeta `/lab/web_docs`: (1) crea `/lab/backups` y `/lab/restaurado`; (2) comprime `web_docs` en `/lab/backups/web.tar.gz` usando `-C /lab`; (3) guarda el listado de su contenido en `/lab/backups/contenido.txt` con `tar -tf`; (4) extrae el archivo dentro de `/lab/restaurado`.',
    objectives: [
      { id: 'tar-created', label: '/lab/backups/web.tar.gz existe como archivo gzip' },
      { id: 'tar-listed', label: '/lab/backups/contenido.txt lista index.html y config.ini' },
      { id: 'tar-restored', label: '/lab/restaurado/web_docs/index.html ha sido extraído' },
    ],
    hints: [
      'Crea las carpetas con `mkdir -p /lab/backups /lab/restaurado`.',
      'Comprime con `tar -czf /lab/backups/web.tar.gz -C /lab web_docs` y lista con `tar -tf /lab/backups/web.tar.gz > /lab/backups/contenido.txt`.',
      'Extrae con `tar -xzf /lab/backups/web.tar.gz -C /lab/restaurado`.',
    ],
    setupLinux: (sim) => {
      sim.writeFile('/lab/web_docs/index.html', '<h1>Portal Interno</h1>\n');
      sim.writeFile('/lab/web_docs/config.ini', 'port=80\n');
    },
    linuxChecks: [
      {
        id: 'tar-created',
        label: '/lab/backups/web.tar.gz existe como archivo gzip',
        checkLinux: (sim) => {
          const node = sim.nodes.get('/lab/backups/web.tar.gz');
          return ok('tar-created', '/lab/backups/web.tar.gz existe como archivo gzip', Boolean(node && node.archiveKind === 'gzip'));
        },
      },
      {
        id: 'tar-listed',
        label: '/lab/backups/contenido.txt lista index.html y config.ini',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/backups/contenido.txt') ?? '';
          return ok('tar-listed', '/lab/backups/contenido.txt lista index.html y config.ini', txt.includes('web_docs/index.html') && txt.includes('web_docs/config.ini'));
        },
      },
      {
        id: 'tar-restored',
        label: '/lab/restaurado/web_docs/index.html ha sido extraído',
        checkLinux: (sim) =>
          ok('tar-restored', '/lab/restaurado/web_docs/index.html ha sido extraído', Boolean(sim.readFile('/lab/restaurado/web_docs/index.html'))),
      },
    ],
  },
  {
    id: 'admin-basico-entorno-alias-vars',
    title: 'Admin Básico: Variables de entorno (export), alias y ~/.bashrc',
    track: 'lpic-101',
    lpicObjective: '105.1',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    theory: {
      summary:
        'Las variables de entorno (`export`, `printenv`) y los atajos (`alias`) personalizan la shell del administrador. Para hacerlos persistentes en sesiones interactivas de Bash se añaden a `~/.bashrc`.',
      keyCommands: [
        { cmd: 'export VAR=valor && printenv VAR', desc: 'Define y consulta una variable de entorno' },
        { cmd: "alias ll='ls -la'", desc: 'Crea un atajo de comando en la sesión actual' },
        { cmd: 'echo "..." >> /home/student/.bashrc', desc: 'Persiste configuración de Bash para el usuario' },
      ],
    },
    mission:
      'Configura el entorno de shell: (1) añade `export EDITOR=nano` y `alias ll=\'ls -la\'` al final de `/home/student/.bashrc`; (2) exporta `APP_ENV=produccion` en la sesión actual y guarda `printenv APP_ENV` en `/lab/env_check.txt`; (3) registra el alias `ll=\'ls -la\'` en la sesión activa y guarda `alias > /lab/aliases.txt`.',
    objectives: [
      { id: 'bashrc-ok', label: '/home/student/.bashrc incluye EDITOR=nano y alias ll=' },
      { id: 'env-saved', label: '/lab/env_check.txt muestra produccion' },
      { id: 'alias-saved', label: 'El alias ll está activo y guardado en /lab/aliases.txt' },
    ],
    hints: [
      'Añade al perfil con `echo "export EDITOR=nano" >> /home/student/.bashrc` y `echo "alias ll=\'ls -la\'" >> /home/student/.bashrc`.',
      'Exporta con `export APP_ENV=produccion` y guarda `printenv APP_ENV > /lab/env_check.txt`.',
      'Activa el alias con `alias ll=\'ls -la\'` y exporta con `alias > /lab/aliases.txt`.',
    ],
    setupLinux: (sim) => {
      sim.writeFile('/home/student/.bashrc', '# Bash config\n');
    },
    linuxChecks: [
      {
        id: 'bashrc-ok',
        label: '/home/student/.bashrc incluye EDITOR=nano y alias ll=',
        checkLinux: (sim) => {
          const rc = sim.readFile('/home/student/.bashrc') ?? '';
          return ok('bashrc-ok', '/home/student/.bashrc incluye EDITOR=nano y alias ll=', rc.includes('EDITOR=nano') && rc.includes('alias ll='));
        },
      },
      {
        id: 'env-saved',
        label: '/lab/env_check.txt muestra produccion',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/env_check.txt') ?? '';
          return ok('env-saved', '/lab/env_check.txt muestra produccion', txt.trim() === 'produccion');
        },
      },
      {
        id: 'alias-saved',
        label: 'El alias ll está activo y guardado en /lab/aliases.txt',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/aliases.txt') ?? '';
          return ok('alias-saved', 'El alias ll está activo y guardado en /lab/aliases.txt', sim.aliases.get('ll') === 'ls -la' && txt.includes('alias ll='));
        },
      },
    ],
  },
  {
    id: 'admin-basico-hostname-hora-locale',
    title: 'Admin Básico: Nombre de equipo (hostname), fecha y configuración regional',
    track: 'lpic-101',
    lpicObjective: '107.3',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    theory: {
      summary:
        'Al aprovisionar un servidor nuevo se suele fijar su `hostname` (en memoria y en `/etc/hostname`), comprobar la fecha del sistema (`date`, `cal`) y validar la localización de idioma/caracteres (`locale`).',
      keyCommands: [
        { cmd: 'hostname <nombre>', desc: 'Cambia el nombre del equipo en ejecución' },
        { cmd: 'date && cal', desc: 'Muestra fecha/hora actual y calendario' },
        { cmd: 'locale', desc: 'Muestra las variables regionales LANG/LC_* activas' },
      ],
    },
    mission:
      'Prepara la identidad y datos regionales del servidor: (1) establece el hostname activo a `srv-oficina01` y persístelo en `/etc/hostname`; (2) guarda la salida de `date` en `/lab/fecha.txt`; (3) guarda `cal` en `/lab/calendario.txt`; (4) guarda `locale` en `/lab/locale.txt`.',
    objectives: [
      { id: 'host-set', label: 'Hostname activo y /etc/hostname configurados como srv-oficina01' },
      { id: 'date-cal', label: '/lab/fecha.txt y /lab/calendario.txt generados correctamente' },
      { id: 'locale-ok', label: '/lab/locale.txt muestra la variable LANG' },
    ],
    hints: [
      'Ejecuta `hostname srv-oficina01` y `echo srv-oficina01 > /etc/hostname`.',
      'Guarda fecha y calendario con `date > /lab/fecha.txt` y `cal > /lab/calendario.txt`.',
      'Guarda la configuración regional con `locale > /lab/locale.txt`.',
    ],
    setupLinux: (sim) => {
      sim.writeFile('/etc/hostname', 'lpic-debian\n');
    },
    linuxChecks: [
      {
        id: 'host-set',
        label: 'Hostname activo y /etc/hostname configurados como srv-oficina01',
        checkLinux: (sim) => {
          const fileHost = (sim.readFile('/etc/hostname') ?? '').trim();
          return ok('host-set', 'Hostname activo y /etc/hostname configurados como srv-oficina01', sim.hostnameVal === 'srv-oficina01' && fileHost === 'srv-oficina01');
        },
      },
      {
        id: 'date-cal',
        label: '/lab/fecha.txt y /lab/calendario.txt generados correctamente',
        checkLinux: (sim) => {
          const d = sim.readFile('/lab/fecha.txt') ?? '';
          const c = sim.readFile('/lab/calendario.txt') ?? '';
          return ok('date-cal', '/lab/fecha.txt y /lab/calendario.txt generados correctamente', (d.includes('GMT') || d.includes('2026')) && c.includes('December'));
        },
      },
      {
        id: 'locale-ok',
        label: '/lab/locale.txt muestra la variable LANG',
        checkLinux: (sim) => {
          const l = sim.readFile('/lab/locale.txt') ?? '';
          return ok('locale-ok', '/lab/locale.txt muestra la variable LANG', l.includes('LANG='));
        },
      },
    ],
  },
  {
    id: 'admin-basico-enlaces-busqueda',
    title: 'Admin Básico: Enlaces simbólicos (ln -s), rutas (which) y tamaño (du)',
    track: 'lpic-101',
    lpicObjective: '104.6',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    theory: {
      summary:
        'Los enlaces simbólicos (`ln -s`) permiten crear accesos directos estables hacia archivos o versiones; `readlink` resuelve el destino real, `which` localiza binarios en `PATH` y `du -sh` mide el espacio ocupado por un directorio.',
      keyCommands: [
        { cmd: 'ln -s <origen> <enlace>', desc: 'Crea un enlace simbólico' },
        { cmd: 'readlink -f <enlace>', desc: 'Muestra la ruta real a la que apunta' },
        { cmd: 'which <cmd> && du -sh <dir>', desc: 'Localiza ejecutables y calcula espacio usado' },
      ],
    },
    mission:
      'Organiza accesos y métricas en `/lab`: (1) crea el enlace simbólico `/lab/ultimo_reporte` apuntando a `/lab/informes/reporte_2026.txt`; (2) guarda su ruta real en `/lab/link_real.txt` usando `readlink -f`; (3) guarda la ruta del binario `grep` en `/lab/ruta_grep.txt` con `which`; (4) guarda el tamaño de `/lab/informes` en `/lab/tamano.txt` usando `du -sh`.',
    objectives: [
      { id: 'symlink-ok', label: '/lab/ultimo_reporte es un symlink hacia reporte_2026.txt' },
      { id: 'readlink-ok', label: '/lab/link_real.txt resuelve /lab/informes/reporte_2026.txt' },
      { id: 'which-du', label: '/lab/ruta_grep.txt y /lab/tamano.txt contienen salida válida' },
    ],
    hints: [
      'Crea el enlace con `ln -s /lab/informes/reporte_2026.txt /lab/ultimo_reporte`.',
      'Resuelve el enlace con `readlink -f /lab/ultimo_reporte > /lab/link_real.txt`.',
      'Guarda binario y tamaño con `which grep > /lab/ruta_grep.txt` y `du -sh /lab/informes > /lab/tamano.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/informes');
      sim.writeFile('/lab/informes/reporte_2026.txt', 'Informe anual de sistemas 2026\n');
    },
    linuxChecks: [
      {
        id: 'symlink-ok',
        label: '/lab/ultimo_reporte es un symlink hacia reporte_2026.txt',
        checkLinux: (sim) => {
          const node = sim.nodes.get('/lab/ultimo_reporte');
          return ok('symlink-ok', '/lab/ultimo_reporte es un symlink hacia reporte_2026.txt', node?.type === 'symlink' && node.target === '/lab/informes/reporte_2026.txt');
        },
      },
      {
        id: 'readlink-ok',
        label: '/lab/link_real.txt resuelve /lab/informes/reporte_2026.txt',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/link_real.txt') ?? '';
          return ok('readlink-ok', '/lab/link_real.txt resuelve /lab/informes/reporte_2026.txt', txt.trim() === '/lab/informes/reporte_2026.txt');
        },
      },
      {
        id: 'which-du',
        label: '/lab/ruta_grep.txt y /lab/tamano.txt contienen salida válida',
        checkLinux: (sim) => {
          const wg = sim.readFile('/lab/ruta_grep.txt') ?? '';
          const du = sim.readFile('/lab/tamano.txt') ?? '';
          return ok('which-du', '/lab/ruta_grep.txt y /lab/tamano.txt contienen salida válida', wg.includes('/usr/bin/grep') && du.includes('/lab/informes'));
        },
      },
    ],
  },
  {
    id: 'admin-basico-paquetes-apt',
    title: 'Admin Básico: Gestión de paquetes APT y bibliotecas dinámicas (ldd)',
    track: 'lpic-101',
    lpicObjective: '102.4',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    theory: {
      summary:
        'En Debian y Ubuntu, `apt-get update` actualiza los índices de repositorios, `apt-cache show` consulta metadatos de un paquete, `apt list --installed` muestra lo instalado y `ldd` inspecciona las bibliotecas compartidas (`.so`) de un binario.',
      keyCommands: [
        { cmd: 'apt-get update', desc: 'Actualiza el índice local de paquetes disponibles' },
        { cmd: 'apt-cache show <paquete>', desc: 'Muestra versión, arquitectura y descripción del paquete' },
        { cmd: 'ldd /bin/bash', desc: 'Lista las bibliotecas dinámicas requeridas por bash' },
      ],
    },
    mission:
      'Inspecciona paquetes y dependencias en Debian: (1) ejecuta `apt-get update > /lab/apt_update.txt`; (2) guarda la ficha de `bash` en `/lab/bash_info.txt` con `apt-cache show bash`; (3) guarda las dependencias de `/bin/bash` en `/lab/bash_libs.txt` usando `ldd`; (4) guarda los paquetes instalados en `/lab/paquetes_apt.txt` con `apt list --installed`.',
    objectives: [
      { id: 'apt-upd', label: '/lab/apt_update.txt confirma actualización de índices' },
      { id: 'apt-show', label: '/lab/bash_info.txt contiene la ficha de Package: bash' },
      { id: 'ldd-list', label: '/lab/bash_libs.txt muestra libc.so.6 y /lab/paquetes_apt.txt está generado' },
    ],
    hints: [
      'Ejecuta `apt-get update > /lab/apt_update.txt` y `apt-cache show bash > /lab/bash_info.txt`.',
      'Inspecciona bibliotecas con `ldd /bin/bash > /lab/bash_libs.txt`.',
      'Lista paquetes con `apt list --installed > /lab/paquetes_apt.txt`.',
    ],
    setupLinux: () => {},
    linuxChecks: [
      {
        id: 'apt-upd',
        label: '/lab/apt_update.txt confirma actualización de índices',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/apt_update.txt') ?? '';
          return ok('apt-upd', '/lab/apt_update.txt confirma actualización de índices', txt.includes('Reading package lists'));
        },
      },
      {
        id: 'apt-show',
        label: '/lab/bash_info.txt contiene la ficha de Package: bash',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/bash_info.txt') ?? '';
          return ok('apt-show', '/lab/bash_info.txt contiene la ficha de Package: bash', txt.includes('Package: bash'));
        },
      },
      {
        id: 'ldd-list',
        label: '/lab/bash_libs.txt muestra libc.so.6 y /lab/paquetes_apt.txt está generado',
        checkLinux: (sim) => {
          const libs = sim.readFile('/lab/bash_libs.txt') ?? '';
          const pkgs = sim.readFile('/lab/paquetes_apt.txt') ?? '';
          return ok('ldd-list', '/lab/bash_libs.txt muestra libc.so.6 y /lab/paquetes_apt.txt está generado', libs.includes('libc.so.6') && pkgs.includes('installed'));
        },
      },
    ],
  },
  {
    id: 'admin-basico-cron-tareas',
    title: 'Admin Básico: Tareas periódicas (cron) y diferidas (at / atq)',
    track: 'lpic-101',
    lpicObjective: '107.2',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    theory: {
      summary:
        'Para automatizar tareas periódicas se utilizan archivos en `/etc/cron.d/` o `crontab` (formato `min hora día mes día_sem usuario comando`), mientras que `at` y `atq` programan ejecuciones puntuales una sola vez.',
      keyCommands: [
        { cmd: 'echo "0 2 * * * root /ruta/script.sh" > /etc/cron.d/tarea', desc: 'Programa una tarea diaria a las 02:00' },
        { cmd: 'crontab -l', desc: 'Lista las tareas cron configuradas' },
        { cmd: 'at <hora> && atq', desc: 'Programa una ejecución única y consulta la cola at' },
      ],
    },
    mission:
      'Automatiza mantenimientos: (1) crea `/etc/cron.d/backup_diario` con la línea `0 2 * * * root /usr/local/bin/backup.sh`; (2) guarda la salida de `crontab -l` en `/lab/cron_activo.txt`; (3) programa una tarea diferida con `at tomorrow`; (4) guarda la cola de trabajos pendientes en `/lab/at_pendientes.txt` usando `atq`.',
    objectives: [
      { id: 'cron-saved', label: '/etc/cron.d/backup_diario programado a las 02:00' },
      { id: 'cron-listed', label: '/lab/cron_activo.txt refleja backup.sh' },
      { id: 'at-queued', label: 'Trabajo at tomorrow en cola y listado en /lab/at_pendientes.txt' },
    ],
    hints: [
      'Crea el cron con `echo "0 2 * * * root /usr/local/bin/backup.sh" > /etc/cron.d/backup_diario`.',
      'Comprueba con `crontab -l > /lab/cron_activo.txt`.',
      'Ejecuta `at tomorrow` y luego `atq > /lab/at_pendientes.txt`.',
    ],
    setupLinux: () => {},
    linuxChecks: [
      {
        id: 'cron-saved',
        label: '/etc/cron.d/backup_diario programado a las 02:00',
        checkLinux: (sim) => {
          const txt = sim.readFile('/etc/cron.d/backup_diario') ?? '';
          return ok('cron-saved', '/etc/cron.d/backup_diario programado a las 02:00', txt.includes('0 2 * * * root /usr/local/bin/backup.sh'));
        },
      },
      {
        id: 'cron-listed',
        label: '/lab/cron_activo.txt refleja backup.sh',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/cron_activo.txt') ?? '';
          return ok('cron-listed', '/lab/cron_activo.txt refleja backup.sh', txt.includes('backup.sh'));
        },
      },
      {
        id: 'at-queued',
        label: 'Trabajo at tomorrow en cola y listado en /lab/at_pendientes.txt',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/at_pendientes.txt') ?? '';
          return ok('at-queued', 'Trabajo at tomorrow en cola y listado en /lab/at_pendientes.txt', sim.atJobs.length >= 1 && txt.includes('tomorrow'));
        },
      },
    ],
  },
  {
    id: 'admin-basico-hardware-modulos',
    title: 'Admin Básico: Inventario de hardware (lspci, lsusb, lsblk) y módulos',
    track: 'lpic-101',
    lpicObjective: '101.1',
    environment: 'rocky',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    theory: {
      summary:
        'Para diagnosticar dispositivos en Linux se inspecciona el bus PCI (`lspci`), los periféricos USB (`lsusb`), los discos y particiones (`lsblk`) y los controladores cargados en el kernel (`lsmod`, `modprobe`).',
      keyCommands: [
        { cmd: 'lspci && lsusb && lsblk', desc: 'Lista hardware PCI, USB y dispositivos de bloque' },
        { cmd: 'modprobe <módulo>', desc: 'Carga un módulo del kernel y sus dependencias' },
        { cmd: 'lsmod', desc: 'Muestra los módulos del kernel cargados' },
      ],
    },
    mission:
      'Documenta el hardware de este servidor Rocky Linux: (1) guarda la lista PCI en `/lab/pci.txt`; (2) guarda los dispositivos USB en `/lab/usb.txt`; (3) guarda los discos con `lsblk > /lab/discos.txt`; (4) carga el módulo del kernel `vfat` con `modprobe` y guarda `lsmod > /lab/modulos.txt`.',
    objectives: [
      { id: 'hw-lists', label: '/lab/pci.txt, /lab/usb.txt y /lab/discos.txt generados' },
      { id: 'mod-loaded', label: 'El módulo vfat está cargado y aparece en /lab/modulos.txt' },
    ],
    hints: [
      'Genera los inventarios con `lspci > /lab/pci.txt`, `lsusb > /lab/usb.txt` y `lsblk > /lab/discos.txt`.',
      'Carga el módulo con `modprobe vfat`.',
      'Verifica los módulos cargados con `lsmod > /lab/modulos.txt`.',
    ],
    setupLinux: () => {},
    linuxChecks: [
      {
        id: 'hw-lists',
        label: '/lab/pci.txt, /lab/usb.txt y /lab/discos.txt generados',
        checkLinux: (sim) => {
          const pci = sim.readFile('/lab/pci.txt') ?? '';
          const usb = sim.readFile('/lab/usb.txt') ?? '';
          const blk = sim.readFile('/lab/discos.txt') ?? '';
          return ok(
            'hw-lists',
            '/lab/pci.txt, /lab/usb.txt y /lab/discos.txt generados',
            pci.includes('Ethernet') && usb.includes('Linux Foundation') && blk.includes('sda1')
          );
        },
      },
      {
        id: 'mod-loaded',
        label: 'El módulo vfat está cargado y aparece en /lab/modulos.txt',
        checkLinux: (sim) => {
          const mods = sim.readFile('/lab/modulos.txt') ?? '';
          return ok('mod-loaded', 'El módulo vfat está cargado y aparece en /lab/modulos.txt', sim.loadedModules.includes('vfat') && mods.includes('vfat'));
        },
      },
    ],
  },

  // =====================================================================
  // SEGURIDAD AVANZADA Y KALI LINUX (4 LABS)
  // =====================================================================
  {
    id: 'kali-recon-nmap-ufw',
    title: 'Kali Seguridad: Auditoría de puertos con Nmap y cierre con UFW',
    track: 'security',
    lpicObjective: 'Seguridad · Red',
    environment: 'kali',
    difficulty: 'Intermedio',
    estimatedMinutes: 15,
    theory: {
      summary:
        'En auditorías autorizadas con Kali Linux, `nmap -sV` identifica puertos expuestos y versiones de servicios. Tras detectar superficie innecesaria (como Telnet en texto claro o MySQL público), se endurece el host con un cortafuegos por denegación predeterminada usando `ufw`.',
      keyCommands: [
        { cmd: 'nmap -sV <host>', desc: 'Escanea puertos TCP abiertos y detecta versiones de servicio' },
        { cmd: 'ufw default deny incoming', desc: 'Bloquea por defecto todo el tráfico entrante no autorizado' },
        { cmd: 'ufw allow 22/tcp && ufw deny 23/tcp && ufw enable', desc: 'Define reglas explícitas y activa el firewall' },
      ],
    },
    mission:
      'Realiza una auditoría autorizada al host `srv-audit`: (1) ejecuta `nmap -sV srv-audit` y guarda el reporte en `/lab/nmap_report.txt`; (2) configura `ufw` con política entrante por defecto `deny`, permite únicamente `22/tcp` y `80/tcp`, deniega explícitamente `23/tcp` y `3306/tcp`, y activa `ufw`.',
    objectives: [
      { id: 'nmap-done', label: '/lab/nmap_report.txt documenta los 4 puertos descubiertos' },
      { id: 'ufw-policy', label: 'UFW está activo con política entrante por defecto deny' },
      { id: 'ufw-rules', label: 'Reglas ALLOW 22/tcp, 80/tcp y DENY 23/tcp, 3306/tcp aplicadas' },
    ],
    hints: [
      'Ejecuta `nmap -sV srv-audit > /lab/nmap_report.txt` y revisa los servicios expuestos.',
      'Aplica la política base: `ufw default deny incoming`, luego `ufw allow 22/tcp`, `ufw allow 80/tcp`, `ufw deny 23/tcp`, `ufw deny 3306/tcp`.',
      'No olvides activar el firewall al final con `ufw enable`.',
    ],
    setupLinux: (sim) => {
      sim.auditData = {
        nmapPorts: [
          { port: 22, proto: 'tcp', service: 'ssh', version: 'OpenSSH 9.2p1 Debian' },
          { port: 23, proto: 'tcp', service: 'telnet', version: 'Linux telnetd (INSECURE)' },
          { port: 80, proto: 'tcp', service: 'http', version: 'nginx 1.22.1' },
          { port: 3306, proto: 'tcp', service: 'mysql', version: 'MariaDB 10.11' },
        ],
      };
    },
    linuxChecks: [
      {
        id: 'nmap-done',
        label: '/lab/nmap_report.txt documenta los 4 puertos descubiertos',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/nmap_report.txt') ?? '';
          return ok(
            'nmap-done',
            '/lab/nmap_report.txt documenta los 4 puertos descubiertos',
            txt.includes('22/tcp') && txt.includes('23/tcp') && txt.includes('80/tcp') && txt.includes('3306/tcp')
          );
        },
      },
      {
        id: 'ufw-policy',
        label: 'UFW está activo con política entrante por defecto deny',
        checkLinux: (sim) =>
          ok('ufw-policy', 'UFW está activo con política entrante por defecto deny', sim.ufwState.enabled && sim.ufwState.defaultIncoming === 'deny'),
      },
      {
        id: 'ufw-rules',
        label: 'Reglas ALLOW 22/tcp, 80/tcp y DENY 23/tcp, 3306/tcp aplicadas',
        checkLinux: (sim) => {
          const rules = sim.ufwState.rules;
          const passed =
            rules.includes('ALLOW 22/tcp') &&
            rules.includes('ALLOW 80/tcp') &&
            rules.includes('DENY 23/tcp') &&
            rules.includes('DENY 3306/tcp');
          return ok('ufw-rules', 'Reglas ALLOW 22/tcp, 80/tcp y DENY 23/tcp, 3306/tcp aplicadas', passed);
        },
      },
    ],
  },
  {
    id: 'kali-trafico-tcpdump',
    title: 'Kali Forense: Análisis de tráfico con tcpdump y bloqueo con iptables',
    track: 'security',
    lpicObjective: 'Seguridad · Forense',
    environment: 'kali',
    difficulty: 'Intermedio',
    estimatedMinutes: 15,
    theory: {
      summary:
        'Durante un incidente de red, `tcpdump` o `tshark` permiten inspeccionar capturas `.pcap` filtrando por puerto o protocolo para localizar credenciales en texto plano o escaneos, y responder bloqueando la IP atacante en Netfilter con `iptables`.',
      keyCommands: [
        { cmd: 'tcpdump -r captura.pcap port 23', desc: 'Filtra paquetes de la captura cuyo origen/destino sea el puerto 23' },
        { cmd: 'iptables -A INPUT -s <IP> -j DROP', desc: 'Descarta todo tráfico entrante desde una IP atacante' },
        { cmd: 'iptables -L', desc: 'Lista las cadenas y reglas activas del firewall' },
      ],
    },
    mission:
      'En `/lab/captura.pcap` hay tráfico sospechoso. (1) Extrae únicamente el tráfico del puerto 23 (Telnet) usando `tcpdump -r /lab/captura.pcap port 23` y guárdalo en `/lab/telnet_trafico.txt`; (2) identifica la IP atacante que intenta conectarse por Telnet y bloquéala en `iptables` (`INPUT` con `-j DROP`); (3) exporta las reglas activas con `iptables -L > /lab/firewall_activo.txt`.',
    objectives: [
      { id: 'pcap-filtered', label: '/lab/telnet_trafico.txt contiene solo tráfico del puerto 23' },
      { id: 'iptables-drop', label: 'Regla DROP para la IP atacante añadida en iptables' },
      { id: 'iptables-saved', label: '/lab/firewall_activo.txt refleja la regla de bloqueo' },
    ],
    hints: [
      'Filtra primero: `tcpdump -r /lab/captura.pcap port 23 > /lab/telnet_trafico.txt` y léelo con `cat`.',
      'La IP atacante es `10.99.0.66`. Bloquea con `iptables -A INPUT -s 10.99.0.66 -j DROP`.',
      'Guarda la salida final con `iptables -L > /lab/firewall_activo.txt`.',
    ],
    setupLinux: (sim) => {
      sim.writeFile(
        '/lab/captura.pcap',
        [
          '12:10:01.001 IP 192.168.50.10.50112 > 172.28.0.2.80: Flags [S], length 0 (http)',
          '12:10:01.204 IP 10.99.0.66.44100 > 172.28.0.2.23: Flags [P.], length 18 USER=admin PASS=1234 (telnet)',
          '12:10:02.010 IP 192.168.50.15.51220 > 172.28.0.2.22: Flags [S], length 0 (ssh)',
          '12:10:02.450 IP 10.99.0.66.44101 > 172.28.0.2.23: Flags [P.], length 22 whoami (telnet)',
        ].join('\n') + '\n'
      );
    },
    linuxChecks: [
      {
        id: 'pcap-filtered',
        label: '/lab/telnet_trafico.txt contiene solo tráfico del puerto 23',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/telnet_trafico.txt') ?? '';
          return ok(
            'pcap-filtered',
            '/lab/telnet_trafico.txt contiene solo tráfico del puerto 23',
            txt.includes('10.99.0.66') && txt.includes('.23') && !txt.includes('.80')
          );
        },
      },
      {
        id: 'iptables-drop',
        label: 'Regla DROP para la IP atacante añadida en iptables',
        checkLinux: (sim) =>
          ok(
            'iptables-drop',
            'Regla DROP para la IP atacante añadida en iptables',
            sim.firewallRules.some((r) => r.includes('10.99.0.66') && r.includes('DROP'))
          ),
      },
      {
        id: 'iptables-saved',
        label: '/lab/firewall_activo.txt refleja la regla de bloqueo',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/firewall_activo.txt') ?? '';
          return ok('iptables-saved', '/lab/firewall_activo.txt refleja la regla de bloqueo', txt.includes('10.99.0.66') && txt.includes('DROP'));
        },
      },
    ],
  },
  {
    id: 'kali-web-gobuster-nikto',
    title: 'Kali Pentesting Web: Enumeración con Gobuster, Nikto y remediación',
    track: 'security',
    lpicObjective: 'Seguridad · Web',
    environment: 'kali',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    theory: {
      summary:
        'En pruebas de seguridad web autorizadas con Kali, `gobuster` descubre rutas o archivos sensibles expuestos mediante diccionario, y `nikto` detecta cabeceras de seguridad ausentes o ficheros peligrosos. El ciclo completo concluye remediando los hallazgos en `/var/www/html`.',
      keyCommands: [
        { cmd: 'gobuster dir -u http://srv-web -w /lab/wordlist.txt', desc: 'Enumera directorios y archivos expuestos en un servidor web' },
        { cmd: 'nikto -h http://srv-web', desc: 'Escanea vulnerabilidades y malas configuraciones HTTP' },
        { cmd: 'rm /var/www/html/backup.env && chmod 0640 /var/www/html/config.php', desc: 'Elimina secretos expuestos y restringe permisos' },
      ],
    },
    mission:
      'Audita el servidor interno `http://srv-web` y corrige los fallos locales: (1) enumera rutas con `gobuster dir -u http://srv-web -w /lab/wordlist.txt > /lab/rutas_web.txt`; (2) ejecuta `nikto -h http://srv-web > /lab/nikto_report.txt`; (3) elimina el archivo de secretos expuesto `/var/www/html/backup.env`; (4) restringe permisos de `/var/www/html/config.php` a `0640`.',
    objectives: [
      { id: 'gobuster-ok', label: '/lab/rutas_web.txt identifica rutas expuestas como /admin y /backup.env' },
      { id: 'nikto-ok', label: '/lab/nikto_report.txt contiene el escaneo HTTP de Nikto' },
      { id: 'remediated', label: '/var/www/html/backup.env eliminado y config.php con permisos 0640' },
    ],
    hints: [
      'Ejecuta `gobuster dir -u http://srv-web -w /lab/wordlist.txt > /lab/rutas_web.txt`.',
      'Ejecuta `nikto -h http://srv-web > /lab/nikto_report.txt`.',
      'Remedia con `rm /var/www/html/backup.env` y `chmod 0640 /var/www/html/config.php`.',
    ],
    setupLinux: (sim) => {
      sim.writeFile('/lab/wordlist.txt', 'admin\nlogin\nbackup.env\nassets\nstatus\n');
      sim.ensureDir('/var/www/html');
      sim.writeFile('/var/www/html/backup.env', 'DB_PASS=SuperSecret123!\n', false, 0o644);
      sim.writeFile('/var/www/html/config.php', '<?php $db="prod"; ?>\n', false, 0o644);
      sim.auditData = {
        webPaths: [
          { path: '/admin', status: 200 },
          { path: '/login', status: 200 },
          { path: '/backup.env', status: 200 },
        ],
        niktoFindings: [
          '+ Server: Apache/2.4.54 (Debian)',
          '+ /backup.env: Sensitive environment file exposed publicly.',
          '+ X-Frame-Options header is not present.',
        ],
      };
    },
    linuxChecks: [
      {
        id: 'gobuster-ok',
        label: '/lab/rutas_web.txt identifica rutas expuestas como /admin y /backup.env',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/rutas_web.txt') ?? '';
          return ok('gobuster-ok', '/lab/rutas_web.txt identifica rutas expuestas como /admin y /backup.env', txt.includes('/admin') && txt.includes('/backup.env'));
        },
      },
      {
        id: 'nikto-ok',
        label: '/lab/nikto_report.txt contiene el escaneo HTTP de Nikto',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/nikto_report.txt') ?? '';
          return ok('nikto-ok', '/lab/nikto_report.txt contiene el escaneo HTTP de Nikto', txt.includes('Target Host') && txt.includes('X-Frame-Options'));
        },
      },
      {
        id: 'remediated',
        label: '/var/www/html/backup.env eliminado y config.php con permisos 0640',
        checkLinux: (sim) => {
          const removed = !sim.nodes.has('/var/www/html/backup.env');
          const mode = (sim.nodes.get('/var/www/html/config.php')?.mode ?? 0) & 0o777;
          return ok('remediated', '/var/www/html/backup.env eliminado y config.php con permisos 0640', removed && mode === 0o640);
        },
      },
    ],
  },
  {
    id: 'kali-hardening-ssh-lynis-f2b',
    title: 'Kali Hardening: SSH seguro, Fail2Ban y auditoría Lynis sin avisos',
    track: 'security',
    lpicObjective: 'Seguridad · Hardening',
    environment: 'kali',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    theory: {
      summary:
        'Un servidor seguro debe deshabilitar el login directo de `root` y la autenticación por contraseña en SSH, proteger las claves privadas con `0600`, generar llaves Ed25519 (`ssh-keygen`), bloquear atacantes con `fail2ban-client` y validar todo el endurecimiento con `lynis audit system`.',
      keyCommands: [
        { cmd: "sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config", desc: 'Deshabilita acceso directo de root por SSH' },
        { cmd: 'ssh-keygen -t ed25519 -f /home/student/.ssh/id_ed25519', desc: 'Genera par de claves Ed25519 para autenticación sin contraseña' },
        { cmd: 'fail2ban-client set sshd banip <IP> && lynis audit system', desc: 'Banea IP atacante y audita el índice de hardening' },
      ],
    },
    mission:
      'Endurece el servidor frente a intrusiones: (1) modifica `/etc/ssh/sshd_config` para fijar `PermitRootLogin no` y `PasswordAuthentication no`; (2) corrige los permisos inseguros de `/etc/ssh/ssh_host_ed25519_key` a `0600`; (3) genera un par de claves SSH en `/home/student/.ssh/id_ed25519`; (4) banea la IP `203.0.113.77` en `fail2ban-client` (`sshd`) y activa `ufw enable`; (5) ejecuta `lynis audit system > /lab/lynis_final.txt` sin ningún `[WARNING]`.',
    objectives: [
      { id: 'sshd-hardened', label: 'sshd_config tiene PermitRootLogin no y PasswordAuthentication no' },
      { id: 'ssh-keys', label: 'ssh_host_ed25519_key en 0600 e id_ed25519 generada' },
      { id: 'fw-f2b', label: 'UFW activo y 203.0.113.77 baneada en Fail2Ban' },
      { id: 'lynis-clean', label: '/lab/lynis_final.txt generado con índice limpio y 0 [WARNING]' },
    ],
    hints: [
      'Aplica `sed -i -e "s/PermitRootLogin yes/PermitRootLogin no/" -e "s/PasswordAuthentication yes/PasswordAuthentication no/" /etc/ssh/sshd_config`.',
      'Fija permisos con `chmod 0600 /etc/ssh/ssh_host_ed25519_key` y genera clave con `ssh-keygen -t ed25519 -f /home/student/.ssh/id_ed25519`.',
      'Ejecuta `fail2ban-client set sshd banip 203.0.113.77`, `ufw enable` y finalmente `lynis audit system > /lab/lynis_final.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/etc/ssh');
      sim.ensureDir('/home/student/.ssh');
      sim.writeFile('/etc/ssh/sshd_config', 'Port 22\nPermitRootLogin yes\nPasswordAuthentication yes\n');
      sim.writeFile('/etc/ssh/ssh_host_ed25519_key', 'HOST-PRIVATE-KEY\n', false, 0o666);
    },
    linuxChecks: [
      {
        id: 'sshd-hardened',
        label: 'sshd_config tiene PermitRootLogin no y PasswordAuthentication no',
        checkLinux: (sim) => {
          const cfg = sim.readFile('/etc/ssh/sshd_config') ?? '';
          return ok(
            'sshd-hardened',
            'sshd_config tiene PermitRootLogin no y PasswordAuthentication no',
            /PermitRootLogin\s+no/i.test(cfg) && /PasswordAuthentication\s+no/i.test(cfg)
          );
        },
      },
      {
        id: 'ssh-keys',
        label: 'ssh_host_ed25519_key en 0600 e id_ed25519 generada',
        checkLinux: (sim) => {
          const mode = (sim.nodes.get('/etc/ssh/ssh_host_ed25519_key')?.mode ?? 0) & 0o777;
          const hasKeys =
            sim.nodes.has('/home/student/.ssh/id_ed25519') &&
            sim.nodes.has('/home/student/.ssh/id_ed25519.pub');
          return ok('ssh-keys', 'ssh_host_ed25519_key en 0600 e id_ed25519 generada', mode === 0o600 && hasKeys);
        },
      },
      {
        id: 'fw-f2b',
        label: 'UFW activo y 203.0.113.77 baneada en Fail2Ban',
        checkLinux: (sim) =>
          ok(
            'fw-f2b',
            'UFW activo y 203.0.113.77 baneada en Fail2Ban',
            sim.ufwState.enabled && sim.bannedIps.includes('203.0.113.77')
          ),
      },
      {
        id: 'lynis-clean',
        label: '/lab/lynis_final.txt generado con índice limpio y 0 [WARNING]',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/lynis_final.txt') ?? '';
          return ok(
            'lynis-clean',
            '/lab/lynis_final.txt generado con índice limpio y 0 [WARNING]',
            txt.includes('Hardening index') && !txt.includes('[WARNING]')
          );
        },
      },
    ],
  },
  {
    id: 'kali-entorno-paquetes-servicios',
    title: 'Kali Entorno: Repositorios, herramientas de auditoría y servicios',
    track: 'security',
    lpicObjective: 'Kali · Entorno',
    environment: 'kali',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    theory: {
      summary:
        'Para trabajar con soltura en Kali Linux debes verificar tus repositorios (`kali-rolling` en `/etc/apt/sources.list`), actualizar índices con `apt-get update`, localizar binarios de auditoría (`which`) y comprobar el estado de servicios como `sshd` con `systemctl`.',
      keyCommands: [
        { cmd: 'cat /etc/apt/sources.list && apt-get update', desc: 'Verifica los repositorios oficiales y actualiza índices' },
        { cmd: 'which nmap && which openssl', desc: 'Comprueba rutas de binarios instalados en PATH' },
        { cmd: 'systemctl status sshd', desc: 'Verifica el estado del servicio SSH' },
      ],
    },
    mission:
      'Valida el entorno base de Kali Linux: (1) guarda `/etc/apt/sources.list` en `/lab/repos_kali.txt`; (2) ejecuta `apt-get update > /lab/kali_update.txt`; (3) guarda las rutas de `nmap` y `openssl` en `/lab/tool_nmap.txt` y `/lab/tool_openssl.txt` usando `which`; (4) guarda `systemctl status sshd > /lab/sshd_status.txt`.',
    objectives: [
      { id: 'kali-repos', label: '/lab/repos_kali.txt y /lab/kali_update.txt verificados' },
      { id: 'kali-tools', label: '/lab/tool_nmap.txt y /lab/tool_openssl.txt localizan los binarios' },
      { id: 'kali-sshd', label: '/lab/sshd_status.txt confirma sshd active (running)' },
    ],
    hints: [
      'Guarda repositorios y actualiza con `cat /etc/apt/sources.list > /lab/repos_kali.txt` y `apt-get update > /lab/kali_update.txt`.',
      'Comprueba herramientas con `which nmap > /lab/tool_nmap.txt` y `which openssl > /lab/tool_openssl.txt`.',
      'Verifica SSH con `systemctl status sshd > /lab/sshd_status.txt`.',
    ],
    setupLinux: (sim) => {
      sim.writeFile('/etc/apt/sources.list', 'deb http://http.kali.org/kali kali-rolling main contrib non-free\n');
    },
    linuxChecks: [
      {
        id: 'kali-repos',
        label: '/lab/repos_kali.txt y /lab/kali_update.txt verificados',
        checkLinux: (sim) => {
          const repos = sim.readFile('/lab/repos_kali.txt') ?? '';
          const upd = sim.readFile('/lab/kali_update.txt') ?? '';
          return ok('kali-repos', '/lab/repos_kali.txt y /lab/kali_update.txt verificados', repos.includes('kali-rolling') && upd.includes('Reading package lists'));
        },
      },
      {
        id: 'kali-tools',
        label: '/lab/tool_nmap.txt y /lab/tool_openssl.txt localizan los binarios',
        checkLinux: (sim) => {
          const n = sim.readFile('/lab/tool_nmap.txt') ?? '';
          const o = sim.readFile('/lab/tool_openssl.txt') ?? '';
          return ok('kali-tools', '/lab/tool_nmap.txt y /lab/tool_openssl.txt localizan los binarios', n.includes('/usr/bin/nmap') && o.includes('/usr/bin/openssl'));
        },
      },
      {
        id: 'kali-sshd',
        label: '/lab/sshd_status.txt confirma sshd active (running)',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/sshd_status.txt') ?? '';
          return ok('kali-sshd', '/lab/sshd_status.txt confirma sshd active (running)', txt.includes('active (running)'));
        },
      },
    ],
  },
  {
    id: 'kali-defensa-wifi-bluetooth',
    title: 'Kali Defensa Inalámbrica: Auditoría Wi-Fi/Bluetooth y bloqueo con rfkill',
    track: 'security',
    lpicObjective: 'Kali · Inalámbrico',
    environment: 'kali',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    theory: {
      summary:
        'Desde una perspectiva defensiva (Blue Team), auditar qué redes abiertas o sin cifrado existen alrededor (`nmcli device wifi list`) y desactivar radios innecesarias como Bluetooth mediante `rfkill` y `systemctl` reduce de inmediato la superficie de ataque físico.',
      keyCommands: [
        { cmd: 'nmcli device wifi list', desc: 'Audita redes inalámbricas cercanas y su cifrado (WPA2 vs abierto)' },
        { cmd: 'bluetoothctl show && rfkill list', desc: 'Inspecciona el controlador Bluetooth y el estado de bloqueo de radios' },
        { cmd: 'rfkill block bluetooth && systemctl stop bluetooth && systemctl disable bluetooth', desc: 'Bloquea y deshabilita la radio Bluetooth' },
      ],
    },
    mission:
      'Realiza un endurecimiento inalámbrico defensivo: (1) audita las redes Wi-Fi visibles guardando `nmcli device wifi list > /lab/auditoria_wifi.txt`; (2) inspecciona el adaptador Bluetooth con `bluetoothctl show > /lab/bt_inicial.txt`; (3) bloquea la radio Bluetooth con `rfkill block bluetooth`, detén y deshabilita el servicio `bluetooth` con `systemctl`; (4) guarda el estado final de las radios en `/lab/radios_hardened.txt` usando `rfkill list`.',
    objectives: [
      { id: 'wifi-audited', label: '/lab/auditoria_wifi.txt documenta redes como Invitados_WiFi' },
      { id: 'bt-inspected', label: '/lab/bt_inicial.txt muestra la información del Controller Bluetooth' },
      { id: 'bt-hardened', label: 'Bluetooth bloqueado por rfkill, servicio detenido y deshabilitado' },
      { id: 'rfkill-saved', label: '/lab/radios_hardened.txt refleja Soft blocked: yes' },
    ],
    hints: [
      'Audita primero con `nmcli device wifi list > /lab/auditoria_wifi.txt` y `bluetoothctl show > /lab/bt_inicial.txt`.',
      'Desactiva Bluetooth con `rfkill block bluetooth`, `systemctl stop bluetooth` y `systemctl disable bluetooth`.',
      'Documenta el estado final con `rfkill list > /lab/radios_hardened.txt`.',
    ],
    setupLinux: (sim) => {
      sim.rfkillBlocked.bluetooth = false;
      sim.services.set('bluetooth', { active: true, enabled: true });
    },
    linuxChecks: [
      {
        id: 'wifi-audited',
        label: '/lab/auditoria_wifi.txt documenta redes como Invitados_WiFi',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/auditoria_wifi.txt') ?? '';
          return ok('wifi-audited', '/lab/auditoria_wifi.txt documenta redes como Invitados_WiFi', txt.includes('Invitados_WiFi') && txt.includes('Oficina_Corp'));
        },
      },
      {
        id: 'bt-inspected',
        label: '/lab/bt_inicial.txt muestra la información del Controller Bluetooth',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/bt_inicial.txt') ?? '';
          return ok('bt-inspected', '/lab/bt_inicial.txt muestra la información del Controller Bluetooth', txt.includes('Controller'));
        },
      },
      {
        id: 'bt-hardened',
        label: 'Bluetooth bloqueado por rfkill, servicio detenido y deshabilitado',
        checkLinux: (sim) => {
          const svc = sim.services.get('bluetooth');
          return ok('bt-hardened', 'Bluetooth bloqueado por rfkill, servicio detenido y deshabilitado', sim.rfkillBlocked.bluetooth && Boolean(svc && !svc.active && !svc.enabled));
        },
      },
      {
        id: 'rfkill-saved',
        label: '/lab/radios_hardened.txt refleja Soft blocked: yes',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/radios_hardened.txt') ?? '';
          return ok('rfkill-saved', '/lab/radios_hardened.txt refleja Soft blocked: yes', txt.includes('Soft blocked: yes'));
        },
      },
    ],
  },
  {
    id: 'kali-tls-certificados-openssl',
    title: 'Kali Criptografía: Inspección TLS con OpenSSL y protocolos seguros',
    track: 'security',
    lpicObjective: 'Kali · TLS/Cifrado',
    environment: 'kali',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    theory: {
      summary:
        'Verificar certificados X.509 (`openssl x509`) y retirar protocolos obsoletos como TLSv1.0/1.1 en favor de TLSv1.2 y TLSv1.3 previene ataques de degradación sobre tráfico HTTPS.',
      keyCommands: [
        { cmd: 'openssl x509 -in cert.crt -noout -dates -subject', desc: 'Extrae sujeto y fechas de validez de un certificado TLS' },
        { cmd: "sed -i 's/TLSv1 TLSv1.1 TLSv1.2/TLSv1.2 TLSv1.3/' archivo", desc: 'Actualiza protocolos TLS permitidos en configuración' },
        { cmd: 'grep ssl_protocols /etc/nginx/ssl.conf', desc: 'Verifica los protocolos resultantes' },
      ],
    },
    mission:
      'Audita el certificado y endurece la configuración TLS de Nginx: (1) extrae fechas y sujeto de `/lab/certs/server.crt` con `openssl x509 -in /lab/certs/server.crt -noout -dates -subject > /lab/cert_info.txt`; (2) edita `/etc/nginx/ssl.conf` reemplazando `TLSv1 TLSv1.1 TLSv1.2` por `TLSv1.2 TLSv1.3`; (3) guarda la línea resultante en `/lab/tls_verificado.txt` con `grep ssl_protocols /etc/nginx/ssl.conf`.',
    objectives: [
      { id: 'cert-read', label: '/lab/cert_info.txt contiene subject= y notAfter=' },
      { id: 'ssl-updated', label: '/etc/nginx/ssl.conf solo permite TLSv1.2 TLSv1.3' },
      { id: 'tls-saved', label: '/lab/tls_verificado.txt confirma TLSv1.3' },
    ],
    hints: [
      'Inspecciona el certificado con `openssl x509 -in /lab/certs/server.crt -noout -dates -subject > /lab/cert_info.txt`.',
      'Actualiza la configuración con `sed -i "s/TLSv1 TLSv1.1 TLSv1.2/TLSv1.2 TLSv1.3/" /etc/nginx/ssl.conf`.',
      'Verifica con `grep ssl_protocols /etc/nginx/ssl.conf > /lab/tls_verificado.txt`.',
    ],
    setupLinux: (sim) => {
      sim.writeFile(
        '/lab/certs/server.crt',
        '-----BEGIN CERTIFICATE-----\nSubject: CN = intranet.empresa.local\nNot Before: Jan  1 00:00:00 2025 GMT\nNot After: Dec 31 23:59:59 2026 GMT\n-----END CERTIFICATE-----\n'
      );
      sim.writeFile(
        '/etc/nginx/ssl.conf',
        'ssl_protocols TLSv1 TLSv1.1 TLSv1.2;\nssl_prefer_server_ciphers on;\n'
      );
    },
    linuxChecks: [
      {
        id: 'cert-read',
        label: '/lab/cert_info.txt contiene subject= y notAfter=',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/cert_info.txt') ?? '';
          return ok('cert-read', '/lab/cert_info.txt contiene subject= y notAfter=', txt.includes('subject=') && txt.includes('notAfter='));
        },
      },
      {
        id: 'ssl-updated',
        label: '/etc/nginx/ssl.conf solo permite TLSv1.2 TLSv1.3',
        checkLinux: (sim) => {
          const cfg = sim.readFile('/etc/nginx/ssl.conf') ?? '';
          return ok('ssl-updated', '/etc/nginx/ssl.conf solo permite TLSv1.2 TLSv1.3', cfg.includes('TLSv1.2 TLSv1.3') && !cfg.includes('TLSv1 ') && !cfg.includes('TLSv1.1'));
        },
      },
      {
        id: 'tls-saved',
        label: '/lab/tls_verificado.txt confirma TLSv1.3',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/tls_verificado.txt') ?? '';
          return ok('tls-saved', '/lab/tls_verificado.txt confirma TLSv1.3', txt.includes('TLSv1.3'));
        },
      },
    ],
  },
  {
    id: 'kali-forense-integridad-suid',
    title: 'Kali Forense: Hashes SHA-256, binarios SUID sospechosos y logs SSH',
    track: 'security',
    lpicObjective: 'Kali · Forense',
    environment: 'kali',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    theory: {
      summary:
        'En respuesta a incidentes se calculan hashes SHA-256 (`sha256sum`) para preservar integridad, se buscan binarios con bit SUID no autorizado (`find ... -perm -4000`) que puedan permitir escalada local y se revisan intentos fallidos en `/var/log/auth.log`.',
      keyCommands: [
        { cmd: 'sha256sum /lab/binarios/* > /lab/hashes.sha256', desc: 'Genera huellas criptográficas de integridad' },
        { cmd: 'find /lab/binarios -type f -perm -4000', desc: 'Detecta archivos regulares con bit SUID activo' },
        { cmd: 'chmod u-s <archivo>', desc: 'Retira el bit especial SUID de un binario' },
      ],
    },
    mission:
      'Investiga y limpia una posible intrusión local: (1) genera los hashes de `/lab/binarios/*` en `/lab/hashes.sha256` con `sha256sum`; (2) localiza los binarios con bit SUID en `/lab/binarios` y guarda la lista en `/lab/suid_hallados.txt`; (3) retira el bit SUID no autorizado de `/lab/binarios/util_backup` (`chmod u-s`); (4) extrae todas las líneas `"Failed password"` de `/var/log/auth.log` en `/lab/ssh_alertas.txt`.',
    objectives: [
      { id: 'hashes-ok', label: '/lab/hashes.sha256 contiene los hashes de app_srv y util_backup' },
      { id: 'suid-found', label: '/lab/suid_hallados.txt detecta /lab/binarios/util_backup' },
      { id: 'suid-removed', label: 'El bit SUID fue eliminado de /lab/binarios/util_backup' },
      { id: 'auth-alerts', label: '/lab/ssh_alertas.txt recoge los fallos SSH de 198.51.100.44' },
    ],
    hints: [
      'Genera hashes con `sha256sum /lab/binarios/* > /lab/hashes.sha256`.',
      'Busca SUID con `find /lab/binarios -type f -perm -4000 > /lab/suid_hallados.txt` y retíralo con `chmod u-s /lab/binarios/util_backup`.',
      'Filtra alertas con `grep "Failed password" /var/log/auth.log > /lab/ssh_alertas.txt`.',
    ],
    setupLinux: (sim) => {
      sim.writeFile('/lab/binarios/app_srv', 'ELF-APP-BINARY\n', false, 0o755);
      sim.writeFile('/lab/binarios/util_backup', 'ELF-SUID-TOOL\n', false, 0o4755);
      sim.writeFile(
        '/var/log/auth.log',
        [
          'Dec 16 12:15:01 kali-lab sshd[301]: Accepted publickey for student from 10.0.0.15 port 52010 ssh2',
          'Dec 16 12:16:12 kali-lab sshd[302]: Failed password for root from 198.51.100.44 port 41102 ssh2',
          'Dec 16 12:16:15 kali-lab sshd[303]: Failed password for admin from 198.51.100.44 port 41109 ssh2',
        ].join('\n') + '\n'
      );
    },
    linuxChecks: [
      {
        id: 'hashes-ok',
        label: '/lab/hashes.sha256 contiene los hashes de app_srv y util_backup',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/hashes.sha256') ?? '';
          return ok('hashes-ok', '/lab/hashes.sha256 contiene los hashes de app_srv y util_backup', txt.includes('app_srv') && txt.includes('util_backup'));
        },
      },
      {
        id: 'suid-found',
        label: '/lab/suid_hallados.txt detecta /lab/binarios/util_backup',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/suid_hallados.txt') ?? '';
          return ok('suid-found', '/lab/suid_hallados.txt detecta /lab/binarios/util_backup', txt.includes('/lab/binarios/util_backup'));
        },
      },
      {
        id: 'suid-removed',
        label: 'El bit SUID fue eliminado de /lab/binarios/util_backup',
        checkLinux: (sim) => {
          const mode = sim.nodes.get('/lab/binarios/util_backup')?.mode ?? 0;
          return ok('suid-removed', 'El bit SUID fue eliminado de /lab/binarios/util_backup', (mode & 0o4000) === 0);
        },
      },
      {
        id: 'auth-alerts',
        label: '/lab/ssh_alertas.txt recoge los fallos SSH de 198.51.100.44',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/ssh_alertas.txt') ?? '';
          return ok('auth-alerts', '/lab/ssh_alertas.txt recoge los fallos SSH de 198.51.100.44', txt.includes('198.51.100.44') && !txt.includes('Accepted'));
        },
      },
    ],
  },
  {
    id: 'kali-blueteam-red-dns-fw',
    title: 'Kali Blue Team: Puertos locales (ss/lsof), DNS/WHOIS y firewall UFW',
    track: 'security',
    lpicObjective: 'Kali · Blue Team',
    environment: 'kali',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    theory: {
      summary:
        'Un perfil Blue Team en Kali combina la revisión de sockets en escucha (`ss -tulnp`, `lsof -i`), la validación de registros externos (`dig`, `whois`) y el cierre del perímetro del host con `ufw` permitiendo únicamente los puertos estrictamente necesarios.',
      keyCommands: [
        { cmd: 'ss -tulnp && lsof -i', desc: 'Lista sockets TCP/UDP a la escucha y procesos dueños' },
        { cmd: 'dig <dominio> && whois <dominio>', desc: 'Consulta registros DNS y titularidad de dominio' },
        { cmd: 'ufw default deny incoming && ufw allow 22/tcp && ufw allow 443/tcp && ufw enable', desc: 'Aplica firewall restrictivo solo para SSH y HTTPS' },
      ],
    },
    mission:
      'Ejecuta un chequeo Blue Team completo: (1) guarda los puertos locales en `/lab/puertos_locales.txt` (`ss -tulnp`) y `/lab/sockets_abiertos.txt` (`lsof -i`); (2) consulta DNS y registro de `empresa.local` en `/lab/dns_info.txt` (`dig`) y `/lab/whois_info.txt` (`whois`); (3) configura `ufw` con política entrante `deny`, permite solo `22/tcp` y `443/tcp`, activa el firewall y guarda `ufw status > /lab/ufw_estado.txt`.',
    objectives: [
      { id: 'sockets-ok', label: '/lab/puertos_locales.txt y /lab/sockets_abiertos.txt muestran LISTEN' },
      { id: 'dns-whois', label: '/lab/dns_info.txt y /lab/whois_info.txt recogen datos de empresa.local' },
      { id: 'ufw-strict', label: 'UFW activo con deny entrante y solo 22/tcp + 443/tcp permitidos' },
    ],
    hints: [
      'Lista puertos con `ss -tulnp > /lab/puertos_locales.txt` y `lsof -i > /lab/sockets_abiertos.txt`.',
      'Consulta dominio con `dig empresa.local > /lab/dns_info.txt` y `whois empresa.local > /lab/whois_info.txt`.',
      'Aplica firewall con `ufw default deny incoming`, `ufw allow 22/tcp`, `ufw allow 443/tcp`, `ufw enable` y `ufw status > /lab/ufw_estado.txt`.',
    ],
    setupLinux: (sim) => {
      sim.writeFile('/etc/hosts', '127.0.0.1 localhost\n10.20.30.40 empresa.local\n');
    },
    linuxChecks: [
      {
        id: 'sockets-ok',
        label: '/lab/puertos_locales.txt y /lab/sockets_abiertos.txt muestran LISTEN',
        checkLinux: (sim) => {
          const ssTxt = sim.readFile('/lab/puertos_locales.txt') ?? '';
          const lsofTxt = sim.readFile('/lab/sockets_abiertos.txt') ?? '';
          return ok('sockets-ok', '/lab/puertos_locales.txt y /lab/sockets_abiertos.txt muestran LISTEN', ssTxt.includes('LISTEN') && lsofTxt.includes('LISTEN'));
        },
      },
      {
        id: 'dns-whois',
        label: '/lab/dns_info.txt y /lab/whois_info.txt recogen datos de empresa.local',
        checkLinux: (sim) => {
          const digTxt = sim.readFile('/lab/dns_info.txt') ?? '';
          const whoTxt = sim.readFile('/lab/whois_info.txt') ?? '';
          return ok('dns-whois', '/lab/dns_info.txt y /lab/whois_info.txt recogen datos de empresa.local', digTxt.includes('empresa.local') && whoTxt.includes('EMPRESA.LOCAL'));
        },
      },
      {
        id: 'ufw-strict',
        label: 'UFW activo con deny entrante y solo 22/tcp + 443/tcp permitidos',
        checkLinux: (sim) => {
          const stTxt = sim.readFile('/lab/ufw_estado.txt') ?? '';
          const rules = sim.ufwState.rules;
          return ok(
            'ufw-strict',
            'UFW activo con deny entrante y solo 22/tcp + 443/tcp permitidos',
            sim.ufwState.enabled &&
              sim.ufwState.defaultIncoming === 'deny' &&
              rules.includes('ALLOW 22/tcp') &&
              rules.includes('ALLOW 443/tcp') &&
              stTxt.includes('Status: active')
          );
        },
      },
    ],
  },
];
