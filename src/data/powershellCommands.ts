export type PowerShellCommandCategory =
  | 'Archivos'
  | 'Sistema'
  | 'Servicios'
  | 'Red'
  | 'Usuarios'
  | 'Seguridad'
  | 'Active Directory'
  | 'Scripting';

export const POWERSHELL_COMMAND_CATEGORIES: PowerShellCommandCategory[] = [
  'Archivos',
  'Sistema',
  'Servicios',
  'Red',
  'Usuarios',
  'Seguridad',
  'Active Directory',
  'Scripting',
];

export interface PowerShellCommandEntry {
  cmd: string;
  category: PowerShellCommandCategory;
  syntax: string;
  desc: string;
  example: string;
}

export const POWERSHELL_COMMANDS: PowerShellCommandEntry[] = [
  // Archivos
  { cmd: 'Get-ChildItem', category: 'Archivos', syntax: 'Get-ChildItem [ruta]', desc: 'Lista archivos y subdirectorios (alias: dir, ls).', example: 'Get-ChildItem C:\\Empresa' },
  { cmd: 'Set-Location', category: 'Archivos', syntax: 'Set-Location <ruta>', desc: 'Cambia el directorio actual (alias: cd).', example: 'Set-Location C:\\Empresa\\Finanzas' },
  { cmd: 'Get-Location', category: 'Archivos', syntax: 'Get-Location', desc: 'Muestra la ruta de trabajo actual (alias: pwd).', example: 'Get-Location' },
  { cmd: 'New-Item', category: 'Archivos', syntax: 'New-Item -ItemType Directory -Path <ruta>', desc: 'Crea directorios o archivos nuevos.', example: 'New-Item -ItemType Directory -Path C:\\Empresa\\Temp' },
  { cmd: 'Copy-Item', category: 'Archivos', syntax: 'Copy-Item -Path <orig> -Destination <dest>', desc: 'Copia archivos o elementos a otra ubicación.', example: 'Copy-Item -Path C:\\Logs\\system.log -Destination C:\\Empresa\\system.bak' },
  { cmd: 'Remove-Item', category: 'Archivos', syntax: 'Remove-Item -Path <ruta>', desc: 'Elimina archivos o directorios (alias: del, rm).', example: 'Remove-Item -Path C:\\Empresa\\Temp' },
  { cmd: 'Get-Content', category: 'Archivos', syntax: 'Get-Content -Path <archivo>', desc: 'Lee el contenido de un archivo de texto (alias: cat, type).', example: 'Get-Content C:\\Logs\\system.log' },
  { cmd: 'Set-Content', category: 'Archivos', syntax: 'Set-Content -Path <archivo> -Value <texto>', desc: 'Sobrescribe un archivo con nuevo contenido.', example: 'Set-Content -Path C:\\Empresa\\nota.txt -Value "OK"' },
  { cmd: 'Add-Content', category: 'Archivos', syntax: 'Add-Content -Path <archivo> -Value <texto>', desc: 'Añade líneas al final de un archivo existente.', example: 'Add-Content -Path C:\\Logs\\system.log -Value "INFO Verificado"' },
  { cmd: 'Test-Path', category: 'Archivos', syntax: 'Test-Path <ruta>', desc: 'Comprueba si existe un archivo o carpeta ($true/$false).', example: 'Test-Path C:\\Empresa\\Finanzas\\presupuesto.csv' },
  { cmd: 'Import-Csv', category: 'Archivos', syntax: 'Import-Csv -Path <archivo.csv>', desc: 'Importa filas de un CSV como objetos PowerShell.', example: 'Import-Csv C:\\Empresa\\Finanzas\\presupuesto.csv' },
  { cmd: 'ConvertTo-Json', category: 'Archivos', syntax: '<obj> | ConvertTo-Json', desc: 'Serializa objetos o tablas a formato JSON.', example: 'Get-Service | ConvertTo-Json' },

  // Sistema
  { cmd: 'Get-ComputerInfo', category: 'Sistema', syntax: 'Get-ComputerInfo', desc: 'Muestra hardware, sistema operativo y arquitectura del equipo.', example: 'Get-ComputerInfo' },
  { cmd: 'Get-Volume', category: 'Sistema', syntax: 'Get-Volume', desc: 'Lista volúmenes de disco, sistema de archivos y espacio libre.', example: 'Get-Volume' },
  { cmd: 'Get-Process', category: 'Sistema', syntax: 'Get-Process [-Name <nombre>]', desc: 'Lista los procesos en ejecución y su consumo de CPU/RAM.', example: 'Get-Process' },
  { cmd: 'Stop-Process', category: 'Sistema', syntax: 'Stop-Process -Name <nombre> | -Id <pid>', desc: 'Finaliza un proceso en ejecución por nombre o PID.', example: 'Stop-Process -Name spoolsv' },
  { cmd: 'Get-EventLog', category: 'Sistema', syntax: 'Get-EventLog -LogName <System|Application> [-EntryType Error]', desc: 'Consulta registros de eventos del sistema o aplicaciones.', example: 'Get-EventLog -LogName System -EntryType Error' },
  { cmd: 'Get-ItemProperty', category: 'Sistema', syntax: 'Get-ItemProperty -Path <clave_registro>', desc: 'Lee valores del Registro de Windows (HKLM/HKCU).', example: 'Get-ItemProperty -Path "HKLM:\\System\\CurrentControlSet\\Control\\Terminal Server"' },
  { cmd: 'Set-ItemProperty', category: 'Sistema', syntax: 'Set-ItemProperty -Path <clave> -Name <prop> -Value <val>', desc: 'Modifica valores en el Registro de Windows.', example: 'Set-ItemProperty -Path "HKLM:\\System\\CurrentControlSet\\Control\\Terminal Server" -Name fDenyTSConnections -Value 0' },
  { cmd: 'New-ItemProperty', category: 'Sistema', syntax: 'New-ItemProperty -Path <clave> -Name <prop> -Value <val>', desc: 'Crea una nueva entrada de valor en el Registro.', example: 'New-ItemProperty -Path "HKLM:\\System\\CurrentControlSet\\Control\\Terminal Server" -Name AuditFlag -Value 1' },

  // Servicios
  { cmd: 'Get-Service', category: 'Servicios', syntax: 'Get-Service [-Name <nombre>]', desc: 'Consulta el estado y tipo de inicio de los servicios Windows.', example: 'Get-Service' },
  { cmd: 'Start-Service', category: 'Servicios', syntax: 'Start-Service -Name <nombre>', desc: 'Inicia un servicio detenido.', example: 'Start-Service -Name Spooler' },
  { cmd: 'Stop-Service', category: 'Servicios', syntax: 'Stop-Service -Name <nombre>', desc: 'Detiene un servicio en ejecución.', example: 'Stop-Service -Name Spooler' },
  { cmd: 'Restart-Service', category: 'Servicios', syntax: 'Restart-Service -Name <nombre>', desc: 'Reinicia un servicio del sistema.', example: 'Restart-Service -Name W32Time' },
  { cmd: 'Set-Service', category: 'Servicios', syntax: 'Set-Service -Name <nombre> -StartupType <Automatic|Manual|Disabled>', desc: 'Cambia el modo de arranque de un servicio.', example: 'Set-Service -Name WinRM -StartupType Automatic' },
  { cmd: 'Get-ScheduledTask', category: 'Servicios', syntax: 'Get-ScheduledTask', desc: 'Lista las tareas programadas del equipo.', example: 'Get-ScheduledTask' },
  { cmd: 'Register-ScheduledTask', category: 'Servicios', syntax: 'Register-ScheduledTask -TaskName <nom> -Execute <ruta> [-Schedule Daily]', desc: 'Registra una nueva tarea programada.', example: 'Register-ScheduledTask -TaskName "Backup" -Execute "C:\\Empresa\\Scripts\\backup.ps1" -Schedule "Daily"' },
  { cmd: 'Enable-ScheduledTask', category: 'Servicios', syntax: 'Enable-ScheduledTask -TaskName <nombre>', desc: 'Habilita una tarea programada desactivada.', example: 'Enable-ScheduledTask -TaskName LimpiezaLogs' },
  { cmd: 'Disable-ScheduledTask', category: 'Servicios', syntax: 'Disable-ScheduledTask -TaskName <nombre>', desc: 'Deshabilita una tarea programada.', example: 'Disable-ScheduledTask -TaskName LimpiezaLogs' },

  // Red
  { cmd: 'ipconfig', category: 'Red', syntax: 'ipconfig [/all]', desc: 'Muestra configuración IP, máscara, puerta de enlace y DNS.', example: 'ipconfig /all' },
  { cmd: 'Get-NetIPAddress', category: 'Red', syntax: 'Get-NetIPAddress', desc: 'Lista direcciones IPv4/IPv6 de las interfaces de red.', example: 'Get-NetIPAddress' },
  { cmd: 'netsh', category: 'Red', syntax: 'netsh wlan show networks | connect name=<SSID>', desc: 'Inspecciona o conecta interfaces de red, Wi-Fi y firewall.', example: 'netsh wlan show networks' },
  { cmd: 'Test-Connection', category: 'Red', syntax: 'Test-Connection -ComputerName <host>', desc: 'Envía paquetes ICMP (ping) para comprobar conectividad.', example: 'Test-Connection -ComputerName 127.0.0.1' },
  { cmd: 'Resolve-DnsName', category: 'Red', syntax: 'Resolve-DnsName <dominio>', desc: 'Realiza consultas de resolución DNS.', example: 'Resolve-DnsName corp.local' },
  { cmd: 'Enable-PSRemoting', category: 'Red', syntax: 'Enable-PSRemoting [-Force]', desc: 'Configura WinRM y regla de firewall para administración remota.', example: 'Enable-PSRemoting -Force' },
  { cmd: 'Get-SmbShare', category: 'Red', syntax: 'Get-SmbShare', desc: 'Lista las carpetas compartidas por red (SMB).', example: 'Get-SmbShare' },
  { cmd: 'New-SmbShare', category: 'Red', syntax: 'New-SmbShare -Name <recurso> -Path <ruta> -FullAccess <grupo>', desc: 'Crea un nuevo recurso compartido SMB.', example: 'New-SmbShare -Name Docs -Path C:\\Empresa -FullAccess "BUILTIN\\Administrators"' },
  { cmd: 'Remove-SmbShare', category: 'Red', syntax: 'Remove-SmbShare -Name <recurso>', desc: 'Elimina un recurso compartido SMB.', example: 'Remove-SmbShare -Name Finanzas$' },

  // Seguridad
  { cmd: 'Get-NetFirewallRule', category: 'Seguridad', syntax: 'Get-NetFirewallRule', desc: 'Lista reglas activas e inactivas del firewall de Windows.', example: 'Get-NetFirewallRule' },
  { cmd: 'New-NetFirewallRule', category: 'Seguridad', syntax: 'New-NetFirewallRule -DisplayName <nom> -Direction Inbound -Protocol TCP -LocalPort <p> -Action Allow', desc: 'Crea una nueva regla en Windows Defender Firewall.', example: 'New-NetFirewallRule -DisplayName Permitir-HTTPS -Direction Inbound -Protocol TCP -LocalPort 443 -Action Allow' },
  { cmd: 'Enable-NetFirewallRule', category: 'Seguridad', syntax: 'Enable-NetFirewallRule -DisplayName <nombre>', desc: 'Activa una regla de firewall existente.', example: 'Enable-NetFirewallRule -DisplayName Permitir-RDP' },
  { cmd: 'Disable-NetFirewallRule', category: 'Seguridad', syntax: 'Disable-NetFirewallRule -DisplayName <nombre>', desc: 'Desactiva una regla de firewall existente.', example: 'Disable-NetFirewallRule -DisplayName Permitir-Telnet' },
  { cmd: 'Get-Acl', category: 'Seguridad', syntax: 'Get-Acl -Path <ruta>', desc: 'Muestra los permisos NTFS (ACL) de un archivo o carpeta.', example: 'Get-Acl C:\\Empresa\\Finanzas' },
  { cmd: 'icacls', category: 'Seguridad', syntax: 'icacls <ruta> [/grant user:perm | /remove user]', desc: 'Modifica permisos NTFS desde la línea de comandos.', example: 'icacls C:\\Empresa\\Finanzas' },
  { cmd: 'Get-MpComputerStatus', category: 'Seguridad', syntax: 'Get-MpComputerStatus', desc: 'Consulta el estado de Windows Defender y firmas antimalware.', example: 'Get-MpComputerStatus' },
  { cmd: 'Set-MpPreference', category: 'Seguridad', syntax: 'Set-MpPreference -DisableRealtimeMonitoring $false', desc: 'Configura preferencias de protección de Windows Defender.', example: 'Set-MpPreference -DisableRealtimeMonitoring $false' },
  { cmd: 'Get-BitLockerVolume', category: 'Seguridad', syntax: 'Get-BitLockerVolume', desc: 'Muestra el estado de cifrado BitLocker de cada unidad.', example: 'Get-BitLockerVolume' },
  { cmd: 'Enable-BitLocker', category: 'Seguridad', syntax: 'Enable-BitLocker -MountPoint <C:>', desc: 'Activa el cifrado BitLocker sobre un volumen.', example: 'Enable-BitLocker -MountPoint C:' },

  // Usuarios
  { cmd: 'Get-LocalUser', category: 'Usuarios', syntax: 'Get-LocalUser', desc: 'Lista todas las cuentas de usuario locales.', example: 'Get-LocalUser' },
  { cmd: 'New-LocalUser', category: 'Usuarios', syntax: 'New-LocalUser -Name <usuario> [-NoPassword]', desc: 'Crea un nuevo usuario local en el equipo.', example: 'New-LocalUser -Name operador -NoPassword' },
  { cmd: 'Enable-LocalUser', category: 'Usuarios', syntax: 'Enable-LocalUser -Name <usuario>', desc: 'Habilita una cuenta local desactivada.', example: 'Enable-LocalUser -Name Invitado' },
  { cmd: 'Disable-LocalUser', category: 'Usuarios', syntax: 'Disable-LocalUser -Name <usuario>', desc: 'Deshabilita una cuenta de usuario local.', example: 'Disable-LocalUser -Name ana.lopez' },
  { cmd: 'Remove-LocalUser', category: 'Usuarios', syntax: 'Remove-LocalUser -Name <usuario>', desc: 'Elimina una cuenta de usuario local.', example: 'Remove-LocalUser -Name Invitado' },
  { cmd: 'Get-LocalGroup', category: 'Usuarios', syntax: 'Get-LocalGroup', desc: 'Lista los grupos locales de seguridad.', example: 'Get-LocalGroup' },
  { cmd: 'Get-LocalGroupMember', category: 'Usuarios', syntax: 'Get-LocalGroupMember -Group <grupo>', desc: 'Muestra los miembros de un grupo local.', example: 'Get-LocalGroupMember -Group Administrators' },
  { cmd: 'Add-LocalGroupMember', category: 'Usuarios', syntax: 'Add-LocalGroupMember -Group <grupo> -Member <usuario>', desc: 'Añade un usuario a un grupo local.', example: 'Add-LocalGroupMember -Group Soporte -Member ana.lopez' },
  { cmd: 'Remove-LocalGroupMember', category: 'Usuarios', syntax: 'Remove-LocalGroupMember -Group <grupo> -Member <usuario>', desc: 'Retira un usuario de un grupo local.', example: 'Remove-LocalGroupMember -Group Administrators -Member Admin' },

  // Active Directory
  { cmd: 'Get-ADOrganizationalUnit', category: 'Active Directory', syntax: 'Get-ADOrganizationalUnit', desc: 'Lista las Unidades Organizativas (OU) del dominio AD.', example: 'Get-ADOrganizationalUnit' },
  { cmd: 'New-ADOrganizationalUnit', category: 'Active Directory', syntax: 'New-ADOrganizationalUnit -Name <ou> -Path "<dn>"', desc: 'Crea una nueva Unidad Organizativa en Active Directory.', example: 'New-ADOrganizationalUnit -Name Sistemas -Path "DC=corp,DC=local"' },
  { cmd: 'Get-ADUser', category: 'Active Directory', syntax: 'Get-ADUser [-Filter *]', desc: 'Consulta cuentas de usuario en Active Directory.', example: 'Get-ADUser' },
  { cmd: 'New-ADUser', category: 'Active Directory', syntax: 'New-ADUser -Name <nom> -SamAccountName <sam> -Path "<ou>"', desc: 'Crea una nueva cuenta de usuario en Active Directory.', example: 'New-ADUser -Name "Luis Perez" -SamAccountName luis.perez -Path "CN=Users,DC=corp,DC=local"' },
  { cmd: 'Enable-ADAccount', category: 'Active Directory', syntax: 'Enable-ADAccount -Identity <sam>', desc: 'Habilita una cuenta de Active Directory.', example: 'Enable-ADAccount -Identity temp.externo' },
  { cmd: 'Disable-ADAccount', category: 'Active Directory', syntax: 'Disable-ADAccount -Identity <sam>', desc: 'Deshabilita una cuenta en Active Directory.', example: 'Disable-ADAccount -Identity temp.externo' },
  { cmd: 'Get-ADGroup', category: 'Active Directory', syntax: 'Get-ADGroup', desc: 'Lista grupos de seguridad en Active Directory.', example: 'Get-ADGroup' },
  { cmd: 'New-ADGroup', category: 'Active Directory', syntax: 'New-ADGroup -Name <grupo> [-GroupScope Global]', desc: 'Crea un nuevo grupo en Active Directory.', example: 'New-ADGroup -Name SecOps -GroupScope Global' },
  { cmd: 'Add-ADGroupMember', category: 'Active Directory', syntax: 'Add-ADGroupMember -Identity <grupo> -Members <sam>', desc: 'Añade miembros a un grupo de Active Directory.', example: 'Add-ADGroupMember -Identity DevOps -Members admin.dom' },
  { cmd: 'Remove-ADGroupMember', category: 'Active Directory', syntax: 'Remove-ADGroupMember -Identity <grupo> -Members <sam>', desc: 'Elimina miembros de un grupo de Active Directory.', example: 'Remove-ADGroupMember -Identity DevOps -Members admin.dom' },
  { cmd: 'Get-GPO', category: 'Active Directory', syntax: 'Get-GPO [-All]', desc: 'Lista las Directivas de Grupo (GPO) del dominio.', example: 'Get-GPO' },
  { cmd: 'New-GPO', category: 'Active Directory', syntax: 'New-GPO -Name <nombre_gpo>', desc: 'Crea una nueva Directiva de Grupo (GPO).', example: 'New-GPO -Name Hardening-Estaciones' },
  { cmd: 'New-GPLink', category: 'Active Directory', syntax: 'New-GPLink -Name <gpo> -Target "<dn>"', desc: 'Vincula una GPO a una Unidad Organizativa o dominio.', example: 'New-GPLink -Name "Default Domain Policy" -Target "OU=Externos,DC=corp,DC=local"' },
  { cmd: 'gpupdate', category: 'Active Directory', syntax: 'gpupdate [/force]', desc: 'Fuerza la actualización de Directivas de Grupo (GPO).', example: 'gpupdate /force' },

  // Scripting
  { cmd: 'Where-Object', category: 'Scripting', syntax: '<datos> | Where-Object { $_.Prop -eq "Valor" }', desc: 'Filtra objetos en un pipeline según condición (alias: where, ?).', example: 'Get-Service | Where-Object { $_.Status -eq "Running" }' },
  { cmd: 'Select-Object', category: 'Scripting', syntax: '<datos> | Select-Object -Property Prop1,Prop2', desc: 'Selecciona propiedades específicas de objetos en pipeline.', example: 'Get-Service | Select-Object -Property Name,Status' },
  { cmd: 'Sort-Object', category: 'Scripting', syntax: '<datos> | Sort-Object [-Property Prop] [-Descending]', desc: 'Ordena objetos de entrada alfabética o numéricamente.', example: 'Get-Service | Sort-Object -Property Name' },
  { cmd: 'Measure-Object', category: 'Scripting', syntax: '<datos> | Measure-Object', desc: 'Cuenta elementos o calcula estadísticas sobre objetos.', example: 'Get-Service | Measure-Object' },
  { cmd: 'Write-Output', category: 'Scripting', syntax: 'Write-Output <mensaje>', desc: 'Envía texto u objetos al flujo de salida estándar.', example: 'Write-Output "Auditoría completada"' },
  { cmd: 'Get-Command', category: 'Scripting', syntax: 'Get-Command', desc: 'Lista los cmdlets y utilidades disponibles.', example: 'Get-Command' },
  { cmd: 'Get-Help', category: 'Scripting', syntax: 'Get-Help [cmdlet]', desc: 'Muestra ayuda, sintaxis y ejemplo de un cmdlet.', example: 'Get-Help Get-Service' },
  { cmd: 'Clear-Host', category: 'Scripting', syntax: 'Clear-Host', desc: 'Limpia la pantalla del terminal PowerShell (alias: cls).', example: 'Clear-Host' },
  { cmd: 'Get-WindowsAutopilotInfo', category: 'Scripting', syntax: 'Get-WindowsAutopilotInfo [-OutputFile <ruta.csv>]', desc: 'Extrae el Hardware Hash del dispositivo para registro en Windows Autopilot (MD-102).', example: 'Get-WindowsAutopilotInfo -OutputFile C:\\autopilot.csv' },
  { cmd: 'Test-DeviceCompliance', category: 'Scripting', syntax: 'Test-DeviceCompliance', desc: 'Evalúa estado de cumplimiento MDM/Intune: Defender RTP, BitLocker C: y Firewall (MD-102).', example: 'Test-DeviceCompliance' },
  { cmd: 'Get-Website', category: 'Servicios', syntax: 'Get-Website', desc: 'Lista los sitios web publicados en IIS, su puerto y estado.', example: 'Get-Website' },
  { cmd: 'Start-Website', category: 'Servicios', syntax: 'Start-Website -Name <sitio>', desc: 'Inicia un sitio web detenido en Microsoft IIS.', example: 'Start-Website -Name "Default Web Site"' },
  { cmd: 'Stop-Website', category: 'Servicios', syntax: 'Stop-Website -Name <sitio>', desc: 'Detiene un sitio web en IIS.', example: 'Stop-Website -Name "Default Web Site"' },
  { cmd: 'New-Website', category: 'Servicios', syntax: 'New-Website -Name <sitio> -Port <p> -PhysicalPath <ruta> [-ApplicationPool <pool>]', desc: 'Implementa un nuevo sitio web en IIS.', example: 'New-Website -Name Portal -Port 80 -PhysicalPath C:\\inetpub\\portal' },
  { cmd: 'Get-WebAppPoolState', category: 'Servicios', syntax: 'Get-WebAppPoolState [-Name <pool>]', desc: 'Consulta si los Application Pools de IIS están Started o Stopped.', example: 'Get-WebAppPoolState' },
  { cmd: 'Restart-WebAppPool', category: 'Servicios', syntax: 'Restart-WebAppPool -Name <pool>', desc: 'Reinicia o arranca un Application Pool de IIS.', example: 'Restart-WebAppPool -Name DefaultAppPool' },
  { cmd: 'Get-DnsServerZone', category: 'Red', syntax: 'Get-DnsServerZone', desc: 'Lista las zonas DNS alojadas en Windows Server DNS.', example: 'Get-DnsServerZone' },
  { cmd: 'Get-DnsServerResourceRecord', category: 'Red', syntax: 'Get-DnsServerResourceRecord -ZoneName <zona>', desc: 'Muestra los registros DNS de una zona.', example: 'Get-DnsServerResourceRecord -ZoneName corp.local' },
  { cmd: 'Add-DnsServerResourceRecordA', category: 'Red', syntax: 'Add-DnsServerResourceRecordA -Name <host> -ZoneName <zona> -IPv4Address <ip>', desc: 'Crea o actualiza un registro tipo A en Windows DNS Server.', example: 'Add-DnsServerResourceRecordA -Name app01 -ZoneName corp.local -IPv4Address 10.20.0.50' },
  { cmd: 'Get-DhcpServerv4Scope', category: 'Red', syntax: 'Get-DhcpServerv4Scope', desc: 'Muestra los ámbitos DHCP IPv4 y su rango.', example: 'Get-DhcpServerv4Scope' },
  { cmd: 'Set-DhcpServerv4Scope', category: 'Red', syntax: 'Set-DhcpServerv4Scope -ScopeId <id> [-State Active|Inactive] [-EndRange <ip>]', desc: 'Modifica estado o rango de un ámbito DHCP IPv4.', example: 'Set-DhcpServerv4Scope -ScopeId 10.20.0.0 -State Active' },
  { cmd: 'Add-DhcpServerv4Scope', category: 'Red', syntax: 'Add-DhcpServerv4Scope -Name <nombre> -StartRange <ip> -EndRange <ip> -SubnetMask <mask>', desc: 'Implementa un nuevo ámbito DHCP en Windows Server.', example: 'Add-DhcpServerv4Scope -Name WiFi -StartRange 10.30.0.50 -EndRange 10.30.0.200 -SubnetMask 255.255.255.0' },
  { cmd: 'Get-Disk', category: 'Sistema', syntax: 'Get-Disk', desc: 'Lista los discos físicos y su estado Online/Offline.', example: 'Get-Disk' },
  { cmd: 'Set-Disk', category: 'Sistema', syntax: 'Set-Disk -Number <n> -IsOffline <$false|$true>', desc: 'Pone un disco en línea o fuera de línea en Windows Server.', example: 'Set-Disk -Number 1 -IsOffline $false' },
  { cmd: 'Get-Mailbox', category: 'Servicios', syntax: 'Get-Mailbox', desc: 'Lista buzones de usuario y compartidos en Exchange Online / M365.', example: 'Get-Mailbox' },
  { cmd: 'New-Mailbox', category: 'Servicios', syntax: 'New-Mailbox -Name <nombre> -PrimarySmtpAddress <email> [-Shared]', desc: 'Crea un buzón compartido o de usuario en Microsoft 365.', example: 'New-Mailbox -Name Soporte -PrimarySmtpAddress soporte@corp.local -Shared' },
  { cmd: 'Add-MailboxPermission', category: 'Seguridad', syntax: 'Add-MailboxPermission -Identity <email> -User <user> -AccessRights FullAccess', desc: 'Delega permisos sobre un buzón compartido en Exchange.', example: 'Add-MailboxPermission -Identity soporte@corp.local -User ana.lopez -AccessRights FullAccess' },
  { cmd: 'New-TransportRule', category: 'Seguridad', syntax: 'New-TransportRule -Name <regla> -AutoForwardBlocked $true', desc: 'Crea reglas anti-exfiltración y flujo de correo en Exchange Online.', example: 'New-TransportRule -Name Bloquear-Reenvio-Externo -AutoForwardBlocked $true' },
  { cmd: 'Get-ADDefaultDomainPasswordPolicy', category: 'Active Directory', syntax: 'Get-ADDefaultDomainPasswordPolicy', desc: 'Consulta longitud mínima y bloqueo de cuentas de la política de dominio AD.', example: 'Get-ADDefaultDomainPasswordPolicy' },
  { cmd: 'Set-ADDefaultDomainPasswordPolicy', category: 'Active Directory', syntax: 'Set-ADDefaultDomainPasswordPolicy -MinPasswordLength <n> -LockoutThreshold <m>', desc: 'Endurece la política de contraseñas y bloqueo por fuerza bruta en AD.', example: 'Set-ADDefaultDomainPasswordPolicy -MinPasswordLength 12 -LockoutThreshold 5' },
];

const PS_COMMAND_MAP = new Map<string, PowerShellCommandEntry>(
  POWERSHELL_COMMANDS.map((c) => [c.cmd.toLowerCase(), c])
);

export const ALL_POWERSHELL_COMMAND_NAMES: string[] = POWERSHELL_COMMANDS.map((c) => c.cmd).sort(
  (a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' })
);

export function findPowerShellCommand(name: string): PowerShellCommandEntry | undefined {
  return PS_COMMAND_MAP.get(name.trim().toLowerCase());
}
