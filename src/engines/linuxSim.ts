import { BASH_COMMANDS, findBashCommand } from '../data/bashCommands';

export interface VNode {
  type: 'file' | 'dir' | 'symlink';
  mode: number;
  uid: string;
  gid: string;
  content: string;
  sizeOverride?: number;
  target?: string;
  fsType?: string;
  uuid?: string;
  archiveEntries?: string[];
  archiveKind?: 'gzip' | 'bzip2' | 'xz';
}

export interface LinuxUser {
  name: string;
  uid: number;
  gid: number;
  groups: string[];
  locked: boolean;
}

export interface LinuxProcess {
  pid: number;
  cmd: string;
  nice: number;
  stat: 'S' | 'Z';
}

export interface PeerService {
  hostname: string;
  openPorts: number[];
  httpFiles: Record<string, string>;
}

export interface LinuxExecResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  clear?: boolean;
}

function makeUuid(seed: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  const hex = (n: number) => (n >>> 0).toString(16).padStart(8, '0');
  const a = hex(h);
  const b = hex(h ^ 0x12345678);
  return `${a}-${b.slice(0, 4)}-4${b.slice(5, 8)}-8${a.slice(1, 4)}-${a}${b.slice(0, 4)}`;
}

export type LinuxDistro = 'debian' | 'rocky' | 'kali';

export interface WifiNetworkEntry {
  ssid: string;
  security: string;
  signal: number;
  chan: number;
  password?: string;
}

export interface AuditDataConfig {
  pcapPackets?: string[];
  webPaths?: Array<{ path: string; status: number }>;
  niktoFindings?: string[];
  nmapPorts?: Array<{ port: number; proto: string; service: string; version: string }>;
}

export interface DockerImageEntry {
  repo: string;
  tag: string;
  id: string;
  size: string;
}

export interface DockerContainerEntry {
  id: string;
  name: string;
  image: string;
  status: 'Up' | 'Exited';
  ports: string;
  env: Record<string, string>;
  network: string;
  volume?: string;
  logs: string[];
}

export interface GitCommitEntry {
  hash: string;
  branch: string;
  message: string;
  files: Record<string, string>;
}

export interface GitRepoState {
  branch: string;
  branches: string[];
  staged: string[];
  commits: GitCommitEntry[];
}

export interface SqlTableState {
  columns: string[];
  rows: Array<Record<string, string>>;
}

export interface LdapEntry {
  dn: string;
  attrs: Record<string, string[]>;
}

export interface KrbTicket {
  principal: string;
  realm: string;
  issuedAt: string;
}

export interface VmInstance {
  name: string;
  state: 'running' | 'shut off';
  vcpus: number;
  memMB: number;
  autostart: boolean;
}

export interface ClusterNode {
  name: string;
  state: 'online' | 'standby';
}

export interface ClusterResource {
  id: string;
  agent: string;
  params: string;
  state: 'Started' | 'Stopped';
  node: string;
}

export interface DrbdResource {
  name: string;
  role: 'Primary' | 'Secondary';
  peerRole: 'Primary' | 'Secondary';
  diskState: string;
}

export interface AzureSimState {
  groups: Array<{ name: string; location: string; tags: Record<string, string> }>;
  vms: Array<{ name: string; rg: string; size: string; state: 'running' | 'deallocated' }>;
  storageAccounts: Array<{ name: string; rg: string; sku: string }>;
  vnets: Array<{ name: string; rg: string; prefix: string; subnet?: string }>;
  nsgRules: Array<{ name: string; port: string; access: string }>;
  locks: Array<{ name: string; rg: string; lockType: string }>;
  roleAssignments: Array<{ assignee: string; role: string; scope: string }>;
}

export interface AwsSimState {
  buckets: Record<string, string[]>;
  instances: Array<{ id: string; name: string; type: string; state: 'running' | 'stopped' }>;
  iamRoles: Array<{ name: string; policies: string[] }>;
}

export interface CiscoSimState {
  hostname: string;
  vlans: Array<{ id: number; name: string; ports: string }>;
  routes: Array<{ code: string; network: string; nextHop: string; ad: number }>;
  acls: string[];
  portSecurityPorts: Array<{ iface: string; mode: string; sticky: boolean }>;
  sshEnabled: boolean;
}

export class LinuxSimulator {
  public distro: LinuxDistro;
  public cwd = '/home/student';
  public currentUser = 'root';
  public nodes = new Map<string, VNode>();
  public users = new Map<string, LinuxUser>();
  public groups = new Map<string, number>();
  public processes: LinuxProcess[] = [];
  public nextPid = 120;
  public vars = new Map<string, string>();
  public lastExitCode = 0;
  public peer?: PeerService;
  public aliases = new Map<string, string>();
  public commandHistory: string[] = [];
  public loadedModules: string[] = [];
  public mountedFs: Array<{ dev: string; mountPoint: string; fsType: string; opts: string }> = [];
  public services = new Map<string, { active: boolean; enabled: boolean }>();
  public sysctlParams = new Map<string, string>();
  public firewallRules: string[] = [];
  public atJobs: Array<{ id: number; when: string; cmd: string }> = [];
  public printQueue: Array<{ jobId: number; user: string; file: string; size: number }> = [];
  public umaskVal = 0o022;
  public hostnameVal = 'lpic-debian';
  public wifiNetworks: WifiNetworkEntry[] = [];
  public connectedWifi?: { ssid: string; ip: string };
  public ufwState: { enabled: boolean; defaultIncoming: 'allow' | 'deny'; rules: string[] } = {
    enabled: false,
    defaultIncoming: 'allow',
    rules: [],
  };
  public bannedIps: string[] = [];
  public auditData?: AuditDataConfig;
  public rfkillBlocked = { wifi: false, bluetooth: false };
  public dockerImages: DockerImageEntry[] = [];
  public dockerContainers: DockerContainerEntry[] = [];
  public dockerNetworks: string[] = [];
  public dockerVolumes: string[] = [];
  public gitRepos: Record<string, GitRepoState> = {};
  public sqlDatabases: Record<string, Record<string, SqlTableState>> = {};
  public rndcState = { reloads: 0, flushes: 0 };
  public ldapEntries: LdapEntry[] = [];
  public krbTickets: KrbTicket[] = [];
  public selinuxMode: 'Enforcing' | 'Permissive' | 'Disabled' = 'Enforcing';
  public selinuxContexts: Record<string, string> = {};
  public auditRules: string[] = [];
  public auditEvents: Array<{ key: string; msg: string }> = [];
  public luksDevices: Record<string, { formatted: boolean; mapper?: string }> = {};
  public vms: VmInstance[] = [];
  public clusterNodes: ClusterNode[] = [];
  public clusterResources: ClusterResource[] = [];
  public drbdResources: DrbdResource[] = [];
  public azureState: AzureSimState & {
    webapps?: Array<{ name: string; rg: string; plan: string; runtime?: string }>;
    policies?: Array<{ name: string; scope: string; mode: string }>;
    budgets?: Array<{ name: string; rg: string; amount: number }>;
    containers?: Array<{ account: string; name: string }>;
    lifecycleRules?: Array<{ account: string; name: string; coolAfter: number; archiveAfter: number }>;
    peerings?: Array<{ name: string; rg: string; vnet: string; remoteVnet: string; allowForwarded: boolean }>;
    privateDnsZones?: Array<{ name: string; rg: string; links: string[] }>;
    backupVaults?: Array<{ name: string; rg: string; protectedVms: Array<{ vm: string; policy: string }> }>;
    keyVaults?: Array<{ name: string; rg: string; secrets: Record<string, string> }>;
  } = {
    groups: [],
    vms: [],
    storageAccounts: [],
    vnets: [],
    nsgRules: [],
    locks: [],
    roleAssignments: [],
  };
  public awsState: AwsSimState & {
    bucketSettings?: Record<string, { versioning?: boolean; blockPublicAccess?: boolean; encryption?: string }>;
    snsTopics?: Array<{ name: string; subscriptions: Array<{ protocol: string; endpoint: string }> }>;
    sqsQueues?: Array<{ name: string; dlq?: string; maxReceiveCount?: number }>;
    rdsInstances?: Array<{ id: string; engine: string; multiAz: boolean; status: string }>;
    vpcEndpoints?: Array<{ vpcId: string; serviceName: string; type: string }>;
    secrets?: Array<{ name: string; secretString: string }>;
  } = { buckets: {}, instances: [], iamRoles: [] };
  public ciscoState: CiscoSimState & {
    trunks?: Array<{ iface: string; allowedVlans: string }>;
    etherChannels?: Array<{ group: string; ports: string; mode: string }>;
    portfastPorts?: string[];
    ospf?: { processId: number; networks: string[]; area: number; routerId?: string };
    hsrp?: Array<{ group: number; vip: string; priority: number }>;
    helperAddresses?: string[];
    natOverload?: { acl: string; enabled: boolean };
    dhcpSnoopingVlans?: string[];
    dhcpTrustPorts?: string[];
    arpInspectionVlans?: string[];
    ipv6UnicastRouting?: boolean;
    ipv6Routes?: Array<{ dest: string; nextHop: string }>;
    bgp?: { asn: number; neighbors: Array<{ ip: string; remoteAs: number }>; networks: string[] };
  } = {
    hostname: 'Router-SW1',
    vlans: [{ id: 1, name: 'default', ports: 'Gi0/1, Gi0/2' }],
    routes: [{ code: 'C', network: '10.0.0.0/30', nextHop: 'directly connected', ad: 0 }],
    acls: [],
    portSecurityPorts: [],
    sshEnabled: false,
  };
  public aideDb: Record<string, string> = {};
  public freeIpaState: { realm: string; users: string[]; groups: Record<string, string[]>; exportsActive: string[] } = {
    realm: 'CORP.LOCAL',
    users: ['admin'],
    groups: { admins: ['admin'] },
    exportsActive: [],
  };
  public nftRuleset: Array<{ family: string; table: string; chain?: string; rule?: string }> = [];
  public cephState: { pools: Array<{ name: string; pgNum: number }>; rbds: Array<{ pool: string; image: string; sizeMB: number }> } = {
    pools: [{ name: 'rbd', pgNum: 32 }],
    rbds: [],
  };
  public vmSnapshots: Array<{ vm: string; name: string }> = [];
  public remoteNodes: Record<
    string,
    { hostname: string; ip: string; role?: string; files: Record<string, string>; services: Record<string, boolean> }
  > = {};
  public activeRemoteHost: string | null = null;
  public k8sState: {
    namespaces: string[];
    pods: Array<{ name: string; namespace: string; image: string; status: string; logs: string; deployment?: string }>;
    deployments: Array<{ name: string; namespace: string; image: string; replicas: number; ready: number }>;
    services: Array<{ name: string; namespace: string; type: string; port: number; targetPort: number; selector?: string }>;
    ingresses: Array<{ name: string; namespace: string; host: string; service: string }>;
    configMaps: Record<string, Record<string, string>>;
    secrets: Record<string, string[]>;
    networkPolicies: Array<{ name: string; namespace: string; policyTypes: string[] }>;
    roleBindings: Array<{ name: string; namespace: string; role: string; subject: string }>;
    helmReleases: Array<{ name: string; chart: string; namespace: string; revision: number; status: string }>;
    helmRepos: string[];
    etcdSnapshots: string[];
  } = {
    namespaces: ['default', 'kube-system'],
    pods: [],
    deployments: [],
    services: [],
    ingresses: [],
    configMaps: {},
    secrets: {},
    networkPolicies: [],
    roleBindings: [],
    helmReleases: [],
    helmRepos: [],
    etcdSnapshots: [],
  };
  public tfState: {
    initialized: boolean;
    resources: Array<{ type: string; name: string; attrs: Record<string, string> }>;
  } = { initialized: false, resources: [] };
  public ansibleState: {
    inventories: string[];
    playsRun: Array<{ playbook: string; hosts: string[]; tasks: string[] }>;
  } = { inventories: [], playsRun: [] };
  public rhcsaState: {
    podmanContainers: Array<{ name: string; image: string; port?: string; status: 'running' | 'exited' }>;
    firewalldActive: boolean;
    firewalldServices: string[];
    firewalldPorts: string[];
    firewalldPermanentServices: string[];
    firewalldPermanentPorts: string[];
    tunedProfile: string;
  } = {
    podmanContainers: [],
    firewalldActive: true,
    firewalldServices: ['ssh', 'cockpit'],
    firewalldPorts: [],
    firewalldPermanentServices: ['ssh', 'cockpit'],
    firewalldPermanentPorts: [],
    tunedProfile: 'balanced',
  };
  public gcpState: {
    project: string;
    instances: Array<{ name: string; zone: string; machineType: string; status: string }>;
    buckets: string[];
    iamBindings: Array<{ member: string; role: string }>;
  } = { project: 'unset', instances: [], buckets: [], iamBindings: [] };
  public sreState: {
    pgTables: Record<string, string[]>;
    pgIndexes: string[];
    redis: Record<string, { value: string; ttl: number }>;
  } = {
    pgTables: { orders: ['id', 'user_id', 'total', 'created_at'] },
    pgIndexes: [],
    redis: {},
  };
  public lvmState: {
    pvs: string[];
    vgs: Record<string, string[]>;
    lvs: Array<{ name: string; vg: string; sizeGB: number; fsSizeGB: number }>;
  } = {
    pvs: ['/dev/sdb1'],
    vgs: { vg_datos: ['/dev/sdb1'] },
    lvs: [{ name: 'lv_app', vg: 'vg_datos', sizeGB: 10, fsSizeGB: 10 }],
  };
  public raidState: Record<string, { level: string; devices: Array<{ dev: string; state: 'active' | 'faulty' | 'spare' }> }> = {
    '/dev/md0': {
      level: 'raid1',
      devices: [
        { dev: '/dev/sdb1', state: 'active' },
        { dev: '/dev/sdc1', state: 'active' },
      ],
    },
  };
  public logrotateRuns: string[] = [];
  public ipv6Addrs: Array<{ iface: string; cidr: string }> = [];
  public ipv6Routes: Array<{ dest: string; via: string }> = [];
  public trivyScans: Array<{ target: string; critical: number; passed: boolean }> = [];
  public promValidated: { config: boolean; rules: boolean } = { config: false, rules: false };
  public mailState: { relayhost: string; queue: Array<{ id: string; to: string; status: 'deferred' | 'sent' }> } = {
    relayhost: '',
    queue: [],
  };
  public proxmoxState: {
    vms: Array<{ vmid: number; name: string; memory: number; cores: number; status: 'running' | 'stopped'; snapshots: string[] }>;
    lxcs: Array<{ ctid: number; hostname: string; template: string; status: 'running' | 'stopped' }>;
  } = { vms: [], lxcs: [] };
  private exitTrap = '';
  private execDepth = 0;

  constructor(distro: LinuxDistro = 'debian') {
    this.distro = distro;
    this.reset(distro);
  }

  public reset(distro: LinuxDistro = this.distro): void {
    this.distro = distro;
    this.cwd = '/home/student';
    this.currentUser = 'root';
    this.nodes.clear();
    this.users.clear();
    this.groups.clear();
    this.vars.clear();
    this.lastExitCode = 0;
    this.exitTrap = '';
    this.nextPid = 120;
    this.peer = undefined;
    this.hostnameVal = distro === 'kali' ? 'kali-lab' : distro === 'rocky' ? 'lpic-rocky' : 'lpic-debian';
    this.umaskVal = 0o022;
    this.wifiNetworks = [
      { ssid: 'Oficina_Corp', security: 'WPA2', signal: 88, chan: 36, password: 'SysAdmin2026!' },
      { ssid: 'Invitados_WiFi', security: '--', signal: 64, chan: 6 },
      { ssid: 'Lab_5G', security: 'WPA2', signal: 72, chan: 149, password: 'LabWifi99' },
    ];
    this.connectedWifi = undefined;
    this.ufwState = { enabled: false, defaultIncoming: 'allow', rules: [] };
    this.bannedIps = [];
    this.auditData = undefined;
    this.rfkillBlocked = { wifi: false, bluetooth: false };
    this.dockerImages = [
      { repo: 'nginx', tag: 'alpine', id: 'a1b2c3d4e5f6', size: '42.6MB' },
      { repo: 'alpine', tag: 'latest', id: 'f6e5d4c3b2a1', size: '7.8MB' },
      { repo: 'postgres', tag: '16', id: '9a8b7c6d5e4f', size: '412MB' },
    ];
    this.dockerContainers = [];
    this.dockerNetworks = ['bridge', 'host', 'none'];
    this.dockerVolumes = [];
    this.gitRepos = {};
    this.sqlDatabases = { information_schema: {} };
    this.rndcState = { reloads: 0, flushes: 0 };
    this.ldapEntries = [
      { dn: 'dc=corp,dc=local', attrs: { objectClass: ['top', 'domain'], dc: ['corp'] } },
      { dn: 'ou=People,dc=corp,dc=local', attrs: { objectClass: ['organizationalUnit'], ou: ['People'] } },
      {
        dn: 'uid=ana,ou=People,dc=corp,dc=local',
        attrs: { objectClass: ['inetOrgPerson', 'posixAccount'], uid: ['ana'], cn: ['Ana Lopez'], uidNumber: ['1001'], gidNumber: ['1001'] },
      },
      {
        dn: 'uid=carlos,ou=People,dc=corp,dc=local',
        attrs: { objectClass: ['inetOrgPerson', 'posixAccount'], uid: ['carlos'], cn: ['Carlos Ruiz'], uidNumber: ['1002'], gidNumber: ['1002'] },
      },
    ];
    this.krbTickets = [];
    this.selinuxMode = 'Enforcing';
    this.selinuxContexts = {
      '/var/www/html': 'system_u:object_r:httpd_sys_content_t:s0',
      '/etc/passwd': 'system_u:object_r:passwd_file_t:s0',
    };
    this.auditRules = [];
    this.auditEvents = [];
    this.luksDevices = {};
    this.vms = [
      { name: 'vm-web01', state: 'shut off', vcpus: 2, memMB: 2048, autostart: false },
      { name: 'vm-db01', state: 'running', vcpus: 4, memMB: 4096, autostart: true },
    ];
    this.clusterNodes = [
      { name: 'node1', state: 'online' },
      { name: 'node2', state: 'online' },
    ];
    this.clusterResources = [];
    this.drbdResources = [
      { name: 'r0', role: 'Secondary', peerRole: 'Primary', diskState: 'UpToDate/UpToDate' },
    ];
    this.azureState = {
      groups: [],
      vms: [],
      storageAccounts: [],
      vnets: [],
      nsgRules: [],
      locks: [],
      roleAssignments: [],
    };
    this.awsState = {
      buckets: {},
      instances: [],
      iamRoles: [],
    };
    this.ciscoState = {
      hostname: 'Core-SW1',
      vlans: [{ id: 1, name: 'default', ports: 'Gi0/1, Gi0/2' }],
      routes: [{ code: 'C', network: '10.0.0.0/30', nextHop: 'directly connected', ad: 0 }],
      acls: [],
      portSecurityPorts: [],
      sshEnabled: false,
    };
    this.aideDb = {};
    this.remoteNodes = {};
    this.activeRemoteHost = null;
    this.k8sState = {
      namespaces: ['default', 'kube-system'],
      pods: [],
      deployments: [],
      services: [],
      ingresses: [],
      configMaps: {},
      secrets: {},
      networkPolicies: [],
      roleBindings: [],
      helmReleases: [],
      helmRepos: [],
      etcdSnapshots: [],
    };
    this.tfState = { initialized: false, resources: [] };
    this.ansibleState = { inventories: [], playsRun: [] };
    this.rhcsaState = {
      podmanContainers: [],
      firewalldActive: true,
      firewalldServices: ['ssh', 'cockpit'],
      firewalldPorts: [],
      firewalldPermanentServices: ['ssh', 'cockpit'],
      firewalldPermanentPorts: [],
      tunedProfile: 'balanced',
    };
    this.gcpState = { project: 'unset', instances: [], buckets: [], iamBindings: [] };
    this.sreState = { pgTables: { orders: ['id', 'user_id', 'total', 'created_at'] }, pgIndexes: [], redis: {} };
    this.lvmState = {
      pvs: ['/dev/sdb1'],
      vgs: { vg_datos: ['/dev/sdb1'] },
      lvs: [{ name: 'lv_app', vg: 'vg_datos', sizeGB: 10, fsSizeGB: 10 }],
    };
    this.raidState = {
      '/dev/md0': {
        level: 'raid1',
        devices: [
          { dev: '/dev/sdb1', state: 'active' },
          { dev: '/dev/sdc1', state: 'active' },
        ],
      },
    };
    this.logrotateRuns = [];
    this.ipv6Addrs = [];
    this.ipv6Routes = [];
    this.trivyScans = [];
    this.promValidated = { config: false, rules: false };
    this.mailState = { relayhost: '', queue: [] };
    this.proxmoxState = { vms: [], lxcs: [] };
    this.aliases.clear();
    this.commandHistory = [];
    this.loadedModules = ['ext4', 'xfs', 'e1000', 'usb_storage', 'cdrom', 'snd_hda_intel', 'ip_tables'];
    this.mountedFs = [
      { dev: '/dev/sda1', mountPoint: '/', fsType: 'ext4', opts: 'rw,relatime' },
      { dev: '/dev/sda2', mountPoint: '/boot', fsType: 'ext4', opts: 'rw,relatime' },
      { dev: '/dev/sda3', mountPoint: '/home', fsType: 'ext4', opts: 'rw,relatime' },
    ];
    this.services = new Map([
      ['sshd', { active: true, enabled: true }],
      ['cron', { active: true, enabled: true }],
      ['rsyslog', { active: true, enabled: true }],
      ['nginx', { active: true, enabled: true }],
      ['postfix', { active: true, enabled: true }],
      ['cups', { active: true, enabled: true }],
      ['bluetooth', { active: true, enabled: true }],
    ]);
    this.sysctlParams = new Map([
      ['net.ipv4.ip_forward', '0'],
      ['vm.swappiness', '60'],
      ['kernel.hostname', this.hostnameVal],
      ['kernel.ostype', 'Linux'],
      ['kernel.osrelease', '6.1.0-lpic-web'],
    ]);
    this.firewallRules = [];
    this.atJobs = [];
    this.printQueue = [];
    this.vars.set('PATH', '/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin');
    this.vars.set('USER', 'root');
    this.vars.set('HOME', '/home/student');
    this.vars.set('SHELL', '/bin/bash');
    this.vars.set('LANG', 'es_ES.UTF-8');
    this.vars.set('EDITOR', 'vi');

    for (const d of [
      '/',
      '/bin',
      '/usr',
      '/usr/bin',
      '/usr/local',
      '/usr/local/bin',
      '/etc',
      '/etc/cron.d',
      '/etc/sudoers.d',
      '/etc/systemd',
      '/etc/systemd/system',
      '/home',
      '/home/student',
      '/lab',
      '/tmp',
      '/var',
      '/var/log',
      '/mnt',
    ]) {
      this.nodes.set(d, { type: 'dir', mode: 0o755, uid: 'root', gid: 'root', content: '' });
    }

    this.nodes.set('/bin/bash', { type: 'file', mode: 0o755, uid: 'root', gid: 'root', content: '' });
    this.nodes.set('/usr/bin/bash', { type: 'file', mode: 0o755, uid: 'root', gid: 'root', content: '' });
    this.nodes.set('/usr/bin/gawk', { type: 'file', mode: 0o755, uid: 'root', gid: 'root', content: '' });
    this.nodes.set('/usr/bin/python3', { type: 'file', mode: 0o755, uid: 'root', gid: 'root', content: '' });
    this.nodes.set('/usr/bin/systemctl', { type: 'file', mode: 0o755, uid: 'root', gid: 'root', content: '' });

    this.ensureDir('/etc/nginx/sites-enabled');
    this.nodes.set('/etc/nginx/nginx.conf', {
      type: 'file',
      mode: 0o644,
      uid: 'root',
      gid: 'root',
      content: 'events { worker_connections 1024; }\nhttp { include /etc/nginx/sites-enabled/*; }\n',
    });
    this.ensureDir('/etc/apache2/sites-enabled');
    this.nodes.set('/etc/apache2/sites-enabled/000-default.conf', {
      type: 'file',
      mode: 0o644,
      uid: 'root',
      gid: 'root',
      content: '<VirtualHost *:80>\n  DocumentRoot /var/www/html\n</VirtualHost>\n',
    });
    this.ensureDir('/etc/bind');
    this.nodes.set('/etc/bind/named.conf', {
      type: 'file',
      mode: 0o644,
      uid: 'root',
      gid: 'root',
      content: 'options { directory "/var/cache/bind"; };\n',
    });
    this.ensureDir('/etc/samba');
    this.nodes.set('/etc/samba/smb.conf', {
      type: 'file',
      mode: 0o644,
      uid: 'root',
      gid: 'root',
      content: '[global]\nworkgroup = CORP\nserver role = standalone server\n[public]\npath = /srv/public\nread only = yes\n',
    });
    this.ensureDir('/etc/haproxy');
    this.nodes.set('/etc/haproxy/haproxy.cfg', {
      type: 'file',
      mode: 0o644,
      uid: 'root',
      gid: 'root',
      content: 'global\n  maxconn 2048\nfrontend http_front\n  bind *:80\n  default_backend web_back\nbackend web_back\n  server web1 10.20.0.11:80 check\n',
    });

    this.groups.set('root', 0);
    this.groups.set('student', 1000);
    this.users.set('root', { name: 'root', uid: 0, gid: 0, groups: ['root'], locked: false });
    this.users.set('student', { name: 'student', uid: 1000, gid: 1000, groups: ['student'], locked: false });
    this.syncEtcFiles();

    this.processes = [
      { pid: 1, cmd: 'sleep infinity', nice: 0, stat: 'S' },
      { pid: 42, cmd: 'bash -l', nice: 0, stat: 'S' },
    ];
  }

  public toJSON() {
    return {
      distro: this.distro,
      cwd: this.cwd,
      currentUser: this.currentUser,
      nodes: Array.from(this.nodes.entries()),
      users: Array.from(this.users.entries()),
      groups: Array.from(this.groups.entries()),
      processes: this.processes,
      nextPid: this.nextPid,
      vars: Array.from(this.vars.entries()),
      lastExitCode: this.lastExitCode,
      peer: this.peer,
      aliases: Array.from(this.aliases.entries()),
      commandHistory: this.commandHistory,
      loadedModules: this.loadedModules,
      mountedFs: this.mountedFs,
      services: Array.from(this.services.entries()),
      sysctlParams: Array.from(this.sysctlParams.entries()),
      firewallRules: this.firewallRules,
      atJobs: this.atJobs,
      printQueue: this.printQueue,
      umaskVal: this.umaskVal,
      hostnameVal: this.hostnameVal,
      wifiNetworks: this.wifiNetworks,
      connectedWifi: this.connectedWifi,
      ufwState: this.ufwState,
      bannedIps: this.bannedIps,
      auditData: this.auditData,
      rfkillBlocked: this.rfkillBlocked,
      dockerImages: this.dockerImages,
      dockerContainers: this.dockerContainers,
      dockerNetworks: this.dockerNetworks,
      dockerVolumes: this.dockerVolumes,
      gitRepos: this.gitRepos,
      sqlDatabases: this.sqlDatabases,
      rndcState: this.rndcState,
      ldapEntries: this.ldapEntries,
      krbTickets: this.krbTickets,
      selinuxMode: this.selinuxMode,
      selinuxContexts: this.selinuxContexts,
      auditRules: this.auditRules,
      auditEvents: this.auditEvents,
      luksDevices: this.luksDevices,
      vms: this.vms,
      clusterNodes: this.clusterNodes,
      clusterResources: this.clusterResources,
      drbdResources: this.drbdResources,
      azureState: this.azureState,
      awsState: this.awsState,
      ciscoState: this.ciscoState,
      aideDb: this.aideDb,
      freeIpaState: this.freeIpaState,
      nftRuleset: this.nftRuleset,
      cephState: this.cephState,
      vmSnapshots: this.vmSnapshots,
      remoteNodes: this.remoteNodes,
      activeRemoteHost: this.activeRemoteHost,
      k8sState: this.k8sState,
      tfState: this.tfState,
      ansibleState: this.ansibleState,
      rhcsaState: this.rhcsaState,
      gcpState: this.gcpState,
      sreState: this.sreState,
      lvmState: this.lvmState,
      raidState: this.raidState,
      logrotateRuns: this.logrotateRuns,
      ipv6Addrs: this.ipv6Addrs,
      ipv6Routes: this.ipv6Routes,
      trivyScans: this.trivyScans,
      promValidated: this.promValidated,
      mailState: this.mailState,
      proxmoxState: this.proxmoxState,
    };
  }

  public static fromJSON(raw: ReturnType<LinuxSimulator['toJSON']>): LinuxSimulator {
    const sim = new LinuxSimulator(raw.distro);
    sim.cwd = raw.cwd;
    sim.currentUser = raw.currentUser;
    sim.nodes = new Map(raw.nodes);
    sim.users = new Map(raw.users);
    sim.groups = new Map(raw.groups);
    sim.processes = raw.processes;
    sim.nextPid = raw.nextPid;
    sim.vars = new Map(raw.vars);
    sim.lastExitCode = raw.lastExitCode;
    sim.peer = raw.peer;
    if (raw.aliases) sim.aliases = new Map(raw.aliases);
    if (raw.commandHistory) sim.commandHistory = raw.commandHistory;
    if (raw.loadedModules) sim.loadedModules = raw.loadedModules;
    if (raw.mountedFs) sim.mountedFs = raw.mountedFs;
    if (raw.services) sim.services = new Map(raw.services);
    if (raw.sysctlParams) sim.sysctlParams = new Map(raw.sysctlParams);
    if (raw.firewallRules) sim.firewallRules = raw.firewallRules;
    if (raw.atJobs) sim.atJobs = raw.atJobs;
    if (raw.printQueue) sim.printQueue = raw.printQueue;
    if (raw.umaskVal !== undefined) sim.umaskVal = raw.umaskVal;
    if (raw.hostnameVal) sim.hostnameVal = raw.hostnameVal;
    if (raw.wifiNetworks) sim.wifiNetworks = raw.wifiNetworks;
    if (raw.connectedWifi) sim.connectedWifi = raw.connectedWifi;
    if (raw.ufwState) sim.ufwState = raw.ufwState;
    if (raw.bannedIps) sim.bannedIps = raw.bannedIps;
    if (raw.auditData) sim.auditData = raw.auditData;
    if (raw.rfkillBlocked) sim.rfkillBlocked = raw.rfkillBlocked;
    if (raw.dockerImages) sim.dockerImages = raw.dockerImages;
    if (raw.dockerContainers) sim.dockerContainers = raw.dockerContainers;
    if (raw.dockerNetworks) sim.dockerNetworks = raw.dockerNetworks;
    if (raw.dockerVolumes) sim.dockerVolumes = raw.dockerVolumes;
    if (raw.gitRepos) sim.gitRepos = raw.gitRepos;
    if (raw.sqlDatabases) sim.sqlDatabases = raw.sqlDatabases;
    if (raw.rndcState) sim.rndcState = raw.rndcState;
    if (raw.ldapEntries) sim.ldapEntries = raw.ldapEntries;
    if (raw.krbTickets) sim.krbTickets = raw.krbTickets;
    if (raw.selinuxMode) sim.selinuxMode = raw.selinuxMode;
    if (raw.selinuxContexts) sim.selinuxContexts = raw.selinuxContexts;
    if (raw.auditRules) sim.auditRules = raw.auditRules;
    if (raw.auditEvents) sim.auditEvents = raw.auditEvents;
    if (raw.luksDevices) sim.luksDevices = raw.luksDevices;
    if (raw.vms) sim.vms = raw.vms;
    if (raw.clusterNodes) sim.clusterNodes = raw.clusterNodes;
    if (raw.clusterResources) sim.clusterResources = raw.clusterResources;
    if (raw.drbdResources) sim.drbdResources = raw.drbdResources;
    if (raw.azureState) sim.azureState = raw.azureState;
    if (raw.awsState) sim.awsState = raw.awsState;
    if (raw.ciscoState) sim.ciscoState = raw.ciscoState;
    if (raw.aideDb) sim.aideDb = raw.aideDb;
    if (raw.freeIpaState) sim.freeIpaState = raw.freeIpaState;
    if (raw.nftRuleset) sim.nftRuleset = raw.nftRuleset;
    if (raw.cephState) sim.cephState = raw.cephState;
    if (raw.vmSnapshots) sim.vmSnapshots = raw.vmSnapshots;
    if (raw.remoteNodes) sim.remoteNodes = raw.remoteNodes;
    if (raw.activeRemoteHost !== undefined) sim.activeRemoteHost = raw.activeRemoteHost;
    if (raw.k8sState) sim.k8sState = raw.k8sState;
    if (raw.tfState) sim.tfState = raw.tfState;
    if (raw.ansibleState) sim.ansibleState = raw.ansibleState;
    if (raw.rhcsaState) sim.rhcsaState = raw.rhcsaState;
    if (raw.gcpState) sim.gcpState = raw.gcpState;
    if (raw.sreState) sim.sreState = raw.sreState;
    if (raw.lvmState) sim.lvmState = raw.lvmState;
    if (raw.raidState) sim.raidState = raw.raidState;
    if (raw.logrotateRuns) sim.logrotateRuns = raw.logrotateRuns;
    if (raw.ipv6Addrs) sim.ipv6Addrs = raw.ipv6Addrs;
    if (raw.ipv6Routes) sim.ipv6Routes = raw.ipv6Routes;
    if (raw.trivyScans) sim.trivyScans = raw.trivyScans;
    if (raw.promValidated) sim.promValidated = raw.promValidated;
    if (raw.mailState) sim.mailState = raw.mailState;
    if (raw.proxmoxState) sim.proxmoxState = raw.proxmoxState;
    return sim;
  }

  private syncEtcFiles(): void {
    const passwdLines = Array.from(this.users.values()).map(
      (u) => `${u.name}:x:${u.uid}:${u.gid}::/home/${u.name}:/bin/bash`
    );
    const shadowLines = Array.from(this.users.values()).map(
      (u) => `${u.name}:${u.locked ? '!' : '*'}::0:99999:7:::`
    );
    const groupLines = Array.from(this.groups.entries()).map(([gname, gid]) => {
      const members = Array.from(this.users.values())
        .filter((u) => u.groups.includes(gname) && u.gid !== gid)
        .map((u) => u.name);
      return `${gname}:x:${gid}:${members.join(',')}`;
    });
    this.nodes.set('/etc/passwd', { type: 'file', mode: 0o644, uid: 'root', gid: 'root', content: passwdLines.join('\n') + '\n' });
    this.nodes.set('/etc/shadow', { type: 'file', mode: 0o640, uid: 'root', gid: 'root', content: shadowLines.join('\n') + '\n' });
    this.nodes.set('/etc/group', { type: 'file', mode: 0o644, uid: 'root', gid: 'root', content: groupLines.join('\n') + '\n' });
  }

  public normPath(p = ''): string {
    const raw = (p ?? '').trim();
    if (!raw) return this.cwd;
    const base = raw.startsWith('/') ? raw : `${this.cwd}/${raw}`;
    const parts = base.split('/').filter(Boolean);
    const stack: string[] = [];
    for (const part of parts) {
      if (part === '.') continue;
      if (part === '..') stack.pop();
      else stack.push(part);
    }
    return '/' + stack.join('/');
  }

  public completePath(partial: string): string[] {
    const clean = partial ?? '';
    const lastSlash = clean.lastIndexOf('/');
    const dirPrefix = lastSlash >= 0 ? clean.slice(0, lastSlash + 1) : '';
    const basePrefix = lastSlash >= 0 ? clean.slice(lastSlash + 1) : clean;
    const dirAbs = this.normPath(dirPrefix || this.cwd);

    const results: string[] = [];
    for (const [fullPath, node] of this.nodes.entries()) {
      if (fullPath === '/') continue;
      const idx = fullPath.lastIndexOf('/');
      const parentAbs = idx === 0 ? '/' : fullPath.slice(0, idx);
      if (parentAbs !== dirAbs) continue;
      const name = fullPath.slice(idx + 1);
      if (!name.startsWith(basePrefix)) continue;
      results.push(`${dirPrefix}${name}${node.type === 'dir' ? '/' : ''}`);
    }
    return results.sort();
  }

  public resolveSymlinks(p: string, depth = 0): string {
    const n = this.normPath(p);
    if (depth > 10) return n;
    const parts = n.split('/').filter(Boolean);
    let cur = '';
    for (let i = 0; i < parts.length; i++) {
      cur += `/${parts[i]}`;
      const node = this.nodes.get(cur);
      if (node?.type === 'symlink' && node.target) {
        const parent = cur.slice(0, cur.lastIndexOf('/')) || '/';
        const resolvedTarget = node.target.startsWith('/')
          ? node.target
          : this.normPath(`${parent}/${node.target}`);
        const rest = parts.slice(i + 1).join('/');
        return this.resolveSymlinks(
          rest ? `${resolvedTarget}/${rest}` : resolvedTarget,
          depth + 1
        );
      }
    }
    return n;
  }

  public ensureDir(p: string, mode = 0o755): void {
    const n = this.normPath(p);
    if (this.nodes.has(n)) return;
    const parts = n.split('/').filter(Boolean);
    let cur = '';
    for (const part of parts) {
      cur += `/${part}`;
      if (!this.nodes.has(cur)) {
        this.nodes.set(cur, {
          type: 'dir',
          mode,
          uid: this.currentUser,
          gid: this.currentUser,
          content: '',
        });
      }
    }
  }

  public writeFile(p: string, content: string, append = false, mode?: number): void {
    const resolved = this.resolveSymlinks(p);
    const parent = resolved.slice(0, resolved.lastIndexOf('/')) || '/';
    this.ensureDir(parent);
    const prev = this.nodes.get(resolved);
    const nextContent = append && prev ? prev.content + content : content;
    this.nodes.set(resolved, {
      type: 'file',
      mode: mode ?? prev?.mode ?? 0o644,
      uid: prev?.uid ?? this.currentUser,
      gid: prev?.gid ?? this.currentUser,
      content: nextContent,
    });
  }

  public readFile(p: string): string | undefined {
    const resolved = this.resolveSymlinks(p);
    const node = this.nodes.get(resolved);
    if (!node || node.type === 'dir') return undefined;
    return node.content;
  }

  public canUserAccess(node: VNode, user: string, needExec = false, needWrite = false): boolean {
    if (user === 'root') return true;
    const u = this.users.get(user);
    const userGroups = u?.groups ?? [user];
    let permBits = node.mode & 0o7;
    if (node.uid === user) permBits = (node.mode >> 6) & 0o7;
    else if (userGroups.includes(node.gid)) permBits = (node.mode >> 3) & 0o7;
    if (needWrite && !(permBits & 0o2)) return false;
    if (needExec && !(permBits & 0o1)) return false;
    if (!needWrite && !needExec && !(permBits & 0o4)) return false;
    return true;
  }

  public execute(scriptText: string, positionalArgs: string[] = []): LinuxExecResult {
    const isTopLevel = this.execDepth === 0;
    this.execDepth++;
    if (isTopLevel) {
      const trimmedInput = scriptText.trim();
      if (trimmedInput && !trimmedInput.includes('\n') && !trimmedInput.startsWith('#')) {
        this.commandHistory.push(trimmedInput);
        if (this.commandHistory.length > 200) {
          this.commandHistory = this.commandHistory.slice(-200);
        }
      }
    }
    const savedTrap = this.exitTrap;
    this.exitTrap = '';
    positionalArgs.forEach((arg, idx) => this.vars.set(String(idx + 1), arg));
    this.vars.set('#', String(positionalArgs.length));
    if (positionalArgs.length === 0) this.vars.delete('1');

    const functions = new Map<string, string[]>();
    const rawLines = scriptText.split(/\r?\n/);
    const outChunks: string[] = [];
    const errChunks: string[] = [];
    let finalExit = 0;
    let strictMode = false;
    let cleared = false;

    const runLines = (lines: string[]): number => {
      let i = 0;
      while (i < lines.length) {
        let line = lines[i].trim();
        i++;
        if (!line || line.startsWith('#')) continue;

        if (line.startsWith('set -') && line.includes('e')) {
          strictMode = true;
          continue;
        }

        // Heredoc: cmd <<'EOF' > target  OR  cat <<EOF > target
        const hdMatch = line.match(/^(.*?)<<'?([A-Za-z_]\w*)'?(.*)$/);
        if (hdMatch) {
          const delim = hdMatch[2];
          const body: string[] = [];
          while (i < lines.length && lines[i].trim() !== delim) {
            body.push(lines[i]);
            i++;
          }
          i++; // skip delimiter
          const stdinText = body.join('\n') + '\n';
          const reconstructed = `${hdMatch[1].trim()} ${hdMatch[3].trim()}`.trim();
          const r = this.execCompound(reconstructed, stdinText, functions);
          if (r.stdout) outChunks.push(r.stdout);
          if (r.stderr) errChunks.push(r.stderr);
          if (r.clear) cleared = true;
          this.lastExitCode = r.exitCode;
          if (strictMode && r.exitCode !== 0) return r.exitCode;
          continue;
        }

        // Function definition: name() { ... }
        const fnMatch = line.match(/^([a-zA-Z_]\w*)\s*\(\s*\)\s*\{(.*)$/);
        if (fnMatch) {
          const fnName = fnMatch[1];
          const rest = fnMatch[2].trim();
          const fnBody: string[] = [];
          if (rest.endsWith('}') && rest.length > 1) {
            fnBody.push(rest.slice(0, -1).trim());
          } else {
            if (rest) fnBody.push(rest);
            let depth = 1;
            while (i < lines.length && depth > 0) {
              const bl = lines[i];
              if (bl.includes('{')) depth++;
              if (bl.includes('}')) depth--;
              if (depth > 0) fnBody.push(bl);
              i++;
            }
          }
          functions.set(fnName, fnBody);
          continue;
        }

        // for var in ...; do ... done
        const forMatch = line.match(/^for\s+(\w+)\s+in\s+(.+?);\s*do(?:\s+(.*))?$/);
        if (forMatch) {
          const varName = forMatch[1];
          const listExpr = this.expandAll(forMatch[2]);
          const items = this.tokenize(listExpr).flatMap((t) => this.expandGlobsAndBraces(t));
          const blockLines: string[] = [];
          if (forMatch[3]) {
            const inline = forMatch[3].replace(/;\s*done\s*$/, '');
            blockLines.push(inline);
          } else {
            let depth = 1;
            while (i < lines.length && depth > 0) {
              const bl = lines[i].trim();
              if (/^for\s+/.test(bl)) depth++;
              if (bl === 'done') depth--;
              if (depth > 0) blockLines.push(lines[i]);
              i++;
            }
          }
          for (const item of items) {
            this.vars.set(varName, item);
            const rc = runLines(blockLines);
            if (strictMode && rc !== 0) return rc;
          }
          continue;
        }

        // if cond; then ... [else ...] fi
        const ifMatch = line.match(/^if\s+(.+?);\s*then(?:\s+(.*))?$/);
        if (ifMatch) {
          const condCmd = ifMatch[1].trim();
          const thenLines: string[] = [];
          const elseLines: string[] = [];
          if (ifMatch[2]) {
            const fullInline = ifMatch[2].replace(/;\s*fi\s*$/, '');
            const parts = fullInline.split(/;\s*else\s+/);
            thenLines.push(...parts[0].split(';').map((s) => s.trim()).filter(Boolean));
            if (parts[1]) elseLines.push(...parts[1].split(';').map((s) => s.trim()).filter(Boolean));
          } else {
            let inElse = false;
            let depth = 1;
            while (i < lines.length && depth > 0) {
              const bl = lines[i].trim();
              if (/^if\s+/.test(bl)) depth++;
              if (bl === 'fi') {
                depth--;
                if (depth === 0) {
                  i++;
                  break;
                }
              }
              if (depth === 1 && bl === 'else') {
                inElse = true;
                i++;
                continue;
              }
              if (inElse) elseLines.push(lines[i]);
              else thenLines.push(lines[i]);
              i++;
            }
          }
          const condRes = this.execCompound(condCmd, '', functions);
          const branch = condRes.exitCode === 0 ? thenLines : elseLines;
          const rc = runLines(branch);
          if (strictMode && rc !== 0) return rc;
          continue;
        }

        // trap 'cmd' EXIT
        const trapMatch = line.match(/^trap\s+(['"])(.*)\1\s+EXIT$/);
        if (trapMatch) {
          this.exitTrap = trapMatch[2];
          continue;
        }

        // exit N
        const exitMatch = line.match(/^exit(?:\s+(\d+))?$/);
        if (exitMatch) {
          if (this.activeRemoteHost) {
            const host = this.activeRemoteHost;
            this.activeRemoteHost = null;
            outChunks.push(`Connection to ${host} closed.`);
            continue;
          }
          return Number(exitMatch[1] ?? this.lastExitCode);
        }

        const r = this.execCompound(line, '', functions);
        if (r.stdout) outChunks.push(r.stdout);
        if (r.stderr) errChunks.push(r.stderr);
        if (r.clear) cleared = true;
        this.lastExitCode = r.exitCode;
        finalExit = r.exitCode;
        if (strictMode && r.exitCode !== 0) return r.exitCode;
      }
      return finalExit;
    };

    try {
      finalExit = runLines(rawLines);
    } finally {
      if (this.exitTrap) {
        this.execCompound(this.exitTrap, '', functions);
      }
      this.exitTrap = savedTrap;
      this.execDepth--;
    }

    return {
      stdout: outChunks.join('\n'),
      stderr: errChunks.join('\n'),
      exitCode: finalExit,
      clear: cleared,
    };
  }

  private execCompound(
    line: string,
    stdin: string,
    functions: Map<string, string[]>
  ): LinuxExecResult {
    // Split on &&, ||, ; outside quotes
    const parts = this.splitConnectors(line);
    let last: LinuxExecResult = { stdout: '', stderr: '', exitCode: 0 };
    const allOut: string[] = [];
    const allErr: string[] = [];

    for (let i = 0; i < parts.length; i++) {
      const { cmd, op } = parts[i];
      if (i > 0) {
        const prevOp = parts[i - 1].op;
        if (prevOp === '&&' && last.exitCode !== 0) continue;
        if (prevOp === '||' && last.exitCode === 0) continue;
      }

      let curCmd = cmd.trim();
      if (!curCmd) continue;

      // Background job trailing &
      if (curCmd.endsWith('&') && !curCmd.endsWith('>&2') && !curCmd.endsWith('>&1')) {
        curCmd = curCmd.slice(0, -1).trim();
        const bgRes = this.execBackground(curCmd);
        last = bgRes;
        if (bgRes.stdout) allOut.push(bgRes.stdout);
        continue;
      }

      last = this.execPipeline(curCmd, stdin, functions);
      if (last.stdout) allOut.push(last.stdout);
      if (last.stderr) allErr.push(last.stderr);
      if (op === undefined) break;
    }

    return {
      stdout: allOut.join('\n'),
      stderr: allErr.join('\n'),
      exitCode: last.exitCode,
      clear: last.clear,
    };
  }

  private execBackground(cmd: string): LinuxExecResult {
    const expanded = this.expandAll(cmd);
    let niceVal = 0;
    let targetCmd = expanded;
    const niceMatch = expanded.match(/^nice\s+-n\s+(-?\d+)\s+(.+)$/);
    if (niceMatch) {
      niceVal = Number(niceMatch[1]);
      targetCmd = niceMatch[2];
    }
    targetCmd = targetCmd.replace(/^nohup\s+/, '').replace(/\s+>\/dev\/null.*$/, '').trim();
    const pid = this.nextPid++;
    this.processes.push({ pid, cmd: targetCmd, nice: niceVal, stat: 'S' });
    this.vars.set('!', String(pid));
    return { stdout: `[1] ${pid}`, stderr: '', exitCode: 0 };
  }

  private splitConnectors(line: string): Array<{ cmd: string; op?: '&&' | '||' | ';' }> {
    const res: Array<{ cmd: string; op?: '&&' | '||' | ';' }> = [];
    let cur = '';
    let quote: '"' | "'" | null = null;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (quote) {
        if (ch === quote) quote = null;
        cur += ch;
        continue;
      }
      if (ch === '"' || ch === "'") {
        quote = ch;
        cur += ch;
        continue;
      }
      if (ch === '&' && line[i + 1] === '&') {
        res.push({ cmd: cur, op: '&&' });
        cur = '';
        i++;
        continue;
      }
      if (ch === '&' && line[i - 1] !== '>' && line[i + 1] !== '>') {
        res.push({ cmd: cur + '&', op: ';' });
        cur = '';
        continue;
      }
      if (ch === '|' && line[i + 1] === '|') {
        res.push({ cmd: cur, op: '||' });
        cur = '';
        i++;
        continue;
      }
      if (ch === ';') {
        res.push({ cmd: cur, op: ';' });
        cur = '';
        continue;
      }
      cur += ch;
    }
    if (cur.trim()) res.push({ cmd: cur });
    return res;
  }

  private execPipeline(
    line: string,
    initialStdin: string,
    functions: Map<string, string[]>
  ): LinuxExecResult {
    // Negated command: ! cmd
    let negate = false;
    let working = line.trim();
    if (working.startsWith('! ')) {
      negate = true;
      working = working.slice(2).trim();
    }

    // Variable assignment without command: VAR=val or local VAR=val
    const assignOnly = working.match(/^(?:local\s+|export\s+)?([a-zA-Z_]\w*)=(.*)$/);
    if (assignOnly && !working.includes(' | ')) {
      const val = this.expandAll(this.stripOuterQuotes(assignOnly[2].trim()), functions);
      this.vars.set(assignOnly[1], val);
      return { stdout: '', stderr: '', exitCode: negate ? 1 : 0 };
    }

    const stages = this.splitPipes(working);
    let data = initialStdin;
    const errs: string[] = [];
    let lastCode = 0;
    let cleared = false;

    for (let sIdx = 0; sIdx < stages.length; sIdx++) {
      let stage = stages[sIdx].trim();
      let redirOut: { path: string; append: boolean } | undefined;
      let suppressStderr = false;
      let stderrToStdout = false;
      let stderrToStderr = false;

      stage = stage.replace(/\s*2>\/dev\/null/g, () => {
        suppressStderr = true;
        return '';
      });
      stage = stage.replace(/\s*>\/dev\/null/g, () => {
        redirOut = { path: '/dev/null', append: false };
        return '';
      });
      stage = stage.replace(/\s*2>&1/g, () => {
        stderrToStdout = true;
        return '';
      });
      stage = stage.replace(/\s*>&2/g, () => {
        stderrToStderr = true;
        return '';
      });

      const redirMatch = stage.match(/^(.*?)\s*(>>?)\s*([^\s]+)$/);
      if (redirMatch && !stage.startsWith('[')) {
        stage = redirMatch[1].trim();
        redirOut = {
          path: this.expandAll(this.stripOuterQuotes(redirMatch[3])),
          append: redirMatch[2] === '>>',
        };
      }

      if (stage === ':') {
        if (redirOut && redirOut.path !== '/dev/null') {
          if (this.activeRemoteHost && this.remoteNodes[this.activeRemoteHost]) {
            const rp = this.normPath(redirOut.path);
            if (!redirOut.append || !this.remoteNodes[this.activeRemoteHost].files[rp]) {
              this.remoteNodes[this.activeRemoteHost].files[rp] = '';
            }
          } else {
            this.writeFile(redirOut.path, '', redirOut.append);
          }
        }
        data = '';
        lastCode = 0;
        continue;
      }

      const stepRes = this.execSingleCommand(stage, data, functions);
      lastCode = stepRes.exitCode;
      if (stepRes.clear) cleared = true;

      let stepOut = stepRes.stdout;
      let stepErr = suppressStderr ? '' : stepRes.stderr;
      if (stderrToStdout && stepErr) {
        stepOut = [stepOut, stepErr].filter(Boolean).join('\n');
        stepErr = '';
      }
      if (stderrToStderr && stepOut) {
        stepErr = [stepErr, stepOut].filter(Boolean).join('\n');
        stepOut = '';
      }
      if (stepErr) errs.push(stepErr);

      if (redirOut) {
        if (redirOut.path !== '/dev/null') {
          const payload = stepOut ? stepOut + '\n' : '';
          if (this.activeRemoteHost && this.remoteNodes[this.activeRemoteHost]) {
            const rp = this.normPath(redirOut.path);
            const prev = redirOut.append ? (this.remoteNodes[this.activeRemoteHost].files[rp] ?? '') : '';
            this.remoteNodes[this.activeRemoteHost].files[rp] = prev + payload;
          } else {
            this.writeFile(redirOut.path, payload, redirOut.append);
          }
        }
        data = '';
      } else {
        data = stepOut;
      }
    }

    const finalCode = negate ? (lastCode === 0 ? 1 : 0) : lastCode;
    return {
      stdout: data,
      stderr: errs.join('\n'),
      exitCode: finalCode,
      clear: cleared,
    };
  }

  private splitPipes(line: string): string[] {
    const stages: string[] = [];
    let cur = '';
    let quote: '"' | "'" | null = null;
    for (const ch of line) {
      if (quote) {
        if (ch === quote) quote = null;
        cur += ch;
      } else if (ch === '"' || ch === "'") {
        quote = ch;
        cur += ch;
      } else if (ch === '|') {
        stages.push(cur);
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) stages.push(cur);
    return stages;
  }

  private tokenizeWithQuotes(cmd: string): Array<{ value: string; singleQuoted: boolean }> {
    const tokens: Array<{ value: string; singleQuoted: boolean }> = [];
    let cur = '';
    let quote: '"' | "'" | null = null;
    let hadSingle = false;
    let subDepth = 0;
    for (let i = 0; i < cmd.length; i++) {
      const ch = cmd[i];
      if (quote) {
        if (ch === quote) quote = null;
        else cur += ch;
      } else if (ch === '$' && cmd[i + 1] === '(') {
        subDepth++;
        cur += '$(';
        i++;
      } else if (subDepth > 0) {
        if (ch === '(') subDepth++;
        else if (ch === ')') subDepth--;
        cur += ch;
      } else if (ch === '"' || ch === "'") {
        quote = ch;
        if (ch === "'") hadSingle = true;
      } else if (/\s/.test(ch)) {
        if (cur) {
          tokens.push({ value: cur, singleQuoted: hadSingle });
          cur = '';
          hadSingle = false;
        }
      } else {
        cur += ch;
      }
    }
    if (cur) tokens.push({ value: cur, singleQuoted: hadSingle });
    return tokens;
  }

  private tokenize(cmd: string): string[] {
    return this.tokenizeWithQuotes(cmd).map((t) => t.value);
  }

  private stripOuterQuotes(s: string): string {
    if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
      return s.slice(1, -1);
    }
    return s;
  }

  private expandAll(text: string, functions: Map<string, string[]> = new Map()): string {
    // Expand $(...) command substitutions first
    let out = text.replace(/\$\(([^()]+)\)/g, (_m, inner: string) => {
      const res = this.execPipeline(inner, '', functions);
      return res.stdout.replace(/\r?\n$/, '');
    });
    // Expand ${VAR:-default}
    out = out.replace(/\$\{(\w+):-([^}]*)\}/g, (_m, name: string, defVal: string) => {
      const v = this.vars.get(name);
      return v !== undefined && v !== '' ? v : defVal;
    });
    // Expand ${VAR}
    out = out.replace(/\$\{(\w+)\}/g, (_m, name: string) => this.vars.get(name) ?? '');
    // Expand $VAR and $? $! $#
    out = out.replace(/\$(\w+|[?!#])/g, (_m, name: string) => {
      if (name === '?') return String(this.lastExitCode);
      return this.vars.get(name) ?? '';
    });
    return out;
  }

  private expandGlobsAndBraces(token: string): string[] {
    const braceMatch = token.match(/^(.*)\{([^}]+)\}(.*)$/);
    if (braceMatch && braceMatch[2].includes(',')) {
      const opts = braceMatch[2].split(',');
      return opts.flatMap((o) => this.expandGlobsAndBraces(`${braceMatch[1]}${o}${braceMatch[3]}`));
    }
    if (!token.includes('*') && !token.includes('?')) return [token];
    const dirPart = token.includes('/') ? token.slice(0, token.lastIndexOf('/')) || '/' : this.cwd;
    const patPart = token.includes('/') ? token.slice(token.lastIndexOf('/') + 1) : token;
    const dirNorm = this.normPath(dirPart);
    const regex = new RegExp('^' + patPart.replace(/\./g, '\\.').replace(/\*/g, '.*').replace(/\?/g, '.') + '$');
    const matches: string[] = [];
    for (const k of this.nodes.keys()) {
      if (k === dirNorm) continue;
      const parent = k.slice(0, k.lastIndexOf('/')) || '/';
      if (parent === dirNorm) {
        const name = k.slice(k.lastIndexOf('/') + 1);
        if (regex.test(name)) matches.push(k);
      }
    }
    return matches.length > 0 ? matches.sort() : [token];
  }

  private execSingleCommand(
    stage: string,
    stdin: string,
    functions: Map<string, string[]>,
    skipAlias = false
  ): LinuxExecResult {
    // Support [ ... ] test syntax
    if (stage.startsWith('[') && stage.endsWith(']')) {
      return { stdout: '', stderr: '', exitCode: this.evalTest(stage.slice(1, -1).trim()) ? 0 : 1 };
    }

    const rawTokens = this.tokenizeWithQuotes(stage);
    if (rawTokens.length === 0) return { stdout: '', stderr: '', exitCode: 0 };

    const cmd = rawTokens[0].value;
    if (!skipAlias && this.aliases.has(cmd)) {
      const expanded = stage.replace(/^\S+/, this.aliases.get(cmd)!);
      return this.execSingleCommand(expanded, stdin, functions, true);
    }
    if (functions.has(cmd)) {
      const fnArgs = rawTokens.slice(1).map((t) => (t.singleQuoted ? t.value : this.expandAll(t.value, functions)));
      const fnLines = functions.get(cmd)!;
      return this.execute(fnLines.join('\n'), fnArgs);
    }

    const args = rawTokens
      .slice(1)
      .map((t) => (t.singleQuoted ? t.value : this.expandAll(t.value, functions)))
      .flatMap((t) => (cmd === 'grep' || cmd === 'sed' || cmd === 'awk' || cmd === 'find' ? [t] : this.expandGlobsAndBraces(t)));

    if (this.activeRemoteHost && this.remoteNodes[this.activeRemoteHost] && cmd !== 'ssh') {
      return this.execRemoteCommand(this.remoteNodes[this.activeRemoteHost], cmd, args, stdin);
    }

    switch (cmd) {
      case 'clear':
        return { stdout: '', stderr: '', exitCode: 0, clear: true };
      case 'true':
        return { stdout: '', stderr: '', exitCode: 0 };
      case 'false':
        return { stdout: '', stderr: '', exitCode: 1 };
      case 'pwd':
        return { stdout: this.cwd, stderr: '', exitCode: 0 };
      case 'whoami':
        return { stdout: this.currentUser, stderr: '', exitCode: 0 };
      case 'cd': {
        const target = this.normPath(args[0] ?? '/home/student');
        const node = this.nodes.get(this.resolveSymlinks(target));
        if (!node || node.type !== 'dir') return { stdout: '', stderr: `bash: cd: ${args[0]}: No such file or directory`, exitCode: 1 };
        this.cwd = target;
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'echo':
        return { stdout: args.join(' '), stderr: '', exitCode: 0 };
      case 'printf': {
        const fmt = args[0] ?? '';
        const text = fmt.replace(/\\n/g, '\n').replace(/\\r/g, '\r').replace(/\\t/g, '\t');
        return { stdout: text.endsWith('\n') ? text.slice(0, -1) : text, stderr: '', exitCode: 0 };
      }
      case 'mkdir': {
        const paths = args.filter((a) => !a.startsWith('-'));
        for (const p of paths) this.ensureDir(p);
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'touch': {
        for (const p of args) {
          const n = this.normPath(p);
          if (!this.nodes.has(n)) this.writeFile(n, '');
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'ls': {
        const longFmt = args.some((a) => a.startsWith('-') && a.includes('l'));
        const showAll = args.some((a) => a.startsWith('-') && a.includes('a'));
        const targets = args.filter((a) => !a.startsWith('-'));
        const dir = this.resolveSymlinks(targets[0] ?? this.cwd);
        const node = this.nodes.get(dir);
        if (!node) return { stdout: '', stderr: `ls: cannot access '${targets[0]}': No such file or directory`, exitCode: 2 };
        if (node.type !== 'dir') return { stdout: dir, stderr: '', exitCode: 0 };
        const prefix = dir === '/' ? '/' : `${dir}/`;
        const entries: string[] = [];
        if (showAll) entries.push('.', '..');
        for (const [k, v] of this.nodes.entries()) {
          if (k === dir || !k.startsWith(prefix)) continue;
          const rest = k.slice(prefix.length);
          if (!rest.includes('/')) {
            if (longFmt) {
              const kind = v.type === 'dir' ? 'd' : v.type === 'symlink' ? 'l' : '-';
              const modeOct = v.mode.toString(8).padStart(4, '0');
              const sz = v.sizeOverride ?? v.content.length;
              entries.push(`${kind} ${modeOct} ${v.uid} ${v.gid} ${sz} ${rest}${v.target ? ` -> ${v.target}` : ''}`);
            } else {
              entries.push(rest);
            }
          }
        }
        return { stdout: entries.join(longFmt ? '\n' : '  '), stderr: '', exitCode: 0 };
      }
      case 'cat': {
        const numberAll = args.includes('-n');
        const numberNonBlank = args.includes('-b');
        const files = args.filter((a) => !a.startsWith('-'));
        let rawText = '';
        if (files.length === 0) {
          rawText = stdin;
        } else {
          const out: string[] = [];
          for (const f of files) {
            const content = this.readFile(f);
            if (content === undefined) return { stdout: '', stderr: `cat: ${f}: No such file or directory`, exitCode: 1 };
            out.push(content.replace(/\n$/, ''));
          }
          rawText = out.join('\n');
        }
        if (!numberAll && !numberNonBlank) {
          return { stdout: rawText, stderr: '', exitCode: 0 };
        }
        const lines = rawText.split('\n');
        let lineNo = 1;
        const numbered = lines.map((l) => {
          if (numberNonBlank && l.trim() === '') return '';
          return `${String(lineNo++).padStart(6, ' ')}\t${l}`;
        });
        return { stdout: numbered.join('\n'), stderr: '', exitCode: 0 };
      }
      case 'cp': {
        const paths = args.filter((a) => !a.startsWith('-'));
        if (paths.length < 2) return { stdout: '', stderr: 'cp: missing file operand', exitCode: 1 };
        const destRaw = paths[paths.length - 1];
        const srcs = paths.slice(0, -1);
        const destNorm = this.normPath(destRaw);
        const destNode = this.nodes.get(destNorm);
        for (const s of srcs) {
          const srcNode = this.nodes.get(this.resolveSymlinks(s));
          if (!srcNode) return { stdout: '', stderr: `cp: cannot stat '${s}': No such file`, exitCode: 1 };
          const targetPath = destNode?.type === 'dir' ? `${destNorm}/${s.split('/').pop()}` : destNorm;
          this.nodes.set(targetPath, { ...srcNode });
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'mv': {
        const paths = args.filter((a) => !a.startsWith('-'));
        if (paths.length < 2) return { stdout: '', stderr: 'mv: missing file operand', exitCode: 1 };
        const destNorm = this.normPath(paths[paths.length - 1]);
        const destNode = this.nodes.get(destNorm);
        for (const s of paths.slice(0, -1)) {
          const sn = this.normPath(s);
          const node = this.nodes.get(sn);
          if (!node) return { stdout: '', stderr: `mv: cannot stat '${s}': No such file`, exitCode: 1 };
          const targetPath = destNode?.type === 'dir' ? `${destNorm}/${sn.split('/').pop()}` : destNorm;
          this.nodes.set(targetPath, node);
          this.nodes.delete(sn);
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'rm': {
        const rec = args.some((a) => a.startsWith('-') && (a.includes('r') || a.includes('R')));
        const paths = args.filter((a) => !a.startsWith('-'));
        for (const p of paths) {
          const n = this.normPath(p);
          if (rec) {
            for (const k of Array.from(this.nodes.keys())) {
              if (k === n || k.startsWith(`${n}/`)) this.nodes.delete(k);
            }
          } else {
            this.nodes.delete(n);
          }
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'head':
      case 'tail': {
        let count = 10;
        const files: string[] = [];
        for (let i = 0; i < args.length; i++) {
          if (args[i] === '-n' && args[i + 1]) count = Number(args[++i]);
          else if (!args[i].startsWith('-')) files.push(args[i]);
        }
        const text = files[0] ? (this.readFile(files[0]) ?? '') : stdin;
        const lines = text.replace(/\n$/, '').split('\n');
        const sliced = cmd === 'head' ? lines.slice(0, count) : lines.slice(-count);
        return { stdout: sliced.join('\n'), stderr: '', exitCode: 0 };
      }
      case 'wc': {
        const linesOnly = args.includes('-l');
        const files = args.filter((a) => !a.startsWith('-'));
        const text = files[0] ? (this.readFile(files[0]) ?? '') : stdin;
        const lines = text ? text.replace(/\n$/, '').split('\n').length : 0;
        if (linesOnly) return { stdout: String(lines), stderr: '', exitCode: 0 };
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        return { stdout: `${lines} ${words} ${text.length}`, stderr: '', exitCode: 0 };
      }
      case 'grep':
        return this.cmdGrep(args, stdin);
      case 'sed':
        return this.cmdSed(args, stdin);
      case 'awk':
        return this.cmdAwk(args, stdin);
      case 'sort': {
        const num = args.includes('-n') || args.includes('-nr');
        const rev = args.includes('-r') || args.includes('-nr');
        const files = args.filter((a) => !a.startsWith('-'));
        const text = files[0] ? (this.readFile(files[0]) ?? '') : stdin;
        const lines = text.replace(/\n$/, '').split('\n').filter(Boolean);
        lines.sort((a, b) => (num ? parseFloat(a) - parseFloat(b) : a.localeCompare(b)));
        if (rev) lines.reverse();
        return { stdout: lines.join('\n'), stderr: '', exitCode: 0 };
      }
      case 'uniq': {
        const count = args.includes('-c');
        const lines = stdin.replace(/\n$/, '').split('\n').filter(Boolean);
        const out: string[] = [];
        for (const line of lines) {
          if (out.length === 0) out.push(line);
          else if (out[out.length - 1] !== line) out.push(line);
        }
        if (!count) return { stdout: out.join('\n'), stderr: '', exitCode: 0 };
        const counted: string[] = [];
        let i = 0;
        while (i < lines.length) {
          let j = i + 1;
          while (j < lines.length && lines[j] === lines[i]) j++;
          counted.push(`${String(j - i).padStart(4, ' ')} ${lines[i]}`);
          i = j;
        }
        return { stdout: counted.join('\n'), stderr: '', exitCode: 0 };
      }
      case 'tr': {
        const del = args.includes('-d');
        const pos = args.filter((a) => !a.startsWith('-'));
        if (del && pos[0]) {
          const chars = pos[0].replace(/\\n/g, '\n').replace(/\\r/g, '\r');
          let res = stdin;
          for (const c of chars) res = res.split(c).join('');
          return { stdout: res, stderr: '', exitCode: 0 };
        }
        if (pos.length >= 2) {
          const expandSet = (s: string) =>
            s
              .replace(/a-z/g, 'abcdefghijklmnopqrstuvwxyz')
              .replace(/A-Z/g, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ')
              .replace(/0-9/g, '0123456789');
          const set1 = expandSet(pos[0]);
          const set2 = expandSet(pos[1]);
          let out = '';
          for (const ch of stdin) {
            const idx = set1.indexOf(ch);
            out += idx >= 0 ? set2[Math.min(idx, set2.length - 1)] : ch;
          }
          return { stdout: out, stderr: '', exitCode: 0 };
        }
        return { stdout: stdin, stderr: '', exitCode: 0 };
      }
      case 'find':
        return this.cmdFind(args);
      case 'xargs': {
        const cleanArgs = args.filter((a) => a !== '-0');
        const subCmd = cleanArgs.join(' ').trim() || 'echo';
        const items = stdin.split(/[\s\0]+/).filter(Boolean);
        return this.execSingleCommand(`${subCmd} ${items.join(' ')}`, '', functions);
      }
      case 'chmod': {
        const modeArg = args[0] ?? '';
        for (const target of args.slice(1)) {
          const n = this.normPath(target);
          const node = this.nodes.get(n);
          if (!node) return { stdout: '', stderr: `chmod: cannot access '${target}'`, exitCode: 1 };
          if (/^[0-7]{3,4}$/.test(modeArg)) {
            node.mode = parseInt(modeArg, 8);
          } else if (modeArg === 'u-s') {
            node.mode = node.mode & ~0o4000;
          } else if (modeArg === 'u+s') {
            node.mode = node.mode | 0o4000;
          } else if (modeArg === '+x') {
            node.mode = node.mode | 0o111;
          } else {
            const symMatch = modeArg.match(/^([ugoa]*)([+-=])([rwxst]+)$/);
            if (symMatch) {
              const who = symMatch[1] || 'a';
              const op = symMatch[2];
              const perms = symMatch[3];
              let bits = 0;
              if (perms.includes('r')) bits |= 0o4;
              if (perms.includes('w')) bits |= 0o2;
              if (perms.includes('x')) bits |= 0o1;
              let mask = 0;
              if (who.includes('u') || who.includes('a')) mask |= bits << 6;
              if (who.includes('g') || who.includes('a')) mask |= bits << 3;
              if (who.includes('o') || who.includes('a')) mask |= bits;
              if (op === '+') node.mode |= mask;
              else if (op === '-') node.mode &= ~mask;
              else {
                let clearMask = 0;
                if (who.includes('u') || who.includes('a')) clearMask |= 0o700;
                if (who.includes('g') || who.includes('a')) clearMask |= 0o070;
                if (who.includes('o') || who.includes('a')) clearMask |= 0o007;
                node.mode = (node.mode & ~clearMask) | mask;
              }
            }
          }
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'chown': {
        const ownerSpec = args[0] ?? '';
        const [u, g] = ownerSpec.split(':');
        for (const target of args.slice(1)) {
          const node = this.nodes.get(this.normPath(target));
          if (!node) return { stdout: '', stderr: `chown: cannot access '${target}'`, exitCode: 1 };
          if (u) node.uid = u;
          if (g) node.gid = g;
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'ln': {
        const sym = args.some((a) => a.startsWith('-') && a.includes('s'));
        const pos = args.filter((a) => !a.startsWith('-'));
        if (sym && pos.length >= 2) {
          const target = pos[0];
          const linkPath = this.normPath(pos[1]);
          this.ensureDir(linkPath.slice(0, linkPath.lastIndexOf('/')) || '/');
          this.nodes.set(linkPath, { type: 'symlink', mode: 0o777, uid: this.currentUser, gid: this.currentUser, content: '', target });
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'readlink': {
        const p = args.filter((a) => !a.startsWith('-'))[0] ?? '';
        return { stdout: this.resolveSymlinks(p), stderr: '', exitCode: 0 };
      }
      case 'stat': {
        const fmtIdx = args.indexOf('-c');
        const fmt = fmtIdx >= 0 ? (args[fmtIdx + 1] ?? '%a') : '%a';
        const pos = args.filter((a, idx) => !a.startsWith('-') && idx !== fmtIdx + 1);
        const target = pos[pos.length - 1];
        if (!target) return { stdout: '', stderr: 'stat: missing operand', exitCode: 1 };
        const node = this.nodes.get(this.normPath(target));
        if (!node) return { stdout: '', stderr: `stat: cannot stat '${target}'`, exitCode: 1 };
        const out = fmt
          .replace('%a', node.mode.toString(8))
          .replace('%U', node.uid)
          .replace('%G', node.gid)
          .replace('%n', target);
        return { stdout: out, stderr: '', exitCode: 0 };
      }
      case 'truncate': {
        const sIdx = args.indexOf('-s');
        const sizeStr = sIdx >= 0 ? (args[sIdx + 1] ?? '0') : '0';
        const pos = args.filter((a, idx) => !a.startsWith('-') && idx !== sIdx + 1);
        const rawTarget = pos[pos.length - 1];
        if (!rawTarget) return { stdout: '', stderr: 'truncate: missing file operand', exitCode: 1 };
        const target = this.normPath(rawTarget);
        const mult = sizeStr.toLowerCase().endsWith('m') ? 1024 * 1024 : sizeStr.toLowerCase().endsWith('k') ? 1024 : 1;
        const bytes = parseInt(sizeStr, 10) * mult;
        this.writeFile(target, '');
        const node = this.nodes.get(target)!;
        node.sizeOverride = bytes;
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'mkfs.ext4': {
        const target = this.normPath(args.filter((a) => !a.startsWith('-'))[0] ?? '');
        const node = this.nodes.get(target);
        if (!node) return { stdout: '', stderr: `mkfs.ext4: '${target}' not found`, exitCode: 1 };
        node.fsType = 'ext4';
        node.uuid = makeUuid(target + Date.now());
        return { stdout: `mke2fs: Creating filesystem on ${target} (UUID=${node.uuid})`, stderr: '', exitCode: 0 };
      }
      case 'blkid': {
        const target = this.normPath(args[args.length - 1] ?? '');
        const node = this.nodes.get(target);
        if (!node || !node.uuid) return { stdout: '', stderr: '', exitCode: 2 };
        if (args.includes('-s') && args.includes('UUID') && args.includes('-o') && args.includes('value')) {
          return { stdout: node.uuid, stderr: '', exitCode: 0 };
        }
        if (args.includes('-s') && args.includes('TYPE') && args.includes('-o') && args.includes('value')) {
          return { stdout: node.fsType ?? 'ext4', stderr: '', exitCode: 0 };
        }
        return { stdout: `${target}: UUID="${node.uuid}" TYPE="${node.fsType ?? 'ext4'}"`, stderr: '', exitCode: 0 };
      }
      case 'tar':
        return this.cmdTar(args);
      case 'gzip': {
        const toStdout = args.includes('-c');
        const file = args.filter((a) => !a.startsWith('-'))[0];
        const content = file ? (this.readFile(file) ?? '') : stdin;
        if (toStdout) return { stdout: `GZIP:${content}`, stderr: '', exitCode: 0 };
        if (file) this.writeFile(`${file}.gz`, `GZIP:${content}`);
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'zcat': {
        const file = args[0] ?? '';
        const content = this.readFile(file) ?? '';
        return { stdout: content.startsWith('GZIP:') ? content.slice(5) : content, stderr: '', exitCode: 0 };
      }
      case 'file': {
        const target = this.normPath(args[0] ?? '');
        const node = this.nodes.get(target);
        if (!node) return { stdout: `${target}: cannot open`, stderr: '', exitCode: 1 };
        if (node.archiveKind === 'bzip2' || target.endsWith('.bz2')) return { stdout: `${target}: bzip2 compressed data`, stderr: '', exitCode: 0 };
        if (node.archiveKind === 'xz' || target.endsWith('.xz')) return { stdout: `${target}: XZ compressed data`, stderr: '', exitCode: 0 };
        return { stdout: `${target}: ASCII text`, stderr: '', exitCode: 0 };
      }
      case 'uname':
        return { stdout: args.includes('-r') ? '6.1.0-lpic-web' : 'Linux lpic-web 6.1.0-lpic-web x86_64 GNU/Linux', stderr: '', exitCode: 0 };
      case 'df':
        return {
          stdout: 'Filesystem     1K-blocks    Used Available Use% Mounted on\noverlay         41943040 5033164  36909876  12% /',
          stderr: '',
          exitCode: 0,
        };
      case 'ps': {
        const pidIdx = args.indexOf('-p');
        if (pidIdx >= 0) {
          const pid = Number(args[pidIdx + 1]);
          const p = this.processes.find((x) => x.pid === pid);
          if (!p) return { stdout: '', stderr: '', exitCode: 1 };
          if (args.includes('ni=')) return { stdout: String(p.nice), stderr: '', exitCode: 0 };
          if (args.includes('stat=')) return { stdout: p.stat, stderr: '', exitCode: 0 };
          return { stdout: `${p.pid} ${p.nice} ${p.cmd}`, stderr: '', exitCode: 0 };
        }
        return {
          stdout: ['PID  NI STAT CMD', ...this.processes.map((p) => `${p.pid}  ${p.nice}  ${p.stat}    ${p.cmd}`)].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      }
      case 'kill': {
        const sigZero = args.includes('-0');
        const pid = Number(args[args.length - 1]);
        const proc = this.processes.find((p) => p.pid === pid);
        if (!proc || proc.stat === 'Z') return { stdout: '', stderr: `kill: (${pid}) - No such process`, exitCode: 1 };
        if (!sigZero) proc.stat = 'Z';
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'groupadd': {
        const gname = args.filter((a) => !a.startsWith('-'))[0];
        if (gname && !this.groups.has(gname)) {
          this.groups.set(gname, 1000 + this.groups.size);
          this.syncEtcFiles();
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'groupdel': {
        const gname = args[0];
        if (gname) {
          this.groups.delete(gname);
          this.syncEtcFiles();
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'useradd': {
        const pos = args.filter((a) => !a.startsWith('-'));
        const gIdx = args.indexOf('-G');
        const priIdx = args.indexOf('-g');
        const extraGrp = gIdx >= 0 ? args[gIdx + 1] : undefined;
        const priGrp = priIdx >= 0 ? args[priIdx + 1] : undefined;
        const uname = pos[pos.length - 1];
        if (uname && !this.users.has(uname)) {
          const gid = priGrp && this.groups.has(priGrp) ? this.groups.get(priGrp)! : 1000 + this.users.size;
          if (!priGrp) this.groups.set(uname, gid);
          const groups = [priGrp ?? uname];
          if (extraGrp && !groups.includes(extraGrp)) groups.push(extraGrp);
          this.users.set(uname, { name: uname, uid: 1000 + this.users.size, gid, groups, locked: false });
          if (args.includes('-m')) this.ensureDir(`/home/${uname}`);
          this.syncEtcFiles();
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'userdel': {
        const uname = args.filter((a) => !a.startsWith('-'))[0];
        if (uname) {
          this.users.delete(uname);
          this.syncEtcFiles();
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'usermod': {
        const uname = args[args.length - 1];
        const u = this.users.get(uname);
        if (!u) return { stdout: '', stderr: `usermod: user '${uname}' does not exist`, exitCode: 6 };
        if (args.includes('-L')) u.locked = true;
        if (args.includes('-U')) u.locked = false;
        this.syncEtcFiles();
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'id': {
        const onlyGroups = args.includes('-nG');
        const uname = args.filter((a) => !a.startsWith('-'))[0] ?? this.currentUser;
        const u = this.users.get(uname);
        if (!u) return { stdout: '', stderr: `id: '${uname}': no such user`, exitCode: 1 };
        if (onlyGroups) return { stdout: u.groups.join(' '), stderr: '', exitCode: 0 };
        return { stdout: `uid=${u.uid}(${u.name}) gid=${u.gid}(${u.groups[0]}) groups=${u.groups.join(',')}`, stderr: '', exitCode: 0 };
      }
      case 'getent': {
        if (args[0] === 'group' && args[1]) {
          const gid = this.groups.get(args[1]);
          if (gid === undefined) return { stdout: '', stderr: '', exitCode: 2 };
          return { stdout: `${args[1]}:x:${gid}:`, stderr: '', exitCode: 0 };
        }
        return { stdout: '', stderr: '', exitCode: 2 };
      }
      case 'visudo': {
        const fIdx = args.indexOf('-cf');
        const pathArg = fIdx >= 0 ? args[fIdx + 1] : '/etc/sudoers';
        const content = this.readFile(pathArg);
        if (!content || !content.includes('ALL=')) return { stdout: '', stderr: `${pathArg}: syntax error`, exitCode: 1 };
        return { stdout: `${pathArg}: parsed OK`, stderr: '', exitCode: 0 };
      }
      case 'dpkg': {
        if (args[0] === '-S') {
          if (args[1] === '/bin/bash') return { stdout: 'bash: /bin/bash', stderr: '', exitCode: 0 };
          if (args[1] === '/usr/bin/python3') return { stdout: 'python3-minimal: /usr/bin/python3', stderr: '', exitCode: 0 };
          return { stdout: '', stderr: `dpkg-query: no path found matching pattern ${args[1]}`, exitCode: 1 };
        }
        if (args[0] === '-l') {
          const pkg = args[1] ?? 'grep';
          return { stdout: `ii  ${pkg}           3.8-5        amd64        GNU ${pkg}`, stderr: '', exitCode: 0 };
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'rpm': {
        if (args[0] === '-qf' && args[1] === '/usr/bin/gawk') return { stdout: 'gawk-5.1.0-6.el9.x86_64', stderr: '', exitCode: 0 };
        if (args[0] === '-ql' && args[1] === 'bash') return { stdout: '/etc/skel/.bashrc\n/usr/bin/bash\n/usr/bin/sh', stderr: '', exitCode: 0 };
        if (args[0] === '-qc' && args[1] === 'cronie') return { stdout: '/etc/anacrontab\n/etc/cron.deny\n/etc/pam.d/crond\n/etc/sysconfig/crond', stderr: '', exitCode: 0 };
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'ldd':
        return {
          stdout: '\tlinux-vdso.so.1 (0x00007fff)\n\tlibtinfo.so.6 => /lib64/libtinfo.so.6\n\tlibc.so.6 => /lib64/libc.so.6',
          stderr: '',
          exitCode: 0,
        };
      case 'ip':
        if (args.includes('-6')) {
          const rest = args.filter((a) => a !== '-6');
          if ((rest[0] === 'addr' || rest[0] === 'a') && rest[1] === 'add' && rest[2]) {
            const cidr = rest[2];
            const devIdx = rest.indexOf('dev');
            const iface = devIdx >= 0 ? (rest[devIdx + 1] ?? 'eth0') : 'eth0';
            if (!this.ipv6Addrs.some((x) => x.cidr === cidr && x.iface === iface)) {
              this.ipv6Addrs.push({ iface, cidr });
            }
            return { stdout: '', stderr: '', exitCode: 0 };
          }
          if (rest[0] === 'route' || rest[0] === 'r') {
            if (rest[1] === 'add' && rest[2]) {
              const viaIdx = rest.indexOf('via');
              const via = viaIdx >= 0 ? (rest[viaIdx + 1] ?? 'fe80::1') : 'eth0';
              this.ipv6Routes.push({ dest: rest[2], via });
              return { stdout: '', stderr: '', exitCode: 0 };
            }
            return {
              stdout: [
                '::1 dev lo proto kernel metric 256',
                ...this.ipv6Routes.map((r) => `${r.dest} via ${r.via} dev eth0 metric 1024`),
              ].join('\n'),
              stderr: '',
              exitCode: 0,
            };
          }
          return {
            stdout: [
              '1: lo: <LOOPBACK,UP>\n    inet6 ::1/128 scope host',
              ...this.ipv6Addrs.map((a, idx) => `${idx + 2}: ${a.iface}: <BROADCAST,UP>\n    inet6 ${a.cidr} scope global`),
            ].join('\n'),
            stderr: '',
            exitCode: 0,
          };
        }
        if (args.includes('route') || args.includes('r')) {
          const baseRoute = '172.28.0.0/16 dev eth0 proto kernel scope link src 172.28.0.2';
          if (this.connectedWifi) {
            return {
              stdout: `default via 192.168.50.1 dev wlan0 proto dhcp\n${baseRoute}\n192.168.50.0/24 dev wlan0 proto kernel scope link src ${this.connectedWifi.ip}`,
              stderr: '',
              exitCode: 0,
            };
          }
          return { stdout: baseRoute, stderr: '', exitCode: 0 };
        }
        return {
          stdout: [
            '1: lo: <LOOPBACK,UP>\n    inet 127.0.0.1/8 scope host lo',
            '2: eth0: <BROADCAST,UP>\n    inet 172.28.0.2/16 brd 172.28.255.255 scope global eth0',
            ...(this.connectedWifi
              ? [`3: wlan0: <BROADCAST,UP>\n    inet ${this.connectedWifi.ip}/24 brd 192.168.50.255 scope global wlan0`]
              : []),
          ].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      case 'ping': {
        const host = args.filter((a) => !a.startsWith('-')).pop() ?? '';
        if (host === '127.0.0.1' || host === 'localhost') {
          return { stdout: `PING ${host} (127.0.0.1): 56 data bytes\n64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.05 ms`, stderr: '', exitCode: 0 };
        }
        if (this.peer && host === this.peer.hostname) {
          return { stdout: `PING ${host} (172.28.0.3): 56 data bytes\n64 bytes from 172.28.0.3: icmp_seq=1 ttl=64 time=0.12 ms`, stderr: '', exitCode: 0 };
        }
        if (this.connectedWifi) {
          const hostsTxt = this.readFile('/etc/hosts') ?? '';
          for (const line of hostsTxt.split(/\r?\n/)) {
            const parts = line.trim().split(/\s+/);
            if (parts.length >= 2 && parts.slice(1).includes(host)) {
              return { stdout: `PING ${host} (${parts[0]}): 56 data bytes\n64 bytes from ${parts[0]}: icmp_seq=1 ttl=64 time=1.42 ms`, stderr: '', exitCode: 0 };
            }
          }
          if (host === 'srv-gw' || host === '192.168.50.1') {
            return { stdout: `PING ${host} (192.168.50.1): 56 data bytes\n64 bytes from 192.168.50.1: icmp_seq=1 ttl=64 time=1.18 ms`, stderr: '', exitCode: 0 };
          }
        }
        return { stdout: '', stderr: `ping: ${host}: Name or service not known`, exitCode: 2 };
      }
      case 'curl': {
        const headOnly = args.includes('-I');
        const url = args.find((a) => a.startsWith('http')) ?? '';
        const m = url.match(/^https?:\/\/([^/:]+)(?::(\d+))?(\/.*)?$/);
        if (!m || !this.peer || m[1] !== this.peer.hostname) {
          return { stdout: '', stderr: `curl: (6) Could not resolve host`, exitCode: 6 };
        }
        const port = Number(m[2] ?? '80');
        const reqPath = m[3] ?? '/';
        if (!this.peer.openPorts.includes(port)) {
          return { stdout: '', stderr: `curl: (7) Failed to connect to ${m[1]} port ${port}`, exitCode: 7 };
        }
        const body = this.peer.httpFiles[reqPath];
        if (body === undefined) return { stdout: '404 Not Found', stderr: '', exitCode: 0 };
        if (headOnly) {
          return { stdout: `HTTP/1.0 200 OK\r\nServer: SimpleHTTP/0.6 Python/3.12\r\nContent-Length: ${body.length}`, stderr: '', exitCode: 0 };
        }
        return { stdout: body, stderr: '', exitCode: 0 };
      }
      case 'su': {
        const cIdx = args.indexOf('-c');
        const targetCmd = cIdx >= 0 ? args[cIdx + 1] : '';
        const userPos = args.filter((a, idx) => !a.startsWith('-') && idx !== cIdx + 1 && args[idx - 1] !== '-s');
        const runAs = userPos[0] ?? 'root';
        const prevUser = this.currentUser;
        this.currentUser = runAs;
        try {
          const scriptNode = this.nodes.get(this.normPath(targetCmd));
          if (scriptNode && scriptNode.type === 'file') {
            if (!this.canUserAccess(scriptNode, runAs, true, false)) {
              return { stdout: '', stderr: `bash: ${targetCmd}: Permission denied`, exitCode: 126 };
            }
            if (scriptNode.content.includes('\r')) {
              return { stdout: '', stderr: `bash: ${targetCmd}: /bin/bash^M: bad interpreter: No such file or directory`, exitCode: 126 };
            }
            const res = this.execute(scriptNode.content);
            return res;
          }
          return this.execute(targetCmd);
        } finally {
          this.currentUser = prevUser;
        }
      }
      case 'bash': {
        if (args.includes('--version')) {
          return { stdout: 'GNU bash, version 5.2.15(1)-release (x86_64-pc-linux-gnu)', stderr: '', exitCode: 0 };
        }
        if (args[0] === '-c' && args[1]) {
          return this.execute(args[1], args.slice(2));
        }
        const scriptPath = args[0];
        if (!scriptPath) return { stdout: '', stderr: '', exitCode: 0 };
        const content = this.readFile(scriptPath);
        if (content === undefined) return { stdout: '', stderr: `bash: ${scriptPath}: No such file or directory`, exitCode: 127 };
        return this.execute(content, args.slice(1));
      }
      case 'help':
        return {
          stdout: [
            `Terminal Web Linux (${this.distro}) — ${BASH_COMMANDS.length} comandos disponibles:`,
            '  Usa el botón "Comandos Bash" arriba para buscar, filtrar o insertar cualquier comando.',
            '  Pulsa Tab para autocompletar nombres de comandos, o ejecuta `man <comando>` para ver ayuda.',
            '  Categorías: Archivos, Texto, Permisos, Procesos, Usuarios, Discos, Paquetes, Red, Sistema, Compresión, Scripting.',
          ].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      // --- Extended Bash & LPIC commands ---
      case 'rmdir': {
        for (const p of args.filter((a) => !a.startsWith('-'))) {
          const n = this.normPath(p);
          const node = this.nodes.get(n);
          if (!node || node.type !== 'dir') {
            return { stdout: '', stderr: `rmdir: failed to remove '${p}': Not a directory`, exitCode: 1 };
          }
          const prefix = n === '/' ? '/' : `${n}/`;
          const hasChild = Array.from(this.nodes.keys()).some((k) => k !== n && k.startsWith(prefix));
          if (hasChild) {
            return { stdout: '', stderr: `rmdir: failed to remove '${p}': Directory not empty`, exitCode: 1 };
          }
          this.nodes.delete(n);
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'chgrp': {
        const grp = args[0] ?? '';
        for (const target of args.slice(1)) {
          const node = this.nodes.get(this.normPath(target));
          if (!node) return { stdout: '', stderr: `chgrp: cannot access '${target}'`, exitCode: 1 };
          if (grp) node.gid = grp;
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'umask': {
        if (args.length === 0) {
          return { stdout: this.umaskVal.toString(8).padStart(4, '0'), stderr: '', exitCode: 0 };
        }
        if (/^[0-7]{3,4}$/.test(args[0])) {
          this.umaskVal = parseInt(args[0], 8);
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'sudo': {
        if (args.length === 0) return { stdout: 'usage: sudo <command>', stderr: '', exitCode: 1 };
        const prevUser = this.currentUser;
        this.currentUser = 'root';
        try {
          return this.execSingleCommand(args.join(' '), stdin, functions);
        } finally {
          this.currentUser = prevUser;
        }
      }
      case 'tee': {
        const append = args.includes('-a');
        const files = args.filter((a) => !a.startsWith('-'));
        for (const f of files) {
          this.writeFile(f, stdin ? (stdin.endsWith('\n') ? stdin : `${stdin}\n`) : '', append);
        }
        return { stdout: stdin, stderr: '', exitCode: 0 };
      }
      case 'cut': {
        let delim = '\t';
        let fieldSpec = '';
        let charSpec = '';
        const files: string[] = [];
        for (let i = 0; i < args.length; i++) {
          const a = args[i];
          if (a === '-d' && args[i + 1]) delim = args[++i];
          else if (a.startsWith('-d') && a.length > 2) delim = a.slice(2);
          else if (a === '-f' && args[i + 1]) fieldSpec = args[++i];
          else if (a.startsWith('-f') && a.length > 2) fieldSpec = a.slice(2);
          else if (a === '-c' && args[i + 1]) charSpec = args[++i];
          else if (!a.startsWith('-')) files.push(a);
        }
        const text = files[0] ? (this.readFile(files[0]) ?? '') : stdin;
        const parseIndices = (spec: string): number[] => {
          const out: number[] = [];
          for (const part of spec.split(',').filter(Boolean)) {
            if (part.includes('-')) {
              const [s, e] = part.split('-').map(Number);
              for (let k = s; k <= e; k++) out.push(k);
            } else {
              out.push(Number(part));
            }
          }
          return out.filter((n) => Number.isFinite(n) && n > 0);
        };
        const lines = text.replace(/\n$/, '').split('\n');
        const resultLines = lines.map((line) => {
          if (charSpec) {
            return parseIndices(charSpec)
              .map((idx) => line[idx - 1] ?? '')
              .join('');
          }
          if (fieldSpec) {
            const cols = line.split(delim);
            return parseIndices(fieldSpec)
              .map((idx) => cols[idx - 1] ?? '')
              .join(delim);
          }
          return line;
        });
        return { stdout: resultLines.join('\n'), stderr: '', exitCode: 0 };
      }
      case 'nl': {
        const files = args.filter((a) => !a.startsWith('-'));
        const text = files[0] ? (this.readFile(files[0]) ?? '') : stdin;
        let lineNo = 1;
        const lines = text.replace(/\n$/, '').split('\n').map((l) => {
          if (l.trim() === '') return '';
          return `${String(lineNo++).padStart(6, ' ')}\t${l}`;
        });
        return { stdout: lines.join('\n'), stderr: '', exitCode: 0 };
      }
      case 'paste': {
        let delim = '\t';
        const files: string[] = [];
        for (let i = 0; i < args.length; i++) {
          if (args[i] === '-d' && args[i + 1]) delim = args[++i];
          else if (args[i].startsWith('-d') && args[i].length > 2) delim = args[i].slice(2);
          else if (!args[i].startsWith('-')) files.push(args[i]);
        }
        const lists = files.map((f) => (this.readFile(f) ?? '').replace(/\n$/, '').split('\n'));
        const maxLen = Math.max(0, ...lists.map((l) => l.length));
        const out: string[] = [];
        for (let i = 0; i < maxLen; i++) {
          out.push(lists.map((l) => l[i] ?? '').join(delim));
        }
        return { stdout: out.join('\n'), stderr: '', exitCode: 0 };
      }
      case 'fmt': {
        let width = 75;
        const files: string[] = [];
        for (let i = 0; i < args.length; i++) {
          if (args[i] === '-w' && args[i + 1]) width = Number(args[++i]) || 75;
          else if (!args[i].startsWith('-')) files.push(args[i]);
        }
        const text = files[0] ? (this.readFile(files[0]) ?? '') : stdin;
        const paragraphs = text.split(/\n\s*\n/);
        const wrapped = paragraphs.map((p) => {
          const words = p.trim().split(/\s+/).filter(Boolean);
          const lines: string[] = [];
          let cur = '';
          for (const w of words) {
            if (!cur) cur = w;
            else if (cur.length + 1 + w.length <= width) cur += ` ${w}`;
            else {
              lines.push(cur);
              cur = w;
            }
          }
          if (cur) lines.push(cur);
          return lines.join('\n');
        });
        return { stdout: wrapped.join('\n\n'), stderr: '', exitCode: 0 };
      }
      case 'pr': {
        const files = args.filter((a) => !a.startsWith('-'));
        const name = files[0] ?? 'stdin';
        const text = files[0] ? (this.readFile(files[0]) ?? '') : stdin;
        const header = `\n2026-12-16 12:00  ${name}  Page 1\n\n`;
        return { stdout: `${header}${text}`, stderr: '', exitCode: 0 };
      }
      case 'diff': {
        const files = args.filter((a) => !a.startsWith('-'));
        if (files.length < 2) return { stdout: '', stderr: 'diff: missing operand', exitCode: 2 };
        const aLines = (this.readFile(files[0]) ?? '').replace(/\n$/, '').split('\n');
        const bLines = (this.readFile(files[1]) ?? '').replace(/\n$/, '').split('\n');
        const out: string[] = [];
        const max = Math.max(aLines.length, bLines.length);
        for (let i = 0; i < max; i++) {
          if (aLines[i] !== bLines[i]) {
            if (aLines[i] !== undefined) out.push(`< ${aLines[i]}`);
            if (bLines[i] !== undefined) out.push(`> ${bLines[i]}`);
          }
        }
        return { stdout: out.join('\n'), stderr: '', exitCode: out.length > 0 ? 1 : 0 };
      }
      case 'comm': {
        const files = args.filter((a) => !a.startsWith('-'));
        if (files.length < 2) return { stdout: '', stderr: 'comm: missing operand', exitCode: 1 };
        const aLines = (this.readFile(files[0]) ?? '').replace(/\n$/, '').split('\n').filter(Boolean);
        const bSet = new Set((this.readFile(files[1]) ?? '').replace(/\n$/, '').split('\n').filter(Boolean));
        const aSet = new Set(aLines);
        const out: string[] = [];
        for (const l of aLines) out.push(bSet.has(l) ? `\t\t${l}` : l);
        for (const l of bSet) if (!aSet.has(l)) out.push(`\t${l}`);
        return { stdout: out.join('\n'), stderr: '', exitCode: 0 };
      }
      case 'join': {
        const files = args.filter((a) => !a.startsWith('-'));
        if (files.length < 2) return { stdout: '', stderr: 'join: missing operand', exitCode: 1 };
        const aLines = (this.readFile(files[0]) ?? '').replace(/\n$/, '').split('\n').filter(Boolean);
        const bMap = new Map<string, string>();
        for (const bl of (this.readFile(files[1]) ?? '').replace(/\n$/, '').split('\n').filter(Boolean)) {
          const [key, ...rest] = bl.split(/\s+/);
          bMap.set(key, rest.join(' '));
        }
        const out: string[] = [];
        for (const al of aLines) {
          const [key, ...rest] = al.split(/\s+/);
          if (bMap.has(key)) out.push([key, ...rest, bMap.get(key)!].filter(Boolean).join(' '));
        }
        return { stdout: out.join('\n'), stderr: '', exitCode: 0 };
      }
      case 'expand': {
        const files = args.filter((a) => !a.startsWith('-'));
        const text = files[0] ? (this.readFile(files[0]) ?? '') : stdin;
        return { stdout: text.replace(/\t/g, '        '), stderr: '', exitCode: 0 };
      }
      case 'unexpand': {
        const files = args.filter((a) => !a.startsWith('-'));
        const text = files[0] ? (this.readFile(files[0]) ?? '') : stdin;
        return { stdout: text.replace(/ {8}/g, '\t'), stderr: '', exitCode: 0 };
      }
      case 'od': {
        const files = args.filter((a) => !a.startsWith('-'));
        const text = files[0] ? (this.readFile(files[0]) ?? '') : stdin;
        const bytes = Array.from(text).slice(0, 32).map((ch) => ch.charCodeAt(0).toString(16).padStart(2, '0'));
        return { stdout: `0000000 ${bytes.join(' ')}`, stderr: '', exitCode: 0 };
      }
      case 'strings': {
        const files = args.filter((a) => !a.startsWith('-'));
        const text = files[0] ? (this.readFile(files[0]) ?? '') : stdin;
        const matches = text.match(/[\x20-\x7e]{4,}/g) ?? [];
        return { stdout: matches.join('\n'), stderr: '', exitCode: 0 };
      }
      case 'less':
      case 'more': {
        const files = args.filter((a) => !a.startsWith('-'));
        const text = files[0] ? this.readFile(files[0]) : stdin;
        if (text === undefined) return { stdout: '', stderr: `${cmd}: ${files[0]}: No such file or directory`, exitCode: 1 };
        return { stdout: text.replace(/\n$/, ''), stderr: '', exitCode: 0 };
      }
      case 'rev': {
        const files = args.filter((a) => !a.startsWith('-'));
        const text = files[0] ? (this.readFile(files[0]) ?? '') : stdin;
        const out = text.replace(/\n$/, '').split('\n').map((l) => l.split('').reverse().join('')).join('\n');
        return { stdout: out, stderr: '', exitCode: 0 };
      }
      case 'tac': {
        const files = args.filter((a) => !a.startsWith('-'));
        const text = files[0] ? (this.readFile(files[0]) ?? '') : stdin;
        const out = text.replace(/\n$/, '').split('\n').reverse().join('\n');
        return { stdout: out, stderr: '', exitCode: 0 };
      }
      case 'seq': {
        const nums = args.map(Number).filter((n) => Number.isFinite(n));
        let start = 1;
        let step = 1;
        let end = nums[0] ?? 1;
        if (nums.length === 2) {
          start = nums[0];
          end = nums[1];
        } else if (nums.length >= 3) {
          start = nums[0];
          step = nums[1];
          end = nums[2];
        }
        const out: number[] = [];
        for (let i = start; step > 0 ? i <= end : i >= end; i += step) {
          out.push(i);
          if (out.length > 500) break;
        }
        return { stdout: out.join('\n'), stderr: '', exitCode: 0 };
      }
      case 'basename': {
        const p = args[0] ?? '';
        const suffix = args[1];
        let base = p.replace(/\/+$/, '').split('/').pop() ?? '';
        if (suffix && base.endsWith(suffix)) base = base.slice(0, -suffix.length);
        return { stdout: base, stderr: '', exitCode: 0 };
      }
      case 'dirname': {
        const p = (args[0] ?? '').replace(/\/+$/, '');
        const idx = p.lastIndexOf('/');
        return { stdout: idx < 0 ? '.' : idx === 0 ? '/' : p.slice(0, idx), stderr: '', exitCode: 0 };
      }
      case 'realpath': {
        const p = args[0] ?? this.cwd;
        return { stdout: this.resolveSymlinks(p), stderr: '', exitCode: 0 };
      }
      case 'which':
      case 'whereis':
      case 'type': {
        const target = args.filter((a) => !a.startsWith('-'))[0] ?? '';
        if (!target) return { stdout: '', stderr: '', exitCode: 1 };
        if (this.aliases.has(target)) {
          return { stdout: `${target} is aliased to \`${this.aliases.get(target)}\``, stderr: '', exitCode: 0 };
        }
        const builtins = new Set(['echo', 'cd', 'pwd', 'export', 'unset', 'alias', 'unalias', 'type', 'umask', 'jobs', 'history', 'test', 'true', 'false', 'exit']);
        if (cmd === 'type' && builtins.has(target)) {
          return { stdout: `${target} is a shell builtin`, stderr: '', exitCode: 0 };
        }
        const known = findBashCommand(target);
        if (!known) return { stdout: '', stderr: `${cmd}: ${target} not found`, exitCode: 1 };
        const binPath = `/usr/bin/${target}`;
        if (cmd === 'whereis') return { stdout: `${target}: ${binPath} /usr/share/man/man1/${target}.1.gz`, stderr: '', exitCode: 0 };
        if (cmd === 'type') return { stdout: `${target} is ${binPath}`, stderr: '', exitCode: 0 };
        return { stdout: binPath, stderr: '', exitCode: 0 };
      }
      case 'locate': {
        const pat = (args.filter((a) => !a.startsWith('-'))[0] ?? '').toLowerCase();
        const hits = Array.from(this.nodes.keys()).filter((k) => k.toLowerCase().includes(pat)).sort();
        return { stdout: hits.join('\n'), stderr: '', exitCode: hits.length > 0 ? 0 : 1 };
      }
      case 'du': {
        const target = this.normPath(args.filter((a) => !a.startsWith('-'))[0] ?? this.cwd);
        const prefix = target === '/' ? '/' : `${target}/`;
        let total = 0;
        for (const [k, node] of this.nodes.entries()) {
          if (k === target || k.startsWith(prefix)) total += node.sizeOverride ?? node.content.length;
        }
        const kb = Math.max(4, Math.ceil(total / 1024));
        return { stdout: `${kb}K\t${target}`, stderr: '', exitCode: 0 };
      }
      case 'dd': {
        const kv = new Map<string, string>();
        for (const a of args) {
          const idx = a.indexOf('=');
          if (idx > 0) kv.set(a.slice(0, idx), a.slice(idx + 1));
        }
        const inFile = kv.get('if');
        const outFile = kv.get('of');
        const content = inFile ? (this.readFile(inFile) ?? '') : stdin;
        if (outFile) this.writeFile(outFile, content);
        const bytes = content.length;
        return {
          stdout: outFile ? '' : content,
          stderr: `1+0 records in\n1+0 records out\n${bytes} bytes copied`,
          exitCode: 0,
        };
      }
      case 'split': {
        let linesPer = 1000;
        const pos: string[] = [];
        for (let i = 0; i < args.length; i++) {
          if (args[i] === '-l' && args[i + 1]) linesPer = Number(args[++i]) || 1000;
          else if (!args[i].startsWith('-')) pos.push(args[i]);
        }
        const text = pos[0] ? (this.readFile(pos[0]) ?? '') : stdin;
        const prefix = pos[1] ?? 'x';
        const lines = text.replace(/\n$/, '').split('\n');
        let idx = 0;
        for (let i = 0; i < lines.length; i += linesPer) {
          const suffix = String.fromCharCode(97 + Math.floor(idx / 26)) + String.fromCharCode(97 + (idx % 26));
          this.writeFile(`${prefix}${suffix}`, lines.slice(i, i + linesPer).join('\n') + '\n');
          idx++;
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'md5sum':
      case 'sha256sum': {
        const files = args.filter((a) => !a.startsWith('-'));
        if (files.length === 0) {
          const base = makeUuid(`${cmd}:${stdin}`).replace(/-/g, '');
          const hash = cmd === 'sha256sum' ? `${base}${base}` : base;
          return { stdout: `${hash}  -`, stderr: '', exitCode: 0 };
        }
        const outLines = files.map((target) => {
          const text = this.readFile(target) ?? '';
          const base = makeUuid(`${cmd}:${text}`).replace(/-/g, '');
          const hash = cmd === 'sha256sum' ? `${base}${base}` : base;
          return `${hash}  ${target}`;
        });
        return { stdout: outLines.join('\n'), stderr: '', exitCode: 0 };
      }
      case 'gunzip': {
        const f = args.filter((a) => !a.startsWith('-'))[0];
        if (f) {
          const content = this.readFile(f) ?? '';
          const outName = f.endsWith('.gz') ? f.slice(0, -3) : `${f}.out`;
          this.writeFile(outName, content.startsWith('GZIP:') ? content.slice(5) : content);
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'bzip2':
      case 'xz': {
        const toStdout = args.includes('-c');
        const ext = cmd === 'bzip2' ? '.bz2' : '.xz';
        const tag = cmd === 'bzip2' ? 'BZIP2:' : 'XZ:';
        const file = args.filter((a) => !a.startsWith('-'))[0];
        const content = file ? (this.readFile(file) ?? '') : stdin;
        if (toStdout) return { stdout: `${tag}${content}`, stderr: '', exitCode: 0 };
        if (file) {
          this.writeFile(`${file}${ext}`, `${tag}${content}`);
          const node = this.nodes.get(this.normPath(`${file}${ext}`));
          if (node) node.archiveKind = cmd === 'bzip2' ? 'bzip2' : 'xz';
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'bunzip2':
      case 'unxz': {
        const ext = cmd === 'bunzip2' ? '.bz2' : '.xz';
        const tag = cmd === 'bunzip2' ? 'BZIP2:' : 'XZ:';
        const f = args.filter((a) => !a.startsWith('-'))[0];
        if (f) {
          const content = this.readFile(f) ?? '';
          const outName = f.endsWith(ext) ? f.slice(0, -ext.length) : `${f}.out`;
          this.writeFile(outName, content.startsWith(tag) ? content.slice(tag.length) : content);
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'bzcat':
      case 'xzcat': {
        const tag = cmd === 'bzcat' ? 'BZIP2:' : 'XZ:';
        const f = args[0] ?? '';
        const content = this.readFile(f) ?? '';
        return { stdout: content.startsWith(tag) ? content.slice(tag.length) : content, stderr: '', exitCode: 0 };
      }
      case 'cpio': {
        if (args.some((a) => a.includes('o'))) {
          const items = stdin.split(/\r?\n/).filter(Boolean);
          const payload: Record<string, string> = {};
          for (const it of items) {
            const c = this.readFile(it);
            if (c !== undefined) payload[it] = c;
          }
          return { stdout: JSON.stringify({ cpio: payload }), stderr: `${items.length} blocks`, exitCode: 0 };
        }
        if (args.some((a) => a.includes('t'))) {
          try {
            const parsed = JSON.parse(stdin) as { cpio: Record<string, string> };
            return { stdout: Object.keys(parsed.cpio).join('\n'), stderr: '', exitCode: 0 };
          } catch {
            return { stdout: '', stderr: '', exitCode: 0 };
          }
        }
        if (args.some((a) => a.includes('i'))) {
          try {
            const parsed = JSON.parse(stdin) as { cpio: Record<string, string> };
            for (const [k, v] of Object.entries(parsed.cpio)) this.writeFile(k, v);
          } catch {
            // ignore non-json stdin
          }
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'top': {
        return {
          stdout: [
            `top - 12:00:00 up 3 days,  2:14,  1 user,  load average: 0.12, 0.08, 0.04`,
            `Tasks: ${this.processes.length} total,   1 running, ${Math.max(0, this.processes.length - 1)} sleeping`,
            'PID   USER      PR  NI  S  %CPU  %MEM  COMMAND',
            ...this.processes.map((p) => `${String(p.pid).padEnd(5)} root      20  ${String(p.nice).padStart(2)}  ${p.stat}   0.1   0.3  ${p.cmd}`),
          ].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      }
      case 'uptime':
        return { stdout: ' 12:00:00 up 3 days,  2:14,  1 user,  load average: 0.12, 0.08, 0.04', stderr: '', exitCode: 0 };
      case 'free':
        return {
          stdout: args.includes('-h')
            ? '               total        used        free      shared  buff/cache   available\nMem:           7.8Gi       1.4Gi       4.2Gi        32Mi       2.2Gi       6.1Gi\nSwap:          2.0Gi          0B       2.0Gi'
            : '               total        used        free      shared  buff/cache   available\nMem:         8192000     1450000     4400000       32768     2342000     6400000\nSwap:        2097152           0     2097152',
          stderr: '',
          exitCode: 0,
        };
      case 'jobs':
        return { stdout: '', stderr: '', exitCode: 0 };
      case 'nice': {
        let niceVal = 10;
        let idx = 0;
        if (args[0] === '-n' && args[1]) {
          niceVal = Number(args[1]) || 10;
          idx = 2;
        } else if (args[0] && /^-\d+$/.test(args[0])) {
          niceVal = Number(args[0].slice(1));
          idx = 1;
        }
        const sub = args.slice(idx).join(' ');
        if (!sub) return { stdout: String(niceVal), stderr: '', exitCode: 0 };
        return this.execSingleCommand(sub, stdin, functions);
      }
      case 'renice': {
        const pIdx = args.indexOf('-p');
        const pid = pIdx >= 0 ? Number(args[pIdx + 1]) : Number(args[args.length - 1]);
        const nIdx = args.indexOf('-n');
        const newNice = nIdx >= 0 ? Number(args[nIdx + 1]) : Number(args[0]);
        const proc = this.processes.find((p) => p.pid === pid);
        if (!proc) return { stdout: '', stderr: `renice: failed to get priority for ${pid}`, exitCode: 1 };
        const old = proc.nice;
        if (Number.isFinite(newNice)) proc.nice = newNice;
        return { stdout: `${pid} (process ID) old priority ${old}, new priority ${proc.nice}`, stderr: '', exitCode: 0 };
      }
      case 'nohup': {
        const sub = args.join(' ');
        return sub ? this.execSingleCommand(sub, stdin, functions) : { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'pkill':
      case 'killall': {
        const pat = args.filter((a) => !a.startsWith('-')).pop() ?? '';
        const sigZero = args.includes('-0');
        let matched = false;
        for (const p of this.processes) {
          if (p.stat !== 'Z' && pat && p.cmd.includes(pat)) {
            matched = true;
            if (!sigZero) p.stat = 'Z';
          }
        }
        return { stdout: '', stderr: matched ? '' : `${cmd}: no process found`, exitCode: matched ? 0 : 1 };
      }
      case 'pgrep': {
        const withName = args.includes('-l');
        const pat = args.filter((a) => !a.startsWith('-')).pop() ?? '';
        const hits = this.processes.filter((p) => p.stat !== 'Z' && p.cmd.includes(pat));
        return {
          stdout: hits.map((p) => (withName ? `${p.pid} ${p.cmd}` : String(p.pid))).join('\n'),
          stderr: '',
          exitCode: hits.length > 0 ? 0 : 1,
        };
      }
      case 'pstree':
        return {
          stdout: `systemd─┬─sshd───bash───pstree\n        ├─cron\n        └─rsyslogd`,
          stderr: '',
          exitCode: 0,
        };
      case 'crontab': {
        if (args.includes('-l')) {
          const cronFiles = Array.from(this.nodes.entries())
            .filter(([k]) => k.startsWith('/etc/cron.d/'))
            .map(([, v]) => v.content.trim())
            .filter(Boolean);
          return {
            stdout: cronFiles.length > 0 ? cronFiles.join('\n') : '# 15 7,19 * * * /usr/local/bin/cleanup',
            stderr: '',
            exitCode: 0,
          };
        }
        return { stdout: 'crontab: no changes made', stderr: '', exitCode: 0 };
      }
      case 'at': {
        const when = args.join(' ') || 'now + 1 min';
        const id = this.atJobs.length + 1;
        this.atJobs.push({ id, when, cmd: stdin.trim() || '/usr/local/bin/job' });
        return { stdout: `job ${id} at ${when}`, stderr: '', exitCode: 0 };
      }
      case 'atq':
        return { stdout: this.atJobs.map((j) => `${j.id}\t${j.when}\ta ${this.currentUser}`).join('\n'), stderr: '', exitCode: 0 };
      case 'atrm': {
        const id = Number(args[0]);
        this.atJobs = this.atJobs.filter((j) => j.id !== id);
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'sleep':
        return { stdout: '', stderr: '', exitCode: 0 };
      case 'chage': {
        const uname = args.filter((a) => !a.startsWith('-')).pop() ?? this.currentUser;
        if (!this.users.has(uname)) return { stdout: '', stderr: `chage: user '${uname}' does not exist`, exitCode: 1 };
        if (args.includes('-l')) {
          return {
            stdout: `Last password change\t\t\t\t\t: Dec 01, 2026\nPassword expires\t\t\t\t\t: never\nMinimum number of days between password change\t\t: 0\nMaximum number of days between password change\t\t: 99999`,
            stderr: '',
            exitCode: 0,
          };
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'passwd': {
        const uname = args.filter((a) => !a.startsWith('-')).pop() ?? this.currentUser;
        const u = this.users.get(uname);
        if (!u) return { stdout: '', stderr: `passwd: user '${uname}' does not exist`, exitCode: 1 };
        if (args.includes('-S')) {
          return { stdout: `${u.name} ${u.locked ? 'L' : 'P'} 12/01/2026 0 99999 7 -1`, stderr: '', exitCode: 0 };
        }
        return { stdout: 'passwd: password updated successfully', stderr: '', exitCode: 0 };
      }
      case 'who':
        return { stdout: `${this.currentUser}   pts/0        2026-12-16 11:55 (localhost)`, stderr: '', exitCode: 0 };
      case 'w':
        return {
          stdout: ` 12:00:00 up 3 days, 1 user, load average: 0.12, 0.08, 0.04\nUSER     TTY      FROM             LOGIN@   IDLE   WHAT\n${this.currentUser.padEnd(8)} pts/0    localhost        11:55    0.00s  bash`,
          stderr: '',
          exitCode: 0,
        };
      case 'last':
        return {
          stdout: `${this.currentUser.padEnd(9)}pts/0        localhost        Wed Dec 16 11:55   still logged in\nreboot   system boot  6.1.0-lpic-web   Sun Dec 13 09:46   still running`,
          stderr: '',
          exitCode: 0,
        };
      case 'lsblk':
        return {
          stdout: 'NAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS\nsda      8:0    0   40G  0 disk \n├─sda1   8:1    0   20G  0 part /\n├─sda2   8:2    0    1G  0 part /boot\n└─sda3   8:3    0   19G  0 part /home',
          stderr: '',
          exitCode: 0,
        };
      case 'fdisk':
        return {
          stdout: 'Disk /dev/sda: 40 GiB, 42949672960 bytes\nDevice     Boot   Start      End  Sectors Size Id Type\n/dev/sda1  *       2048 41945087 41943040  20G 83 Linux\n/dev/sda2      41945088 44042239  2097152   1G 83 Linux\n/dev/sda3      44042240 83886079 39843840  19G 83 Linux',
          stderr: '',
          exitCode: 0,
        };
      case 'mount': {
        if (args.includes('-a')) {
          const fstab = this.readFile('/etc/fstab') ?? '';
          const validTypes = new Set([
            'ext4', 'ext3', 'ext2', 'xfs', 'btrfs', 'vfat', 'swap', 'nfs', 'nfs4', 'tmpfs', 'proc', 'sysfs',
          ]);
          for (const rawLine of fstab.split(/\r?\n/)) {
            const line = rawLine.trim();
            if (!line || line.startsWith('#')) continue;
            const parts = line.split(/\s+/);
            if (parts.length < 3) continue;
            const [dev, mp, fsType, opts = 'defaults'] = parts;
            if (!validTypes.has(fsType)) {
              return { stdout: '', stderr: `mount: ${mp}: unknown filesystem type '${fsType}'`, exitCode: 32 };
            }
            if (mp !== 'none' && mp.startsWith('/')) {
              this.ensureDir(mp);
              if (!this.mountedFs.some((m) => m.mountPoint === mp)) {
                this.mountedFs.push({ dev, mountPoint: mp, fsType, opts });
              }
            }
          }
          return { stdout: '', stderr: '', exitCode: 0 };
        }
        if (args.length === 0) {
          return {
            stdout: this.mountedFs.map((m) => `${m.dev} on ${m.mountPoint} type ${m.fsType} (${m.opts})`).join('\n'),
            stderr: '',
            exitCode: 0,
          };
        }
        const pos = args.filter((a) => !a.startsWith('-'));
        if (pos.length >= 2) {
          const dev = pos[0];
          const mp = this.normPath(pos[1]);
          this.ensureDir(mp);
          this.mountedFs.push({ dev, mountPoint: mp, fsType: 'ext4', opts: 'rw,relatime' });
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'umount': {
        const target = args.filter((a) => !a.startsWith('-'))[0] ?? '';
        this.mountedFs = this.mountedFs.filter((m) => m.mountPoint !== target && m.dev !== target);
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'fsck':
        return { stdout: 'fsck from util-linux 2.38\n/dev/sda1: clean, 128412/1310720 files, 1258291/5242880 blocks', stderr: '', exitCode: 0 };
      case 'mkfs': {
        const pos = args.filter((a) => !a.startsWith('-'));
        const target = pos[pos.length - 1];
        if (target && this.nodes.has(this.normPath(target))) {
          const node = this.nodes.get(this.normPath(target))!;
          node.fsType = args.includes('ext2') ? 'ext2' : 'ext4';
          node.uuid = makeUuid(target + Date.now());
        }
        return { stdout: `mke2fs: Creating filesystem on ${target ?? '/dev/sda1'}`, stderr: '', exitCode: 0 };
      }
      case 'mkswap':
        return { stdout: `Setting up swapspace version 1, size = 2 GiB (2147479552 bytes)`, stderr: '', exitCode: 0 };
      case 'swapon':
        return { stdout: args.includes('-s') ? 'Filename\t\t\t\tType\t\tSize\t\tUsed\t\tPriority\n/dev/sda4\t\t\t\tpartition\t2097148\t\t0\t\t-2' : '', stderr: '', exitCode: 0 };
      case 'swapoff':
        return { stdout: '', stderr: '', exitCode: 0 };
      case 'tune2fs':
      case 'dumpe2fs':
        return {
          stdout: 'Filesystem volume name:   root\nFilesystem UUID:          8b4cdbdd-b9b3-404a-9a54-c1691f1f1483\nFilesystem state:         clean\nMount count:              4\nMaximum mount count:      -1',
          stderr: '',
          exitCode: 0,
        };
      case 'pvs':
        return {
          stdout: ['  PV         VG       Fmt  Attr PSize   PFree', ...this.lvmState.pvs.map((pv) => `  ${pv.padEnd(10)} vg_datos lvm2 a--  <20.00g 10.00g`)].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      case 'vgs':
        return {
          stdout: ['  VG       #PV #LV #SN Attr   VSize   VFree', ...Object.entries(this.lvmState.vgs).map(([vg, pvs]) => `  ${vg.padEnd(8)} ${String(pvs.length).padEnd(3)} ${String(this.lvmState.lvs.filter((l) => l.vg === vg).length).padEnd(3)} 0 wz--n- <20.00g 10.00g`)].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      case 'lvs':
        return {
          stdout: ['  LV     VG       Attr       LSize   FS', ...this.lvmState.lvs.map((l) => `  ${l.name.padEnd(6)} ${l.vg.padEnd(8)} -wi-ao---- ${l.sizeGB}.00g   ${l.fsSizeGB}.00g`)].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      case 'pvcreate':
        for (const pv of args.filter((a) => !a.startsWith('-'))) {
          if (!this.lvmState.pvs.includes(pv)) this.lvmState.pvs.push(pv);
        }
        return { stdout: `  pvcreate: physical volume initialized`, stderr: '', exitCode: 0 };
      case 'vgcreate': {
        const pos = args.filter((a) => !a.startsWith('-'));
        if (pos.length >= 2) this.lvmState.vgs[pos[0]] = pos.slice(1);
        return { stdout: `  vgcreate: volume group '${pos[0] ?? ''}' created`, stderr: '', exitCode: 0 };
      }
      case 'lvcreate': {
        const name = this.getCliFlag(args, ['-n', '--name']) ?? 'lv_new';
        const sizeStr = this.getCliFlag(args, ['-L', '--size']) ?? '10G';
        const sizeGB = Number(sizeStr.replace(/[gG]/g, '')) || 10;
        const vg = args.filter((a) => !a.startsWith('-') && a !== name && a !== sizeStr).pop() ?? 'vg_datos';
        this.lvmState.lvs.push({ name, vg, sizeGB, fsSizeGB: sizeGB });
        return { stdout: `  Logical volume "${name}" created.`, stderr: '', exitCode: 0 };
      }
      case 'lvextend':
        return this.runLvextend(args);
      case 'resize2fs':
        return this.runResize2fs(args);
      case 'mdadm':
        return this.runMdadm(args);
      case 'logrotate':
        return this.runLogrotate(args);
      case 'repquota':
        return { stdout: '*** Report for user quotas on device /dev/sda3\nUser            used    soft    hard  grace\nstudent   --   12400  500000  550000', stderr: '', exitCode: 0 };
      case 'quotaon':
        return { stdout: '', stderr: '', exitCode: 0 };
      case 'apt':
      case 'apt-get':
        if (args[0] === 'update') return { stdout: 'Hit:1 http://deb.debian.org/debian bookworm InRelease\nReading package lists... Done', stderr: '', exitCode: 0 };
        return { stdout: 'bash/stable,now 5.2.15-2 amd64 [installed]\ncoreutils/stable,now 9.1-1 amd64 [installed]', stderr: '', exitCode: 0 };
      case 'apt-cache':
        return { stdout: 'Package: bash\nVersion: 5.2.15-2\nArchitecture: amd64\nDescription: GNU Bourne Again SHell', stderr: '', exitCode: 0 };
      case 'yum':
      case 'dnf':
        return { stdout: 'Last metadata expiration check: 0:05:12 ago.\nInstalled Packages\nbash.x86_64   5.1.8-9.el9   @baseos', stderr: '', exitCode: 0 };
      case 'ldconfig':
        return { stdout: args.includes('-p') ? '142 libs found in cache `/etc/ld.so.cache`\n\tlibc.so.6 (libc6,x86-64) => /lib/x86_64-linux-gnu/libc.so.6' : '', stderr: '', exitCode: 0 };
      case 'ifconfig': {
        const wlanBlock = this.connectedWifi
          ? `\n\nwlan0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500\n        inet ${this.connectedWifi.ip}  netmask 255.255.255.0  broadcast 192.168.50.255`
          : '';
        return {
          stdout: `eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500\n        inet 172.28.0.2  netmask 255.255.0.0  broadcast 172.28.255.255\n        ether 02:42:ac:1c:00:02  txqueuelen 1000  (Ethernet)${wlanBlock}`,
          stderr: '',
          exitCode: 0,
        };
      }
      case 'route':
        return {
          stdout: 'Kernel IP routing table\nDestination     Gateway         Genmask         Flags Metric Ref    Use Iface\n0.0.0.0         172.28.0.1      0.0.0.0         UG    0      0        0 eth0\n172.28.0.0      0.0.0.0         255.255.0.0     U     0      0        0 eth0',
          stderr: '',
          exitCode: 0,
        };
      case 'ss':
      case 'netstat':
        return {
          stdout: 'Proto Recv-Q Send-Q Local Address           Foreign Address         State       PID/Program name\ntcp        0      0 0.0.0.0:22              0.0.0.0:*               LISTEN      101/sshd\ntcp        0      0 0.0.0.0:80              0.0.0.0:*               LISTEN      104/nginx',
          stderr: '',
          exitCode: 0,
        };
      case 'wget':
        return this.execSingleCommand(`curl ${args.filter((a) => !a.startsWith('-')).join(' ')}`, stdin, functions);
      case 'dig': {
        const domain = args.find((a) => !a.startsWith('-') && a.includes('.')) ?? 'example.com';
        const isTxt = args.some((a) => a.toUpperCase() === 'TXT');
        if (isTxt) {
          const customTxt = this.readFile('/etc/bind/txt-records') ?? '';
          const matchLine = customTxt
            .split(/\r?\n/)
            .find((l) => l.trim().startsWith(`${domain} `));
          const txtVal = matchLine
            ? matchLine.slice(domain.length).trim()
            : domain.startsWith('_dmarc.')
              ? '"v=DMARC1; p=reject; rua=mailto:sec@' + domain.replace(/^_dmarc\./, '') + '"'
              : '"v=spf1 ip4:172.28.0.10 -all"';
          return {
            stdout: `; <<>> DiG 9.18 <<>> ${domain} TXT\n;; ANSWER SECTION:\n${domain}.\t\t300\tIN\tTXT\t${txtVal}`,
            stderr: '',
            exitCode: 0,
          };
        }
        return {
          stdout: `; <<>> DiG 9.18 <<>> ${domain}\n;; ANSWER SECTION:\n${domain}.\t\t300\tIN\tA\t93.184.216.34`,
          stderr: '',
          exitCode: 0,
        };
      }
      case 'host': {
        const domain = args[0] ?? 'example.com';
        const hostsTxt = this.readFile('/etc/hosts') ?? '';
        for (const line of hostsTxt.split(/\r?\n/)) {
          const parts = line.trim().split(/\s+/);
          if (parts.length >= 2 && !parts[0].startsWith('#') && parts.slice(1).includes(domain)) {
            return { stdout: `${domain} has address ${parts[0]}`, stderr: '', exitCode: 0 };
          }
        }
        return { stdout: `${domain} has address 93.184.216.34`, stderr: '', exitCode: 0 };
      }
      case 'nslookup': {
        const domain = args[0] ?? 'example.com';
        return { stdout: `Server:\t\t127.0.0.53\nAddress:\t127.0.0.53#53\n\nName:\t${domain}\nAddress: 93.184.216.34`, stderr: '', exitCode: 0 };
      }
      case 'traceroute': {
        const host = args[0] ?? '8.8.8.8';
        return { stdout: `traceroute to ${host}, 30 hops max\n 1  172.28.0.1  0.31 ms\n 2  ${host}  4.82 ms`, stderr: '', exitCode: 0 };
      }
      case 'arp':
        return { stdout: 'Address                  HWtype  HWaddress           Flags Mask            Iface\n172.28.0.1               ether   02:42:aa:bb:cc:01   C                     eth0', stderr: '', exitCode: 0 };
      case 'lsof':
        return { stdout: 'COMMAND  PID USER   FD   TYPE DEVICE SIZE/OFF NODE NAME\nsshd     101 root    3u  IPv4  18421      0t0  TCP *:22 (LISTEN)\nnginx    104 root    6u  IPv4  19102      0t0  TCP *:80 (LISTEN)', stderr: '', exitCode: 0 };
      case 'nmap': {
        const host = args.filter((a) => !a.startsWith('-')).pop() ?? 'localhost';
        const showVer = args.includes('-sV');
        if (this.auditData?.nmapPorts && this.auditData.nmapPorts.length > 0) {
          const header = showVer ? 'PORT      STATE SERVICE VERSION' : 'PORT      STATE SERVICE';
          const lines = this.auditData.nmapPorts.map((p) => {
            const pCol = `${p.port}/${p.proto}`.padEnd(10);
            return showVer ? `${pCol}open  ${p.service.padEnd(8)}${p.version}` : `${pCol}open  ${p.service}`;
          });
          return { stdout: [`Nmap scan report for ${host}`, header, ...lines].join('\n'), stderr: '', exitCode: 0 };
        }
        return { stdout: `Nmap scan report for ${host}\nPORT   STATE SERVICE\n22/tcp open  ssh\n80/tcp open  http`, stderr: '', exitCode: 0 };
      }
      case 'iptables': {
        if (args.includes('-F')) {
          this.firewallRules = [];
          return { stdout: '', stderr: '', exitCode: 0 };
        }
        if (args.includes('-A') || args.includes('-I')) {
          this.firewallRules.push(args.join(' '));
          return { stdout: '', stderr: '', exitCode: 0 };
        }
        return {
          stdout: [
            'Chain INPUT (policy ACCEPT)',
            ...this.firewallRules.map((r, idx) => `${idx + 1}: ${r}`),
            'Chain FORWARD (policy ACCEPT)',
            'Chain OUTPUT (policy ACCEPT)',
          ].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      }
      case 'ssh': {
        if (args.length === 0) {
          return { stdout: 'usage: ssh [user@]hostname [command]', stderr: '', exitCode: 0 };
        }
        const targetArg = args.find((a) => !a.startsWith('-')) ?? '';
        const host = targetArg.includes('@') ? targetArg.split('@').pop()! : targetArg;
        const remote = this.remoteNodes[host];
        if (remote) {
          const tIdx = args.indexOf(targetArg);
          const remoteCmdArgs = args.slice(tIdx + 1);
          if (remoteCmdArgs.length > 0) {
            const prevHost = this.activeRemoteHost;
            this.activeRemoteHost = host;
            const remoteLine = remoteCmdArgs.length === 1 ? remoteCmdArgs[0] : remoteCmdArgs.join(' ');
            const res = this.execute(remoteLine);
            this.activeRemoteHost = prevHost;
            return res;
          }
          this.activeRemoteHost = host;
          return {
            stdout: `Connected to ${remote.hostname} (${remote.ip}) via SSH. Escribe 'exit' para volver.`,
            stderr: '',
            exitCode: 0,
          };
        }
        return { stdout: `[Simulador] ssh ${args.join(' ')} — conexión de prueba completada`, stderr: '', exitCode: 0 };
      }
      case 'scp':
      case 'telnet':
      case 'nc':
        return { stdout: `[Simulador] ${cmd} ${args.join(' ')} — conexión de prueba completada`, stderr: '', exitCode: 0 };
      case 'nmcli': {
        const joined = args.join(' ');
        if (joined.includes('wifi') && (joined.includes('list') || args.length <= 2)) {
          const lines = [
            'IN-USE  SSID             MODE   CHAN  SIGNAL  SECURITY',
            ...this.wifiNetworks.map((w) => {
              const mark = this.connectedWifi?.ssid === w.ssid ? '*     ' : '      ';
              return `${mark}  ${w.ssid.padEnd(16)} Infra  ${String(w.chan).padEnd(5)} ${String(w.signal).padEnd(7)} ${w.security}`;
            }),
          ];
          return { stdout: lines.join('\n'), stderr: '', exitCode: 0 };
        }
        if (joined.includes('connect')) {
          const cIdx = args.indexOf('connect');
          const ssid = args[cIdx + 1];
          const pIdx = args.indexOf('password');
          const pass = pIdx >= 0 ? args[pIdx + 1] : undefined;
          const net = this.wifiNetworks.find((w) => w.ssid === ssid);
          if (!net) {
            return { stdout: '', stderr: `Error: No network with SSID '${ssid}' found.`, exitCode: 10 };
          }
          if (net.password && net.password !== pass) {
            return { stdout: '', stderr: `Error: Connection activation failed: Secrets were required, but not provided or invalid.`, exitCode: 4 };
          }
          this.connectedWifi = { ssid: net.ssid, ip: '192.168.50.25' };
          return {
            stdout: `Device 'wlan0' successfully activated with '${net.ssid}' (192.168.50.25/24).`,
            stderr: '',
            exitCode: 0,
          };
        }
        if (joined.includes('status') || joined.includes('show')) {
          return {
            stdout: [
              'DEVICE  TYPE      STATE         CONNECTION',
              `eth0    ethernet  connected     Wired connection 1`,
              `wlan0   wifi      ${this.connectedWifi ? `connected     ${this.connectedWifi.ssid}` : 'disconnected  --'}`,
            ].join('\n'),
            stderr: '',
            exitCode: 0,
          };
        }
        return { stdout: 'nmcli: uso: nmcli device wifi list | connect <SSID> password <PASS> | device status', stderr: '', exitCode: 0 };
      }
      case 'iwlist': {
        const blocks = this.wifiNetworks.map(
          (w, idx) =>
            `          Cell 0${idx + 1} - Address: 00:11:22:33:44:0${idx + 1}\n                    Channel:${w.chan}\n                    Quality=${w.signal}/100\n                    Encryption key:${w.security === '--' ? 'off' : 'on'}\n                    ESSID:"${w.ssid}"`
        );
        return { stdout: `wlan0     Scan completed :\n${blocks.join('\n')}`, stderr: '', exitCode: 0 };
      }
      case 'iwconfig': {
        const essid = this.connectedWifi ? `"${this.connectedWifi.ssid}"` : 'off/any';
        return {
          stdout: `wlan0     IEEE 802.11  ESSID:${essid}\n          Mode:Managed  Frequency:5.18 GHz  Bit Rate=433.3 Mb/s`,
          stderr: '',
          exitCode: 0,
        };
      }
      case 'dhclient': {
        const iface = args.filter((a) => !a.startsWith('-'))[0] ?? 'wlan0';
        if (iface === 'wlan0' && !this.connectedWifi) {
          this.connectedWifi = { ssid: 'Oficina_Corp', ip: '192.168.50.25' };
        }
        return {
          stdout: `DHCPREQUEST on ${iface} to 255.255.255.255 port 67\nDHCPACK from 192.168.50.1\nbound to 192.168.50.25 -- renewal in 43200 seconds.`,
          stderr: '',
          exitCode: 0,
        };
      }
      case 'tcpdump':
      case 'tshark': {
        const rIdx = args.indexOf('-r');
        const cIdx = args.indexOf('-c');
        const maxCount = cIdx >= 0 ? Number(args[cIdx + 1]) || 50 : 50;
        let packets: string[] = [];
        if (rIdx >= 0 && args[rIdx + 1]) {
          const content = this.readFile(args[rIdx + 1]);
          if (content === undefined) {
            return { stdout: '', stderr: `${cmd}: ${args[rIdx + 1]}: No such file or directory`, exitCode: 1 };
          }
          packets = content.replace(/\n$/, '').split('\n').filter(Boolean);
        } else {
          packets = this.auditData?.pcapPackets ?? [
            '12:00:01.100 IP 192.168.50.25.51234 > 172.28.0.3.22: Flags [S], seq 1001 (ssh)',
            '12:00:01.210 IP 172.28.0.3.80 > 192.168.50.25.54001: Flags [P.], length 142 (http)',
            '12:00:02.005 IP 10.99.0.66.44910 > 172.28.0.2.23: Flags [P.], length 24 (telnet)',
          ];
        }
        const filterTokens = args.filter((a, idx) => !a.startsWith('-') && idx !== rIdx + 1 && idx !== cIdx + 1);
        const portIdx = filterTokens.indexOf('port');
        if (portIdx >= 0 && filterTokens[portIdx + 1]) {
          const port = filterTokens[portIdx + 1];
          const re = new RegExp(`\\.${port}\\b|\\bport\\s+${port}\\b`, 'i');
          packets = packets.filter((p) => re.test(p));
        } else {
          for (const tok of filterTokens) {
            if (tok === 'tcp' || tok === 'udp' || tok === 'icmp') {
              packets = packets.filter((p) => p.toLowerCase().includes(tok));
            }
          }
        }
        return { stdout: packets.slice(0, maxCount).join('\n'), stderr: '', exitCode: 0 };
      }
      case 'nikto': {
        const hIdx = args.indexOf('-h');
        const target = hIdx >= 0 ? args[hIdx + 1] : args.filter((a) => !a.startsWith('-'))[0] ?? 'http://localhost';
        const findings = this.auditData?.niktoFindings ?? [
          '+ Server: Apache/2.4.54 (Debian)',
          '+ /admin/: Admin panel accessible without IP restriction.',
          '+ X-Frame-Options header is not present.',
        ];
        return {
          stdout: [`- Nikto v2.5.0`, `+ Target Host: ${target}`, ...findings].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      }
      case 'gobuster': {
        const uIdx = args.indexOf('-u');
        const wIdx = args.indexOf('-w');
        const targetUrl = uIdx >= 0 ? args[uIdx + 1] : 'http://localhost';
        const wordlistPath = wIdx >= 0 ? args[wIdx + 1] : undefined;
        let words: string[] = [];
        if (wordlistPath) {
          const txt = this.readFile(wordlistPath);
          if (txt === undefined) {
            return { stdout: '', stderr: `Error: unable to open wordlist ${wordlistPath}`, exitCode: 1 };
          }
          words = txt.split(/\r?\n/).map((w) => w.trim()).filter(Boolean);
        }
        const webPaths = this.auditData?.webPaths ?? [
          { path: '/admin', status: 200 },
          { path: '/login', status: 200 },
          { path: '/backup.env', status: 200 },
        ];
        const hits = words.length > 0
          ? webPaths.filter((wp) => words.includes(wp.path.replace(/^\//, '')) || words.includes(wp.path))
          : webPaths;
        return {
          stdout: [
            `===============================================================`,
            `Gobuster v3.6 — Target: ${targetUrl}`,
            `===============================================================`,
            ...hits.map((h) => `${h.path.padEnd(20)} (Status: ${h.status})`),
          ].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      }
      case 'ufw': {
        const sub = args[0] ?? 'status';
        if (sub === 'enable') {
          this.ufwState.enabled = true;
          return { stdout: 'Firewall is active and enabled on system startup', stderr: '', exitCode: 0 };
        }
        if (sub === 'disable') {
          this.ufwState.enabled = false;
          return { stdout: 'Firewall stopped and disabled on system startup', stderr: '', exitCode: 0 };
        }
        if (sub === 'reset') {
          this.ufwState = { enabled: false, defaultIncoming: 'allow', rules: [] };
          return { stdout: 'Resetting all rules to installed defaults.', stderr: '', exitCode: 0 };
        }
        if (sub === 'default' && (args[1] === 'deny' || args[1] === 'allow')) {
          this.ufwState.defaultIncoming = args[1];
          return { stdout: `Default incoming policy changed to '${args[1]}'`, stderr: '', exitCode: 0 };
        }
        if (sub === 'allow' || sub === 'deny') {
          const rule = `${sub.toUpperCase()} ${args.slice(1).join(' ')}`.trim();
          if (!this.ufwState.rules.includes(rule)) this.ufwState.rules.push(rule);
          return { stdout: `Rule added (${rule})`, stderr: '', exitCode: 0 };
        }
        return {
          stdout: [
            `Status: ${this.ufwState.enabled ? 'active' : 'inactive'}`,
            `Default: ${this.ufwState.defaultIncoming} (incoming), allow (outgoing)`,
            ...(this.ufwState.rules.length > 0 ? ['To                         Action', '--                         ------', ...this.ufwState.rules] : []),
          ].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      }
      case 'lynis': {
        const sshCfg = this.readFile('/etc/ssh/sshd_config') ?? '';
        const hostKeyNode = this.nodes.get('/etc/ssh/ssh_host_ed25519_key');
        const rootLoginOk = /PermitRootLogin\s+no/i.test(sshCfg);
        const passAuthOk = /PasswordAuthentication\s+no/i.test(sshCfg);
        const keyPermsOk = !hostKeyNode || (hostKeyNode.mode & 0o777) === 0o600;
        const fwOk = this.ufwState.enabled || this.firewallRules.length > 0;
        const f2bOk = this.bannedIps.length > 0;
        const checks = [
          { ok: rootLoginOk, okMsg: '[OK] SSH PermitRootLogin disabled', warnMsg: '[WARNING] SSH PermitRootLogin is enabled' },
          { ok: passAuthOk, okMsg: '[OK] SSH PasswordAuthentication disabled', warnMsg: '[WARNING] SSH PasswordAuthentication is enabled' },
          { ok: keyPermsOk, okMsg: '[OK] SSH host private key permissions (0600)', warnMsg: '[WARNING] SSH host private key permissions too open' },
          { ok: fwOk, okMsg: '[OK] Host firewall active', warnMsg: '[WARNING] No active host firewall detected' },
          { ok: f2bOk, okMsg: '[OK] Fail2Ban active with blocked attackers', warnMsg: '[WARNING] Fail2Ban has no active bans' },
        ];
        const okCount = checks.filter((c) => c.ok).length;
        const score = 55 + okCount * 9;
        return {
          stdout: [
            '[ Lynis 3.1.1 — Security Audit ]',
            ...checks.map((c) => (c.ok ? c.okMsg : c.warnMsg)),
            `Hardening index : ${score} [################----]`,
          ].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      }
      case 'fail2ban-client': {
        if (args[0] === 'set' && args[2] === 'banip' && args[3]) {
          if (!this.bannedIps.includes(args[3])) this.bannedIps.push(args[3]);
          return { stdout: '1', stderr: '', exitCode: 0 };
        }
        if (args[0] === 'set' && args[2] === 'unbanip' && args[3]) {
          this.bannedIps = this.bannedIps.filter((ip) => ip !== args[3]);
          return { stdout: '1', stderr: '', exitCode: 0 };
        }
        return {
          stdout: [
            'Status for the jail: sshd',
            '|- Filter',
            '|  `- Currently failed:\t0',
            '`- Actions',
            `   |- Currently banned:\t${this.bannedIps.length}`,
            `   \`- Banned IP list:\t${this.bannedIps.join(' ')}`,
          ].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      }
      case 'ssh-keygen': {
        const fIdx = args.indexOf('-f');
        const keyPath = fIdx >= 0 && args[fIdx + 1] ? args[fIdx + 1] : '/home/student/.ssh/id_ed25519';
        this.writeFile(keyPath, '-----BEGIN OPENSSH PRIVATE KEY-----\nSIMULATED-ED25519-PRIVATE-KEY\n-----END OPENSSH PRIVATE KEY-----\n', false, 0o600);
        this.writeFile(`${keyPath}.pub`, 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAISimulatedPublicKey student@kali-lab\n', false, 0o644);
        return {
          stdout: `Generating public/private ed25519 key pair.\nYour identification has been saved in ${keyPath}\nYour public key has been saved in ${keyPath}.pub`,
          stderr: '',
          exitCode: 0,
        };
      }
      case 'rfkill': {
        const action = args[0] ?? 'list';
        const target = (args[1] ?? '').toLowerCase();
        if (action === 'block') {
          if (target === 'bluetooth' || target === 'all') this.rfkillBlocked.bluetooth = true;
          if (target === 'wifi' || target === 'wlan' || target === 'all') this.rfkillBlocked.wifi = true;
          return { stdout: '', stderr: '', exitCode: 0 };
        }
        if (action === 'unblock') {
          if (target === 'bluetooth' || target === 'all') this.rfkillBlocked.bluetooth = false;
          if (target === 'wifi' || target === 'wlan' || target === 'all') this.rfkillBlocked.wifi = false;
          return { stdout: '', stderr: '', exitCode: 0 };
        }
        return {
          stdout: [
            `0: phy0: Wireless LAN`,
            `\tSoft blocked: ${this.rfkillBlocked.wifi ? 'yes' : 'no'}`,
            `\tHard blocked: no`,
            `1: hci0: Bluetooth`,
            `\tSoft blocked: ${this.rfkillBlocked.bluetooth ? 'yes' : 'no'}`,
            `\tHard blocked: no`,
          ].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      }
      case 'bluetoothctl': {
        const joined = args.join(' ').toLowerCase();
        if (joined.includes('power off')) {
          this.rfkillBlocked.bluetooth = true;
          return { stdout: 'Changing power off succeeded', stderr: '', exitCode: 0 };
        }
        if (joined.includes('power on')) {
          this.rfkillBlocked.bluetooth = false;
          return { stdout: 'Changing power on succeeded', stderr: '', exitCode: 0 };
        }
        return {
          stdout: [
            `Controller AA:BB:CC:DD:EE:FF ${this.hostnameVal} [default]`,
            `\tName: ${this.hostnameVal}`,
            `\tPowered: ${this.rfkillBlocked.bluetooth ? 'no' : 'yes'}`,
            `\tDiscoverable: no`,
            `\tPairable: no`,
          ].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      }
      case 'openssl': {
        const sub = args[0] ?? 'version';
        if (sub === 'version') {
          return { stdout: 'OpenSSL 3.0.11 (Web Sandbox)', stderr: '', exitCode: 0 };
        }
        if (sub === 'x509') {
          const inIdx = args.indexOf('-in');
          const certPath = inIdx >= 0 ? args[inIdx + 1] : undefined;
          const certContent = certPath ? this.readFile(certPath) : undefined;
          if (certPath && certContent === undefined) {
            return { stdout: '', stderr: `Error opening Certificate ${certPath}`, exitCode: 1 };
          }
          const subjLine = certContent?.split(/\r?\n/).find((l) => /^Subject:/i.test(l));
          const beforeLine = certContent?.split(/\r?\n/).find((l) => /^Not Before:/i.test(l));
          const afterLine = certContent?.split(/\r?\n/).find((l) => /^Not After:/i.test(l));
          return {
            stdout: [
              beforeLine ? beforeLine.replace(/^Not Before:\s*/i, 'notBefore=') : 'notBefore=Jan  1 00:00:00 2025 GMT',
              afterLine ? afterLine.replace(/^Not After:\s*/i, 'notAfter=') : 'notAfter=Dec 31 23:59:59 2026 GMT',
              subjLine ? subjLine.replace(/^Subject:\s*/i, 'subject=') : 'subject=CN = intranet.empresa.local',
            ].join('\n'),
            stderr: '',
            exitCode: 0,
          };
        }
        if (sub === 'dgst') {
          const file = args.filter((a) => !a.startsWith('-')).slice(1)[0];
          const text = file ? (this.readFile(file) ?? '') : stdin;
          const base = makeUuid(`sha256:${text}`).replace(/-/g, '');
          return { stdout: `SHA2-256(${file ?? 'stdin'})= ${base}${base}`, stderr: '', exitCode: 0 };
        }
        if (sub === 'req') {
          const outPath = this.getCliFlag(args, ['-out']) ?? '/tmp/cert.pem';
          const subj = this.getCliFlag(args, ['-subj']) ?? '/CN=localhost';
          const pem = [
            '-----BEGIN CERTIFICATE-----',
            `Subject: ${subj.replace(/^\/CN=/i, 'CN = ')}`,
            'Not Before: Jan  1 00:00:00 2026 GMT',
            'Not After: Dec 31 23:59:59 2027 GMT',
            'MIIDXTCCAkWgAwIBAgIJALSimWebCert001MA0GCSqGSIb3DQEBCwUA',
            '-----END CERTIFICATE-----',
            '',
          ].join('\n');
          this.writeFile(this.normPath(outPath), pem);
          return { stdout: `Certificate written to ${this.normPath(outPath)} (${subj})`, stderr: '', exitCode: 0 };
        }
        if (sub === 'rand') {
          return { stdout: makeUuid(`rand:${Date.now()}`).replace(/-/g, ''), stderr: '', exitCode: 0 };
        }
        return { stdout: 'OpenSSL 3.0.11 (Web Sandbox)', stderr: '', exitCode: 0 };
      }
      case 'whois': {
        const target = args.filter((a) => !a.startsWith('-'))[0] ?? 'example.com';
        return {
          stdout: [
            `Domain Name: ${target.toUpperCase()}`,
            `Registry Domain ID: 2336799_DOMAIN_COM-VRSN`,
            `Registrar: Corporate DNS Registrar`,
            `Domain Status: clientTransferProhibited`,
            `Name Server: ns1.${target}`,
          ].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      }
      case 'hostname':
        if (args[0] && !args[0].startsWith('-')) this.hostnameVal = args[0];
        return { stdout: args[0] && !args[0].startsWith('-') ? '' : this.hostnameVal, stderr: '', exitCode: 0 };
      case 'date':
        return { stdout: new Date().toUTCString(), stderr: '', exitCode: 0 };
      case 'cal':
        return { stdout: '   December 2026\nSu Mo Tu We Th Fr Sa\n       1  2  3  4  5\n 6  7  8  9 10 11 12\n13 14 15 16 17 18 19\n20 21 22 23 24 25 26\n27 28 29 30 31', stderr: '', exitCode: 0 };
      case 'hwclock':
        return { stdout: '2026-12-16 12:00:00.000000+00:00', stderr: '', exitCode: 0 };
      case 'dmesg':
        return { stdout: '[    0.000000] Linux version 6.1.0-lpic-web\n[    1.124000] e1000 0000:00:03.0 eth0: Intel(R) PRO/1000 Network Connection\n[    1.840000] EXT4-fs (sda1): mounted filesystem with ordered data mode', stderr: '', exitCode: 0 };
      case 'lsmod':
        return {
          stdout: ['Module                  Size  Used by', ...this.loadedModules.map((m) => `${m.padEnd(23)} 16384  0`)].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      case 'modprobe': {
        const remove = args.includes('-r');
        const mod = args.filter((a) => !a.startsWith('-'))[0];
        if (mod) {
          if (remove) this.loadedModules = this.loadedModules.filter((m) => m !== mod);
          else if (!this.loadedModules.includes(mod)) this.loadedModules.push(mod);
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'insmod': {
        const mod = args[0];
        if (mod && !this.loadedModules.includes(mod)) this.loadedModules.push(mod);
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'rmmod': {
        const mod = args[0];
        if (mod) this.loadedModules = this.loadedModules.filter((m) => m !== mod);
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'modinfo': {
        const mod = args[0] ?? 'ext4';
        return { stdout: `filename:       /lib/modules/6.1.0-lpic-web/kernel/${mod}.ko\ndescription:    Kernel module ${mod}\nlicense:        GPL`, stderr: '', exitCode: 0 };
      }
      case 'lspci':
        return { stdout: '00:00.0 Host bridge: Intel Corporation 440FX\n00:03.0 Ethernet controller: Intel Corporation 82540EM Gigabit Ethernet\n00:04.0 Audio device: Intel Corporation 82801FB HD Audio', stderr: '', exitCode: 0 };
      case 'lsusb':
        return { stdout: 'Bus 001 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub\nBus 001 Device 002: ID 046d:c077 Logitech, Inc. M105 Optical Mouse', stderr: '', exitCode: 0 };
      case 'sysctl': {
        const cleanArgs = args.filter((a) => a !== '-w' && a !== '-p');
        if (args.includes('-a') || cleanArgs.length === 0) {
          return { stdout: Array.from(this.sysctlParams.entries()).map(([k, v]) => `${k} = ${v}`).join('\n'), stderr: '', exitCode: 0 };
        }
        const arg = cleanArgs[0];
        if (arg.includes('=')) {
          const [k, v] = arg.split('=');
          this.sysctlParams.set(k.trim(), v.trim());
          return { stdout: `${k.trim()} = ${v.trim()}`, stderr: '', exitCode: 0 };
        }
        const val = this.sysctlParams.get(arg);
        return val !== undefined ? { stdout: `${arg} = ${val}`, stderr: '', exitCode: 0 } : { stdout: '', stderr: `sysctl: cannot stat /proc/sys/${arg}`, exitCode: 255 };
      }
      case 'systemctl': {
        const action = args[0] ?? 'status';
        const unit = (args[1] ?? 'sshd').replace(/\.service$/, '');
        const svc = this.services.get(unit) ?? { active: true, enabled: true };
        if (action === 'start' || action === 'restart') svc.active = true;
        else if (action === 'stop') svc.active = false;
        else if (action === 'enable') svc.enabled = true;
        else if (action === 'disable') svc.enabled = false;
        this.services.set(unit, svc);
        if (action === 'status') {
          return {
            stdout: `● ${unit}.service - ${unit} daemon\n   Loaded: loaded (/lib/systemd/system/${unit}.service; ${svc.enabled ? 'enabled' : 'disabled'})\n   Active: ${svc.active ? 'active (running)' : 'inactive (dead)'}`,
            stderr: '',
            exitCode: svc.active ? 0 : 3,
          };
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'journalctl': {
        const uIdx = args.indexOf('-u');
        const unit = uIdx >= 0 ? args[uIdx + 1] : 'systemd';
        return { stdout: `Dec 16 11:55:01 ${this.hostnameVal} ${unit}[101]: Started ${unit} service cleanly.`, stderr: '', exitCode: 0 };
      }
      case 'runlevel':
        return { stdout: 'N 5', stderr: '', exitCode: 0 };
      case 'telinit':
        return { stdout: `[Simulador] Solicitado cambio a runlevel ${args[0] ?? '3'}`, stderr: '', exitCode: 0 };
      case 'shutdown':
        return { stdout: args.includes('-c') ? 'Shutdown cancelled.' : 'Shutdown scheduled (simulado).', stderr: '', exitCode: 0 };
      case 'logger': {
        const msg = args.join(' ');
        const logLine = `Dec 16 12:00:00 ${this.hostnameVal} ${this.currentUser}: ${msg}\n`;
        this.writeFile('/var/log/messages', logLine, true);
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'locale':
        return { stdout: `LANG=${this.vars.get('LANG') ?? 'es_ES.UTF-8'}\nLC_ALL=${this.vars.get('LC_ALL') ?? ''}`, stderr: '', exitCode: 0 };
      case 'tzselect':
        return { stdout: 'TZ="Europe/Madrid"', stderr: '', exitCode: 0 };
      case 'lpr': {
        const file = args.filter((a) => !a.startsWith('-')).pop() ?? 'stdin';
        const jobId = 100 + this.printQueue.length + 1;
        this.printQueue.push({ jobId, user: this.currentUser, file, size: (this.readFile(file) ?? '').length || 128 });
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'lpq':
        return {
          stdout: [
            'printer is ready',
            'Rank    Owner   Job     File(s)                         Total Size',
            ...this.printQueue.map((j, idx) => `${idx + 1}st     ${j.user.padEnd(8)}${String(j.jobId).padEnd(8)}${j.file.padEnd(32)}${j.size} bytes`),
          ].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      case 'lprm': {
        const id = Number(args.filter((a) => !a.startsWith('-')).pop());
        this.printQueue = this.printQueue.filter((j) => j.jobId !== id);
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'lpstat':
        return { stdout: 'lp0 accepting requests since Wed 16 Dec 2026', stderr: '', exitCode: 0 };
      case 'gpg':
        return { stdout: 'gpg: keyring `/home/student/.gnupg/pubring.kbx` ready (simulado)', stderr: '', exitCode: 0 };
      case 'man':
      case 'info': {
        const topic = args[0] ?? '';
        if (!topic) return { stdout: '', stderr: `What manual page do you want?`, exitCode: 1 };
        const entry = findBashCommand(topic);
        if (!entry) return { stdout: '', stderr: `No manual entry for ${topic}`, exitCode: 16 };
        return {
          stdout: [
            `MANUAL (${entry.category.toUpperCase()}) — ${entry.cmd}`,
            `  Sintaxis    : ${entry.syntax}`,
            `  Descripción : ${entry.desc}`,
            `  Ejemplo     : ${entry.example}`,
          ].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      }
      case 'env':
      case 'printenv':
      case 'export': {
        if (cmd === 'printenv' && args[0]) {
          const val = this.vars.get(args[0]);
          return val !== undefined ? { stdout: val, stderr: '', exitCode: 0 } : { stdout: '', stderr: '', exitCode: 1 };
        }
        return { stdout: Array.from(this.vars.entries()).map(([k, v]) => `${k}=${v}`).join('\n'), stderr: '', exitCode: 0 };
      }
      case 'unset': {
        for (const name of args) {
          this.vars.delete(name);
          this.aliases.delete(name);
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'alias': {
        if (args.length === 0) {
          return { stdout: Array.from(this.aliases.entries()).map(([k, v]) => `alias ${k}='${v}'`).join('\n'), stderr: '', exitCode: 0 };
        }
        for (const a of args) {
          const eq = a.indexOf('=');
          if (eq > 0) this.aliases.set(a.slice(0, eq), a.slice(eq + 1));
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'unalias': {
        for (const a of args) this.aliases.delete(a);
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'history':
        return { stdout: this.commandHistory.map((c, idx) => `${String(idx + 1).padStart(4, ' ')}  ${c}`).join('\n'), stderr: '', exitCode: 0 };
      case 'test':
        return { stdout: '', stderr: '', exitCode: this.evalTest(args.join(' ')) ? 0 : 1 };
      case 'expr': {
        if (args.length >= 3) {
          const a = Number(args[0]);
          const op = args[1];
          const b = Number(args[2]);
          if (op === '+') return { stdout: String(a + b), stderr: '', exitCode: 0 };
          if (op === '-') return { stdout: String(a - b), stderr: '', exitCode: 0 };
          if (op === '*' || op === '\\*') return { stdout: String(a * b), stderr: '', exitCode: 0 };
          if (op === '/' && b !== 0) return { stdout: String(Math.trunc(a / b)), stderr: '', exitCode: 0 };
        }
        return { stdout: args.join(' '), stderr: '', exitCode: 0 };
      }
      case 'exit':
        return { stdout: '', stderr: '', exitCode: Number(args[0] ?? 0) || 0 };
      case 'python3':
        if (args.includes('--version') || args.includes('-V')) {
          return { stdout: 'Python 3.12.0 (Web Sandbox)', stderr: '', exitCode: 0 };
        }
        return { stdout: '', stderr: 'python3: especifica un script .py para ejecutar', exitCode: 0 };
      case 'docker':
        return this.runDocker(args);
      case 'git':
        return this.runGit(args);
      case 'mysql':
        return this.runMysql(args, stdin);
      case 'nginx':
        return this.runNginx(args);
      case 'apache2ctl':
        return this.runApache2ctl(args);
      case 'named-checkconf':
        return this.runNamedCheckConf(args);
      case 'named-checkzone':
        return this.runNamedCheckZone(args);
      case 'rndc':
        return this.runRndc(args);
      case 'rsync':
        return this.runRsync(args);
      case 'testparm':
        return this.runTestparm(args);
      case 'smbclient':
        return this.runSmbclient(args);
      case 'ldapsearch':
        return this.runLdapsearch(args);
      case 'kinit':
        return this.runKinit(args);
      case 'klist':
        return this.runKlist();
      case 'getenforce':
        return { stdout: this.selinuxMode, stderr: '', exitCode: 0 };
      case 'setenforce':
        return this.runSetenforce(args);
      case 'restorecon':
        return this.runRestorecon(args);
      case 'auditctl':
        return this.runAuditctl(args);
      case 'ausearch':
        return this.runAusearch(args);
      case 'cryptsetup':
        return this.runCryptsetup(args);
      case 'wg':
        return this.runWg(args);
      case 'virsh':
        return this.runVirsh(args);
      case 'qemu-img':
        return this.runQemuImg(args);
      case 'pcs':
        return this.runPcs(args);
      case 'haproxy':
        return this.runHaproxy(args);
      case 'drbdadm':
        return this.runDrbdadm(args);
      case 'az':
        return this.runAz(args);
      case 'aws':
        return this.runAws(args);
      case 'ipcalc':
        return this.runIpcalc(args);
      case 'iosctl':
        return this.runIosctl(args);
      case 'aide':
        return this.runAide(args);
      case 'ipa':
        return this.runIpa(args);
      case 'exportfs':
        return this.runExportfs(args);
      case 'nft':
        return this.runNft(args);
      case 'oscap':
        return this.runOscap(args);
      case 'ceph':
        return this.runCeph(args);
      case 'rbd':
        return this.runRbd(args);
      case 'kubectl':
        return this.runKubectl(args);
      case 'helm':
        return this.runHelm(args);
      case 'etcdctl':
        return this.runEtcdctl(args);
      case 'terraform':
        return this.runTerraform(args);
      case 'ansible':
        return this.runAnsible(args);
      case 'ansible-playbook':
        return this.runAnsiblePlaybook(args);
      case 'podman':
        return this.runPodman(args);
      case 'firewall-cmd':
        return this.runFirewallCmd(args);
      case 'chronyc':
        return this.runChronyc(args);
      case 'tuned-adm':
        return this.runTunedAdm(args);
      case 'gcloud':
        return this.runGcloud(args);
      case 'psql':
        return this.runPsql(args);
      case 'redis-cli':
        return this.runRedisCli(args);
      case 'trivy':
        return this.runTrivy(args);
      case 'jq':
        return this.runJq(args, stdin);
      case 'promtool':
        return this.runPromtool(args);
      case 'postconf':
        return this.runPostconf(args);
      case 'mailq':
        return this.runMailq();
      case 'postqueue':
        return this.runPostqueue(args);
      case 'qm':
        return this.runQm(args);
      case 'pct':
        return this.runPct(args);
      default: {
        // Direct execution of an executable script path like /lab/deploy/start_app.sh
        if (cmd.startsWith('/') || cmd.startsWith('./')) {
          const node = this.nodes.get(this.resolveSymlinks(cmd));
          if (node && node.type === 'file') {
            if (!this.canUserAccess(node, this.currentUser, true, false)) {
              return { stdout: '', stderr: `bash: ${cmd}: Permission denied`, exitCode: 126 };
            }
            if (node.content.includes('\r')) {
              return { stdout: '', stderr: `bash: ${cmd}: /bin/bash^M: bad interpreter`, exitCode: 126 };
            }
            return this.execute(node.content, args);
          }
        }
        return { stdout: '', stderr: `bash: ${cmd}: command not found`, exitCode: 127 };
      }
    }
  }

  private evalTest(expr: string): boolean {
    const tokens = this.tokenize(expr).map((t) => this.expandAll(t));
    if (tokens[0] === '!') return !this.evalTestTokens(tokens.slice(1));
    return this.evalTestTokens(tokens);
  }

  private evalTestTokens(t: string[]): boolean {
    if (t.length === 2) {
      const [op, val] = t;
      const n = this.normPath(val);
      const resolved = this.resolveSymlinks(val);
      const node = this.nodes.get(n);
      const rNode = this.nodes.get(resolved);
      if (op === '-z') return val.length === 0;
      if (op === '-n') return val.length > 0;
      if (op === '-e') return Boolean(node);
      if (op === '-f') return rNode?.type === 'file';
      if (op === '-d') return rNode?.type === 'dir';
      if (op === '-L') return node?.type === 'symlink';
      if (op === '-x') return Boolean(rNode && (rNode.mode & 0o111) !== 0);
      if (op === '-s') return Boolean(rNode && (rNode.sizeOverride ?? rNode.content.length) > 0);
    }
    if (t.length === 3) {
      const [a, op, b] = t;
      if (op === '=') return a === b;
      if (op === '!=') return a !== b;
      if (op === '-eq') return Number(a) === Number(b);
      if (op === '-ne') return Number(a) !== Number(b);
      if (op === '-gt') return Number(a) > Number(b);
      if (op === '-lt') return Number(a) < Number(b);
    }
    return false;
  }

  private cmdGrep(args: string[], stdin: string): LinuxExecResult {
    let ignoreCase = false;
    let invert = false;
    let onlyMatch = false;
    let wholeLine = false;
    let quiet = false;
    const pos: string[] = [];

    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a.startsWith('-') && a.length > 1 && a !== '-') {
        if (a.includes('i')) ignoreCase = true;
        if (a.includes('v')) invert = true;
        if (a.includes('o')) onlyMatch = true;
        if (a.includes('x')) wholeLine = true;
        if (a.includes('q')) quiet = true;
      } else {
        pos.push(a);
      }
    }

    const pattern = pos[0] ?? '';
    const file = pos[1];
    const text = file ? this.readFile(file) : stdin;
    if (text === undefined) return { stdout: '', stderr: `grep: ${file}: No such file or directory`, exitCode: 2 };

    const flags = (ignoreCase ? 'i' : '') + (onlyMatch ? 'g' : '');
    const regex = new RegExp(wholeLine ? `^(${pattern})$` : pattern, flags);
    const lines = text.replace(/\n$/, '').split('\n');
    const matched: string[] = [];

    for (const line of lines) {
      const testRe = new RegExp(regex.source, ignoreCase ? 'i' : '');
      const hit = testRe.test(line);
      if (invert ? !hit : hit) {
        if (onlyMatch) {
          const all = line.match(new RegExp(regex.source, (ignoreCase ? 'i' : '') + 'g'));
          if (all) matched.push(...all);
        } else {
          matched.push(line);
        }
      }
    }

    return {
      stdout: quiet ? '' : matched.join('\n'),
      stderr: '',
      exitCode: matched.length > 0 ? 0 : 1,
    };
  }

  private cmdSed(args: string[], stdin: string): LinuxExecResult {
    const inPlace = args.includes('-i');
    const exprs: string[] = [];
    const files: string[] = [];

    for (let i = 0; i < args.length; i++) {
      if (args[i] === '-e' && args[i + 1]) exprs.push(args[++i]);
      else if (!args[i].startsWith('-')) {
        if (exprs.length === 0 && !args.includes('-e')) exprs.push(args[i]);
        else files.push(args[i]);
      }
    }

    const targetFile = files[0];
    const rawText = targetFile ? this.readFile(targetFile) : stdin;
    if (rawText === undefined) return { stdout: '', stderr: `sed: can't read ${targetFile}`, exitCode: 2 };
    let text: string = rawText;

    for (const expr of exprs) {
      const delMatch = expr.match(/^\/(.+)\/d$/);
      if (delMatch) {
        const re = new RegExp(delMatch[1]);
        const hadTrailingNl: boolean = text.endsWith('\n');
        const rawLines: string[] = text.split('\n');
        if (hadTrailingNl && rawLines[rawLines.length - 1] === '') rawLines.pop();
        const kept: string[] = rawLines.filter((line: string) => !re.test(line));
        text = kept.join('\n') + (hadTrailingNl && kept.length > 0 ? '\n' : '');
        continue;
      }
      const m = expr.match(/^s(.)(.*?)\1(.*?)\1([g]*)$/);
      if (!m) continue;
      const pattern = m[2].replace(/\\r/g, '\r');
      const repl = m[3].replace(/\\([1-9])/g, '$$$1');
      const global = m[4].includes('g');
      const re = new RegExp(pattern, global ? 'g' : '');
      text = text
        .split('\n')
        .map((line) => line.replace(re, repl))
        .join('\n');
    }

    if (inPlace && targetFile) {
      this.writeFile(targetFile, text);
      return { stdout: '', stderr: '', exitCode: 0 };
    }
    return { stdout: text.replace(/\n$/, ''), stderr: '', exitCode: 0 };
  }

  private cmdAwk(args: string[], stdin: string): LinuxExecResult {
    let sep = /\s+/;
    let prog = '';
    const files: string[] = [];

    for (let i = 0; i < args.length; i++) {
      if (args[i].startsWith('-F')) {
        const s = args[i].length > 2 ? args[i].slice(2) : args[++i];
        sep = new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      } else if (!prog) {
        prog = args[i];
      } else {
        files.push(args[i]);
      }
    }

    const text = files[0] ? (this.readFile(files[0]) ?? '') : stdin;
    const lines = text.replace(/\n$/, '').split('\n').filter(Boolean);

    // Support common LPIC patterns: NR>1 {sum+=$3} END {print sum}
    const sumMatch = prog.match(/NR>1\s*\{\s*\w+\+=\$(\d+)\s*\}\s*END\s*\{\s*print\s+\w+\s*\}/);
    if (sumMatch) {
      const col = Number(sumMatch[1]) - 1;
      let total = 0;
      lines.slice(1).forEach((l) => {
        const fields = l.split(sep);
        total += Number(fields[col] ?? 0);
      });
      return { stdout: String(total), stderr: '', exitCode: 0 };
    }

    const printMatch = prog.match(/\{print\s+([^}]+)\}/);
    if (printMatch) {
      const exprs = printMatch[1].split(',').map((e) => e.trim());
      const out = lines.map((l) => {
        const fields = l.trim().split(sep);
        return exprs
          .map((e) => {
            if (e === '$NF') return fields[fields.length - 1] ?? '';
            const m = e.match(/^\$(\d+)$/);
            if (m) return fields[Number(m[1]) - 1] ?? '';
            return e.replace(/^["']|["']$/g, '');
          })
          .join(' ');
      });
      return { stdout: out.join('\n'), stderr: '', exitCode: 0 };
    }

    return { stdout: lines.join('\n'), stderr: '', exitCode: 0 };
  }

  private cmdFind(args: string[]): LinuxExecResult {
    const startPath = this.normPath(args[0]?.startsWith('-') ? '.' : (args[0] ?? '.'));
    const startNode = this.nodes.get(startPath);
    if (!startNode) return { stdout: '', stderr: `find: '${startPath}': No such file or directory`, exitCode: 1 };

    let typeFilter: string | undefined;
    let nameRegex: RegExp | undefined;
    let permMask: number | undefined;
    let minBytes: number | undefined;
    let maxDepth: number | undefined;
    let execCmd: string[] | undefined;

    for (let i = args[0]?.startsWith('-') ? 0 : 1; i < args.length; i++) {
      const a = args[i];
      if (a === '-type') typeFilter = args[++i];
      else if (a === '-name') {
        const pat = args[++i] ?? '*';
        nameRegex = new RegExp('^' + pat.replace(/\./g, '\\.').replace(/\*/g, '.*').replace(/\?/g, '.') + '$');
      } else if (a === '-perm') {
        const p = args[++i] ?? '0';
        permMask = parseInt(p.replace(/^-/, ''), 8);
      } else if (a === '-size') {
        const s = args[++i] ?? '0';
        const val = parseInt(s.replace(/^\+/, ''), 10);
        minBytes = s.toLowerCase().endsWith('k') ? val * 1024 : val;
      } else if (a === '-maxdepth') {
        maxDepth = Number(args[++i]);
      } else if (a === '-exec') {
        execCmd = [];
        while (i + 1 < args.length && args[i + 1] !== ';' && args[i + 1] !== '+') {
          execCmd.push(args[++i]);
        }
        i++;
      }
    }

    const baseDepth = startPath === '/' ? 0 : startPath.split('/').filter(Boolean).length;
    const prefix = startPath === '/' ? '/' : `${startPath}/`;
    const matched: string[] = [];

    for (const [k, node] of this.nodes.entries()) {
      if (k !== startPath && !k.startsWith(prefix)) continue;
      const depth = (k === '/' ? 0 : k.split('/').filter(Boolean).length) - baseDepth;
      if (maxDepth !== undefined && depth > maxDepth) continue;
      if (typeFilter === 'f' && node.type !== 'file') continue;
      if (typeFilter === 'd' && node.type !== 'dir') continue;
      if (typeFilter === 'l' && node.type !== 'symlink') continue;
      if (nameRegex) {
        const baseName = k.slice(k.lastIndexOf('/') + 1);
        if (!nameRegex.test(baseName)) continue;
      }
      if (permMask !== undefined && (node.mode & permMask) !== permMask) continue;
      if (minBytes !== undefined && (node.sizeOverride ?? node.content.length) <= minBytes) continue;
      matched.push(k);
    }

    if (execCmd && matched.length > 0) {
      const cmdStr = execCmd.map((t) => (t === '{}' ? matched.join(' ') : t)).join(' ');
      this.execSingleCommand(cmdStr, '', new Map());
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    return { stdout: matched.sort().join('\n'), stderr: '', exitCode: 0 };
  }

  private cmdTar(args: string[]): LinuxExecResult {
    const flags = args.find((a) => a.startsWith('-') && !a.startsWith('-C')) ?? '';
    const cIdx = args.indexOf('-C');
    const baseDir = cIdx >= 0 ? this.normPath(args[cIdx + 1]) : this.cwd;
    const pos = args.filter((a, idx) => !a.startsWith('-') && idx !== cIdx + 1);
    const archivePath = this.normPath(pos[0] ?? '');
    const kind: 'gzip' | 'bzip2' | 'xz' = flags.includes('J') ? 'xz' : flags.includes('j') ? 'bzip2' : 'gzip';

    if (flags.includes('c')) {
      const srcPaths = pos.slice(1).map((p) => (p.startsWith('/') ? this.normPath(p) : this.normPath(`${baseDir}/${p}`)));
      const entries: Record<string, string> = {};
      for (const sp of srcPaths) {
        const prefix = `${sp}/`;
        for (const [k, node] of this.nodes.entries()) {
          if (k === sp || k.startsWith(prefix)) {
            if (node.type === 'file') {
              const rel = k.startsWith(`${baseDir}/`) ? k.slice(baseDir.length + 1) : k.slice(1);
              entries[rel] = node.content;
            }
          }
        }
      }
      this.writeFile(archivePath, JSON.stringify({ kind, entries }));
      const node = this.nodes.get(archivePath)!;
      node.archiveKind = kind;
      node.archiveEntries = Object.keys(entries);
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    if (flags.includes('t')) {
      const node = this.nodes.get(archivePath);
      if (!node) return { stdout: '', stderr: `tar: ${archivePath}: Cannot open`, exitCode: 2 };
      try {
        const parsed = JSON.parse(node.content) as { entries: Record<string, string> };
        return { stdout: Object.keys(parsed.entries).join('\n'), stderr: '', exitCode: 0 };
      } catch {
        return { stdout: (node.archiveEntries ?? []).join('\n'), stderr: '', exitCode: 0 };
      }
    }

    if (flags.includes('x')) {
      const node = this.nodes.get(archivePath);
      if (!node) return { stdout: '', stderr: `tar: ${archivePath}: Cannot open`, exitCode: 2 };
      const parsed = JSON.parse(node.content) as { entries: Record<string, string> };
      for (const [rel, content] of Object.entries(parsed.entries)) {
        this.writeFile(`${baseDir}/${rel}`, content);
      }
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    return { stdout: '', stderr: '', exitCode: 0 };
  }

  private runDocker(args: string[]): LinuxExecResult {
    const sub = args[0] ?? '';
    if (!sub || sub === '--help' || sub === 'help') {
      return {
        stdout: 'Usage: docker [ps|images|pull|run|stop|start|rm|logs|exec|network|volume|compose] ...',
        stderr: '',
        exitCode: 0,
      };
    }

    if (sub === 'images') {
      const header = 'REPOSITORY\tTAG\tIMAGE ID\tSIZE';
      const rows = this.dockerImages.map((i) => `${i.repo}\t${i.tag}\t${i.id}\t${i.size}`);
      return { stdout: [header, ...rows].join('\n'), stderr: '', exitCode: 0 };
    }

    if (sub === 'ps') {
      const showAll = args.includes('-a') || args.includes('--all');
      const list = showAll
        ? this.dockerContainers
        : this.dockerContainers.filter((c) => c.status === 'Up');
      const header = 'CONTAINER ID\tIMAGE\tSTATUS\tPORTS\tNAMES';
      const rows = list.map(
        (c) => `${c.id}\t${c.image}\t${c.status === 'Up' ? 'Up 1 minute' : 'Exited (0)'}\t${c.ports || '-'}\t${c.name}`
      );
      return { stdout: [header, ...rows].join('\n'), stderr: '', exitCode: 0 };
    }

    if (sub === 'pull') {
      const ref = args[1];
      if (!ref) return { stdout: '', stderr: 'docker pull: missing image name', exitCode: 1 };
      const [repo, tag = 'latest'] = ref.split(':');
      if (!this.dockerImages.some((i) => i.repo === repo && i.tag === tag)) {
        this.dockerImages.push({
          repo,
          tag,
          id: makeUuid(ref).replace(/-/g, '').slice(0, 12),
          size: '48.2MB',
        });
      }
      return { stdout: `${tag}: Pulling from library/${repo}\nStatus: Downloaded newer image for ${repo}:${tag}`, stderr: '', exitCode: 0 };
    }

    if (sub === 'run') {
      let name = '';
      let ports = '';
      let network = 'bridge';
      let volume: string | undefined;
      const env: Record<string, string> = {};
      let image = '';

      for (let i = 1; i < args.length; i++) {
        const a = args[i];
        if (a === '-d' || a === '--rm' || a === '-it' || a === '-t' || a === '-i') continue;
        if (a === '--name' && args[i + 1]) {
          name = args[++i];
        } else if (a.startsWith('--name=')) {
          name = a.slice(7);
        } else if ((a === '-p' || a === '--publish') && args[i + 1]) {
          ports = args[++i];
        } else if (a === '--network' && args[i + 1]) {
          network = args[++i];
        } else if (a.startsWith('--network=')) {
          network = a.slice(10);
        } else if ((a === '-v' || a === '--volume') && args[i + 1]) {
          volume = args[++i];
        } else if ((a === '-e' || a === '--env') && args[i + 1]) {
          const kv = args[++i];
          const eq = kv.indexOf('=');
          if (eq > 0) env[kv.slice(0, eq)] = kv.slice(eq + 1);
        } else if (!a.startsWith('-')) {
          image = a;
          break;
        }
      }

      if (!image) return { stdout: '', stderr: 'docker run: missing image operand', exitCode: 1 };
      if (!this.dockerNetworks.includes(network)) {
        return { stdout: '', stderr: `docker: Error response from daemon: network ${network} not found.`, exitCode: 1 };
      }

      const cname = name || `container_${this.dockerContainers.length + 1}`;
      if (this.dockerContainers.some((c) => c.name === cname)) {
        return { stdout: '', stderr: `docker: Conflict. The container name "/${cname}" is already in use.`, exitCode: 1 };
      }

      const [repo, tag = 'latest'] = image.split(':');
      if (!this.dockerImages.some((i) => i.repo === repo && i.tag === tag)) {
        this.dockerImages.push({
          repo,
          tag,
          id: makeUuid(image).replace(/-/g, '').slice(0, 12),
          size: '35.0MB',
        });
      }

      if (volume) {
        const volName = volume.split(':')[0];
        if (volName && !volName.startsWith('/') && !this.dockerVolumes.includes(volName)) {
          this.dockerVolumes.push(volName);
        }
      }

      const cid = makeUuid(`${cname}-${Date.now()}`).replace(/-/g, '').slice(0, 12);
      const startupLogs = image.includes('nginx')
        ? [
            `[entrypoint] Starting ${image} container (${cname})`,
            `nginx: configuration /etc/nginx/nginx.conf ok`,
            `nginx ready and listening on ${ports || '80/tcp'}`,
          ]
        : [
            `[entrypoint] Starting ${image} container (${cname})`,
            `Service initialized cleanly (network=${network})`,
          ];

      this.dockerContainers.push({
        id: cid,
        name: cname,
        image: `${repo}:${tag}`,
        status: 'Up',
        ports,
        env,
        network,
        volume,
        logs: startupLogs,
      });
      return { stdout: cid, stderr: '', exitCode: 0 };
    }

    if (sub === 'stop' || sub === 'start') {
      const target = args[1];
      const container = this.dockerContainers.find((c) => c.name === target || c.id === target);
      if (!container) {
        return { stdout: '', stderr: `Error response from daemon: No such container: ${target ?? ''}`, exitCode: 1 };
      }
      container.status = sub === 'stop' ? 'Exited' : 'Up';
      container.logs.push(sub === 'stop' ? `[signal] Container ${container.name} stopped` : `[entrypoint] Container ${container.name} restarted`);
      return { stdout: container.name, stderr: '', exitCode: 0 };
    }

    if (sub === 'rm') {
      const force = args.includes('-f');
      const target = args.slice(1).find((a) => !a.startsWith('-'));
      const idx = this.dockerContainers.findIndex((c) => c.name === target || c.id === target);
      if (idx < 0) {
        return { stdout: '', stderr: `Error response from daemon: No such container: ${target ?? ''}`, exitCode: 1 };
      }
      if (this.dockerContainers[idx].status === 'Up' && !force) {
        return { stdout: '', stderr: `Error response from daemon: cannot remove a running container. Stop it first or use -f.`, exitCode: 1 };
      }
      const [removed] = this.dockerContainers.splice(idx, 1);
      return { stdout: removed.name, stderr: '', exitCode: 0 };
    }

    if (sub === 'logs') {
      const target = args.slice(1).find((a) => !a.startsWith('-'));
      const container = this.dockerContainers.find((c) => c.name === target || c.id === target);
      if (!container) {
        return { stdout: '', stderr: `Error response from daemon: No such container: ${target ?? ''}`, exitCode: 1 };
      }
      return { stdout: container.logs.join('\n'), stderr: '', exitCode: 0 };
    }

    if (sub === 'exec') {
      const positional = args.slice(1).filter((a) => a !== '-it' && a !== '-i' && a !== '-t');
      const target = positional[0];
      const cmdParts = positional.slice(1);
      const container = this.dockerContainers.find((c) => c.name === target || c.id === target);
      if (!container || container.status !== 'Up') {
        return { stdout: '', stderr: `Error response from daemon: container '${target ?? ''}' is not running`, exitCode: 1 };
      }
      return { stdout: `[exec ${container.name}] ${cmdParts.join(' ') || 'ok'}`, stderr: '', exitCode: 0 };
    }

    if (sub === 'network') {
      const action = args[1] ?? 'ls';
      if (action === 'ls') {
        return {
          stdout: ['NETWORK ID\tNAME\tDRIVER', ...this.dockerNetworks.map((n, i) => `net000${i + 1}\t${n}\t${n === 'host' || n === 'none' ? n : 'bridge'}`)].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      }
      if (action === 'create') {
        const netName = args[2];
        if (!netName) return { stdout: '', stderr: 'docker network create: missing network name', exitCode: 1 };
        if (!this.dockerNetworks.includes(netName)) this.dockerNetworks.push(netName);
        return { stdout: netName, stderr: '', exitCode: 0 };
      }
      if (action === 'rm') {
        const netName = args[2];
        this.dockerNetworks = this.dockerNetworks.filter((n) => n !== netName);
        return { stdout: netName ?? '', stderr: '', exitCode: 0 };
      }
    }

    if (sub === 'volume') {
      const action = args[1] ?? 'ls';
      if (action === 'ls') {
        return {
          stdout: ['DRIVER\tVOLUME NAME', ...this.dockerVolumes.map((v) => `local\t${v}`)].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      }
      if (action === 'create') {
        const volName = args[2];
        if (!volName) return { stdout: '', stderr: 'docker volume create: missing volume name', exitCode: 1 };
        if (!this.dockerVolumes.includes(volName)) this.dockerVolumes.push(volName);
        return { stdout: volName, stderr: '', exitCode: 0 };
      }
      if (action === 'rm') {
        const volName = args[2];
        this.dockerVolumes = this.dockerVolumes.filter((v) => v !== volName);
        return { stdout: volName ?? '', stderr: '', exitCode: 0 };
      }
    }

    if (sub === 'compose') {
      const action = args[1] ?? 'ps';
      const composeContent =
        this.readFile(`${this.cwd}/docker-compose.yml`) ??
        this.readFile(`${this.cwd}/compose.yml`);
      if (!composeContent) {
        return { stdout: '', stderr: 'no configuration file provided: not found', exitCode: 1 };
      }
      const parsedServices = this.parseComposeServices(composeContent);
      if (action === 'ps') {
        const names = new Set(parsedServices.map((s) => s.containerName));
        const matching = this.dockerContainers.filter((c) => names.has(c.name));
        return {
          stdout: ['NAME\tIMAGE\tSTATUS\tPORTS', ...matching.map((c) => `${c.name}\t${c.image}\t${c.status}\t${c.ports || '-'}`)].join('\n'),
          stderr: '',
          exitCode: 0,
        };
      }
      if (action === 'up') {
        const out: string[] = [];
        for (const svc of parsedServices) {
          if (svc.network && !this.dockerNetworks.includes(svc.network)) {
            this.dockerNetworks.push(svc.network);
          }
          if (svc.volume) {
            const vName = svc.volume.split(':')[0];
            if (vName && !vName.startsWith('/') && !this.dockerVolumes.includes(vName)) {
              this.dockerVolumes.push(vName);
            }
          }
          const existing = this.dockerContainers.find((c) => c.name === svc.containerName);
          if (existing) {
            existing.status = 'Up';
          } else {
            this.dockerContainers.push({
              id: makeUuid(svc.containerName).replace(/-/g, '').slice(0, 12),
              name: svc.containerName,
              image: svc.image || 'alpine:latest',
              status: 'Up',
              ports: svc.ports,
              env: {},
              network: svc.network || 'bridge',
              volume: svc.volume,
              logs: [`[compose] Started ${svc.containerName} (${svc.image || 'alpine:latest'})`],
            });
          }
          out.push(`Container ${svc.containerName}  Started`);
        }
        return { stdout: out.join('\n'), stderr: '', exitCode: 0 };
      }
      if (action === 'down') {
        const names = new Set(parsedServices.map((s) => s.containerName));
        this.dockerContainers = this.dockerContainers.filter((c) => !names.has(c.name));
        return { stdout: parsedServices.map((s) => `Container ${s.containerName}  Removed`).join('\n'), stderr: '', exitCode: 0 };
      }
    }

    return { stdout: '', stderr: `docker: '${sub}' is not a valid docker command.`, exitCode: 1 };
  }

  private parseComposeServices(yaml: string): Array<{
    service: string;
    containerName: string;
    image: string;
    ports: string;
    network: string;
    volume: string;
  }> {
    const services: Array<{
      service: string;
      containerName: string;
      image: string;
      ports: string;
      network: string;
      volume: string;
    }> = [];
    let inServices = false;
    let current: (typeof services)[number] | null = null;
    let activeListKey: 'ports' | 'networks' | 'volumes' | null = null;

    for (const rawLine of yaml.split(/\r?\n/)) {
      const trimmed = rawLine.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const indent = rawLine.search(/\S/);
      if (indent === 0) {
        if (current) {
          services.push(current);
          current = null;
        }
        inServices = trimmed === 'services:';
        activeListKey = null;
        continue;
      }
      if (!inServices) continue;
      if (indent === 2 && trimmed.endsWith(':')) {
        if (current) services.push(current);
        const svcName = trimmed.slice(0, -1).trim();
        current = { service: svcName, containerName: svcName, image: 'alpine:latest', ports: '', network: 'bridge', volume: '' };
        activeListKey = null;
        continue;
      }
      if (!current) continue;
      if (trimmed.startsWith('- ') && activeListKey) {
        const val = trimmed.slice(2).replace(/^["']|["']$/g, '').trim();
        if (activeListKey === 'ports' && !current.ports) current.ports = val;
        if (activeListKey === 'networks') current.network = val;
        if (activeListKey === 'volumes' && !current.volume) current.volume = val;
        continue;
      }
      const colonIdx = trimmed.indexOf(':');
      if (colonIdx > 0) {
        const k = trimmed.slice(0, colonIdx).trim();
        const v = trimmed.slice(colonIdx + 1).replace(/^["']|["']$/g, '').trim();
        if (k === 'image' && v) current.image = v;
        else if (k === 'container_name' && v) current.containerName = v;
        else if (k === 'ports') activeListKey = 'ports';
        else if (k === 'networks') activeListKey = 'networks';
        else if (k === 'volumes') activeListKey = 'volumes';
        else activeListKey = null;
      }
    }
    if (current) services.push(current);
    return services;
  }

  private findGitRoot(): string | undefined {
    let cur = this.cwd;
    while (true) {
      if (this.gitRepos[cur]) return cur;
      if (cur === '/') return undefined;
      cur = cur.slice(0, cur.lastIndexOf('/')) || '/';
    }
  }

  private getGitWorkingFiles(root: string): Record<string, string> {
    const prefix = root === '/' ? '/' : `${root}/`;
    const files: Record<string, string> = {};
    for (const [p, node] of this.nodes.entries()) {
      if (node.type !== 'file') continue;
      if (!p.startsWith(prefix)) continue;
      const rel = p.slice(prefix.length);
      if (rel) files[rel] = node.content;
    }
    return files;
  }

  private runGit(args: string[]): LinuxExecResult {
    const sub = args[0] ?? '';
    if (!sub || sub === '--help' || sub === 'help') {
      return { stdout: 'usage: git <init|status|add|commit|branch|checkout|diff|log> ...', stderr: '', exitCode: 0 };
    }

    if (sub === 'init') {
      if (!this.gitRepos[this.cwd]) {
        this.gitRepos[this.cwd] = {
          branch: 'main',
          branches: ['main'],
          staged: [],
          commits: [],
        };
      }
      return { stdout: `Initialized empty Git repository in ${this.cwd}/.git/`, stderr: '', exitCode: 0 };
    }

    const root = this.findGitRoot();
    if (!root) {
      return { stdout: '', stderr: 'fatal: not a git repository (or any of the parent directories): .git', exitCode: 128 };
    }
    const repo = this.gitRepos[root];
    const headCommit = [...repo.commits].reverse().find((c) => c.branch === repo.branch) ?? repo.commits[repo.commits.length - 1];
    const committedFiles = headCommit?.files ?? {};
    const workingFiles = this.getGitWorkingFiles(root);

    if (sub === 'status') {
      const stagedSet = new Set(repo.staged);
      const modified = Object.keys(workingFiles).filter(
        (f) => !stagedSet.has(f) && committedFiles[f] !== undefined && committedFiles[f] !== workingFiles[f]
      );
      const untracked = Object.keys(workingFiles).filter(
        (f) => !stagedSet.has(f) && committedFiles[f] === undefined
      );
      const lines = [`On branch ${repo.branch}`];
      if (repo.staged.length > 0) {
        lines.push('Changes to be committed:');
        for (const f of repo.staged) lines.push(`  staged: ${f}`);
      }
      if (modified.length > 0) {
        lines.push('Changes not staged for commit:');
        for (const f of modified) lines.push(`  modified: ${f}`);
      }
      if (untracked.length > 0) {
        lines.push('Untracked files:');
        for (const f of untracked) lines.push(`  ${f}`);
      }
      if (repo.staged.length === 0 && modified.length === 0 && untracked.length === 0) {
        lines.push('nothing to commit, working tree clean');
      }
      return { stdout: lines.join('\n'), stderr: '', exitCode: 0 };
    }

    if (sub === 'add') {
      const targets = args.slice(1);
      if (targets.length === 0) return { stdout: '', stderr: 'Nothing specified, nothing added.', exitCode: 1 };
      const stagedSet = new Set(repo.staged);
      if (targets.includes('.') || targets.includes('-A') || targets.includes('--all')) {
        for (const rel of Object.keys(workingFiles)) stagedSet.add(rel);
      } else {
        for (const t of targets) {
          const abs = this.normPath(t);
          const prefix = root === '/' ? '/' : `${root}/`;
          if (abs.startsWith(prefix)) {
            const rel = abs.slice(prefix.length);
            if (workingFiles[rel] !== undefined) stagedSet.add(rel);
          }
        }
      }
      repo.staged = Array.from(stagedSet).sort();
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    if (sub === 'commit') {
      const mIdx = args.indexOf('-m');
      const message = mIdx >= 0 ? args[mIdx + 1] : '';
      if (!message) return { stdout: '', stderr: 'error: missing commit message (-m "<msg>")', exitCode: 1 };
      if (repo.staged.length === 0) {
        return { stdout: '', stderr: `On branch ${repo.branch}\nnothing staged to commit (use "git add")`, exitCode: 1 };
      }
      const nextFiles = { ...committedFiles };
      for (const rel of repo.staged) {
        if (workingFiles[rel] !== undefined) nextFiles[rel] = workingFiles[rel];
      }
      const hash = makeUuid(`${root}-${repo.commits.length}-${message}`).replace(/-/g, '').slice(0, 7);
      repo.commits.push({ hash, branch: repo.branch, message, files: nextFiles });
      const count = repo.staged.length;
      repo.staged = [];
      return { stdout: `[${repo.branch} ${hash}] ${message}\n ${count} file(s) committed`, stderr: '', exitCode: 0 };
    }

    if (sub === 'branch') {
      const target = args[1];
      if (!target) {
        return {
          stdout: repo.branches.map((b) => (b === repo.branch ? `* ${b}` : `  ${b}`)).join('\n'),
          stderr: '',
          exitCode: 0,
        };
      }
      if (!repo.branches.includes(target)) repo.branches.push(target);
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    if (sub === 'checkout') {
      const create = args.includes('-b');
      const target = args.slice(1).find((a) => !a.startsWith('-'));
      if (!target) return { stdout: '', stderr: 'git checkout: missing branch name', exitCode: 1 };
      if (create) {
        if (!repo.branches.includes(target)) repo.branches.push(target);
        repo.branch = target;
        return { stdout: `Switched to a new branch '${target}'`, stderr: '', exitCode: 0 };
      }
      if (!repo.branches.includes(target)) {
        return { stdout: '', stderr: `error: pathspec '${target}' did not match any branch`, exitCode: 1 };
      }
      repo.branch = target;
      const branchCommit = [...repo.commits].reverse().find((c) => c.branch === target);
      if (branchCommit) {
        for (const [rel, content] of Object.entries(branchCommit.files)) {
          this.writeFile(`${root}/${rel}`, content);
        }
      }
      return { stdout: `Switched to branch '${target}'`, stderr: '', exitCode: 0 };
    }

    if (sub === 'log') {
      const oneline = args.includes('--oneline');
      const list = [...repo.commits].reverse();
      if (list.length === 0) {
        return { stdout: '', stderr: `fatal: your current branch '${repo.branch}' does not have any commits yet`, exitCode: 128 };
      }
      if (oneline) {
        return { stdout: list.map((c) => `${c.hash} (${c.branch}) ${c.message}`).join('\n'), stderr: '', exitCode: 0 };
      }
      return {
        stdout: list.map((c) => `commit ${c.hash} (${c.branch})\n    ${c.message}`).join('\n\n'),
        stderr: '',
        exitCode: 0,
      };
    }

    if (sub === 'diff') {
      const out: string[] = [];
      for (const rel of Object.keys(workingFiles)) {
        const oldText = committedFiles[rel];
        const newText = workingFiles[rel];
        if (oldText !== undefined && oldText !== newText) {
          out.push(`--- a/${rel}`);
          out.push(`+++ b/${rel}`);
          for (const l of oldText.split('\n')) if (l) out.push(`- ${l}`);
          for (const l of newText.split('\n')) if (l) out.push(`+ ${l}`);
        }
      }
      return { stdout: out.join('\n'), stderr: '', exitCode: 0 };
    }

    return { stdout: '', stderr: `git: '${sub}' is not a git command.`, exitCode: 1 };
  }

  private runMysql(args: string[], stdin: string): LinuxExecResult {
    let dbName = '';
    let sql = '';

    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if ((a === '-u' || a === '--user') && args[i + 1]) {
        i++;
      } else if (a === '-p' || a.startsWith('-p')) {
        continue;
      } else if ((a === '-D' || a === '--database') && args[i + 1]) {
        dbName = args[++i];
      } else if ((a === '-e' || a === '--execute') && args[i + 1]) {
        sql = args[++i];
      } else if (!a.startsWith('-') && !dbName) {
        dbName = a;
      }
    }

    if (!sql && stdin.trim()) sql = stdin.trim();
    if (!sql) {
      return { stdout: 'mysql Ver 8.0 (LPIC Web Sim) — usa: mysql [db] -e "SENTENCIA SQL"', stderr: '', exitCode: 0 };
    }

    let currentDb = dbName || 'default';
    if (!this.sqlDatabases[currentDb]) this.sqlDatabases[currentDb] = {};

    const statements = sql
      .split(';')
      .map((s) => s.trim())
      .filter(Boolean);
    const outLines: string[] = [];

    const stripQ = (v: string) => v.trim().replace(/^['"]|['"]$/g, '');

    for (const stmt of statements) {
      const upper = stmt.toUpperCase();

      if (upper === 'SHOW DATABASES') {
        outLines.push('Database', ...Object.keys(this.sqlDatabases));
        continue;
      }

      const createDbMatch = stmt.match(/^CREATE\s+DATABASE(?:\s+IF\s+NOT\s+EXISTS)?\s+(\w+)/i);
      if (createDbMatch) {
        const name = createDbMatch[1];
        if (!this.sqlDatabases[name]) this.sqlDatabases[name] = {};
        currentDb = name;
        continue;
      }

      const useMatch = stmt.match(/^USE\s+(\w+)/i);
      if (useMatch) {
        currentDb = useMatch[1];
        if (!this.sqlDatabases[currentDb]) this.sqlDatabases[currentDb] = {};
        continue;
      }

      if (upper === 'SHOW TABLES') {
        const tables = Object.keys(this.sqlDatabases[currentDb] ?? {});
        outLines.push(`Tables_in_${currentDb}`, ...tables);
        continue;
      }

      const createTblMatch = stmt.match(/^CREATE\s+TABLE(?:\s+IF\s+NOT\s+EXISTS)?\s+(\w+)\s*\((.+)\)$/i);
      if (createTblMatch) {
        const tblName = createTblMatch[1];
        const colDefs = createTblMatch[2].split(',').map((c) => c.trim().split(/\s+/)[0]).filter(Boolean);
        if (!this.sqlDatabases[currentDb][tblName]) {
          this.sqlDatabases[currentDb][tblName] = { columns: colDefs, rows: [] };
        }
        continue;
      }

      const insertMatch = stmt.match(/^INSERT\s+INTO\s+(\w+)(?:\s*\(([^)]+)\))?\s+VALUES\s*(.+)$/i);
      if (insertMatch) {
        const tblName = insertMatch[1];
        const tbl = this.sqlDatabases[currentDb]?.[tblName];
        if (!tbl) return { stdout: '', stderr: `ERROR 1146: Table '${currentDb}.${tblName}' doesn't exist`, exitCode: 1 };
        const cols = insertMatch[2]
          ? insertMatch[2].split(',').map((c) => c.trim())
          : tbl.columns;
        const tupleMatches = Array.from(insertMatch[3].matchAll(/\(([^)]+)\)/g));
        for (const tm of tupleMatches) {
          const vals = tm[1].split(',').map(stripQ);
          const row: Record<string, string> = {};
          cols.forEach((col, idx) => {
            row[col] = vals[idx] ?? '';
          });
          tbl.rows.push(row);
        }
        continue;
      }

      const updateMatch = stmt.match(/^UPDATE\s+(\w+)\s+SET\s+(\w+)\s*=\s*([^\s]+)(?:\s+WHERE\s+(\w+)\s*=\s*(.+))?$/i);
      if (updateMatch) {
        const [, tblName, setCol, setRaw, whereCol, whereRaw] = updateMatch;
        const tbl = this.sqlDatabases[currentDb]?.[tblName];
        if (!tbl) return { stdout: '', stderr: `ERROR 1146: Table '${currentDb}.${tblName}' doesn't exist`, exitCode: 1 };
        const setVal = stripQ(setRaw);
        const whereVal = whereRaw ? stripQ(whereRaw) : undefined;
        for (const row of tbl.rows) {
          if (!whereCol || row[whereCol] === whereVal) {
            row[setCol] = setVal;
          }
        }
        continue;
      }

      const deleteMatch = stmt.match(/^DELETE\s+FROM\s+(\w+)(?:\s+WHERE\s+(\w+)\s*=\s*(.+))?$/i);
      if (deleteMatch) {
        const [, tblName, whereCol, whereRaw] = deleteMatch;
        const tbl = this.sqlDatabases[currentDb]?.[tblName];
        if (!tbl) return { stdout: '', stderr: `ERROR 1146: Table '${currentDb}.${tblName}' doesn't exist`, exitCode: 1 };
        const whereVal = whereRaw ? stripQ(whereRaw) : undefined;
        tbl.rows = whereCol ? tbl.rows.filter((r) => r[whereCol] !== whereVal) : [];
        continue;
      }

      const selectMatch = stmt.match(/^SELECT\s+(.+?)\s+FROM\s+(\w+)(?:\s+WHERE\s+(\w+)\s*=\s*(.+))?$/i);
      if (selectMatch) {
        const [, colsRaw, tblName, whereCol, whereRaw] = selectMatch;
        const tbl = this.sqlDatabases[currentDb]?.[tblName];
        if (!tbl) return { stdout: '', stderr: `ERROR 1146: Table '${currentDb}.${tblName}' doesn't exist`, exitCode: 1 };
        const cols = colsRaw.trim() === '*' ? tbl.columns : colsRaw.split(',').map((c) => c.trim());
        const whereVal = whereRaw ? stripQ(whereRaw) : undefined;
        const filtered = whereCol ? tbl.rows.filter((r) => r[whereCol] === whereVal) : tbl.rows;
        outLines.push(cols.join('\t'));
        for (const row of filtered) {
          outLines.push(cols.map((c) => row[c] ?? '').join('\t'));
        }
        continue;
      }

      return { stdout: '', stderr: `ERROR 1064: You have an error in your SQL syntax near '${stmt}'`, exitCode: 1 };
    }

    return { stdout: outLines.join('\n'), stderr: '', exitCode: 0 };
  }

  private runNginx(args: string[]): LinuxExecResult {
    if (args.length === 0 || args.includes('-v') || args.includes('-V')) {
      return { stdout: 'nginx version: nginx/1.24.0 (LPIC Web Sim)', stderr: '', exitCode: 0 };
    }

    const checkConfig = (): { ok: boolean; error?: string } => {
      const files: Array<[string, string]> = [];
      for (const [p, node] of this.nodes.entries()) {
        if (node.type === 'file' && (p === '/etc/nginx/nginx.conf' || p.startsWith('/etc/nginx/sites-enabled/'))) {
          files.push([p, node.content]);
        }
      }
      for (const [filePath, content] of files) {
        let depth = 0;
        const lines = content.split(/\r?\n/);
        for (let idx = 0; idx < lines.length; idx++) {
          const line = lines[idx].trim();
          if (!line || line.startsWith('#')) continue;
          if (line.includes('INVALID')) {
            return { ok: false, error: `nginx: [emerg] unknown directive in ${filePath}:${idx + 1}` };
          }
          for (const ch of line) {
            if (ch === '{') depth++;
            else if (ch === '}') depth--;
          }
          if (
            /^(listen|server_name|root|proxy_pass|index|ssl_protocols)\b/.test(line) &&
            !line.endsWith(';') &&
            !line.endsWith('{')
          ) {
            return { ok: false, error: `nginx: [emerg] unexpected end of line, expecting ";" in ${filePath}:${idx + 1}` };
          }
        }
        if (depth !== 0) {
          return { ok: false, error: `nginx: [emerg] unexpected "}" or unclosed "{" in ${filePath}` };
        }
      }
      return { ok: true };
    };

    if (args.includes('-t')) {
      const res = checkConfig();
      if (!res.ok) return { stdout: '', stderr: `${res.error}\nnginx: configuration file /etc/nginx/nginx.conf test failed`, exitCode: 1 };
      return {
        stdout: 'nginx: the configuration file /etc/nginx/nginx.conf syntax is ok\nnginx: configuration file /etc/nginx/nginx.conf test is successful',
        stderr: '',
        exitCode: 0,
      };
    }

    if (args.includes('-s') && args.includes('reload')) {
      const res = checkConfig();
      if (!res.ok) return { stdout: '', stderr: res.error ?? 'nginx reload failed', exitCode: 1 };
      const prev = this.services.get('nginx') ?? { active: true, enabled: true };
      this.services.set('nginx', { ...prev, active: true });
      return { stdout: 'nginx: signal process started (reloaded)', stderr: '', exitCode: 0 };
    }

    return { stdout: 'nginx version: nginx/1.24.0', stderr: '', exitCode: 0 };
  }

  private runApache2ctl(args: string[]): LinuxExecResult {
    const action = args[0] ?? 'configtest';
    if (action === '-S') {
      const sites = Array.from(this.nodes.keys()).filter((k) => k.startsWith('/etc/apache2/sites-enabled/'));
      return { stdout: ['VirtualHost configuration:', ...sites.map((s) => `  *:80 (${s})`)].join('\n'), stderr: '', exitCode: 0 };
    }
    if (action === 'configtest' || action === '-t' || action === 'restart' || action === 'graceful') {
      for (const [p, node] of this.nodes.entries()) {
        if (node.type !== 'file' || !p.startsWith('/etc/apache2/sites-enabled/')) continue;
        if (node.content.includes('INVALID')) {
          return { stdout: '', stderr: `AH00526: Syntax error in ${p}: Invalid directive`, exitCode: 1 };
        }
        const opens = (node.content.match(/<VirtualHost\b/g) ?? []).length;
        const closes = (node.content.match(/<\/VirtualHost>/g) ?? []).length;
        if (opens !== closes) {
          return { stdout: '', stderr: `AH00526: Unclosed <VirtualHost> section in ${p}`, exitCode: 1 };
        }
      }
      if (action === 'restart' || action === 'graceful') {
        this.services.set('apache2', { active: true, enabled: true });
      }
      return { stdout: 'Syntax OK', stderr: '', exitCode: 0 };
    }
    return { stdout: 'Usage: apache2ctl [configtest|-t|-S|restart|graceful]', stderr: '', exitCode: 0 };
  }

  private runNamedCheckConf(args: string[]): LinuxExecResult {
    const target = this.normPath(args[0] ?? '/etc/bind/named.conf');
    const content = this.readFile(target);
    if (content === undefined) {
      return { stdout: '', stderr: `${target}: file not found`, exitCode: 1 };
    }
    if (content.includes('INVALID')) {
      return { stdout: '', stderr: `${target}: syntax error near 'INVALID'`, exitCode: 1 };
    }
    let depth = 0;
    for (const ch of content) {
      if (ch === '{') depth++;
      else if (ch === '}') depth--;
    }
    if (depth !== 0) {
      return { stdout: '', stderr: `${target}: unexpected end of file (unbalanced braces)`, exitCode: 1 };
    }
    return { stdout: `${target}: OK`, stderr: '', exitCode: 0 };
  }

  private runNamedCheckZone(args: string[]): LinuxExecResult {
    if (args.length < 2) {
      return { stdout: 'usage: named-checkzone <zonename> <filename>', stderr: '', exitCode: 0 };
    }
    const [zone, fileArg] = args;
    const content = this.readFile(fileArg);
    if (content === undefined) {
      return { stdout: '', stderr: `zone ${zone}/IN: loading from master file ${fileArg} failed: file not found`, exitCode: 1 };
    }
    if (content.includes('INVALID')) {
      return { stdout: '', stderr: `dns_rdata_fromtext: ${fileArg}: syntax error (INVALID token)\nzone ${zone}/IN: not loaded due to errors.`, exitCode: 1 };
    }
    if (!/\bSOA\b/i.test(content) || !/\bNS\b/i.test(content)) {
      return { stdout: '', stderr: `zone ${zone}/IN: missing SOA or NS records.`, exitCode: 1 };
    }
    return { stdout: `zone ${zone}/IN: loaded serial 2026121601\nOK`, stderr: '', exitCode: 0 };
  }

  private runRndc(args: string[]): LinuxExecResult {
    const sub = args[0] ?? 'status';
    if (sub === 'reload') {
      this.rndcState.reloads += 1;
      return { stdout: 'server reload successful', stderr: '', exitCode: 0 };
    }
    if (sub === 'flush') {
      this.rndcState.flushes += 1;
      return { stdout: 'DNS cache flushed', stderr: '', exitCode: 0 };
    }
    return {
      stdout: `version: BIND 9.18 (LPIC Web Sim)\nreloads: ${this.rndcState.reloads}\nflushes: ${this.rndcState.flushes}\nserver is up and running`,
      stderr: '',
      exitCode: 0,
    };
  }

  private runRsync(args: string[]): LinuxExecResult {
    const del = args.includes('--delete');
    let verbose = false;
    const positional: string[] = [];
    for (const a of args) {
      if (a.startsWith('--')) continue;
      if (a.startsWith('-')) {
        if (a.includes('v')) verbose = true;
        continue;
      }
      positional.push(a);
    }

    if (positional.length < 2) {
      return { stdout: 'usage: rsync [-avz] [--delete] <SRC> <DEST>', stderr: '', exitCode: 0 };
    }

    const [rawSrc, rawDst] = positional;
    const srcAbs = this.normPath(rawSrc);
    const dstAbs = this.normPath(rawDst);
    const srcNode = this.nodes.get(srcAbs);
    if (!srcNode) {
      return { stdout: '', stderr: `rsync: link_stat "${rawSrc}" failed: No such file or directory`, exitCode: 23 };
    }

    const copied: string[] = [];
    if (srcNode.type === 'file') {
      const targetFile = this.nodes.get(dstAbs)?.type === 'dir' ? `${dstAbs}/${srcAbs.split('/').pop()}` : dstAbs;
      this.writeFile(targetFile, srcNode.content, false, srcNode.mode);
      copied.push(srcAbs.split('/').pop() || targetFile);
    } else {
      const keepBaseDir = !rawSrc.endsWith('/');
      const baseName = srcAbs.split('/').pop() || '';
      const targetRoot = keepBaseDir ? `${dstAbs}/${baseName}` : dstAbs;
      this.ensureDir(targetRoot);

      const expectedDestFiles = new Set<string>();
      const srcPrefix = srcAbs === '/' ? '/' : `${srcAbs}/`;
      for (const [p, n] of this.nodes.entries()) {
        if (!p.startsWith(srcPrefix)) continue;
        const rel = p.slice(srcPrefix.length);
        const targetPath = `${targetRoot}/${rel}`;
        if (n.type === 'dir') {
          this.ensureDir(targetPath, n.mode);
        } else {
          this.writeFile(targetPath, n.content, false, n.mode);
          expectedDestFiles.add(targetPath);
          copied.push(rel);
        }
      }

      if (del) {
        const targetPrefix = targetRoot === '/' ? '/' : `${targetRoot}/`;
        for (const [p, n] of Array.from(this.nodes.entries())) {
          if (n.type === 'file' && p.startsWith(targetPrefix) && !expectedDestFiles.has(p)) {
            this.nodes.delete(p);
            if (verbose) copied.push(`deleting ${p.slice(targetPrefix.length)}`);
          }
        }
      }
    }

    const out = verbose ? ['sending incremental file list', ...copied].join('\n') : '';
    return { stdout: out, stderr: '', exitCode: 0 };
  }

  private runTestparm(args: string[]): LinuxExecResult {
    const fileArg = args.find((a) => !a.startsWith('-')) ?? '/etc/samba/smb.conf';
    const abs = this.normPath(fileArg);
    const content = this.readFile(abs);
    if (content === undefined) {
      return { stdout: '', stderr: `Can't load ${abs} - run testparm with a valid smb.conf`, exitCode: 1 };
    }
    if (content.includes('INVALID')) {
      return { stdout: '', stderr: `Unknown parameter encountered in ${abs}: "INVALID"\nLoaded services file ERROR.`, exitCode: 1 };
    }
    if (!content.includes('[global]')) {
      return { stdout: '', stderr: `Missing [global] section in ${abs}`, exitCode: 1 };
    }
    const sections = Array.from(content.matchAll(/^\[([^\]]+)\]/gm)).map((m) => `[${m[1]}]`);
    return {
      stdout: [
        `Load smb config files from ${abs}`,
        'Loaded services file OK.',
        'Server role: ROLE_STANDALONE',
        `Active sections: ${sections.join(', ')}`,
      ].join('\n'),
      stderr: '',
      exitCode: 0,
    };
  }

  private runSmbclient(args: string[]): LinuxExecResult {
    if (!args.includes('-L')) {
      return { stdout: 'Usage: smbclient -L <host> [-U user]', stderr: '', exitCode: 0 };
    }
    const conf = this.readFile('/etc/samba/smb.conf') ?? '';
    const shares = Array.from(conf.matchAll(/^\[([^\]]+)\]/gm))
      .map((m) => m[1])
      .filter((s) => s !== 'global');
    const lines = ['Sharename       Type      Comment', '---------       ----      -------'];
    for (const s of shares) lines.push(`${s.padEnd(16)}Disk      Samba Share`);
    return { stdout: lines.join('\n'), stderr: '', exitCode: 0 };
  }

  private runLdapsearch(args: string[]): LinuxExecResult {
    let baseDn = '';
    let filterAttr = '';
    let filterVal = '';
    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === '-b' && args[i + 1]) {
        baseDn = args[++i];
      } else if (a.startsWith('(') && a.endsWith(')')) {
        const inner = a.slice(1, -1);
        const eq = inner.indexOf('=');
        if (eq > 0) {
          filterAttr = inner.slice(0, eq).trim();
          filterVal = inner.slice(eq + 1).trim();
        }
      }
    }

    const matched = this.ldapEntries.filter((entry) => {
      if (baseDn && !entry.dn.toLowerCase().endsWith(baseDn.toLowerCase())) return false;
      if (!filterAttr) return true;
      const key = Object.keys(entry.attrs).find((k) => k.toLowerCase() === filterAttr.toLowerCase());
      if (!key) return false;
      if (filterVal === '*') return entry.attrs[key].length > 0;
      return entry.attrs[key].some((v) => v.toLowerCase() === filterVal.toLowerCase());
    });

    if (matched.length === 0) {
      return { stdout: '# numEntries: 0', stderr: '', exitCode: 0 };
    }
    const blocks = matched.map((e) => {
      const attrLines = Object.entries(e.attrs).flatMap(([k, vals]) => vals.map((v) => `${k}: ${v}`));
      return [`dn: ${e.dn}`, ...attrLines].join('\n');
    });
    return { stdout: blocks.join('\n\n'), stderr: '', exitCode: 0 };
  }

  private runKinit(args: string[]): LinuxExecResult {
    const raw = args.find((a) => !a.startsWith('-'));
    if (!raw) {
      return { stdout: 'Usage: kinit <principal@REALM>', stderr: '', exitCode: 0 };
    }
    const [user, realm = 'CORP.LOCAL'] = raw.split('@');
    const principal = `${user}@${realm.toUpperCase()}`;
    this.krbTickets = this.krbTickets.filter((t) => t.principal !== principal);
    this.krbTickets.push({ principal, realm: realm.toUpperCase(), issuedAt: '2026-12-16 13:00:00' });
    return { stdout: `Ticket krbtgt/${realm.toUpperCase()}@${realm.toUpperCase()} issued for ${principal}`, stderr: '', exitCode: 0 };
  }

  private runKlist(): LinuxExecResult {
    if (this.krbTickets.length === 0) {
      return { stdout: 'klist: No credentials cache found', stderr: '', exitCode: 0 };
    }
    const lines = ['Ticket cache: FILE:/tmp/krb5cc_0', `Default principal: ${this.krbTickets[0].principal}`, ''];
    for (const t of this.krbTickets) {
      lines.push(`Valid starting: ${t.issuedAt}  krbtgt/${t.realm}@${t.realm} (${t.principal})`);
    }
    return { stdout: lines.join('\n'), stderr: '', exitCode: 0 };
  }

  private runSetenforce(args: string[]): LinuxExecResult {
    const val = (args[0] ?? '').toLowerCase();
    if (!val) return { stdout: 'usage: setenforce [Enforcing|Permissive|1|0]', stderr: '', exitCode: 0 };
    if (val === '1' || val === 'enforcing') {
      this.selinuxMode = 'Enforcing';
      return { stdout: '', stderr: '', exitCode: 0 };
    }
    if (val === '0' || val === 'permissive') {
      this.selinuxMode = 'Permissive';
      return { stdout: '', stderr: '', exitCode: 0 };
    }
    return { stdout: '', stderr: `setenforce: invalid value '${args[0]}'`, exitCode: 1 };
  }

  private runRestorecon(args: string[]): LinuxExecResult {
    const verbose = args.some((a) => a.startsWith('-') && a.includes('v'));
    const targets = args.filter((a) => !a.startsWith('-'));
    if (targets.length === 0) {
      return { stdout: 'usage: restorecon [-vR] <path>', stderr: '', exitCode: 0 };
    }
    const out: string[] = [];
    for (const t of targets) {
      const abs = this.normPath(t);
      if (!this.nodes.has(abs)) {
        return { stdout: '', stderr: `restorecon: ${abs}: No such file or directory`, exitCode: 1 };
      }
      const prev = this.selinuxContexts[abs] ?? 'unconfined_u:object_r:user_tmp_t:s0';
      const expected = abs.startsWith('/var/www')
        ? 'system_u:object_r:httpd_sys_content_t:s0'
        : abs.startsWith('/etc')
          ? 'system_u:object_r:etc_t:s0'
          : 'system_u:object_r:default_t:s0';
      this.selinuxContexts[abs] = expected;
      if (verbose) {
        out.push(`Relabeled ${abs} from ${prev} to ${expected}`);
      }
    }
    return { stdout: out.join('\n'), stderr: '', exitCode: 0 };
  }

  private runAuditctl(args: string[]): LinuxExecResult {
    if (args.length === 0) {
      return { stdout: 'usage: auditctl [-l | -D | -w <path> -p <perms> -k <key>]', stderr: '', exitCode: 0 };
    }
    if (args.includes('-l')) {
      return {
        stdout: this.auditRules.length > 0 ? this.auditRules.join('\n') : 'No rules',
        stderr: '',
        exitCode: 0,
      };
    }
    if (args.includes('-D')) {
      this.auditRules = [];
      return { stdout: 'All rules deleted', stderr: '', exitCode: 0 };
    }
    let watchPath = '';
    let perms = 'rwxa';
    let key = 'default';
    for (let i = 0; i < args.length; i++) {
      if (args[i] === '-w' && args[i + 1]) watchPath = this.normPath(args[++i]);
      else if (args[i] === '-p' && args[i + 1]) perms = args[++i];
      else if (args[i] === '-k' && args[i + 1]) key = args[++i];
    }
    if (!watchPath) {
      return { stdout: '', stderr: 'auditctl: missing -w <path>', exitCode: 1 };
    }
    const rule = `-w ${watchPath} -p ${perms} -k ${key}`;
    if (!this.auditRules.includes(rule)) this.auditRules.push(rule);
    this.auditEvents.push({ key, msg: `type=SYSCALL path=${watchPath} perm=${perms} key="${key}"` });
    return { stdout: '', stderr: '', exitCode: 0 };
  }

  private runAusearch(args: string[]): LinuxExecResult {
    let key = '';
    const kIdx = args.indexOf('-k');
    if (kIdx >= 0 && args[kIdx + 1]) key = args[kIdx + 1];
    const filtered = key ? this.auditEvents.filter((e) => e.key === key) : this.auditEvents;
    if (filtered.length === 0) {
      return { stdout: '<no matches>', stderr: '', exitCode: 0 };
    }
    return { stdout: filtered.map((e) => e.msg).join('\n'), stderr: '', exitCode: 0 };
  }

  private runCryptsetup(args: string[]): LinuxExecResult {
    const sub = args[0] ?? '';
    if (!sub) return { stdout: 'Usage: cryptsetup [luksFormat|isLuks|status] <device>', stderr: '', exitCode: 0 };
    const target = args[1];
    if (sub === 'luksFormat' && target) {
      const abs = this.normPath(target);
      if (!this.nodes.has(abs)) {
        return { stdout: '', stderr: `Device ${abs} does not exist or access denied.`, exitCode: 1 };
      }
      this.luksDevices[abs] = { formatted: true };
      return { stdout: `LUKS2 header written cleanly on ${abs}.`, stderr: '', exitCode: 0 };
    }
    if (sub === 'isLuks' && target) {
      const abs = this.normPath(target);
      return { stdout: '', stderr: '', exitCode: this.luksDevices[abs]?.formatted ? 0 : 1 };
    }
    if (sub === 'status') {
      const name = target ?? 'crypt_data';
      return { stdout: `/dev/mapper/${name} is inactive (sim)`, stderr: '', exitCode: 0 };
    }
    return { stdout: 'Usage: cryptsetup [luksFormat|isLuks|status] <device>', stderr: '', exitCode: 0 };
  }

  private runWg(args: string[]): LinuxExecResult {
    const sub = args[0] ?? 'show';
    if (sub === 'genkey') {
      return { stdout: 'yA1m8zK2vX9qP4rL7sT0nB6cD3eF5gH2jK8mN1pQ4xE=', stderr: '', exitCode: 0 };
    }
    return {
      stdout: 'interface: wg0\n  public key: mX9zQ3wE7rT1yU5iO8pA2sD4fG6hJ9kL0cV3bN5mZ=',
      stderr: '',
      exitCode: 0,
    };
  }

  private runVirsh(args: string[]): LinuxExecResult {
    const sub = args[0] ?? '';
    if (!sub) return { stdout: 'virsh <list --all | start | shutdown | autostart | dominfo> [vm]', stderr: '', exitCode: 0 };
    if (sub === 'list') {
      const showAll = args.includes('--all');
      const rows = (showAll ? this.vms : this.vms.filter((v) => v.state === 'running')).map(
        (v, idx) => ` ${v.state === 'running' ? idx + 1 : '-'}     ${v.name.padEnd(16)} ${v.state} (autostart=${v.autostart ? 'yes' : 'no'})`
      );
      return {
        stdout: [' Id   Name             State', '----------------------------------------------------', ...rows].join('\n'),
        stderr: '',
        exitCode: 0,
      };
    }
    const vmName = args.slice(1).find((a) => !a.startsWith('-'));
    const vm = this.vms.find((v) => v.name === vmName);
    if (!vm) return { stdout: '', stderr: `error: failed to get domain '${vmName ?? ''}'`, exitCode: 1 };
    if (sub === 'start') {
      vm.state = 'running';
      return { stdout: `Domain '${vm.name}' started`, stderr: '', exitCode: 0 };
    }
    if (sub === 'shutdown' || sub === 'destroy') {
      vm.state = 'shut off';
      return { stdout: `Domain '${vm.name}' is being shutdown`, stderr: '', exitCode: 0 };
    }
    if (sub === 'autostart') {
      vm.autostart = !args.includes('--disable');
      return { stdout: `Domain ${vm.name} marked as autostarted=${vm.autostart}`, stderr: '', exitCode: 0 };
    }
    if (sub === 'dominfo') {
      return {
        stdout: `Name:           ${vm.name}\nState:          ${vm.state}\nCPU(s):         ${vm.vcpus}\nMax memory:     ${vm.memMB * 1024} KiB\nAutostart:      ${vm.autostart ? 'enable' : 'disable'}`,
        stderr: '',
        exitCode: 0,
      };
    }
    if (sub === 'snapshot-create-as') {
      const snapName = args.slice(2).find((a) => !a.startsWith('-')) ?? 'snap1';
      this.vmSnapshots = this.vmSnapshots.filter((s) => !(s.vm === vm.name && s.name === snapName));
      this.vmSnapshots.push({ vm: vm.name, name: snapName });
      return { stdout: `Domain snapshot ${snapName} created`, stderr: '', exitCode: 0 };
    }
    if (sub === 'snapshot-list') {
      const snaps = this.vmSnapshots.filter((s) => s.vm === vm.name);
      return {
        stdout: [' Name        Creation Time               State', '-------------------------------------------------', ...snaps.map((s) => ` ${s.name.padEnd(11)} 2026-12-16 12:00:00 +0100   running`)].join('\n'),
        stderr: '',
        exitCode: 0,
      };
    }
    return { stdout: '', stderr: `virsh: unknown command '${sub}'`, exitCode: 1 };
  }

  private runQemuImg(args: string[]): LinuxExecResult {
    const sub = args[0] ?? '';
    if (!sub) return { stdout: 'usage: qemu-img [create -f qcow2 <file> <size> | info <file>]', stderr: '', exitCode: 0 };
    if (sub === 'create') {
      let fmt = 'raw';
      const pos: string[] = [];
      for (let i = 1; i < args.length; i++) {
        if (args[i] === '-f' && args[i + 1]) fmt = args[++i];
        else if (!args[i].startsWith('-')) pos.push(args[i]);
      }
      const [fileArg, sizeArg = '10G'] = pos;
      if (!fileArg) return { stdout: '', stderr: 'qemu-img create: missing filename', exitCode: 1 };
      const abs = this.normPath(fileArg);
      this.writeFile(abs, JSON.stringify({ qcow: true, format: fmt, virtualSize: sizeArg }));
      return { stdout: `Formatting '${abs}', fmt=${fmt} size=${sizeArg}`, stderr: '', exitCode: 0 };
    }
    if (sub === 'info') {
      const fileArg = args[1];
      if (!fileArg) return { stdout: '', stderr: 'qemu-img info: missing filename', exitCode: 1 };
      const abs = this.normPath(fileArg);
      const raw = this.readFile(abs);
      if (raw === undefined) return { stdout: '', stderr: `qemu-img: Could not open '${abs}'`, exitCode: 1 };
      try {
        const meta = JSON.parse(raw) as { format?: string; virtualSize?: string };
        return {
          stdout: `image: ${abs}\nfile format: ${meta.format ?? 'raw'}\nvirtual size: ${meta.virtualSize ?? '10G'}`,
          stderr: '',
          exitCode: 0,
        };
      } catch {
        return { stdout: `image: ${abs}\nfile format: raw`, stderr: '', exitCode: 0 };
      }
    }
    return { stdout: '', stderr: `qemu-img: unknown subcommand '${sub}'`, exitCode: 1 };
  }

  private runPcs(args: string[]): LinuxExecResult {
    const sub = args[0] ?? 'status';
    if (sub === 'status') {
      const online = this.clusterNodes.filter((n) => n.state === 'online').map((n) => n.name);
      const standby = this.clusterNodes.filter((n) => n.state === 'standby').map((n) => n.name);
      const resLines =
        this.clusterResources.length > 0
          ? this.clusterResources.map((r) => `  * ${r.id}\t(${r.agent}):\t${r.state} ${r.node}`)
          : ['  No active resources'];
      return {
        stdout: [
          'Cluster name: ha-cluster',
          'Node List:',
          `  * Online: [ ${online.join(' ')} ]`,
          ...(standby.length > 0 ? [`  * Node ${standby.join(', ')}: standby`] : []),
          'Full List of Resources:',
          ...resLines,
        ].join('\n'),
        stderr: '',
        exitCode: 0,
      };
    }

    if (sub === 'resource') {
      const action = args[1] ?? '';
      if (action === 'create') {
        const id = args[2];
        const agent = args[3];
        if (!id || !agent) return { stdout: '', stderr: 'pcs resource create: usage <id> <agent> [params]', exitCode: 1 };
        const onlineNode = this.clusterNodes.find((n) => n.state === 'online')?.name ?? 'node1';
        this.clusterResources = this.clusterResources.filter((r) => r.id !== id);
        this.clusterResources.push({
          id,
          agent,
          params: args.slice(4).join(' '),
          state: 'Started',
          node: onlineNode,
        });
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      if (action === 'disable' || action === 'enable') {
        const id = args[2];
        const res = this.clusterResources.find((r) => r.id === id);
        if (!res) return { stdout: '', stderr: `Error: unable to find resource '${id ?? ''}'`, exitCode: 1 };
        res.state = action === 'enable' ? 'Started' : 'Stopped';
        return { stdout: '', stderr: '', exitCode: 0 };
      }
    }

    if (sub === 'node') {
      const action = args[1] ?? '';
      const nodeName = args[2];
      const node = this.clusterNodes.find((n) => n.name === nodeName);
      if (!node) return { stdout: '', stderr: `Error: node '${nodeName ?? ''}' not found`, exitCode: 1 };
      if (action === 'standby') {
        node.state = 'standby';
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      if (action === 'unstandby') {
        node.state = 'online';
        return { stdout: '', stderr: '', exitCode: 0 };
      }
    }

    return { stdout: 'Usage: pcs [status | resource create/enable/disable | node standby/unstandby]', stderr: '', exitCode: 0 };
  }

  private runHaproxy(args: string[]): LinuxExecResult {
    if (args.length === 0 || args.includes('-v')) {
      return { stdout: 'HAProxy version 2.8 (LPIC-3 Web Sim)', stderr: '', exitCode: 0 };
    }
    const fIdx = args.indexOf('-f');
    const cfgPath = this.normPath(fIdx >= 0 && args[fIdx + 1] ? args[fIdx + 1] : '/etc/haproxy/haproxy.cfg');
    const content = this.readFile(cfgPath);
    if (content === undefined) {
      return { stdout: '', stderr: `[ALERT] Could not open configuration file ${cfgPath}`, exitCode: 1 };
    }
    if (content.includes('INVALID') || !content.includes('frontend') || !content.includes('backend')) {
      return { stdout: '', stderr: `[ALERT] parsing [${cfgPath}] : unknown keyword or missing frontend/backend.\nFatal errors found in configuration.`, exitCode: 1 };
    }
    return { stdout: 'Configuration file is valid', stderr: '', exitCode: 0 };
  }

  private runDrbdadm(args: string[]): LinuxExecResult {
    const sub = args[0] ?? 'status';
    if (sub === 'primary' || sub === 'secondary') {
      const target = args[1] ?? 'r0';
      const res = this.drbdResources.find((r) => r.name === target);
      if (!res) return { stdout: '', stderr: `DRBD resource '${target}' not found`, exitCode: 1 };
      res.role = sub === 'primary' ? 'Primary' : 'Secondary';
      return { stdout: '', stderr: '', exitCode: 0 };
    }
    const blocks = this.drbdResources.map(
      (r) => `${r.name} role:${r.role}\n  disk:${r.diskState.split('/')[0]}\n  peer role:${r.peerRole}`
    );
    return { stdout: blocks.join('\n'), stderr: '', exitCode: 0 };
  }

  private getCliFlag(args: string[], names: string[]): string | undefined {
    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (names.includes(a) && args[i + 1] && !args[i + 1].startsWith('-')) {
        return args[i + 1];
      }
      for (const n of names) {
        if (a.startsWith(`${n}=`)) return a.slice(n.length + 1);
      }
    }
    return undefined;
  }

  private runAz(args: string[]): LinuxExecResult {
    if (args.length === 0) {
      return { stdout: 'Azure CLI (Web Sim): az <group|vm|storage|network|lock|role> <list|create> ...', stderr: '', exitCode: 0 };
    }
    const [svc, sub, sub2] = args;

    if (svc === 'group') {
      if (sub === 'list') {
        return { stdout: JSON.stringify(this.azureState.groups, null, 2), stderr: '', exitCode: 0 };
      }
      if (sub === 'create') {
        const name = this.getCliFlag(args, ['-n', '--name']);
        const location = this.getCliFlag(args, ['-l', '--location']) ?? 'westeurope';
        const tagsRaw = this.getCliFlag(args, ['--tags']) ?? '';
        if (!name) return { stdout: '', stderr: 'az group create: falta --name/-n', exitCode: 1 };
        const tags: Record<string, string> = {};
        if (tagsRaw.includes('=')) {
          const [k, v] = tagsRaw.split('=');
          if (k) tags[k] = v ?? '';
        }
        this.azureState.groups = this.azureState.groups.filter((g) => g.name !== name);
        const created = { name, location, tags };
        this.azureState.groups.push(created);
        return { stdout: JSON.stringify(created, null, 2), stderr: '', exitCode: 0 };
      }
    }

    if (svc === 'storage' && sub === 'account') {
      if (sub2 === 'list') {
        return { stdout: JSON.stringify(this.azureState.storageAccounts, null, 2), stderr: '', exitCode: 0 };
      }
      if (sub2 === 'create') {
        const name = this.getCliFlag(args, ['-n', '--name']);
        const rg = this.getCliFlag(args, ['-g', '--resource-group']) ?? '';
        const sku = this.getCliFlag(args, ['--sku']) ?? 'Standard_LRS';
        if (!name || !rg) return { stdout: '', stderr: 'az storage account create: falta -n o -g', exitCode: 1 };
        const created = { name, rg, sku };
        this.azureState.storageAccounts.push(created);
        return { stdout: JSON.stringify(created, null, 2), stderr: '', exitCode: 0 };
      }
      if (sub2 === 'lifecycle') {
        const action = args[3];
        const rules = (this.azureState.lifecycleRules ??= []);
        if (action === 'list') return { stdout: JSON.stringify(rules, null, 2), stderr: '', exitCode: 0 };
        if (action === 'create') {
          const account = this.getCliFlag(args, ['--account-name', '-a']) ?? '';
          const name = this.getCliFlag(args, ['-n', '--name']) ?? 'lifecycle-rule';
          const coolAfter = Number(this.getCliFlag(args, ['--cool-after']) ?? '30');
          const archiveAfter = Number(this.getCliFlag(args, ['--archive-after']) ?? '90');
          if (!account) return { stdout: '', stderr: 'az storage account lifecycle create: falta --account-name', exitCode: 1 };
          const rule = { account, name, coolAfter, archiveAfter };
          rules.push(rule);
          return { stdout: JSON.stringify(rule, null, 2), stderr: '', exitCode: 0 };
        }
      }
    }

    if (svc === 'storage' && sub === 'container') {
      const containers = (this.azureState.containers ??= []);
      if (sub2 === 'list') return { stdout: JSON.stringify(containers, null, 2), stderr: '', exitCode: 0 };
      if (sub2 === 'create') {
        const account = this.getCliFlag(args, ['--account-name']) ?? '';
        const name = this.getCliFlag(args, ['-n', '--name']) ?? '';
        if (!account || !name) return { stdout: '', stderr: 'az storage container create: falta --account-name o -n', exitCode: 1 };
        const item = { account, name };
        containers.push(item);
        return { stdout: JSON.stringify(item, null, 2), stderr: '', exitCode: 0 };
      }
    }

    if (svc === 'storage' && sub === 'blob' && sub2 === 'generate-sas') {
      const account = this.getCliFlag(args, ['--account-name']) ?? 'storage';
      const container = this.getCliFlag(args, ['--container-name', '-c']) ?? 'data';
      const perms = this.getCliFlag(args, ['--permissions']) ?? 'r';
      const expiry = this.getCliFlag(args, ['--expiry']) ?? '2026-12-31';
      return {
        stdout: `sv=2022-11-02&ss=b&srt=co&sp=${perms}&se=${expiry}T23:59:59Z&spr=https&account=${account}&container=${container}&sig=SimSAS94f2`,
        stderr: '',
        exitCode: 0,
      };
    }

    if (svc === 'webapp') {
      const webapps = (this.azureState.webapps ??= []);
      if (sub === 'list') return { stdout: JSON.stringify(webapps, null, 2), stderr: '', exitCode: 0 };
      if (sub === 'create') {
        const name = this.getCliFlag(args, ['-n', '--name']) ?? '';
        const rg = this.getCliFlag(args, ['-g', '--resource-group']) ?? '';
        const plan = this.getCliFlag(args, ['-p', '--plan']) ?? 'plan-default';
        const runtime = this.getCliFlag(args, ['--runtime']) ?? 'NODE:20-lts';
        if (!name || !rg) return { stdout: '', stderr: 'az webapp create: falta -n o -g', exitCode: 1 };
        const app = { name, rg, plan, runtime };
        webapps.push(app);
        return { stdout: JSON.stringify(app, null, 2), stderr: '', exitCode: 0 };
      }
    }

    if (svc === 'policy' && sub === 'assignment') {
      const policies = (this.azureState.policies ??= []);
      if (sub2 === 'list') return { stdout: JSON.stringify(policies, null, 2), stderr: '', exitCode: 0 };
      if (sub2 === 'create') {
        const name = this.getCliFlag(args, ['-n', '--name']) ?? '';
        const scope = this.getCliFlag(args, ['--scope']) ?? '/';
        const mode = this.getCliFlag(args, ['--mode']) ?? 'Indexed';
        if (!name) return { stdout: '', stderr: 'az policy assignment create: falta -n/--name', exitCode: 1 };
        const pol = { name, scope, mode };
        policies.push(pol);
        return { stdout: JSON.stringify(pol, null, 2), stderr: '', exitCode: 0 };
      }
    }

    if (svc === 'consumption' && sub === 'budget') {
      const budgets = (this.azureState.budgets ??= []);
      if (sub2 === 'list') return { stdout: JSON.stringify(budgets, null, 2), stderr: '', exitCode: 0 };
      if (sub2 === 'create') {
        const name = this.getCliFlag(args, ['-n', '--name', '--budget-name']) ?? 'budget-1';
        const rg = this.getCliFlag(args, ['-g', '--resource-group']) ?? 'subscription';
        const amount = Number(this.getCliFlag(args, ['--amount']) ?? '100');
        const b = { name, rg, amount };
        budgets.push(b);
        return { stdout: JSON.stringify(b, null, 2), stderr: '', exitCode: 0 };
      }
    }

    if (svc === 'vm') {
      if (sub === 'list') {
        return { stdout: JSON.stringify(this.azureState.vms, null, 2), stderr: '', exitCode: 0 };
      }
      if (sub === 'create') {
        const name = this.getCliFlag(args, ['-n', '--name']);
        const rg = this.getCliFlag(args, ['-g', '--resource-group']) ?? '';
        const size = this.getCliFlag(args, ['--size']) ?? 'Standard_B2s';
        if (!name || !rg) return { stdout: '', stderr: 'az vm create: falta -n o -g', exitCode: 1 };
        const vm = { name, rg, size, state: 'running' as const };
        this.azureState.vms.push(vm);
        return { stdout: JSON.stringify(vm, null, 2), stderr: '', exitCode: 0 };
      }
      if (sub === 'deallocate') {
        const name = this.getCliFlag(args, ['-n', '--name']);
        const vm = this.azureState.vms.find((v) => v.name === name);
        if (!vm) return { stdout: '', stderr: `VM '${name ?? ''}' no encontrada`, exitCode: 1 };
        vm.state = 'deallocated';
        return { stdout: '', stderr: '', exitCode: 0 };
      }
    }

    if (svc === 'network') {
      if (sub === 'vnet' && sub2 === 'peering') {
        const action = args[3];
        const peerings = (this.azureState.peerings ??= []);
        if (action === 'list') return { stdout: JSON.stringify(peerings, null, 2), stderr: '', exitCode: 0 };
        if (action === 'create') {
          const name = this.getCliFlag(args, ['-n', '--name']) ?? 'peering-1';
          const rg = this.getCliFlag(args, ['-g', '--resource-group']) ?? '';
          const vnet = this.getCliFlag(args, ['--vnet-name']) ?? '';
          const remoteVnet = this.getCliFlag(args, ['--remote-vnet']) ?? '';
          const allowForwarded = args.includes('--allow-forwarded-traffic');
          if (!vnet || !remoteVnet) return { stdout: '', stderr: 'az network vnet peering create: falta --vnet-name o --remote-vnet', exitCode: 1 };
          const p = { name, rg, vnet, remoteVnet, allowForwarded };
          peerings.push(p);
          return { stdout: JSON.stringify(p, null, 2), stderr: '', exitCode: 0 };
        }
      }
      if (sub === 'vnet') {
        if (sub2 === 'list') return { stdout: JSON.stringify(this.azureState.vnets, null, 2), stderr: '', exitCode: 0 };
        if (sub2 === 'create') {
          const name = this.getCliFlag(args, ['-n', '--name']);
          const rg = this.getCliFlag(args, ['-g', '--resource-group']) ?? '';
          const prefix = this.getCliFlag(args, ['--address-prefix', '--address-prefixes']) ?? '10.0.0.0/16';
          const subnet = this.getCliFlag(args, ['--subnet-name']);
          if (!name || !rg) return { stdout: '', stderr: 'az network vnet create: falta -n o -g', exitCode: 1 };
          const vnet = { name, rg, prefix, subnet };
          this.azureState.vnets.push(vnet);
          return { stdout: JSON.stringify(vnet, null, 2), stderr: '', exitCode: 0 };
        }
      }
      if (sub === 'private-dns') {
        const zones = (this.azureState.privateDnsZones ??= []);
        if (sub2 === 'zone' && args[3] === 'create') {
          const name = this.getCliFlag(args, ['-n', '--name']) ?? '';
          const rg = this.getCliFlag(args, ['-g', '--resource-group']) ?? '';
          if (!name) return { stdout: '', stderr: 'az network private-dns zone create: falta -n', exitCode: 1 };
          const z = { name, rg, links: [] };
          zones.push(z);
          return { stdout: JSON.stringify(z, null, 2), stderr: '', exitCode: 0 };
        }
        if (sub2 === 'link' && args[3] === 'vnet' && args[4] === 'create') {
          const zoneName = this.getCliFlag(args, ['--zone-name', '-z']) ?? '';
          const vnet = this.getCliFlag(args, ['--virtual-network', '-v']) ?? '';
          const zone = zones.find((z) => z.name === zoneName);
          if (!zone || !vnet) return { stdout: '', stderr: 'az network private-dns link vnet create: zona o vnet inválida', exitCode: 1 };
          if (!zone.links.includes(vnet)) zone.links.push(vnet);
          return { stdout: JSON.stringify(zone, null, 2), stderr: '', exitCode: 0 };
        }
      }
      if (sub === 'nsg' && sub2 === 'rule') {
        const action = args[3];
        if (action === 'list') return { stdout: JSON.stringify(this.azureState.nsgRules, null, 2), stderr: '', exitCode: 0 };
        if (action === 'create') {
          const name = this.getCliFlag(args, ['-n', '--name']) ?? 'Rule1';
          const port = this.getCliFlag(args, ['--port', '--destination-port-ranges']) ?? '443';
          const access = this.getCliFlag(args, ['--access']) ?? 'Allow';
          const rule = { name, port, access };
          this.azureState.nsgRules.push(rule);
          return { stdout: JSON.stringify(rule, null, 2), stderr: '', exitCode: 0 };
        }
      }
    }

    if (svc === 'backup') {
      const vaults = (this.azureState.backupVaults ??= []);
      if (sub === 'vault' && sub2 === 'create') {
        const name = this.getCliFlag(args, ['-n', '--name']) ?? '';
        const rg = this.getCliFlag(args, ['-g', '--resource-group']) ?? '';
        if (!name || !rg) return { stdout: '', stderr: 'az backup vault create: falta -n o -g', exitCode: 1 };
        const v = { name, rg, protectedVms: [] };
        vaults.push(v);
        return { stdout: JSON.stringify(v, null, 2), stderr: '', exitCode: 0 };
      }
      if (sub === 'protection' && sub2 === 'enable-for-vm') {
        const vaultName = this.getCliFlag(args, ['-n', '--vault-name', '--name']) ?? '';
        const vm = this.getCliFlag(args, ['--vm']) ?? '';
        const policy = this.getCliFlag(args, ['--policy-name', '--policy']) ?? 'DefaultPolicy';
        const vault = vaults.find((v) => v.name === vaultName);
        if (!vault || !vm) return { stdout: '', stderr: 'az backup protection enable-for-vm: vault o --vm no encontrado', exitCode: 1 };
        vault.protectedVms.push({ vm, policy });
        return { stdout: JSON.stringify(vault, null, 2), stderr: '', exitCode: 0 };
      }
    }

    if (svc === 'keyvault') {
      const kvs = (this.azureState.keyVaults ??= []);
      if (sub === 'create') {
        const name = this.getCliFlag(args, ['-n', '--name']) ?? '';
        const rg = this.getCliFlag(args, ['-g', '--resource-group']) ?? '';
        if (!name || !rg) return { stdout: '', stderr: 'az keyvault create: falta -n o -g', exitCode: 1 };
        const kv = { name, rg, secrets: {} };
        kvs.push(kv);
        return { stdout: JSON.stringify(kv, null, 2), stderr: '', exitCode: 0 };
      }
      if (sub === 'secret' && sub2 === 'set') {
        const vaultName = this.getCliFlag(args, ['--vault-name']) ?? '';
        const name = this.getCliFlag(args, ['-n', '--name']) ?? '';
        const value = this.getCliFlag(args, ['--value']) ?? '';
        const kv = kvs.find((k) => k.name === vaultName);
        if (!kv || !name) return { stdout: '', stderr: 'az keyvault secret set: vault o --name inválido', exitCode: 1 };
        kv.secrets[name] = value;
        return { stdout: JSON.stringify({ vault: vaultName, name, stored: true }, null, 2), stderr: '', exitCode: 0 };
      }
    }

    if (svc === 'lock') {
      if (sub === 'list') return { stdout: JSON.stringify(this.azureState.locks, null, 2), stderr: '', exitCode: 0 };
      if (sub === 'create') {
        const name = this.getCliFlag(args, ['--name', '-n']) ?? 'Lock1';
        const rg = this.getCliFlag(args, ['-g', '--resource-group']) ?? 'subscription';
        const lockType = this.getCliFlag(args, ['--lock-type', '-t']) ?? 'CanNotDelete';
        const lock = { name, rg, lockType };
        this.azureState.locks.push(lock);
        return { stdout: JSON.stringify(lock, null, 2), stderr: '', exitCode: 0 };
      }
    }

    if (svc === 'role' && sub === 'assignment') {
      if (sub2 === 'list') return { stdout: JSON.stringify(this.azureState.roleAssignments, null, 2), stderr: '', exitCode: 0 };
      if (sub2 === 'create') {
        const assignee = this.getCliFlag(args, ['--assignee']) ?? '';
        const role = this.getCliFlag(args, ['--role']) ?? 'Reader';
        const scope = this.getCliFlag(args, ['--scope']) ?? '/';
        if (!assignee) return { stdout: '', stderr: 'az role assignment create: falta --assignee', exitCode: 1 };
        const ra = { assignee, role, scope };
        this.azureState.roleAssignments.push(ra);
        return { stdout: JSON.stringify(ra, null, 2), stderr: '', exitCode: 0 };
      }
    }

    return { stdout: '', stderr: `az: subcomando no reconocido '${args.join(' ')}'`, exitCode: 1 };
  }

  private runAws(args: string[]): LinuxExecResult {
    if (args.length === 0) {
      return { stdout: 'AWS CLI (Web Sim): aws <sts|s3|ec2|iam> ...', stderr: '', exitCode: 0 };
    }
    const [svc, sub] = args;

    if (svc === 'sts' && sub === 'get-caller-identity') {
      return {
        stdout: JSON.stringify(
          { UserId: 'AIDASYSADMINWEB01', Account: '123456789012', Arn: 'arn:aws:iam::123456789012:user/admin' },
          null,
          2
        ),
        stderr: '',
        exitCode: 0,
      };
    }

    if (svc === 's3') {
      if (sub === 'mb' && args[2]) {
        const bucket = args[2].replace(/^s3:\/\//, '').split('/')[0];
        if (!this.awsState.buckets[bucket]) this.awsState.buckets[bucket] = [];
        return { stdout: `make_bucket: ${bucket}`, stderr: '', exitCode: 0 };
      }
      if (sub === 'ls') {
        if (!args[2]) {
          return { stdout: Object.keys(this.awsState.buckets).map((b) => `s3://${b}`).join('\n'), stderr: '', exitCode: 0 };
        }
        const bucket = args[2].replace(/^s3:\/\//, '').split('/')[0];
        return { stdout: (this.awsState.buckets[bucket] ?? []).join('\n'), stderr: '', exitCode: 0 };
      }
      if (sub === 'cp' && args[2] && args[3]) {
        const src = args[2];
        const dst = args[3];
        if (dst.startsWith('s3://')) {
          const clean = dst.slice(5);
          const slash = clean.indexOf('/');
          const bucket = slash >= 0 ? clean.slice(0, slash) : clean;
          const key = (slash >= 0 && clean.slice(slash + 1)) || src.split('/').pop() || 'object';
          if (this.readFile(src) === undefined) return { stdout: '', stderr: `fatal error: ${src} does not exist`, exitCode: 1 };
          if (!this.awsState.buckets[bucket]) this.awsState.buckets[bucket] = [];
          if (!this.awsState.buckets[bucket].includes(key)) this.awsState.buckets[bucket].push(key);
          return { stdout: `upload: ${src} to s3://${bucket}/${key}`, stderr: '', exitCode: 0 };
        }
      }
    }

    if (svc === 'iam') {
      if (sub === 'list-roles') {
        return { stdout: JSON.stringify(this.awsState.iamRoles, null, 2), stderr: '', exitCode: 0 };
      }
      if (sub === 'create-role') {
        const name = this.getCliFlag(args, ['--role-name']);
        if (!name) return { stdout: '', stderr: 'aws iam create-role: falta --role-name', exitCode: 1 };
        const role = { name, policies: [] };
        this.awsState.iamRoles.push(role);
        return { stdout: JSON.stringify({ Role: { RoleName: name } }, null, 2), stderr: '', exitCode: 0 };
      }
      if (sub === 'attach-role-policy') {
        const name = this.getCliFlag(args, ['--role-name']);
        const policy = this.getCliFlag(args, ['--policy-name', '--policy-arn']);
        const role = this.awsState.iamRoles.find((r) => r.name === name);
        if (!role || !policy) return { stdout: '', stderr: 'aws iam attach-role-policy: rol o política inválida', exitCode: 1 };
        const shortPolicy = policy.split('/').pop() || policy;
        if (!role.policies.includes(shortPolicy)) role.policies.push(shortPolicy);
        return { stdout: '', stderr: '', exitCode: 0 };
      }
    }

    if (svc === 's3api') {
      const settings = (this.awsState.bucketSettings ??= {});
      const bucket = this.getCliFlag(args, ['--bucket']) ?? '';
      if (!bucket) return { stdout: '', stderr: 'aws s3api: falta --bucket', exitCode: 1 };
      if (!settings[bucket]) settings[bucket] = {};
      if (sub === 'put-bucket-versioning') {
        const status = this.getCliFlag(args, ['--status']) ?? (args.some((a) => /Enabled/i.test(a)) ? 'Enabled' : 'Enabled');
        settings[bucket].versioning = status.toLowerCase() === 'enabled';
        return { stdout: JSON.stringify({ Bucket: bucket, Versioning: settings[bucket].versioning }), stderr: '', exitCode: 0 };
      }
      if (sub === 'put-public-access-block') {
        settings[bucket].blockPublicAccess = true;
        return { stdout: JSON.stringify({ Bucket: bucket, BlockPublicAccess: true }), stderr: '', exitCode: 0 };
      }
      if (sub === 'put-bucket-encryption') {
        const alg = this.getCliFlag(args, ['--sse-algorithm']) ?? 'AES256';
        settings[bucket].encryption = alg;
        return { stdout: JSON.stringify({ Bucket: bucket, SSEAlgorithm: alg }), stderr: '', exitCode: 0 };
      }
    }

    if (svc === 'sns') {
      const topics = (this.awsState.snsTopics ??= []);
      if (sub === 'list-topics') return { stdout: JSON.stringify(topics, null, 2), stderr: '', exitCode: 0 };
      if (sub === 'create-topic') {
        const name = this.getCliFlag(args, ['--name']);
        if (!name) return { stdout: '', stderr: 'aws sns create-topic: falta --name', exitCode: 1 };
        const topic = { name, subscriptions: [] };
        topics.push(topic);
        return { stdout: JSON.stringify({ TopicArn: `arn:aws:sns:eu-west-1:123456789012:${name}` }, null, 2), stderr: '', exitCode: 0 };
      }
      if (sub === 'subscribe') {
        const topicRaw = this.getCliFlag(args, ['--topic', '--topic-arn']) ?? '';
        const topicName = topicRaw.split(':').pop() || topicRaw;
        const protocol = this.getCliFlag(args, ['--protocol']) ?? 'sqs';
        const endpoint = this.getCliFlag(args, ['--endpoint', '--notification-endpoint']) ?? '';
        const topic = topics.find((t) => t.name === topicName);
        if (!topic || !endpoint) return { stdout: '', stderr: 'aws sns subscribe: topic o endpoint inválido', exitCode: 1 };
        topic.subscriptions.push({ protocol, endpoint });
        return { stdout: JSON.stringify({ SubscriptionArn: `arn:aws:sns:eu-west-1:123456789012:${topicName}:sub01` }, null, 2), stderr: '', exitCode: 0 };
      }
    }

    if (svc === 'sqs') {
      const queues = (this.awsState.sqsQueues ??= []);
      if (sub === 'list-queues') return { stdout: JSON.stringify(queues, null, 2), stderr: '', exitCode: 0 };
      if (sub === 'create-queue') {
        const name = this.getCliFlag(args, ['--queue-name']);
        if (!name) return { stdout: '', stderr: 'aws sqs create-queue: falta --queue-name', exitCode: 1 };
        const dlq = this.getCliFlag(args, ['--dlq']);
        const maxReceive = this.getCliFlag(args, ['--max-receive-count']);
        const q = { name, dlq, maxReceiveCount: maxReceive ? Number(maxReceive) : undefined };
        queues.push(q);
        return { stdout: JSON.stringify({ QueueUrl: `https://sqs.eu-west-1.amazonaws.com/123456789012/${name}` }, null, 2), stderr: '', exitCode: 0 };
      }
    }

    if (svc === 'rds') {
      const dbs = (this.awsState.rdsInstances ??= []);
      if (sub === 'describe-db-instances') return { stdout: JSON.stringify(dbs, null, 2), stderr: '', exitCode: 0 };
      if (sub === 'create-db-instance') {
        const id = this.getCliFlag(args, ['--db-instance-identifier']);
        const engine = this.getCliFlag(args, ['--engine']) ?? 'postgres';
        const multiAz = args.includes('--multi-az');
        if (!id) return { stdout: '', stderr: 'aws rds create-db-instance: falta --db-instance-identifier', exitCode: 1 };
        const db = { id, engine, multiAz, status: 'available' };
        dbs.push(db);
        return { stdout: JSON.stringify(db, null, 2), stderr: '', exitCode: 0 };
      }
    }

    if (svc === 'secretsmanager') {
      const secrets = (this.awsState.secrets ??= []);
      if (sub === 'list-secrets') return { stdout: JSON.stringify(secrets.map((s) => s.name), null, 2), stderr: '', exitCode: 0 };
      if (sub === 'create-secret') {
        const name = this.getCliFlag(args, ['--name']);
        const secretString = this.getCliFlag(args, ['--secret-string']) ?? '{}';
        if (!name) return { stdout: '', stderr: 'aws secretsmanager create-secret: falta --name', exitCode: 1 };
        secrets.push({ name, secretString });
        return { stdout: JSON.stringify({ Name: name, ARN: `arn:aws:secretsmanager:eu-west-1:123456789012:secret:${name}` }, null, 2), stderr: '', exitCode: 0 };
      }
    }

    if (svc === 'ec2') {
      if (sub === 'create-vpc-endpoint') {
        const endpoints = (this.awsState.vpcEndpoints ??= []);
        const vpcId = this.getCliFlag(args, ['--vpc-id']) ?? 'vpc-01';
        const serviceName = this.getCliFlag(args, ['--service-name']) ?? '';
        const type = this.getCliFlag(args, ['--vpc-endpoint-type', '--endpoint-type']) ?? 'Gateway';
        if (!serviceName) return { stdout: '', stderr: 'aws ec2 create-vpc-endpoint: falta --service-name', exitCode: 1 };
        const ep = { vpcId, serviceName, type };
        endpoints.push(ep);
        return { stdout: JSON.stringify(ep, null, 2), stderr: '', exitCode: 0 };
      }
      if (sub === 'describe-vpc-endpoints') {
        return { stdout: JSON.stringify(this.awsState.vpcEndpoints ?? [], null, 2), stderr: '', exitCode: 0 };
      }
      if (sub === 'describe-instances') {
        return { stdout: JSON.stringify(this.awsState.instances, null, 2), stderr: '', exitCode: 0 };
      }
      if (sub === 'run-instances') {
        const name = this.getCliFlag(args, ['--name']) ?? `ec2-${this.awsState.instances.length + 1}`;
        const type = this.getCliFlag(args, ['--instance-type']) ?? 't3.micro';
        const inst = { id: `i-0${(this.awsState.instances.length + 101).toString(16)}`, name, type, state: 'running' as const };
        this.awsState.instances.push(inst);
        return { stdout: JSON.stringify(inst, null, 2), stderr: '', exitCode: 0 };
      }
      if (sub === 'stop-instances') {
        const name = this.getCliFlag(args, ['--name', '--instance-ids']);
        const inst = this.awsState.instances.find((i) => i.name === name || i.id === name);
        if (inst) inst.state = 'stopped';
        return { stdout: '', stderr: '', exitCode: 0 };
      }
    }

    return { stdout: '', stderr: `aws: subcomando no soportado '${args.join(' ')}'`, exitCode: 1 };
  }

  private runIpcalc(args: string[]): LinuxExecResult {
    const cidrArg = args[0];
    if (!cidrArg) {
      return { stdout: 'Usage: ipcalc <IPv4/prefix> (ej. ipcalc 192.168.10.75/27)', stderr: '', exitCode: 0 };
    }
    const match = cidrArg.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);
    if (!match) {
      return { stdout: '', stderr: `ipcalc: formato inválido '${cidrArg}'`, exitCode: 1 };
    }
    const octs = [Number(match[1]), Number(match[2]), Number(match[3]), Number(match[4])];
    const prefix = Number(match[5]);
    if (octs.some((o) => o > 255) || prefix < 0 || prefix > 32) {
      return { stdout: '', stderr: `ipcalc: IP o prefijo fuera de rango '${cidrArg}'`, exitCode: 1 };
    }
    const toInt = (o: number[]) => (((o[0] << 24) | (o[1] << 16) | (o[2] << 8) | o[3]) >>> 0);
    const toIp = (n: number) => `${(n >>> 24) & 255}.${(n >>> 16) & 255}.${(n >>> 8) & 255}.${n & 255}`;

    const ipInt = toInt(octs);
    const maskInt = prefix === 0 ? 0 : ((0xffffffff << (32 - prefix)) >>> 0);
    const wildInt = (~maskInt) >>> 0;
    const netInt = (ipInt & maskInt) >>> 0;
    const bcastInt = (netInt | wildInt) >>> 0;
    const totalAddrs = Math.pow(2, 32 - prefix);
    const usableHosts = prefix >= 31 ? 0 : Math.max(0, totalAddrs - 2);
    const hostMin = prefix >= 31 ? netInt : ((netInt + 1) >>> 0);
    const hostMax = prefix >= 31 ? bcastInt : ((bcastInt - 1) >>> 0);

    return {
      stdout: [
        `Address:   ${toIp(ipInt)}`,
        `Netmask:   ${toIp(maskInt)} = ${prefix}`,
        `Wildcard:  ${toIp(wildInt)}`,
        `Network:   ${toIp(netInt)}/${prefix}`,
        `HostMin:   ${toIp(hostMin)}`,
        `HostMax:   ${toIp(hostMax)}`,
        `Broadcast: ${toIp(bcastInt)}`,
        `Hosts/Net: ${usableHosts}`,
      ].join('\n'),
      stderr: '',
      exitCode: 0,
    };
  }

  private runIosctl(args: string[]): LinuxExecResult {
    const cmdLine = args.join(' ').trim();
    if (!cmdLine) {
      return { stdout: 'Cisco IOS Sim: iosctl "<show vlan brief | show ip route | vlan ID name N | ip route ... | access-list ... | port-security ... | enable-ssh>"', stderr: '', exitCode: 0 };
    }
    const lower = cmdLine.toLowerCase();

    if (lower === 'show vlan brief') {
      const rows = this.ciscoState.vlans.map((v) => `${String(v.id).padEnd(5)} ${v.name.padEnd(20)} active    ${v.ports}`);
      return { stdout: ['VLAN  Name                 Status    Ports', '----  -------------------- --------- ----------', ...rows].join('\n'), stderr: '', exitCode: 0 };
    }
    if (lower === 'show ip route') {
      const rows = this.ciscoState.routes.map((r) => `${r.code.padEnd(3)} ${r.network.padEnd(24)} [${r.ad}/0] via ${r.nextHop}`);
      return { stdout: ['Codes: C - connected, S - static, O - OSPF', ...rows].join('\n'), stderr: '', exitCode: 0 };
    }
    if (lower === 'show access-lists') {
      return { stdout: this.ciscoState.acls.join('\n') || 'No ACLs configured', stderr: '', exitCode: 0 };
    }
    if (lower === 'show port-security') {
      const rows = this.ciscoState.portSecurityPorts.map((p) => `${p.iface}  Mode=${p.mode}  Sticky=${p.sticky}`);
      return { stdout: rows.join('\n') || 'No ports configured', stderr: '', exitCode: 0 };
    }
    if (lower === 'show interfaces trunk') {
      const trunks = this.ciscoState.trunks ?? [];
      return {
        stdout: trunks.length ? trunks.map((t) => `${t.iface}  on  802.1q  trunking  vlans=${t.allowedVlans}`).join('\n') : 'No trunk interfaces configured',
        stderr: '',
        exitCode: 0,
      };
    }
    if (lower === 'show etherchannel summary') {
      const chs = this.ciscoState.etherChannels ?? [];
      return {
        stdout: chs.length ? chs.map((c) => `${c.group}(SU)  LACP(${c.mode})  ${c.ports}(P)`).join('\n') : 'No EtherChannel groups',
        stderr: '',
        exitCode: 0,
      };
    }
    if (lower === 'show ip ospf' || lower === 'show ip ospf neighbor') {
      const o = this.ciscoState.ospf;
      return { stdout: o ? `OSPF process ${o.processId} area ${o.area} networks=${o.networks.join(', ')}` : 'OSPF not configured', stderr: '', exitCode: 0 };
    }
    if (lower === 'show standby brief') {
      const h = this.ciscoState.hsrp ?? [];
      return { stdout: h.map((g) => `Grp=${g.group} Prio=${g.priority} Active local VirtualIP=${g.vip}`).join('\n') || 'No HSRP groups', stderr: '', exitCode: 0 };
    }
    if (lower === 'show ip dhcp snooping') {
      return {
        stdout: `Switch DHCP snooping VLANs: ${(this.ciscoState.dhcpSnoopingVlans ?? []).join(', ') || 'none'}\nTrusted ports: ${(this.ciscoState.dhcpTrustPorts ?? []).join(', ') || 'none'}`,
        stderr: '',
        exitCode: 0,
      };
    }
    if (lower === 'show ip bgp summary') {
      const b = this.ciscoState.bgp;
      return {
        stdout: b
          ? `BGP AS ${b.asn}\nNeighbors: ${b.neighbors.map((n) => `${n.ip} (AS ${n.remoteAs}) Established`).join(', ') || 'none'}\nNetworks: ${b.networks.join(', ') || 'none'}`
          : 'BGP not configured',
        stderr: '',
        exitCode: 0,
      };
    }
    if (lower === 'show ipv6 route') {
      const r6 = this.ciscoState.ipv6Routes ?? [];
      return {
        stdout: r6.length ? r6.map((r) => `S   ${r.dest} via ${r.nextHop}`).join('\n') : 'No IPv6 routes configured',
        stderr: '',
        exitCode: 0,
      };
    }
    if (lower === 'show running-config') {
      return {
        stdout: [
          `hostname ${this.ciscoState.hostname}`,
          ...this.ciscoState.vlans.map((v) => `vlan ${v.id}\n name ${v.name}`),
          ...this.ciscoState.routes.filter((r) => r.code === 'S').map((r) => `ip route ${r.network} ${r.nextHop} ${r.ad}`),
          ...this.ciscoState.acls,
          ...this.ciscoState.portSecurityPorts.map((p) => `interface ${p.iface}\n switchport port-security${p.sticky ? '\n switchport port-security mac-address sticky' : ''}`),
          ...(this.ciscoState.sshEnabled ? ['line vty 0 4\n login local\n transport input ssh'] : []),
        ].join('\n'),
        stderr: '',
        exitCode: 0,
      };
    }

    const vlanMatch = cmdLine.match(/^vlan\s+(\d+)\s+name\s+([^\s]+)$/i);
    if (vlanMatch) {
      const id = Number(vlanMatch[1]);
      const name = vlanMatch[2];
      this.ciscoState.vlans = this.ciscoState.vlans.filter((v) => v.id !== id);
      this.ciscoState.vlans.push({ id, name, ports: 'Gi0/3' });
      return { stdout: `VLAN ${id} (${name}) configurada.`, stderr: '', exitCode: 0 };
    }

    const routeMatch = cmdLine.match(/^ip\s+route\s+([^\s]+)\s+([^\s]+)\s+([^\s]+)(?:\s+(\d+))?$/i);
    if (routeMatch) {
      const [, net, mask, nextHop, adRaw] = routeMatch;
      const ad = adRaw ? Number(adRaw) : 1;
      this.ciscoState.routes.push({ code: 'S', network: `${net} (${mask})`, nextHop, ad });
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    if (lower.startsWith('access-list ')) {
      this.ciscoState.acls.push(cmdLine);
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    const psecMatch = cmdLine.match(/^port-security\s+([^\s]+)\s+(sticky|shutdown|restrict)$/i);
    if (psecMatch) {
      const [, iface, modeArg] = psecMatch;
      this.ciscoState.portSecurityPorts = this.ciscoState.portSecurityPorts.filter((p) => p.iface !== iface);
      this.ciscoState.portSecurityPorts.push({
        iface,
        mode: modeArg.toLowerCase() === 'restrict' ? 'Restrict' : 'Shutdown',
        sticky: modeArg.toLowerCase() === 'sticky',
      });
      return { stdout: '', stderr: '', exitCode: 0 };
    }

    if (lower === 'enable-ssh') {
      this.ciscoState.sshEnabled = true;
      return { stdout: 'SSHv2 habilitado en line vty 0 4 (transport input ssh).', stderr: '', exitCode: 0 };
    }

    const trunkMatch = cmdLine.match(/^switchport\s+trunk\s+([^\s]+)\s+allowed\s+([^\s]+)$/i);
    if (trunkMatch) {
      const [, iface, allowedVlans] = trunkMatch;
      const trunks = (this.ciscoState.trunks ??= []);
      this.ciscoState.trunks = trunks.filter((t) => t.iface !== iface);
      this.ciscoState.trunks.push({ iface, allowedVlans });
      return { stdout: `Trunk ${iface} allowed VLANs=${allowedVlans}`, stderr: '', exitCode: 0 };
    }

    const ecMatch = cmdLine.match(/^channel-group\s+([^\s]+)\s+([^\s]+)\s+mode\s+([^\s]+)$/i);
    if (ecMatch) {
      const [, group, ports, mode] = ecMatch;
      const chs = (this.ciscoState.etherChannels ??= []);
      this.ciscoState.etherChannels = chs.filter((c) => c.group !== group);
      this.ciscoState.etherChannels.push({ group, ports, mode: mode.toLowerCase() });
      return { stdout: `Port-channel ${group} (${ports}) mode ${mode} activo.`, stderr: '', exitCode: 0 };
    }

    const pfMatch = cmdLine.match(/^spanning-tree\s+portfast\s+([^\s]+)$/i);
    if (pfMatch) {
      const list = (this.ciscoState.portfastPorts ??= []);
      if (!list.includes(pfMatch[1])) list.push(pfMatch[1]);
      return { stdout: `PortFast habilitado en ${pfMatch[1]}.`, stderr: '', exitCode: 0 };
    }

    const ospfMatch = cmdLine.match(/^router\s+ospf\s+(\d+)\s+network\s+([^\s]+)\s+([^\s]+)\s+area\s+(\d+)$/i);
    if (ospfMatch) {
      const [, pid, net, wild, area] = ospfMatch;
      if (!this.ciscoState.ospf) this.ciscoState.ospf = { processId: Number(pid), networks: [], area: Number(area) };
      this.ciscoState.ospf.processId = Number(pid);
      this.ciscoState.ospf.area = Number(area);
      this.ciscoState.ospf.networks.push(`${net} ${wild}`);
      return { stdout: `OSPF ${pid} network ${net} ${wild} area ${area} configurado.`, stderr: '', exitCode: 0 };
    }

    const ridMatch = cmdLine.match(/^router-id\s+([^\s]+)$/i);
    if (ridMatch) {
      if (!this.ciscoState.ospf) this.ciscoState.ospf = { processId: 1, networks: [], area: 0 };
      this.ciscoState.ospf.routerId = ridMatch[1];
      return { stdout: `OSPF router-id ${ridMatch[1]} configurado.`, stderr: '', exitCode: 0 };
    }

    const hsrpIpMatch = cmdLine.match(/^standby\s+(\d+)\s+ip\s+([^\s]+)$/i);
    if (hsrpIpMatch) {
      const grp = Number(hsrpIpMatch[1]);
      const vip = hsrpIpMatch[2];
      const list = (this.ciscoState.hsrp ??= []);
      const existing = list.find((h) => h.group === grp);
      if (existing) existing.vip = vip;
      else list.push({ group: grp, vip, priority: 100 });
      return { stdout: `HSRP grupo ${grp} VIP=${vip} configurado.`, stderr: '', exitCode: 0 };
    }

    const hsrpPrioMatch = cmdLine.match(/^standby\s+(\d+)\s+priority\s+(\d+)$/i);
    if (hsrpPrioMatch) {
      const grp = Number(hsrpPrioMatch[1]);
      const prio = Number(hsrpPrioMatch[2]);
      const list = (this.ciscoState.hsrp ??= []);
      const existing = list.find((h) => h.group === grp);
      if (existing) existing.priority = prio;
      else list.push({ group: grp, vip: '0.0.0.0', priority: prio });
      return { stdout: `HSRP grupo ${grp} priority=${prio}.`, stderr: '', exitCode: 0 };
    }

    const helperMatch = cmdLine.match(/^ip\s+helper-address\s+([^\s]+)$/i);
    if (helperMatch) {
      const list = (this.ciscoState.helperAddresses ??= []);
      if (!list.includes(helperMatch[1])) list.push(helperMatch[1]);
      return { stdout: `DHCP Relay helper-address ${helperMatch[1]} añadido.`, stderr: '', exitCode: 0 };
    }

    const natMatch = cmdLine.match(/^ip\s+nat\s+inside\s+source\s+list\s+([^\s]+).*overload$/i);
    if (natMatch) {
      this.ciscoState.natOverload = { acl: natMatch[1], enabled: true };
      return { stdout: `NAT Overload (PAT) activo para ACL ${natMatch[1]}.`, stderr: '', exitCode: 0 };
    }

    const snoopVlanMatch = cmdLine.match(/^ip\s+dhcp\s+snooping\s+vlan\s+([^\s]+)$/i);
    if (snoopVlanMatch) {
      this.ciscoState.dhcpSnoopingVlans = snoopVlanMatch[1].split(',').map((s) => s.trim());
      return { stdout: `DHCP Snooping habilitado en VLANs ${snoopVlanMatch[1]}.`, stderr: '', exitCode: 0 };
    }

    const snoopTrustMatch = cmdLine.match(/^ip\s+dhcp\s+snooping\s+trust\s+([^\s]+)$/i);
    if (snoopTrustMatch) {
      const list = (this.ciscoState.dhcpTrustPorts ??= []);
      if (!list.includes(snoopTrustMatch[1])) list.push(snoopTrustMatch[1]);
      return { stdout: `Puerto ${snoopTrustMatch[1]} marcado como DHCP Snooping trust.`, stderr: '', exitCode: 0 };
    }

    const daiMatch = cmdLine.match(/^ip\s+arp\s+inspection\s+vlan\s+([^\s]+)$/i);
    if (daiMatch) {
      this.ciscoState.arpInspectionVlans = daiMatch[1].split(',').map((s) => s.trim());
      return { stdout: `Dynamic ARP Inspection (DAI) activo en VLANs ${daiMatch[1]}.`, stderr: '', exitCode: 0 };
    }

    if (lower === 'ipv6 unicast-routing') {
      this.ciscoState.ipv6UnicastRouting = true;
      return { stdout: 'IPv6 unicast routing habilitado.', stderr: '', exitCode: 0 };
    }

    const r6Match = cmdLine.match(/^ipv6\s+route\s+([^\s]+)\s+([^\s]+)$/i);
    if (r6Match) {
      const list = (this.ciscoState.ipv6Routes ??= []);
      list.push({ dest: r6Match[1], nextHop: r6Match[2] });
      return { stdout: `Ruta IPv6 ${r6Match[1]} via ${r6Match[2]} añadida.`, stderr: '', exitCode: 0 };
    }

    const bgpNbMatch = cmdLine.match(/^router\s+bgp\s+(\d+)\s+neighbor\s+([^\s]+)\s+remote-as\s+(\d+)$/i);
    if (bgpNbMatch) {
      const asn = Number(bgpNbMatch[1]);
      if (!this.ciscoState.bgp) this.ciscoState.bgp = { asn, neighbors: [], networks: [] };
      this.ciscoState.bgp.asn = asn;
      this.ciscoState.bgp.neighbors.push({ ip: bgpNbMatch[2], remoteAs: Number(bgpNbMatch[3]) });
      return { stdout: `BGP AS ${asn}: vecino ${bgpNbMatch[2]} (AS ${bgpNbMatch[3]}) configurado.`, stderr: '', exitCode: 0 };
    }

    const bgpNetMatch = cmdLine.match(/^router\s+bgp\s+(\d+)\s+network\s+([^\s]+)$/i);
    if (bgpNetMatch) {
      const asn = Number(bgpNetMatch[1]);
      if (!this.ciscoState.bgp) this.ciscoState.bgp = { asn, neighbors: [], networks: [] };
      this.ciscoState.bgp.asn = asn;
      if (!this.ciscoState.bgp.networks.includes(bgpNetMatch[2])) {
        this.ciscoState.bgp.networks.push(bgpNetMatch[2]);
      }
      return { stdout: `BGP AS ${asn}: prefijo ${bgpNetMatch[2]} anunciado.`, stderr: '', exitCode: 0 };
    }

    return { stdout: '', stderr: `% Invalid IOS command: ${cmdLine}`, exitCode: 1 };
  }

  private runAide(args: string[]): LinuxExecResult {
    const computeSnapshot = (): Record<string, string> => {
      const snap: Record<string, string> = {};
      for (const [p, node] of this.nodes.entries()) {
        if (node.type === 'file' && (p.startsWith('/etc/') || p.startsWith('/lab/fim/'))) {
          snap[p] = makeUuid(node.content);
        }
      }
      return snap;
    };

    if (args.includes('--init')) {
      this.aideDb = computeSnapshot();
      return {
        stdout: `AIDE initialized database with ${Object.keys(this.aideDb).length} monitored entries.`,
        stderr: '',
        exitCode: 0,
      };
    }

    if (args.includes('--check')) {
      const current = computeSnapshot();
      const changed: string[] = [];
      for (const [p, oldHash] of Object.entries(this.aideDb)) {
        if (current[p] === undefined) changed.push(`removed: ${p}`);
        else if (current[p] !== oldHash) changed.push(`changed: ${p}`);
      }
      for (const p of Object.keys(current)) {
        if (!this.aideDb[p]) changed.push(`added: ${p}`);
      }
      if (changed.length === 0) {
        return { stdout: 'AIDE found NO differences between database and filesystem. Looks okay!!', stderr: '', exitCode: 0 };
      }
      return {
        stdout: ['AIDE found differences between database and filesystem!!', 'Summary:', ...changed].join('\n'),
        stderr: '',
        exitCode: 0,
      };
    }

    return { stdout: 'Usage: aide <--init | --check>', stderr: '', exitCode: 0 };
  }

  private runIpa(args: string[]): LinuxExecResult {
    const sub = args[0] ?? '';
    if (!sub) {
      return { stdout: `FreeIPA (${this.freeIpaState.realm}): ipa <user-add|group-add|group-add-member|user-find>`, stderr: '', exitCode: 0 };
    }
    if (sub === 'user-add' && args[1]) {
      const uname = args[1];
      if (!this.freeIpaState.users.includes(uname)) this.freeIpaState.users.push(uname);
      return { stdout: `-------------------\nAdded user "${uname}"\n-------------------\n  User login: ${uname}\n  Realm: ${this.freeIpaState.realm}`, stderr: '', exitCode: 0 };
    }
    if (sub === 'group-add' && args[1]) {
      const gname = args[1];
      if (!this.freeIpaState.groups[gname]) this.freeIpaState.groups[gname] = [];
      return { stdout: `--------------------\nAdded group "${gname}"\n--------------------\n  Group name: ${gname}`, stderr: '', exitCode: 0 };
    }
    if (sub === 'group-add-member' && args[1]) {
      const gname = args[1];
      if (!this.freeIpaState.groups[gname]) return { stdout: '', stderr: `ipa: ERROR: ${gname}: group not found`, exitCode: 1 };
      const usersEq = args.find((a) => a.startsWith('--users='));
      const usersFlag = usersEq ? usersEq.slice('--users='.length) : (this.getCliFlag(args, ['--users']) ?? '');
      const members = usersFlag.split(',').map((u) => u.trim()).filter(Boolean);
      for (const m of members) {
        if (!this.freeIpaState.users.includes(m)) return { stdout: '', stderr: `ipa: ERROR: ${m}: user not found`, exitCode: 1 };
        if (!this.freeIpaState.groups[gname].includes(m)) this.freeIpaState.groups[gname].push(m);
      }
      return { stdout: `  Group name: ${gname}\n  Member users: ${this.freeIpaState.groups[gname].join(', ')}\nNumber of members added ${members.length}`, stderr: '', exitCode: 0 };
    }
    if (sub === 'user-find') {
      return { stdout: `Users (${this.freeIpaState.users.length}): ${this.freeIpaState.users.join(', ')}`, stderr: '', exitCode: 0 };
    }
    return { stdout: '', stderr: `ipa: ERROR: unknown command '${sub}'`, exitCode: 1 };
  }

  private runExportfs(args: string[]): LinuxExecResult {
    const raw = this.readFile('/etc/exports') ?? '';
    const entries = raw
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('#'));
    if (args.includes('-r') || args.includes('-ra') || args.includes('-a')) {
      this.freeIpaState.exportsActive = entries;
    }
    const list = this.freeIpaState.exportsActive.length > 0 ? this.freeIpaState.exportsActive : entries;
    return { stdout: list.length ? list.join('\n') : '(no active NFS exports)', stderr: '', exitCode: 0 };
  }

  private runNft(args: string[]): LinuxExecResult {
    if (args.length === 0) {
      return { stdout: 'Usage: nft <list ruleset | add table ... | add chain ... | add rule ...>', stderr: '', exitCode: 0 };
    }
    const joined = args.join(' ');
    if (args[0] === 'list' && args[1] === 'ruleset') {
      return { stdout: this.nftRuleset.map((r) => `${r.family} ${r.table}${r.chain ? ` ${r.chain}` : ''}${r.rule ? ` -> ${r.rule}` : ''}`).join('\n') || '# empty ruleset', stderr: '', exitCode: 0 };
    }
    if (args[0] === 'add' && args[1] === 'table' && args[2] && args[3]) {
      this.nftRuleset.push({ family: args[2], table: args[3] });
      return { stdout: '', stderr: '', exitCode: 0 };
    }
    if (args[0] === 'add' && args[1] === 'chain' && args[2] && args[3] && args[4]) {
      this.nftRuleset.push({ family: args[2], table: args[3], chain: args[4] });
      return { stdout: '', stderr: '', exitCode: 0 };
    }
    if (args[0] === 'add' && args[1] === 'rule' && args[2] && args[3] && args[4]) {
      this.nftRuleset.push({ family: args[2], table: args[3], chain: args[4], rule: args.slice(5).join(' ') });
      return { stdout: '', stderr: '', exitCode: 0 };
    }
    return { stdout: '', stderr: `nft: syntax error in '${joined}'`, exitCode: 1 };
  }

  private runOscap(args: string[]): LinuxExecResult {
    if (args.length === 0) {
      return { stdout: 'OpenSCAP 1.3 (Web Sim): oscap xccdf eval --profile <profile> [--report <file>] <datastream.xml>', stderr: '', exitCode: 0 };
    }
    if (args[0] === 'xccdf' && args[1] === 'eval') {
      const profile = this.getCliFlag(args, ['--profile']) ?? 'default';
      const reportPath = this.getCliFlag(args, ['--report']);
      const report = [
        `Title   Ensure Security Compliance`,
        `Profile ${profile}`,
        `Rule    xccdf_org.ssgproject.content_rule_sshd_disable_root_login`,
        `Result  pass`,
        `Rule    xccdf_org.ssgproject.content_rule_firewall_nftables_active`,
        `Result  pass`,
        `Score   96.4%`,
      ].join('\n');
      if (reportPath) {
        this.writeFile(this.normPath(reportPath), `<html><body><pre>${report}</pre></body></html>\n`);
      }
      return { stdout: report, stderr: '', exitCode: 0 };
    }
    return { stdout: '', stderr: `oscap: unknown subcommand '${args.join(' ')}'`, exitCode: 1 };
  }

  private runCeph(args: string[]): LinuxExecResult {
    if (args.length === 0 || args[0] === '-s' || args[0] === 'status') {
      return {
        stdout: [
          '  cluster:',
          '    health: HEALTH_OK',
          '  services:',
          '    mon: 3 daemons, quorum node1,node2,node3',
          '    osd: 3 osds: 3 up, 3 in',
          `  pools:   ${this.cephState.pools.length} pools (${this.cephState.pools.map((p) => p.name).join(', ')})`,
        ].join('\n'),
        stderr: '',
        exitCode: 0,
      };
    }
    if (args[0] === 'osd' && args[1] === 'pool' && args[2] === 'create' && args[3]) {
      const name = args[3];
      const pgNum = Number(args[4] ?? '32');
      if (!this.cephState.pools.some((p) => p.name === name)) {
        this.cephState.pools.push({ name, pgNum });
      }
      return { stdout: `pool '${name}' created`, stderr: '', exitCode: 0 };
    }
    if (args[0] === 'osd' && args[1] === 'pool' && args[2] === 'ls') {
      return { stdout: this.cephState.pools.map((p) => p.name).join('\n'), stderr: '', exitCode: 0 };
    }
    return { stdout: '', stderr: `ceph: unrecognized command '${args.join(' ')}'`, exitCode: 1 };
  }

  private runRbd(args: string[]): LinuxExecResult {
    const sub = args[0] ?? '';
    if (!sub) return { stdout: 'Usage: rbd <create|ls|info> <pool/image> [--size <MB>]', stderr: '', exitCode: 0 };
    if (sub === 'create' && args[1]) {
      const [pool, image] = args[1].includes('/') ? args[1].split('/') : ['rbd', args[1]];
      if (!this.cephState.pools.some((p) => p.name === pool)) {
        return { stdout: '', stderr: `rbd: pool '${pool}' does not exist`, exitCode: 1 };
      }
      const sizeStr = this.getCliFlag(args, ['--size', '-s']) ?? '10240';
      const sizeMB = Number(sizeStr.replace(/M$/i, '')) || 10240;
      this.cephState.rbds = this.cephState.rbds.filter((r) => !(r.pool === pool && r.image === image));
      this.cephState.rbds.push({ pool, image, sizeMB });
      return { stdout: `Created RBD image ${pool}/${image} (${sizeMB} MB)`, stderr: '', exitCode: 0 };
    }
    if (sub === 'ls') {
      const pool = args[1] ?? 'rbd';
      return { stdout: this.cephState.rbds.filter((r) => r.pool === pool).map((r) => r.image).join('\n'), stderr: '', exitCode: 0 };
    }
    if (sub === 'info' && args[1]) {
      const [pool, image] = args[1].includes('/') ? args[1].split('/') : ['rbd', args[1]];
      const img = this.cephState.rbds.find((r) => r.pool === pool && r.image === image);
      if (!img) return { stdout: '', stderr: `rbd: error opening image ${image}: No such file or directory`, exitCode: 1 };
      return { stdout: `rbd image '${img.image}':\n\tsize ${img.sizeMB} MiB in ${Math.ceil(img.sizeMB / 4)} objects\n\torder 22 (4 MiB objects)`, stderr: '', exitCode: 0 };
    }
    return { stdout: '', stderr: `rbd: unknown command '${sub}'`, exitCode: 1 };
  }

  private execRemoteCommand(
    remote: { hostname: string; ip: string; files: Record<string, string>; services: Record<string, boolean> },
    cmd: string,
    args: string[],
    stdin: string
  ): LinuxExecResult {
    switch (cmd) {
      case 'exit':
      case 'logout':
        this.activeRemoteHost = null;
        return { stdout: `Connection to ${remote.hostname} closed.`, stderr: '', exitCode: 0 };
      case 'hostname':
        return { stdout: remote.hostname, stderr: '', exitCode: 0 };
      case 'whoami':
        return { stdout: this.currentUser, stderr: '', exitCode: 0 };
      case 'pwd':
        return { stdout: '/root', stderr: '', exitCode: 0 };
      case 'true':
        return { stdout: '', stderr: '', exitCode: 0 };
      case 'false':
        return { stdout: '', stderr: '', exitCode: 1 };
      case 'echo':
        return { stdout: args.join(' '), stderr: '', exitCode: 0 };
      case 'uptime':
        return { stdout: ` 13:45:00 up 14 days,  load average: 0.12, 0.08, 0.05 (${remote.hostname})`, stderr: '', exitCode: 0 };
      case 'ip':
        return { stdout: `2: eth0: <UP> inet ${remote.ip}/24 scope global eth0`, stderr: '', exitCode: 0 };
      case 'cat': {
        if (args.length === 0) return { stdout: stdin, stderr: '', exitCode: 0 };
        const parts: string[] = [];
        for (const a of args) {
          const p = this.normPath(a);
          if (remote.files[p] === undefined) return { stdout: '', stderr: `cat: ${a}: No such file or directory`, exitCode: 1 };
          parts.push(remote.files[p].replace(/\n$/, ''));
        }
        return { stdout: parts.join('\n'), stderr: '', exitCode: 0 };
      }
      case 'ls': {
        const target = this.normPath(args.find((a) => !a.startsWith('-')) ?? '/');
        const prefix = target === '/' ? '/' : `${target}/`;
        const names = new Set<string>();
        for (const p of Object.keys(remote.files)) {
          if (p === target) names.add(p.split('/').pop() || p);
          else if (p.startsWith(prefix)) {
            names.add(p.slice(prefix.length).split('/')[0]);
          }
        }
        return { stdout: Array.from(names).sort().join('\n'), stderr: '', exitCode: 0 };
      }
      case 'rm': {
        for (const a of args.filter((x) => !x.startsWith('-'))) {
          delete remote.files[this.normPath(a)];
        }
        return { stdout: '', stderr: '', exitCode: 0 };
      }
      case 'grep': {
        const pat = args.filter((a) => !a.startsWith('-'))[0] ?? '';
        const file = args.filter((a) => !a.startsWith('-'))[1];
        const src = file ? (remote.files[this.normPath(file)] ?? '') : stdin;
        return { stdout: src.split(/\r?\n/).filter((l) => l.includes(pat)).join('\n'), stderr: '', exitCode: 0 };
      }
      case 'systemctl': {
        const sub = args[0] ?? 'status';
        const unit = (args[1] ?? '').replace(/\.service$/, '');
        if (sub === 'start' || sub === 'restart' || sub === 'reload') {
          if (unit) remote.services[unit] = true;
          return { stdout: `[${remote.hostname}] ${unit || 'unit'} ${sub}ed`, stderr: '', exitCode: 0 };
        }
        if (sub === 'stop') {
          if (unit) remote.services[unit] = false;
          return { stdout: `[${remote.hostname}] ${unit || 'unit'} stopped`, stderr: '', exitCode: 0 };
        }
        if (sub === 'is-active' || sub === 'status') {
          if (unit) {
            const on = Boolean(remote.services[unit]);
            return { stdout: on ? 'active' : 'inactive', stderr: '', exitCode: on ? 0 : 3 };
          }
          return {
            stdout: Object.entries(remote.services).map(([k, v]) => `${k}: ${v ? 'active' : 'inactive'}`).join('\n'),
            stderr: '',
            exitCode: 0,
          };
        }
        return { stdout: '', stderr: `systemctl (${remote.hostname}): unknown '${sub}'`, exitCode: 1 };
      }
      default:
        return { stdout: `[${remote.hostname}] executed: ${cmd} ${args.join(' ')}`, stderr: '', exitCode: 0 };
    }
  }

  private runKubectl(args: string[]): LinuxExecResult {
    if (args.length === 0) {
      return { stdout: 'kubectl <get|describe|logs|create|apply|scale|set|expose|delete> ...', stderr: '', exitCode: 0 };
    }
    const sub = args[0];
    const nsFlag = this.getCliFlag(args, ['-n', '--namespace']);
    const ns = nsFlag ?? 'default';
    const allNs = args.includes('-A') || args.includes('--all-namespaces');

    if (sub === 'get') {
      const kind = (args[1] ?? 'pods').toLowerCase();
      if (kind === 'nodes' || kind === 'node' || kind === 'no') {
        return {
          stdout: 'NAME           STATUS   ROLES           AGE   VERSION\ncontrol-plane  Ready    control-plane   14d   v1.30.1\nworker-01      Ready    <none>          14d   v1.30.1',
          stderr: '',
          exitCode: 0,
        };
      }
      if (kind === 'ns' || kind === 'namespaces' || kind === 'namespace') {
        return { stdout: ['NAME          STATUS   AGE', ...this.k8sState.namespaces.map((n) => `${n.padEnd(13)} Active   14d`)].join('\n'), stderr: '', exitCode: 0 };
      }
      if (kind.startsWith('pod') || kind === 'po') {
        const rows = this.k8sState.pods
          .filter((p) => allNs || p.namespace === ns)
          .map((p) => `${(allNs ? `${p.namespace}  ` : '')}${p.name.padEnd(28)} ${p.status === 'Running' ? '1/1' : '0/1'}   ${p.status.padEnd(16)} ${p.image}`);
        return { stdout: ['NAME                         READY STATUS           IMAGE', ...rows].join('\n'), stderr: '', exitCode: 0 };
      }
      if (kind.startsWith('deploy')) {
        const rows = this.k8sState.deployments
          .filter((d) => allNs || d.namespace === ns)
          .map((d) => `${d.name.padEnd(24)} ${d.ready}/${d.replicas}     ${d.image}`);
        return { stdout: ['NAME                     READY   IMAGE', ...rows].join('\n'), stderr: '', exitCode: 0 };
      }
      if (kind.startsWith('svc') || kind.startsWith('service')) {
        const rows = this.k8sState.services
          .filter((s) => allNs || s.namespace === ns)
          .map((s) => `${s.name.padEnd(22)} ${s.type.padEnd(12)} ${s.port}:${s.targetPort}/TCP`);
        return { stdout: ['NAME                   TYPE         PORT(S)', ...rows].join('\n'), stderr: '', exitCode: 0 };
      }
      if (kind.startsWith('ing')) {
        return { stdout: this.k8sState.ingresses.map((i) => `${i.name}  ${i.host} -> ${i.service}`).join('\n') || 'No resources found', stderr: '', exitCode: 0 };
      }
      if (kind.startsWith('netpol') || kind.startsWith('networkpolic')) {
        return { stdout: this.k8sState.networkPolicies.map((np) => `${np.namespace}/${np.name} (${np.policyTypes.join(',')})`).join('\n') || 'No resources found', stderr: '', exitCode: 0 };
      }
      if (kind.startsWith('rolebinding')) {
        return { stdout: this.k8sState.roleBindings.map((rb) => `${rb.namespace}/${rb.name} -> ${rb.role} (${rb.subject})`).join('\n') || 'No resources found', stderr: '', exitCode: 0 };
      }
      if (kind.startsWith('cm') || kind.startsWith('configmap')) {
        return { stdout: Object.keys(this.k8sState.configMaps).join('\n') || 'No resources found', stderr: '', exitCode: 0 };
      }
      if (kind.startsWith('secret')) {
        return { stdout: Object.keys(this.k8sState.secrets).join('\n') || 'No resources found', stderr: '', exitCode: 0 };
      }
      return { stdout: '', stderr: `error: the server doesn't have a resource type "${kind}"`, exitCode: 1 };
    }

    if (sub === 'logs' && args[1]) {
      const pod = this.k8sState.pods.find((p) => p.name === args[1] && (!nsFlag || p.namespace === ns));
      if (!pod) return { stdout: '', stderr: `Error from server (NotFound): pods "${args[1]}" not found`, exitCode: 1 };
      return { stdout: pod.logs, stderr: '', exitCode: 0 };
    }

    if (sub === 'describe' && args[1] === 'pod' && args[2]) {
      const pod = this.k8sState.pods.find((p) => p.name === args[2]);
      if (!pod) return { stdout: '', stderr: `Error from server (NotFound): pods "${args[2]}" not found`, exitCode: 1 };
      return {
        stdout: `Name: ${pod.name}\nNamespace: ${pod.namespace}\nImage: ${pod.image}\nStatus: ${pod.status}\nLast Log: ${pod.logs}`,
        stderr: '',
        exitCode: 0,
      };
    }

    if (sub === 'create') {
      const what = (args[1] ?? '').toLowerCase();
      const name = args[2] ?? '';
      if ((what === 'namespace' || what === 'ns') && name) {
        if (!this.k8sState.namespaces.includes(name)) this.k8sState.namespaces.push(name);
        return { stdout: `namespace/${name} created`, stderr: '', exitCode: 0 };
      }
      if ((what === 'configmap' || what === 'cm') && name) {
        const kv: Record<string, string> = {};
        for (const a of args) {
          if (a.startsWith('--from-literal=')) {
            const pair = a.slice('--from-literal='.length);
            const eq = pair.indexOf('=');
            if (eq > 0) kv[pair.slice(0, eq)] = pair.slice(eq + 1);
          }
        }
        this.k8sState.configMaps[name] = kv;
        return { stdout: `configmap/${name} created`, stderr: '', exitCode: 0 };
      }
      if (what === 'secret') {
        const sName = args[3] ?? args[2] ?? 'secret';
        const keys: string[] = [];
        for (const a of args) {
          if (a.startsWith('--from-literal=')) {
            keys.push(a.slice('--from-literal='.length).split('=')[0]);
          }
        }
        this.k8sState.secrets[sName] = keys;
        return { stdout: `secret/${sName} created`, stderr: '', exitCode: 0 };
      }
      if ((what === 'deployment' || what === 'deploy') && name) {
        const imgArg = args.find((a) => a.startsWith('--image='));
        const image = imgArg ? imgArg.slice('--image='.length) : (this.getCliFlag(args, ['--image']) ?? 'nginx:latest');
        this.k8sState.deployments = this.k8sState.deployments.filter((d) => !(d.name === name && d.namespace === ns));
        this.k8sState.deployments.push({ name, namespace: ns, image, replicas: 1, ready: 1 });
        this.k8sState.pods.push({ name: `${name}-pod-0`, namespace: ns, image, status: 'Running', logs: 'Started OK', deployment: name });
        return { stdout: `deployment.apps/${name} created`, stderr: '', exitCode: 0 };
      }
    }

    if (sub === 'scale') {
      const target = args.find((a) => a.includes('deployment/') || a.includes('deploy/')) ?? args[2] ?? '';
      const depName = target.includes('/') ? target.split('/')[1] : target;
      const repEq = args.find((a) => a.startsWith('--replicas='));
      const repVal = repEq ? Number(repEq.slice('--replicas='.length)) : Number(this.getCliFlag(args, ['--replicas']) ?? '1');
      const dep = this.k8sState.deployments.find((d) => d.name === depName && (!nsFlag || d.namespace === ns));
      if (!dep) return { stdout: '', stderr: `Error from server (NotFound): deployments.apps "${depName}" not found`, exitCode: 1 };
      dep.replicas = repVal;
      dep.ready = repVal;
      this.k8sState.pods = this.k8sState.pods.filter((p) => p.deployment !== dep.name);
      for (let i = 0; i < repVal; i++) {
        this.k8sState.pods.push({ name: `${dep.name}-pod-${i}`, namespace: dep.namespace, image: dep.image, status: 'Running', logs: 'Listening cleanly', deployment: dep.name });
      }
      return { stdout: `deployment.apps/${dep.name} scaled`, stderr: '', exitCode: 0 };
    }

    if (sub === 'set' && args[1] === 'image') {
      const target = args[2] ?? '';
      const depName = target.includes('/') ? target.split('/')[1] : target;
      const imgAssign = args.find((a) => a.includes('=') && !a.startsWith('-')) ?? '';
      const newImage = imgAssign.split('=')[1] ?? imgAssign;
      const dep = this.k8sState.deployments.find((d) => d.name === depName && (!nsFlag || d.namespace === ns));
      if (!dep || !newImage) return { stdout: '', stderr: `error: unable to update image for "${target}"`, exitCode: 1 };
      dep.image = newImage;
      dep.ready = dep.replicas;
      for (const p of this.k8sState.pods) {
        if (p.deployment === dep.name && p.namespace === dep.namespace) {
          p.image = newImage;
          p.status = 'Running';
          p.logs = `Started container with image ${newImage}`;
        }
      }
      return { stdout: `deployment.apps/${dep.name} image updated`, stderr: '', exitCode: 0 };
    }

    if (sub === 'expose' && args[2]) {
      const depName = args[2];
      const port = Number(this.getCliFlag(args, ['--port']) ?? args.find((a) => a.startsWith('--port='))?.split('=')[1] ?? '80');
      const tp = Number(this.getCliFlag(args, ['--target-port']) ?? args.find((a) => a.startsWith('--target-port='))?.split('=')[1] ?? String(port));
      this.k8sState.services = this.k8sState.services.filter((s) => !(s.name === depName && s.namespace === ns));
      this.k8sState.services.push({ name: depName, namespace: ns, type: 'ClusterIP', port, targetPort: tp, selector: depName });
      return { stdout: `service/${depName} exposed`, stderr: '', exitCode: 0 };
    }

    if (sub === 'delete' && args[1] === 'pod' && args[2]) {
      this.k8sState.pods = this.k8sState.pods.filter((p) => p.name !== args[2]);
      return { stdout: `pod "${args[2]}" deleted`, stderr: '', exitCode: 0 };
    }

    if (sub === 'apply') {
      const filePath = this.getCliFlag(args, ['-f']);
      if (!filePath) return { stdout: '', stderr: 'kubectl apply: falta -f <archivo.yaml>', exitCode: 1 };
      const rawYaml = this.readFile(filePath);
      if (rawYaml === undefined) return { stdout: '', stderr: `error: the path "${filePath}" does not exist`, exitCode: 1 };
      const docs = rawYaml.split(/\r?\n---\r?\n/);
      const applied: string[] = [];
      for (const doc of docs) {
        const kind = doc.match(/^\s*kind:\s*([^\s#]+)/m)?.[1];
        const name = doc.match(/^\s*name:\s*([^\s#]+)/m)?.[1];
        const docNs = doc.match(/^\s*namespace:\s*([^\s#]+)/m)?.[1] ?? ns;
        if (!kind || !name) continue;
        if (!this.k8sState.namespaces.includes(docNs)) this.k8sState.namespaces.push(docNs);
        if (kind === 'Namespace') {
          if (!this.k8sState.namespaces.includes(name)) this.k8sState.namespaces.push(name);
          applied.push(`namespace/${name} configured`);
        } else if (kind === 'Deployment') {
          const image = doc.match(/image:\s*([^\s#]+)/)?.[1] ?? 'nginx:latest';
          const replicas = Number(doc.match(/replicas:\s*(\d+)/)?.[1] ?? '1');
          this.k8sState.deployments = this.k8sState.deployments.filter((d) => !(d.name === name && d.namespace === docNs));
          this.k8sState.deployments.push({ name, namespace: docNs, image, replicas, ready: replicas });
          this.k8sState.pods = this.k8sState.pods.filter((p) => !(p.deployment === name && p.namespace === docNs));
          for (let i = 0; i < replicas; i++) {
            this.k8sState.pods.push({ name: `${name}-pod-${i}`, namespace: docNs, image, status: 'Running', logs: 'Ready', deployment: name });
          }
          applied.push(`deployment.apps/${name} configured`);
        } else if (kind === 'Service') {
          const port = Number(doc.match(/^\s*-?\s*port:\s*(\d+)/m)?.[1] ?? '80');
          const targetPort = Number(doc.match(/targetPort:\s*(\d+)/)?.[1] ?? String(port));
          this.k8sState.services = this.k8sState.services.filter((s) => !(s.name === name && s.namespace === docNs));
          this.k8sState.services.push({ name, namespace: docNs, type: 'ClusterIP', port, targetPort });
          applied.push(`service/${name} configured`);
        } else if (kind === 'Ingress') {
          const host = doc.match(/host:\s*([^\s#]+)/)?.[1] ?? 'app.local';
          const svc = doc.match(/service:\s*[\s\S]*?name:\s*([^\s#]+)/)?.[1] ?? doc.match(/serviceName:\s*([^\s#]+)/)?.[1] ?? 'web';
          this.k8sState.ingresses = this.k8sState.ingresses.filter((i) => !(i.name === name && i.namespace === docNs));
          this.k8sState.ingresses.push({ name, namespace: docNs, host, service: svc });
          applied.push(`ingress.networking.k8s.io/${name} configured`);
        } else if (kind === 'NetworkPolicy') {
          const policyTypes: string[] = [];
          if (/Ingress/i.test(doc)) policyTypes.push('Ingress');
          if (/Egress/i.test(doc)) policyTypes.push('Egress');
          this.k8sState.networkPolicies = this.k8sState.networkPolicies.filter((np) => !(np.name === name && np.namespace === docNs));
          this.k8sState.networkPolicies.push({ name, namespace: docNs, policyTypes: policyTypes.length ? policyTypes : ['Ingress'] });
          applied.push(`networkpolicy.networking.k8s.io/${name} configured`);
        } else if (kind === 'RoleBinding') {
          const role = doc.match(/roleRef:[\s\S]*?name:\s*([^\s#]+)/)?.[1] ?? 'view';
          const subject = doc.match(/subjects:[\s\S]*?name:\s*([^\s#]+)/)?.[1] ?? 'dev-user';
          this.k8sState.roleBindings = this.k8sState.roleBindings.filter((rb) => !(rb.name === name && rb.namespace === docNs));
          this.k8sState.roleBindings.push({ name, namespace: docNs, role, subject });
          applied.push(`rolebinding.rbac.authorization.k8s.io/${name} configured`);
        }
      }
      return applied.length
        ? { stdout: applied.join('\n'), stderr: '', exitCode: 0 }
        : { stdout: '', stderr: `error: no valid Kubernetes manifests found in ${filePath}`, exitCode: 1 };
    }

    return { stdout: '', stderr: `kubectl: subcomando no reconocido '${args.join(' ')}'`, exitCode: 1 };
  }

  private runHelm(args: string[]): LinuxExecResult {
    const sub = args[0] ?? '';
    if (!sub) return { stdout: 'helm <repo add | install | upgrade | list | uninstall>', stderr: '', exitCode: 0 };
    const ns = this.getCliFlag(args, ['-n', '--namespace']) ?? 'default';

    if (sub === 'repo' && args[1] === 'add' && args[2]) {
      const repo = args[2];
      if (!this.k8sState.helmRepos.includes(repo)) this.k8sState.helmRepos.push(repo);
      return { stdout: `"${repo}" has been added to your repositories`, stderr: '', exitCode: 0 };
    }
    if ((sub === 'install' || sub === 'upgrade') && args[1] && args[2]) {
      const name = args[1];
      const chart = args[2];
      if (!this.k8sState.namespaces.includes(ns)) this.k8sState.namespaces.push(ns);
      const existing = this.k8sState.helmReleases.find((r) => r.name === name && r.namespace === ns);
      const rev = existing ? existing.revision + 1 : 1;
      this.k8sState.helmReleases = this.k8sState.helmReleases.filter((r) => !(r.name === name && r.namespace === ns));
      this.k8sState.helmReleases.push({ name, chart, namespace: ns, revision: rev, status: 'deployed' });
      return { stdout: `NAME: ${name}\nNAMESPACE: ${ns}\nSTATUS: deployed\nREVISION: ${rev}`, stderr: '', exitCode: 0 };
    }
    if (sub === 'list' || sub === 'ls') {
      const rows = this.k8sState.helmReleases.map((r) => `${r.name.padEnd(16)} ${r.namespace.padEnd(12)} ${String(r.revision).padEnd(9)} ${r.status.padEnd(10)} ${r.chart}`);
      return { stdout: ['NAME             NAMESPACE    REVISION  STATUS     CHART', ...rows].join('\n'), stderr: '', exitCode: 0 };
    }
    if (sub === 'uninstall' && args[1]) {
      this.k8sState.helmReleases = this.k8sState.helmReleases.filter((r) => r.name !== args[1]);
      return { stdout: `release "${args[1]}" uninstalled`, stderr: '', exitCode: 0 };
    }
    return { stdout: '', stderr: `helm: unknown command '${sub}'`, exitCode: 1 };
  }

  private runEtcdctl(args: string[]): LinuxExecResult {
    if (args.length === 0) return { stdout: 'etcdctl <snapshot save <file> | snapshot status <file> | endpoint health>', stderr: '', exitCode: 0 };
    if (args[0] === 'snapshot' && args[1] === 'save' && args[2]) {
      const path = this.normPath(args[2]);
      this.writeFile(path, `ETCD_SNAPSHOT_V3\nREVISION=4821\nHASH=${makeUuid(path)}\n`);
      if (!this.k8sState.etcdSnapshots.includes(path)) this.k8sState.etcdSnapshots.push(path);
      return { stdout: `Snapshot saved at ${path}`, stderr: '', exitCode: 0 };
    }
    if (args[0] === 'snapshot' && args[1] === 'status' && args[2]) {
      const path = this.normPath(args[2]);
      if (this.readFile(path) === undefined) return { stdout: '', stderr: `Error: snapshot file not found: ${path}`, exitCode: 1 };
      return { stdout: `+----------+----------+------------+------------+\n|   HASH   | REVISION | TOTAL KEYS | TOTAL SIZE |\n+----------+----------+------------+------------+\n| 4f8a21c9 |     4821 |       1420 |     4.2 MB |\n+----------+----------+------------+------------+`, stderr: '', exitCode: 0 };
    }
    if (args[0] === 'endpoint' && args[1] === 'health') {
      return { stdout: 'https://127.0.0.1:2379 is healthy: successfully committed proposal: took = 2.4ms', stderr: '', exitCode: 0 };
    }
    return { stdout: '', stderr: `etcdctl: unknown command '${args.join(' ')}'`, exitCode: 1 };
  }

  private parseTerraformHcl(): Array<{ type: string; name: string; attrs: Record<string, string> }> {
    const out: Array<{ type: string; name: string; attrs: Record<string, string> }> = [];
    for (const [p, node] of this.nodes.entries()) {
      if (node.type === 'file' && p.endsWith('.tf') && (p.startsWith(this.cwd === '/' ? '/' : `${this.cwd}/`) || p.startsWith('/lab/terraform/'))) {
        const regex = /resource\s+"([^"]+)"\s+"([^"]+)"\s*\{([\s\S]*?)\}/g;
        let m: RegExpExecArray | null;
        while ((m = regex.exec(node.content)) !== null) {
          const attrs: Record<string, string> = {};
          const attrMatches = m[3].matchAll(/(\w+)\s*=\s*"([^"]*)"/g);
          for (const am of attrMatches) attrs[am[1]] = am[2];
          out.push({ type: m[1], name: m[2], attrs });
        }
      }
    }
    return out;
  }

  private runTerraform(args: string[]): LinuxExecResult {
    const sub = args[0] ?? '';
    if (!sub) return { stdout: 'Terraform v1.9 (Web Sim): terraform <init|validate|plan|apply|state list|destroy>', stderr: '', exitCode: 0 };
    if (sub === 'init') {
      this.tfState.initialized = true;
      return { stdout: 'Initializing provider plugins...\nTerraform has been successfully initialized!', stderr: '', exitCode: 0 };
    }
    const parsed = this.parseTerraformHcl();
    if (sub === 'validate') {
      return parsed.length > 0
        ? { stdout: 'Success! The configuration is valid.', stderr: '', exitCode: 0 }
        : { stdout: '', stderr: 'Error: No .tf resource blocks found.', exitCode: 1 };
    }
    if (sub === 'plan') {
      if (!this.tfState.initialized) return { stdout: '', stderr: 'Error: Initialization required. Run "terraform init".', exitCode: 1 };
      const lines = parsed.map((r) => `  + ${r.type}.${r.name} will be created`);
      return { stdout: [...lines, `\nPlan: ${parsed.length} to add, 0 to change, 0 to destroy.`].join('\n'), stderr: '', exitCode: 0 };
    }
    if (sub === 'apply') {
      if (!this.tfState.initialized) return { stdout: '', stderr: 'Error: Initialization required. Run "terraform init".', exitCode: 1 };
      this.tfState.resources = parsed;
      return {
        stdout: [...parsed.map((r) => `${r.type}.${r.name}: Creation complete`), `\nApply complete! Resources: ${parsed.length} added, 0 changed, 0 destroyed.`].join('\n'),
        stderr: '',
        exitCode: 0,
      };
    }
    if (sub === 'state' && args[1] === 'list') {
      return { stdout: this.tfState.resources.map((r) => `${r.type}.${r.name}`).join('\n'), stderr: '', exitCode: 0 };
    }
    if (sub === 'destroy') {
      const count = this.tfState.resources.length;
      this.tfState.resources = [];
      return { stdout: `Destroy complete! Resources: ${count} destroyed.`, stderr: '', exitCode: 0 };
    }
    return { stdout: '', stderr: `terraform: unknown subcommand '${sub}'`, exitCode: 1 };
  }

  private resolveAnsibleHosts(invPath: string | undefined, group: string): string[] {
    if (invPath) {
      const txt = this.readFile(invPath) ?? '';
      if (!this.ansibleState.inventories.includes(this.normPath(invPath))) {
        this.ansibleState.inventories.push(this.normPath(invPath));
      }
      const lines = txt.split(/\r?\n/);
      let inGroup = group === 'all';
      const hosts: string[] = [];
      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line || line.startsWith('#')) continue;
        const sec = line.match(/^\[([^\]]+)\]$/);
        if (sec) {
          inGroup = group === 'all' || sec[1] === group;
          continue;
        }
        if (inGroup) hosts.push(line.split(/\s+/)[0]);
      }
      if (hosts.length > 0) return hosts;
    }
    return Object.keys(this.remoteNodes);
  }

  private runAnsible(args: string[]): LinuxExecResult {
    if (args.length === 0) return { stdout: 'Usage: ansible <host-pattern> -i <inventory> -m <module>', stderr: '', exitCode: 0 };
    const group = args.find((a) => !a.startsWith('-') && args[args.indexOf(a) - 1] !== '-i' && args[args.indexOf(a) - 1] !== '-m') ?? 'all';
    const inv = this.getCliFlag(args, ['-i']);
    const mod = this.getCliFlag(args, ['-m']) ?? 'ping';
    const hosts = this.resolveAnsibleHosts(inv, group);
    if (hosts.length === 0) return { stdout: '', stderr: `[WARNING]: provided hosts list is empty for '${group}'`, exitCode: 4 };
    const out = hosts.map((h) => `${h} | SUCCESS => {\n    "${mod}": "pong"\n}`);
    return { stdout: out.join('\n'), stderr: '', exitCode: 0 };
  }

  private runAnsiblePlaybook(args: string[]): LinuxExecResult {
    if (args.length === 0) return { stdout: 'Usage: ansible-playbook [-i <inventory>] <playbook.yml>', stderr: '', exitCode: 0 };
    const inv = this.getCliFlag(args, ['-i']);
    const pbPath = args.filter((a) => !a.startsWith('-') && args[args.indexOf(a) - 1] !== '-i')[0];
    if (!pbPath) return { stdout: '', stderr: 'ansible-playbook: missing playbook path', exitCode: 1 };
    const yml = this.readFile(pbPath);
    if (yml === undefined) return { stdout: '', stderr: `ERROR! the playbook: ${pbPath} could not be found`, exitCode: 1 };
    const targetGroup = yml.match(/hosts:\s*([^\s#]+)/)?.[1] ?? 'all';
    const hosts = this.resolveAnsibleHosts(inv, targetGroup);
    const taskNames = Array.from(yml.matchAll(/name:\s*(.+)/g)).map((m) => m[1].trim());
    const svcMatches = Array.from(yml.matchAll(/(?:service|systemd):\s*[\s\S]*?name:\s*([^\s#]+)/g)).map((m) => m[1]);
    if (svcMatches.length === 0 && /nginx/i.test(yml)) svcMatches.push('nginx');
    for (const h of hosts) {
      const node = this.remoteNodes[h];
      if (node) {
        for (const s of svcMatches) node.services[s] = true;
      }
    }
    this.ansibleState.playsRun.push({ playbook: this.normPath(pbPath), hosts, tasks: taskNames });
    const recap = hosts.map((h) => `${h.padEnd(20)} : ok=${Math.max(1, taskNames.length)} changed=1 unreachable=0 failed=0`);
    return { stdout: [`PLAY [${targetGroup}]`, `TASKS: ${taskNames.join(', ') || 'apply configuration'}`, '', 'PLAY RECAP', ...recap].join('\n'), stderr: '', exitCode: 0 };
  }

  private runPodman(args: string[]): LinuxExecResult {
    const sub = args[0] ?? '';
    if (!sub) return { stdout: 'podman <run | ps | stop | rm | generate systemd --name ...>', stderr: '', exitCode: 0 };
    if (sub === 'run') {
      const name = this.getCliFlag(args, ['--name']) ?? `c-${this.rhcsaState.podmanContainers.length + 1}`;
      const port = this.getCliFlag(args, ['-p', '--publish']);
      const image = args.filter((a) => !a.startsWith('-') && args[args.indexOf(a) - 1] !== '--name' && args[args.indexOf(a) - 1] !== '-p').slice(1).pop() ?? 'ubi9';
      this.rhcsaState.podmanContainers = this.rhcsaState.podmanContainers.filter((c) => c.name !== name);
      this.rhcsaState.podmanContainers.push({ name, image, port, status: 'running' });
      return { stdout: `podman-${makeUuid(name)}`, stderr: '', exitCode: 0 };
    }
    if (sub === 'ps') {
      const showAll = args.includes('-a');
      const rows = this.rhcsaState.podmanContainers
        .filter((c) => showAll || c.status === 'running')
        .map((c) => `${c.name.padEnd(18)} ${c.image.padEnd(18)} ${c.status.padEnd(10)} ${c.port ?? ''}`);
      return { stdout: ['NAMES              IMAGE              STATUS     PORTS', ...rows].join('\n'), stderr: '', exitCode: 0 };
    }
    if (sub === 'stop' && args[1]) {
      const c = this.rhcsaState.podmanContainers.find((x) => x.name === args[1]);
      if (c) c.status = 'exited';
      return { stdout: args[1], stderr: '', exitCode: 0 };
    }
    if (sub === 'rm' && args[1]) {
      this.rhcsaState.podmanContainers = this.rhcsaState.podmanContainers.filter((x) => x.name !== args[1]);
      return { stdout: args[1], stderr: '', exitCode: 0 };
    }
    if (sub === 'generate' && args[1] === 'systemd') {
      const name = this.getCliFlag(args, ['--name']) ?? args.find((a) => a.startsWith('--name='))?.split('=')[1] ?? 'container';
      return {
        stdout: `[Unit]\nDescription=Podman container-${name}.service\n\n[Service]\nRestart=on-failure\nExecStart=/usr/bin/podman start ${name}\nExecStop=/usr/bin/podman stop -t 10 ${name}\n\n[Install]\nWantedBy=default.target`,
        stderr: '',
        exitCode: 0,
      };
    }
    return { stdout: '', stderr: `podman: unknown command '${sub}'`, exitCode: 1 };
  }

  private runFirewallCmd(args: string[]): LinuxExecResult {
    if (args.length === 0 || args.includes('--state')) {
      return { stdout: this.rhcsaState.firewalldActive ? 'running' : 'not running', stderr: '', exitCode: 0 };
    }
    const perm = args.includes('--permanent');
    if (args.includes('--reload')) {
      this.rhcsaState.firewalldServices = Array.from(new Set(this.rhcsaState.firewalldPermanentServices));
      this.rhcsaState.firewalldPorts = Array.from(new Set(this.rhcsaState.firewalldPermanentPorts));
      return { stdout: 'success', stderr: '', exitCode: 0 };
    }
    if (args.includes('--list-all')) {
      return {
        stdout: `public (active)\n  services: ${this.rhcsaState.firewalldServices.join(' ')}\n  ports: ${this.rhcsaState.firewalldPorts.join(' ')}`,
        stderr: '',
        exitCode: 0,
      };
    }
    const svcArg = args.find((a) => a.startsWith('--add-service='))?.split('=')[1] ?? this.getCliFlag(args, ['--add-service']);
    if (svcArg) {
      if (perm) {
        if (!this.rhcsaState.firewalldPermanentServices.includes(svcArg)) this.rhcsaState.firewalldPermanentServices.push(svcArg);
      } else {
        if (!this.rhcsaState.firewalldServices.includes(svcArg)) this.rhcsaState.firewalldServices.push(svcArg);
      }
      return { stdout: 'success', stderr: '', exitCode: 0 };
    }
    const portArg = args.find((a) => a.startsWith('--add-port='))?.split('=')[1] ?? this.getCliFlag(args, ['--add-port']);
    if (portArg) {
      if (perm) {
        if (!this.rhcsaState.firewalldPermanentPorts.includes(portArg)) this.rhcsaState.firewalldPermanentPorts.push(portArg);
      } else {
        if (!this.rhcsaState.firewalldPorts.includes(portArg)) this.rhcsaState.firewalldPorts.push(portArg);
      }
      return { stdout: 'success', stderr: '', exitCode: 0 };
    }
    return { stdout: 'success', stderr: '', exitCode: 0 };
  }

  private runChronyc(args: string[]): LinuxExecResult {
    const sub = args[0] ?? 'tracking';
    if (sub === 'sources') {
      return { stdout: 'MS Name/IP address         Stratum Poll Reach LastRx Last sample\n===============================================================================\n^* ntp.corp.local                2   6   377    24   +112us[ +140us] +/-   18ms', stderr: '', exitCode: 0 };
    }
    return { stdout: 'Reference ID    : 0A00000A (ntp.corp.local)\nStratum         : 3\nLeap status     : Normal', stderr: '', exitCode: 0 };
  }

  private runTunedAdm(args: string[]): LinuxExecResult {
    const sub = args[0] ?? 'active';
    if (sub === 'active') return { stdout: `Current active profile: ${this.rhcsaState.tunedProfile}`, stderr: '', exitCode: 0 };
    if (sub === 'list') return { stdout: 'Available profiles:\n- balanced\n- throughput-performance\n- virtual-guest\n- latency-performance', stderr: '', exitCode: 0 };
    if (sub === 'profile' && args[1]) {
      this.rhcsaState.tunedProfile = args[1];
      return { stdout: `Switched to tuned profile '${args[1]}'.`, stderr: '', exitCode: 0 };
    }
    return { stdout: `Current active profile: ${this.rhcsaState.tunedProfile}`, stderr: '', exitCode: 0 };
  }

  private runGcloud(args: string[]): LinuxExecResult {
    if (args.length === 0) return { stdout: 'Google Cloud CLI (Web Sim): gcloud <config|compute|storage|projects> ...', stderr: '', exitCode: 0 };
    if (args[0] === 'config' && args[1] === 'set' && args[2] === 'project' && args[3]) {
      this.gcpState.project = args[3];
      return { stdout: `Updated property [core/project] to [${args[3]}].`, stderr: '', exitCode: 0 };
    }
    if (args[0] === 'compute' && args[1] === 'instances') {
      if (args[2] === 'list') return { stdout: JSON.stringify(this.gcpState.instances, null, 2), stderr: '', exitCode: 0 };
      if (args[2] === 'create' && args[3]) {
        const zone = this.getCliFlag(args, ['--zone']) ?? 'europe-west1-b';
        const machineType = this.getCliFlag(args, ['--machine-type']) ?? 'e2-medium';
        const inst = { name: args[3], zone, machineType, status: 'RUNNING' };
        this.gcpState.instances.push(inst);
        return { stdout: JSON.stringify(inst, null, 2), stderr: '', exitCode: 0 };
      }
    }
    if (args[0] === 'storage') {
      if (args[1] === 'buckets' && args[2] === 'create' && args[3]) {
        const b = args[3].replace(/^gs:\/\//, '');
        if (!this.gcpState.buckets.includes(b)) this.gcpState.buckets.push(b);
        return { stdout: `Creating gs://${b}/...`, stderr: '', exitCode: 0 };
      }
      if (args[1] === 'ls') return { stdout: this.gcpState.buckets.map((b) => `gs://${b}`).join('\n'), stderr: '', exitCode: 0 };
    }
    if (args[0] === 'projects' && args[1] === 'add-iam-policy-binding') {
      const member = args.find((a) => a.startsWith('--member='))?.split('=')[1] ?? this.getCliFlag(args, ['--member']) ?? '';
      const role = args.find((a) => a.startsWith('--role='))?.split('=')[1] ?? this.getCliFlag(args, ['--role']) ?? '';
      if (!member || !role) return { stdout: '', stderr: 'gcloud: falta --member o --role', exitCode: 1 };
      this.gcpState.iamBindings.push({ member, role });
      return { stdout: `Updated IAM policy for project [${args[2] ?? this.gcpState.project}].`, stderr: '', exitCode: 0 };
    }
    return { stdout: '', stderr: `gcloud: comando no soportado '${args.join(' ')}'`, exitCode: 1 };
  }

  private runPsql(args: string[]): LinuxExecResult {
    const sql = this.getCliFlag(args, ['-c']);
    if (!sql) return { stdout: 'psql (15.6 Web Sandbox) — usa psql -c "<SQL>"', stderr: '', exitCode: 0 };
    const idxMatch = sql.match(/CREATE\s+(?:UNIQUE\s+)?INDEX\s+(?:IF\s+NOT\s+EXISTS\s+)?([a-zA-Z_]\w*)/i);
    if (idxMatch) {
      if (!this.sreState.pgIndexes.includes(idxMatch[1])) this.sreState.pgIndexes.push(idxMatch[1]);
      return { stdout: 'CREATE INDEX', stderr: '', exitCode: 0 };
    }
    const tblMatch = sql.match(/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([a-zA-Z_]\w*)/i);
    if (tblMatch) {
      if (!this.sreState.pgTables[tblMatch[1]]) this.sreState.pgTables[tblMatch[1]] = ['id'];
      return { stdout: 'CREATE TABLE', stderr: '', exitCode: 0 };
    }
    if (/\\dt/i.test(sql)) {
      return { stdout: Object.keys(this.sreState.pgTables).join('\n'), stderr: '', exitCode: 0 };
    }
    return { stdout: 'Query OK (simulated)', stderr: '', exitCode: 0 };
  }

  private runRedisCli(args: string[]): LinuxExecResult {
    if (args.length === 0) return { stdout: 'PONG', stderr: '', exitCode: 0 };
    const op = args[0].toUpperCase();
    if (op === 'PING') return { stdout: 'PONG', stderr: '', exitCode: 0 };
    if (op === 'SET' && args[1] && args[2] !== undefined) {
      this.sreState.redis[args[1]] = { value: args.slice(2).join(' '), ttl: -1 };
      return { stdout: 'OK', stderr: '', exitCode: 0 };
    }
    if (op === 'GET' && args[1]) {
      const entry = this.sreState.redis[args[1]];
      return { stdout: entry ? `"${entry.value}"` : '(nil)', stderr: '', exitCode: 0 };
    }
    if (op === 'EXPIRE' && args[1] && args[2]) {
      const entry = this.sreState.redis[args[1]];
      if (!entry) return { stdout: '(integer) 0', stderr: '', exitCode: 0 };
      entry.ttl = Number(args[2]) || 60;
      return { stdout: '(integer) 1', stderr: '', exitCode: 0 };
    }
    if (op === 'TTL' && args[1]) {
      const entry = this.sreState.redis[args[1]];
      return { stdout: `(integer) ${entry ? entry.ttl : -2}`, stderr: '', exitCode: 0 };
    }
    if (op === 'KEYS') {
      return { stdout: Object.keys(this.sreState.redis).join('\n') || '(empty array)', stderr: '', exitCode: 0 };
    }
    return { stdout: 'OK', stderr: '', exitCode: 0 };
  }

  private resolveLvTarget(devArg: string) {
    const parts = devArg.split('/').filter(Boolean);
    const lvName = parts[parts.length - 1] ?? '';
    return this.lvmState.lvs.find(
      (l) => l.name === lvName || `${l.vg}-${l.name}` === lvName || `/dev/${l.vg}/${l.name}` === devArg
    );
  }

  private runLvextend(args: string[]): LinuxExecResult {
    if (args.length === 0) return { stdout: 'Usage: lvextend [-r] -L +<N>G /dev/<vg>/<lv>', stderr: '', exitCode: 0 };
    const sizeStr = this.getCliFlag(args, ['-L', '--size']) ?? '+5G';
    const devArg = args.filter((a) => !a.startsWith('-') && a !== sizeStr).pop() ?? '';
    const lv = this.resolveLvTarget(devArg);
    if (!lv) return { stdout: '', stderr: `lvextend: Logical volume '${devArg}' not found`, exitCode: 5 };
    const num = Number(sizeStr.replace(/[+gG]/g, '')) || 5;
    lv.sizeGB = sizeStr.startsWith('+') ? lv.sizeGB + num : num;
    if (args.includes('-r') || args.includes('--resizefs')) {
      lv.fsSizeGB = lv.sizeGB;
    }
    return { stdout: `Logical volume ${lv.vg}/${lv.name} successfully resized to ${lv.sizeGB}.00 GiB.`, stderr: '', exitCode: 0 };
  }

  private runResize2fs(args: string[]): LinuxExecResult {
    const devArg = args.find((a) => !a.startsWith('-'));
    if (!devArg) return { stdout: 'Usage: resize2fs /dev/<vg>/<lv>', stderr: '', exitCode: 0 };
    const lv = this.resolveLvTarget(devArg);
    if (!lv) return { stdout: '', stderr: `resize2fs: Cannot find device '${devArg}'`, exitCode: 1 };
    lv.fsSizeGB = lv.sizeGB;
    return { stdout: `The filesystem on ${devArg} is now ${lv.fsSizeGB}G blocks long.`, stderr: '', exitCode: 0 };
  }

  private runMdadm(args: string[]): LinuxExecResult {
    if (args.length === 0) return { stdout: 'Usage: mdadm <--detail | --manage> /dev/md0 [--fail|--remove|--add <dev>]', stderr: '', exitCode: 0 };
    const mdDev = args.find((a) => a.startsWith('/dev/md')) ?? '/dev/md0';
    const arr = this.raidState[mdDev];
    if (!arr) return { stdout: '', stderr: `mdadm: cannot open ${mdDev}: No such file or directory`, exitCode: 1 };

    if (args.includes('--detail') || args.includes('-D')) {
      const degraded = arr.devices.some((d) => d.state !== 'active') || arr.devices.length < 2;
      return {
        stdout: [
          `${mdDev}:`,
          `        Raid Level : ${arr.level}`,
          `             State : clean${degraded ? ', degraded' : ''}`,
          '    Number   Major   Minor   RaidDevice State',
          ...arr.devices.map((d, idx) => `       ${idx}       8       ${idx + 1}        ${idx}      ${d.state}   ${d.dev}`),
        ].join('\n'),
        stderr: '',
        exitCode: 0,
      };
    }

    const msgs: string[] = [];
    for (let i = 0; i < args.length; i++) {
      const flag = args[i];
      const dev = args[i + 1];
      if ((flag === '--fail' || flag === '-f') && dev) {
        const item = arr.devices.find((d) => d.dev === dev);
        if (item) item.state = 'faulty';
        msgs.push(`mdadm: set ${dev} faulty in ${mdDev}`);
      } else if ((flag === '--remove' || flag === '-r') && dev) {
        arr.devices = arr.devices.filter((d) => d.dev !== dev);
        msgs.push(`mdadm: hot removed ${dev} from ${mdDev}`);
      } else if ((flag === '--add' || flag === '-a') && dev) {
        arr.devices = arr.devices.filter((d) => d.dev !== dev);
        arr.devices.push({ dev, state: 'active' });
        msgs.push(`mdadm: added ${dev} to ${mdDev} (rebuilding/active)`);
      }
    }
    return { stdout: msgs.join('\n') || 'mdadm: operation completed', stderr: '', exitCode: 0 };
  }

  private runLogrotate(args: string[]): LinuxExecResult {
    const cfgPath = args.filter((a) => !a.startsWith('-')).pop();
    if (!cfgPath) return { stdout: 'Usage: logrotate [-f|-d] <config_file>', stderr: '', exitCode: 0 };
    const norm = this.normPath(cfgPath);
    const content = this.readFile(norm);
    if (content === undefined) return { stdout: '', stderr: `error: cannot read ${norm}`, exitCode: 1 };
    if (!/rotate\s+\d+/i.test(content)) {
      return { stdout: '', stderr: `error: ${norm}: missing rotate directive`, exitCode: 1 };
    }
    if (!this.logrotateRuns.includes(norm)) this.logrotateRuns.push(norm);
    return { stdout: `rotating logs matching ${norm} (forced=${args.includes('-f')})`, stderr: '', exitCode: 0 };
  }

  private runTrivy(args: string[]): LinuxExecResult {
    if (args.length === 0) return { stdout: 'Usage: trivy <config|image> <target>', stderr: '', exitCode: 0 };
    const mode = args[0];
    const target = args.filter((a) => !a.startsWith('-')).slice(1)[0];
    if (!target) return { stdout: 'trivy: specify file or image', stderr: '', exitCode: 0 };

    if (mode === 'config' || mode === 'fs') {
      const content = this.readFile(target);
      if (content === undefined) return { stdout: '', stderr: `trivy: no such file ${target}`, exitCode: 1 };
      const hasSecret = /API_KEY=|SECRET=|PASSWORD=/i.test(content);
      const hasNonRoot = /^\s*USER\s+(?!root\b)\S+/im.test(content);
      const critical = (hasSecret ? 1 : 0) + (hasNonRoot ? 0 : 1);
      const passed = critical === 0;
      this.trivyScans.push({ target: this.normPath(target), critical, passed });
      return {
        stdout: `${this.normPath(target)} (dockerfile)\nTests: CRITICAL=${critical} (Secrets=${hasSecret ? 'FAIL' : 'OK'}, NonRoot=${hasNonRoot ? 'OK' : 'FAIL'})\nStatus: ${passed ? 'PASS' : 'FAIL'}`,
        stderr: '',
        exitCode: 0,
      };
    }

    this.trivyScans.push({ target, critical: 0, passed: true });
    return { stdout: `${target}: Total: 0 (CRITICAL: 0, HIGH: 0)\nStatus: PASS`, stderr: '', exitCode: 0 };
  }

  private runJq(args: string[], stdin: string): LinuxExecResult {
    if (args.length === 0 && !stdin) return { stdout: 'Usage: jq <filter> [file.json]', stderr: '', exitCode: 0 };
    const pos = args.filter((a) => !a.startsWith('-'));
    const filter = pos[0] ?? '.';
    const file = pos[1];
    const rawText = file ? (this.readFile(file) ?? '') : stdin;
    if (file && this.readFile(file) === undefined) return { stdout: '', stderr: `jq: error: Could not open file ${file}`, exitCode: 2 };
    const trimmed = rawText.trim();
    if (!trimmed) return { stdout: '', stderr: '', exitCode: 0 };

    let items: unknown[] = [];
    try {
      const parsed = JSON.parse(trimmed);
      items = Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      items = trimmed
        .split(/\r?\n/)
        .filter(Boolean)
        .map((line) => {
          try {
            return JSON.parse(line);
          } catch {
            return line;
          }
        });
    }

    const selMatch = filter.match(/select\(\s*\.(\w+)\s*==\s*["']([^"']+)["']\s*\)/);
    if (selMatch) {
      const [, field, expected] = selMatch;
      items = items.filter((item) => typeof item === 'object' && item !== null && (item as Record<string, unknown>)[field] === expected);
    }

    const fieldMatch = filter.match(/\|\s*\.(\w+)$/) ?? (!selMatch ? filter.match(/^\.(\w+)$/) : null);
    if (fieldMatch) {
      const key = fieldMatch[1];
      const vals = items.map((it) => (typeof it === 'object' && it !== null ? (it as Record<string, unknown>)[key] : it));
      return { stdout: vals.map((v) => (typeof v === 'string' ? v : JSON.stringify(v))).join('\n'), stderr: '', exitCode: 0 };
    }

    return { stdout: items.map((it) => JSON.stringify(it, null, 2)).join('\n'), stderr: '', exitCode: 0 };
  }

  private runPromtool(args: string[]): LinuxExecResult {
    if (args.length === 0) return { stdout: 'Usage: promtool check <config|rules> <file.yml>', stderr: '', exitCode: 0 };
    if (args[0] === 'check' && args[1] === 'config' && args[2]) {
      const txt = this.readFile(args[2]);
      if (txt === undefined) return { stdout: '', stderr: `Error reading ${args[2]}`, exitCode: 1 };
      if (!txt.includes('scrape_configs:') || !txt.includes('targets:')) {
        return { stdout: '', stderr: `FAILED: ${args[2]} must define scrape_configs and targets`, exitCode: 1 };
      }
      this.promValidated.config = true;
      return { stdout: `Checking ${args[2]}\n  SUCCESS: ${args[2]} is valid prometheus config file syntax`, stderr: '', exitCode: 0 };
    }
    if (args[0] === 'check' && args[1] === 'rules' && args[2]) {
      const txt = this.readFile(args[2]);
      if (txt === undefined) return { stdout: '', stderr: `Error reading ${args[2]}`, exitCode: 1 };
      if (!txt.includes('alert:') || !txt.includes('expr:')) {
        return { stdout: '', stderr: `FAILED: ${args[2]} must define alert: and expr:`, exitCode: 1 };
      }
      this.promValidated.rules = true;
      return { stdout: `Checking ${args[2]}\n  SUCCESS: 1 rules found`, stderr: '', exitCode: 0 };
    }
    return { stdout: '', stderr: `promtool: unknown subcommand '${args.join(' ')}'`, exitCode: 1 };
  }

  private runPostconf(args: string[]): LinuxExecResult {
    if (args.length === 0) {
      return { stdout: `relayhost = ${this.mailState.relayhost}`, stderr: '', exitCode: 0 };
    }
    if (args[0] === '-e') {
      const expr = args.slice(1).join(' ');
      const m = expr.match(/^relayhost\s*=\s*(.+)$/i);
      if (m) {
        this.mailState.relayhost = m[1].trim();
        return { stdout: '', stderr: '', exitCode: 0 };
      }
    }
    return { stdout: `relayhost = ${this.mailState.relayhost}`, stderr: '', exitCode: 0 };
  }

  private runMailq(): LinuxExecResult {
    const active = this.mailState.queue.filter((m) => m.status === 'deferred');
    if (active.length === 0) return { stdout: 'Mail queue is empty', stderr: '', exitCode: 0 };
    return {
      stdout: active.map((m) => `${m.id}*  ${m.status} -> ${m.to}`).join('\n') + `\n-- ${active.length} Requests.`,
      stderr: '',
      exitCode: 0,
    };
  }

  private runPostqueue(args: string[]): LinuxExecResult {
    if (args.includes('-f')) {
      if (!this.mailState.relayhost) {
        return { stdout: '', stderr: 'postqueue: cannot flush queue without relayhost configured', exitCode: 1 };
      }
      let flushed = 0;
      for (const msg of this.mailState.queue) {
        if (msg.status === 'deferred') {
          msg.status = 'sent';
          flushed++;
        }
      }
      return { stdout: `Flushed ${flushed} queued messages via ${this.mailState.relayhost}.`, stderr: '', exitCode: 0 };
    }
    return this.runMailq();
  }

  private runQm(args: string[]): LinuxExecResult {
    const sub = args[0] ?? '';
    if (!sub) return { stdout: 'Usage: qm <list|create|start|stop|snapshot> ...', stderr: '', exitCode: 0 };
    if (sub === 'list') {
      return {
        stdout: ['VMID NAME                 STATUS     MEM(MB)', ...this.proxmoxState.vms.map((v) => `${String(v.vmid).padEnd(4)} ${v.name.padEnd(20)} ${v.status.padEnd(10)} ${v.memory}`)].join('\n'),
        stderr: '',
        exitCode: 0,
      };
    }
    const id = Number(args[1]);
    if (sub === 'create' && id) {
      const name = this.getCliFlag(args, ['--name']) ?? `vm-${id}`;
      const memory = Number(this.getCliFlag(args, ['--memory']) ?? '2048');
      const cores = Number(this.getCliFlag(args, ['--cores']) ?? '2');
      this.proxmoxState.vms = this.proxmoxState.vms.filter((v) => v.vmid !== id);
      this.proxmoxState.vms.push({ vmid: id, name, memory, cores, status: 'stopped', snapshots: [] });
      return { stdout: `VM ${id} (${name}) created.`, stderr: '', exitCode: 0 };
    }
    const vm = this.proxmoxState.vms.find((v) => v.vmid === id);
    if (!vm) return { stdout: '', stderr: `Configuration file 'nodes/pve/qemu-server/${id}.conf' does not exist`, exitCode: 2 };
    if (sub === 'start') {
      vm.status = 'running';
      return { stdout: `VM ${id} started.`, stderr: '', exitCode: 0 };
    }
    if (sub === 'stop') {
      vm.status = 'stopped';
      return { stdout: `VM ${id} stopped.`, stderr: '', exitCode: 0 };
    }
    if (sub === 'snapshot' && args[2]) {
      if (!vm.snapshots.includes(args[2])) vm.snapshots.push(args[2]);
      return { stdout: `Snapshot '${args[2]}' created for VM ${id}.`, stderr: '', exitCode: 0 };
    }
    return { stdout: '', stderr: `qm: unknown command '${sub}'`, exitCode: 1 };
  }

  private runPct(args: string[]): LinuxExecResult {
    const sub = args[0] ?? '';
    if (!sub) return { stdout: 'Usage: pct <list|create|start|stop> ...', stderr: '', exitCode: 0 };
    if (sub === 'list') {
      return {
        stdout: ['VMID       Status     Name', ...this.proxmoxState.lxcs.map((c) => `${String(c.ctid).padEnd(10)} ${c.status.padEnd(10)} ${c.hostname}`)].join('\n'),
        stderr: '',
        exitCode: 0,
      };
    }
    const id = Number(args[1]);
    if (sub === 'create' && id) {
      const template = args[2] ?? 'debian-12';
      const hostname = this.getCliFlag(args, ['--hostname']) ?? `ct-${id}`;
      this.proxmoxState.lxcs = this.proxmoxState.lxcs.filter((c) => c.ctid !== id);
      this.proxmoxState.lxcs.push({ ctid: id, hostname, template, status: 'stopped' });
      return { stdout: `LXC container ${id} (${hostname}) created.`, stderr: '', exitCode: 0 };
    }
    const ct = this.proxmoxState.lxcs.find((c) => c.ctid === id);
    if (!ct) return { stdout: '', stderr: `CT ${id} not found`, exitCode: 2 };
    if (sub === 'start') {
      ct.status = 'running';
      return { stdout: `CT ${id} started.`, stderr: '', exitCode: 0 };
    }
    if (sub === 'stop') {
      ct.status = 'stopped';
      return { stdout: `CT ${id} stopped.`, stderr: '', exitCode: 0 };
    }
    return { stdout: '', stderr: `pct: unknown command '${sub}'`, exitCode: 1 };
  }
}

export function createPracticeSandboxSim(): LinuxSimulator {
  const sim = new LinuxSimulator('debian');
  sim.writeFile('/home/student/report.txt', 'Linea 1 resumen\nLinea 2 servidores activos\nLinea 3 copia verificada\n');
  sim.writeFile('/home/student/animals.txt', 'dog\ncat\ndog\nbird\n');
  sim.writeFile('/home/student/world.txt', 'changes in linux\nunchanged line\nchanged config\n');
  sim.writeFile('/home/student/aleph.txt', 'primera linea\nsegunda linea\ntercera linea\n');
  sim.writeFile('/home/student/instruments.txt', 'guitar\npiano\ndrums\n', false, 0o640);
  sim.writeFile(
    '/home/student/longlines.txt',
    'Este es un parrafo largo de prueba en texto plano sin saltos de linea intermedios para practicar formateo de texto con herramientas como fmt y fold en LPIC.\n'
  );
  sim.writeFile('/etc/fstab', '/dev/sda1 / ext4 defaults 1 1\n/dev/sda3 /home ext4 defaults 0 2\n');
  sim.writeFile('/etc/hosts', '127.0.0.1 localhost\n172.28.0.2 lpic-debian\n172.28.0.3 srv-target\n');
  sim.writeFile('/etc/resolv.conf', 'search example.com\nnameserver 127.0.0.53\n');
  sim.writeFile('/etc/nsswitch.conf', 'passwd: files\ngroup: files\nhosts: files dns\n');
  sim.writeFile('/etc/ntp.conf', 'server pool.ntp.org\n');
  sim.writeFile('/etc/aliases', 'root: student\npostmaster: root\n');
  sim.writeFile('/etc/inittab', 'id:5:initdefault:\n');
  sim.writeFile('/etc/sudoers', 'root ALL=(ALL:ALL) ALL\n%sudo ALL=(ALL:ALL) ALL\n');
  sim.writeFile('/etc/hostname', 'lpic-debian\n');
  sim.writeFile(
    '/var/log/messages',
    'Dec 16 11:50:00 lpic-debian kernel: Linux version 6.1.0-lpic-web\nDec 16 11:52:10 lpic-debian sshd[101]: Server listening on 0.0.0.0 port 22.\n'
  );
  sim.peer = {
    hostname: 'srv-target',
    openPorts: [22, 80, 143, 8080],
    httpFiles: {
      '/': '<h1>LPIC Practice Server</h1>',
      '/health.json': '{"status":"ok"}',
    },
  };
  return sim;
}
