import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  BrowserStore,
  createEmptyWebStore,
  mergeWebStores,
  storageKeyForUser,
} from '../src/services/browserStore';
import { BASH_COMMANDS } from '../src/data/bashCommands';
import { explainCommand } from '../src/data/commandExplainer';
import {
  AZ104_PRACTICE_QUESTIONS,
  AZ900_PRACTICE_QUESTIONS,
  AWSSAA_PRACTICE_QUESTIONS,
  CCNA_PRACTICE_QUESTIONS,
  SECPLUS_PRACTICE_QUESTIONS,
} from '../src/data/certPracticeData';
import { EXAM_QUESTIONS } from '../src/data/examQuestions';
import {
  parseCertPracticeCsv,
  parseLpic3FullCsv,
  parseLpicPracticeCsv,
  parseMd102PracticeCsv,
} from '../src/data/lpicCsvParser';
import { LPIC_PRACTICE_QUESTIONS, LPIC_PRACTICE_SECTIONS } from '../src/data/lpicPracticeData';
import { LPIC3_PRACTICE_QUESTIONS, LPIC3_PRACTICE_SECTIONS } from '../src/data/lpic3PracticeData';
import { MD102_PRACTICE_QUESTIONS, MD102_PRACTICE_SECTIONS } from '../src/data/md102PracticeData';
import { LABS } from '../src/data/labs';
import { BUILTIN_FLASHCARDS, buildDynamicWrongFlashcards, scheduleFlashcard } from '../src/data/flashcardsData';
import { gradePbq, PBQ_CHALLENGES } from '../src/data/pbqData';
import { POWERSHELL_COMMANDS } from '../src/data/powershellCommands';
import { LEARNING_ROADMAPS } from '../src/data/roadmaps';
import { computeCertificationReadiness } from '../src/components/ReadinessRadar';
import { createPracticeSandboxSim } from '../src/engines/linuxSim';
import { WindowsSimulator } from '../src/engines/windowsSim';
import { BrowserStore } from '../src/services/browserStore';
import { WebLabManager } from '../src/services/webLabManager';

test('All 149 web labs exist and pass when solved via WebLabManager', async () => {
  assert.equal(LABS.length, 149);

  const mgr = new WebLabManager(new BrowserStore('lpic-103-pipes'));

  const solutions: Record<string, { cmds?: string[]; script?: string; path?: string; args?: string }> = {
    'lpic-103-pipes': {
      cmds: [
        'grep "Failed password" /lab/auth.log > /lab/failed.log',
        'grep -oE "([0-9]{1,3}\\.){3}[0-9]{1,3}" /lab/failed.log | sort | uniq -c | sort -nr > /lab/top_ips.txt',
      ],
    },
    'linux-basico-fhs-archivos': {
      cmds: [
        'mkdir -p /lab/organizado/{docs,logs,scripts}',
        'cp /lab/desorden/*.txt /lab/organizado/docs/',
        'mv /lab/desorden/*.log /lab/organizado/logs/',
        'rm /lab/desorden/basura.tmp',
        'find /lab/organizado -type f > /lab/organizado/inventario.txt',
      ],
    },
    'linux-basico-procesos-sistema': {
      cmds: ['kill $(cat /lab/run.pid)', 'uname -r > /lab/kernel.txt', 'df -h / > /lab/disco.txt'],
    },
    'linux-basico-debian-pkgs': {
      cmds: ['dpkg -S /bin/bash > /lab/bash_owner.txt', 'dpkg -l grep | grep "^ii" > /lab/grep_status.txt'],
    },
    'linux-basico-rocky-users': {
      cmds: ['groupadd operadores', 'useradd -m -G operadores luis', 'mkdir -p /lab/operaciones', 'chown luis:operadores /lab/operaciones'],
    },
    'prog-basico-bash-intro': {
      path: '/home/student/estado_flota.sh',
      script: `#!/usr/bin/env bash
OUT="/lab/estado_flota.txt"
: > "$OUT"
for srv in web01 db01 cache01; do
  if [ -f "/lab/flags/$srv.ok" ]; then echo "$srv: ONLINE" >> "$OUT"; else echo "$srv: OFFLINE" >> "$OUT"; fi
done`,
    },
    'prog-basico-python-intro': {
      path: '/home/student/resumen_logs.py',
      script: `from pathlib import Path
lines = Path("/lab/app.log").read_text(encoding="utf-8").splitlines()
counts = {"INFO": 0, "WARN": 0, "ERROR": 0}
for line in lines:
    for lvl in counts:
        if lvl in line: counts[lvl] += 1
Path("/lab/resumen.txt").write_text("\\n".join(f"{k}={v}" for k, v in counts.items()) + "\\n")`,
    },
    'lpic-104-perms': {
      cmds: ['chmod 750 /lab/secreto.sh', 'chmod 1777 /lab/compartido', 'ln -s /lab/releases/v2 /lab/current'],
    },
    'lpic-102-rocky-pkgs': {
      cmds: ['rpm -qf /usr/bin/gawk > /lab/gawk_pkg.txt', 'rpm -ql bash | grep -E "^(/etc|/usr/bin)" > /lab/bash_files.txt'],
    },
    'prog-bash-backup': {
      path: '/home/student/backup.sh',
      script: `#!/usr/bin/env bash
mkdir -p /lab/backups
tar -czf /lab/backups/datos.tar.gz -C /lab datos
if [ $? -eq 0 ]; then echo "BACKUP_OK" > /lab/backups/status.log; fi`,
    },
    'lpic-medio-sed-awk-xargs': {
      cmds: [
        'sed -i -e "s/MODE=debug/MODE=production/" -e "s/PORT=3000/PORT=8080/" /lab/config/app.ini',
        "awk -F, 'NR>1 {sum+=$3} END {print sum}' /lab/ventas.csv > /lab/total_ventas.txt",
        'find /lab/cache -type f -name "*.tmp" -print0 | xargs -0 rm -f',
      ],
    },
    'lpic-medio-procesos-cron': {
      cmds: [
        'nice -n 15 nohup sleep 300 >/dev/null 2>&1 </dev/null & echo $! > /lab/nice.pid',
        'echo "30 3 * * * root /usr/local/bin/clean.sh" > /etc/cron.d/limpieza',
      ],
    },
    'lpic-medio-discos-fstab': {
      cmds: [
        'truncate -s 20M /lab/disco.img',
        'mkfs.ext4 -F /lab/disco.img',
        'UUID=$(blkid -s UUID -o value /lab/disco.img)',
        'echo "UUID=$UUID /mnt/datos ext4 defaults,noexec 0 2" > /lab/fstab.lab',
      ],
    },
    'lpic-medio-rocky-red-usuarios': {
      cmds: [
        'useradd auditor',
        'usermod -L auditor',
        'echo "%operadores ALL=(ALL) NOPASSWD: /usr/bin/systemctl" > /etc/sudoers.d/operadores',
        'chmod 0440 /etc/sudoers.d/operadores',
        'ip -4 addr show lo > /lab/loopback.txt',
      ],
    },
    'lpic-medio-compresion-regex': {
      cmds: [
        'mkdir -p /lab/extraido',
        'tar -xJf /lab/paquete.tar.xz -C /lab/extraido',
        'grep -E "^(ERR|CRIT)-[0-9]{3}:" /lab/extraido/events.log > /lab/criticos.txt',
        'tar -cjf /lab/criticos.tar.bz2 -C /lab criticos.txt',
      ],
    },
    'net-multi-http-diag': {
      cmds: [
        'curl -s http://srv-target:8080/health.json > /lab/api_health.json',
        'curl -I -s http://srv-target:8080/info.txt > /lab/http_headers.txt',
        'ip route > /lab/rutas.txt',
      ],
    },
    'prog-medio-bash-cli': {
      path: '/home/student/healthcheck.sh',
      script: `#!/usr/bin/env bash
set -euo pipefail
TARGET="\${1:-}"
count_confs() {
  local dir="$1"
  find "$dir" -maxdepth 1 -type f -name "*.conf" | wc -l
}
if [ -z "$TARGET" ] || [ ! -d "$TARGET" ]; then echo "Error" >&2; exit 1; fi
COUNT=$(count_confs "$TARGET")
echo "CONF_COUNT=$COUNT" > /lab/health.out`,
    },
    'prog-medio-python-cli': {
      path: '/home/student/net_audit.py',
      script: `import argparse, json, re, subprocess
from pathlib import Path
p = argparse.ArgumentParser()
p.add_argument("--input", default="/lab/services.txt")
p.add_argument("--output", default="/lab/services_audit.json")
a = p.parse_args()
items = []
for line in Path(a.input).read_text().splitlines():
    s = line.strip()
    if not s or s.startswith("#"): continue
    m = re.match(r"^([a-zA-Z0-9_-]+):(\\d+)$", s)
    if m: items.append({"name": m.group(1), "port": int(m.group(2))})
items.sort(key=lambda x: x["port"])
ver = subprocess.run(["python3", "--version"], capture_output=True, text=True, check=True).stdout.strip()
Path(a.output).write_text(json.dumps({"python_version": ver, "services": items}))`,
    },
    'prog-python-audit': {
      path: '/home/student/audit.py',
      script: `import json, stat
from pathlib import Path
TARGET = Path("/lab/audit_target")
REPORT = Path("/lab/audit_report.json")
insecure = [str(p) for p in TARGET.rglob("*") if p.is_file() and (p.stat().st_mode & stat.S_IWOTH)]
REPORT.write_text(json.dumps({"insecure_files": sorted(insecure)}, indent=2))`,
    },
    'lpic-avanzado-troubleshooting-permisos-path': {
      cmds: [
        'sed -i "s/\\r$//" /lab/deploy/start_app.sh',
        'chmod 750 /lab/deploy/start_app.sh',
        'chown appuser:appgrp /lab/deploy/data',
        'chmod 2770 /lab/deploy/data',
        'ln -sfn /lab/deploy/v3 /lab/deploy/current',
      ],
    },
    'lpic-avanzado-hardening-suid-find': {
      cmds: [
        'find /lab/bin_audit -type f -perm -4000 > /lab/suid_found.txt',
        'find /lab/bin_audit -type f -perm -4000 -exec chmod u-s {} +',
        'find /lab/bin_audit -type f -size +100k > /lab/large_files.txt',
      ],
    },
    'lpic-avanzado-rocky-rpm-ldd-systemd': {
      cmds: [
        'ldd /usr/bin/bash > /lab/bash_libs.txt',
        'rpm -qc cronie > /lab/cronie_configs.txt',
        `cat <<'EOF' > /etc/systemd/system/backup-agent.service
[Unit]
Description=Backup Agent
[Service]
ExecStart=/usr/local/bin/backup-agent.sh
[Install]
WantedBy=multi-user.target
EOF`,
      ],
    },
    'net-multi-tcp-audit': {
      path: '/home/student/port_audit.py',
      script: `import json, socket
from pathlib import Path
open_ports = []
for port in [8080, 9090, 9999]:
    try:
        with socket.create_connection(("srv-target", port), timeout=1.5):
            open_ports.append(port)
    except OSError:
        pass
Path("/lab/open_ports.json").write_text(json.dumps({"host": "srv-target", "open_ports": sorted(open_ports)}))`,
    },
    'prog-avanzado-bash-logrotate-trap': {
      path: '/home/student/safe_rotate.sh',
      script: `#!/usr/bin/env bash
set -euo pipefail
LOCK="/lab/rotate.lock"
LOG="/lab/logs/app.log"
ARCHIVE="/lab/logs/app.log.1.gz"
if [ -e "$LOCK" ]; then echo "Locked" >&2; exit 1; fi
touch "$LOCK"
trap 'rm -f "$LOCK"' EXIT
gzip -c "$LOG" > "$ARCHIVE"
: > "$LOG"`,
    },
    'prog-avanzado-python-incident-responder': {
      path: '/home/student/incident_report.py',
      script: `import argparse, json, re, subprocess
from collections import Counter
from pathlib import Path
p = argparse.ArgumentParser()
p.add_argument("--log", default="/lab/firewall.log")
p.add_argument("--out", default="/lab/incident_report.json")
a = p.parse_args()
ips, ports = Counter(), Counter()
for line in Path(a.log).read_text().splitlines():
    m = re.search(r"DENY\\s+SRC=([\\d.]+)\\s+DPT=(\\d+)", line)
    if m:
        ips[m.group(1)] += 1
        ports[m.group(2)] += 1
blocked = sorted(ip for ip, c in ips.items() if c >= 3)
Path(a.out).write_text(json.dumps({"blocked_ips": blocked, "top_ports": dict(ports), "disk_use_percent": 12, "severity": "HIGH" if blocked else "LOW"}))`,
    },
    'prog-avanzado-python-unittest-api': {
      path: '/home/student/test_sys_metrics.py',
      script: `import sys, unittest
sys.path.insert(0, "/home/student")
from sys_metrics import is_disk_critical, parse_load_avg
class TestSysMetrics(unittest.TestCase):
    def test_parse_load_avg(self): self.assertEqual(parse_load_avg("load average: 1.25, 0.90, 0.50"), 1.25)
    def test_disk_thresholds(self):
        self.assertTrue(is_disk_critical("90%"))
        self.assertTrue(is_disk_critical("85%"))
        self.assertFalse(is_disk_critical("40%"))
    def test_invalid_percent_raises(self):
        with self.assertRaises(ValueError): is_disk_critical("invalid")
if __name__ == "__main__": unittest.main()`,
    },
    'win-services-acl': {
      cmds: [
        'Start-Service -Name Spooler',
        'Set-Service -Name WinRM -StartupType Automatic',
        'Start-Service -Name WinRM',
        'icacls C:\\Empresa\\Finanzas /grant BUILTIN\\Users:RX',
      ],
    },
    'win-basico-eventos-usuarios': {
      cmds: [
        'New-LocalUser -Name sofia.diaz -NoPassword',
        'Add-LocalGroupMember -Group Soporte -Member sofia.diaz',
        'Disable-LocalUser -Name ana.lopez',
        'Get-EventLog -LogName System -EntryType Error > C:\\Logs\\errores_system.txt',
      ],
    },
    'win-ps-automation': {
      path: 'C:\\Empresa\\Scripts\\check_services.ps1',
      script: `$detenidos = Get-Service | Where-Object { $_.Status -eq 'Stopped' }
foreach ($svc in $detenidos) {
  Start-Service -Name $svc.Name
}
Set-Content -Path C:\\Empresa\\Scripts\\report.txt -Value "REMEDIACION_COMPLETA"`,
    },
    'win-medio-smb-firewall': {
      cmds: [
        'New-Item -ItemType Directory -Path C:\\Empresa\\Compartida',
        'New-SmbShare -Name Datos -Path C:\\Empresa\\Compartida -FullAccess "BUILTIN\\Administrators" -ReadAccess "BUILTIN\\Users"',
        'New-NetFirewallRule -DisplayName Permitir-WinRM -Direction Inbound -Protocol TCP -LocalPort 5985 -Action Allow',
        'Disable-NetFirewallRule -DisplayName Permitir-Telnet',
      ],
    },
    'win-medio-ps-funciones-errores': {
      path: 'C:\\Empresa\\Scripts\\auditoria_win.ps1',
      script: `function Test-CriticalService {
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
foreach ($n in @("Spooler", "W32Time", "ServicioInexistente")) {
  $resultados += Test-CriticalService -Name $n
}
$resultados | ConvertTo-Json | Set-Content -Path C:\\Empresa\\Scripts\\audit_win.json
Register-ScheduledTask -TaskName "BackupDiario" -Execute "C:\\Empresa\\Scripts\\auditoria_win.ps1" -Schedule "Daily"`,
    },
    'win-ps-csv-json': {
      path: 'C:\\Empresa\\Scripts\\provision_users.ps1',
      script: `$altas = Import-Csv -Path C:\\Empresa\\altas.csv
foreach ($row in $altas) {
  New-LocalUser -Name $row.Usuario -Description $row.Rol -NoPassword
  Add-LocalGroupMember -Group $row.Grupo -Member $row.Usuario
}
Get-LocalUser | ConvertTo-Json | Set-Content -Path C:\\Empresa\\Scripts\\users_export.json`,
    },
    'win-avanzado-ad-gpo': {
      cmds: [
        'New-ADOrganizationalUnit -Name Ingenieria -Path "DC=corp,DC=local"',
        'New-ADOrganizationalUnit -Name Contabilidad -Path "DC=corp,DC=local"',
        'New-ADUser -Name "Elena Vega" -SamAccountName elena.vega -Path "OU=Ingenieria,DC=corp,DC=local"',
        'Add-ADGroupMember -Identity DevOps -Members elena.vega',
        'New-GPO -Name Politica-Bloqueo-USB',
        'New-GPLink -Name Politica-Bloqueo-USB -Target "OU=Ingenieria,DC=corp,DC=local"',
      ],
    },
    'win-avanzado-ps-hardening-remediacion': {
      path: 'C:\\Empresa\\Scripts\\hardening_audit.ps1',
      script: `[CmdletBinding()]
param([string]$OutPath = "C:\\Empresa\\Scripts\\hardening_report.json")
$actions = @()
Disable-NetFirewallRule -DisplayName Permitir-Telnet
$actions += "Telnet disabled"
Disable-ADAccount -Identity temp.externo
$actions += "temp.externo disabled"
icacls C:\\Empresa\\Finanzas /grant BUILTIN\\Users:RX
$actions += "Finanzas ACL fixed"
[PSCustomObject]@{ ActionsTaken = $actions; Compliant = $true } | ConvertTo-Json | Set-Content -Path $OutPath`,
    },
    'prog-avanzado-ps-test-suite': {
      path: 'C:\\Empresa\\Scripts\\Test-WinAdmin.ps1',
      script: `$passed = 0
$failed = 0
function Assert-Condition {
    param([string]$Name, [bool]$Condition)
    if ($Condition) {
        $script:passed++
    } else {
        $script:failed++
    }
}
Start-Service -Name Spooler
$spooler = Get-Service -Name Spooler
Assert-Condition -Name "Spooler running" -Condition ($spooler.Status -eq "Running")
New-LocalUser -Name qa.bot -NoPassword
Assert-Condition -Name "qa.bot" -Condition ([bool](Get-LocalUser -Name qa.bot))
New-NetFirewallRule -DisplayName FW-Test -Direction Inbound -Protocol TCP -LocalPort 8443 -Action Allow
Assert-Condition -Name "FW-Test" -Condition ((Get-NetFirewallRule -DisplayName FW-Test).LocalPort -eq "8443")
[PSCustomObject]@{ Passed = $passed; Failed = $failed } | ConvertTo-Json | Set-Content -Path C:\\Empresa\\Scripts\\test_results.json`,
    },
    'admin-basico-wifi-nmcli': {
      cmds: [
        'nmcli device wifi list > /lab/redes_wifi.txt',
        'nmcli device wifi connect Oficina_Corp password SysAdmin2026!',
        'nmcli device status > /lab/wifi_estado.txt',
        'ping -c 1 srv-gw > /lab/ping_ok.txt',
      ],
    },
    'admin-basico-red-dns': {
      cmds: [
        'echo "10.10.20.50 intranet.empresa.local" >> /etc/hosts',
        'echo "nameserver 1.1.1.1" >> /etc/resolv.conf',
        'host intranet.empresa.local > /lab/dns_check.txt',
        'ip route > /lab/rutas_actuales.txt',
      ],
    },
    'admin-basico-systemd-logs': {
      cmds: [
        'systemctl start nginx',
        'systemctl enable nginx',
        'systemctl status nginx > /lab/nginx_status.txt',
        'logger "nginx restaurado por mantenimiento"',
        'tail -n 5 /var/log/messages > /lab/ultimos_logs.txt',
      ],
    },
    'admin-basico-discos-monitor': {
      cmds: [
        'mkdir -p /mnt/backup',
        'mount /dev/sdb1 /mnt/backup',
        'mount > /lab/montajes.txt',
        'free -h > /lab/memoria.txt',
        'uptime > /lab/carga.txt',
      ],
    },
    'kali-recon-nmap-ufw': {
      cmds: [
        'nmap -sV srv-audit > /lab/nmap_report.txt',
        'ufw default deny incoming',
        'ufw allow 22/tcp',
        'ufw allow 80/tcp',
        'ufw deny 23/tcp',
        'ufw deny 3306/tcp',
        'ufw enable',
      ],
    },
    'kali-trafico-tcpdump': {
      cmds: [
        'tcpdump -r /lab/captura.pcap port 23 > /lab/telnet_trafico.txt',
        'iptables -A INPUT -s 10.99.0.66 -j DROP',
        'iptables -L > /lab/firewall_activo.txt',
      ],
    },
    'kali-web-gobuster-nikto': {
      cmds: [
        'gobuster dir -u http://srv-web -w /lab/wordlist.txt > /lab/rutas_web.txt',
        'nikto -h http://srv-web > /lab/nikto_report.txt',
        'rm /var/www/html/backup.env',
        'chmod 0640 /var/www/html/config.php',
      ],
    },
    'kali-hardening-ssh-lynis-f2b': {
      cmds: [
        'sed -i -e "s/PermitRootLogin yes/PermitRootLogin no/" -e "s/PasswordAuthentication yes/PasswordAuthentication no/" /etc/ssh/sshd_config',
        'chmod 0600 /etc/ssh/ssh_host_ed25519_key',
        'ssh-keygen -t ed25519 -f /home/student/.ssh/id_ed25519',
        'fail2ban-client set sshd banip 203.0.113.77',
        'ufw enable',
        'lynis audit system > /lab/lynis_final.txt',
      ],
    },
    'admin-basico-permisos-chmod': {
      cmds: [
        'chmod 750 /lab/scripts/backup.sh',
        'chmod 600 /lab/secretos/api.key',
        'chgrp student /lab/proyecto/datos.txt',
        'stat -c "%a %G" /lab/proyecto/datos.txt > /lab/perm_check.txt',
      ],
    },
    'admin-basico-backups-tar-gz': {
      cmds: [
        'mkdir -p /lab/backups /lab/restaurado',
        'tar -czf /lab/backups/web.tar.gz -C /lab web_docs',
        'tar -tf /lab/backups/web.tar.gz > /lab/backups/contenido.txt',
        'tar -xzf /lab/backups/web.tar.gz -C /lab/restaurado',
      ],
    },
    'admin-basico-entorno-alias-vars': {
      cmds: [
        'echo "export EDITOR=nano" >> /home/student/.bashrc',
        'echo "alias ll=\'ls -la\'" >> /home/student/.bashrc',
        'export APP_ENV=produccion',
        'printenv APP_ENV > /lab/env_check.txt',
        "alias ll='ls -la'",
        'alias > /lab/aliases.txt',
      ],
    },
    'admin-basico-hostname-hora-locale': {
      cmds: [
        'hostname srv-oficina01',
        'echo srv-oficina01 > /etc/hostname',
        'date > /lab/fecha.txt',
        'cal > /lab/calendario.txt',
        'locale > /lab/locale.txt',
      ],
    },
    'admin-basico-enlaces-busqueda': {
      cmds: [
        'ln -s /lab/informes/reporte_2026.txt /lab/ultimo_reporte',
        'readlink -f /lab/ultimo_reporte > /lab/link_real.txt',
        'which grep > /lab/ruta_grep.txt',
        'du -sh /lab/informes > /lab/tamano.txt',
      ],
    },
    'admin-basico-paquetes-apt': {
      cmds: [
        'apt-get update > /lab/apt_update.txt',
        'apt-cache show bash > /lab/bash_info.txt',
        'ldd /bin/bash > /lab/bash_libs.txt',
        'apt list --installed > /lab/paquetes_apt.txt',
      ],
    },
    'admin-basico-cron-tareas': {
      cmds: [
        'echo "0 2 * * * root /usr/local/bin/backup.sh" > /etc/cron.d/backup_diario',
        'crontab -l > /lab/cron_activo.txt',
        'at tomorrow',
        'atq > /lab/at_pendientes.txt',
      ],
    },
    'admin-basico-hardware-modulos': {
      cmds: [
        'lspci > /lab/pci.txt',
        'lsusb > /lab/usb.txt',
        'lsblk > /lab/discos.txt',
        'modprobe vfat',
        'lsmod > /lab/modulos.txt',
      ],
    },
    'kali-entorno-paquetes-servicios': {
      cmds: [
        'cat /etc/apt/sources.list > /lab/repos_kali.txt',
        'apt-get update > /lab/kali_update.txt',
        'which nmap > /lab/tool_nmap.txt',
        'which openssl > /lab/tool_openssl.txt',
        'systemctl status sshd > /lab/sshd_status.txt',
      ],
    },
    'kali-defensa-wifi-bluetooth': {
      cmds: [
        'nmcli device wifi list > /lab/auditoria_wifi.txt',
        'bluetoothctl show > /lab/bt_inicial.txt',
        'rfkill block bluetooth',
        'systemctl stop bluetooth',
        'systemctl disable bluetooth',
        'rfkill list > /lab/radios_hardened.txt',
      ],
    },
    'kali-tls-certificados-openssl': {
      cmds: [
        'openssl x509 -in /lab/certs/server.crt -noout -dates -subject > /lab/cert_info.txt',
        'sed -i "s/TLSv1 TLSv1.1 TLSv1.2/TLSv1.2 TLSv1.3/" /etc/nginx/ssl.conf',
        'grep ssl_protocols /etc/nginx/ssl.conf > /lab/tls_verificado.txt',
      ],
    },
    'kali-forense-integridad-suid': {
      cmds: [
        'sha256sum /lab/binarios/* > /lab/hashes.sha256',
        'find /lab/binarios -type f -perm -4000 > /lab/suid_hallados.txt',
        'chmod u-s /lab/binarios/util_backup',
        'grep "Failed password" /var/log/auth.log > /lab/ssh_alertas.txt',
      ],
    },
    'kali-blueteam-red-dns-fw': {
      cmds: [
        'ss -tulnp > /lab/puertos_locales.txt',
        'lsof -i > /lab/sockets_abiertos.txt',
        'dig empresa.local > /lab/dns_info.txt',
        'whois empresa.local > /lab/whois_info.txt',
        'ufw default deny incoming',
        'ufw allow 22/tcp',
        'ufw allow 443/tcp',
        'ufw enable',
        'ufw status > /lab/ufw_estado.txt',
      ],
    },
    'win-basico-archivos-sistema': {
      cmds: [
        'mkdir C:\\Empresa\\Respaldo',
        'Copy-Item -Path C:\\Empresa\\Finanzas\\presupuesto.csv -Destination C:\\Empresa\\Respaldo\\presupuesto_bak.csv',
        'Get-ComputerInfo > C:\\Logs\\sistema.txt',
        'Get-Volume > C:\\Logs\\discos.txt',
      ],
    },
    'win-basico-red-wifi-netsh': {
      cmds: [
        'ipconfig /all > C:\\Logs\\ip.txt',
        'netsh wlan show networks > C:\\Logs\\wifi_redes.txt',
        'netsh wlan connect name=Oficina_Corp',
        'Resolve-DnsName -Name dc01.corp.local > C:\\Logs\\dns.txt',
        'Test-Connection -ComputerName dc01.corp.local > C:\\Logs\\ping.txt',
      ],
    },
    'win-basico-procesos-servicios': {
      cmds: [
        'Get-Process > C:\\Logs\\procesos.txt',
        'Stop-Process -Name backup_stuck',
        'Set-Service -Name wuauserv -StartupType Automatic',
        'Start-Service -Name wuauserv',
      ],
    },
    'win-medio-remoting-rdp-registro': {
      cmds: [
        'Enable-PSRemoting -Force',
        'Set-ItemProperty -Path "HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server" -Name fDenyTSConnections -Value 0',
        'New-NetFirewallRule -DisplayName Permitir-RDP -Direction Inbound -Protocol TCP -LocalPort 3389 -Action Allow',
        'Get-ItemProperty -Path "HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server" > C:\\Logs\\rdp_reg.txt',
      ],
    },
    'win-medio-defender-bitlocker': {
      cmds: [
        'Set-MpPreference -DisableRealtimeMonitoring $false',
        'Enable-BitLocker -MountPoint C:',
        'Get-MpComputerStatus > C:\\Logs\\defender.txt',
        'Get-BitLockerVolume > C:\\Logs\\bitlocker.txt',
      ],
    },
    'win-medio-auditoria-privilegios-smb': {
      cmds: [
        'Remove-LocalGroupMember -Group Administrators -Member becario.tmp',
        'Remove-LocalUser -Name becario.tmp',
        'Remove-SmbShare -Name Publico_Inseguro',
        'Disable-ScheduledTask -TaskName ScriptTemporal',
      ],
    },
    'win-avanzado-ad-grupos-ciclo-vida': {
      cmds: [
        'New-ADOrganizationalUnit -Name Seguridad -Path "DC=corp,DC=local"',
        'New-ADGroup -Name SOC_Analistas -GroupScope Global',
        'New-ADUser -Name diego.soc -SamAccountName diego.soc -Path "OU=Seguridad,DC=corp,DC=local"',
        'Add-ADGroupMember -Identity SOC_Analistas -Members diego.soc',
        'Remove-ADGroupMember -Identity DevOps -Members marta.baja',
        'Disable-ADAccount -Identity marta.baja',
      ],
    },
    'win-avanzado-gpo-hardening-rdp': {
      cmds: [
        'New-GPO -Name Politica-Hardening-Servidores',
        'New-GPLink -Name Politica-Hardening-Servidores -Target "OU=Servidores,DC=corp,DC=local"',
        'Disable-NetFirewallRule -DisplayName Permitir-SMBv1',
        'New-NetFirewallRule -DisplayName Bloquear-Telnet-In -Direction Inbound -Protocol TCP -LocalPort 23 -Action Block',
        'gpupdate /force > C:\\Logs\\gpupdate.txt',
        'Get-GPO > C:\\Logs\\gpos.txt',
      ],
    },
    'win-avanzado-ps-compliance-report': {
      path: 'C:\\Empresa\\Scripts\\Invoke-WinCompliance.ps1',
      script: `Set-MpPreference -DisableRealtimeMonitoring $false
Enable-BitLocker -MountPoint C:
Enable-PSRemoting -Force
Disable-NetFirewallRule -DisplayName Permitir-Telnet
[PSCustomObject]@{ Defender = $true; BitLocker = $true; WinRM = $true; Compliant = $true } | ConvertTo-Json | Set-Content -Path C:\\Empresa\\Scripts\\compliance_md102.json`,
    },
    'devops-basico-docker-contenedores': {
      cmds: [
        'docker images > /lab/images.txt',
        'docker run -d --name web-prod -p 8080:80 nginx:alpine',
        'docker logs web-prod > /lab/web.log',
        'docker stop legacy-app',
      ],
    },
    'devops-medio-docker-compose-redes': {
      cmds: [
        'docker network create app-net',
        'docker volume create db-data',
        'cd /lab/stack',
        'docker compose up -d',
        'docker ps > /lab/stack_status.txt',
      ],
    },
    'devops-basico-git-flujo': {
      cmds: [
        'cd /lab/infra-repo',
        'git init',
        'git add .',
        'git commit -m "Initial infra"',
        'echo "web02 ansible_host=10.0.0.12" >> hosts.ini',
        'git add hosts.ini',
        'git commit -m "Add web02"',
        'git log --oneline > /lab/commits.txt',
      ],
    },
    'devops-medio-git-ramas-hotfix': {
      cmds: [
        'cd /lab/config-repo',
        'git checkout -b hotfix-dns',
        'sed -i "s/192.0.2.99/1.1.1.1/" dns.conf',
        'git add dns.conf',
        'git commit -m "Fix DNS resolver"',
        'git branch > /lab/branches.txt',
      ],
    },
    'lpic2-medio-web-nginx-apache': {
      cmds: [
        `cat <<'EOF' > /etc/nginx/sites-enabled/portal.conf
server {
  listen 80;
  server_name portal.local;
  root /var/www/html;
}
EOF`,
        'nginx -t > /lab/nginx_test.txt',
        'nginx -s reload',
        'apache2ctl configtest > /lab/apache_test.txt',
      ],
    },
    'lpic2-avanzado-dns-bind-rndc': {
      cmds: [
        'sed -i "/INVALID_SYNTAX/d" /etc/bind/db.corp.local',
        'echo "api IN A 10.10.0.50" >> /etc/bind/db.corp.local',
        'named-checkzone corp.local /etc/bind/db.corp.local > /lab/zone_check.txt',
        'rndc reload',
        'rndc flush',
      ],
    },
    'lpic1-medio-sql-mysql': {
      cmds: [
        'mysql -e "CREATE DATABASE inventario; USE inventario; CREATE TABLE servidores (nombre VARCHAR(30), estado VARCHAR(20));"',
        'mysql inventario -e "INSERT INTO servidores VALUES (\'web01\',\'activo\'),(\'db01\',\'mantenimiento\'); UPDATE servidores SET estado=\'activo\' WHERE nombre=\'db01\';"',
        'mysql inventario -e "SELECT * FROM servidores WHERE estado=\'activo\'" > /lab/servidores_activos.txt',
      ],
    },
    'lpic2-medio-backups-rsync': {
      cmds: ['rsync -av --delete /lab/origen/ /lab/backup/ > /lab/rsync.log'],
    },
    'lpic3-300-samba-ldap-kerberos': {
      cmds: [
        'sed -i "/INVALID_PARAM/d" /etc/samba/smb.conf',
        'testparm > /lab/samba_ok.txt',
        'ldapsearch -b dc=corp,dc=local "(objectClass=posixAccount)" > /lab/ldap_users.txt',
        'kinit admin@CORP.LOCAL',
        'klist > /lab/krb_ticket.txt',
      ],
    },
    'lpic3-303-selinux-auditd-luks': {
      cmds: [
        'setenforce 1',
        'restorecon -v /var/www/html/index.html > /lab/selinux_fix.txt',
        'auditctl -w /etc/passwd -p wa -k identity',
        'auditctl -l > /lab/audit_rules.txt',
        'cryptsetup luksFormat /lab/vault.img',
      ],
    },
    'lpic3-305-kvm-virsh-qemu': {
      cmds: [
        'qemu-img create -f qcow2 /lab/vms/app01.qcow2 20G',
        'qemu-img info /lab/vms/app01.qcow2 > /lab/disk_info.txt',
        'virsh start vm-web01',
        'virsh autostart vm-web01',
        'virsh list --all > /lab/vms_status.txt',
      ],
    },
    'lpic3-306-ha-pacemaker-haproxy': {
      cmds: [
        'sed -i "/INVALID_DIRECTIVE/d" /etc/haproxy/haproxy.cfg',
        'haproxy -c -f /etc/haproxy/haproxy.cfg > /lab/haproxy_ok.txt',
        'pcs resource create vip_web ocf:heartbeat:IPaddr2 ip=10.20.0.100',
        'pcs node unstandby node2',
        'pcs status > /lab/cluster_status.txt',
      ],
    },
    'ccna-basico-subnetting-vlans-ospf': {
      cmds: [
        'ipcalc 192.168.10.75/27 > /lab/subnet.txt',
        'iosctl "vlan 20 name Ventas"',
        'iosctl "ip route 172.16.5.0 255.255.255.0 10.0.0.2 130"',
        'iosctl "show ip route" > /lab/routes.txt',
      ],
    },
    'ccna-medio-acl-portsecurity-ssh': {
      cmds: [
        'iosctl "access-list 100 permit tcp 192.168.10.0 0.0.0.255 any eq 443"',
        'iosctl "port-security Gi0/1 sticky"',
        'iosctl "enable-ssh"',
        'iosctl "show running-config" > /lab/ccna_sec.txt',
      ],
    },
    'az900-basico-rg-tags-vm': {
      cmds: [
        'az group create -n rg-prod -l westeurope --tags Entorno=Prod',
        'az storage account create -n stcorpprod01 -g rg-prod --sku Standard_LRS',
        'az vm create -g rg-prod -n vm-web01 --size Standard_B2s',
        'az vm list > /lab/az_vms.txt',
      ],
    },
    'az104-medio-vnet-nsg-lock-rbac': {
      cmds: [
        'az group create -n rg-corp -l westeurope',
        'az network vnet create -g rg-corp -n vnet-corp --address-prefix 10.10.0.0/16 --subnet-name snet-web --subnet-prefix 10.10.1.0/24',
        'az network nsg rule create -n Allow-HTTPS --port 443 --access Allow',
        'az lock create --name NoDeleteProd -g rg-corp --lock-type CanNotDelete',
        'az role assignment create --assignee ana@corp.com --role "Virtual Machine Contributor" --scope rg-corp',
        'az lock list > /lab/az104_audit.txt',
      ],
    },
    'aws-saa-medio-s3-ec2-iam': {
      cmds: [
        'aws sts get-caller-identity > /lab/aws_id.txt',
        'aws s3 mb s3://corp-backups-prod',
        'aws s3 cp /lab/app.conf s3://corp-backups-prod/app.conf',
        'aws iam create-role --role-name EC2ReadOnlyS3',
        'aws iam attach-role-policy --role-name EC2ReadOnlyS3 --policy-name AmazonS3ReadOnlyAccess',
        'aws ec2 run-instances --name web-prod --instance-type t3.micro',
        'aws ec2 describe-instances > /lab/aws_ec2.txt',
      ],
    },
    'secplus-medio-fim-aide-incident': {
      cmds: [
        'aide --check > /lab/fim_alert.txt',
        'sha256sum /lab/fim/app.conf > /lab/ir_evidencia.txt',
        'ufw default deny incoming',
        'ufw allow 22/tcp',
        'ufw deny from 203.0.113.55',
        'ufw enable',
      ],
    },
    'lpic3-300-freeipa-nfsv4-smb': {
      cmds: [
        'ipa user-add dev1',
        'ipa group-add engineers',
        'ipa group-add-member engineers --users=dev1',
        'echo "/srv/nfs/share *(rw,sync,no_subtree_check)" > /etc/exports',
        'exportfs -ra',
        'echo "[engineering]" >> /etc/samba/smb.conf',
        'echo "   path = /srv/samba/engineering" >> /etc/samba/smb.conf',
        'echo "   valid users = @engineers" >> /etc/samba/smb.conf',
      ],
    },
    'lpic3-303-nftables-wireguard-openscap': {
      cmds: [
        'nft add table inet filter',
        'nft add chain inet filter input',
        'nft add rule inet filter input udp dport 51820 accept',
        'echo "[Interface]" > /etc/wireguard/wg0.conf',
        'echo "ListenPort = 51820" >> /etc/wireguard/wg0.conf',
        'echo "[Peer]" >> /etc/wireguard/wg0.conf',
        'echo "AllowedIPs = 10.200.0.0/24" >> /etc/wireguard/wg0.conf',
        'oscap xccdf eval --profile cis-level1 --report /lab/reports/cis-report.html /usr/share/xml/scap/ssg-cis.xml',
      ],
    },
    'lpic3-305-cloudinit-snapshots-cgroups': {
      cmds: [
        'virsh snapshot-create-as app-node1 pre-upgrade',
        'echo "#cloud-config" > /lab/cloud-init/user-data',
        'echo "users:" >> /lab/cloud-init/user-data',
        'echo "packages:" >> /lab/cloud-init/user-data',
        'echo "[Service]" > /etc/systemd/system/app-worker.service.d/limits.conf',
        'echo "MemoryMax=512M" >> /etc/systemd/system/app-worker.service.d/limits.conf',
        'echo "CPUQuota=50%" >> /etc/systemd/system/app-worker.service.d/limits.conf',
      ],
    },
    'lpic3-306-drbd-ceph-keepalived': {
      cmds: [
        'ceph osd pool create vm-pool 64',
        'rbd create vm-pool/disk01 --size 20480',
        'drbdadm primary r0',
        'echo "vrrp_instance VI_1 {" > /etc/keepalived/keepalived.conf',
        'echo "  virtual_ipaddress { 10.10.30.100/24 }" >> /etc/keepalived/keepalived.conf',
        'echo "}" >> /etc/keepalived/keepalived.conf',
      ],
    },
    'ccna-basico-etherchannel-stp-trunk': {
      cmds: [
        'iosctl "vlan 20 name Datos"',
        'iosctl "switchport trunk Gi0/1 allowed 10,20"',
        'iosctl "channel-group Po1 Gi0/1,Gi0/2 mode active"',
        'iosctl "spanning-tree portfast Gi0/3"',
      ],
    },
    'ccna-medio-ospf-hsrp-fhrp': {
      cmds: [
        'iosctl "router ospf 1 network 10.10.0.0 0.0.255.255 area 0"',
        'iosctl "router-id 1.1.1.1"',
        'iosctl "standby 10 ip 10.10.10.1"',
        'iosctl "standby 10 priority 120"',
        'iosctl "ip helper-address 10.10.50.10"',
      ],
    },
    'ccna-avanzado-nat-dhcp-dai': {
      cmds: [
        'iosctl "access-list 10 permit 10.10.0.0 0.0.255.255"',
        'iosctl "ip nat inside source list 10 overload"',
        'iosctl "ip dhcp snooping vlan 10,20"',
        'iosctl "ip dhcp snooping trust Gi0/1"',
        'iosctl "ip arp inspection vlan 10,20"',
      ],
    },
    'az900-basico-paas-webapp-policy': {
      cmds: [
        'az group create -n rg-paas-prod -l westeurope --tags entorno=prod',
        'az webapp create -n app-portal-900 -g rg-paas-prod --plan plan-linux-b1 --runtime PYTHON:3.11',
        'az policy assignment create -n require-tag-costcenter --scope rg-paas-prod --mode Indexed',
      ],
    },
    'az900-medio-costes-tags-presupuesto': {
      cmds: [
        'az vm deallocate -n vm-dev-idle',
        'az group create -n rg-finops -l northeurope --tags costcenter=CC-402',
        'az consumption budget create -n budget-mensual -g rg-finops --amount 250',
      ],
    },
    'az104-medio-storage-sas-lifecycle': {
      cmds: [
        'az storage account create -n stcorpdata104 -g rg-storage --sku Standard_GRS',
        'az storage container create --account-name stcorpdata104 -n backups',
        'az storage account lifecycle create --account-name stcorpdata104 -n rule-archive --cool-after 30 --archive-after 90',
        'az storage blob generate-sas --account-name stcorpdata104 --container-name backups --permissions r --expiry 2026-12-31 > /lab/az_sas_token.txt',
      ],
    },
    'az104-avanzado-peering-private-dns': {
      cmds: [
        'az network vnet create -n vnet-hub -g rg-net --address-prefix 10.0.0.0/16',
        'az network vnet create -n vnet-spoke1 -g rg-net --address-prefix 10.1.0.0/16',
        'az network vnet peering create -n hub-to-spoke1 -g rg-net --vnet-name vnet-hub --remote-vnet vnet-spoke1 --allow-forwarded-traffic',
        'az network private-dns zone create -n corp.internal -g rg-net',
        'az network private-dns link vnet create -n link-hub -g rg-net --zone-name corp.internal --virtual-network vnet-hub',
      ],
    },
    'az104-avanzado-backup-monitor-kv': {
      cmds: [
        'az backup vault create -n rsv-prod -g rg-ops',
        'az backup protection enable-for-vm -n rsv-prod -g rg-ops --vm vm-db-prod --policy DailyBackup',
        'az keyvault create -n kv-prod-104 -g rg-ops',
        'az keyvault secret set --vault-name kv-prod-104 --name DbConnString --value "Server=10.0.2.5;Encrypt=True"',
      ],
    },
    'aws-saa-basico-s3-seguridad-versionado': {
      cmds: [
        'aws s3 mb s3://corp-audit-logs',
        'aws s3api put-bucket-versioning --bucket corp-audit-logs --status Enabled',
        'aws s3api put-public-access-block --bucket corp-audit-logs --block-public-acls',
        'aws s3api put-bucket-encryption --bucket corp-audit-logs --sse-algorithm aws:kms',
      ],
    },
    'aws-saa-medio-desacoplamiento-sns-sqs': {
      cmds: [
        'aws sns create-topic --name orders-events',
        'aws sqs create-queue --queue-name orders-dlq',
        'aws sqs create-queue --queue-name orders-worker-q --dlq orders-dlq --max-receive-count 3',
        'aws sns subscribe --topic orders-events --protocol sqs --endpoint orders-worker-q',
      ],
    },
    'aws-saa-avanzado-rds-multiaz-endpoint-secrets': {
      cmds: [
        'aws rds create-db-instance --db-instance-identifier db-core-prod --engine postgres --multi-az',
        'aws ec2 create-vpc-endpoint --vpc-id vpc-prod01 --service-name com.amazonaws.eu-west-1.s3 --endpoint-type Gateway',
        'aws secretsmanager create-secret --name prod/db/credentials --secret-string "{\\"user\\":\\"app\\"}"',
      ],
    },
    'secplus-basico-cripto-pki-hashes': {
      cmds: [
        'sha256sum /lab/binario.tar.gz',
        'openssl x509 -in /lab/certs/expired.pem',
        'echo "MISMATCH legacy.corp.local" > /lab/cripto_audit.txt',
        'openssl req -x509 -nodes -days 365 -subj /CN=portal.corp.local -out /lab/certs/server.pem',
      ],
    },
    'secplus-avanzado-email-dns-siem-triage': {
      cmds: [
        'dig corp.local TXT',
        'dig _dmarc.corp.local TXT',
        'echo "198.51.100.77 p=none" > /lab/siem_triage.txt',
        'ufw enable',
        'ufw deny from 198.51.100.77',
      ],
    },
    'md102-medio-autopilot-intune-compliance': {
      cmds: [
        'Get-WindowsAutopilotInfo -OutputFile C:\\Logs\\autopilot_hash.csv',
        'Set-MpPreference -DisableRealtimeMonitoring $false',
        'Enable-BitLocker -MountPoint C:',
        'Disable-NetFirewallRule -DisplayName Permitir-Telnet',
        'Test-DeviceCompliance > C:\\Logs\\md102_compliance.txt',
      ],
    },
    'k8s-basico-pods-crashloop-logs': {
      cmds: [
        'kubectl logs api-web-7f9b',
        'kubectl set image deployment/api-web app=nginx:1.25',
        'kubectl scale deployment api-web --replicas=3',
      ],
    },
    'k8s-medio-deployments-services-ingress': {
      cmds: [
        'kubectl create configmap app-cfg --from-literal=ENV=prod',
        'kubectl create secret generic db-secret --from-literal=PASS=s3cr3t',
        'printf "apiVersion: apps/v1\\nkind: Deployment\\nmetadata:\\n  name: web-app\\nspec:\\n  replicas: 2\\n  template:\\n    spec:\\n      containers:\\n      - name: app\\n        image: nginx:1.25\\n---\\nkind: Service\\nmetadata:\\n  name: web-app\\nspec:\\n  ports:\\n  - port: 80\\n---\\nkind: Ingress\\nmetadata:\\n  name: web-ing\\nspec:\\n  rules:\\n  - host: app.corp.local\\n    http:\\n      paths:\\n      - backend:\\n          service:\\n            name: web-app\\n" > /lab/k8s/app.yaml',
        'kubectl apply -f /lab/k8s/app.yaml',
      ],
    },
    'k8s-medio-helm-charts-releases': {
      cmds: [
        'helm repo add bitnami https://charts.bitnami.com/bitnami',
        'helm install web-prod bitnami/nginx -n prod',
        'helm upgrade web-prod bitnami/nginx -n prod',
      ],
    },
    'k8s-avanzado-rbac-netpol-etcd': {
      cmds: [
        'kubectl create namespace secure',
        'printf "kind: NetworkPolicy\\nmetadata:\\n  name: deny-all\\n  namespace: secure\\nspec:\\n  policyTypes:\\n  - Ingress\\n---\\nkind: RoleBinding\\nmetadata:\\n  name: read-pods\\n  namespace: secure\\nroleRef:\\n  name: view\\nsubjects:\\n- name: dev\\n" > /lab/k8s/security.yaml',
        'kubectl apply -f /lab/k8s/security.yaml',
        'etcdctl snapshot save /lab/etcd-backup.db',
      ],
    },
    'iac-basico-terraform-init-plan-apply': {
      cmds: [
        'printf \'resource "aws_vpc" "main" {\\n  cidr_block = "10.0.0.0/16"\\n}\\nresource "aws_instance" "web" {\\n  instance_type = "t3.micro"\\n}\\n\' > /lab/terraform/main.tf',
        'cd /lab/terraform',
        'terraform init',
        'terraform apply -auto-approve',
      ],
    },
    'iac-medio-ansible-inventory-playbook': {
      cmds: [
        'printf "[web]\\nweb01\\nweb02\\n" > /lab/ansible/inventory.ini',
        'printf "- hosts: web\\n  tasks:\\n  - name: Ensure nginx\\n    service:\\n      name: nginx\\n      state: started\\n" > /lab/ansible/site.yml',
        'ansible web -i /lab/ansible/inventory.ini -m ping',
        'ansible-playbook -i /lab/ansible/inventory.ini /lab/ansible/site.yml',
      ],
    },
    'iac-avanzado-multinode-ssh-bastion': {
      cmds: [
        'ssh web01',
        'systemctl start nginx',
        'echo "production" > /etc/app/mode',
        'exit',
        'ssh db01 "systemctl start postgresql"',
      ],
    },
    'rhcsa-basico-firewalld-chrony-tuned': {
      cmds: [
        'firewall-cmd --permanent --add-service=https',
        'firewall-cmd --permanent --add-port=8443/tcp',
        'firewall-cmd --reload',
        'tuned-adm profile throughput-performance',
        'chronyc sources > /lab/ntp.txt',
      ],
    },
    'rhcsa-medio-podman-rootless-systemd': {
      cmds: [
        'podman run -d --name web-rhcsa -p 8080:80 nginx',
        'podman generate systemd --name web-rhcsa > /etc/systemd/system/container-web-rhcsa.service',
      ],
    },
    'rhcsa-avanzado-selinux-lvm-hardening': {
      cmds: [
        'setenforce 1',
        'restorecon -vR /var/www/html',
        'firewall-cmd --permanent --add-service=http',
        'firewall-cmd --reload',
        'tuned-adm profile virtual-guest',
      ],
    },
    'gcp-basico-compute-storage-iam': {
      cmds: [
        'gcloud config set project prod-ace-01',
        'gcloud compute instances create vm-api-01 --zone europe-west1-b --machine-type e2-medium',
        'gcloud storage buckets create gs://ace-logs-01',
        'gcloud projects add-iam-policy-binding prod-ace-01 --member=user:ops@corp.io --role=roles/viewer',
      ],
    },
    'sre-medio-postgres-redis-tuning': {
      cmds: [
        'psql -c "CREATE INDEX idx_orders_date ON orders(created_at);"',
        'redis-cli SET session:health ok',
        'redis-cli EXPIRE session:health 300',
      ],
    },
    'sre-avanzado-502-oom-postmortem': {
      cmds: [
        'rm -f /var/run/app.lock',
        'systemctl start nginx',
        'redis-cli SET app:ready true',
        'echo "502 incident root cause: lock residual" > /lab/postmortem.md',
      ],
    },
    'multinode-ha-failover-ssh': {
      cmds: [
        'ssh node2 "systemctl start haproxy"',
        'pcs node unstandby node2',
      ],
    },
    'linux-srv-averia-disco-inodos-logs': {
      cmds: [
        'rm -f /var/log/app/core_dump.bin /tmp/cache_inodes/stale_1.tmp /tmp/cache_inodes/stale_2.tmp /tmp/cache_inodes/stale_3.tmp',
        'truncate -s 0 /var/log/app/access.log',
        'df -h > /lab/disk_fixed.txt',
      ],
    },
    'linux-srv-averia-fstab-montaje': {
      cmds: [
        'sed -i "s/ext99/ext4/g" /etc/fstab',
        'mount -a',
      ],
    },
    'linux-srv-averia-systemd-puerto-ocupado': {
      cmds: [
        'kill 8888',
        'sed -i "s/srv.corp.local/srv.corp.local;/g" /etc/nginx/nginx.conf',
        'nginx -t',
        'systemctl start nginx',
      ],
    },
    'linux-srv-mant-ssl-backup-db': {
      cmds: [
        'openssl req -x509 -nodes -days 365 -subj /CN=srv.corp.local -out /etc/ssl/certs/app.pem',
        'tar -czf /var/backups/srv_config.tar.gz /etc/nginx /etc/ssl/certs/app.pem',
        'systemctl start nginx',
      ],
    },
    'win-srv-impl-iis-web-pool': {
      cmds: [
        'New-Website -Name PortalCorp -Port 80 -PhysicalPath C:\\inetpub\\portal -ApplicationPool PortalPool',
        'Restart-WebAppPool -Name PortalPool',
        'New-NetFirewallRule -DisplayName Permitir-HTTP -Direction Inbound -Protocol TCP -LocalPort 80 -Action Allow',
      ],
    },
    'win-srv-impl-dns-dhcp': {
      cmds: [
        'Add-DnsServerResourceRecordA -Name app01 -ZoneName corp.local -IPv4Address 10.20.0.50',
        'Set-DhcpServerv4Scope -ScopeId 10.20.0.0 -EndRange 10.20.0.220 -State Active',
      ],
    },
    'win-srv-mant-discos-eventos-backup': {
      cmds: [
        'Set-Disk -Number 1 -IsOffline $false',
        'Remove-Item C:\\Temp\\dumps\\crash_01.dmp',
        'Register-ScheduledTask -TaskName BackupDiario -Execute "C:\\Scripts\\backup.ps1" -Schedule Daily',
        'Get-EventLog -LogName System > C:\\Logs\\sys_errors.txt',
      ],
    },
    'win-srv-averia-iis-puerto-spooler': {
      cmds: [
        'Stop-Process -Name rogue_listener',
        'Start-Service W3SVC',
        'Start-Service Spooler',
        'Restart-WebAppPool -Name DefaultAppPool',
        'Start-Website -Name "Default Web Site"',
      ],
    },
    'storage-medio-lvm-extend-live': {
      cmds: [
        'lvextend -L +5G /dev/vg_datos/lv_app',
        'resize2fs /dev/vg_datos/lv_app',
        'pvcreate /dev/sdc1',
        'vgcreate vg_logs /dev/sdc1',
        'lvcreate -L 8G -n lv_logs vg_logs',
      ],
    },
    'storage-avanzado-raid-mdadm-recovery': {
      cmds: [
        'mdadm --manage /dev/md0 --fail /dev/sdb1 --remove /dev/sdb1',
        'mdadm --manage /dev/md0 --add /dev/sdd1',
        'mdadm --detail /dev/md0 > /lab/raid_ok.txt',
      ],
    },
    'storage-basico-logrotate-cuotas': {
      cmds: [
        'printf "/var/log/app/*.log {\\n  daily\\n  rotate 7\\n  compress\\n}\\n" > /etc/logrotate.d/app',
        'logrotate -f /etc/logrotate.d/app',
        'repquota /home > /lab/quotas.txt',
      ],
    },
    'net-medio-ipv6-linux-ios': {
      cmds: [
        'ip -6 addr add 2001:db8:10::2/64 dev eth0',
        'ip -6 route add default via 2001:db8:10::1',
        'iosctl "ipv6 unicast-routing"',
        'iosctl "ipv6 route ::/0 2001:db8:10::1"',
      ],
    },
    'net-avanzado-bgp-ebgp-ios': {
      cmds: [
        'iosctl "router bgp 65001 neighbor 198.51.100.2 remote-as 65100"',
        'iosctl "router bgp 65001 network 203.0.113.0/24"',
        'iosctl "show ip bgp summary" > /lab/bgp_summary.txt',
      ],
    },
    'net-medio-nginx-reverse-proxy-ratelimit': {
      cmds: [
        'printf "upstream api_pool {\\n  server 127.0.0.1:8081;\\n  server 127.0.0.1:8082;\\n}\\nlimit_req_zone \\$binary_remote_addr zone=api:10m rate=10r/s;\\nserver {\\n  listen 80;\\n  location / {\\n    limit_req zone=api burst=20;\\n    proxy_pass http://api_pool;\\n  }\\n}\\n" > /etc/nginx/sites-enabled/api.conf',
        'nginx -t',
        'systemctl restart nginx',
      ],
    },
    'net-avanzado-vpn-wireguard-s2s': {
      cmds: [
        'sysctl -w net.ipv4.ip_forward=1',
        'wg genkey > /etc/wireguard/private.key',
        'printf "[Interface]\\nListenPort = 51820\\n[Peer]\\nEndpoint = 203.0.113.10:51820\\nAllowedIPs = 10.30.0.0/24\\n" > /etc/wireguard/wg-s2s.conf',
      ],
    },
    'devsecops-medio-dockerfile-trivy': {
      cmds: [
        'printf "FROM python:3.12-alpine\\nWORKDIR /app\\nUSER appuser\\nCMD [\\"python3\\", \\"app.py\\"]\\n" > /lab/app/Dockerfile',
        'trivy config /lab/app/Dockerfile',
      ],
    },
    'devsecops-medio-cicd-pipeline-fix': {
      cmds: [
        'sed -i "s/broken_env/production/g" /lab/repo/.github/workflows/ci.yml',
        'sed -i "s/run_wrong.sh/test_app.py/g" /lab/repo/.github/workflows/ci.yml',
        'sed -i "s/== 5/== 4/g" /lab/repo/test_app.py',
        'python3 /lab/repo/test_app.py',
        'cd /lab/repo && git add . && git commit -m "fix ci"',
      ],
    },
    'sre-avanzado-prometheus-alerts-jq': {
      cmds: [
        'printf "scrape_configs:\\n  - job_name: api\\n    static_configs:\\n      - targets: [localhost:9100]\\n" > /etc/prometheus/prometheus.yml',
        'printf "groups:\\n  - name: api\\n    rules:\\n      - alert: High5xxRate\\n        expr: rate(http_requests_5xx[5m]) > 0.05\\n" > /etc/prometheus/alerts.yml',
        'promtool check config /etc/prometheus/prometheus.yml',
        'promtool check rules /etc/prometheus/alerts.yml',
        'jq \'select(.level=="ERROR") | .msg\' /var/log/api.json > /lab/errors_only.txt',
      ],
    },
    'mail-medio-postfix-queue-relay': {
      cmds: [
        'postconf -e "relayhost = [smtp.corp.local]:587"',
        'postqueue -f',
      ],
    },
    'soc-avanzado-linux-persistence-ir': {
      cmds: [
        'rm -f /etc/cron.d/evil_beacon',
        'grep -v "attacker@evil.net" /root/.ssh/authorized_keys > /tmp/k && mv /tmp/k /root/.ssh/authorized_keys',
        'userdel backdoor_ops',
      ],
    },
    'virt-medio-proxmox-qm-pct': {
      cmds: [
        'qm create 101 --name db-pve --memory 4096 --cores 2',
        'qm start 101',
        'qm snapshot 101 pre_patch',
        'pct create 201 debian-12 --hostname proxy-ct',
        'pct start 201',
      ],
    },
    'drp-avanzado-backup-321-restore': {
      cmds: [
        'sha256sum /backups/offsite/drp_bundle.tar.gz > /lab/drp_verify.sha256',
        'tar -xzf /backups/offsite/drp_bundle.tar.gz -C /srv/restore',
        'psql -c "CREATE TABLE customers_restored (id INT);"',
        'echo "DRP_VERIFIED" > /lab/drp_report.txt',
      ],
    },
    'm365-medio-exchange-mailboxes-antiphish': {
      cmds: [
        'New-Mailbox -Name Soporte -PrimarySmtpAddress soporte@corp.local -Shared',
        'Add-MailboxPermission -Identity soporte@corp.local -User ana.lopez -AccessRights FullAccess',
        'New-TransportRule -Name Bloquear-Reenvio-Externo -AutoForwardBlocked $true',
      ],
    },
    'soc-avanzado-ad-blueteam-defense': {
      cmds: [
        'Set-ADDefaultDomainPasswordPolicy -MinPasswordLength 12 -LockoutThreshold 5',
        'Disable-ADAccount -Identity svc_legacy',
        'Get-EventLog -LogName System > C:\\Logs\\ad_audit.txt',
      ],
    },
    'prog-basico-regex-grep-sed': {
      path: '/lab/regex_extract.sh',
      script: `#!/usr/bin/env bash
grep -E '^\\[(ERROR|CRIT)\\]' /lab/raw_events.log > /lab/crit_events.txt
sed -E 's#([0-9]{4})/([0-9]{2})/([0-9]{2})#\\1-\\2-\\3#g' /lab/raw_events.log > /lab/dates_norm.txt
`,
    },
    'prog-debug-bash-quotes-set-e': {
      path: '/lab/backup_buggy.sh',
      script: `#!/usr/bin/env bash
set -euo pipefail
SRC="/lab/src_data"
DST="/lab/backup_ok.tar.gz"
tar -czf "$DST" "$SRC"
echo "BACKUP_OK" > /lab/debug_bash.status
`,
    },
    'prog-debug-python-offbyone-json': {
      path: '/lab/fix_orders.py',
      script: `import json
with open('/lab/orders.json', 'r', encoding='utf-8') as f:
    orders = json.load(f)
total = 0.0
valid = 0
for item in orders:
    try:
        total += float(item['amount'])
        valid += 1
    except (ValueError, TypeError):
        continue
with open('/lab/orders_fixed.json', 'w', encoding='utf-8') as out:
    json.dump({'valid_count': valid, 'total_amount': total}, out, indent=2)
`,
    },
    'prog-debug-regex-logs': {
      path: '/lab/analyze_web_regex.py',
      script: `import json, re
with open('/lab/web_access.log', 'r', encoding='utf-8') as f:
    lines = f.read().splitlines()
ips = set()
errors_5xx = 0
for line in lines:
    m = re.search(r'\\b(\\d{1,3}(?:\\.\\d{1,3}){3})\\b', line)
    if m:
        ips.add(m.group(1))
    if re.search(r'\\s5\\d{2}\\b', line):
        errors_5xx += 1
with open('/lab/regex_hits.json', 'w', encoding='utf-8') as out:
    json.dump({'unique_ips': sorted(ips), 'errors_5xx': errors_5xx}, out, indent=2)
`,
    },
    'prog-medio-python-json-csv': {
      path: '/lab/csv_to_summary.py',
      script: `import csv, json
from collections import Counter
by_role = Counter()
active = 0
total = 0
with open('/lab/users.csv', 'r', encoding='utf-8') as f:
    for row in csv.DictReader(f):
        total += 1
        by_role[row['role']] += 1
        if row['status'] == 'active':
            active += 1
with open('/lab/users_summary.json', 'w', encoding='utf-8') as out:
    json.dump({'total': total, 'active': active, 'by_role': dict(by_role)}, out, indent=2)
`,
    },
    'prog-avanzado-python-api-client': {
      path: '/lab/probe_api.py',
      script: `import json, socket
http_ok = False
try:
    with socket.create_connection(('srv-target', 80), timeout=2):
        http_ok = True
except OSError:
    http_ok = False
with open('/lab/api_health.json', 'w', encoding='utf-8') as f:
    json.dump({'host': 'srv-target', 'http_80_open': http_ok, 'endpoint': '/health.json', 'status': 'ok' if http_ok else 'down'}, f, indent=2)
`,
    },
    'prog-medio-bash-cli-flags': {
      path: '/lab/audit_services.sh',
      args: 'staging',
      script: `#!/usr/bin/env bash
set -euo pipefail
ENV_NAME="\${1:-prod}"
OUT="/lab/svc_\${ENV_NAME}.txt"
: > "$OUT"
for svc in sshd nginx cron; do
  echo "[$ENV_NAME] verified=$svc" >> "$OUT"
done
`,
    },
    'prog-medio-bash-parallel-jq': {
      path: '/lab/filter_alerts.sh',
      script: `#!/usr/bin/env bash
set -euo pipefail
jq 'select(.severity=="HIGH") | .service' /lab/alerts.json > /lab/high_services.txt
`,
    },
    'prog-debug-ps-trycatch-pipeline': {
      path: 'C:\\Empresa\\Scripts\\Debug-Services.ps1',
      script: `$activos = Get-Service | Where-Object { $_.Status -eq "Running" }
$activos | ConvertTo-Json | Set-Content -Path C:\\Empresa\\Scripts\\servicios_activos.json
`,
    },
    'prog-avanzado-ps-cmdlet-binding': {
      path: 'C:\\Empresa\\Scripts\\Get-ServerAudit.ps1',
      script: `[CmdletBinding()]
param([string]$Entorno = "Produccion")
Set-MpPreference -DisableRealtimeMonitoring $false
Enable-BitLocker -MountPoint C:
[PSCustomObject]@{ Entorno = $Entorno; Defender = $true; BitLocker = $true } | ConvertTo-Json | Set-Content -Path C:\\Empresa\\Scripts\\server_audit.json
`,
    },
  };

  for (const lab of LABS) {
    const sol = solutions[lab.id];
    assert.ok(sol, `Missing test solution for lab ${lab.id}`);
    mgr.startLab(lab.id, true);
    if (sol.cmds) {
      for (const c of sol.cmds) {
        const r = await mgr.runCommandLine(c);
        assert.equal(r.exitCode, 0, `${lab.id} cmd failed: ${c} -> ${r.output}`);
      }
    }
    if (sol.script && sol.path) {
      await mgr.runScript(sol.script, sol.path, sol.args ?? '');
    }
    const grade = await mgr.gradeActive();
    assert.equal(
      grade.allPassed,
      true,
      `${lab.id} failed checks: ${JSON.stringify(grade.checks.filter((c) => !c.passed))}`
    );
  }
});

test('Exam bank has 100 questions and WebLabManager tracks wrong answers', () => {
  assert.equal(EXAM_QUESTIONS.length, 100);
  const mgr = new WebLabManager(new BrowserStore('lpic-103-pipes'));
  assert.equal(mgr.getExamQuestions('lpic-101').length, 60);
  assert.equal(mgr.getExamQuestions('lpic-102').length, 20);
  assert.equal(mgr.getExamQuestions('windows-admin').length, 20);

  const res = mgr.gradeExam({ q1: ['0'] }, 12, 'lpic-101', ['q1', 'q2']);
  assert.equal(res.correctCount, 0);
  assert.equal(mgr.getExamQuestions('wrong-review').length, 2);
});

test('Chaos mode and CommandExplainer work in browser mode', async () => {
  const exp = explainCommand('tar -xzvf backup.tar.gz | grep conf');
  assert.equal(exp.stages.length, 2);

  const mgr = new WebLabManager(new BrowserStore('lpic-103-pipes'));
  const chLinux = mgr.startChaos('linux');
  assert.equal(chLinux.activeChaos?.checks.length, 3);
  const before = await mgr.gradeActive();
  assert.equal(before.allPassed, false);

  const chWin = mgr.startChaos('windows');
  assert.equal(chWin.activeChaos?.checks.length, 3);
});

test('LPIC practice CSV bank parses cleanly and WebLabManager tracks practice progress', () => {
  assert.equal(LPIC_PRACTICE_QUESTIONS.length, 500);
  assert.equal(LPIC_PRACTICE_SECTIONS.length, 24);
  assert.equal(LPIC_PRACTICE_QUESTIONS.filter((q) => q.exam === 'LPIC-1').length, 230);
  assert.equal(LPIC_PRACTICE_QUESTIONS.filter((q) => q.exam === 'LPIC-2').length, 270);
  assert.equal(LPIC_PRACTICE_SECTIONS.filter((s) => s.exam === 'LPIC-1').length, 11);
  assert.equal(LPIC_PRACTICE_SECTIONS.filter((s) => s.exam === 'LPIC-2').length, 13);

  const csvPath = path.resolve(process.cwd(), 'src/data/lpicQuestions.csv');
  const csvRaw = fs.readFileSync(csvPath, 'utf8');
  const parsedFromCsv = parseLpicPracticeCsv(csvRaw);
  assert.deepEqual(parsedFromCsv, LPIC_PRACTICE_QUESTIONS);

  const ids = new Set<string>();
  let singleCount = 0;
  let multiCount = 0;
  for (const q of LPIC_PRACTICE_QUESTIONS) {
    assert.ok(!ids.has(q.id), `Duplicate ID: ${q.id}`);
    ids.add(q.id);
    assert.ok(q.prompt.trim().length > 0);
    assert.ok(q.options.length === 4 || q.options.length === 5);
    assert.ok(q.correctAnswers.length >= 1);
    for (const ans of q.correctAnswers) {
      const idx = Number(ans);
      assert.ok(Number.isInteger(idx) && idx >= 0 && idx < q.options.length);
    }
    if (q.type === 'multi') {
      assert.ok(q.correctAnswers.length > 1);
      multiCount++;
    } else {
      assert.equal(q.correctAnswers.length, 1);
      singleCount++;
    }
  }
  assert.equal(singleCount, 421);
  assert.equal(multiCount, 79);

  const mgr = new WebLabManager(new BrowserStore('lpic-103-pipes'));
  assert.equal(mgr.listPracticeSections().length, 59);
  assert.equal(mgr.listPracticeSections('LPIC-1').length, 11);
  assert.equal(mgr.listPracticeSections('LPIC-2').length, 13);
  assert.equal(mgr.listPracticeSections('LPIC-3').length, 8);
  assert.equal(mgr.listPracticeSections('MD-102').length, 4);
  assert.equal(mgr.listPracticeSections('CCNA').length, 6);
  assert.equal(mgr.listPracticeSections('AZ-900').length, 3);
  assert.equal(mgr.listPracticeSections('AZ-104').length, 5);
  assert.equal(mgr.listPracticeSections('Security+').length, 5);
  assert.equal(mgr.listPracticeSections('AWS SAA-C03').length, 4);

  const random20 = mgr.getPracticeQuestions({ exam: 'LPIC-1', randomCount: 20 });
  assert.equal(random20.length, 20);
  assert.ok(random20.every((q) => q.exam === 'LPIC-1'));

  const firstSection = LPIC_PRACTICE_SECTIONS[0];
  const secQuestions = mgr.getPracticeQuestions({ sectionId: firstSection.id });
  assert.equal(secQuestions.length, firstSection.questionCount);

  const q0 = secQuestions[0];
  const wrongIdx = q0.correctAnswers[0] === '0' ? '1' : '0';
  const singleWrong = mgr.gradePracticeQuestion(q0.id, [wrongIdx]);
  assert.equal(singleWrong.correct, false);
  assert.ok((mgr.store.getData().stats.practiceWrongIds ?? []).includes(q0.id));
  assert.equal(mgr.getPracticeQuestions({ wrongOnly: true }).length, 1);

  const singleRight = mgr.gradePracticeQuestion(q0.id, q0.correctAnswers);
  assert.equal(singleRight.correct, true);
  assert.equal((mgr.store.getData().stats.practiceWrongIds ?? []).includes(q0.id), false);

  const answers: Record<string, string[]> = {};
  for (let i = 0; i < secQuestions.length; i++) {
    const q = secQuestions[i];
    answers[q.id] = i === 0 ? [wrongIdx] : [...q.correctAnswers];
  }
  const sessionRes = mgr.gradePracticeSession(
    firstSection.id,
    answers,
    secQuestions.map((q) => q.id),
    true
  );
  assert.equal(sessionRes.total, secQuestions.length);
  assert.equal(sessionRes.correctCount, secQuestions.length - 1);
  assert.equal(sessionRes.passed, true);

  const savedProg = mgr.store.getData().stats.practiceProgress?.[firstSection.id];
  assert.ok(savedProg);
  assert.equal(savedProg.attempts, 1);
  assert.equal(savedProg.completed, true);
  assert.deepEqual(mgr.store.getData().stats.practiceWrongIds, [q0.id]);
});

test('MD-102 scenario CSV bank parses cleanly and preserves scenario order', () => {
  assert.equal(MD102_PRACTICE_QUESTIONS.length, 39);
  assert.equal(MD102_PRACTICE_SECTIONS.length, 4);
  assert.deepEqual(
    MD102_PRACTICE_SECTIONS.map((s) => s.scenarioCount),
    [4, 2, 4, 2]
  );

  const csvPath = path.resolve(process.cwd(), 'src/data/md102Questions.csv');
  const csvRaw = fs.readFileSync(csvPath, 'utf8');
  const parsedFromCsv = parseMd102PracticeCsv(csvRaw);
  assert.deepEqual(parsedFromCsv, MD102_PRACTICE_QUESTIONS);

  for (const q of MD102_PRACTICE_QUESTIONS) {
    assert.equal(q.exam, 'MD-102');
    assert.equal(q.type, 'open');
    assert.ok(q.scenarioTitle && q.scenarioTitle.length > 0);
    assert.ok(q.scenarioContext && q.scenarioContext.length > 0);
    assert.ok(q.modelAnswer && q.modelAnswer.length > 0);
    assert.deepEqual(q.correctAnswers, ['self-correct']);
  }

  const mgr = new WebLabManager(new BrowserStore('lpic-103-pipes'));
  const firstChap = MD102_PRACTICE_SECTIONS[0];
  const chap1Questions = mgr.getPracticeQuestions({ sectionId: firstChap.id });
  assert.equal(chap1Questions.length, 15);
  assert.deepEqual(
    chap1Questions.map((q) => q.scenarioTitle),
    [
      'Escenario 1',
      'Escenario 1',
      'Escenario 1',
      'Escenario 1',
      'Escenario 2',
      'Escenario 2',
      'Escenario 2',
      'Escenario 2',
      'Escenario 3',
      'Escenario 3',
      'Escenario 3',
      'Escenario 4',
      'Escenario 4',
      'Escenario 4',
      'Escenario 4',
    ]
  );

  const qFirst = chap1Questions[0];
  const wrongRes = mgr.gradePracticeQuestion(qFirst.id, ['self-wrong']);
  assert.equal(wrongRes.correct, false);
  assert.ok((mgr.store.getData().stats.practiceWrongIds ?? []).includes(qFirst.id));
  assert.equal(mgr.getPracticeQuestions({ exam: 'MD-102', wrongOnly: true }).length, 1);

  const rightRes = mgr.gradePracticeQuestion(qFirst.id, ['self-correct']);
  assert.equal(rightRes.correct, true);
  assert.equal((mgr.store.getData().stats.practiceWrongIds ?? []).includes(qFirst.id), false);

  const answers: Record<string, string[]> = {};
  for (let i = 0; i < chap1Questions.length; i++) {
    answers[chap1Questions[i].id] = i === 0 ? ['self-wrong'] : ['self-correct'];
  }
  const sessionRes = mgr.gradePracticeSession(
    firstChap.id,
    answers,
    chap1Questions.map((q) => q.id),
    true
  );
  assert.equal(sessionRes.total, 15);
  assert.equal(sessionRes.correctCount, 14);
  assert.equal(sessionRes.passed, true);

  const prog = mgr.store.getData().stats.practiceProgress?.[firstChap.id];
  assert.ok(prog);
  assert.equal(prog.completed, true);
  assert.deepEqual(mgr.store.getData().stats.practiceWrongIds, [qFirst.id]);
});

test('All cataloged Bash commands execute in LinuxSimulator and practice sandbox initializes', () => {
  assert.ok(BASH_COMMANDS.length >= 100);
  const seenCmds = new Set<string>();
  for (const entry of BASH_COMMANDS) {
    assert.ok(!seenCmds.has(entry.cmd), `Duplicate Bash command in catalog: ${entry.cmd}`);
    seenCmds.add(entry.cmd);
    assert.ok(entry.syntax.trim().length > 0);
    assert.ok(entry.desc.trim().length > 0);
    assert.ok(entry.example.trim().length > 0);
  }

  const sandbox = createPracticeSandboxSim();
  assert.ok(sandbox.readFile('/home/student/report.txt'));
  assert.ok(sandbox.readFile('/home/student/animals.txt'));
  assert.ok(sandbox.readFile('/home/student/world.txt'));
  assert.ok(sandbox.readFile('/var/log/messages'));
  assert.ok(sandbox.readFile('/etc/fstab'));

  for (const entry of BASH_COMMANDS) {
    const sim = createPracticeSandboxSim();
    const res = sim.execute(entry.cmd === 'bash' ? 'bash --version' : entry.cmd);
    assert.notEqual(res.exitCode, 127, `Command "${entry.cmd}" returned exit 127`);
    assert.equal(
      res.stderr.includes('command not found'),
      false,
      `Command "${entry.cmd}" not found in LinuxSimulator`
    );
  }

  const teeRes = sandbox.execute('wc report.txt | tee /tmp/wc_out.txt');
  assert.equal(teeRes.exitCode, 0);
  assert.ok(teeRes.stdout.trim().length > 0);
  assert.equal(sandbox.readFile('/tmp/wc_out.txt')?.trim(), teeRes.stdout.trim());

  const sedRes = sandbox.execute("sed 's/dog/mutt/g' animals.txt");
  assert.equal(sedRes.exitCode, 0);
  assert.ok(sedRes.stdout.includes('mutt'));
  assert.equal(sedRes.stdout.includes('dog'), false);

  const grepRes = sandbox.execute('grep change[ds] world.txt');
  assert.equal(grepRes.exitCode, 0);
  assert.ok(grepRes.stdout.includes('changes'));
  assert.ok(grepRes.stdout.includes('changed'));

  const catN = sandbox.execute('cat -n aleph.txt');
  assert.equal(catN.exitCode, 0);
  assert.ok(catN.stdout.includes('1\tprimera linea'));
  const nlRes = sandbox.execute('nl aleph.txt');
  assert.equal(nlRes.exitCode, 0);
  assert.ok(nlRes.stdout.includes('1\tprimera linea'));

  const manRes = sandbox.execute('man grep');
  assert.equal(manRes.exitCode, 0);
  assert.ok(manRes.stdout.includes('grep'));

  assert.equal(sandbox.execute("alias ll='ls -la'").exitCode, 0);
  const llRes = sandbox.execute('ll');
  assert.equal(llRes.exitCode, 0);
  assert.ok(llRes.stdout.includes('report.txt'));

  assert.ok(sandbox.execute('lsmod').stdout.includes('ext4'));
  assert.equal(sandbox.execute('modprobe dummy_mod').exitCode, 0);
  assert.ok(sandbox.execute('lsmod').stdout.includes('dummy_mod'));
  assert.equal(sandbox.execute('rmmod dummy_mod').exitCode, 0);
  assert.equal(sandbox.execute('lsmod').stdout.includes('dummy_mod'), false);

  assert.equal(sandbox.execute('iptables -A INPUT -p tcp --dport 22 -j ACCEPT').exitCode, 0);
  assert.ok(sandbox.execute('iptables -L').stdout.includes('--dport 22'));

  assert.equal(sandbox.execute('logger test_entry').exitCode, 0);
  assert.ok(sandbox.readFile('/var/log/messages')?.includes('test_entry'));
});

test('PowerShell cmdlet catalog, Get-Help, and VFS path autocompletion work across Linux and Windows', () => {
  assert.ok(POWERSHELL_COMMANDS.length >= 50);
  const seenPs = new Set<string>();
  for (const entry of POWERSHELL_COMMANDS) {
    const key = entry.cmd.toLowerCase();
    assert.ok(!seenPs.has(key), `Duplicate PowerShell cmdlet in catalog: ${entry.cmd}`);
    seenPs.add(key);

    const win = new WindowsSimulator('default');
    const res = win.executeLine(entry.cmd);
    assert.equal(
      res.output.includes('Cmdlet no reconocido'),
      false,
      `PowerShell cmdlet "${entry.cmd}" not recognized in WindowsSimulator`
    );
  }

  const winHelp = new WindowsSimulator('default');
  const helpOut = winHelp.executeLine('Get-Help Get-Service');
  assert.equal(helpOut.exitCode, 0);
  assert.ok(helpOut.output.includes('Get-Service'));
  assert.ok(helpOut.output.includes('SINTAXIS'));

  assert.deepEqual(winHelp.completePath('C:\\Empresa\\F'), ['C:\\Empresa\\Finanzas\\']);
  assert.ok(winHelp.completePath('C:\\Logs\\sys').includes('C:\\Logs\\system.log'));

  const lx = createPracticeSandboxSim();
  const etcMatches = lx.completePath('/etc/nss');
  assert.deepEqual(etcMatches, ['/etc/nsswitch.conf']);
  const homeMatches = lx.completePath('rep');
  assert.deepEqual(homeMatches, ['report.txt']);
});

test('Custom CSV importer, timed LPIC-1/LPIC-2 mock exams, and roadmaps work cleanly', () => {
  const mgr = new WebLabManager(new BrowserStore('lpic-103-pipes'));

  // Roadmaps integrity
  const labIds = new Set(LABS.map((l) => l.id));
  assert.equal(LEARNING_ROADMAPS.length, 16);
  for (const rm of LEARNING_ROADMAPS) {
    assert.ok(rm.labIds.length >= 4);
    const seen = new Set<string>();
    for (const id of rm.labIds) {
      assert.ok(labIds.has(id), `Roadmap ${rm.id} references unknown lab ${id}`);
      assert.ok(!seen.has(id), `Roadmap ${rm.id} has duplicate lab ${id}`);
      seen.add(id);
    }
  }

  // Timed LPIC-1 and LPIC-2 mock exams from 230/270 CSV pools
  const lpic1Exam = mgr.getExamQuestions('lpic-1-csv');
  const lpic2Exam = mgr.getExamQuestions('lpic-2-csv');
  assert.equal(lpic1Exam.length, 60);
  assert.equal(lpic2Exam.length, 60);

  const lpic1ById = new Map(LPIC_PRACTICE_QUESTIONS.map((q) => [q.id, q]));
  const examAnswers: Record<string, string[]> = {};
  for (let i = 0; i < lpic1Exam.length; i++) {
    const q = lpic1ById.get(lpic1Exam[i].id)!;
    examAnswers[q.id] = i === 0 ? [q.correctAnswers[0] === '0' ? '1' : '0'] : [...q.correctAnswers];
  }
  const examGrade = mgr.gradeExam(
    examAnswers,
    120,
    'lpic-1-csv',
    lpic1Exam.map((q) => q.id)
  );
  assert.equal(examGrade.total, 60);
  assert.equal(examGrade.correctCount, 59);
  assert.equal(examGrade.passed, true);
  assert.equal(mgr.getExamQuestions('wrong-review').length, 1);

  // Custom CSV import (both 10-col MC and 7-col Open)
  const customMcCsv = [
    'Examen,Seccion,Numero,Pregunta,Opcion_A,Opcion_B,Opcion_C,Opcion_D,Opcion_E,Respuesta_Correcta',
    'Docker,Contenedores,1,Que comando lista contenedores activos?,docker ps,docker ls,docker run,docker logs,,"A"',
    'Docker,Contenedores,2,Que comandos crean o listan redes?,docker network ls,docker net ls,docker network create,,,"A,C"',
  ].join('\n');
  const importedMc = mgr.importCustomPracticeCsv(customMcCsv, 'docker_propio.csv');
  assert.equal(importedMc.format, 'lpic-mc');
  assert.equal(importedMc.questions.length, 2);
  assert.equal(mgr.listPracticeSections('Custom').length, 1);

  const customOpenCsv = [
    'Examen,Capitulo,Escenario,Contexto_Escenario,Numero,Pregunta,Respuesta',
    'Cloud,Cap 1,Escenario A,Un servicio web necesita TLS.,1,Que puerto usa HTTPS?,Puerto 443 TCP.',
  ].join('\n');
  const importedOpen = mgr.importCustomPracticeCsv(customOpenCsv, 'cloud_open.csv');
  assert.equal(importedOpen.format, 'md102-open');
  assert.equal(importedOpen.questions.length, 1);
  assert.equal(mgr.listPracticeSections('Custom').length, 2);

  mgr.removeCustomPracticeSet(importedMc.id);
  mgr.removeCustomPracticeSet(importedOpen.id);
  assert.equal(mgr.listPracticeSections('Custom').length, 0);
});

test('LPIC-3 full CSV bank (80 Test + 20 Practica) parses cleanly and LPIC-3 timed exam works', () => {
  assert.equal(LPIC3_PRACTICE_QUESTIONS.length, 100);
  assert.equal(LPIC3_PRACTICE_SECTIONS.length, 8);
  assert.equal(LPIC3_PRACTICE_QUESTIONS.filter((q) => q.type !== 'open').length, 80);
  assert.equal(LPIC3_PRACTICE_QUESTIONS.filter((q) => q.type === 'open').length, 20);

  const csvPath = path.resolve(process.cwd(), 'src/data/lpic3Questions.csv');
  const csvRaw = fs.readFileSync(csvPath, 'utf8');
  const parsed = parseLpic3FullCsv(csvRaw);
  assert.deepEqual(parsed, LPIC3_PRACTICE_QUESTIONS);

  const mgr = new WebLabManager(new BrowserStore('lpic-103-pipes'));
  const lpic3Exam = mgr.getExamQuestions('lpic-3');
  assert.equal(lpic3Exam.length, 60);

  const byId = new Map(LPIC3_PRACTICE_QUESTIONS.map((q) => [q.id, q]));
  const answers: Record<string, string[]> = {};
  for (let i = 0; i < lpic3Exam.length; i++) {
    const q = byId.get(lpic3Exam[i].id)!;
    assert.notEqual(q.type, 'open');
    answers[q.id] = i === 0 ? [q.correctAnswers[0] === '0' ? '1' : '0'] : [...q.correctAnswers];
  }
  const grade = mgr.gradeExam(
    answers,
    120,
    'lpic-3',
    lpic3Exam.map((q) => q.id)
  );
  assert.equal(grade.total, 60);
  assert.equal(grade.correctCount, 59);
  assert.equal(grade.passed, true);
  assert.equal(mgr.getExamQuestions('wrong-review').length, 1);
});

test('Multi-cert CSV banks (CCNA, AZ-900, AZ-104, Security+, AWS SAA-C03), timed exams, and ipcalc work cleanly', () => {
  const certFiles = [
    { file: 'src/data/ccnaQuestions.csv', exam: 'CCNA' as const, data: CCNA_PRACTICE_QUESTIONS, track: 'ccna' as const, examSize: 60 },
    { file: 'src/data/az900Questions.csv', exam: 'AZ-900' as const, data: AZ900_PRACTICE_QUESTIONS, track: 'az-900' as const, examSize: 50 },
    { file: 'src/data/az104Questions.csv', exam: 'AZ-104' as const, data: AZ104_PRACTICE_QUESTIONS, track: 'az-104' as const, examSize: 60 },
    { file: 'src/data/secPlusQuestions.csv', exam: 'Security+' as const, data: SECPLUS_PRACTICE_QUESTIONS, track: 'sec-plus' as const, examSize: 60 },
    { file: 'src/data/awsSaaQuestions.csv', exam: 'AWS SAA-C03' as const, data: AWSSAA_PRACTICE_QUESTIONS, track: 'aws-saa' as const, examSize: 65 },
  ];

  const mgr = new WebLabManager(new BrowserStore('lpic-103-pipes'));

  for (const c of certFiles) {
    assert.equal(c.data.length, 100);
    assert.ok(c.data.every((q) => Boolean(q.explanation && q.explanation.length > 0)));
    const raw = fs.readFileSync(path.resolve(process.cwd(), c.file), 'utf8');
    const parsed = parseCertPracticeCsv(raw, c.exam);
    assert.deepEqual(parsed, c.data);

    const examQs = mgr.getExamQuestions(c.track);
    assert.equal(examQs.length, c.examSize);

    const byId = new Map(c.data.map((q) => [q.id, q]));
    const ans: Record<string, string[]> = {};
    for (const eq of examQs) {
      ans[eq.id] = [...byId.get(eq.id)!.correctAnswers];
    }
    const graded = mgr.gradeExam(ans, 90, c.track, examQs.map((q) => q.id));
    assert.equal(graded.total, c.examSize);
    assert.equal(graded.correctCount, c.examSize);
    assert.equal(graded.passed, true);
  }

  const sandbox = createPracticeSandboxSim();
  const calc = sandbox.execute('ipcalc 192.168.10.75/27');
  assert.equal(calc.exitCode, 0);
  assert.ok(calc.stdout.includes('192.168.10.64/27'));
  assert.ok(calc.stdout.includes('192.168.10.95'));
  assert.ok(calc.stdout.includes('0.0.0.31'));
  assert.ok(calc.stdout.includes('Hosts/Net: 30'));
});

test('Production Incident Tickets (INC-101..INC-108) boot, solve via CLI, and record stats', async () => {
  const mgr = new WebLabManager(new BrowserStore('lpic-103-pipes'));
  const tickets = mgr.listIncidentTickets();
  assert.equal(tickets.length, 8);

  const incidentSolutions: Record<string, string[]> = {
    'inc-nginx-502': [
      'rm -f /var/run/pagos.lock',
      'sed -i "s/9999/8080/g" /etc/nginx/sites-enabled/pagos.conf',
      'systemctl start nginx',
    ],
    'inc-k8s-crashloop': [
      'kubectl set image deployment/api-checkout app=checkout:v2',
      'kubectl scale deployment api-checkout --replicas=2',
    ],
    'inc-ccna-ospf-ssh': [
      'iosctl "router ospf 1 network 10.20.0.0 0.0.0.255 area 0"',
      'iosctl "switchport trunk Gi0/1 allowed 10,20"',
      'iosctl "enable-ssh"',
    ],
    'inc-win-compliance': [
      'Set-MpPreference -DisableRealtimeMonitoring $false',
      'Enable-BitLocker -MountPoint C:',
      'Disable-NetFirewallRule -DisplayName Permitir-Telnet',
    ],
    'inc-multinode-web01': [
      'ssh web01',
      'systemctl start nginx',
      'echo "healthy" > /etc/app/status',
      'exit',
    ],
    'inc-sec-tls-bruteforce': [
      'ufw enable',
      'ufw deny from 198.51.100.99',
      'openssl req -x509 -nodes -days 365 -subj /CN=portal.corp.local -out /lab/certs/server.pem',
    ],
    'inc-win-iis-dns': [
      'Restart-WebAppPool -Name IntranetPool',
      'Start-Website -Name Intranet',
      'Add-DnsServerResourceRecordA -Name intranet -ZoneName corp.local -IPv4Address 10.20.0.15',
    ],
    'inc-linux-fstab-disk': [
      'rm -f /var/log/crash.dump',
      'sed -i "s/ext99/ext4/g" /etc/fstab',
      'mount -a',
      'systemctl start nginx',
    ],
  };

  for (const t of tickets) {
    mgr.startIncidentTicket(t.id);
    const cmds = incidentSolutions[t.id];
    assert.ok(cmds, `Missing solution for incident ${t.id}`);
    for (const c of cmds) {
      const r = await mgr.runCommandLine(c);
      assert.equal(r.exitCode, 0, `${t.id} cmd failed: ${c} -> ${r.output}`);
    }
    const grade = await mgr.gradeActive();
    assert.equal(grade.allPassed, true, `Incident ${t.id} did not pass all checks`);
  }

  assert.equal(mgr.store.getData().stats.incidentsSolvedCount, 8);
});

test('PBQ grader, SM-2 Flashcards, Multi-Node prompt, Live Topology, and Readiness Radar work cleanly', async () => {
  assert.equal(PBQ_CHALLENGES.length, 8);
  for (const ch of PBQ_CHALLENGES) {
    let rightAns: Record<string, string> | string[];
    let wrongAns: Record<string, string> | string[];
    if (ch.kind === 'matching') {
      rightAns = Object.fromEntries(ch.pairs.map((p) => [p.id, p.expectedRight]));
      wrongAns = Object.fromEntries(ch.pairs.map((p) => [p.id, 'WRONG']));
    } else if (ch.kind === 'ordering') {
      rightAns = [...ch.correctOrder];
      wrongAns = [...ch.correctOrder].reverse();
    } else if (ch.kind === 'firewall') {
      rightAns = Object.fromEntries(ch.rules.map((r) => [r.id, r.expectedAction]));
      wrongAns = Object.fromEntries(ch.rules.map((r) => [r.id, r.expectedAction === 'Allow' ? 'Deny' : 'Allow']));
    } else {
      rightAns = Object.fromEntries(ch.rows.map((r) => [r.id, r.expected]));
      wrongAns = Object.fromEntries(ch.rows.map((r) => [r.id, 'WRONG']));
    }
    const okRes = gradePbq(ch, rightAns);
    assert.equal(okRes.passed, true, `PBQ ${ch.id} expected to pass`);
    const badRes = gradePbq(ch, wrongAns);
    assert.equal(badRes.passed, false, `PBQ ${ch.id} expected to fail`);
  }

  assert.ok(BUILTIN_FLASHCARDS.length >= 35);
  const s1 = scheduleFlashcard(undefined, BUILTIN_FLASHCARDS[0].id, 3, new Date('2026-12-16T10:00:00Z'));
  assert.equal(s1.intervalDays, 3);
  const s2 = scheduleFlashcard(s1, BUILTIN_FLASHCARDS[0].id, 4, new Date('2026-12-19T10:00:00Z'));
  assert.ok(s2.intervalDays >= 14);
  const dynamicWrong = buildDynamicWrongFlashcards([EXAM_QUESTIONS[0].id, LPIC_PRACTICE_QUESTIONS[0].id]);
  assert.ok(dynamicWrong.length >= 1);

  const mgr = new WebLabManager(new BrowserStore('lpic-103-pipes'));
  mgr.startLab('iac-avanzado-multinode-ssh-bastion', true);
  assert.ok(mgr.getTopologySnapshot().kind === 'multinode');
  await mgr.runCommandLine('ssh web01');
  assert.ok(mgr.getPrompt().includes('@web01:'));
  const hostRes = await mgr.runCommandLine('hostname');
  assert.equal(hostRes.output.trim(), 'web01');
  await mgr.runCommandLine('exit');
  assert.ok(!mgr.getPrompt().includes('@web01:'));

  mgr.startLab('k8s-basico-pods-crashloop-logs', true);
  assert.equal(mgr.getTopologySnapshot().kind, 'k8s');

  const readiness = computeCertificationReadiness(mgr.listLabs(), mgr.store.getData().stats);
  assert.ok(readiness.length >= 10);
  assert.ok(readiness.every((r) => r.score >= 0 && r.score <= 100));

  // Playground & editable file helpers
  const pgBash = await mgr.runPlaygroundScript('bash', 'echo "hola $1"', 'mundo');
  assert.equal(pgBash.exitCode, 0);
  assert.equal(pgBash.stdout.trim(), 'hola mundo');

  const pgPy = await mgr.runPlaygroundScript('python', 'print("py_ok")');
  assert.equal(pgPy.exitCode, 0);
  assert.equal(pgPy.stdout.trim(), 'py_ok');

  const pgPs = await mgr.runPlaygroundScript('powershell', 'Write-Output "ps_ok"');
  assert.equal(pgPs.exitCode, 0);
  assert.ok(pgPs.stdout.includes('ps_ok'));

  mgr.startLab('prog-basico-regex-grep-sed', true);
  assert.ok(mgr.listEditableFiles().includes('/lab/raw_events.log'));
  mgr.writeEditableFile('/lab/custom_note.txt', 'edited');
  assert.equal(mgr.readEditableFile('/lab/custom_note.txt'), 'edited');
});

test('mergeWebStores merges cross-device progress idempotently and isolates user storage keys', () => {
  const local = createEmptyWebStore('lab-1');
  local.stats.totalStudySeconds = 120;
  local.stats.labProgress['lab-a'] = {
    labId: 'lab-a',
    attempts: 2,
    completed: true,
    lastPracticedAt: '2026-12-19T10:00:00Z',
    firstCompletedAt: '2026-12-19T10:00:00Z',
    passedChecks: 3,
    totalChecks: 3,
  };
  local.stats.solvedIncidentIds = ['INC-101'];

  const remote = createEmptyWebStore('lab-1');
  remote.stats.totalStudySeconds = 300;
  remote.stats.labProgress['lab-b'] = {
    labId: 'lab-b',
    attempts: 1,
    completed: true,
    lastPracticedAt: '2026-12-20T10:00:00Z',
    firstCompletedAt: '2026-12-20T10:00:00Z',
    passedChecks: 4,
    totalChecks: 4,
  };
  remote.stats.solvedIncidentIds = ['INC-101', 'INC-102'];

  const merged = mergeWebStores(local, remote, 'lab-1');
  assert.equal(merged.stats.totalStudySeconds, 300);
  assert.equal(merged.stats.labProgress['lab-a']?.completed, true);
  assert.equal(merged.stats.labProgress['lab-b']?.completed, true);
  assert.deepEqual(merged.stats.solvedIncidentIds, ['INC-101', 'INC-102']);

  const store = new BrowserStore('lab-1');
  store.addStudySeconds(60);
  store.setStorageKey(storageKeyForUser('ipad-user'));
  assert.equal(store.getData().stats.totalStudySeconds, 0);
  store.setStorageKey(storageKeyForUser('default'));
  assert.equal(store.getData().stats.totalStudySeconds, 60);
});
