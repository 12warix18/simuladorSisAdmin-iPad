import type { LabCheckResult } from '../types';
import type { WebLabDefinition } from './labsLinux';

function ok(id: string, label: string, passed: boolean, detail?: string): LabCheckResult {
  return { id, label, passed, detail: passed ? 'Correcto' : (detail ?? 'Condición no cumplida') };
}

export const CLOUD_CERT_LABS: WebLabDefinition[] = [
  {
    id: 'ccna-basico-subnetting-vlans-ospf',
    title: 'CCNA 200-301: Subnetting IPv4, VLANs y Rutas Flotantes',
    track: 'cloud-net',
    lpicObjective: 'CCNA 200-301',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    theory: {
      summary:
        'En CCNA es fundamental calcular subredes CIDR/VLSM (`ipcalc`), segmentar puertos en VLANs (`vlan <id> name <nom>`) y configurar rutas estáticas flotantes (`ip route <red> <mask> <salto> <AD>`) con distancia administrativa superior a OSPF (110).',
      keyCommands: [
        { cmd: 'ipcalc 192.168.10.75/27', desc: 'Calcula dirección de red, broadcast, rango útil y máscara wildcard' },
        { cmd: 'iosctl "vlan 20 name Ventas"', desc: 'Crea una VLAN en el switch Cisco simulado' },
        { cmd: 'iosctl "ip route 172.16.5.0 255.255.255.0 10.0.0.2 130"', desc: 'Configura ruta estática flotante (AD=130 > OSPF 110)' },
      ],
    },
    mission:
      'Calcula subredes y configura conmutación/enrutamiento Cisco: (1) analiza la subred `192.168.10.75/27` con `ipcalc 192.168.10.75/27 > /lab/subnet.txt`; (2) crea la VLAN 20 llamada `Ventas` con `iosctl "vlan 20 name Ventas"`; (3) configura una ruta estática flotante de respaldo hacia `172.16.5.0 255.255.255.0` por `10.0.0.2` con distancia administrativa `130`; (4) exporta `iosctl "show ip route" > /lab/routes.txt`.',
    objectives: [
      { id: 'subnet-calc', label: '/lab/subnet.txt identifica red 192.168.10.64 y broadcast 192.168.10.95' },
      { id: 'vlan-20', label: 'VLAN 20 (Ventas) creada en Cisco IOS simulado' },
      { id: 'floating-route', label: 'Ruta estática flotante hacia 172.16.5.0/24 (AD 130) en /lab/routes.txt' },
    ],
    hints: [
      'Ejecuta `ipcalc 192.168.10.75/27 > /lab/subnet.txt`.',
      'Usa `iosctl "vlan 20 name Ventas"` y `iosctl "ip route 172.16.5.0 255.255.255.0 10.0.0.2 130"`.',
      'Guarda la tabla con `iosctl "show ip route" > /lab/routes.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
    },
    linuxChecks: [
      {
        id: 'subnet-calc',
        label: '/lab/subnet.txt identifica red 192.168.10.64 y broadcast 192.168.10.95',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/subnet.txt') ?? '';
          return ok(
            'subnet-calc',
            '/lab/subnet.txt identifica red 192.168.10.64 y broadcast 192.168.10.95',
            txt.includes('192.168.10.64') && txt.includes('192.168.10.95')
          );
        },
      },
      {
        id: 'vlan-20',
        label: 'VLAN 20 (Ventas) creada en Cisco IOS simulado',
        checkLinux: (sim) => {
          const v = sim.ciscoState.vlans.find((x) => x.id === 20 && x.name === 'Ventas');
          return ok('vlan-20', 'VLAN 20 (Ventas) creada en Cisco IOS simulado', Boolean(v));
        },
      },
      {
        id: 'floating-route',
        label: 'Ruta estática flotante hacia 172.16.5.0/24 (AD 130) en /lab/routes.txt',
        checkLinux: (sim) => {
          const route = sim.ciscoState.routes.find((r) => r.network.startsWith('172.16.5.0') && r.ad === 130);
          const txt = sim.readFile('/lab/routes.txt') ?? '';
          return ok(
            'floating-route',
            'Ruta estática flotante hacia 172.16.5.0/24 (AD 130) en /lab/routes.txt',
            Boolean(route && txt.includes('172.16.5.0') && txt.includes('130'))
          );
        },
      },
    ],
  },

  {
    id: 'ccna-medio-acl-portsecurity-ssh',
    title: 'CCNA 200-301: ACL Extendida, Port Security Sticky y SSH',
    track: 'cloud-net',
    lpicObjective: 'CCNA 200-301',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    theory: {
      summary:
        'Para asegurar redes Cisco se aplican ACLs extendidas (100-199) cerca del origen, Port Security con direcciones sticky en acceso y administración cifrada por SSHv2 en lugar de Telnet.',
      keyCommands: [
        { cmd: 'iosctl "access-list 100 permit tcp 192.168.10.0 0.0.0.255 any eq 443"', desc: 'Añade regla a ACL extendida usando wildcard' },
        { cmd: 'iosctl "port-security Gi0/1 sticky"', desc: 'Activa aprendizaje sticky en puerto de acceso' },
        { cmd: 'iosctl "enable-ssh"', desc: 'Habilita transporte SSH exclusivo en VTY' },
      ],
    },
    mission:
      'Endurece la configuración Cisco: (1) añade `iosctl "access-list 100 permit tcp 192.168.10.0 0.0.0.255 any eq 443"`; (2) activa Port Security sticky en `Gi0/1` con `iosctl "port-security Gi0/1 sticky"`; (3) habilita SSH en líneas VTY con `iosctl "enable-ssh"`; (4) exporta `iosctl "show running-config" > /lab/ccna_sec.txt`.',
    objectives: [
      { id: 'acl-100', label: 'ACL 100 con wildcard 0.0.0.255 para TCP 443 registrada' },
      { id: 'port-sec', label: 'Port Security sticky activo en Gi0/1' },
      { id: 'ssh-vty', label: 'SSH habilitado y reflejado en /lab/ccna_sec.txt' },
    ],
    hints: [
      'Ejecuta `iosctl "access-list 100 permit tcp 192.168.10.0 0.0.0.255 any eq 443"`.',
      'Ejecuta `iosctl "port-security Gi0/1 sticky"` y `iosctl "enable-ssh"`.',
      'Guarda el running-config en `/lab/ccna_sec.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
    },
    linuxChecks: [
      {
        id: 'acl-100',
        label: 'ACL 100 con wildcard 0.0.0.255 para TCP 443 registrada',
        checkLinux: (sim) =>
          ok('acl-100', 'ACL 100 con wildcard 0.0.0.255 para TCP 443 registrada', sim.ciscoState.acls.some((a) => a.includes('100') && a.includes('443'))),
      },
      {
        id: 'port-sec',
        label: 'Port Security sticky activo en Gi0/1',
        checkLinux: (sim) =>
          ok(
            'port-sec',
            'Port Security sticky activo en Gi0/1',
            sim.ciscoState.portSecurityPorts.some((p) => p.iface === 'Gi0/1' && p.sticky)
          ),
      },
      {
        id: 'ssh-vty',
        label: 'SSH habilitado y reflejado en /lab/ccna_sec.txt',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/ccna_sec.txt') ?? '';
          return ok('ssh-vty', 'SSH habilitado y reflejado en /lab/ccna_sec.txt', sim.ciscoState.sshEnabled && txt.includes('transport input ssh'));
        },
      },
    ],
  },

  {
    id: 'az900-basico-rg-tags-vm',
    title: 'AZ-900: Grupos de Recursos, Etiquetas, Storage y VMs con Azure CLI',
    track: 'cloud-net',
    lpicObjective: 'AZ-900',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    theory: {
      summary:
        'En Microsoft Azure (AZ-900), todo recurso IaaS o PaaS vive dentro de un Resource Group y se organiza para gobierno/costes mediante etiquetas (`--tags Clave=Valor`).',
      keyCommands: [
        { cmd: 'az group create -n rg-prod -l westeurope --tags Entorno=Prod', desc: 'Crea un grupo de recursos etiquetado' },
        { cmd: 'az storage account create -n stcorpprod01 -g rg-prod --sku Standard_LRS', desc: 'Crea cuenta Azure Storage LRS' },
        { cmd: 'az vm create -g rg-prod -n vm-web01 --size Standard_B2s', desc: 'Aprovisiona una máquina virtual IaaS en Azure' },
      ],
    },
    mission:
      'Despliega tu primer entorno Azure vía `az`: (1) crea el grupo `rg-prod` en `westeurope` con etiqueta `Entorno=Prod`; (2) crea la cuenta de almacenamiento `stcorpprod01` en `rg-prod` con SKU `Standard_LRS`; (3) crea la máquina virtual `vm-web01` en `rg-prod` tamaño `Standard_B2s`; (4) guarda el inventario con `az vm list > /lab/az_vms.txt`.',
    objectives: [
      { id: 'rg-ok', label: 'Grupo rg-prod en westeurope con tag Entorno=Prod' },
      { id: 'st-ok', label: 'Storage account stcorpprod01 (Standard_LRS) creado' },
      { id: 'vm-ok', label: 'VM vm-web01 registrada en /lab/az_vms.txt' },
    ],
    hints: [
      'Ejecuta `az group create -n rg-prod -l westeurope --tags Entorno=Prod`.',
      'Ejecuta `az storage account create -n stcorpprod01 -g rg-prod --sku Standard_LRS`.',
      'Crea la VM y exporta: `az vm create -g rg-prod -n vm-web01 --size Standard_B2s` y `az vm list > /lab/az_vms.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
    },
    linuxChecks: [
      {
        id: 'rg-ok',
        label: 'Grupo rg-prod en westeurope con tag Entorno=Prod',
        checkLinux: (sim) => {
          const rg = sim.azureState.groups.find((g) => g.name === 'rg-prod');
          return ok('rg-ok', 'Grupo rg-prod en westeurope con tag Entorno=Prod', Boolean(rg && rg.location === 'westeurope' && rg.tags.Entorno === 'Prod'));
        },
      },
      {
        id: 'st-ok',
        label: 'Storage account stcorpprod01 (Standard_LRS) creado',
        checkLinux: (sim) => {
          const st = sim.azureState.storageAccounts.find((s) => s.name === 'stcorpprod01' && s.rg === 'rg-prod');
          return ok('st-ok', 'Storage account stcorpprod01 (Standard_LRS) creado', Boolean(st && st.sku === 'Standard_LRS'));
        },
      },
      {
        id: 'vm-ok',
        label: 'VM vm-web01 registrada en /lab/az_vms.txt',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/az_vms.txt') ?? '';
          const vm = sim.azureState.vms.find((v) => v.name === 'vm-web01' && v.rg === 'rg-prod');
          return ok('vm-ok', 'VM vm-web01 registrada en /lab/az_vms.txt', Boolean(vm && txt.includes('vm-web01')));
        },
      },
    ],
  },

  {
    id: 'az104-medio-vnet-nsg-lock-rbac',
    title: 'AZ-104: VNet/NSG, Bloqueo CanNotDelete y RBAC en Azure',
    track: 'cloud-net',
    lpicObjective: 'AZ-104',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    theory: {
      summary:
        'En AZ-104 administras redes virtuales (VNet/Subnet/NSG), proteges recursos críticos contra borrado accidental mediante Resource Locks (`CanNotDelete`) y aplicas el principio de mínimo privilegio con Azure RBAC.',
      keyCommands: [
        { cmd: 'az network vnet create -g rg-corp -n vnet-corp --address-prefix 10.10.0.0/16 --subnet-name snet-web --subnet-prefix 10.10.1.0/24', desc: 'Crea VNet y subred inicial' },
        { cmd: 'az network nsg rule create -n Allow-HTTPS --port 443 --access Allow', desc: 'Permite tráfico HTTPS entrante en NSG' },
        { cmd: 'az lock create --name NoDeleteProd -g rg-corp --lock-type CanNotDelete', desc: 'Protege contra eliminación accidental' },
        { cmd: 'az role assignment create --assignee ana@corp.com --role "Virtual Machine Contributor" --scope rg-corp', desc: 'Asigna rol RBAC granular' },
      ],
    },
    mission:
      'Configura gobierno y red en Azure (AZ-104): (1) crea el grupo `rg-corp` en `westeurope` y la VNet `vnet-corp` (`10.10.0.0/16`) con subred `snet-web` (`10.10.1.0/24`); (2) añade una regla NSG `Allow-HTTPS` permitiendo puerto `443`; (3) aplica un bloqueo `CanNotDelete` llamado `NoDeleteProd` sobre `rg-corp`; (4) asigna el rol `Virtual Machine Contributor` a `ana@corp.com` en `rg-corp` y guarda `az lock list > /lab/az104_audit.txt`.',
    objectives: [
      { id: 'vnet-nsg', label: 'VNet vnet-corp y regla NSG Allow-HTTPS (443) creadas' },
      { id: 'lock-rbac', label: 'Bloqueo CanNotDelete y asignación RBAC a ana@corp.com activos' },
      { id: 'audit-file', label: '/lab/az104_audit.txt confirma NoDeleteProd' },
    ],
    hints: [
      'Crea el grupo y red: `az group create -n rg-corp -l westeurope` y `az network vnet create -g rg-corp -n vnet-corp --address-prefix 10.10.0.0/16 --subnet-name snet-web --subnet-prefix 10.10.1.0/24`.',
      'Regla NSG: `az network nsg rule create -n Allow-HTTPS --port 443 --access Allow`.',
      'Bloqueo y RBAC: `az lock create --name NoDeleteProd -g rg-corp --lock-type CanNotDelete`, `az role assignment create --assignee ana@corp.com --role "Virtual Machine Contributor" --scope rg-corp` y `az lock list > /lab/az104_audit.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
    },
    linuxChecks: [
      {
        id: 'vnet-nsg',
        label: 'VNet vnet-corp y regla NSG Allow-HTTPS (443) creadas',
        checkLinux: (sim) => {
          const v = sim.azureState.vnets.find((x) => x.name === 'vnet-corp' && x.prefix === '10.10.0.0/16');
          const r = sim.azureState.nsgRules.find((x) => x.name === 'Allow-HTTPS' && x.port === '443');
          return ok('vnet-nsg', 'VNet vnet-corp y regla NSG Allow-HTTPS (443) creadas', Boolean(v && r));
        },
      },
      {
        id: 'lock-rbac',
        label: 'Bloqueo CanNotDelete y asignación RBAC a ana@corp.com activos',
        checkLinux: (sim) => {
          const lk = sim.azureState.locks.find((l) => l.name === 'NoDeleteProd' && l.lockType === 'CanNotDelete');
          const ra = sim.azureState.roleAssignments.find((a) => a.assignee === 'ana@corp.com' && a.role.includes('Virtual Machine'));
          return ok('lock-rbac', 'Bloqueo CanNotDelete y asignación RBAC a ana@corp.com activos', Boolean(lk && ra));
        },
      },
      {
        id: 'audit-file',
        label: '/lab/az104_audit.txt confirma NoDeleteProd',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/az104_audit.txt') ?? '';
          return ok('audit-file', '/lab/az104_audit.txt confirma NoDeleteProd', txt.includes('NoDeleteProd'));
        },
      },
    ],
  },

  {
    id: 'aws-saa-medio-s3-ec2-iam',
    title: 'AWS SAA-C03: IAM Roles, Buckets S3 e Instancias EC2',
    track: 'cloud-net',
    lpicObjective: 'AWS SAA-C03',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    theory: {
      summary:
        'Una arquitectura segura en AWS SAA-C03 evita credenciales estáticas en instancias EC2 asignándoles roles IAM de mínimo privilegio para acceder a buckets S3 privados.',
      keyCommands: [
        { cmd: 'aws sts get-caller-identity', desc: 'Verifica la cuenta e identidad IAM activa' },
        { cmd: 'aws s3 mb s3://mi-bucket && aws s3 cp archivo s3://mi-bucket/', desc: 'Crea un bucket S3 y sube objetos' },
        { cmd: 'aws iam create-role --role-name Nombre && aws iam attach-role-policy ...', desc: 'Crea rol IAM y adjunta política administrada' },
        { cmd: 'aws ec2 run-instances --name web-prod --instance-type t3.micro', desc: 'Lanza instancia EC2' },
      ],
    },
    mission:
      'Despliega una arquitectura base en AWS CLI: (1) verifica identidad con `aws sts get-caller-identity > /lab/aws_id.txt`; (2) crea el bucket `s3://corp-backups-prod` y sube `/lab/app.conf` con `aws s3 cp /lab/app.conf s3://corp-backups-prod/app.conf`; (3) crea el rol IAM `EC2ReadOnlyS3` y adjunta la política `AmazonS3ReadOnlyAccess`; (4) lanza una instancia EC2 `web-prod` de tipo `t3.micro` y guarda `aws ec2 describe-instances > /lab/aws_ec2.txt`.',
    objectives: [
      { id: 's3-uploaded', label: 'Bucket corp-backups-prod contiene app.conf e identidad en /lab/aws_id.txt' },
      { id: 'iam-role', label: 'Rol IAM EC2ReadOnlyS3 con política AmazonS3ReadOnlyAccess' },
      { id: 'ec2-running', label: 'Instancia EC2 web-prod (t3.micro) running en /lab/aws_ec2.txt' },
    ],
    hints: [
      'Identidad y S3: `aws sts get-caller-identity > /lab/aws_id.txt`, `aws s3 mb s3://corp-backups-prod`, `aws s3 cp /lab/app.conf s3://corp-backups-prod/app.conf`.',
      'IAM: `aws iam create-role --role-name EC2ReadOnlyS3` y `aws iam attach-role-policy --role-name EC2ReadOnlyS3 --policy-name AmazonS3ReadOnlyAccess`.',
      'EC2: `aws ec2 run-instances --name web-prod --instance-type t3.micro` y `aws ec2 describe-instances > /lab/aws_ec2.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
      sim.writeFile('/lab/app.conf', 'env=production\nregion=eu-west-1\n');
    },
    linuxChecks: [
      {
        id: 's3-uploaded',
        label: 'Bucket corp-backups-prod contiene app.conf e identidad en /lab/aws_id.txt',
        checkLinux: (sim) => {
          const idTxt = sim.readFile('/lab/aws_id.txt') ?? '';
          const objs = sim.awsState.buckets['corp-backups-prod'] ?? [];
          return ok(
            's3-uploaded',
            'Bucket corp-backups-prod contiene app.conf e identidad en /lab/aws_id.txt',
            idTxt.includes('Account') && objs.includes('app.conf')
          );
        },
      },
      {
        id: 'iam-role',
        label: 'Rol IAM EC2ReadOnlyS3 con política AmazonS3ReadOnlyAccess',
        checkLinux: (sim) => {
          const role = sim.awsState.iamRoles.find((r) => r.name === 'EC2ReadOnlyS3');
          return ok(
            'iam-role',
            'Rol IAM EC2ReadOnlyS3 con política AmazonS3ReadOnlyAccess',
            Boolean(role && role.policies.includes('AmazonS3ReadOnlyAccess'))
          );
        },
      },
      {
        id: 'ec2-running',
        label: 'Instancia EC2 web-prod (t3.micro) running en /lab/aws_ec2.txt',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/aws_ec2.txt') ?? '';
          const inst = sim.awsState.instances.find((i) => i.name === 'web-prod' && i.type === 't3.micro' && i.state === 'running');
          return ok('ec2-running', 'Instancia EC2 web-prod (t3.micro) running en /lab/aws_ec2.txt', Boolean(inst && txt.includes('web-prod')));
        },
      },
    ],
  },

  {
    id: 'secplus-medio-fim-aide-incident',
    title: 'Security+ SY0-701: Detección FIM (AIDE) y Contención IR',
    track: 'cloud-net',
    lpicObjective: 'Security+ SY0-701',
    environment: 'kali',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    theory: {
      summary:
        'Durante la fase de Detección y Contención (Security+ Dominio 4), el monitoreo de integridad de archivos (FIM con `aide --check`) detecta alteraciones no autorizadas frente a una línea base conocida, permitiendo contener la IP atacante mediante firewall y preservar evidencia con hashes SHA-256.',
      keyCommands: [
        { cmd: 'aide --check', desc: 'Compara archivos críticos contra la línea base criptográfica' },
        { cmd: 'ufw deny from <IP>', desc: 'Contiene una dirección IP maliciosa en el firewall' },
        { cmd: 'sha256sum <archivo>', desc: 'Calcula huella criptográfica para cadena de custodia' },
      ],
    },
    mission:
      'Se sospecha manipulación de configuración tras accesos anómalos en `/var/log/auth.log` desde `203.0.113.55`: (1) verifica integridad FIM ejecutando `aide --check > /lab/fim_alert.txt` para identificar el archivo modificado; (2) preserva evidencia hash de `/lab/fim/app.conf` en `/lab/ir_evidencia.txt` con `sha256sum`; (3) contiene el incidente configurando `ufw default deny incoming`, `ufw allow 22/tcp`, `ufw deny from 203.0.113.55` y activando `ufw enable`.',
    objectives: [
      { id: 'fim-detected', label: '/lab/fim_alert.txt detecta alteración en /lab/fim/app.conf' },
      { id: 'evidence-sha', label: 'Hash SHA-256 forense guardado en /lab/ir_evidencia.txt' },
      { id: 'ufw-contained', label: 'Firewall UFW activo y bloqueando IP atacante 203.0.113.55' },
    ],
    hints: [
      'Ejecuta `aide --check > /lab/fim_alert.txt` y `sha256sum /lab/fim/app.conf > /lab/ir_evidencia.txt`.',
      'Configura UFW: `ufw default deny incoming`, `ufw allow 22/tcp`, `ufw deny from 203.0.113.55` y `ufw enable`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/fim');
      sim.writeFile('/lab/fim/app.conf', 'auth_required=true\nadmin_port=8443\n');
      sim.execute('aide --init');
      // Simulate unauthorized tampering after baseline
      sim.writeFile('/lab/fim/app.conf', 'auth_required=false\nadmin_port=8443\n# backdoor\n');
      sim.writeFile(
        '/var/log/auth.log',
        'Dec 16 13:05:11 host sshd[401]: Failed password for root from 203.0.113.55 port 55102 ssh2\n'
      );
    },
    linuxChecks: [
      {
        id: 'fim-detected',
        label: '/lab/fim_alert.txt detecta alteración en /lab/fim/app.conf',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/fim_alert.txt') ?? '';
          return ok(
            'fim-detected',
            '/lab/fim_alert.txt detecta alteración en /lab/fim/app.conf',
            txt.includes('changed') && txt.includes('/lab/fim/app.conf')
          );
        },
      },
      {
        id: 'evidence-sha',
        label: 'Hash SHA-256 forense guardado en /lab/ir_evidencia.txt',
        checkLinux: (sim) => {
          const txt = sim.readFile('/lab/ir_evidencia.txt') ?? '';
          return ok('evidence-sha', 'Hash SHA-256 forense guardado en /lab/ir_evidencia.txt', /[a-f0-9]{64}/.test(txt) && txt.includes('/lab/fim/app.conf'));
        },
      },
      {
        id: 'ufw-contained',
        label: 'Firewall UFW activo y bloqueando IP atacante 203.0.113.55',
        checkLinux: (sim) =>
          ok(
            'ufw-contained',
            'Firewall UFW activo y bloqueando IP atacante 203.0.113.55',
            sim.ufwState.enabled &&
              sim.ufwState.defaultIncoming === 'deny' &&
              sim.ufwState.rules.some((r) => r.includes('203.0.113.55') && r.includes('DENY'))
          ),
      },
    ],
  },
  // ==================== CCNA 200-301 (+3) ====================
  {
    id: 'ccna-basico-etherchannel-stp-trunk',
    title: 'CCNA 200-301 Básico: Trunks 802.1Q, EtherChannel LACP y PortFast',
    track: 'cloud-net',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    lpicObjective: 'CCNA 200-301',
    theory: {
      summary:
        'En conmutación L2 Cisco los enlaces troncales 802.1Q transportan múltiples VLANs (`switchport trunk`), LACP (`mode active`) agrega puertos físicos en un Port-Channel tolerante a fallos y `PortFast` acelera la convergencia STP en puertos de acceso.',
      keyCommands: [
        { cmd: 'iosctl "switchport trunk Gi0/1 allowed 10,20"', desc: 'Restringe VLANs permitidas en el trunk' },
        { cmd: 'iosctl "channel-group Po1 Gi0/1,Gi0/2 mode active"', desc: 'Crea EtherChannel LACP activo' },
        { cmd: 'iosctl "spanning-tree portfast Gi0/3"', desc: 'Activa PortFast en puerto de acceso' },
      ],
    },
    mission:
      'Configura el switch de acceso SW1: (1) crea VLAN `20` con nombre `Datos`; (2) configura `switchport trunk Gi0/1 allowed 10,20`; (3) agrupa `Gi0/1,Gi0/2` en EtherChannel LACP `Po1` (`mode active`); (4) habilita `spanning-tree portfast Gi0/3`.',
    objectives: [
      { id: 'ccna-vlan20', label: 'VLAN 20 (Datos) y trunk Gi0/1 con VLANs 10,20' },
      { id: 'ccna-lacp', label: 'EtherChannel Po1 en modo active (LACP)' },
      { id: 'ccna-pf', label: 'Spanning-Tree PortFast habilitado en Gi0/3' },
    ],
    hints: [
      'Ejecuta `iosctl "vlan 20 name Datos"` y `iosctl "switchport trunk Gi0/1 allowed 10,20"`.',
      'Ejecuta `iosctl "channel-group Po1 Gi0/1,Gi0/2 mode active"`.',
      'Ejecuta `iosctl "spanning-tree portfast Gi0/3"`.',
    ],
    linuxChecks: [
      {
        id: 'ccna-vlan20',
        label: 'VLAN 20 (Datos) y trunk Gi0/1 con VLANs 10,20',
        checkLinux: (sim) =>
          ok(
            'ccna-vlan20',
            'VLAN 20 (Datos) y trunk Gi0/1 con VLANs 10,20',
            sim.ciscoState.vlans.some((v) => v.id === 20 && v.name === 'Datos') &&
              (sim.ciscoState.trunks ?? []).some((t) => t.iface === 'Gi0/1' && t.allowedVlans.includes('10') && t.allowedVlans.includes('20'))
          ),
      },
      {
        id: 'ccna-lacp',
        label: 'EtherChannel Po1 en modo active (LACP)',
        checkLinux: (sim) =>
          ok(
            'ccna-lacp',
            'EtherChannel Po1 en modo active (LACP)',
            (sim.ciscoState.etherChannels ?? []).some((c) => c.group === 'Po1' && c.mode === 'active')
          ),
      },
      {
        id: 'ccna-pf',
        label: 'Spanning-Tree PortFast habilitado en Gi0/3',
        checkLinux: (sim) =>
          ok(
            'ccna-pf',
            'Spanning-Tree PortFast habilitado en Gi0/3',
            (sim.ciscoState.portfastPorts ?? []).includes('Gi0/3')
          ),
      },
    ],
  },
  {
    id: 'ccna-medio-ospf-hsrp-fhrp',
    title: 'CCNA 200-301 Intermedio: Enrutamiento OSPF, HSRP y DHCP Relay',
    track: 'cloud-net',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    lpicObjective: 'CCNA 200-301',
    theory: {
      summary:
        'Para eliminar puntos únicos de fallo en la puerta de enlace, HSRP provee una IP virtual compartida (`standby`), OSPF anuncia subredes dinámicamente con máscaras wildcard (`area 0`), e `ip helper-address` reenvía peticiones DHCP hacia servidores centralizados.',
      keyCommands: [
        { cmd: 'iosctl "router ospf 1 network 10.10.0.0 0.0.255.255 area 0"', desc: 'Anuncia red en OSPF Area 0' },
        { cmd: 'iosctl "standby 10 ip 10.10.10.1"', desc: 'Configura VIP HSRP en grupo 10' },
        { cmd: 'iosctl "ip helper-address 10.10.50.10"', desc: 'Habilita DHCP Relay' },
      ],
    },
    mission:
      'Configura el router de distribución: (1) anuncia `10.10.0.0` wildcard `0.0.255.255` en `router ospf 1` área `0` y define `router-id 1.1.1.1`; (2) configura HSRP grupo `10` con VIP `10.10.10.1` y prioridad `120`; (3) añade DHCP relay `ip helper-address 10.10.50.10`.',
    objectives: [
      { id: 'ccna-ospf', label: 'OSPF proceso 1 área 0 y router-id 1.1.1.1 configurados' },
      { id: 'ccna-hsrp', label: 'HSRP grupo 10 con VIP 10.10.10.1 y prioridad 120' },
      { id: 'ccna-relay', label: 'DHCP Relay ip helper-address 10.10.50.10 activo' },
    ],
    hints: [
      'Ejecuta `iosctl "router ospf 1 network 10.10.0.0 0.0.255.255 area 0"` y `iosctl "router-id 1.1.1.1"`.',
      'Ejecuta `iosctl "standby 10 ip 10.10.10.1"` y `iosctl "standby 10 priority 120"`.',
      'Ejecuta `iosctl "ip helper-address 10.10.50.10"`.',
    ],
    linuxChecks: [
      {
        id: 'ccna-ospf',
        label: 'OSPF proceso 1 área 0 y router-id 1.1.1.1 configurados',
        checkLinux: (sim) =>
          ok(
            'ccna-ospf',
            'OSPF proceso 1 área 0 y router-id 1.1.1.1 configurados',
            Boolean(
              sim.ciscoState.ospf &&
                sim.ciscoState.ospf.processId === 1 &&
                sim.ciscoState.ospf.area === 0 &&
                sim.ciscoState.ospf.routerId === '1.1.1.1' &&
                sim.ciscoState.ospf.networks.some((n) => n.includes('10.10.0.0'))
            )
          ),
      },
      {
        id: 'ccna-hsrp',
        label: 'HSRP grupo 10 con VIP 10.10.10.1 y prioridad 120',
        checkLinux: (sim) =>
          ok(
            'ccna-hsrp',
            'HSRP grupo 10 con VIP 10.10.10.1 y prioridad 120',
            (sim.ciscoState.hsrp ?? []).some((h) => h.group === 10 && h.vip === '10.10.10.1' && h.priority === 120)
          ),
      },
      {
        id: 'ccna-relay',
        label: 'DHCP Relay ip helper-address 10.10.50.10 activo',
        checkLinux: (sim) =>
          ok(
            'ccna-relay',
            'DHCP Relay ip helper-address 10.10.50.10 activo',
            (sim.ciscoState.helperAddresses ?? []).includes('10.10.50.10')
          ),
      },
    ],
  },
  {
    id: 'ccna-avanzado-nat-dhcp-dai',
    title: 'CCNA 200-301 Avanzado: PAT/NAT Overload, DHCP Snooping y DAI',
    track: 'cloud-net',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    lpicObjective: 'CCNA 200-301',
    theory: {
      summary:
        'Para proteger el borde LAN frente a suplantación DHCP Rogue y ARP Spoofing, se combinan `DHCP Snooping` (marcando solo uplinks legítimos como `trust`) y `Dynamic ARP Inspection (DAI)` junto con NAT Overload (PAT) para salida a Internet.',
      keyCommands: [
        { cmd: 'iosctl "ip nat inside source list 10 overload"', desc: 'Habilita PAT usando ACL 10' },
        { cmd: 'iosctl "ip dhcp snooping vlan 10,20"', desc: 'Activa DHCP Snooping en VLANs' },
        { cmd: 'iosctl "ip arp inspection vlan 10,20"', desc: 'Activa Dynamic ARP Inspection' },
      ],
    },
    mission:
      'Asegura la red corporativa: (1) define `access-list 10 permit 10.10.0.0 0.0.255.255` y activa `ip nat inside source list 10 overload`; (2) habilita DHCP Snooping en VLANs `10,20` marcando `Gi0/1` como puerto `trust`; (3) activa DAI (`ip arp inspection vlan 10,20`).',
    objectives: [
      { id: 'ccna-pat', label: 'ACL 10 y NAT/PAT Overload activos' },
      { id: 'ccna-snoop', label: 'DHCP Snooping en VLANs 10,20 con puerto Gi0/1 confiable' },
      { id: 'ccna-dai', label: 'Dynamic ARP Inspection activo en VLANs 10,20' },
    ],
    hints: [
      'Ejecuta `iosctl "access-list 10 permit 10.10.0.0 0.0.255.255"` e `iosctl "ip nat inside source list 10 overload"`.',
      'Ejecuta `iosctl "ip dhcp snooping vlan 10,20"` e `iosctl "ip dhcp snooping trust Gi0/1"`.',
      'Ejecuta `iosctl "ip arp inspection vlan 10,20"`.',
    ],
    linuxChecks: [
      {
        id: 'ccna-pat',
        label: 'ACL 10 y NAT/PAT Overload activos',
        checkLinux: (sim) =>
          ok(
            'ccna-pat',
            'ACL 10 y NAT/PAT Overload activos',
            sim.ciscoState.acls.some((a) => a.includes('10.10.0.0')) &&
              Boolean(sim.ciscoState.natOverload?.enabled && sim.ciscoState.natOverload.acl === '10')
          ),
      },
      {
        id: 'ccna-snoop',
        label: 'DHCP Snooping en VLANs 10,20 con puerto Gi0/1 confiable',
        checkLinux: (sim) =>
          ok(
            'ccna-snoop',
            'DHCP Snooping en VLANs 10,20 con puerto Gi0/1 confiable',
            (sim.ciscoState.dhcpSnoopingVlans ?? []).includes('10') &&
              (sim.ciscoState.dhcpSnoopingVlans ?? []).includes('20') &&
              (sim.ciscoState.dhcpTrustPorts ?? []).includes('Gi0/1')
          ),
      },
      {
        id: 'ccna-dai',
        label: 'Dynamic ARP Inspection activo en VLANs 10,20',
        checkLinux: (sim) =>
          ok(
            'ccna-dai',
            'Dynamic ARP Inspection activo en VLANs 10,20',
            (sim.ciscoState.arpInspectionVlans ?? []).includes('10') &&
              (sim.ciscoState.arpInspectionVlans ?? []).includes('20')
          ),
      },
    ],
  },
  // ==================== AZ-900 (+2) ====================
  {
    id: 'az900-basico-paas-webapp-policy',
    title: 'AZ-900 Básico: PaaS (App Service) y Gobernanza con Azure Policy',
    track: 'cloud-net',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 10,
    lpicObjective: 'AZ-900',
    theory: {
      summary:
        'En AZ-900 es fundamental distinguir IaaS (VMs) de PaaS (`Azure App Service`), donde el proveedor gestiona SO y runtime, junto con `Azure Policy` para garantizar cumplimiento normativo automático en grupos de recursos.',
      keyCommands: [
        { cmd: 'az webapp create -n <app> -g <rg> --plan <plan> --runtime PYTHON:3.11', desc: 'Despliega una aplicación web PaaS' },
        { cmd: 'az policy assignment create -n <pol> --scope <rg> --mode Indexed', desc: 'Asigna una directiva de gobernanza Azure Policy' },
      ],
    },
    mission:
      'Despliega un servicio PaaS gobernado: (1) crea el Resource Group `rg-paas-prod` en `westeurope` con `--tags entorno=prod`; (2) despliega la WebApp `app-portal-900` en `rg-paas-prod` usando el plan `plan-linux-b1` y `--runtime PYTHON:3.11`; (3) asigna la Azure Policy `require-tag-costcenter` sobre `--scope rg-paas-prod`.',
    objectives: [
      { id: 'az900-rg-paas', label: 'Resource Group rg-paas-prod creado con tag entorno=prod' },
      { id: 'az900-webapp', label: 'WebApp PaaS app-portal-900 creada en plan-linux-b1' },
      { id: 'az900-policy', label: 'Azure Policy require-tag-costcenter asignada a rg-paas-prod' },
    ],
    hints: [
      'Ejecuta `az group create -n rg-paas-prod -l westeurope --tags entorno=prod`.',
      'Ejecuta `az webapp create -n app-portal-900 -g rg-paas-prod --plan plan-linux-b1 --runtime PYTHON:3.11`.',
      'Ejecuta `az policy assignment create -n require-tag-costcenter --scope rg-paas-prod --mode Indexed`.',
    ],
    linuxChecks: [
      {
        id: 'az900-rg-paas',
        label: 'Resource Group rg-paas-prod creado con tag entorno=prod',
        checkLinux: (sim) =>
          ok(
            'az900-rg-paas',
            'Resource Group rg-paas-prod creado con tag entorno=prod',
            sim.azureState.groups.some((g) => g.name === 'rg-paas-prod' && g.tags.entorno === 'prod')
          ),
      },
      {
        id: 'az900-webapp',
        label: 'WebApp PaaS app-portal-900 creada en plan-linux-b1',
        checkLinux: (sim) =>
          ok(
            'az900-webapp',
            'WebApp PaaS app-portal-900 creada en plan-linux-b1',
            (sim.azureState.webapps ?? []).some(
              (w) => w.name === 'app-portal-900' && w.rg === 'rg-paas-prod' && w.plan === 'plan-linux-b1'
            )
          ),
      },
      {
        id: 'az900-policy',
        label: 'Azure Policy require-tag-costcenter asignada a rg-paas-prod',
        checkLinux: (sim) =>
          ok(
            'az900-policy',
            'Azure Policy require-tag-costcenter asignada a rg-paas-prod',
            (sim.azureState.policies ?? []).some((p) => p.name === 'require-tag-costcenter' && p.scope === 'rg-paas-prod')
          ),
      },
    ],
  },
  {
    id: 'az900-medio-costes-tags-presupuesto',
    title: 'AZ-900 Intermedio: Gestión de Costes FinOps, Etiquetas y Presupuestos',
    track: 'cloud-net',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    lpicObjective: 'AZ-900',
    theory: {
      summary:
        'Para controlar el gasto OpEx en la nube, AZ-900 combina `deallocate` (detener facturación de cómputo en VMs ociosas), etiquetas (`--tags costcenter=...`) para imputación de costes y presupuestos (`az consumption budget`) con alertas tempranas.',
      keyCommands: [
        { cmd: 'az vm deallocate -n <vm>', desc: 'Libera cómputo de una VM detenida para evitar cargos' },
        { cmd: 'az group create -n <rg> --tags costcenter=CC-402', desc: 'Etiqueta grupos para Cost Management' },
        { cmd: 'az consumption budget create -n <name> -g <rg> --amount <eur>', desc: 'Define presupuesto mensual con alerta' },
      ],
    },
    mission:
      'Optimiza los costes de la suscripción: (1) libera la VM ociosa `vm-dev-idle` para dejarla en estado `deallocated`; (2) crea el Resource Group `rg-finops` en `northeurope` etiquetado con `--tags costcenter=CC-402`; (3) establece el presupuesto `budget-mensual` de `250` sobre `rg-finops`.',
    objectives: [
      { id: 'finops-dealloc', label: 'VM ociosa vm-dev-idle liberada (deallocated)' },
      { id: 'finops-rg', label: 'Resource Group rg-finops con etiqueta costcenter=CC-402' },
      { id: 'finops-budget', label: 'Presupuesto budget-mensual de 250 configurado en rg-finops' },
    ],
    hints: [
      'Ejecuta `az vm deallocate -n vm-dev-idle`.',
      'Ejecuta `az group create -n rg-finops -l northeurope --tags costcenter=CC-402`.',
      'Ejecuta `az consumption budget create -n budget-mensual -g rg-finops --amount 250`.',
    ],
    setupLinux: (sim) => {
      sim.azureState.groups.push({ name: 'rg-dev', location: 'northeurope', tags: {} });
      sim.azureState.vms.push({ name: 'vm-dev-idle', rg: 'rg-dev', size: 'Standard_D4s_v3', state: 'running' });
    },
    linuxChecks: [
      {
        id: 'finops-dealloc',
        label: 'VM ociosa vm-dev-idle liberada (deallocated)',
        checkLinux: (sim) =>
          ok(
            'finops-dealloc',
            'VM ociosa vm-dev-idle liberada (deallocated)',
            sim.azureState.vms.some((v) => v.name === 'vm-dev-idle' && v.state === 'deallocated')
          ),
      },
      {
        id: 'finops-rg',
        label: 'Resource Group rg-finops con etiqueta costcenter=CC-402',
        checkLinux: (sim) =>
          ok(
            'finops-rg',
            'Resource Group rg-finops con etiqueta costcenter=CC-402',
            sim.azureState.groups.some((g) => g.name === 'rg-finops' && g.tags.costcenter === 'CC-402')
          ),
      },
      {
        id: 'finops-budget',
        label: 'Presupuesto budget-mensual de 250 configurado en rg-finops',
        checkLinux: (sim) =>
          ok(
            'finops-budget',
            'Presupuesto budget-mensual de 250 configurado en rg-finops',
            (sim.azureState.budgets ?? []).some((b) => b.name === 'budget-mensual' && b.rg === 'rg-finops' && b.amount === 250)
          ),
      },
    ],
  },
  // ==================== AZ-104 (+3) ====================
  {
    id: 'az104-medio-storage-sas-lifecycle',
    title: 'AZ-104 Intermedio: Storage GRS, Lifecycle Management y Tokens SAS',
    track: 'cloud-net',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    lpicObjective: 'AZ-104',
    theory: {
      summary:
        'En AZ-104 la administración de Storage Accounts incluye redundancia geográfica (`Standard_GRS`), contenedores Blob, políticas automáticas de ciclo de vida (`Cool`/`Archive`) y generación de firmas de acceso compartido (`SAS`) temporales.',
      keyCommands: [
        { cmd: 'az storage account create -n <st> -g <rg> --sku Standard_GRS', desc: 'Crea cuenta con replicación geo-redundante' },
        { cmd: 'az storage container create --account-name <st> -n <cont>', desc: 'Crea un contenedor Blob' },
        { cmd: 'az storage account lifecycle create --account-name <st> --cool-after 30 --archive-after 90', desc: 'Automatiza paso a Cool/Archive' },
      ],
    },
    mission:
      'Configura almacenamiento resiliente en `rg-storage`: (1) crea la cuenta `stcorpdata104` con SKU `Standard_GRS`; (2) crea el contenedor `backups` dentro de `stcorpdata104`; (3) crea la regla de lifecycle `rule-archive` pasando blobs a Cool tras `30` días y Archive tras `90` días; (4) genera un SAS de lectura y guárdalo en `/lab/az_sas_token.txt`.',
    objectives: [
      { id: 'az104-st', label: 'Storage stcorpdata104 (Standard_GRS) y contenedor backups creados' },
      { id: 'az104-lc', label: 'Regla lifecycle rule-archive (30d Cool / 90d Archive)' },
      { id: 'az104-sas', label: 'Token SAS generado en /lab/az_sas_token.txt' },
    ],
    hints: [
      'Ejecuta `az storage account create -n stcorpdata104 -g rg-storage --sku Standard_GRS` y `az storage container create --account-name stcorpdata104 -n backups`.',
      'Ejecuta `az storage account lifecycle create --account-name stcorpdata104 -n rule-archive --cool-after 30 --archive-after 90`.',
      'Ejecuta `az storage blob generate-sas --account-name stcorpdata104 --container-name backups --permissions r --expiry 2026-12-31 > /lab/az_sas_token.txt`.',
    ],
    setupLinux: (sim) => {
      sim.azureState.groups.push({ name: 'rg-storage', location: 'westeurope', tags: {} });
    },
    linuxChecks: [
      {
        id: 'az104-st',
        label: 'Storage stcorpdata104 (Standard_GRS) y contenedor backups creados',
        checkLinux: (sim) =>
          ok(
            'az104-st',
            'Storage stcorpdata104 (Standard_GRS) y contenedor backups creados',
            sim.azureState.storageAccounts.some((s) => s.name === 'stcorpdata104' && s.sku === 'Standard_GRS') &&
              (sim.azureState.containers ?? []).some((c) => c.account === 'stcorpdata104' && c.name === 'backups')
          ),
      },
      {
        id: 'az104-lc',
        label: 'Regla lifecycle rule-archive (30d Cool / 90d Archive)',
        checkLinux: (sim) =>
          ok(
            'az104-lc',
            'Regla lifecycle rule-archive (30d Cool / 90d Archive)',
            (sim.azureState.lifecycleRules ?? []).some(
              (r) => r.account === 'stcorpdata104' && r.name === 'rule-archive' && r.coolAfter === 30 && r.archiveAfter === 90
            )
          ),
      },
      {
        id: 'az104-sas',
        label: 'Token SAS generado en /lab/az_sas_token.txt',
        checkLinux: (sim) => {
          const sas = sim.readFile('/lab/az_sas_token.txt') ?? '';
          return ok(
            'az104-sas',
            'Token SAS generado en /lab/az_sas_token.txt',
            sas.includes('stcorpdata104') && sas.includes('sig=')
          );
        },
      },
    ],
  },
  {
    id: 'az104-avanzado-peering-private-dns',
    title: 'AZ-104 Avanzado: Topología Hub-Spoke, VNet Peering y Private DNS',
    track: 'cloud-net',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    lpicObjective: 'AZ-104',
    theory: {
      summary:
        'Las arquitecturas empresariales en Azure conectan VNets sin solapamiento mediante `VNet Peering` (`--allow-forwarded-traffic` para enrutar vía Hub NVA) y resuelven nombres internos con zonas `Azure Private DNS` vinculadas a las VNets.',
      keyCommands: [
        { cmd: 'az network vnet peering create -n <p> --vnet-name <src> --remote-vnet <dst> --allow-forwarded-traffic', desc: 'Enlaza VNets con Peering' },
        { cmd: 'az network private-dns zone create -n <dom> -g <rg>', desc: 'Crea una zona DNS privada' },
        { cmd: 'az network private-dns link vnet create -n <link> -g <rg> --zone-name <dom> --virtual-network <vnet>', desc: 'Vincula VNet a zona DNS privada' },
      ],
    },
    mission:
      'Construye la red Hub-and-Spoke en `rg-net`: (1) crea `vnet-hub` (`10.0.0.0/16`) y `vnet-spoke1` (`10.1.0.0/16`); (2) crea el peering `hub-to-spoke1` desde `vnet-hub` hacia `vnet-spoke1` con `--allow-forwarded-traffic`; (3) crea la zona Private DNS `corp.internal` y vincúlala a `vnet-hub`.',
    objectives: [
      { id: 'az104-vnets', label: 'VNets vnet-hub (10.0.0.0/16) y vnet-spoke1 (10.1.0.0/16) creadas' },
      { id: 'az104-peering', label: 'VNet Peering hub-to-spoke1 con allow-forwarded-traffic activo' },
      { id: 'az104-pdns', label: 'Zona Private DNS corp.internal vinculada a vnet-hub' },
    ],
    hints: [
      'Crea las redes con `az network vnet create -n vnet-hub -g rg-net --address-prefix 10.0.0.0/16` y `vnet-spoke1`.',
      'Conecta con `az network vnet peering create -n hub-to-spoke1 -g rg-net --vnet-name vnet-hub --remote-vnet vnet-spoke1 --allow-forwarded-traffic`.',
      'Ejecuta `az network private-dns zone create -n corp.internal -g rg-net` y `az network private-dns link vnet create -n link-hub -g rg-net --zone-name corp.internal --virtual-network vnet-hub`.',
    ],
    setupLinux: (sim) => {
      sim.azureState.groups.push({ name: 'rg-net', location: 'westeurope', tags: {} });
    },
    linuxChecks: [
      {
        id: 'az104-vnets',
        label: 'VNets vnet-hub (10.0.0.0/16) y vnet-spoke1 (10.1.0.0/16) creadas',
        checkLinux: (sim) =>
          ok(
            'az104-vnets',
            'VNets vnet-hub (10.0.0.0/16) y vnet-spoke1 (10.1.0.0/16) creadas',
            sim.azureState.vnets.some((v) => v.name === 'vnet-hub' && v.prefix === '10.0.0.0/16') &&
              sim.azureState.vnets.some((v) => v.name === 'vnet-spoke1' && v.prefix === '10.1.0.0/16')
          ),
      },
      {
        id: 'az104-peering',
        label: 'VNet Peering hub-to-spoke1 con allow-forwarded-traffic activo',
        checkLinux: (sim) =>
          ok(
            'az104-peering',
            'VNet Peering hub-to-spoke1 con allow-forwarded-traffic activo',
            (sim.azureState.peerings ?? []).some(
              (p) => p.name === 'hub-to-spoke1' && p.vnet === 'vnet-hub' && p.remoteVnet === 'vnet-spoke1' && p.allowForwarded
            )
          ),
      },
      {
        id: 'az104-pdns',
        label: 'Zona Private DNS corp.internal vinculada a vnet-hub',
        checkLinux: (sim) =>
          ok(
            'az104-pdns',
            'Zona Private DNS corp.internal vinculada a vnet-hub',
            (sim.azureState.privateDnsZones ?? []).some((z) => z.name === 'corp.internal' && z.links.includes('vnet-hub'))
          ),
      },
    ],
  },
  {
    id: 'az104-avanzado-backup-monitor-kv',
    title: 'AZ-104 Avanzado: Recovery Services Vault, Azure Backup y Key Vault',
    track: 'cloud-net',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 14,
    lpicObjective: 'AZ-104',
    theory: {
      summary:
        'Para proteger la continuidad de negocio y secretos en Azure se emplean `Recovery Services Vaults` (copias de seguridad programadas de VMs) y `Azure Key Vault` (almacenamiento cifrado de cadenas de conexión y claves).',
      keyCommands: [
        { cmd: 'az backup vault create -n <vault> -g <rg>', desc: 'Crea Recovery Services Vault' },
        { cmd: 'az backup protection enable-for-vm -n <vault> -g <rg> --vm <vm> --policy <pol>', desc: 'Protege una VM con política de backup' },
        { cmd: 'az keyvault create / az keyvault secret set', desc: 'Gestiona almacenes de secretos Key Vault' },
      ],
    },
    mission:
      'Protege la base de datos crítica `vm-db-prod` en `rg-ops`: (1) crea el vault `rsv-prod` y habilita la protección de backup para `vm-db-prod` usando la política `DailyBackup`; (2) crea el Key Vault `kv-prod-104` y guarda el secreto `DbConnString` con valor `"Server=10.0.2.5;Encrypt=True"`.',
    objectives: [
      { id: 'az104-rsv', label: 'Recovery Services Vault rsv-prod y backup DailyBackup para vm-db-prod' },
      { id: 'az104-kv', label: 'Key Vault kv-prod-104 con secreto DbConnString almacenado' },
    ],
    hints: [
      'Ejecuta `az backup vault create -n rsv-prod -g rg-ops` y `az backup protection enable-for-vm -n rsv-prod -g rg-ops --vm vm-db-prod --policy DailyBackup`.',
      'Ejecuta `az keyvault create -n kv-prod-104 -g rg-ops` y `az keyvault secret set --vault-name kv-prod-104 --name DbConnString --value "Server=10.0.2.5;Encrypt=True"`.',
    ],
    setupLinux: (sim) => {
      sim.azureState.groups.push({ name: 'rg-ops', location: 'westeurope', tags: {} });
      sim.azureState.vms.push({ name: 'vm-db-prod', rg: 'rg-ops', size: 'Standard_E4s_v3', state: 'running' });
    },
    linuxChecks: [
      {
        id: 'az104-rsv',
        label: 'Recovery Services Vault rsv-prod y backup DailyBackup para vm-db-prod',
        checkLinux: (sim) =>
          ok(
            'az104-rsv',
            'Recovery Services Vault rsv-prod y backup DailyBackup para vm-db-prod',
            (sim.azureState.backupVaults ?? []).some(
              (v) => v.name === 'rsv-prod' && v.protectedVms.some((p) => p.vm === 'vm-db-prod' && p.policy === 'DailyBackup')
            )
          ),
      },
      {
        id: 'az104-kv',
        label: 'Key Vault kv-prod-104 con secreto DbConnString almacenado',
        checkLinux: (sim) =>
          ok(
            'az104-kv',
            'Key Vault kv-prod-104 con secreto DbConnString almacenado',
            (sim.azureState.keyVaults ?? []).some(
              (k) => k.name === 'kv-prod-104' && (k.secrets.DbConnString ?? '').includes('Encrypt=True')
            )
          ),
      },
    ],
  },
  // ==================== AWS SAA-C03 (+3) ====================
  {
    id: 'aws-saa-basico-s3-seguridad-versionado',
    title: 'AWS SAA-C03 Básico: Seguridad S3, Versionado y Cifrado KMS',
    track: 'cloud-net',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    lpicObjective: 'AWS SAA-C03',
    theory: {
      summary:
        'En AWS Solutions Architect Associate proteger datos en reposo en S3 exige combinar `Block Public Access`, `Bucket Versioning` frente a borrados accidentales y cifrado obligatorio en servidor (`aws:kms` / `AES256`).',
      keyCommands: [
        { cmd: 'aws s3api put-bucket-versioning --bucket <b> --status Enabled', desc: 'Activa el versionado S3' },
        { cmd: 'aws s3api put-public-access-block --bucket <b> --block-public-acls', desc: 'Bloquea todo acceso público S3' },
        { cmd: 'aws s3api put-bucket-encryption --bucket <b> --sse-algorithm aws:kms', desc: 'Habilita cifrado KMS por defecto' },
      ],
    },
    mission:
      'Endurece el almacenamiento de logs de auditoría: (1) crea el bucket `s3://corp-audit-logs`; (2) habilita el versionado (`Enabled`); (3) activa el bloqueo de acceso público (`put-public-access-block`); (4) configura el cifrado por defecto con algoritmo `aws:kms`.',
    objectives: [
      { id: 'aws-s3-mk', label: 'Bucket corp-audit-logs creado con versionado Enabled' },
      { id: 'aws-s3-priv', label: 'Bloqueo de acceso público (BlockPublicAccess) habilitado' },
      { id: 'aws-s3-kms', label: 'Cifrado por defecto aws:kms configurado en corp-audit-logs' },
    ],
    hints: [
      'Ejecuta `aws s3 mb s3://corp-audit-logs` y `aws s3api put-bucket-versioning --bucket corp-audit-logs --status Enabled`.',
      'Ejecuta `aws s3api put-public-access-block --bucket corp-audit-logs --block-public-acls`.',
      'Ejecuta `aws s3api put-bucket-encryption --bucket corp-audit-logs --sse-algorithm aws:kms`.',
    ],
    linuxChecks: [
      {
        id: 'aws-s3-mk',
        label: 'Bucket corp-audit-logs creado con versionado Enabled',
        checkLinux: (sim) =>
          ok(
            'aws-s3-mk',
            'Bucket corp-audit-logs creado con versionado Enabled',
            sim.awsState.buckets['corp-audit-logs'] !== undefined &&
              sim.awsState.bucketSettings?.['corp-audit-logs']?.versioning === true
          ),
      },
      {
        id: 'aws-s3-priv',
        label: 'Bloqueo de acceso público (BlockPublicAccess) habilitado',
        checkLinux: (sim) =>
          ok(
            'aws-s3-priv',
            'Bloqueo de acceso público (BlockPublicAccess) habilitado',
            sim.awsState.bucketSettings?.['corp-audit-logs']?.blockPublicAccess === true
          ),
      },
      {
        id: 'aws-s3-kms',
        label: 'Cifrado por defecto aws:kms configurado en corp-audit-logs',
        checkLinux: (sim) =>
          ok(
            'aws-s3-kms',
            'Cifrado por defecto aws:kms configurado en corp-audit-logs',
            sim.awsState.bucketSettings?.['corp-audit-logs']?.encryption === 'aws:kms'
          ),
      },
    ],
  },
  {
    id: 'aws-saa-medio-desacoplamiento-sns-sqs',
    title: 'AWS SAA-C03 Intermedio: Arquitectura Desacoplada Fan-Out SNS + SQS + DLQ',
    track: 'cloud-net',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    lpicObjective: 'AWS SAA-C03',
    theory: {
      summary:
        'Un patrón clásico de AWS SAA-C03 para tolerancia a picos de tráfico desacopla productores con `Amazon SNS` (pub/sub fan-out) suscribiendo colas `Amazon SQS` respaldadas por una `Dead-Letter Queue (DLQ)` para mensajes fallidos.',
      keyCommands: [
        { cmd: 'aws sns create-topic --name <topic>', desc: 'Crea un topic SNS pub/sub' },
        { cmd: 'aws sqs create-queue --queue-name <q> [--dlq <dlq> --max-receive-count 3]', desc: 'Crea cola SQS con Dead-Letter Queue' },
        { cmd: 'aws sns subscribe --topic <t> --protocol sqs --endpoint <q>', desc: 'Suscribe cola SQS al topic SNS' },
      ],
    },
    mission:
      'Diseña la arquitectura fan-out de pedidos: (1) crea el topic SNS `orders-events`; (2) crea la Dead-Letter Queue `orders-dlq` y la cola principal `orders-worker-q` vinculada a `orders-dlq` con `--max-receive-count 3`; (3) suscribe `orders-worker-q` (`--protocol sqs`) al topic `orders-events`.',
    objectives: [
      { id: 'aws-sns', label: 'Topic SNS orders-events creado y suscrito a orders-worker-q' },
      { id: 'aws-sqs', label: 'Colas orders-dlq y orders-worker-q (DLQ + max-receive-count=3) creadas' },
    ],
    hints: [
      'Ejecuta `aws sns create-topic --name orders-events`.',
      'Ejecuta `aws sqs create-queue --queue-name orders-dlq` y `aws sqs create-queue --queue-name orders-worker-q --dlq orders-dlq --max-receive-count 3`.',
      'Ejecuta `aws sns subscribe --topic orders-events --protocol sqs --endpoint orders-worker-q`.',
    ],
    linuxChecks: [
      {
        id: 'aws-sns',
        label: 'Topic SNS orders-events creado y suscrito a orders-worker-q',
        checkLinux: (sim) =>
          ok(
            'aws-sns',
            'Topic SNS orders-events creado y suscrito a orders-worker-q',
            (sim.awsState.snsTopics ?? []).some(
              (t) =>
                t.name === 'orders-events' &&
                t.subscriptions.some((s) => s.protocol === 'sqs' && s.endpoint === 'orders-worker-q')
            )
          ),
      },
      {
        id: 'aws-sqs',
        label: 'Colas orders-dlq y orders-worker-q (DLQ + max-receive-count=3) creadas',
        checkLinux: (sim) =>
          ok(
            'aws-sqs',
            'Colas orders-dlq y orders-worker-q (DLQ + max-receive-count=3) creadas',
            (sim.awsState.sqsQueues ?? []).some((q) => q.name === 'orders-dlq') &&
              (sim.awsState.sqsQueues ?? []).some(
                (q) => q.name === 'orders-worker-q' && q.dlq === 'orders-dlq' && q.maxReceiveCount === 3
              )
          ),
      },
    ],
  },
  {
    id: 'aws-saa-avanzado-rds-multiaz-endpoint-secrets',
    title: 'AWS SAA-C03 Avanzado: RDS Multi-AZ, VPC Gateway Endpoint y Secrets Manager',
    track: 'cloud-net',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    lpicObjective: 'AWS SAA-C03',
    theory: {
      summary:
        'Para alta disponibilidad y tráfico privado sin salir a Internet en AWS se despliega `RDS Multi-AZ` (réplica síncrona con failover automático), `VPC Gateway Endpoints` hacia S3 y `AWS Secrets Manager` para gestión/rotación automática de credenciales.',
      keyCommands: [
        { cmd: 'aws rds create-db-instance --db-instance-identifier <id> --engine postgres --multi-az', desc: 'Despliega RDS Multi-AZ' },
        { cmd: 'aws ec2 create-vpc-endpoint --vpc-id <vpc> --service-name com.amazonaws.eu-west-1.s3 --endpoint-type Gateway', desc: 'Enruta tráfico S3 privado vía VPC Endpoint' },
        { cmd: 'aws secretsmanager create-secret --name <name> --secret-string <json>', desc: 'Almacena secreto rotacional en Secrets Manager' },
      ],
    },
    mission:
      'Implementa la capa de datos segura y privada: (1) crea la instancia RDS `db-core-prod` con motor `postgres` y `--multi-az`; (2) crea un VPC Endpoint `Gateway` en `vpc-prod01` hacia `com.amazonaws.eu-west-1.s3`; (3) guarda el secreto `prod/db/credentials` en Secrets Manager.',
    objectives: [
      { id: 'aws-rds', label: 'RDS PostgreSQL db-core-prod desplegado en modo Multi-AZ' },
      { id: 'aws-vpce', label: 'VPC Endpoint Gateway privado a S3 creado en vpc-prod01' },
      { id: 'aws-sec', label: 'Secreto prod/db/credentials registrado en Secrets Manager' },
    ],
    hints: [
      'Ejecuta `aws rds create-db-instance --db-instance-identifier db-core-prod --engine postgres --multi-az`.',
      'Ejecuta `aws ec2 create-vpc-endpoint --vpc-id vpc-prod01 --service-name com.amazonaws.eu-west-1.s3 --endpoint-type Gateway`.',
      'Ejecuta `aws secretsmanager create-secret --name prod/db/credentials --secret-string "{\\"user\\":\\"app\\"}"`.',
    ],
    linuxChecks: [
      {
        id: 'aws-rds',
        label: 'RDS PostgreSQL db-core-prod desplegado en modo Multi-AZ',
        checkLinux: (sim) =>
          ok(
            'aws-rds',
            'RDS PostgreSQL db-core-prod desplegado en modo Multi-AZ',
            (sim.awsState.rdsInstances ?? []).some(
              (db) => db.id === 'db-core-prod' && db.engine === 'postgres' && db.multiAz
            )
          ),
      },
      {
        id: 'aws-vpce',
        label: 'VPC Endpoint Gateway privado a S3 creado en vpc-prod01',
        checkLinux: (sim) =>
          ok(
            'aws-vpce',
            'VPC Endpoint Gateway privado a S3 creado en vpc-prod01',
            (sim.awsState.vpcEndpoints ?? []).some(
              (ep) => ep.vpcId === 'vpc-prod01' && ep.serviceName.endsWith('.s3') && ep.type === 'Gateway'
            )
          ),
      },
      {
        id: 'aws-sec',
        label: 'Secreto prod/db/credentials registrado en Secrets Manager',
        checkLinux: (sim) =>
          ok(
            'aws-sec',
            'Secreto prod/db/credentials registrado en Secrets Manager',
            (sim.awsState.secrets ?? []).some((s) => s.name === 'prod/db/credentials')
          ),
      },
    ],
  },
  // ==================== CompTIA Security+ SY0-701 (+2) ====================
  {
    id: 'secplus-basico-cripto-pki-hashes',
    title: 'Security+ SY0-701 Básico: Integridad SHA-256 y Certificados X.509 (PKI)',
    track: 'cloud-net',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    lpicObjective: 'Security+ SY0-701',
    theory: {
      summary:
        'En Security+ SY0-701 la verificación de hashes (`sha256sum`) detecta alteraciones en artefactos descargados y `OpenSSL X.509` permite auditar fechas de caducidad (`Not After`) y emitir certificados autofirmados para entornos internos.',
      keyCommands: [
        { cmd: 'sha256sum <archivo>', desc: 'Calcula el resumen criptográfico SHA-256' },
        { cmd: 'openssl x509 -in <cert.pem>', desc: 'Inspecciona Subject y vigencia de un certificado' },
        { cmd: 'openssl req -x509 -subj /CN=portal.corp.local -out <cert.pem>', desc: 'Genera un certificado X.509' },
      ],
    },
    mission:
      'Audita los artefactos criptográficos de `/lab`: (1) compara `sha256sum /lab/binario.tar.gz` frente al hash esperado en `/lab/binario.sha256` y deja constancia en `/lab/cripto_audit.txt` escribiendo `MISMATCH` junto al CN del certificado caducado `/lab/certs/expired.pem` (visible con `openssl x509 -in /lab/certs/expired.pem`); (2) emite un nuevo certificado en `/lab/certs/server.pem` con `CN=portal.corp.local`.',
    objectives: [
      { id: 'sec-sha', label: 'Hash discrepante detectado y auditado en /lab/cripto_audit.txt' },
      { id: 'sec-exp', label: 'Certificado caducado legacy.corp.local registrado en cripto_audit.txt' },
      { id: 'sec-newcert', label: 'Nuevo certificado /lab/certs/server.pem emitido con CN=portal.corp.local' },
    ],
    hints: [
      'Compara `sha256sum /lab/binario.tar.gz` y `cat /lab/binario.sha256`; inspecciona `openssl x509 -in /lab/certs/expired.pem`.',
      'Guarda el veredicto en `/lab/cripto_audit.txt` incluyendo las palabras `MISMATCH` y `legacy.corp.local`.',
      'Emite el nuevo certificado con `openssl req -x509 -nodes -days 365 -subj /CN=portal.corp.local -out /lab/certs/server.pem`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/certs');
      sim.writeFile('/lab/binario.tar.gz', 'payload-alterado-en-transito\n');
      sim.writeFile('/lab/binario.sha256', '000000000000000000000000000000000000000000000000000000000000dead  /lab/binario.tar.gz\n');
      sim.writeFile(
        '/lab/certs/expired.pem',
        '-----BEGIN CERTIFICATE-----\nSubject: CN = legacy.corp.local\nNot Before: Jan  1 00:00:00 2022 GMT\nNot After: Jan  1 00:00:00 2024 GMT\n-----END CERTIFICATE-----\n'
      );
    },
    linuxChecks: [
      {
        id: 'sec-sha',
        label: 'Hash discrepante detectado y auditado en /lab/cripto_audit.txt',
        checkLinux: (sim) => {
          const audit = sim.readFile('/lab/cripto_audit.txt') ?? '';
          return ok(
            'sec-sha',
            'Hash discrepante detectado y auditado en /lab/cripto_audit.txt',
            /MISMATCH/i.test(audit)
          );
        },
      },
      {
        id: 'sec-exp',
        label: 'Certificado caducado legacy.corp.local registrado en cripto_audit.txt',
        checkLinux: (sim) => {
          const audit = sim.readFile('/lab/cripto_audit.txt') ?? '';
          return ok(
            'sec-exp',
            'Certificado caducado legacy.corp.local registrado en cripto_audit.txt',
            audit.includes('legacy.corp.local')
          );
        },
      },
      {
        id: 'sec-newcert',
        label: 'Nuevo certificado /lab/certs/server.pem emitido con CN=portal.corp.local',
        checkLinux: (sim) => {
          const cert = sim.readFile('/lab/certs/server.pem') ?? '';
          return ok(
            'sec-newcert',
            'Nuevo certificado /lab/certs/server.pem emitido con CN=portal.corp.local',
            cert.includes('BEGIN CERTIFICATE') && cert.includes('portal.corp.local')
          );
        },
      },
    ],
  },
  {
    id: 'secplus-avanzado-email-dns-siem-triage',
    title: 'Security+ SY0-701 Avanzado: Auditoría SPF/DMARC y Triage SIEM de Fuerza Bruta',
    track: 'cloud-net',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    lpicObjective: 'Security+ SY0-701',
    theory: {
      summary:
        'Para mitigar suplantación de correo (spoofing/phishing) se auditan registros DNS `TXT` (`SPF` y `_dmarc`), mientras que en el SOC se correlacionan fallos repetidos en `/var/log/auth.log` para contener IPs atacantes en el firewall.',
      keyCommands: [
        { cmd: 'dig corp.local TXT / dig _dmarc.corp.local TXT', desc: 'Consulta registros TXT SPF y DMARC' },
        { cmd: 'grep "Failed password" /var/log/auth.log', desc: 'Extrae intentos de fuerza bruta SSH' },
        { cmd: 'ufw deny from <IP>', desc: 'Contiene IP atacante en el perímetro' },
      ],
    },
    mission:
      'Responde a una alerta combinada de correo y acceso: (1) consulta `dig corp.local TXT` y `dig _dmarc.corp.local TXT` y detecta la debilidad DMARC (`p=none`); (2) analiza `/var/log/auth.log` para hallar la IP con múltiples fallos SSH; (3) bloquea esa IP con `ufw enable` + `ufw deny from <IP>` y guarda en `/lab/siem_triage.txt` la IP atacante y el riesgo `p=none`.',
    objectives: [
      { id: 'siem-txt', label: 'IP atacante 198.51.100.77 y política p=none documentadas en /lab/siem_triage.txt' },
      { id: 'siem-ufw', label: 'Firewall UFW habilitado bloqueando 198.51.100.77' },
    ],
    hints: [
      'Ejecuta `dig _dmarc.corp.local TXT` para comprobar la política DMARC (`p=none`).',
      'Busca en `/var/log/auth.log` la IP con múltiples `Failed password` (`198.51.100.77`).',
      'Ejecuta `ufw enable` y `ufw deny from 198.51.100.77`, y escribe `198.51.100.77` y `p=none` en `/lab/siem_triage.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/etc/bind');
      sim.writeFile(
        '/etc/bind/txt-records',
        'corp.local "v=spf1 ip4:172.28.0.10 ~all"\n_dmarc.corp.local "v=DMARC1; p=none; rua=mailto:soc@corp.local"\n'
      );
      sim.ensureDir('/var/log');
      sim.writeFile(
        '/var/log/auth.log',
        [
          'Dec 16 10:01:12 bastion sshd[201]: Failed password for admin from 198.51.100.77 port 44120 ssh2',
          'Dec 16 10:01:14 bastion sshd[201]: Failed password for root from 198.51.100.77 port 44121 ssh2',
          'Dec 16 10:01:16 bastion sshd[201]: Failed password for deploy from 198.51.100.77 port 44122 ssh2',
          'Dec 16 10:05:01 bastion sshd[210]: Accepted publickey for ops from 10.0.0.15 port 52010 ssh2',
        ].join('\n') + '\n'
      );
    },
    linuxChecks: [
      {
        id: 'siem-txt',
        label: 'IP atacante 198.51.100.77 y política p=none documentadas en /lab/siem_triage.txt',
        checkLinux: (sim) => {
          const rep = sim.readFile('/lab/siem_triage.txt') ?? '';
          return ok(
            'siem-txt',
            'IP atacante 198.51.100.77 y política p=none documentadas en /lab/siem_triage.txt',
            rep.includes('198.51.100.77') && rep.includes('p=none')
          );
        },
      },
      {
        id: 'siem-ufw',
        label: 'Firewall UFW habilitado bloqueando 198.51.100.77',
        checkLinux: (sim) =>
          ok(
            'siem-ufw',
            'Firewall UFW habilitado bloqueando 198.51.100.77',
            sim.ufwState.enabled && sim.ufwState.rules.some((r) => r.includes('198.51.100.77') && r.includes('DENY'))
          ),
      },
    ],
  },
];
