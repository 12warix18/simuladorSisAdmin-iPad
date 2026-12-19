import type { LinuxSimulator } from '../engines/linuxSim';
import { runPythonScript } from '../engines/pythonRunner';
import type { LabCheckResult, LabSummary } from '../types';

export interface WebLabCheck {
  id: string;
  label: string;
  checkLinux?: (sim: LinuxSimulator) => Promise<LabCheckResult> | LabCheckResult;
}

export interface WebLabDefinition extends LabSummary {
  setupLinux?: (sim: LinuxSimulator) => void;
  linuxChecks?: WebLabCheck[];
}

function ok(id: string, label: string, passed: boolean, detail?: string): LabCheckResult {
  return { id, label, passed, detail: passed ? 'Correcto' : (detail ?? 'Condición no cumplida') };
}

export const LINUX_LABS: WebLabDefinition[] = [
  {
    id: 'lpic-103-pipes',
    title: 'LPIC 103.2: Procesamiento de texto con grep, awk y sort',
    track: 'lpic-101',
    lpicObjective: '103.2',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    theory: {
      summary:
        'En el examen LPIC-101 (objetivo 103.2) es fundamental encadenar filtros de texto mediante tuberías (|). Comandos como grep, cut, awk, sort y uniq permiten extraer métricas de logs del sistema al instante.',
      keyCommands: [
        { cmd: 'grep "PATRON" archivo', desc: 'Filtra líneas que coinciden con un patrón' },
        { cmd: 'awk \'{print $NF}\'', desc: 'Imprime el último campo de cada línea' },
        { cmd: 'sort | uniq -c | sort -nr', desc: 'Agrupa, cuenta ocurrencias y ordena descendente' },
      ],
    },
    mission:
      'En `/lab/auth.log` hay registros de acceso SSH. Analiza el archivo para: (1) guardar todas las líneas con "Failed password" en `/lab/failed.log`, y (2) generar en `/lab/top_ips.txt` las IPs atacantes ordenadas de mayor a menor frecuencia (formato `conteo IP`, usando `uniq -c`).',
    objectives: [
      { id: 'failed-file', label: 'Crear /lab/failed.log solo con las líneas "Failed password"' },
      { id: 'top-ips', label: 'Crear /lab/top_ips.txt con el conteo de IPs atacantes (mayor a menor)' },
    ],
    hints: [
      'Inspecciona el archivo con `cat /lab/auth.log` para ver en qué columna aparece la IP.',
      'Para extraer las líneas fallidas: `grep "Failed password" /lab/auth.log > /lab/failed.log`.',
      'Usa `grep -oE \'([0-9]{1,3}\\.){3}[0-9]{1,3}\' /lab/failed.log | sort | uniq -c | sort -nr > /lab/top_ips.txt`.',
    ],
    setupLinux: (sim) => {
      sim.writeFile(
        '/lab/auth.log',
        [
          'Dec 14 08:01:02 srv sshd[101]: Accepted password for admin from 10.0.0.5 port 51200 ssh2',
          'Dec 14 08:01:15 srv sshd[102]: Failed password for root from 192.168.1.50 port 44112 ssh2',
          'Dec 14 08:01:18 srv sshd[103]: Failed password for root from 192.168.1.50 port 44113 ssh2',
          'Dec 14 08:02:01 srv sshd[104]: Failed password for invalid user test from 172.16.0.99 port 33210 ssh2',
          'Dec 14 08:02:10 srv sshd[105]: Failed password for root from 192.168.1.50 port 44119 ssh2',
          'Dec 14 08:03:45 srv sshd[106]: Accepted publickey for deploy from 10.0.0.8 port 60122 ssh2',
          'Dec 14 08:04:00 srv sshd[107]: Failed password for admin from 203.0.113.10 port 55001 ssh2',
          'Dec 14 08:04:12 srv sshd[108]: Failed password for admin from 172.16.0.99 port 33215 ssh2',
        ].join('\n') + '\n'
      );
    },
    linuxChecks: [
      {
        id: 'failed-file',
        label: 'Crear /lab/failed.log solo con las líneas "Failed password"',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/failed.log') ?? '';
          const lines = txt.trim().split('\n').filter(Boolean);
          return ok('failed-file', 'Crear /lab/failed.log solo con las líneas "Failed password"', lines.length === 6 && !txt.includes('Accepted'));
        },
      },
      {
        id: 'top-ips',
        label: 'Crear /lab/top_ips.txt con el conteo de IPs atacantes (mayor a menor)',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/top_ips.txt') ?? '';
          const first = txt.trim().split('\n')[0] ?? '';
          return ok('top-ips', 'Crear /lab/top_ips.txt con el conteo de IPs atacantes (mayor a menor)', /3\s+192\.168\.1\.50/.test(first) && /2\s+172\.16\.0\.99/.test(txt));
        },
      },
    ],
  },
  {
    id: 'linux-basico-fhs-archivos',
    title: 'Linux Básico: Navegación, carpetas, copia y búsqueda (FHS)',
    track: 'lpic-101',
    lpicObjective: '103.3',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    theory: {
      summary:
        'Antes de administrar servicios debes dominar la gestión básica de archivos en Linux: crear árboles de directorios con `mkdir -p`, copiar (`cp`), mover (`mv`), borrar (`rm`) y localizar archivos (`find`).',
      keyCommands: [
        { cmd: 'mkdir -p /ruta/{a,b,c}', desc: 'Crea varios subdirectorios de una sola vez' },
        { cmd: 'cp *.txt destino/ && mv *.log logs/', desc: 'Copia o mueve usando comodines (*)' },
        { cmd: 'find /ruta -type f', desc: 'Lista todos los archivos regulares recursivamente' },
      ],
    },
    mission:
      'En `/lab/desorden` hay archivos mezclados. (1) crea `/lab/organizado/docs`, `/lab/organizado/logs` y `/lab/organizado/scripts`; (2) copia los `.txt` a `docs` y mueve los `.log` a `logs`; (3) elimina `/lab/desorden/basura.tmp`; (4) guarda la lista de archivos de `/lab/organizado` en `/lab/organizado/inventario.txt` usando `find /lab/organizado -type f`.',
    objectives: [
      { id: 'dirs-ok', label: 'Existen docs, logs y scripts dentro de /lab/organizado' },
      { id: 'files-sorted', label: 'notas.txt está en docs, app.log en logs y basura.tmp eliminado' },
      { id: 'inventory-ok', label: '/lab/organizado/inventario.txt contiene las rutas encontradas' },
    ],
    hints: [
      'Crea las carpetas con `mkdir -p /lab/organizado/{docs,logs,scripts}`.',
      'Usa `cp /lab/desorden/*.txt /lab/organizado/docs/`, `mv /lab/desorden/*.log /lab/organizado/logs/` y `rm /lab/desorden/basura.tmp`.',
      'Genera el inventario con `find /lab/organizado -type f > /lab/organizado/inventario.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/desorden');
      sim.writeFile('/lab/desorden/notas.txt', 'Manual de usuario\n');
      sim.writeFile('/lab/desorden/guia.txt', 'Listado de puertos\n');
      sim.writeFile('/lab/desorden/app.log', '2026-12-14 OK\n');
      sim.writeFile('/lab/desorden/basura.tmp', 'temp\n');
    },
    linuxChecks: [
      {
        id: 'dirs-ok',
        label: 'Existen docs, logs y scripts dentro de /lab/organizado',
        checkLinux: (sim) =>
          ok(
            'dirs-ok',
            'Existen docs, logs y scripts dentro de /lab/organizado',
            sim.nodes.get('/lab/organizado/docs')?.type === 'dir' &&
              sim.nodes.get('/lab/organizado/logs')?.type === 'dir' &&
              sim.nodes.get('/lab/organizado/scripts')?.type === 'dir'
          ),
      },
      {
        id: 'files-sorted',
        label: 'notas.txt está en docs, app.log en logs y basura.tmp eliminado',
        checkLinux: (sim) =>
          ok(
            'files-sorted',
            'notas.txt está en docs, app.log en logs y basura.tmp eliminado',
            sim.nodes.has('/lab/organizado/docs/notas.txt') &&
              sim.nodes.has('/lab/organizado/docs/guia.txt') &&
              sim.nodes.has('/lab/organizado/logs/app.log') &&
              !sim.nodes.has('/lab/desorden/app.log') &&
              !sim.nodes.has('/lab/desorden/basura.tmp')
          ),
      },
      {
        id: 'inventory-ok',
        label: '/lab/organizado/inventario.txt contiene las rutas encontradas',
        checkLinux: (sim) => {
          const inv = sim.readFile('/lab/organizado/inventario.txt') ?? '';
          return ok('inventory-ok', '/lab/organizado/inventario.txt contiene las rutas encontradas', inv.includes('notas.txt') && inv.includes('app.log'));
        },
      },
    ],
  },
  {
    id: 'linux-basico-procesos-sistema',
    title: 'Linux Básico: Información del sistema y gestión de procesos',
    track: 'lpic-101',
    lpicObjective: '103.5',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    theory: {
      summary:
        'Un administrador consulta el estado del sistema con `uname` (kernel), `df -h` (disco) y supervisa o detiene procesos en ejecución con `ps` y `kill`.',
      keyCommands: [
        { cmd: 'uname -r', desc: 'Muestra la versión del kernel Linux en ejecución' },
        { cmd: 'df -h /', desc: 'Muestra el espacio libre del sistema de archivos raíz' },
        { cmd: 'ps aux | grep sleep', desc: 'Busca procesos activos por nombre' },
        { cmd: 'kill <PID>', desc: 'Envía SIGTERM para terminar un proceso' },
      ],
    },
    mission:
      'Hay un proceso `sleep` bloqueando el entorno (su PID inicial está en `/lab/run.pid`). (1) Verifica con `ps` que sigue activo y termínalo usando `kill`; (2) guarda la versión del kernel (`uname -r`) en `/lab/kernel.txt`; (3) guarda el uso de disco de `/` (`df -h /`) en `/lab/disco.txt`.',
    objectives: [
      { id: 'proc-killed', label: 'El proceso sleep de /lab/run.pid ya no está en ejecución' },
      { id: 'kernel-file', label: '/lab/kernel.txt contiene la salida de uname -r' },
      { id: 'disk-file', label: '/lab/disco.txt contiene el reporte de df -h /' },
    ],
    hints: [
      'Lee el PID con `cat /lab/run.pid` y ejecútale `kill $(cat /lab/run.pid)`.',
      'Ejecuta `uname -r > /lab/kernel.txt` y `df -h / > /lab/disco.txt`.',
    ],
    setupLinux: (sim) => {
      sim.execute('nohup sleep 999 >/dev/null 2>&1 </dev/null & echo $! > /lab/run.pid');
    },
    linuxChecks: [
      {
        id: 'proc-killed',
        label: 'El proceso sleep de /lab/run.pid ya no está en ejecución',
        checkLinux: (sim) => {
          const pid = Number((sim.readFile('/lab/run.pid') ?? '').trim());
          const p = sim.processes.find((x) => x.pid === pid);
          return ok('proc-killed', 'El proceso sleep de /lab/run.pid ya no está en ejecución', Boolean(pid && (!p || p.stat === 'Z')));
        },
      },
      {
        id: 'kernel-file',
        label: '/lab/kernel.txt contiene la salida de uname -r',
        checkLinux: (sim) => ok('kernel-file', '/lab/kernel.txt contiene la salida de uname -r', (sim.readFile('/lab/kernel.txt') ?? '').trim() === '6.1.0-lpic-web'),
      },
      {
        id: 'disk-file',
        label: '/lab/disco.txt contiene el reporte de df -h /',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/disco.txt') ?? '';
          return ok('disk-file', '/lab/disco.txt contiene el reporte de df -h /', txt.includes('Filesystem') && txt.includes('/'));
        },
      },
    ],
  },
  {
    id: 'linux-basico-debian-pkgs',
    title: 'Linux Básico: Inspección de paquetes Debian (dpkg)',
    track: 'lpic-101',
    lpicObjective: '102.4',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 8,
    theory: {
      summary:
        'En sistemas Debian/Ubuntu (parte esencial de LPIC-101 tema 102.4), `dpkg` consulta los paquetes instalados localmente: `dpkg -l` lista el estado y `dpkg -S` busca qué paquete instaló una ruta.',
      keyCommands: [
        { cmd: 'dpkg -S /bin/bash', desc: 'Averigua qué paquete instaló un archivo' },
        { cmd: 'dpkg -l grep', desc: 'Muestra si el paquete grep está instalado (ii)' },
      ],
    },
    mission:
      'En Debian: (1) averigua qué paquete instaló `/bin/bash` usando `dpkg -S` y guarda la salida en `/lab/bash_owner.txt`; (2) consulta el estado del paquete `grep` con `dpkg -l grep` y guarda en `/lab/grep_status.txt` solo la línea que empieza por `ii`.',
    objectives: [
      { id: 'dpkg-s', label: '/lab/bash_owner.txt identifica el paquete bash' },
      { id: 'dpkg-l', label: '/lab/grep_status.txt contiene la línea ii de grep' },
    ],
    hints: [
      'Ejecuta `dpkg -S /bin/bash > /lab/bash_owner.txt`.',
      'Ejecuta `dpkg -l grep | grep "^ii" > /lab/grep_status.txt`.',
    ],
    setupLinux: () => {},
    linuxChecks: [
      {
        id: 'dpkg-s',
        label: '/lab/bash_owner.txt identifica el paquete bash',
        checkLinux: (sim) => ok('dpkg-s', '/lab/bash_owner.txt identifica el paquete bash', (sim.readFile('/lab/bash_owner.txt') ?? '').includes('bash: /bin/bash')),
      },
      {
        id: 'dpkg-l',
        label: '/lab/grep_status.txt contiene la línea ii de grep',
        checkLinux: (sim) => ok('dpkg-l', '/lab/grep_status.txt contiene la línea ii de grep', /^ii\s+grep\s/m.test(sim.readFile('/lab/grep_status.txt') ?? '')),
      },
    ],
  },
  {
    id: 'linux-basico-rocky-users',
    title: 'Linux Básico: Usuarios, grupos y propiedad en Rocky Linux',
    track: 'lpic-101',
    lpicObjective: '104.5',
    environment: 'rocky',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    theory: {
      summary:
        'La gestión básica de cuentas y propiedad de archivos es universal en Linux: `groupadd` crea grupos, `useradd` crea usuarios y `chown usuario:grupo` cambia el propietario de carpetas y archivos.',
      keyCommands: [
        { cmd: 'groupadd operadores', desc: 'Crea un nuevo grupo en /etc/group' },
        { cmd: 'useradd -m -G operadores luis', desc: 'Crea el usuario con su home y lo añade al grupo' },
        { cmd: 'chown luis:operadores /lab/operaciones', desc: 'Cambia dueño y grupo propietario' },
      ],
    },
    mission:
      'En Rocky Linux: (1) crea el grupo `operadores`; (2) crea el usuario `luis` con directorio personal (`-m`) y perteneciente al grupo secundario `operadores`; (3) crea `/lab/operaciones` y asigna su propiedad a `luis:operadores`.',
    objectives: [
      { id: 'group-ok', label: 'El grupo operadores existe en el sistema' },
      { id: 'user-ok', label: 'El usuario luis existe y pertenece a operadores' },
      { id: 'chown-ok', label: '/lab/operaciones pertenece a luis:operadores' },
    ],
    hints: [
      'Ejecuta `groupadd operadores` y luego `useradd -m -G operadores luis`.',
      'Crea la carpeta con `mkdir -p /lab/operaciones` y aplica `chown luis:operadores /lab/operaciones`.',
    ],
    setupLinux: () => {},
    linuxChecks: [
      {
        id: 'group-ok',
        label: 'El grupo operadores existe en el sistema',
        checkLinux: (sim) => ok('group-ok', 'El grupo operadores existe en el sistema', sim.groups.has('operadores')),
      },
      {
        id: 'user-ok',
        label: 'El usuario luis existe y pertenece a operadores',
        checkLinux: (sim) => ok('user-ok', 'El usuario luis existe y pertenece a operadores', Boolean(sim.users.get('luis')?.groups.includes('operadores'))),
      },
      {
        id: 'chown-ok',
        label: '/lab/operaciones pertenece a luis:operadores',
        checkLinux: (sim) => {
          const n = sim.nodes.get('/lab/operaciones');
          return ok('chown-ok', '/lab/operaciones pertenece a luis:operadores', Boolean(n?.type === 'dir' && n.uid === 'luis' && n.gid === 'operadores'));
        },
      },
    ],
  },
  {
    id: 'prog-basico-bash-intro',
    title: 'Programación Bash Básico: Variables, bucles for e if',
    track: 'programming',
    lpicObjective: '103.1',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    programmingLanguage: 'bash',
    defaultScriptPath: '/home/student/estado_flota.sh',
    starterScript: `#!/usr/bin/env bash
OUT="/lab/estado_flota.txt"
: > "$OUT"

for srv in web01 db01 cache01; do
  # Completa el condicional if [ -f "/lab/flags/$srv.ok" ] aquí:
done
`,
    theory: {
      summary:
        'Todo script de administración en Bash empieza por tres piezas básicas: variables, bucles `for x in ...; do ... done` y condicionales sobre archivos (`if [ -f "$archivo" ]; then ... else ... fi`).',
      keyCommands: [
        { cmd: 'for srv in a b c; do ... done', desc: 'Itera sobre una lista de valores' },
        { cmd: 'if [ -f "/ruta/$srv.ok" ]; then ... fi', desc: 'Comprueba si existe un archivo regular' },
      ],
    },
    mission:
      'Completa `/home/student/estado_flota.sh` en el Editor para comprobar qué servidores tienen su fichero `/lab/flags/<srv>.ok` y generar `/lab/estado_flota.txt` con su estado (`ONLINE` u `OFFLINE`). Ejecútalo desde el Editor.',
    objectives: [
      { id: 'bash-file', label: '/home/student/estado_flota.sh existe y se ejecutó' },
      { id: 'bash-output', label: '/lab/estado_flota.txt refleja web01/cache01 ONLINE y db01 OFFLINE' },
    ],
    hints: [
      'Usa `if [ -f "/lab/flags/$srv.ok" ]; then echo "$srv: ONLINE" >> "$OUT"; else echo "$srv: OFFLINE" >> "$OUT"; fi`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/flags');
      sim.writeFile('/lab/flags/web01.ok', '');
      sim.writeFile('/lab/flags/cache01.ok', '');
    },
    linuxChecks: [
      {
        id: 'bash-file',
        label: '/home/student/estado_flota.sh existe y se ejecutó',
        checkLinux: (sim) => ok('bash-file', '/home/student/estado_flota.sh existe y se ejecutó', sim.nodes.has('/home/student/estado_flota.sh') && sim.nodes.has('/lab/estado_flota.txt')),
      },
      {
        id: 'bash-output',
        label: '/lab/estado_flota.txt refleja web01/cache01 ONLINE y db01 OFFLINE',
        checkLinux: (sim) => {
          const lines = (sim.readFile('/lab/estado_flota.txt') ?? '').split('\n').map((s) => s.trim());
          return ok(
            'bash-output',
            '/lab/estado_flota.txt refleja web01/cache01 ONLINE y db01 OFFLINE',
            lines.includes('web01: ONLINE') && lines.includes('db01: OFFLINE') && lines.includes('cache01: ONLINE')
          );
        },
      },
    ],
  },
  {
    id: 'prog-basico-python-intro',
    title: 'Programación Python Básico: Conteo de logs con archivos y bucles',
    track: 'programming',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    programmingLanguage: 'python',
    defaultScriptPath: '/home/student/resumen_logs.py',
    starterScript: `#!/usr/bin/env python3
from pathlib import Path

lines = Path("/lab/app.log").read_text(encoding="utf-8").splitlines()
counts = {"INFO": 0, "WARN": 0, "ERROR": 0}

# Recorre lines y actualiza counts aquí:

out = "\\n".join(f"{k}={v}" for k, v in counts.items()) + "\\n"
Path("/lab/resumen.txt").write_text(out, encoding="utf-8")
print(out)
`,
    theory: {
      summary:
        'Python básico para SysAdmin se apoya en `Path.read_text()`, diccionarios para acumular contadores y bucles `for` con condicionales para clasificar líneas de registro.',
      keyCommands: [
        { cmd: 'Path(ruta).read_text().splitlines()', desc: 'Lee un archivo como lista de líneas' },
        { cmd: 'if "ERROR" in line:', desc: 'Comprueba si una subcadena aparece en la línea' },
      ],
    },
    mission:
      'Completa `/home/student/resumen_logs.py` en el Editor para contar las líneas `INFO`, `WARN` y `ERROR` de `/lab/app.log` y guardar el resumen en `/lab/resumen.txt`.',
    objectives: [
      { id: 'py-file', label: '/lab/resumen.txt ha sido generado' },
      { id: 'py-counts', label: 'Conteo exacto: INFO=3, WARN=1, ERROR=2' },
    ],
    hints: [
      'Recorre `for line in lines:` y usa `for level in counts: if level in line: counts[level] += 1`.',
    ],
    setupLinux: (sim) => {
      sim.writeFile(
        '/lab/app.log',
        [
          '2026-12-14 09:00:01 INFO Boot completed',
          '2026-12-14 09:01:15 INFO Worker ready',
          '2026-12-14 09:02:10 WARN High memory usage',
          '2026-12-14 09:03:00 ERROR Timeout connecting to DB',
          '2026-12-14 09:04:05 INFO Retry scheduled',
          '2026-12-14 09:05:11 ERROR Connection refused',
        ].join('\n') + '\n'
      );
    },
    linuxChecks: [
      {
        id: 'py-file',
        label: '/lab/resumen.txt ha sido generado',
        checkLinux: (sim) => ok('py-file', '/lab/resumen.txt ha sido generado', sim.nodes.has('/lab/resumen.txt')),
      },
      {
        id: 'py-counts',
        label: 'Conteo exacto: INFO=3, WARN=1, ERROR=2',
        checkLinux: (sim) => {
          const lines = (sim.readFile('/lab/resumen.txt') ?? '').split('\n').map((s) => s.trim());
          return ok('py-counts', 'Conteo exacto: INFO=3, WARN=1, ERROR=2', lines.includes('INFO=3') && lines.includes('WARN=1') && lines.includes('ERROR=2'));
        },
      },
    ],
  },
  {
    id: 'lpic-104-perms',
    title: 'LPIC 104.5/104.6: Permisos, Sticky Bit y Enlaces Simbólicos',
    track: 'lpic-101',
    lpicObjective: '104.5',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    theory: {
      summary:
        'LPIC-101 exige dominar los permisos octales (chmod), la propiedad (chown), los permisos especiales (SUID 4000, SGID 2000, Sticky Bit 1000) y los enlaces simbólicos (ln -s).',
      keyCommands: [
        { cmd: 'chmod 0750 dir', desc: 'rwxr-x---' },
        { cmd: 'chmod 1777 /lab/compartido', desc: 'Activa el Sticky Bit' },
        { cmd: 'ln -s origen destino', desc: 'Crea un enlace simbólico' },
      ],
    },
    mission:
      'Corrige en `/lab`: (1) `/lab/secreto.sh` con permisos `0750`; (2) `/lab/compartido` con `1777` (Sticky Bit); (3) enlace simbólico `/lab/current` apuntando a `/lab/releases/v2`.',
    objectives: [
      { id: 'perm-secret', label: '/lab/secreto.sh tiene permisos exactos 750' },
      { id: 'perm-sticky', label: '/lab/compartido tiene permisos 1777 (Sticky Bit)' },
      { id: 'symlink', label: '/lab/current es un symlink apuntando a /lab/releases/v2' },
    ],
    hints: [
      'Aplica `chmod 750 /lab/secreto.sh`, `chmod 1777 /lab/compartido` y `ln -s /lab/releases/v2 /lab/current`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/compartido', 0o777);
      sim.ensureDir('/lab/releases/v1');
      sim.ensureDir('/lab/releases/v2');
      sim.writeFile('/lab/secreto.sh', '#!/bin/bash\necho OK\n', false, 0o777);
      sim.writeFile('/lab/releases/v2/version.txt', 'v2\n');
    },
    linuxChecks: [
      {
        id: 'perm-secret',
        label: '/lab/secreto.sh tiene permisos exactos 750',
        checkLinux: (sim) => ok('perm-secret', '/lab/secreto.sh tiene permisos exactos 750', sim.nodes.get('/lab/secreto.sh')?.mode === 0o750),
      },
      {
        id: 'perm-sticky',
        label: '/lab/compartido tiene permisos 1777 (Sticky Bit)',
        checkLinux: (sim) => ok('perm-sticky', '/lab/compartido tiene permisos 1777 (Sticky Bit)', sim.nodes.get('/lab/compartido')?.mode === 0o1777),
      },
      {
        id: 'symlink',
        label: '/lab/current es un symlink apuntando a /lab/releases/v2',
        checkLinux: (sim) => ok('symlink', '/lab/current es un symlink apuntando a /lab/releases/v2', sim.nodes.get('/lab/current')?.type === 'symlink' && sim.resolveSymlinks('/lab/current') === '/lab/releases/v2'),
      },
    ],
  },
  {
    id: 'lpic-102-rocky-pkgs',
    title: 'LPIC 102.5: Gestión de paquetes RPM en Rocky Linux',
    track: 'lpic-101',
    lpicObjective: '102.5',
    environment: 'rocky',
    difficulty: 'Intermedio',
    estimatedMinutes: 10,
    theory: {
      summary:
        'En LPIC-101 debes manejar tanto Debian (`dpkg`, `apt`) como sistemas Red Hat (`rpm`, `dnf`). Es muy común consultar qué paquete instaló un archivo (`rpm -qf`) o listar archivos de un paquete (`rpm -ql`).',
      keyCommands: [
        { cmd: 'rpm -qf /ruta/archivo', desc: 'Muestra qué paquete RPM es dueño del archivo' },
        { cmd: 'rpm -ql bash', desc: 'Lista archivos de un paquete' },
      ],
    },
    mission:
      'En Rocky Linux: (1) averigua qué paquete RPM proporciona `/usr/bin/gawk` y guarda su nombre en `/lab/gawk_pkg.txt`; (2) guarda en `/lab/bash_files.txt` la lista de archivos de `bash` dentro de `/etc` o `/usr/bin`.',
    objectives: [
      { id: 'rpm-qf', label: '/lab/gawk_pkg.txt contiene el paquete dueño de /usr/bin/gawk' },
      { id: 'rpm-ql', label: '/lab/bash_files.txt contiene la ruta /usr/bin/bash desde rpm -ql' },
    ],
    hints: [
      'Ejecuta `rpm -qf /usr/bin/gawk > /lab/gawk_pkg.txt` y `rpm -ql bash | grep -E "^(/etc|/usr/bin)" > /lab/bash_files.txt`.',
    ],
    setupLinux: () => {},
    linuxChecks: [
      {
        id: 'rpm-qf',
        label: '/lab/gawk_pkg.txt contiene el paquete dueño de /usr/bin/gawk',
        checkLinux: (sim) => ok('rpm-qf', '/lab/gawk_pkg.txt contiene el paquete dueño de /usr/bin/gawk', (sim.readFile('/lab/gawk_pkg.txt') ?? '').startsWith('gawk-')),
      },
      {
        id: 'rpm-ql',
        label: '/lab/bash_files.txt contiene la ruta /usr/bin/bash desde rpm -ql',
        checkLinux: (sim) => ok('rpm-ql', '/lab/bash_files.txt contiene la ruta /usr/bin/bash desde rpm -ql', (sim.readFile('/lab/bash_files.txt') ?? '').split('\n').includes('/usr/bin/bash')),
      },
    ],
  },
  {
    id: 'prog-bash-backup',
    title: 'Bash Scripting: Automatizar backup con tar y códigos de salida',
    track: 'programming',
    lpicObjective: '103.3',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 15,
    programmingLanguage: 'bash',
    defaultScriptPath: '/home/student/backup.sh',
    starterScript: `#!/usr/bin/env bash
SRC="/lab/datos"
DEST_DIR="/lab/backups"
ARCHIVE="$DEST_DIR/datos.tar.gz"

# Crea $DEST_DIR, empaqueta /lab/datos en $ARCHIVE y si $? -eq 0 escribe BACKUP_OK en $DEST_DIR/status.log:
`,
    theory: {
      summary:
        'Todo SysAdmin escribe scripts Bash para automatizar copias de seguridad. En LPIC se evalúa `tar` (`-c`, `-z`, `-f`), variables, condicionales `[ ... ]` y el código de retorno `$?`.',
      keyCommands: [
        { cmd: 'mkdir -p "$DEST_DIR"', desc: 'Crea el directorio sin fallar si ya existe' },
        { cmd: 'tar -czf archivo.tar.gz -C /lab datos', desc: 'Crea un .tar.gz' },
      ],
    },
    mission:
      'Completa `/home/student/backup.sh` en el Editor, ejecútalo y asegúrate de que genere `/lab/backups/datos.tar.gz` conteniendo los archivos de `/lab/datos` y escriba `BACKUP_OK` en `/lab/backups/status.log`.',
    objectives: [
      { id: 'script-exec', label: '/home/student/backup.sh existe y es ejecutable' },
      { id: 'archive-ok', label: '/lab/backups/datos.tar.gz existe y contiene app.conf' },
      { id: 'log-ok', label: '/lab/backups/status.log contiene BACKUP_OK' },
    ],
    hints: [
      'Usa `mkdir -p "$DEST_DIR"` y `tar -czf "$ARCHIVE" -C /lab datos`, y luego `if [ $? -eq 0 ]; then echo "BACKUP_OK" > "$DEST_DIR/status.log"; fi`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/datos');
      sim.writeFile('/lab/datos/app.conf', 'port=8080\n');
      sim.writeFile('/lab/datos/users.txt', 'user=admin\n');
    },
    linuxChecks: [
      {
        id: 'script-exec',
        label: '/home/student/backup.sh existe y es ejecutable',
        checkLinux: (sim) => ok('script-exec', '/home/student/backup.sh existe y es ejecutable', Boolean((sim.nodes.get('/home/student/backup.sh')?.mode ?? 0) & 0o111)),
      },
      {
        id: 'archive-ok',
        label: '/lab/backups/datos.tar.gz existe y contiene app.conf',
        checkLinux: (sim) => {
          const r = sim.execute('tar -tzf /lab/backups/datos.tar.gz');
          return ok('archive-ok', '/lab/backups/datos.tar.gz existe y contiene app.conf', r.exitCode === 0 && r.stdout.includes('app.conf'));
        },
      },
      {
        id: 'log-ok',
        label: '/lab/backups/status.log contiene BACKUP_OK',
        checkLinux: (sim) => ok('log-ok', '/lab/backups/status.log contiene BACKUP_OK', (sim.readFile('/lab/backups/status.log') ?? '').includes('BACKUP_OK')),
      },
    ],
  },
  {
    id: 'lpic-medio-sed-awk-xargs',
    title: 'LPIC 103.2/103.3: Edición con sed, cálculo con awk y xargs',
    track: 'lpic-101',
    lpicObjective: '103.2',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 15,
    theory: {
      summary:
        'En el nivel intermedio de LPIC-101 combinas `sed -i` para modificar configuraciones, `awk` para sumar columnas CSV y `find ... | xargs` para operar sobre lotes de archivos.',
      keyCommands: [
        { cmd: "sed -i 's/OLD/NEW/g' archivo", desc: 'Reemplaza texto directamente en disco' },
        { cmd: "awk -F, 'NR>1 {s+=$3} END {print s}'", desc: 'Suma la 3ª columna CSV' },
        { cmd: 'find /ruta -name "*.tmp" -print0 | xargs -0 rm -f', desc: 'Borra archivos encontrados' },
      ],
    },
    mission:
      'Realiza: (1) en `/lab/config/app.ini` cambia `MODE=debug` por `MODE=production` y `PORT=3000` por `PORT=8080` con `sed`; (2) suma la columna `importe` de `/lab/ventas.csv` con `awk` y guarda el total en `/lab/total_ventas.txt`; (3) elimina todos los `.tmp` dentro de `/lab/cache` usando `find` y `xargs`.',
    objectives: [
      { id: 'sed-ini', label: '/lab/config/app.ini actualizado a MODE=production y PORT=8080' },
      { id: 'awk-sum', label: '/lab/total_ventas.txt contiene el total exacto (230)' },
      { id: 'xargs-rm', label: 'Todos los .tmp de /lab/cache eliminados (keep.dat intacto)' },
    ],
    hints: [
      'Usa `sed -i -e "s/MODE=debug/MODE=production/" -e "s/PORT=3000/PORT=8080/" /lab/config/app.ini`.',
      'Usa `awk -F, \'NR>1 {sum+=$3} END {print sum}\' /lab/ventas.csv > /lab/total_ventas.txt` y `find /lab/cache -type f -name "*.tmp" | xargs rm -f`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/config');
      sim.ensureDir('/lab/cache/sub');
      sim.writeFile('/lab/config/app.ini', 'MODE=debug\nPORT=3000\nLOG=info\n');
      sim.writeFile('/lab/ventas.csv', 'id,producto,importe\n1,teclado,25\n2,monitor,180\n3,raton,15\n4,cable,10\n');
      sim.writeFile('/lab/cache/a.tmp', '');
      sim.writeFile('/lab/cache/sub/b.tmp', '');
      sim.writeFile('/lab/cache/keep.dat', 'keep');
    },
    linuxChecks: [
      {
        id: 'sed-ini',
        label: '/lab/config/app.ini actualizado a MODE=production y PORT=8080',
        checkLinux: (sim) => {
          const ini = sim.readFile('/lab/config/app.ini') ?? '';
          return ok('sed-ini', '/lab/config/app.ini actualizado a MODE=production y PORT=8080', ini.includes('MODE=production') && ini.includes('PORT=8080'));
        },
      },
      {
        id: 'awk-sum',
        label: '/lab/total_ventas.txt contiene el total exacto (230)',
        checkLinux: (sim) => ok('awk-sum', '/lab/total_ventas.txt contiene el total exacto (230)', (sim.readFile('/lab/total_ventas.txt') ?? '').trim() === '230'),
      },
      {
        id: 'xargs-rm',
        label: 'Todos los .tmp de /lab/cache eliminados (keep.dat intacto)',
        checkLinux: (sim) => ok('xargs-rm', 'Todos los .tmp de /lab/cache eliminados (keep.dat intacto)', !sim.nodes.has('/lab/cache/a.tmp') && !sim.nodes.has('/lab/cache/sub/b.tmp') && sim.nodes.has('/lab/cache/keep.dat')),
      },
    ],
  },
  {
    id: 'lpic-medio-procesos-cron',
    title: 'LPIC 103.6/107.2: Prioridades (nice) y tareas programadas (cron)',
    track: 'lpic-101',
    lpicObjective: '103.6',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    theory: {
      summary:
        'En LPIC-1 debes controlar la prioridad de planificación (`nice` entre -20 y +19) y programar tareas periódicas en `/etc/cron.d/`.',
      keyCommands: [
        { cmd: 'nice -n 15 sleep 300 &', desc: 'Lanza un proceso con niceness +15' },
        { cmd: '30 3 * * * root /usr/local/bin/clean.sh', desc: 'Formato cron a las 03:30' },
      ],
    },
    mission:
      'Configura: (1) lanza `sleep 300` con prioridad `nice` de `15` y guarda su PID en `/lab/nice.pid`; (2) crea `/etc/cron.d/limpieza` para ejecutar `/usr/local/bin/clean.sh` cada día a las `03:30` como `root`.',
    objectives: [
      { id: 'nice-proc', label: 'Proceso sleep en /lab/nice.pid ejecutándose con nice=15' },
      { id: 'cron-file', label: '/etc/cron.d/limpieza programado a las 03:30 como root' },
    ],
    hints: [
      'Ejecuta `nice -n 15 nohup sleep 300 >/dev/null 2>&1 </dev/null & echo $! > /lab/nice.pid`.',
      'Escribe `echo "30 3 * * * root /usr/local/bin/clean.sh" > /etc/cron.d/limpieza`.',
    ],
    setupLinux: (sim) => {
      sim.writeFile('/usr/local/bin/clean.sh', '#!/bin/sh\nexit 0\n', false, 0o755);
    },
    linuxChecks: [
      {
        id: 'nice-proc',
        label: 'Proceso sleep en /lab/nice.pid ejecutándose con nice=15',
        checkLinux: (sim) => {
          const pid = Number((sim.readFile('/lab/nice.pid') ?? '').trim());
          const p = sim.processes.find((x) => x.pid === pid);
          return ok('nice-proc', 'Proceso sleep en /lab/nice.pid ejecutándose con nice=15', Boolean(p && p.nice === 15 && p.stat !== 'Z'));
        },
      },
      {
        id: 'cron-file',
        label: '/etc/cron.d/limpieza programado a las 03:30 como root',
        checkLinux: (sim) => ok('cron-file', '/etc/cron.d/limpieza programado a las 03:30 como root', /^30\s+3\s+\*\s+\*\s+\*\s+root\s+\/usr\/local\/bin\/clean\.sh/m.test(sim.readFile('/etc/cron.d/limpieza') ?? '')),
      },
    ],
  },
  {
    id: 'lpic-medio-discos-fstab',
    title: 'LPIC 104.1/104.3: Sistemas de archivos ext4, blkid y /etc/fstab',
    track: 'lpic-101',
    lpicObjective: '104.3',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 15,
    theory: {
      summary:
        'Para montar discos de forma persistente en Linux se formatea (`mkfs.ext4`), se obtiene su `UUID` con `blkid` y se añade una entrada en `/etc/fstab`.',
      keyCommands: [
        { cmd: 'truncate -s 20M /lab/disco.img', desc: 'Crea una imagen de disco de 20 MB' },
        { cmd: 'mkfs.ext4 -F /lab/disco.img && blkid /lab/disco.img', desc: 'Formatea en ext4 y obtiene su UUID' },
      ],
    },
    mission:
      'Crea `/lab/disco.img` de `20M` (`truncate -s 20M`), formatéala con `mkfs.ext4 -F`, obtén su `UUID` con `blkid` y escribe en `/lab/fstab.lab` una entrada válida para montarla en `/mnt/datos` como `ext4` con `defaults,noexec` (`0 2`).',
    objectives: [
      { id: 'img-ext4', label: '/lab/disco.img existe y tiene sistema de archivos ext4 válido' },
      { id: 'fstab-entry', label: '/lab/fstab.lab contiene el UUID real, /mnt/datos, ext4 y noexec' },
    ],
    hints: [
      'Ejecuta `truncate -s 20M /lab/disco.img && mkfs.ext4 -F /lab/disco.img`.',
      'Usa `UUID=$(blkid -s UUID -o value /lab/disco.img)` y `echo "UUID=$UUID /mnt/datos ext4 defaults,noexec 0 2" > /lab/fstab.lab`.',
    ],
    setupLinux: () => {},
    linuxChecks: [
      {
        id: 'img-ext4',
        label: '/lab/disco.img existe y tiene sistema de archivos ext4 válido',
        checkLinux: (sim) => ok('img-ext4', '/lab/disco.img existe y tiene sistema de archivos ext4 válido', sim.nodes.get('/lab/disco.img')?.fsType === 'ext4'),
      },
      {
        id: 'fstab-entry',
        label: '/lab/fstab.lab contiene el UUID real, /mnt/datos, ext4 y noexec',
        checkLinux: (sim) => {
          const uuid = sim.nodes.get('/lab/disco.img')?.uuid ?? '';
          const fstab = sim.readFile('/lab/fstab.lab') ?? '';
          return ok('fstab-entry', '/lab/fstab.lab contiene el UUID real, /mnt/datos, ext4 y noexec', Boolean(uuid && new RegExp(`^UUID=${uuid}\\s+/mnt/datos\\s+ext4\\s+.*noexec`, 'm').test(fstab)));
        },
      },
    ],
  },
  {
    id: 'lpic-medio-rocky-red-usuarios',
    title: 'Rocky Linux: Bloqueo de cuentas, sudoers (visudo) y red local',
    track: 'lpic-101',
    lpicObjective: '109.2',
    environment: 'rocky',
    difficulty: 'Intermedio',
    estimatedMinutes: 15,
    theory: {
      summary:
        'En entornos Red Hat/Rocky se delegan privilegios mediante `/etc/sudoers.d/` (`0440` + `visudo -cf`), se bloquean cuentas con `usermod -L` y se inspeccionan interfaces con `ip addr`.',
      keyCommands: [
        { cmd: 'useradd auditor && usermod -L auditor', desc: 'Crea y bloquea una cuenta en /etc/shadow' },
        { cmd: 'chmod 0440 /etc/sudoers.d/operadores && visudo -cf /etc/sudoers.d/operadores', desc: 'Valida sintaxis sudoers' },
      ],
    },
    mission:
      'En Rocky Linux: (1) crea y bloquea el usuario `auditor` (`usermod -L auditor`); (2) crea `/etc/sudoers.d/operadores` con modo `0440` permitiendo a `%operadores` ejecutar `/usr/bin/systemctl` sin contraseña (`%operadores ALL=(ALL) NOPASSWD: /usr/bin/systemctl`); (3) guarda `ip -4 addr show lo` en `/lab/loopback.txt`.',
    objectives: [
      { id: 'user-locked', label: 'Usuario auditor existe y su cuenta está bloqueada (!)' },
      { id: 'sudoers-ok', label: '/etc/sudoers.d/operadores tiene modo 440 y pasa visudo -cf' },
      { id: 'ip-lo', label: '/lab/loopback.txt contiene la dirección 127.0.0.1' },
    ],
    hints: [
      'Aplica `useradd auditor && usermod -L auditor`.',
      'Escribe `%operadores ALL=(ALL) NOPASSWD: /usr/bin/systemctl` en `/etc/sudoers.d/operadores` con `chmod 0440` y guarda `ip -4 addr show lo > /lab/loopback.txt`.',
    ],
    setupLinux: (sim) => {
      sim.execute('groupadd operadores');
    },
    linuxChecks: [
      {
        id: 'user-locked',
        label: 'Usuario auditor existe y su cuenta está bloqueada (!)',
        checkLinux: (sim) => ok('user-locked', 'Usuario auditor existe y su cuenta está bloqueada (!)', Boolean(sim.users.get('auditor')?.locked)),
      },
      {
        id: 'sudoers-ok',
        label: '/etc/sudoers.d/operadores tiene modo 440 y pasa visudo -cf',
        checkLinux: (sim) => {
          const n = sim.nodes.get('/etc/sudoers.d/operadores');
          return ok('sudoers-ok', '/etc/sudoers.d/operadores tiene modo 440 y pasa visudo -cf', Boolean(n && n.mode === 0o440 && n.content.includes('NOPASSWD: /usr/bin/systemctl')));
        },
      },
      {
        id: 'ip-lo',
        label: '/lab/loopback.txt contiene la dirección 127.0.0.1',
        checkLinux: (sim) => ok('ip-lo', '/lab/loopback.txt contiene la dirección 127.0.0.1', (sim.readFile('/lab/loopback.txt') ?? '').includes('127.0.0.1')),
      },
    ],
  },
  {
    id: 'lpic-medio-compresion-regex',
    title: 'LPIC 103.3/103.7: Compresión tar.xz/bz2 y Regex Extendidas',
    track: 'lpic-101',
    lpicObjective: '103.7',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    theory: {
      summary:
        'LPIC-101 evalúa formatos `.tar.gz` (`-z`), `.tar.bz2` (`-j`) y `.tar.xz` (`-J`), además de regex extendidas (`grep -E`).',
      keyCommands: [
        { cmd: 'tar -xJf archivo.tar.xz -C /destino', desc: 'Extrae tar comprimido con xz' },
        { cmd: 'tar -cjf salida.tar.bz2 -C dir archivo', desc: 'Comprime con bzip2' },
        { cmd: "grep -E '^(ERR|CRIT)-[0-9]{3}:' log", desc: 'Filtra códigos ERR-### o CRIT-###' },
      ],
    },
    mission:
      '(1) extrae `/lab/paquete.tar.xz` dentro de `/lab/extraido`; (2) filtra de `/lab/extraido/events.log` las líneas que empiecen por `ERR-` o `CRIT-` seguido de 3 dígitos y `:` guardándolas en `/lab/criticos.txt`; (3) empaqueta `/lab/criticos.txt` en `/lab/criticos.tar.bz2` usando bzip2 (`-j`).',
    objectives: [
      { id: 'xz-extracted', label: '/lab/extraido/events.log extraído desde paquete.tar.xz' },
      { id: 'regex-ok', label: '/lab/criticos.txt contiene exactamente las 2 líneas ERR-502 y CRIT-901' },
      { id: 'bz2-ok', label: '/lab/criticos.tar.bz2 es un archivo bzip2 válido que contiene criticos.txt' },
    ],
    hints: [
      'Usa `mkdir -p /lab/extraido && tar -xJf /lab/paquete.tar.xz -C /lab/extraido`.',
      'Filtra con `grep -E "^(ERR|CRIT)-[0-9]{3}:" /lab/extraido/events.log > /lab/criticos.txt` y empaqueta con `tar -cjf /lab/criticos.tar.bz2 -C /lab criticos.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/src');
      sim.writeFile(
        '/lab/src/events.log',
        ['INFO-100: Startup OK', 'ERR-502: Gateway timeout', 'WARN-20: Low cache', 'CRIT-901: Disk failure', 'Note: ERR-502: mentioned mid-line'].join('\n') + '\n'
      );
      sim.execute('tar -cJf /lab/paquete.tar.xz -C /lab/src events.log && rm -rf /lab/src');
    },
    linuxChecks: [
      {
        id: 'xz-extracted',
        label: '/lab/extraido/events.log extraído desde paquete.tar.xz',
        checkLinux: (sim) => ok('xz-extracted', '/lab/extraido/events.log extraído desde paquete.tar.xz', sim.nodes.has('/lab/extraido/events.log')),
      },
      {
        id: 'regex-ok',
        label: '/lab/criticos.txt contiene exactamente las 2 líneas ERR-502 y CRIT-901',
        checkLinux: (sim) => {
          const lines = (sim.readFile('/lab/criticos.txt') ?? '').trim().split('\n').filter(Boolean);
          return ok('regex-ok', '/lab/criticos.txt contiene exactamente las 2 líneas ERR-502 y CRIT-901', lines.length === 2 && lines[0].startsWith('ERR-502:') && lines[1].startsWith('CRIT-901:'));
        },
      },
      {
        id: 'bz2-ok',
        label: '/lab/criticos.tar.bz2 es un archivo bzip2 válido que contiene criticos.txt',
        checkLinux: (sim) => {
          const n = sim.nodes.get('/lab/criticos.tar.bz2');
          return ok('bz2-ok', '/lab/criticos.tar.bz2 es un archivo bzip2 válido que contiene criticos.txt', Boolean(n?.archiveKind === 'bzip2' && n.archiveEntries?.includes('criticos.txt')));
        },
      },
    ],
  },
  {
    id: 'net-multi-http-diag',
    title: 'Redes Multi-Nodo: Diagnóstico Cliente ↔ Servidor HTTP',
    track: 'lpic-101',
    lpicObjective: '109.3',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 15,
    theory: {
      summary:
        'En este laboratorio se simula un segundo servidor llamado `srv-target` en una red interna aislada. Diagnostica conectividad real con `ping`, peticiones HTTP con `curl` y rutas con `ip route`.',
      keyCommands: [
        { cmd: 'ping -c 2 srv-target', desc: 'Comprueba conectividad ICMP' },
        { cmd: 'curl -s http://srv-target:8080/health.json', desc: 'Descarga JSON remoto' },
        { cmd: 'curl -I -s http://srv-target:8080/info.txt', desc: 'Obtiene cabeceras HTTP' },
      ],
    },
    mission:
      'Comunícate con el servidor `srv-target` (puerto `8080`): (1) guarda `http://srv-target:8080/health.json` en `/lab/api_health.json`; (2) guarda las cabeceras HTTP (`curl -I`) de `http://srv-target:8080/info.txt` en `/lab/http_headers.txt`; (3) guarda `ip route` en `/lab/rutas.txt`.',
    objectives: [
      { id: 'api-json', label: '/lab/api_health.json contiene status healthy desde srv-target' },
      { id: 'http-head', label: '/lab/http_headers.txt contiene HTTP/1.0 200 OK' },
      { id: 'ip-route', label: '/lab/rutas.txt contiene la red privada eth0' },
    ],
    hints: [
      'Ejecuta `curl -s http://srv-target:8080/health.json > /lab/api_health.json`, `curl -I -s http://srv-target:8080/info.txt > /lab/http_headers.txt` e `ip route > /lab/rutas.txt`.',
    ],
    setupLinux: (sim) => {
      sim.peer = {
        hostname: 'srv-target',
        openPorts: [8080],
        httpFiles: {
          '/health.json': '{"status":"healthy","node":"srv-target"}',
          '/info.txt': 'HTTP_NODE=srv-target',
        },
      };
    },
    linuxChecks: [
      {
        id: 'api-json',
        label: '/lab/api_health.json contiene status healthy desde srv-target',
        checkLinux: (sim) => {
          try {
            const d = JSON.parse(sim.readFile('/lab/api_health.json') ?? '{}') as { status?: string; node?: string };
            return ok('api-json', '/lab/api_health.json contiene status healthy desde srv-target', d.status === 'healthy' && d.node === 'srv-target');
          } catch {
            return ok('api-json', '/lab/api_health.json contiene status healthy desde srv-target', false);
          }
        },
      },
      {
        id: 'http-head',
        label: '/lab/http_headers.txt contiene HTTP/1.0 200 OK',
        checkLinux: (sim) => ok('http-head', '/lab/http_headers.txt contiene HTTP/1.0 200 OK', (sim.readFile('/lab/http_headers.txt') ?? '').includes('200 OK')),
      },
      {
        id: 'ip-route',
        label: '/lab/rutas.txt contiene la red privada eth0',
        checkLinux: (sim) => ok('ip-route', '/lab/rutas.txt contiene la red privada eth0', (sim.readFile('/lab/rutas.txt') ?? '').includes('eth0')),
      },
    ],
  },
  {
    id: 'prog-medio-bash-cli',
    title: 'Programación Bash Intermedio: Funciones, argumentos y set -euo pipefail',
    track: 'programming',
    lpicObjective: '105.2',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 15,
    programmingLanguage: 'bash',
    defaultScriptPath: '/home/student/healthcheck.sh',
    starterScript: `#!/usr/bin/env bash
set -euo pipefail

TARGET="\${1:-}"

count_confs() {
  local dir="$1"
  find "$dir" -maxdepth 1 -type f -name "*.conf" | wc -l
}

# Valida TARGET (exit 1 si falla) y escribe CONF_COUNT=<n> en /lab/health.out:
`,
    theory: {
      summary:
        'Los scripts Bash profesionales usan `set -euo pipefail`, validan argumentos (`if [ -z "$TARGET" ] || [ ! -d "$TARGET" ]`), encapsulan lógica en funciones y devuelven códigos de salida claros.',
      keyCommands: [
        { cmd: 'set -euo pipefail', desc: 'Activa modo estricto' },
        { cmd: 'echo "Error" >&2; exit 1', desc: 'Envía errores a stderr y devuelve fallo' },
      ],
    },
    mission:
      'Completa `/home/student/healthcheck.sh` para validar `$1`, devolver `exit 1` si falta o no existe el directorio, y si existe `/lab/confs` escribir `CONF_COUNT=<n>` en `/lab/health.out`.',
    objectives: [
      { id: 'err-handling', label: 'Devuelve código != 0 si falta argumento o el directorio no existe' },
      { id: 'conf-count', label: 'Al pasar /lab/confs genera /lab/health.out con CONF_COUNT=3' },
    ],
    hints: [
      'Añade `if [ -z "$TARGET" ] || [ ! -d "$TARGET" ]; then echo "Error" >&2; exit 1; fi`, `COUNT=$(count_confs "$TARGET")` y `echo "CONF_COUNT=$COUNT" > /lab/health.out`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/confs');
      sim.writeFile('/lab/confs/nginx.conf', '');
      sim.writeFile('/lab/confs/ssh.conf', '');
      sim.writeFile('/lab/confs/db.conf', '');
      sim.writeFile('/lab/confs/readme.txt', '');
    },
    linuxChecks: [
      {
        id: 'err-handling',
        label: 'Devuelve código != 0 si falta argumento o el directorio no existe',
        checkLinux: (sim) => {
          const code = sim.readFile('/home/student/healthcheck.sh');
          if (!code) return ok('err-handling', 'Devuelve código != 0 si falta argumento o el directorio no existe', false);
          const r1 = sim.execute(code, []);
          const r2 = sim.execute(code, ['/lab/inexistente']);
          return ok('err-handling', 'Devuelve código != 0 si falta argumento o el directorio no existe', r1.exitCode !== 0 && r2.exitCode !== 0);
        },
      },
      {
        id: 'conf-count',
        label: 'Al pasar /lab/confs genera /lab/health.out con CONF_COUNT=3',
        checkLinux: (sim) => {
          const code = sim.readFile('/home/student/healthcheck.sh');
          if (!code) return ok('conf-count', 'Al pasar /lab/confs genera /lab/health.out con CONF_COUNT=3', false);
          const r = sim.execute(code, ['/lab/confs']);
          return ok('conf-count', 'Al pasar /lab/confs genera /lab/health.out con CONF_COUNT=3', r.exitCode === 0 && (sim.readFile('/lab/health.out') ?? '').trim() === 'CONF_COUNT=3');
        },
      },
    ],
  },
  {
    id: 'prog-medio-python-cli',
    title: 'Programación Python Intermedio: CLI con argparse, regex y subprocess',
    track: 'programming',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 18,
    programmingLanguage: 'python',
    defaultScriptPath: '/home/student/net_audit.py',
    starterScript: `#!/usr/bin/env python3
import argparse
import json
import re
import subprocess
from pathlib import Path

def main() -> None:
    parser = argparse.ArgumentParser(description="Auditoría de puertos de servicio")
    parser.add_argument("--input", default="/lab/services.txt")
    parser.add_argument("--output", default="/lab/services_audit.json")
    args = parser.parse_args()

    # Implementa el parseo con re y subprocess aquí:

if __name__ == "__main__":
    main()
`,
    theory: {
      summary:
        'En Python para SysAdmin, `argparse` define interfaces CLI estándar, `re` extrae patrones estructurados y `subprocess.run()` ejecuta comandos del sistema de forma segura.',
      keyCommands: [
        { cmd: 're.match(r"^([a-zA-Z0-9_-]+):(\\d+)$", line)', desc: 'Valida nombre y puerto' },
        { cmd: 'subprocess.run(["python3", "--version"], capture_output=True, text=True, check=True)', desc: 'Captura versión Python' },
      ],
    },
    mission:
      'Completa `/home/student/net_audit.py` usando `argparse`, `re` y `subprocess` para parsear `/lab/services.txt` (ignorando comentarios `#`) y generar `/lab/services_audit.json` ordenado por puerto ascendente con `python_version` y `services`.',
    objectives: [
      { id: 'cli-runs', label: 'net_audit.py acepta --input y --output y genera JSON válido' },
      { id: 'regex-sorted', label: 'Extrae los 3 servicios válidos ordenados (ssh:22, http:80, postgres:5432)' },
      { id: 'subproc-ver', label: 'Incluye python_version capturada mediante subprocess' },
    ],
    hints: [
      'Recorre líneas haciendo `.strip()`; si no empieza por `#`, aplica `re.match(r"^([a-zA-Z0-9_-]+):(\\d+)$", line)` y ordena por `port`.',
    ],
    setupLinux: (sim) => {
      sim.writeFile(
        '/lab/services.txt',
        ['# Lista de servicios aprobados', 'postgres:5432', 'ssh:22', '# linea invalida comentada: ftp:21', 'linea_rota_sin_puerto', 'http:80'].join('\n') + '\n'
      );
    },
    linuxChecks: [
      {
        id: 'cli-runs',
        label: 'net_audit.py acepta --input y --output y genera JSON válido',
        checkLinux: async (sim) => {
          const code = sim.readFile('/home/student/net_audit.py');
          if (code && !sim.nodes.has('/lab/services_audit.json')) {
            await runPythonScript(sim, code, ['/home/student/net_audit.py']);
          }
          try {
            JSON.parse(sim.readFile('/lab/services_audit.json') ?? '');
            return ok('cli-runs', 'net_audit.py acepta --input y --output y genera JSON válido', true);
          } catch {
            return ok('cli-runs', 'net_audit.py acepta --input y --output y genera JSON válido', false);
          }
        },
      },
      {
        id: 'regex-sorted',
        label: 'Extrae los 3 servicios válidos ordenados (ssh:22, http:80, postgres:5432)',
        checkLinux: (sim) => {
          try {
            const d = JSON.parse(sim.readFile('/lab/services_audit.json') ?? '{}') as { services?: Array<{ name: string; port: number }> };
            const pairs = (d.services ?? []).map((s) => `${s.name}:${s.port}`);
            return ok('regex-sorted', 'Extrae los 3 servicios válidos ordenados (ssh:22, http:80, postgres:5432)', JSON.stringify(pairs) === JSON.stringify(['ssh:22', 'http:80', 'postgres:5432']));
          } catch {
            return ok('regex-sorted', 'Extrae los 3 servicios válidos ordenados (ssh:22, http:80, postgres:5432)', false);
          }
        },
      },
      {
        id: 'subproc-ver',
        label: 'Incluye python_version capturada mediante subprocess',
        checkLinux: (sim) => {
          try {
            const d = JSON.parse(sim.readFile('/lab/services_audit.json') ?? '{}') as { python_version?: string };
            return ok('subproc-ver', 'Incluye python_version capturada mediante subprocess', (d.python_version ?? '').includes('Python 3'));
          } catch {
            return ok('subproc-ver', 'Incluye python_version capturada mediante subprocess', false);
          }
        },
      },
    ],
  },
  {
    id: 'prog-python-audit',
    title: 'Python para SysAdmin: Auditoría de permisos inseguros',
    track: 'programming',
    lpicObjective: '104.5',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    programmingLanguage: 'python',
    defaultScriptPath: '/home/student/audit.py',
    starterScript: `#!/usr/bin/env python3
import json
import stat
from pathlib import Path

TARGET = Path("/lab/audit_target")
REPORT = Path("/lab/audit_report.json")

insecure = []
# Detecta archivos regulares con bit stat.S_IWOTH (o+w) dentro de TARGET:

REPORT.write_text(json.dumps({"insecure_files": sorted(insecure)}, indent=2))
print(f"Encontrados {len(insecure)} archivos inseguros")
`,
    theory: {
      summary:
        'Python permite recorrer árboles con `pathlib`, inspeccionar bits de permisos con `stat.S_IWOTH` y exportar reportes estructurados en JSON.',
      keyCommands: [
        { cmd: 'Path.rglob("*")', desc: 'Recorre recursivamente' },
        { cmd: 'bool(p.stat().st_mode & stat.S_IWOTH)', desc: 'Comprueba o+w' },
      ],
    },
    mission:
      'Completa `/home/student/audit.py` para detectar los archivos regulares con permiso `o+w` (`stat.S_IWOTH`) dentro de `/lab/audit_target` y generar `/lab/audit_report.json`.',
    objectives: [
      { id: 'json-valid', label: '/lab/audit_report.json existe y es JSON válido' },
      { id: 'detect-insecure', label: 'Detecta exactamente los 2 archivos inseguros (db.conf y run.sh)' },
    ],
    hints: [
      'Dentro de `for p in TARGET.rglob("*"):`, verifica `if p.is_file() and (p.stat().st_mode & stat.S_IWOTH): insecure.append(str(p))`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/audit_target/sub');
      sim.writeFile('/lab/audit_target/readme.txt', '', false, 0o644);
      sim.writeFile('/lab/audit_target/db.conf', '', false, 0o666);
      sim.writeFile('/lab/audit_target/sub/run.sh', '', false, 0o757);
    },
    linuxChecks: [
      {
        id: 'json-valid',
        label: '/lab/audit_report.json existe y es JSON válido',
        checkLinux: (sim) => {
          try {
            JSON.parse(sim.readFile('/lab/audit_report.json') ?? '');
            return ok('json-valid', '/lab/audit_report.json existe y es JSON válido', true);
          } catch {
            return ok('json-valid', '/lab/audit_report.json existe y es JSON válido', false);
          }
        },
      },
      {
        id: 'detect-insecure',
        label: 'Detecta exactamente los 2 archivos inseguros (db.conf y run.sh)',
        checkLinux: (sim) => {
          try {
            const d = JSON.parse(sim.readFile('/lab/audit_report.json') ?? '{}') as { insecure_files?: string[] };
            const files = [...(d.insecure_files ?? [])].sort();
            return ok(
              'detect-insecure',
              'Detecta exactamente los 2 archivos inseguros (db.conf y run.sh)',
              JSON.stringify(files) === JSON.stringify(['/lab/audit_target/db.conf', '/lab/audit_target/sub/run.sh'])
            );
          } catch {
            return ok('detect-insecure', 'Detecta exactamente los 2 archivos inseguros (db.conf y run.sh)', false);
          }
        },
      },
    ],
  },
  {
    id: 'lpic-avanzado-troubleshooting-permisos-path',
    title: 'Troubleshooting Linux: Reparar despliegue roto para appuser',
    track: 'lpic-101',
    lpicObjective: '104.5',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 18,
    theory: {
      summary:
        'Un servicio puede fallar por causas encadenadas: CRLF (`\\r\\n`), permisos insuficientes, propietario erróneo o symlinks rotos. Diagnóstica probando con `su -s /bin/bash appuser -c /lab/deploy/start_app.sh`.',
      keyCommands: [
        { cmd: 'su -s /bin/bash appuser -c /lab/deploy/start_app.sh', desc: 'Reproduce el fallo como el usuario afectado' },
        { cmd: "sed -i 's/\\r$//' archivo", desc: 'Elimina CRLF' },
        { cmd: 'ln -sfn /lab/deploy/v3 /lab/deploy/current', desc: 'Reemplaza symlink roto' },
      ],
    },
    mission:
      'El script `/lab/deploy/start_app.sh` falla como `appuser`. Repáralo: (1) limpia CRLF y asigna `750` a `/lab/deploy/start_app.sh`; (2) asigna `/lab/deploy/data` a `appuser:appgrp` con modo `2770`; (3) corrige `/lab/deploy/current` -> `/lab/deploy/v3`; (4) verifica que al ejecutarse como `appuser` cree `/lab/deploy/data/started.ok`.',
    objectives: [
      { id: 'script-fixed', label: '/lab/deploy/start_app.sh sin CRLF y con modo 750' },
      { id: 'data-fixed', label: '/lab/deploy/data pertenece a appuser:appgrp con modo 2770' },
      { id: 'app-runs', label: 'start_app.sh se ejecuta sin error como appuser y crea started.ok' },
    ],
    hints: [
      'Ejecuta `sed -i "s/\\r$//" /lab/deploy/start_app.sh && chmod 750 /lab/deploy/start_app.sh`, `chown appuser:appgrp /lab/deploy/data && chmod 2770 /lab/deploy/data`, `ln -sfn /lab/deploy/v3 /lab/deploy/current` y `su -s /bin/bash appuser -c /lab/deploy/start_app.sh`.',
    ],
    setupLinux: (sim) => {
      sim.execute('mkdir -p /lab/deploy/v3 /lab/deploy/data && groupadd appgrp && useradd -m -g appgrp appuser');
      sim.writeFile('/lab/deploy/v3/app.bin', 'APP_V3_READY\n');
      sim.execute('ln -sfn /lab/deploy/broken_target /lab/deploy/current');
      sim.execute('chown root:root /lab/deploy/data && chmod 700 /lab/deploy/data');
      sim.writeFile('/lab/deploy/start_app.sh', '#!/bin/bash\r\ncat /lab/deploy/current/app.bin > /lab/deploy/data/started.ok\r\n', false, 0o640);
      sim.execute('chown root:appgrp /lab/deploy/start_app.sh');
    },
    linuxChecks: [
      {
        id: 'script-fixed',
        label: '/lab/deploy/start_app.sh sin CRLF y con modo 750',
        checkLinux: (sim) => {
          const n = sim.nodes.get('/lab/deploy/start_app.sh');
          return ok('script-fixed', '/lab/deploy/start_app.sh sin CRLF y con modo 750', Boolean(n && !n.content.includes('\r') && n.mode === 0o750));
        },
      },
      {
        id: 'data-fixed',
        label: '/lab/deploy/data pertenece a appuser:appgrp con modo 2770',
        checkLinux: (sim) => {
          const n = sim.nodes.get('/lab/deploy/data');
          return ok('data-fixed', '/lab/deploy/data pertenece a appuser:appgrp con modo 2770', Boolean(n && n.uid === 'appuser' && n.gid === 'appgrp' && n.mode === 0o2770));
        },
      },
      {
        id: 'app-runs',
        label: 'start_app.sh se ejecuta sin error como appuser y crea started.ok',
        checkLinux: (sim) => {
          const r = sim.execute('su -s /bin/bash appuser -c /lab/deploy/start_app.sh');
          return ok('app-runs', 'start_app.sh se ejecuta sin error como appuser y crea started.ok', r.exitCode === 0 && sim.resolveSymlinks('/lab/deploy/current') === '/lab/deploy/v3' && (sim.readFile('/lab/deploy/data/started.ok') ?? '').trim() === 'APP_V3_READY');
        },
      },
    ],
  },
  {
    id: 'lpic-avanzado-hardening-suid-find',
    title: 'Hardening Linux: Auditoría de SUID/SGID y archivos grandes',
    track: 'lpic-101',
    lpicObjective: '104.5',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    theory: {
      summary:
        'Un paso clave de hardening en Linux es auditar binarios con bit SUID (`4000`) mediante `find -perm -4000` y retirarlo cuando no sea necesario (`chmod u-s`).',
      keyCommands: [
        { cmd: 'find /ruta -type f -perm -4000', desc: 'Busca archivos SUID' },
        { cmd: 'chmod u-s archivo', desc: 'Retira bit SUID' },
        { cmd: 'find /ruta -type f -size +100k', desc: 'Localiza archivos > 100 KB' },
      ],
    },
    mission:
      'Audita `/lab/bin_audit`: (1) guarda las rutas con bit SUID (`-perm -4000`) en `/lab/suid_found.txt`; (2) retira el bit SUID con `chmod u-s`; (3) guarda los archivos `> 100k` en `/lab/large_files.txt`.',
    objectives: [
      { id: 'suid-logged', label: '/lab/suid_found.txt registra los 2 archivos SUID iniciales (helper y legacy.sh)' },
      { id: 'suid-cleaned', label: 'Ya no queda ningún archivo con SUID en /lab/bin_audit' },
      { id: 'large-logged', label: '/lab/large_files.txt identifica dump.bin (>100k)' },
    ],
    hints: [
      'Usa `find /lab/bin_audit -type f -perm -4000 > /lab/suid_found.txt`, `find /lab/bin_audit -type f -perm -4000 -exec chmod u-s {} +` y `find /lab/bin_audit -type f -size +100k > /lab/large_files.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/bin_audit/sub');
      sim.writeFile('/lab/bin_audit/normal.sh', 'ok\n', false, 0o755);
      sim.writeFile('/lab/bin_audit/helper', 'suid\n', false, 0o4755);
      sim.writeFile('/lab/bin_audit/sub/legacy.sh', 'suid2\n', false, 0o4750);
      sim.execute('truncate -s 150k /lab/bin_audit/dump.bin');
    },
    linuxChecks: [
      {
        id: 'suid-logged',
        label: '/lab/suid_found.txt registra los 2 archivos SUID iniciales (helper y legacy.sh)',
        checkLinux: (sim) => {
          const t = sim.readFile('/lab/suid_found.txt') ?? '';
          return ok('suid-logged', '/lab/suid_found.txt registra los 2 archivos SUID iniciales (helper y legacy.sh)', t.includes('helper') && t.includes('legacy.sh'));
        },
      },
      {
        id: 'suid-cleaned',
        label: 'Ya no queda ningún archivo con SUID en /lab/bin_audit',
        checkLinux: (sim) => {
          const r = sim.execute('find /lab/bin_audit -type f -perm -4000');
          return ok('suid-cleaned', 'Ya no queda ningún archivo con SUID en /lab/bin_audit', r.stdout.trim() === '');
        },
      },
      {
        id: 'large-logged',
        label: '/lab/large_files.txt identifica dump.bin (>100k)',
        checkLinux: (sim) => {
          const lines = (sim.readFile('/lab/large_files.txt') ?? '').trim().split('\n').filter(Boolean);
          return ok('large-logged', '/lab/large_files.txt identifica dump.bin (>100k)', lines.length === 1 && lines[0].includes('dump.bin'));
        },
      },
    ],
  },
  {
    id: 'lpic-avanzado-rocky-rpm-ldd-systemd',
    title: 'Rocky Linux Avanzado: ldd, rpm -qc y unidad systemd',
    track: 'lpic-101',
    lpicObjective: '102.3',
    environment: 'rocky',
    difficulty: 'Avanzado',
    estimatedMinutes: 18,
    theory: {
      summary:
        'En LPIC-101 debes inspeccionar dependencias dinámicas (`ldd`), archivos de configuración de un paquete (`rpm -qc`) y redactar unidades `systemd` en `/etc/systemd/system/*.service`.',
      keyCommands: [
        { cmd: 'ldd /usr/bin/bash', desc: 'Muestra bibliotecas compartidas' },
        { cmd: 'rpm -qc cronie', desc: 'Lista archivos de configuración RPM' },
      ],
    },
    mission:
      'En Rocky Linux: (1) guarda `ldd /usr/bin/bash` en `/lab/bash_libs.txt`; (2) guarda `rpm -qc cronie` en `/lab/cronie_configs.txt`; (3) crea `/etc/systemd/system/backup-agent.service` con `[Unit]`, `[Service]` (`ExecStart=/usr/local/bin/backup-agent.sh`) e `[Install]` (`WantedBy=multi-user.target`).',
    objectives: [
      { id: 'ldd-ok', label: '/lab/bash_libs.txt contiene las librerías dinámicas (libc.so)' },
      { id: 'rpm-qc-ok', label: '/lab/cronie_configs.txt lista los archivos de configuración de cronie' },
      { id: 'unit-ok', label: '/etc/systemd/system/backup-agent.service tiene estructura [Unit]/[Service]/[Install] válida' },
    ],
    hints: [
      'Ejecuta `ldd /usr/bin/bash > /lab/bash_libs.txt` y `rpm -qc cronie > /lab/cronie_configs.txt`, y redacta el archivo `.service` con `cat <<\'EOF\' > /etc/systemd/system/backup-agent.service`.',
    ],
    setupLinux: (sim) => {
      sim.writeFile('/usr/local/bin/backup-agent.sh', '#!/bin/sh\nexit 0\n', false, 0o755);
    },
    linuxChecks: [
      {
        id: 'ldd-ok',
        label: '/lab/bash_libs.txt contiene las librerías dinámicas (libc.so)',
        checkLinux: (sim) => ok('ldd-ok', '/lab/bash_libs.txt contiene las librerías dinámicas (libc.so)', (sim.readFile('/lab/bash_libs.txt') ?? '').includes('libc.so')),
      },
      {
        id: 'rpm-qc-ok',
        label: '/lab/cronie_configs.txt lista los archivos de configuración de cronie',
        checkLinux: (sim) => ok('rpm-qc-ok', '/lab/cronie_configs.txt lista los archivos de configuración de cronie', (sim.readFile('/lab/cronie_configs.txt') ?? '').includes('/etc/')),
      },
      {
        id: 'unit-ok',
        label: '/etc/systemd/system/backup-agent.service tiene estructura [Unit]/[Service]/[Install] válida',
        checkLinux: (sim) => {
          const u = sim.readFile('/etc/systemd/system/backup-agent.service') ?? '';
          return ok('unit-ok', '/etc/systemd/system/backup-agent.service tiene estructura [Unit]/[Service]/[Install] válida', u.includes('[Unit]') && u.includes('ExecStart=/usr/local/bin/backup-agent.sh') && u.includes('WantedBy=multi-user.target'));
        },
      },
    ],
  },
  {
    id: 'net-multi-tcp-audit',
    title: 'Redes + Python: Escáner de puertos TCP contra srv-target',
    track: 'programming',
    lpicObjective: '109.3',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 18,
    programmingLanguage: 'python',
    defaultScriptPath: '/home/student/port_audit.py',
    starterScript: `#!/usr/bin/env python3
import json
import socket
from pathlib import Path

HOST = "srv-target"
PORTS = [8080, 9090, 9999]
open_ports = []

# Completa el escaneo con socket.create_connection((HOST, port), timeout=1.5):

Path("/lab/open_ports.json").write_text(
    json.dumps({"host": HOST, "open_ports": sorted(open_ports)}, indent=2)
)
print("Puertos abiertos:", open_ports)
`,
    theory: {
      summary:
        'El módulo `socket` de Python permite verificar conectividad TCP real entre nodos (`socket.create_connection((host, port), timeout=1.5)`).',
      keyCommands: [
        { cmd: 'with socket.create_connection((host, port), timeout=1.5):', desc: 'Prueba conexión TCP' },
      ],
    },
    mission:
      'Completa `/home/student/port_audit.py` para auditar `[8080, 9090, 9999]` en `srv-target` y generar `/lab/open_ports.json`.',
    objectives: [
      { id: 'ports-json', label: '/lab/open_ports.json existe y es JSON válido' },
      { id: 'ports-exact', label: 'Detecta exactamente [8080, 9090] como abiertos (9999 cerrado)' },
    ],
    hints: [
      'Usa `for port in PORTS: try: with socket.create_connection((HOST, port), timeout=1.5): open_ports.append(port) except OSError: pass`.',
    ],
    setupLinux: (sim) => {
      sim.peer = { hostname: 'srv-target', openPorts: [8080, 9090], httpFiles: {} };
    },
    linuxChecks: [
      {
        id: 'ports-json',
        label: '/lab/open_ports.json existe y es JSON válido',
        checkLinux: (sim) => {
          try {
            JSON.parse(sim.readFile('/lab/open_ports.json') ?? '');
            return ok('ports-json', '/lab/open_ports.json existe y es JSON válido', true);
          } catch {
            return ok('ports-json', '/lab/open_ports.json existe y es JSON válido', false);
          }
        },
      },
      {
        id: 'ports-exact',
        label: 'Detecta exactamente [8080, 9090] como abiertos (9999 cerrado)',
        checkLinux: (sim) => {
          try {
            const d = JSON.parse(sim.readFile('/lab/open_ports.json') ?? '{}') as { host?: string; open_ports?: number[] };
            return ok('ports-exact', 'Detecta exactamente [8080, 9090] como abiertos (9999 cerrado)', d.host === 'srv-target' && JSON.stringify(d.open_ports) === JSON.stringify([8080, 9090]));
          } catch {
            return ok('ports-exact', 'Detecta exactamente [8080, 9090] como abiertos (9999 cerrado)', false);
          }
        },
      },
    ],
  },
  {
    id: 'prog-avanzado-bash-logrotate-trap',
    title: 'Bash Avanzado: Rotación segura con lockfile y trap EXIT',
    track: 'programming',
    lpicObjective: '105.2',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 18,
    programmingLanguage: 'bash',
    defaultScriptPath: '/home/student/safe_rotate.sh',
    starterScript: `#!/usr/bin/env bash
set -euo pipefail

LOCK="/lab/rotate.lock"
LOG="/lab/logs/app.log"
ARCHIVE="/lab/logs/app.log.1.gz"

# 1. Si existe $LOCK sal con exit 1
# 2. Crea $LOCK y configura trap 'rm -f "$LOCK"' EXIT
# 3. Comprime $LOG en $ARCHIVE y trunca $LOG (: > "$LOG")
`,
    theory: {
      summary:
        'Un lockfile evita ejecuciones concurrentes y `trap cleanup EXIT` garantiza la limpieza aunque ocurra un error.',
      keyCommands: [
        { cmd: 'trap \'rm -f "$LOCK"\' EXIT', desc: 'Limpieza automática al salir' },
        { cmd: 'gzip -c "$LOG" > "$ARCHIVE" && : > "$LOG"', desc: 'Rota y trunca el log' },
      ],
    },
    mission:
      'Completa `/home/student/safe_rotate.sh` con `trap` y `/lab/rotate.lock` para rotar `/lab/logs/app.log` a `/lab/logs/app.log.1.gz`, dejar `/lab/logs/app.log` vacío y limpiar el lock.',
    objectives: [
      { id: 'lock-guard', label: 'Aborta con exit 1 si /lab/rotate.lock ya existe' },
      { id: 'rotated-ok', label: 'Genera app.log.1.gz válido, vacía app.log y limpia rotate.lock' },
    ],
    hints: [
      'Comprueba `if [ -e "$LOCK" ]; then exit 1; fi`, haz `touch "$LOCK"`, `trap \'rm -f "$LOCK"\' EXIT`, `gzip -c "$LOG" > "$ARCHIVE"` y `: > "$LOG"`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/logs');
      sim.writeFile('/lab/logs/app.log', 'line1\nline2\nline3\n');
    },
    linuxChecks: [
      {
        id: 'lock-guard',
        label: 'Aborta con exit 1 si /lab/rotate.lock ya existe',
        checkLinux: (sim) => {
          const code = sim.readFile('/home/student/safe_rotate.sh');
          if (!code) return ok('lock-guard', 'Aborta con exit 1 si /lab/rotate.lock ya existe', false);
          sim.writeFile('/lab/rotate.lock', '1');
          const r = sim.execute(code);
          sim.nodes.delete('/lab/rotate.lock');
          return ok('lock-guard', 'Aborta con exit 1 si /lab/rotate.lock ya existe', r.exitCode !== 0);
        },
      },
      {
        id: 'rotated-ok',
        label: 'Genera app.log.1.gz válido, vacía app.log y limpia rotate.lock',
        checkLinux: (sim) => {
          const z = sim.execute('zcat /lab/logs/app.log.1.gz');
          const logLen = (sim.readFile('/lab/logs/app.log') ?? 'missing').length;
          return ok('rotated-ok', 'Genera app.log.1.gz válido, vacía app.log y limpia rotate.lock', z.stdout.includes('line1') && logLen === 0 && !sim.nodes.has('/lab/rotate.lock'));
        },
      },
    ],
  },
  {
    id: 'prog-avanzado-python-incident-responder',
    title: 'Python Avanzado: Analizador de incidentes de firewall y disco',
    track: 'programming',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 20,
    programmingLanguage: 'python',
    defaultScriptPath: '/home/student/incident_report.py',
    starterScript: `#!/usr/bin/env python3
import argparse
from collections import Counter
import json
import re
import subprocess
from pathlib import Path

def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--log", default="/lab/firewall.log")
    parser.add_argument("--out", default="/lab/incident_report.json")
    args = parser.parse_args()

    # Analiza DENY SRC=<ip> DPT=<port> y df -P / aquí:

if __name__ == "__main__":
    main()
`,
    theory: {
      summary:
        'Combina `re` + `collections.Counter` para detectar IPs atacantes y `subprocess.run(["df", "-P", "/"])` para obtener métricas del sistema en JSON.',
      keyCommands: [
        { cmd: 're.search(r"DENY\\s+SRC=([\\d.]+)\\s+DPT=(\\d+)", line)', desc: 'Extrae IP y puerto' },
        { cmd: 'Counter(ips)', desc: 'Cuenta eventos por IP' },
      ],
    },
    mission:
      'Completa `/home/student/incident_report.py` para analizar `/lab/firewall.log` y generar `/lab/incident_report.json` con `blocked_ips` (>=3 DENY), `top_ports`, `disk_use_percent` y `severity`.',
    objectives: [
      { id: 'report-json', label: '/lab/incident_report.json existe y tiene todas las claves requeridas' },
      { id: 'ips-detected', label: 'Detecta 185.10.20.30 en blocked_ips y severity="HIGH"' },
      { id: 'disk-metric', label: 'disk_use_percent es un entero válido extraído de df -P /' },
    ],
    hints: [
      'En `df -P /`, toma la segunda línea `.split()[4].rstrip("%")` como entero.',
    ],
    setupLinux: (sim) => {
      sim.writeFile(
        '/lab/firewall.log',
        [
          '2026-12-14T10:00:01Z kernel: ALLOW SRC=10.0.0.2 DPT=443',
          '2026-12-14T10:00:05Z kernel: DENY SRC=185.10.20.30 DPT=22',
          '2026-12-14T10:00:08Z kernel: DENY SRC=185.10.20.30 DPT=22',
          '2026-12-14T10:00:12Z kernel: DENY SRC=198.51.100.4 DPT=3389',
          '2026-12-14T10:00:15Z kernel: DENY SRC=185.10.20.30 DPT=23',
          '2026-12-14T10:00:20Z kernel: DENY SRC=185.10.20.30 DPT=22',
        ].join('\n') + '\n'
      );
    },
    linuxChecks: [
      {
        id: 'report-json',
        label: '/lab/incident_report.json existe y tiene todas las claves requeridas',
        checkLinux: (sim) => {
          try {
            const d = JSON.parse(sim.readFile('/lab/incident_report.json') ?? '{}') as Record<string, unknown>;
            return ok('report-json', '/lab/incident_report.json existe y tiene todas las claves requeridas', ['blocked_ips', 'top_ports', 'disk_use_percent', 'severity'].every((k) => k in d));
          } catch {
            return ok('report-json', '/lab/incident_report.json existe y tiene todas las claves requeridas', false);
          }
        },
      },
      {
        id: 'ips-detected',
        label: 'Detecta 185.10.20.30 en blocked_ips y severity="HIGH"',
        checkLinux: (sim) => {
          try {
            const d = JSON.parse(sim.readFile('/lab/incident_report.json') ?? '{}') as { blocked_ips?: string[]; severity?: string };
            return ok('ips-detected', 'Detecta 185.10.20.30 en blocked_ips y severity="HIGH"', JSON.stringify(d.blocked_ips) === JSON.stringify(['185.10.20.30']) && d.severity === 'HIGH');
          } catch {
            return ok('ips-detected', 'Detecta 185.10.20.30 en blocked_ips y severity="HIGH"', false);
          }
        },
      },
      {
        id: 'disk-metric',
        label: 'disk_use_percent es un entero válido extraído de df -P /',
        checkLinux: (sim) => {
          try {
            const d = JSON.parse(sim.readFile('/lab/incident_report.json') ?? '{}') as { disk_use_percent?: unknown };
            return ok('disk-metric', 'disk_use_percent es un entero válido extraído de df -P /', typeof d.disk_use_percent === 'number' && d.disk_use_percent >= 0 && d.disk_use_percent <= 100);
          } catch {
            return ok('disk-metric', 'disk_use_percent es un entero válido extraído de df -P /', false);
          }
        },
      },
    ],
  },
  {
    id: 'prog-avanzado-python-unittest-api',
    title: 'Python Avanzado: Tests automatizados (unittest) para SysAdmin',
    track: 'programming',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 18,
    programmingLanguage: 'python',
    defaultScriptPath: '/home/student/test_sys_metrics.py',
    starterScript: `#!/usr/bin/env python3
import sys
import unittest
sys.path.insert(0, "/home/student")
from sys_metrics import is_disk_critical, parse_load_avg

class TestSysMetrics(unittest.TestCase):
    def test_parse_load_avg(self) -> None:
        # assertEqual sobre "load average: 1.25, 0.90, 0.50" == 1.25
        pass

    def test_disk_thresholds(self) -> None:
        # assertTrue("90%"), assertTrue("85%"), assertFalse("40%")
        pass

    def test_invalid_percent_raises(self) -> None:
        # with self.assertRaises(ValueError): is_disk_critical("invalid")
        pass

if __name__ == "__main__":
    unittest.main()
`,
    theory: {
      summary:
        'La librería estándar `unittest` permite validar parsers de logs, umbrales de alertas y manejo de entradas inválidas sin instalar dependencias externas.',
      keyCommands: [
        { cmd: 'self.assertEqual(obtenido, esperado)', desc: 'Verifica igualdad' },
        { cmd: 'with self.assertRaises(ValueError):', desc: 'Comprueba excepciones' },
      ],
    },
    mission:
      'Completa las 3 pruebas reales en `/home/student/test_sys_metrics.py` verificando `parse_load_avg` e `is_disk_critical` (disponibles en `/home/student/sys_metrics.py`) y ejecútalo.',
    objectives: [
      { id: 'uses-assertions', label: 'El archivo implementa assertEqual, assertTrue/assertFalse y assertRaises' },
      { id: 'unittest-pass', label: 'unittest ejecuta 3 tests y todos pasan' },
    ],
    hints: [
      'Usa `self.assertEqual`, `self.assertTrue`, `self.assertFalse` y `with self.assertRaises(ValueError):`.',
    ],
    setupLinux: (sim) => {
      sim.writeFile(
        '/home/student/sys_metrics.py',
        [
          'import re',
          'def parse_load_avg(uptime_line: str) -> float:',
          '    m = re.search(r"load average:\\s*([0-9]+\\.[0-9]+)", uptime_line)',
          '    if not m: raise ValueError("No load average found")',
          '    return float(m.group(1))',
          'def is_disk_critical(percent_str: str, threshold: int = 85) -> bool:',
          '    val = int(percent_str.strip().rstrip("%"))',
          '    return val >= threshold',
        ].join('\n') + '\n'
      );
    },
    linuxChecks: [
      {
        id: 'uses-assertions',
        label: 'El archivo implementa assertEqual, assertTrue/assertFalse y assertRaises',
        checkLinux: (sim) => {
          const code = sim.readFile('/home/student/test_sys_metrics.py') ?? '';
          return ok('uses-assertions', 'El archivo implementa assertEqual, assertTrue/assertFalse y assertRaises', code.includes('assertEqual') && code.includes('assertTrue') && code.includes('assertRaises'));
        },
      },
      {
        id: 'unittest-pass',
        label: 'unittest ejecuta 3 tests y todos pasan',
        checkLinux: async (sim) => {
          const code = sim.readFile('/home/student/test_sys_metrics.py') ?? '';
          if (!code.includes('assertEqual')) return ok('unittest-pass', 'unittest ejecuta 3 tests y todos pasan', false);
          const r = await runPythonScript(sim, code, ['/home/student/test_sys_metrics.py']);
          return ok('unittest-pass', 'unittest ejecuta 3 tests y todos pasan', r.exitCode === 0 && (r.stdout + r.stderr).includes('Ran 3 tests'));
        },
      },
    ],
  },
];
