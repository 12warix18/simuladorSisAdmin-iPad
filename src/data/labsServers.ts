import type { LabCheckResult } from '../types';
import type { WebLabDefinition } from './labsLinux';

function ok(id: string, label: string, passed: boolean, detail?: string): LabCheckResult {
  return { id, label, passed, detail: detail ?? (passed ? 'Correcto' : 'Pendiente o incorrecto') };
}

export const LINUX_SERVER_LABS: WebLabDefinition[] = [
  {
    id: 'linux-srv-averia-disco-inodos-logs',
    title: 'Servidores Linux Avería: Disco lleno, Inodos y Logs desbordados',
    track: 'lpic-101',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    lpicObjective: 'Servidores Linux',
    theory: {
      summary:
        'Cuando un servidor Linux se queda sin espacio o sin inodos, borrar ficheros residuales y truncar logs abiertos con `truncate -s 0` (sin romper el descriptor de archivo del servicio) recupera el sistema sin reiniciar.',
      keyCommands: [
        { cmd: 'df -h && du -sh /var/log/app/*', desc: 'Detecta particiones saturadas y archivos grandes' },
        { cmd: 'truncate -s 0 /var/log/app/access.log', desc: 'Vacía un log activo conservando su inodo' },
        { cmd: 'rm -f /var/log/app/core_dump.bin /tmp/cache_inodes/*.tmp', desc: 'Elimina volcados y temporales acumulados' },
      ],
    },
    mission:
      'El servidor web reporta error de escritura por disco e inodos agotados: (1) elimina `/var/log/app/core_dump.bin` y los ficheros temporales en `/tmp/cache_inodes/*.tmp`; (2) vacía `/var/log/app/access.log` sin eliminarlo (`truncate -s 0 /var/log/app/access.log`); (3) verifica el espacio guardando `df -h > /lab/disk_fixed.txt`.',
    objectives: [
      { id: 'srv-rm-dumps', label: 'Volcado core_dump.bin y temporales de /tmp/cache_inodes eliminados' },
      { id: 'srv-trunc', label: '/var/log/app/access.log existente y truncado a 0 bytes' },
      { id: 'srv-df', label: 'Evidencia df -h guardada en /lab/disk_fixed.txt' },
    ],
    hints: [
      'Ejecuta `rm -f /var/log/app/core_dump.bin /tmp/cache_inodes/*.tmp`.',
      'Vacía el log con `truncate -s 0 /var/log/app/access.log`.',
      'Guarda el reporte con `df -h > /lab/disk_fixed.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/var/log/app');
      sim.ensureDir('/tmp/cache_inodes');
      sim.ensureDir('/lab');
      sim.writeFile('/var/log/app/access.log', 'GET / 200\n'.repeat(120));
      sim.writeFile('/var/log/app/core_dump.bin', 'CORE_DUMP_CORRUPTED_DATA\n');
      sim.writeFile('/tmp/cache_inodes/stale_1.tmp', '1\n');
      sim.writeFile('/tmp/cache_inodes/stale_2.tmp', '2\n');
      sim.writeFile('/tmp/cache_inodes/stale_3.tmp', '3\n');
    },
    linuxChecks: [
      {
        id: 'srv-rm-dumps',
        label: 'Volcado core_dump.bin y temporales de /tmp/cache_inodes eliminados',
        checkLinux: (sim) =>
          ok(
            'srv-rm-dumps',
            'Volcado core_dump.bin y temporales de /tmp/cache_inodes eliminados',
            !sim.nodes.has('/var/log/app/core_dump.bin') &&
              !sim.nodes.has('/tmp/cache_inodes/stale_1.tmp') &&
              !sim.nodes.has('/tmp/cache_inodes/stale_2.tmp') &&
              !sim.nodes.has('/tmp/cache_inodes/stale_3.tmp')
          ),
      },
      {
        id: 'srv-trunc',
        label: '/var/log/app/access.log existente y truncado a 0 bytes',
        checkLinux: (sim) => {
          const log = sim.readFile('/var/log/app/access.log');
          return ok(
            'srv-trunc',
            '/var/log/app/access.log existente y truncado a 0 bytes',
            log !== undefined && log.length === 0
          );
        },
      },
      {
        id: 'srv-df',
        label: 'Evidencia df -h guardada en /lab/disk_fixed.txt',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/disk_fixed.txt') ?? '';
          return ok('srv-df', 'Evidencia df -h guardada en /lab/disk_fixed.txt', txt.includes('Filesystem') || txt.includes('/'));
        },
      },
    ],
  },
  {
    id: 'linux-srv-averia-fstab-montaje',
    title: 'Servidores Linux Avería: Reparación de /etc/fstab y mount -a',
    track: 'lpic-101',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    lpicObjective: 'Servidores Linux',
    theory: {
      summary:
        'Un error tipográfico en `/etc/fstab` (tipo de sistema de archivos incorrecto o punto de montaje dañado) puede impedir que un servidor arranque o monte su almacenamiento tras un reinicio. Siempre valida cambios con `mount -a`.',
      keyCommands: [
        { cmd: 'cat /etc/fstab && mount -a', desc: 'Inspecciona la tabla de montajes y detecta errores' },
        { cmd: 'sed -i "s/ext99/ext4/g" /etc/fstab && mount -a', desc: 'Corrige el tipo de sistema de archivos y monta' },
      ],
    },
    mission:
      'Tras un cambio manual, `/mnt/data` no se monta al iniciar: (1) prueba `mount -a` para localizar el fallo en `/etc/fstab`; (2) corrige el sistema de archivos erróneo `ext99` a `ext4` en `/etc/fstab`; (3) ejecuta `mount -a` sin errores para dejar `/mnt/data` montado.',
    objectives: [
      { id: 'fstab-fix', label: '/etc/fstab define /mnt/data con tipo ext4 válido (sin ext99)' },
      { id: 'fstab-mounted', label: 'Sistema de archivos /mnt/data montado activamente tras mount -a' },
    ],
    hints: [
      'Ejecuta `cat /etc/fstab` y `mount -a` para ver el error `unknown filesystem type`.',
      'Ejecuta `sed -i "s/ext99/ext4/g" /etc/fstab` y luego `mount -a`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/mnt/data');
      sim.writeFile('/etc/fstab', '/dev/sda1 / ext4 defaults 1 1\n/dev/sdb1 /mnt/data ext99 defaults 0 2\n');
    },
    linuxChecks: [
      {
        id: 'fstab-fix',
        label: '/etc/fstab define /mnt/data con tipo ext4 válido (sin ext99)',
        checkLinux: (sim) => {
          const f = sim.readFile('/etc/fstab') ?? '';
          return ok(
            'fstab-fix',
            '/etc/fstab define /mnt/data con tipo ext4 válido (sin ext99)',
            f.includes('/mnt/data') && f.includes('ext4') && !f.includes('ext99')
          );
        },
      },
      {
        id: 'fstab-mounted',
        label: 'Sistema de archivos /mnt/data montado activamente tras mount -a',
        checkLinux: (sim) =>
          ok(
            'fstab-mounted',
            'Sistema de archivos /mnt/data montado activamente tras mount -a',
            sim.mountedFs.some((m) => m.mountPoint === '/mnt/data' && m.fsType === 'ext4')
          ),
      },
    ],
  },
  {
    id: 'linux-srv-averia-systemd-puerto-ocupado',
    title: 'Servidores Linux Avería: Proceso zombi/puerto ocupado y sintaxis Nginx',
    track: 'lpic-101',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    lpicObjective: 'Servidores Linux',
    theory: {
      summary:
        'Cuando un servicio `systemd` falla al arrancar, las dos causas más comunes son un error de sintaxis en su configuración (`nginx -t`) o otro proceso ocupando su puerto (`ps aux` / `kill`).',
      keyCommands: [
        { cmd: 'ps aux && kill <PID>', desc: 'Localiza y detiene el proceso que bloquea el puerto 80' },
        { cmd: 'nginx -t', desc: 'Valida la sintaxis antes de levantar el servicio' },
        { cmd: 'systemctl start nginx', desc: 'Arranca el demonio una vez resuelto el fallo' },
      ],
    },
    mission:
      'El servicio `nginx` está caído en producción: (1) localiza el proceso `legacy-http --port 80` (PID `8888`) con `ps aux` y detenlo con `kill 8888`; (2) corrige el punto y coma faltante en `server_name srv.corp.local` dentro de `/etc/nginx/nginx.conf` y verifica con `nginx -t`; (3) inicia `nginx` con `systemctl start nginx`.',
    objectives: [
      { id: 'srv-kill', label: 'Proceso bloqueante legacy-http (PID 8888) detenido' },
      { id: 'srv-nginx-ok', label: 'Configuración /etc/nginx/nginx.conf válida (nginx -t) y servicio activo' },
    ],
    hints: [
      'Ejecuta `kill 8888` tras verlo en `ps aux`.',
      'Ejecuta `sed -i "s/srv.corp.local$/srv.corp.local;/" /etc/nginx/nginx.conf` y compruébalo con `nginx -t`.',
      'Finaliza con `systemctl start nginx`.',
    ],
    setupLinux: (sim) => {
      sim.services.set('nginx', { active: false, enabled: true });
      sim.processes.push({ pid: 8888, cmd: 'legacy-http --port 80', nice: 0, stat: 'S' });
      sim.ensureDir('/etc/nginx');
      sim.writeFile(
        '/etc/nginx/nginx.conf',
        'server {\n  listen 80;\n  server_name srv.corp.local\n  root /var/www/html;\n}\n'
      );
    },
    linuxChecks: [
      {
        id: 'srv-kill',
        label: 'Proceso bloqueante legacy-http (PID 8888) detenido',
        checkLinux: (sim) => {
          const p = sim.processes.find((x) => x.pid === 8888);
          return ok('srv-kill', 'Proceso bloqueante legacy-http (PID 8888) detenido', !p || p.stat === 'Z');
        },
      },
      {
        id: 'srv-nginx-ok',
        label: 'Configuración /etc/nginx/nginx.conf válida (nginx -t) y servicio activo',
        checkLinux: (sim) => {
          const cfg = sim.readFile('/etc/nginx/nginx.conf') ?? '';
          return ok(
            'srv-nginx-ok',
            'Configuración /etc/nginx/nginx.conf válida (nginx -t) y servicio activo',
            cfg.includes('server_name srv.corp.local;') && sim.services.get('nginx')?.active === true
          );
        },
      },
    ],
  },
  {
    id: 'linux-srv-mant-ssl-backup-db',
    title: 'Servidores Linux Mantenimiento: Renovación TLS y Backup tar.gz',
    track: 'lpic-101',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 14,
    lpicObjective: 'Servidores Linux',
    theory: {
      summary:
        'El mantenimiento preventivo de servidores Linux incluye renovar certificados TLS antes de su vencimiento (`openssl req -x509`), respaldar `/etc/nginx` y certificados en `/var/backups/*.tar.gz`, y validar la recarga del servicio web.',
      keyCommands: [
        { cmd: 'openssl x509 -in /etc/ssl/certs/app.pem', desc: 'Comprueba la fecha Not After del certificado' },
        { cmd: 'openssl req -x509 -nodes -days 365 -subj /CN=srv.corp.local -out /etc/ssl/certs/app.pem', desc: 'Renueva certificado TLS' },
        { cmd: 'tar -czf /var/backups/srv_config.tar.gz /etc/nginx /etc/ssl/certs/app.pem', desc: 'Archiva backup comprimido de configuración' },
      ],
    },
    mission:
      'Ventana de mantenimiento programada: (1) verifica que `/etc/ssl/certs/app.pem` caducó en 2024 y renuévalo para `CN=srv.corp.local` con `openssl req -x509`; (2) crea el backup `/var/backups/srv_config.tar.gz` empaquetando `/etc/nginx` y `/etc/ssl/certs/app.pem`; (3) arranca `nginx`.',
    objectives: [
      { id: 'mant-cert', label: 'Certificado /etc/ssl/certs/app.pem renovado (CN=srv.corp.local, vigencia 2027)' },
      { id: 'mant-tar', label: 'Backup /var/backups/srv_config.tar.gz generado y nginx activo' },
    ],
    hints: [
      'Ejecuta `openssl req -x509 -nodes -days 365 -subj /CN=srv.corp.local -out /etc/ssl/certs/app.pem`.',
      'Ejecuta `tar -czf /var/backups/srv_config.tar.gz /etc/nginx /etc/ssl/certs/app.pem` y `systemctl start nginx`.',
    ],
    setupLinux: (sim) => {
      sim.services.set('nginx', { active: false, enabled: true });
      sim.ensureDir('/etc/ssl/certs');
      sim.ensureDir('/etc/nginx');
      sim.ensureDir('/var/backups');
      sim.writeFile('/etc/nginx/nginx.conf', 'server {\n  listen 443 ssl;\n  server_name srv.corp.local;\n}\n');
      sim.writeFile(
        '/etc/ssl/certs/app.pem',
        '-----BEGIN CERTIFICATE-----\nSubject: CN = srv.corp.local\nNot Before: Jan  1 00:00:00 2023 GMT\nNot After: Jan  1 00:00:00 2024 GMT\n-----END CERTIFICATE-----\n'
      );
    },
    linuxChecks: [
      {
        id: 'mant-cert',
        label: 'Certificado /etc/ssl/certs/app.pem renovado (CN=srv.corp.local, vigencia 2027)',
        checkLinux: (sim) => {
          const pem = sim.readFile('/etc/ssl/certs/app.pem') ?? '';
          return ok(
            'mant-cert',
            'Certificado /etc/ssl/certs/app.pem renovado (CN=srv.corp.local, vigencia 2027)',
            pem.includes('srv.corp.local') && pem.includes('2027')
          );
        },
      },
      {
        id: 'mant-tar',
        label: 'Backup /var/backups/srv_config.tar.gz generado y nginx activo',
        checkLinux: (sim) =>
          ok(
            'mant-tar',
            'Backup /var/backups/srv_config.tar.gz generado y nginx activo',
            sim.nodes.has('/var/backups/srv_config.tar.gz') && sim.services.get('nginx')?.active === true
          ),
      },
    ],
  },
];
