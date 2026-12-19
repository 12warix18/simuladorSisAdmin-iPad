import type { LabCheckResult } from '../types';
import type { WebLabDefinition } from './labsLinux';

function ok(id: string, label: string, passed: boolean, detail?: string): LabCheckResult {
  return { id, label, passed, detail: detail ?? (passed ? 'Correcto' : 'Pendiente o incorrecto') };
}

export const CLOUD_NATIVE_LABS: WebLabDefinition[] = [
  // ==================== Kubernetes (CKA / CKAD / CKS) ====================
  {
    id: 'k8s-basico-pods-crashloop-logs',
    title: 'Kubernetes Básico: Troubleshooting CrashLoopBackOff, Logs y Escalado',
    track: 'devops',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    lpicObjective: 'CKA / CKAD',
    theory: {
      summary:
        'Ante un Pod en estado `CrashLoopBackOff` o `ImagePullBackOff`, el flujo de diagnóstico estándar en Kubernetes combina `kubectl get pods`, `kubectl logs` / `kubectl describe pod` para localizar la causa raíz y `kubectl set image` + `kubectl scale` sobre su Deployment.',
      keyCommands: [
        { cmd: 'kubectl get pods / kubectl logs <pod>', desc: 'Inspecciona estado y logs del contenedor' },
        { cmd: 'kubectl set image deployment/<dep> <cont>=<img>', desc: 'Actualiza la imagen del Deployment' },
        { cmd: 'kubectl scale deployment <dep> --replicas=3', desc: 'Escala el número de réplicas' },
      ],
    },
    mission:
      'El servicio `api-web` está caído (`CrashLoopBackOff`): (1) revisa los logs del pod `api-web-7f9b` con `kubectl logs api-web-7f9b`; (2) corrige la imagen rota del deployment `api-web` usando `kubectl set image deployment/api-web app=nginx:1.25`; (3) escala el deployment a `3` réplicas (`kubectl scale deployment api-web --replicas=3`).',
    objectives: [
      { id: 'k8s-img', label: 'Deployment api-web actualizado a imagen nginx:1.25' },
      { id: 'k8s-scale', label: '3 réplicas Running activas para api-web' },
    ],
    hints: [
      'Ejecuta `kubectl get pods` y `kubectl logs api-web-7f9b` para ver el error.',
      'Actualiza la imagen con `kubectl set image deployment/api-web app=nginx:1.25`.',
      'Escala con `kubectl scale deployment api-web --replicas=3`.',
    ],
    setupLinux: (sim) => {
      sim.k8sState.deployments = [
        { name: 'api-web', namespace: 'default', image: 'nginx:broken', replicas: 1, ready: 0 },
      ];
      sim.k8sState.pods = [
        {
          name: 'api-web-7f9b',
          namespace: 'default',
          image: 'nginx:broken',
          status: 'CrashLoopBackOff',
          logs: 'FATAL: invalid image entrypoint in nginx:broken',
          deployment: 'api-web',
        },
      ];
    },
    linuxChecks: [
      {
        id: 'k8s-img',
        label: 'Deployment api-web actualizado a imagen nginx:1.25',
        checkLinux: (sim) =>
          ok(
            'k8s-img',
            'Deployment api-web actualizado a imagen nginx:1.25',
            sim.k8sState.deployments.some((d) => d.name === 'api-web' && d.image === 'nginx:1.25')
          ),
      },
      {
        id: 'k8s-scale',
        label: '3 réplicas Running activas para api-web',
        checkLinux: (sim) =>
          ok(
            'k8s-scale',
            '3 réplicas Running activas para api-web',
            sim.k8sState.deployments.some((d) => d.name === 'api-web' && d.replicas === 3 && d.ready === 3) &&
              sim.k8sState.pods.filter((p) => p.deployment === 'api-web' && p.status === 'Running').length === 3
          ),
      },
    ],
  },
  {
    id: 'k8s-medio-deployments-services-ingress',
    title: 'Kubernetes Intermedio: ConfigMaps, Secrets, Service e Ingress YAML',
    track: 'devops',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 15,
    lpicObjective: 'CKA / CKAD',
    theory: {
      summary:
        'Las aplicaciones cloud-native desacoplan configuración en `ConfigMaps`, credenciales en `Secrets` y exponen cargas de trabajo mediante manifiestos declarativos (`Deployment`, `Service`, `Ingress`) aplicados con `kubectl apply -f`.',
      keyCommands: [
        { cmd: 'kubectl create configmap <name> --from-literal=K=V', desc: 'Crea ConfigMap desde literales' },
        { cmd: 'kubectl create secret generic <name> --from-literal=K=V', desc: 'Crea Secret genérico' },
        { cmd: 'kubectl apply -f /lab/k8s/app.yaml', desc: 'Aplica manifiestos YAML declarativos' },
      ],
    },
    mission:
      'Despliega la app `web-app`: (1) crea el ConfigMap `app-cfg` (`ENV=prod`) y el Secret `db-secret` (`PASS=s3cr3t`); (2) escribe `/lab/k8s/app.yaml` con un `Deployment` (`name: web-app`, `replicas: 2`, `image: nginx:1.25`), un `Service` (`name: web-app`, `port: 80`) y un `Ingress` (`name: web-ing`, `host: app.corp.local`, backend `service: name: web-app`); (3) ejecuta `kubectl apply -f /lab/k8s/app.yaml`.',
    objectives: [
      { id: 'k8s-cfg-sec', label: 'ConfigMap app-cfg y Secret db-secret creados' },
      { id: 'k8s-app-svc', label: 'Deployment web-app (2 réplicas) y Service web-app aplicados' },
      { id: 'k8s-ing', label: 'Ingress web-ing apuntando a app.corp.local -> web-app' },
    ],
    hints: [
      'Ejecuta `kubectl create configmap app-cfg --from-literal=ENV=prod` y `kubectl create secret generic db-secret --from-literal=PASS=s3cr3t`.',
      'Separa los objetos en `/lab/k8s/app.yaml` usando `---` entre `kind: Deployment`, `kind: Service` y `kind: Ingress`.',
      'Aplica con `kubectl apply -f /lab/k8s/app.yaml`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/k8s');
    },
    linuxChecks: [
      {
        id: 'k8s-cfg-sec',
        label: 'ConfigMap app-cfg y Secret db-secret creados',
        checkLinux: (sim) =>
          ok(
            'k8s-cfg-sec',
            'ConfigMap app-cfg y Secret db-secret creados',
            sim.k8sState.configMaps['app-cfg']?.ENV === 'prod' &&
              Array.isArray(sim.k8sState.secrets['db-secret']) &&
              sim.k8sState.secrets['db-secret'].includes('PASS')
          ),
      },
      {
        id: 'k8s-app-svc',
        label: 'Deployment web-app (2 réplicas) y Service web-app aplicados',
        checkLinux: (sim) =>
          ok(
            'k8s-app-svc',
            'Deployment web-app (2 réplicas) y Service web-app aplicados',
            sim.k8sState.deployments.some((d) => d.name === 'web-app' && d.replicas === 2) &&
              sim.k8sState.services.some((s) => s.name === 'web-app' && s.port === 80)
          ),
      },
      {
        id: 'k8s-ing',
        label: 'Ingress web-ing apuntando a app.corp.local -> web-app',
        checkLinux: (sim) =>
          ok(
            'k8s-ing',
            'Ingress web-ing apuntando a app.corp.local -> web-app',
            sim.k8sState.ingresses.some((i) => i.name === 'web-ing' && i.host === 'app.corp.local')
          ),
      },
    ],
  },
  {
    id: 'k8s-medio-helm-charts-releases',
    title: 'Kubernetes Intermedio: Gestión de Releases con Helm Charts',
    track: 'devops',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 10,
    lpicObjective: 'CKAD',
    theory: {
      summary:
        '`Helm` empaqueta manifiestos Kubernetes en Charts versionados con repositorios (`helm repo add`), instalaciones parametrizadas por namespace (`helm install`) y actualizaciones controladas con historial de revisiones (`helm upgrade`).',
      keyCommands: [
        { cmd: 'helm repo add bitnami https://charts.bitnami.com/bitnami', desc: 'Registra repositorio de Charts' },
        { cmd: 'helm install <release> <chart> -n <ns>', desc: 'Despliega una release Helm' },
        { cmd: 'helm upgrade <release> <chart> -n <ns>', desc: 'Actualiza a nueva revisión' },
      ],
    },
    mission:
      'Gestiona el ciclo de vida de una release Helm: (1) añade el repositorio `bitnami` (`https://charts.bitnami.com/bitnami`); (2) instala la release `web-prod` usando `bitnami/nginx` en el namespace `prod`; (3) realiza un `helm upgrade web-prod bitnami/nginx -n prod` para incrementar su revisión (>= 2).',
    objectives: [
      { id: 'helm-repo', label: 'Repositorio bitnami añadido a Helm' },
      { id: 'helm-rev', label: 'Release web-prod desplegada en namespace prod con revisión >= 2' },
    ],
    hints: [
      'Ejecuta `helm repo add bitnami https://charts.bitnami.com/bitnami`.',
      'Ejecuta `helm install web-prod bitnami/nginx -n prod` y luego `helm upgrade web-prod bitnami/nginx -n prod`.',
    ],
    linuxChecks: [
      {
        id: 'helm-repo',
        label: 'Repositorio bitnami añadido a Helm',
        checkLinux: (sim) =>
          ok('helm-repo', 'Repositorio bitnami añadido a Helm', sim.k8sState.helmRepos.includes('bitnami')),
      },
      {
        id: 'helm-rev',
        label: 'Release web-prod desplegada en namespace prod con revisión >= 2',
        checkLinux: (sim) =>
          ok(
            'helm-rev',
            'Release web-prod desplegada en namespace prod con revisión >= 2',
            sim.k8sState.helmReleases.some(
              (r) => r.name === 'web-prod' && r.namespace === 'prod' && r.revision >= 2 && r.status === 'deployed'
            )
          ),
      },
    ],
  },
  {
    id: 'k8s-avanzado-rbac-netpol-etcd',
    title: 'Kubernetes Avanzado: RBAC, NetworkPolicies y Backup de etcd',
    track: 'devops',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 16,
    lpicObjective: 'CKA / CKS',
    theory: {
      summary:
        'En seguridad y administración de clústeres (`CKA/CKS`) se aíslan namespaces con `NetworkPolicies`, se delega el principio de mínimo privilegio mediante `RoleBindings` y se respalda la base clave-valor `etcd` con `etcdctl snapshot save`.',
      keyCommands: [
        { cmd: 'kubectl create namespace secure', desc: 'Aísla recursos en un namespace dedicado' },
        { cmd: 'kubectl apply -f /lab/k8s/security.yaml', desc: 'Aplica NetworkPolicy y RoleBinding' },
        { cmd: 'etcdctl snapshot save /lab/etcd-backup.db', desc: 'Respalda el estado completo del clúster' },
      ],
    },
    mission:
      'Asegura y respalda el clúster: (1) crea el namespace `secure`; (2) escribe `/lab/k8s/security.yaml` definiendo una `NetworkPolicy` (`name: deny-all`, `namespace: secure`, `policyTypes: [Ingress]`) y un `RoleBinding` (`name: read-pods`, `namespace: secure`) y aplícalo; (3) genera un backup de etcd en `/lab/etcd-backup.db`.',
    objectives: [
      { id: 'k8s-sec-ns', label: 'Namespace secure creado' },
      { id: 'k8s-np-rbac', label: 'NetworkPolicy deny-all y RoleBinding read-pods en namespace secure' },
      { id: 'k8s-etcd', label: 'Snapshot etcd guardado en /lab/etcd-backup.db' },
    ],
    hints: [
      'Ejecuta `kubectl create namespace secure`.',
      'Incluye ambos documentos YAML (`kind: NetworkPolicy` y `kind: RoleBinding`, con `namespace: secure`) separados por `---` en `/lab/k8s/security.yaml`.',
      'Ejecuta `etcdctl snapshot save /lab/etcd-backup.db`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/k8s');
    },
    linuxChecks: [
      {
        id: 'k8s-sec-ns',
        label: 'Namespace secure creado',
        checkLinux: (sim) => ok('k8s-sec-ns', 'Namespace secure creado', sim.k8sState.namespaces.includes('secure')),
      },
      {
        id: 'k8s-np-rbac',
        label: 'NetworkPolicy deny-all y RoleBinding read-pods en namespace secure',
        checkLinux: (sim) =>
          ok(
            'k8s-np-rbac',
            'NetworkPolicy deny-all y RoleBinding read-pods en namespace secure',
            sim.k8sState.networkPolicies.some((np) => np.name === 'deny-all' && np.namespace === 'secure') &&
              sim.k8sState.roleBindings.some((rb) => rb.name === 'read-pods' && rb.namespace === 'secure')
          ),
      },
      {
        id: 'k8s-etcd',
        label: 'Snapshot etcd guardado en /lab/etcd-backup.db',
        checkLinux: (sim) => {
          const snap = sim.readFile('/lab/etcd-backup.db') ?? '';
          return ok(
            'k8s-etcd',
            'Snapshot etcd guardado en /lab/etcd-backup.db',
            sim.k8sState.etcdSnapshots.includes('/lab/etcd-backup.db') && snap.includes('ETCD_SNAPSHOT_V3')
          );
        },
      },
    ],
  },

  // ==================== Terraform, Ansible & Multi-Nodo SSH ====================
  {
    id: 'iac-basico-terraform-init-plan-apply',
    title: 'IaC Básico: Flujo Terraform (HCL, init, plan, apply y state)',
    track: 'devops',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    lpicObjective: 'Terraform IaC',
    theory: {
      summary:
        'Terraform aprovisiona infraestructura declarativa descrita en ficheros `.tf` siguiendo cuatro pasos: `terraform init` (descarga providers), `terraform validate`/`plan` (previsualiza cambios) y `terraform apply` (crea los recursos y actualiza el state).',
      keyCommands: [
        { cmd: 'terraform init', desc: 'Inicializa proveedores y backend del proyecto' },
        { cmd: 'terraform plan / terraform apply -auto-approve', desc: 'Valida y aplica infraestructura declarativa' },
        { cmd: 'terraform state list', desc: 'Lista recursos registrados en el estado' },
      ],
    },
    mission:
      'En `/lab/terraform/main.tf` declara dos bloques `resource`: `resource "aws_vpc" "main" { cidr_block = "10.0.0.0/16" }` y `resource "aws_instance" "web" { instance_type = "t3.micro" }`. Luego inicializa con `terraform init` y despliega ambos recursos con `terraform apply -auto-approve`.',
    objectives: [
      { id: 'tf-init', label: 'Directorio Terraform inicializado (terraform init)' },
      { id: 'tf-res', label: 'Recursos aws_vpc.main y aws_instance.web en estado activo' },
    ],
    hints: [
      'Escribe los bloques `resource "aws_vpc" "main"` y `resource "aws_instance" "web"` en `/lab/terraform/main.tf`.',
      'Ejecuta `cd /lab/terraform && terraform init && terraform apply -auto-approve`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/terraform');
    },
    linuxChecks: [
      {
        id: 'tf-init',
        label: 'Directorio Terraform inicializado (terraform init)',
        checkLinux: (sim) => ok('tf-init', 'Directorio Terraform inicializado (terraform init)', sim.tfState.initialized),
      },
      {
        id: 'tf-res',
        label: 'Recursos aws_vpc.main y aws_instance.web en estado activo',
        checkLinux: (sim) =>
          ok(
            'tf-res',
            'Recursos aws_vpc.main y aws_instance.web en estado activo',
            sim.tfState.resources.some((r) => r.type === 'aws_vpc' && r.name === 'main') &&
              sim.tfState.resources.some((r) => r.type === 'aws_instance' && r.name === 'web')
          ),
      },
    ],
  },
  {
    id: 'iac-medio-ansible-inventory-playbook',
    title: 'IaC Intermedio: Inventarios Ansible y Ejecución Idempotente de Playbooks',
    track: 'devops',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    lpicObjective: 'Ansible IaC',
    theory: {
      summary:
        'Ansible automatiza múltiples servidores sin agente vía SSH usando inventarios INI (`[grupo]`) y playbooks YAML (`ansible-playbook`) que aplican configuraciones y arrancan servicios de forma idempotente.',
      keyCommands: [
        { cmd: 'ansible <grupo> -i <inv> -m ping', desc: 'Comprueba conectividad SSH con el inventario' },
        { cmd: 'ansible-playbook -i <inv> <playbook.yml>', desc: 'Ejecuta las tareas del playbook' },
      ],
    },
    mission:
      'Automatiza la flota web (`web01` y `web02`): (1) crea `/lab/ansible/inventory.ini` con el grupo `[web]` listando `web01` y `web02`; (2) crea `/lab/ansible/site.yml` con `hosts: web` y una tarea `service:` para `nginx`; (3) verifica conectividad (`ansible web -i /lab/ansible/inventory.ini -m ping`) y ejecuta el playbook (`ansible-playbook -i /lab/ansible/inventory.ini /lab/ansible/site.yml`).',
    objectives: [
      { id: 'ans-inv', label: 'Inventario /lab/ansible/inventory.ini define [web] con web01 y web02' },
      { id: 'ans-play', label: 'Playbook site.yml ejecutado dejando nginx activo en web01 y web02' },
    ],
    hints: [
      'En `/lab/ansible/inventory.ini` escribe `[web]`, debajo `web01` y `web02`.',
      'En `/lab/ansible/site.yml` escribe `hosts: web` y `name: Start nginx` con `nginx` activo.',
      'Ejecuta `ansible-playbook -i /lab/ansible/inventory.ini /lab/ansible/site.yml`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab/ansible');
      sim.remoteNodes = {
        web01: { hostname: 'web01', ip: '10.0.1.11', role: 'web', files: {}, services: { nginx: false } },
        web02: { hostname: 'web02', ip: '10.0.1.12', role: 'web', files: {}, services: { nginx: false } },
      };
    },
    linuxChecks: [
      {
        id: 'ans-inv',
        label: 'Inventario /lab/ansible/inventory.ini define [web] con web01 y web02',
        checkLinux: (sim) => {
          const inv = sim.readFile('/lab/ansible/inventory.ini') ?? '';
          return ok(
            'ans-inv',
            'Inventario /lab/ansible/inventory.ini define [web] con web01 y web02',
            inv.includes('[web]') && inv.includes('web01') && inv.includes('web02')
          );
        },
      },
      {
        id: 'ans-play',
        label: 'Playbook site.yml ejecutado dejando nginx activo en web01 y web02',
        checkLinux: (sim) =>
          ok(
            'ans-play',
            'Playbook site.yml ejecutado dejando nginx activo en web01 y web02',
            sim.ansibleState.playsRun.some((p) => p.playbook.includes('site.yml')) &&
              sim.remoteNodes.web01?.services.nginx === true &&
              sim.remoteNodes.web02?.services.nginx === true
          ),
      },
    ],
  },
  {
    id: 'iac-avanzado-multinode-ssh-bastion',
    title: 'Multi-Nodo Avanzado: Administración Remota vía SSH desde Bastion',
    track: 'devops',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 14,
    lpicObjective: 'Multi-Nodo SSH',
    theory: {
      summary:
        'En infraestructuras segmentadas se administra desde un nodo bastión saltando por `ssh <host>` de forma interactiva (`exit` para regresar) o ejecutando comandos puntuales remotos (`ssh <host> "<cmd>"`). Observa el mapa en la pestaña Topología.',
      keyCommands: [
        { cmd: 'ssh web01', desc: 'Abre sesión SSH interactiva en web01' },
        { cmd: 'ssh db01 "systemctl start postgresql"', desc: 'Ejecuta comando remoto directo sin dejar sesión abierta' },
        { cmd: 'exit', desc: 'Cierra la sesión SSH remota y vuelve al bastión' },
      ],
    },
    mission:
      'Desde este bastión administra dos nodos remotos: (1) conéctate por SSH a `web01`, inicia el servicio `nginx` (`systemctl start nginx`), cambia `/etc/app/mode` a `production` y regresa al bastión con `exit`; (2) inicia `postgresql` en `db01` usando `ssh db01 "systemctl start postgresql"`.',
    objectives: [
      { id: 'mn-web', label: 'web01 tiene nginx activo y /etc/app/mode = production' },
      { id: 'mn-db', label: 'db01 tiene postgresql activo' },
      { id: 'mn-exit', label: 'Sesión devuelta al bastión local (no dentro de SSH)' },
    ],
    hints: [
      'Ejecuta `ssh web01`, luego `systemctl start nginx`, `echo "production" > /etc/app/mode` y `exit`.',
      'Ejecuta `ssh db01 "systemctl start postgresql"`.',
    ],
    setupLinux: (sim) => {
      sim.remoteNodes = {
        web01: {
          hostname: 'web01',
          ip: '10.10.1.10',
          role: 'Frontend',
          files: { '/etc/app/mode': 'maintenance\n' },
          services: { nginx: false },
        },
        db01: {
          hostname: 'db01',
          ip: '10.10.2.20',
          role: 'Database',
          files: {},
          services: { postgresql: false },
        },
      };
    },
    linuxChecks: [
      {
        id: 'mn-web',
        label: 'web01 tiene nginx activo y /etc/app/mode = production',
        checkLinux: (sim) =>
          ok(
            'mn-web',
            'web01 tiene nginx activo y /etc/app/mode = production',
            sim.remoteNodes.web01?.services.nginx === true &&
              (sim.remoteNodes.web01?.files['/etc/app/mode'] ?? '').includes('production')
          ),
      },
      {
        id: 'mn-db',
        label: 'db01 tiene postgresql activo',
        checkLinux: (sim) =>
          ok('mn-db', 'db01 tiene postgresql activo', sim.remoteNodes.db01?.services.postgresql === true),
      },
      {
        id: 'mn-exit',
        label: 'Sesión devuelta al bastión local (no dentro de SSH)',
        checkLinux: (sim) =>
          ok('mn-exit', 'Sesión devuelta al bastión local (no dentro de SSH)', sim.activeRemoteHost === null),
      },
    ],
  },

  // ==================== Red Hat RHCSA (EX200) ====================
  {
    id: 'rhcsa-basico-firewalld-chrony-tuned',
    title: 'RHCSA EX200 Básico: Firewalld persistente, Chrony NTP y Tuned',
    track: 'lpic-101',
    environment: 'rocky',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    lpicObjective: 'RHCSA EX200',
    theory: {
      summary:
        'En RHEL/Rocky Linux (RHCSA EX200) las reglas persistentes de `firewall-cmd --permanent` requieren `firewall-cmd --reload` para activarse en tiempo de ejecución; `tuned-adm` ajusta perfiles del kernel y `chronyc` valida la sincronización NTP.',
      keyCommands: [
        { cmd: 'firewall-cmd --permanent --add-service=https && firewall-cmd --reload', desc: 'Abre servicio de forma persistente y recarga' },
        { cmd: 'tuned-adm profile throughput-performance', desc: 'Aplica perfil de rendimiento del sistema' },
        { cmd: 'chronyc sources', desc: 'Consulta fuentes horarias NTP activas' },
      ],
    },
    mission:
      'Configura el servidor Rocky Enterprise: (1) abre de forma permanente el servicio `https` y el puerto `8443/tcp` en `firewall-cmd` y recarga con `--reload`; (2) cambia el perfil `tuned-adm` a `throughput-performance`; (3) guarda `chronyc sources > /lab/ntp.txt`.',
    objectives: [
      { id: 'rh-fw', label: 'firewalld activo con https y 8443/tcp persistentes y recargados' },
      { id: 'rh-tuned', label: 'Perfil tuned activo en throughput-performance' },
      { id: 'rh-ntp', label: 'Fuentes NTP verificadas en /lab/ntp.txt' },
    ],
    hints: [
      'Ejecuta `firewall-cmd --permanent --add-service=https`, `firewall-cmd --permanent --add-port=8443/tcp` y `firewall-cmd --reload`.',
      'Ejecuta `tuned-adm profile throughput-performance` y `chronyc sources > /lab/ntp.txt`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/lab');
    },
    linuxChecks: [
      {
        id: 'rh-fw',
        label: 'firewalld activo con https y 8443/tcp persistentes y recargados',
        checkLinux: (sim) =>
          ok(
            'rh-fw',
            'firewalld activo con https y 8443/tcp persistentes y recargados',
            sim.rhcsaState.firewalldServices.includes('https') &&
              sim.rhcsaState.firewalldPorts.includes('8443/tcp')
          ),
      },
      {
        id: 'rh-tuned',
        label: 'Perfil tuned activo en throughput-performance',
        checkLinux: (sim) =>
          ok(
            'rh-tuned',
            'Perfil tuned activo en throughput-performance',
            sim.rhcsaState.tunedProfile === 'throughput-performance'
          ),
      },
      {
        id: 'rh-ntp',
        label: 'Fuentes NTP verificadas en /lab/ntp.txt',
        checkLinux: (sim) => {
          const ntp = sim.readFile('/lab/ntp.txt') ?? '';
          return ok('rh-ntp', 'Fuentes NTP verificadas en /lab/ntp.txt', ntp.includes('ntp.corp.local'));
        },
      },
    ],
  },
  {
    id: 'rhcsa-medio-podman-rootless-systemd',
    title: 'RHCSA EX200 Intermedio: Contenedores Podman y Unidades Systemd',
    track: 'lpic-101',
    environment: 'rocky',
    difficulty: 'Intermedio',
    estimatedMinutes: 14,
    lpicObjective: 'RHCSA EX200',
    theory: {
      summary:
        'RHCSA EX200 utiliza `podman` sin demonio root para ejecutar contenedores y `podman generate systemd` para integrarlos como servicios gestionados tras reinicios.',
      keyCommands: [
        { cmd: 'podman run -d --name <nombre> -p 8080:80 nginx', desc: 'Lanza contenedor en segundo plano con Podman' },
        { cmd: 'podman generate systemd --name <nombre> > /etc/systemd/system/...service', desc: 'Genera unidad systemd del contenedor' },
      ],
    },
    mission:
      'Despliega un servicio web rootless con Podman: (1) ejecuta `podman run -d --name web-rhcsa -p 8080:80 nginx`; (2) genera su unidad systemd en `/etc/systemd/system/container-web-rhcsa.service` usando `podman generate systemd --name web-rhcsa`.',
    objectives: [
      { id: 'pod-run', label: 'Contenedor Podman web-rhcsa corriendo en puerto 8080:80' },
      { id: 'pod-sysd', label: 'Archivo /etc/systemd/system/container-web-rhcsa.service generado' },
    ],
    hints: [
      'Ejecuta `podman run -d --name web-rhcsa -p 8080:80 nginx`.',
      'Ejecuta `podman generate systemd --name web-rhcsa > /etc/systemd/system/container-web-rhcsa.service`.',
    ],
    setupLinux: (sim) => {
      sim.ensureDir('/etc/systemd/system');
    },
    linuxChecks: [
      {
        id: 'pod-run',
        label: 'Contenedor Podman web-rhcsa corriendo en puerto 8080:80',
        checkLinux: (sim) =>
          ok(
            'pod-run',
            'Contenedor Podman web-rhcsa corriendo en puerto 8080:80',
            sim.rhcsaState.podmanContainers.some((c) => c.name === 'web-rhcsa' && c.status === 'running')
          ),
      },
      {
        id: 'pod-sysd',
        label: 'Archivo /etc/systemd/system/container-web-rhcsa.service generado',
        checkLinux: (sim) => {
          const unit = sim.readFile('/etc/systemd/system/container-web-rhcsa.service') ?? '';
          return ok(
            'pod-sysd',
            'Archivo /etc/systemd/system/container-web-rhcsa.service generado',
            unit.includes('ExecStart=/usr/bin/podman start web-rhcsa')
          );
        },
      },
    ],
  },
  {
    id: 'rhcsa-avanzado-selinux-lvm-hardening',
    title: 'RHCSA EX200 Avanzado: SELinux Enforcing, Restorecon, HTTP y Tuning VM',
    track: 'lpic-101',
    environment: 'rocky',
    difficulty: 'Avanzado',
    estimatedMinutes: 14,
    lpicObjective: 'RHCSA EX200',
    theory: {
      summary:
        'Un servidor web en RHEL exige `SELinux` en modo `Enforcing`, contexto correcto (`httpd_sys_content_t` restaurado con `restorecon`) en `/var/www/html`, apertura de `http` en `firewalld` y perfil `virtual-guest` en VMs.',
      keyCommands: [
        { cmd: 'setenforce 1 && restorecon -vR /var/www/html', desc: 'Activa Enforcing y reetiqueta contextos SELinux' },
        { cmd: 'firewall-cmd --permanent --add-service=http && firewall-cmd --reload', desc: 'Permite tráfico HTTP' },
        { cmd: 'tuned-adm profile virtual-guest', desc: 'Optimiza perfil para máquina virtual' },
      ],
    },
    mission:
      'Resuelve el bloqueo del servidor web en Rocky: (1) cambia SELinux de `Permissive` a `Enforcing` (`setenforce 1`); (2) restaura el contexto de `/var/www/html` con `restorecon -vR /var/www/html`; (3) permite `http` de forma persistente en `firewall-cmd` y recarga; (4) establece el perfil `tuned-adm profile virtual-guest`.',
    objectives: [
      { id: 'rh-selinux', label: 'SELinux en modo Enforcing y /var/www/html con contexto httpd_sys_content_t' },
      { id: 'rh-http-tuned', label: 'Servicio http activo en firewalld y perfil tuned virtual-guest' },
    ],
    hints: [
      'Ejecuta `setenforce 1` y `restorecon -vR /var/www/html`.',
      'Ejecuta `firewall-cmd --permanent --add-service=http`, `firewall-cmd --reload` y `tuned-adm profile virtual-guest`.',
    ],
    setupLinux: (sim) => {
      sim.selinuxMode = 'Permissive';
      sim.ensureDir('/var/www/html');
      sim.writeFile('/var/www/html/index.html', '<h1>Rocky Enterprise</h1>\n');
      sim.selinuxContexts['/var/www/html'] = 'unconfined_u:object_r:user_tmp_t:s0';
    },
    linuxChecks: [
      {
        id: 'rh-selinux',
        label: 'SELinux en modo Enforcing y /var/www/html con contexto httpd_sys_content_t',
        checkLinux: (sim) =>
          ok(
            'rh-selinux',
            'SELinux en modo Enforcing y /var/www/html con contexto httpd_sys_content_t',
            sim.selinuxMode === 'Enforcing' &&
              (sim.selinuxContexts['/var/www/html'] ?? '').includes('httpd_sys_content_t')
          ),
      },
      {
        id: 'rh-http-tuned',
        label: 'Servicio http activo en firewalld y perfil tuned virtual-guest',
        checkLinux: (sim) =>
          ok(
            'rh-http-tuned',
            'Servicio http activo en firewalld y perfil tuned virtual-guest',
            sim.rhcsaState.firewalldServices.includes('http') && sim.rhcsaState.tunedProfile === 'virtual-guest'
          ),
      },
    ],
  },

  // ==================== Google Cloud ACE & SRE Observability ====================
  {
    id: 'gcp-basico-compute-storage-iam',
    title: 'GCP ACE Básico: Compute Engine, Cloud Storage y Permisos IAM',
    track: 'cloud-net',
    environment: 'debian',
    difficulty: 'Básico',
    estimatedMinutes: 12,
    lpicObjective: 'GCP ACE',
    theory: {
      summary:
        'Con la CLI `gcloud` en Google Cloud Associate Cloud Engineer se fija el proyecto activo (`gcloud config set project`), se crean VMs en Compute Engine (`gcloud compute instances`), buckets `gs://` en Cloud Storage y políticas IAM por proyecto.',
      keyCommands: [
        { cmd: 'gcloud config set project <proyecto>', desc: 'Establece el proyecto GCP activo' },
        { cmd: 'gcloud compute instances create <vm> --zone <z> --machine-type e2-medium', desc: 'Crea VM en Compute Engine' },
        { cmd: 'gcloud storage buckets create gs://<bucket>', desc: 'Crea bucket en Cloud Storage' },
      ],
    },
    mission:
      'Despliega el proyecto `prod-ace-01` en GCP: (1) selecciona el proyecto `prod-ace-01`; (2) crea la instancia `vm-api-01` en zona `europe-west1-b` tipo `e2-medium`; (3) crea el bucket `gs://ace-logs-01`; (4) asigna `roles/viewer` a `user:ops@corp.io` en `prod-ace-01`.',
    objectives: [
      { id: 'gcp-vm', label: 'Proyecto prod-ace-01 activo e instancia vm-api-01 (e2-medium) RUNNING' },
      { id: 'gcp-bkt-iam', label: 'Bucket ace-logs-01 y binding IAM user:ops@corp.io -> roles/viewer' },
    ],
    hints: [
      'Ejecuta `gcloud config set project prod-ace-01` y `gcloud compute instances create vm-api-01 --zone europe-west1-b --machine-type e2-medium`.',
      'Ejecuta `gcloud storage buckets create gs://ace-logs-01` y `gcloud projects add-iam-policy-binding prod-ace-01 --member=user:ops@corp.io --role=roles/viewer`.',
    ],
    linuxChecks: [
      {
        id: 'gcp-vm',
        label: 'Proyecto prod-ace-01 activo e instancia vm-api-01 (e2-medium) RUNNING',
        checkLinux: (sim) =>
          ok(
            'gcp-vm',
            'Proyecto prod-ace-01 activo e instancia vm-api-01 (e2-medium) RUNNING',
            sim.gcpState.project === 'prod-ace-01' &&
              sim.gcpState.instances.some((i) => i.name === 'vm-api-01' && i.machineType === 'e2-medium')
          ),
      },
      {
        id: 'gcp-bkt-iam',
        label: 'Bucket ace-logs-01 y binding IAM user:ops@corp.io -> roles/viewer',
        checkLinux: (sim) =>
          ok(
            'gcp-bkt-iam',
            'Bucket ace-logs-01 y binding IAM user:ops@corp.io -> roles/viewer',
            sim.gcpState.buckets.includes('ace-logs-01') &&
              sim.gcpState.iamBindings.some((b) => b.member === 'user:ops@corp.io' && b.role === 'roles/viewer')
          ),
      },
    ],
  },
  {
    id: 'sre-medio-postgres-redis-tuning',
    title: 'SRE Intermedio: Índices PostgreSQL y Caché Redis con TTL',
    track: 'devops',
    environment: 'debian',
    difficulty: 'Intermedio',
    estimatedMinutes: 12,
    lpicObjective: 'SRE / DB',
    theory: {
      summary:
        'Para aliviar latencias en bases de datos y APIs, los equipos SRE optimizan consultas lentas creando índices en PostgreSQL (`psql`) y descargan lecturas repetidas usando caché en memoria Redis con expiración (`EXPIRE`).',
      keyCommands: [
        { cmd: 'psql -c "CREATE INDEX idx_orders_date ON orders(created_at);"', desc: 'Crea índice de aceleración SQL' },
        { cmd: 'redis-cli SET <clave> <valor> / EXPIRE <clave> <seg>', desc: 'Almacena clave en caché con TTL' },
      ],
    },
    mission:
      'Optimiza el rendimiento del backend: (1) en PostgreSQL crea el índice `idx_orders_date` sobre la tabla `orders` (`psql -c "CREATE INDEX idx_orders_date ON orders(created_at);"`); (2) en Redis guarda la clave `session:health` con valor `ok` y configúrale un TTL de `300` segundos.',
    objectives: [
      { id: 'sre-pg', label: 'Índice idx_orders_date creado en PostgreSQL' },
      { id: 'sre-redis', label: 'Clave Redis session:health=ok con TTL de 300s' },
    ],
    hints: [
      'Ejecuta `psql -c "CREATE INDEX idx_orders_date ON orders(created_at);"`.',
      'Ejecuta `redis-cli SET session:health ok` y `redis-cli EXPIRE session:health 300`.',
    ],
    linuxChecks: [
      {
        id: 'sre-pg',
        label: 'Índice idx_orders_date creado en PostgreSQL',
        checkLinux: (sim) =>
          ok('sre-pg', 'Índice idx_orders_date creado en PostgreSQL', sim.sreState.pgIndexes.includes('idx_orders_date')),
      },
      {
        id: 'sre-redis',
        label: 'Clave Redis session:health=ok con TTL de 300s',
        checkLinux: (sim) => {
          const item = sim.sreState.redis['session:health'];
          return ok(
            'sre-redis',
            'Clave Redis session:health=ok con TTL de 300s',
            Boolean(item && item.value === 'ok' && item.ttl === 300)
          );
        },
      },
    ],
  },
  {
    id: 'sre-avanzado-502-oom-postmortem',
    title: 'SRE Avanzado: Recuperación de Caída 502, Lock Residual y Post-Mortem',
    track: 'devops',
    environment: 'debian',
    difficulty: 'Avanzado',
    estimatedMinutes: 15,
    lpicObjective: 'SRE Incident',
    theory: {
      summary:
        'Un buen flujo SRE primero mitiga el impacto en producción (limpiar bloqueos residuales, levantar el balanceador `nginx`, restaurar flag de salud en Redis) y luego documenta un post-mortem sin culpas detallando causa raíz y prevención.',
      keyCommands: [
        { cmd: 'rm -f /var/run/app.lock && systemctl start nginx', desc: 'Libera lock residual y levanta proxy web' },
        { cmd: 'redis-cli SET app:ready true', desc: 'Marca servicio saludable para healthcheck' },
      ],
    },
    mission:
      'El portal devuelve error 502: (1) elimina `/var/run/app.lock` y arranca `nginx`; (2) actualiza en Redis la clave `app:ready` a `true`; (3) redacta `/lab/postmortem.md` incluyendo `502` y `root cause` resumiendo el fallo.',
    objectives: [
      { id: 'sre-recover', label: 'nginx activo, /var/run/app.lock eliminado y Redis app:ready = true' },
      { id: 'sre-pm', label: '/lab/postmortem.md redactado con 502 y root cause' },
    ],
    hints: [
      'Ejecuta `rm -f /var/run/app.lock`, `systemctl start nginx` y `redis-cli SET app:ready true`.',
      'Escribe el resumen en `/lab/postmortem.md` con `echo "502 incident root cause: stale lock" > /lab/postmortem.md`.',
    ],
    setupLinux: (sim) => {
      sim.services.set('nginx', { active: false, enabled: true });
      sim.writeFile('/var/run/app.lock', 'pid=9124\n');
      sim.sreState.redis['app:ready'] = { value: 'false', ttl: -1 };
      sim.ensureDir('/lab');
    },
    linuxChecks: [
      {
        id: 'sre-recover',
        label: 'nginx activo, /var/run/app.lock eliminado y Redis app:ready = true',
        checkLinux: (sim) =>
          ok(
            'sre-recover',
            'nginx activo, /var/run/app.lock eliminado y Redis app:ready = true',
            sim.services.get('nginx')?.active === true &&
              !sim.nodes.has('/var/run/app.lock') &&
              sim.sreState.redis['app:ready']?.value === 'true'
          ),
      },
      {
        id: 'sre-pm',
        label: '/lab/postmortem.md redactado con 502 y root cause',
        checkLinux: (sim) => {
          const pm = (sim.readFile('/lab/postmortem.md') ?? '').toLowerCase();
          return ok('sre-pm', '/lab/postmortem.md redactado con 502 y root cause', pm.includes('502') && pm.includes('root cause'));
        },
      },
    ],
  },
  {
    id: 'multinode-ha-failover-ssh',
    title: 'LPIC-3 HA Multi-Nodo: Recuperación Remota SSH y Reincorporación Pacemaker',
    track: 'lpic-3',
    environment: 'rocky',
    difficulty: 'Avanzado',
    estimatedMinutes: 14,
    lpicObjective: 'LPIC-3 306',
    theory: {
      summary:
        'Tras un mantenimiento en un nodo secundario (`node2`) dentro de un clúster HA, el operador comprueba/arranca el demonio remoto vía `ssh node2` y luego saca al nodo del estado `standby` en Pacemaker con `pcs node unstandby`.',
      keyCommands: [
        { cmd: 'ssh node2 "systemctl start haproxy"', desc: 'Levanta HAProxy en el nodo remoto' },
        { cmd: 'pcs node unstandby node2', desc: 'Reincorpora node2 al clúster activo' },
      ],
    },
    mission:
      'Reincorpora el nodo secundario `node2` al clúster: (1) inicia `haproxy` en `node2` vía SSH (`ssh node2 "systemctl start haproxy"` o sesión interactiva); (2) vuelve al nodo principal si abriste SSH y ejecuta `pcs node unstandby node2`.',
    objectives: [
      { id: 'ha-rem-hp', label: 'Servicio haproxy activo en nodo remoto node2' },
      { id: 'ha-unstandby', label: 'node2 reincorporado en estado online con pcs node unstandby node2' },
    ],
    hints: [
      'Ejecuta `ssh node2 "systemctl start haproxy"`.',
      'Ejecuta `pcs node unstandby node2` y comprueba `pcs status`.',
    ],
    setupLinux: (sim) => {
      sim.clusterNodes = [
        { name: 'node1', state: 'online' },
        { name: 'node2', state: 'standby' },
      ];
      sim.remoteNodes = {
        node2: {
          hostname: 'node2',
          ip: '10.10.30.12',
          role: 'HA Standby',
          files: { '/etc/haproxy/haproxy.cfg': 'frontend vip\n  bind *:80\n' },
          services: { haproxy: false },
        },
      };
    },
    linuxChecks: [
      {
        id: 'ha-rem-hp',
        label: 'Servicio haproxy activo en nodo remoto node2',
        checkLinux: (sim) =>
          ok('ha-rem-hp', 'Servicio haproxy activo en nodo remoto node2', sim.remoteNodes.node2?.services.haproxy === true),
      },
      {
        id: 'ha-unstandby',
        label: 'node2 reincorporado en estado online con pcs node unstandby node2',
        checkLinux: (sim) =>
          ok(
            'ha-unstandby',
            'node2 reincorporado en estado online con pcs node unstandby node2',
            sim.clusterNodes.some((n) => n.name === 'node2' && n.state === 'online') && sim.activeRemoteHost === null
          ),
      },
    ],
  },
];
