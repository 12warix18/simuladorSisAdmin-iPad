import type { PracticeQuestion, PracticeSectionMeta } from '../types';

export const LPIC3_PRACTICE_SECTIONS: PracticeSectionMeta[] = [
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test",
    "exam": "LPIC-3",
    "title": "LPIC-3 300 (Mixed Environments) · Test",
    "questionCount": 35
  },
  {
    "id": "lpic-3-lpic-3-303-security-test",
    "exam": "LPIC-3",
    "title": "LPIC-3 303 (Security) · Test",
    "questionCount": 15
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-test",
    "exam": "LPIC-3",
    "title": "LPIC-3 305 (Virtualization & Containers) · Test",
    "questionCount": 15
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-test",
    "exam": "LPIC-3",
    "title": "LPIC-3 306 (High Availability & Storage) · Test",
    "questionCount": 15
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-practicas-guiadas",
    "exam": "LPIC-3",
    "title": "LPIC-3 300 (Mixed Environments) · Prácticas Guiadas",
    "questionCount": 8,
    "scenarioCount": 4
  },
  {
    "id": "lpic-3-lpic-3-303-security-practicas-guiadas",
    "exam": "LPIC-3",
    "title": "LPIC-3 303 (Security) · Prácticas Guiadas",
    "questionCount": 4,
    "scenarioCount": 4
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-practicas-guiadas",
    "exam": "LPIC-3",
    "title": "LPIC-3 305 (Virtualization & Containers) · Prácticas Guiadas",
    "questionCount": 4,
    "scenarioCount": 4
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-practicas-guiadas",
    "exam": "LPIC-3",
    "title": "LPIC-3 306 (High Availability & Storage) · Prácticas Guiadas",
    "questionCount": 4,
    "scenarioCount": 4
  }
];

export const LPIC3_PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q001",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "OpenLDAP",
    "number": 1,
    "type": "single",
    "prompt": "En una instalación moderna de OpenLDAP con configuración dinámica (cn=config), ¿qué herramienta cliente se recomienda utilizar para modificar atributos de configuración como olcSuffix u olcRootDN sin detener el servicio?",
    "options": [
      "Editar directamente /etc/openldap/slapd.conf",
      "ldapmodify",
      "slapadd",
      "slapindex"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Con OLC (cn=config) en /etc/openldap/slapd.d, los cambios en caliente deben aplicarse mediante archivos LDIF con ldapmodify autenticado (habitualmente -Y EXTERNAL -H ldapi:///)."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q002",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "OpenLDAP",
    "number": 2,
    "type": "single",
    "prompt": "¿Qué utilidad del servidor OpenLDAP genera hashes de contraseña (como {SSHA}) adecuados para los atributos olcRootPW o userPassword?",
    "options": [
      "passwd",
      "slappasswd",
      "ldappasswd solo en cliente",
      "saslpasswd2"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "slappasswd genera contraseñas cifradas/hasheadas (por defecto {SSHA}) listas para insertar en LDIF o cn=config."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q003",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "OpenLDAP",
    "number": 3,
    "type": "single",
    "prompt": "Al utilizar utilidades de servidor de OpenLDAP como slapadd o slapindex que acceden directamente a los archivos de base de datos en /var/lib/ldap, ¿qué precaución crítica debes tomar?",
    "options": [
      "Ejecutarlas solo desde un cliente remoto",
      "Detener previamente el servicio slapd y verificar luego que la propiedad de los archivos pertenezca al usuario ldap",
      "Deshabilitar TLS antes de ejecutarlas",
      "Eliminar DB_CONFIG antes de iniciar"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las herramientas slap* operan directamente sobre los archivos de BD; ejecutarlas con slapd activo puede corromper la base de datos y dejar archivos propiedad de root."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q004",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "OpenLDAP",
    "number": 4,
    "type": "single",
    "prompt": "¿Qué parámetro de ldapsearch obliga a negociar cifrado StartTLS sobre el puerto estándar 389 y aborta la conexión si no puede establecerse?",
    "options": [
      "-Z",
      "-ZZ",
      "-x",
      "-Y EXTERNAL"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "-Z solicita StartTLS pero continúa si falla; -ZZ exige StartTLS obligatorio y cancela la operación si el servidor no lo soporta o el certificado no es válido."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q005",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "OpenLDAP",
    "number": 5,
    "type": "single",
    "prompt": "En /etc/openldap/ldap.conf, ¿qué valor de TLS_REQCERT hace que el cliente solicite el certificado del servidor y aborte inmediatamente la sesión si no se proporciona un certificado válido?",
    "options": [
      "never",
      "allow",
      "demand (o hard)",
      "none"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "demand y hard (valor por defecto) exigen un certificado válido del servidor; never no lo solicita y allow continúa incluso con un certificado inválido."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q006",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "OpenLDAP",
    "number": 6,
    "type": "single",
    "prompt": "¿Qué comando permite comprobar de forma interactiva los permisos efectivos de un usuario LDAP sobre un DN específico según las ACL (olcAccess) configuradas?",
    "options": [
      "slaptest",
      "slapacl",
      "ldapwhoami",
      "slapcat"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "slapacl evalúa las reglas olcAccess para un DN de usuario (-D) y un DN objetivo (-b) mostrando el nivel de acceso resultante."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q007",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "OpenLDAP",
    "number": 7,
    "type": "single",
    "prompt": "¿Qué directiva de configuración global en OpenLDAP se utiliza para deshabilitar las conexiones anónimas (bind sin DN ni contraseña)?",
    "options": [
      "olcAllows: bind_anon_dn",
      "olcDisallows: bind_anon",
      "olcRequire: authc",
      "olcSecurity: ssf=0"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Añadir 'olcDisallows: bind_anon' en cn=config bloquea los enlaces anónimos (error 48: anonymous bind disallowed)."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q008",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "OpenLDAP",
    "number": 8,
    "type": "single",
    "prompt": "En OpenLDAP con SASL, ¿qué directiva de cn=config se utiliza mediante expresiones regulares para transformar una identidad SASL (como uid=tux,cn=digest-md5,cn=auth) en un DN válido del directorio?",
    "options": [
      "olcSaslAuxprops",
      "olcAuthzRegexp",
      "olcAuthzPolicy",
      "olcReferral"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "olcAuthzRegexp mapea identidades de autenticación SASL hacia entradas DN reales del árbol LDAP."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q009",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "OpenLDAP",
    "number": 9,
    "type": "single",
    "prompt": "¿Qué indica un Security Strength Factor (SSF) de 128 en la salida de una conexión LDAP con SASL o TLS?",
    "options": [
      "La conexión no está cifrada.",
      "Solo se verifica integridad sin cifrado.",
      "La conexión está cifrada y protegida con una longitud de clave equivalente a 128 bits.",
      "El usuario tiene privilegios de administrador de nivel 128."
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "SSF=0 indica sin protección, SSF=1 solo integridad, y SSF>1 indica cifrado (donde el número refleja la longitud de clave en bits)."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q010",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "OpenLDAP",
    "number": 10,
    "type": "single",
    "prompt": "¿Qué modo de replicación Syncrepl en OpenLDAP mantiene una conexión persistente abierta con el proveedor para que este envíe actualizaciones al consumidor en cuanto ocurren (modelo push)?",
    "options": [
      "refreshOnly",
      "refreshAndPersist",
      "one-shot mode",
      "slurpd replog"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "refreshOnly realiza sondeos periódicos (pull); refreshAndPersist mantiene la búsqueda persistente para recibir cambios en tiempo real."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q011",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "OpenLDAP",
    "number": 11,
    "type": "single",
    "prompt": "Al configurar la replicación Syncrepl en un servidor proveedor OpenLDAP, ¿qué overlay debe cargarse y qué dos atributos deben indexarse obligatoriamente con índice de igualdad (eq)?",
    "options": [
      "Overlay accesslog; atributos cn y sn",
      "Overlay syncprov; atributos entryCSN y entryUUID",
      "Overlay ppolicy; atributos uid y mail",
      "Overlay refint; atributos objectClass y dc"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El proveedor requiere el módulo/overlay syncprov y los índices 'entryCSN eq' y 'entryUUID eq' para rastrear cambios eficientemente."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q012",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "OpenLDAP",
    "number": 12,
    "type": "single",
    "prompt": "¿Qué herramienta de OpenLDAP exporta el contenido completo de una base de datos del directorio o de cn=config a formato LDIF directamente desde el servidor?",
    "options": [
      "ldapdelete",
      "slapcat",
      "ldapmodrdn",
      "slaptest"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "slapcat vuelca las entradas de la base de datos local a salida estándar en formato LDIF, útil para copias de seguridad lógicas."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q013",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "OpenLDAP",
    "number": 13,
    "type": "single",
    "prompt": "¿Qué archivo en el directorio de datos de Berkeley DB (/var/lib/ldap) permite ajustar el tamaño de caché en memoria (set_cachesize) y el directorio de registros de transacciones (set_lg_dir) para optimizar el rendimiento de OpenLDAP?",
    "options": [
      "/etc/openldap/ldap.conf",
      "/var/lib/ldap/DB_CONFIG",
      "/etc/sysconfig/slapd",
      "/etc/rsyslog.conf"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "DB_CONFIG controla los parámetros de rendimiento de los backends BDB/HDB de Berkeley DB (cache, logs y bloqueos)."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q014",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "PAM, NSS y Kerberos",
    "number": 14,
    "type": "single",
    "prompt": "En un cliente Linux que utiliza SSSD para autenticar usuarios contra OpenLDAP o FreeIPA, ¿qué archivo determina el orden en que el sistema busca usuarios y grupos entre archivos locales y SSSD?",
    "options": [
      "/etc/pam.d/sshd",
      "/etc/nsswitch.conf",
      "/etc/krb5.conf",
      "/etc/openldap/ldap.conf"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "/etc/nsswitch.conf define el orden de resolución (por ejemplo, 'passwd: files sss') para Name Service Switch."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q015",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "PAM, NSS y Kerberos",
    "number": 15,
    "type": "single",
    "prompt": "¿Qué permisos de archivo son obligatorios en /etc/sssd/sssd.conf para que el servicio sssd arranque sin fallos?",
    "options": [
      "0644 propietario root:root",
      "0600 propietario root:root",
      "0660 propietario sssd:sssd",
      "0755 propietario root:root"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "SSSD rechaza arrancar si /etc/sssd/sssd.conf es legible por otros usuarios; debe tener permisos 0600 y pertenecer a root:root."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q016",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "PAM, NSS y Kerberos",
    "number": 16,
    "type": "single",
    "prompt": "En una infraestructura Kerberos, ¿qué comando obtiene inicialmente un Ticket-Granting Ticket (TGT) para un principal y qué comando muestra los tickets actualmente en caché?",
    "options": [
      "kadmin y kdb5_util",
      "kinit y klist",
      "kdestroy y ktutil",
      "kvno y kpasswd"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "kinit solicita un TGT al KDC autenticando al principal, y klist muestra los tickets activos en la caché de credenciales."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q017",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "PAM, NSS y Kerberos",
    "number": 17,
    "type": "single",
    "prompt": "¿Qué tipo de registro DNS permite a los clientes descubrir automáticamente los servidores KDC y kadmin de un reino (realm) Kerberos?",
    "options": [
      "Registro PTR",
      "Registro SRV (por ejemplo, _kerberos._udp.EJEMPLO.COM)",
      "Registro CNAME",
      "Registro MX"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Kerberos y Active Directory utilizan registros DNS SRV (RFC 2782) como _kerberos._udp y _kerberos-adm._tcp para localizar servicios."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q018",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "Samba",
    "number": 18,
    "type": "single",
    "prompt": "¿Qué puertos TCP y UDP utilizan los demonios smbd y nmbd de Samba de forma predeterminada?",
    "options": [
      "smbd: TCP 80 y 443; nmbd: UDP 53",
      "smbd: TCP 139 y 445; nmbd: UDP 137 y 138",
      "smbd: TCP 389 y 636; nmbd: UDP 88",
      "smbd: TCP 2049; nmbd: UDP 111"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "smbd escucha en TCP 445 (SMB directo) y TCP 139 (NetBIOS Session); nmbd escucha en UDP 137 (Name Service) y UDP 138 (Datagram)."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q019",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "Samba",
    "number": 19,
    "type": "single",
    "prompt": "¿Qué herramienta de Samba permite comprobar la sintaxis de /etc/samba/smb.conf y mostrar los valores efectivos (incluidos los predeterminados con -v)?",
    "options": [
      "smbstatus",
      "testparm",
      "smbcontrol",
      "pdbedit"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "testparm valida smb.conf y, con -sv, muestra todos los parámetros efectivos junto con sus valores por defecto."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q020",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "Samba",
    "number": 20,
    "type": "single",
    "prompt": "¿Qué parámetro global en /etc/samba/smb.conf activa la carga de la configuración exclusivamente desde el registro interno de Samba (registry.tdb) ignorando el resto del archivo de texto?",
    "options": [
      "registry shares = yes",
      "config backend = registry",
      "include = registry",
      "passdb backend = registry"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "'config backend = registry' indica a Samba que toda su configuración reside en el registro (gestionable con net conf o samba-regedit)."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q021",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "Samba",
    "number": 21,
    "type": "single",
    "prompt": "¿Qué utilidad de Samba permite realizar copias de seguridad consistentes en caliente de archivos TDB (como passdb.tdb y secrets.tdb) y verificar su integridad con -v?",
    "options": [
      "tdbdump",
      "tdbbackup",
      "tdbrestore",
      "tdbtool"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "tdbbackup crea copias .bak de forma segura bloqueando transacciones y con -v verifica corrupción restaurando desde .bak si existe."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q022",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "Samba",
    "number": 22,
    "type": "single",
    "prompt": "¿Qué comando permite enviar mensajes en tiempo real a un demonio de Samba en ejecución para cambiar su nivel de depuración (debuglevel) o recargar su configuración sin reiniciarlo?",
    "options": [
      "smbstatus",
      "smbcontrol (por ejemplo, smbcontrol smbd reload-config)",
      "testparm",
      "net conf"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "smbcontrol envía mensajes de control a smbd, nmbd o winbindd (ping, debug, debuglevel, reload-config)."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q023",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "Samba",
    "number": 23,
    "type": "single",
    "prompt": "En un servidor Samba con backend ldapsam, ¿en qué archivo local se almacena la contraseña del DN administrador de LDAP configurada mediante 'smbpasswd -w'?",
    "options": [
      "/etc/samba/smb.conf",
      "/var/lib/samba/private/secrets.tdb",
      "/var/lib/samba/private/passdb.tdb",
      "/etc/openldap/ldap.conf"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "secrets.tdb almacena secretos locales de Samba como el SID del dominio y la contraseña del ldap admin dn."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q024",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "Samba",
    "number": 24,
    "type": "single",
    "prompt": "¿Qué comando se utiliza para aprovisionar un nuevo controlador de dominio compatible con Active Directory en Samba 4?",
    "options": [
      "net ads join",
      "samba-tool domain provision",
      "pdbedit --provision",
      "smbpasswd -d"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "'samba-tool domain provision' inicializa un nuevo dominio Samba 4 Active Directory DC (con LDAP, Kerberos, DNS y SYSVOL)."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q025",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "Samba",
    "number": 25,
    "type": "single",
    "prompt": "En un entorno Samba 4 Active Directory DC con múltiples controladores de dominio, ¿por qué suele configurarse rsync o robocopy adicionalmente para SYSVOL?",
    "options": [
      "Porque Samba 4 no replica cuentas de usuario automáticamente.",
      "Porque Samba 4 replica AD por DRS pero no implementa replicación nativa FRS/DFSR para el recurso compartido SYSVOL (GPOs y scripts).",
      "Porque Kerberos requiere rsync para sincronizar relojes.",
      "Porque DNS no se replica entre DCs."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Samba 4 AD DC replica el directorio vía DRS, pero SYSVOL requiere sincronización externa (como rsync + samba-tool ntacl sysvolreset)."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q026",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "Samba",
    "number": 26,
    "type": "single",
    "prompt": "¿Qué módulo VFS de Samba se utiliza para almacenar las listas de control de acceso (ACL) de Windows como atributos extendidos (xattr) en el sistema de archivos Linux subyacente?",
    "options": [
      "vfs objects = full_audit",
      "vfs objects = acl_xattr",
      "vfs objects = recycle",
      "vfs objects = shadow_copy2"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El módulo VFS acl_xattr guarda los descriptores de seguridad NT (Windows ACLs) en el atributo extendido security.NTACL."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q027",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "Samba",
    "number": 27,
    "type": "single",
    "prompt": "En un servidor miembro de dominio Samba (Domain Member Server) unido a Active Directory, ¿qué demonio traduce SIDs de Windows a UIDs/GIDs de Linux y permite que NSS y PAM resuelvan cuentas del dominio?",
    "options": [
      "nmbd",
      "winbindd",
      "slapd",
      "rpc.mountd"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "winbindd integra las identidades de dominio Windows/AD en Linux mediante idmap, NSS (libnss_winbind) y PAM (pam_winbind)."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q028",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "Samba",
    "number": 28,
    "type": "single",
    "prompt": "¿Qué comando en un servidor Samba 4 AD DC muestra qué controlador de dominio posee actualmente los siete roles FSMO?",
    "options": [
      "samba-tool drs showrepl",
      "samba-tool fsmo show",
      "net ads info",
      "smbstatus -v"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "'samba-tool fsmo show' lista los propietarios actuales de los 7 roles FSMO (Schema, DomainNaming, PDC, RID, Infrastructure, DomainDnsZones, ForestDnsZones)."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q029",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "Samba",
    "number": 29,
    "type": "single",
    "prompt": "Al montar un recurso compartido CIFS/SMB en Linux mediante /etc/fstab, ¿qué opción evita exponer el usuario y la contraseña en texto plano dentro de un archivo legible por todos?",
    "options": [
      "guest",
      "credentials=/ruta/al/archivo_protegido (con permisos 0600)",
      "sec=none",
      "noperm"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La opción 'credentials=' apunta a un archivo propiedad de root con permisos 0600 que contiene username, password y domain."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q030",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "FreeIPA",
    "number": 30,
    "type": "single",
    "prompt": "¿Qué conjunto de componentes principales integra FreeIPA para ofrecer gestión centralizada de identidades en entornos Linux?",
    "options": [
      "OpenLDAP, Heimdal y BIND únicamente",
      "389 Directory Server, MIT Kerberos, Dogtag CA, BIND (DNS integrado) y NTP/Chrony",
      "Samba 3, OpenSSL y NIS",
      "Active Directory, IIS y WSUS"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "FreeIPA integra 389 Directory Server (LDAP), MIT Kerberos, Dogtag Certificate System (PKI/CA), DNS con BIND y SSSD en los clientes."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q031",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "FreeIPA",
    "number": 31,
    "type": "single",
    "prompt": "¿Qué característica de FreeIPA permite controlar de forma centralizada qué usuarios o grupos pueden iniciar sesión en qué hosts específicos y mediante qué servicios (como sshd o sudo)?",
    "options": [
      "ID Views",
      "HBAC (Host-Based Access Control)",
      "RBAC únicamente",
      "SELinux User Maps"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las reglas HBAC en FreeIPA definen quién (usuario/grupo) puede acceder a dónde (host/grupo de hosts) y cómo (servicio PAM)."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q032",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "FreeIPA",
    "number": 32,
    "type": "single",
    "prompt": "¿Qué comando se ejecuta en un servidor FreeIPA para detener, iniciar o comprobar el estado coordinado de todos sus subservicios (dirsrv, krb5kdc, httpd, pki-tomcatd, etc.)?",
    "options": [
      "systemctl status freeipa",
      "ipactl status (o start/stop/restart)",
      "ipa-server-status",
      "ipa service-find"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "ipactl controla de forma coordinada todos los demonios que componen una instancia de FreeIPA."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q033",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "FreeIPA",
    "number": 33,
    "type": "single",
    "prompt": "Para integrar FreeIPA con un dominio de Microsoft Active Directory sin duplicar contraseñas ni cuentas, ¿qué mecanismo se establece entre ambos?",
    "options": [
      "Sincronización manual por CSV",
      "Relación de confianza entre reinos (Cross-Realm Kerberos Trust)",
      "Replicación Syncrepl",
      "NISYP"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "FreeIPA establece un Cross-Realm Trust con Active Directory permitiendo a los usuarios de AD autenticarse en hosts Linux gestionados por FreeIPA."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q034",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "NFSv4",
    "number": 34,
    "type": "single",
    "prompt": "A diferencia de NFSv3, ¿qué puerto TCP único requiere NFSv4 en el firewall y cómo expone sus directorios exportados?",
    "options": [
      "Puertos 111, 2049 y puertos aleatorios de mountd; exporta rutas absolutas independientes.",
      "Solo TCP 2049; utiliza un pseudosistema de archivos raíz (fsid=0) bajo el cual se montan todas las exportaciones.",
      "Solo UDP 137 y 138; usa recursos [shares].",
      "TCP 389; usa DN de LDAP."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "NFSv4 simplifica el cortafuegos usando únicamente TCP 2049 (sin portmapper/statd/lockd) y organiza las exportaciones bajo una raíz virtual (fsid=0)."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-test-q035",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-test",
    "section": "LPIC-3 300 (Mixed Environments) · Test",
    "domain": "NFSv4",
    "number": 35,
    "type": "single",
    "prompt": "En NFSv4 con seguridad Kerberos (sec=), ¿qué nivel proporciona autenticación Kerberos, verificación de integridad y cifrado completo de todos los datos transmitidos por la red?",
    "options": [
      "sec=sys",
      "sec=krb5",
      "sec=krb5i",
      "sec=krb5p"
    ],
    "correctAnswers": [
      "3"
    ],
    "correctLetters": [
      "D"
    ],
    "explanation": "krb5 = solo autenticación; krb5i = autenticación + integridad; krb5p = autenticación + integridad + privacidad (cifrado)."
  },
  {
    "id": "lpic-3-lpic-3-303-security-test-q036",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-test",
    "section": "LPIC-3 303 (Security) · Test",
    "domain": "Criptografía y PKI",
    "number": 36,
    "type": "single",
    "prompt": "¿Qué opción de cryptsetup permite inicializar una partición con LUKS2 para cifrado completo de disco en Linux?",
    "options": [
      "cryptsetup luksOpen /dev/sdb1 datos",
      "cryptsetup luksFormat --type luks2 /dev/sdb1",
      "cryptsetup create /dev/sdb1",
      "dmsetup format /dev/sdb1"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "'cryptsetup luksFormat' inicializa la cabecera LUKS (LUKS2 por defecto en versiones modernas) y el primer keyslot."
  },
  {
    "id": "lpic-3-lpic-3-303-security-test-q037",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-test",
    "section": "LPIC-3 303 (Security) · Test",
    "domain": "Criptografía y PKI",
    "number": 37,
    "type": "single",
    "prompt": "En un sistema con LUKS, ¿qué archivo de configuración mapea los volúmenes cifrados (por UUID) para que se desbloqueen automáticamente durante el arranque del sistema?",
    "options": [
      "/etc/fstab únicamente",
      "/etc/crypttab",
      "/etc/luks.conf",
      "/etc/dm-crypt.conf"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "/etc/crypttab define los dispositivos cifrados que systemd/initramfs abrirá en el arranque antes de montar /etc/fstab."
  },
  {
    "id": "lpic-3-lpic-3-303-security-test-q038",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-test",
    "section": "LPIC-3 303 (Security) · Test",
    "domain": "Criptografía y PKI",
    "number": 38,
    "type": "single",
    "prompt": "¿Qué comando de OpenSSL te permite inspeccionar el contenido legible (sujeto, emisor, fechas de validez y SANs) de un certificado X.509 en formato PEM?",
    "options": [
      "openssl rsa -in cert.pem -text",
      "openssl x509 -in cert.pem -text -noout",
      "openssl req -verify cert.pem",
      "openssl s_client -show cert.pem"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "'openssl x509 -in <archivo> -text -noout' decodifica y muestra todos los detalles de un certificado X.509."
  },
  {
    "id": "lpic-3-lpic-3-303-security-test-q039",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-test",
    "section": "LPIC-3 303 (Security) · Test",
    "domain": "Control de acceso y SELinux/AppArmor",
    "number": 39,
    "type": "single",
    "prompt": "En un sistema con SELinux en modo Enforcing, ¿qué comando cambia temporalmente SELinux a modo Permissive (registra denegaciones sin bloquearlas) hasta el próximo reinicio?",
    "options": [
      "sestatus 0",
      "setenforce 0",
      "semanage mode permissive",
      "restorecon -P"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "setenforce 0 activa el modo Permissive en tiempo real; para hacerlo permanente hay que editar /etc/selinux/config."
  },
  {
    "id": "lpic-3-lpic-3-303-security-test-q040",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-test",
    "section": "LPIC-3 303 (Security) · Test",
    "domain": "Control de acceso y SELinux/AppArmor",
    "number": 40,
    "type": "single",
    "prompt": "¿Por qué se recomienda usar 'semanage fcontext' seguido de 'restorecon' en lugar de solo 'chcon' al cambiar el contexto SELinux de un directorio web personalizado?",
    "options": [
      "Porque chcon no funciona en directorios.",
      "Porque los cambios con chcon se pierden si se realiza un reetiquetado del sistema de archivos (relabel), mientras que semanage fcontext los guarda de forma persistente en la política.",
      "Porque semanage desactiva SELinux en ese directorio.",
      "Porque chcon requiere reiniciar el kernel."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "semanage fcontext registra la regla de contexto en la política local y restorecon aplica dicha política al sistema de archivos."
  },
  {
    "id": "lpic-3-lpic-3-303-security-test-q041",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-test",
    "section": "LPIC-3 303 (Security) · Test",
    "domain": "Control de acceso y SELinux/AppArmor",
    "number": 41,
    "type": "single",
    "prompt": "En AppArmor (usado por defecto en Ubuntu y SUSE), ¿qué comando pone un perfil concreto en modo 'complain' para registrar violaciones sin bloquear la aplicación?",
    "options": [
      "aa-enforce",
      "aa-complain",
      "aa-status --complain",
      "apparmor_parser -C"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "aa-complain cambia el perfil a modo queja (registro sin bloqueo), mientras que aa-enforce aplica el bloqueo estricto."
  },
  {
    "id": "lpic-3-lpic-3-303-security-test-q042",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-test",
    "section": "LPIC-3 303 (Security) · Test",
    "domain": "Control de acceso y SELinux/AppArmor",
    "number": 42,
    "type": "single",
    "prompt": "¿Qué atributo extendido de sistema de archivos (ext4/XFS) aplicado con 'chattr +i archivo' impide que el archivo sea modificado, renombrado o eliminado incluso por el usuario root?",
    "options": [
      "Append-only (+a)",
      "Inmutable (+i)",
      "No-dump (+d)",
      "Synchronous (+S)"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El atributo inmutable (+i) bloquea cualquier modificación o borrado hasta que root lo retire explícitamente con 'chattr -i'."
  },
  {
    "id": "lpic-3-lpic-3-303-security-test-q043",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-test",
    "section": "LPIC-3 303 (Security) · Test",
    "domain": "Control de acceso y SELinux/AppArmor",
    "number": 43,
    "type": "single",
    "prompt": "¿Qué comando de Linux se utiliza para ver y modificar listas de control de acceso POSIX extendidas (ACL) sobre archivos y directorios?",
    "options": [
      "chmod y chown",
      "getfacl y setfacl",
      "lsattr y chattr",
      "semanage y restorecon"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "getfacl muestra las ACL POSIX y setfacl (por ejemplo, setfacl -m u:ana:rw archivo) las modifica."
  },
  {
    "id": "lpic-3-lpic-3-303-security-test-q044",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-test",
    "section": "LPIC-3 303 (Security) · Test",
    "domain": "Seguridad de host y auditoría",
    "number": 44,
    "type": "single",
    "prompt": "En el subsistema Linux Audit (auditd), ¿qué comando permite buscar eventos registrados en /var/log/audit/audit.log filtrando por clave (-k) o tipo de mensaje (-m)?",
    "options": [
      "auditctl",
      "ausearch",
      "aureport",
      "autrace"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "auditctl gestiona reglas, ausearch busca eventos específicos en el log y aureport genera informes resumidos."
  },
  {
    "id": "lpic-3-lpic-3-303-security-test-q045",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-test",
    "section": "LPIC-3 303 (Security) · Test",
    "domain": "Seguridad de host y auditoría",
    "number": 45,
    "type": "single",
    "prompt": "¿Qué herramienta de comprobación de integridad de archivos (HIDS/FIM) crea una base de datos de hashes de archivos del sistema para detectar cambios no autorizados?",
    "options": [
      "Fail2Ban",
      "AIDE (Advanced Intrusion Detection Environment)",
      "Snort",
      "OpenVAS"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AIDE genera una línea base criptográfica (aide --init) y compara periódicamente el sistema de archivos (aide --check)."
  },
  {
    "id": "lpic-3-lpic-3-303-security-test-q046",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-test",
    "section": "LPIC-3 303 (Security) · Test",
    "domain": "Seguridad de host y auditoría",
    "number": 46,
    "type": "single",
    "prompt": "En PAM, ¿qué diferencia existe entre las palabras clave de control 'required' y 'requisite'?",
    "options": [
      "required ignora fallos y requisite los registra.",
      "Ambos hacen fallar la pila si el módulo falla, pero 'requisite' detiene la evaluación inmediatamente mientras que 'required' sigue evaluando el resto de módulos de la pila.",
      "requisite solo se usa en sesiones SSH.",
      "No existe diferencia alguna."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Con 'requisite' el fallo aborta de inmediato; con 'required' se completan los demás módulos para no revelar al atacante qué paso falló."
  },
  {
    "id": "lpic-3-lpic-3-303-security-test-q047",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-test",
    "section": "LPIC-3 303 (Security) · Test",
    "domain": "Seguridad de red",
    "number": 47,
    "type": "single",
    "prompt": "En nftables (sucesor de iptables), ¿qué familia de tablas permite definir reglas que filtren simultáneamente tráfico IPv4 e IPv6 en una sola tabla?",
    "options": [
      "ip",
      "ip6",
      "inet",
      "bridge"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "La familia 'inet' en nftables procesa paquetes tanto IPv4 como IPv6 sin necesidad de duplicar reglas."
  },
  {
    "id": "lpic-3-lpic-3-303-security-test-q048",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-test",
    "section": "LPIC-3 303 (Security) · Test",
    "domain": "Seguridad de red",
    "number": 48,
    "type": "single",
    "prompt": "¿Qué protocolo VPN moderno integrado en el kernel de Linux utiliza criptografía de última generación (Noise protocol, ChaCha20, Curve25519), opera sobre UDP y destaca por su mínima superficie de código y alto rendimiento?",
    "options": [
      "PPTP",
      "WireGuard",
      "L2TP sin IPsec",
      "GRE"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "WireGuard está integrado en el kernel de Linux (>=5.6), usa criptografía moderna fija y funciona mediante claves públicas/privadas sobre UDP."
  },
  {
    "id": "lpic-3-lpic-3-303-security-test-q049",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-test",
    "section": "LPIC-3 303 (Security) · Test",
    "domain": "Seguridad de red",
    "number": 49,
    "type": "single",
    "prompt": "¿Qué parámetro de configuración de OpenSSH (/etc/ssh/sshd_config) restringe el inicio de sesión SSH únicamente a los usuarios o grupos listados explícitamente?",
    "options": [
      "PermitRootLogin no",
      "AllowUsers / AllowGroups",
      "MaxAuthTries",
      "StrictModes"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AllowUsers y AllowGroups actúan como lista blanca en sshd_config; cualquier usuario no incluido queda rechazado."
  },
  {
    "id": "lpic-3-lpic-3-303-security-test-q050",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-test",
    "section": "LPIC-3 303 (Security) · Test",
    "domain": "Evaluación de vulnerabilidades",
    "number": 50,
    "type": "single",
    "prompt": "¿Qué estándar y herramienta en Linux permite automatizar auditorías de cumplimiento de seguridad (como perfiles CIS o PCI-DSS) evaluando configuraciones mediante archivos XCCDF y OVAL?",
    "options": [
      "Nmap",
      "OpenSCAP (oscap)",
      "Tcpdump",
      "Nikto"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "OpenSCAP (comando oscap) evalúa la conformidad del sistema frente a benchmarks SCAP (XCCDF/OVAL) y puede generar scripts de remediación."
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-test-q051",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-test",
    "section": "LPIC-3 305 (Virtualization & Containers) · Test",
    "domain": "Virtualización KVM/QEMU",
    "number": 51,
    "type": "single",
    "prompt": "¿Qué banderas (flags) en /proc/cpuinfo confirman que una CPU x86-64 dispone de extensiones de virtualización por hardware para ejecutar KVM?",
    "options": [
      "sse4 y avx2",
      "vmx (Intel VT-x) o svm (AMD-V)",
      "pae y nx",
      "ht y lm"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "KVM requiere virtualización asistida por hardware: 'vmx' en procesadores Intel y 'svm' en procesadores AMD."
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-test-q052",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-test",
    "section": "LPIC-3 305 (Virtualization & Containers) · Test",
    "domain": "Virtualización KVM/QEMU",
    "number": 52,
    "type": "single",
    "prompt": "¿Cuál es la ventaja principal del formato de imagen de disco qcow2 frente al formato raw en QEMU/KVM?",
    "options": [
      "qcow2 siempre tiene mayor rendimiento bruto de E/S que raw.",
      "qcow2 soporta aprovisionamiento ligero (thin provisioning), instantáneas (snapshots), compresión y cifrado.",
      "raw no es compatible con libvirt.",
      "qcow2 funciona sin sistema de archivos subyacente."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "qcow2 crece dinámicamente según los datos escritos y soporta snapshots internos/externos y backing files; raw ofrece rendimiento ligeramente superior pero ocupa todo el espacio asignado."
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-test-q053",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-test",
    "section": "LPIC-3 305 (Virtualization & Containers) · Test",
    "domain": "Virtualización KVM/QEMU",
    "number": 53,
    "type": "single",
    "prompt": "¿Qué controladores paravirtualizados en KVM/QEMU reducen la sobrecarga de emulación de hardware ofreciendo alto rendimiento para discos y tarjetas de red en máquinas invitadas?",
    "options": [
      "IDE y RTL8139",
      "virtio (virtio-blk/virtio-scsi y virtio-net)",
      "e1000 y PIIX3",
      "USB 1.1"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los controladores virtio evitan emular hardware legado completo, comunicándose directamente con el hipervisor con mínima sobrecarga."
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-test-q054",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-test",
    "section": "LPIC-3 305 (Virtualization & Containers) · Test",
    "domain": "libvirt y gestión de VMs",
    "number": 54,
    "type": "single",
    "prompt": "En libvirt, ¿qué comando lista todas las máquinas virtuales definidas en el host, tanto las que están en ejecución como las apagadas?",
    "options": [
      "virsh list",
      "virsh list --all",
      "virsh dominfo --all",
      "qemu-img list"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "'virsh list' muestra solo los dominios activos; añadir '--all' incluye los apagados."
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-test-q055",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-test",
    "section": "LPIC-3 305 (Virtualization & Containers) · Test",
    "domain": "libvirt y gestión de VMs",
    "number": 55,
    "type": "single",
    "prompt": "¿Qué comando de virsh guarda la definición XML de una máquina virtual llamada 'web01' para respaldo o clonación?",
    "options": [
      "virsh export web01",
      "virsh dumpxml web01 > web01.xml",
      "virsh save web01",
      "virsh define web01"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "'virsh dumpxml <dominio>' imprime la configuración XML completa; 'virsh define <archivo.xml>' registra un dominio a partir de un XML."
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-test-q056",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-test",
    "section": "LPIC-3 305 (Virtualization & Containers) · Test",
    "domain": "libvirt y gestión de VMs",
    "number": 56,
    "type": "single",
    "prompt": "En KVM/libvirt, ¿qué requisito es fundamental para realizar una migración en vivo (Live Migration) rápida y sin copia de disco entre dos hosts físicos?",
    "options": [
      "Que ambos hosts tengan discos locales idénticos sin red.",
      "Almacenamiento compartido accesible por ambos hosts (como NFS, iSCSI o Ceph) y CPUs compatibles.",
      "Apagar la VM durante 5 minutos.",
      "Desactivar virtio."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La migración en vivo tradicional requiere almacenamiento compartido en la misma ruta en origen y destino para transferir solo el estado de RAM y CPU."
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-test-q057",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-test",
    "section": "LPIC-3 305 (Virtualization & Containers) · Test",
    "domain": "Aprovisionamiento de VMs",
    "number": 57,
    "type": "single",
    "prompt": "¿Qué herramienta estándar de la industria se ejecuta en el primer arranque de una instancia en la nube o KVM para configurar hostname, claves SSH, usuarios, red y paquetes mediante metadatos (user-data)?",
    "options": [
      "Kickstart únicamente",
      "cloud-init",
      "GRUB 2",
      "systemd-resolved"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "cloud-init inicializa imágenes cloud (Ubuntu, RHEL, Debian, etc.) leyendo fuentes de datos NoCloud, OpenStack, AWS o Azure."
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-test-q058",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-test",
    "section": "LPIC-3 305 (Virtualization & Containers) · Test",
    "domain": "Aprovisionamiento de VMs",
    "number": 58,
    "type": "single",
    "prompt": "¿Qué herramienta de HashiCorp permite automatizar la creación de imágenes idénticas de máquinas virtuales y contenedores para múltiples plataformas (QEMU, AWS AMI, VMware, Docker) desde una sola plantilla?",
    "options": [
      "Vagrant",
      "Packer",
      "Ansible",
      "Docker Compose"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "HashiCorp Packer construye imágenes doradas (golden images) automatizadas para múltiples proveedores desde plantillas HCL2/JSON."
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-test-q059",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-test",
    "section": "LPIC-3 305 (Virtualization & Containers) · Test",
    "domain": "Contenedores",
    "number": 59,
    "type": "single",
    "prompt": "¿Qué dos mecanismos fundamentales del kernel de Linux proporcionan respectivamente el aislamiento de recursos (PID, red, montaje, UTS, IPC, usuario) y la limitación de consumo (CPU, RAM, E/S) en los contenedores?",
    "options": [
      "SELinux y iptables",
      "Namespaces y cgroups (Control Groups)",
      "chroot y nice",
      "KVM y QEMU"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los namespaces aíslan lo que un proceso puede ver; los cgroups (especialmente cgroups v2) limitan y contabilizan los recursos que puede consumir."
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-test-q060",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-test",
    "section": "LPIC-3 305 (Virtualization & Containers) · Test",
    "domain": "Contenedores",
    "number": 60,
    "type": "single",
    "prompt": "En un Dockerfile, ¿cuál es la diferencia principal entre las instrucciones RUN y CMD?",
    "options": [
      "RUN se ejecuta al construir la imagen (docker build) creando una nueva capa; CMD define el comando predeterminado que se ejecuta al iniciar un contenedor (docker run).",
      "CMD se ejecuta al construir la imagen y RUN al arrancar el contenedor.",
      "Solo puede haber una instrucción RUN por Dockerfile.",
      "No existe diferencia funcional."
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "RUN ejecuta comandos en tiempo de compilación de la imagen; CMD (y ENTRYPOINT) define el proceso principal en tiempo de ejecución del contenedor."
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-test-q061",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-test",
    "section": "LPIC-3 305 (Virtualization & Containers) · Test",
    "domain": "Contenedores",
    "number": 61,
    "type": "single",
    "prompt": "¿Qué tipo de red en Docker permite que los contenedores se conecten directamente a la pila de red del host Linux sin aislamiento de namespace de red ni NAT?",
    "options": [
      "bridge",
      "host",
      "none",
      "overlay"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En modo '--network host', el contenedor comparte las interfaces y puertos del host directamente."
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-test-q062",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-test",
    "section": "LPIC-3 305 (Virtualization & Containers) · Test",
    "domain": "Contenedores",
    "number": 62,
    "type": "single",
    "prompt": "¿Qué diferencia principal existe entre los contenedores de sistema (como LXC/LXD/Incus) y los contenedores de aplicación (como Docker/Podman)?",
    "options": [
      "LXC/LXD ejecutan un entorno Linux completo con sistema init (systemd) similar a una VM ligera; Docker/Podman están diseñados para empaquetar un único proceso o microservicio inmutable.",
      "LXC requiere un hipervisor KVM obligatorio.",
      "Docker no utiliza namespaces del kernel.",
      "Podman solo funciona en Windows."
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "LXC/LXD/Incus ofrecen contenedores de sistema persistentes con init completo; Docker/Podman se enfocan en contenedores de aplicación efímeros."
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-test-q063",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-test",
    "section": "LPIC-3 305 (Virtualization & Containers) · Test",
    "domain": "Contenedores",
    "number": 63,
    "type": "single",
    "prompt": "¿Cuál es una ventaja clave de seguridad de Podman frente a la arquitectura tradicional de Docker Engine?",
    "options": [
      "Podman no usa imágenes OCI.",
      "Podman no requiere un demonio central ejecutándose como root (arquitectura daemonless) y soporta contenedores rootless de forma nativa.",
      "Podman cifra automáticamente todos los volúmenes con LUKS.",
      "Podman elimina la necesidad de namespaces."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Podman opera sin demonio central (modelo fork/exec) y ejecuta contenedores sin privilegios root de forma nativa."
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-test-q064",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-test",
    "section": "LPIC-3 305 (Virtualization & Containers) · Test",
    "domain": "Orquestación",
    "number": 64,
    "type": "single",
    "prompt": "En Kubernetes, ¿cuál es la unidad desplegable más pequeña que puede contener uno o más contenedores que comparten el mismo namespace de red (misma IP) y volúmenes?",
    "options": [
      "Node",
      "Pod",
      "Deployment",
      "Ingress"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un Pod es la unidad mínima de despliegue en Kubernetes; todos sus contenedores comparten IP (localhost) y volúmenes."
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-test-q065",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-test",
    "section": "LPIC-3 305 (Virtualization & Containers) · Test",
    "domain": "Virtualización",
    "number": 65,
    "type": "single",
    "prompt": "En QEMU/KVM, ¿qué característica del kernel de Linux busca páginas de memoria idénticas entre distintas máquinas virtuales y las fusiona en una sola página compartida de copia en escritura (CoW) para ahorrar RAM?",
    "options": [
      "HugePages",
      "KSM (Kernel Samepage Merging)",
      "NUMA Balancing",
      "Swapiness"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "KSM (controlado por el demonio ksmtuned) deduplica páginas de RAM idénticas entre VMs que ejecutan sistemas operativos similares."
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-test-q066",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-test",
    "section": "LPIC-3 306 (High Availability & Storage) · Test",
    "domain": "Alta disponibilidad",
    "number": 66,
    "type": "single",
    "prompt": "En un clúster de alta disponibilidad con Pacemaker y Corosync, ¿cuál es el propósito de STONITH (Shoot The Other Node In The Head / Fencing)?",
    "options": [
      "Balancear el tráfico HTTP entre nodos.",
      "Garantizar que un nodo fallido o incomunicado sea apagado o aislado de forma determinista para evitar escenarios de 'split-brain' y corrupción de datos compartidos.",
      "Sincronizar los relojes del clúster.",
      "Crear copias de seguridad diarias."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Fencing/STONITH corta físicamente la energía (IPMI/iLO/iDRAC/PDU) o el acceso al almacenamiento de un nodo no responsivo para impedir escrituras simultáneas corruptas."
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-test-q067",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-test",
    "section": "LPIC-3 306 (High Availability & Storage) · Test",
    "domain": "Alta disponibilidad",
    "number": 67,
    "type": "single",
    "prompt": "En la pila Pacemaker + Corosync, ¿qué función cumple Corosync y qué función cumple Pacemaker?",
    "options": [
      "Corosync gestiona recursos (IP, Apache) y Pacemaker envía heartbeats.",
      "Corosync proporciona mensajería de grupo, membresía del clúster y quórum; Pacemaker es el gestor de recursos (CRM) que decide dónde iniciar, detener o mover servicios.",
      "Ambos son servidores web.",
      "Corosync es un sistema de archivos compartido."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Corosync = capa de comunicación, membresía y quórum; Pacemaker = cerebro gestor de recursos, restricciones y failover."
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-test-q068",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-test",
    "section": "LPIC-3 306 (High Availability & Storage) · Test",
    "domain": "Alta disponibilidad",
    "number": 68,
    "type": "single",
    "prompt": "En un clúster de 3 nodos, ¿cuántos nodos activos se necesitan como mínimo para mantener el quórum?",
    "options": [
      "1 nodo",
      "2 nodos (más del 50 %: ⌊N/2⌋ + 1)",
      "3 nodos obligatoriamente",
      "Ninguno"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El quórum requiere mayoría estricta: (N/2) + 1. En 3 nodos, 2 nodos mantienen quórum; en un clúster de 2 nodos suele usarse qdevice o two_node=1 con fencing obligatorio."
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-test-q069",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-test",
    "section": "LPIC-3 306 (High Availability & Storage) · Test",
    "domain": "Alta disponibilidad",
    "number": 69,
    "type": "single",
    "prompt": "En Pacemaker, ¿qué tipo de restricción (constraint) asegura que una dirección IP flotante y un servidor web Apache se ejecuten siempre juntos en el mismo nodo?",
    "options": [
      "Location constraint",
      "Colocation constraint",
      "Order constraint",
      "Quorum constraint"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Colocation fuerza que dos recursos residan en el mismo nodo (o en nodos distintos con puntuación negativa); Order define la secuencia de arranque; Location define preferencia por nodos."
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-test-q070",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-test",
    "section": "LPIC-3 306 (High Availability & Storage) · Test",
    "domain": "Balanceo de carga",
    "number": 70,
    "type": "single",
    "prompt": "¿Qué protocolo utiliza Keepalived para proporcionar una dirección IP virtual (VIP) flotante en alta disponibilidad entre dos balanceadores o routers Linux?",
    "options": [
      "OSPF",
      "VRRP (Virtual Router Redundancy Protocol)",
      "BGP",
      "LACP"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Keepalived implementa VRRP (protocolo IP 112) para conmutar automáticamente una VIP entre un nodo MASTER y uno o más BACKUP."
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-test-q071",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-test",
    "section": "LPIC-3 306 (High Availability & Storage) · Test",
    "domain": "Balanceo de carga",
    "number": 71,
    "type": "single",
    "prompt": "¿En qué capa del modelo OSI opera LVS (Linux Virtual Server / IPVS) frente a HAProxy en modo HTTP?",
    "options": [
      "LVS opera en Capa 4 (TCP/UDP en el kernel de Linux); HAProxy en modo HTTP opera en Capa 7 (espacio de usuario, con inspección de cabeceras/URLs y SSL).",
      "LVS opera en Capa 7 y HAProxy solo en Capa 2.",
      "Ambos operan únicamente en Capa 3.",
      "HAProxy no soporta comprobaciones de estado (health checks)."
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "LVS (ipvsadm) conmuta paquetes en el kernel a altísima velocidad (Capa 4); HAProxy soporta tanto Capa 4 (mode tcp) como Capa 7 avanzada (mode http)."
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-test-q072",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-test",
    "section": "LPIC-3 306 (High Availability & Storage) · Test",
    "domain": "Balanceo de carga",
    "number": 72,
    "type": "single",
    "prompt": "En LVS (Linux Virtual Server), ¿qué método de reenvío ofrece el mayor rendimiento saliente porque los servidores reales responden directamente al cliente sin pasar el tráfico de vuelta por el director?",
    "options": [
      "LVS-NAT",
      "LVS-DR (Direct Routing)",
      "LVS-Proxy",
      "LVS-MASQ"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En LVS-DR, el director reescribe solo la MAC destino hacia el servidor real, y este responde directamente al cliente usando la VIP configurada en loopback."
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-test-q073",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-test",
    "section": "LPIC-3 306 (High Availability & Storage) · Test",
    "domain": "Almacenamiento en clúster",
    "number": 73,
    "type": "single",
    "prompt": "En DRBD (Distributed Replicated Block Device), ¿qué protocolo de replicación garantiza replicación totalmente síncrona (una escritura solo se confirma al SO cuando se ha escrito en el disco local Y en el disco remoto)?",
    "options": [
      "Protocolo A (asíncrono)",
      "Protocolo B (semisíncrono)",
      "Protocolo C (síncrono)",
      "Protocolo D"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "Protocolo A = confirma al enviar a buffer TCP; Protocolo B = confirma al llegar a memoria remota; Protocolo C = confirma al escribir en disco remoto (cero pérdida de datos)."
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-test-q074",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-test",
    "section": "LPIC-3 306 (High Availability & Storage) · Test",
    "domain": "Almacenamiento en clúster",
    "number": 74,
    "type": "single",
    "prompt": "¿Por qué NO debes montar un sistema de archivos estándar como ext4 o XFS simultáneamente en modo lectura/escritura desde dos nodos distintos sobre un mismo LUN iSCSI compartido?",
    "options": [
      "Porque ext4 no soporta discos mayores de 1 TB.",
      "Porque ext4/XFS no son sistemas de archivos conscientes del clúster (cluster-aware) y sus cachés independientes corromperían los metadatos de inmediato.",
      "Porque iSCSI es de solo lectura.",
      "Porque el kernel bloquea siempre iSCSI."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Para acceso simultáneo R/W sobre un bloque compartido se requiere un sistema de archivos de clúster con gestor de bloqueos distribuido (DLM) como GFS2 u OCFS2."
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-test-q075",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-test",
    "section": "LPIC-3 306 (High Availability & Storage) · Test",
    "domain": "Almacenamiento en clúster",
    "number": 75,
    "type": "single",
    "prompt": "¿Qué dos sistemas de archivos de clúster en Linux permiten que múltiples nodos monten simultáneamente el mismo dispositivo de bloques compartido en modo lectura/escritura mediante DLM?",
    "options": [
      "ext4 y Btrfs",
      "GFS2 (Global File System 2) y OCFS2 (Oracle Cluster File System 2)",
      "FAT32 y NTFS",
      "tmpfs y squashfs"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "GFS2 y OCFS2 coordinan bloqueos de metadatos y datos entre nodos mediante DLM para permitir montajes R/W concurrentes."
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-test-q076",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-test",
    "section": "LPIC-3 306 (High Availability & Storage) · Test",
    "domain": "Almacenamiento en clúster",
    "number": 76,
    "type": "single",
    "prompt": "En un clúster de almacenamiento Ceph, ¿qué demonio se ejecuta en cada disco físico para almacenar los datos, replicarlos y realizar recuperación automática?",
    "options": [
      "Ceph MON (Monitor)",
      "Ceph OSD (Object Storage Daemon)",
      "Ceph MDS (Metadata Server)",
      "Ceph RGW (RADOS Gateway)"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "OSD almacena objetos en los discos; MON mantiene los mapas del clúster y el quórum; MDS sirve metadatos solo para CephFS; RGW expone APIs S3/Swift."
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-test-q077",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-test",
    "section": "LPIC-3 306 (High Availability & Storage) · Test",
    "domain": "Almacenamiento en clúster",
    "number": 77,
    "type": "single",
    "prompt": "¿Qué algoritmo determinista utiliza Ceph para calcular directamente en qué OSDs se almacenan los objetos sin depender de una tabla centralizada de metadatos de ubicación?",
    "options": [
      "Dijkstra",
      "CRUSH (Controlled Replication Under Scalable Hashing)",
      "Paxos únicamente",
      "Round-Robin"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "CRUSH permite a clientes y OSDs calcular matemáticamente la ubicación exacta de los Placement Groups (PG) evitando cuellos de botella."
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-test-q078",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-test",
    "section": "LPIC-3 306 (High Availability & Storage) · Test",
    "domain": "Almacenamiento en clúster",
    "number": 78,
    "type": "single",
    "prompt": "¿Qué interfaz de Ceph proporciona dispositivos de bloques aprovisionados dinámicamente ideales para discos de máquinas virtuales KVM o volúmenes persistentes de Kubernetes?",
    "options": [
      "CephFS",
      "RBD (RADOS Block Device)",
      "RGW (RADOS Gateway)",
      "GlusterFS"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "RBD expone volúmenes en bloque distribuidos sobre RADOS; CephFS expone un sistema de archivos POSIX; RGW expone objetos S3/Swift."
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-test-q079",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-test",
    "section": "LPIC-3 306 (High Availability & Storage) · Test",
    "domain": "Almacenamiento en clúster",
    "number": 79,
    "type": "single",
    "prompt": "En Linux, ¿qué componente del kernel y demonio de espacio de usuario gestionan múltiples rutas físicas (por ejemplo, dos HBA Fibre Channel o dos interfaces iSCSI) hacia el mismo LUN para failover y balanceo de E/S?",
    "options": [
      "mdadm",
      "Device Mapper Multipath (dm-multipath / multipathd)",
      "LVM sin RAID",
      "udev únicamente"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "dm-multipath agrupa múltiples caminos físicos hacia un mismo LUN en un dispositivo lógico bajo /dev/mapper/mpathX."
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-test-q080",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-test",
    "section": "LPIC-3 306 (High Availability & Storage) · Test",
    "domain": "Almacenamiento en clúster",
    "number": 80,
    "type": "single",
    "prompt": "¿Qué herramienta de línea de comandos se utiliza habitualmente en Red Hat/CentOS/Rocky/Debian modernos para configurar y administrar clústeres Pacemaker + Corosync (recursos, restricciones, estado y fencing)?",
    "options": [
      "ipvsadm",
      "pcs (Pacemaker Configuration System) o crmsh (crm)",
      "drbdadm",
      "gluster"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "pcs (y crmsh en SUSE/Debian) es la interfaz unificada para administrar Corosync y Pacemaker (pcs status, pcs resource create, pcs stonith)."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-practicas-guiadas-p081",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-practicas-guiadas",
    "section": "LPIC-3 300 (Mixed Environments) · Prácticas Guiadas",
    "domain": "OpenLDAP",
    "number": 81,
    "type": "open",
    "prompt": "PRÁCTICA 1 (OpenLDAP TLS y StartTLS): Tienes un servidor OpenLDAP (slapd) en CentOS/RHEL con un certificado de servidor en /etc/openldap/certs/ldap.crt, clave privada en /etc/openldap/certs/ldap.key y CA en /etc/openldap/cacerts/ca.pem. Configura cn=config para habilitar TLS y verifica la conexión obligatoria con StartTLS.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · OpenLDAP",
    "scenarioContext": "LPIC-3 300 (Mixed Environments) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Crear un archivo LDIF para modificar olcTLSCACertificateFile, olcTLSCertificateFile y olcTLSCertificateKeyFile en dn: cn=config, aplicarlo con ldapmodify -Y EXTERNAL -H ldapi:///, verificar permisos del usuario ldap sobre los certificados y probar con ldapsearch -ZZ.",
    "explanation": "1) Crear tls.ldif:\ndn: cn=config\nchangetype: modify\nreplace: olcTLSCACertificateFile\nolcTLSCACertificateFile: /etc/openldap/cacerts/ca.pem\n-\nreplace: olcTLSCertificateFile\nolcTLSCertificateFile: /etc/openldap/certs/ldap.crt\n-\nreplace: olcTLSCertificateKeyFile\nolcTLSCertificateKeyFile: /etc/openldap/certs/ldap.key\n2) Aplicar: ldapmodify -Y EXTERNAL -H ldapi:/// -f tls.ldif\n3) Cliente (/etc/openldap/ldap.conf): TLS_CACERT /etc/openldap/cacerts/ca.pem\n4) Verificar: ldapsearch -x -ZZ -H ldap://servidor.ejemplo.com -b 'dc=ejemplo,dc=com'"
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-practicas-guiadas-p082",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-practicas-guiadas",
    "section": "LPIC-3 300 (Mixed Environments) · Prácticas Guiadas",
    "domain": "OpenLDAP",
    "number": 82,
    "type": "open",
    "prompt": "PRÁCTICA 2 (OpenLDAP ACLs y verificación): Restringe el acceso al atributo userPassword en la base de datos {2}mdb para que solo el propio usuario pueda modificarlo, usuarios anónimos puedan autenticarse (auth) y nadie más pueda leerlo. Verifica el resultado con slapacl.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · OpenLDAP",
    "scenarioContext": "LPIC-3 300 (Mixed Environments) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Aplicar una regla olcAccess en olcDatabase={2}mdb,cn=config con 'to attrs=userPassword by self write by anonymous auth by * none' y comprobar los permisos efectivos con slapacl.",
    "explanation": "1) Crear acl.ldif:\ndn: olcDatabase={2}mdb,cn=config\nchangetype: modify\nadd: olcAccess\nolcAccess: {0}to attrs=userPassword by self write by anonymous auth by * none\n2) Aplicar: ldapmodify -Y EXTERNAL -H ldapi:/// -f acl.ldif\n3) Verificar: slapacl -D 'uid=ana,ou=users,dc=ejemplo,dc=com' -b 'uid=luis,ou=users,dc=ejemplo,dc=com' 'userPassword/read' (debe devolver none(=0))."
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-practicas-guiadas-p083",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-practicas-guiadas",
    "section": "LPIC-3 300 (Mixed Environments) · Prácticas Guiadas",
    "domain": "OpenLDAP",
    "number": 83,
    "type": "open",
    "prompt": "PRÁCTICA 3 (OpenLDAP Replicación Syncrepl): Configura un proveedor OpenLDAP cargando el overlay syncprov e indexando entryCSN/entryUUID, y configura un consumidor con olcSyncrepl en modo refreshAndPersist.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · OpenLDAP",
    "scenarioContext": "LPIC-3 300 (Mixed Environments) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "En el proveedor: cargar syncprov.la, añadir olcOverlay=syncprov e índices entryCSN/entryUUID. En el consumidor: añadir olcSyncrepl apuntando al proveedor con type=refreshAndPersist.",
    "explanation": "Proveedor:\n- Cargar módulo: olcModuleLoad: syncprov.la\n- Overlay: dn: olcOverlay=syncprov,olcDatabase={2}mdb,cn=config (olcSpCheckpoint: 100 10, olcSpSessionlog: 100)\n- Índices: olcDbIndex: entryCSN eq / olcDbIndex: entryUUID eq\nConsumidor:\n- Añadir olcSyncrepl: rid=001 provider=ldap://prov.ejemplo.com bindmethod=simple binddn='uid=syncrepl,ou=system,dc=ejemplo,dc=com' credentials=ClaveSecreta searchbase='dc=ejemplo,dc=com' type=refreshAndPersist retry='60 +'"
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-practicas-guiadas-p084",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-practicas-guiadas",
    "section": "LPIC-3 300 (Mixed Environments) · Prácticas Guiadas",
    "domain": "Samba",
    "number": 84,
    "type": "open",
    "prompt": "PRÁCTICA 4 (Samba Share con permisos Linux y SELinux): Crea un recurso compartido Samba llamado [Proyectos] en /srv/samba/proyectos accesible solo para el grupo @desarrollo con permisos de escritura y creación de archivos 0660 y directorios 2770 (SGID). Aplica contexto SELinux y valida la configuración.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · Samba",
    "scenarioContext": "LPIC-3 300 (Mixed Environments) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Crear el directorio con grupo desarrollo y bit SGID (2770), aplicar semanage fcontext + restorecon con tipo samba_share_t, definir [Proyectos] en smb.conf, validar con testparm y recargar smbd.",
    "explanation": "1) mkdir -p /srv/samba/proyectos && chgrp desarrollo /srv/samba/proyectos && chmod 2770 /srv/samba/proyectos\n2) semanage fcontext -a -t samba_share_t '/srv/samba/proyectos(/.*)?' && restorecon -Rv /srv/samba/proyectos\n3) /etc/samba/smb.conf:\n[Proyectos]\n  path = /srv/samba/proyectos\n  valid users = @desarrollo\n  read only = no\n  create mask = 0660\n  directory mask = 2770\n  force group = +desarrollo\n4) testparm && systemctl reload smb && smbclient //localhost/Proyectos -U usuario"
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-practicas-guiadas-p085",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-practicas-guiadas",
    "section": "LPIC-3 300 (Mixed Environments) · Prácticas Guiadas",
    "domain": "Samba",
    "number": 85,
    "type": "open",
    "prompt": "PRÁCTICA 5 (Samba 4 AD DC y gestión con samba-tool): Aprovisiona un controlador de dominio Samba 4 AD para el dominio CORP.LOCAL, crea un usuario 'mgarcia', crea un grupo 'AdminsTI', añade el usuario al grupo y verifica la autenticación Kerberos y DNS.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · Samba",
    "scenarioContext": "LPIC-3 300 (Mixed Environments) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Ejecutar samba-tool domain provision, copiar krb5.conf generado, iniciar samba-ad-dc, crear usuario/grupo con samba-tool y validar con host -t SRV y kinit.",
    "explanation": "1) samba-tool domain provision --use-rfc2307 --realm=CORP.LOCAL --domain=CORP --server-role=dc --dns-backend=SAMBA_INTERNAL --adminpass='P@ssw0rdFuerte!'\n2) cp /var/lib/samba/private/krb5.conf /etc/krb5.conf && systemctl enable --now samba-ad-dc\n3) samba-tool user create mgarcia 'ClaveUser123!'\n4) samba-tool group add AdminsTI && samba-tool group addmembers AdminsTI mgarcia\n5) Verificar: host -t SRV _ldap._tcp.corp.local && host -t SRV _kerberos._udp.corp.local && kinit administrator && klist"
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-practicas-guiadas-p086",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-practicas-guiadas",
    "section": "LPIC-3 300 (Mixed Environments) · Prácticas Guiadas",
    "domain": "Samba",
    "number": 86,
    "type": "open",
    "prompt": "PRÁCTICA 6 (Copia y recuperación de TDB en Samba): Realiza una copia de seguridad segura de passdb.tdb y secrets.tdb, verifica su integridad y documenta el procedimiento de restauración ante corrupción usando tdbbackup y tdbrestore.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · Samba",
    "scenarioContext": "LPIC-3 300 (Mixed Environments) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Usar tdbbackup para generar copias .bak, comprobar integridad con tdbbackup -v y, en caso de restauración manual desde volcado, usar tdbdump y tdbrestore.",
    "explanation": "1) Backup: tdbbackup /var/lib/samba/private/passdb.tdb /var/lib/samba/private/secrets.tdb\n2) Verificar integridad: tdbbackup -v /var/lib/samba/private/passdb.tdb\n3) Restauración manual:\n   systemctl stop smb\n   tdbdump /backup/passdb.tdb.bak > /tmp/passdb.dump\n   rm -f /var/lib/samba/private/passdb.tdb\n   tdbrestore /var/lib/samba/private/passdb.tdb < /tmp/passdb.dump\n   systemctl start smb"
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-practicas-guiadas-p087",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-practicas-guiadas",
    "section": "LPIC-3 300 (Mixed Environments) · Prácticas Guiadas",
    "domain": "FreeIPA",
    "number": 87,
    "type": "open",
    "prompt": "PRÁCTICA 7 (FreeIPA HBAC y gestión de usuarios): En un servidor FreeIPA, autentícate como admin con Kerberos, crea el usuario 'jperez', deshabilita la regla HBAC predeterminada 'allow_all' y crea una nueva regla HBAC que permita únicamente a 'jperez' acceder por SSH al host 'app01.ejemplo.com'.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · FreeIPA",
    "scenarioContext": "LPIC-3 300 (Mixed Environments) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Ejecutar kinit admin, crear usuario con ipa user-add, desactivar allow_all con ipa hbacrule-disable, crear nueva regla HBAC y añadir usuario, host y servicio sshd; probar con ipa hbactest.",
    "explanation": "1) kinit admin\n2) ipa user-add jperez --first=Juan --last=Perez --password\n3) ipa hbacrule-disable allow_all\n4) ipa hbacrule-add ssh_app01\n5) ipa hbacrule-add-user ssh_app01 --users=jperez\n6) ipa hbacrule-add-host ssh_app01 --hosts=app01.ejemplo.com\n7) ipa hbacrule-add-service ssh_app01 --hbacsvcs=sshd\n8) Probar simulación: ipa hbactest --user=jperez --host=app01.ejemplo.com --service=sshd"
  },
  {
    "id": "lpic-3-lpic-3-300-mixed-environments-practicas-guiadas-p088",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-300-mixed-environments-practicas-guiadas",
    "section": "LPIC-3 300 (Mixed Environments) · Prácticas Guiadas",
    "domain": "NFSv4",
    "number": 88,
    "type": "open",
    "prompt": "PRÁCTICA 8 (NFSv4 con pseudosistema de archivos y Kerberos): Exporta /srv/datos en modo NFSv4 bajo la raíz virtual /export (fsid=0) para la red 192.168.10.0/24 exigiendo cifrado Kerberos (sec=krb5p) y verifica el montaje desde un cliente Linux.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · NFSv4",
    "scenarioContext": "LPIC-3 300 (Mixed Environments) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Montar con bind /srv/datos en /export/datos, configurar /etc/exports con fsid=0 y sec=krb5p, aplicar con exportfs -rav, abrir TCP 2049 y montar en el cliente con -t nfs4 -o sec=krb5p.",
    "explanation": "Servidor:\n1) mkdir -p /export/datos && mount --bind /srv/datos /export/datos\n2) /etc/exports:\n/export 192.168.10.0/24(ro,fsid=0,sec=krb5p,sync,no_subtree_check)\n/export/datos 192.168.10.0/24(rw,sec=krb5p,sync,no_subtree_check)\n3) exportfs -rav && firewall-cmd --permanent --add-service=nfs && firewall-cmd --reload\nCliente:\n4) mount -t nfs4 -o sec=krb5p servidor:/datos /mnt/datos && mount | grep /mnt/datos"
  },
  {
    "id": "lpic-3-lpic-3-303-security-practicas-guiadas-p089",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-practicas-guiadas",
    "section": "LPIC-3 303 (Security) · Prácticas Guiadas",
    "domain": "Criptografía y LUKS",
    "number": 89,
    "type": "open",
    "prompt": "PRÁCTICA 9 (Cifrado de volumen con LUKS2 y montaje persistente): Cifra la partición /dev/sdb1 con LUKS2, ábrela como 'datos_seguros', crea un sistema de archivos ext4, añádela a /etc/crypttab y /etc/fstab, y guarda una copia de seguridad de la cabecera LUKS.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · Criptografía y LUKS",
    "scenarioContext": "LPIC-3 303 (Security) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Usar cryptsetup luksFormat, luksOpen, mkfs.ext4, configurar /etc/crypttab con UUID y /etc/fstab, y respaldar la cabecera con luksHeaderBackup.",
    "explanation": "1) cryptsetup luksFormat --type luks2 /dev/sdb1\n2) cryptsetup luksOpen /dev/sdb1 datos_seguros\n3) mkfs.ext4 /dev/mapper/datos_seguros && mkdir -p /mnt/seguro\n4) blkid /dev/sdb1 (obtener UUID)\n5) /etc/crypttab: datos_seguros UUID=<uuid> none luks\n6) /etc/fstab: /dev/mapper/datos_seguros /mnt/seguro ext4 defaults 0 2\n7) Backup cabecera: cryptsetup luksHeaderBackup /dev/sdb1 --header-backup-file /root/sdb1_luks_header.img"
  },
  {
    "id": "lpic-3-lpic-3-303-security-practicas-guiadas-p090",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-practicas-guiadas",
    "section": "LPIC-3 303 (Security) · Prácticas Guiadas",
    "domain": "SELinux",
    "number": 90,
    "type": "open",
    "prompt": "PRÁCTICA 10 (Resolución de problemas SELinux en Apache): Has cambiado el puerto de Apache a TCP 8088 y su DocumentRoot a /srv/www, pero httpd falla al iniciar y devuelve 403 Forbidden. Corrige los contextos de puerto y archivos en SELinux manteniendo el modo Enforcing.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · SELinux",
    "scenarioContext": "LPIC-3 303 (Security) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Autorizar el puerto 8088 con semanage port -a -t http_port_t, etiquetar /srv/www como httpd_sys_content_t de forma persistente y aplicar con restorecon.",
    "explanation": "1) Diagnosticar: ausearch -m avc -ts recent | audit2why\n2) Autorizar puerto: semanage port -a -t http_port_t -p tcp 8088\n3) Contexto de archivos: semanage fcontext -a -t httpd_sys_content_t '/srv/www(/.*)?'\n4) Aplicar: restorecon -Rv /srv/www\n5) Verificar: systemctl restart httpd && curl -I http://localhost:8088"
  },
  {
    "id": "lpic-3-lpic-3-303-security-practicas-guiadas-p091",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-practicas-guiadas",
    "section": "LPIC-3 303 (Security) · Prácticas Guiadas",
    "domain": "Auditoría con auditd",
    "number": 91,
    "type": "open",
    "prompt": "PRÁCTICA 11 (Reglas de auditoría con auditd): Configura una regla persistente de auditd para vigilar cualquier escritura o cambio de atributos en /etc/passwd y /etc/sudoers con la etiqueta 'cambios_identidad', recarga las reglas y consulta los eventos registrados.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · Auditoría con auditd",
    "scenarioContext": "LPIC-3 303 (Security) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Crear un archivo .rules en /etc/audit/rules.d/ con reglas '-w <ruta> -p wa -k cambios_identidad', compilar/cargar con augenrules --load y verificar con auditctl -l y ausearch -k.",
    "explanation": "1) /etc/audit/rules.d/identidad.rules:\n-w /etc/passwd -p wa -k cambios_identidad\n-w /etc/sudoers -p wa -k cambios_identidad\n2) augenrules --load\n3) Verificar reglas activas: auditctl -l\n4) Buscar eventos: ausearch -k cambios_identidad -i"
  },
  {
    "id": "lpic-3-lpic-3-303-security-practicas-guiadas-p092",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-303-security-practicas-guiadas",
    "section": "LPIC-3 303 (Security) · Prácticas Guiadas",
    "domain": "Seguridad de red (nftables y WireGuard)",
    "number": 92,
    "type": "open",
    "prompt": "PRÁCTICA 12 (Cortafuegos nftables IPv4/IPv6): Crea una tabla 'inet filter' con política predeterminada drop en la cadena input que permita tráfico loopback, conexiones establecidas/relacionadas, ICMP/ICMPv6 básico y SSH (puerto 22) únicamente desde 192.168.1.0/24.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · Seguridad de red (nftables y WireGuard)",
    "scenarioContext": "LPIC-3 303 (Security) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Definir tabla inet filter y cadena input hook input priority 0 policy drop en /etc/nftables.conf y cargarla con nft -f.",
    "explanation": "Archivo /etc/nftables.conf:\ntable inet filter {\n  chain input {\n    type filter hook input priority 0; policy drop;\n    iif lo accept\n    ct state established,related accept\n    ip protocol icmp accept\n    ip6 nexthdr icmpv6 accept\n    ip saddr 192.168.1.0/24 tcp dport 22 accept\n  }\n}\nAplicar y verificar: nft -f /etc/nftables.conf && nft list ruleset"
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-practicas-guiadas-p093",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-practicas-guiadas",
    "section": "LPIC-3 305 (Virtualization & Containers) · Prácticas Guiadas",
    "domain": "KVM y libvirt",
    "number": 93,
    "type": "open",
    "prompt": "PRÁCTICA 13 (Gestión de discos qcow2 y snapshots con virsh): Crea un disco virtual qcow2 de 20G, redimensiónalo a 30G, toma una instantánea (snapshot) llamada 'pre_upgrade' de la VM 'db01' y muestra cómo revertir a ese snapshot si falla la actualización.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · KVM y libvirt",
    "scenarioContext": "LPIC-3 305 (Virtualization & Containers) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Usar qemu-img create/resize para discos y virsh snapshot-create-as / snapshot-list / snapshot-revert para gestionar instantáneas de la VM.",
    "explanation": "1) qemu-img create -f qcow2 /var/lib/libvirt/images/db01.qcow2 20G\n2) qemu-img resize /var/lib/libvirt/images/db01.qcow2 +10G\n3) virsh snapshot-create-as --domain db01 --name pre_upgrade --description 'Antes de parchear'\n4) virsh snapshot-list db01\n5) Revertir si falla: virsh snapshot-revert db01 pre_upgrade"
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-practicas-guiadas-p094",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-practicas-guiadas",
    "section": "LPIC-3 305 (Virtualization & Containers) · Prácticas Guiadas",
    "domain": "Aprovisionamiento con cloud-init",
    "number": 94,
    "type": "open",
    "prompt": "PRÁCTICA 14 (Despliegue automatizado con cloud-init y NoCloud): Prepara una imagen ISO de semilla (seed.iso) con user-data y meta-data para aprovisionar automáticamente una VM KVM con el usuario 'devops', clave pública SSH, actualización de paquetes e instalación de nginx.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · Aprovisionamiento con cloud-init",
    "scenarioContext": "LPIC-3 305 (Virtualization & Containers) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Crear meta-data y user-data (#cloud-config), generar seed.iso con cloud-localds o genisoimage -V cidata, y adjuntarla a virt-install con --import.",
    "explanation": "1) user-data:\n#cloud-config\nusers:\n  - name: devops\n    sudo: ALL=(ALL) NOPASSWD:ALL\n    ssh_authorized_keys:\n      - ssh-ed25519 AAAA...\npackages: [nginx]\n2) meta-data: instance-id: vm01 / local-hostname: web01\n3) cloud-localds seed.iso user-data meta-data\n4) virt-install --name web01 --ram 2048 --vcpus 2 --disk path=ubuntu.qcow2 --disk path=seed.iso,device=cdrom --os-variant ubuntu22.04 --import --noautoconsole"
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-practicas-guiadas-p095",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-practicas-guiadas",
    "section": "LPIC-3 305 (Virtualization & Containers) · Prácticas Guiadas",
    "domain": "Contenedores Docker/Podman",
    "number": 95,
    "type": "open",
    "prompt": "PRÁCTICA 15 (Contenedor endurecido con límites cgroups y solo lectura): Ejecuta un contenedor Nginx en modo rootless con Podman o Docker limitando su uso a 0.5 CPUs y 256 MB de RAM, montando el sistema de archivos raíz en solo lectura (--read-only) y eliminando todas las capacidades Linux excepto NET_BIND_SERVICE.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · Contenedores Docker/Podman",
    "scenarioContext": "LPIC-3 305 (Virtualization & Containers) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Lanzar el contenedor con --cpus, --memory, --read-only, --tmpfs para directorios temporales (/var/cache/nginx, /var/run) y --cap-drop=ALL --cap-add=NET_BIND_SERVICE.",
    "explanation": "podman run -d --name web_segura \\\n  --cpus=0.5 --memory=256m \\\n  --read-only \\\n  --tmpfs /var/cache/nginx:rw,noexec,nosuid \\\n  --tmpfs /var/run:rw,noexec,nosuid \\\n  --cap-drop=ALL --cap-add=NET_BIND_SERVICE \\\n  -p 8080:80 nginx:alpine\nVerificar: podman inspect web_segura --format '{{.HostConfig.CapDrop}}'"
  },
  {
    "id": "lpic-3-lpic-3-305-virtualization-containers-practicas-guiadas-p096",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-305-virtualization-containers-practicas-guiadas",
    "section": "LPIC-3 305 (Virtualization & Containers) · Prácticas Guiadas",
    "domain": "Contenedores de sistema (LXC/Incús)",
    "number": 96,
    "type": "open",
    "prompt": "PRÁCTICA 16 (Creación y limitación de contenedor de sistema LXD/Incus): Lanza un contenedor Debian 12 llamado 'app-ct', asígnale un límite de 2 vCPUs y 1 GiB de RAM, ejecuta una shell dentro para comprobar systemd y crea un snapshot llamado 'limpio'.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · Contenedores de sistema (LXC/Incús)",
    "scenarioContext": "LPIC-3 305 (Virtualization & Containers) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Usar lxc launch (o incus launch), aplicar limits.cpu y limits.memory con lxc config set, entrar con lxc exec y crear snapshot con lxc snapshot.",
    "explanation": "1) lxc launch images:debian/12 app-ct\n2) lxc config set app-ct limits.cpu 2\n3) lxc config set app-ct limits.memory 1GiB\n4) lxc exec app-ct -- systemctl status\n5) lxc snapshot app-ct limpio && lxc info app-ct"
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-practicas-guiadas-p097",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-practicas-guiadas",
    "section": "LPIC-3 306 (High Availability & Storage) · Prácticas Guiadas",
    "domain": "Pacemaker y Corosync",
    "number": 97,
    "type": "open",
    "prompt": "PRÁCTICA 17 (Clúster HA Activo-Pasivo con Pacemaker): En un clúster de 2 nodos (nodo1 y nodo2) con pcs, configura un recurso de IP flotante (192.168.50.100/24) y un servicio systemd de Nginx, asegurando que ambos se ejecuten juntos en el mismo nodo y que la IP arranque antes que Nginx.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · Pacemaker y Corosync",
    "scenarioContext": "LPIC-3 306 (High Availability & Storage) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Crear los recursos VIP (ocf:heartbeat:IPaddr2) y Web (systemd:nginx) dentro de un grupo o mediante restricciones colocation y order con pcs, y probar failover con pcs node standby.",
    "explanation": "1) pcs resource create VIP ocf:heartbeat:IPaddr2 ip=192.168.50.100 cidr_netmask=24 op monitor interval=30s\n2) pcs resource create Web systemd:nginx op monitor interval=30s\n3) pcs constraint colocation add Web with VIP INFINITY\n4) pcs constraint order VIP then Web\n5) Probar failover: pcs node standby nodo1 && pcs status (VIP y Web deben migrar a nodo2)"
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-practicas-guiadas-p098",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-practicas-guiadas",
    "section": "LPIC-3 306 (High Availability & Storage) · Prácticas Guiadas",
    "domain": "Keepalived y HAProxy",
    "number": 98,
    "type": "open",
    "prompt": "PRÁCTICA 18 (Balanceador HAProxy en alta disponibilidad con Keepalived): Configura Keepalived en dos nodos (MASTER prioridad 150, BACKUP prioridad 100) compartiendo la VIP 10.0.10.50/24 y monitorizando que el proceso haproxy esté vivo mediante un vrrp_script.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · Keepalived y HAProxy",
    "scenarioContext": "LPIC-3 306 (High Availability & Storage) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Definir vrrp_script chk_haproxy (killall -0 haproxy) y vrrp_instance VI_1 en /etc/keepalived/keepalived.conf en ambos nodos, habilitar net.ipv4.ip_nonlocal_bind=1 en sysctl y probar deteniendo haproxy en el nodo MASTER.",
    "explanation": "1) sysctl -w net.ipv4.ip_nonlocal_bind=1 (persistir en /etc/sysctl.d/99-haproxy.conf)\n2) /etc/keepalived/keepalived.conf (en MASTER):\nvrrp_script chk_haproxy { script '/usr/bin/killall -0 haproxy'; interval 2; weight 2; }\nvrrp_instance VI_1 {\n  state MASTER; interface eth0; virtual_router_id 51; priority 150;\n  virtual_ipaddress { 10.0.10.50/24 }\n  track_script { chk_haproxy }\n}\n3) Verificar: ip addr show eth0"
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-practicas-guiadas-p099",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-practicas-guiadas",
    "section": "LPIC-3 306 (High Availability & Storage) · Prácticas Guiadas",
    "domain": "DRBD",
    "number": 99,
    "type": "open",
    "prompt": "PRÁCTICA 19 (Replicación de bloques síncrona con DRBD): Configura un recurso DRBD 'r0' con Protocolo C entre nodo1 y nodo2 sobre /dev/sdb1, inicializa los metadatos, promociona nodo1 como primario y comprueba el estado de sincronización.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · DRBD",
    "scenarioContext": "LPIC-3 306 (High Availability & Storage) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Definir /etc/drbd.d/r0.res con protocol C, ejecutar drbdadm create-md r0 y drbdadm up r0 en ambos nodos, forzar la sincronización inicial en nodo1 con drbdadm primary --force r0 y monitorizar con drbdadm status.",
    "explanation": "1) Ambos nodos: drbdadm create-md r0 && drbdadm up r0\n2) Solo en nodo1 (primera vez): drbdadm primary --force r0\n3) Formatear en nodo1: mkfs.xfs /dev/drbd0 && mount /dev/drbd0 /srv/datos\n4) Verificar replicación: drbdadm status r0 (debe mostrar UpToDate/UpToDate)"
  },
  {
    "id": "lpic-3-lpic-3-306-high-availability-storage-practicas-guiadas-p100",
    "exam": "LPIC-3",
    "sectionId": "lpic-3-lpic-3-306-high-availability-storage-practicas-guiadas",
    "section": "LPIC-3 306 (High Availability & Storage) · Prácticas Guiadas",
    "domain": "Ceph y almacenamiento distribuido",
    "number": 100,
    "type": "open",
    "prompt": "PRÁCTICA 20 (Aprovisionamiento de volumen de bloques RBD en Ceph): En un clúster Ceph operativo, verifica la salud del clúster, crea un pool replicado llamado 'vms', habilítalo para la aplicación rbd, crea una imagen de 50G y mapea el dispositivo de bloques en un cliente Linux.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Práctica · Ceph y almacenamiento distribuido",
    "scenarioContext": "LPIC-3 306 (High Availability & Storage) — Prueba los comandos en el Terminal Bash integrado y autoevalúa tu solución.",
    "modelAnswer": "Verificar salud con ceph -s, crear el pool con ceph osd pool create, inicializarlo con rbd pool init, crear la imagen con rbd create y mapearla en el cliente con rbd map.",
    "explanation": "1) ceph -s (confirmar HEALTH_OK)\n2) ceph osd pool create vms 32\n3) rbd pool init vms\n4) rbd create vms/disco_app01 --size 50G\n5) En el cliente: rbd map vms/disco_app01 (crea /dev/rbd0)\n6) Verificar: rbd showmapped && mkfs.ext4 /dev/rbd0"
  }
];
