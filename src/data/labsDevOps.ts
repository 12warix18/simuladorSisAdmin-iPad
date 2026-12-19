import type { LabCheckResult } from '../types';
import type { WebLabDefinition } from './labsLinux';

function ok(id: string, label: string, passed: boolean, detail?: string): LabCheckResult {
  return { id, label, passed, detail: passed ? 'Correcto' : (detail ?? 'Condición no cumplida') };
}

export const DEVOPS_LABS: WebLabDefinition[] = [
  {
    id: 'devops-basico-docker-contenedores',
    title: 'Docker Básico: Contenedores, puertos y logs',
    track: 'devops',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    theory: {
      summary:
        'Docker empaqueta aplicaciones y dependencias en contenedores aislados. Conocer el ciclo de vida básico (`images`, `run -d -p --name`, `ps`, `logs`, `stop`) es esencial en administración moderna.',
      keyCommands: [
        { cmd: 'docker images', desc: 'Lista las imágenes locales disponibles' },
        { cmd: 'docker run -d --name <nom> -p 8080:80 <img >', desc: 'Lanza un contenedor en segundo plano mapeando puertos' },
        { cmd: 'docker logs <nom>', desc: 'Muestra la salida estándar del contenedor' },
        { cmd: 'docker stop <nom>', desc: 'Detiene un contenedor en ejecución' },
      ],
    },
    mission:
      'Despliega un servidor web en contenedor y retira el antiguo: (1) lista las imágenes disponibles con `docker images > /lab/images.txt`; (2) lanza un contenedor llamado `web-prod` con imagen `nginx:alpine` en background (`-d`) publicando el puerto `8080:80`; (3) guarda sus registros con `docker logs web-prod > /lab/web.log`; (4) detén el contenedor `legacy-app`.',
    objectives: [
      { id: 'img-list', label: '/lab/images.txt lista las imágenes Docker locales' },
      { id: 'web-up', label: 'Contenedor web-prod (nginx:alpine) ejecutándose en 8080:80' },
      { id: 'web-logs', label: '/lab/web.log contiene los logs de web-prod' },
      { id: 'legacy-off', label: 'Contenedor legacy-app detenido (Exited)' },
    ],
    hints: [
      'Ejecuta `docker images > /lab/images.txt` y comprueba los contenedores actuales con `docker ps`.',
      'Lanza el nuevo con `docker run -d --name web-prod -p 8080:80 nginx:alpine`.',
      'Captura logs y detén el legado: `docker logs web-prod > /lab/web.log` y `docker stop legacy-app`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
      sim.dockerContainers.push({
        id: 'old001122334',
        name: 'legacy-app',
        image: 'alpine:latest',
        status: 'Up',
        ports: '8000:8000',
        env: {},
        network: 'bridge',
        logs: ['[legacy] running deprecated service'],
      });
    },
    linuxChecks: [
      {
        id: 'img-list',
        label: '/lab/images.txt lista las imágenes Docker locales',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/images.txt') ?? '';
          return ok('img-list', '/lab/images.txt lista las imágenes Docker locales', txt.includes('nginx') && txt.includes('alpine'));
        },
      },
      {
        id: 'web-up',
        label: 'Contenedor web-prod (nginx:alpine) ejecutándose en 8080:80',
        checkLinux: (sim) => {
          const c = sim.dockerContainers.find((x) => x.name === 'web-prod');
          return ok(
            'web-up',
            'Contenedor web-prod (nginx:alpine) ejecutándose en 8080:80',
            Boolean(c && c.status === 'Up' && c.image === 'nginx:alpine' && c.ports.includes('8080:80'))
          );
        },
      },
      {
        id: 'web-logs',
        label: '/lab/web.log contiene los logs de web-prod',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/web.log') ?? '';
          return ok('web-logs', '/lab/web.log contiene los logs de web-prod', txt.includes('web-prod') && txt.includes('nginx'));
        },
      },
      {
        id: 'legacy-off',
        label: 'Contenedor legacy-app detenido (Exited)',
        checkLinux: (sim) => {
          const old = sim.dockerContainers.find((x) => x.name === 'legacy-app');
          return ok('legacy-off', 'Contenedor legacy-app detenido (Exited)', old?.status === 'Exited');
        },
      },
    ],
  },

  {
    id: 'devops-medio-docker-compose-redes',
    title: 'Docker Intermedio: Redes, volúmenes y Docker Compose',
    track: 'devops',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    theory: {
      summary:
        'Para stacks multi-contenedor se definen redes aisladas, volúmenes persistentes y archivos `docker-compose.yml` que orquestan varios servicios de forma declarativa.',
      keyCommands: [
        { cmd: 'docker network create <red>', desc: 'Crea una red bridge dedicada para aislar servicios' },
        { cmd: 'docker volume create <vol>', desc: 'Crea un volumen persistente para datos' },
        { cmd: 'docker compose up -d', desc: 'Levanta los servicios definidos en docker-compose.yml' },
      ],
    },
    mission:
      'Orquesta la pila `/lab/stack/docker-compose.yml`: (1) crea la red `app-net` y el volumen `db-data`; (2) entra en `/lab/stack` y levanta la pila con `docker compose up -d`; (3) verifica los servicios en ejecución guardando `docker ps > /lab/stack_status.txt`.',
    objectives: [
      { id: 'net-vol', label: 'Red app-net y volumen db-data creados' },
      { id: 'compose-up', label: 'Servicios stack-api y stack-db activos (Up)' },
      { id: 'stack-ps', label: '/lab/stack_status.txt muestra ambos contenedores activos' },
    ],
    hints: [
      'Ejecuta `docker network create app-net` y `docker volume create db-data`.',
      'Cambia de directorio con `cd /lab/stack` y ejecuta `docker compose up -d`.',
      'Guarda el estado con `docker ps > /lab/stack_status.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/stack');
      sim.writeFile(
        '/lab/stack/docker-compose.yml',
        [
          'services:',
          '  api:',
          '    image: nginx:alpine',
          '    container_name: stack-api',
          '    ports:',
          '      - "8081:80"',
          '    networks:',
          '      - app-net',
          '  db:',
          '    image: postgres:16',
          '    container_name: stack-db',
          '    volumes:',
          '      - db-data:/var/lib/postgresql/data',
          '    networks:',
          '      - app-net',
        ].join('\n')
      );
    },
    linuxChecks: [
      {
        id: 'net-vol',
        label: 'Red app-net y volumen db-data creados',
        checkLinux: (sim) =>
          ok(
            'net-vol',
            'Red app-net y volumen db-data creados',
            sim.dockerNetworks.includes('app-net') && sim.dockerVolumes.includes('db-data')
          ),
      },
      {
        id: 'compose-up',
        label: 'Servicios stack-api y stack-db activos (Up)',
        checkLinux: (sim) => {
          const api = sim.dockerContainers.find((c) => c.name === 'stack-api' && c.status === 'Up');
          const db = sim.dockerContainers.find((c) => c.name === 'stack-db' && c.status === 'Up');
          return ok('compose-up', 'Servicios stack-api y stack-db activos (Up)', Boolean(api && db));
        },
      },
      {
        id: 'stack-ps',
        label: '/lab/stack_status.txt muestra ambos contenedores activos',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/stack_status.txt') ?? '';
          return ok('stack-ps', '/lab/stack_status.txt muestra ambos contenedores activos', txt.includes('stack-api') && txt.includes('stack-db'));
        },
      },
    ],
  },

  {
    id: 'devops-basico-git-flujo',
    title: 'Git Básico: Inicializar repositorio, commits e historial',
    track: 'devops',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    theory: {
      summary:
        'Versionar ficheros de configuración e inventarios con Git permite auditar qué cambió, cuándo y revertir errores con seguridad.',
      keyCommands: [
        { cmd: 'git init', desc: 'Inicializa un repositorio Git vacío en el directorio actual' },
        { cmd: 'git add .', desc: 'Prepara archivos modificados/nuevos en el área de staging' },
        { cmd: 'git commit -m "mensaje"', desc: 'Guarda una instantánea inmutable en el historial' },
        { cmd: 'git log --oneline', desc: 'Lista el historial resumido de commits' },
      ],
    },
    mission:
      'Versiona el directorio `/lab/infra-repo`: (1) entra en `/lab/infra-repo` e inicializa Git (`git init`); (2) añade los archivos y realiza un primer commit con mensaje `"Initial infra"`; (3) añade una nueva línea `web02 ansible_host=10.0.0.12` al archivo `hosts.ini`, vuelve a hacer `git add hosts.ini` y un segundo commit `"Add web02"`; (4) exporta `git log --oneline > /lab/commits.txt`.',
    objectives: [
      { id: 'git-init', label: 'Repositorio Git inicializado en /lab/infra-repo' },
      { id: 'two-commits', label: 'Al menos 2 commits registrados y hosts.ini incluye web02' },
      { id: 'log-saved', label: '/lab/commits.txt contiene el historial de commits' },
    ],
    hints: [
      'Ejecuta `cd /lab/infra-repo` seguido de `git init`, `git add .` y `git commit -m "Initial infra"`.',
      'Edita el inventario: `echo "web02 ansible_host=10.0.0.12" >> hosts.ini`.',
      'Haz `git add hosts.ini`, `git commit -m "Add web02"` y `git log --oneline > /lab/commits.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/infra-repo');
      sim.writeFile('/lab/infra-repo/README.md', '# Inventario Infraestructura\n');
      sim.writeFile('/lab/infra-repo/hosts.ini', '[web]\nweb01 ansible_host=10.0.0.11\n');
    },
    linuxChecks: [
      {
        id: 'git-init',
        label: 'Repositorio Git inicializado en /lab/infra-repo',
        checkLinux: (sim) => ok('git-init', 'Repositorio Git inicializado en /lab/infra-repo', Boolean(sim.gitRepos['/lab/infra-repo'])),
      },
      {
        id: 'two-commits',
        label: 'Al menos 2 commits registrados y hosts.ini incluye web02',
        checkLinux: (sim) => {
          const repo = sim.gitRepos['/lab/infra-repo'];
          const hosts = sim.readFile('/lab/infra-repo/hosts.ini') ?? '';
          return ok(
            'two-commits',
            'Al menos 2 commits registrados y hosts.ini incluye web02',
            Boolean(repo && repo.commits.length >= 2 && hosts.includes('web02'))
          );
        },
      },
      {
        id: 'log-saved',
        label: '/lab/commits.txt contiene el historial de commits',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/commits.txt') ?? '';
          return ok('log-saved', '/lab/commits.txt contiene el historial de commits', txt.includes('Initial infra') && txt.includes('Add web02'));
        },
      },
    ],
  },

  {
    id: 'devops-medio-git-ramas-hotfix',
    title: 'Git Intermedio: Ramas de corrección (hotfix) y diff',
    track: 'devops',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    theory: {
      summary:
        'Trabajar cambios urgentes en una rama dedicada (`git checkout -b`) evita romper la rama principal mientras se revisa `git diff` antes de confirmar.',
      keyCommands: [
        { cmd: 'git checkout -b <rama>', desc: 'Crea y cambia a una nueva rama de trabajo' },
        { cmd: 'git diff', desc: 'Muestra diferencias respecto al último commit' },
        { cmd: 'git branch', desc: 'Lista todas las ramas y marca con * la activa' },
      ],
    },
    mission:
      'En `/lab/config-repo`, `dns.conf` apunta a una IP obsoleta (`192.0.2.99`): (1) entra en `/lab/config-repo` y crea la rama `hotfix-dns` (`git checkout -b hotfix-dns`); (2) reemplaza `192.0.2.99` por `1.1.1.1` en `dns.conf`; (3) registra los cambios (`git add dns.conf` + `git commit -m "Fix DNS resolver"`); (4) guarda `git branch > /lab/branches.txt`.',
    objectives: [
      { id: 'branch-active', label: 'Rama hotfix-dns creada y activa en /lab/config-repo' },
      { id: 'dns-fixed', label: 'dns.conf actualizado a 1.1.1.1 y confirmado en hotfix-dns' },
      { id: 'branches-file', label: '/lab/branches.txt muestra * hotfix-dns' },
    ],
    hints: [
      'Usa `cd /lab/config-repo` y `git checkout -b hotfix-dns`.',
      'Actualiza el fichero: `sed -i "s/192.0.2.99/1.1.1.1/" dns.conf`.',
      'Ejecuta `git add dns.conf && git commit -m "Fix DNS resolver" && git branch > /lab/branches.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/config-repo');
      sim.writeFile('/lab/config-repo/dns.conf', 'nameserver 192.0.2.99\n');
      sim.gitRepos['/lab/config-repo'] = {
        branch: 'main',
        branches: ['main'],
        staged: [],
        commits: [
          {
            hash: 'a100001',
            branch: 'main',
            message: 'Initial dns config',
            files: { 'dns.conf': 'nameserver 192.0.2.99\n' },
          },
        ],
      };
    },
    linuxChecks: [
      {
        id: 'branch-active',
        label: 'Rama hotfix-dns creada y activa en /lab/config-repo',
        checkLinux: (sim) => {
          const repo = sim.gitRepos['/lab/config-repo'];
          return ok(
            'branch-active',
            'Rama hotfix-dns creada y activa en /lab/config-repo',
            Boolean(repo && repo.branches.includes('hotfix-dns') && repo.branch === 'hotfix-dns')
          );
        },
      },
      {
        id: 'dns-fixed',
        label: 'dns.conf actualizado a 1.1.1.1 y confirmado en hotfix-dns',
        checkLinux: (sim) => {
          const repo = sim.gitRepos['/lab/config-repo'];
          const content = sim.readFile('/lab/config-repo/dns.conf') ?? '';
          const committedOnHotfix = repo?.commits.some(
            (c) => c.branch === 'hotfix-dns' && (c.files['dns.conf'] ?? '').includes('1.1.1.1')
          );
          return ok(
            'dns-fixed',
            'dns.conf actualizado a 1.1.1.1 y confirmado en hotfix-dns',
            content.includes('1.1.1.1') && !content.includes('192.0.2.99') && Boolean(committedOnHotfix)
          );
        },
      },
      {
        id: 'branches-file',
        label: '/lab/branches.txt muestra * hotfix-dns',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/branches.txt') ?? '';
          return ok('branches-file', '/lab/branches.txt muestra * hotfix-dns', txt.includes('* hotfix-dns'));
        },
      },
    ],
  },

  {
    id: 'lpic2-medio-web-nginx-apache',
    title: 'LPIC-2 Web: Validar sintaxis de Nginx y Apache HTTP',
    track: 'devops',
    lpicObjective: 'LPIC-2 208.1',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    theory: {
      summary:
        'Antes de recargar un servidor web en producción (objetivo LPIC-2 208), es obligatorio validar la configuración con `nginx -t` o `apache2ctl configtest` para no tumbar el servicio.',
      keyCommands: [
        { cmd: 'nginx -t', desc: 'Verifica la sintaxis de nginx.conf y virtual hosts' },
        { cmd: 'nginx -s reload', desc: 'Recarga la configuración de Nginx sin cortes' },
        { cmd: 'apache2ctl configtest', desc: 'Comprueba la sintaxis de Apache VirtualHosts' },
      ],
    },
    mission:
      'El VirtualHost `/etc/nginx/sites-enabled/portal.conf` tiene errores de sintaxis (`listen 80` sin punto y coma y una directiva inválida). (1) Corrige `/etc/nginx/sites-enabled/portal.conf` eliminando la línea inválida y cerrando con `;`; (2) verifica con `nginx -t > /lab/nginx_test.txt`; (3) recarga Nginx con `nginx -s reload`; (4) comprueba también Apache ejecutando `apache2ctl configtest > /lab/apache_test.txt`.',
    objectives: [
      { id: 'nginx-ok', label: 'nginx -t exitoso y guardado en /lab/nginx_test.txt' },
      { id: 'nginx-reloaded', label: 'Servicio nginx activo tras reload' },
      { id: 'apache-ok', label: '/lab/apache_test.txt contiene Syntax OK' },
    ],
    hints: [
      'Inspecciona `/etc/nginx/sites-enabled/portal.conf` con `cat`.',
      'Escribe un bloque válido: `server { listen 80; server_name portal.local; root /var/www/html; }` en `/etc/nginx/sites-enabled/portal.conf`.',
      'Ejecuta `nginx -t > /lab/nginx_test.txt`, `nginx -s reload` y `apache2ctl configtest > /lab/apache_test.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
      sim.services.set('nginx', { active: false, enabled: true });
      sim.writeFile(
        '/etc/nginx/sites-enabled/portal.conf',
        'server {\n  listen 80\n  server_name portal.local;\n  INVALID_OPTION yes;\n}\n'
      );
    },
    linuxChecks: [
      {
        id: 'nginx-ok',
        label: 'nginx -t exitoso y guardado en /lab/nginx_test.txt',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/nginx_test.txt') ?? '';
          const check = sim.execute('nginx -t');
          return ok('nginx-ok', 'nginx -t exitoso y guardado en /lab/nginx_test.txt', check.exitCode === 0 && txt.includes('test is successful'));
        },
      },
      {
        id: 'nginx-reloaded',
        label: 'Servicio nginx activo tras reload',
        checkLinux: (sim) => ok('nginx-reloaded', 'Servicio nginx activo tras reload', sim.services.get('nginx')?.active === true),
      },
      {
        id: 'apache-ok',
        label: '/lab/apache_test.txt contiene Syntax OK',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/apache_test.txt') ?? '';
          return ok('apache-ok', '/lab/apache_test.txt contiene Syntax OK', txt.includes('Syntax OK'));
        },
      },
    ],
  },

  {
    id: 'lpic2-avanzado-dns-bind-rndc',
    title: 'LPIC-2 DNS: Validación BIND9 (named-checkzone y rndc)',
    track: 'devops',
    lpicObjective: 'LPIC-2 207.2',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    theory: {
      summary:
        'En BIND9 (LPIC-2 207), antes de recargar el demonio DNS (`rndc reload`) y limpiar caché (`rndc flush`), se valida `named.conf` con `named-checkconf` y cada archivo de zona con `named-checkzone`.',
      keyCommands: [
        { cmd: 'named-checkconf', desc: 'Comprueba la sintaxis de /etc/bind/named.conf' },
        { cmd: 'named-checkzone <zona> <archivo>', desc: 'Valida registros SOA, NS y A de la zona' },
        { cmd: 'rndc reload / rndc flush', desc: 'Recarga zonas en BIND9 y limpia la caché DNS' },
      ],
    },
    mission:
      'Repara el archivo de zona `/etc/bind/db.corp.local`: (1) corrige el error `INVALID_SYNTAX` y añade el registro `api IN A 10.10.0.50`; (2) valida la zona con `named-checkzone corp.local /etc/bind/db.corp.local > /lab/zone_check.txt`; (3) aplica los cambios y purga caché ejecutando `rndc reload` y `rndc flush`.',
    objectives: [
      { id: 'zone-fixed', label: 'db.corp.local válido e incluye api IN A 10.10.0.50' },
      { id: 'zone-checked', label: '/lab/zone_check.txt confirma zona cargada OK' },
      { id: 'rndc-applied', label: 'rndc reload y rndc flush ejecutados' },
    ],
    hints: [
      'Limpia la línea errónea con `sed -i "/INVALID_SYNTAX/d" /etc/bind/db.corp.local` y añade `echo "api IN A 10.10.0.50" >> /etc/bind/db.corp.local`.',
      'Valida ejecutando `named-checkzone corp.local /etc/bind/db.corp.local > /lab/zone_check.txt`.',
      'Recarga BIND y limpia caché con `rndc reload` y `rndc flush`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
      sim.writeFile(
        '/etc/bind/db.corp.local',
        [
          '$TTL 86400',
          '@ IN SOA ns1.corp.local. admin.corp.local. (2026121601 3600 900 604800 86400)',
          '@ IN NS ns1.corp.local.',
          'ns1 IN A 10.10.0.10',
          'INVALID_SYNTAX broken_record',
        ].join('\n') + '\n'
      );
    },
    linuxChecks: [
      {
        id: 'zone-fixed',
        label: 'db.corp.local válido e incluye api IN A 10.10.0.50',
        checkLinux: (sim) => {
          const z = sim.readFile('/etc/bind/db.corp.local') ?? '';
          const check = sim.execute('named-checkzone corp.local /etc/bind/db.corp.local');
          return ok(
            'zone-fixed',
            'db.corp.local válido e incluye api IN A 10.10.0.50',
            check.exitCode === 0 && /api\s+IN\s+A\s+10\.10\.0\.50/.test(z)
          );
        },
      },
      {
        id: 'zone-checked',
        label: '/lab/zone_check.txt confirma zona cargada OK',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/zone_check.txt') ?? '';
          return ok('zone-checked', '/lab/zone_check.txt confirma zona cargada OK', txt.includes('OK'));
        },
      },
      {
        id: 'rndc-applied',
        label: 'rndc reload y rndc flush ejecutados',
        checkLinux: (sim) =>
          ok('rndc-applied', 'rndc reload y rndc flush ejecutados', sim.rndcState.reloads >= 1 && sim.rndcState.flushes >= 1),
      },
    ],
  },

  {
    id: 'lpic1-medio-sql-mysql',
    title: 'LPIC-1 SQL: Gestión básica de bases de datos con mysql',
    track: 'devops',
    lpicObjective: 'LPIC-1 105.3',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    theory: {
      summary:
        'El objetivo LPIC-1 105.3 evalúa la capacidad de crear bases de datos/tablas y realizar consultas `INSERT`, `UPDATE`, `DELETE` y `SELECT` desde línea de comandos.',
      keyCommands: [
        { cmd: 'mysql -e "CREATE DATABASE nombre;"', desc: 'Crea una nueva base de datos SQL' },
        { cmd: 'mysql db -e "CREATE TABLE ..."', desc: 'Define columnas de una tabla' },
        { cmd: 'mysql db -e "INSERT / UPDATE / SELECT ..."', desc: 'Inserta, actualiza y consulta registros' },
      ],
    },
    mission:
      'Administra la base de datos SQL `inventario`: (1) crea la base de datos `inventario` y la tabla `servidores (nombre VARCHAR(30), estado VARCHAR(20))`; (2) inserta `web01` con estado `activo` y `db01` con estado `mantenimiento`; (3) actualiza el estado de `db01` a `activo` con `UPDATE`; (4) exporta `SELECT * FROM servidores WHERE estado=\'activo\'` hacia `/lab/servidores_activos.txt`.',
    objectives: [
      { id: 'db-table', label: 'Base inventario y tabla servidores creadas' },
      { id: 'rows-updated', label: 'web01 y db01 presentes con estado=activo' },
      { id: 'select-exported', label: '/lab/servidores_activos.txt contiene la consulta SELECT' },
    ],
    hints: [
      'Crea DB y tabla: `mysql -e "CREATE DATABASE inventario; USE inventario; CREATE TABLE servidores (nombre VARCHAR(30), estado VARCHAR(20));"`.',
      'Inserta y actualiza: `mysql inventario -e "INSERT INTO servidores VALUES (\'web01\',\'activo\'),(\'db01\',\'mantenimiento\'); UPDATE servidores SET estado=\'activo\' WHERE nombre=\'db01\';"`',
      'Exporta con `mysql inventario -e "SELECT * FROM servidores WHERE estado=\'activo\'" > /lab/servidores_activos.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
    },
    linuxChecks: [
      {
        id: 'db-table',
        label: 'Base inventario y tabla servidores creadas',
        checkLinux: (sim) =>
          ok('db-table', 'Base inventario y tabla servidores creadas', Boolean(sim.sqlDatabases['inventario']?.['servidores'])),
      },
      {
        id: 'rows-updated',
        label: 'web01 y db01 presentes con estado=activo',
        checkLinux: (sim) => {
          const rows = sim.sqlDatabases['inventario']?.['servidores']?.rows ?? [];
          const w = rows.find((r) => r.nombre === 'web01' && r.estado === 'activo');
          const d = rows.find((r) => r.nombre === 'db01' && r.estado === 'activo');
          return ok('rows-updated', 'web01 y db01 presentes con estado=activo', Boolean(w && d));
        },
      },
      {
        id: 'select-exported',
        label: '/lab/servidores_activos.txt contiene la consulta SELECT',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/servidores_activos.txt') ?? '';
          return ok(
            'select-exported',
            '/lab/servidores_activos.txt contiene la consulta SELECT',
            txt.includes('web01') && txt.includes('db01')
          );
        },
      },
    ],
  },

  {
    id: 'lpic2-medio-backups-rsync',
    title: 'LPIC-2 Backups: Sincronización incremental espejo con rsync',
    track: 'devops',
    lpicObjective: 'LPIC-2 203.1',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 10,
    theory: {
      summary:
        '`rsync` sincroniza directorios locales o remotos transfiriendo solo cambios. La barra final `/` en el origen copia su contenido dentro del destino, y `--delete` elimina ficheros huérfanos en la réplica.',
      keyCommands: [
        { cmd: 'rsync -av /origen/ /destino/', desc: 'Sincroniza el contenido manteniendo modo archivo y detalle' },
        { cmd: 'rsync -av --delete /origen/ /destino/', desc: 'Espejo exacto: borra en destino lo que ya no existe en origen' },
      ],
    },
    mission:
      'Sincroniza `/lab/origen/` sobre `/lab/backup/` como espejo exacto: (1) ejecuta `rsync -av --delete /lab/origen/ /lab/backup/ > /lab/rsync.log`; (2) asegúrate de que `/lab/backup/app.conf` refleje la nueva configuración (`port=8443`), `db.sql` esté copiado y `obsoleto.old` haya sido eliminado.',
    objectives: [
      { id: 'backup-synced', label: '/lab/backup/app.conf actualizado a port=8443 y db.sql copiado' },
      { id: 'obsolete-deleted', label: '/lab/backup/obsoleto.old eliminado por --delete' },
      { id: 'rsync-log', label: '/lab/rsync.log registra los archivos sincronizados' },
    ],
    hints: [
      'Recuerda poner la barra final en `/lab/origen/` para copiar sus archivos directamente dentro de `/lab/backup/`.',
      'Ejecuta `rsync -av --delete /lab/origen/ /lab/backup/ > /lab/rsync.log`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/origen');
      sim.ensureDir('/lab/backup');
      sim.writeFile('/lab/origen/app.conf', 'mode=prod\nport=8443\n');
      sim.writeFile('/lab/origen/db.sql', '-- dump v2\nSELECT 1;\n');
      sim.writeFile('/lab/origen/README.md', 'Backup oficial\n');
      sim.writeFile('/lab/backup/app.conf', 'mode=dev\nport=8000\n');
      sim.writeFile('/lab/backup/obsoleto.old', 'legacy data\n');
    },
    linuxChecks: [
      {
        id: 'backup-synced',
        label: '/lab/backup/app.conf actualizado a port=8443 y db.sql copiado',
        checkLinux: (sim) => {
          const conf = sim.readFile('/lab/backup/app.conf') ?? '';
          const sql = sim.readFile('/lab/backup/db.sql') ?? '';
          return ok(
            'backup-synced',
            '/lab/backup/app.conf actualizado a port=8443 y db.sql copiado',
            conf.includes('port=8443') && sql.includes('SELECT 1;')
          );
        },
      },
      {
        id: 'obsolete-deleted',
        label: '/lab/backup/obsoleto.old eliminado por --delete',
        checkLinux: (sim) =>
          ok('obsolete-deleted', '/lab/backup/obsoleto.old eliminado por --delete', !sim.nodes.has('/lab/backup/obsoleto.old')),
      },
      {
        id: 'rsync-log',
        label: '/lab/rsync.log registra los archivos sincronizados',
        checkLinux: (sim) => {
          const log = sim.readFile('/lab/rsync.log') ?? '';
          return ok('rsync-log', '/lab/rsync.log registra los archivos sincronizados', log.includes('app.conf') && log.includes('db.sql'));
        },
      },
    ],
  },
];
