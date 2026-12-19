import type { FlashcardReviewState } from '../types';
import { EXAM_QUESTIONS } from './examQuestions';
import { LPIC_PRACTICE_QUESTIONS } from './lpicPracticeData';
import { LPIC3_PRACTICE_QUESTIONS } from './lpic3PracticeData';
import { MD102_PRACTICE_QUESTIONS } from './md102PracticeData';
import { EXTRA_CERT_PRACTICE_QUESTIONS } from './certPracticeData';

export interface FlashcardItem {
  id: string;
  cert: string;
  front: string;
  back: string;
  command?: string;
  isWrongReview?: boolean;
}

export const BUILTIN_FLASHCARDS: FlashcardItem[] = [
  // LPIC-1 / Linux
  { id: 'fc-lpic1-perms', cert: 'LPIC-1/2', front: '¿Qué valor octal asigna el bit SUID junto con rwxr-xr-x?', back: '4755 (4 = SUID sobre permisos 755). En archivos ejecutables hace que corran con el UID del propietario.', command: 'chmod 4755 /usr/local/bin/helper' },
  { id: 'fc-lpic1-find', cert: 'LPIC-1/2', front: '¿Cómo buscar en Linux archivos modificados hace menos de 2 días mayores de 50 MB?', back: 'Combinando -mtime -2 y -size +50M en find.', command: 'find /var -type f -mtime -2 -size +50M' },
  { id: 'fc-lpic1-journal', cert: 'LPIC-1/2', front: '¿Cómo consultar en systemd solo los logs de la unidad nginx desde el arranque actual?', back: 'Usando journalctl con -u (unidad) y -b (boot actual).', command: 'journalctl -u nginx -b --no-pager' },
  { id: 'fc-lpic1-awk', cert: 'LPIC-1/2', front: '¿Cómo imprimir la columna 1 y 3 de /etc/passwd separadas por ":" en awk?', back: 'Indicando -F: para el delimitador de campos.', command: "awk -F: '{print $1, $3}' /etc/passwd" },
  { id: 'fc-lpic2-dns', cert: 'LPIC-1/2', front: '¿Qué comando valida sintaxis de configuración principal de BIND9 y zonas?', back: 'named-checkconf valida /etc/bind/named.conf y named-checkzone valida un fichero de zona.', command: 'named-checkconf && named-checkzone corp.local db.corp' },
  { id: 'fc-lpic2-rsync', cert: 'LPIC-1/2', front: '¿Qué flags de rsync preservan enlaces, permisos, tiempos y eliminan obsoletos en destino?', back: '-a (archive), -v (verbose), -z (compresión) y --delete (sincronización exacta).', command: 'rsync -avz --delete /srv/data/ /backup/' },

  // LPIC-3
  { id: 'fc-lpic3-ipa', cert: 'LPIC-3', front: '¿Qué suite unifica LDAP, Kerberos KDC, DNS y gestión de identidades en LPIC-3 300?', back: 'FreeIPA (comando principal ipa para usuarios, grupos y políticas HBAC/sudo).' , command: 'ipa group-add-member engineers --users=dev1' },
  { id: 'fc-lpic3-nfs', cert: 'LPIC-3', front: '¿Cómo aplicar cambios en /etc/exports sin reiniciar el demonio NFS?', back: 'Ejecutando exportfs -ra para reexportar todas las entradas declaradas.', command: 'exportfs -ra' },
  { id: 'fc-lpic3-nft', cert: 'LPIC-3', front: '¿Qué familia en nftables unifica filtrado IPv4 e IPv6 en una misma tabla?', back: 'La familia inet (ej. nft add table inet filter).', command: 'nft add table inet filter' },
  { id: 'fc-lpic3-oscap', cert: 'LPIC-3', front: '¿Qué herramienta evalúa el endurecimiento del sistema frente a perfiles CIS/SCAP?', back: 'OpenSCAP mediante oscap xccdf eval --profile <perfil> <datastream.xml>.', command: 'oscap xccdf eval --profile cis-level1 ssg-cis.xml' },
  { id: 'fc-lpic3-ceph', cert: 'LPIC-3', front: '¿Qué comando crea un volumen de bloque RBD de 20 GiB en el pool vm-pool de Ceph?', back: 'rbd create indicando tamaño en MiB (20480 para 20 GiB).', command: 'rbd create vm-pool/disk01 --size 20480' },

  // RHCSA
  { id: 'fc-rhcsa-fw', cert: 'RHCSA', front: '¿Por qué una regla firewall-cmd --permanent no se aplica al instante?', back: 'Porque --permanent solo modifica la configuración guardada en disco; hace falta firewall-cmd --reload para activarla en runtime.', command: 'firewall-cmd --permanent --add-service=https && firewall-cmd --reload' },
  { id: 'fc-rhcsa-podman', cert: 'RHCSA', front: '¿Cómo generar un archivo de servicio systemd para un contenedor Podman?', back: 'Con podman generate systemd --name <contenedor>.', command: 'podman generate systemd --name web > container-web.service' },
  { id: 'fc-rhcsa-selinux', cert: 'RHCSA', front: '¿Cómo restaurar los contextos SELinux por defecto de un directorio web en RHEL?', back: 'Usando restorecon -vR /var/www/html tras asegurar setenforce 1.', command: 'restorecon -vR /var/www/html' },
  { id: 'fc-rhcsa-tuned', cert: 'RHCSA', front: '¿Cómo activar un perfil de rendimiento de bajo latencia o throughput en RHEL?', back: 'Mediante tuned-adm profile <nombre>.', command: 'tuned-adm profile throughput-performance' },

  // Kubernetes
  { id: 'fc-k8s-crash', cert: 'Kubernetes', front: '¿Qué diferencias hay entre ImagePullBackOff y CrashLoopBackOff?', back: 'ImagePullBackOff indica fallo al descargar la imagen (tag/credenciales); CrashLoopBackOff significa que el contenedor arrancó pero su proceso falla y Kubernetes lo reinicia en bucle.', command: 'kubectl logs <pod> && kubectl describe pod <pod>' },
  { id: 'fc-k8s-setimg', cert: 'Kubernetes', front: '¿Cómo actualizar de forma imperativa la imagen de un contenedor en un Deployment?', back: 'Usando kubectl set image deployment/<dep> <container>=<imagen>.', command: 'kubectl set image deployment/api-web app=nginx:1.25' },
  { id: 'fc-k8s-etcd', cert: 'Kubernetes', front: '¿Cómo realizar una copia de seguridad del estado del plano de control en etcd?', back: 'Con etcdctl snapshot save <ruta> (y verificar con etcdctl snapshot status).', command: 'etcdctl snapshot save /lab/etcd-backup.db' },
  { id: 'fc-k8s-helm', cert: 'Kubernetes', front: '¿Qué comando actualiza una release Helm ya instalada creando una nueva revisión?', back: 'helm upgrade <release> <chart> -n <namespace>.', command: 'helm upgrade web-prod bitnami/nginx -n prod' },

  // Terraform & Ansible
  { id: 'fc-tf-flow', cert: 'IaC', front: '¿Cuál es el orden estándar de ejecución en Terraform?', back: 'terraform init (providers/backend) -> terraform validate / plan (previsualizar) -> terraform apply (desplegar y escribir state).', command: 'terraform init && terraform plan && terraform apply -auto-approve' },
  { id: 'fc-ans-ping', cert: 'IaC', front: '¿Qué comprueba el módulo ping de Ansible?', back: 'No usa ICMP: abre conexión SSH real y verifica que el nodo gestionado tiene intérprete Python operativo.', command: 'ansible web -i inventory.ini -m ping' },

  // Windows / MD-102
  { id: 'fc-md102-auto', cert: 'Windows / MD-102', front: '¿Qué datos requiere Windows Autopilot para registrar un dispositivo corporativo?', back: 'El Hardware Hash de 4K extraído con Get-WindowsAutopilotInfo en formato CSV junto con Serial Number y Product ID.', command: 'Get-WindowsAutopilotInfo -OutputFile C:\\autopilot.csv' },
  { id: 'fc-win-bitlocker', cert: 'Windows / MD-102', front: '¿Qué cmdlet cifra la unidad del sistema en PowerShell y cuál verifica el estado?', back: 'Enable-BitLocker -MountPoint C: activa el cifrado; Get-BitLockerVolume consulta ProtectionStatus y porcentaje.', command: 'Enable-BitLocker -MountPoint C:' },
  { id: 'fc-win-def', cert: 'Windows / MD-102', front: '¿Cómo reactivar la protección en tiempo real de Microsoft Defender en PowerShell?', back: 'Estableciendo -DisableRealtimeMonitoring $false con Set-MpPreference.', command: 'Set-MpPreference -DisableRealtimeMonitoring $false' },
  { id: 'fc-win-rdp', cert: 'Windows / MD-102', front: '¿Qué valor del Registro controla las conexiones RDP entrantes y qué puerto TCP usa?', back: 'fDenyTSConnections = 0 habilita RDP en HKLM\\...\\Terminal Server sobre TCP 3389.', command: 'Get-NetFirewallRule | Where-Object LocalPort -eq 3389' },

  // CCNA
  { id: 'fc-ccna-ad', cert: 'CCNA', front: 'Ordena las Distancias Administrativas por defecto: Conectada, Estática, OSPF, eBGP', back: 'Conectada (0) < Estática (1) < eBGP (20) < EIGRP (90) < OSPF (110) < RIP (120).', command: 'iosctl "show ip route"' },
  { id: 'fc-ccna-lacp', cert: 'CCNA', front: '¿Qué modos LACP forman un EtherChannel activo entre dos switches Cisco?', back: 'Active + Active o Active + Passive (Passive + Passive NO negocia).', command: 'iosctl "channel-group Po1 Gi0/1,Gi0/2 mode active"' },
  { id: 'fc-ccna-dai', cert: 'CCNA', front: '¿De qué base de datos depende Dynamic ARP Inspection (DAI) para validar paquetes ARP?', back: 'De la DHCP Snooping Binding Table generada al activar ip dhcp snooping.', command: 'iosctl "ip arp inspection vlan 10,20"' },
  { id: 'fc-ccna-hsrp', cert: 'CCNA', front: '¿Qué ocurre cuando dos routers HSRP configuran la misma prioridad por defecto (100)?', back: 'Gana el router con la dirección IP de interfaz más alta en la subred compartida.', command: 'iosctl "standby 10 priority 120"' },

  // Azure
  { id: 'fc-az-lock', cert: 'Azure', front: '¿Qué diferencia existe entre un Resource Lock CanNotDelete y ReadOnly?', back: 'CanNotDelete permite leer y modificar recursos impidiendo borrarlos; ReadOnly también bloquea modificaciones (puede impedir acciones como listar claves de Storage).', command: 'az lock create --name lock-prod -g rg-prod -t CanNotDelete' },
  { id: 'fc-az-peering', cert: 'Azure', front: '¿Para qué sirve --allow-forwarded-traffic en un VNet Peering Hub-Spoke?', back: 'Permite que tráfico enrutado desde fuera de la VNet remota (por ejemplo a través de un firewall/NVA en el Hub) cruce el peering hacia el Spoke.', command: 'az network vnet peering create -n hub-spoke ... --allow-forwarded-traffic' },
  { id: 'fc-az-dealloc', cert: 'Azure', front: '¿Por qué se usa az vm deallocate en lugar de simplemente apagar desde el SO?', back: 'El estado Stopped (desde el SO) sigue reservando cómputo y facturando la VM; Deallocated libera el hardware de cómputo y detiene el cobro de CPU/RAM.', command: 'az vm deallocate -n vm-dev-idle' },

  // AWS
  { id: 'fc-aws-sns-sqs', cert: 'AWS', front: '¿Qué ventaja aporta el patrón SNS -> SQS -> DLQ en AWS SAA-C03?', back: 'Fan-out desacoplado (SNS difunde un evento a múltiples colas SQS independientes) más resiliencia ante mensajes envenenados mediante Dead-Letter Queue.', command: 'aws sqs create-queue --queue-name orders-q --dlq orders-dlq --max-receive-count 3' },
  { id: 'fc-aws-vpce', cert: 'AWS', front: '¿Qué tipo de VPC Endpoint no tiene coste por hora y usa rutas en Route Table hacia S3 o DynamoDB?', back: 'VPC Gateway Endpoint (a diferencia de Interface Endpoint / PrivateLink basado en ENI).', command: 'aws ec2 create-vpc-endpoint --vpc-id vpc-01 --service-name com.amazonaws.eu-west-1.s3 --endpoint-type Gateway' },
  { id: 'fc-aws-multiaz', cert: 'AWS', front: '¿Diferencia principal entre RDS Multi-AZ y Read Replica?', back: 'Multi-AZ usa replicación síncrona para alta disponibilidad/failover automático sin servir lecturas; Read Replica usa replicación asíncrona para escalar lecturas.', command: 'aws rds create-db-instance --db-instance-identifier db-core --multi-az' },

  // Security+
  { id: 'fc-sec-dmarc', cert: 'Security+', front: '¿Qué política DMARC bloquea realmente correos falsificados sin romper reportes?', back: 'p=reject (rechaza mensajes que fallen SPF y DKIM alineados); p=none solo monitoriza sin bloquear.', command: 'dig _dmarc.corp.local TXT' },
  { id: 'fc-sec-fim', cert: 'Security+', front: '¿Cómo detecta AIDE alteraciones de ficheros críticos del sistema?', back: 'Compara hashes, permisos e inodos actuales frente a una base de datos inicial confiable generada con aide --init.', command: 'aide --check' },
  { id: 'fc-sec-x509', cert: 'Security+', front: '¿Qué comando OpenSSL muestra Subject y fechas de validez de un certificado PEM?', back: 'openssl x509 -in cert.pem (junto con -noout -text o -dates).', command: 'openssl x509 -in /lab/certs/expired.pem' },

  // GCP & SRE
  { id: 'fc-gcp-iam', cert: 'GCP & SRE', front: '¿Cómo seguir el principio de mínimo privilegio en Google Cloud IAM?', back: 'Asignar roles predefinidos o personalizados específicos (ej. roles/viewer) en el menor recurso posible en lugar de roles básicos (Owner/Editor).', command: 'gcloud projects add-iam-policy-binding prod --member=user:ops@corp.io --role=roles/viewer' },
  { id: 'fc-sre-ttl', cert: 'GCP & SRE', front: '¿Qué valor devuelve TTL <clave> en Redis si la clave no tiene expiración vs si no existe?', back: '-1 si existe pero no tiene TTL configurado; -2 si la clave ya expiró o no existe.', command: 'redis-cli TTL session:health' },
];

export function scheduleFlashcard(
  prev: FlashcardReviewState | undefined,
  cardId: string,
  rating: 1 | 2 | 3 | 4,
  now = new Date()
): FlashcardReviewState {
  const prevEase = prev?.easeFactor ?? 2.5;
  const prevReps = prev?.repetitions ?? 0;
  const prevInterval = prev?.intervalDays ?? 0;

  let easeFactor = prevEase;
  let repetitions = prevReps;
  let intervalDays = 1;

  if (rating === 1) {
    // Again: reset streak, review again shortly (0 days = due immediately/today)
    repetitions = 0;
    intervalDays = 0;
    easeFactor = Math.max(1.3, prevEase - 0.2);
  } else {
    repetitions = prevReps + 1;
    if (rating === 2) {
      easeFactor = Math.max(1.3, prevEase - 0.15);
      intervalDays = repetitions === 1 ? 1 : Math.max(1, Math.round(prevInterval * 1.2));
    } else if (rating === 3) {
      if (repetitions === 1) intervalDays = 3;
      else if (repetitions === 2) intervalDays = 7;
      else intervalDays = Math.max(7, Math.round(prevInterval * easeFactor));
    } else {
      easeFactor = Math.min(3.0, prevEase + 0.15);
      if (repetitions === 1) intervalDays = 7;
      else if (repetitions === 2) intervalDays = 14;
      else intervalDays = Math.max(14, Math.round(prevInterval * easeFactor * 1.3));
    }
  }

  const due = new Date(now.getTime());
  if (intervalDays === 0) {
    due.setMinutes(due.getMinutes() + 10);
  } else {
    due.setDate(due.getDate() + intervalDays);
  }

  return {
    cardId,
    easeFactor: Number(easeFactor.toFixed(2)),
    intervalDays,
    repetitions,
    dueAt: due.toISOString(),
    lastReviewedAt: now.toISOString(),
  };
}

export function buildDynamicWrongFlashcards(wrongIds: string[]): FlashcardItem[] {
  if (!wrongIds || wrongIds.length === 0) return [];
  const wanted = new Set(wrongIds);
  const cards: FlashcardItem[] = [];

  for (const q of EXAM_QUESTIONS) {
    if (!wanted.has(q.id)) continue;
    const ans = q.correctAnswers.map((i) => q.options?.[Number(i)] ?? i).filter(Boolean).join(' · ');
    cards.push({
      id: `wrong-${q.id}`,
      cert: q.examTrack.toUpperCase(),
      front: q.prompt,
      back: `${ans}${q.explanation ? `\n\n${q.explanation}` : ''}`,
      isWrongReview: true,
    });
  }

  const practicePool = [
    ...LPIC_PRACTICE_QUESTIONS,
    ...LPIC3_PRACTICE_QUESTIONS,
    ...MD102_PRACTICE_QUESTIONS,
    ...EXTRA_CERT_PRACTICE_QUESTIONS,
  ];
  for (const pq of practicePool) {
    if (!wanted.has(pq.id)) continue;
    const ans = pq.correctAnswers.map((i) => pq.options?.[Number(i)] ?? i).filter(Boolean).join(' · ');
    cards.push({
      id: `wrong-${pq.id}`,
      cert: pq.exam,
      front: pq.prompt,
      back: ans || pq.explanation || `Sección: ${pq.section}`,
      isWrongReview: true,
    });
  }

  return cards;
}
