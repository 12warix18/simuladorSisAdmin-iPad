export interface CheatSheetEntry {
  cmd: string;
  title: string;
  desc: string;
  env: 'linux' | 'windows';
}

export interface CertCheatSheetGroup {
  cert: string;
  badgeColor: string;
  items: CheatSheetEntry[];
}

export const CERT_CHEAT_SHEETS: CertCheatSheetGroup[] = [
  {
    cert: 'LPIC-1/2',
    badgeColor: 'text-sky-300',
    items: [
      { cmd: 'uname -a && uptime', title: 'Kernel y carga del sistema', desc: 'Versión de kernel Linux, arquitectura y load average.', env: 'linux' },
      { cmd: 'ss -tulpn', title: 'Sockets y puertos escuchando', desc: 'Lista puertos TCP/UDP activos y procesos asociados.', env: 'linux' },
      { cmd: 'ip a && ip route', title: 'Interfaces y rutas IPv4', desc: 'Comprueba IPs asignadas y puerta de enlace por defecto.', env: 'linux' },
      { cmd: 'df -h && free -m', title: 'Uso de disco y RAM', desc: 'Inspecciona sistemas de archivos montados y memoria disponible.', env: 'linux' },
    ],
  },
  {
    cert: 'LPIC-3',
    badgeColor: 'text-amber-300',
    items: [
      { cmd: 'ipa user-find', title: 'Usuarios en FreeIPA', desc: 'Consulta las identidades Kerberos/LDAP activas en el dominio.', env: 'linux' },
      { cmd: 'nft list ruleset', title: 'Reglas nftables activas', desc: 'Inspecciona tablas, cadenas y reglas de firewall.', env: 'linux' },
      { cmd: 'virsh list --all', title: 'Dominios KVM libvirt', desc: 'Muestra todas las máquinas virtuales y su estado.', env: 'linux' },
      { cmd: 'ceph -s', title: 'Estado de clúster Ceph', desc: 'Verifica salud del clúster, monitores, OSDs y pools.', env: 'linux' },
    ],
  },
  {
    cert: 'RHCSA',
    badgeColor: 'text-emerald-300',
    items: [
      { cmd: 'firewall-cmd --list-all', title: 'Zona activa firewalld', desc: 'Muestra servicios y puertos abiertos en runtime.', env: 'linux' },
      { cmd: 'getenforce', title: 'Modo SELinux actual', desc: 'Comprueba si SELinux está en Enforcing, Permissive o Disabled.', env: 'linux' },
      { cmd: 'tuned-adm active', title: 'Perfil Tuned activo', desc: 'Consulta el perfil de rendimiento del kernel.', env: 'linux' },
      { cmd: 'chronyc sources', title: 'Fuentes horarias NTP', desc: 'Verifica sincronización con servidores Chrony.', env: 'linux' },
    ],
  },
  {
    cert: 'Kubernetes',
    badgeColor: 'text-cyan-300',
    items: [
      { cmd: 'kubectl get nodes', title: 'Nodos del clúster', desc: 'Comprueba estado Ready y versión de control-plane y workers.', env: 'linux' },
      { cmd: 'kubectl get pods -A', title: 'Pods en todos los namespaces', desc: 'Lista estado e imagen de cada Pod del clúster.', env: 'linux' },
      { cmd: 'helm list', title: 'Releases Helm desplegadas', desc: 'Muestra charts instalados y su número de revisión.', env: 'linux' },
      { cmd: 'etcdctl endpoint health', title: 'Salud de etcd', desc: 'Verifica disponibilidad de la base clave-valor del clúster.', env: 'linux' },
    ],
  },
  {
    cert: 'Terraform & Ansible',
    badgeColor: 'text-teal-300',
    items: [
      { cmd: 'terraform init', title: 'Inicializar Terraform', desc: 'Prepara providers y backend del directorio IaC.', env: 'linux' },
      { cmd: 'terraform state list', title: 'Recursos en Terraform State', desc: 'Lista la infraestructura gestionada actualmente.', env: 'linux' },
      { cmd: 'ansible all -m ping', title: 'Ping SSH de Ansible', desc: 'Comprueba conectividad y Python sobre el inventario remoto.', env: 'linux' },
    ],
  },
  {
    cert: 'Windows / MD-102',
    badgeColor: 'text-indigo-300',
    items: [
      { cmd: 'Test-DeviceCompliance', title: 'Cumplimiento Intune MD-102', desc: 'Evalúa Defender RTP, BitLocker C: y Firewall en un comando.', env: 'windows' },
      { cmd: 'Get-WindowsAutopilotInfo', title: 'Hardware Hash Autopilot', desc: 'Extrae Serial Number, Product ID y Hardware Hash CSV.', env: 'windows' },
      { cmd: 'Get-MpComputerStatus', title: 'Estado Microsoft Defender', desc: 'Verifica protección en tiempo real y antivirus.', env: 'windows' },
      { cmd: 'Get-BitLockerVolume', title: 'Cifrado BitLocker', desc: 'Consulta ProtectionStatus y porcentaje cifrado por volumen.', env: 'windows' },
    ],
  },
  {
    cert: 'CCNA',
    badgeColor: 'text-sky-300',
    items: [
      { cmd: 'ipcalc 192.168.10.75/27', title: 'Calculadora IPv4/CIDR', desc: 'Calcula red, máscara, wildcard, hosts y broadcast.', env: 'linux' },
      { cmd: 'iosctl "show ip route"', title: 'Tabla de rutas Cisco IOS', desc: 'Inspecciona rutas conectadas, estáticas y OSPF.', env: 'linux' },
      { cmd: 'iosctl "show vlan brief"', title: 'VLANs configuradas', desc: 'Muestra VLANs activas y puertos asociados.', env: 'linux' },
    ],
  },
  {
    cert: 'Azure',
    badgeColor: 'text-blue-300',
    items: [
      { cmd: 'az group list', title: 'Resource Groups', desc: 'Lista los grupos de recursos y sus etiquetas.', env: 'linux' },
      { cmd: 'az vm list', title: 'Máquinas Virtuales Azure', desc: 'Consulta tamaño y estado running/deallocated.', env: 'linux' },
      { cmd: 'az network vnet list', title: 'Redes Virtuales VNet', desc: 'Muestra prefijos CIDR y subredes configuradas.', env: 'linux' },
    ],
  },
  {
    cert: 'AWS',
    badgeColor: 'text-orange-300',
    items: [
      { cmd: 'aws sts get-caller-identity', title: 'Identidad STS actual', desc: 'Verifica cuenta AWS y ARN de la sesión activa.', env: 'linux' },
      { cmd: 'aws s3 ls', title: 'Listar buckets S3', desc: 'Enumera los buckets S3 configurados en la cuenta.', env: 'linux' },
      { cmd: 'aws ec2 describe-instances', title: 'Instancias EC2', desc: 'Muestra ID, tipo y estado de las instancias EC2.', env: 'linux' },
    ],
  },
  {
    cert: 'Security+',
    badgeColor: 'text-rose-300',
    items: [
      { cmd: 'dig _dmarc.corp.local TXT', title: 'Registro DMARC DNS', desc: 'Inspecciona políticas SPF/DMARC frente a spoofing.', env: 'linux' },
      { cmd: 'aide --check', title: 'Verificación FIM AIDE', desc: 'Detecta archivos modificados, añadidos o eliminados.', env: 'linux' },
      { cmd: 'openssl version', title: 'OpenSSL TLS Toolkit', desc: 'Verifica versión disponible para x509, dgst y req.', env: 'linux' },
    ],
  },
  {
    cert: 'GCP & SRE',
    badgeColor: 'text-violet-300',
    items: [
      { cmd: 'gcloud compute instances list', title: 'Instancias Compute Engine', desc: 'Lista VMs activas en el proyecto GCP actual.', env: 'linux' },
      { cmd: 'psql -c "\\dt"', title: 'Tablas PostgreSQL', desc: 'Lista las tablas existentes en la base de datos SRE.', env: 'linux' },
      { cmd: 'redis-cli PING', title: 'Healthcheck Redis', desc: 'Comprueba respuesta inmediata PONG del servidor caché.', env: 'linux' },
    ],
  },
];
