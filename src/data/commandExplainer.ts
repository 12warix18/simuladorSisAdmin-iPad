import { BASH_COMMANDS } from './bashCommands';
import { POWERSHELL_COMMANDS } from './powershellCommands';

export interface ExplainedToken {
  token: string;
  meaning: string;
}

export interface ExplainedStage {
  command: string;
  summary: string;
  syntax?: string;
  example?: string;
  env?: 'linux' | 'windows';
  availableOptions?: Array<{ flag: string; desc: string }>;
  parts: ExplainedToken[];
}

export interface CommandExplainResult {
  input: string;
  stages: ExplainedStage[];
}

interface CmdKnowledge {
  summary: string;
  flags: Record<string, string>;
}

const COMMAND_DB: Record<string, CmdKnowledge> = {
  find: {
    summary: 'Busca archivos y directorios recursivamente aplicando filtros.',
    flags: {
      '-type': 'Filtra por tipo: f (archivo regular), d (directorio), l (symlink)',
      '-name': 'Filtra por nombre exacto o comodín (sensible a mayúsculas)',
      '-iname': 'Filtra por nombre ignorando mayúsculas/minúsculas',
      '-perm': 'Filtra por permisos octales (ej. -4000 para SUID, -2000 para SGID)',
      '-size': 'Filtra por tamaño (ej. +100k, +10M)',
      '-exec': 'Ejecuta un comando sobre cada resultado encontrado (termina en \\; o +)',
      '-print0': 'Imprime rutas separadas por carácter NUL (ideal junto a xargs -0)',
      '-maxdepth': 'Limita la profundidad máxima de búsqueda',
    },
  },
  tar: {
    summary: 'Empaqueta y (opcionalmente) comprime o extrae archivos .tar.',
    flags: {
      '-c': 'Create: crea un nuevo archivo .tar',
      '-x': 'Extract: extrae el contenido de un .tar',
      '-t': 'List: lista el contenido sin extraerlo',
      '-z': 'Usa compresión gzip (.tar.gz / .tgz)',
      '-j': 'Usa compresión bzip2 (.tar.bz2)',
      '-J': 'Usa compresión xz (.tar.xz)',
      '-v': 'Verbose: muestra los archivos procesados',
      '-f': 'File: indica el nombre del archivo destino/origen (debe ir seguido de la ruta)',
      '-C': 'Cambia al directorio indicado antes de comprimir/extraer',
    },
  },
  chmod: {
    summary: 'Modifica permisos de lectura (r=4), escritura (w=2), ejecución (x=1) y bits especiales.',
    flags: {
      '-R': 'Aplica permisos de forma recursiva a todo el subárbol',
      'u-s': 'Retira el bit especial SUID del propietario',
      'u+s': 'Activa el bit especial SUID en el propietario',
      '+x': 'Añade permiso de ejecución',
    },
  },
  chown: {
    summary: 'Cambia el usuario y/o grupo propietario de archivos o directorios (usuario:grupo).',
    flags: {
      '-R': 'Cambia propietario de forma recursiva',
    },
  },
  grep: {
    summary: 'Busca líneas que coincidan con un patrón de texto o expresión regular.',
    flags: {
      '-E': 'Usa expresiones regulares extendidas (egrep)',
      '-i': 'Ignora diferencias entre mayúsculas y minúsculas',
      '-v': 'Invierte la coincidencia (muestra líneas que NO coinciden)',
      '-r': 'Busca recursivamente dentro de directorios',
      '-n': 'Muestra el número de línea de cada coincidencia',
      '-o': 'Imprime únicamente el fragmento que coincide (no toda la línea)',
      '-c': 'Cuenta cuántas líneas coinciden',
      '-q': 'Modo silencioso (solo devuelve código de salida 0 o 1)',
      '-x': 'La coincidencia debe cubrir toda la línea completa',
    },
  },
  sed: {
    summary: 'Editor de flujo para sustituir, borrar o transformar texto línea a línea.',
    flags: {
      '-i': 'Edita el archivo directamente en disco (in-place)',
      '-e': 'Permite encadenar múltiples expresiones sed en una sola llamada',
      '-n': 'Suprime la impresión automática (usado con /p)',
    },
  },
  awk: {
    summary: 'Procesa archivos estructurados por columnas/campos ($1, $2, ..., $NF).',
    flags: {
      '-F': 'Define el separador de campos (ej. -F, para CSV o -F: para /etc/passwd)',
    },
  },
  ln: {
    summary: 'Crea enlaces duros (hard links) o simbólicos (symlinks).',
    flags: {
      '-s': 'Crea un enlace simbólico (acceso directo que puede apuntar a carpetas o cruzar particiones)',
      '-f': 'Fuerza la sobrescritura si el enlace destino ya existe',
      '-n': 'No desreferencia el destino si ya es un symlink a directorio',
    },
  },
  dpkg: {
    summary: 'Gestor de paquetes de bajo nivel en sistemas Debian/Ubuntu.',
    flags: {
      '-l': 'Lista paquetes instalados y su estado (ii = instalado)',
      '-L': 'Lista todos los archivos instalados por un paquete',
      '-S': 'Busca qué paquete instaló una ruta de archivo concreta',
      '-i': 'Instala un archivo .deb local',
    },
  },
  rpm: {
    summary: 'Gestor de paquetes de bajo nivel en sistemas Red Hat / Rocky Linux.',
    flags: {
      '-q': 'Query: consulta información de paquetes',
      '-a': 'All: aplica sobre todos los paquetes instalados',
      '-f': 'File: averigua qué paquete es dueño de un archivo',
      '-l': 'Lista los archivos de un paquete',
      '-c': 'Muestra únicamente archivos de configuración (%config)',
      '-V': 'Verify: comprueba integridad/permisos/tamaño respecto a la base RPM',
    },
  },
  ps: {
    summary: 'Muestra una instantánea de los procesos activos.',
    flags: {
      '-e': 'Muestra todos los procesos del sistema',
      '-f': 'Formato completo (UID, PID, PPID, CMD)',
      '-p': 'Filtra por PID específico',
      '-o': 'Personaliza columnas de salida (ej. pid,ni,stat,cmd)',
      'aux': 'Estilo BSD: muestra todos los procesos de todos los usuarios con uso de CPU/RAM',
    },
  },
  kill: {
    summary: 'Envía una señal a un proceso por su PID (por defecto SIGTERM=15).',
    flags: {
      '-9': 'Envía SIGKILL (terminación forzosa inmediata por el kernel)',
      '-HUP': 'Envía SIGHUP (1), usado por demonios para recargar configuración',
      '-0': 'Comprueba si el proceso existe sin enviarle señal destructiva',
    },
  },
  xargs: {
    summary: 'Construye y ejecuta comandos leyendo argumentos desde la entrada estándar.',
    flags: {
      '-0': 'Separa argumentos usando carácter NUL (emparejado con find -print0)',
      '-I': 'Define un marcador de reemplazo (ej. -I{} mv {} /destino)',
    },
  },
  curl: {
    summary: 'Cliente HTTP/HTTPS de línea de comandos para probar APIs y servicios web.',
    flags: {
      '-I': 'Solicita solo las cabeceras HTTP (HEAD)',
      '-i': 'Incluye las cabeceras HTTP junto al cuerpo de la respuesta',
      '-s': 'Modo silencioso (oculta barra de progreso)',
      '-S': 'Muestra errores si falla aunque esté en modo -s',
      '-f': 'Falla con código de error distinto de 0 en HTTP 4xx/5xx',
    },
  },
  ss: {
    summary: 'Inspecciona sockets de red y puertos abiertos (sustituto moderno de netstat).',
    flags: {
      '-t': 'Muestra sockets TCP',
      '-u': 'Muestra sockets UDP',
      '-l': 'Muestra solo sockets en escucha (listening)',
      '-n': 'Muestra puertos numéricos sin resolver nombres',
      '-p': 'Muestra el proceso dueño del socket',
    },
  },
  icacls: {
    summary: 'Visualiza o modifica listas de control de acceso (ACLs) NTFS en Windows.',
    flags: {
      '/grant': 'Concede permisos a una identidad (F=Full, M=Modify, RX=Read&Exec, R=Read)',
      '/deny': 'Deniega explícitamente permisos a una identidad',
      '/remove': 'Elimina todas las entradas ACE de una identidad',
    },
  },
  'get-service': {
    summary: 'Devuelve objetos de servicios Windows (Status, Name, StartType).',
    flags: {
      '-Name': 'Filtra servicios por nombre (acepta comodines *)',
    },
  },
  'set-service': {
    summary: 'Modifica propiedades de un servicio Windows como su StartupType.',
    flags: {
      '-Name': 'Nombre del servicio',
      '-StartupType': 'Tipo de inicio: Automatic, Manual o Disabled',
    },
  },
  'new-smbshare': {
    summary: 'Publica un recurso compartido de red SMB en Windows Server.',
    flags: {
      '-Name': 'Nombre visible del recurso compartido',
      '-Path': 'Ruta local de la carpeta a compartir',
      '-FullAccess': 'Cuentas/grupos con control total sobre el recurso',
      '-ReadAccess': 'Cuentas/grupos con acceso de solo lectura',
    },
  },
  'new-netfirewallrule': {
    summary: 'Crea una regla en el Firewall de Windows Defender.',
    flags: {
      '-DisplayName': 'Nombre descriptivo de la regla',
      '-Direction': 'Inbound (entrante) u Outbound (saliente)',
      '-Protocol': 'Protocolo de red (TCP, UDP, Any)',
      '-LocalPort': 'Puerto local afectado (ej. 5985, 443)',
      '-Action': 'Allow (permitir) o Block (bloquear)',
    },
  },
  docker: {
    summary: 'Gestiona contenedores, imágenes, redes, volúmenes y pilas Docker Compose.',
    flags: {
      '-d': 'Ejecuta el contenedor en segundo plano (detached)',
      '-a': 'Muestra también contenedores detenidos (con docker ps)',
      '-p': 'Mapea puerto host:contenedor (ej. -p 8080:80)',
      '-e': 'Define variable de entorno dentro del contenedor (KEY=VAL)',
      '-v': 'Monta volumen o directorio en el contenedor (vol:/ruta)',
      '--name': 'Asigna un nombre legible al contenedor',
      '--network': 'Conecta el contenedor a una red Docker específica',
    },
  },
  git: {
    summary: 'Control de versiones distribuido para código y configuración de sistemas.',
    flags: {
      '-m': 'Mensaje del commit (con git commit)',
      '-b': 'Crea y cambia a una nueva rama (con git checkout)',
      '--oneline': 'Resume el historial en una línea por commit (con git log)',
    },
  },
  rsync: {
    summary: 'Sincroniza directorios y backups copiando solo diferencias.',
    flags: {
      '-a': 'Modo archivo: recursivo preservando estructura y metadatos',
      '-v': 'Verbose: muestra los archivos transferidos',
      '-z': 'Comprime los datos durante la transferencia',
      '--delete': 'Elimina en destino los archivos que ya no existen en origen',
    },
  },
  mysql: {
    summary: 'Ejecuta sentencias SQL contra bases de datos relacionales.',
    flags: {
      '-u': 'Usuario de conexión a la base de datos',
      '-D': 'Base de datos inicial por defecto',
      '-e': 'Ejecuta la consulta SQL pasada entre comillas y sale',
    },
  },
  nginx: {
    summary: 'Servidor web y proxy inverso: valida sintaxis y recarga configuración.',
    flags: {
      '-t': 'Comprueba la sintaxis de nginx.conf y virtual hosts sin aplicar cambios',
      '-s': 'Envía señal al proceso maestro (ej. reload, stop)',
      '-v': 'Muestra la versión instalada de Nginx',
    },
  },
  apache2ctl: {
    summary: 'Utilidad de control y verificación de configuración para Apache HTTP Server.',
    flags: {
      configtest: 'Comprueba la sintaxis de VirtualHosts y directivas',
      '-t': 'Equivalente a configtest',
      '-S': 'Muestra los VirtualHosts configurados',
    },
  },
  'named-checkzone': {
    summary: 'Valida sintaxis y registros DNS (SOA, NS, A) de un archivo de zona BIND9.',
    flags: {},
  },
  rndc: {
    summary: 'Controla remotamente el demonio DNS BIND9 (recarga y vaciado de caché).',
    flags: {
      reload: 'Recarga archivos de configuración y zonas modificadas',
      flush: 'Limpia la caché de resolución DNS',
      status: 'Muestra el estado actual del servidor named',
    },
  },
  testparm: {
    summary: 'Verifica sintaxis de /etc/samba/smb.conf y muestra secciones activas (LPIC-3 300).',
    flags: {},
  },
  ldapsearch: {
    summary: 'Consulta entradas en un servidor OpenLDAP aplicando filtros RFC 4515 (LPIC-3 300).',
    flags: {
      '-b': 'Base DN desde donde iniciar la búsqueda (ej. dc=corp,dc=local)',
    },
  },
  kinit: {
    summary: 'Obtiene y almacena un ticket TGT inicial de Kerberos (LPIC-3 300).',
    flags: {},
  },
  setenforce: {
    summary: 'Cambia el modo de SELinux en caliente entre Enforcing (1) y Permissive (0) (LPIC-3 303).',
    flags: {},
  },
  restorecon: {
    summary: 'Restaura los contextos SELinux correctos según la política del sistema (LPIC-3 303).',
    flags: {
      '-v': 'Muestra los cambios de etiqueta realizados',
      '-R': 'Aplica de forma recursiva a todo el subárbol',
    },
  },
  auditctl: {
    summary: 'Configura y consulta reglas de auditoría del kernel auditd (LPIC-3 303).',
    flags: {
      '-l': 'Lista todas las reglas activas',
      '-w': 'Ruta de archivo o directorio a vigilar',
      '-p': 'Permisos vigilados: r (lectura), w (escritura), x (ejecución), a (atributos)',
      '-k': 'Etiqueta (key) para localizar eventos luego con ausearch',
    },
  },
  cryptsetup: {
    summary: 'Administra volúmenes cifrados mediante LUKS / dm-crypt (LPIC-3 303).',
    flags: {},
  },
  virsh: {
    summary: 'Interfaz CLI de libvirt para controlar máquinas virtuales KVM (LPIC-3 305).',
    flags: {
      '--all': 'Incluye VMs apagadas al usar virsh list',
    },
  },
  'qemu-img': {
    summary: 'Crea, convierte e inspecciona imágenes de disco virtual qcow2/raw (LPIC-3 305).',
    flags: {
      '-f': 'Formato de imagen de disco (ej. qcow2, raw)',
    },
  },
  pcs: {
    summary: 'Administra recursos y nodos de clúster Pacemaker/Corosync (LPIC-3 306).',
    flags: {},
  },
  haproxy: {
    summary: 'Balanceador L4/L7: verifica sintaxis de configuración antes de recargar (LPIC-3 306).',
    flags: {
      '-c': 'Modo comprobación de configuración (check)',
      '-f': 'Ruta al archivo de configuración haproxy.cfg',
    },
  },
  az: {
    summary: 'Azure CLI: administra grupos de recursos, VMs, VNets, NSGs, bloqueos y roles RBAC.',
    flags: {
      '-g': 'Nombre del Resource Group objetivo',
      '-n': 'Nombre del recurso o regla',
      '-l': 'Región de Azure (ej. westeurope, eastus)',
    },
  },
  aws: {
    summary: 'AWS CLI: consulta identidad STS y gestiona buckets S3, instancias EC2 y roles IAM.',
    flags: {
      '--role-name': 'Nombre del rol IAM',
      '--policy-name': 'Nombre de la política IAM adjunta',
      '--instance-type': 'Tipo de instancia EC2 (ej. t3.micro)',
    },
  },
  ipcalc: {
    summary: 'Calculadora de subredes IPv4: muestra red, broadcast, wildcard y rango de hosts.',
    flags: {},
  },
  iosctl: {
    summary: 'Simulador Cisco IOS: configura VLANs, rutas estáticas/flotantes, ACLs, Port Security y SSH.',
    flags: {},
  },
  aide: {
    summary: 'Monitorización de integridad de archivos (FIM) comparando hashes contra una línea base.',
    flags: {
      '--init': 'Inicializa la base de datos de hashes de referencia',
      '--check': 'Verifica cambios frente a la línea base registrada',
    },
  },
};

export const CHEAT_SHEET = [
  {
    category: 'Linux · Archivos, Permisos y Búsqueda',
    items: [
      { cmd: 'find /ruta -type f -perm -4000', desc: 'Buscar binarios con bit SUID activo' },
      { cmd: 'chmod 2770 /srv/dir', desc: 'Activar SGID (herencia de grupo) en directorio' },
      { cmd: 'chmod 1777 /tmp/compartido', desc: 'Activar Sticky Bit (solo dueño borra sus archivos)' },
      { cmd: 'ln -sfn /nuevo/destino /enlace', desc: 'Actualizar symlink atómicamente' },
      { cmd: 'tar -czvf backup.tar.gz -C /ruta dir', desc: 'Crear archivo comprimido con gzip' },
    ],
  },
  {
    category: 'Linux · Texto, Procesos, Paquetes y Red',
    items: [
      { cmd: "sed -i 's/OLD/NEW/g' fichero", desc: 'Reemplazar texto directamente en disco' },
      { cmd: "awk -F, 'NR>1 {s+=$3} END {print s}'", desc: 'Sumar columna CSV con awk' },
      { cmd: 'nice -n 15 cmd & / renice 10 -p PID', desc: 'Ajustar prioridad CPU de procesos' },
      { cmd: 'dpkg -S /ruta  |  rpm -qf /ruta', desc: 'Averiguar qué paquete instaló un archivo' },
      { cmd: 'ss -tulnp  |  curl -i http://host:port', desc: 'Ver puertos en escucha y probar HTTP' },
    ],
  },
  {
    category: 'Windows · PowerShell 7 Admin',
    items: [
      { cmd: 'Get-Service | Where-Object { $_.Status -eq "Stopped" }', desc: 'Filtrar objetos de servicios detenidos' },
      { cmd: 'icacls C:\\Dir /grant BUILTIN\\Users:RX', desc: 'Asignar lectura y ejecución NTFS' },
      { cmd: 'New-SmbShare -Name Datos -Path C:\\Datos -ReadAccess "BUILTIN\\Users"', desc: 'Crear recurso compartido SMB' },
      { cmd: 'New-NetFirewallRule -DisplayName Regla -Direction Inbound -Protocol TCP -LocalPort 5985 -Action Allow', desc: 'Abrir puerto en Firewall' },
      { cmd: 'New-ADUser / New-GPO / New-GPLink', desc: 'Provisionar cuentas AD y vincular directivas GPO' },
    ],
  },
  {
    category: 'DevOps, Git y Servicios LPIC-2',
    items: [
      { cmd: 'docker run -d --name web -p 8080:80 nginx:alpine', desc: 'Lanzar contenedor en segundo plano con puerto mapeado' },
      { cmd: 'git checkout -b hotfix && git add . && git commit -m "fix"', desc: 'Crear rama y registrar cambios en Git' },
      { cmd: 'rsync -av --delete /origen/ /backup/', desc: 'Sincronizar copia espejo eliminando obsoletos' },
      { cmd: 'nginx -t && apache2ctl configtest', desc: 'Validar sintaxis de servidores web antes de recargar' },
      { cmd: 'named-checkzone corp.local /etc/bind/db.corp.local && rndc reload', desc: 'Validar zona BIND9 y recargar DNS' },
    ],
  },
  {
    category: 'LPIC-3 · Enterprise, Seguridad, KVM y HA',
    items: [
      { cmd: 'testparm && ldapsearch -b dc=corp,dc=local "(objectClass=posixAccount)"', desc: 'Validar Samba y consultar usuarios en OpenLDAP (300)' },
      { cmd: 'setenforce 1 && restorecon -vR /var/www/html', desc: 'Activar SELinux Enforcing y restaurar etiquetas (303)' },
      { cmd: 'auditctl -w /etc/passwd -p wa -k identity && cryptsetup luksFormat /lab/vault.img', desc: 'Vigilar /etc/passwd con auditd y cifrar volumen LUKS (303)' },
      { cmd: 'qemu-img create -f qcow2 vm.qcow2 20G && virsh start vm-web01', desc: 'Crear disco qcow2 y arrancar VM KVM (305)' },
      { cmd: 'haproxy -c -f /etc/haproxy/haproxy.cfg && pcs status', desc: 'Validar HAProxy y comprobar estado de clúster Pacemaker (306)' },
    ],
  },
  {
    category: 'Cloud, CCNA y Security+ (AZ / AWS / IOS / FIM)',
    items: [
      { cmd: 'az group create -n rg-prod -l westeurope && az lock create --name NoDelete -g rg-prod --lock-type CanNotDelete', desc: 'Aprovisionar grupo Azure y bloqueo CanNotDelete' },
      { cmd: 'aws s3 mb s3://bucket && aws iam create-role --role-name EC2S3', desc: 'Crear bucket S3 y rol IAM en AWS CLI' },
      { cmd: 'ipcalc 192.168.10.75/27 && iosctl "show ip route"', desc: 'Calcular subred VLSM e inspeccionar rutas Cisco IOS' },
      { cmd: 'aide --check && ufw deny from 203.0.113.55', desc: 'Detectar alteración de integridad FIM y contener IP en Security+' },
    ],
  },
];

function tokenizeShell(stage: string): string[] {
  const tokens: string[] = [];
  let cur = '';
  let quote: '"' | "'" | null = null;
  for (const ch of stage) {
    if (quote) {
      if (ch === quote) quote = null;
      else cur += ch;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (/\s/.test(ch)) {
      if (cur) {
        tokens.push(cur);
        cur = '';
      }
    } else {
      cur += ch;
    }
  }
  if (cur) tokens.push(cur);
  return tokens;
}

export function explainCommand(input: string): CommandExplainResult {
  const trimmed = input.trim();
  if (!trimmed) return { input: '', stages: [] };

  const stages = trimmed
    .split(/\|/)
    .map((s) => s.trim())
    .filter(Boolean);

  const explained: ExplainedStage[] = stages.map((stage) => {
    const tokens = tokenizeShell(stage);
    const baseCmd = (tokens[0] ?? '').toLowerCase();
    const kb = COMMAND_DB[baseCmd];
    const parts: ExplainedToken[] = [];

    tokens.forEach((tok, idx) => {
      if (idx === 0) {
        parts.push({
          token: tok,
          meaning: kb ? kb.summary : 'Comando / binario principal a ejecutar.',
        });
        return;
      }

      if (tok === '>' || tok === '>>') {
        parts.push({
          token: tok,
          meaning: tok === '>>' ? 'Redirige salida añadiendo al final del archivo' : 'Redirige salida sobrescribiendo el archivo',
        });
        return;
      }

      if (kb?.flags[tok]) {
        parts.push({ token: tok, meaning: kb.flags[tok] });
        return;
      }

      // Combined short flags like -xzvf, -tulnp, -la
      if (/^-[a-zA-Z]{2,}$/.test(tok) && kb) {
        const letters = tok
          .slice(1)
          .split('')
          .map((ch) => {
            const single = `-${ch}`;
            return kb.flags[single] ? `${single}: ${kb.flags[single]}` : single;
          });
        parts.push({
          token: tok,
          meaning: `Flags combinados → ${letters.join(' | ')}`,
        });
        return;
      }

      if (tok.startsWith('-') || tok.startsWith('/')) {
        const lowerTok = tok.toLowerCase();
        const ciMatch = kb
          ? Object.entries(kb.flags).find(([k]) => k.toLowerCase() === lowerTok)?.[1]
          : undefined;
        parts.push({
          token: tok,
          meaning: ciMatch ?? 'Opción / parámetro del comando.',
        });
        return;
      }

      parts.push({
        token: tok,
        meaning: idx === 1 && !tokens[1].startsWith('-') ? 'Objetivo o argumento principal' : 'Argumento / ruta / valor',
      });
    });

    const lookupCmd = (tokens[0] ?? '').toLowerCase();
    const bashEntry = BASH_COMMANDS.find((c) => c.cmd.toLowerCase() === lookupCmd);
    const psEntry = !bashEntry
      ? POWERSHELL_COMMANDS.find((c) => c.cmd.toLowerCase() === lookupCmd)
      : undefined;
    const catalogEntry = bashEntry ?? psEntry;
    const availableOptions = kb
      ? Object.entries(kb.flags).map(([flag, desc]) => ({ flag, desc }))
      : [];

    return {
      command: stage,
      summary: kb?.summary ?? catalogEntry?.desc ?? `Ejecuta '${tokens[0] ?? stage}'.`,
      syntax: catalogEntry?.syntax,
      example: catalogEntry?.example,
      env: psEntry ? 'windows' : 'linux',
      availableOptions,
      parts,
    };
  });

  return { input: trimmed, stages: explained };
}
