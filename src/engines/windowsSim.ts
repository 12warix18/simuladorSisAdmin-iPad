import { findPowerShellCommand } from '../data/powershellCommands';

export interface NtfsAce {
  identity: string;
  rights: 'FullControl' | 'Modify' | 'ReadAndExecute' | 'Read' | 'Write';
  type: 'Allow' | 'Deny';
}

export interface VirtualNode {
  name: string;
  isDir: boolean;
  content?: string;
  acl: NtfsAce[];
}

export interface WindowsService {
  Name: string;
  DisplayName: string;
  Status: 'Running' | 'Stopped';
  StartType: 'Automatic' | 'Manual' | 'Disabled';
}

export interface LocalUser {
  Name: string;
  Enabled: boolean;
  Description: string;
  Groups: string[];
}

export interface EventLogEntry {
  Index: number;
  TimeGenerated: string;
  EntryType: 'Information' | 'Warning' | 'Error';
  Source: string;
  Message: string;
  LogName: 'System' | 'Application' | 'Security';
}

export interface SmbShare {
  Name: string;
  Path: string;
  FullAccess: string[];
  ReadAccess: string[];
}

export interface FirewallRule {
  DisplayName: string;
  Enabled: 'True' | 'False';
  Direction: 'Inbound' | 'Outbound';
  Protocol: 'TCP' | 'UDP' | 'Any';
  LocalPort: string;
  Action: 'Allow' | 'Block';
}

export interface ScheduledTask {
  TaskName: string;
  State: 'Ready' | 'Disabled';
  Execute: string;
  Schedule: string;
}

export interface AdOu {
  Name: string;
  DistinguishedName: string;
}

export interface AdUser {
  SamAccountName: string;
  Name: string;
  Enabled: boolean;
  Path: string;
  Department: string;
}

export interface GpoItem {
  DisplayName: string;
  LinkedTo: string[];
  GpoStatus: string;
}

type PsObject = Record<string, unknown>;

export class WindowsSimulator {
  public cwd = 'C:\\Users\\Admin';
  public nodes = new Map<string, VirtualNode>();
  public services: WindowsService[] = [];
  public users: LocalUser[] = [];
  public groups = new Map<string, string[]>();
  public events: EventLogEntry[] = [];
  public shares: SmbShare[] = [];
  public firewallRules: FirewallRule[] = [];
  public scheduledTasks: ScheduledTask[] = [];
  public adOUs: AdOu[] = [];
  public adUsers: AdUser[] = [];
  public adGroups = new Map<string, string[]>();
  public gpos: GpoItem[] = [];
  public vars = new Map<string, unknown>();
  public processes: Array<{ Id: number; ProcessName: string; CPU: number; WorkingSetMB: number }> = [];
  public registry = new Map<string, Record<string, string | number>>();
  public wifiNetworks: string[] = [];
  public connectedWifi?: string;
  public defender = {
    RealTimeProtectionEnabled: true,
    AntivirusEnabled: true,
    SignatureVersion: '1.421.112.0',
  };
  public bitlocker: Array<{ MountPoint: string; ProtectionStatus: 'On' | 'Off'; EncryptionPercentage: number }> = [];
  public gpupdateCount = 0;
  public iisSites: Array<{ Name: string; State: 'Started' | 'Stopped'; Port: number; PhysicalPath: string; AppPool: string }> = [];
  public iisAppPools: Array<{ Name: string; State: 'Started' | 'Stopped' }> = [];
  public dnsZones: Array<{ ZoneName: string; ZoneType: string; Records: Array<{ HostName: string; RecordType: string; RecordData: string }> }> = [];
  public dhcpScopes: Array<{ ScopeId: string; Name: string; StartRange: string; EndRange: string; SubnetMask: string; State: 'Active' | 'Inactive' }> = [];
  public disks: Array<{ Number: number; FriendlyName: string; OperationalStatus: 'Online' | 'Offline'; SizeGB: number }> = [];
  public mailboxes: Array<{ Name: string; PrimarySmtpAddress: string; Type: 'User' | 'Shared'; Permissions: Array<{ User: string; AccessRights: string }> }> = [];
  public transportRules: Array<{ Name: string; AutoForwardBlocked: boolean; State: 'Enabled' | 'Disabled' }> = [];
  public adPasswordPolicy: { MinPasswordLength: number; LockoutThreshold: number; ComplexityEnabled: boolean } = {
    MinPasswordLength: 8,
    LockoutThreshold: 0,
    ComplexityEnabled: true,
  };
  private functions = new Map<string, { params: string[]; body: string }>();

  constructor(scenarioId = 'default') {
    this.reset(scenarioId);
  }

  public reset(scenarioId = 'default'): void {
    this.cwd = 'C:\\Users\\Admin';
    this.nodes.clear();
    this.vars.clear();
    this.functions.clear();
    this.processes = [
      { Id: 412, ProcessName: 'explorer', CPU: 4.2, WorkingSetMB: 85 },
      { Id: 804, ProcessName: 'svchost', CPU: 1.8, WorkingSetMB: 42 },
      { Id: 1120, ProcessName: 'powershell', CPU: 2.1, WorkingSetMB: 68 },
      { Id: 1480, ProcessName: 'spoolsv', CPU: 0.4, WorkingSetMB: 19 },
    ];
    this.registry = new Map([
      ['hklm:\\system\\currentcontrolset\\control\\terminal server', { fDenyTSConnections: 1 }],
    ]);
    this.wifiNetworks = ['Oficina_Corp', 'Invitados_WiFi', 'Corp_5G'];
    this.connectedWifi = undefined;
    this.defender = {
      RealTimeProtectionEnabled: true,
      AntivirusEnabled: true,
      SignatureVersion: '1.421.112.0',
    };
    this.bitlocker = [
      { MountPoint: 'C:', ProtectionStatus: 'Off', EncryptionPercentage: 0 },
      { MountPoint: 'D:', ProtectionStatus: 'Off', EncryptionPercentage: 0 },
    ];
    this.gpupdateCount = 0;
    this.iisSites = [
      { Name: 'Default Web Site', State: 'Started', Port: 80, PhysicalPath: 'C:\\inetpub\\wwwroot', AppPool: 'DefaultAppPool' },
    ];
    this.iisAppPools = [{ Name: 'DefaultAppPool', State: 'Started' }];
    this.dnsZones = [
      { ZoneName: 'corp.local', ZoneType: 'Primary', Records: [{ HostName: 'dc01', RecordType: 'A', RecordData: '10.20.0.10' }] },
    ];
    this.dhcpScopes = [
      { ScopeId: '10.20.0.0', Name: 'LAN-Corp', StartRange: '10.20.0.100', EndRange: '10.20.0.150', SubnetMask: '255.255.255.0', State: 'Active' },
    ];
    this.disks = [
      { Number: 0, FriendlyName: 'NVMe OS Disk', OperationalStatus: 'Online', SizeGB: 120 },
      { Number: 1, FriendlyName: 'Data SAN Disk', OperationalStatus: 'Online', SizeGB: 500 },
    ];
    this.mailboxes = [
      { Name: 'Admin', PrimarySmtpAddress: 'admin@corp.local', Type: 'User', Permissions: [] },
    ];
    this.transportRules = [];
    this.adPasswordPolicy = { MinPasswordLength: 8, LockoutThreshold: 0, ComplexityEnabled: true };

    const defaultAcl: NtfsAce[] = [
      { identity: 'BUILTIN\\Administrators', rights: 'FullControl', type: 'Allow' },
      { identity: 'NT AUTHORITY\\SYSTEM', rights: 'FullControl', type: 'Allow' },
      { identity: 'BUILTIN\\Users', rights: 'ReadAndExecute', type: 'Allow' },
    ];

    for (const d of [
      'C:',
      'C:\\Users',
      'C:\\Users\\Admin',
      'C:\\Users\\Admin\\Documents',
      'C:\\Logs',
      'C:\\Empresa',
      'C:\\Empresa\\Finanzas',
      'C:\\Empresa\\Scripts',
    ]) {
      this.nodes.set(this.norm(d), {
        name: d.split('\\').pop() || 'C:',
        isDir: true,
        acl: defaultAcl.map((a) => ({ ...a })),
      });
    }

    this.setFile(
      'C:\\Logs\\system.log',
      [
        '2026-12-14 08:01:12 INFO  Service W32Time started',
        '2026-12-14 08:05:44 WARN  Disk usage on C: reached 78%',
        '2026-12-14 08:12:03 ERROR Service Spooler terminated unexpectedly',
        '2026-12-14 08:19:50 ERROR Failed login attempt for user soporte',
        '2026-12-14 08:25:11 INFO  Backup job queued',
      ].join('\n'),
      defaultAcl
    );

    this.setFile(
      'C:\\Empresa\\Finanzas\\presupuesto.csv',
      'Departamento,Presupuesto,Estado\nIT,45000,Aprobado\nRRHH,28000,Pendiente\nOperaciones,62000,Aprobado\n',
      defaultAcl
    );

    this.services = [
      { Name: 'Spooler', DisplayName: 'Print Spooler', Status: 'Running', StartType: 'Automatic' },
      { Name: 'W32Time', DisplayName: 'Windows Time', Status: 'Running', StartType: 'Automatic' },
      { Name: 'WinRM', DisplayName: 'Windows Remote Management', Status: 'Stopped', StartType: 'Manual' },
      { Name: 'wuauserv', DisplayName: 'Windows Update', Status: 'Stopped', StartType: 'Manual' },
      { Name: 'Dhcp', DisplayName: 'DHCP Client', Status: 'Running', StartType: 'Automatic' },
      { Name: 'LanmanServer', DisplayName: 'Server', Status: 'Running', StartType: 'Automatic' },
      { Name: 'W3SVC', DisplayName: 'World Wide Web Publishing Service', Status: 'Running', StartType: 'Automatic' },
    ];

    this.users = [
      { Name: 'Admin', Enabled: true, Description: 'Administrador principal', Groups: ['Administrators'] },
      { Name: 'Invitado', Enabled: false, Description: 'Cuenta de invitado', Groups: ['Guests'] },
      { Name: 'ana.lopez', Enabled: true, Description: 'Analista de Sistemas', Groups: ['Users'] },
    ];

    this.groups = new Map([
      ['Administrators', ['Admin']],
      ['Users', ['ana.lopez']],
      ['Guests', ['Invitado']],
      ['Soporte', []],
    ]);

    this.events = [
      { Index: 101, TimeGenerated: '2026-12-14 08:12:03', EntryType: 'Error', Source: 'Service Control Manager', Message: 'The Print Spooler service terminated unexpectedly.', LogName: 'System' },
      { Index: 102, TimeGenerated: '2026-12-14 08:15:20', EntryType: 'Warning', Source: 'Disk', Message: 'Volume C: free space is below 25%.', LogName: 'System' },
      { Index: 103, TimeGenerated: '2026-12-14 08:20:00', EntryType: 'Information', Source: 'WinRM', Message: 'WinRM service configuration verified.', LogName: 'Application' },
      { Index: 104, TimeGenerated: '2026-12-14 08:22:10', EntryType: 'Error', Source: 'AppLocker', Message: 'Unauthorized script execution attempt blocked.', LogName: 'Application' },
    ];

    this.shares = [
      { Name: 'Finanzas$', Path: 'C:\\Empresa\\Finanzas', FullAccess: ['BUILTIN\\Administrators'], ReadAccess: ['BUILTIN\\Users'] },
    ];

    this.firewallRules = [
      { DisplayName: 'Permitir-Telnet', Enabled: 'True', Direction: 'Inbound', Protocol: 'TCP', LocalPort: '23', Action: 'Allow' },
      { DisplayName: 'Permitir-RDP', Enabled: 'True', Direction: 'Inbound', Protocol: 'TCP', LocalPort: '3389', Action: 'Allow' },
    ];

    this.scheduledTasks = [
      { TaskName: 'LimpiezaLogs', State: 'Ready', Execute: 'C:\\Empresa\\Scripts\\clean.ps1', Schedule: 'Weekly' },
    ];

    this.adOUs = [
      { Name: 'Domain Controllers', DistinguishedName: 'OU=Domain Controllers,DC=corp,DC=local' },
      { Name: 'Externos', DistinguishedName: 'OU=Externos,DC=corp,DC=local' },
    ];

    this.adUsers = [
      { SamAccountName: 'admin.dom', Name: 'Administrador Dominio', Enabled: true, Path: 'CN=Users,DC=corp,DC=local', Department: 'IT' },
      { SamAccountName: 'temp.externo', Name: 'Consultor Temporal', Enabled: true, Path: 'OU=Externos,DC=corp,DC=local', Department: 'Externos' },
    ];

    this.adGroups = new Map([
      ['Domain Admins', ['admin.dom']],
      ['DevOps', []],
    ]);

    this.gpos = [
      { DisplayName: 'Default Domain Policy', LinkedTo: ['DC=corp,DC=local'], GpoStatus: 'AllSettingsEnabled' },
    ];

    if (scenarioId === 'win-services-acl' || scenarioId === 'win-medio-ps-funciones-errores') {
      const spooler = this.services.find((s) => s.Name === 'Spooler');
      if (spooler) spooler.Status = 'Stopped';
      const winrm = this.services.find((s) => s.Name === 'WinRM');
      if (winrm) {
        winrm.Status = 'Stopped';
        winrm.StartType = 'Disabled';
      }
      const finNode = this.nodes.get(this.norm('C:\\Empresa\\Finanzas'));
      if (finNode) {
        finNode.acl = [
          { identity: 'BUILTIN\\Administrators', rights: 'FullControl', type: 'Allow' },
          { identity: 'BUILTIN\\Users', rights: 'FullControl', type: 'Allow' },
        ];
      }
    } else if (scenarioId === 'win-ps-automation') {
      const wua = this.services.find((s) => s.Name === 'wuauserv');
      if (wua) wua.Status = 'Stopped';
      const spooler = this.services.find((s) => s.Name === 'Spooler');
      if (spooler) spooler.Status = 'Stopped';
    } else if (scenarioId === 'win-avanzado-hardening') {
      const finNode = this.nodes.get(this.norm('C:\\Empresa\\Finanzas'));
      if (finNode) {
        finNode.acl = [
          { identity: 'BUILTIN\\Administrators', rights: 'FullControl', type: 'Allow' },
          { identity: 'BUILTIN\\Users', rights: 'FullControl', type: 'Allow' },
        ];
      }
    }
  }

  public toJSON() {
    return {
      cwd: this.cwd,
      nodes: Array.from(this.nodes.entries()),
      services: this.services,
      users: this.users,
      groups: Array.from(this.groups.entries()),
      events: this.events,
      shares: this.shares,
      firewallRules: this.firewallRules,
      scheduledTasks: this.scheduledTasks,
      adOUs: this.adOUs,
      adUsers: this.adUsers,
      adGroups: Array.from(this.adGroups.entries()),
      gpos: this.gpos,
      vars: Array.from(this.vars.entries()),
      processes: this.processes,
      registry: Array.from(this.registry.entries()),
      wifiNetworks: this.wifiNetworks,
      connectedWifi: this.connectedWifi,
      defender: this.defender,
      bitlocker: this.bitlocker,
      gpupdateCount: this.gpupdateCount,
      iisSites: this.iisSites,
      iisAppPools: this.iisAppPools,
      dnsZones: this.dnsZones,
      dhcpScopes: this.dhcpScopes,
      disks: this.disks,
      mailboxes: this.mailboxes,
      transportRules: this.transportRules,
      adPasswordPolicy: this.adPasswordPolicy,
    };
  }

  public static fromJSON(raw: ReturnType<WindowsSimulator['toJSON']>): WindowsSimulator {
    const sim = new WindowsSimulator();
    sim.cwd = raw.cwd;
    sim.nodes = new Map(raw.nodes);
    sim.services = raw.services;
    sim.users = raw.users;
    sim.groups = new Map(raw.groups);
    sim.events = raw.events;
    sim.shares = raw.shares ?? [];
    sim.firewallRules = raw.firewallRules ?? [];
    sim.scheduledTasks = raw.scheduledTasks ?? [];
    sim.adOUs = raw.adOUs ?? [];
    sim.adUsers = raw.adUsers ?? [];
    sim.adGroups = new Map(raw.adGroups ?? []);
    sim.gpos = raw.gpos ?? [];
    sim.vars = new Map(raw.vars ?? []);
    if (raw.processes) sim.processes = raw.processes;
    if (raw.registry) sim.registry = new Map(raw.registry);
    if (raw.wifiNetworks) sim.wifiNetworks = raw.wifiNetworks;
    sim.connectedWifi = raw.connectedWifi;
    if (raw.defender) sim.defender = raw.defender;
    if (raw.bitlocker) sim.bitlocker = raw.bitlocker;
    if (raw.gpupdateCount !== undefined) sim.gpupdateCount = raw.gpupdateCount;
    if (raw.iisSites) sim.iisSites = raw.iisSites;
    if (raw.iisAppPools) sim.iisAppPools = raw.iisAppPools;
    if (raw.dnsZones) sim.dnsZones = raw.dnsZones;
    if (raw.dhcpScopes) sim.dhcpScopes = raw.dhcpScopes;
    if (raw.disks) sim.disks = raw.disks;
    if (raw.mailboxes) sim.mailboxes = raw.mailboxes;
    if (raw.transportRules) sim.transportRules = raw.transportRules;
    if (raw.adPasswordPolicy) sim.adPasswordPolicy = raw.adPasswordPolicy;
    return sim;
  }

  public norm(p: string): string {
    let clean = p.replace(/\//g, '\\').trim();
    if (!/^[a-zA-Z]:/.test(clean)) {
      clean = clean.startsWith('\\') ? `C:${clean}` : `${this.cwd}\\${clean}`;
    }
    const parts = clean.split('\\').filter(Boolean);
    const stack: string[] = [];
    for (const part of parts) {
      if (part === '.') continue;
      if (part === '..') {
        if (stack.length > 1) stack.pop();
      } else {
        stack.push(part);
      }
    }
    const joined = stack.join('\\');
    return (joined.endsWith(':') ? `${joined}\\` : joined).toUpperCase();
  }

  public displayPath(p: string): string {
    const n = this.norm(p);
    return n === 'C:\\' ? 'C:\\' : n.replace(/^c:/i, 'C:');
  }

  public completePath(partial: string): string[] {
    const clean = (partial ?? '').replace(/\//g, '\\');
    const lastSlash = clean.lastIndexOf('\\');
    const dirPart = lastSlash >= 0 ? clean.slice(0, lastSlash + 1) : '';
    const basePrefix = (lastSlash >= 0 ? clean.slice(lastSlash + 1) : clean).toLowerCase();
    const parentNorm = this.norm(dirPart || this.cwd);

    const results: string[] = [];
    for (const [k, node] of this.nodes.entries()) {
      if (k === 'C:\\') continue;
      const idx = k.lastIndexOf('\\');
      const nodeParent = idx === 2 ? 'C:\\' : k.slice(0, idx);
      if (nodeParent !== parentNorm) continue;
      if (!node.name.toLowerCase().startsWith(basePrefix)) continue;
      results.push(`${dirPart}${node.name}${node.isDir ? '\\' : ''}`);
    }
    return results.sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
  }

  public setFile(p: string, content: string, acl?: NtfsAce[]): void {
    const key = this.norm(p);
    const parent = key.slice(0, key.lastIndexOf('\\')) || 'C:\\';
    if (!this.nodes.has(parent)) this.ensureDir(parent);
    const existing = this.nodes.get(key);
    this.nodes.set(key, {
      name: p.split(/[\\/]/).pop() || 'file',
      isDir: false,
      content,
      acl: acl
        ? acl.map((a) => ({ ...a }))
        : existing?.acl ?? [
            { identity: 'BUILTIN\\Administrators', rights: 'FullControl', type: 'Allow' },
            { identity: 'BUILTIN\\Users', rights: 'ReadAndExecute', type: 'Allow' },
          ],
    });
  }

  public ensureDir(p: string): void {
    const key = this.norm(p);
    if (this.nodes.has(key)) return;
    const parts = key.split('\\').filter(Boolean);
    let curr = parts[0] + '\\';
    for (let i = 1; i < parts.length; i++) {
      curr = curr.endsWith('\\') ? `${curr}${parts[i]}` : `${curr}\\${parts[i]}`;
      if (!this.nodes.has(curr)) {
        this.nodes.set(curr, {
          name: parts[i],
          isDir: true,
          acl: [
            { identity: 'BUILTIN\\Administrators', rights: 'FullControl', type: 'Allow' },
            { identity: 'BUILTIN\\Users', rights: 'ReadAndExecute', type: 'Allow' },
          ],
        });
      }
    }
  }

  public getFileContent(p: string): string | undefined {
    const node = this.nodes.get(this.norm(p));
    return node && !node.isDir ? node.content ?? '' : undefined;
  }

  private collectBraceBlock(
    lines: string[],
    startIndex: number,
    firstLine: string
  ): { body: string[]; nextIndex: number; trailing: string } {
    let i = startIndex;
    const blockLines: string[] = [];
    const openIdx = firstLine.indexOf('{');
    if (openIdx >= 0) {
      const rest = firstLine.slice(openIdx + 1);
      let depth = 1;
      let closeIdx = -1;
      for (let c = 0; c < rest.length; c++) {
        if (rest[c] === '{') depth++;
        else if (rest[c] === '}') {
          depth--;
          if (depth === 0) {
            closeIdx = c;
            break;
          }
        }
      }
      if (closeIdx >= 0) {
        const inner = rest.slice(0, closeIdx).trim();
        if (inner) blockLines.push(inner);
        return { body: blockLines, nextIndex: i, trailing: rest.slice(closeIdx + 1).trim() };
      }
      if (rest.trim()) blockLines.push(rest.trim());
    } else {
      while (i < lines.length && !lines[i].trim().startsWith('{')) i++;
      i++;
    }
    let depth = 1;
    let trailing = '';
    while (i < lines.length && depth > 0) {
      const bLine = lines[i];
      let closeIdx = -1;
      for (let c = 0; c < bLine.length; c++) {
        if (bLine[c] === '{') depth++;
        else if (bLine[c] === '}') {
          depth--;
          if (depth === 0) {
            closeIdx = c;
            break;
          }
        }
      }
      if (closeIdx >= 0) {
        const beforeClose = bLine.slice(0, closeIdx).trim();
        if (beforeClose) blockLines.push(beforeClose);
        trailing = bLine.slice(closeIdx + 1).trim();
      } else {
        blockLines.push(bLine);
      }
      i++;
    }
    return { body: blockLines, nextIndex: i, trailing };
  }

  public executeScript(scriptText: string): { output: string; exitCode: number; returnValue?: unknown } {
    const lines = scriptText.split(/\r?\n/);
    const out: string[] = [];
    let i = 0;

    while (i < lines.length) {
      let raw = lines[i].trim();
      i++;
      if (!raw || raw.startsWith('#') || raw.startsWith('[CmdletBinding')) continue;

      // Skip top-level param(...) block
      if (/^param\s*\(/i.test(raw)) {
        let pDepth = (raw.match(/\(/g) ?? []).length - (raw.match(/\)/g) ?? []).length;
        const paramContent = [raw];
        while (i < lines.length && pDepth > 0) {
          const pl = lines[i].trim();
          paramContent.push(pl);
          pDepth += (pl.match(/\(/g) ?? []).length - (pl.match(/\)/g) ?? []).length;
          i++;
        }
        const joined = paramContent.join(' ');
        for (const m of joined.matchAll(/(\$\w+)\s*=\s*['"]([^'"]+)['"]/g)) {
          if (!this.vars.has(m[1].toLowerCase())) {
            this.vars.set(m[1].toLowerCase(), m[2]);
          }
        }
        continue;
      }

      // Function definition: function Name { ... }
      const fnMatch = raw.match(/^function\s+([A-Za-z0-9_-]+)\s*(\{?.*)$/i);
      if (fnMatch) {
        const fnName = fnMatch[1].toLowerCase();
        const after = fnMatch[2].trim();
        let bodyText = '';
        if (after.startsWith('{') && after.endsWith('}') && after.length > 2) {
          bodyText = after.slice(1, -1).trim();
        } else {
          const collected = this.collectBraceBlock(lines, i, raw);
          bodyText = collected.body.join('\n');
          i = collected.nextIndex;
        }
        const paramNames: string[] = [];
        const pStart = bodyText.search(/param\s*\(/i);
        if (pStart >= 0) {
          const openParen = bodyText.indexOf('(', pStart);
          let pDepth = 1;
          let pEnd = openParen + 1;
          while (pEnd < bodyText.length && pDepth > 0) {
            if (bodyText[pEnd] === '(') pDepth++;
            else if (bodyText[pEnd] === ')') pDepth--;
            pEnd++;
          }
          const pInner = bodyText.slice(openParen + 1, pEnd - 1);
          for (const m of pInner.matchAll(/\$(\w+)/g)) {
            paramNames.push(`$${m[1].toLowerCase()}`);
          }
        }
        this.functions.set(fnName, { params: paramNames, body: bodyText });
        continue;
      }

      // try { ... } catch { ... }
      if (/^try\s*\{/i.test(raw)) {
        const tryBlock = this.collectBraceBlock(lines, i, raw);
        i = tryBlock.nextIndex;
        let catchBody: string[] = [];
        if (/^catch\s*\{/i.test(tryBlock.trailing)) {
          const cb = this.collectBraceBlock(lines, i, tryBlock.trailing);
          catchBody = cb.body;
          i = cb.nextIndex;
        } else if (i < lines.length && /^catch\s*\{/i.test(lines[i].trim())) {
          const cb = this.collectBraceBlock(lines, i + 1, lines[i].trim());
          catchBody = cb.body;
          i = cb.nextIndex;
        }
        const tryRes = this.executeScript(tryBlock.body.join('\n'));
        if (tryRes.exitCode !== 0) {
          this.vars.set('$_.exception.message', tryRes.output || 'Error');
          const catchRes = this.executeScript(catchBody.join('\n'));
          if (catchRes.output) out.push(catchRes.output);
          if (catchRes.returnValue !== undefined) {
            return { output: out.join('\n'), exitCode: 0, returnValue: catchRes.returnValue };
          }
        } else {
          if (tryRes.output) out.push(tryRes.output);
          if (tryRes.returnValue !== undefined) {
            return { output: out.join('\n'), exitCode: 0, returnValue: tryRes.returnValue };
          }
        }
        continue;
      }

      // if (cond) { ... } [else { ... }]
      const ifMatch = raw.match(/^if\s*\((.+)\)\s*\{(.*)$/i);
      if (ifMatch) {
        const condExpr = ifMatch[1].trim();
        const ifBlock = this.collectBraceBlock(lines, i, raw);
        i = ifBlock.nextIndex;
        let elseBody: string[] = [];
        if (/^else\s*\{/i.test(ifBlock.trailing)) {
          const eb = this.collectBraceBlock(lines, i, ifBlock.trailing);
          elseBody = eb.body;
          i = eb.nextIndex;
        } else if (i < lines.length && /^else\s*\{/i.test(lines[i].trim())) {
          const eb = this.collectBraceBlock(lines, i + 1, lines[i].trim());
          elseBody = eb.body;
          i = eb.nextIndex;
        }
        const condOk = this.evalCondition(condExpr);
        const branch = condOk ? ifBlock.body : elseBody;
        if (branch.length > 0) {
          const brRes = this.executeScript(branch.join('\n'));
          if (brRes.output) out.push(brRes.output);
          if (brRes.exitCode !== 0) {
            return { output: out.join('\n'), exitCode: brRes.exitCode };
          }
          if (brRes.returnValue !== undefined) {
            return { output: out.join('\n'), exitCode: 0, returnValue: brRes.returnValue };
          }
        }
        continue;
      }

      // foreach ($item in expr) { ... }
      const foreachMatch = raw.match(/^foreach\s*\(\s*(\$\w+)\s+in\s+(.+)\s*\)\s*\{?(.*)$/i);
      if (foreachMatch) {
        const varName = foreachMatch[1].toLowerCase();
        const sourceExpr = foreachMatch[2].replace(/\{.*$/, '').trim();
        const restAfterBrace = foreachMatch[3]?.trim() ?? '';
        let blockLines: string[] = [];
        if (restAfterBrace.endsWith('}')) {
          blockLines = [restAfterBrace.slice(0, -1).trim()];
        } else {
          const collected = this.collectBraceBlock(lines, i, raw);
          blockLines = collected.body;
          i = collected.nextIndex;
        }
        const itemsRes = this.evalValueExpr(sourceExpr);
        const items = Array.isArray(itemsRes) ? itemsRes : itemsRes ? [itemsRes] : [];
        for (const item of items) {
          this.vars.set(varName, item);
          const subRes = this.executeScript(blockLines.join('\n'));
          if (subRes.output) out.push(subRes.output);
        }
        continue;
      }

      // Multiline [PSCustomObject]@{ ... }
      if (/^\[PSCustomObject\]@\{/i.test(raw) && !raw.includes('}')) {
        const objLines = [raw];
        while (i < lines.length && !lines[i].includes('}')) {
          objLines.push(lines[i].trim());
          i++;
        }
        if (i < lines.length) objLines.push(lines[i++].trim());
        raw = objLines.join('; ');
      }

      // return expr
      const retMatch = raw.match(/^return\s+(.+)$/i);
      if (retMatch) {
        const val = this.evalValueExpr(retMatch[1].trim());
        return { output: out.join('\n'), exitCode: 0, returnValue: val };
      }

      // throw expr
      const throwMatch = raw.match(/^throw\s+(.+)$/i);
      if (throwMatch) {
        return { output: this.stripQuotes(throwMatch[1]), exitCode: 1 };
      }

      // Multi-statement separated by ;
      const stmts = this.splitStatements(raw);
      for (const st of stmts) {
        const res = this.executeLine(st);
        if (res.output) out.push(res.output);
        if (res.exitCode !== 0) {
          return { output: out.join('\n'), exitCode: res.exitCode };
        }
      }
    }

    return { output: out.join('\n'), exitCode: 0 };
  }

  private splitStatements(line: string): string[] {
    const out: string[] = [];
    let cur = '';
    let quote: '"' | "'" | null = null;
    let brace = 0;
    for (const ch of line) {
      if (quote) {
        if (ch === quote) quote = null;
        cur += ch;
      } else if (ch === '"' || ch === "'") {
        quote = ch;
        cur += ch;
      } else if (ch === '{') {
        brace++;
        cur += ch;
      } else if (ch === '}' && brace > 0) {
        brace--;
        cur += ch;
      } else if (ch === ';' && brace === 0) {
        if (cur.trim()) out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  private evalValueExpr(expr: string): unknown {
    const clean = expr.trim();
    if (clean === '@()') return [];
    if (clean === '$true') return true;
    if (clean === '$false') return false;
    if (/^-?\d+(\.\d+)?$/.test(clean)) return Number(clean);
    if (/^@\((.+)\)$/.test(clean)) {
      const inner = clean.slice(2, -1);
      return inner.split(',').map((s) => this.stripQuotes(s.trim()));
    }
    if (/^\[PSCustomObject\]@\{/.test(clean)) {
      return this.parsePsCustomObject(clean);
    }
    if (clean.startsWith('(') && clean.endsWith(')')) {
      return this.evalValueExpr(clean.slice(1, -1));
    }
    if (/^\[bool\]\((.+)\)$/i.test(clean)) {
      const inner = clean.match(/^\[bool\]\((.+)\)$/i)![1];
      const v = this.evalValueExpr(inner);
      return Array.isArray(v) ? v.length > 0 : Boolean(v);
    }
    const evaluated = this.evalPipeline(clean);
    if (evaluated.data !== undefined) return evaluated.data;
    if (evaluated.text !== undefined) return evaluated.text;
    return this.stripQuotes(clean);
  }

  private parsePsCustomObject(expr: string): PsObject {
    const pipeIdx = expr.indexOf('}');
    const inside = expr.slice(expr.indexOf('{') + 1, pipeIdx);
    const obj: PsObject = {};
    for (const part of inside.split(';').map((s) => s.trim()).filter(Boolean)) {
      const eq = part.indexOf('=');
      if (eq < 0) continue;
      const key = part.slice(0, eq).trim();
      const rawVal = part.slice(eq + 1).trim();
      obj[key] = this.evalValueExpr(rawVal);
    }
    return obj;
  }

  private evalCondition(cond: string): boolean {
    let c = cond.trim();
    if (c.startsWith('-not ')) {
      return !this.evalCondition(c.slice(5));
    }
    const cmp = c.match(/^(.+?)\s+(-eq|-ne|-gt|-lt)\s+(.+)$/i);
    if (cmp) {
      const left = this.evalValueExpr(cmp[1]);
      const op = cmp[2].toLowerCase();
      const right = this.evalValueExpr(cmp[3]);
      if (op === '-eq') return String(left).toLowerCase() === String(right).toLowerCase();
      if (op === '-ne') return String(left).toLowerCase() !== String(right).toLowerCase();
      if (op === '-gt') return Number(left) > Number(right);
      if (op === '-lt') return Number(left) < Number(right);
    }
    const val = this.evalValueExpr(c);
    return Array.isArray(val) ? val.length > 0 : Boolean(val);
  }

  public executeLine(rawInput: string): { output: string; exitCode: number; clear?: boolean } {
    const line = rawInput.trim();
    if (!line || line.startsWith('#')) return { output: '', exitCode: 0 };

    if (/^(clear|cls|clear-host)$/i.test(line)) {
      return { output: '', exitCode: 0, clear: true };
    }

    // $var++
    const incMatch = line.match(/^(\$[a-zA-Z_:]+)\+\+$/);
    if (incMatch) {
      const key = incMatch[1].replace('$script:', '$').toLowerCase();
      this.vars.set(key, Number(this.vars.get(key) ?? 0) + 1);
      return { output: '', exitCode: 0 };
    }

    // $x += expr
    const plusEq = line.match(/^(\$\w+)\s*\+=\s*(.+)$/);
    if (plusEq) {
      const key = plusEq[1].toLowerCase();
      const rhs = this.evalValueExpr(plusEq[2]);
      const prev = this.vars.get(key);
      if (Array.isArray(prev)) {
        this.vars.set(key, [...prev, rhs]);
      } else {
        this.vars.set(key, Number(prev ?? 0) + Number(rhs ?? 0));
      }
      return { output: '', exitCode: 0 };
    }

    // Variable assignment: $x = expr
    const assignMatch = line.match(/^(\$\w+)\s*=\s*(.+)$/);
    if (assignMatch) {
      const varName = assignMatch[1].toLowerCase();
      const rhs = assignMatch[2].trim();
      const val = this.evalValueExpr(rhs);
      this.vars.set(varName, val);
      return { output: '', exitCode: 0 };
    }

    const res = this.evalPipeline(line);
    if (res.error) return { output: res.error, exitCode: 1 };
    if (res.text !== undefined) return { output: res.text, exitCode: 0 };
    if (res.data !== undefined) return { output: this.formatData(res.data), exitCode: 0 };
    return { output: '', exitCode: 0 };
  }

  private splitPipeline(cmd: string): string[] {
    const stages: string[] = [];
    let current = '';
    let inSingle = false;
    let inDouble = false;
    let braceDepth = 0;

    for (let i = 0; i < cmd.length; i++) {
      const ch = cmd[i];
      if (ch === "'" && !inDouble) inSingle = !inSingle;
      else if (ch === '"' && !inSingle) inDouble = !inDouble;
      else if (ch === '{' && !inSingle && !inDouble) braceDepth++;
      else if (ch === '}' && !inSingle && !inDouble && braceDepth > 0) braceDepth--;

      if (ch === '|' && !inSingle && !inDouble && braceDepth === 0) {
        stages.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    if (current.trim()) stages.push(current.trim());
    return stages;
  }

  private evalPipeline(cmd: string): { data?: unknown; text?: string; error?: string } {
    const stages = this.splitPipeline(cmd);
    let currentData: unknown = undefined;
    let lastText: string | undefined = undefined;

    for (const stage of stages) {
      const res = this.evalStage(stage, currentData);
      if (res.error) return { error: res.error };
      currentData = res.data;
      lastText = res.text;
    }

    return { data: currentData, text: lastText };
  }

  private tokenizeArgs(input: string): string[] {
    const tokens: string[] = [];
    let curr = '';
    let quote: '"' | "'" | null = null;
    let braceDepth = 0;
    let parenDepth = 0;

    for (let i = 0; i < input.length; i++) {
      const ch = input[i];
      if (quote) {
        if (ch === quote) quote = null;
        else curr += ch;
        continue;
      }
      if (ch === '{') braceDepth++;
      else if (ch === '}' && braceDepth > 0) braceDepth--;
      else if (ch === '(') parenDepth++;
      else if (ch === ')' && parenDepth > 0) parenDepth--;

      if (braceDepth === 0 && parenDepth === 0 && (ch === '"' || ch === "'")) {
        quote = ch;
        continue;
      }
      if (braceDepth === 0 && parenDepth === 0 && /\s/.test(ch)) {
        if (curr) {
          tokens.push(curr);
          curr = '';
        }
        continue;
      }
      curr += ch;
    }
    if (curr) tokens.push(curr);
    return tokens;
  }

  private getNamedArg(tokens: string[], names: string[]): string | undefined {
    for (let i = 0; i < tokens.length; i++) {
      const low = tokens[i].toLowerCase();
      if (names.some((n) => `-${n.toLowerCase()}` === low)) {
        return tokens[i + 1];
      }
    }
    return undefined;
  }

  private getPositionalArgs(tokens: string[], flagValueNames: string[] = []): string[] {
    const pos: string[] = [];
    for (let i = 1; i < tokens.length; i++) {
      const tok = tokens[i];
      if (tok.startsWith('-')) {
        if (flagValueNames.some((n) => `-${n.toLowerCase()}` === tok.toLowerCase())) i++;
        continue;
      }
      pos.push(tok);
    }
    return pos;
  }

  private stripQuotes(s: string): string {
    if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
      return s.slice(1, -1);
    }
    return s;
  }

  private expandString(s: string): string {
    return s.replace(/\$(\w+(?:\.\w+)?)/g, (_m, expr: string) => {
      const [varRoot, prop] = expr.split('.');
      const val = this.vars.get(`$${varRoot.toLowerCase()}`);
      if (val === undefined) return `$${expr}`;
      if (prop && typeof val === 'object' && val !== null) {
        const obj = val as PsObject;
        const key = Object.keys(obj).find((k) => k.toLowerCase() === prop.toLowerCase());
        return String(key ? obj[key] : '');
      }
      return String(val);
    });
  }

  private evalStage(
    stage: string,
    pipelineInput: unknown
  ): { data?: unknown; text?: string; error?: string } {
    const redirMatch = stage.match(/^(.*?)\s*(>>?)\s*([^\s|]+)$/);
    if (redirMatch && !stage.trim().startsWith('{')) {
      const inner = redirMatch[1].trim();
      const op = redirMatch[2];
      const target = this.stripQuotes(redirMatch[3]);
      const innerRes = this.evalStage(inner, pipelineInput);
      if (innerRes.error) return innerRes;
      const content =
        innerRes.text !== undefined
          ? innerRes.text
          : innerRes.data !== undefined
            ? this.formatData(innerRes.data)
            : '';
      const prev = op === '>>' ? (this.getFileContent(target) ?? '') : '';
      this.setFile(target, prev ? `${prev}\n${content}` : content);
      return { text: '' };
    }

    if (/^\[PSCustomObject\]@\{/.test(stage.trim())) {
      return { data: this.parsePsCustomObject(stage.trim()) };
    }

    const rawTokens = this.tokenizeArgs(stage);
    if (rawTokens.length === 0) return { data: pipelineInput };

    const cmd = rawTokens[0].toLowerCase();

    // User-defined PowerShell function call
    if (this.functions.has(cmd)) {
      const fn = this.functions.get(cmd)!;
      const tokens = rawTokens.map((t, idx) => {
        if (idx === 0) return t;
        if (t.startsWith('(') && t.endsWith(')')) {
          const innerVal = this.evalValueExpr(t.slice(1, -1));
          return typeof innerVal === 'boolean' ? (innerVal ? '$true' : '$false') : String(innerVal ?? '');
        }
        return this.expandString(t);
      });
      for (let i = 0; i < fn.params.length; i++) {
        const paramName = fn.params[i].slice(1);
        const val = this.getNamedArg(tokens, [paramName]) ?? this.getPositionalArgs(tokens)[i];
        if (val !== undefined) this.vars.set(fn.params[i], val);
      }
      const res = this.executeScript(fn.body);
      if (res.exitCode !== 0) return { error: res.output };
      return { data: res.returnValue, text: res.output || undefined };
    }

    if (cmd.startsWith('$') && rawTokens.length === 1) {
      const [root, prop] = cmd.slice(1).split('.');
      const val = this.vars.get(`$${root}`);
      if (prop && typeof val === 'object' && val !== null) {
        const obj = val as PsObject;
        const key = Object.keys(obj).find((k) => k.toLowerCase() === prop.toLowerCase());
        const pVal = key ? obj[key] : undefined;
        return { data: pVal, text: String(pVal ?? '') };
      }
      return { data: val };
    }

    const tokens = rawTokens.map((tok, idx) => {
      if (idx === 0 || tok.trim().startsWith('{')) return tok;
      if (tok.startsWith('(') && tok.endsWith(')')) {
        const innerVal = this.evalValueExpr(tok.slice(1, -1));
        return typeof innerVal === 'boolean' ? (innerVal ? '$true' : '$false') : String(innerVal ?? '');
      }
      return this.expandString(tok);
    });

    switch (cmd) {
      case 'out-null':
        return { text: '' };
      case 'get-location':
      case 'pwd':
        return { text: this.cwd, data: [{ Path: this.cwd }] };
      case 'set-location':
      case 'cd': {
        const target = tokens[1] ?? 'C:\\Users\\Admin';
        const key = this.norm(target);
        const node = this.nodes.get(key);
        if (!node || !node.isDir) return { error: `Set-Location : No existe '${target}'.` };
        this.cwd = this.displayPath(key);
        return { text: '' };
      }
      case 'get-childitem':
      case 'dir':
      case 'ls': {
        const target = tokens[1] ? this.norm(tokens[1]) : this.norm(this.cwd);
        const targetNode = this.nodes.get(target);
        if (!targetNode || !targetNode.isDir) return { error: `Get-ChildItem : No existe '${tokens[1] ?? this.cwd}'.` };
        const prefix = target.endsWith('\\') ? target : `${target}\\`;
        const items: PsObject[] = [];
        for (const [k, node] of this.nodes.entries()) {
          if (k === target || !k.startsWith(prefix)) continue;
          const rest = k.slice(prefix.length);
          if (!rest.includes('\\')) {
            items.push({ Mode: node.isDir ? 'd-----' : '-a----', Name: node.name, FullName: k, Length: node.isDir ? 0 : (node.content ?? '').length });
          }
        }
        return { data: items };
      }
      case 'mkdir':
      case 'new-item': {
        const itemType = (this.getNamedArg(tokens, ['ItemType']) ?? (cmd === 'mkdir' ? 'Directory' : 'File')).toLowerCase();
        const pathArg = this.getNamedArg(tokens, ['Path', 'Name']) ?? this.getPositionalArgs(tokens, ['ItemType', 'Value'])[0];
        const valueArg = this.getNamedArg(tokens, ['Value']) ?? '';
        if (!pathArg) return { error: 'New-Item : Falta la ruta.' };
        if (itemType.startsWith('dir')) this.ensureDir(pathArg);
        else this.setFile(pathArg, valueArg);
        return { data: [{ FullName: this.displayPath(pathArg), Type: itemType }] };
      }
      case 'get-content':
      case 'cat':
      case 'type': {
        const pathArg = this.getNamedArg(tokens, ['Path']) ?? tokens[1];
        if (!pathArg) return { error: 'Get-Content : Falta -Path.' };
        const content = this.getFileContent(pathArg);
        if (content === undefined) return { error: `Get-Content : No existe '${pathArg}'.` };
        return { data: content.split(/\r?\n/), text: content };
      }
      case 'set-content':
      case 'add-content': {
        const pathArg = this.getNamedArg(tokens, ['Path']) ?? this.getPositionalArgs(tokens, ['Value'])[0];
        const valArg = this.getNamedArg(tokens, ['Value']) ?? this.getPositionalArgs(tokens, ['Path'])[1];
        const rawText = valArg !== undefined ? valArg : pipelineInput !== undefined ? this.formatData(pipelineInput) : '';
        if (!pathArg) return { error: `${tokens[0]} : Falta -Path.` };
        if (cmd === 'add-content') {
          const prev = this.getFileContent(pathArg) ?? '';
          this.setFile(pathArg, prev ? `${prev}\n${rawText}` : rawText);
        } else {
          this.setFile(pathArg, rawText);
        }
        return { text: '' };
      }
      case 'import-csv': {
        const pathArg = this.getNamedArg(tokens, ['Path']) ?? tokens[1];
        const content = pathArg ? this.getFileContent(pathArg) : undefined;
        if (content === undefined) return { error: `Import-Csv : No existe '${pathArg}'.` };
        const lines = content.split(/\r?\n/).filter(Boolean);
        if (lines.length < 2) return { data: [] };
        const headers = lines[0].split(',').map((h) => h.trim());
        const rows = lines.slice(1).map((l) => {
          const cols = l.split(',');
          const obj: PsObject = {};
          headers.forEach((h, idx) => (obj[h] = (cols[idx] ?? '').trim()));
          return obj;
        });
        return { data: rows };
      }
      case 'convertto-json': {
        const json = JSON.stringify(pipelineInput ?? {}, null, 2);
        return { data: json, text: json };
      }
      case 'test-path': {
        const exists = tokens[1] ? this.nodes.has(this.norm(tokens[1])) : false;
        return { data: exists, text: exists ? 'True' : 'False' };
      }
      case 'get-service': {
        const nameArg = this.getNamedArg(tokens, ['Name']) ?? this.getPositionalArgs(tokens)[0];
        const list = nameArg ? this.services.filter((s) => this.wildcardMatch(s.Name, nameArg)) : [...this.services];
        if (nameArg && list.length === 1) return { data: { ...list[0] } };
        return { data: list.map((s) => ({ ...s })) };
      }
      case 'start-service':
      case 'stop-service':
      case 'restart-service': {
        const nameArg = this.getNamedArg(tokens, ['Name']) ?? this.getPositionalArgs(tokens, ['ErrorAction'])[0];
        const targets = nameArg
          ? this.services.filter((s) => this.wildcardMatch(s.Name, nameArg))
          : Array.isArray(pipelineInput)
            ? this.services.filter((s) =>
                (pipelineInput as PsObject[]).some((p) => String(p.Name ?? '').toLowerCase() === s.Name.toLowerCase())
              )
            : [];
        if (targets.length === 0) return { error: `${tokens[0]} : Servicio '${nameArg}' no encontrado.` };
        for (const svc of targets) {
          if (cmd !== 'stop-service' && svc.StartType === 'Disabled') {
            return { error: `Start-Service : El servicio '${svc.Name}' está deshabilitado.` };
          }
          svc.Status = cmd === 'stop-service' ? 'Stopped' : 'Running';
        }
        return { text: '' };
      }
      case 'set-service': {
        const nameArg = this.getNamedArg(tokens, ['Name']) ?? this.getPositionalArgs(tokens, ['StartupType'])[0];
        const startup = this.getNamedArg(tokens, ['StartupType']);
        const svc = this.services.find((s) => s.Name.toLowerCase() === (nameArg ?? '').toLowerCase());
        if (!svc || !startup) return { error: `Set-Service : Parámetros inválidos.` };
        if (/^automatic$/i.test(startup)) svc.StartType = 'Automatic';
        else if (/^manual$/i.test(startup)) svc.StartType = 'Manual';
        else if (/^disabled$/i.test(startup)) svc.StartType = 'Disabled';
        return { text: '' };
      }
      case 'get-localuser': {
        const nameArg = this.getNamedArg(tokens, ['Name']) ?? this.getPositionalArgs(tokens)[0];
        const list = nameArg ? this.users.filter((u) => this.wildcardMatch(u.Name, nameArg)) : [...this.users];
        return { data: list.map((u) => ({ Name: u.Name, Enabled: u.Enabled, Description: u.Description })) };
      }
      case 'new-localuser': {
        const nameArg = this.getNamedArg(tokens, ['Name']) ?? this.getPositionalArgs(tokens, ['Description'])[0];
        const desc = this.getNamedArg(tokens, ['Description']) ?? 'Usuario local';
        if (!nameArg) return { error: 'New-LocalUser : Falta -Name.' };
        if (this.users.some((u) => u.Name.toLowerCase() === nameArg.toLowerCase())) {
          return { error: `New-LocalUser : '${nameArg}' ya existe.` };
        }
        const user: LocalUser = { Name: nameArg, Enabled: true, Description: desc, Groups: ['Users'] };
        this.users.push(user);
        this.groups.get('Users')?.push(nameArg);
        return { data: [{ Name: user.Name, Enabled: user.Enabled, Description: user.Description }] };
      }
      case 'disable-localuser':
      case 'enable-localuser': {
        const nameArg = this.getNamedArg(tokens, ['Name']) ?? this.getPositionalArgs(tokens)[0];
        const user = this.users.find((u) => u.Name.toLowerCase() === (nameArg ?? '').toLowerCase());
        if (!user) return { error: `${tokens[0]} : Usuario '${nameArg}' no encontrado.` };
        user.Enabled = cmd === 'enable-localuser';
        return { text: '' };
      }
      case 'get-localgroup':
        return { data: Array.from(this.groups.entries()).map(([Name, Members]) => ({ Name, Members: Members.join(', ') })) };
      case 'add-localgroupmember': {
        const groupName = this.getNamedArg(tokens, ['Group']);
        const memberName = this.getNamedArg(tokens, ['Member']);
        const gk = Array.from(this.groups.keys()).find((g) => g.toLowerCase() === (groupName ?? '').toLowerCase());
        const user = this.users.find((u) => u.Name.toLowerCase() === (memberName ?? '').toLowerCase());
        if (!gk || !user) return { error: 'Add-LocalGroupMember : Grupo o usuario no encontrado.' };
        const members = this.groups.get(gk)!;
        if (!members.includes(user.Name)) members.push(user.Name);
        if (!user.Groups.includes(gk)) user.Groups.push(gk);
        return { text: '' };
      }
      case 'get-acl': {
        const pathArg = this.getNamedArg(tokens, ['Path']) ?? tokens[1] ?? this.cwd;
        const node = this.nodes.get(this.norm(pathArg));
        if (!node) return { error: `Get-Acl : No existe '${pathArg}'.` };
        return { data: node.acl.map((a) => ({ Path: this.displayPath(pathArg), IdentityReference: a.identity, AccessControlType: a.type, FileSystemRights: a.rights })) };
      }
      case 'icacls': {
        const pathArg = tokens[1];
        const node = pathArg ? this.nodes.get(this.norm(pathArg)) : undefined;
        if (!node) return { error: `icacls : No se encuentra '${pathArg}'.` };
        if (tokens.length === 2) {
          return { text: node.acl.map((a) => `${this.displayPath(pathArg)} ${a.identity}:(${a.rights})`).join('\n') };
        }
        for (let i = 2; i < tokens.length; i++) {
          const t = tokens[i].toLowerCase();
          if (t === '/grant' && tokens[i + 1]) {
            const [id, rightRaw] = tokens[++i].split(':');
            node.acl = node.acl.filter((a) => a.identity.toLowerCase() !== id.toLowerCase());
            node.acl.push({ identity: id, rights: this.mapIcaclsRight(rightRaw), type: 'Allow' });
          } else if (t === '/remove' && tokens[i + 1]) {
            const id = tokens[++i];
            node.acl = node.acl.filter((a) => a.identity.toLowerCase() !== id.toLowerCase());
          }
        }
        return { text: `archivo procesado: ${this.displayPath(pathArg)}` };
      }
      case 'get-eventlog': {
        const logName = this.getNamedArg(tokens, ['LogName']) ?? 'System';
        const entryType = this.getNamedArg(tokens, ['EntryType']);
        let items = this.events.filter((e) => e.LogName.toLowerCase() === logName.toLowerCase());
        if (entryType) items = items.filter((e) => e.EntryType.toLowerCase() === entryType.toLowerCase());
        return { data: items };
      }
      case 'get-smbshare':
        return { data: this.shares.map((s) => ({ Name: s.Name, Path: s.Path, FullAccess: s.FullAccess.join(', '), ReadAccess: s.ReadAccess.join(', ') })) };
      case 'new-smbshare': {
        const name = this.getNamedArg(tokens, ['Name']);
        const pathArg = this.getNamedArg(tokens, ['Path']);
        const full = this.getNamedArg(tokens, ['FullAccess']);
        const read = this.getNamedArg(tokens, ['ReadAccess']);
        if (!name || !pathArg || !this.nodes.has(this.norm(pathArg))) {
          return { error: `New-SmbShare : Ruta o nombre inválido.` };
        }
        const share: SmbShare = {
          Name: name,
          Path: this.displayPath(pathArg),
          FullAccess: full ? [full] : [],
          ReadAccess: read ? [read] : [],
        };
        this.shares.push(share);
        return { data: [share] };
      }
      case 'get-netfirewallrule': {
        const name = this.getNamedArg(tokens, ['DisplayName']) ?? this.getPositionalArgs(tokens)[0];
        const list = name ? this.firewallRules.filter((r) => this.wildcardMatch(r.DisplayName, name)) : this.firewallRules;
        if (name && list.length === 1) return { data: { ...list[0] } };
        return { data: list };
      }
      case 'new-netfirewallrule': {
        const display = this.getNamedArg(tokens, ['DisplayName']);
        if (!display) return { error: 'New-NetFirewallRule : Falta -DisplayName.' };
        const rule: FirewallRule = {
          DisplayName: display,
          Enabled: 'True',
          Direction: (this.getNamedArg(tokens, ['Direction']) as FirewallRule['Direction']) ?? 'Inbound',
          Protocol: (this.getNamedArg(tokens, ['Protocol']) as FirewallRule['Protocol']) ?? 'TCP',
          LocalPort: this.getNamedArg(tokens, ['LocalPort']) ?? 'Any',
          Action: (this.getNamedArg(tokens, ['Action']) as FirewallRule['Action']) ?? 'Allow',
        };
        this.firewallRules = this.firewallRules.filter((r) => r.DisplayName.toLowerCase() !== display.toLowerCase());
        this.firewallRules.push(rule);
        return { data: [rule] };
      }
      case 'disable-netfirewallrule':
      case 'enable-netfirewallrule': {
        const display = this.getNamedArg(tokens, ['DisplayName']) ?? this.getPositionalArgs(tokens)[0];
        const rule = this.firewallRules.find((r) => r.DisplayName.toLowerCase() === (display ?? '').toLowerCase());
        if (!rule) return { error: `Regla '${display}' no encontrada.` };
        rule.Enabled = cmd.startsWith('enable') ? 'True' : 'False';
        return { text: '' };
      }
      case 'get-scheduledtask':
        return { data: this.scheduledTasks };
      case 'register-scheduledtask': {
        const name = this.getNamedArg(tokens, ['TaskName']);
        if (!name) return { error: 'Register-ScheduledTask : Falta -TaskName.' };
        const task: ScheduledTask = {
          TaskName: name,
          State: 'Ready',
          Execute: this.getNamedArg(tokens, ['Execute']) ?? 'pwsh',
          Schedule: this.getNamedArg(tokens, ['Schedule']) ?? 'Daily',
        };
        this.scheduledTasks = this.scheduledTasks.filter((t) => t.TaskName.toLowerCase() !== name.toLowerCase());
        this.scheduledTasks.push(task);
        return { data: [task] };
      }
      case 'get-adorganizationalunit':
        return { data: this.adOUs };
      case 'new-adorganizationalunit': {
        const name = this.getNamedArg(tokens, ['Name']);
        const p = this.getNamedArg(tokens, ['Path']) ?? 'DC=corp,DC=local';
        if (!name) return { error: 'New-ADOrganizationalUnit : Falta -Name.' };
        const ou: AdOu = { Name: name, DistinguishedName: `OU=${name},${p}` };
        this.adOUs.push(ou);
        return { data: [ou] };
      }
      case 'get-aduser': {
        const id = this.getNamedArg(tokens, ['Identity']) ?? this.getPositionalArgs(tokens)[0];
        const list = id ? this.adUsers.filter((u) => u.SamAccountName.toLowerCase() === id.toLowerCase()) : this.adUsers;
        return { data: list };
      }
      case 'new-aduser': {
        const name = this.getNamedArg(tokens, ['Name']);
        const sam = this.getNamedArg(tokens, ['SamAccountName']) ?? name;
        const pathArg = this.getNamedArg(tokens, ['Path']) ?? 'CN=Users,DC=corp,DC=local';
        if (!name || !sam) return { error: 'New-ADUser : Falta -Name.' };
        const u: AdUser = { SamAccountName: sam, Name: name, Enabled: true, Path: pathArg, Department: 'General' };
        this.adUsers.push(u);
        return { data: [u] };
      }
      case 'disable-adaccount':
      case 'enable-adaccount': {
        const id = this.getNamedArg(tokens, ['Identity']) ?? this.getPositionalArgs(tokens)[0];
        const u = this.adUsers.find((x) => x.SamAccountName.toLowerCase() === (id ?? '').toLowerCase());
        if (!u) return { error: `Cuenta AD '${id}' no encontrada.` };
        u.Enabled = cmd.startsWith('enable');
        return { text: '' };
      }
      case 'get-adgroup':
        return { data: Array.from(this.adGroups.entries()).map(([Name, Members]) => ({ Name, Members: Members.join(', ') })) };
      case 'add-adgroupmember': {
        const id = this.getNamedArg(tokens, ['Identity']);
        const member = this.getNamedArg(tokens, ['Members']);
        const members = id ? this.adGroups.get(id) : undefined;
        if (!members || !member) return { error: 'Add-ADGroupMember : Grupo o miembro inválido.' };
        if (!members.includes(member)) members.push(member);
        return { text: '' };
      }
      case 'get-gpo':
        return { data: this.gpos.map((g) => ({ DisplayName: g.DisplayName, GpoStatus: g.GpoStatus, LinkedTo: g.LinkedTo.join('; ') })) };
      case 'new-gpo': {
        const name = this.getNamedArg(tokens, ['Name']);
        if (!name) return { error: 'New-GPO : Falta -Name.' };
        const g: GpoItem = { DisplayName: name, LinkedTo: [], GpoStatus: 'AllSettingsEnabled' };
        this.gpos.push(g);
        return { data: [g] };
      }
      case 'new-gplink': {
        const name = this.getNamedArg(tokens, ['Name']);
        const target = this.getNamedArg(tokens, ['Target']);
        const g = this.gpos.find((x) => x.DisplayName.toLowerCase() === (name ?? '').toLowerCase());
        if (!g || !target) return { error: 'New-GPLink : GPO o Target inválido.' };
        if (!g.LinkedTo.includes(target)) g.LinkedTo.push(target);
        return { data: [g] };
      }
      case 'where-object':
      case 'where':
      case '?': {
        const list = Array.isArray(pipelineInput) ? (pipelineInput as PsObject[]) : [];
        const block = stage.slice(stage.indexOf('{') + 1, stage.lastIndexOf('}')).trim();
        const cond = block.match(/\$_\.(\w+)\s+(-eq|-ne|-like|-match|-gt|-lt)\s+['"]?([^'"]+)['"]?/i);
        if (!cond) return { error: 'Where-Object : Usa { $_.Propiedad -eq "Valor" }.' };
        const [, prop, op, expected] = cond;
        return {
          data: list.filter((item) => {
            const val = String(item[prop] ?? '');
            if (op.toLowerCase() === '-eq') return val.toLowerCase() === expected.toLowerCase();
            if (op.toLowerCase() === '-ne') return val.toLowerCase() !== expected.toLowerCase();
            if (op.toLowerCase() === '-like') return this.wildcardMatch(val, expected);
            return new RegExp(expected, 'i').test(val);
          }),
        };
      }
      case 'select-object':
      case 'select': {
        const list = Array.isArray(pipelineInput) ? (pipelineInput as PsObject[]) : [];
        const propArg = this.getNamedArg(tokens, ['Property']) ?? this.getPositionalArgs(tokens)[0];
        if (!propArg) return { data: list };
        const props = propArg.split(',').map((p) => p.trim()).filter(Boolean);
        return {
          data: list.map((item) => {
            const projected: PsObject = {};
            for (const p of props) {
              const mk = Object.keys(item).find((k) => k.toLowerCase() === p.toLowerCase());
              projected[mk ?? p] = mk ? item[mk] : undefined;
            }
            return projected;
          }),
        };
      }
      case 'sort-object':
      case 'sort': {
        const list = Array.isArray(pipelineInput) ? [...(pipelineInput as unknown[])] : [];
        const propArg = this.getNamedArg(tokens, ['Property']) ?? this.getPositionalArgs(tokens)[0];
        const desc = tokens.some((t) => t.toLowerCase() === '-descending');
        list.sort((a, b) => {
          const av = propArg && typeof a === 'object' && a !== null ? String((a as PsObject)[propArg] ?? '') : String(a ?? '');
          const bv = propArg && typeof b === 'object' && b !== null ? String((b as PsObject)[propArg] ?? '') : String(b ?? '');
          return desc ? bv.localeCompare(av) : av.localeCompare(bv);
        });
        return { data: list };
      }
      case 'measure-object':
      case 'measure': {
        const list = Array.isArray(pipelineInput) ? (pipelineInput as unknown[]) : [];
        return { data: [{ Count: list.length }] };
      }
      case 'write-output':
      case 'write-host':
      case 'echo':
        return { text: tokens.slice(1).join(' '), data: tokens.slice(1).join(' ') };
      case 'copy-item':
      case 'cp': {
        const src = this.getNamedArg(tokens, ['Path']) ?? this.getPositionalArgs(tokens, ['Destination'])[0];
        const dst = this.getNamedArg(tokens, ['Destination']) ?? this.getPositionalArgs(tokens, ['Path'])[1];
        if (!src || !dst) return { error: `${tokens[0]} : Faltan rutas origen/destino.` };
        const srcNode = this.nodes.get(this.norm(src));
        if (!srcNode || srcNode.isDir) return { error: `${tokens[0]} : Archivo origen '${src}' no encontrado.` };
        const dstNorm = this.norm(dst);
        const dstNode = this.nodes.get(dstNorm);
        const finalPath = dstNode?.isDir ? `${dstNorm}\\${src.split('\\').pop()}` : dstNorm;
        this.setFile(finalPath, srcNode.content ?? '', srcNode.acl);
        return { text: '' };
      }
      case 'remove-item':
      case 'del':
      case 'rm': {
        const target = this.getNamedArg(tokens, ['Path']) ?? this.getPositionalArgs(tokens)[0];
        if (!target) return { error: `${tokens[0]} : Falta -Path.` };
        const n = this.norm(target);
        if (!this.nodes.has(n)) return { error: `${tokens[0]} : No existe '${target}'.` };
        for (const k of Array.from(this.nodes.keys())) {
          if (k === n || k.startsWith(`${n}\\`)) this.nodes.delete(k);
        }
        return { text: '' };
      }
      case 'get-computerinfo':
      case 'systeminfo':
        return {
          data: {
            CsName: 'WIN-SRV01',
            OsName: 'Microsoft Windows 11 Enterprise',
            OsBuildNumber: '22631',
            CsDomain: 'corp.local',
            CsTotalPhysicalMemoryGB: 16,
          },
        };
      case 'get-volume':
      case 'get-psdrive':
        return {
          data: [
            { DriveLetter: 'C', FileSystem: 'NTFS', SizeGB: 120, SizeRemainingGB: 42, HealthStatus: 'Healthy' },
            { DriveLetter: 'D', FileSystem: 'NTFS', SizeGB: 250, SizeRemainingGB: 190, HealthStatus: 'Healthy' },
          ],
        };
      case 'ipconfig': {
        const wifiText = this.connectedWifi
          ? `\n\nAdaptador de LAN inalámbrica Wi-Fi (${this.connectedWifi}):\n   Dirección IPv4. . . . . . . . . . : 192.168.50.30\n   Máscara de subred . . . . . . . . : 255.255.255.0\n   Puerta de enlace predeterminada . : 192.168.50.1`
          : '';
        return {
          text: `Configuración IP de Windows\n\nAdaptador de Ethernet Ethernet0:\n   Sufijo DNS específico para la conexión. . : corp.local\n   Dirección IPv4. . . . . . . . . . . . . . : 192.168.10.25\n   Máscara de subred . . . . . . . . . . . . : 255.255.255.0\n   Puerta de enlace predeterminada . . . . . : 192.168.10.1\n   Servidores DNS. . . . . . . . . . . . . . : 192.168.10.10${wifiText}`,
        };
      }
      case 'get-netipaddress':
        return {
          data: [
            { InterfaceAlias: 'Ethernet0', AddressFamily: 'IPv4', IPAddress: '192.168.10.25', PrefixLength: 24 },
            ...(this.connectedWifi
              ? [{ InterfaceAlias: 'Wi-Fi', AddressFamily: 'IPv4', IPAddress: '192.168.50.30', PrefixLength: 24 }]
              : []),
          ],
        };
      case 'test-connection': {
        const dest = this.getNamedArg(tokens, ['ComputerName', 'TargetName']) ?? this.getPositionalArgs(tokens)[0] ?? 'localhost';
        const ipMap: Record<string, string> = {
          localhost: '127.0.0.1',
          '127.0.0.1': '127.0.0.1',
          'dc01.corp.local': '192.168.10.10',
          'intranet.corp.local': '192.168.10.50',
          '192.168.10.1': '192.168.10.1',
        };
        const ip = ipMap[dest.toLowerCase()];
        if (!ip) return { error: `Test-Connection : Error al probar conexión con '${dest}'.` };
        return {
          data: [{ Source: 'WIN-SRV01', Destination: dest, IPV4Address: ip, LatencyMs: 2, Status: 'Success' }],
        };
      }
      case 'resolve-dnsname': {
        const name = this.getNamedArg(tokens, ['Name']) ?? this.getPositionalArgs(tokens)[0] ?? 'dc01.corp.local';
        const dnsMap: Record<string, string> = {
          'dc01.corp.local': '192.168.10.10',
          'intranet.corp.local': '192.168.10.50',
          'intune.microsoft.com': '52.168.117.170',
        };
        const ip = dnsMap[name.toLowerCase()] ?? '192.168.10.99';
        return { data: [{ Name: name, Type: 'A', TTL: 1200, Section: 'Answer', IPAddress: ip }] };
      }
      case 'netsh': {
        const joined = tokens.slice(1).join(' ').toLowerCase();
        if (joined.includes('wlan') && joined.includes('show') && joined.includes('networks')) {
          return {
            text: [
              'Nombre de interfaz : Wi-Fi',
              `Actualmente hay ${this.wifiNetworks.length} redes visibles.`,
              ...this.wifiNetworks.map(
                (ssid, i) => `SSID ${i + 1} : ${ssid}\n    Tipo de red : Infraestructura\n    Autenticación : WPA2-Personal`
              ),
            ].join('\n\n'),
          };
        }
        if (joined.includes('wlan') && joined.includes('connect')) {
          const nameTok = tokens.find((t) => /^name=/i.test(t));
          const ssid = nameTok ? nameTok.split('=').slice(1).join('=') : this.getPositionalArgs(tokens).pop();
          const matched = this.wifiNetworks.find((w) => w.toLowerCase() === (ssid ?? '').toLowerCase());
          if (!matched) return { error: `No se encuentra el perfil o red inalámbrica '${ssid}'.` };
          this.connectedWifi = matched;
          return { text: `La solicitud de conexión se realizó correctamente para '${matched}'.` };
        }
        if (joined.includes('wlan') && joined.includes('interfaces')) {
          return {
            text: this.connectedWifi
              ? `Nombre : Wi-Fi\nEstado : connected\nSSID   : ${this.connectedWifi}`
              : `Nombre : Wi-Fi\nEstado : disconnected`,
          };
        }
        if (joined.includes('advfirewall')) {
          return {
            text: 'Perfil de dominio: Estado ACTIVO\nPerfil privado: Estado ACTIVO\nPerfil público: Estado ACTIVO',
          };
        }
        return { text: 'netsh> comando ejecutado' };
      }
      case 'get-process': {
        const name = this.getNamedArg(tokens, ['Name']) ?? this.getPositionalArgs(tokens)[0];
        const list = name ? this.processes.filter((p) => this.wildcardMatch(p.ProcessName, name)) : this.processes;
        return { data: list };
      }
      case 'stop-process': {
        const name = this.getNamedArg(tokens, ['Name']);
        const idStr = this.getNamedArg(tokens, ['Id']);
        const before = this.processes.length;
        if (name) {
          this.processes = this.processes.filter((p) => !this.wildcardMatch(p.ProcessName, name));
        } else if (idStr) {
          const pid = Number(idStr);
          this.processes = this.processes.filter((p) => p.Id !== pid);
        } else {
          return { error: 'Stop-Process : Especifica -Name o -Id.' };
        }
        if (this.processes.length === before) return { error: 'Stop-Process : Proceso no encontrado.' };
        return { text: '' };
      }
      case 'get-itemproperty': {
        const pathArg = this.getNamedArg(tokens, ['Path']) ?? this.getPositionalArgs(tokens)[0] ?? '';
        const key = pathArg.toLowerCase();
        const entry = this.registry.get(key);
        if (!entry) return { error: `Get-ItemProperty : Clave '${pathArg}' no encontrada.` };
        return { data: { PSPath: pathArg, ...entry } };
      }
      case 'set-itemproperty':
      case 'new-itemproperty': {
        const pathArg = this.getNamedArg(tokens, ['Path']);
        const propName = this.getNamedArg(tokens, ['Name']);
        const valRaw = this.getNamedArg(tokens, ['Value']);
        if (!pathArg || !propName || valRaw === undefined) {
          return { error: `${tokens[0]} : Faltan -Path, -Name o -Value.` };
        }
        const key = pathArg.toLowerCase();
        const current = this.registry.get(key) ?? {};
        const coerced: string | number = /^\d+$/.test(valRaw) ? Number(valRaw) : valRaw;
        this.registry.set(key, { ...current, [propName]: coerced });
        return { text: '' };
      }
      case 'enable-psremoting': {
        const winrm = this.services.find((s) => s.Name.toLowerCase() === 'winrm');
        if (winrm) {
          winrm.StartType = 'Automatic';
          winrm.Status = 'Running';
        }
        if (!this.firewallRules.some((r) => r.LocalPort === '5985' && r.Action === 'Allow')) {
          this.firewallRules.push({
            DisplayName: 'Permitir-WinRM',
            Enabled: 'True',
            Direction: 'Inbound',
            Protocol: 'TCP',
            LocalPort: '5985',
            Action: 'Allow',
          });
        }
        return { text: 'WinRM ya está configurado para recibir solicitudes en este equipo.' };
      }
      case 'get-mpcomputerstatus':
        return { data: { ...this.defender } };
      case 'set-mppreference': {
        const disableRt = this.getNamedArg(tokens, ['DisableRealtimeMonitoring']);
        if (disableRt !== undefined) {
          this.defender.RealTimeProtectionEnabled = /^(\$false|false|0)$/i.test(disableRt);
        }
        return { text: '' };
      }
      case 'get-bitlockervolume':
        return { data: this.bitlocker.map((b) => ({ ...b })) };
      case 'enable-bitlocker': {
        const mp = (this.getNamedArg(tokens, ['MountPoint']) ?? this.getPositionalArgs(tokens)[0] ?? 'C:').toUpperCase();
        const vol = this.bitlocker.find((b) => b.MountPoint.toUpperCase() === mp);
        if (!vol) return { error: `Enable-BitLocker : Volumen '${mp}' no encontrado.` };
        vol.ProtectionStatus = 'On';
        vol.EncryptionPercentage = 100;
        return { data: [{ ...vol }] };
      }
      case 'get-localgroupmember': {
        const groupName = this.getNamedArg(tokens, ['Group']) ?? this.getPositionalArgs(tokens)[0] ?? 'Users';
        const gk = Array.from(this.groups.keys()).find((g) => g.toLowerCase() === groupName.toLowerCase());
        if (!gk) return { error: `Get-LocalGroupMember : Grupo '${groupName}' no encontrado.` };
        return { data: (this.groups.get(gk) ?? []).map((m) => ({ Name: m, ObjectClass: 'User' })) };
      }
      case 'remove-localgroupmember': {
        const groupName = this.getNamedArg(tokens, ['Group']);
        const memberName = this.getNamedArg(tokens, ['Member']);
        const gk = Array.from(this.groups.keys()).find((g) => g.toLowerCase() === (groupName ?? '').toLowerCase());
        if (!gk || !memberName) return { error: 'Remove-LocalGroupMember : Grupo o miembro inválido.' };
        this.groups.set(
          gk,
          (this.groups.get(gk) ?? []).filter((m) => m.toLowerCase() !== memberName.toLowerCase())
        );
        const u = this.users.find((x) => x.Name.toLowerCase() === memberName.toLowerCase());
        if (u) u.Groups = u.Groups.filter((g) => g.toLowerCase() !== gk.toLowerCase());
        return { text: '' };
      }
      case 'remove-localuser': {
        const nameArg = this.getNamedArg(tokens, ['Name']) ?? this.getPositionalArgs(tokens)[0];
        if (!nameArg) return { error: 'Remove-LocalUser : Falta -Name.' };
        this.users = this.users.filter((u) => u.Name.toLowerCase() !== nameArg.toLowerCase());
        for (const [gk, list] of this.groups.entries()) {
          this.groups.set(
            gk,
            list.filter((m) => m.toLowerCase() !== nameArg.toLowerCase())
          );
        }
        return { text: '' };
      }
      case 'remove-smbshare': {
        const nameArg = this.getNamedArg(tokens, ['Name']) ?? this.getPositionalArgs(tokens)[0];
        if (!nameArg) return { error: 'Remove-SmbShare : Falta -Name.' };
        this.shares = this.shares.filter((s) => s.Name.toLowerCase() !== nameArg.toLowerCase());
        return { text: '' };
      }
      case 'disable-scheduledtask':
      case 'enable-scheduledtask': {
        const taskName = this.getNamedArg(tokens, ['TaskName']) ?? this.getPositionalArgs(tokens)[0];
        const task = this.scheduledTasks.find((t) => t.TaskName.toLowerCase() === (taskName ?? '').toLowerCase());
        if (!task) return { error: `${tokens[0]} : Tarea '${taskName}' no encontrada.` };
        task.State = cmd.startsWith('enable') ? 'Ready' : 'Disabled';
        return { text: '' };
      }
      case 'new-adgroup': {
        const name = this.getNamedArg(tokens, ['Name']) ?? this.getPositionalArgs(tokens)[0];
        if (!name) return { error: 'New-ADGroup : Falta -Name.' };
        if (!this.adGroups.has(name)) this.adGroups.set(name, []);
        return { data: [{ Name: name, GroupScope: this.getNamedArg(tokens, ['GroupScope']) ?? 'Global' }] };
      }
      case 'remove-adgroupmember': {
        const id = this.getNamedArg(tokens, ['Identity']);
        const member = this.getNamedArg(tokens, ['Members']);
        const members = id ? this.adGroups.get(id) : undefined;
        if (!members || !member) return { error: 'Remove-ADGroupMember : Grupo o miembro inválido.' };
        this.adGroups.set(
          id!,
          members.filter((m) => m.toLowerCase() !== member.toLowerCase())
        );
        return { text: '' };
      }
      case 'gpupdate':
        this.gpupdateCount += 1;
        return {
          text: 'Updating policy...\nComputer Policy update has completed successfully.\nUser Policy update has completed successfully.',
        };
      case 'clear-host':
      case 'cls':
        return { text: '' };
      case 'get-help': {
        const target = tokens[1];
        if (target) {
          const entry = findPowerShellCommand(target);
          if (!entry) {
            return { text: `Get-Help : No se encontró ayuda para '${target}'. Usa Get-Command para ver cmdlets disponibles.` };
          }
          return {
            text: [
              `NOMBRE      : ${entry.cmd}`,
              `CATEGORÍA   : ${entry.category}`,
              `SINTAXIS    : ${entry.syntax}`,
              `DESCRIPCIÓN : ${entry.desc}`,
              `EJEMPLO     : ${entry.example}`,
            ].join('\n'),
          };
        }
        return {
          text: [
            'Get-Help <cmdlet> muestra sintaxis y ejemplos.',
            'Ejemplo: Get-Help Get-Service',
          ].join('\n'),
        };
      }
      case 'get-windowsautopilotinfo': {
        const outIdx = tokens.findIndex((t) => t.toLowerCase() === '-outputfile');
        const outPath = outIdx >= 0 ? tokens[outIdx + 1] : undefined;
        const csvHeader = 'Device Serial Number,Windows Product ID,Hardware Hash';
        const csvRow = 'PF3K9M12-SIM,00330-80000-00000-AA412,T0EAAAAQAgAAAA4AAAB...SIMHASH8F39';
        if (outPath) {
          const normalized = outPath.startsWith('C:') || outPath.startsWith('c:')
            ? outPath.replace(/^c:/i, 'C:')
            : `C:\\${outPath.replace(/^\\+/, '')}`;
          this.setFile(normalized, `${csvHeader}\n${csvRow}\n`);
          return { text: `Hardware Hash exportado a ${normalized} (Serial: PF3K9M12-SIM).` };
        }
        return { text: `${csvHeader}\n${csvRow}` };
      }
      case 'test-devicecompliance': {
        const defenderOk = Boolean(this.defender?.RealTimeProtectionEnabled);
        const cVol = this.bitlocker.find((b) => b.MountPoint.toUpperCase() === 'C:');
        const bitlockerOk = Boolean(cVol && cVol.ProtectionStatus === 'On' && cVol.EncryptionPercentage >= 100);
        const telnetBlocked = !this.firewallRules.some(
          (r) =>
            r.Enabled === 'True' &&
            r.Direction === 'Inbound' &&
            r.Action === 'Allow' &&
            r.LocalPort.split(',').map((p) => p.trim()).includes('23'),
        );
        const compliant = defenderOk && bitlockerOk && telnetBlocked;
        return {
          text: [
            `DeviceComplianceStatus : ${compliant ? 'Compliant' : 'NonCompliant'}`,
            `DefenderRTP            : ${defenderOk ? 'Pass' : 'Fail'}`,
            `BitLocker_C            : ${bitlockerOk ? 'Pass' : 'Fail'}`,
            `Firewall_NoTelnet23    : ${telnetBlocked ? 'Pass' : 'Fail'}`,
          ].join('\n'),
        };
      }
      case 'get-website':
        return { data: this.iisSites };
      case 'start-website': {
        const name = this.getNamedArg(tokens, ['Name']) ?? this.getPositionalArgs(tokens)[0];
        if (!name) return { text: 'Uso: Start-Website -Name <SitioIIS>' };
        const site = this.iisSites.find((s) => s.Name.toLowerCase() === name.toLowerCase());
        if (!site) return { error: `Sitio IIS '${name}' no encontrado.` };
        site.State = 'Started';
        return { text: `Sitio '${site.Name}' iniciado.` };
      }
      case 'stop-website': {
        const name = this.getNamedArg(tokens, ['Name']) ?? this.getPositionalArgs(tokens)[0];
        if (!name) return { text: 'Uso: Stop-Website -Name <SitioIIS>' };
        const site = this.iisSites.find((s) => s.Name.toLowerCase() === name.toLowerCase());
        if (!site) return { error: `Sitio IIS '${name}' no encontrado.` };
        site.State = 'Stopped';
        return { text: `Sitio '${site.Name}' detenido.` };
      }
      case 'new-website': {
        const name = this.getNamedArg(tokens, ['Name']);
        const port = Number(this.getNamedArg(tokens, ['Port']) ?? '80') || 80;
        const physicalPath = this.getNamedArg(tokens, ['PhysicalPath']) ?? 'C:\\inetpub\\wwwroot';
        const appPool = this.getNamedArg(tokens, ['ApplicationPool']) ?? 'DefaultAppPool';
        if (!name) return { text: 'Uso: New-Website -Name <Nombre> -Port <80> -PhysicalPath <Ruta> [-ApplicationPool <Pool>]' };
        if (!this.iisAppPools.some((p) => p.Name.toLowerCase() === appPool.toLowerCase())) {
          this.iisAppPools.push({ Name: appPool, State: 'Started' });
        }
        this.iisSites = this.iisSites.filter((s) => s.Name.toLowerCase() !== name.toLowerCase());
        const created = { Name: name, State: 'Started' as const, Port: port, PhysicalPath: physicalPath, AppPool: appPool };
        this.iisSites.push(created);
        return { data: created };
      }
      case 'get-webapppoolstate': {
        const name = this.getNamedArg(tokens, ['Name']) ?? this.getPositionalArgs(tokens)[0];
        const pools = name
          ? this.iisAppPools.filter((p) => p.Name.toLowerCase() === name.toLowerCase())
          : this.iisAppPools;
        return { data: pools };
      }
      case 'restart-webapppool':
      case 'start-webapppool': {
        const name = this.getNamedArg(tokens, ['Name']) ?? this.getPositionalArgs(tokens)[0];
        if (!name) return { text: 'Uso: Restart-WebAppPool -Name <Pool>' };
        const pool = this.iisAppPools.find((p) => p.Name.toLowerCase() === name.toLowerCase());
        if (!pool) return { error: `AppPool '${name}' no encontrado.` };
        pool.State = 'Started';
        return { text: `Application Pool '${pool.Name}' reiniciado (Started).` };
      }
      case 'get-dnsserverzone':
        return {
          data: this.dnsZones.map((z) => ({ ZoneName: z.ZoneName, ZoneType: z.ZoneType, RecordCount: z.Records.length })),
        };
      case 'get-dnsserverresourcerecord': {
        const zoneName = this.getNamedArg(tokens, ['ZoneName']) ?? this.dnsZones[0]?.ZoneName ?? 'corp.local';
        const zone = this.dnsZones.find((z) => z.ZoneName.toLowerCase() === zoneName.toLowerCase());
        if (!zone) return { error: `Zona DNS '${zoneName}' no encontrada.` };
        return { data: zone.Records };
      }
      case 'add-dnsserverresourcerecorda': {
        const name = this.getNamedArg(tokens, ['Name']);
        const zoneName = this.getNamedArg(tokens, ['ZoneName']) ?? 'corp.local';
        const ip = this.getNamedArg(tokens, ['IPv4Address']);
        if (!name || !ip) return { text: 'Uso: Add-DnsServerResourceRecordA -Name <host> -ZoneName <zona> -IPv4Address <IP>' };
        let zone = this.dnsZones.find((z) => z.ZoneName.toLowerCase() === zoneName.toLowerCase());
        if (!zone) {
          zone = { ZoneName: zoneName, ZoneType: 'Primary', Records: [] };
          this.dnsZones.push(zone);
        }
        zone.Records = zone.Records.filter((r) => !(r.HostName.toLowerCase() === name.toLowerCase() && r.RecordType === 'A'));
        const rec = { HostName: name, RecordType: 'A', RecordData: ip };
        zone.Records.push(rec);
        return { data: rec };
      }
      case 'get-dhcpserverv4scope':
        return { data: this.dhcpScopes };
      case 'set-dhcpserverv4scope': {
        const scopeId = this.getNamedArg(tokens, ['ScopeId']);
        if (!scopeId) return { text: 'Uso: Set-DhcpServerv4Scope -ScopeId <IP> [-State Active|Inactive] [-StartRange <IP>] [-EndRange <IP>]' };
        const scope = this.dhcpScopes.find((s) => s.ScopeId === scopeId);
        if (!scope) return { error: `Ámbito DHCP '${scopeId}' no encontrado.` };
        const st = this.getNamedArg(tokens, ['State']);
        if (st) scope.State = st.toLowerCase() === 'inactive' ? 'Inactive' : 'Active';
        const sr = this.getNamedArg(tokens, ['StartRange']);
        if (sr) scope.StartRange = sr;
        const er = this.getNamedArg(tokens, ['EndRange']);
        if (er) scope.EndRange = er;
        return { data: scope };
      }
      case 'add-dhcpserverv4scope': {
        const name = this.getNamedArg(tokens, ['Name']);
        const startRange = this.getNamedArg(tokens, ['StartRange']);
        const endRange = this.getNamedArg(tokens, ['EndRange']);
        const subnetMask = this.getNamedArg(tokens, ['SubnetMask']) ?? '255.255.255.0';
        if (!name || !startRange || !endRange) return { text: 'Uso: Add-DhcpServerv4Scope -Name <Nombre> -StartRange <IP> -EndRange <IP> -SubnetMask <Mask>' };
        const octets = startRange.split('.');
        const scopeId = octets.length === 4 ? `${octets[0]}.${octets[1]}.${octets[2]}.0` : startRange;
        const created = { ScopeId: scopeId, Name: name, StartRange: startRange, EndRange: endRange, SubnetMask: subnetMask, State: 'Active' as const };
        this.dhcpScopes.push(created);
        return { data: created };
      }
      case 'get-disk':
        return { data: this.disks };
      case 'set-disk': {
        const numRaw = this.getNamedArg(tokens, ['Number']) ?? this.getPositionalArgs(tokens)[0];
        if (numRaw === undefined) return { text: 'Uso: Set-Disk -Number <N> -IsOffline <$false|$true>' };
        const num = Number(numRaw);
        const disk = this.disks.find((d) => d.Number === num);
        if (!disk) return { error: `Disco ${num} no encontrado.` };
        const offRaw = (this.getNamedArg(tokens, ['IsOffline']) ?? '$false').toLowerCase();
        disk.OperationalStatus = offRaw === '$true' || offRaw === 'true' ? 'Offline' : 'Online';
        return { data: disk };
      }
      case 'get-mailbox':
        return { data: this.mailboxes };
      case 'new-mailbox': {
        const name = this.getNamedArg(tokens, ['Name']);
        const addr = this.getNamedArg(tokens, ['PrimarySmtpAddress']) ?? `${(name ?? 'user').toLowerCase()}@corp.local`;
        if (!name) return { text: 'Uso: New-Mailbox -Name <Nombre> -PrimarySmtpAddress <email> [-Shared]' };
        const isShared = tokens.some((t) => t.toLowerCase() === '-shared');
        const mb = { Name: name, PrimarySmtpAddress: addr, Type: (isShared ? 'Shared' : 'User') as 'User' | 'Shared', Permissions: [] };
        this.mailboxes = this.mailboxes.filter((m) => m.PrimarySmtpAddress.toLowerCase() !== addr.toLowerCase());
        this.mailboxes.push(mb);
        return { data: mb };
      }
      case 'add-mailboxpermission': {
        const identity = this.getNamedArg(tokens, ['Identity']) ?? this.getPositionalArgs(tokens)[0];
        const user = this.getNamedArg(tokens, ['User']);
        const rights = this.getNamedArg(tokens, ['AccessRights']) ?? 'FullAccess';
        if (!identity || !user) return { text: 'Uso: Add-MailboxPermission -Identity <email> -User <usuario> -AccessRights FullAccess' };
        const mb = this.mailboxes.find(
          (m) => m.Name.toLowerCase() === identity.toLowerCase() || m.PrimarySmtpAddress.toLowerCase() === identity.toLowerCase()
        );
        if (!mb) return { error: `Buzón '${identity}' no encontrado.` };
        mb.Permissions.push({ User: user, AccessRights: rights });
        return { data: { Identity: mb.PrimarySmtpAddress, User: user, AccessRights: rights } };
      }
      case 'new-transportrule': {
        const name = this.getNamedArg(tokens, ['Name']) ?? this.getPositionalArgs(tokens)[0];
        if (!name) return { text: 'Uso: New-TransportRule -Name <Regla> [-AutoForwardBlocked $true]' };
        const blockRaw = (this.getNamedArg(tokens, ['AutoForwardBlocked']) ?? '$true').toLowerCase();
        const rule = { Name: name, AutoForwardBlocked: blockRaw !== '$false' && blockRaw !== 'false', State: 'Enabled' as const };
        this.transportRules.push(rule);
        return { data: rule };
      }
      case 'get-addefaultdomainpasswordpolicy':
        return { data: [this.adPasswordPolicy] };
      case 'set-addefaultdomainpasswordpolicy': {
        const minLen = this.getNamedArg(tokens, ['MinPasswordLength']);
        const lockTh = this.getNamedArg(tokens, ['LockoutThreshold']);
        if (minLen !== undefined) this.adPasswordPolicy.MinPasswordLength = Number(minLen) || this.adPasswordPolicy.MinPasswordLength;
        if (lockTh !== undefined) this.adPasswordPolicy.LockoutThreshold = Number(lockTh);
        return { data: [this.adPasswordPolicy] };
      }
      case 'get-command':
      case 'help':
        return {
          text: [
            'Cmdlets Windows Admin Web:',
            '  Archivos/Sistema : dir, cd, mkdir, cat, Copy-Item, Remove-Item, Set-Content, Import-Csv, ConvertTo-Json, Get-ComputerInfo, Get-Volume',
            '  Red/Wi-Fi/Remoto : ipconfig, netsh (wlan), Test-Connection, Resolve-DnsName, Enable-PSRemoting, Get-SmbShare, New-SmbShare, Remove-SmbShare, New-NetFirewallRule',
            '  Procesos/Registro: Get-Process, Stop-Process, Get-Service, Start-Service, Set-Service, Get-ItemProperty, Set-ItemProperty',
            '  Seguridad/AD/GPO : Get-MpComputerStatus, Set-MpPreference, Get-BitLockerVolume, Enable-BitLocker, New-LocalUser, New-ADUser, New-ADGroup, New-GPO, gpupdate',
          ].join('\n'),
        };
      default:
        return { error: `${tokens[0]} : Cmdlet no reconocido. Escribe 'help'.` };
    }
  }

  private mapIcaclsRight(raw = 'R'): NtfsAce['rights'] {
    const clean = raw.replace(/[()]/g, '').toUpperCase();
    if (clean.includes('F')) return 'FullControl';
    if (clean.includes('M')) return 'Modify';
    if (clean.includes('RX')) return 'ReadAndExecute';
    if (clean.includes('W')) return 'Write';
    return 'Read';
  }

  private wildcardMatch(value: string, pattern: string): boolean {
    const escaped = pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.');
    return new RegExp(`^${escaped}$`, 'i').test(value);
  }

  private formatData(data: unknown): string {
    if (data === null || data === undefined) return '';
    if (typeof data === 'string' || typeof data === 'number' || typeof data === 'boolean') return String(data);
    if (Array.isArray(data)) {
      if (data.length === 0) return '';
      if (typeof data[0] !== 'object' || data[0] === null) return data.map(String).join('\n');
      const rows = data as PsObject[];
      const cols = Object.keys(rows[0]);
      const widths = cols.map((c) => Math.max(c.length, ...rows.map((r) => String(r[c] ?? '').length)));
      const header = cols.map((c, i) => c.padEnd(widths[i])).join('  ');
      const sep = widths.map((w) => '-'.repeat(w)).join('  ');
      const body = rows.map((r) => cols.map((c, i) => String(r[c] ?? '').padEnd(widths[i])).join('  '));
      return [header, sep, ...body].join('\n');
    }
    return JSON.stringify(data, null, 2);
  }
}
