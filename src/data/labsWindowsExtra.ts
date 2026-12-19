import type { LabCheckResult } from '../types';
import type { WebWindowsLabDefinition } from './labsWindows';

function ok(id: string, label: string, passed: boolean, detail?: string): LabCheckResult {
  return { id, label, passed, detail: passed ? 'Correcto' : (detail ?? 'Condición no cumplida') };
}

export const EXTRA_WINDOWS_LABS: WebWindowsLabDefinition[] = [
  // =====================================================================
  // WINDOWS BÁSICO (3 LABS)
  // =====================================================================
  {
    id: 'win-basico-archivos-sistema',
    title: 'Windows Básico: Carpetas, copias (Copy-Item), equipo y volúmenes',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    windowsScenario: 'default',
    theory: {
      summary:
        'En la administración diaria con PowerShell utilizas `mkdir` y `Copy-Item` para respaldar archivos, `Get-ComputerInfo` para inventariar hardware/SO y `Get-Volume` para consultar el estado y espacio libre de particiones NTFS.',
      keyCommands: [
        { cmd: 'mkdir C:\\Empresa\\Respaldo', desc: 'Crea un directorio nuevo' },
        { cmd: 'Copy-Item -Path origen -Destination destino', desc: 'Copia un archivo a otra ruta' },
        { cmd: 'Get-ComputerInfo && Get-Volume', desc: 'Consulta datos del SO y volúmenes NTFS' },
      ],
    },
    mission:
      'Realiza un respaldo e inventario inicial: (1) crea la carpeta `C:\\Empresa\\Respaldo`; (2) copia `C:\\Empresa\\Finanzas\\presupuesto.csv` a `C:\\Empresa\\Respaldo\\presupuesto_bak.csv`; (3) guarda `Get-ComputerInfo` en `C:\\Logs\\sistema.txt`; (4) guarda `Get-Volume` en `C:\\Logs\\discos.txt`.',
    objectives: [
      { id: 'win-copy', label: 'presupuesto_bak.csv copiado en C:\\Empresa\\Respaldo' },
      { id: 'win-sysinfo', label: 'C:\\Logs\\sistema.txt registra Windows 11 Enterprise' },
      { id: 'win-vols', label: 'C:\\Logs\\discos.txt registra los volúmenes NTFS' },
    ],
    hints: [
      'Crea la carpeta y copia con `mkdir C:\\Empresa\\Respaldo` y `Copy-Item -Path C:\\Empresa\\Finanzas\\presupuesto.csv -Destination C:\\Empresa\\Respaldo\\presupuesto_bak.csv`.',
      'Guarda el inventario del sistema con `Get-ComputerInfo > C:\\Logs\\sistema.txt`.',
      'Guarda el estado de discos con `Get-Volume > C:\\Logs\\discos.txt`.',
    ],
    windowsChecks: [
      {
        id: 'win-copy',
        label: 'presupuesto_bak.csv copiado en C:\\Empresa\\Respaldo',
        check: (sim) => {
          const txt = sim.getFileContent('C:\\Empresa\\Respaldo\\presupuesto_bak.csv') ?? '';
          return ok('win-copy', 'presupuesto_bak.csv copiado en C:\\Empresa\\Respaldo', txt.includes('IT,45000'));
        },
      },
      {
        id: 'win-sysinfo',
        label: 'C:\\Logs\\sistema.txt registra Windows 11 Enterprise',
        check: (sim) => {
          const txt = sim.getFileContent('C:\\Logs\\sistema.txt') ?? '';
          return ok('win-sysinfo', 'C:\\Logs\\sistema.txt registra Windows 11 Enterprise', txt.includes('Windows 11 Enterprise'));
        },
      },
      {
        id: 'win-vols',
        label: 'C:\\Logs\\discos.txt registra los volúmenes NTFS',
        check: (sim) => {
          const txt = sim.getFileContent('C:\\Logs\\discos.txt') ?? '';
          return ok('win-vols', 'C:\\Logs\\discos.txt registra los volúmenes NTFS', txt.includes('NTFS') && txt.includes('120'));
        },
      },
    ],
  },
  {
    id: 'win-basico-red-wifi-netsh',
    title: 'Windows Básico: Red IP, Wi-Fi con netsh, DNS y conectividad',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    windowsScenario: 'default',
    theory: {
      summary:
        'Desde la consola Windows puedes revisar la configuración TCP/IP con `ipconfig /all`, listar y conectarte a redes Wi-Fi con `netsh wlan`, validar resolución DNS con `Resolve-DnsName` y probar conectividad con `Test-Connection`.',
      keyCommands: [
        { cmd: 'ipconfig /all', desc: 'Muestra IP, máscara, puerta de enlace y DNS' },
        { cmd: 'netsh wlan show networks && netsh wlan connect name=Oficina_Corp', desc: 'Lista redes Wi-Fi y conecta el adaptador' },
        { cmd: 'Resolve-DnsName -Name dc01.corp.local && Test-Connection -ComputerName dc01.corp.local', desc: 'Comprueba resolución DNS e ICMP' },
      ],
    },
    mission:
      'Diagnostica la red y conecta el equipo por Wi-Fi: (1) guarda `ipconfig /all` en `C:\\Logs\\ip.txt`; (2) lista redes Wi-Fi con `netsh wlan show networks > C:\\Logs\\wifi_redes.txt`; (3) conéctate a `Oficina_Corp` con `netsh wlan connect name=Oficina_Corp`; (4) guarda `Resolve-DnsName -Name dc01.corp.local` en `C:\\Logs\\dns.txt` y `Test-Connection -ComputerName dc01.corp.local` en `C:\\Logs\\ping.txt`.',
    objectives: [
      { id: 'win-ip', label: 'C:\\Logs\\ip.txt contiene la IP 192.168.10.25' },
      { id: 'win-wifi', label: 'Wi-Fi conectado a Oficina_Corp y redes guardadas' },
      { id: 'win-dns-ping', label: 'dns.txt resuelve 192.168.10.10 y ping.txt muestra Success' },
    ],
    hints: [
      'Ejecuta `ipconfig /all > C:\\Logs\\ip.txt` y `netsh wlan show networks > C:\\Logs\\wifi_redes.txt`.',
      'Conecta al Wi-Fi con `netsh wlan connect name=Oficina_Corp`.',
      'Verifica DNS y ping con `Resolve-DnsName -Name dc01.corp.local > C:\\Logs\\dns.txt` y `Test-Connection -ComputerName dc01.corp.local > C:\\Logs\\ping.txt`.',
    ],
    windowsChecks: [
      {
        id: 'win-ip',
        label: 'C:\\Logs\\ip.txt contiene la IP 192.168.10.25',
        check: (sim) =>
          ok('win-ip', 'C:\\Logs\\ip.txt contiene la IP 192.168.10.25', (sim.getFileContent('C:\\Logs\\ip.txt') ?? '').includes('192.168.10.25')),
      },
      {
        id: 'win-wifi',
        label: 'Wi-Fi conectado a Oficina_Corp y redes guardadas',
        check: (sim) =>
          ok(
            'win-wifi',
            'Wi-Fi conectado a Oficina_Corp y redes guardadas',
            sim.connectedWifi === 'Oficina_Corp' && (sim.getFileContent('C:\\Logs\\wifi_redes.txt') ?? '').includes('Oficina_Corp')
          ),
      },
      {
        id: 'win-dns-ping',
        label: 'dns.txt resuelve 192.168.10.10 y ping.txt muestra Success',
        check: (sim) => {
          const dns = sim.getFileContent('C:\\Logs\\dns.txt') ?? '';
          const ping = sim.getFileContent('C:\\Logs\\ping.txt') ?? '';
          return ok('win-dns-ping', 'dns.txt resuelve 192.168.10.10 y ping.txt muestra Success', dns.includes('192.168.10.10') && ping.includes('Success'));
        },
      },
    ],
  },
  {
    id: 'win-basico-procesos-servicios',
    title: 'Windows Básico: Procesos bloqueados (Stop-Process) y Windows Update',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    windowsScenario: 'default',
    theory: {
      summary:
        'Para resolver bloqueos de CPU en Windows se inspeccionan procesos (`Get-Process`), se finalizan tareas colgadas (`Stop-Process`) y se restauran servicios esenciales como `wuauserv` (`Set-Service`, `Start-Service`).',
      keyCommands: [
        { cmd: 'Get-Process', desc: 'Lista los procesos activos y su consumo de CPU/RAM' },
        { cmd: 'Stop-Process -Name <proceso>', desc: 'Termina un proceso bloqueado' },
        { cmd: 'Set-Service -Name wuauserv -StartupType Automatic && Start-Service -Name wuauserv', desc: 'Habilita e inicia Windows Update' },
      ],
    },
    mission:
      'El proceso `backup_stuck` está consumiendo demasiada CPU y `wuauserv` quedó deshabilitado: (1) registra los procesos actuales en `C:\\Logs\\procesos.txt` (`Get-Process`); (2) detén `backup_stuck` con `Stop-Process`; (3) configura `wuauserv` en inicio `Automatic` e inícialo.',
    objectives: [
      { id: 'win-proc-log', label: 'C:\\Logs\\procesos.txt documenta backup_stuck antes de cerrarlo' },
      { id: 'win-proc-stopped', label: 'El proceso backup_stuck ya no está en ejecución' },
      { id: 'win-wuauserv', label: 'El servicio wuauserv está en Automatic y Running' },
    ],
    hints: [
      'Guarda primero los procesos con `Get-Process > C:\\Logs\\procesos.txt`.',
      'Finaliza el proceso con `Stop-Process -Name backup_stuck`.',
      'Restaura el servicio con `Set-Service -Name wuauserv -StartupType Automatic` y `Start-Service -Name wuauserv`.',
    ],
    setupWindows: (sim) => {
      sim.processes.push({ Id: 4410, ProcessName: 'backup_stuck', CPU: 98.5, WorkingSetMB: 512 });
      const wu = sim.services.find((s) => s.Name === 'wuauserv');
      if (wu) {
        wu.Status = 'Stopped';
        wu.StartType = 'Disabled';
      }
    },
    windowsChecks: [
      {
        id: 'win-proc-log',
        label: 'C:\\Logs\\procesos.txt documenta backup_stuck antes de cerrarlo',
        check: (sim) =>
          ok(
            'win-proc-log',
            'C:\\Logs\\procesos.txt documenta backup_stuck antes de cerrarlo',
            (sim.getFileContent('C:\\Logs\\procesos.txt') ?? '').includes('backup_stuck')
          ),
      },
      {
        id: 'win-proc-stopped',
        label: 'El proceso backup_stuck ya no está en ejecución',
        check: (sim) =>
          ok(
            'win-proc-stopped',
            'El proceso backup_stuck ya no está en ejecución',
            !sim.processes.some((p) => p.ProcessName === 'backup_stuck')
          ),
      },
      {
        id: 'win-wuauserv',
        label: 'El servicio wuauserv está en Automatic y Running',
        check: (sim) => {
          const wu = sim.services.find((s) => s.Name === 'wuauserv');
          return ok('win-wuauserv', 'El servicio wuauserv está en Automatic y Running', Boolean(wu && wu.StartType === 'Automatic' && wu.Status === 'Running'));
        },
      },
    ],
  },

  // =====================================================================
  // WINDOWS INTERMEDIO (3 LABS)
  // =====================================================================
  {
    id: 'win-medio-remoting-rdp-registro',
    title: 'Windows Intermedio: WinRM (PSRemoting), Registro y Escritorio Remoto (RDP)',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    windowsScenario: 'default',
    theory: {
      summary:
        'Para administrar equipos Windows a distancia debes habilitar PowerShell Remoting (`Enable-PSRemoting`), permitir Escritorio Remoto en el Registro (`fDenyTSConnections = 0` bajo `HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server`) y abrir el puerto TCP 3389 en el firewall.',
      keyCommands: [
        { cmd: 'Enable-PSRemoting -Force', desc: 'Configura WinRM y abre el puerto 5985' },
        { cmd: 'Set-ItemProperty -Path "HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server" -Name fDenyTSConnections -Value 0', desc: 'Habilita conexiones RDP en el Registro' },
        { cmd: 'New-NetFirewallRule -DisplayName Permitir-RDP -Direction Inbound -Protocol TCP -LocalPort 3389 -Action Allow', desc: 'Permite tráfico RDP entrante' },
      ],
    },
    mission:
      'Habilita la administración remota segura: (1) ejecuta `Enable-PSRemoting -Force`; (2) cambia `fDenyTSConnections` a `0` en `HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server` con `Set-ItemProperty`; (3) crea la regla `Permitir-RDP` (Inbound, TCP, `3389`, Allow); (4) guarda `Get-ItemProperty` de esa clave en `C:\\Logs\\rdp_reg.txt`.',
    objectives: [
      { id: 'winrm-ready', label: 'WinRM está Running y en modo Automatic' },
      { id: 'rdp-reg', label: 'Registro fDenyTSConnections = 0 y verificado en C:\\Logs\\rdp_reg.txt' },
      { id: 'rdp-fw', label: 'Regla de firewall Permitir-RDP habilitada en TCP 3389' },
    ],
    hints: [
      'Ejecuta `Enable-PSRemoting -Force`.',
      'Edita el registro con `Set-ItemProperty -Path "HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server" -Name fDenyTSConnections -Value 0`.',
      'Añade la regla con `New-NetFirewallRule -DisplayName Permitir-RDP -Direction Inbound -Protocol TCP -LocalPort 3389 -Action Allow` y exporta con `Get-ItemProperty -Path "HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server" > C:\\Logs\\rdp_reg.txt`.',
    ],
    windowsChecks: [
      {
        id: 'winrm-ready',
        label: 'WinRM está Running y en modo Automatic',
        check: (sim) => {
          const svc = sim.services.find((s) => s.Name === 'WinRM');
          return ok('winrm-ready', 'WinRM está Running y en modo Automatic', Boolean(svc && svc.Status === 'Running' && svc.StartType === 'Automatic'));
        },
      },
      {
        id: 'rdp-reg',
        label: 'Registro fDenyTSConnections = 0 y verificado en C:\\Logs\\rdp_reg.txt',
        check: (sim) => {
          const val = sim.registry.get('hklm:\\system\\currentcontrolset\\control\\terminal server')?.fDenyTSConnections;
          const txt = sim.getFileContent('C:\\Logs\\rdp_reg.txt') ?? '';
          return ok('rdp-reg', 'Registro fDenyTSConnections = 0 y verificado en C:\\Logs\\rdp_reg.txt', val === 0 && txt.includes('fDenyTSConnections'));
        },
      },
      {
        id: 'rdp-fw',
        label: 'Regla de firewall Permitir-RDP habilitada en TCP 3389',
        check: (sim) => {
          const rule = sim.firewallRules.find((r) => r.DisplayName === 'Permitir-RDP');
          return ok('rdp-fw', 'Regla de firewall Permitir-RDP habilitada en TCP 3389', Boolean(rule && rule.Enabled === 'True' && rule.LocalPort === '3389' && rule.Action === 'Allow'));
        },
      },
    ],
  },
  {
    id: 'win-medio-defender-bitlocker',
    title: 'Windows Intermedio: Microsoft Defender y cifrado BitLocker',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    windowsScenario: 'default',
    theory: {
      summary:
        'Para cumplir directivas corporativas de Microsoft Intune / MD-102, la protección en tiempo real de Microsoft Defender (`Set-MpPreference`) y el cifrado de unidad del sistema con BitLocker (`Enable-BitLocker`) deben estar activos y auditados.',
      keyCommands: [
        { cmd: 'Set-MpPreference -DisableRealtimeMonitoring $false', desc: 'Activa la protección en tiempo real de Defender' },
        { cmd: 'Enable-BitLocker -MountPoint C:', desc: 'Activa el cifrado BitLocker en la unidad C:' },
        { cmd: 'Get-MpComputerStatus && Get-BitLockerVolume', desc: 'Verifica el estado de Defender y BitLocker' },
      ],
    },
    mission:
      'Este equipo portátil está marcado como no compatible (noncompliant): (1) reactiva la protección en tiempo real de Defender con `Set-MpPreference -DisableRealtimeMonitoring $false`; (2) cifra la unidad `C:` con `Enable-BitLocker -MountPoint C:`; (3) exporta `Get-MpComputerStatus > C:\\Logs\\defender.txt` y `Get-BitLockerVolume > C:\\Logs\\bitlocker.txt`.',
    objectives: [
      { id: 'def-on', label: 'Defender RealTimeProtectionEnabled = True' },
      { id: 'bl-on', label: 'BitLocker activo (On, 100%) en unidad C:' },
      { id: 'logs-sec', label: 'defender.txt y bitlocker.txt reflejan cumplimiento activo' },
    ],
    hints: [
      'Activa Defender con `Set-MpPreference -DisableRealtimeMonitoring $false`.',
      'Activa BitLocker con `Enable-BitLocker -MountPoint C:`.',
      'Guarda las evidencias con `Get-MpComputerStatus > C:\\Logs\\defender.txt` y `Get-BitLockerVolume > C:\\Logs\\bitlocker.txt`.',
    ],
    setupWindows: (sim) => {
      sim.defender.RealTimeProtectionEnabled = false;
      sim.bitlocker[0] = { MountPoint: 'C:', ProtectionStatus: 'Off', EncryptionPercentage: 0 };
    },
    windowsChecks: [
      {
        id: 'def-on',
        label: 'Defender RealTimeProtectionEnabled = True',
        check: (sim) => ok('def-on', 'Defender RealTimeProtectionEnabled = True', sim.defender.RealTimeProtectionEnabled === true),
      },
      {
        id: 'bl-on',
        label: 'BitLocker activo (On, 100%) en unidad C:',
        check: (sim) => {
          const cVol = sim.bitlocker.find((b) => b.MountPoint === 'C:');
          return ok('bl-on', 'BitLocker activo (On, 100%) en unidad C:', Boolean(cVol && cVol.ProtectionStatus === 'On' && cVol.EncryptionPercentage === 100));
        },
      },
      {
        id: 'logs-sec',
        label: 'defender.txt y bitlocker.txt reflejan cumplimiento activo',
        check: (sim) => {
          const d = sim.getFileContent('C:\\Logs\\defender.txt') ?? '';
          const b = sim.getFileContent('C:\\Logs\\bitlocker.txt') ?? '';
          return ok('logs-sec', 'defender.txt y bitlocker.txt reflejan cumplimiento activo', d.includes('true') && b.includes('On') && b.includes('100'));
        },
      },
    ],
  },
  {
    id: 'win-medio-auditoria-privilegios-smb',
    title: 'Windows Intermedio: Retirada de privilegios, SMB y Tareas Programadas',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    windowsScenario: 'default',
    theory: {
      summary:
        'Las auditorías de mínimo privilegio requieren retirar cuentas temporales del grupo `Administrators` (`Remove-LocalGroupMember`, `Remove-LocalUser`), eliminar comparticiones SMB expuestas (`Remove-SmbShare`) y deshabilitar tareas programadas no autorizadas (`Disable-ScheduledTask`).',
      keyCommands: [
        { cmd: 'Remove-LocalGroupMember -Group Administrators -Member usuario', desc: 'Retira privilegios de administrador local' },
        { cmd: 'Remove-LocalUser -Name usuario && Remove-SmbShare -Name recurso', desc: 'Elimina cuenta y recurso compartido' },
        { cmd: 'Disable-ScheduledTask -TaskName tarea', desc: 'Deshabilita una tarea programada' },
      ],
    },
    mission:
      'Limpia privilegios y recursos heredados de pruebas: (1) retira `becario.tmp` del grupo `Administrators` y elimina la cuenta con `Remove-LocalUser`; (2) elimina el recurso compartido `Publico_Inseguro` (`Remove-SmbShare`); (3) deshabilita la tarea programada `ScriptTemporal` (`Disable-ScheduledTask`).',
    objectives: [
      { id: 'priv-removed', label: 'becario.tmp retirado de Administrators y eliminado del sistema' },
      { id: 'smb-removed', label: 'El recurso compartido Publico_Inseguro ha sido eliminado' },
      { id: 'task-disabled', label: 'La tarea ScriptTemporal está en estado Disabled' },
    ],
    hints: [
      'Retira y borra la cuenta con `Remove-LocalGroupMember -Group Administrators -Member becario.tmp` y `Remove-LocalUser -Name becario.tmp`.',
      'Elimina la compartición con `Remove-SmbShare -Name Publico_Inseguro`.',
      'Deshabilita la tarea con `Disable-ScheduledTask -TaskName ScriptTemporal`.',
    ],
    setupWindows: (sim) => {
      sim.users.push({ Name: 'becario.tmp', Enabled: true, Description: 'Cuenta temporal', Groups: ['Administrators'] });
      sim.groups.get('Administrators')?.push('becario.tmp');
      sim.shares.push({
        Name: 'Publico_Inseguro',
        Path: 'C:\\Empresa\\Compartida',
        FullAccess: ['Everyone'],
        ReadAccess: ['Everyone'],
      });
      sim.scheduledTasks.push({
        TaskName: 'ScriptTemporal',
        State: 'Ready',
        Execute: 'C:\\Temp\\run.ps1',
        Schedule: 'Hourly',
      });
    },
    windowsChecks: [
      {
        id: 'priv-removed',
        label: 'becario.tmp retirado de Administrators y eliminado del sistema',
        check: (sim) => {
          const inGroup = sim.groups.get('Administrators')?.includes('becario.tmp') ?? false;
          const userExists = sim.users.some((u) => u.Name === 'becario.tmp');
          return ok('priv-removed', 'becario.tmp retirado de Administrators y eliminado del sistema', !inGroup && !userExists);
        },
      },
      {
        id: 'smb-removed',
        label: 'El recurso compartido Publico_Inseguro ha sido eliminado',
        check: (sim) => ok('smb-removed', 'El recurso compartido Publico_Inseguro ha sido eliminado', !sim.shares.some((s) => s.Name === 'Publico_Inseguro')),
      },
      {
        id: 'task-disabled',
        label: 'La tarea ScriptTemporal está en estado Disabled',
        check: (sim) =>
          ok(
            'task-disabled',
            'La tarea ScriptTemporal está en estado Disabled',
            sim.scheduledTasks.find((t) => t.TaskName === 'ScriptTemporal')?.State === 'Disabled'
          ),
      },
    ],
  },

  // =====================================================================
  // WINDOWS AVANZADO (3 LABS)
  // =====================================================================
  {
    id: 'win-avanzado-ad-grupos-ciclo-vida',
    title: 'Windows Avanzado: Ciclo de vida en Active Directory (OUs, Grupos y Bajas)',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    windowsScenario: 'default',
    theory: {
      summary:
        'La gestión avanzada de identidad en Active Directory combina altas estructuradas en Unidades Organizativas (`New-ADOrganizationalUnit`, `New-ADUser`), creación de grupos de seguridad (`New-ADGroup`, `Add-ADGroupMember`) y offboarding seguro (`Remove-ADGroupMember`, `Disable-ADAccount`).',
      keyCommands: [
        { cmd: 'New-ADOrganizationalUnit -Name Seguridad -Path "DC=corp,DC=local"', desc: 'Crea una nueva OU' },
        { cmd: 'New-ADGroup -Name SOC_Analistas -GroupScope Global', desc: 'Crea un grupo de dominio' },
        { cmd: 'Remove-ADGroupMember -Identity DevOps -Members marta.baja && Disable-ADAccount -Identity marta.baja', desc: 'Revoca accesos y deshabilita cuenta de baja' },
      ],
    },
    mission:
      'Ejecuta un alta y una baja en Active Directory: (1) crea la OU `Seguridad` en `DC=corp,DC=local`; (2) crea el grupo `SOC_Analistas` (`New-ADGroup`); (3) crea al usuario `diego.soc` en `OU=Seguridad,DC=corp,DC=local` e inclúyelo en `SOC_Analistas`; (4) retira a `marta.baja` del grupo `DevOps` y deshabilita su cuenta AD.',
    objectives: [
      { id: 'ad-sec-ou', label: 'OU Seguridad creada en DC=corp,DC=local' },
      { id: 'ad-diego', label: 'diego.soc creado en OU=Seguridad y miembro de SOC_Analistas' },
      { id: 'ad-marta-off', label: 'marta.baja fuera de DevOps y cuenta deshabilitada' },
    ],
    hints: [
      'Crea OU y grupo con `New-ADOrganizationalUnit -Name Seguridad -Path "DC=corp,DC=local"` y `New-ADGroup -Name SOC_Analistas -GroupScope Global`.',
      'Alta: `New-ADUser -Name diego.soc -SamAccountName diego.soc -Path "OU=Seguridad,DC=corp,DC=local"` y `Add-ADGroupMember -Identity SOC_Analistas -Members diego.soc`.',
      'Baja: `Remove-ADGroupMember -Identity DevOps -Members marta.baja` y `Disable-ADAccount -Identity marta.baja`.',
    ],
    setupWindows: (sim) => {
      sim.adUsers.push({
        SamAccountName: 'marta.baja',
        Name: 'Marta Baja',
        Enabled: true,
        Path: 'OU=Ingenieria,DC=corp,DC=local',
        Department: 'IT',
      });
      if (!sim.adGroups.has('DevOps')) sim.adGroups.set('DevOps', []);
      sim.adGroups.get('DevOps')!.push('marta.baja');
    },
    windowsChecks: [
      {
        id: 'ad-sec-ou',
        label: 'OU Seguridad creada en DC=corp,DC=local',
        check: (sim) =>
          ok('ad-sec-ou', 'OU Seguridad creada en DC=corp,DC=local', sim.adOUs.some((o) => o.DistinguishedName === 'OU=Seguridad,DC=corp,DC=local')),
      },
      {
        id: 'ad-diego',
        label: 'diego.soc creado en OU=Seguridad y miembro de SOC_Analistas',
        check: (sim) => {
          const u = sim.adUsers.find((x) => x.SamAccountName === 'diego.soc');
          const inGrp = sim.adGroups.get('SOC_Analistas')?.includes('diego.soc') ?? false;
          return ok('ad-diego', 'diego.soc creado en OU=Seguridad y miembro de SOC_Analistas', Boolean(u && u.Path === 'OU=Seguridad,DC=corp,DC=local' && inGrp));
        },
      },
      {
        id: 'ad-marta-off',
        label: 'marta.baja fuera de DevOps y cuenta deshabilitada',
        check: (sim) => {
          const u = sim.adUsers.find((x) => x.SamAccountName === 'marta.baja');
          const inDevops = sim.adGroups.get('DevOps')?.includes('marta.baja') ?? false;
          return ok('ad-marta-off', 'marta.baja fuera de DevOps y cuenta deshabilitada', Boolean(u && !u.Enabled && !inDevops));
        },
      },
    ],
  },
  {
    id: 'win-avanzado-gpo-hardening-rdp',
    title: 'Windows Avanzado: GPOs de servidores, Firewall SMBv1/Telnet y gpupdate',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    windowsScenario: 'default',
    theory: {
      summary:
        'Para desplegar estándares de seguridad a nivel de dominio se crean Directivas de Grupo (`New-GPO`), se vinculan a OUs de servidores (`New-GPLink`), se fuerzan con `gpupdate /force` y se refuerzan reglas de firewall locales bloqueando protocolos heredados como SMBv1 (445) o Telnet (23).',
      keyCommands: [
        { cmd: 'New-GPO -Name Politica-Hardening-Servidores && New-GPLink ...', desc: 'Crea y vincula una GPO' },
        { cmd: 'Disable-NetFirewallRule -DisplayName Permitir-SMBv1', desc: 'Deshabilita exposición SMBv1' },
        { cmd: 'gpupdate /force', desc: 'Fuerza la actualización inmediata de directivas de grupo' },
      ],
    },
    mission:
      'Asegura la OU `Servidores`: (1) crea la GPO `Politica-Hardening-Servidores` y vincúlala a `OU=Servidores,DC=corp,DC=local`; (2) deshabilita la regla `Permitir-SMBv1`; (3) crea la regla `Bloquear-Telnet-In` (Inbound, TCP, `23`, Block); (4) ejecuta `gpupdate /force > C:\\Logs\\gpupdate.txt` y `Get-GPO > C:\\Logs\\gpos.txt`.',
    objectives: [
      { id: 'gpo-linked', label: 'GPO Politica-Hardening-Servidores vinculada a OU=Servidores' },
      { id: 'fw-hardened', label: 'Permitir-SMBv1 deshabilitada y Bloquear-Telnet-In activa (Block)' },
      { id: 'gpupdate-ok', label: 'gpupdate.txt y gpos.txt confirman actualización de directivas' },
    ],
    hints: [
      'Crea y vincula con `New-GPO -Name Politica-Hardening-Servidores` y `New-GPLink -Name Politica-Hardening-Servidores -Target "OU=Servidores,DC=corp,DC=local"`.',
      'Ajusta firewall con `Disable-NetFirewallRule -DisplayName Permitir-SMBv1` y `New-NetFirewallRule -DisplayName Bloquear-Telnet-In -Direction Inbound -Protocol TCP -LocalPort 23 -Action Block`.',
      'Refresca y documenta con `gpupdate /force > C:\\Logs\\gpupdate.txt` y `Get-GPO > C:\\Logs\\gpos.txt`.',
    ],
    setupWindows: (sim) => {
      sim.adOUs.push({ Name: 'Servidores', DistinguishedName: 'OU=Servidores,DC=corp,DC=local' });
      sim.firewallRules.push({
        DisplayName: 'Permitir-SMBv1',
        Enabled: 'True',
        Direction: 'Inbound',
        Protocol: 'TCP',
        LocalPort: '445',
        Action: 'Allow',
      });
    },
    windowsChecks: [
      {
        id: 'gpo-linked',
        label: 'GPO Politica-Hardening-Servidores vinculada a OU=Servidores',
        check: (sim) => {
          const g = sim.gpos.find((x) => x.DisplayName === 'Politica-Hardening-Servidores');
          return ok('gpo-linked', 'GPO Politica-Hardening-Servidores vinculada a OU=Servidores', Boolean(g && g.LinkedTo.includes('OU=Servidores,DC=corp,DC=local')));
        },
      },
      {
        id: 'fw-hardened',
        label: 'Permitir-SMBv1 deshabilitada y Bloquear-Telnet-In activa (Block)',
        check: (sim) => {
          const smb = sim.firewallRules.find((r) => r.DisplayName === 'Permitir-SMBv1');
          const tel = sim.firewallRules.find((r) => r.DisplayName === 'Bloquear-Telnet-In');
          return ok(
            'fw-hardened',
            'Permitir-SMBv1 deshabilitada y Bloquear-Telnet-In activa (Block)',
            Boolean(smb && smb.Enabled === 'False' && tel && tel.Enabled === 'True' && tel.LocalPort === '23' && tel.Action === 'Block')
          );
        },
      },
      {
        id: 'gpupdate-ok',
        label: 'gpupdate.txt y gpos.txt confirman actualización de directivas',
        check: (sim) => {
          const gp = sim.getFileContent('C:\\Logs\\gpupdate.txt') ?? '';
          const gpos = sim.getFileContent('C:\\Logs\\gpos.txt') ?? '';
          return ok(
            'gpupdate-ok',
            'gpupdate.txt y gpos.txt confirman actualización de directivas',
            sim.gpupdateCount >= 1 && gp.includes('completed successfully') && gpos.includes('Politica-Hardening-Servidores')
          );
        },
      },
    ],
  },
  {
    id: 'win-avanzado-ps-compliance-report',
    title: 'PowerShell Avanzado: Script de cumplimiento MD-102 y reporte JSON',
    track: 'programming',
    environment: 'winps',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    programmingLanguage: 'powershell',
    defaultScriptPath: 'C:\\Empresa\\Scripts\\Invoke-WinCompliance.ps1',
    windowsScenario: 'default',
    starterScript: `# Remedia el cumplimiento MD-102 del endpoint:
# 1) Activa Defender en tiempo real (Set-MpPreference -DisableRealtimeMonitoring $false)
# 2) Activa BitLocker en C: (Enable-BitLocker -MountPoint C:)
# 3) Habilita WinRM (Enable-PSRemoting -Force)
# 4) Deshabilita regla Permitir-Telnet (Disable-NetFirewallRule -DisplayName Permitir-Telnet)

[PSCustomObject]@{ Defender = $true; BitLocker = $true; WinRM = $true; Compliant = $true } | ConvertTo-Json | Set-Content -Path C:\\Empresa\\Scripts\\compliance_md102.json
`,
    theory: {
      summary:
        'En entornos Microsoft Intune / MD-102 es habitual desplegar scripts de remediación proactiva en PowerShell que corrijan el estado de Defender, BitLocker, WinRM y Firewall antes de generar un reporte JSON auditable.',
      keyCommands: [
        { cmd: 'Set-MpPreference -DisableRealtimeMonitoring $false', desc: 'Habilita protección Defender' },
        { cmd: 'Enable-BitLocker -MountPoint C:', desc: 'Activa cifrado en C:' },
        { cmd: 'Enable-PSRemoting -Force && Disable-NetFirewallRule -DisplayName Permitir-Telnet', desc: 'Habilita WinRM y cierra Telnet' },
      ],
    },
    mission:
      'Completa y ejecuta `Invoke-WinCompliance.ps1` en el Editor para dejar el equipo en cumplimiento (Defender activo, BitLocker `On` en `C:`, `WinRM` `Running`, `Permitir-Telnet` deshabilitada) y generar `C:\\Empresa\\Scripts\\compliance_md102.json` con `Compliant = true`.',
    objectives: [
      { id: 'comp-sec', label: 'Defender y BitLocker (C:) activos' },
      { id: 'comp-net', label: 'WinRM Running y Permitir-Telnet deshabilitada' },
      { id: 'comp-json', label: 'compliance_md102.json válido con Compliant = true' },
    ],
    hints: [
      'Añade antes del objeto JSON: `Set-MpPreference -DisableRealtimeMonitoring $false`, `Enable-BitLocker -MountPoint C:`, `Enable-PSRemoting -Force` y `Disable-NetFirewallRule -DisplayName Permitir-Telnet`.',
    ],
    setupWindows: (sim) => {
      sim.defender.RealTimeProtectionEnabled = false;
      sim.bitlocker[0] = { MountPoint: 'C:', ProtectionStatus: 'Off', EncryptionPercentage: 0 };
      const winrm = sim.services.find((s) => s.Name === 'WinRM');
      if (winrm) winrm.Status = 'Stopped';
      const tel = sim.firewallRules.find((r) => r.DisplayName === 'Permitir-Telnet');
      if (tel) tel.Enabled = 'True';
    },
    windowsChecks: [
      {
        id: 'comp-sec',
        label: 'Defender y BitLocker (C:) activos',
        check: (sim) => {
          const cVol = sim.bitlocker.find((b) => b.MountPoint === 'C:');
          return ok('comp-sec', 'Defender y BitLocker (C:) activos', sim.defender.RealTimeProtectionEnabled && cVol?.ProtectionStatus === 'On');
        },
      },
      {
        id: 'comp-net',
        label: 'WinRM Running y Permitir-Telnet deshabilitada',
        check: (sim) => {
          const winrm = sim.services.find((s) => s.Name === 'WinRM');
          const tel = sim.firewallRules.find((r) => r.DisplayName === 'Permitir-Telnet');
          return ok('comp-net', 'WinRM Running y Permitir-Telnet deshabilitada', winrm?.Status === 'Running' && tel?.Enabled === 'False');
        },
      },
      {
        id: 'comp-json',
        label: 'compliance_md102.json válido con Compliant = true',
        check: (sim) => {
          try {
            const parsed = JSON.parse(sim.getFileContent('C:\\Empresa\\Scripts\\compliance_md102.json') ?? '{}') as {
              Compliant?: boolean;
              Defender?: boolean;
              BitLocker?: boolean;
              WinRM?: boolean;
            };
            return ok(
              'comp-json',
              'compliance_md102.json válido con Compliant = true',
              parsed.Compliant === true && parsed.Defender === true && parsed.BitLocker === true && parsed.WinRM === true
            );
          } catch {
            return ok('comp-json', 'compliance_md102.json válido con Compliant = true', false, 'JSON inválido');
          }
        },
      },
    ],
  },
  {
    id: 'md102-medio-autopilot-intune-compliance',
    title: 'MD-102 Intermedio: Registro Windows Autopilot y Directivas Intune',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    lpicObjective: 'MD-102',
    windowsScenario: 'default',
    theory: {
      summary:
        'En Microsoft Endpoint Administrator (MD-102) el alta masiva en Windows Autopilot requiere extraer el Hardware Hash CSV (`Get-WindowsAutopilotInfo`) y validar mediante `Test-DeviceCompliance` que Defender RTP, BitLocker en C: y el Firewall cumplen la línea base Intune.',
      keyCommands: [
        { cmd: 'Get-WindowsAutopilotInfo -OutputFile C:\\Logs\\autopilot_hash.csv', desc: 'Extrae el Hardware Hash Autopilot en CSV' },
        { cmd: 'Set-MpPreference -DisableRealtimeMonitoring $false / Enable-BitLocker -MountPoint C:', desc: 'Activa seguridad y cifrado endpoint' },
        { cmd: 'Test-DeviceCompliance > C:\\Logs\\md102_compliance.txt', desc: 'Genera informe de cumplimiento Intune' },
      ],
    },
    mission:
      'Prepara el portátil corporativo para su entrega con Intune/Autopilot: (1) extrae su Hardware Hash con `Get-WindowsAutopilotInfo -OutputFile C:\\Logs\\autopilot_hash.csv`; (2) corrige las desviaciones activando Defender RTP (`Set-MpPreference -DisableRealtimeMonitoring $false`), cifrando `C:` (`Enable-BitLocker -MountPoint C:`) y deshabilitando la regla insegura `Permitir-Telnet`; (3) guarda el resultado conforme con `Test-DeviceCompliance > C:\\Logs\\md102_compliance.txt`.',
    objectives: [
      { id: 'md102-hash', label: 'Hardware Hash Autopilot exportado a C:\\Logs\\autopilot_hash.csv' },
      { id: 'md102-remed', label: 'Defender RTP activo, BitLocker C: al 100% y Permitir-Telnet deshabilitada' },
      { id: 'md102-comp', label: 'C:\\Logs\\md102_compliance.txt reporta DeviceComplianceStatus : Compliant' },
    ],
    hints: [
      'Ejecuta `Get-WindowsAutopilotInfo -OutputFile C:\\Logs\\autopilot_hash.csv`.',
      'Ejecuta `Set-MpPreference -DisableRealtimeMonitoring $false`, `Enable-BitLocker -MountPoint C:` y `Disable-NetFirewallRule -DisplayName Permitir-Telnet`.',
      'Finaliza con `Test-DeviceCompliance > C:\\Logs\\md102_compliance.txt`.',
    ],
    setupWindows: (sim) => {
      sim.defender.RealTimeProtectionEnabled = false;
      sim.bitlocker[0] = { MountPoint: 'C:', ProtectionStatus: 'Off', EncryptionPercentage: 0 };
      const tel = sim.firewallRules.find((r) => r.DisplayName === 'Permitir-Telnet');
      if (tel) tel.Enabled = 'True';
    },
    windowsChecks: [
      {
        id: 'md102-hash',
        label: 'Hardware Hash Autopilot exportado a C:\\Logs\\autopilot_hash.csv',
        check: (sim) => {
          const csv = sim.getFileContent('C:\\Logs\\autopilot_hash.csv') ?? '';
          return ok(
            'md102-hash',
            'Hardware Hash Autopilot exportado a C:\\Logs\\autopilot_hash.csv',
            csv.includes('Hardware Hash') && csv.includes('PF3K9M12-SIM')
          );
        },
      },
      {
        id: 'md102-remed',
        label: 'Defender RTP activo, BitLocker C: al 100% y Permitir-Telnet deshabilitada',
        check: (sim) => {
          const cVol = sim.bitlocker.find((b) => b.MountPoint === 'C:');
          const tel = sim.firewallRules.find((r) => r.DisplayName === 'Permitir-Telnet');
          return ok(
            'md102-remed',
            'Defender RTP activo, BitLocker C: al 100% y Permitir-Telnet deshabilitada',
            sim.defender.RealTimeProtectionEnabled &&
              cVol?.ProtectionStatus === 'On' &&
              cVol?.EncryptionPercentage === 100 &&
              tel?.Enabled === 'False'
          );
        },
      },
      {
        id: 'md102-comp',
        label: 'C:\\Logs\\md102_compliance.txt reporta DeviceComplianceStatus : Compliant',
        check: (sim) => {
          const rep = sim.getFileContent('C:\\Logs\\md102_compliance.txt') ?? '';
          return ok(
            'md102-comp',
            'C:\\Logs\\md102_compliance.txt reporta DeviceComplianceStatus : Compliant',
            rep.includes('DeviceComplianceStatus : Compliant')
          );
        },
      },
    ],
  },
  {
    id: 'win-srv-impl-iis-web-pool',
    title: 'Windows Server Implementación: IIS Web Site, AppPool y Firewall HTTP',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    lpicObjective: 'Windows Server',
    windowsScenario: 'default',
    theory: {
      summary:
        'Para publicar una aplicación web en Internet Information Services (IIS) de Windows Server es necesario crear el sitio (`New-Website`), verificar que su `Application Pool` está en estado `Started` (`Restart-WebAppPool`) y abrir el puerto en el Firewall.',
      keyCommands: [
        { cmd: 'New-Website -Name PortalCorp -Port 80 -PhysicalPath C:\\inetpub\\portal -ApplicationPool PortalPool', desc: 'Crea sitio web en IIS' },
        { cmd: 'Restart-WebAppPool -Name PortalPool', desc: 'Inicia/reinicia el grupo de aplicaciones' },
        { cmd: 'New-NetFirewallRule -DisplayName Permitir-HTTP -Direction Inbound -Protocol TCP -LocalPort 80 -Action Allow', desc: 'Abre puerto HTTP 80' },
      ],
    },
    mission:
      'Despliega el portal corporativo IIS: (1) publica el sitio `PortalCorp` en puerto `80` apuntando a `C:\\inetpub\\portal` sobre el Application Pool `PortalPool`; (2) arranca `PortalPool` (`Restart-WebAppPool -Name PortalPool`); (3) crea la regla de firewall `Permitir-HTTP` para `TCP` puerto `80` (`Allow`).',
    objectives: [
      { id: 'iis-site', label: 'Sitio IIS PortalCorp creado (Started, puerto 80, C:\\inetpub\\portal)' },
      { id: 'iis-pool', label: 'Application Pool PortalPool en estado Started' },
      { id: 'iis-fw', label: 'Regla de firewall Permitir-HTTP habilitada en TCP 80' },
    ],
    hints: [
      'Ejecuta `New-Website -Name PortalCorp -Port 80 -PhysicalPath C:\\inetpub\\portal -ApplicationPool PortalPool`.',
      'Ejecuta `Restart-WebAppPool -Name PortalPool`.',
      'Ejecuta `New-NetFirewallRule -DisplayName Permitir-HTTP -Direction Inbound -Protocol TCP -LocalPort 80 -Action Allow`.',
    ],
    setupWindows: (sim) => {
      sim.setFile('C:\\inetpub\\portal\\index.html', '<h1>Portal Corporativo</h1>\n');
      sim.iisAppPools.push({ Name: 'PortalPool', State: 'Stopped' });
    },
    windowsChecks: [
      {
        id: 'iis-site',
        label: 'Sitio IIS PortalCorp creado (Started, puerto 80, C:\\inetpub\\portal)',
        check: (sim) =>
          ok(
            'iis-site',
            'Sitio IIS PortalCorp creado (Started, puerto 80, C:\\inetpub\\portal)',
            sim.iisSites.some(
              (s) =>
                s.Name === 'PortalCorp' &&
                s.State === 'Started' &&
                s.Port === 80 &&
                s.PhysicalPath.toLowerCase().includes('c:\\inetpub\\portal')
            )
          ),
      },
      {
        id: 'iis-pool',
        label: 'Application Pool PortalPool en estado Started',
        check: (sim) =>
          ok(
            'iis-pool',
            'Application Pool PortalPool en estado Started',
            sim.iisAppPools.some((p) => p.Name === 'PortalPool' && p.State === 'Started')
          ),
      },
      {
        id: 'iis-fw',
        label: 'Regla de firewall Permitir-HTTP habilitada en TCP 80',
        check: (sim) =>
          ok(
            'iis-fw',
            'Regla de firewall Permitir-HTTP habilitada en TCP 80',
            sim.firewallRules.some(
              (r) => r.DisplayName === 'Permitir-HTTP' && r.LocalPort === '80' && r.Action === 'Allow' && r.Enabled === 'True'
            )
          ),
      },
    ],
  },
  {
    id: 'win-srv-impl-dns-dhcp',
    title: 'Windows Server Implementación: Registros DNS y Ámbito DHCP IPv4',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    lpicObjective: 'Windows Server',
    windowsScenario: 'default',
    theory: {
      summary:
        'En infraestructura Windows Server, PowerShell permite automatizar registros en zonas internas (`Add-DnsServerResourceRecordA`) y ampliar o activar ámbitos de concesión IPv4 (`Set-DhcpServerv4Scope`) sin necesidad de consola gráfica.',
      keyCommands: [
        { cmd: 'Add-DnsServerResourceRecordA -Name app01 -ZoneName corp.local -IPv4Address 10.20.0.50', desc: 'Crea registro DNS A' },
        { cmd: 'Set-DhcpServerv4Scope -ScopeId 10.20.0.0 -EndRange 10.20.0.220 -State Active', desc: 'Amplía rango y activa ámbito DHCP' },
      ],
    },
    mission:
      'Habilita los servicios de red de la nueva planta: (1) añade el registro DNS tipo A `app01` -> `10.20.0.50` en la zona `corp.local`; (2) amplía el ámbito DHCP `10.20.0.0` hasta `EndRange` `10.20.0.220` y déjalo en estado `Active`.',
    objectives: [
      { id: 'win-dns-a', label: 'Registro DNS app01 -> 10.20.0.50 creado en corp.local' },
      { id: 'win-dhcp-up', label: 'Ámbito DHCP 10.20.0.0 Active con EndRange 10.20.0.220' },
    ],
    hints: [
      'Ejecuta `Add-DnsServerResourceRecordA -Name app01 -ZoneName corp.local -IPv4Address 10.20.0.50`.',
      'Ejecuta `Set-DhcpServerv4Scope -ScopeId 10.20.0.0 -EndRange 10.20.0.220 -State Active`.',
    ],
    setupWindows: (sim) => {
      sim.dhcpScopes = [
        {
          ScopeId: '10.20.0.0',
          Name: 'LAN-Corp',
          StartRange: '10.20.0.100',
          EndRange: '10.20.0.150',
          SubnetMask: '255.255.255.0',
          State: 'Inactive',
        },
      ];
    },
    windowsChecks: [
      {
        id: 'win-dns-a',
        label: 'Registro DNS app01 -> 10.20.0.50 creado en corp.local',
        check: (sim) => {
          const z = sim.dnsZones.find((x) => x.ZoneName === 'corp.local');
          return ok(
            'win-dns-a',
            'Registro DNS app01 -> 10.20.0.50 creado en corp.local',
            Boolean(z?.Records.some((r) => r.HostName === 'app01' && r.RecordData === '10.20.0.50'))
          );
        },
      },
      {
        id: 'win-dhcp-up',
        label: 'Ámbito DHCP 10.20.0.0 Active con EndRange 10.20.0.220',
        check: (sim) =>
          ok(
            'win-dhcp-up',
            'Ámbito DHCP 10.20.0.0 Active con EndRange 10.20.0.220',
            sim.dhcpScopes.some((s) => s.ScopeId === '10.20.0.0' && s.EndRange === '10.20.0.220' && s.State === 'Active')
          ),
      },
    ],
  },
  {
    id: 'win-srv-mant-discos-eventos-backup',
    title: 'Windows Server Mantenimiento: Discos Online, Limpieza, Eventos y Backup',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    lpicObjective: 'Windows Server',
    windowsScenario: 'default',
    theory: {
      summary:
        'Las tareas periódicas de mantenimiento en Windows Server abarcan reconectar discos SAN (`Set-Disk -IsOffline $false`), depurar volcados pesados (`Remove-Item`), programar copias (`Register-ScheduledTask`) y exportar errores de `Get-EventLog`.',
      keyCommands: [
        { cmd: 'Set-Disk -Number 1 -IsOffline $false', desc: 'Pone en línea un disco sin conexión' },
        { cmd: 'Register-ScheduledTask -TaskName BackupDiario -Execute "C:\\Scripts\\backup.ps1" -Schedule Daily', desc: 'Programa tarea de respaldo' },
        { cmd: 'Get-EventLog -LogName System > C:\\Logs\\sys_errors.txt', desc: 'Archiva eventos del registro System' },
      ],
    },
    mission:
      'Completa el mantenimiento del servidor de ficheros: (1) pon en línea el Disco `1` (`Set-Disk -Number 1 -IsOffline $false`); (2) borra el volcado `C:\\Temp\\dumps\\crash_01.dmp`; (3) crea la tarea programada `BackupDiario` (`-Execute "C:\\Scripts\\backup.ps1" -Schedule Daily`); (4) exporta `Get-EventLog -LogName System > C:\\Logs\\sys_errors.txt`.',
    objectives: [
      { id: 'win-disk1', label: 'Disco 1 en estado Online y crash_01.dmp eliminado' },
      { id: 'win-task-ev', label: 'Tarea BackupDiario programada y eventos System exportados' },
    ],
    hints: [
      'Ejecuta `Set-Disk -Number 1 -IsOffline $false` y `Remove-Item C:\\Temp\\dumps\\crash_01.dmp`.',
      'Ejecuta `Register-ScheduledTask -TaskName BackupDiario -Execute "C:\\Scripts\\backup.ps1" -Schedule Daily`.',
      'Finaliza con `Get-EventLog -LogName System > C:\\Logs\\sys_errors.txt`.',
    ],
    setupWindows: (sim) => {
      sim.disks[1] = { Number: 1, FriendlyName: 'Data SAN Disk', OperationalStatus: 'Offline', SizeGB: 500 };
      sim.setFile('C:\\Temp\\dumps\\crash_01.dmp', 'MEMORY_DUMP_BIG');
    },
    windowsChecks: [
      {
        id: 'win-disk1',
        label: 'Disco 1 en estado Online y crash_01.dmp eliminado',
        check: (sim) =>
          ok(
            'win-disk1',
            'Disco 1 en estado Online y crash_01.dmp eliminado',
            sim.disks.some((d) => d.Number === 1 && d.OperationalStatus === 'Online') &&
              sim.getFileContent('C:\\Temp\\dumps\\crash_01.dmp') === undefined
          ),
      },
      {
        id: 'win-task-ev',
        label: 'Tarea BackupDiario programada y eventos System exportados',
        check: (sim) => {
          const ev = sim.getFileContent('C:\\Logs\\sys_errors.txt') ?? '';
          return ok(
            'win-task-ev',
            'Tarea BackupDiario programada y eventos System exportados',
            sim.scheduledTasks.some((t) => t.TaskName === 'BackupDiario') && ev.includes('Spooler')
          );
        },
      },
    ],
  },
  {
    id: 'win-srv-averia-iis-puerto-spooler',
    title: 'Windows Server Avería: IIS Caído, Proceso Conflictivo y Cola de Impresión',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    lpicObjective: 'Windows Server',
    windowsScenario: 'default',
    theory: {
      summary:
        'Ante una caída simultánea de servicios Windows Server hay que aislar el proceso intruso (`Stop-Process`), levantar los servicios del sistema (`W3SVC`, `Spooler`) y reiniciar el Application Pool y el sitio IIS afectado.',
      keyCommands: [
        { cmd: 'Get-Process / Stop-Process -Name rogue_listener', desc: 'Identifica y finaliza proceso conflictivo' },
        { cmd: 'Start-Service W3SVC / Start-Service Spooler', desc: 'Arranca los servicios críticos caídos' },
        { cmd: 'Restart-WebAppPool -Name DefaultAppPool && Start-Website -Name "Default Web Site"', desc: 'Restablece AppPool y Sitio IIS' },
      ],
    },
    mission:
      'El servidor corporativo ha dejado de servir IIS e impresión: (1) termina el proceso `rogue_listener` (`Stop-Process -Name rogue_listener`); (2) inicia los servicios `W3SVC` y `Spooler`; (3) reinicia `DefaultAppPool` e inicia el sitio `"Default Web Site"`.',
    objectives: [
      { id: 'win-proc-svcs', label: 'rogue_listener detenido y servicios W3SVC + Spooler Running' },
      { id: 'win-iis-up', label: 'DefaultAppPool y Default Web Site en estado Started' },
    ],
    hints: [
      'Ejecuta `Stop-Process -Name rogue_listener`, `Start-Service W3SVC` y `Start-Service Spooler`.',
      'Ejecuta `Restart-WebAppPool -Name DefaultAppPool` y `Start-Website -Name "Default Web Site"`.',
    ],
    setupWindows: (sim) => {
      sim.processes.push({ Id: 4444, ProcessName: 'rogue_listener', CPU: 15, WorkingSetMB: 180 });
      const w3 = sim.services.find((s) => s.Name === 'W3SVC');
      if (w3) w3.Status = 'Stopped';
      const sp = sim.services.find((s) => s.Name === 'Spooler');
      if (sp) sp.Status = 'Stopped';
      sim.iisAppPools[0].State = 'Stopped';
      sim.iisSites[0].State = 'Stopped';
    },
    windowsChecks: [
      {
        id: 'win-proc-svcs',
        label: 'rogue_listener detenido y servicios W3SVC + Spooler Running',
        check: (sim) => {
          const w3 = sim.services.find((s) => s.Name === 'W3SVC');
          const sp = sim.services.find((s) => s.Name === 'Spooler');
          return ok(
            'win-proc-svcs',
            'rogue_listener detenido y servicios W3SVC + Spooler Running',
            !sim.processes.some((p) => p.ProcessName === 'rogue_listener') &&
              w3?.Status === 'Running' &&
              sp?.Status === 'Running'
          );
        },
      },
      {
        id: 'win-iis-up',
        label: 'DefaultAppPool y Default Web Site en estado Started',
        check: (sim) =>
          ok(
            'win-iis-up',
            'DefaultAppPool y Default Web Site en estado Started',
            sim.iisAppPools.some((p) => p.Name === 'DefaultAppPool' && p.State === 'Started') &&
              sim.iisSites.some((s) => s.Name === 'Default Web Site' && s.State === 'Started')
          ),
      },
    ],
  },
  {
    id: 'm365-medio-exchange-mailboxes-antiphish',
    title: 'Microsoft 365 / Exchange: Buzones Compartidos, Delegación y Anti-Exfiltración',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    lpicObjective: 'Microsoft 365 / Exchange',
    windowsScenario: 'default',
    theory: {
      summary:
        'En Exchange Online (PowerShell), los buzones compartidos (`New-Mailbox -Shared`) centralizan colas de soporte delegando permisos granulares (`Add-MailboxPermission`), mientras las reglas de transporte (`New-TransportRule`) impiden la fuga de datos mediante reenvío automático externo.',
      keyCommands: [
        { cmd: 'New-Mailbox -Name Soporte -PrimarySmtpAddress soporte@corp.local -Shared', desc: 'Crea buzón compartido M365' },
        { cmd: 'Add-MailboxPermission -Identity soporte@corp.local -User ana.lopez -AccessRights FullAccess', desc: 'Delega acceso al buzón' },
        { cmd: 'New-TransportRule -Name Bloquear-Reenvio-Externo -AutoForwardBlocked $true', desc: 'Bloquea reenvío automático saliente' },
      ],
    },
    mission:
      'Configura el correo departamental seguro en Exchange: (1) crea el buzón compartido `Soporte` (`soporte@corp.local`) con `-Shared`; (2) delega permiso `FullAccess` sobre `soporte@corp.local` a `ana.lopez`; (3) crea la regla de transporte `Bloquear-Reenvio-Externo` con `-AutoForwardBlocked $true`.',
    objectives: [
      { id: 'm365-mb', label: 'Buzón compartido soporte@corp.local creado' },
      { id: 'm365-perm', label: 'Permiso FullAccess asignado a ana.lopez' },
      { id: 'm365-rule', label: 'Regla Bloquear-Reenvio-Externo activa' },
    ],
    hints: [
      'Ejecuta `New-Mailbox -Name Soporte -PrimarySmtpAddress soporte@corp.local -Shared`.',
      'Ejecuta `Add-MailboxPermission -Identity soporte@corp.local -User ana.lopez -AccessRights FullAccess` y `New-TransportRule -Name Bloquear-Reenvio-Externo -AutoForwardBlocked $true`.',
    ],
    windowsChecks: [
      {
        id: 'm365-mb',
        label: 'Buzón compartido soporte@corp.local creado',
        check: (sim) =>
          ok(
            'm365-mb',
            'Buzón compartido soporte@corp.local creado',
            sim.mailboxes.some((m) => m.PrimarySmtpAddress === 'soporte@corp.local' && m.Type === 'Shared')
          ),
      },
      {
        id: 'm365-perm',
        label: 'Permiso FullAccess asignado a ana.lopez',
        check: (sim) => {
          const mb = sim.mailboxes.find((m) => m.PrimarySmtpAddress === 'soporte@corp.local');
          return ok(
            'm365-perm',
            'Permiso FullAccess asignado a ana.lopez',
            Boolean(mb?.Permissions.some((p) => p.User === 'ana.lopez' && p.AccessRights === 'FullAccess'))
          );
        },
      },
      {
        id: 'm365-rule',
        label: 'Regla Bloquear-Reenvio-Externo activa',
        check: (sim) =>
          ok(
            'm365-rule',
            'Regla Bloquear-Reenvio-Externo activa',
            sim.transportRules.some((r) => r.Name === 'Bloquear-Reenvio-Externo' && r.AutoForwardBlocked && r.State === 'Enabled')
          ),
      },
    ],
  },
  {
    id: 'soc-avanzado-ad-blueteam-defense',
    title: 'Active Directory Blue Team: Defensa Anti-Fuerza Bruta y Endurecimiento AD',
    track: 'windows',
    environment: 'winps',
    difficulty: 'Avanzado',
    estimatedMinutes: 14,
    lpicObjective: 'AD Blue Team',
    windowsScenario: 'default',
    theory: {
      summary:
        'Para contener ataques de Password Spraying / fuerza bruta sobre Active Directory, el equipo Blue Team revisa eventos de fallo de inicio de sesión (`Get-EventLog`), deshabilita cuentas de servicio/externas comprometidas (`Disable-ADAccount`) y endurece la política de dominio (`Set-ADDefaultDomainPasswordPolicy`).',
      keyCommands: [
        { cmd: 'Set-ADDefaultDomainPasswordPolicy -MinPasswordLength 12 -LockoutThreshold 5', desc: 'Endurece longitud mínima y bloqueo de cuenta' },
        { cmd: 'Disable-ADAccount -Identity svc_legacy', desc: 'Deshabilita cuenta expuesta en Active Directory' },
        { cmd: 'Get-EventLog -LogName Security > C:\\Logs\\ad_audit.txt', desc: 'Exporta trazas de seguridad AD' },
      ],
    },
    mission:
      'Responde a un ataque de diccionario en el Controlador de Dominio: (1) configura la política de dominio AD con longitud mínima `12` y umbral de bloqueo `5` (`Set-ADDefaultDomainPasswordPolicy -MinPasswordLength 12 -LockoutThreshold 5`); (2) deshabilita la cuenta `svc_legacy` en Active Directory; (3) exporta `Get-EventLog -LogName System > C:\\Logs\\ad_audit.txt`.',
    objectives: [
      { id: 'ad-pol', label: 'Política AD endurecida (MinPasswordLength >= 12 y LockoutThreshold = 5)' },
      { id: 'ad-dis', label: 'Cuenta svc_legacy deshabilitada y log ad_audit.txt exportado' },
    ],
    hints: [
      'Ejecuta `Set-ADDefaultDomainPasswordPolicy -MinPasswordLength 12 -LockoutThreshold 5`.',
      'Ejecuta `Disable-ADAccount -Identity svc_legacy` y `Get-EventLog -LogName System > C:\\Logs\\ad_audit.txt`.',
    ],
    setupWindows: (sim) => {
      sim.adUsers.push({
        SamAccountName: 'svc_legacy',
        Name: 'Legacy Service Account',
        Enabled: true,
        Path: 'OU=Servers,DC=corp,DC=local',
        Department: 'IT',
      });
      sim.adPasswordPolicy = { MinPasswordLength: 8, LockoutThreshold: 0, ComplexityEnabled: true };
    },
    windowsChecks: [
      {
        id: 'ad-pol',
        label: 'Política AD endurecida (MinPasswordLength >= 12 y LockoutThreshold = 5)',
        check: (sim) =>
          ok(
            'ad-pol',
            'Política AD endurecida (MinPasswordLength >= 12 y LockoutThreshold = 5)',
            sim.adPasswordPolicy.MinPasswordLength >= 12 && sim.adPasswordPolicy.LockoutThreshold === 5
          ),
      },
      {
        id: 'ad-dis',
        label: 'Cuenta svc_legacy deshabilitada y log ad_audit.txt exportado',
        check: (sim) => {
          const u = sim.adUsers.find((x) => x.SamAccountName === 'svc_legacy');
          const txt = sim.getFileContent('C:\\Logs\\ad_audit.txt') ?? '';
          return ok(
            'ad-dis',
            'Cuenta svc_legacy deshabilitada y log ad_audit.txt exportado',
            Boolean(u && !u.Enabled) && txt.length > 0
          );
        },
      },
    ],
  },
  {
    id: 'prog-debug-ps-trycatch-pipeline',
    title: 'Kata Debugging PowerShell: Reparar Where-Object y try/catch',
    track: 'programming',
    environment: 'winps',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    lpicObjective: 'Debugging PowerShell',
    programmingLanguage: 'powershell',
    defaultScriptPath: 'C:\\Empresa\\Scripts\\Debug-Services.ps1',
    windowsScenario: 'default',
    starterScript: `# BUG 1: El filtro busca $_.Status -eq "Stoppedd" (errata) en lugar de "Running"
# BUG 2: La ruta de salida apunta a C:\\Empresa\\Scripts\\servicios_mal.json
$activos = Get-Service | Where-Object { $_.Status -eq "Stoppedd" }
$activos | ConvertTo-Json | Set-Content -Path C:\\Empresa\\Scripts\\servicios_mal.json
`,
    theory: {
      summary:
        'Un error ortográfico en el bloque `Where-Object` (`"Stoppedd"`) o en la ruta de destino devuelve arrays vacíos silenciosamente en PowerShell.',
      keyCommands: [
        { cmd: 'Get-Service | Where-Object { $_.Status -eq "Running" }', desc: 'Filtra servicios realmente activos' },
      ],
    },
    mission:
      'Corrige `Debug-Services.ps1`: cambia `"Stoppedd"` a `"Running"` y la ruta de salida a `C:\\Empresa\\Scripts\\servicios_activos.json`, y ejecuta el script.',
    objectives: [
      { id: 'dbg-ps-json', label: 'servicios_activos.json generado con servicios Running (ej. Spooler)' },
    ],
    hints: [
      'Sustituye `"Stoppedd"` por `"Running"` y `servicios_mal.json` por `servicios_activos.json`.',
    ],
    windowsChecks: [
      {
        id: 'dbg-ps-json',
        label: 'servicios_activos.json generado con servicios Running (ej. Spooler)',
        check: (sim) => {
          const txt = sim.getFileContent('C:\\Empresa\\Scripts\\servicios_activos.json') ?? '';
          return ok(
            'dbg-ps-json',
            'servicios_activos.json generado con servicios Running (ej. Spooler)',
            txt.includes('Spooler') && txt.includes('Running')
          );
        },
      },
    ],
  },
  {
    id: 'prog-avanzado-ps-cmdlet-binding',
    title: 'PowerShell Avanzado: CmdletBinding, Param y Reporte PSCustomObject',
    track: 'programming',
    environment: 'winps',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    lpicObjective: 'PowerShell Avanzado',
    programmingLanguage: 'powershell',
    defaultScriptPath: 'C:\\Empresa\\Scripts\\Get-ServerAudit.ps1',
    windowsScenario: 'default',
    starterScript: `[CmdletBinding()]
param(
  [string]$Entorno = "Produccion"
)

# Completa el objeto [PSCustomObject] incluyendo Defender=$true y BitLocker=$true
[PSCustomObject]@{ Entorno = $Entorno; Defender = $false; BitLocker = $false } | ConvertTo-Json | Set-Content -Path C:\\Empresa\\Scripts\\server_audit.json
`,
    theory: {
      summary:
        'Las herramientas profesionales de administración en PowerShell declaran `[CmdletBinding()]`, parámetros tipados `param(...)` y devuelven `[PSCustomObject]` estructurados serializables a JSON.',
      keyCommands: [
        { cmd: '[CmdletBinding()] param([string]$Entorno = "Produccion")', desc: 'Define función o script parametrizado' },
        { cmd: '[PSCustomObject]@{ ... } | ConvertTo-Json', desc: 'Emite objeto JSON estructurado' },
      ],
    },
    mission:
      'Completa `Get-ServerAudit.ps1`: activa Defender (`Set-MpPreference -DisableRealtimeMonitoring $false`), cifra `C:` (`Enable-BitLocker -MountPoint C:`) y actualiza el `[PSCustomObject]` con `Defender = $true` y `BitLocker = $true` exportándolo a `C:\\Empresa\\Scripts\\server_audit.json`.',
    objectives: [
      { id: 'ps-cb-sec', label: 'Defender y BitLocker C: activos en el sistema' },
      { id: 'ps-cb-json', label: 'server_audit.json válido con Defender=true y BitLocker=true' },
    ],
    hints: [
      'Añade `Set-MpPreference -DisableRealtimeMonitoring $false` y `Enable-BitLocker -MountPoint C:` antes del `[PSCustomObject]` y pon `$true` en ambos campos.',
    ],
    setupWindows: (sim) => {
      sim.defender.RealTimeProtectionEnabled = false;
      sim.bitlocker[0] = { MountPoint: 'C:', ProtectionStatus: 'Off', EncryptionPercentage: 0 };
    },
    windowsChecks: [
      {
        id: 'ps-cb-sec',
        label: 'Defender y BitLocker C: activos en el sistema',
        check: (sim) => {
          const cVol = sim.bitlocker.find((b) => b.MountPoint === 'C:');
          return ok(
            'ps-cb-sec',
            'Defender y BitLocker C: activos en el sistema',
            sim.defender.RealTimeProtectionEnabled && cVol?.ProtectionStatus === 'On'
          );
        },
      },
      {
        id: 'ps-cb-json',
        label: 'server_audit.json válido con Defender=true y BitLocker=true',
        check: (sim) => {
          try {
            const p = JSON.parse(sim.getFileContent('C:\\Empresa\\Scripts\\server_audit.json') ?? '{}') as {
              Defender?: boolean;
              BitLocker?: boolean;
            };
            return ok(
              'ps-cb-json',
              'server_audit.json válido con Defender=true y BitLocker=true',
              p.Defender === true && p.BitLocker === true
            );
          } catch {
            return ok('ps-cb-json', 'server_audit.json válido con Defender=true y BitLocker=true', false);
          }
        },
      },
    ],
  },
];
