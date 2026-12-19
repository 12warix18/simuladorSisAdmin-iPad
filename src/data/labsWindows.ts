import type { WindowsSimulator } from '../engines/windowsSim';
import type { LabCheckResult, LabSummary } from '../types';

export interface WebWindowsLabDefinition extends LabSummary {
  windowsScenario?: string;
  setupWindows?: (sim: WindowsSimulator) => void;
  windowsChecks?: Array<{
    id: string;
    label: string;
    check: (sim: WindowsSimulator) => LabCheckResult;
  }>;
}

function ok(id: string, label: string, passed: boolean, detail?: string): LabCheckResult {
  return { id, label, passed, detail: passed ? 'Correcto' : (detail ?? 'Condición no cumplida') };
}

export const WINDOWS_LABS: WebWindowsLabDefinition[] = [
  {
    id: 'win-services-acl',
    title: 'Windows Admin: Servicios y permisos NTFS (PowerShell)',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    windowsScenario: 'win-services-acl',
    theory: {
      summary:
        'En administración Windows con PowerShell, los comandos devuelven objetos. Puedes consultar servicios (`Get-Service`), cambiar su tipo de inicio (`Set-Service`) y endurecer permisos NTFS con `icacls` / `Get-Acl`.',
      keyCommands: [
        { cmd: 'Get-Service | Where-Object { $_.Status -eq "Stopped" }', desc: 'Filtra servicios detenidos' },
        { cmd: 'Set-Service -Name WinRM -StartupType Automatic', desc: 'Habilita el inicio automático' },
        { cmd: 'icacls C:\\Empresa\\Finanzas /grant BUILTIN\\Users:RX', desc: 'Asigna lectura y ejecución NTFS' },
      ],
    },
    mission:
      'En este servidor Windows: (1) inicia el servicio `Spooler`; (2) cambia `WinRM` de `Disabled` a `Manual` o `Automatic` e inícialo; (3) en `C:\\Empresa\\Finanzas`, reduce el permiso de `BUILTIN\\Users` a `ReadAndExecute` usando `icacls`.',
    objectives: [
      { id: 'win-spooler', label: 'El servicio Spooler está en estado Running' },
      { id: 'win-winrm', label: 'El servicio WinRM no está Disabled y está Running' },
      { id: 'win-acl', label: 'BUILTIN\\Users tiene ReadAndExecute (y no FullControl) en C:\\Empresa\\Finanzas' },
    ],
    hints: [
      'Usa `Start-Service -Name Spooler`, `Set-Service -Name WinRM -StartupType Automatic`, `Start-Service -Name WinRM` e `icacls C:\\Empresa\\Finanzas /grant BUILTIN\\Users:RX`.',
    ],
    windowsChecks: [
      {
        id: 'win-spooler',
        label: 'El servicio Spooler está en estado Running',
        check: (sim) => ok('win-spooler', 'El servicio Spooler está en estado Running', sim.services.find((s) => s.Name === 'Spooler')?.Status === 'Running'),
      },
      {
        id: 'win-winrm',
        label: 'El servicio WinRM no está Disabled y está Running',
        check: (sim) => {
          const svc = sim.services.find((s) => s.Name === 'WinRM');
          return ok('win-winrm', 'El servicio WinRM no está Disabled y está Running', Boolean(svc && svc.StartType !== 'Disabled' && svc.Status === 'Running'));
        },
      },
      {
        id: 'win-acl',
        label: 'BUILTIN\\Users tiene ReadAndExecute (y no FullControl) en C:\\Empresa\\Finanzas',
        check: (sim) => {
          const ace = sim.nodes.get(sim.norm('C:\\Empresa\\Finanzas'))?.acl.find((a) => a.identity.toLowerCase() === 'builtin\\users');
          return ok('win-acl', 'BUILTIN\\Users tiene ReadAndExecute (y no FullControl) en C:\\Empresa\\Finanzas', Boolean(ace && ace.rights === 'ReadAndExecute'));
        },
      },
    ],
  },
  {
    id: 'win-basico-eventos-usuarios',
    title: 'Windows Básico: Usuarios locales y Visor de Eventos (PowerShell)',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    windowsScenario: 'default',
    theory: {
      summary:
        'En administración Windows básica gestionas cuentas locales (`New-LocalUser`, `Disable-LocalUser`, `Add-LocalGroupMember`) y consultas incidencias en el Visor de Eventos (`Get-EventLog`).',
      keyCommands: [
        { cmd: 'New-LocalUser -Name sofia.diaz -NoPassword', desc: 'Crea una cuenta local nueva' },
        { cmd: 'Add-LocalGroupMember -Group Soporte -Member sofia.diaz', desc: 'Añade un usuario a un grupo' },
        { cmd: 'Get-EventLog -LogName System -EntryType Error', desc: 'Consulta errores del registro System' },
      ],
    },
    mission:
      '(1) crea el usuario local `sofia.diaz` (`-NoPassword`) y añádelo al grupo `Soporte`; (2) deshabilita `ana.lopez`; (3) guarda los eventos `Error` del log `System` en `C:\\Logs\\errores_system.txt`.',
    objectives: [
      { id: 'win-new-user', label: 'sofia.diaz existe y pertenece al grupo Soporte' },
      { id: 'win-disable-user', label: 'La cuenta ana.lopez está deshabilitada (Enabled = False)' },
      { id: 'win-event-export', label: 'C:\\Logs\\errores_system.txt contiene el error de Print Spooler' },
    ],
    hints: [
      'Ejecuta `New-LocalUser -Name sofia.diaz -NoPassword`, `Add-LocalGroupMember -Group Soporte -Member sofia.diaz`, `Disable-LocalUser -Name ana.lopez` y `Get-EventLog -LogName System -EntryType Error > C:\\Logs\\errores_system.txt`.',
    ],
    windowsChecks: [
      {
        id: 'win-new-user',
        label: 'sofia.diaz existe y pertenece al grupo Soporte',
        check: (sim) => ok('win-new-user', 'sofia.diaz existe y pertenece al grupo Soporte', Boolean(sim.users.find((x) => x.Name === 'sofia.diaz') && sim.groups.get('Soporte')?.includes('sofia.diaz'))),
      },
      {
        id: 'win-disable-user',
        label: 'La cuenta ana.lopez está deshabilitada (Enabled = False)',
        check: (sim) => ok('win-disable-user', 'La cuenta ana.lopez está deshabilitada (Enabled = False)', sim.users.find((x) => x.Name === 'ana.lopez')?.Enabled === false),
      },
      {
        id: 'win-event-export',
        label: 'C:\\Logs\\errores_system.txt contiene el error de Print Spooler',
        check: (sim) => ok('win-event-export', 'C:\\Logs\\errores_system.txt contiene el error de Print Spooler', /Print Spooler/i.test(sim.getFileContent('C:\\Logs\\errores_system.txt') ?? '')),
      },
    ],
  },
  {
    id: 'win-ps-automation',
    title: 'PowerShell Scripting: Recuperación automática y reporte',
    track: 'programming',
    environment: 'winps',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    programmingLanguage: 'powershell',
    defaultScriptPath: 'C:\\Empresa\\Scripts\\check_services.ps1',
    windowsScenario: 'win-ps-automation',
    starterScript: `$detenidos = Get-Service | Where-Object { $_.Status -eq 'Stopped' }
foreach ($svc in $detenidos) {
  # Completa aquí:
}
Set-Content -Path C:\\Empresa\\Scripts\\report.txt -Value "REMEDIACION_COMPLETA"
`,
    theory: {
      summary:
        'PowerShell pasa objetos estructurados por el pipeline (`|`), permitiéndote acceder directamente a `$svc.Name` dentro de bucles `foreach`.',
      keyCommands: [
        { cmd: '$lista = Get-Service | Where-Object { $_.Status -eq "Stopped" }', desc: 'Filtra servicios detenidos' },
        { cmd: 'foreach ($s in $lista) { Start-Service -Name $s.Name }', desc: 'Inicia cada servicio' },
      ],
    },
    mission:
      'Completa `check_services.ps1` en el Editor para arrancar todos los servicios detenidos y generar `C:\\Empresa\\Scripts\\report.txt`.',
    objectives: [
      { id: 'all-running', label: 'Todos los servicios del servidor están en estado Running' },
      { id: 'ps-report', label: 'Existe C:\\Empresa\\Scripts\\report.txt con REMEDIACION_COMPLETA' },
    ],
    hints: [
      'Añade `Start-Service -Name $svc.Name` dentro del `foreach`.',
    ],
    windowsChecks: [
      {
        id: 'all-running',
        label: 'Todos los servicios del servidor están en estado Running',
        check: (sim) => ok('all-running', 'Todos los servicios del servidor están en estado Running', sim.services.every((s) => s.Status === 'Running')),
      },
      {
        id: 'ps-report',
        label: 'Existe C:\\Empresa\\Scripts\\report.txt con REMEDIACION_COMPLETA',
        check: (sim) => ok('ps-report', 'Existe C:\\Empresa\\Scripts\\report.txt con REMEDIACION_COMPLETA', (sim.getFileContent('C:\\Empresa\\Scripts\\report.txt') ?? '').includes('REMEDIACION_COMPLETA')),
      },
    ],
  },
  {
    id: 'win-medio-smb-firewall',
    title: 'Windows Admin Intermedio: Recursos SMB y Firewall (PowerShell)',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    windowsScenario: 'default',
    theory: {
      summary:
        'El acceso en red Windows se controla combinando comparticiones SMB (`New-SmbShare`) y reglas de firewall (`New-NetFirewallRule`, `Disable-NetFirewallRule`).',
      keyCommands: [
        { cmd: 'New-SmbShare -Name Datos -Path C:\\Empresa\\Compartida -FullAccess "BUILTIN\\Administrators" -ReadAccess "BUILTIN\\Users"', desc: 'Publica carpeta compartida' },
        { cmd: 'New-NetFirewallRule -DisplayName Permitir-WinRM -Direction Inbound -Protocol TCP -LocalPort 5985 -Action Allow', desc: 'Abre WinRM' },
        { cmd: 'Disable-NetFirewallRule -DisplayName Permitir-Telnet', desc: 'Cierra regla insegura' },
      ],
    },
    mission:
      '(1) crea `C:\\Empresa\\Compartida` y compártela como `Datos` (`FullAccess` para `BUILTIN\\Administrators` y `ReadAccess` para `BUILTIN\\Users`); (2) crea la regla `Permitir-WinRM` (Inbound, TCP, `5985`, Allow); (3) deshabilita `Permitir-Telnet`.',
    objectives: [
      { id: 'smb-ok', label: 'Existe el recurso compartido Datos apuntando a C:\\Empresa\\Compartida' },
      { id: 'fw-winrm', label: 'Regla Permitir-WinRM habilitada en puerto TCP 5985' },
      { id: 'fw-telnet', label: 'Regla Permitir-Telnet deshabilitada (Enabled = False)' },
    ],
    hints: [
      'Usa `New-Item -ItemType Directory -Path C:\\Empresa\\Compartida`, `New-SmbShare ...`, `New-NetFirewallRule ...` y `Disable-NetFirewallRule -DisplayName Permitir-Telnet`.',
    ],
    windowsChecks: [
      {
        id: 'smb-ok',
        label: 'Existe el recurso compartido Datos apuntando a C:\\Empresa\\Compartida',
        check: (sim) => {
          const sh = sim.shares.find((s) => s.Name === 'Datos');
          return ok('smb-ok', 'Existe el recurso compartido Datos apuntando a C:\\Empresa\\Compartida', Boolean(sh && sh.Path.toUpperCase().includes('COMPARTIDA') && sh.ReadAccess.some((a) => a.toLowerCase().endsWith('users'))));
        },
      },
      {
        id: 'fw-winrm',
        label: 'Regla Permitir-WinRM habilitada en puerto TCP 5985',
        check: (sim) => {
          const r = sim.firewallRules.find((x) => x.DisplayName === 'Permitir-WinRM');
          return ok('fw-winrm', 'Regla Permitir-WinRM habilitada en puerto TCP 5985', Boolean(r && r.Enabled === 'True' && r.LocalPort === '5985' && r.Action === 'Allow'));
        },
      },
      {
        id: 'fw-telnet',
        label: 'Regla Permitir-Telnet deshabilitada (Enabled = False)',
        check: (sim) => ok('fw-telnet', 'Regla Permitir-Telnet deshabilitada (Enabled = False)', sim.firewallRules.find((x) => x.DisplayName === 'Permitir-Telnet')?.Enabled === 'False'),
      },
    ],
  },
  {
    id: 'win-medio-ps-funciones-errores',
    title: 'PowerShell Intermedio: Funciones, try/catch y Tareas Programadas',
    track: 'programming',
    environment: 'winps',
    difficulty: 'Intermedio',
    estimatedMinutes: 15,
    programmingLanguage: 'powershell',
    defaultScriptPath: 'C:\\Empresa\\Scripts\\auditoria_win.ps1',
    windowsScenario: 'win-medio-ps-funciones-errores',
    starterScript: `function Test-CriticalService {
    param([Parameter(Mandatory)][string]$Name)
    try {
        $svc = Get-Service -Name $Name
        if (-not $svc) { throw "Servicio no encontrado" }
        if ($svc.Status -ne "Running") {
            Start-Service -Name $Name -ErrorAction Stop
        }
        return [PSCustomObject]@{ Service = $Name; Ok = $true; Error = "" }
    } catch {
        return [PSCustomObject]@{ Service = $Name; Ok = $false; Error = $_.Exception.Message }
    }
}

$resultados = @()
# Llama a Test-CriticalService para "Spooler", "W32Time" y "ServicioInexistente"
# Exporta $resultados a C:\\Empresa\\Scripts\\audit_win.json y registra BackupDiario:
`,
    theory: {
      summary:
        'En scripts robustos encapsulas lógica en funciones tipadas (`param(...)`), capturas fallos con `try/catch` (`-ErrorAction Stop`) y registras tareas con `Register-ScheduledTask`.',
      keyCommands: [
        { cmd: 'try { ... -ErrorAction Stop } catch { ... }', desc: 'Captura errores en PowerShell' },
        { cmd: 'Register-ScheduledTask -TaskName BackupDiario -Execute ... -Schedule Daily', desc: 'Registra tarea diaria' },
      ],
    },
    mission:
      'Completa `auditoria_win.ps1` para probar `Spooler`, `W32Time` y `ServicioInexistente`, exportar el resultado a `C:\\Empresa\\Scripts\\audit_win.json` y registrar la tarea `BackupDiario`.',
    objectives: [
      { id: 'json-audit', label: 'audit_win.json existe y refleja Spooler/W32Time Ok=true y ServicioInexistente Ok=false' },
      { id: 'task-registered', label: 'La tarea programada BackupDiario está registrada' },
    ],
    hints: [
      'Recorre `foreach ($n in @("Spooler", "W32Time", "ServicioInexistente")) { $resultados += Test-CriticalService -Name $n }`, exporta con `ConvertTo-Json | Set-Content -Path C:\\Empresa\\Scripts\\audit_win.json` y llama a `Register-ScheduledTask`.',
    ],
    windowsChecks: [
      {
        id: 'json-audit',
        label: 'audit_win.json existe y refleja Spooler/W32Time Ok=true y ServicioInexistente Ok=false',
        check: (sim) => {
          try {
            const arr = JSON.parse(sim.getFileContent('C:\\Empresa\\Scripts\\audit_win.json') ?? '[]') as Array<{ Service: string; Ok: boolean }>;
            const map = Object.fromEntries(arr.map((x) => [x.Service, x.Ok]));
            return ok('json-audit', 'audit_win.json existe y refleja Spooler/W32Time Ok=true y ServicioInexistente Ok=false', map.Spooler === true && map.W32Time === true && map.ServicioInexistente === false);
          } catch {
            return ok('json-audit', 'audit_win.json existe y refleja Spooler/W32Time Ok=true y ServicioInexistente Ok=false', false);
          }
        },
      },
      {
        id: 'task-registered',
        label: 'La tarea programada BackupDiario está registrada',
        check: (sim) => ok('task-registered', 'La tarea programada BackupDiario está registrada', sim.scheduledTasks.some((t) => t.TaskName === 'BackupDiario')),
      },
    ],
  },
  {
    id: 'win-ps-csv-json',
    title: 'PowerShell Avanzado: Alta masiva desde CSV y reporte JSON',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    programmingLanguage: 'powershell',
    defaultScriptPath: 'C:\\Empresa\\Scripts\\provision_users.ps1',
    windowsScenario: 'default',
    starterScript: `$altas = Import-Csv -Path C:\\Empresa\\altas.csv
foreach ($row in $altas) {
  # Crea usuario con New-LocalUser y añádelo con Add-LocalGroupMember:
}
Get-LocalUser | ConvertTo-Json | Set-Content -Path C:\\Empresa\\Scripts\\users_export.json
`,
    theory: {
      summary:
        'Combina `Import-Csv`, `New-LocalUser`, `Add-LocalGroupMember` y `ConvertTo-Json` para aprovisionamiento masivo de cuentas.',
      keyCommands: [
        { cmd: 'Import-Csv -Path archivo.csv', desc: 'Convierte filas CSV en objetos' },
        { cmd: 'ConvertTo-Json', desc: 'Serializa objetos a JSON' },
      ],
    },
    mission:
      'Completa `provision_users.ps1` para dar de alta a los usuarios de `C:\\Empresa\\altas.csv` (`carlos.ruiz` y `lucia.mendez`), asignarlos a sus grupos (`Soporte` y `Administrators`) y exportar `Get-LocalUser` a `C:\\Empresa\\Scripts\\users_export.json`.',
    objectives: [
      { id: 'users-created', label: 'carlos.ruiz y lucia.mendez existen en el servidor' },
      { id: 'groups-assigned', label: 'carlos.ruiz pertenece a Soporte y lucia.mendez a Administrators' },
      { id: 'json-export', label: 'users_export.json es JSON válido y contiene los nuevos usuarios' },
    ],
    hints: [
      'Dentro del `foreach`: `New-LocalUser -Name $row.Usuario -Description $row.Rol -NoPassword` y `Add-LocalGroupMember -Group $row.Grupo -Member $row.Usuario`.',
    ],
    setupWindows: (sim) => {
      sim.setFile('C:\\Empresa\\altas.csv', 'Usuario,Rol,Grupo\ncarlos.ruiz,Tecnico N1,Soporte\nlucia.mendez,SysAdmin,Administrators\n');
    },
    windowsChecks: [
      {
        id: 'users-created',
        label: 'carlos.ruiz y lucia.mendez existen en el servidor',
        check: (sim) => ok('users-created', 'carlos.ruiz y lucia.mendez existen en el servidor', Boolean(sim.users.find((u) => u.Name === 'carlos.ruiz') && sim.users.find((u) => u.Name === 'lucia.mendez'))),
      },
      {
        id: 'groups-assigned',
        label: 'carlos.ruiz pertenece a Soporte y lucia.mendez a Administrators',
        check: (sim) => ok('groups-assigned', 'carlos.ruiz pertenece a Soporte y lucia.mendez a Administrators', Boolean(sim.groups.get('Soporte')?.includes('carlos.ruiz') && sim.groups.get('Administrators')?.includes('lucia.mendez'))),
      },
      {
        id: 'json-export',
        label: 'users_export.json es JSON válido y contiene los nuevos usuarios',
        check: (sim) => {
          try {
            const arr = JSON.parse(sim.getFileContent('C:\\Empresa\\Scripts\\users_export.json') ?? '[]') as Array<{ Name: string }>;
            const names = new Set(arr.map((x) => x.Name));
            return ok('json-export', 'users_export.json es JSON válido y contiene los nuevos usuarios', names.has('carlos.ruiz') && names.has('lucia.mendez'));
          } catch {
            return ok('json-export', 'users_export.json es JSON válido y contiene los nuevos usuarios', false);
          }
        },
      },
    ],
  },
  {
    id: 'win-avanzado-ad-gpo',
    title: 'Windows Avanzado: Active Directory (OUs, Usuarios) y GPOs',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    windowsScenario: 'default',
    theory: {
      summary:
        'En Active Directory organizas objetos en OUs, aprovisionas cuentas y grupos de dominio, y aplicas directivas con `New-GPO` y `New-GPLink`.',
      keyCommands: [
        { cmd: 'New-ADOrganizationalUnit -Name Ingenieria -Path "DC=corp,DC=local"', desc: 'Crea una OU' },
        { cmd: 'New-ADUser -Name "Elena Vega" -SamAccountName elena.vega -Path "OU=Ingenieria,DC=corp,DC=local"', desc: 'Crea usuario AD' },
        { cmd: 'New-GPO -Name Politica-Bloqueo-USB; New-GPLink -Name Politica-Bloqueo-USB -Target "OU=Ingenieria,DC=corp,DC=local"', desc: 'Crea y vincula GPO' },
      ],
    },
    mission:
      'En `corp.local`: (1) crea las OUs `Ingenieria` y `Contabilidad`; (2) crea el usuario AD `elena.vega` (`Name` `"Elena Vega"`) dentro de `OU=Ingenieria,DC=corp,DC=local` y añádelo a `DevOps`; (3) crea la GPO `Politica-Bloqueo-USB` y vincúlala a `OU=Ingenieria,DC=corp,DC=local`.',
    objectives: [
      { id: 'ad-ous', label: 'Existen las OUs Ingenieria y Contabilidad en DC=corp,DC=local' },
      { id: 'ad-user-grp', label: 'elena.vega existe en OU=Ingenieria y pertenece al grupo DevOps' },
      { id: 'ad-gpo', label: 'GPO Politica-Bloqueo-USB creada y vinculada a OU=Ingenieria' },
    ],
    hints: [
      'Ejecuta `New-ADOrganizationalUnit`, `New-ADUser`, `Add-ADGroupMember`, `New-GPO` y `New-GPLink`.',
    ],
    windowsChecks: [
      {
        id: 'ad-ous',
        label: 'Existen las OUs Ingenieria y Contabilidad en DC=corp,DC=local',
        check: (sim) => {
          const dns = new Set(sim.adOUs.map((o) => o.DistinguishedName));
          return ok('ad-ous', 'Existen las OUs Ingenieria y Contabilidad en DC=corp,DC=local', dns.has('OU=Ingenieria,DC=corp,DC=local') && dns.has('OU=Contabilidad,DC=corp,DC=local'));
        },
      },
      {
        id: 'ad-user-grp',
        label: 'elena.vega existe en OU=Ingenieria y pertenece al grupo DevOps',
        check: (sim) => {
          const u = sim.adUsers.find((x) => x.SamAccountName === 'elena.vega');
          return ok('ad-user-grp', 'elena.vega existe en OU=Ingenieria y pertenece al grupo DevOps', Boolean(u && u.Path === 'OU=Ingenieria,DC=corp,DC=local' && sim.adGroups.get('DevOps')?.includes('elena.vega')));
        },
      },
      {
        id: 'ad-gpo',
        label: 'GPO Politica-Bloqueo-USB creada y vinculada a OU=Ingenieria',
        check: (sim) => ok('ad-gpo', 'GPO Politica-Bloqueo-USB creada y vinculada a OU=Ingenieria', Boolean(sim.gpos.find((g) => g.DisplayName === 'Politica-Bloqueo-USB')?.LinkedTo.includes('OU=Ingenieria,DC=corp,DC=local'))),
      },
    ],
  },
  {
    id: 'win-avanzado-ps-hardening-remediacion',
    title: 'PowerShell Avanzado: Auditoría y remediación de seguridad',
    track: 'programming',
    environment: 'winps',
    difficulty: 'Avanzado',
    estimatedMinutes: 18,
    programmingLanguage: 'powershell',
    defaultScriptPath: 'C:\\Empresa\\Scripts\\hardening_audit.ps1',
    windowsScenario: 'win-avanzado-hardening',
    starterScript: `[CmdletBinding()]
param(
    [string]$OutPath = "C:\\Empresa\\Scripts\\hardening_report.json"
)

$actions = @()
# 1. Deshabilitar Permitir-Telnet
# 2. Deshabilitar cuenta AD temp.externo
# 3. Reducir BUILTIN\\Users a RX en C:\\Empresa\\Finanzas

[PSCustomObject]@{
    ActionsTaken = $actions
    Compliant    = $true
} | ConvertTo-Json | Set-Content -Path $OutPath
`,
    theory: {
      summary:
        'Scripts de remediación automatizada con `[CmdletBinding()]` y `param(...)` aplican controles sobre firewall, AD y NTFS generando evidencia JSON.',
      keyCommands: [
        { cmd: 'Disable-NetFirewallRule -DisplayName Permitir-Telnet', desc: 'Cierra Telnet' },
        { cmd: 'Disable-ADAccount -Identity temp.externo', desc: 'Deshabilita cuenta AD' },
      ],
    },
    mission:
      'Completa `hardening_audit.ps1` para remediar `Permitir-Telnet`, `temp.externo` y la ACL de `C:\\Empresa\\Finanzas`, generando `hardening_report.json` con `Compliant = true` y >= 3 `ActionsTaken`.',
    objectives: [
      { id: 'fw-ad-fixed', label: 'Permitir-Telnet deshabilitada y cuenta AD temp.externo deshabilitada' },
      { id: 'ntfs-fixed', label: 'BUILTIN\\Users reducido a ReadAndExecute en C:\\Empresa\\Finanzas' },
      { id: 'report-ok', label: 'hardening_report.json válido con Compliant=true y >=3 ActionsTaken' },
    ],
    hints: [
      'Llama a `Disable-NetFirewallRule -DisplayName Permitir-Telnet`, `Disable-ADAccount -Identity temp.externo` e `icacls C:\\Empresa\\Finanzas /grant BUILTIN\\Users:RX`, añadiendo cada paso a `$actions += "..."`.',
    ],
    windowsChecks: [
      {
        id: 'fw-ad-fixed',
        label: 'Permitir-Telnet deshabilitada y cuenta AD temp.externo deshabilitada',
        check: (sim) => ok('fw-ad-fixed', 'Permitir-Telnet deshabilitada y cuenta AD temp.externo deshabilitada', sim.firewallRules.find((r) => r.DisplayName === 'Permitir-Telnet')?.Enabled === 'False' && sim.adUsers.find((u) => u.SamAccountName === 'temp.externo')?.Enabled === false),
      },
      {
        id: 'ntfs-fixed',
        label: 'BUILTIN\\Users reducido a ReadAndExecute en C:\\Empresa\\Finanzas',
        check: (sim) => ok('ntfs-fixed', 'BUILTIN\\Users reducido a ReadAndExecute en C:\\Empresa\\Finanzas', sim.nodes.get(sim.norm('C:\\Empresa\\Finanzas'))?.acl.find((a) => a.identity.toLowerCase() === 'builtin\\users')?.rights === 'ReadAndExecute'),
      },
      {
        id: 'report-ok',
        label: 'hardening_report.json válido con Compliant=true y >=3 ActionsTaken',
        check: (sim) => {
          try {
            const d = JSON.parse(sim.getFileContent('C:\\Empresa\\Scripts\\hardening_report.json') ?? '{}') as { Compliant?: boolean; ActionsTaken?: string[] };
            return ok('report-ok', 'hardening_report.json válido con Compliant=true y >=3 ActionsTaken', d.Compliant === true && (d.ActionsTaken?.length ?? 0) >= 3);
          } catch {
            return ok('report-ok', 'hardening_report.json válido con Compliant=true y >=3 ActionsTaken', false);
          }
        },
      },
    ],
  },
  {
    id: 'prog-avanzado-ps-test-suite',
    title: 'PowerShell Avanzado: Suite de tests automatizados para scripts',
    track: 'programming',
    environment: 'winps',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    programmingLanguage: 'powershell',
    defaultScriptPath: 'C:\\Empresa\\Scripts\\Test-WinAdmin.ps1',
    windowsScenario: 'default',
    starterScript: `$passed = 0
$failed = 0

function Assert-Condition {
    param([string]$Name, [bool]$Condition)
    if ($Condition) {
        $script:passed++
        Write-Host "[PASS] $Name"
    } else {
        $script:failed++
        Write-Host "[FAIL] $Name"
    }
}

Start-Service -Name Spooler
$spooler = Get-Service -Name Spooler
Assert-Condition -Name "Spooler running" -Condition ($spooler.Status -eq "Running")

# Prueba 2: New-LocalUser qa.bot y Assert-Condition:
# Prueba 3: New-NetFirewallRule FW-Test (TCP 8443) y Assert-Condition:

[PSCustomObject]@{ Passed = $passed; Failed = $failed } | ConvertTo-Json | Set-Content -Path C:\\Empresa\\Scripts\\test_results.json
`,
    theory: {
      summary:
        'En PowerShell se validan cambios de infraestructura con aserciones automatizadas para confirmar el estado final.',
      keyCommands: [
        { cmd: 'Assert-Condition -Name "..." -Condition ($x -eq $y)', desc: 'Evalúa aserción' },
      ],
    },
    mission:
      'Completa `Test-WinAdmin.ps1` implementando las pruebas 2 (`qa.bot`) y 3 (`FW-Test` TCP `8443`) para que `test_results.json` registre `Passed = 3` y `Failed = 0`.',
    objectives: [
      { id: 'qa-user', label: 'El usuario qa.bot ha sido creado y validado' },
      { id: 'fw-test', label: 'La regla FW-Test (TCP 8443) existe y ha sido validada' },
      { id: 'suite-green', label: 'test_results.json registra Passed=3 y Failed=0' },
    ],
    hints: [
      'Usa `New-LocalUser -Name qa.bot -NoPassword`, `Assert-Condition -Name "qa.bot" -Condition ([bool](Get-LocalUser -Name qa.bot))`, `New-NetFirewallRule -DisplayName FW-Test -Direction Inbound -Protocol TCP -LocalPort 8443 -Action Allow` y `Assert-Condition -Name "FW-Test" -Condition ((Get-NetFirewallRule -DisplayName FW-Test).LocalPort -eq "8443")`.',
    ],
    windowsChecks: [
      {
        id: 'qa-user',
        label: 'El usuario qa.bot ha sido creado y validado',
        check: (sim) => ok('qa-user', 'El usuario qa.bot ha sido creado y validado', sim.users.some((u) => u.Name === 'qa.bot')),
      },
      {
        id: 'fw-test',
        label: 'La regla FW-Test (TCP 8443) existe y ha sido validada',
        check: (sim) => ok('fw-test', 'La regla FW-Test (TCP 8443) existe y ha sido validada', sim.firewallRules.some((r) => r.DisplayName === 'FW-Test' && r.LocalPort === '8443')),
      },
      {
        id: 'suite-green',
        label: 'test_results.json registra Passed=3 y Failed=0',
        check: (sim) => {
          try {
            const d = JSON.parse(sim.getFileContent('C:\\Empresa\\Scripts\\test_results.json') ?? '{}') as { Passed?: number; Failed?: number };
            return ok('suite-green', 'test_results.json registra Passed=3 y Failed=0', d.Passed === 3 && d.Failed === 0);
          } catch {
            return ok('suite-green', 'test_results.json registra Passed=3 y Failed=0', false);
          }
        },
      },
    ],
  },
];
