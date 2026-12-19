export interface PbqMatchingChallenge {
  id: string;
  kind: 'matching';
  cert: string;
  title: string;
  instructions: string;
  pairs: Array<{ id: string; left: string; expectedRight: string }>;
  rightOptions: string[];
  explanation: string;
}

export interface PbqOrderingChallenge {
  id: string;
  kind: 'ordering';
  cert: string;
  title: string;
  instructions: string;
  correctOrder: string[];
  initialOrder: string[];
  explanation: string;
}

export interface PbqFirewallChallenge {
  id: string;
  kind: 'firewall';
  cert: string;
  title: string;
  instructions: string;
  rules: Array<{
    id: string;
    label: string;
    source: string;
    dest: string;
    port: string;
    expectedAction: 'Allow' | 'Deny';
  }>;
  explanation: string;
}

export interface PbqConfigTableChallenge {
  id: string;
  kind: 'config-table';
  cert: string;
  title: string;
  instructions: string;
  rows: Array<{
    id: string;
    prompt: string;
    options: string[];
    expected: string;
  }>;
  explanation: string;
}

export type PbqChallenge =
  | PbqMatchingChallenge
  | PbqOrderingChallenge
  | PbqFirewallChallenge
  | PbqConfigTableChallenge;

export interface PbqGradeDetail {
  label: string;
  correct: boolean;
  expected: string;
}

export interface PbqGradeResult {
  passed: boolean;
  score: number;
  total: number;
  details: PbqGradeDetail[];
}

export const PBQ_CHALLENGES: PbqChallenge[] = [
  {
    id: 'pbq-ports-protocols',
    kind: 'matching',
    cert: 'Security+ / CCNA',
    title: 'PBQ 1 · Correspondencia de Puertos y Protocolos Seguros',
    instructions: 'Asocia cada protocolo o servicio corporativo con su puerto estándar correcto.',
    pairs: [
      { id: 'p-ssh', left: 'SSH / SCP / SFTP', expectedRight: 'TCP 22' },
      { id: 'p-ldaps', left: 'LDAPS (LDAP sobre TLS)', expectedRight: 'TCP 636' },
      { id: 'p-rdp', left: 'Microsoft RDP', expectedRight: 'TCP 3389' },
      { id: 'p-wg', left: 'WireGuard VPN', expectedRight: 'UDP 51820' },
      { id: 'p-snmp', left: 'SNMPv3 Monitorización', expectedRight: 'UDP 161' },
    ],
    rightOptions: ['TCP 22', 'UDP 161', 'TCP 636', 'TCP 3389', 'UDP 51820', 'TCP 445'],
    explanation: 'SSH usa TCP 22, LDAPS TCP 636, RDP TCP 3389, SNMP consultas UDP 161 y WireGuard UDP 51820.',
  },
  {
    id: 'pbq-cloud-equivalents',
    kind: 'matching',
    cert: 'Azure / AWS / GCP',
    title: 'PBQ 2 · Equivalencias Multi-Cloud (AWS vs Azure vs GCP)',
    instructions: 'Relaciona cada capacidad de Azure o GCP con su servicio equivalente exacto en AWS.',
    pairs: [
      { id: 'c-blob', left: 'Azure Blob Storage / Cloud Storage', expectedRight: 'Amazon S3' },
      { id: 'c-vnet', left: 'Azure VNet / GCP VPC', expectedRight: 'Amazon VPC' },
      { id: 'c-kv', left: 'Azure Key Vault', expectedRight: 'AWS Secrets Manager / KMS' },
      { id: 'c-aks', left: 'Azure AKS / Google GKE', expectedRight: 'Amazon EKS' },
    ],
    rightOptions: ['Amazon S3', 'Amazon VPC', 'AWS Secrets Manager / KMS', 'Amazon EKS', 'Amazon SQS'],
    explanation: 'S3 equivale a Blob/GCS, VPC a VNet, Secrets Manager/KMS a Key Vault y EKS a AKS/GKE.',
  },
  {
    id: 'pbq-nist-picerl',
    kind: 'ordering',
    cert: 'Security+ SY0-701',
    title: 'PBQ 3 · Fases de Respuesta a Incidentes (PICERL)',
    instructions: 'Ordena cronológicamente las 6 fases del ciclo estándar de respuesta a incidentes de ciberseguridad.',
    correctOrder: [
      '1. Preparación (Preparation)',
      '2. Identificación (Detection & Identification)',
      '3. Contención (Containment)',
      '4. Erradicación (Eradication)',
      '5. Recuperación (Recovery)',
      '6. Lecciones Aprendidas (Lessons Learned)',
    ],
    initialOrder: [
      '3. Contención (Containment)',
      '1. Preparación (Preparation)',
      '5. Recuperación (Recovery)',
      '2. Identificación (Detection & Identification)',
      '6. Lecciones Aprendidas (Lessons Learned)',
      '4. Erradicación (Eradication)',
    ],
    explanation: 'El marco PICERL sigue estrictamente Preparación -> Identificación -> Contención -> Erradicación -> Recuperación -> Lecciones Aprendidas.',
  },
  {
    id: 'pbq-md102-autopilot',
    kind: 'ordering',
    cert: 'MD-102',
    title: 'PBQ 4 · Flujo Completo de Aprovisionamiento Windows Autopilot',
    instructions: 'Ordena la secuencia correcta desde la obtención del hardware hasta el equipo conforme en Intune.',
    correctOrder: [
      'Extraer Hardware Hash CSV (Get-WindowsAutopilotInfo)',
      'Importar dispositivo y asignar perfil en Intune Autopilot',
      'Inicio OOBE con autenticación Microsoft Entra ID',
      'Evaluación de políticas de cumplimiento (Defender + BitLocker)',
    ],
    initialOrder: [
      'Inicio OOBE con autenticación Microsoft Entra ID',
      'Evaluación de políticas de cumplimiento (Defender + BitLocker)',
      'Extraer Hardware Hash CSV (Get-WindowsAutopilotInfo)',
      'Importar dispositivo y asignar perfil en Intune Autopilot',
    ],
    explanation: 'Primero se registra el Hardware Hash y perfil en Intune antes del primer arranque OOBE y verificación de cumplimiento.',
  },
  {
    id: 'pbq-nsg-dmz',
    kind: 'firewall',
    cert: 'CCNA / AZ-104',
    title: 'PBQ 5 · Diseño de Reglas NSG / ACL para DMZ Web Corporativa',
    instructions: 'Configura cada regla Allow/Deny cumpliendo principio de mínimo privilegio (DMZ solo HTTPS público, SSH solo desde Bastión, BD aislada de Internet).',
    rules: [
      { id: 'r-https', label: 'Tráfico web cifrado hacia DMZ', source: 'Internet (Any)', dest: 'DMZ-Web', port: 'TCP 443', expectedAction: 'Allow' },
      { id: 'r-telnet', label: 'Administración legacy en texto plano', source: 'Internet (Any)', dest: 'DMZ-Web', port: 'TCP 23', expectedAction: 'Deny' },
      { id: 'r-ssh-pub', label: 'Acceso administrativo directo desde Internet', source: 'Internet (Any)', dest: 'App-Tier', port: 'TCP 22', expectedAction: 'Deny' },
      { id: 'r-ssh-bastion', label: 'Administración SSH desde subred Bastión', source: '10.0.254.0/24 (Bastion)', dest: 'App-Tier', port: 'TCP 22', expectedAction: 'Allow' },
      { id: 'r-db-inet', label: 'Exposición pública de PostgreSQL', source: 'Internet (Any)', dest: 'DB-Tier', port: 'TCP 5432', expectedAction: 'Deny' },
    ],
    explanation: 'Solo TCP 443 debe exponerse a Internet en la DMZ; SSH únicamente desde el bastión y la BD nunca hacia Internet.',
  },
  {
    id: 'pbq-aws-sg',
    kind: 'firewall',
    cert: 'AWS SAA-C03',
    title: 'PBQ 6 · Security Groups en Arquitectura AWS de 3 Capas',
    instructions: 'Decide qué flujos entrantes deben permitirse (Allow) o denegarse (Deny) entre ALB, EC2 App y RDS Multi-AZ.',
    rules: [
      { id: 'sg-alb-443', label: 'Clientes externos al Load Balancer (ALB)', source: '0.0.0.0/0', dest: 'SG-ALB', port: 'TCP 443', expectedAction: 'Allow' },
      { id: 'sg-ec2-alb', label: 'ALB hacia instancias EC2 privadas', source: 'SG-ALB', dest: 'SG-App', port: 'TCP 8080', expectedAction: 'Allow' },
      { id: 'sg-rds-inet', label: 'Internet directo hacia RDS PostgreSQL', source: '0.0.0.0/0', dest: 'SG-RDS', port: 'TCP 5432', expectedAction: 'Deny' },
      { id: 'sg-rds-app', label: 'Capa App hacia RDS PostgreSQL', source: 'SG-App', dest: 'SG-RDS', port: 'TCP 5432', expectedAction: 'Allow' },
    ],
    explanation: 'En AWS los Security Groups deben encadenarse por origen SG-ALB -> SG-App -> SG-RDS bloqueando 0.0.0.0/0 en capas internas.',
  },
  {
    id: 'pbq-ccna-vlsm',
    kind: 'config-table',
    cert: 'CCNA 200-301',
    title: 'PBQ 7 · Cálculo VLSM y Direccionamiento de Subredes IPv4',
    instructions: 'Selecciona los parámetros exactos para la subred 192.168.10.64/26 y un enlace punto a punto /30.',
    rows: [
      {
        id: 'v-mask26',
        prompt: 'Máscara decimal equivalente a /26',
        options: ['255.255.255.128', '255.255.255.192', '255.255.255.224', '255.255.255.240'],
        expected: '255.255.255.192',
      },
      {
        id: 'v-hosts26',
        prompt: 'Hosts útiles en una red /26 (192.168.10.64/26)',
        options: ['30', '62', '64', '126'],
        expected: '62',
      },
      {
        id: 'v-bcast26',
        prompt: 'Dirección de Broadcast de 192.168.10.64/26',
        options: ['192.168.10.95', '192.168.10.126', '192.168.10.127', '192.168.10.255'],
        expected: '192.168.10.127',
      },
      {
        id: 'v-wild24',
        prompt: 'Wildcard mask para anunciar una red /24 en OSPF',
        options: ['0.0.0.255', '0.0.255.255', '255.255.255.0', '0.0.0.63'],
        expected: '0.0.0.255',
      },
    ],
    explanation: '/26 equivale a .192 (bloque de 64 IPs -> 62 útiles, broadcast .127 para red .64) y la wildcard de /24 es 0.0.0.255.',
  },
  {
    id: 'pbq-k8s-diagnose',
    kind: 'config-table',
    cert: 'Kubernetes CKA',
    title: 'PBQ 8 · Diagnóstico Rápido de Estados en Pods Kubernetes',
    instructions: 'Identifica la causa raíz más probable para cada estado observado en kubectl get pods.',
    rows: [
      {
        id: 'k-pending',
        prompt: 'Pod bloqueado en Pending',
        options: [
          'Falta de CPU/RAM en nodos o PVC sin enlazar',
          'Error de sintaxis en el script entrypoint',
          'Puerto Service incorrecto',
        ],
        expected: 'Falta de CPU/RAM en nodos o PVC sin enlazar',
      },
      {
        id: 'k-img',
        prompt: 'Pod en ImagePullBackOff',
        options: [
          'Imagen o tag inexistente / falta imagePullSecret',
          'Fallo del kube-proxy en el nodo',
          'Falta NetworkPolicy en el namespace',
        ],
        expected: 'Imagen o tag inexistente / falta imagePullSecret',
      },
      {
        id: 'k-oom',
        prompt: 'Contenedor terminado con Exit Code 137 (OOMKilled)',
        options: [
          'Superó su límite de memoria (limits.memory)',
          'Fallo DNS de CoreDNS',
          'Certificado de etcd caducado',
        ],
        expected: 'Superó su límite de memoria (limits.memory)',
      },
    ],
    explanation: 'Pending indica imposibilidad de scheduling; ImagePullBackOff fallo de registro/tag; Exit Code 137 (SIGKILL) exceso de memoria cgroup.',
  },
];

export function gradePbq(
  challenge: PbqChallenge,
  userAnswer: Record<string, string> | string[]
): PbqGradeResult {
  const details: PbqGradeDetail[] = [];

  if (challenge.kind === 'matching') {
    const map = (Array.isArray(userAnswer) ? {} : userAnswer) as Record<string, string>;
    for (const pair of challenge.pairs) {
      const ok = map[pair.id] === pair.expectedRight;
      details.push({ label: pair.left, correct: ok, expected: pair.expectedRight });
    }
  } else if (challenge.kind === 'ordering') {
    const arr = Array.isArray(userAnswer) ? userAnswer : [];
    for (let i = 0; i < challenge.correctOrder.length; i++) {
      const expected = challenge.correctOrder[i];
      const ok = arr[i] === expected;
      details.push({ label: `Paso ${i + 1}`, correct: ok, expected });
    }
  } else if (challenge.kind === 'firewall') {
    const map = (Array.isArray(userAnswer) ? {} : userAnswer) as Record<string, string>;
    for (const rule of challenge.rules) {
      const ok = map[rule.id] === rule.expectedAction;
      details.push({ label: `${rule.label} (${rule.port})`, correct: ok, expected: rule.expectedAction });
    }
  } else {
    const map = (Array.isArray(userAnswer) ? {} : userAnswer) as Record<string, string>;
    for (const row of challenge.rows) {
      const ok = map[row.id] === row.expected;
      details.push({ label: row.prompt, correct: ok, expected: row.expected });
    }
  }

  const score = details.filter((d) => d.correct).length;
  const total = details.length;
  return {
    passed: total > 0 && score === total,
    score,
    total,
    details,
  };
}
