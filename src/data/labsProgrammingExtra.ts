import type { LabCheckResult } from '../types';
import type { WebLabDefinition } from './labsLinux';

function ok(id: string, label: string, passed: boolean, detail?: string): LabCheckResult {
  return { id, label, passed, detail: detail ?? (passed ? 'Correcto' : 'Pendiente o incorrecto') };
}

export const PROGRAMMING_EXTRA_LABS: WebLabDefinition[] = [
  {
    id: 'prog-basico-regex-grep-sed',
    title: 'Programación & Regex Básico: Patrones ERE con grep -E y sed',
    track: 'programming',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    lpicObjective: '103.7 Regex',
    programmingLanguage: 'bash',
    defaultScriptPath: '/lab/regex_extract.sh',
    starterScript: `#!/usr/bin/env bash
# 1) Extrae con grep -E solo las líneas de /lab/raw_events.log que empiecen por [ERROR] o [CRIT]
#    y guárdalas en /lab/crit_events.txt
# 2) Normaliza las fechas YYYY/MM/DD a YYYY-MM-DD con sed hacia /lab/dates_norm.txt

grep -E '^\\[(ERROR|CRIT)\\]' /lab/raw_events.log > /lab/crit_events.txt
`,
    theory: {
      summary:
        'Las Expresiones Regulares Extendidas (`grep -E`, `sed -E`) son la base para filtrar logs y transformar ficheros en cualquier lenguaje: `^` ancla al inicio, `(A|B)` alterna grupos y `[0-9]{4}` valida dígitos exactos.',
      keyCommands: [
        { cmd: "grep -E '^\\[(ERROR|CRIT)\\]' archivo.log", desc: 'Filtra líneas que comienzan por etiquetas de severidad' },
        { cmd: "sed -E 's#([0-9]{4})/([0-9]{2})/([0-9]{2})#\\1-\\2-\\3#g'", desc: 'Reemplaza fechas usando grupos de captura' },
      ],
    },
    mission:
      'Completa y ejecuta `/lab/regex_extract.sh`: (1) extrae en `/lab/crit_events.txt` las líneas de `/lab/raw_events.log` que comiencen por `[ERROR]` o `[CRIT]`; (2) transforma las fechas `YYYY/MM/DD` a `YYYY-MM-DD` guardando el resultado en `/lab/dates_norm.txt`.',
    objectives: [
      { id: 'rx-crit', label: '/lab/crit_events.txt contiene solo líneas [ERROR] y [CRIT]' },
      { id: 'rx-date', label: '/lab/dates_norm.txt convierte YYYY/MM/DD a YYYY-MM-DD' },
    ],
    hints: [
      'Añade `sed -E "s#([0-9]{4})/([0-9]{2})/([0-9]{2})#\\1-\\2-\\3#g" /lab/raw_events.log > /lab/dates_norm.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
      sim.writeFile(
        '/lab/raw_events.log',
        [
          '[INFO] 2026/12/16 Boot OK',
          '[ERROR] 2026/12/16 Timeout DB',
          '[WARN] 2026/12/16 Disk 81%',
          '[CRIT] 2026/12/17 Service down',
        ].join('\n') + '\n'
      );
    },
    linuxChecks: [
      {
        id: 'rx-crit',
        label: '/lab/crit_events.txt contiene solo líneas [ERROR] y [CRIT]',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/crit_events.txt') ?? '';
          return ok(
            'rx-crit',
            '/lab/crit_events.txt contiene solo líneas [ERROR] y [CRIT]',
            txt.includes('[ERROR]') && txt.includes('[CRIT]') && !txt.includes('[INFO]')
          );
        },
      },
      {
        id: 'rx-date',
        label: '/lab/dates_norm.txt convierte YYYY/MM/DD a YYYY-MM-DD',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/dates_norm.txt') ?? '';
          return ok(
            'rx-date',
            '/lab/dates_norm.txt convierte YYYY/MM/DD a YYYY-MM-DD',
            txt.includes('2026-12-16') && txt.includes('2026-12-17') && !txt.includes('2026/12/')
          );
        },
      },
    ],
  },
  {
    id: 'prog-debug-bash-quotes-set-e',
    title: 'Kata Debugging Bash: Comillas, Rutas con Espacios y set -euo pipefail',
    track: 'programming',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    lpicObjective: 'Debugging Bash',
    programmingLanguage: 'bash',
    defaultScriptPath: '/lab/backup_buggy.sh',
    starterScript: `#!/usr/bin/env bash
set -euo pipefail

# BUG 1: La variable SRC apunta a un directorio inexistente (/lab/origen_mal) en lugar de /lab/src_data
# BUG 2: Faltan comillas o la ruta destino está mal escrita (/lab/dest_mal)
SRC=/lab/origen_mal
DST=/lab/backup_ok.tar.gz

tar -czf $DST $SRC
echo "BACKUP_OK" > /lab/debug_bash.status
`,
    theory: {
      summary:
        'En scripts Bash con `set -euo pipefail`, un nombre de ruta incorrecto o una expansión sin comillas aborta inmediatamente la ejecución en la línea fallida. Depurar implica leer el `stderr` y validar rutas y comillas (`"$VAR"`).',
      keyCommands: [
        { cmd: 'set -euo pipefail', desc: 'Modo estricto: falla ante error, variable indefinida o pipe roto' },
        { cmd: 'tar -czf "$DST" "$SRC"', desc: 'Entrecomilla variables para proteger espacios' },
      ],
    },
    mission:
      'El script `/lab/backup_buggy.sh` falla al ejecutarse: corrige `SRC` para que apunte a `/lab/src_data`, protege las variables con comillas en `tar -czf "$DST" "$SRC"` y ejecútalo hasta generar `/lab/backup_ok.tar.gz` y `/lab/debug_bash.status` con `BACKUP_OK`.',
    objectives: [
      { id: 'dbg-b-tar', label: 'Archivo /lab/backup_ok.tar.gz creado por el script corregido' },
      { id: 'dbg-b-st', label: '/lab/debug_bash.status contiene BACKUP_OK' },
    ],
    hints: [
      'Cambia `SRC=/lab/origen_mal` a `SRC="/lab/src_data"` y usa `tar -czf "$DST" "$SRC"`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/src_data');
      sim.writeFile('/lab/src_data/app.conf', 'PORT=8080\n');
    },
    linuxChecks: [
      {
        id: 'dbg-b-tar',
        label: 'Archivo /lab/backup_ok.tar.gz creado por el script corregido',
        checkLinux: (sim) =>
          ok('dbg-b-tar', 'Archivo /lab/backup_ok.tar.gz creado por el script corregido', sim.nodes.has('/lab/backup_ok.tar.gz')),
      },
      {
        id: 'dbg-b-st',
        label: '/lab/debug_bash.status contiene BACKUP_OK',
        checkLinux: (sim) =>
          ok('dbg-b-st', '/lab/debug_bash.status contiene BACKUP_OK', (sim.readFile('/lab/debug_bash.status') ?? '').includes('BACKUP_OK')),
      },
    ],
  },
  {
    id: 'prog-debug-python-offbyone-json',
    title: 'Kata Debugging Python: Off-by-one y Excepciones en Parseo JSON',
    track: 'programming',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    lpicObjective: 'Debugging Python',
    programmingLanguage: 'python',
    defaultScriptPath: '/lab/fix_orders.py',
    starterScript: `import json

with open('/lab/orders.json', 'r', encoding='utf-8') as f:
    orders = json.load(f)

total = 0.0
valid = 0
# BUG 1: range(1, len(orders) + 1) provoca IndexError y se salta el índice 0
# BUG 2: Un registro tiene amount="INVALID" y lanza ValueError sin try/except
for i in range(1, len(orders) + 1):
    val = float(orders[i]['amount'])
    total += val
    valid += 1

with open('/lab/orders_fixed.json', 'w', encoding='utf-8') as out:
    json.dump({'valid_count': valid, 'total_amount': total}, out, indent=2)
`,
    theory: {
      summary:
        'Dos fallos clásicos en automatización Python son los errores de índice *off-by-one* (`range(1, len+1)`) y no envolver conversiones de datos externos (`float(...)`) en bloques `try / except ValueError`.',
      keyCommands: [
        { cmd: 'for item in orders:', desc: 'Itera directamente elementos evitando errores de índice' },
        { cmd: 'try: ... except (ValueError, TypeError): continue', desc: 'Descarta registros corruptos sin abortar' },
      ],
    },
    mission:
      'Repara `/lab/fix_orders.py`: cambia el bucle para iterar sobre todos los pedidos desde el índice `0` (`for item in orders:`), añade un bloque `try / except` que ignore valores inválidos en `amount` y ejecuta el script para generar `/lab/orders_fixed.json` (`valid_count: 2`, `total_amount: 150`).',
    objectives: [
      { id: 'dbg-py-ok', label: '/lab/orders_fixed.json generado con valid_count=2 y total_amount=150' },
    ],
    hints: [
      'Sustituye `range(1, len(orders) + 1)` por `for item in orders:` y envuelve `float(item["amount"])` en `try: ... except (ValueError, TypeError): continue`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
      sim.writeFile(
        '/lab/orders.json',
        JSON.stringify([
          { id: 'ORD-1', amount: 100 },
          { id: 'ORD-2', amount: 'INVALID' },
          { id: 'ORD-3', amount: 50 },
        ])
      );
    },
    linuxChecks: [
      {
        id: 'dbg-py-ok',
        label: '/lab/orders_fixed.json generado con valid_count=2 y total_amount=150',
        checkLinux: (sim) => {
          try {
            const parsed = JSON.parse(sim.readFile('/lab/orders_fixed.json') ?? '{}') as {
              valid_count?: number;
              total_amount?: number;
            };
            return ok(
              'dbg-py-ok',
              '/lab/orders_fixed.json generado con valid_count=2 y total_amount=150',
              parsed.valid_count === 2 && parsed.total_amount === 150
            );
          } catch {
            return ok('dbg-py-ok', '/lab/orders_fixed.json generado con valid_count=2 y total_amount=150', false);
          }
        },
      },
    ],
  },
  {
    id: 'prog-debug-regex-logs',
    title: 'Kata Debugging Regex + Python: Extracción de IPs y Errores 5xx',
    track: 'programming',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    lpicObjective: 'Regex + Python',
    programmingLanguage: 'python',
    defaultScriptPath: '/lab/analyze_web_regex.py',
    starterScript: `import json, re

with open('/lab/web_access.log', 'r', encoding='utf-8') as f:
    lines = f.read().splitlines()

ips = set()
errors_5xx = 0
for line in lines:
    # Completa el patrón IPv4 y el conteo de códigos 5xx
    m = re.search(r'\\b(\\d{1,3}(?:\\.\\d{1,3}){3})\\b', line)
    if m:
        ips.add(m.group(1))
    if re.search(r'\\s5\\d{2}\\b', line):
        errors_5xx += 1

with open('/lab/regex_hits.json', 'w', encoding='utf-8') as out:
    json.dump({'unique_ips': sorted(ips), 'errors_5xx': errors_5xx}, out, indent=2)
`,
    theory: {
      summary:
        'Combinar Python `re` con logs HTTP permite extraer IPs únicas y detectar errores de servidor (`5xx`) ignorando falsos positivos como códigos `200` o números de versión.',
      keyCommands: [
        { cmd: "re.search(r'\\b(\\d{1,3}(?:\\.\\d{1,3}){3})\\b', line)", desc: 'Captura direcciones IPv4' },
        { cmd: "re.search(r'\\s5\\d{2}\\b', line)", desc: 'Detecta códigos HTTP 500-599' },
      ],
    },
    mission:
      'Ejecuta y verifica `/lab/analyze_web_regex.py` sobre `/lab/web_access.log` para generar `/lab/regex_hits.json` con las 2 IPs únicas (`10.0.0.5`, `198.51.100.20`) y `errors_5xx = 2`.',
    objectives: [
      { id: 'rx-py-out', label: '/lab/regex_hits.json contiene 2 IPs únicas y errors_5xx = 2' },
    ],
    hints: [
      'Revisa la expresión regular en el editor y pulsa Ejecutar Script (`Ctrl+Enter`).',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
      sim.writeFile(
        '/lab/web_access.log',
        [
          '10.0.0.5 GET /index.html 200',
          '198.51.100.20 POST /api/pay 502',
          '198.51.100.20 GET /api/pay 504',
          '10.0.0.5 GET /health 200',
        ].join('\n') + '\n'
      );
    },
    linuxChecks: [
      {
        id: 'rx-py-out',
        label: '/lab/regex_hits.json contiene 2 IPs únicas y errors_5xx = 2',
        checkLinux: (sim) => {
          try {
            const p = JSON.parse(sim.readFile('/lab/regex_hits.json') ?? '{}') as {
              unique_ips?: string[];
              errors_5xx?: number;
            };
            return ok(
              'rx-py-out',
              '/lab/regex_hits.json contiene 2 IPs únicas y errors_5xx = 2',
              Array.isArray(p.unique_ips) && p.unique_ips.length === 2 && p.errors_5xx === 2
            );
          } catch {
            return ok('rx-py-out', '/lab/regex_hits.json contiene 2 IPs únicas y errors_5xx = 2', false);
          }
        },
      },
    ],
  },
  {
    id: 'prog-medio-python-json-csv',
    title: 'Python Intermedio: Transformación CSV a Resumen JSON Agregado',
    track: 'programming',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    lpicObjective: 'Python CSV/JSON',
    programmingLanguage: 'python',
    defaultScriptPath: '/lab/csv_to_summary.py',
    starterScript: `import csv, json
from collections import Counter

by_role = Counter()
active = 0
total = 0

with open('/lab/users.csv', 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    for row in reader:
        total += 1
        by_role[row['role']] += 1
        if row['status'] == 'active':
            active += 1

with open('/lab/users_summary.json', 'w', encoding='utf-8') as out:
    json.dump({'total': total, 'active': active, 'by_role': dict(by_role)}, out, indent=2)
`,
    theory: {
      summary:
        'Un patrón cotidiano en automatización Python es ingerir exportaciones tabulares (`csv.DictReader`), agrupar métricas (`collections.Counter`) y emitir un resumen estructurado en JSON.',
      keyCommands: [
        { cmd: 'csv.DictReader(f)', desc: 'Lee filas CSV indexadas por cabecera' },
        { cmd: 'json.dump(obj, out, indent=2)', desc: 'Serializa diccionario Python a archivo JSON' },
      ],
    },
    mission:
      'Ejecuta `/lab/csv_to_summary.py` para procesar `/lab/users.csv` y generar `/lab/users_summary.json` con `total: 4`, `active: 3` y el conteo por rol (`by_role`).',
    objectives: [
      { id: 'py-csv-sum', label: '/lab/users_summary.json válido con total=4 y active=3' },
    ],
    hints: [
      'Ejecuta `/lab/csv_to_summary.py` desde el Editor de Scripts.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
      sim.writeFile(
        '/lab/users.csv',
        'user,role,status\nana,admin,active\nluis,dev,active\nsara,dev,inactive\ncarlos,ops,active\n'
      );
    },
    linuxChecks: [
      {
        id: 'py-csv-sum',
        label: '/lab/users_summary.json válido con total=4 y active=3',
        checkLinux: (sim) => {
          try {
            const p = JSON.parse(sim.readFile('/lab/users_summary.json') ?? '{}') as {
              total?: number;
              active?: number;
              by_role?: Record<string, number>;
            };
            return ok(
              'py-csv-sum',
              '/lab/users_summary.json válido con total=4 y active=3',
              p.total === 4 && p.active === 3 && p.by_role?.dev === 2
            );
          } catch {
            return ok('py-csv-sum', '/lab/users_summary.json válido con total=4 y active=3', false);
          }
        },
      },
    ],
  },
  {
    id: 'prog-avanzado-python-api-client',
    title: 'Python Avanzado: Sonda de Disponibilidad HTTP/TCP contra srv-target',
    track: 'programming',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    lpicObjective: 'Python Networking',
    programmingLanguage: 'python',
    defaultScriptPath: '/lab/probe_api.py',
    starterScript: `import json, socket

http_ok = False
try:
    with socket.create_connection(('srv-target', 80), timeout=2):
        http_ok = True
except OSError:
    http_ok = False

payload = {
    'host': 'srv-target',
    'http_80_open': http_ok,
    'endpoint': '/health.json',
    'status': 'ok' if http_ok else 'down',
}
with open('/lab/api_health.json', 'w', encoding='utf-8') as f:
    json.dump(payload, f, indent=2)
`,
    theory: {
      summary:
        'Las sondas escritas en Python (`socket.create_connection`) permiten validar la salud de APIs y puertos de backends remotos generando reportes JSON consumibles por sistemas de alertas.',
      keyCommands: [
        { cmd: "socket.create_connection(('srv-target', 80), timeout=2)", desc: 'Prueba handshake TCP al endpoint HTTP' },
      ],
    },
    mission:
      'Implementa y ejecuta `/lab/probe_api.py` para comprobar el puerto `80` de `srv-target` y generar `/lab/api_health.json` con `http_80_open: true` y `status: "ok"`.',
    objectives: [
      { id: 'py-api-probe', label: '/lab/api_health.json reporta http_80_open=true y status=ok' },
    ],
    hints: [
      'Ejecuta `/lab/probe_api.py` en el Editor o mediante `python3 /lab/probe_api.py`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
      sim.peer = {
        hostname: 'srv-target',
        openPorts: [22, 80, 443],
        httpFiles: { '/health.json': '{"status":"ok"}' },
      };
    },
    linuxChecks: [
      {
        id: 'py-api-probe',
        label: '/lab/api_health.json reporta http_80_open=true y status=ok',
        checkLinux: (sim) => {
          try {
            const p = JSON.parse(sim.readFile('/lab/api_health.json') ?? '{}') as {
              http_80_open?: boolean;
              status?: string;
            };
            return ok(
              'py-api-probe',
              '/lab/api_health.json reporta http_80_open=true y status=ok',
              p.http_80_open === true && p.status === 'ok'
            );
          } catch {
            return ok('py-api-probe', '/lab/api_health.json reporta http_80_open=true y status=ok', false);
          }
        },
      },
    ],
  },
  {
    id: 'prog-medio-bash-cli-flags',
    title: 'Bash Intermedio: Argumentos CLI, Bucles sobre Listas y Reportes',
    track: 'programming',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    lpicObjective: '105.2 Bash',
    programmingLanguage: 'bash',
    defaultScriptPath: '/lab/audit_services.sh',
    starterScript: `#!/usr/bin/env bash
set -euo pipefail

ENV_NAME="\${1:-prod}"
OUT="/lab/svc_\${ENV_NAME}.txt"
: > "$OUT"

for svc in sshd nginx cron; do
  echo "[\$ENV_NAME] verified=$svc" >> "$OUT"
done
`,
    theory: {
      summary:
        'Aceptar argumentos posicionales con valores por defecto (`${1:-prod}`) e iterar sobre listas permite reutilizar el mismo script Bash en distintos entornos (`dev`, `staging`, `prod`) desde el Editor o terminal.',
      keyCommands: [
        { cmd: 'ENV_NAME="${1:-prod}"', desc: 'Lee el primer argumento CLI con valor por defecto' },
        { cmd: 'for svc in sshd nginx cron; do ... done', desc: 'Itera lista de servicios' },
      ],
    },
    mission:
      'Ejecuta `/lab/audit_services.sh` pasando el argumento `staging` en la caja **Args CLI** del Editor (o desde terminal `./audit_services.sh staging`) para generar `/lab/svc_staging.txt` verificando `sshd`, `nginx` y `cron`.',
    objectives: [
      { id: 'bash-cli-arg', label: '/lab/svc_staging.txt generado con [staging] y los 3 servicios' },
    ],
    hints: [
      'Escribe `staging` en el campo **Args CLI** del Editor y pulsa **Ejecutar** (o ejecuta `/lab/audit_services.sh staging`).',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
    },
    linuxChecks: [
      {
        id: 'bash-cli-arg',
        label: '/lab/svc_staging.txt generado con [staging] y los 3 servicios',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/svc_staging.txt') ?? '';
          return ok(
            'bash-cli-arg',
            '/lab/svc_staging.txt generado con [staging] y los 3 servicios',
            txt.includes('[staging]') && txt.includes('sshd') && txt.includes('nginx') && txt.includes('cron')
          );
        },
      },
    ],
  },
  {
    id: 'prog-medio-bash-parallel-jq',
    title: 'Bash + jq Intermedio: Pipeline JSON Automatizado en Scripts',
    track: 'programming',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    lpicObjective: 'Bash + jq',
    programmingLanguage: 'bash',
    defaultScriptPath: '/lab/filter_alerts.sh',
    starterScript: `#!/usr/bin/env bash
set -euo pipefail

# Extrae con jq solo los campos .service de registros donde .severity == "HIGH"
jq 'select(.severity=="HIGH") | .service' /lab/alerts.json > /lab/high_services.txt
`,
    theory: {
      summary:
        'Combinar scripts Bash con `jq` evita escribir parsers frágiles con `grep`/`cut` sobre APIs o logs JSON.',
      keyCommands: [
        { cmd: 'jq \'select(.severity=="HIGH") | .service\' archivo.json', desc: 'Filtra objetos JSON y extrae un campo' },
      ],
    },
    mission:
      'Ejecuta `/lab/filter_alerts.sh` para procesar `/lab/alerts.json` con `jq` y guardar únicamente los servicios de severidad `HIGH` (`payments`, `auth`) en `/lab/high_services.txt`.',
    objectives: [
      { id: 'bash-jq-out', label: '/lab/high_services.txt contiene payments y auth (sin catalog)' },
    ],
    hints: [
      'Ejecuta `/lab/filter_alerts.sh` desde el Editor de Scripts.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
      sim.writeFile(
        '/lab/alerts.json',
        [
          '{"service":"payments","severity":"HIGH"}',
          '{"service":"catalog","severity":"LOW"}',
          '{"service":"auth","severity":"HIGH"}',
        ].join('\n') + '\n'
      );
    },
    linuxChecks: [
      {
        id: 'bash-jq-out',
        label: '/lab/high_services.txt contiene payments y auth (sin catalog)',
        checkLinux: (sim) => {
          const out = sim.readFile('/lab/high_services.txt') ?? '';
          return ok(
            'bash-jq-out',
            '/lab/high_services.txt contiene payments y auth (sin catalog)',
            out.includes('payments') && out.includes('auth') && !out.includes('catalog')
          );
        },
      },
    ],
  },
];
