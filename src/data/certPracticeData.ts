import type { PracticeQuestion, PracticeSectionMeta } from '../types';

export const CCNA_PRACTICE_SECTIONS: PracticeSectionMeta[] = [
  {
    "id": "ccna-fundamentos-de-redes",
    "exam": "CCNA",
    "title": "Fundamentos de redes",
    "questionCount": 20
  },
  {
    "id": "ccna-acceso-a-la-red",
    "exam": "CCNA",
    "title": "Acceso a la red",
    "questionCount": 20
  },
  {
    "id": "ccna-conectividad-ip",
    "exam": "CCNA",
    "title": "Conectividad IP",
    "questionCount": 25
  },
  {
    "id": "ccna-servicios-ip",
    "exam": "CCNA",
    "title": "Servicios IP",
    "questionCount": 10
  },
  {
    "id": "ccna-fundamentos-de-seguridad",
    "exam": "CCNA",
    "title": "Fundamentos de seguridad",
    "questionCount": 15
  },
  {
    "id": "ccna-automatizacion-y-programabilidad",
    "exam": "CCNA",
    "title": "Automatización y programabilidad",
    "questionCount": 10
  }
];

export const CCNA_PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    "id": "ccna-fundamentos-de-redes-q001",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 1,
    "type": "single",
    "prompt": "¿En qué capa del modelo OSI opera principalmente un switch Ethernet estándar que toma decisiones de reenvío basándose en direcciones MAC?",
    "options": [
      "Capa 1 (Física)",
      "Capa 2 (Enlace de datos)",
      "Capa 3 (Red)",
      "Capa 4 (Transporte)"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los switches Ethernet estándar operan en la Capa 2 del modelo OSI usando la tabla de direcciones MAC para reenviar tramas."
  },
  {
    "id": "ccna-fundamentos-de-redes-q002",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 2,
    "type": "single",
    "prompt": "¿Qué tipo de arquitectura de red de centro de datos conecta cada switch de capa Spine con todos los switches de capa Leaf, ofreciendo latencia predecible y baja?",
    "options": [
      "Arquitectura de tres niveles tradicional",
      "Arquitectura Spine-Leaf",
      "Topología en anillo",
      "Topología en bus"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En Spine-Leaf, cada switch Leaf se conecta a todos los Spine (full mesh entre capas), garantizando la misma cantidad de saltos y baja latencia este-oeste."
  },
  {
    "id": "ccna-fundamentos-de-redes-q003",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 3,
    "type": "single",
    "prompt": "¿Qué protocolo de la capa de transporte ofrece entrega confiable, control de flujo y establecimiento de conexión mediante apretón de manos de tres vías (3-way handshake)?",
    "options": [
      "UDP",
      "ICMP",
      "TCP",
      "ARP"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "TCP es un protocolo orientado a conexión que utiliza SYN, SYN-ACK y ACK para establecer sesiones confiables."
  },
  {
    "id": "ccna-fundamentos-de-redes-q004",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 4,
    "type": "single",
    "prompt": "¿Cuántos hosts utilizables admite una subred IPv4 con máscara /26 (255.255.255.192)?",
    "options": [
      "64",
      "62",
      "30",
      "126"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Una máscara /26 deja 6 bits para hosts: 2^6 - 2 = 62 direcciones utilizables (restando dirección de red y broadcast)."
  },
  {
    "id": "ccna-fundamentos-de-redes-q005",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 5,
    "type": "single",
    "prompt": "¿Cuál es la dirección de broadcast de la subred a la que pertenece el host 192.168.10.75/27?",
    "options": [
      "192.168.10.63",
      "192.168.10.95",
      "192.168.10.127",
      "192.168.10.255"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Con /27 los bloques son de 32: 0-31, 32-63, 64-95. El host .75 está en la subred 192.168.10.64/27, cuyo broadcast es 192.168.10.95."
  },
  {
    "id": "ccna-fundamentos-de-redes-q006",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 6,
    "type": "single",
    "prompt": "¿Cuál es el tipo de dirección IPv6 correspondiente al prefijo FE80::/10?",
    "options": [
      "Global Unicast",
      "Unique Local (ULA)",
      "Link-Local",
      "Multicast"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "FE80::/10 identifica direcciones IPv6 Link-Local, válidas únicamente dentro del segmento de enlace local y no enrutables."
  },
  {
    "id": "ccna-fundamentos-de-redes-q007",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 7,
    "type": "single",
    "prompt": "¿Cómo se comprime correctamente la dirección IPv6 2001:0db8:0000:0000:0000:ff00:0042:8329?",
    "options": [
      "2001:db8::ff00:42:8329",
      "2001:db8:0:0:0:ff:42:8329",
      "2001:db8::ff00:0042:8329",
      "2001:0db8::ff00:42:8329"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Se eliminan los ceros a la izquierda de cada hexteto y se sustituye la secuencia contigua de ceros por '::' una sola vez."
  },
  {
    "id": "ccna-fundamentos-de-redes-q008",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 8,
    "type": "single",
    "prompt": "¿Qué tipo de cable de fibra óptica utiliza luz láser para alcanzar distancias de varios kilómetros con mínima dispersión modal?",
    "options": [
      "Fibra multimodo (MMF)",
      "Fibra monomodo (SMF)",
      "UTP Cat 6A",
      "Cable coaxial RG-6"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La fibra monomodo (SMF) tiene un núcleo muy estrecho (~9 µm) y usa láser para largas distancias."
  },
  {
    "id": "ccna-fundamentos-de-redes-q009",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 9,
    "type": "single",
    "prompt": "¿Cuál es el efecto principal de un error de coincidencia de dúplex (duplex mismatch) entre un puerto configurado en full-duplex y otro en half-duplex?",
    "options": [
      "El enlace no se levanta en absoluto.",
      "Aparecen colisiones tardías (late collisions) en el extremo half-duplex y errores CRC/FCS en el extremo full-duplex, degradando el rendimiento.",
      "Las direcciones MAC se borran cada 10 segundos.",
      "El switch bloquea el puerto en estado err-disabled inmediatamente."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un duplex mismatch provoca colisiones tardías en el lado half-duplex y errores de trama (FCS/CRC) en el lado full-duplex."
  },
  {
    "id": "ccna-fundamentos-de-redes-q010",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 10,
    "type": "single",
    "prompt": "¿Cuál de las siguientes direcciones IPv4 pertenece al rango privado RFC 1918 de clase B?",
    "options": [
      "172.15.10.1",
      "172.24.5.10",
      "172.32.1.1",
      "192.169.1.1"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El rango privado de clase B según RFC 1918 es 172.16.0.0 a 172.31.255.255 (172.16.0.0/12)."
  },
  {
    "id": "ccna-fundamentos-de-redes-q011",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 11,
    "type": "single",
    "prompt": "¿Qué protocolo utiliza un host IPv4 para descubrir la dirección MAC asociada a una dirección IP en la misma subred?",
    "options": [
      "DNS",
      "ARP",
      "DHCP",
      "NDP"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "ARP (Address Resolution Protocol) resuelve direcciones IPv4 a direcciones MAC en la red local mediante una solicitud broadcast."
  },
  {
    "id": "ccna-fundamentos-de-redes-q012",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 12,
    "type": "single",
    "prompt": "En IPv6, ¿qué mecanismo reemplaza a ARP para descubrir la dirección de capa 2 de un vecino en el mismo enlace?",
    "options": [
      "ICMPv6 Neighbor Discovery Protocol (NDP) mediante mensajes NS y NA",
      "RARP",
      "IGMPv3",
      "OSPFv3 Hello"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "IPv6 elimina ARP y utiliza mensajes ICMPv6 Neighbor Solicitation (NS) y Neighbor Advertisement (NA) dentro de NDP."
  },
  {
    "id": "ccna-fundamentos-de-redes-q013",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 13,
    "type": "single",
    "prompt": "¿Qué estándar IEEE define Power over Ethernet Plus (PoE+) capaz de entregar hasta 30 W por puerto en el PSE?",
    "options": [
      "IEEE 802.3af",
      "IEEE 802.3at",
      "IEEE 802.1Q",
      "IEEE 802.11ax"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "IEEE 802.3at (PoE+) suministra hasta 30 W en el PSE (25,5 W en el dispositivo alimentado), frente a los 15,4 W de 802.3af."
  },
  {
    "id": "ccna-fundamentos-de-redes-q014",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 14,
    "type": "single",
    "prompt": "¿Qué dirección IPv6 multicast representa a todos los routers en el segmento de enlace local?",
    "options": [
      "FF02::1",
      "FF02::2",
      "FF02::5",
      "FF02::1:FF00:0/104"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "FF02::1 representa a todos los nodos en el enlace local, mientras que FF02::2 representa a todos los routers."
  },
  {
    "id": "ccna-fundamentos-de-redes-q015",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 15,
    "type": "single",
    "prompt": "¿Cuál es la longitud en bits de una dirección MAC Ethernet y cuántos bits corresponden al OUI (identificador del fabricante)?",
    "options": [
      "32 bits en total, 16 bits OUI",
      "48 bits en total, 24 bits OUI",
      "64 bits en total, 32 bits OUI",
      "128 bits en total, 64 bits OUI"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Una dirección MAC tiene 48 bits (6 bytes): los primeros 24 bits son el OUI asignado al fabricante y los 24 últimos identifican la interfaz."
  },
  {
    "id": "ccna-fundamentos-de-redes-q016",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 16,
    "type": "single",
    "prompt": "¿Cuál es la unidad de datos de protocolo (PDU) correspondiente a la Capa 3 (Red) del modelo OSI?",
    "options": [
      "Trama (Frame)",
      "Paquete (Packet)",
      "Segmento (Segment)",
      "Bits"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Capa 4 = Segmento/Datagrama, Capa 3 = Paquete, Capa 2 = Trama, Capa 1 = Bits."
  },
  {
    "id": "ccna-fundamentos-de-redes-q017",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 17,
    "type": "single",
    "prompt": "¿Qué método de configuración automática en IPv6 permite a un host generar su propia dirección IPv6 global usando el prefijo anunciado por un router (RA) sin necesitar un servidor DHCPv6?",
    "options": [
      "Stateful DHCPv6",
      "SLAAC (Stateless Address Autoconfiguration)",
      "NAT64",
      "APIPA"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "SLAAC permite a los hosts autoconfigurarse combinando el prefijo /64 recibido en un Router Advertisement (RA) con un ID de interfaz (EUI-64 o aleatorio)."
  },
  {
    "id": "ccna-fundamentos-de-redes-q018",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 18,
    "type": "single",
    "prompt": "Un switch recibe una trama Ethernet unicast cuya dirección MAC de destino NO figura en su tabla MAC. ¿Qué acción realiza el switch?",
    "options": [
      "Descarta la trama silenciosamente.",
      "Envía un mensaje ICMP Destination Unreachable.",
      "Inunda (flood) la trama por todos los puertos de la misma VLAN excepto por el puerto de entrada.",
      "Envía la trama únicamente al puerto trunk."
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "El tráfico unicast desconocido (unknown unicast) se inunda por todos los puertos de la misma VLAN salvo el puerto por el que llegó."
  },
  {
    "id": "ccna-fundamentos-de-redes-q019",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 19,
    "type": "single",
    "prompt": "¿Qué dirección IPv4 de enlace local (APIPA) se autoasigna un cliente Windows cuando no logra contactar con ningún servidor DHCP?",
    "options": [
      "10.0.0.0/8",
      "127.0.0.0/8",
      "169.254.0.0/16",
      "192.0.2.0/24"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "RFC 3927 define 169.254.0.0/16 como el rango de direccionamiento automático privado (APIPA / link-local IPv4)."
  },
  {
    "id": "ccna-fundamentos-de-redes-q020",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-redes",
    "section": "Fundamentos de redes",
    "domain": "Fundamentos de redes",
    "number": 20,
    "type": "single",
    "prompt": "¿Cuántos dominios de colisión y cuántos dominios de broadcast existen en un switch Cisco de 24 puertos con todos los puertos activos en la VLAN 1 por defecto?",
    "options": [
      "1 dominio de colisión y 24 dominios de broadcast",
      "24 dominios de colisión y 1 dominio de broadcast",
      "24 dominios de colisión y 24 dominios de broadcast",
      "1 dominio de colisión y 1 dominio de broadcast"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Cada puerto de un switch separa un dominio de colisión (24), pero todos los puertos en la misma VLAN comparten un único dominio de broadcast (1)."
  },
  {
    "id": "ccna-acceso-a-la-red-q021",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 21,
    "type": "single",
    "prompt": "¿Qué estándar IEEE añade una etiqueta de 4 bytes en la cabecera Ethernet para identificar la VLAN a la que pertenece una trama en un enlace trunk?",
    "options": [
      "IEEE 802.1D",
      "IEEE 802.1Q",
      "IEEE 802.1X",
      "IEEE 802.3ad"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "IEEE 802.1Q inserta una etiqueta de 4 bytes (con un VLAN ID de 12 bits) para multiplexar múltiples VLANs por un mismo enlace trunk."
  },
  {
    "id": "ccna-acceso-a-la-red-q022",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 22,
    "type": "single",
    "prompt": "En un enlace trunk 802.1Q entre dos switches Cisco, ¿cómo se transmiten por defecto las tramas pertenecientes a la VLAN nativa (Native VLAN)?",
    "options": [
      "Etiquetadas con VLAN ID 0",
      "Sin etiqueta (untagged)",
      "Cifradas con IPsec",
      "Descartadas automáticamente"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las tramas de la VLAN nativa se envían sin etiqueta 802.1Q a través del trunk; ambos extremos deben coincidir en la misma VLAN nativa."
  },
  {
    "id": "ccna-acceso-a-la-red-q023",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 23,
    "type": "single",
    "prompt": "Un puerto de switch está configurado con 'switchport mode dynamic desirable' y el puerto vecino con 'switchport mode dynamic auto'. ¿Cuál será el estado resultante del enlace mediante DTP?",
    "options": [
      "Acceso (Access)",
      "Trunk",
      "Err-disabled",
      "Down/Down"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Dynamic desirable negocia activamente y forma un trunk con un vecino configurado como dynamic auto, dynamic desirable o trunk."
  },
  {
    "id": "ccna-acceso-a-la-red-q024",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 24,
    "type": "single",
    "prompt": "¿Qué comando en modo de configuración de interfaz en un switch Cisco deshabilita el envío de tramas DTP en un puerto configurado manualmente como trunk?",
    "options": [
      "switchport dtp disable",
      "switchport nonegotiate",
      "no switchport trunk",
      "spanning-tree bpduguard enable"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "'switchport nonegotiate' impide que la interfaz genere tramas DTP, buena práctica de seguridad en enlaces trunk estáticos."
  },
  {
    "id": "ccna-acceso-a-la-red-q025",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 25,
    "type": "single",
    "prompt": "¿Qué protocolo propietario de Cisco permite descubrir información de dispositivos Cisco conectados directamente en Capa 2 (como nombre de host, plataforma, versión de IOS e IP)?",
    "options": [
      "LLDP",
      "CDP",
      "STP",
      "VTP"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "CDP (Cisco Discovery Protocol) es propietario de Cisco y opera en Capa 2; LLDP es su equivalente estándar IEEE 802.1AB."
  },
  {
    "id": "ccna-acceso-a-la-red-q026",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 26,
    "type": "single",
    "prompt": "¿Qué combinación de modos LACP (IEEE 802.3ad) formará correctamente un EtherChannel entre dos switches?",
    "options": [
      "Passive y Passive",
      "Active y Passive",
      "Auto y Desirable",
      "On y Active"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "LACP requiere al menos un extremo en modo Active (Active-Active o Active-Passive). Passive-Passive nunca inicia la negociación."
  },
  {
    "id": "ccna-acceso-a-la-red-q027",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 27,
    "type": "single",
    "prompt": "Al configurar un EtherChannel de Capa 2, ¿qué parámetros deben coincidir exactamente en todos los puertos físicos miembros?",
    "options": [
      "Dirección IP y máscara",
      "Velocidad, dúplex, modo de puerto (access/trunk) y VLANs permitidas/nativa",
      "Número de puerto físico",
      "Prioridad de STP únicamente"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Todos los enlaces miembros de un EtherChannel deben compartir la misma velocidad, dúplex, modo de switchport y configuración de VLAN."
  },
  {
    "id": "ccna-acceso-a-la-red-q028",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 28,
    "type": "single",
    "prompt": "En Rapid Spanning Tree Protocol (RSTP / 802.1w), ¿cómo se elige el puente raíz (Root Bridge)?",
    "options": [
      "El switch con la mayor dirección IP de gestión",
      "El switch con el Bridge ID más bajo (menor prioridad y, en caso de empate, menor dirección MAC)",
      "El switch con más puertos activos",
      "El switch con la dirección MAC más alta"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El Root Bridge es siempre el switch con el Bridge ID numéricamente más bajo (Prioridad de 16 bits + MAC de 48 bits)."
  },
  {
    "id": "ccna-acceso-a-la-red-q029",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 29,
    "type": "single",
    "prompt": "En RSTP (802.1w), ¿cuáles son los tres estados de puerto válidos?",
    "options": [
      "Blocking, Listening, Learning, Forwarding",
      "Discarding, Learning, Forwarding",
      "Disabled, Blocking, Forwarding",
      "Listening, Forwarding, Shutdown"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "RSTP simplifica los estados de 802.1D (Disabled, Blocking, Listening) en un solo estado: Discarding, manteniendo Learning y Forwarding."
  },
  {
    "id": "ccna-acceso-a-la-red-q030",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 30,
    "type": "single",
    "prompt": "¿Cuál es el propósito de habilitar PortFast en un puerto de acceso de un switch conectado a un PC final?",
    "options": [
      "Aumentar la velocidad del puerto de 1 Gbps a 10 Gbps.",
      "Permitir que el puerto pase inmediatamente al estado Forwarding sin esperar los temporizadores de STP.",
      "Deshabilitar el aprendizaje de direcciones MAC.",
      "Convertir el puerto en un enlace trunk automático."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "PortFast evita los retrasos de convergencia de STP en puertos de acceso hacia hosts finales, evitando fallos de DHCP al arrancar."
  },
  {
    "id": "ccna-acceso-a-la-red-q031",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 31,
    "type": "single",
    "prompt": "¿Qué sucede si un puerto de switch con PortFast y BPDU Guard habilitados recibe una trama BPDU?",
    "options": [
      "Ignora la BPDU y sigue reenviando tráfico.",
      "Coloca el puerto inmediatamente en estado err-disabled para evitar bucles de Capa 2.",
      "Convierte el puerto en Root Port.",
      "Reinicia el switch completo."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "BPDU Guard protege la topología STP poniendo el puerto en estado err-disabled si recibe una BPDU inesperada."
  },
  {
    "id": "ccna-acceso-a-la-red-q032",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 32,
    "type": "single",
    "prompt": "¿Qué rol de puerto en RSTP ofrece una ruta alternativa de respaldo hacia el Root Bridge y está listo para asumir el papel de Root Port si este falla?",
    "options": [
      "Designated Port",
      "Alternate Port",
      "Backup Port",
      "Edge Port"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un Alternate Port recibe mejores BPDUs de otro switch y actúa como respaldo inmediato del Root Port."
  },
  {
    "id": "ccna-acceso-a-la-red-q033",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 33,
    "type": "single",
    "prompt": "¿Cuál es el valor de prioridad STP predeterminado en un switch Cisco antes de sumar el Extended System ID (número de VLAN)?",
    "options": [
      "0",
      "4096",
      "32768",
      "65535"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "La prioridad STP por defecto es 32768 (se configura en múltiplos de 4096 y se le suma el VLAN ID en PVST+/Rapid-PVST+)."
  },
  {
    "id": "ccna-acceso-a-la-red-q034",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 34,
    "type": "single",
    "prompt": "En una red inalámbrica Wi-Fi basada en controlador (WLC) de Cisco, ¿qué protocolo encapsula el tráfico de control y datos entre un Lightweight AP (LAP) y el WLC?",
    "options": [
      "GRE",
      "CAPWAP",
      "L2TP",
      "VXLAN"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "CAPWAP (Control and Provisioning of Wireless Access Points) utiliza los puertos UDP 5246 (control) y UDP 5247 (datos)."
  },
  {
    "id": "ccna-acceso-a-la-red-q035",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 35,
    "type": "single",
    "prompt": "¿Cuáles son los tres canales no superpuestos recomendados en la banda Wi-Fi de 2,4 GHz en la mayoría de regiones (incluyendo Norteamérica y Europa)?",
    "options": [
      "1, 5 y 9",
      "1, 6 y 11",
      "2, 7 y 12",
      "36, 40 y 44"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los canales 1, 6 y 11 tienen una separación de 25 MHz entre centros, evitando solapamiento en canales de 20 MHz en 2,4 GHz."
  },
  {
    "id": "ccna-acceso-a-la-red-q036",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 36,
    "type": "single",
    "prompt": "¿Qué modo de funcionamiento de un punto de acceso ligero (Lightweight AP) de Cisco permite conmutar localmente el tráfico de clientes hacia la red de la sucursal si se pierde la conexión WAN con el WLC central?",
    "options": [
      "Local Mode",
      "FlexConnect Mode",
      "Monitor Mode",
      "Sniffer Mode"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "FlexConnect permite a un AP en una sucursal conmutar tráfico localmente y sobrevivir a la pérdida de conectividad con el WLC central."
  },
  {
    "id": "ccna-acceso-a-la-red-q037",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 37,
    "type": "single",
    "prompt": "¿Qué mejora de seguridad introduce WPA3-Personal frente a WPA2-Personal para proteger contra ataques de diccionario offline?",
    "options": [
      "Uso de WEP de 128 bits",
      "SAE (Simultaneous Authentication of Equals / Dragonfly) en lugar del 4-way handshake PSK vulnerable",
      "Eliminación del cifrado AES",
      "Uso obligatorio de RADIUS externo"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "WPA3-Personal sustituye el intercambio PSK tradicional por SAE, ofreciendo secreto hacia adelante (forward secrecy) y resistencia a ataques offline."
  },
  {
    "id": "ccna-acceso-a-la-red-q038",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 38,
    "type": "single",
    "prompt": "En un switch Cisco, ¿qué comando configura un puerto de acceso para conectar un teléfono IP de Cisco en la VLAN 20 y un PC detrás del teléfono en la VLAN 10?",
    "options": [
      "switchport access vlan 10 y switchport voice vlan 20",
      "switchport trunk allowed vlan 10,20",
      "switchport mode voice 20",
      "switchport native vlan 10"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Se configura la VLAN de datos con 'switchport access vlan 10' y la VLAN de voz con 'switchport voice vlan 20'."
  },
  {
    "id": "ccna-acceso-a-la-red-q039",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 39,
    "type": "single",
    "prompt": "¿Qué comando en un switch Cisco muestra un resumen de todos los EtherChannels configurados, el protocolo utilizado (LACP/PAgP) y el estado de sus puertos miembros?",
    "options": [
      "show interfaces trunk",
      "show etherchannel summary",
      "show spanning-tree summary",
      "show lacp neighbors"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "'show etherchannel summary' muestra el grupo de canales, el protocolo y los indicadores de estado (SU, P, D, etc.) de cada puerto."
  },
  {
    "id": "ccna-acceso-a-la-red-q040",
    "exam": "CCNA",
    "sectionId": "ccna-acceso-a-la-red",
    "section": "Acceso a la red",
    "domain": "Acceso a la red",
    "number": 40,
    "type": "single",
    "prompt": "¿Qué tipo de protocolo inalámbrico es IEEE 802.11ax (Wi-Fi 6) respecto a las bandas de frecuencia que soporta?",
    "options": [
      "Solo 2,4 GHz",
      "Solo 5 GHz",
      "Tanto 2,4 GHz como 5 GHz (y 6 GHz en Wi-Fi 6E)",
      "Solo 60 GHz"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "A diferencia de 802.11ac (solo 5 GHz), 802.11ax (Wi-Fi 6) opera tanto en 2,4 GHz como en 5 GHz, mejorando eficiencia con OFDMA."
  },
  {
    "id": "ccna-conectividad-ip-q041",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 41,
    "type": "single",
    "prompt": "Un router tiene en su tabla de enrutamiento las rutas 10.1.0.0/16 (OSPF), 10.1.2.0/24 (RIP) y 10.1.2.0/26 (EIGRP). ¿Qué ruta elegirá para reenviar un paquete destinado a 10.1.2.50?",
    "options": [
      "10.1.0.0/16 por tener mejor distancia administrativa que RIP",
      "10.1.2.0/24",
      "10.1.2.0/26 por ser la coincidencia de prefijo más larga (Longest Prefix Match)",
      "Lo balanceará entre las tres rutas"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "Un router siempre selecciona primero la ruta con la coincidencia de prefijo más específica (Longest Prefix Match), independientemente de la distancia administrativa."
  },
  {
    "id": "ccna-conectividad-ip-q042",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 42,
    "type": "single",
    "prompt": "¿Cuál es la distancia administrativa (AD) predeterminada en routers Cisco para una ruta aprendida por OSPF frente a una ruta estática estándar?",
    "options": [
      "OSPF = 90, Estática = 1",
      "OSPF = 110, Estática = 1",
      "OSPF = 120, Estática = 0",
      "OSPF = 100, Estática = 5"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En Cisco IOS: Conectada = 0, Estática = 1, eBGP = 20, EIGRP interna = 90, OSPF = 110, IS-IS = 115, RIP = 120."
  },
  {
    "id": "ccna-conectividad-ip-q043",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 43,
    "type": "single",
    "prompt": "Quieres configurar una ruta estática flotante (floating static route) como respaldo de una ruta OSPF hacia 172.16.5.0/24 a través de 10.0.0.2. ¿Qué comando es correcto?",
    "options": [
      "ip route 172.16.5.0 255.255.255.0 10.0.0.2 1",
      "ip route 172.16.5.0 255.255.255.0 10.0.0.2 130",
      "ip route 172.16.5.0 255.255.255.0 10.0.0.2 90",
      "ip route 172.16.5.0 255.255.255.0 10.0.0.2 100"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Para que una ruta estática actúe como respaldo de OSPF (AD 110), debe configurarse con una distancia administrativa mayor a 110 (por ejemplo, 130)."
  },
  {
    "id": "ccna-conectividad-ip-q044",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 44,
    "type": "single",
    "prompt": "¿Qué comando configura una ruta estática predeterminada (default route) IPv4 hacia el siguiente salto 203.0.113.1?",
    "options": [
      "ip route 0.0.0.0 0.0.0.0 203.0.113.1",
      "ip default-gateway 203.0.113.1",
      "ip route 255.255.255.255 0.0.0.0 203.0.113.1",
      "ipv6 route ::/0 203.0.113.1"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "En un router Cisco, 'ip route 0.0.0.0 0.0.0.0 <siguiente-salto>' define la ruta estática por defecto IPv4."
  },
  {
    "id": "ccna-conectividad-ip-q045",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 45,
    "type": "single",
    "prompt": "¿Qué comando configura una ruta estática predeterminada IPv6 hacia el siguiente salto 2001:db8:1::1?",
    "options": [
      "ipv6 route 0::0/0 2001:db8:1::1",
      "ipv6 route ::/0 2001:db8:1::1",
      "ip route ::/0 2001:db8:1::1",
      "ipv6 default-gateway 2001:db8:1::1"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En IPv6, la ruta por defecto se expresa como '::/0' mediante el comando 'ipv6 route ::/0 <siguiente-salto>'."
  },
  {
    "id": "ccna-conectividad-ip-q046",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 46,
    "type": "single",
    "prompt": "En OSPFv2, ¿qué parámetros deben coincidir obligatoriamente entre dos routers en el mismo enlace para formar una adyacencia de vecinos?",
    "options": [
      "Process ID y Router ID",
      "ID de área, temporizadores Hello/Dead, máscara de subred (en enlaces multiacceso) y tipo de autenticación",
      "Hostname y ancho de banda de referencia",
      "Prioridad de interfaz y dirección MAC"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los vecinos OSPF deben coincidir en área, Hello/Dead timers, máscara de red, autenticación y flags de área stub. El Process ID es localmente significativo."
  },
  {
    "id": "ccna-conectividad-ip-q047",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 47,
    "type": "single",
    "prompt": "En OSPFv2, ¿en qué orden selecciona un router su Router ID al iniciarse el proceso OSPF?",
    "options": [
      "IP más baja de interfaz física -> Loopback -> Comando router-id",
      "Comando manual router-id -> IP más alta de interfaz Loopback activa -> IP más alta de interfaz física activa",
      "Dirección MAC más alta -> IP de Loopback",
      "IP de la interfaz GigabitEthernet0/0 siempre"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "OSPF elige primero el comando 'router-id', luego la IP más alta de una Loopback activa y finalmente la IP más alta de una interfaz física activa."
  },
  {
    "id": "ccna-conectividad-ip-q048",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 48,
    "type": "single",
    "prompt": "En una red Ethernet multiacceso ejecutando OSPFv2, ¿qué dirección multicast utilizan los routers DROTHER para enviar actualizaciones LSA al DR y BDR?",
    "options": [
      "224.0.0.5",
      "224.0.0.6",
      "224.0.0.9",
      "224.0.0.10"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los routers DROTHER envían sus actualizaciones a 224.0.0.6 (AllDRouters), y el DR las reenvía al resto usando 224.0.0.5 (AllSPFRouters)."
  },
  {
    "id": "ccna-conectividad-ip-q049",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 49,
    "type": "single",
    "prompt": "¿Qué valor de prioridad OSPF de interfaz impide que un router participe en la elección de DR/BDR en ese segmento?",
    "options": [
      "1",
      "0",
      "255",
      "100"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Configurar 'ip ospf priority 0' en una interfaz hace que el router no sea elegible como DR ni BDR (permanece como DROTHER)."
  },
  {
    "id": "ccna-conectividad-ip-q050",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 50,
    "type": "single",
    "prompt": "¿Cuál es el ancho de banda de referencia predeterminado de OSPF en Cisco IOS y por qué suele cambiarse en redes modernas con enlaces de 1 Gbps y 10 Gbps?",
    "options": [
      "10 Mbps; porque todos los enlaces FastEthernet tienen coste 1.",
      "100 Mbps; porque tanto los enlaces de 100 Mbps, 1 Gbps como 10 Gbps obtienen todos un coste de 1 al redondearse.",
      "1 Gbps; porque los enlaces de 100 Mbps se descartan.",
      "10 Gbps; no hace falta cambiarlo nunca."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El reference bandwidth por defecto es 100 Mbps (10^8). Cualquier enlace >= 100 Mbps da coste 1, por lo que conviene ajustarlo con 'auto-cost reference-bandwidth'."
  },
  {
    "id": "ccna-conectividad-ip-q051",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 51,
    "type": "single",
    "prompt": "¿Qué comando en modo de configuración de router OSPF propaga una ruta por defecto existente en la tabla de enrutamiento hacia todos los demás routers del dominio OSPF?",
    "options": [
      "redistribute static",
      "default-information originate",
      "ip ospf default-route",
      "network 0.0.0.0 0.0.0.0 area 0"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "'default-information originate' anuncia la ruta por defecto al dominio OSPF (con 'always' la anuncia aunque no exista localmente)."
  },
  {
    "id": "ccna-conectividad-ip-q052",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 52,
    "type": "single",
    "prompt": "¿Qué efecto tiene el comando 'passive-interface GigabitEthernet0/1' dentro de la configuración de router OSPF?",
    "options": [
      "Impide que la subred de G0/1 se anuncie en OSPF.",
      "Deshabilita el envío y recepción de paquetes Hello OSPF en G0/1, evitando adyacencias en esa interfaz mientras sigue anunciando su red.",
      "Apaga administrativamente la interfaz G0/1.",
      "Cambia el coste de la interfaz a 65535."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "'passive-interface' evita formar adyacencias OSPF en interfaces hacia redes de usuarios finales, manteniendo el anuncio de la subred."
  },
  {
    "id": "ccna-conectividad-ip-q053",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 53,
    "type": "single",
    "prompt": "Al configurar Router-on-a-Stick para enrutar entre la VLAN 10 y la VLAN 20, ¿qué comando obligatorio debe incluirse en la subinterfaz GigabitEthernet0/0.10 antes de asignar la dirección IP?",
    "options": [
      "switchport mode trunk",
      "encapsulation dot1Q 10",
      "vlan 10",
      "ip helper-address 10.0.0.1"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En las subinterfaces de un router Cisco se debe especificar 'encapsulation dot1Q <vlan-id>' antes de configurar la dirección IP."
  },
  {
    "id": "ccna-conectividad-ip-q054",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 54,
    "type": "single",
    "prompt": "En un switch multicapa (Capa 3) que realiza enrutamiento entre VLANs mediante interfaces SVI (interface vlan 10, interface vlan 20), ¿qué comando global es necesario para activar el enrutamiento IPv4?",
    "options": [
      "ip routing",
      "ipv6 unicast-routing",
      "router ospf 1",
      "switchport routing enable"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "En switches de Capa 3 de Cisco, el enrutamiento IPv4 debe habilitarse globalmente mediante el comando 'ip routing'."
  },
  {
    "id": "ccna-conectividad-ip-q055",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 55,
    "type": "single",
    "prompt": "¿Qué protocolo de redundancia de primer salto (FHRP) es propietario de Cisco y utiliza la dirección MAC virtual 0000.0c9f.fXXX en su versión 2?",
    "options": [
      "VRRP",
      "HSRP",
      "GLBP",
      "OSPF"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "HSRPv2 es propietario de Cisco y utiliza el rango MAC virtual 0000.0c9f.f000 a 0000.0c9f.ffff (HSRPv1 usa 0000.0c07.acXX)."
  },
  {
    "id": "ccna-conectividad-ip-q056",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 56,
    "type": "single",
    "prompt": "En HSRP, ¿cuál es la prioridad predeterminada de un router y qué comando se necesita para que un router con mayor prioridad recupere el rol Active automáticamente tras volver de una caída?",
    "options": [
      "Prioridad 100; comando 'standby <grupo> preempt'",
      "Prioridad 110; comando 'standby <grupo> track'",
      "Prioridad 100; ocurre automáticamente sin configuración",
      "Prioridad 255; comando 'standby <grupo> active'"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "La prioridad HSRP por defecto es 100 y la apropiación (preemption) está desactivada por defecto; requiere 'standby <grupo> preempt'."
  },
  {
    "id": "ccna-conectividad-ip-q057",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 57,
    "type": "single",
    "prompt": "¿Qué comando en un router Cisco muestra la tabla de vecinos OSPF, incluyendo su Router ID, estado (como FULL/DR) y la interfaz local?",
    "options": [
      "show ip route ospf",
      "show ip ospf neighbor",
      "show ip protocols",
      "show ip ospf database"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "'show ip ospf neighbor' muestra los vecinos OSPF detectados, su prioridad, estado de adyacencia y tiempo de espera (Dead Time)."
  },
  {
    "id": "ccna-conectividad-ip-q058",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 58,
    "type": "single",
    "prompt": "Dos routers OSPF en un enlace Ethernet quedan atascados en el estado '2-WAY/DROTHER'. ¿Es esto un error de configuración?",
    "options": [
      "Sí, indica un error de máscara de subred.",
      "No, es el estado normal entre dos routers DROTHER en una red multiacceso.",
      "Sí, indica que los temporizadores Hello no coinciden.",
      "Sí, indica que falta una licencia OSPF."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En redes multiacceso, los DROTHER solo forman adyacencia FULL con el DR y el BDR; entre ellos permanecen normalmente en estado 2-WAY."
  },
  {
    "id": "ccna-conectividad-ip-q059",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 59,
    "type": "single",
    "prompt": "¿Qué código aparece en la columna izquierda de 'show ip route' para una ruta aprendida mediante OSPFv2 intra-área?",
    "options": [
      "R",
      "D",
      "O",
      "S"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "'O' indica OSPF intra-área, 'O IA' inter-área, 'D' EIGRP, 'R' RIP, 'S' estática, 'C' conectada y 'L' local (/32)."
  },
  {
    "id": "ccna-conectividad-ip-q060",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 60,
    "type": "single",
    "prompt": "En una tabla de enrutamiento de Cisco IOS, ¿qué significa una entrada marcada con la letra 'L' y máscara /32 (por ejemplo, 192.168.1.1/32)?",
    "options": [
      "Una ruta aprendida por LDP",
      "La dirección IP local asignada a una interfaz activa del propio router",
      "Una ruta de bucle invertido desactivada",
      "Una ruta aprendida por LLDP"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Desde IOS 15, las rutas 'L' (/32 en IPv4 o /128 en IPv6) identifican la dirección IP exacta configurada en una interfaz local del router."
  },
  {
    "id": "ccna-conectividad-ip-q061",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 61,
    "type": "single",
    "prompt": "¿Qué tipo de protocolo de enrutamiento es OSPF?",
    "options": [
      "Vector distancia (Distance Vector)",
      "Estado de enlace (Link-State)",
      "Vector de ruta (Path Vector)",
      "Híbrido propietario"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "OSPF es un protocolo de estado de enlace (Link-State) que utiliza el algoritmo SPF de Dijkstra sobre la base de datos LSDB."
  },
  {
    "id": "ccna-conectividad-ip-q062",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 62,
    "type": "single",
    "prompt": "¿Qué comando en un router Cisco habilita el reenvío de paquetes IPv6 de forma global?",
    "options": [
      "ipv6 routing",
      "ipv6 unicast-routing",
      "ip routing v6",
      "ipv6 enable"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "'ipv6 unicast-routing' es necesario en modo de configuración global para que un router Cisco enrute tráfico IPv6."
  },
  {
    "id": "ccna-conectividad-ip-q063",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 63,
    "type": "single",
    "prompt": "¿Cuál es la ventaja principal de GLBP frente a HSRP y VRRP?",
    "options": [
      "Es un estándar abierto IETF.",
      "Proporciona balanceo de carga activo-activo entre múltiples routers de puerta de enlace en un mismo grupo sin crear múltiples grupos.",
      "No requiere direcciones IP virtuales.",
      "Opera únicamente en IPv6."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "GLBP (Gateway Load Balancing Protocol) asigna distintas MAC virtuales (AVF) a los clientes para balancear tráfico saliente dentro de un solo grupo."
  },
  {
    "id": "ccna-conectividad-ip-q064",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 64,
    "type": "single",
    "prompt": "En un enlace punto a punto configurado como 'ip ospf network point-to-point', ¿se elige un DR y un BDR?",
    "options": [
      "Sí, siempre se elige un DR y un BDR.",
      "No, en redes point-to-point OSPF no realiza elección de DR/BDR.",
      "Solo se elige un DR pero no un BDR.",
      "Depende de si el enlace es GigabitEthernet."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En el tipo de red OSPF point-to-point no hay elección de DR/BDR, lo que acelera la convergencia."
  },
  {
    "id": "ccna-conectividad-ip-q065",
    "exam": "CCNA",
    "sectionId": "ccna-conectividad-ip",
    "section": "Conectividad IP",
    "domain": "Conectividad IP",
    "number": 65,
    "type": "single",
    "prompt": "Si un router tiene configurada una ruta estática 'ip route 192.168.50.0 255.255.255.0 10.1.1.2' y la interfaz hacia 10.1.1.2 se cae (down/down), ¿qué ocurre con esa ruta en la tabla de enrutamiento?",
    "options": [
      "Permanece en la tabla de enrutamiento para siempre.",
      "Se elimina automáticamente de la tabla de enrutamiento hasta que el siguiente salto vuelva a ser alcanzable.",
      "Cambia su distancia administrativa a 255.",
      "Se convierte en una ruta RIP."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Una ruta estática solo se instala en la tabla de enrutamiento si su interfaz de salida o siguiente salto es alcanzable."
  },
  {
    "id": "ccna-servicios-ip-q066",
    "exam": "CCNA",
    "sectionId": "ccna-servicios-ip",
    "section": "Servicios IP",
    "domain": "Servicios IP",
    "number": 66,
    "type": "single",
    "prompt": "Un servidor DHCP está en la VLAN 100 (10.1.100.10) y los clientes están en la VLAN 10. ¿Qué comando debes configurar en la interfaz de puerta de enlace de la VLAN 10 para que los clientes obtengan IP?",
    "options": [
      "ip dhcp relay 10.1.100.10",
      "ip helper-address 10.1.100.10",
      "ip dhcp pool 10.1.100.10",
      "ip nat inside source 10.1.100.10"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "'ip helper-address' convierte los broadcasts DHCP Discover de los clientes en paquetes unicast dirigidos al servidor DHCP."
  },
  {
    "id": "ccna-servicios-ip-q067",
    "exam": "CCNA",
    "sectionId": "ccna-servicios-ip",
    "section": "Servicios IP",
    "domain": "Servicios IP",
    "number": 67,
    "type": "single",
    "prompt": "¿Qué tipo de NAT (PAT / NAT Overload) permite que cientos de hosts privados compartan una única dirección IP pública diferenciando las conexiones mediante números de puerto origen?",
    "options": [
      "NAT estático",
      "NAT dinámico sin overload",
      "PAT (NAT Overload)",
      "NAT64"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "PAT (Port Address Translation / NAT Overload) traduce múltiples direcciones privadas a una sola IP pública usando distintos puertos TCP/UDP."
  },
  {
    "id": "ccna-servicios-ip-q068",
    "exam": "CCNA",
    "sectionId": "ccna-servicios-ip",
    "section": "Servicios IP",
    "domain": "Servicios IP",
    "number": 68,
    "type": "single",
    "prompt": "En la terminología NAT de Cisco, ¿cómo se denomina la dirección IP pública que representa a un host interno tal como lo ven los dispositivos externos en Internet?",
    "options": [
      "Inside Local",
      "Inside Global",
      "Outside Local",
      "Outside Global"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Inside Local = IP privada interna del host; Inside Global = IP pública traducida del host interno vista desde fuera."
  },
  {
    "id": "ccna-servicios-ip-q069",
    "exam": "CCNA",
    "sectionId": "ccna-servicios-ip",
    "section": "Servicios IP",
    "domain": "Servicios IP",
    "number": 69,
    "type": "single",
    "prompt": "¿Qué protocolo utiliza el puerto UDP 123 para sincronizar los relojes de routers, switches y servidores con el fin de correlacionar logs y certificados?",
    "options": [
      "SNMP",
      "NTP",
      "Syslog",
      "TFTP"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "NTP (Network Time Protocol) opera sobre UDP puerto 123 y organiza las fuentes de tiempo en niveles llamados estratos (stratum)."
  },
  {
    "id": "ccna-servicios-ip-q070",
    "exam": "CCNA",
    "sectionId": "ccna-servicios-ip",
    "section": "Servicios IP",
    "domain": "Servicios IP",
    "number": 70,
    "type": "single",
    "prompt": "En Syslog, ¿qué nivel de gravedad numérico corresponde a 'Errors' y qué nivel es el más crítico?",
    "options": [
      "Errors = 3; el más crítico es Emergencies = 0",
      "Errors = 5; el más crítico es Debugging = 7",
      "Errors = 1; el más crítico es Critical = 2",
      "Errors = 4; el más crítico es Alerts = 1"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Niveles Syslog: 0=Emergencies, 1=Alerts, 2=Critical, 3=Errors, 4=Warnings, 5=Notifications, 6=Informational, 7=Debugging."
  },
  {
    "id": "ccna-servicios-ip-q071",
    "exam": "CCNA",
    "sectionId": "ccna-servicios-ip",
    "section": "Servicios IP",
    "domain": "Servicios IP",
    "number": 71,
    "type": "single",
    "prompt": "¿Qué versión de SNMP proporciona autenticación de usuarios y cifrado de los mensajes de gestión (authPriv)?",
    "options": [
      "SNMPv1",
      "SNMPv2c",
      "SNMPv3",
      "Todas las versiones"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "SNMPv1 y v2c usan cadenas de comunidad en texto plano; SNMPv3 añade autenticación (SHA/MD5) y cifrado (AES/DES)."
  },
  {
    "id": "ccna-servicios-ip-q072",
    "exam": "CCNA",
    "sectionId": "ccna-servicios-ip",
    "section": "Servicios IP",
    "domain": "Servicios IP",
    "number": 72,
    "type": "single",
    "prompt": "En Calidad de Servicio (QoS), ¿qué campo de 6 bits de la cabecera IP se utiliza para clasificar y marcar paquetes según su prioridad (por ejemplo, EF = 46 para voz)?",
    "options": [
      "CoS (Class of Service)",
      "DSCP (Differentiated Services Code Point)",
      "TTL (Time to Live)",
      "Protocol"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "DSCP ocupa 6 bits en el campo DiffServ/ToS de la cabecera IP (Capa 3); EF (Expedited Forwarding, valor 46) se usa para tráfico de voz."
  },
  {
    "id": "ccna-servicios-ip-q073",
    "exam": "CCNA",
    "sectionId": "ccna-servicios-ip",
    "section": "Servicios IP",
    "domain": "Servicios IP",
    "number": 73,
    "type": "single",
    "prompt": "¿Cuál es la diferencia entre Shaping (modelado) y Policing (vigilancia) en QoS cuando el tráfico excede la tasa configurada?",
    "options": [
      "Shaping descarta inmediatamente el tráfico excedente; Policing lo almacena en búfer.",
      "Shaping almacena en búfer y retarda el tráfico excedente para suavizar ráfagas; Policing descarta o remarca el exceso inmediatamente.",
      "Ambos descartan paquetes de forma idéntica.",
      "Policing solo funciona en tráfico saliente y Shaping solo en entrante."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Shaping encola (bufferiza) el exceso introduciendo retardo para evitar pérdidas TCP; Policing descarta o remarca inmediatamente."
  },
  {
    "id": "ccna-servicios-ip-q074",
    "exam": "CCNA",
    "sectionId": "ccna-servicios-ip",
    "section": "Servicios IP",
    "domain": "Servicios IP",
    "number": 74,
    "type": "single",
    "prompt": "¿Qué comando en un router Cisco configura un rango de direcciones IP que el servidor DHCP interno NO debe asignar a los clientes?",
    "options": [
      "ip dhcp pool exclude",
      "ip dhcp excluded-address 192.168.1.1 192.168.1.20",
      "network exclude 192.168.1.1",
      "no ip dhcp assign 192.168.1.1"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El comando global 'ip dhcp excluded-address <inicio> <fin>' reserva direcciones para routers, servidores o impresoras."
  },
  {
    "id": "ccna-servicios-ip-q075",
    "exam": "CCNA",
    "sectionId": "ccna-servicios-ip",
    "section": "Servicios IP",
    "domain": "Servicios IP",
    "number": 75,
    "type": "single",
    "prompt": "¿Qué puerto UDP utiliza el protocolo TFTP para transferir imágenes de IOS o archivos de configuración?",
    "options": [
      "Puerto 21",
      "Puerto 22",
      "Puerto 69",
      "Puerto 161"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "TFTP (Trivial File Transfer Protocol) utiliza el puerto UDP 69 y no proporciona autenticación ni cifrado."
  },
  {
    "id": "ccna-fundamentos-de-seguridad-q076",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-seguridad",
    "section": "Fundamentos de seguridad",
    "domain": "Fundamentos de seguridad",
    "number": 76,
    "type": "single",
    "prompt": "¿Dónde se recomienda aplicar una Lista de Control de Acceso (ACL) estándar IPv4 según las mejores prácticas de Cisco?",
    "options": [
      "Lo más cerca posible del origen del tráfico",
      "Lo más cerca posible del destino del tráfico",
      "Siempre en la interfaz hacia Internet únicamente",
      "Solo en enlaces trunk"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las ACL estándar solo filtran por IP de origen; colocarlas cerca del destino evita bloquear tráfico legítimo hacia otros destinos."
  },
  {
    "id": "ccna-fundamentos-de-seguridad-q077",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-seguridad",
    "section": "Fundamentos de seguridad",
    "domain": "Fundamentos de seguridad",
    "number": 77,
    "type": "single",
    "prompt": "¿Qué máscara wildcard corresponde a la subred 192.168.10.0/24 en una ACL de Cisco IOS?",
    "options": [
      "255.255.255.0",
      "0.0.0.255",
      "0.0.255.255",
      "0.0.0.0"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La máscara wildcard es la inversa bit a bit de la máscara de subred: 255.255.255.255 - 255.255.255.0 = 0.0.0.255."
  },
  {
    "id": "ccna-fundamentos-de-seguridad-q078",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-seguridad",
    "section": "Fundamentos de seguridad",
    "domain": "Fundamentos de seguridad",
    "number": 78,
    "type": "single",
    "prompt": "¿Qué ocurre con un paquete que no coincide con ninguna entrada explícita de una ACL aplicada a una interfaz en Cisco IOS?",
    "options": [
      "Se permite por defecto.",
      "Se descarta debido a la sentencia implícita 'deny any' al final de toda ACL.",
      "Se reenvía al servidor Syslog.",
      "Se solicita confirmación al administrador."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Toda ACL en Cisco IOS termina con un 'deny any' implícito que descarta cualquier paquete no permitido explícitamente."
  },
  {
    "id": "ccna-fundamentos-de-seguridad-q079",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-seguridad",
    "section": "Fundamentos de seguridad",
    "domain": "Fundamentos de seguridad",
    "number": 79,
    "type": "single",
    "prompt": "¿Qué característica de seguridad de Capa 2 en un switch Cisco impide que un atacante conecte un servidor DHCP falso (rogue DHCP server) en un puerto de acceso?",
    "options": [
      "Port Security",
      "DHCP Snooping",
      "Dynamic ARP Inspection (DAI)",
      "Root Guard"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "DHCP Snooping clasifica los puertos en Trusted (hacia servidores DHCP legítimos) y Untrusted (bloquea mensajes DHCP Offer/Ack)."
  },
  {
    "id": "ccna-fundamentos-de-seguridad-q080",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-seguridad",
    "section": "Fundamentos de seguridad",
    "domain": "Fundamentos de seguridad",
    "number": 80,
    "type": "single",
    "prompt": "¿De qué tabla depende Dynamic ARP Inspection (DAI) por defecto para validar que las correspondencias IP-MAC en los paquetes ARP son legítimas?",
    "options": [
      "Tabla de enrutamiento OSPF",
      "Tabla de enlaces de DHCP Snooping (DHCP Snooping Binding Table)",
      "Tabla CDP",
      "Archivo running-config"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "DAI valida los paquetes ARP en puertos untrusted consultando la DHCP Snooping Binding Table (o ACLs ARP estáticas)."
  },
  {
    "id": "ccna-fundamentos-de-seguridad-q081",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-seguridad",
    "section": "Fundamentos de seguridad",
    "domain": "Fundamentos de seguridad",
    "number": 81,
    "type": "single",
    "prompt": "En Cisco Port Security, ¿qué modo de violación es el predeterminado y coloca el puerto en estado err-disabled cuando se supera el número máximo de direcciones MAC?",
    "options": [
      "Protect",
      "Restrict",
      "Shutdown",
      "Discard"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "El modo Shutdown es el predeterminado: apaga el puerto (err-disabled), envía un mensaje Syslog/trap SNMP e incrementa el contador de violaciones."
  },
  {
    "id": "ccna-fundamentos-de-seguridad-q082",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-seguridad",
    "section": "Fundamentos de seguridad",
    "domain": "Fundamentos de seguridad",
    "number": 82,
    "type": "single",
    "prompt": "¿Cuál es la diferencia entre los modos de violación Protect y Restrict en Port Security?",
    "options": [
      "Protect apaga el puerto y Restrict no.",
      "Ambos descartan las tramas no autorizadas manteniendo el puerto activo, pero Restrict además genera mensajes Syslog/SNMP e incrementa el contador de violaciones.",
      "Restrict solo permite 1 MAC y Protect permite 10.",
      "No hay diferencia."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Protect descarta silenciosamente; Restrict descarta y además registra la violación mediante Syslog, SNMP y contador."
  },
  {
    "id": "ccna-fundamentos-de-seguridad-q083",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-seguridad",
    "section": "Fundamentos de seguridad",
    "domain": "Fundamentos de seguridad",
    "number": 83,
    "type": "single",
    "prompt": "¿Qué requisitos son necesarios para habilitar el acceso SSHv2 en un router Cisco IOS?",
    "options": [
      "Solo configurar 'transport input ssh' en line vty.",
      "Configurar hostname, ip domain-name, generar claves RSA ('crypto key generate rsa'), crear usuario local y configurar 'login local' + 'transport input ssh' en line vty.",
      "Habilitar Telnet primero.",
      "Configurar un servidor RADIUS obligatoriamente."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "SSH en IOS requiere un hostname distinto del default, un nombre de dominio, generación de claves criptográficas RSA, credenciales y configuración de líneas VTY."
  },
  {
    "id": "ccna-fundamentos-de-seguridad-q084",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-seguridad",
    "section": "Fundamentos de seguridad",
    "domain": "Fundamentos de seguridad",
    "number": 84,
    "type": "single",
    "prompt": "¿Cuál es la diferencia principal entre TACACS+ y RADIUS en el marco AAA?",
    "options": [
      "TACACS+ usa UDP y cifra solo la contraseña; RADIUS usa TCP y cifra todo el paquete.",
      "TACACS+ usa TCP 49, cifra todo el paquete y separa Autenticación, Autorización y Contabilidad; RADIUS usa UDP 1812/1813 y cifra solo la contraseña.",
      "RADIUS es propietario de Cisco y TACACS+ es un estándar IEEE.",
      "TACACS+ no soporta autorización de comandos individuales."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "TACACS+ (TCP 49) cifra todo el cuerpo del paquete y permite autorización granular por comando; RADIUS (UDP 1812/1813) combina autenticación y autorización."
  },
  {
    "id": "ccna-fundamentos-de-seguridad-q085",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-seguridad",
    "section": "Fundamentos de seguridad",
    "domain": "Fundamentos de seguridad",
    "number": 85,
    "type": "single",
    "prompt": "¿Qué tecnología de autenticación basada en puerto (IEEE 802.1X) exige que un dispositivo cliente (suplicante) se autentique contra un servidor RADIUS antes de que el switch abra el puerto para tráfico de datos?",
    "options": [
      "Port Security",
      "802.1X (Control de acceso a la red basado en puertos)",
      "DAI",
      "BPDU Guard"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "IEEE 802.1X utiliza tres roles: Supplicant (cliente), Authenticator (switch/AP) y Authentication Server (RADIUS)."
  },
  {
    "id": "ccna-fundamentos-de-seguridad-q086",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-seguridad",
    "section": "Fundamentos de seguridad",
    "domain": "Fundamentos de seguridad",
    "number": 86,
    "type": "single",
    "prompt": "¿Cuál es el propósito del comando global 'service password-encryption' en Cisco IOS?",
    "options": [
      "Cifra la contraseña enable secret con SHA-256.",
      "Aplica un cifrado débil tipo 7 a las contraseñas en texto plano almacenadas en el archivo de configuración para evitar que se lean a simple vista.",
      "Activa el cifrado TLS en los puertos Ethernet.",
      "Obliga a los usuarios a cambiar su contraseña cada 90 días."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "'service password-encryption' ofusca (tipo 7) contraseñas de consola/VTY en running-config, evitando lectura casual sobre el hombro."
  },
  {
    "id": "ccna-fundamentos-de-seguridad-q087",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-seguridad",
    "section": "Fundamentos de seguridad",
    "domain": "Fundamentos de seguridad",
    "number": 87,
    "type": "single",
    "prompt": "En una VPN IPsec de sitio a sitio, ¿qué protocolo de la suite IPsec proporciona confidencialidad (cifrado), integridad y autenticación del origen de los datos?",
    "options": [
      "AH (Authentication Header)",
      "ESP (Encapsulating Security Payload)",
      "GRE",
      "L2TP"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "ESP proporciona cifrado (confidencialidad) además de integridad y autenticación; AH no cifra la carga útil."
  },
  {
    "id": "ccna-fundamentos-de-seguridad-q088",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-seguridad",
    "section": "Fundamentos de seguridad",
    "domain": "Fundamentos de seguridad",
    "number": 88,
    "type": "single",
    "prompt": "¿Qué tipo de ataque consiste en que un atacante envía respuestas ARP falsificadas a dos hosts para interceptar el tráfico entre ellos (Man-in-the-Middle)?",
    "options": [
      "DNS Amplification",
      "ARP Spoofing / ARP Poisoning",
      "SQL Injection",
      "SYN Flood"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En ARP Poisoning, el atacante asocia su propia MAC a la IP de la puerta de enlace o de la víctima para interceptar el tráfico."
  },
  {
    "id": "ccna-fundamentos-de-seguridad-q089",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-seguridad",
    "section": "Fundamentos de seguridad",
    "domain": "Fundamentos de seguridad",
    "number": 89,
    "type": "single",
    "prompt": "¿Qué rango numérico identifica a las ACL extendidas numeradas IPv4 en Cisco IOS?",
    "options": [
      "1-99 y 1300-1999",
      "100-199 y 2000-2699",
      "300-399",
      "1000-1099"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "ACL estándar: 1-99 y 1300-1999. ACL extendidas: 100-199 y 2000-2699."
  },
  {
    "id": "ccna-fundamentos-de-seguridad-q090",
    "exam": "CCNA",
    "sectionId": "ccna-fundamentos-de-seguridad",
    "section": "Fundamentos de seguridad",
    "domain": "Fundamentos de seguridad",
    "number": 90,
    "type": "single",
    "prompt": "¿Qué comando en un switch Cisco permite aprender dinámicamente direcciones MAC en un puerto con Port Security y guardarlas automáticamente en la configuración en ejecución (running-config)?",
    "options": [
      "switchport port-security mac-address static",
      "switchport port-security mac-address sticky",
      "switchport port-security dynamic save",
      "mac address-table static"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La opción 'sticky' aprende MACs dinámicamente y las convierte en entradas seguras en el running-config (que luego pueden guardarse en startup-config)."
  },
  {
    "id": "ccna-automatizacion-y-programabilidad-q091",
    "exam": "CCNA",
    "sectionId": "ccna-automatizacion-y-programabilidad",
    "section": "Automatización y programabilidad",
    "domain": "Automatización y programabilidad",
    "number": 91,
    "type": "single",
    "prompt": "En una arquitectura de red definida por software (SDN), ¿qué interfaz comunica el controlador SDN con las aplicaciones de negocio o scripts de automatización superiores?",
    "options": [
      "Southbound API (SBI)",
      "Northbound API (NBI)",
      "East-West API",
      "Console port"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las Northbound APIs (generalmente REST) conectan aplicaciones externas con el controlador; las Southbound APIs (NETCONF, RESTCONF, OpenFlow) conectan el controlador con los dispositivos de red."
  },
  {
    "id": "ccna-automatizacion-y-programabilidad-q092",
    "exam": "CCNA",
    "sectionId": "ccna-automatizacion-y-programabilidad",
    "section": "Automatización y programabilidad",
    "domain": "Automatización y programabilidad",
    "number": 92,
    "type": "single",
    "prompt": "¿Cuál es la diferencia principal entre el plano de control (Control Plane) y el plano de datos (Data Plane) en un dispositivo de red?",
    "options": [
      "El plano de control reenvía paquetes de usuario; el plano de datos ejecuta protocolos de enrutamiento.",
      "El plano de control toma decisiones de enrutamiento/conmutación (OSPF, STP, ARP); el plano de datos reenvía realmente los paquetes de una interfaz a otra.",
      "El plano de datos se gestiona solo por SSH.",
      "No existe diferencia en redes tradicionales."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Control Plane = cerebro (tablas de enrutamiento/MAC); Data Plane = reenvío de paquetes en hardware; Management Plane = SSH/SNMP/APIs."
  },
  {
    "id": "ccna-automatizacion-y-programabilidad-q093",
    "exam": "CCNA",
    "sectionId": "ccna-automatizacion-y-programabilidad",
    "section": "Automatización y programabilidad",
    "domain": "Automatización y programabilidad",
    "number": 93,
    "type": "single",
    "prompt": "¿Qué herramienta de gestión de configuración es sin agente (agentless), utiliza SSH para conectarse a los dispositivos de red y escribe sus tareas en archivos llamados Playbooks en formato YAML?",
    "options": [
      "Puppet",
      "Chef",
      "Ansible",
      "SaltStack con minions"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "Ansible es agentless (opera vía SSH/NETCONF/REST), usa inventarios y Playbooks escritos en YAML."
  },
  {
    "id": "ccna-automatizacion-y-programabilidad-q094",
    "exam": "CCNA",
    "sectionId": "ccna-automatizacion-y-programabilidad",
    "section": "Automatización y programabilidad",
    "domain": "Automatización y programabilidad",
    "number": 94,
    "type": "single",
    "prompt": "En una API REST, ¿qué verbo HTTP se utiliza habitualmente para recuperar información de un recurso sin modificarlo (equivalente a 'Read' en CRUD)?",
    "options": [
      "POST",
      "GET",
      "PUT",
      "DELETE"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Mapeo CRUD en REST: Create = POST, Read = GET, Update/Replace = PUT/PATCH, Delete = DELETE."
  },
  {
    "id": "ccna-automatizacion-y-programabilidad-q095",
    "exam": "CCNA",
    "sectionId": "ccna-automatizacion-y-programabilidad",
    "section": "Automatización y programabilidad",
    "domain": "Automatización y programabilidad",
    "number": 95,
    "type": "single",
    "prompt": "¿Qué código de estado HTTP indica que una solicitud REST API se completó correctamente y se creó un nuevo recurso?",
    "options": [
      "200 OK",
      "201 Created",
      "401 Unauthorized",
      "404 Not Found"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "201 Created confirma que la petición (habitualmente POST) creó un nuevo recurso en el servidor."
  },
  {
    "id": "ccna-automatizacion-y-programabilidad-q096",
    "exam": "CCNA",
    "sectionId": "ccna-automatizacion-y-programabilidad",
    "section": "Automatización y programabilidad",
    "domain": "Automatización y programabilidad",
    "number": 96,
    "type": "single",
    "prompt": "¿Qué formato de serialización de datos representa objetos mediante pares clave-valor entre llaves '{}' y listas ordenadas entre corchetes '[]', y es el más común en APIs REST?",
    "options": [
      "XML",
      "JSON",
      "CSV",
      "INI"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "JSON (JavaScript Object Notation) usa llaves para objetos clave-valor y corchetes para arrays, siendo el estándar de facto en REST."
  },
  {
    "id": "ccna-automatizacion-y-programabilidad-q097",
    "exam": "CCNA",
    "sectionId": "ccna-automatizacion-y-programabilidad",
    "section": "Automatización y programabilidad",
    "domain": "Automatización y programabilidad",
    "number": 97,
    "type": "single",
    "prompt": "¿Qué controlador de Cisco gestiona redes de campus empresariales bajo el enfoque Intent-Based Networking (IBN), automatizando el aprovisionamiento, garantía (Assurance) y SD-Access?",
    "options": [
      "Cisco ACI APIC",
      "Cisco Catalyst Center (anteriormente Cisco DNA Center)",
      "Cisco vManage",
      "Cisco Prime únicamente"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Cisco Catalyst Center (antes DNA Center) es el controlador central de SD-Access y redes de campus empresariales."
  },
  {
    "id": "ccna-automatizacion-y-programabilidad-q098",
    "exam": "CCNA",
    "sectionId": "ccna-automatizacion-y-programabilidad",
    "section": "Automatización y programabilidad",
    "domain": "Automatización y programabilidad",
    "number": 98,
    "type": "single",
    "prompt": "¿Qué protocolo de gestión de red utiliza el puerto TCP 830 sobre SSH y codifica los datos de configuración en XML según modelos YANG?",
    "options": [
      "RESTCONF",
      "NETCONF",
      "SNMPv3",
      "Telnet"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "NETCONF opera sobre SSH (puerto TCP 830) usando XML y modelos de datos YANG; RESTCONF usa HTTPS y JSON/XML."
  },
  {
    "id": "ccna-automatizacion-y-programabilidad-q099",
    "exam": "CCNA",
    "sectionId": "ccna-automatizacion-y-programabilidad",
    "section": "Automatización y programabilidad",
    "domain": "Automatización y programabilidad",
    "number": 99,
    "type": "single",
    "prompt": "¿Qué característica diferencia a Puppet y Chef de Ansible en su modelo de despliegue habitual?",
    "options": [
      "Puppet y Chef suelen requerir agentes instalados en los nodos gestionados y operan con modelo Pull; Ansible es agentless y usa modelo Push.",
      "Puppet y Chef usan YAML exclusivamente y Ansible usa Ruby.",
      "Ansible requiere un servidor maestro complejo y agentes en cada switch.",
      "Puppet y Chef no soportan idempotencia."
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Puppet y Chef utilizan tradicionalmente agentes y modelo Pull (en Ruby/DSL), mientras que Ansible es sin agente (Push sobre SSH/API)."
  },
  {
    "id": "ccna-automatizacion-y-programabilidad-q100",
    "exam": "CCNA",
    "sectionId": "ccna-automatizacion-y-programabilidad",
    "section": "Automatización y programabilidad",
    "domain": "Automatización y programabilidad",
    "number": 100,
    "type": "single",
    "prompt": "En una arquitectura Cisco SD-Access, ¿qué dos planos forman la red física subyacente y la red lógica superpuesta respectivamente?",
    "options": [
      "Underlay (infraestructura física enrutada con IS-IS/OSPF) y Overlay (túneles VXLAN + plano de control LISP)",
      "Spine y DMZ",
      "VLAN y STP",
      "MPLS y RIP"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "SD-Access separa el Underlay (conectividad IP física) del Overlay (fabric virtual basado en VXLAN para datos, LISP para control y Cisco TrustSec/SGT para políticas)."
  }
];

export const AZ900_PRACTICE_SECTIONS: PracticeSectionMeta[] = [
  {
    "id": "az-900-conceptos-de-la-nube",
    "exam": "AZ-900",
    "title": "Conceptos de la nube",
    "questionCount": 25
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure",
    "exam": "AZ-900",
    "title": "Arquitectura y servicios de Azure",
    "questionCount": 40
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure",
    "exam": "AZ-900",
    "title": "Administración y gobernanza de Azure",
    "questionCount": 35
  }
];

export const AZ900_PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    "id": "az-900-conceptos-de-la-nube-q001",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 1,
    "type": "single",
    "prompt": "¿Qué modelo de responsabilidad compartida en la nube asigna al proveedor la mayor cantidad de responsabilidades (hardware, red, sistema operativo, runtime y aplicación), dejando al cliente los datos, cuentas y dispositivos?",
    "options": [
      "IaaS",
      "PaaS",
      "SaaS (Software as a Service)",
      "On-premises"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "En SaaS (como Microsoft 365), el proveedor administra casi toda la pila tecnológica; el cliente siempre conserva la responsabilidad de sus datos, identidades y dispositivos."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q002",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 2,
    "type": "single",
    "prompt": "En el modelo de responsabilidad compartida de Microsoft Azure, ¿qué elemento es SIEMPRE responsabilidad del cliente independientemente de si utiliza IaaS, PaaS o SaaS?",
    "options": [
      "Seguridad física del centro de datos",
      "Información y datos, dispositivos, y cuentas e identidades",
      "Sistema operativo del servidor",
      "Red física subyacente"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En cualquier modelo de nube (IaaS, PaaS, SaaS), los datos, los endpoints y las identidades/cuentas son siempre responsabilidad del cliente."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q003",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 3,
    "type": "single",
    "prompt": "¿Cómo se denomina el modelo de gasto en la nube en el que pagas únicamente por los recursos informáticos que consumes de forma mensual sin inversión inicial en hardware?",
    "options": [
      "Gasto de capital (CapEx)",
      "Gasto operativo (OpEx)",
      "Coste fijo amortizado",
      "Licenciamiento perpetuo"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El modelo de nube basada en consumo convierte gastos de capital iniciales (CapEx) en gastos operativos variables (OpEx)."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q004",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 4,
    "type": "single",
    "prompt": "¿Qué concepto de computación en la nube describe la capacidad de añadir o reducir recursos automáticamente en respuesta a cambios repentinos en la demanda?",
    "options": [
      "Alta disponibilidad",
      "Elasticidad (Elasticity)",
      "Recuperación ante desastres",
      "Soberanía de datos"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La elasticidad permite expandir o contraer recursos dinámicamente según la carga real."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q005",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 5,
    "type": "single",
    "prompt": "¿Cuál es la diferencia entre escalado vertical (Scale Up) y escalado horizontal (Scale Out)?",
    "options": [
      "Escalado vertical añade más instancias; escalado horizontal añade más CPU/RAM a una misma instancia.",
      "Escalado vertical añade más CPU o RAM a un recurso existente; escalado horizontal añade más instancias del recurso.",
      "Ambos significan lo mismo.",
      "El escalado vertical solo existe en SaaS."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Scale Up/Down = aumentar/reducir potencia de una VM; Scale Out/In = añadir/quitar número de instancias."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q006",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 6,
    "type": "single",
    "prompt": "¿Qué modelo de nube combina recursos alojados en un centro de datos local privado con servicios de una nube pública como Microsoft Azure?",
    "options": [
      "Nube pública",
      "Nube privada",
      "Nube híbrida (Hybrid Cloud)",
      "Nube comunitaria"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "La nube híbrida interconecta infraestructura on-premises con nube pública para aprovechar las ventajas de ambos entornos."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q007",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 7,
    "type": "single",
    "prompt": "¿Qué categoría de servicio en la nube corresponde a Azure Virtual Machines?",
    "options": [
      "SaaS",
      "PaaS",
      "IaaS (Infrastructure as a Service)",
      "Serverless"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "Azure Virtual Machines ofrece infraestructura virtualizada bajo demanda (IaaS), donde el cliente administra el SO invitado."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q008",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 8,
    "type": "single",
    "prompt": "¿Qué categoría de servicio en la nube corresponde a Azure App Service y Azure SQL Database, donde el cliente despliega su código o datos sin gestionar ni parchear el sistema operativo?",
    "options": [
      "IaaS",
      "PaaS (Platform as a Service)",
      "SaaS",
      "On-premises"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "PaaS proporciona un entorno administrado de desarrollo y ejecución sin carga de mantenimiento del sistema operativo."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q009",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 9,
    "type": "single",
    "prompt": "¿Qué ventaja de la nube permite que tus aplicaciones sigan funcionando sin interrupciones perceptibles aunque falle un servidor o componente físico?",
    "options": [
      "Baja latencia",
      "Alta disponibilidad (High Availability) y tolerancia a fallos",
      "CapEx",
      "Agilidad de desarrollo únicamente"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La alta disponibilidad asegura el máximo tiempo de actividad mediante redundancia y tolerancia a fallos."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q010",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 10,
    "type": "single",
    "prompt": "¿Qué término describe la computación en la nube donde el código se ejecuta solo en respuesta a eventos (como Azure Functions) y no pagas por tiempo de inactividad?",
    "options": [
      "IaaS dedicada",
      "Computación sin servidor (Serverless)",
      "Nube privada",
      "Host dedicado"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Serverless abstrae por completo los servidores, escala automáticamente y factura únicamente por el tiempo de ejecución real."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q011",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 11,
    "type": "single",
    "prompt": "¿Cuál es la principal ventaja de una nube privada frente a una nube pública?",
    "options": [
      "Menor coste inicial de hardware",
      "Control total sobre el hardware, la seguridad física y el cumplimiento en entornos altamente regulados",
      "Escalabilidad global instantánea",
      "Cero mantenimiento de hardware"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Una nube privada ofrece control completo y aislamiento dedicado, aunque con mayor coste de capital y mantenimiento."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q012",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 12,
    "type": "single",
    "prompt": "¿Qué significa el concepto de 'economías de escala' en proveedores de nube pública como Microsoft?",
    "options": [
      "Que solo las grandes empresas pueden usar Azure.",
      "Que el proveedor puede comprar hardware y energía a gran volumen y trasladar esos ahorros en precios más bajos a los clientes.",
      "Que todos los servicios cuestan lo mismo en todas las regiones.",
      "Que los costes aumentan exponencialmente al escalar."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las economías de escala permiten a los hiperescaladores operar de forma más eficiente y ofrecer precios competitivos por unidad."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q013",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 13,
    "type": "single",
    "prompt": "¿Qué ventaja de la nube permite implementar aplicaciones en múltiples regiones del mundo en cuestión de minutos para acercarlas a los usuarios finales?",
    "options": [
      "Alcance global (Global Reach)",
      "Seguridad física",
      "Gasto de capital",
      "Virtualización local"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "El alcance global de la red de centros de datos de Azure permite desplegar servicios cerca de los clientes reduciendo la latencia."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q014",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 14,
    "type": "single",
    "prompt": "¿Qué modelo de nube utilizan las organizaciones que despliegan cargas de trabajo en dos o más proveedores de nube pública distintos (por ejemplo, Azure y AWS)?",
    "options": [
      "Nube privada",
      "Multinube (Multicloud)",
      "Nube comunitaria",
      "Nube local"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Multicloud implica utilizar múltiples proveedores de nube pública para aprovechar capacidades específicas o evitar dependencia de un único proveedor."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q015",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 15,
    "type": "single",
    "prompt": "¿Qué plataforma de Microsoft permite gestionar y gobernar servidores Windows/Linux locales, clústeres Kubernetes y entornos multinube (AWS/GCP) desde el plano de control de Azure?",
    "options": [
      "Azure Bastion",
      "Azure Arc",
      "Azure DevOps",
      "Azure Migrate"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Arc extiende el plano de control y gobernanza de Azure (RBAC, Policy, Monitor) a servidores y clústeres fuera de Azure."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q016",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 16,
    "type": "single",
    "prompt": "En un entorno IaaS, ¿quién es responsable de aplicar los parches de seguridad al sistema operativo de una máquina virtual?",
    "options": [
      "Microsoft Azure",
      "El cliente",
      "El fabricante del procesador",
      "Nadie, es automático siempre"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En IaaS el cliente gestiona el sistema operativo invitado, sus parches y el software instalado."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q017",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 17,
    "type": "single",
    "prompt": "¿Qué beneficio describe la capacidad de probar, desplegar y retirar rápidamente nuevos recursos de TI en minutos en lugar de semanas de compra de hardware?",
    "options": [
      "Agilidad (Agility)",
      "Durabilidad",
      "Cumplimiento normativo",
      "Georredundancia"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "La agilidad en la nube acelera la innovación al aprovisionar y liberar recursos en minutos."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q018",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 18,
    "type": "single",
    "prompt": "¿Qué característica de la nube garantiza que puedas estimar tus costes y rendimiento con precisión gracias a precios transparentes y herramientas de seguimiento?",
    "options": [
      "Previsibilidad (Predictability)",
      "Elasticidad",
      "Aislamiento físico",
      "Inmutabilidad"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "La previsibilidad (en costes y rendimiento) ayuda a planificar presupuestos y capacidad operativa en la nube."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q019",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 19,
    "type": "single",
    "prompt": "¿Cuál de los siguientes es un ejemplo claro de Software como Servicio (SaaS)?",
    "options": [
      "Azure Virtual Machines",
      "Microsoft 365 (Exchange Online, Teams, SharePoint)",
      "Azure Virtual Network",
      "Azure Kubernetes Service"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Microsoft 365 es un servicio SaaS listo para usar directamente por los usuarios finales."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q020",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 20,
    "type": "single",
    "prompt": "¿Qué servicio de Microsoft permite ejecutar infraestructura de Azure físicamente dentro de tu propio centro de datos local para escenarios desconectados o de baja latencia?",
    "options": [
      "Azure Local / Azure Stack",
      "Azure DNS",
      "Azure Front Door",
      "Azure Sentinel"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Azure Stack (HCI / Hub / Edge / Azure Local) lleva los servicios y el plano de gestión de Azure al centro de datos del cliente."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q021",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 21,
    "type": "single",
    "prompt": "¿Por qué se considera que la nube ofrece mayor 'recuperación ante desastres' (Disaster Recovery) frente a un único centro de datos local?",
    "options": [
      "Porque los servidores en la nube nunca fallan.",
      "Porque permite replicar datos y servicios a regiones geográficamente distantes con copias automatizadas y conmutación por error bajo demanda.",
      "Porque no requiere copias de seguridad.",
      "Porque elimina el uso de Internet."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La nube facilita la replicación geográfica y pruebas de DR sin mantener un segundo centro de datos físico propio."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q022",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 22,
    "type": "single",
    "prompt": "En un servicio PaaS como Azure App Service, ¿quién es responsable de mantener y actualizar el hardware físico y el sistema operativo del servidor web?",
    "options": [
      "El cliente",
      "Microsoft",
      "Un tercero externo",
      "El proveedor de Internet del cliente"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En PaaS, Microsoft administra hardware físico, virtualización y sistema operativo subyacente."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q023",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 23,
    "type": "single",
    "prompt": "¿Cuál de los siguientes gastos se clasifica como CapEx (Gasto de capital)?",
    "options": [
      "Suscripción mensual a Microsoft 365",
      "Compra de servidores físicos propios para un centro de datos local",
      "Pago por hora de una máquina virtual en Azure",
      "Pago por GB almacenado en Azure Blob Storage"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Comprar activos físicos con inversión inicial que se amortizan a lo largo del tiempo es CapEx."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q024",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 24,
    "type": "single",
    "prompt": "¿Qué diferencia hay entre escalabilidad (Scalability) y elasticidad (Elasticity)?",
    "options": [
      "Escalabilidad es la capacidad de aumentar o disminuir recursos para adaptarse a la demanda; elasticidad es hacerlo de forma automática y dinámica según los picos de carga.",
      "Son términos opuestos.",
      "La escalabilidad solo reduce costes.",
      "La elasticidad es siempre manual."
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "La escalabilidad es la capacidad de crecer o decrecer; la elasticidad añade la automatización dinámica ante fluctuaciones."
  },
  {
    "id": "az-900-conceptos-de-la-nube-q025",
    "exam": "AZ-900",
    "sectionId": "az-900-conceptos-de-la-nube",
    "section": "Conceptos de la nube",
    "domain": "Conceptos de la nube",
    "number": 25,
    "type": "single",
    "prompt": "¿Qué ventaja de la nube ayuda a reducir el riesgo de quedarse sin capacidad o de comprar servidores sobredimensionados que permanecen ociosos la mayor parte del año?",
    "options": [
      "Modelo basado en consumo (Pay-as-you-go)",
      "Bloqueo de recursos",
      "Aislamiento de red",
      "Cifrado en tránsito"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "El modelo basado en consumo permite pagar solo por lo que se usa en cada momento, evitando sobredimensionamiento."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q026",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 26,
    "type": "single",
    "prompt": "¿Qué son las Zonas de Disponibilidad (Availability Zones) en Microsoft Azure?",
    "options": [
      "Regiones en distintos continentes.",
      "Centros de datos físicamente separados dentro de una misma región de Azure, cada uno con alimentación, refrigeración y red independientes.",
      "Grupos de recursos lógicos.",
      "Subredes dentro de una VNet."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las Availability Zones son ubicaciones físicas aisladas (mínimo 3 en regiones compatibles) que protegen contra fallos de centro de datos."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q027",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 27,
    "type": "single",
    "prompt": "¿Qué es un par de regiones (Region Pair) en Azure?",
    "options": [
      "Dos regiones dentro de la misma geografía separadas al menos por ~480 km (300 millas) para replicación geográfica y actualizaciones escalonadas.",
      "Dos zonas de disponibilidad contiguas.",
      "Dos suscripciones de la misma empresa.",
      "Dos cuentas de almacenamiento en el mismo grupo de recursos."
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Los pares de regiones (por ejemplo, West Europe y North Europe) se utilizan para redundancia geográfica (GRS) y despliegues seguros de mantenimiento."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q028",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 28,
    "type": "single",
    "prompt": "¿Cuál es la jerarquía organizativa correcta de Azure desde el nivel más alto hasta el más bajo?",
    "options": [
      "Suscripción -> Grupo de administración -> Grupo de recursos -> Recurso",
      "Grupo de administración -> Suscripción -> Grupo de recursos -> Recurso",
      "Grupo de recursos -> Suscripción -> Grupo de administración -> Recurso",
      "Recurso -> Grupo de recursos -> Suscripción -> Grupo de administración"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La jerarquía de ámbitos de Azure es: Management Groups -> Subscriptions -> Resource Groups -> Resources."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q029",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 29,
    "type": "single",
    "prompt": "¿Cuál de las siguientes afirmaciones sobre los Grupos de Recursos (Resource Groups) en Azure es cierta?",
    "options": [
      "Un recurso puede pertenecer a dos grupos de recursos al mismo tiempo.",
      "Un grupo de recursos puede contener recursos ubicados en diferentes regiones de Azure.",
      "Los grupos de recursos se pueden anidar unos dentro de otros.",
      "Eliminar un grupo de recursos conserva los recursos que contiene."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un grupo de recursos es un contenedor lógico que puede albergar recursos de múltiples regiones; cada recurso pertenece a un solo RG y borrar el RG borra todo su contenido."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q030",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 30,
    "type": "single",
    "prompt": "¿Qué servicio de Azure proporciona un servicio administrado de escritorios y aplicaciones Windows virtuales en la nube (VDI) con soporte para Windows 11 multisesión?",
    "options": [
      "Azure Bastion",
      "Azure Virtual Desktop (AVD)",
      "Azure App Service",
      "Azure Container Instances"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Virtual Desktop (AVD) ofrece escritorios virtuales Windows 10/11 multisesión escalables y administrados en Azure."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q031",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 31,
    "type": "single",
    "prompt": "¿Qué servicio de proceso de Azure permite ejecutar código orientado a eventos sin administrar servidores ni infraestructura, ideal para pequeñas tareas reactivas?",
    "options": [
      "Azure Virtual Machines",
      "Azure Functions",
      "Azure Dedicated Host",
      "Azure VMware Solution"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Functions es el servicio serverless (FaaS) de Azure para ejecutar código disparado por eventos HTTP, temporizadores o colas."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q032",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 32,
    "type": "single",
    "prompt": "¿Qué servicio de Azure permite crear redes privadas aisladas en la nube donde las máquinas virtuales y servicios se comunican de forma segura?",
    "options": [
      "Azure DNS",
      "Azure Virtual Network (VNet)",
      "Azure CDN",
      "Azure Traffic Manager"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Virtual Network (VNet) es el bloque fundamental de redes privadas en Azure."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q033",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 33,
    "type": "single",
    "prompt": "¿Qué servicio de red de Azure proporciona una conexión privada dedicada entre tu centro de datos local y los centros de datos de Microsoft sin pasar por la Internet pública?",
    "options": [
      "Azure VPN Gateway",
      "Azure ExpressRoute",
      "Azure Bastion",
      "VNet Peering"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "ExpressRoute establece conexiones privadas de alta velocidad y baja latencia a través de un proveedor de conectividad."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q034",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 34,
    "type": "single",
    "prompt": "¿Qué servicio de almacenamiento de Azure está optimizado para almacenar grandes cantidades de datos no estructurados como imágenes, vídeos, backups y archivos de registro?",
    "options": [
      "Azure Queue Storage",
      "Azure Blob Storage",
      "Azure Table Storage",
      "Azure Disk Storage"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Blob Storage es almacenamiento de objetos masivamente escalable para datos no estructurados."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q035",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 35,
    "type": "single",
    "prompt": "¿Qué servicio de almacenamiento de Azure ofrece recursos compartidos de archivos totalmente administrados accesibles mediante los protocolos estándar SMB y NFS?",
    "options": [
      "Azure Blob Storage",
      "Azure Files",
      "Azure Queue Storage",
      "Azure Cosmos DB"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Files proporciona carpetas compartidas en la nube montables por SMB o NFS desde Windows, Linux y macOS."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q036",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 36,
    "type": "single",
    "prompt": "¿Qué servicio de almacenamiento de Azure se utiliza para almacenar grandes cantidades de mensajes pequeños (hasta 64 KB) para desacoplar componentes de aplicaciones de forma asíncrona?",
    "options": [
      "Azure Table Storage",
      "Azure Queue Storage",
      "Azure Disk Storage",
      "Azure Files"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Queue Storage proporciona colas de mensajes simples y escalables para desacoplar servicios."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q037",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 37,
    "type": "single",
    "prompt": "¿Cuál es el nivel de acceso de Azure Blob Storage más económico para datos que rara vez se consultan y pueden esperar varias horas para ser recuperados (rehidratados)?",
    "options": [
      "Hot",
      "Cool",
      "Cold",
      "Archive"
    ],
    "correctAnswers": [
      "3"
    ],
    "correctLetters": [
      "D"
    ],
    "explanation": "El nivel Archive ofrece el menor coste de almacenamiento (offline) con retención mínima de 180 días y recuperación en horas."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q038",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 38,
    "type": "single",
    "prompt": "¿Qué opción de redundancia de Azure Storage mantiene tres copias de tus datos dentro de un único centro de datos en la región primaria, siendo la opción de menor coste?",
    "options": [
      "LRS (Locally Redundant Storage)",
      "ZRS (Zone-Redundant Storage)",
      "GRS (Geo-Redundant Storage)",
      "GZRS"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "LRS guarda 3 copias síncronas dentro de una única ubicación física en la región primaria."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q039",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 39,
    "type": "single",
    "prompt": "¿Qué herramienta gráfica gratuita de escritorio (disponible para Windows, macOS y Linux) te permite explorar, subir y descargar archivos en Azure Blob Storage, Files, Queues y Tables?",
    "options": [
      "AzCopy",
      "Azure Storage Explorer",
      "Azure Data Box",
      "Azure Migrate"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Storage Explorer es la aplicación gráfica multiplataforma para gestionar datos en cuentas de Azure Storage."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q040",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 40,
    "type": "single",
    "prompt": "¿Qué servicio de base de datos relacional PaaS de Azure está basado en el motor de Microsoft SQL Server, siempre actualizado y sin necesidad de administrar hardware ni SO?",
    "options": [
      "Azure Cosmos DB",
      "Azure SQL Database",
      "Azure Table Storage",
      "Azure Cache for Redis"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure SQL Database es una base de datos relacional PaaS totalmente administrada basada en el motor SQL Server."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q041",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 41,
    "type": "single",
    "prompt": "¿Qué servicio de base de datos NoSQL distribuido globalmente y multimodelo de Azure ofrece latencias de un solo dígito de milisegundo y soporte para APIs como NoSQL, MongoDB, Cassandra y Gremlin?",
    "options": [
      "Azure SQL Managed Instance",
      "Azure Cosmos DB",
      "Azure Database for PostgreSQL",
      "Azure Synapse Analytics"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Cosmos DB es la base de datos NoSQL global, elástica y multimodelo de Azure."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q042",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 42,
    "type": "single",
    "prompt": "¿Qué servicio de identidad basado en la nube de Microsoft (anteriormente Azure Active Directory) proporciona autenticación, inicio de sesión único (SSO) y autenticación multifactor (MFA)?",
    "options": [
      "Active Directory Domain Services (AD DS)",
      "Microsoft Entra ID",
      "Azure Key Vault",
      "Azure Sentinel"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Microsoft Entra ID es el servicio principal de gestión de identidades y accesos (IAM) en la nube de Microsoft."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q043",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 43,
    "type": "single",
    "prompt": "¿Qué servicio de seguridad en la nube de Azure proporciona administración centralizada de posturas de seguridad (CSPM) y protección contra amenazas para cargas de trabajo en Azure, híbridas y multinube?",
    "options": [
      "Azure Policy",
      "Microsoft Defender for Cloud",
      "Azure Monitor",
      "Azure Advisor"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Microsoft Defender for Cloud evalúa la postura de seguridad (Secure Score) y protege servidores, contenedores, almacenamiento y bases de datos."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q044",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 44,
    "type": "single",
    "prompt": "¿Qué servicio nativo de la nube en Azure actúa como SIEM y SOAR inteligente para recopilar datos de toda la empresa, detectar amenazas con IA y automatizar la respuesta a incidentes?",
    "options": [
      "Microsoft Defender for Cloud",
      "Microsoft Sentinel",
      "Azure Firewall",
      "Azure DDoS Protection"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Microsoft Sentinel es la solución SIEM/SOAR escalable y nativa de la nube de Microsoft."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q045",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 45,
    "type": "single",
    "prompt": "¿Qué servicio de Azure permite almacenar de forma centralizada y segura secretos, contraseñas, claves criptográficas y certificados TLS?",
    "options": [
      "Azure Storage Account",
      "Azure Key Vault",
      "Microsoft Entra ID únicamente",
      "Azure Policy"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Key Vault protege claves, secretos y certificados respaldados por HSM."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q046",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 46,
    "type": "single",
    "prompt": "¿Qué función de Microsoft Entra ID evalúa señales como usuario, ubicación, dispositivo y riesgo en tiempo real para decidir si permitir acceso, exigir MFA o bloquear el inicio de sesión?",
    "options": [
      "RBAC",
      "Acceso Condicional (Conditional Access)",
      "Bloqueos de recursos",
      "Azure Policy"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Conditional Access aplica políticas 'si-entonces' para controlar el acceso a aplicaciones según el contexto de seguridad."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q047",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 47,
    "type": "single",
    "prompt": "¿Cuál es el principio de seguridad conocido como 'Defensa en profundidad' (Defense in Depth)?",
    "options": [
      "Usar una única contraseña muy larga en el perímetro.",
      "Aplicar múltiples capas independientes de controles de seguridad (física, identidad, perímetro, red, cómputo, aplicación y datos) para que si una falla, las demás protejan los activos.",
      "Desconectar todos los servidores de Internet.",
      "Confiar solo en el antivirus."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La defensa en profundidad ralentiza y frena ataques mediante controles superpuestos en capas."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q048",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 48,
    "type": "single",
    "prompt": "¿Qué servicio de Azure te permite evaluar, planificar y migrar servidores locales, bases de datos y aplicaciones web hacia Microsoft Azure desde un único centro?",
    "options": [
      "Azure Data Box",
      "Azure Migrate",
      "Azure File Sync",
      "Azure Arc"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Migrate ofrece descubrimiento, evaluación de costes/compatibilidad y herramientas de migración hacia Azure."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q049",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 49,
    "type": "single",
    "prompt": "¿Qué servicio de Azure permite crear flujos de trabajo automatizados sin código o con poco código para integrar aplicaciones, datos y servicios mediante conectores visuales?",
    "options": [
      "Azure Functions",
      "Azure Logic Apps",
      "Azure Batch",
      "Azure Container Apps"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Logic Apps diseña flujos de integración visualmente usando cientos de conectores preconstruidos."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q050",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 50,
    "type": "single",
    "prompt": "¿Qué servicio de Azure permite alojar y gestionar tus dominios DNS públicos utilizando la red global de servidores de nombres de Microsoft?",
    "options": [
      "Azure Virtual Network",
      "Azure DNS",
      "Azure VPN Gateway",
      "Azure Bastion"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure DNS proporciona alojamiento DNS ultrarrápido y de alta disponibilidad sobre la red global Anycast de Microsoft."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q051",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 51,
    "type": "single",
    "prompt": "¿Qué servicio de Azure protege las aplicaciones en Azure frente a ataques volumétricos y de protocolo de denegación de servicio distribuido (DDoS)?",
    "options": [
      "Azure Bastion",
      "Azure DDoS Protection",
      "Azure Key Vault",
      "Azure Advisor"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure DDoS Protection (incluyendo protección básica automática y niveles IP/Network Protection) mitiga ataques DDoS."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q052",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 52,
    "type": "single",
    "prompt": "¿Cuál es el propósito principal de un Grupo de Seguridad de Red (NSG) en Azure?",
    "options": [
      "Encriptar discos de máquinas virtuales",
      "Filtrar el tráfico de red entrante y saliente hacia y desde recursos de Azure en una VNet mediante reglas por IP, puerto y protocolo",
      "Equilibrar carga HTTP globalmente",
      "Traducir nombres DNS"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un NSG actúa como cortafuegos básico de capa 3/4 en subredes e interfaces de red."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q053",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 53,
    "type": "single",
    "prompt": "¿Qué servicio de Azure permite conectar dos redes virtuales (VNets) directamente a través de la red troncal privada de Microsoft sin usar puertas de enlace VPN?",
    "options": [
      "Azure ExpressRoute",
      "VNet Peering (Emparejamiento de redes virtuales)",
      "Azure Bastion",
      "Azure Front Door"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "VNet Peering interconecta VNets con baja latencia y alto ancho de banda por la red interna de Microsoft."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q054",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 54,
    "type": "single",
    "prompt": "¿Qué servicio de Azure ofrece un clúster Kubernetes totalmente administrado para orquestar aplicaciones en contenedores a gran escala?",
    "options": [
      "Azure Container Instances (ACI)",
      "Azure Kubernetes Service (AKS)",
      "Azure App Service",
      "Azure Functions"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AKS gestiona el plano de control de Kubernetes, actualizaciones, escalado e integración con Azure."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q055",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 55,
    "type": "single",
    "prompt": "¿Qué servicio de Azure permite ejecutar trabajos de computación paralela y HPC a gran escala (decenas o miles de VMs) de forma programada sin gestionar clústeres manualmente?",
    "options": [
      "Azure Logic Apps",
      "Azure Batch",
      "Azure App Service",
      "Azure Bastion"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Batch aprovisiona y administra automáticamente pools de VMs para procesamiento paralelo por lotes."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q056",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 56,
    "type": "single",
    "prompt": "¿Qué servicio de Azure actúa como un punto de entrada privado en tu VNet para acceder a servicios PaaS (como Azure Storage o Azure SQL) mediante una IP privada?",
    "options": [
      "Azure Public IP",
      "Azure Private Link (Private Endpoint)",
      "Azure Load Balancer público",
      "Azure DNS público"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Private Link elimina la exposición a Internet asignando una IP privada de tu VNet a servicios PaaS."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q057",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 57,
    "type": "single",
    "prompt": "¿Qué característica de Microsoft Entra ID permite iniciar sesión en múltiples aplicaciones utilizando un único conjunto de credenciales?",
    "options": [
      "MFA",
      "Inicio de sesión único (Single Sign-On - SSO)",
      "RBAC",
      "SSPR"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "SSO mejora la experiencia de usuario y reduce la fatiga de contraseñas al autenticarse una sola vez."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q058",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 58,
    "type": "single",
    "prompt": "¿Qué servicio de Azure permite almacenar y consultar datos semiestructurados de tipo clave-valor (NoSQL simple) dentro de una cuenta de Azure Storage?",
    "options": [
      "Azure Blob Storage",
      "Azure Table Storage",
      "Azure Files",
      "Azure Disk Storage"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Table Storage almacena grandes volúmenes de datos estructurados sin esquema (clave-valor)."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q059",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 59,
    "type": "single",
    "prompt": "¿Cuál es el propósito de Azure Content Delivery Network (CDN) / Azure Front Door?",
    "options": [
      "Hacer copias de seguridad de bases de datos SQL",
      "Almacenar en caché y distribuir contenido web lo más cerca posible de los usuarios globales para minimizar la latencia",
      "Gestionar usuarios de Entra ID",
      "Ejecutar máquinas virtuales Windows"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las CDN distribuyen contenido desde puntos de presencia (PoP) cercanos al usuario final acelerando la carga."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q060",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 60,
    "type": "single",
    "prompt": "¿Qué servicio de Azure proporciona un entorno de ejecución totalmente administrado para aplicaciones web, APIs REST y backends móviles con soporte para .NET, Java, Node.js, Python y PHP?",
    "options": [
      "Azure Virtual Machines",
      "Azure App Service",
      "Azure Storage",
      "Azure Firewall"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure App Service es la plataforma PaaS principal de Azure para alojar aplicaciones web y APIs."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q061",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 61,
    "type": "single",
    "prompt": "¿Qué servicio de Azure permite sincronizar un servidor de archivos Windows Server local con un recurso compartido de Azure Files para centralizar archivos y usar niveles en la nube (Cloud Tiering)?",
    "options": [
      "AzCopy",
      "Azure File Sync",
      "Azure Data Box",
      "Azure Backup"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure File Sync convierte un servidor Windows local en una caché rápida de Azure Files."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q062",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 62,
    "type": "single",
    "prompt": "¿Qué servicio de mensajería de Azure está diseñado para enrutar eventos reactivos (como la creación de un blob en S3/Blob Storage) hacia suscriptores como Azure Functions o Logic Apps a escala masiva?",
    "options": [
      "Azure Queue Storage",
      "Azure Event Grid",
      "Azure VPN Gateway",
      "Azure Bastion"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Event Grid es un agente de enrutamiento de eventos serverless basado en publicación-suscripción."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q063",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 63,
    "type": "single",
    "prompt": "¿Qué es un inquilino (Tenant) en Microsoft Entra ID?",
    "options": [
      "Una máquina virtual individual.",
      "Una instancia dedicada y de confianza de Microsoft Entra ID que representa a una organización.",
      "Un centro de datos físico de Microsoft.",
      "Una tabla de rutas de red."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un Tenant de Microsoft Entra ID contiene los usuarios, grupos y aplicaciones de una organización y puede tener asociadas múltiples suscripciones de Azure."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q064",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 64,
    "type": "single",
    "prompt": "¿Qué tecnología de autenticación sin contraseña de Microsoft permite a los usuarios iniciar sesión en sus dispositivos Windows y en la nube usando biometría (huella o rostro) o un PIN vinculado al dispositivo?",
    "options": [
      "NTLM",
      "Windows Hello para Empresas (Windows Hello for Business)",
      "Autenticación básica",
      "Kerberos v4"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Windows Hello for Business sustituye las contraseñas por autenticación asimétrica fuerte vinculada al dispositivo y biometría/PIN."
  },
  {
    "id": "az-900-arquitectura-y-servicios-de-azure-q065",
    "exam": "AZ-900",
    "sectionId": "az-900-arquitectura-y-servicios-de-azure",
    "section": "Arquitectura y servicios de Azure",
    "domain": "Arquitectura y servicios de Azure",
    "number": 65,
    "type": "single",
    "prompt": "¿Qué tipo de disco de Azure proporciona almacenamiento en bloque persistente para máquinas virtuales de Azure?",
    "options": [
      "Azure Blob Storage",
      "Azure Managed Disks (Azure Disk Storage)",
      "Azure Queue Storage",
      "Azure Files"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Managed Disks ofrece volúmenes de almacenamiento en bloque (Ultra Disk, Premium SSD, Standard SSD, Standard HDD) para VMs."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q066",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 66,
    "type": "single",
    "prompt": "¿Qué factores principales influyen en el coste de los recursos en Microsoft Azure?",
    "options": [
      "Solo el número de usuarios de Entra ID.",
      "El tipo de recurso, la capacidad/consumo, la región de Azure, el tipo de suscripción y el ancho de banda saliente.",
      "Únicamente el tráfico entrante desde Internet.",
      "El color de la interfaz del portal de Azure."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El precio en Azure depende del tipo/SKU de recurso, el consumo, la ubicación (región), la redundancia y la transferencia de datos saliente."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q067",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 67,
    "type": "single",
    "prompt": "¿Qué herramienta web gratuita de Microsoft permite comparar el coste de ejecutar tu infraestructura en un centro de datos local frente a migrarla a Microsoft Azure durante 3 o 5 años?",
    "options": [
      "Azure Pricing Calculator",
      "Calculadora de TCO (Total Cost of Ownership Calculator)",
      "Azure Advisor",
      "Azure Monitor"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La Calculadora de TCO estima el ahorro total de migrar cargas on-premises a Azure (incluyendo energía, refrigeración, hardware y mano de obra)."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q068",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 68,
    "type": "single",
    "prompt": "¿Qué herramienta web oficial te permite configurar servicios específicos de Azure (VMs, Storage, SQL, etc.) para estimar el coste mensual antes de crearlos?",
    "options": [
      "Azure Pricing Calculator (Calculadora de precios de Azure)",
      "Calculadora de TCO",
      "Azure Policy",
      "Azure Service Health"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "La Calculadora de precios de Azure permite seleccionar recursos y SKUs concretos para obtener una estimación mensual detallada."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q069",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 69,
    "type": "single",
    "prompt": "¿Qué característica de Azure te permite asignar metadatos en formato pares 'clave: valor' (por ejemplo, Departamento: Finanzas) a recursos y grupos de recursos para organizar la facturación y la gobernanza?",
    "options": [
      "Bloqueos de recursos (Resource Locks)",
      "Etiquetas (Tags)",
      "Roles RBAC",
      "Zonas de disponibilidad"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las etiquetas (Tags) facilitan el seguimiento de costes por departamento/proyecto, la automatización y la organización lógica."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q070",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 70,
    "type": "single",
    "prompt": "¿Las etiquetas (Tags) aplicadas a un grupo de recursos se heredan automáticamente de forma predeterminada por los recursos creados dentro de ese grupo?",
    "options": [
      "Sí, siempre se heredan automáticamente.",
      "No, las etiquetas no se heredan por defecto (aunque puede automatizarse mediante Azure Policy).",
      "Solo se heredan en máquinas virtuales.",
      "Solo se heredan en la región East US."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Por defecto las etiquetas NO se heredan; se requiere una regla de Azure Policy (efecto Modify) para heredarlas automáticamente."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q071",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 71,
    "type": "single",
    "prompt": "¿Qué servicio de gobernanza de Azure evalúa tus recursos comparándolos con reglas corporativas y puede bloquear implementaciones no conformes o auditarlas?",
    "options": [
      "Azure RBAC",
      "Azure Policy",
      "Azure Cost Management",
      "Azure Advisor"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Policy aplica y audita estándares organizativos (regiones permitidas, SKUs, etiquetas obligatorias) a gran escala."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q072",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 72,
    "type": "single",
    "prompt": "¿Qué es una Iniciativa de Azure Policy (Azure Policy Initiative)?",
    "options": [
      "Un presupuesto mensual de costes.",
      "Una colección de varias definiciones de directivas de Azure Policy agrupadas para cumplir un objetivo común (como ISO 27001 o NIST).",
      "Un bloqueo de solo lectura.",
      "Un grupo de máquinas virtuales."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Una iniciativa agrupa múltiples directivas relacionadas en un solo paquete más fácil de asignar y supervisar."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q073",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 73,
    "type": "single",
    "prompt": "¿Qué herramienta de gobernanza impide que un administrador elimine o modifique accidentalmente un recurso crítico de Azure, incluso si tiene el rol de Propietario?",
    "options": [
      "Etiquetas (Tags)",
      "Bloqueos de recursos (Resource Locks: CanNotDelete y ReadOnly)",
      "Azure Advisor",
      "Presupuestos"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los Resource Locks (CanNotDelete y ReadOnly) protegen recursos, grupos de recursos o suscripciones frente a cambios o borrados accidentales."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q074",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 74,
    "type": "single",
    "prompt": "¿Cuál es la diferencia entre Azure RBAC y Azure Policy?",
    "options": [
      "RBAC controla quién puede realizar qué acciones sobre recursos; Azure Policy controla qué propiedades y configuraciones deben cumplir los recursos.",
      "Ambos hacen exactamente lo mismo.",
      "RBAC solo aplica a almacenamiento y Policy solo a redes.",
      "Policy reemplaza completamente a RBAC."
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "RBAC se enfoca en permisos de usuario/identidad; Azure Policy se enfoca en las propiedades y cumplimiento de los propios recursos."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q075",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 75,
    "type": "single",
    "prompt": "¿Qué portal en línea de Microsoft ofrece información sobre privacidad, seguridad, cumplimiento normativo y auditorías independientes de los servicios en la nube de Microsoft?",
    "options": [
      "Azure Portal",
      "Centro de confianza de Microsoft (Microsoft Service Trust Portal / Trust Center)",
      "Azure Marketplace",
      "Azure DevOps"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El Trust Center y el Service Trust Portal publican documentación de cumplimiento, privacidad y reportes de auditoría."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q076",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 76,
    "type": "single",
    "prompt": "¿Qué entorno de shell interactivo accesible directamente desde el navegador en el Portal de Azure incluye Bash y PowerShell preautenticados con Azure CLI y almacenamiento persistente?",
    "options": [
      "PuTTY",
      "Azure Cloud Shell",
      "Windows Terminal local",
      "Azure Bastion"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Cloud Shell ofrece Bash y PowerShell en el navegador sin instalación local y con herramientas actualizadas."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q077",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 77,
    "type": "single",
    "prompt": "¿Qué herramienta de línea de comandos multiplataforma (Windows, macOS, Linux) utiliza comandos que comienzan por 'az' (como 'az vm create') para administrar recursos de Azure?",
    "options": [
      "Azure PowerShell",
      "Azure CLI",
      "Azure Portal",
      "Azure Resource Graph"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure CLI usa sintaxis 'az <servicio> <acción>' y funciona en Windows, macOS, Linux y Cloud Shell."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q078",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 78,
    "type": "single",
    "prompt": "¿Qué lenguaje declarativo más conciso y legible que JSON ha creado Microsoft específicamente para escribir plantillas de Infraestructura como Código en Azure (compilándose a plantillas ARM)?",
    "options": [
      "YAML únicamente",
      "Bicep",
      "Python",
      "SQL"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Bicep es un lenguaje específico de dominio (DSL) de Microsoft que simplifica la sintaxis de las plantillas ARM JSON."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q079",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 79,
    "type": "single",
    "prompt": "¿Qué componente central de Azure recibe todas las solicitudes de administración (desde Portal, CLI, PowerShell o SDKs), las autentica y autoriza antes de crear o modificar recursos?",
    "options": [
      "Azure Monitor",
      "Azure Resource Manager (ARM)",
      "Azure DNS",
      "Azure Active Directory Connect"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Resource Manager (ARM) es la capa de implementación y administración unificada de todos los recursos de Azure."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q080",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 80,
    "type": "single",
    "prompt": "¿Qué servicio de Azure analiza tus recursos implementados y te ofrece recomendaciones prácticas en cinco pilares: Fiabilidad, Seguridad, Excelencia operativa, Rendimiento y Optimización de costes?",
    "options": [
      "Azure Monitor",
      "Azure Advisor",
      "Azure Service Health",
      "Azure Policy"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Advisor actúa como consultor automatizado personalizado para optimizar tus implementaciones de Azure."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q081",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 81,
    "type": "single",
    "prompt": "¿Qué servicio proporciona una visión global del estado de salud de todos los servicios de Azure en todo el mundo (página pública sin necesidad de iniciar sesión)?",
    "options": [
      "Azure Status",
      "Azure Resource Health",
      "Azure Advisor",
      "Azure Activity Log"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Azure Status muestra interrupciones globales generales; Azure Service Health personaliza avisos por suscripción; Resource Health diagnostica recursos concretos."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q082",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 82,
    "type": "single",
    "prompt": "¿Qué herramienta dentro de Azure Service Health te informa del estado de salud individual de una máquina virtual o base de datos específica (por ejemplo, si un reinicio fue causado por un evento de plataforma)?",
    "options": [
      "Azure Status",
      "Azure Resource Health",
      "Azure Pricing Calculator",
      "Azure Policy"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Resource Health diagnostica la disponibilidad de recursos individuales y distingue fallos de plataforma de fallos iniciados por el usuario."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q083",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 83,
    "type": "single",
    "prompt": "¿Qué servicio de Azure recopila, analiza y actúa sobre datos de telemetría (métricas y registros) de tus entornos en la nube y locales?",
    "options": [
      "Azure Advisor",
      "Azure Monitor",
      "Azure Migrate",
      "Azure Purview"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Monitor es la plataforma central de observabilidad, métricas, logs y alertas de Azure."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q084",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 84,
    "type": "single",
    "prompt": "¿Qué componente de Azure Monitor está especializado en supervisar el rendimiento de aplicaciones web, tiempos de respuesta, fallos y uso por parte de los usuarios?",
    "options": [
      "VM Insights",
      "Application Insights",
      "Azure Advisor",
      "Azure Cost Management"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Application Insights es la solución APM (Application Performance Management) integrada en Azure Monitor."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q085",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 85,
    "type": "single",
    "prompt": "¿Qué herramienta de Azure Monitor te permite ejecutar consultas interactivas con lenguaje KQL sobre grandes volúmenes de registros de eventos y rendimiento?",
    "options": [
      "Azure Metrics Explorer",
      "Log Analytics",
      "Azure Service Health",
      "Azure Budgets"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Log Analytics (dentro de Azure Monitor Logs) almacena y consulta registros con Kusto Query Language (KQL)."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q086",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 86,
    "type": "single",
    "prompt": "¿Qué opción de compra en Azure te permite ahorrar hasta un 72 % sobre precios de pago por uso comprometiéndote a usar determinados recursos (como VMs o SQL) durante 1 o 3 años?",
    "options": [
      "Azure Spot únicamente",
      "Azure Reservations (Instancias reservadas) / Azure Savings Plan for Compute",
      "Capa gratuita",
      "Licencia de evaluación"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Reservations y Savings Plans ofrecen descuentos sustanciales por compromiso de 1 o 3 años."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q087",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 87,
    "type": "single",
    "prompt": "¿Qué beneficio de licenciamiento te permite reutilizar tus licencias locales existentes de Windows Server o SQL Server con Software Assurance en Azure para reducir significativamente el coste de las VMs?",
    "options": [
      "Azure Spot Discount",
      "Ventaja híbrida de Azure (Azure Hybrid Benefit)",
      "Azure Free Account",
      "Azure Credits"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Hybrid Benefit permite llevar licencias locales elegibles a Azure, pagando solo la tarifa base de cómputo."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q088",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 88,
    "type": "single",
    "prompt": "¿Qué característica de Microsoft Cost Management te permite definir umbrales de gasto mensuales y recibir alertas automáticas antes de superar tu presupuesto?",
    "options": [
      "Etiquetas",
      "Presupuestos (Budgets)",
      "Bloqueos ReadOnly",
      "Azure Policy"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los presupuestos envían notificaciones por correo o disparan automatizaciones cuando el gasto real o previsto alcanza los umbrales definidos."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q089",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 89,
    "type": "single",
    "prompt": "¿Qué servicio de Microsoft ayuda a las organizaciones a mapear, catalogar, clasificar y gobernar sus datos en entornos locales, multinube y SaaS?",
    "options": [
      "Azure Monitor",
      "Microsoft Purview",
      "Azure Bastion",
      "Azure Key Vault"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Microsoft Purview proporciona gobernanza de datos unificada, catálogo de datos, linaje y cumplimiento."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q090",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 90,
    "type": "single",
    "prompt": "¿Qué es una 'Sovereign Region' (Región soberana) de Azure como Azure Government o Azure China 21Vianet?",
    "options": [
      "Una región gratuita para estudiantes.",
      "Una instancia física y lógicamente aislada de Azure diseñada para cumplir estrictos requisitos gubernamentales o regulatorios locales.",
      "Una zona de disponibilidad estándar en Europa.",
      "Una red VPN privada."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las regiones soberanas operan aisladas de la nube comercial global de Azure para requisitos específicos de gobiernos y regulaciones."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q091",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 91,
    "type": "single",
    "prompt": "¿Qué tipo de cuenta de Azure ofrece 200 USD de crédito durante 30 días, 12 meses de servicios populares gratuitos y más de 55 servicios siempre gratuitos con límites mensuales?",
    "options": [
      "Cuenta Enterprise Agreement",
      "Cuenta gratuita de Azure (Azure Free Account)",
      "Suscripción Pay-As-You-Go sin crédito",
      "Azure Government"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Free Account permite probar Azure sin coste inicial durante 30 días con crédito y servicios gratuitos."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q092",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 92,
    "type": "single",
    "prompt": "¿Qué herramienta de Azure te permite automatizar tareas operativas repetitivas mediante runbooks de PowerShell o Python y gestionar actualizaciones de sistemas?",
    "options": [
      "Azure Advisor",
      "Azure Automation",
      "Azure Pricing Calculator",
      "Azure DNS"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Automation ejecuta runbooks y configuraciones automatizadas en entornos Azure y locales."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q093",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 93,
    "type": "single",
    "prompt": "¿Qué ventaja clave ofrecen las plantillas ARM (o Bicep) en cuanto a la 'idempotencia'?",
    "options": [
      "Que solo se pueden ejecutar una vez en la vida.",
      "Que puedes ejecutar la misma plantilla repetidamente y obtener siempre el mismo estado final sin duplicar recursos existentes.",
      "Que eliminan la necesidad de suscripciones.",
      "Que cifran automáticamente las contraseñas en texto plano."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La idempotencia garantiza resultados consistentes y predecibles al aplicar la misma plantilla varias veces."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q094",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 94,
    "type": "single",
    "prompt": "Si una empresa necesita separar completamente la facturación y los límites de cuota entre el entorno de Producción y el entorno de Desarrollo, ¿qué límite lógico de Azure debe usar?",
    "options": [
      "Dos etiquetas distintas",
      "Dos suscripciones de Azure diferentes",
      "Dos subredes en la misma VNet",
      "Dos zonas de disponibilidad"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La suscripción de Azure es el límite principal de facturación, cuotas y control de acceso de alto nivel."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q095",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 95,
    "type": "single",
    "prompt": "¿Qué ocurre cuando una suscripción de Azure alcanza su límite de gasto (Spending Limit) en una cuenta gratuita o de beneficios de Visual Studio?",
    "options": [
      "Azure cobra automáticamente a la tarjeta de crédito sin avisar.",
      "Los servicios se deshabilitan temporalmente hasta el inicio del siguiente período de facturación (o hasta que elimines el límite de gasto).",
      "Se eliminan los datos permanentemente de inmediato.",
      "La suscripción se convierte en Enterprise Agreement."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El Spending Limit evita cargos inesperados suspendiendo los recursos hasta el siguiente ciclo o hasta pasar a pago por uso."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q096",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 96,
    "type": "single",
    "prompt": "¿Qué significa el concepto de 'Public Preview' (Versión preliminar pública) para una nueva funcionalidad en Azure?",
    "options": [
      "Que ya cuenta con soporte completo de producción y SLA del 99,99 %.",
      "Que está disponible para que cualquier cliente de Azure la pruebe y evalúe, generalmente sin SLA de producción.",
      "Que solo los empleados de Microsoft pueden acceder.",
      "Que la función va a ser retirada el mes siguiente."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las funciones en Public Preview son abiertas para pruebas y comentarios, pero habitualmente no incluyen SLA ni se recomiendan para producción crítica."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q097",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 97,
    "type": "single",
    "prompt": "¿Qué herramienta de línea de comandos de Microsoft basada en objetos .NET utiliza cmdlets con formato Verbo-Sustantivo (como 'New-AzResourceGroup') para administrar Azure?",
    "options": [
      "Azure CLI",
      "Azure PowerShell",
      "Bash",
      "Terraform"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure PowerShell utiliza el módulo 'Az' con cmdlets Verbo-Sustantivo como Get-AzVM o New-AzResourceGroup."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q098",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 98,
    "type": "single",
    "prompt": "¿Qué servicio de Azure ofrece un catálogo en línea con miles de soluciones, imágenes de VM y aplicaciones certificadas de Microsoft y socios terceros listas para desplegar?",
    "options": [
      "Azure Portal Dashboard",
      "Azure Marketplace",
      "Azure DevOps",
      "Microsoft Store para consumidores"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Marketplace permite descubrir, probar y desplegar soluciones de terceros integradas en la facturación de Azure."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q099",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 99,
    "type": "single",
    "prompt": "¿Qué principio de control de acceso establece que a un usuario o servicio se le deben conceder únicamente los permisos mínimos necesarios para realizar su tarea y nada más?",
    "options": [
      "Defensa en profundidad",
      "Principio de mínimo privilegio (Least Privilege)",
      "Alta disponibilidad",
      "Escalado horizontal"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El principio de mínimo privilegio reduce el impacto potencial si una cuenta se ve comprometida."
  },
  {
    "id": "az-900-administracion-y-gobernanza-de-azure-q100",
    "exam": "AZ-900",
    "sectionId": "az-900-administracion-y-gobernanza-de-azure",
    "section": "Administración y gobernanza de Azure",
    "domain": "Administración y gobernanza de Azure",
    "number": 100,
    "type": "single",
    "prompt": "¿Qué marco de referencia oficial de Microsoft ofrece mejores prácticas y guías arquitectónicas divididas en 5 pilares (Fiabilidad, Seguridad, Optimización de costes, Excelencia operativa y Eficiencia del rendimiento)?",
    "options": [
      "Cloud Adoption Framework únicamente",
      "Microsoft Azure Well-Architected Framework",
      "ITIL v3",
      "COBIT"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El Azure Well-Architected Framework guía el diseño de cargas de trabajo de alta calidad en la nube en esos 5 pilares."
  }
];

export const AZ104_PRACTICE_SECTIONS: PracticeSectionMeta[] = [
  {
    "id": "az-104-identidades-y-gobernanza",
    "exam": "AZ-104",
    "title": "Identidades y gobernanza",
    "questionCount": 20
  },
  {
    "id": "az-104-almacenamiento",
    "exam": "AZ-104",
    "title": "Almacenamiento",
    "questionCount": 15
  },
  {
    "id": "az-104-recursos-de-proceso",
    "exam": "AZ-104",
    "title": "Recursos de proceso",
    "questionCount": 20
  },
  {
    "id": "az-104-redes-virtuales",
    "exam": "AZ-104",
    "title": "Redes virtuales",
    "questionCount": 25
  },
  {
    "id": "az-104-supervision-y-mantenimiento",
    "exam": "AZ-104",
    "title": "Supervisión y mantenimiento",
    "questionCount": 20
  }
];

export const AZ104_PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    "id": "az-104-identidades-y-gobernanza-q001",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 1,
    "type": "single",
    "prompt": "Necesitas asignar permisos a un usuario para que pueda crear y administrar máquinas virtuales en un grupo de recursos específico, pero sin poder conceder acceso a otros usuarios. ¿Qué rol RBAC integrado debes asignar?",
    "options": [
      "Propietario (Owner)",
      "Colaborador (Contributor)",
      "Colaborador de máquina virtual (Virtual Machine Contributor)",
      "Lector (Reader)"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "El rol Virtual Machine Contributor permite administrar máquinas virtuales sin dar acceso a la red virtual ni permitir asignar roles a otros."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q002",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 2,
    "type": "single",
    "prompt": "Una empresa tiene varias suscripciones de Azure y desea aplicar un conjunto uniforme de directivas de Azure Policy y asignaciones RBAC a todas ellas de forma jerárquica. ¿Qué recurso debe crear?",
    "options": [
      "Grupo de recursos (Resource Group)",
      "Grupo de administración (Management Group)",
      "Inquilino de Microsoft Entra ID",
      "Dominio personalizado"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los grupos de administración permiten organizar suscripciones en una jerarquía para aplicar gobernanza (Policy y RBAC) de forma centralizada."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q003",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 3,
    "type": "single",
    "prompt": "Quieres evitar que cualquier usuario, incluido un Propietario de la suscripción, elimine accidentalmente una cuenta de almacenamiento de producción, permitiendo al mismo tiempo que las aplicaciones sigan escribiendo blobs en ella. ¿Qué bloqueo debes aplicar?",
    "options": [
      "Bloqueo de solo lectura (ReadOnly)",
      "Bloqueo de eliminación (CanNotDelete)",
      "Azure Policy con efecto Deny",
      "Bloqueo de acceso condicional"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un bloqueo CanNotDelete permite leer y modificar el recurso, pero impide su eliminación hasta que se retire el bloqueo."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q004",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 4,
    "type": "single",
    "prompt": "¿Qué sucede si aplicas un bloqueo ReadOnly a una cuenta de almacenamiento en Azure?",
    "options": [
      "Solo los administradores globales pueden escribir datos en los contenedores.",
      "Las operaciones de enumeración de claves (listKeys) fallan porque se consideran operaciones POST de escritura.",
      "Se impide la eliminación pero se permite subir nuevos archivos.",
      "Las máquinas virtuales conectadas se apagan automáticamente."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El bloqueo ReadOnly bloquea las solicitudes HTTP POST, incluida la operación listKeys necesaria para acceder a las claves de la cuenta de almacenamiento."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q005",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 5,
    "type": "single",
    "prompt": "¿Qué licencia mínima de Microsoft Entra ID se requiere para configurar grupos dinámicos basados en atributos de usuario o dispositivo?",
    "options": [
      "Microsoft Entra ID Free",
      "Microsoft Entra ID P1",
      "Microsoft Entra ID P2",
      "Office 365 E1"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los grupos dinámicos en Microsoft Entra ID requieren al menos una licencia Microsoft Entra ID P1."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q006",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 6,
    "type": "single",
    "prompt": "Un administrador quiere que todos los recursos nuevos creados en una suscripción hereden automáticamente la etiqueta 'CentroCoste' del grupo de recursos padre. ¿Qué herramienta debe utilizar?",
    "options": [
      "Azure Blueprints únicamente",
      "Azure Policy con efecto Modify",
      "Azure RBAC",
      "Azure Cost Management"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Policy dispone de una definición integrada con el efecto Modify para heredar etiquetas del grupo de recursos a los recursos hijos."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q007",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 7,
    "type": "single",
    "prompt": "¿Qué tipo de grupo de Microsoft Entra ID permite asignar roles de Microsoft Entra ID (como Administrador de usuarios) directamente al grupo?",
    "options": [
      "Grupo de seguridad dinámico",
      "Grupo de Microsoft 365 dinámico",
      "Grupo de seguridad con asignación estática habilitado para roles",
      "Lista de distribución"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "Solo los grupos de asignación estática creados con la opción 'Se pueden asignar roles de Microsoft Entra al grupo' permiten la asignación de roles de Entra ID."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q008",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 8,
    "type": "single",
    "prompt": "Deseas exigir que todos los recursos implementados en una suscripción se creen únicamente en las regiones West Europe y North Europe. ¿Qué efecto de Azure Policy debes usar?",
    "options": [
      "Audit",
      "Deny",
      "Append",
      "DeployIfNotExists"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El efecto Deny bloquea la creación o actualización de recursos que no cumplan la condición de ubicación permitida."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q009",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 9,
    "type": "single",
    "prompt": "Un usuario fue eliminado accidentalmente de Microsoft Entra ID hace 15 días. ¿Puedes restaurar su cuenta y conservar su Object ID original?",
    "options": [
      "No, los usuarios eliminados se purgan inmediatamente.",
      "Sí, durante un período de 30 días desde la eliminación.",
      "Sí, pero solo si se tiene una copia de seguridad en Azure Backup.",
      "Sí, pero recibirá un nuevo Object ID."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Microsoft Entra ID mantiene los usuarios eliminados temporalmente (soft-deleted) durante 30 días, permitiendo restaurarlos con sus propiedades originales."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q010",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 10,
    "type": "single",
    "prompt": "¿Cuál es la diferencia principal entre una asignación de rol personalizada (Custom Role) en Azure RBAC con 'Actions' frente a 'DataActions'?",
    "options": [
      "Actions controla el plano de administración (ARM) y DataActions controla el acceso a los datos dentro del recurso.",
      "Actions solo aplica a máquinas virtuales y DataActions a bases de datos SQL.",
      "DataActions tiene mayor prioridad que NotActions.",
      "Actions se usa en Microsoft Entra ID y DataActions en Azure Policy."
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Actions define permisos del plano de control (ARM), mientras que DataActions define permisos del plano de datos (por ejemplo, leer blobs en Storage)."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q011",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 11,
    "type": "single",
    "prompt": "Necesitas mover una máquina virtual y sus discos administrados de un grupo de recursos a otro dentro de la misma suscripción. ¿Qué ocurre con las etiquetas (tags) asignadas a la VM?",
    "options": [
      "Las etiquetas se eliminan automáticamente al mover el recurso.",
      "Las etiquetas se conservan en el recurso movido.",
      "Las etiquetas se reemplazan siempre por las del nuevo grupo de recursos.",
      "No se pueden mover recursos que tengan etiquetas."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Al mover recursos entre grupos de recursos, las etiquetas directamente aplicadas al recurso permanecen intactas."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q012",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 12,
    "type": "single",
    "prompt": "¿Qué propiedad en una definición de rol personalizado de Azure RBAC determina los ámbitos (suscripciones o grupos de recursos) donde se puede asignar ese rol?",
    "options": [
      "Permissions",
      "AssignableScopes",
      "TargetScopes",
      "RoleScope"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AssignableScopes especifica las suscripciones, grupos de administración o grupos de recursos donde el rol personalizado está disponible para asignarse."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q013",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 13,
    "type": "single",
    "prompt": "Un usuario externo de una empresa asociada necesita colaborar en una aplicación web de tu suscripción de Azure usando su propia cuenta corporativa. ¿Qué funcionalidad de Microsoft Entra ID debes utilizar?",
    "options": [
      "Microsoft Entra External ID (B2B Collaboration)",
      "Azure AD Domain Services",
      "Pass-through Authentication",
      "Identidad administrada asignada por el sistema"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "La colaboración B2B de Microsoft Entra permite invitar a usuarios externos (invitados) para que accedan a recursos usando sus propias credenciales."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q014",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 14,
    "type": "single",
    "prompt": "En Azure Cost Management, ¿qué herramienta te permite recibir un aviso por correo electrónico cuando el gasto previsto de una suscripción supere el 80 % de un límite mensual?",
    "options": [
      "Azure Advisor",
      "Presupuestos (Budgets) con alertas",
      "Azure Policy",
      "Etiquetas de facturación"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los presupuestos en Cost Management permiten configurar alertas basadas en gasto real o previsto (forecasted) y disparar grupos de acciones."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q015",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 15,
    "type": "single",
    "prompt": "¿Qué permiso mínimo de RBAC se necesita para crear una asignación de rol para otro usuario en un grupo de recursos?",
    "options": [
      "Colaborador (Contributor)",
      "Administrador de acceso de usuarios (User Access Administrator) o Propietario (Owner)",
      "Lector de seguridad",
      "Administrador de aplicaciones"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Solo los roles que incluyen Microsoft.Authorization/roleAssignments/write (como Owner o User Access Administrator) pueden asignar roles RBAC."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q016",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 16,
    "type": "single",
    "prompt": "Si un usuario pertenece a dos grupos y uno tiene asignado el rol Lector en la suscripción y el otro el rol Colaborador en un grupo de recursos concreto, ¿qué permisos efectivos tiene el usuario en ese grupo de recursos?",
    "options": [
      "Solo Lector, porque el nivel de suscripción prevalece.",
      "Colaborador, porque Azure RBAC es aditivo.",
      "Ninguno, por conflicto de roles.",
      "Propietario por elevación automática."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure RBAC es un modelo aditivo: los permisos efectivos son la unión de todas las asignaciones de roles que aplican al usuario."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q017",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 17,
    "type": "single",
    "prompt": "¿Cuál es el número máximo de suscripciones que puede tener un grupo de administración raíz (Root Management Group) en su jerarquía?",
    "options": [
      "Hasta 10 niveles de profundidad",
      "Hasta 6 niveles de profundidad (sin contar raíz ni suscripciones)",
      "Solo 2 niveles de profundidad",
      "Ilimitados niveles de profundidad"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un árbol de grupos de administración admite hasta 6 niveles de profundidad, sin incluir el nivel raíz ni el nivel de suscripción."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q018",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 18,
    "type": "single",
    "prompt": "¿Qué opción de Microsoft Entra ID permite a los usuarios restablecer sus propias contraseñas olvidadas sin intervención del departamento de TI?",
    "options": [
      "Self-Service Password Reset (SSPR)",
      "Conditional Access",
      "Privileged Identity Management (PIM)",
      "Identity Protection"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "SSPR permite a los usuarios restablecer o desbloquear sus contraseñas mediante métodos de autenticación registrados."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q019",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 19,
    "type": "single",
    "prompt": "¿Qué comando de Azure CLI permite listar todas las asignaciones de roles RBAC en una suscripción?",
    "options": [
      "az role assignment list",
      "az ad role list",
      "az rbac get-assignments",
      "az policy assignment list"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "El comando 'az role assignment list' muestra las asignaciones de roles en el ámbito actual o especificado."
  },
  {
    "id": "az-104-identidades-y-gobernanza-q020",
    "exam": "AZ-104",
    "sectionId": "az-104-identidades-y-gobernanza",
    "section": "Identidades y gobernanza",
    "domain": "Identidades y gobernanza",
    "number": 20,
    "type": "single",
    "prompt": "Deseas que un grupo de administradores solo tenga el rol de Propietario de forma temporal durante 4 horas cuando necesiten realizar mantenimiento, previa aprobación. ¿Qué servicio de Microsoft Entra ID debes usar?",
    "options": [
      "Access Reviews",
      "Privileged Identity Management (PIM)",
      "Azure Policy",
      "Identity Governance Lifecycle Workflows"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "PIM proporciona acceso Just-In-Time (JIT) con límite de tiempo y flujo de aprobación para roles privilegiados."
  },
  {
    "id": "az-104-almacenamiento-q021",
    "exam": "AZ-104",
    "sectionId": "az-104-almacenamiento",
    "section": "Almacenamiento",
    "domain": "Almacenamiento",
    "number": 21,
    "type": "single",
    "prompt": "Necesitas almacenar datos de copias de seguridad que rara vez se consultan, deben conservarse al menos 180 días y requieren el menor coste de almacenamiento posible en Azure Blob Storage. ¿Qué nivel de acceso debes elegir?",
    "options": [
      "Hot (Frecuente)",
      "Cool (Esporádico)",
      "Cold (Frío)",
      "Archive (Archivo)"
    ],
    "correctAnswers": [
      "3"
    ],
    "correctLetters": [
      "D"
    ],
    "explanation": "El nivel Archive ofrece el menor coste de almacenamiento para datos que rara vez se leen y tienen una retención mínima de 180 días (requiere rehidratación antes de leer)."
  },
  {
    "id": "az-104-almacenamiento-q022",
    "exam": "AZ-104",
    "sectionId": "az-104-almacenamiento",
    "section": "Almacenamiento",
    "domain": "Almacenamiento",
    "number": 22,
    "type": "single",
    "prompt": "¿Qué opción de redundancia de Azure Storage replica tus datos de forma síncrona en tres zonas de disponibilidad distintas dentro de la región primaria?",
    "options": [
      "LRS (Almacenamiento con redundancia local)",
      "ZRS (Almacenamiento con redundancia de zona)",
      "GRS (Almacenamiento con redundancia geográfica)",
      "RA-GRS"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "ZRS replica los datos de forma síncrona en tres zonas de disponibilidad de la región primaria para proteger frente a fallos de centro de datos."
  },
  {
    "id": "az-104-almacenamiento-q023",
    "exam": "AZ-104",
    "sectionId": "az-104-almacenamiento",
    "section": "Almacenamiento",
    "domain": "Almacenamiento",
    "number": 23,
    "type": "single",
    "prompt": "Quieres conceder a un cliente externo acceso temporal de solo lectura durante 2 horas a un único blob específico en una cuenta de almacenamiento privada, sin compartir las claves de acceso. ¿Qué mecanismo debes utilizar?",
    "options": [
      "Clave de acceso de la cuenta",
      "Firma de acceso compartido (SAS) de servicio o de delegación de usuario",
      "Acceso anónimo público en el contenedor",
      "Azure AD Domain Services"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Una SAS (especialmente una User Delegation SAS firmada con credenciales de Entra ID) otorga acceso granular y limitado en el tiempo sin exponer las claves de la cuenta."
  },
  {
    "id": "az-104-almacenamiento-q024",
    "exam": "AZ-104",
    "sectionId": "az-104-almacenamiento",
    "section": "Almacenamiento",
    "domain": "Almacenamiento",
    "number": 24,
    "type": "single",
    "prompt": "¿Qué herramienta de línea de comandos de Microsoft está optimizada para copiar grandes volúmenes de datos hacia o desde Azure Blob Storage y Azure Files con alto rendimiento?",
    "options": [
      "Robocopy",
      "AzCopy",
      "SCP",
      "Azure Migrate"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AzCopy es la utilidad CLI de alto rendimiento diseñada específicamente para transferir datos hacia/desde Azure Storage."
  },
  {
    "id": "az-104-almacenamiento-q025",
    "exam": "AZ-104",
    "sectionId": "az-104-almacenamiento",
    "section": "Almacenamiento",
    "domain": "Almacenamiento",
    "number": 25,
    "type": "single",
    "prompt": "Una empresa desea almacenar archivos compartidos accesibles simultáneamente por servidores Windows y Linux mediante SMB 3.0 y también sincronizarlos con un servidor de archivos local de Windows Server. ¿Qué combinación de servicios debe usar?",
    "options": [
      "Azure Blob Storage y AzCopy",
      "Azure Files y Azure File Sync",
      "Azure Data Lake Storage Gen2 y Azure Data Factory",
      "Azure Disk Storage y Azure Backup"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Files proporciona recursos compartidos SMB/NFS administrados y Azure File Sync sincroniza y almacena en caché esos archivos en servidores Windows locales."
  },
  {
    "id": "az-104-almacenamiento-q026",
    "exam": "AZ-104",
    "sectionId": "az-104-almacenamiento",
    "section": "Almacenamiento",
    "domain": "Almacenamiento",
    "number": 26,
    "type": "single",
    "prompt": "En una cuenta de Azure Storage configurada con GRS, quieres que las aplicaciones puedan leer los datos desde la región secundaria incluso si no se ha producido una conmutación por error (failover). ¿Qué opción debes habilitar?",
    "options": [
      "ZRS",
      "RA-GRS (Almacenamiento con redundancia geográfica con acceso de lectura)",
      "GZRS sin acceso de lectura",
      "LRS"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "RA-GRS proporciona un punto de conexión secundario de solo lectura accesible en todo momento."
  },
  {
    "id": "az-104-almacenamiento-q027",
    "exam": "AZ-104",
    "sectionId": "az-104-almacenamiento",
    "section": "Almacenamiento",
    "domain": "Almacenamiento",
    "number": 27,
    "type": "single",
    "prompt": "Quieres automatizar el movimiento de blobs que no se han modificado en 30 días del nivel Hot al nivel Cool, y eliminarlos tras 365 días. ¿Qué función de Azure Storage debes configurar?",
    "options": [
      "Replicación de objetos",
      "Administración del ciclo de vida (Lifecycle Management)",
      "Eliminación temporal (Soft Delete)",
      "Inmutabilidad basada en tiempo"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Lifecycle Management permite definir reglas JSON para cambiar automáticamente de nivel de acceso o eliminar blobs según su antigüedad."
  },
  {
    "id": "az-104-almacenamiento-q028",
    "exam": "AZ-104",
    "sectionId": "az-104-almacenamiento",
    "section": "Almacenamiento",
    "domain": "Almacenamiento",
    "number": 28,
    "type": "single",
    "prompt": "¿Qué característica de Azure Blob Storage debes habilitar para cumplir requisitos legales WORM (Write Once, Read Many) que impidan modificar o borrar blobs durante 5 años?",
    "options": [
      "Soft delete para blobs",
      "Control de versiones de blobs",
      "Almacenamiento inmutable (Immutable Storage) con directiva de retención bloqueada",
      "Bloqueo ReadOnly en la suscripción"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "Las directivas de retención basadas en tiempo bloqueadas en Immutable Storage garantizan el cumplimiento WORM."
  },
  {
    "id": "az-104-almacenamiento-q029",
    "exam": "AZ-104",
    "sectionId": "az-104-almacenamiento",
    "section": "Almacenamiento",
    "domain": "Almacenamiento",
    "number": 29,
    "type": "single",
    "prompt": "¿Qué tipo de blob de Azure Storage está diseñado específicamente para almacenar discos duros virtuales (VHD) y admite operaciones de lectura/escritura aleatorias?",
    "options": [
      "Block blob",
      "Append blob",
      "Page blob",
      "Archive blob"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "Los Page blobs están optimizados para operaciones aleatorias de lectura/escritura y son el formato usado por discos VHD en Azure."
  },
  {
    "id": "az-104-almacenamiento-q030",
    "exam": "AZ-104",
    "sectionId": "az-104-almacenamiento",
    "section": "Almacenamiento",
    "domain": "Almacenamiento",
    "number": 30,
    "type": "single",
    "prompt": "¿Cuál es la diferencia entre una Directiva de acceso almacenada (Stored Access Policy) y una SAS ad hoc en Azure Storage?",
    "options": [
      "Una SAS ad hoc no tiene fecha de expiración.",
      "Una Directiva de acceso almacenada permite revocar o modificar el período de validez de las SAS vinculadas sin regenerar las claves de la cuenta.",
      "Una Directiva de acceso almacenada solo funciona con Azure Files.",
      "Una SAS ad hoc ofrece mayor seguridad que una User Delegation SAS."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Vincular una SAS de servicio a una Stored Access Policy permite revocarla o cambiar sus permisos/fechas de inmediato sin rotar las claves de la cuenta."
  },
  {
    "id": "az-104-almacenamiento-q031",
    "exam": "AZ-104",
    "sectionId": "az-104-almacenamiento",
    "section": "Almacenamiento",
    "domain": "Almacenamiento",
    "number": 31,
    "type": "single",
    "prompt": "Deseas restringir una cuenta de almacenamiento para que solo sea accesible desde una subred específica de tu red virtual de Azure, manteniendo el tráfico dentro de la red troncal de Microsoft. ¿Qué debes configurar?",
    "options": [
      "Un punto de conexión de servicio (Service Endpoint) o un punto de conexión privado (Private Endpoint) y reglas de firewall en la cuenta de almacenamiento",
      "Un grupo de seguridad de red (NSG) en la cuenta de almacenamiento",
      "Una puerta de enlace VPN de sitio a sitio únicamente",
      "Una ruta definida por el usuario hacia Internet"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Los Service Endpoints (o Private Endpoints) combinados con el firewall de Azure Storage restringen el acceso exclusivamente a la red virtual autorizada."
  },
  {
    "id": "az-104-almacenamiento-q032",
    "exam": "AZ-104",
    "sectionId": "az-104-almacenamiento",
    "section": "Almacenamiento",
    "domain": "Almacenamiento",
    "number": 32,
    "type": "single",
    "prompt": "¿Qué tipo de cuenta de Azure Storage debes crear si necesitas almacenamiento de archivos de alto rendimiento respaldado por SSD para cargas de trabajo críticas en Azure Files?",
    "options": [
      "Standard general-purpose v2",
      "Premium FileShares",
      "Premium BlockBlobs",
      "Standard general-purpose v1"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las cuentas Premium FileShares están dedicadas a recursos compartidos de Azure Files de alto rendimiento y baja latencia sobre SSD."
  },
  {
    "id": "az-104-almacenamiento-q033",
    "exam": "AZ-104",
    "sectionId": "az-104-almacenamiento",
    "section": "Almacenamiento",
    "domain": "Almacenamiento",
    "number": 33,
    "type": "single",
    "prompt": "Un usuario borró accidentalmente un contenedor completo en Azure Blob Storage ayer. ¿Qué característica debió estar habilitada previamente para poder restaurarlo?",
    "options": [
      "Control de versiones de blobs únicamente",
      "Eliminación temporal de contenedores (Container soft delete)",
      "Replicación de objetos",
      "Cifrado de infraestructura"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Container soft delete protege los contenedores eliminados y su contenido durante un período de retención configurable (de 1 a 365 días)."
  },
  {
    "id": "az-104-almacenamiento-q034",
    "exam": "AZ-104",
    "sectionId": "az-104-almacenamiento",
    "section": "Almacenamiento",
    "domain": "Almacenamiento",
    "number": 34,
    "type": "single",
    "prompt": "¿Qué servicio físico de transferencia de datos de Microsoft usarías para migrar 60 TB de datos locales a Azure cuando la conexión a Internet de la oficina es muy lenta?",
    "options": [
      "AzCopy",
      "Azure Data Box",
      "Azure File Sync",
      "Azure Bastion"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Data Box es un dispositivo físico seguro enviado por Microsoft (hasta ~80 TB útiles por unidad) para migraciones offline de grandes volúmenes."
  },
  {
    "id": "az-104-almacenamiento-q035",
    "exam": "AZ-104",
    "sectionId": "az-104-almacenamiento",
    "section": "Almacenamiento",
    "domain": "Almacenamiento",
    "number": 35,
    "type": "single",
    "prompt": "¿Cómo se cifra el contenido almacenado en reposo en todas las cuentas de Azure Storage de forma predeterminada?",
    "options": [
      "No se cifra por defecto; requiere habilitar BitLocker.",
      "Mediante Azure Storage Service Encryption (SSE) con cifrado AES de 256 bits.",
      "Mediante TLS 1.3 únicamente.",
      "Mediante claves SSH administradas por el cliente obligatoriamente."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure SSE cifra automáticamente todos los datos en reposo con AES-256 usando claves administradas por Microsoft (o claves del cliente en Key Vault)."
  },
  {
    "id": "az-104-recursos-de-proceso-q036",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 36,
    "type": "single",
    "prompt": "Quieres implementar dos máquinas virtuales web en Azure garantizando un SLA del 99,99 % frente a fallos de un centro de datos completo dentro de la misma región. ¿Cómo debes distribuirlas?",
    "options": [
      "En el mismo conjunto de disponibilidad (Availability Set)",
      "En diferentes zonas de disponibilidad (Availability Zones)",
      "En el mismo grupo de ubicación por proximidad",
      "En la misma subred sin redundancia adicional"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Implementar dos o más VMs en diferentes Availability Zones dentro de una región ofrece un SLA de conectividad del 99,99 %."
  },
  {
    "id": "az-104-recursos-de-proceso-q037",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 37,
    "type": "single",
    "prompt": "En un conjunto de disponibilidad (Availability Set) de Azure, ¿qué protege contra mantenimientos planeados de Microsoft, como actualizaciones del host físico?",
    "options": [
      "Dominios de error (Fault Domains)",
      "Dominios de actualización (Update Domains)",
      "Zonas de disponibilidad",
      "Regiones emparejadas"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los Update Domains agrupan VMs que se reinician juntas durante mantenimientos planeados, asegurando que no todas se reinicien a la vez."
  },
  {
    "id": "az-104-recursos-de-proceso-q038",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 38,
    "type": "single",
    "prompt": "¿Cuál es el estado de facturación de una máquina virtual de Azure cuando la detienes desde dentro del sistema operativo invitado (por ejemplo, ejecutando 'shutdown' en Windows o Linux)?",
    "options": [
      "Stopped (Deallocated): no se cobran costes de proceso.",
      "Stopped: se siguen cobrando los costes de proceso (CPU/RAM).",
      "Suspended: se cobra solo el 50 %.",
      "Deleted: se elimina el disco."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Apagar la VM desde el SO la deja en estado 'Stopped', manteniendo el hardware asignado y los cobros de proceso. Para detener el cobro debe estar 'Stopped (Deallocated)'."
  },
  {
    "id": "az-104-recursos-de-proceso-q039",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 39,
    "type": "single",
    "prompt": "Necesitas cambiar el tamaño de una VM de Azure a un SKU que no está soportado por el clúster de hardware actual en el que se ejecuta. ¿Qué debes hacer antes de cambiar el tamaño?",
    "options": [
      "Eliminar el disco del sistema operativo",
      "Desasignar (Deallocate) la máquina virtual",
      "Crear una instantánea obligatoria",
      "Desasociar la interfaz de red"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Si el nuevo tamaño no está disponible en el clúster actual, debes desasignar la VM para que Azure pueda reubicarla en un clúster compatible."
  },
  {
    "id": "az-104-recursos-de-proceso-q040",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 40,
    "type": "single",
    "prompt": "¿Qué servicio de Azure permite escalar automáticamente el número de instancias de máquinas virtuales idénticas en función de la carga de CPU o de una programación horaria?",
    "options": [
      "Azure Availability Sets",
      "Virtual Machine Scale Sets (VMSS)",
      "Azure Dedicated Host",
      "Azure Batch únicamente"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Virtual Machine Scale Sets (VMSS) permite crear y administrar grupos de VMs con equilibrio de carga y escalado automático horizontal."
  },
  {
    "id": "az-104-recursos-de-proceso-q041",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 41,
    "type": "single",
    "prompt": "¿Qué extensión de máquina virtual de Azure te permite descargar y ejecutar scripts de PowerShell o Bash automáticamente durante o después del aprovisionamiento de la VM?",
    "options": [
      "Custom Script Extension",
      "Desired State Configuration únicamente",
      "Azure Monitor Agent",
      "Dependency Agent"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Custom Script Extension descarga y ejecuta scripts en VMs Windows y Linux para configuración posterior a la implementación."
  },
  {
    "id": "az-104-recursos-de-proceso-q042",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 42,
    "type": "single",
    "prompt": "Al desplegar una infraestructura mediante una plantilla ARM (o Bicep), ¿qué modo de implementación elimina los recursos existentes en el grupo de recursos que no estén definidos en la plantilla?",
    "options": [
      "Incremental",
      "Complete",
      "Replace",
      "Force"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El modo Complete deja el grupo de recursos exactamente como se describe en la plantilla, eliminando cualquier recurso no especificado en ella."
  },
  {
    "id": "az-104-recursos-de-proceso-q043",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 43,
    "type": "single",
    "prompt": "¿Qué plan de Azure App Service mínimo se requiere para utilizar ranuras de implementación (Deployment Slots) y escalado automático?",
    "options": [
      "Free (F1)",
      "Shared (D1)",
      "Basic (B1)",
      "Standard (S1)"
    ],
    "correctAnswers": [
      "3"
    ],
    "correctLetters": [
      "D"
    ],
    "explanation": "Los Deployment Slots y el escalado automático (Autoscale) están disponibles a partir del nivel Standard (S1)."
  },
  {
    "id": "az-104-recursos-de-proceso-q044",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 44,
    "type": "single",
    "prompt": "Quieres ejecutar un contenedor Docker único y ligero de corta duración para procesar una tarea puntual sin administrar servidores ni clústeres de Kubernetes. ¿Qué servicio es el más adecuado?",
    "options": [
      "Azure Kubernetes Service (AKS)",
      "Azure Container Instances (ACI)",
      "Azure Virtual Machine Scale Sets",
      "Azure Service Fabric"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Container Instances (ACI) ejecuta contenedores bajo demanda sin servidor, con facturación por segundo y sin infraestructura que administrar."
  },
  {
    "id": "az-104-recursos-de-proceso-q045",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 45,
    "type": "single",
    "prompt": "En Azure Kubernetes Service (AKS), ¿cuál es el coste de la infraestructura del plano de control (Control Plane) en el nivel gratuito (Free tier)?",
    "options": [
      "Se factura por cada pod ejecutado.",
      "Es gratuito; solo pagas por los nodos de trabajo (VMs), almacenamiento y red.",
      "Cuesta un 50 % del valor de los nodos.",
      "Solo es gratuito durante los primeros 30 días."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En AKS Free tier, Microsoft gestiona el plano de control sin coste y solo se facturan los nodos de proceso (agent nodes) y recursos asociados."
  },
  {
    "id": "az-104-recursos-de-proceso-q046",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 46,
    "type": "single",
    "prompt": "¿Qué componente de Azure App Service define la región, el tamaño de las instancias de proceso y las reglas de escalado compartidas por una o varias aplicaciones web?",
    "options": [
      "App Service Environment únicamente",
      "App Service Plan",
      "Resource Group",
      "Application Gateway"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El App Service Plan determina los recursos de proceso subyacentes, la región y el nivel de precios para las aplicaciones web hospedadas en él."
  },
  {
    "id": "az-104-recursos-de-proceso-q047",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 47,
    "type": "single",
    "prompt": "Quieres que tu aplicación en Azure App Service pueda leer secretos de Azure Key Vault sin almacenar credenciales ni contraseñas en el código ni en la configuración. ¿Qué debes habilitar?",
    "options": [
      "Certificado autofirmado",
      "Identidad administrada (Managed Identity)",
      "Autenticación básica",
      "Clave SAS"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Una Managed Identity asigna una identidad de Entra ID a la aplicación para autenticarse de forma segura contra Key Vault sin secretos en el código."
  },
  {
    "id": "az-104-recursos-de-proceso-q048",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 48,
    "type": "single",
    "prompt": "Necesitas crear una imagen generalizada de una máquina virtual Linux en Azure para desplegar múltiples VMs nuevas a partir de ella. ¿Qué comando debes ejecutar dentro de la VM Linux antes de capturar la imagen?",
    "options": [
      "sysprep /generalize /oobe",
      "sudo waagent -deprovision+user",
      "sudo apt-get clean",
      "az vm generalize directamente sin preparar el SO"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En Linux se utiliza 'waagent -deprovision+user' para eliminar información específica de la máquina y del usuario antes de desasignar y generalizar la VM."
  },
  {
    "id": "az-104-recursos-de-proceso-q049",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 49,
    "type": "single",
    "prompt": "¿Qué tipo de disco administrado de Azure ofrece el mayor rendimiento (hasta 160.000 IOPS por disco) y permite configurar dinámicamente IOPS y rendimiento de forma independiente a la capacidad?",
    "options": [
      "Standard HDD",
      "Standard SSD",
      "Premium SSD",
      "Ultra Disk"
    ],
    "correctAnswers": [
      "3"
    ],
    "correctLetters": [
      "D"
    ],
    "explanation": "Azure Ultra Disk ofrece latencia inferior al milisegundo y permite ajustar dinámicamente IOPS y rendimiento sin reiniciar la VM."
  },
  {
    "id": "az-104-recursos-de-proceso-q050",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 50,
    "type": "single",
    "prompt": "En Azure App Service, ¿qué ocurre con las configuraciones marcadas como 'Deployment slot setting' (configuración de ranura de implementación) cuando realizas un intercambio (swap) entre Staging y Production?",
    "options": [
      "Se intercambian junto con el código.",
      "Permanecen fijas en su ranura original y no se intercambian.",
      "Se eliminan al completar el intercambio.",
      "Se duplican en ambas ranuras."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las opciones marcadas como 'Deployment slot setting' son fijas a la ranura (sticky), ideales para cadenas de conexión distintas entre Staging y Production."
  },
  {
    "id": "az-104-recursos-de-proceso-q051",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 51,
    "type": "single",
    "prompt": "¿Qué servicio de Azure permite almacenar y administrar imágenes privadas de contenedores Docker y OCI integradas con AKS y App Service?",
    "options": [
      "Azure Blob Storage",
      "Azure Container Registry (ACR)",
      "Azure Artifacts únicamente",
      "Azure Files"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Container Registry (ACR) es un registro administrado y privado para imágenes de contenedores y artefactos OCI."
  },
  {
    "id": "az-104-recursos-de-proceso-q052",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 52,
    "type": "single",
    "prompt": "Al configurar el almacenamiento persistente para un contenedor en Azure Container Instances (ACI), ¿qué servicio de Azure se utiliza habitualmente para montar un volumen compartido?",
    "options": [
      "Azure Managed Disks directamente",
      "Azure Files",
      "Azure Queue Storage",
      "Azure Table Storage"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "ACI admite el montaje de recursos compartidos de Azure Files como volúmenes persistentes para conservar datos tras reiniciar el contenedor."
  },
  {
    "id": "az-104-recursos-de-proceso-q053",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 53,
    "type": "single",
    "prompt": "¿Cuál es la ventaja principal de Azure Container Apps frente a Azure Container Instances (ACI)?",
    "options": [
      "Container Apps soporta escalado automático basado en eventos/HTTP (KEDA), revisiones y división de tráfico integrados.",
      "Container Apps requiere administrar manualmente los nodos de Kubernetes.",
      "Container Apps solo soporta contenedores Windows.",
      "ACI no puede conectarse a redes virtuales."
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Azure Container Apps es un servicio sin servidor basado en Kubernetes que añade escalado por eventos (KEDA), revisiones, Dapr y tráfico dividido."
  },
  {
    "id": "az-104-recursos-de-proceso-q054",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 54,
    "type": "single",
    "prompt": "En una plantilla ARM, ¿qué sección se utiliza para definir valores que el usuario puede suministrar en tiempo de implementación (como el nombre de la VM o el tamaño)?",
    "options": [
      "variables",
      "parameters",
      "resources",
      "outputs"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La sección 'parameters' define las entradas configurables en el momento del despliegue de la plantilla ARM."
  },
  {
    "id": "az-104-recursos-de-proceso-q055",
    "exam": "AZ-104",
    "sectionId": "az-104-recursos-de-proceso",
    "section": "Recursos de proceso",
    "domain": "Recursos de proceso",
    "number": 55,
    "type": "single",
    "prompt": "¿Qué herramienta de Azure te permite compartir versiones de imágenes de máquinas virtuales entre múltiples regiones, suscripciones e inquilinos de forma replicada?",
    "options": [
      "Azure Compute Gallery (anteriormente Shared Image Gallery)",
      "Azure Storage Sync",
      "Azure Backup Vault",
      "Azure Migrate"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Azure Compute Gallery permite versionar, replicar globalmente y compartir imágenes de VM entre suscripciones y regiones."
  },
  {
    "id": "az-104-redes-virtuales-q056",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 56,
    "type": "single",
    "prompt": "Tienes una subred de Azure con el prefijo 10.0.1.0/24. ¿Cuántas direcciones IP están disponibles para asignar a máquinas virtuales y otros recursos?",
    "options": [
      "256",
      "254",
      "251",
      "250"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "Azure reserva 5 direcciones IP en cada subred (.0 red, .1 puerta de enlace, .2 y .3 DNS de Azure, y .255 difusión), dejando 256 - 5 = 251 disponibles."
  },
  {
    "id": "az-104-redes-virtuales-q057",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 57,
    "type": "single",
    "prompt": "Quieres conectar dos redes virtuales (VNet-A en West Europe y VNet-B en East US) para que el tráfico fluya privadamente por la red troncal de Microsoft con baja latencia y sin usar puertas de enlace VPN. ¿Qué debes configurar?",
    "options": [
      "Emparejamiento global de redes virtuales (Global VNet Peering)",
      "VPN de sitio a sitio",
      "Azure ExpressRoute",
      "Azure Front Door"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Global VNet Peering conecta redes virtuales en distintas regiones a través de la red troncal privada de Microsoft sin necesidad de gateways."
  },
  {
    "id": "az-104-redes-virtuales-q058",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 58,
    "type": "single",
    "prompt": "Has configurado VNet Peering entre VNet1 y VNet2, y también entre VNet2 y VNet3. ¿Pueden las VMs en VNet1 comunicarse directamente con las VMs en VNet3 de forma predeterminada?",
    "options": [
      "Sí, el peering es transitivo por defecto.",
      "No, VNet Peering no es transitivo por defecto.",
      "Sí, siempre que estén en la misma región.",
      "Sí, si comparten el mismo NSG."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "VNet Peering no es transitivo; para comunicar VNet1 y VNet3 necesitas peering directo entre ellas o un dispositivo virtual de red (NVA)/Azure Firewall en VNet2 con UDR."
  },
  {
    "id": "az-104-redes-virtuales-q059",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 59,
    "type": "single",
    "prompt": "En un Grupo de seguridad de red (NSG) de Azure, ¿cómo se evalúan las reglas de seguridad?",
    "options": [
      "De mayor número de prioridad a menor número de prioridad.",
      "De menor número de prioridad (100) a mayor número (4096), deteniéndose en la primera coincidencia.",
      "Todas las reglas Deny se evalúan siempre después de Allow.",
      "En orden alfabético por nombre de regla."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las reglas NSG se procesan por orden ascendente de prioridad (100 es más prioritaria que 200) y el procesamiento se detiene al encontrar la primera coincidencia."
  },
  {
    "id": "az-104-redes-virtuales-q060",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 60,
    "type": "single",
    "prompt": "¿Cuál es la diferencia principal entre un NSG asociado a una subred y un NSG asociado a una interfaz de red (NIC)?",
    "options": [
      "Solo se puede asociar un NSG a una subred o a una NIC, nunca a ambos.",
      "Para tráfico entrante, se evalúa primero el NSG de la subred y luego el de la NIC; para tráfico saliente, primero el de la NIC y luego el de la subred.",
      "El NSG de la NIC anula completamente las reglas del NSG de la subred.",
      "El NSG de la subred solo filtra tráfico UDP."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Ambos NSG se evalúan de forma independiente; un paquete debe ser permitido por ambos para atravesar el flujo."
  },
  {
    "id": "az-104-redes-virtuales-q061",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 61,
    "type": "single",
    "prompt": "Quieres simplificar las reglas de un NSG agrupando servidores web por rol lógico en lugar de mantener listas manuales de direcciones IP. ¿Qué recurso debes utilizar?",
    "options": [
      "Etiqueta de servicio (Service Tag)",
      "Grupo de seguridad de aplicaciones (Application Security Group - ASG)",
      "Ruta definida por el usuario (UDR)",
      "Azure Private Link"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los ASG permiten agrupar NICs de VMs lógicamente (por ejemplo, 'WebServers') y referenciarlos directamente como origen o destino en las reglas NSG."
  },
  {
    "id": "az-104-redes-virtuales-q062",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 62,
    "type": "single",
    "prompt": "¿Qué servicio de Azure proporciona conectividad RDP y SSH segura a tus máquinas virtuales directamente desde el navegador a través de TLS (puerto 443), sin asignar direcciones IP públicas a las VMs?",
    "options": [
      "Azure VPN Gateway",
      "Azure Bastion",
      "Azure Firewall",
      "Azure Application Gateway"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Bastion se implementa en una subred dedicada (AzureBastionSubnet) y permite acceso RDP/SSH seguro por navegador sin exponer IPs públicas en las VMs."
  },
  {
    "id": "az-104-redes-virtuales-q063",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 63,
    "type": "single",
    "prompt": "¿Cuál es el tamaño de prefijo mínimo requerido para la subred dedicada 'AzureBastionSubnet'?",
    "options": [
      "/29",
      "/28",
      "/26",
      "/24"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "AzureBastionSubnet requiere un prefijo de al menos /26 (64 direcciones) para admitir el escalado de instancias de Bastion."
  },
  {
    "id": "az-104-redes-virtuales-q064",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 64,
    "type": "single",
    "prompt": "Necesitas equilibrar el tráfico HTTP/HTTPS hacia varios servidores backend y enrutar las peticiones basándote en la ruta URL (por ejemplo, /imagenes/* a un grupo y /video/* a otro), además de incluir un WAF. ¿Qué servicio debes usar?",
    "options": [
      "Azure Load Balancer (capa 4)",
      "Azure Application Gateway (capa 7)",
      "Azure Traffic Manager",
      "Azure NAT Gateway"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Application Gateway es un equilibrador de carga de capa 7 que admite enrutamiento por ruta URL, terminación SSL y Web Application Firewall (WAF)."
  },
  {
    "id": "az-104-redes-virtuales-q065",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 65,
    "type": "single",
    "prompt": "¿En qué capa del modelo OSI opera Azure Load Balancer (Basic y Standard)?",
    "options": [
      "Capa 3 (Red)",
      "Capa 4 (Transporte - TCP/UDP)",
      "Capa 7 (Aplicación - HTTP/HTTPS)",
      "Capa 2 (Enlace de datos)"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Load Balancer opera en la capa 4 (TCP y UDP)."
  },
  {
    "id": "az-104-redes-virtuales-q066",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 66,
    "type": "single",
    "prompt": "Tienes una aplicación global desplegada en tres regiones de Azure y quieres dirigir a los usuarios mediante DNS al punto de conexión con menor latencia. ¿Qué servicio debes implementar?",
    "options": [
      "Azure Load Balancer",
      "Azure Application Gateway",
      "Azure Traffic Manager con método de enrutamiento Performance",
      "Azure Bastion"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "Azure Traffic Manager es un equilibrador global basado en DNS; el método Performance dirige el tráfico al punto de conexión con menor latencia de red."
  },
  {
    "id": "az-104-redes-virtuales-q067",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 67,
    "type": "single",
    "prompt": "Quieres forzar que todo el tráfico saliente a Internet (0.0.0.0/0) desde una subred pase por un dispositivo virtual de red (NVA) con IP 10.0.2.4 antes de salir. ¿Qué debes configurar?",
    "options": [
      "Una tabla de rutas con una Ruta definida por el usuario (UDR) con tipo de siguiente salto 'Virtual appliance' (10.0.2.4) y habilitar IP forwarding en la NIC del NVA.",
      "Un NSG con prioridad 100 que redirija el tráfico.",
      "Un VNet Peering hacia 0.0.0.0/0.",
      "Un Service Endpoint hacia Internet."
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Las UDR permiten anular las rutas del sistema de Azure; además, el NVA requiere tener habilitado el reenvío de IP (IP forwarding) en Azure y en su SO."
  },
  {
    "id": "az-104-redes-virtuales-q068",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 68,
    "type": "single",
    "prompt": "¿Qué ocurre si una máquina virtual en una subred tiene una IP pública asignada y la subred está asociada a un Azure NAT Gateway?",
    "options": [
      "Todo el tráfico saliente usa el NAT Gateway.",
      "El NAT Gateway tiene prioridad para el tráfico saliente sobre la IP pública a nivel de instancia, salvo el tráfico entrante iniciado hacia esa IP pública.",
      "Se produce un error de configuración y la VM pierde red.",
      "El NAT Gateway se desactiva automáticamente."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure NAT Gateway proporciona conectividad saliente (SNAT) predeterminada con mayor prioridad que las IPs públicas de instancia o Load Balancer."
  },
  {
    "id": "az-104-redes-virtuales-q069",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 69,
    "type": "single",
    "prompt": "¿Qué SKU de Azure Load Balancer requiere que las VMs del grupo de backend tengan un NSG explícito para permitir el tráfico entrante (es seguro por defecto)?",
    "options": [
      "Basic",
      "Standard",
      "Gateway únicamente",
      "Ninguno"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Load Balancer Standard es seguro de forma predeterminada (closed by default) y requiere reglas NSG explícitas para permitir tráfico entrante."
  },
  {
    "id": "az-104-redes-virtuales-q070",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 70,
    "type": "single",
    "prompt": "Quieres que una cuenta de almacenamiento sea accesible mediante una dirección IP privada perteneciente a tu propia red virtual, eliminando por completo la exposición a su punto de conexión público. ¿Qué debes implementar?",
    "options": [
      "Service Endpoint",
      "Private Endpoint (Azure Private Link)",
      "NAT Gateway",
      "Azure DNS público"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un Private Endpoint asigna una interfaz de red con IP privada de tu VNet al recurso PaaS, permitiendo deshabilitar completamente el acceso público."
  },
  {
    "id": "az-104-redes-virtuales-q071",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 71,
    "type": "single",
    "prompt": "¿Cuál es el nombre obligatorio de la subred donde se implementa una puerta de enlace de VPN (Azure VPN Gateway)?",
    "options": [
      "VPNSubnet",
      "GatewaySubnet",
      "AzureGatewaySubnet",
      "TransitSubnet"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure exige que la subred para VPN Gateway o ExpressRoute Gateway se llame exactamente 'GatewaySubnet'."
  },
  {
    "id": "az-104-redes-virtuales-q072",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 72,
    "type": "single",
    "prompt": "¿Qué recurso de Azure representa la dirección IP pública y el espacio de direcciones de tu dispositivo VPN local (on-premises) al configurar una conexión VPN de sitio a sitio (S2S)?",
    "options": [
      "Virtual Network Gateway",
      "Local Network Gateway",
      "Application Gateway",
      "ExpressRoute Circuit"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Local Network Gateway representa el entorno local (su IP pública de dispositivo VPN y los prefijos de red locales) en Azure."
  },
  {
    "id": "az-104-redes-virtuales-q073",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 73,
    "type": "single",
    "prompt": "Quieres resolver nombres de host internos (por ejemplo, app01.corp.local) automáticamente entre varias redes virtuales de Azure sin mantener servidores DNS propios. ¿Qué servicio debes usar?",
    "options": [
      "Azure DNS público",
      "Azure Private DNS Zone vinculada a las VNets",
      "Archivo hosts en cada VM",
      "Azure Traffic Manager"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las zonas de Azure Private DNS proporcionan resolución DNS interna y registro automático (autoregistration) para las VNets vinculadas."
  },
  {
    "id": "az-104-redes-virtuales-q074",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 74,
    "type": "single",
    "prompt": "¿Qué tipo de conexión permite a empleados individuales que trabajan desde casa conectarse de forma segura a una red virtual de Azure mediante OpenVPN, IKEv2 o SSTP?",
    "options": [
      "VPN de sitio a sitio (Site-to-Site)",
      "VPN de punto a sitio (Point-to-Site)",
      "VNet-to-VNet",
      "ExpressRoute Direct"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las conexiones VPN Point-to-Site (P2S) permiten conectar dispositivos cliente individuales a una VNet de Azure."
  },
  {
    "id": "az-104-redes-virtuales-q075",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 75,
    "type": "single",
    "prompt": "¿Qué herramienta dentro de Azure Network Watcher te permite comprobar si un paquete TCP específico desde una VM hacia una IP/puerto destino está permitido o bloqueado por un NSG o Azure Firewall?",
    "options": [
      "Connection Troubleshoot",
      "IP Flow Verify",
      "Packet Capture",
      "NSG Flow Logs"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "IP Flow Verify evalúa rápidamente si un paquete concreto es permitido o denegado e indica exactamente qué regla de seguridad causó la decisión."
  },
  {
    "id": "az-104-redes-virtuales-q076",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 76,
    "type": "single",
    "prompt": "¿Qué herramienta de Azure Network Watcher te muestra la ruta exacta que seguirá un paquete desde una VM (incluyendo si saldrá por Internet, un NVA o un VPN Gateway)?",
    "options": [
      "Next Hop",
      "Topology",
      "VPN Troubleshoot",
      "Effective Security Rules"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Next Hop determina el tipo de siguiente salto y la tabla de rutas que se aplica para un destino específico desde una VM."
  },
  {
    "id": "az-104-redes-virtuales-q077",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 77,
    "type": "single",
    "prompt": "¿Cuál es la ventaja principal de Azure ExpressRoute frente a una VPN de sitio a sitio sobre Internet?",
    "options": [
      "Es más económica para pequeñas oficinas.",
      "Ofrece conectividad privada dedicada que no atraviesa la Internet pública, con mayor ancho de banda, menor latencia y SLA garantizado.",
      "Se configura en menos de 5 minutos sin proveedor de telecomunicaciones.",
      "Cifra todo el tráfico con IPsec de forma nativa por defecto."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "ExpressRoute establece conexiones privadas a través de un proveedor de conectividad sin pasar por Internet pública, ofreciendo rendimiento predecible y mayor fiabilidad."
  },
  {
    "id": "az-104-redes-virtuales-q078",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 78,
    "type": "single",
    "prompt": "En una zona de Azure DNS pública, ¿qué tipo de registro permite apuntar el dominio raíz (apex, como contoso.com) directamente a un recurso de Azure (como un perfil de Traffic Manager o una IP pública) actualizándose automáticamente si cambia la IP?",
    "options": [
      "Registro CNAME",
      "Registro Alias (conjunto de registros A/AAAA con Alias)",
      "Registro PTR",
      "Registro TXT"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los registros Alias de Azure DNS permiten vincular el vértice de zona (apex) a recursos de Azure, algo que CNAME no permite según los estándares DNS."
  },
  {
    "id": "az-104-redes-virtuales-q079",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 79,
    "type": "single",
    "prompt": "¿Qué servicio de cortafuegos nativo de la nube en Azure ofrece inspección con estado (stateful), filtrado por FQDN (capa de aplicación), alta disponibilidad integrada y escalado automático?",
    "options": [
      "Network Security Group (NSG)",
      "Azure Firewall",
      "Azure Bastion",
      "Azure DDoS Basic"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Firewall es un servicio administrado de seguridad de red con reglas de red (L3/L4) y de aplicación (FQDN L7), inteligencia de amenazas y alta disponibilidad."
  },
  {
    "id": "az-104-redes-virtuales-q080",
    "exam": "AZ-104",
    "sectionId": "az-104-redes-virtuales",
    "section": "Redes virtuales",
    "domain": "Redes virtuales",
    "number": 80,
    "type": "single",
    "prompt": "Si una VM en Azure tiene asignada una dirección IP pública con SKU Standard, ¿cuál es su método de asignación?",
    "options": [
      "Dinámico por defecto",
      "Estático obligatoriamente",
      "DHCP local",
      "Solo IPv6"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las direcciones IP públicas con SKU Standard utilizan siempre asignación estática y son seguras por defecto."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q081",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 81,
    "type": "single",
    "prompt": "¿Cuál es la diferencia principal entre las Métricas (Metrics) y los Registros (Logs) en Azure Monitor?",
    "options": [
      "Las métricas son valores numéricos recopilados a intervalos regulares ideales para alertas casi en tiempo real; los registros almacenan datos detallados consultables con KQL.",
      "Las métricas solo se usan en máquinas virtuales y los registros solo en App Service.",
      "Las métricas se almacenan indefinidamente gratis y los registros solo 24 horas.",
      "Los registros no permiten crear alertas."
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Las métricas son series temporales numéricas ligeras y rápidas; los registros (Log Analytics) almacenan eventos y trazas detalladas analizadas con KQL."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q082",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 82,
    "type": "single",
    "prompt": "¿Qué lenguaje de consulta se utiliza en Azure Monitor Logs (Log Analytics Workspace) para analizar registros de eventos y rendimiento?",
    "options": [
      "SQL estándar",
      "KQL (Kusto Query Language)",
      "GraphQL",
      "PowerShell"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Log Analytics utiliza KQL (Kusto Query Language) para consultar y agregar grandes volúmenes de registros."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q083",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 83,
    "type": "single",
    "prompt": "Quieres ver quién eliminó una máquina virtual en tu suscripción hace dos semanas. ¿Dónde debes buscar esa información?",
    "options": [
      "Registros de diagnóstico del SO invitado",
      "Registro de actividad (Activity Log) de Azure",
      "Azure Advisor",
      "Métricas de plataforma"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El Activity Log registra todas las operaciones del plano de control (quién hizo qué y cuándo) y conserva los datos durante 90 días."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q084",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 84,
    "type": "single",
    "prompt": "¿Cuánto tiempo conserva Azure Monitor el Registro de actividad (Activity Log) de forma predeterminada antes de eliminarlo, si no se exporta a Log Analytics o Storage?",
    "options": [
      "30 días",
      "60 días",
      "90 días",
      "365 días"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "El Activity Log se retiene durante 90 días de forma gratuita; para retenciones mayores debe enviarse a Log Analytics o a una cuenta de Storage."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q085",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 85,
    "type": "single",
    "prompt": "En Azure Monitor, ¿qué recurso define la lista de notificaciones (correo, SMS, push) y acciones automatizadas (Webhook, Azure Function, Logic App) que se ejecutan cuando se dispara una alerta?",
    "options": [
      "Diagnostic Setting",
      "Action Group (Grupo de acciones)",
      "Alert Processing Rule",
      "Data Collection Rule"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un Action Group agrupa los destinatarios de notificaciones y las acciones automatizadas que se invocan al activarse una regla de alerta."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q086",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 86,
    "type": "single",
    "prompt": "¿Qué agente moderno recomienda Microsoft instalar en máquinas virtuales Windows y Linux para recopilar registros del sistema operativo y enviarlos a Azure Monitor mediante Reglas de recopilación de datos (DCR)?",
    "options": [
      "Log Analytics Agent (MMA/OMS)",
      "Azure Monitor Agent (AMA)",
      "Windows Diagnostics Extension (WAD)",
      "Telegraf únicamente"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Monitor Agent (AMA) reemplaza a los agentes heredados (MMA/OMS) y utiliza Data Collection Rules (DCR) para una recopilación granular."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q087",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 87,
    "type": "single",
    "prompt": "¿Qué herramienta de Azure Monitor proporciona supervisión de rendimiento de aplicaciones (APM), mapas de dependencias, tiempos de respuesta y seguimiento de excepciones para aplicaciones web?",
    "options": [
      "VM Insights",
      "Application Insights",
      "Network Watcher",
      "Azure Service Health"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Application Insights supervisa aplicaciones en tiempo real, detectando anomalías de rendimiento, errores y dependencias externas."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q088",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 88,
    "type": "single",
    "prompt": "¿Qué servicio de Azure ofrece recomendaciones personalizadas sobre costes, seguridad, fiabilidad, excelencia operativa y rendimiento para tus recursos desplegados?",
    "options": [
      "Azure Monitor",
      "Azure Advisor",
      "Azure Service Health",
      "Azure Policy"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Advisor analiza tus configuraciones y telemetría para ofrecer recomendaciones prácticas alineadas con el Well-Architected Framework."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q089",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 89,
    "type": "single",
    "prompt": "Quieres saber si existe una interrupción activa de un servicio de Azure o un mantenimiento planeado que afecte específicamente a tus suscripciones y regiones. ¿Dónde debes consultar?",
    "options": [
      "Azure Advisor",
      "Azure Service Health",
      "Activity Log únicamente",
      "Azure Cost Management"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Service Health ofrece una vista personalizada de incidencias, mantenimientos planeados y avisos que afectan a tus recursos específicos."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q090",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 90,
    "type": "single",
    "prompt": "Necesitas realizar copias de seguridad diarias de varias máquinas virtuales de Azure y restaurar archivos individuales si un usuario los borra. ¿Qué recurso debes crear primero en la misma región que las VMs?",
    "options": [
      "Storage Account con LRS únicamente",
      "Recovery Services Vault",
      "Log Analytics Workspace",
      "Azure Automation Account"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Azure Backup utiliza un Recovery Services Vault ubicado en la misma región que las VMs que se van a respaldar."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q091",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 91,
    "type": "single",
    "prompt": "Al configurar Azure Backup para una máquina virtual de Azure, ¿cuál es el período de retención de instantáneas locales (Instant Restore) predeterminado antes de transferir los datos al almacén?",
    "options": [
      "1 día",
      "2 días (configurable de 1 a 5 días en directivas estándar)",
      "30 días",
      "90 días"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En la directiva estándar de Azure Backup para VMs, las instantáneas de restauración instantánea se retienen 2 días por defecto (ajustable de 1 a 5 días)."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q092",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 92,
    "type": "single",
    "prompt": "Un administrador intenta eliminar un Recovery Services Vault que ya no necesita, pero Azure bloquea la eliminación. ¿Cuál es la causa más común?",
    "options": [
      "El almacén debe tener más de 30 días para eliminarse.",
      "Aún contiene elementos protegidos o elementos en estado de eliminación temporal (Soft Delete).",
      "Los Recovery Services Vault nunca se pueden eliminar.",
      "Requiere detener primero todas las VMs de la suscripción."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Para eliminar un Recovery Services Vault debes detener las copias, eliminar los datos de respaldo y deshabilitar/purgar los elementos en Soft Delete."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q093",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 93,
    "type": "single",
    "prompt": "¿Cuál es la diferencia principal entre Azure Backup y Azure Site Recovery (ASR)?",
    "options": [
      "Azure Backup está orientado a copias de seguridad y retención a largo plazo; Azure Site Recovery está orientado a la replicación continua y conmutación por error (DR) con bajo RPO/RTO.",
      "Azure Site Recovery solo funciona con servidores locales y no con VMs de Azure.",
      "Azure Backup replica discos en tiempo real cada segundo.",
      "No existe ninguna diferencia técnica, son el mismo servicio."
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Azure Backup protege datos con puntos de recuperación periódicos y retención prolongada; ASR replica cargas de trabajo continuamente para recuperación ante desastres (DR)."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q094",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 94,
    "type": "single",
    "prompt": "Quieres realizar una prueba de recuperación ante desastres (Test Failover) con Azure Site Recovery para validar que tus VMs replicadas arrancan correctamente en la región secundaria sin interrumpir producción. ¿Qué ocurre durante el Test Failover?",
    "options": [
      "Las VMs de producción se apagan temporalmente.",
      "Se crean VMs de prueba en una red virtual aislada en la región secundaria sin afectar a las VMs de producción ni a la replicación.",
      "Se elimina la replicación actual y debe reconfigurarse.",
      "Se redirige el tráfico DNS de producción a la región secundaria."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Test Failover valida el plan de recuperación en una red virtual aislada de pruebas sin impactar el entorno productivo."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q095",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 95,
    "type": "single",
    "prompt": "En Azure Backup, ¿qué funcionalidad protege los datos de copia de seguridad frente a ataques de ransomware manteniéndolos recuperables durante 14 días adicionales incluso si alguien los elimina?",
    "options": [
      "Inmutabilidad únicamente",
      "Eliminación temporal (Soft Delete) para Azure Backup",
      "Instant Restore",
      "Geo-redundancy"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Soft Delete en Azure Backup retiene los datos eliminados durante 14 días adicionales sin coste, permitiendo recuperarlos ante borrados maliciosos o accidentales."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q096",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 96,
    "type": "single",
    "prompt": "Deseas enviar los registros de diagnóstico de un Azure Key Vault a un Log Analytics Workspace para auditar todos los accesos a secretos. ¿Qué debes configurar en el Key Vault?",
    "options": [
      "Alert Processing Rule",
      "Diagnostic Settings (Configuración de diagnóstico)",
      "Action Group",
      "Azure Policy con efecto Deny"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los Diagnostic Settings permiten enrutar registros de recursos y métricas de plataforma hacia Log Analytics, Storage Account o Event Hubs."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q097",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 97,
    "type": "single",
    "prompt": "En una regla de alerta de métrica de Azure Monitor, quieres suprimir las notificaciones de todas las alertas durante una ventana de mantenimiento programada todos los domingos de 02:00 a 04:00. ¿Qué debes configurar?",
    "options": [
      "Deshabilitar manualmente cada regla de alerta cada semana.",
      "Una regla de procesamiento de alertas (Alert Processing Rule) con programación recurrente para suprimir grupos de acciones.",
      "Un bloqueo ReadOnly en Azure Monitor.",
      "Eliminar el Action Group temporalmente."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las Alert Processing Rules permiten suprimir notificaciones durante ventanas de mantenimiento planificadas o añadir grupos de acciones dinámicamente."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q098",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 98,
    "type": "single",
    "prompt": "¿Qué utilidad de Azure Backup instalarías en un servidor Windows Server local (on-premises) para hacer copias de seguridad de archivos y carpetas directamente en un Recovery Services Vault sin usar System Center?",
    "options": [
      "Azure Monitor Agent",
      "Agente de Microsoft Azure Recovery Services (MARS)",
      "Azure File Sync Agent",
      "Azure Connected Machine Agent"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El agente MARS permite realizar copias de seguridad de archivos, carpetas y estado del sistema desde máquinas Windows directamente a Azure."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q099",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 99,
    "type": "single",
    "prompt": "¿Qué consulta KQL en Log Analytics devuelve los 10 eventos de error más recientes de la tabla Event en las últimas 24 horas?",
    "options": [
      "Event | where TimeGenerated > ago(24h) and EventLevelName == 'Error' | top 10 by TimeGenerated desc",
      "SELECT TOP 10 * FROM Event WHERE Level = 'Error'",
      "Event | filter Level == 'Error' | limit 10",
      "search Event | sort by TimeGenerated asc | take 10"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "En KQL se encadenan operadores con '|': 'where' filtra por tiempo y nivel, y 'top 10 by TimeGenerated desc' devuelve los 10 más recientes."
  },
  {
    "id": "az-104-supervision-y-mantenimiento-q100",
    "exam": "AZ-104",
    "sectionId": "az-104-supervision-y-mantenimiento",
    "section": "Supervisión y mantenimiento",
    "domain": "Supervisión y mantenimiento",
    "number": 100,
    "type": "single",
    "prompt": "Tienes habilitado Azure Backup con redundancia GRS en un Recovery Services Vault. ¿Qué opción adicional debes activar en el almacén para poder restaurar tus VMs en la región secundaria emparejada si la región primaria sufre una caída total?",
    "options": [
      "Soft Delete",
      "Restauración entre regiones (Cross Region Restore - CRR)",
      "Instant Restore",
      "MARS Agent"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Cross Region Restore (CRR) permite restaurar datos de respaldo en la región secundaria emparejada en cualquier momento (requiere redundancia GRS)."
  }
];

export const SECPLUS_PRACTICE_SECTIONS: PracticeSectionMeta[] = [
  {
    "id": "security+-conceptos-generales-de-seguridad",
    "exam": "Security+",
    "title": "Conceptos generales de seguridad",
    "questionCount": 15
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "exam": "Security+",
    "title": "Amenazas, vulnerabilidades y mitigaciones",
    "questionCount": 25
  },
  {
    "id": "security+-arquitectura-de-seguridad",
    "exam": "Security+",
    "title": "Arquitectura de seguridad",
    "questionCount": 20
  },
  {
    "id": "security+-operaciones-de-seguridad",
    "exam": "Security+",
    "title": "Operaciones de seguridad",
    "questionCount": 25
  },
  {
    "id": "security+-gestion-y-supervision-de-programas-de-seguridad",
    "exam": "Security+",
    "title": "Gestión y supervisión de programas de seguridad",
    "questionCount": 15
  }
];

export const SECPLUS_PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    "id": "security+-conceptos-generales-de-seguridad-q001",
    "exam": "Security+",
    "sectionId": "security+-conceptos-generales-de-seguridad",
    "section": "Conceptos generales de seguridad",
    "domain": "Conceptos generales de seguridad",
    "number": 1,
    "type": "single",
    "prompt": "¿Qué propiedad de la tríada CIA garantiza que los datos no hayan sido alterados de forma no autorizada durante su almacenamiento o transmisión?",
    "options": [
      "Confidencialidad",
      "Integridad",
      "Disponibilidad",
      "No repudio"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La integridad asegura la exactitud y completitud de los datos, verificable habitualmente mediante hashes criptográficos y firmas digitales."
  },
  {
    "id": "security+-conceptos-generales-de-seguridad-q002",
    "exam": "Security+",
    "sectionId": "security+-conceptos-generales-de-seguridad",
    "section": "Conceptos generales de seguridad",
    "domain": "Conceptos generales de seguridad",
    "number": 2,
    "type": "single",
    "prompt": "¿Qué tipo de control de seguridad es un cartel de advertencia de 'Zona videovigilada' o una valla perimetral diseñada para desalentar a posibles intrusos?",
    "options": [
      "Control detectivo",
      "Control disuasorio (Deterrent)",
      "Control correctivo",
      "Control compensatorio"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los controles disuasorios buscan desincentivar un ataque antes de que ocurra (carteles, iluminación, vallas visibles)."
  },
  {
    "id": "security+-conceptos-generales-de-seguridad-q003",
    "exam": "Security+",
    "sectionId": "security+-conceptos-generales-de-seguridad",
    "section": "Conceptos generales de seguridad",
    "domain": "Conceptos generales de seguridad",
    "number": 3,
    "type": "single",
    "prompt": "¿Qué principio de la arquitectura Zero Trust establece que nunca se debe confiar implícitamente en un usuario o dispositivo por estar dentro de la red corporativa interna?",
    "options": [
      "Seguridad por oscuridad",
      "Nunca confiar, siempre verificar (Never trust, always verify)",
      "Defensa perimetral única",
      "Separación de redes físicas"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Zero Trust exige verificación continua basada en identidad, estado del dispositivo y contexto de cada solicitud, sin confianza implícita por ubicación de red."
  },
  {
    "id": "security+-conceptos-generales-de-seguridad-q004",
    "exam": "Security+",
    "sectionId": "security+-conceptos-generales-de-seguridad",
    "section": "Conceptos generales de seguridad",
    "domain": "Conceptos generales de seguridad",
    "number": 4,
    "type": "single",
    "prompt": "¿Qué propiedad criptográfica impide que el remitente de un mensaje firmado con su clave privada pueda negar posteriormente haberlo enviado?",
    "options": [
      "Confidencialidad",
      "Disponibilidad",
      "No repudio (Non-repudiation)",
      "Ofuscación"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "Las firmas digitales generadas con la clave privada del remitente proporcionan autenticación, integridad y no repudio."
  },
  {
    "id": "security+-conceptos-generales-de-seguridad-q005",
    "exam": "Security+",
    "sectionId": "security+-conceptos-generales-de-seguridad",
    "section": "Conceptos generales de seguridad",
    "domain": "Conceptos generales de seguridad",
    "number": 5,
    "type": "single",
    "prompt": "¿Cuál es la diferencia principal entre cifrado simétrico y cifrado asimétrico?",
    "options": [
      "El simétrico usa la misma clave para cifrar y descifrar y es más rápido; el asimétrico usa un par de claves (pública y privada).",
      "El asimétrico es mucho más rápido que el simétrico para grandes volúmenes de datos.",
      "AES es un algoritmo asimétrico y RSA es simétrico.",
      "El cifrado simétrico no proporciona confidencialidad."
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Cifrado simétrico (AES, ChaCha20) usa una clave compartida y es muy eficiente; el asimétrico (RSA, ECC) usa clave pública/privada."
  },
  {
    "id": "security+-conceptos-generales-de-seguridad-q006",
    "exam": "Security+",
    "sectionId": "security+-conceptos-generales-de-seguridad",
    "section": "Conceptos generales de seguridad",
    "domain": "Conceptos generales de seguridad",
    "number": 6,
    "type": "single",
    "prompt": "¿Qué componente de hardware integrado en la placa base almacena de forma segura claves criptográficas y realiza mediciones de integridad del arranque (como con BitLocker)?",
    "options": [
      "HSM en la nube únicamente",
      "TPM (Trusted Platform Module)",
      "BIOS sin UEFI",
      "Tarjeta de red NIC"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El TPM es un chip criptográfico dedicado que almacena claves y valida la integridad del proceso de arranque del sistema."
  },
  {
    "id": "security+-conceptos-generales-de-seguridad-q007",
    "exam": "Security+",
    "sectionId": "security+-conceptos-generales-de-seguridad",
    "section": "Conceptos generales de seguridad",
    "domain": "Conceptos generales de seguridad",
    "number": 7,
    "type": "single",
    "prompt": "En una Infraestructura de Clave Pública (PKI), ¿qué protocolo permite a un navegador web verificar en tiempo real si un certificado digital ha sido revocado sin descargar una CRL completa?",
    "options": [
      "SCEP",
      "OCSP (Online Certificate Status Protocol)",
      "LDAP",
      "SSH"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "OCSP consulta en tiempo real el estado de revocación de un certificado; OCSP Stapling permite al propio servidor adjuntar esa respuesta firmada."
  },
  {
    "id": "security+-conceptos-generales-de-seguridad-q008",
    "exam": "Security+",
    "sectionId": "security+-conceptos-generales-de-seguridad",
    "section": "Conceptos generales de seguridad",
    "domain": "Conceptos generales de seguridad",
    "number": 8,
    "type": "single",
    "prompt": "¿Qué técnica criptográfica añade un valor aleatorio único a cada contraseña antes de calcular su hash para inutilizar las tablas arcoíris (rainbow tables)?",
    "options": [
      "Hashing simple con MD5",
      "Salting (uso de sal)",
      "Codificación Base64",
      "Esteganografía"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El salting asegura que dos usuarios con la misma contraseña produzcan hashes completamente diferentes, frustrando ataques con rainbow tables."
  },
  {
    "id": "security+-conceptos-generales-de-seguridad-q009",
    "exam": "Security+",
    "sectionId": "security+-conceptos-generales-de-seguridad",
    "section": "Conceptos generales de seguridad",
    "domain": "Conceptos generales de seguridad",
    "number": 9,
    "type": "single",
    "prompt": "¿Cuál de los siguientes pares de factores constituye una verdadera Autenticación Multifactor (MFA)?",
    "options": [
      "Una contraseña y un PIN",
      "Una contraseña (algo que sabes) y un código TOTP en el móvil (algo que tienes)",
      "Tu huella dactilar y reconocimiento facial únicamente",
      "Un nombre de usuario y una pregunta de seguridad"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "MFA requiere al menos dos categorías distintas: algo que sabes, algo que tienes o algo que eres."
  },
  {
    "id": "security+-conceptos-generales-de-seguridad-q010",
    "exam": "Security+",
    "sectionId": "security+-conceptos-generales-de-seguridad",
    "section": "Conceptos generales de seguridad",
    "domain": "Conceptos generales de seguridad",
    "number": 10,
    "type": "single",
    "prompt": "¿Qué técnica de protección de datos sustituye un número de tarjeta de crédito real por un identificador aleatorio sin relación matemática con el dato original, almacenando el mapeo en una bóveda segura?",
    "options": [
      "Hashing",
      "Tokenización (Tokenization)",
      "Enmascaramiento simple",
      "Compresión"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La tokenización reemplaza datos sensibles por tokens no reversibles matemáticamente, muy utilizada en cumplimiento PCI-DSS."
  },
  {
    "id": "security+-conceptos-generales-de-seguridad-q011",
    "exam": "Security+",
    "sectionId": "security+-conceptos-generales-de-seguridad",
    "section": "Conceptos generales de seguridad",
    "domain": "Conceptos generales de seguridad",
    "number": 11,
    "type": "single",
    "prompt": "¿Qué medida de seguridad física impide que una persona no autorizada pase detrás de un empleado autorizado a través de un acceso restringido mediante dos puertas enclavadas donde solo una puede abrirse a la vez?",
    "options": [
      "Torno simple",
      "Esclusa de acceso (Access Control Vestibule / Mantrap)",
      "Cerradura de teclado",
      "Cámara CCTV"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un vestíbulo de control de acceso (mantrap) impide el tailgating/piggybacking al exigir autenticación entre dos puertas interbloqueadas."
  },
  {
    "id": "security+-conceptos-generales-de-seguridad-q012",
    "exam": "Security+",
    "sectionId": "security+-conceptos-generales-de-seguridad",
    "section": "Conceptos generales de seguridad",
    "domain": "Conceptos generales de seguridad",
    "number": 12,
    "type": "single",
    "prompt": "¿Qué técnica consiste en ocultar información secreta dentro de otro archivo aparentemente inofensivo, como una imagen PNG o un archivo de audio?",
    "options": [
      "Cifrado homomórfico",
      "Esteganografía",
      "Hashing",
      "Ofuscación de código"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La esteganografía oculta la propia existencia del mensaje secreto dentro de un medio portador."
  },
  {
    "id": "security+-conceptos-generales-de-seguridad-q013",
    "exam": "Security+",
    "sectionId": "security+-conceptos-generales-de-seguridad",
    "section": "Conceptos generales de seguridad",
    "domain": "Conceptos generales de seguridad",
    "number": 13,
    "type": "single",
    "prompt": "¿Qué función criptográfica de estiramiento de claves (key stretching) está diseñada específicamente para ralentizar ataques de fuerza bruta sobre hashes de contraseñas?",
    "options": [
      "SHA-1",
      "Argon2 / bcrypt / PBKDF2",
      "AES-128",
      "Base64"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Algoritmos como Argon2, bcrypt y PBKDF2 aplican iteraciones costosas en CPU/memoria para resistir ataques de fuerza bruta por GPU."
  },
  {
    "id": "security+-conceptos-generales-de-seguridad-q014",
    "exam": "Security+",
    "sectionId": "security+-conceptos-generales-de-seguridad",
    "section": "Conceptos generales de seguridad",
    "domain": "Conceptos generales de seguridad",
    "number": 14,
    "type": "single",
    "prompt": "¿Qué tipo de control de seguridad es un sistema de prevención de intrusiones (IPS) configurado en línea para bloquear tráfico malicioso automáticamente?",
    "options": [
      "Control preventivo y técnico",
      "Control físico y disuasorio",
      "Control administrativo",
      "Control correctivo únicamente"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Un IPS en línea bloquea activamente ataques antes de que alcancen su objetivo, siendo un control técnico preventivo."
  },
  {
    "id": "security+-conceptos-generales-de-seguridad-q015",
    "exam": "Security+",
    "sectionId": "security+-conceptos-generales-de-seguridad",
    "section": "Conceptos generales de seguridad",
    "domain": "Conceptos generales de seguridad",
    "number": 15,
    "type": "single",
    "prompt": "¿Qué tecnología de detección utiliza servidores, cuentas o archivos señuelo deliberadamente desplegados para atraer y estudiar a los atacantes dentro de una red?",
    "options": [
      "Honeypot / Honeynet / Honeyfile",
      "Firewall de próxima generación",
      "SIEM",
      "Proxy inverso"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Los honeypots y honeyfiles actúan como trampas de engaño (deception technology) para detectar intrusiones tempranamente."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q016",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 16,
    "type": "single",
    "prompt": "Un atacante envía un correo electrónico altamente personalizado al director financiero haciéndose pasar por el CEO para solicitar una transferencia bancaria urgente. ¿Cómo se denomina este ataque?",
    "options": [
      "Phishing masivo",
      "Whaling (o Business Email Compromise / BEC)",
      "Vishing",
      "Smishing"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Whaling es un tipo de spear phishing dirigido específicamente a altos ejecutivos (C-level), frecuentemente asociado a fraudes BEC."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q017",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 17,
    "type": "single",
    "prompt": "¿Qué tipo de ataque de ingeniería social utiliza llamadas telefónicas fraudulentas para engañar a la víctima?",
    "options": [
      "Smishing",
      "Vishing (Voice Phishing)",
      "Pharming",
      "Typosquatting"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Vishing = phishing por voz/teléfono; Smishing = phishing por SMS."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q018",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 18,
    "type": "single",
    "prompt": "Un atacante inyecta código JavaScript malicioso en el campo de comentarios de un foro web, de modo que el script se ejecuta automáticamente en el navegador de cualquier usuario que visite esa página. ¿Qué vulnerabilidad se está explotando?",
    "options": [
      "Inyección SQL (SQLi)",
      "Cross-Site Scripting almacenado (Stored XSS)",
      "Cross-Site Request Forgery (CSRF)",
      "Buffer Overflow"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Stored XSS persiste el payload malicioso en el servidor y lo ejecuta en el navegador de todos los usuarios que visualizan el contenido."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q019",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 19,
    "type": "single",
    "prompt": "¿Cuál es la defensa principal y más efectiva contra ataques de inyección SQL (SQL Injection) en el desarrollo de aplicaciones?",
    "options": [
      "Ocultar los mensajes de error en el servidor web únicamente",
      "Usar consultas parametrizadas (Prepared Statements) y validación estricta de entradas",
      "Cambiar el puerto de la base de datos",
      "Cifrar el disco del servidor SQL"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las consultas parametrizadas separan estrictamente el código SQL de los datos suministrados por el usuario, impidiendo la inyección."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q020",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 20,
    "type": "single",
    "prompt": "¿Qué tipo de ataque intenta iniciar sesión en miles de cuentas de usuario distintas probando una misma contraseña muy común (como 'Verano2026!') para evitar activar bloqueos de cuenta?",
    "options": [
      "Fuerza bruta clásica sobre una sola cuenta",
      "Password Spraying",
      "Pass-the-Hash",
      "Keylogging"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Password Spraying prueba pocas contraseñas muy comunes contra muchos usuarios distintos, eludiendo los umbrales de bloqueo por intentos fallidos."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q021",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 21,
    "type": "single",
    "prompt": "¿Qué tipo de ataque utiliza listas de pares usuario/contraseña filtrados en brechas de datos de otros sitios web para probarlos automáticamente en tu aplicación?",
    "options": [
      "Credential Stuffing",
      "Dictionary Attack",
      "Rainbow Table Attack",
      "Birthday Attack"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Credential Stuffing explota la reutilización de contraseñas por parte de los usuarios probando credenciales filtradas de otros servicios."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q022",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 22,
    "type": "single",
    "prompt": "¿Qué tipo de malware cifra los archivos de una víctima y exige un rescate económico a cambio de la clave de descifrado (y a menudo amenaza con publicar los datos robados)?",
    "options": [
      "Spyware",
      "Ransomware",
      "Adware",
      "Rootkit de arranque únicamente"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El ransomware cifra datos críticos y emplea frecuentemente doble extorsión (cifrado + exfiltración)."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q023",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 23,
    "type": "single",
    "prompt": "¿Qué tipo de malware se oculta profundamente en el sistema operativo (a veces a nivel de kernel) modificando herramientas del sistema para permanecer invisible ante administradores y antivirus?",
    "options": [
      "Gusano (Worm)",
      "Rootkit",
      "Bomba lógica",
      "Keylogger simple"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un rootkit oculta procesos, archivos o conexiones de red para mantener acceso privilegiado persistente sin ser detectado."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q024",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 24,
    "type": "single",
    "prompt": "Un atacante compromete una biblioteca de código abierto popular utilizada por cientos de empresas en sus pipelines de compilación para inyectar una puerta trasera en sus productos. ¿Qué tipo de ataque es este?",
    "options": [
      "Ataque a la cadena de suministro (Supply Chain Attack)",
      "Watering Hole",
      "Man-in-the-Browser",
      "DNS Poisoning"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Un ataque a la cadena de suministro compromete a un proveedor de software o dependencia de terceros para alcanzar a sus clientes."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q025",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 25,
    "type": "single",
    "prompt": "¿Qué es una vulnerabilidad de día cero (Zero-Day)?",
    "options": [
      "Una vulnerabilidad que solo afecta a sistemas con menos de 24 horas instalados.",
      "Una vulnerabilidad desconocida previamente para el fabricante para la cual aún no existe un parche oficial.",
      "Un ataque que dura exactamente cero días.",
      "Una vulnerabilidad de gravedad baja."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un Zero-Day es un fallo recién descubierto o explotado activamente antes de que el proveedor disponga de corrección."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q026",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 26,
    "type": "single",
    "prompt": "Un atacante compromete un sitio web de noticias frecuentado por ingenieros de una empresa objetivo e inyecta un exploit para infectar sus navegadores cuando lo visitan. ¿Cómo se llama este ataque?",
    "options": [
      "Typosquatting",
      "Watering Hole Attack",
      "Pretexting",
      "Shoulder Surfing"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En un Watering Hole, el atacante infecta un sitio legítimo que sabe que su grupo objetivo visita con frecuencia."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q027",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 27,
    "type": "single",
    "prompt": "¿Qué vulnerabilidad ocurre cuando un programa escribe más datos en un área de memoria fija de los que puede contener, sobrescribiendo memoria adyacente y potencialmente ejecutando código arbitrario?",
    "options": [
      "Race Condition",
      "Desbordamiento de búfer (Buffer Overflow)",
      "Directory Traversal",
      "CSRF"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El desbordamiento de búfer (stack o heap overflow) permite corromper la memoria o secuestrar el flujo de ejecución."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q028",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 28,
    "type": "single",
    "prompt": "Un atacante manipula la URL 'https://ejemplo.com/descargar?archivo=../../../../etc/passwd' para leer archivos confidenciales del servidor. ¿Qué tipo de ataque es?",
    "options": [
      "SQL Injection",
      "Directory Traversal (Path Traversal)",
      "XSS reflejado",
      "SSRF"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Directory Traversal utiliza secuencias como '../' para escapar del directorio raíz previsto y acceder a archivos arbitrarios del servidor."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q029",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 29,
    "type": "single",
    "prompt": "¿Qué tipo de actor de amenaza cuenta con grandes recursos financieros, opera con sigilo durante meses o años y suele perseguir objetivos geopolíticos o de espionaje industrial?",
    "options": [
      "Script Kiddie",
      "Amenaza Persistente Avanzada (APT / Estado-nación)",
      "Hacktivista ocasional",
      "Shadow IT"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las APT (frecuentemente patrocinadas por Estados-nación) poseen recursos sofisticados, exploits zero-day y persistencia a largo plazo."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q030",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 30,
    "type": "single",
    "prompt": "¿Qué ataque de denegación de servicio distribuido (DDoS) envía pequeñas consultas UDP con la IP origen falsificada de la víctima hacia servidores DNS o NTP públicos para inundar a la víctima con respuestas enormes?",
    "options": [
      "SYN Flood",
      "Ataque de amplificación y reflexión (Amplification/Reflection DDoS)",
      "Ping of Death",
      "ARP Flooding"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los ataques de reflexión/amplificación (DNS, NTP, memcached) aprovechan respuestas mucho mayores que la petición enviadas a la IP suplantada de la víctima."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q031",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 31,
    "type": "single",
    "prompt": "¿Qué tipo de ataque de red inalámbrica crea un punto de acceso Wi-Fi falso con el mismo SSID que una red legítima para engañar a los clientes y capturar su tráfico?",
    "options": [
      "Bluejacking",
      "Evil Twin",
      "Jamming",
      "WPS Pixie Dust"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un Evil Twin imita el SSID de una red Wi-Fi legítima (a menudo con mayor potencia de señal) para realizar ataques On-Path/MITM."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q032",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 32,
    "type": "single",
    "prompt": "¿Qué vulnerabilidad de aplicación ocurre cuando un servidor verifica un permiso o estado y, en el breve instante antes de usar el recurso, un atacante cambia el estado (TOCTOU)?",
    "options": [
      "Memory Leak",
      "Condición de carrera (Race Condition)",
      "Integer Overflow",
      "Null Pointer Dereference"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Time-of-Check to Time-of-Use (TOCTOU) es una clase de condición de carrera explotada para eludir comprobaciones de seguridad."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q033",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 33,
    "type": "single",
    "prompt": "¿Qué defensa en aplicaciones web impide ataques CSRF (Cross-Site Request Forgery) asegurando que cada formulario o solicitud crítica provenga legítimamente de la propia sesión del usuario?",
    "options": [
      "Tokens anti-CSRF sincronizados y atributo SameSite en cookies",
      "Cifrado TLS únicamente",
      "Deshabilitar JavaScript en el servidor",
      "Usar GET para operaciones destructivas"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Los tokens anti-CSRF impredecibles y las cookies con atributo SameSite=Strict/Lax mitigan los ataques CSRF."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q034",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 34,
    "type": "single",
    "prompt": "¿Qué tipo de ataque sin archivos (fileless malware) abusa de herramientas legítimas ya instaladas en el sistema operativo como PowerShell, WMI o PsExec para evitar dejar ejecutables maliciosos en disco?",
    "options": [
      "Living off the Land (LotL)",
      "Bomba lógica",
      "Troyano clásico",
      "Ransomware de sector de arranque"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Living off the Land utiliza binarios legítimos del SO (LOLBins) y ejecución en memoria para evadir antivirus tradicionales basados en firmas."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q035",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 35,
    "type": "single",
    "prompt": "¿Cuál es la diferencia principal entre una vulnerabilidad, una amenaza y un riesgo?",
    "options": [
      "Son sinónimos exactos.",
      "Una vulnerabilidad es una debilidad; una amenaza es un agente o evento capaz de explotarla; el riesgo es la probabilidad e impacto de que la amenaza explote la vulnerabilidad.",
      "El riesgo siempre se puede reducir a cero.",
      "Una amenaza siempre es interna y una vulnerabilidad siempre es externa."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Riesgo = Probabilidad × Impacto de que una amenaza explote una vulnerabilidad sobre un activo."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q036",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 36,
    "type": "single",
    "prompt": "Un atacante registra dominios como 'm1crosoft.com' o 'goggle.com' para aprovechar errores al teclear de los usuarios y mostrar páginas falsas de inicio de sesión. ¿Cómo se llama esta técnica?",
    "options": [
      "Watering Hole",
      "Typosquatting",
      "Pretexting",
      "Dumpster Diving"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Typosquatting registra variantes tipográficas de dominios populares para capturar tráfico por error de escritura."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q037",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 37,
    "type": "single",
    "prompt": "¿Qué ataque fuerza a un navegador o cliente a utilizar una versión antigua y débil de TLS (o HTTP en texto plano) durante la negociación de una conexión segura?",
    "options": [
      "Replay Attack",
      "Downgrade Attack",
      "Brute Force",
      "Smurf Attack"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un Downgrade Attack obliga a reducir el nivel criptográfico a algoritmos débiles; HSTS y deshabilitar TLS 1.0/1.1 ayudan a mitigarlo."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q038",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 38,
    "type": "single",
    "prompt": "¿Qué técnica de endurecimiento de memoria del sistema operativo aleatoriza la ubicación en RAM de la pila, el heap y las bibliotecas para dificultar la explotación de desbordamientos de búfer?",
    "options": [
      "DEP / NX",
      "ASLR (Address Space Layout Randomization)",
      "RAID 1",
      "ECC RAM"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "ASLR aleatoriza las direcciones de memoria de procesos y bibliotecas, dificultando que un exploit conozca dónde saltar."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q039",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 39,
    "type": "single",
    "prompt": "¿Qué tipo de amenaza proviene de un empleado descontento o descuidado que ya dispone de acceso autorizado a los sistemas corporativos?",
    "options": [
      "Amenaza interna (Insider Threat)",
      "Script Kiddie",
      "Competidor externo",
      "Botnet"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Las amenazas internas pueden ser maliciosas (sabotaje/robo) o accidentales (errores humanos/negligencia)."
  },
  {
    "id": "security+-amenazas-vulnerabilidades-y-mitigaciones-q040",
    "exam": "Security+",
    "sectionId": "security+-amenazas-vulnerabilidades-y-mitigaciones",
    "section": "Amenazas, vulnerabilidades y mitigaciones",
    "domain": "Amenazas, vulnerabilidades y mitigaciones",
    "number": 40,
    "type": "single",
    "prompt": "¿Qué ataque consiste en inundar un servidor con paquetes TCP SYN sin completar nunca el apretón de manos de tres vías (3-way handshake) para agotar su tabla de conexiones medio abiertas?",
    "options": [
      "UDP Flood",
      "SYN Flood",
      "Ping Flood",
      "DNS Tunneling"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "SYN Flood agota los recursos de estado de conexiones TCP; se mitiga con SYN Cookies y cortafuegos."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q041",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 41,
    "type": "single",
    "prompt": "¿Qué zona de red se ubica entre la red externa no confiable (Internet) y la red interna corporativa para alojar servidores públicos como servidores web, DNS externos o pasarelas de correo?",
    "options": [
      "Intranet",
      "Subred perimetral / DMZ (Screened Subnet)",
      "Red de almacenamiento SAN",
      "Red Air-Gapped"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Una DMZ (Screened Subnet) aísla los servicios expuestos a Internet para que, si uno se compromete, el atacante no tenga acceso directo a la LAN interna."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q042",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 42,
    "type": "single",
    "prompt": "¿Qué modelo de servicio en la nube asigna al cliente la responsabilidad de parchear el sistema operativo invitado de las máquinas virtuales, mientras el proveedor gestiona el hardware físico y el hipervisor?",
    "options": [
      "SaaS",
      "PaaS",
      "IaaS (Infrastructure as a Service)",
      "FaaS"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "En IaaS el cliente administra el SO, parches, aplicaciones y datos; en PaaS el proveedor gestiona el SO y runtime; en SaaS el proveedor gestiona casi todo salvo datos y usuarios."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q043",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 43,
    "type": "single",
    "prompt": "¿Qué tecnología de seguridad en la nube actúa como intermediario entre los usuarios y los servicios SaaS (como Microsoft 365, Dropbox o Salesforce) para proporcionar visibilidad de Shadow IT, DLP y control de cumplimiento?",
    "options": [
      "WAF",
      "CASB (Cloud Access Security Broker)",
      "NAC",
      "IDS basado en host"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un CASB aplica políticas de seguridad, prevención de pérdida de datos (DLP) y descubrimiento de Shadow IT sobre aplicaciones cloud."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q044",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 44,
    "type": "single",
    "prompt": "¿Qué arquitectura de red moderna converge funciones de red (SD-WAN) y funciones de seguridad en la nube (SWG, CASB, FWaaS, ZTNA) en un único servicio gestionado en el borde?",
    "options": [
      "MPLS tradicional",
      "SASE (Secure Access Service Edge)",
      "Hub-and-Spoke físico",
      "Token Ring"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "SASE combina SD-WAN con SSE (SWG, CASB, ZTNA, FWaaS) entregados desde la nube cerca del usuario."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q045",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 45,
    "type": "single",
    "prompt": "¿Qué práctica de infraestructura permite definir y aprovisionar redes, servidores y reglas de firewall mediante archivos de código versionados (como Terraform o CloudFormation) para garantizar consistencia y auditoría?",
    "options": [
      "Shadow IT",
      "Infraestructura como Código (IaC)",
      "Bring Your Own Device (BYOD)",
      "Virtualización anidada"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "IaC automatiza despliegues repetibles, reduce errores humanos de configuración y permite revisión de seguridad en repositorios Git."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q046",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 46,
    "type": "single",
    "prompt": "¿Qué tipo de red está físicamente desconectada de Internet y de cualquier otra red no segura para proteger sistemas ultraconfidenciales o infraestructuras críticas?",
    "options": [
      "DMZ",
      "Red aislada físicamente (Air-Gapped Network)",
      "VLAN de invitados",
      "VPN Split-Tunnel"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El aislamiento físico (Air Gap) elimina la conectividad de red directa con el exterior."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q047",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 47,
    "type": "single",
    "prompt": "En un entorno industrial SCADA/ICS (tecnología operativa - OT), ¿cuál suele ser la prioridad más alta respecto a la tríada CIA?",
    "options": [
      "Confidencialidad por encima de todo",
      "Disponibilidad y seguridad física (safety) de los procesos críticos",
      "Rotación diaria de contraseñas",
      "Parcheo automático inmediato sin pruebas"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En sistemas OT/ICS, la disponibilidad continua y la seguridad física humana/industrial son prioritarias; los parches requieren pruebas rigurosas y ventanas controladas."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q048",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 48,
    "type": "single",
    "prompt": "¿Cuál es el riesgo principal de habilitar Split Tunneling en una VPN corporativa para trabajadores remotos?",
    "options": [
      "Aumenta el tráfico hacia la sede central.",
      "El tráfico hacia Internet del equipo remoto elude los controles de seguridad corporativos (firewall/proxy), pudiendo servir de puente hacia la red interna.",
      "Impide acceder a impresoras locales.",
      "Desactiva el cifrado IPsec."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Con Split Tunneling, el equipo remoto navega por Internet sin inspección corporativa mientras mantiene un túnel abierto hacia la red interna."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q049",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 49,
    "type": "single",
    "prompt": "¿Qué dispositivo o servicio de seguridad se coloca delante de los servidores web para inspeccionar tráfico HTTPS entrante, realizar terminación TLS, balanceo de carga y ocultar las IP internas de los servidores?",
    "options": [
      "Proxy directo (Forward Proxy)",
      "Proxy inverso (Reverse Proxy)",
      "Switch de capa 2",
      "Hub Ethernet"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un Reverse Proxy protege y oculta los servidores backend frente a los clientes externos; un Forward Proxy actúa en nombre de los clientes internos saliendo a Internet."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q050",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 50,
    "type": "single",
    "prompt": "¿Qué solución de recuperación ante desastres (DR) consiste en un centro de datos completamente equipado con servidores encendidos y datos replicados en tiempo real, listo para asumir la producción en minutos?",
    "options": [
      "Cold Site (Sitio frío)",
      "Warm Site (Sitio templado)",
      "Hot Site (Sitio caliente)",
      "Oficina móvil sin equipos"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "Hot Site = listo casi de inmediato (menor RTO, mayor coste); Warm Site = hardware presente pero requiere restaurar datos; Cold Site = solo espacio, energía y climatización."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q051",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 51,
    "type": "single",
    "prompt": "¿Qué métrica de continuidad de negocio define la cantidad máxima tolerable de pérdida de datos medida en tiempo (por ejemplo, perder como máximo los últimos 15 minutos de transacciones)?",
    "options": [
      "RTO (Recovery Time Objective)",
      "RPO (Recovery Point Objective)",
      "MTBF (Mean Time Between Failures)",
      "MTTR (Mean Time to Repair)"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "RPO = cuánta pérdida de datos es tolerable (define frecuencia de backups/replicación); RTO = cuánto tiempo máximo puede estar caído el servicio."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q052",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 52,
    "type": "single",
    "prompt": "¿Qué estrategia de copias de seguridad sigue la regla 3-2-1?",
    "options": [
      "3 copias de los datos, en 2 tipos de medios distintos, con al menos 1 copia fuera de las instalaciones (off-site / inmutable).",
      "3 backups diarios, 2 semanales y 1 mensual en el mismo servidor.",
      "3 contraseñas por usuario en 2 dispositivos y 1 nube.",
      "3 discos RAID 0 con 2 particiones y 1 sistema operativo."
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "La regla 3-2-1 minimiza el riesgo de pérdida total ante fallos de hardware, incendios o ataques de ransomware."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q053",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 53,
    "type": "single",
    "prompt": "¿Cuál es la diferencia entre una copia de seguridad incremental y una copia de seguridad diferencial?",
    "options": [
      "La incremental copia todos los cambios desde el último backup completo; la diferencial solo desde el último backup de cualquier tipo.",
      "La incremental copia solo los cambios desde el último backup (completo o incremental), siendo más rápida al respaldar pero requiriendo más cintas/archivos al restaurar; la diferencial copia todo lo cambiado desde el último backup completo.",
      "Ambas copian todo el disco cada día.",
      "La diferencial borra el backup completo anterior."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Incremental = respaldo más rápido, restauración más lenta (Full + todos los incrementales). Diferencial = respaldo creciente, restauración más rápida (Full + último diferencial)."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q054",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 54,
    "type": "single",
    "prompt": "¿Qué técnica de segmentación de red aplica políticas de seguridad granulares a nivel de carga de trabajo individual (máquina virtual o contenedor) para frenar el movimiento lateral de atacantes?",
    "options": [
      "Microsegmentación",
      "NAT estático",
      "Port Forwarding",
      "Bridging de Capa 2"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "La microsegmentación aísla cargas de trabajo individuales en entornos virtuales y cloud, limitando drásticamente el movimiento lateral."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q055",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 55,
    "type": "single",
    "prompt": "¿Qué tipo de servidor endurecido con mínima superficie de ataque se utiliza como único punto de entrada controlado para administrar servidores en una red privada?",
    "options": [
      "Servidor DHCP",
      "Jump Server / Bastion Host",
      "Servidor FTP anónimo",
      "Servidor Print Spooler"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un Bastion Host o Jump Server centraliza y audita el acceso administrativo hacia redes internas aisladas."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q056",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 56,
    "type": "single",
    "prompt": "¿Qué sistema de seguridad inspecciona el contenido de correos, archivos transferidos por USB y tráfico web para detectar y bloquear la salida no autorizada de información confidencial (como DNI o propiedad intelectual)?",
    "options": [
      "IDS",
      "DLP (Data Loss Prevention)",
      "SIEM",
      "DNSSEC"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "DLP (en red, endpoint o cloud) identifica y bloquea la exfiltración de datos sensibles según políticas definidas."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q057",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 57,
    "type": "single",
    "prompt": "¿Qué nivel de RAID ofrece tolerancia al fallo de hasta DOS discos simultáneamente mediante doble paridad distribuida?",
    "options": [
      "RAID 0",
      "RAID 1",
      "RAID 5",
      "RAID 6"
    ],
    "correctAnswers": [
      "3"
    ],
    "correctLetters": [
      "D"
    ],
    "explanation": "RAID 5 tolera 1 fallo de disco; RAID 6 usa doble paridad distribuida y tolera hasta 2 fallos simultáneos (requiere mínimo 4 discos)."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q058",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 58,
    "type": "single",
    "prompt": "¿Qué característica de seguridad del firmware UEFI verifica las firmas digitales del gestor de arranque y del kernel del SO para impedir la ejecución de bootkits antes de cargar el sistema operativo?",
    "options": [
      "PXE Boot",
      "Secure Boot",
      "Legacy BIOS CSM",
      "Wake-on-LAN"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "UEFI Secure Boot valida la cadena de confianza criptográfica del arranque, bloqueando código no firmado o manipulado."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q059",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 59,
    "type": "single",
    "prompt": "¿Cuál es el riesgo de seguridad conocido como 'VM Escape' en entornos de virtualización?",
    "options": [
      "Que una máquina virtual consuma demasiada RAM.",
      "Que código malicioso ejecutado dentro de una máquina virtual invitada logre romper el aislamiento del hipervisor y acceder al host físico o a otras VMs.",
      "Que una VM se apague inesperadamente.",
      "Que se duplique una dirección IP."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "VM Escape es una vulnerabilidad crítica donde un atacante escapa del entorno invitado hacia el hipervisor subyacente."
  },
  {
    "id": "security+-arquitectura-de-seguridad-q060",
    "exam": "Security+",
    "sectionId": "security+-arquitectura-de-seguridad",
    "section": "Arquitectura de seguridad",
    "domain": "Arquitectura de seguridad",
    "number": 60,
    "type": "single",
    "prompt": "¿Qué ventaja de seguridad principal ofrece la arquitectura de contenedores inmutables frente a servidores tradicionales?",
    "options": [
      "Los contenedores no necesitan nunca actualizaciones.",
      "Si un contenedor se compromete o requiere parches, se destruye y se reemplaza por una nueva imagen limpia y validada en lugar de modificarlo en producción.",
      "Los contenedores tienen su propio kernel separado por completo del host.",
      "Los contenedores cifran automáticamente todas las bases de datos."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La inmutabilidad evita la deriva de configuración (configuration drift) y facilita reconstruir entornos limpios rápidamente."
  },
  {
    "id": "security+-operaciones-de-seguridad-q061",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 61,
    "type": "single",
    "prompt": "¿Cuál es el propósito principal de un SIEM (Security Information and Event Management) en un centro de operaciones de seguridad (SOC)?",
    "options": [
      "Reemplazar el firewall perimetral",
      "Recopilar, normalizar, correlacionar y analizar registros de múltiples fuentes en tiempo real para detectar incidentes y generar alertas",
      "Cifrar discos duros de portátiles",
      "Gestionar contraseñas de usuarios"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un SIEM agrega logs de firewalls, endpoints, servidores y cloud, correlacionando eventos para detectar patrones de ataque."
  },
  {
    "id": "security+-operaciones-de-seguridad-q062",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 62,
    "type": "single",
    "prompt": "¿Qué tecnología complementa al SIEM automatizando la respuesta repetitiva a incidentes mediante playbooks (por ejemplo, bloquear una IP en el firewall y aislar un endpoint automáticamente)?",
    "options": [
      "DLP",
      "SOAR (Security Orchestration, Automation, and Response)",
      "NAC",
      "CASB"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "SOAR orquesta y automatiza flujos de trabajo (playbooks/runbooks) para acelerar la contención y respuesta ante alertas."
  },
  {
    "id": "security+-operaciones-de-seguridad-q063",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 63,
    "type": "single",
    "prompt": "¿Cuál es el orden correcto de las seis fases del ciclo de vida de respuesta a incidentes según el estándar más habitual (SANS/CompTIA)?",
    "options": [
      "Detección, Preparación, Erradicación, Contención, Recuperación, Lecciones aprendidas",
      "Preparación, Detección y Análisis, Contención, Erradicación, Recuperación, Lecciones aprendidas",
      "Contención, Preparación, Detección, Recuperación, Erradicación, Lecciones aprendidas",
      "Preparación, Erradicación, Contención, Detección, Recuperación, Lecciones aprendidas"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El orden clásico es: 1. Preparación, 2. Detección y análisis, 3. Contención, 4. Erradicación, 5. Recuperación, 6. Lecciones aprendidas."
  },
  {
    "id": "security+-operaciones-de-seguridad-q064",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 64,
    "type": "single",
    "prompt": "Durante una investigación forense digital, ¿qué principio determina que debes capturar primero los registros de CPU y la memoria RAM antes que el disco duro o las copias en cinta?",
    "options": [
      "Cadena de custodia",
      "Orden de volatilidad (Order of Volatility)",
      "Mínimo privilegio",
      "Defensa en profundidad"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El orden de volatilidad (RFC 3227) exige recopilar primero las evidencias más volátiles (caché/registros -> RAM -> estado de red/procesos -> disco -> backups)."
  },
  {
    "id": "security+-operaciones-de-seguridad-q065",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 65,
    "type": "single",
    "prompt": "¿Qué documento forense registra cronológicamente quién recopiló, manipuló, transfirió y almacenó cada evidencia digital para garantizar su admisibilidad legal?",
    "options": [
      "SLA",
      "Cadena de custodia (Chain of Custody)",
      "MOU",
      "NDA"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "La cadena de custodia documenta cada traspaso y verificación hash de la evidencia para demostrar que no fue manipulada."
  },
  {
    "id": "security+-operaciones-de-seguridad-q066",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 66,
    "type": "single",
    "prompt": "¿Qué diferencia existe entre un escaneo de vulnerabilidades autenticado (con credenciales) y uno no autenticado?",
    "options": [
      "El no autenticado es siempre más preciso.",
      "El escaneo autenticado accede al sistema con credenciales para inspeccionar parches locales, configuraciones y software instalado, reduciendo falsos positivos y detectando más vulnerabilidades.",
      "El escaneo autenticado explota activamente las vulnerabilidades.",
      "El no autenticado requiere instalar un agente en el servidor."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un escaneo con credenciales proporciona una visión interna mucho más completa y precisa que un escaneo externo sin credenciales."
  },
  {
    "id": "security+-operaciones-de-seguridad-q067",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 67,
    "type": "single",
    "prompt": "¿Cuál es la diferencia fundamental entre una evaluación de vulnerabilidades (Vulnerability Assessment) y una prueba de penetración (Penetration Testing)?",
    "options": [
      "La evaluación de vulnerabilidades identifica y prioriza debilidades; la prueba de penetración intenta explotarlas activamente para demostrar el impacto real.",
      "Son exactamente la misma actividad.",
      "La prueba de penetración solo usa herramientas automáticas sin intervención humana.",
      "La evaluación de vulnerabilidades requiere explotar los servidores."
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "El pentesting va un paso más allá intentando explotar vulnerabilidades y encadenar ataques de forma controlada y autorizada."
  },
  {
    "id": "security+-operaciones-de-seguridad-q068",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 68,
    "type": "single",
    "prompt": "¿En qué puntuación se basa el sistema estándar CVSS (Common Vulnerability Scoring System) para clasificar la gravedad técnica de una vulnerabilidad (por ejemplo, Crítica de 9.0 a 10.0)?",
    "options": [
      "De 0 a 100",
      "De 0.0 a 10.0",
      "De 1 a 5 estrellas",
      "De A a F"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "CVSS puntúa de 0.0 a 10.0 (Baja: 0.1-3.9, Media: 4.0-6.9, Alta: 7.0-8.9, Crítica: 9.0-10.0)."
  },
  {
    "id": "security+-operaciones-de-seguridad-q069",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 69,
    "type": "single",
    "prompt": "¿Qué herramienta de seguridad instalada en equipos cliente proporciona detección continua de comportamientos sospechosos, telemetría detallada y capacidad de aislar el equipo de la red remotamente?",
    "options": [
      "Antivirus tradicional solo por firmas",
      "EDR (Endpoint Detection and Response)",
      "Proxy HTTP",
      "Balanceador de carga"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "EDR (y su evolución XDR) monitoriza procesos, memoria y comportamiento en tiempo real, permitiendo contención y respuesta remota."
  },
  {
    "id": "security+-operaciones-de-seguridad-q070",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 70,
    "type": "single",
    "prompt": "¿Qué registros DNS de seguridad de correo trabajan juntos para verificar la IP del remitente, firmar criptográficamente el mensaje e indicar al receptor qué hacer si fallan dichas comprobaciones?",
    "options": [
      "A, AAAA y PTR",
      "SPF, DKIM y DMARC",
      "CNAME, MX y NS",
      "SRV, SOA y TXT sin firma"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "SPF autoriza IPs emisoras, DKIM firma criptográficamente el correo y DMARC define la política (none/quarantine/reject) y los informes."
  },
  {
    "id": "security+-operaciones-de-seguridad-q071",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 71,
    "type": "single",
    "prompt": "¿Qué formato estándar basado en JSON/XML y qué protocolo de transporte se utilizan habitualmente para compartir inteligencia sobre amenazas cibernéticas (IoCs) entre organizaciones?",
    "options": [
      "SMTP y POP3",
      "STIX (formato) y TAXII (transporte)",
      "SNMP y Syslog",
      "REST y CSV únicamente"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "STIX define la estructura de la información de amenazas (IoCs, TTPs) y TAXII es el protocolo de intercambio seguro sobre HTTPS."
  },
  {
    "id": "security+-operaciones-de-seguridad-q072",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 72,
    "type": "single",
    "prompt": "¿Qué marco de conocimiento público cataloga las tácticas, técnicas y procedimientos (TTPs) reales utilizados por los adversarios a lo largo del ciclo de ataque?",
    "options": [
      "NIST CSF únicamente",
      "MITRE ATT&CK",
      "ISO 9001",
      "ITIL v4"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "MITRE ATT&CK es una base de conocimiento global de tácticas y técnicas de adversarios basada en observaciones reales."
  },
  {
    "id": "security+-operaciones-de-seguridad-q073",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 73,
    "type": "single",
    "prompt": "En la monitorización de alertas, un IDS dispara una alerta indicando un ataque crítico, pero tras investigar confirmas que era tráfico legítimo de una herramienta administrativa interna. ¿Cómo se clasifica esta alerta?",
    "options": [
      "Verdadero positivo (True Positive)",
      "Falso positivo (False Positive)",
      "Falso negativo (False Negative)",
      "Verdadero negativo (True Negative)"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un Falso Positivo ocurre cuando el sistema alerta de un ataque que en realidad es actividad benigna; un Falso Negativo es un ataque real no detectado."
  },
  {
    "id": "security+-operaciones-de-seguridad-q074",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 74,
    "type": "single",
    "prompt": "¿Qué tecnología de gestión de identidades permite a un usuario autenticarse una sola vez en un Proveedor de Identidad (IdP) y acceder sin volver a introducir credenciales a múltiples aplicaciones web federadas mediante tokens XML firmados?",
    "options": [
      "RADIUS",
      "SAML 2.0 (Single Sign-On federado)",
      "NTLM",
      "PAP"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "SAML 2.0 utiliza aserciones XML firmadas entre un IdP y Service Providers (SP) para ofrecer SSO federado empresarial."
  },
  {
    "id": "security+-operaciones-de-seguridad-q075",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 75,
    "type": "single",
    "prompt": "¿Cuál es la diferencia principal entre OAuth 2.0 y OpenID Connect (OIDC)?",
    "options": [
      "OAuth 2.0 es un marco de autorización delegada; OpenID Connect (OIDC) añade una capa de autenticación de identidad sobre OAuth 2.0 usando ID Tokens (JWT).",
      "OAuth 2.0 solo funciona en aplicaciones móviles y OIDC solo en escritorio.",
      "OIDC reemplaza a TLS.",
      "Son dos nombres distintos para el mismo protocolo sin diferencias."
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "OAuth 2.0 autoriza acceso a recursos en nombre del usuario; OIDC extiende OAuth 2.0 para autenticar al usuario."
  },
  {
    "id": "security+-operaciones-de-seguridad-q076",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 76,
    "type": "single",
    "prompt": "¿Qué herramienta de línea de comandos en Linux/Windows se utiliza para capturar y analizar paquetes de red en crudo directamente desde una interfaz de red?",
    "options": [
      "netstat",
      "tcpdump (o Wireshark con interfaz gráfica)",
      "nslookup",
      "chmod"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "tcpdump (CLI) y Wireshark (GUI) capturan y analizan tráfico de red en formato PCAP."
  },
  {
    "id": "security+-operaciones-de-seguridad-q077",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 77,
    "type": "single",
    "prompt": "¿Qué tecnología de seguridad controla si un dispositivo portátil corporativo cumple los requisitos de parches y antivirus antes de permitirle el acceso completo a la red cableada o Wi-Fi, enviándolo a una VLAN de cuarentena si no cumple?",
    "options": [
      "DLP",
      "NAC (Network Access Control)",
      "WAF",
      "SIEM"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "NAC evalúa la postura de seguridad del dispositivo (posture assessment) y asigna acceso completo o VLAN de remediación/cuarentena."
  },
  {
    "id": "security+-operaciones-de-seguridad-q078",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 78,
    "type": "single",
    "prompt": "¿Qué tipo de prueba de seguridad se realiza en una sala de reuniones discutiendo paso a paso cómo respondería el equipo ante un escenario simulado de ransomware, sin tocar sistemas reales?",
    "options": [
      "Prueba de penetración Black Box",
      "Ejercicio de mesa (Tabletop Exercise)",
      "Failover completo en producción",
      "Escaneo de puertos con Nmap"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un Tabletop Exercise valida planes de respuesta a incidentes y roles de forma colaborativa y sin riesgo operativo."
  },
  {
    "id": "security+-operaciones-de-seguridad-q079",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 79,
    "type": "single",
    "prompt": "¿Qué método de saneamiento (sanitization) de discos magnéticos utiliza un campo magnético intenso para destruir los datos y dejar el disco inutilizable?",
    "options": [
      "Formateo rápido",
      "Desmagnetización (Degaussing)",
      "Borrado lógico de particiones",
      "Cifrado de archivos"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Degaussing destruye los dominios magnéticos de discos HDD y cintas (nota: no funciona en unidades SSD basadas en memoria flash)."
  },
  {
    "id": "security+-operaciones-de-seguridad-q080",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 80,
    "type": "single",
    "prompt": "¿Cuál es el método más eficaz y seguro para destruir datos en una unidad de estado sólido (SSD) al final de su vida útil si no se va a reutilizar?",
    "options": [
      "Degaussing",
      "Trituración física (Shredding) o incineración, o borrado criptográfico (Cryptographic Erase) si estuvo cifrada desde el inicio",
      "Formateo rápido en Windows",
      "Eliminar la papelera de reciclaje"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Debido al wear-leveling de las SSD, el degaussing no sirve; se recomienda destrucción física o Cryptographic Erase (destruir la clave de cifrado)."
  },
  {
    "id": "security+-operaciones-de-seguridad-q081",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 81,
    "type": "single",
    "prompt": "En un entorno corporativo con dispositivos móviles, ¿qué modelo de propiedad consiste en que la empresa compra y es propietaria del teléfono, permite cierto uso personal controlado y gestiona los datos corporativos en un contenedor aislado?",
    "options": [
      "BYOD",
      "COPE (Corporate-Owned, Personally Enabled)",
      "COBO (Corporate-Owned, Business Only)",
      "CYOD sin gestión"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "COPE = propiedad de la empresa con uso personal permitido; COBO = uso exclusivamente corporativo; BYOD = dispositivo personal del empleado."
  },
  {
    "id": "security+-operaciones-de-seguridad-q082",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 82,
    "type": "single",
    "prompt": "¿Qué herramienta de seguridad monitoriza archivos críticos del sistema (como /etc/passwd o binarios del sistema) comparando sus hashes actuales contra una línea base conocida para detectar modificaciones no autorizadas?",
    "options": [
      "FIM (File Integrity Monitoring, como AIDE o Tripwire)",
      "DNS Sinkhole",
      "NAT Gateway",
      "Load Balancer"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "FIM detecta cambios no autorizados en archivos de configuración, registros o binarios críticos."
  },
  {
    "id": "security+-operaciones-de-seguridad-q083",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 83,
    "type": "single",
    "prompt": "¿Qué técnica defensiva redirige las peticiones DNS hacia dominios maliciosos conocidos (como servidores C2 de botnets) hacia una dirección IP interna controlada por el equipo de seguridad para bloquear la comunicación y registrar qué equipos están infectados?",
    "options": [
      "DNS Amplification",
      "DNS Sinkholing (o DNS Filtering)",
      "Zone Transfer",
      "Split DNS"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un DNS Sinkhole responde con una IP falsa controlada cuando un host infectado intenta resolver un dominio malicioso."
  },
  {
    "id": "security+-operaciones-de-seguridad-q084",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 84,
    "type": "single",
    "prompt": "¿Qué técnica en análisis de seguridad consiste en ejecutar un archivo sospechoso dentro de un entorno aislado y controlado para observar su comportamiento sin poner en riesgo la red de producción?",
    "options": [
      "Sandboxing (Análisis dinámico en entorno aislado)",
      "Hardening",
      "Patching",
      "Hashing"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Un sandbox permite detonar malware de forma segura para observar cambios en registro, archivos y conexiones de red."
  },
  {
    "id": "security+-operaciones-de-seguridad-q085",
    "exam": "Security+",
    "sectionId": "security+-operaciones-de-seguridad",
    "section": "Operaciones de seguridad",
    "domain": "Operaciones de seguridad",
    "number": 85,
    "type": "single",
    "prompt": "¿Qué principio de control de acceso exige que una operación crítica (como aprobar y ejecutar una transferencia bancaria elevada o desplegar código a producción) requiera la participación de al menos dos personas distintas?",
    "options": [
      "Mínimo privilegio",
      "Separación de funciones (Separation of Duties)",
      "Rotación de puestos",
      "Autenticación implícita"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Separation of Duties divide tareas críticas entre múltiples roles para prevenir fraudes y errores graves por una sola persona."
  },
  {
    "id": "security+-gestion-y-supervision-de-programas-de-seguridad-q086",
    "exam": "Security+",
    "sectionId": "security+-gestion-y-supervision-de-programas-de-seguridad",
    "section": "Gestión y supervisión de programas de seguridad",
    "domain": "Gestión y supervisión de programas de seguridad",
    "number": 86,
    "type": "single",
    "prompt": "En un análisis cuantitativo de riesgos, si un activo vale 100.000 €, el factor de exposición (EF) ante un incendio es del 40 % y la tasa anualizada de ocurrencia (ARO) es de 0,1 (una vez cada 10 años), ¿cuál es la pérdida anual esperada (ALE)?",
    "options": [
      "40.000 €",
      "4.000 €",
      "10.000 €",
      "1.000 €"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "SLE = AV × EF = 100.000 × 0,40 = 40.000 €. ALE = SLE × ARO = 40.000 × 0,1 = 4.000 €."
  },
  {
    "id": "security+-gestion-y-supervision-de-programas-de-seguridad-q087",
    "exam": "Security+",
    "sectionId": "security+-gestion-y-supervision-de-programas-de-seguridad",
    "section": "Gestión y supervisión de programas de seguridad",
    "domain": "Gestión y supervisión de programas de seguridad",
    "number": 87,
    "type": "single",
    "prompt": "Una empresa decide contratar un seguro de ciberseguridad para cubrir los posibles costes financieros derivados de una brecha de datos. ¿Qué estrategia de respuesta al riesgo está aplicando?",
    "options": [
      "Mitigación del riesgo",
      "Transferencia del riesgo (Risk Transference)",
      "Evitación del riesgo (Risk Avoidance)",
      "Aceptación del riesgo"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Contratar un seguro o externalizar la responsabilidad contractualmente constituye transferencia del riesgo."
  },
  {
    "id": "security+-gestion-y-supervision-de-programas-de-seguridad-q088",
    "exam": "Security+",
    "sectionId": "security+-gestion-y-supervision-de-programas-de-seguridad",
    "section": "Gestión y supervisión de programas de seguridad",
    "domain": "Gestión y supervisión de programas de seguridad",
    "number": 88,
    "type": "single",
    "prompt": "¿Cuál es la diferencia entre una Política (Policy), un Estándar (Standard) y un Procedimiento (Procedure) en gobernanza de seguridad?",
    "options": [
      "La política define directrices de alto nivel; el estándar especifica requisitos técnicos obligatorios; el procedimiento detalla los pasos exactos para cumplirlos.",
      "Las políticas son opcionales y las directrices (guidelines) son obligatorias.",
      "Los procedimientos los aprueba la junta directiva y las políticas los técnicos de soporte.",
      "No existe diferencia formal entre ellos."
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Política = qué y por qué (alto nivel); Estándar = requisitos obligatorios específicos; Procedimiento = instrucciones paso a paso; Directriz (Guideline) = recomendación no obligatoria."
  },
  {
    "id": "security+-gestion-y-supervision-de-programas-de-seguridad-q089",
    "exam": "Security+",
    "sectionId": "security+-gestion-y-supervision-de-programas-de-seguridad",
    "section": "Gestión y supervisión de programas de seguridad",
    "domain": "Gestión y supervisión de programas de seguridad",
    "number": 89,
    "type": "single",
    "prompt": "¿Qué documento contractual entre un proveedor de servicios y un cliente especifica los niveles mínimos garantizados de disponibilidad (por ejemplo, 99,9 % de uptime) y tiempos de respuesta ante incidencias?",
    "options": [
      "NDA (Non-Disclosure Agreement)",
      "SLA (Service Level Agreement)",
      "MOU (Memorandum of Understanding)",
      "BPA (Business Partnership Agreement)"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El SLA establece métricas de rendimiento y disponibilidad acordadas junto con posibles penalizaciones por incumplimiento."
  },
  {
    "id": "security+-gestion-y-supervision-de-programas-de-seguridad-q090",
    "exam": "Security+",
    "sectionId": "security+-gestion-y-supervision-de-programas-de-seguridad",
    "section": "Gestión y supervisión de programas de seguridad",
    "domain": "Gestión y supervisión de programas de seguridad",
    "number": 90,
    "type": "single",
    "prompt": "¿Qué reglamento de la Unión Europea regula la protección de datos personales de los ciudadanos residentes en la UE, otorgando derechos como el derecho al olvido y exigiendo notificar brechas en un plazo de 72 horas?",
    "options": [
      "HIPAA",
      "RGPD / GDPR (General Data Protection Regulation)",
      "PCI-DSS",
      "SOX"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El RGPD (GDPR) protege los datos personales en la UE/EEE y establece multas elevadas y notificación de brechas en 72 horas."
  },
  {
    "id": "security+-gestion-y-supervision-de-programas-de-seguridad-q091",
    "exam": "Security+",
    "sectionId": "security+-gestion-y-supervision-de-programas-de-seguridad",
    "section": "Gestión y supervisión de programas de seguridad",
    "domain": "Gestión y supervisión de programas de seguridad",
    "number": 91,
    "type": "single",
    "prompt": "¿Qué estándar de seguridad de la industria es obligatorio para cualquier organización que procese, almacene o transmita datos de tarjetas de pago (crédito/débito)?",
    "options": [
      "HIPAA",
      "PCI-DSS (Payment Card Industry Data Security Standard)",
      "FERPA",
      "FISMA"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "PCI-DSS establece los requisitos técnicos y operativos para proteger los datos de titulares de tarjetas de pago."
  },
  {
    "id": "security+-gestion-y-supervision-de-programas-de-seguridad-q092",
    "exam": "Security+",
    "sectionId": "security+-gestion-y-supervision-de-programas-de-seguridad",
    "section": "Gestión y supervisión de programas de seguridad",
    "domain": "Gestión y supervisión de programas de seguridad",
    "number": 92,
    "type": "single",
    "prompt": "¿Cuál es el propósito de un Análisis de Impacto en el Negocio (BIA - Business Impact Analysis)?",
    "options": [
      "Instalar parches en servidores de producción.",
      "Identificar funciones críticas del negocio, sus dependencias, los costes de interrupción y definir los objetivos RTO, RPO y MTD.",
      "Auditar el código fuente de aplicaciones web.",
      "Realizar pruebas de phishing a los empleados."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El BIA determina qué procesos son esenciales para la supervivencia de la organización y sus tiempos máximos tolerables de inactividad."
  },
  {
    "id": "security+-gestion-y-supervision-de-programas-de-seguridad-q093",
    "exam": "Security+",
    "sectionId": "security+-gestion-y-supervision-de-programas-de-seguridad",
    "section": "Gestión y supervisión de programas de seguridad",
    "domain": "Gestión y supervisión de programas de seguridad",
    "number": 93,
    "type": "single",
    "prompt": "En la gestión de privacidad de datos, ¿qué rol corresponde a la organización que determina los fines y los medios del tratamiento de los datos personales (por ejemplo, una tienda online que recoge datos de sus clientes)?",
    "options": [
      "Encargado del tratamiento (Data Processor)",
      "Responsable del tratamiento (Data Controller)",
      "Interesado (Data Subject)",
      "Auditor externo"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El Data Controller decide el propósito y modo de tratar los datos; el Data Processor los procesa en nombre del controlador (por ejemplo, un proveedor cloud o de nóminas)."
  },
  {
    "id": "security+-gestion-y-supervision-de-programas-de-seguridad-q094",
    "exam": "Security+",
    "sectionId": "security+-gestion-y-supervision-de-programas-de-seguridad",
    "section": "Gestión y supervisión de programas de seguridad",
    "domain": "Gestión y supervisión de programas de seguridad",
    "number": 94,
    "type": "single",
    "prompt": "¿Qué documento formal deben firmar ambas partes antes de iniciar una prueba de penetración para definir qué sistemas están dentro del alcance, horarios permitidos y límites legales?",
    "options": [
      "NDA únicamente",
      "Reglas de enfrentamiento (Rules of Engagement - RoE) y Statement of Work (SOW)",
      "Política de uso aceptable (AUP)",
      "Plan de continuidad de negocio (BCP)"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las Rules of Engagement (RoE) y el SOW autorizan legalmente el pentest y fijan el alcance exacto, contactos de emergencia y técnicas permitidas."
  },
  {
    "id": "security+-gestion-y-supervision-de-programas-de-seguridad-q095",
    "exam": "Security+",
    "sectionId": "security+-gestion-y-supervision-de-programas-de-seguridad",
    "section": "Gestión y supervisión de programas de seguridad",
    "domain": "Gestión y supervisión de programas de seguridad",
    "number": 95,
    "type": "single",
    "prompt": "¿Qué tipo de auditoría de terceros (informe SOC) evalúa la eficacia operativa de los controles de seguridad, disponibilidad y confidencialidad de un proveedor SaaS a lo largo de un período de tiempo (por ejemplo, 6-12 meses)?",
    "options": [
      "SOC 2 Tipo I",
      "SOC 2 Tipo II",
      "PCI-DSS SAQ A",
      "ISO 14001"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "SOC 2 Tipo I evalúa el diseño de controles en un punto concreto en el tiempo; SOC 2 Tipo II evalúa su eficacia operativa durante un período prolongado."
  },
  {
    "id": "security+-gestion-y-supervision-de-programas-de-seguridad-q096",
    "exam": "Security+",
    "sectionId": "security+-gestion-y-supervision-de-programas-de-seguridad",
    "section": "Gestión y supervisión de programas de seguridad",
    "domain": "Gestión y supervisión de programas de seguridad",
    "number": 96,
    "type": "single",
    "prompt": "¿Qué documento interno deben leer y firmar todos los empleados al incorporarse a la empresa para definir qué usos están permitidos y prohibidos en los equipos, correos y redes corporativas?",
    "options": [
      "AUP (Acceptable Use Policy - Política de uso aceptable)",
      "MOU",
      "SLA",
      "BIA"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "La AUP establece las normas de comportamiento y uso adecuado de los recursos tecnológicos corporativos."
  },
  {
    "id": "security+-gestion-y-supervision-de-programas-de-seguridad-q097",
    "exam": "Security+",
    "sectionId": "security+-gestion-y-supervision-de-programas-de-seguridad",
    "section": "Gestión y supervisión de programas de seguridad",
    "domain": "Gestión y supervisión de programas de seguridad",
    "number": 97,
    "type": "single",
    "prompt": "¿Qué proceso formal garantiza que cualquier modificación en servidores, firewalls o aplicaciones de producción sea evaluada por su impacto de seguridad, aprobada por un comité (CAB), probada y cuente con un plan de reversión (rollback)?",
    "options": [
      "Gestión de cambios (Change Management)",
      "Gestión de vulnerabilidades",
      "Análisis forense",
      "Clasificación de datos"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Change Management reduce interrupciones no planificadas y vulnerabilidades introducidas por cambios ad hoc sin control."
  },
  {
    "id": "security+-gestion-y-supervision-de-programas-de-seguridad-q098",
    "exam": "Security+",
    "sectionId": "security+-gestion-y-supervision-de-programas-de-seguridad",
    "section": "Gestión y supervisión de programas de seguridad",
    "domain": "Gestión y supervisión de programas de seguridad",
    "number": 98,
    "type": "single",
    "prompt": "¿Cuál es el nombre del riesgo que permanece presente incluso después de haber aplicado todos los controles y mitigaciones de seguridad razonables?",
    "options": [
      "Riesgo inherente (Inherent Risk)",
      "Riesgo residual (Residual Risk)",
      "Riesgo total",
      "Riesgo de control"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El riesgo inherente existe antes de aplicar controles; el riesgo residual es el que queda tras aplicar los controles y debe estar dentro del apetito de riesgo."
  },
  {
    "id": "security+-gestion-y-supervision-de-programas-de-seguridad-q099",
    "exam": "Security+",
    "sectionId": "security+-gestion-y-supervision-de-programas-de-seguridad",
    "section": "Gestión y supervisión de programas de seguridad",
    "domain": "Gestión y supervisión de programas de seguridad",
    "number": 99,
    "type": "single",
    "prompt": "¿Qué programa continuo dentro de una empresa reduce significativamente la tasa de éxito de ataques de phishing e ingeniería social mediante formación periódica y simulaciones?",
    "options": [
      "Programa de concienciación y formación en seguridad (Security Awareness and Training)",
      "Rotación de claves KMS",
      "Escaneo de puertos semanal",
      "Compresión de logs"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "La formación continua en seguridad y las simulaciones de phishing fortalecen la capa humana frente a la ingeniería social."
  },
  {
    "id": "security+-gestion-y-supervision-de-programas-de-seguridad-q100",
    "exam": "Security+",
    "sectionId": "security+-gestion-y-supervision-de-programas-de-seguridad",
    "section": "Gestión y supervisión de programas de seguridad",
    "domain": "Gestión y supervisión de programas de seguridad",
    "number": 100,
    "type": "single",
    "prompt": "Al evaluar a un nuevo proveedor SaaS antes de contratarlo, ¿qué práctica permite identificar riesgos de seguridad, privacidad y estabilidad operativa del tercero?",
    "options": [
      "Evaluación de riesgos de proveedores (Vendor Risk Assessment / Due Diligence)",
      "Desactivar el firewall corporativo",
      "Firmar únicamente una factura comercial",
      "Permitir Shadow IT"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "La evaluación de proveedores (cuestionarios de seguridad, revisión de informes SOC 2/ISO 27001, pruebas y cláusulas contractuales) mitiga el riesgo de terceros."
  }
];

export const AWSSAA_PRACTICE_SECTIONS: PracticeSectionMeta[] = [
  {
    "id": "aws saa-c03-arquitecturas-seguras",
    "exam": "AWS SAA-C03",
    "title": "Arquitecturas seguras",
    "questionCount": 30
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes",
    "exam": "AWS SAA-C03",
    "title": "Arquitecturas resilientes",
    "questionCount": 26
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "exam": "AWS SAA-C03",
    "title": "Arquitecturas de alto rendimiento",
    "questionCount": 24
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "exam": "AWS SAA-C03",
    "title": "Arquitecturas optimizadas en costes",
    "questionCount": 20
  }
];

export const AWSSAA_PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    "id": "aws saa-c03-arquitecturas-seguras-q001",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 1,
    "type": "single",
    "prompt": "Una aplicación ejecutándose en instancias EC2 necesita leer objetos de un bucket privado de Amazon S3 sin almacenar claves de acceso (Access Keys) en el código ni en archivos de configuración. ¿Cuál es la mejor práctica de AWS?",
    "options": [
      "Guardar las credenciales de un usuario IAM en /etc/environment.",
      "Crear un rol de IAM con permisos de lectura en S3 y asignarlo mediante un Instance Profile a las instancias EC2.",
      "Hacer el bucket de S3 público con un nombre difícil de adivinar.",
      "Usar las credenciales del usuario root de AWS."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los roles de IAM asignados a EC2 entregan credenciales temporales rotadas automáticamente a través del servicio de metadatos (IMDSv2)."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q002",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 2,
    "type": "single",
    "prompt": "Una empresa gestiona 40 cuentas de AWS con AWS Organizations y desea impedir que cualquier usuario (incluido el administrador o root de una cuenta miembro) pueda deshabilitar AWS CloudTrail. ¿Qué debe configurar?",
    "options": [
      "Políticas de IAM en cada cuenta",
      "Service Control Policies (SCP) en la unidad organizativa (OU) correspondiente",
      "Amazon GuardDuty",
      "Security Groups"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las SCP de AWS Organizations definen los límites máximos de permisos permitidos en cuentas miembro, afectando incluso al usuario root de esas cuentas."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q003",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 3,
    "type": "single",
    "prompt": "¿Qué servicio de AWS te permite almacenar, recuperar y rotar automáticamente las credenciales de una base de datos Amazon RDS sin modificar el código de la aplicación?",
    "options": [
      "AWS KMS",
      "AWS Secrets Manager",
      "AWS Systems Manager Parameter Store (Standard)",
      "AWS Certificate Manager"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS Secrets Manager ofrece rotación automática integrada para bases de datos como Amazon RDS, Redshift y DocumentDB."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q004",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 4,
    "type": "single",
    "prompt": "¿Cuál es la diferencia principal entre un Security Group y una Network ACL (NACL) en Amazon VPC?",
    "options": [
      "Los Security Groups son con estado (stateful) y operan a nivel de instancia/ENI; las NACL son sin estado (stateless) y operan a nivel de subred.",
      "Los Security Groups admiten reglas Deny explícitas y las NACL no.",
      "Las NACL se evalúan después del Security Group para el tráfico entrante.",
      "Los Security Groups solo filtran tráfico HTTP."
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Security Groups = stateful, solo reglas Allow, nivel de ENI/instancia. NACL = stateless, reglas Allow y Deny numeradas, nivel de subred."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q005",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 5,
    "type": "single",
    "prompt": "Quieres permitir que tus instancias EC2 en una subred privada accedan a Amazon S3 sin atravesar un NAT Gateway ni la Internet pública, evitando además cargos por procesamiento de datos del NAT Gateway. ¿Qué debes crear?",
    "options": [
      "Interface VPC Endpoint",
      "Gateway VPC Endpoint para S3",
      "Internet Gateway",
      "Transit Gateway"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un Gateway VPC Endpoint (disponible sin coste para S3 y DynamoDB) añade una ruta en la tabla de rutas privada hacia S3 por la red interna de AWS."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q006",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 6,
    "type": "single",
    "prompt": "Una aplicación web detrás de Amazon CloudFront sufre ataques de inyección SQL (SQLi) y Cross-Site Scripting (XSS). ¿Qué servicio de AWS debes asociar a CloudFront para mitigar estos ataques de capa 7?",
    "options": [
      "AWS Shield Standard",
      "AWS WAF (Web Application Firewall)",
      "Network ACL",
      "Amazon Inspector"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS WAF inspecciona tráfico HTTP/HTTPS (capa 7) en CloudFront, ALB o API Gateway para bloquear SQLi, XSS, bots y tasa excesiva de peticiones."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q007",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 7,
    "type": "single",
    "prompt": "¿Qué servicio de AWS detecta de forma continua actividades maliciosas y comportamiento anómalo (como minería de criptomonedas o credenciales comprometidas) analizando CloudTrail, VPC Flow Logs y registros DNS?",
    "options": [
      "AWS Config",
      "Amazon GuardDuty",
      "AWS Artifact",
      "Amazon Macie"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Amazon GuardDuty es un servicio de detección inteligente de amenazas basado en ML e inteligencia de amenazas que analiza logs sin agentes."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q008",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 8,
    "type": "single",
    "prompt": "Necesitas descubrir automáticamente si algún archivo almacenado en tus buckets de Amazon S3 contiene información personal identificable (PII) o números de tarjetas de crédito. ¿Qué servicio debes habilitar?",
    "options": [
      "Amazon Inspector",
      "Amazon Macie",
      "Amazon Detective",
      "AWS Security Hub"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Amazon Macie utiliza machine learning y coincidencia de patrones para descubrir y proteger datos confidenciales (PII) en Amazon S3."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q009",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 9,
    "type": "single",
    "prompt": "Quieres garantizar que los objetos de un bucket de S3 solo puedan descargarse a través de tu distribución de Amazon CloudFront y nunca accediendo directamente a la URL del bucket S3. ¿Qué debes configurar?",
    "options": [
      "Bucket público con política Allow *",
      "Origin Access Control (OAC) en CloudFront y una política de bucket S3 que solo permita acceso al servicio de CloudFront",
      "Un NAT Gateway delante de S3",
      "Una NACL en S3"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Origin Access Control (OAC, sucesor de OAI) restringe el acceso al bucket S3 únicamente a la distribución de CloudFront autorizada."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q010",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 10,
    "type": "single",
    "prompt": "Un auditor exige que las claves de cifrado utilizadas para cifrar volúmenes EBS y objetos S3 permitan auditar cada uso de la clave en CloudTrail y controlar una política de rotación anual personalizada. ¿Qué opción de AWS KMS debes usar?",
    "options": [
      "Claves propiedad de AWS (AWS owned keys)",
      "Claves administradas por AWS (AWS managed keys)",
      "Claves administradas por el cliente (Customer Managed Keys - CMK)",
      "Cifrado del lado del cliente sin KMS"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "Las Customer Managed Keys (CMK) permiten definir políticas de clave personalizadas, rotación manual o automática y auditoría detallada en CloudTrail."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q011",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 11,
    "type": "single",
    "prompt": "¿Qué servicio de AWS proporciona protección avanzada contra ataques DDoS volumétricos, acceso 24/7 al equipo de respuesta DDoS de AWS (SRT) y protección de costes ante picos de escalado causados por un DDoS?",
    "options": [
      "AWS Shield Standard",
      "AWS Shield Advanced",
      "AWS WAF únicamente",
      "AWS Firewall Manager"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS Shield Advanced añade mitigación DDoS mejorada, soporte 24/7 del SRT y reembolso de costes de escalado por DDoS."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q012",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 12,
    "type": "single",
    "prompt": "Una empresa requiere acceso a un módulo de seguridad de hardware (HSM) dedicado, de un solo inquilino (single-tenant) y validado FIPS 140-2 Nivel 3 donde solo el cliente controle las claves. ¿Qué servicio debe usar?",
    "options": [
      "AWS KMS estándar",
      "AWS CloudHSM",
      "AWS Secrets Manager",
      "AWS ACM"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS CloudHSM proporciona dispositivos HSM físicos dedicados de un solo inquilino compatibles con FIPS 140-2 Nivel 3."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q013",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 13,
    "type": "single",
    "prompt": "Quieres impedir que cualquier objeto subido a un bucket de Amazon S3 pueda ser eliminado o sobrescrito durante 7 años por requisitos regulatorios, incluso por el usuario root de la cuenta. ¿Qué modo de S3 Object Lock debes configurar?",
    "options": [
      "Governance mode",
      "Compliance mode",
      "Legal Hold únicamente",
      "S3 Versioning sin Object Lock"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En Compliance mode de S3 Object Lock, nadie —ni siquiera el usuario root— puede eliminar ni sobrescribir el objeto antes de vencer la retención."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q014",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 14,
    "type": "single",
    "prompt": "¿Qué servicio te permite administrar de forma centralizada sesiones de consola/shell seguras hacia instancias EC2 privadas sin abrir el puerto 22 (SSH) ni el 3389 (RDP) y sin usar hosts bastión?",
    "options": [
      "AWS Direct Connect",
      "AWS Systems Manager Session Manager",
      "EC2 Instance Connect público",
      "Amazon Cognito"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Session Manager permite acceso interactivo a instancias privadas mediante el agente SSM y permisos IAM, sin puertos entrantes ni bastiones."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q015",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 15,
    "type": "single",
    "prompt": "¿Cuál es el propósito de AWS IAM Access Analyzer?",
    "options": [
      "Cifrar volúmenes EBS automáticamente",
      "Identificar recursos de tu cuenta (como buckets S3, roles IAM o claves KMS) compartidos con entidades externas a tu zona de confianza",
      "Detectar vulnerabilidades del SO en instancias EC2",
      "Crear presupuestos de facturación"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "IAM Access Analyzer analiza políticas basadas en recursos para detectar accesos no deseados desde fuera de tu cuenta u organización."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q016",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 16,
    "type": "single",
    "prompt": "Una aplicación móvil necesita permitir que millones de usuarios se registren e inicien sesión con Google, Apple o correo/contraseña y obtengan credenciales temporales de AWS para subir fotos a su carpeta en S3. ¿Qué servicio debes usar?",
    "options": [
      "IAM Users para cada usuario móvil",
      "Amazon Cognito (User Pools e Identity Pools)",
      "AWS IAM Identity Center",
      "AWS Directory Service"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Amazon Cognito escala a millones de usuarios finales, soporta proveedores sociales/OIDC y entrega credenciales temporales mediante Identity Pools."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q017",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 17,
    "type": "single",
    "prompt": "¿Qué servicio de AWS registra continuamente el historial de configuraciones de tus recursos y evalúa si cumplen reglas corporativas (por ejemplo, comprobar que todos los volúmenes EBS estén cifrados)?",
    "options": [
      "AWS CloudTrail",
      "AWS Config",
      "Amazon CloudWatch",
      "AWS Trusted Advisor"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS Config rastrea cambios de configuración de recursos y evalúa el cumplimiento continuo mediante reglas gestionadas o personalizadas."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q018",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 18,
    "type": "single",
    "prompt": "¿Qué servicio de AWS escanea automáticamente instancias EC2, imágenes de contenedores en Amazon ECR y funciones Lambda en busca de vulnerabilidades de software (CVE) y exposición de red?",
    "options": [
      "Amazon GuardDuty",
      "Amazon Inspector",
      "Amazon Macie",
      "AWS Shield"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Amazon Inspector realiza evaluaciones continuas de vulnerabilidades CVE en EC2, ECR y AWS Lambda."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q019",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 19,
    "type": "single",
    "prompt": "Necesitas emitir y renovar automáticamente certificados SSL/TLS públicos gratuitos para utilizarlos en un Application Load Balancer y en CloudFront. ¿Qué servicio debes emplear?",
    "options": [
      "AWS KMS",
      "AWS Certificate Manager (ACM)",
      "AWS Secrets Manager",
      "Amazon Route 53"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS Certificate Manager (ACM) aprovisiona y renueva automáticamente certificados TLS públicos gratuitos para servicios integrados como ALB y CloudFront."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q020",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 20,
    "type": "single",
    "prompt": "¿Qué función de Amazon S3 garantiza a nivel de cuenta o bucket que ninguna política o ACL pueda exponer objetos públicamente por accidente?",
    "options": [
      "S3 Transfer Acceleration",
      "S3 Block Public Access",
      "S3 Intelligent-Tiering",
      "S3 Glacier Vault Lock"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "S3 Block Public Access actúa como barrera global o de bucket que anula cualquier política o ACL que otorgue acceso público."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q021",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 21,
    "type": "single",
    "prompt": "En IAM, si una política de identidad permite 's3:GetObject' pero una política de bucket de S3 tiene un 'Deny' explícito para esa acción, ¿cuál es el resultado?",
    "options": [
      "Se permite el acceso porque la política de identidad tiene prioridad.",
      "Se deniega el acceso porque un Deny explícito siempre prevalece sobre cualquier Allow.",
      "Se solicita MFA al usuario.",
      "Depende del orden de creación de las políticas."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En la lógica de evaluación de políticas de AWS IAM, un Deny explícito siempre anula cualquier Allow."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q022",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 22,
    "type": "single",
    "prompt": "¿Qué servicio de AWS proporciona un portal centralizado para configurar Single Sign-On (SSO) para tus empleados hacia múltiples cuentas de AWS Organizations y aplicaciones empresariales?",
    "options": [
      "Amazon Cognito",
      "AWS IAM Identity Center (antes AWS SSO)",
      "AWS Secrets Manager",
      "AWS RAM"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS IAM Identity Center centraliza el acceso de la fuerza laboral a múltiples cuentas de AWS y aplicaciones SaaS."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q023",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 23,
    "type": "single",
    "prompt": "Quieres exponer una API interna alojada en tu VPC-A hacia un cliente que tiene su propia cuenta de AWS y VPC-B sin usar peering ni abrir Internet, evitando problemas de solapamiento de rangos CIDR. ¿Qué servicio debes usar?",
    "options": [
      "VPC Peering",
      "AWS PrivateLink (con Network Load Balancer y Endpoint Service)",
      "NAT Gateway",
      "Internet Gateway"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS PrivateLink expone un servicio específico mediante un NLB hacia Interface Endpoints en otras VPCs/cuentas sin requerir CIDRs no solapados."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q024",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 24,
    "type": "single",
    "prompt": "¿Qué servicio permite compartir ciertos recursos de AWS (como subredes, Transit Gateways o reglas de Route 53 Resolver) de forma segura entre cuentas de tu AWS Organization sin duplicarlos?",
    "options": [
      "AWS Resource Access Manager (RAM)",
      "AWS Control Tower",
      "AWS Service Catalog",
      "AWS Artifact"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "AWS RAM permite compartir recursos específicos entre cuentas de AWS reduciendo sobrecoste operativo."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q025",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 25,
    "type": "single",
    "prompt": "¿Dónde puedes descargar informes de cumplimiento normativo de AWS como SOC 2, ISO 27001 o PCI-DSS para entregarlos a los auditores de tu empresa?",
    "options": [
      "AWS Config",
      "AWS Artifact",
      "AWS Security Hub",
      "AWS Audit Manager únicamente"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS Artifact es el portal de autoservicio para descargar informes de auditoría y acuerdos de cumplimiento de AWS."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q026",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 26,
    "type": "single",
    "prompt": "Al crear un rol de IAM que asumirá una cuenta externa de AWS de un socio, ¿qué elemento en la política de confianza (trust policy) ayuda a prevenir el problema del 'confused deputy'?",
    "options": [
      "Condition con sts:ExternalId",
      "Resource: *",
      "Action: s3:*",
      "Effect: Allow sin condiciones"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Requerir un 'sts:ExternalId' único en la política de confianza evita que un tercero engañe al socio para asumir tu rol indebidamente."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q027",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 27,
    "type": "single",
    "prompt": "¿Qué servicio agrega y prioriza en un único panel los hallazgos de seguridad provenientes de GuardDuty, Inspector, Macie, IAM Access Analyzer y AWS Firewall Manager?",
    "options": [
      "Amazon Detective",
      "AWS Security Hub",
      "AWS CloudTrail",
      "AWS CloudWatch"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS Security Hub centraliza hallazgos en formato ASFF y realiza comprobaciones automatizadas frente a estándares como CIS y AWS Foundational Security Best Practices."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q028",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 28,
    "type": "single",
    "prompt": "Una instancia EC2 en una subred privada necesita descargar parches de seguridad desde repositorios públicos en Internet, pero NO debe recibir ninguna conexión entrante iniciada desde Internet. ¿Qué componente debes desplegar en la subred pública?",
    "options": [
      "Internet Gateway directamente en la subred privada",
      "NAT Gateway en la subred pública con ruta 0.0.0.0/0 desde la subred privada",
      "Virtual Private Gateway",
      "AWS WAF"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un NAT Gateway en una subred pública permite tráfico saliente desde subredes privadas bloqueando conexiones entrantes no solicitadas."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q029",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 29,
    "type": "single",
    "prompt": "¿Qué característica de Amazon EC2 debes exigir para proteger el servicio de metadatos de instancia (169.254.169.254) frente a ataques SSRF?",
    "options": [
      "IMDSv1",
      "IMDSv2 (requiere tokens de sesión mediante solicitudes HTTP PUT)",
      "Deshabilitar Elastic IP",
      "Habilitar Detailed Monitoring"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "IMDSv2 exige una solicitud PUT con encabezado específico para obtener un token de sesión, mitigando eficazmente ataques SSRF."
  },
  {
    "id": "aws saa-c03-arquitecturas-seguras-q030",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-seguras",
    "section": "Arquitecturas seguras",
    "domain": "Arquitecturas seguras",
    "number": 30,
    "type": "single",
    "prompt": "¿Qué servicio de red administrado en AWS permite inspeccionar tráfico este-oeste y norte-sur en tu VPC mediante reglas con estado compatibles con Suricata, filtrado de dominios y prevención de intrusiones (IPS)?",
    "options": [
      "Network ACL",
      "AWS Network Firewall",
      "Security Group",
      "VPC Flow Logs"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS Network Firewall ofrece inspección profunda de paquetes, reglas Suricata IPS y filtrado de FQDN dentro de la VPC."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q031",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 31,
    "type": "single",
    "prompt": "Quieres desacoplar un nivel web frontal de un grupo de instancias EC2 trabajadoras que procesan pedidos de clientes para que ningún pedido se pierda durante picos de tráfico. ¿Qué servicio es el más adecuado?",
    "options": [
      "Amazon SNS únicamente",
      "Amazon SQS (Simple Queue Service)",
      "Amazon ElastiCache",
      "AWS Direct Connect"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Amazon SQS es un servicio de colas administrado que almacena mensajes de forma duradera para desacoplar productores y consumidores."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q032",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 32,
    "type": "single",
    "prompt": "Tu aplicación requiere procesar transacciones financieras exactamente una vez (exactly-once) y estrictamente en el orden en que llegan. ¿Qué tipo de cola de Amazon SQS debes elegir?",
    "options": [
      "Cola Estándar (Standard Queue)",
      "Cola FIFO (First-In-First-Out Queue)",
      "Dead-Letter Queue estándar",
      "Amazon EventBridge"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las colas SQS FIFO garantizan orden estricto y procesamiento exactamente una vez (eliminación de duplicados en ventana de 5 minutos)."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q033",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 33,
    "type": "single",
    "prompt": "Una aplicación necesita enviar una notificación cada vez que se crea un pedido y distribuirla simultáneamente a tres microservicios independientes (facturación, inventario y envíos). ¿Qué patrón de arquitectura debes implementar?",
    "options": [
      "Un único consumidor leyendo una cola SQS",
      "Patrón Fan-out usando un tema de Amazon SNS suscrito a tres colas de Amazon SQS independientes",
      "Una base de datos RDS compartida con polling cada segundo",
      "Un Network Load Balancer"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El patrón SNS -> múltiples SQS (fan-out) permite entregar cada evento en paralelo a varios microservicios desacoplados y tolerantes a fallos."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q034",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 34,
    "type": "single",
    "prompt": "¿Qué opción de implementación de Amazon RDS proporciona alta disponibilidad automática con replicación síncrona hacia una instancia en espera (standby) en otra Zona de Disponibilidad?",
    "options": [
      "Read Replicas",
      "Multi-AZ Deployment",
      "Single-AZ con snapshots horarios",
      "RDS Proxy únicamente"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "RDS Multi-AZ replica de forma síncrona hacia una instancia standby en otra AZ y realiza conmutación por error (failover) automática en ~1-2 minutos."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q035",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 35,
    "type": "single",
    "prompt": "Tienes una base de datos Amazon RDS con gran carga de consultas de lectura analíticas que ralentizan las transacciones de escritura. ¿Cómo debes escalar las lecturas en RDS?",
    "options": [
      "Habilitando Multi-AZ",
      "Creando una o más réplicas de lectura (Read Replicas) asíncronas y dirigiendo el tráfico de lectura a ellas",
      "Aumentando la retención de backups",
      "Cambiando a almacenamiento magnético"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las Read Replicas en RDS utilizan replicación asíncrona y permiten descargar el tráfico de solo lectura de la instancia primaria."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q036",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 36,
    "type": "single",
    "prompt": "¿Cuál es la durabilidad diseñada de los objetos almacenados en Amazon S3 Standard?",
    "options": [
      "99,99 % (4 nueves)",
      "99,999999999 % (11 nueves)",
      "99,9 % (3 nueves)",
      "100 % garantizado sin fallos"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Amazon S3 Standard está diseñado para ofrecer 99,999999999 % (11 nueves) de durabilidad replicando datos en al menos 3 Zonas de Disponibilidad."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q037",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 37,
    "type": "single",
    "prompt": "Una empresa requiere copiar automáticamente todos los objetos nuevos subidos a un bucket de S3 en eu-west-1 hacia otro bucket en us-east-1 para cumplimiento y recuperación ante desastres. ¿Qué característica de S3 debe activar?",
    "options": [
      "S3 Transfer Acceleration",
      "S3 Cross-Region Replication (CRR) con versionado habilitado en ambos buckets",
      "S3 Lifecycle Rules",
      "S3 Same-Region Replication (SRR)"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "S3 CRR replica automáticamente objetos entre buckets de distintas regiones de AWS (requiere Versioning activado en origen y destino)."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q038",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 38,
    "type": "single",
    "prompt": "¿Qué estrategia de recuperación ante desastres (DR) ofrece el RPO y RTO más bajos posibles (cercanos a cero), aunque con el coste más alto?",
    "options": [
      "Backup and Restore",
      "Pilot Light",
      "Warm Standby",
      "Multi-Site Active-Active"
    ],
    "correctAnswers": [
      "3"
    ],
    "correctLetters": [
      "D"
    ],
    "explanation": "En Multi-Site Active-Active, ambas regiones atienden tráfico de producción a plena capacidad simultáneamente, logrando RPO/RTO casi nulos."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q039",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 39,
    "type": "single",
    "prompt": "¿En qué estrategia de recuperación ante desastres mantienes replicados únicamente los datos críticos (bases de datos) en la región de respaldo, con los servidores de aplicación apagados hasta que ocurre un desastre?",
    "options": [
      "Backup and Restore",
      "Pilot Light",
      "Warm Standby",
      "Active-Active"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Pilot Light mantiene el núcleo de datos sincronizado y aprovisiona/arranca la capa de cómputo solo durante el failover."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q040",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 40,
    "type": "single",
    "prompt": "Quieres conectar 15 VPCs en la misma región y 3 oficinas locales mediante una topología hub-and-spoke centralizada que evite gestionar cientos de conexiones VPC Peering. ¿Qué servicio debes usar?",
    "options": [
      "VPC Peering en malla completa",
      "AWS Transit Gateway",
      "NAT Gateway",
      "AWS PrivateLink"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS Transit Gateway actúa como un enrutador centralizado en la nube que interconecta miles de VPCs y conexiones VPN/Direct Connect."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q041",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 41,
    "type": "single",
    "prompt": "¿Qué política de enrutamiento de Amazon Route 53 debes usar para redirigir automáticamente el tráfico a un sitio secundario en otra región únicamente cuando la comprobación de estado (Health Check) del sitio primario falla?",
    "options": [
      "Simple",
      "Weighted",
      "Failover (Activo-Pasivo)",
      "Multivalue Answer"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "La política Failover de Route 53 enruta al recurso primario mientras esté saludable y conmuta automáticamente al secundario si falla el Health Check."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q042",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 42,
    "type": "single",
    "prompt": "¿Qué servicio de AWS te permite usar dos direcciones IP Anycast estáticas globales para encaminar el tráfico TCP/UDP de tus usuarios a través de la red troncal global de AWS hacia el punto de conexión regional más saludable con failover casi instantáneo sin depender de cachés DNS?",
    "options": [
      "Amazon CloudFront",
      "AWS Global Accelerator",
      "Amazon Route 53",
      "AWS Direct Connect"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS Global Accelerator proporciona IPs Anycast estáticas y mejora rendimiento/disponibilidad para tráfico TCP/UDP sin las limitaciones de TTL de DNS."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q043",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 43,
    "type": "single",
    "prompt": "Una aplicación ejecutándose en un Auto Scaling Group detrás de un Application Load Balancer experimenta fallos de aplicación HTTP 500, pero las instancias EC2 siguen respondiendo a nivel de sistema. ¿Qué tipo de Health Check debes configurar en el Auto Scaling Group para que reemplace automáticamente las instancias fallidas?",
    "options": [
      "EC2 Status Checks únicamente",
      "ELB Health Checks",
      "Route 53 Health Checks",
      "CloudTrail Logs"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Habilitar ELB Health Checks en el ASG permite detectar fallos a nivel de aplicación reportados por el ALB y reemplazar la instancia."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q044",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 44,
    "type": "single",
    "prompt": "¿Qué servicio de almacenamiento de archivos compartido totalmente administrado permite que cientos de instancias EC2 en múltiples Zonas de Disponibilidad monten simultáneamente el mismo sistema de archivos NFSv4?",
    "options": [
      "Amazon EBS Multi-Attach",
      "Amazon EFS (Elastic File System)",
      "Amazon S3 directamente",
      "Instance Store"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Amazon EFS es un sistema de archivos NFS elástico, administrado y Multi-AZ para instancias Linux en EC2, ECS y Lambda."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q045",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 45,
    "type": "single",
    "prompt": "¿Cómo logra Amazon Aurora una alta durabilidad y disponibilidad en su capa de almacenamiento?",
    "options": [
      "Guarda una sola copia en un volumen EBS gp3.",
      "Replica automáticamente los datos en 6 copias distribuidas en 3 Zonas de Disponibilidad y escala automáticamente hasta 128 TiB.",
      "Usa snapshots manuales cada noche en S3.",
      "Requiere configurar RAID 5 dentro de EC2."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El almacenamiento distribuido de Aurora mantiene 6 copias en 3 AZs, tolera la pérdida de 2 copias sin afectar escrituras y de 3 sin afectar lecturas."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q046",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 46,
    "type": "single",
    "prompt": "Necesitas una base de datos NoSQL global con replicación multi-región activo-activo para usuarios en Europa, América y Asia con lecturas y escrituras locales de baja latencia. ¿Qué característica debes usar?",
    "options": [
      "Amazon RDS Read Replicas",
      "Amazon DynamoDB Global Tables",
      "Amazon ElastiCache Redis",
      "Amazon Redshift"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "DynamoDB Global Tables proporciona tablas multi-región activo-activo totalmente administradas con replicación en menos de un segundo."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q047",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 47,
    "type": "single",
    "prompt": "Si una conexión AWS Direct Connect dedicada falla, ¿cuál es la forma más rentable de mantener conectividad de respaldo inmediata hacia tu VPC?",
    "options": [
      "Contratar un segundo enlace Direct Connect de 100 Gbps siempre",
      "Configurar una conexión AWS Site-to-Site VPN sobre Internet como respaldo (con BGP)",
      "Usar AWS Snowball",
      "Usar VPC Peering"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Una conexión Site-to-Site VPN sobre Internet es la opción más económica y rápida para respaldar un enlace Direct Connect mediante enrutamiento dinámico BGP."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q048",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 48,
    "type": "single",
    "prompt": "¿Qué sucede con los datos almacenados en un volumen de Instance Store (almacenamiento efímero) de una instancia EC2 cuando detienes (Stop) la instancia?",
    "options": [
      "Los datos se conservan intactos al volver a iniciarla.",
      "Los datos se pierden permanentemente porque Instance Store es efímero.",
      "Se copian automáticamente a Amazon S3.",
      "Se convierten en un volumen EBS."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Instance Store pierde los datos si la instancia se detiene (Stop), hiberna o termina, o si falla el disco subyacente (sí persisten en un simple Reboot)."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q049",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 49,
    "type": "single",
    "prompt": "Una aplicación serverless basada en AWS Lambda procesa eventos desde una cola SQS, pero ciertos mensajes mal formados fallan repetidamente bloqueando el procesamiento. ¿Qué debes configurar en la cola SQS?",
    "options": [
      "Aumentar el tiempo de retención a 14 días",
      "Una Dead-Letter Queue (DLQ) con maxReceiveCount configurado para aislar los mensajes fallidos",
      "Cambiar a SNS",
      "Desactivar los reintentos en Lambda"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Una DLQ captura mensajes que superan el número máximo de intentos fallidos (maxReceiveCount) para analizarlos sin atascar la cola principal."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q050",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 50,
    "type": "single",
    "prompt": "¿Qué servicio de AWS permite centralizar y automatizar copias de seguridad programadas y políticas de retención para EBS, RDS, DynamoDB, EFS y FSx en múltiples cuentas?",
    "options": [
      "AWS DataSync",
      "AWS Backup",
      "AWS Storage Gateway",
      "Amazon S3 Glacier"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS Backup centraliza la programación, retención, cifrado y copia entre regiones/cuentas de backups de múltiples servicios AWS."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q051",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 51,
    "type": "single",
    "prompt": "Una aplicación crítica en EC2 almacena las sesiones de usuario en la memoria local de cada servidor. Al añadir un Application Load Balancer y Auto Scaling, los usuarios pierden su sesión cuando una instancia escala hacia abajo. ¿Cuál es la mejor solución arquitectónica?",
    "options": [
      "Activar Sticky Sessions en el ALB únicamente",
      "Externalizar el estado de sesión en Amazon ElastiCache (Redis) o Amazon DynamoDB para hacer la capa web sin estado (stateless)",
      "Desactivar Auto Scaling",
      "Guardar las sesiones en Instance Store"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Almacenar sesiones en ElastiCache o DynamoDB hace que las instancias web sean stateless, permitiendo escalado y tolerancia a fallos sin pérdida de sesión."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q052",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 52,
    "type": "single",
    "prompt": "¿Qué servicio de AWS permite orquestar flujos de trabajo complejos con múltiples funciones AWS Lambda, manejo de errores, reintentos y ramificaciones visuales basadas en máquinas de estados?",
    "options": [
      "Amazon SQS",
      "AWS Step Functions",
      "Amazon EventBridge",
      "AWS Batch"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS Step Functions coordina múltiples servicios (Lambda, ECS, DynamoDB, SNS) en flujos de trabajo resilientes con reintentos y estado."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q053",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 53,
    "type": "single",
    "prompt": "Necesitas mover un volumen Amazon EBS existente desde la zona de disponibilidad us-east-1a a us-east-1b. ¿Cómo puedes hacerlo?",
    "options": [
      "Desasociarlo en us-east-1a y asociarlo directamente a una instancia en us-east-1b.",
      "Crear un Snapshot del volumen EBS y crear un nuevo volumen EBS a partir de ese Snapshot en us-east-1b.",
      "Usar AWS DataSync.",
      "Cambiar la AZ en las propiedades del volumen."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los volúmenes EBS están ligados a una única AZ; para moverlos a otra AZ o región debes crear un snapshot y restaurar un nuevo volumen en la AZ destino."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q054",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 54,
    "type": "single",
    "prompt": "¿Qué tipo de grupo de ubicación (Placement Group) de EC2 distribuye un pequeño número de instancias críticas en hardware físico completamente distinto (racks separados) para minimizar fallos correlacionados?",
    "options": [
      "Cluster Placement Group",
      "Spread Placement Group",
      "Partition Placement Group únicamente",
      "Auto Scaling Group"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Un Spread Placement Group coloca cada instancia (hasta 7 por AZ) en hardware físico distinto con alimentación y red independientes."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q055",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 55,
    "type": "single",
    "prompt": "¿Cuál es el propósito de Amazon RDS Proxy cuando se utiliza junto con funciones AWS Lambda?",
    "options": [
      "Cifrar la base de datos en reposo.",
      "Agrupar y compartir conexiones de base de datos (connection pooling) para evitar agotar el límite de conexiones de RDS durante picos de concurrencia de Lambda.",
      "Reemplazar Multi-AZ.",
      "Convertir SQL en NoSQL."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "RDS Proxy gestiona pools de conexiones y reduce los tiempos de failover, evitando que cientos de invocaciones concurrentes de Lambda saturen RDS."
  },
  {
    "id": "aws saa-c03-arquitecturas-resilientes-q056",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-resilientes",
    "section": "Arquitecturas resilientes",
    "domain": "Arquitecturas resilientes",
    "number": 56,
    "type": "single",
    "prompt": "¿Qué servicio híbrido de almacenamiento permite presentar volúmenes o recursos compartidos SMB/NFS locales respaldados por Amazon S3 con caché local de baja latencia?",
    "options": [
      "AWS DataSync",
      "AWS Storage Gateway (File Gateway / Volume Gateway)",
      "Amazon EFS",
      "AWS Snowcone"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS Storage Gateway (especialmente S3 File Gateway) proporciona acceso local SMB/NFS con caché a objetos almacenados en Amazon S3."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q057",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 57,
    "type": "single",
    "prompt": "Una aplicación de computación de alto rendimiento (HPC) requiere la menor latencia de red posible y el mayor rendimiento de red (hasta 100 Gbps) entre instancias EC2 dentro de la misma AZ. ¿Qué tipo de Placement Group debes utilizar?",
    "options": [
      "Spread Placement Group",
      "Cluster Placement Group",
      "Partition Placement Group",
      "Multi-AZ Group"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Cluster Placement Group empaqueta las instancias físicamente cerca dentro de una misma AZ para ofrecer red no bloqueante de baja latencia y alto throughput."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q058",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 58,
    "type": "single",
    "prompt": "Quieres reducir drásticamente la latencia de lectura de una base de datos Amazon DynamoDB que recibe millones de solicitudes de lectura repetitivas por segundo, llevándola a microsegundos sin cambiar la lógica de la aplicación. ¿Qué debes añadir?",
    "options": [
      "Amazon ElastiCache Memcached",
      "Amazon DynamoDB Accelerator (DAX)",
      "Amazon CloudFront",
      "RDS Read Replicas"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "DAX es una caché en memoria totalmente administrada y compatible con la API de DynamoDB que reduce los tiempos de lectura de milisegundos a microsegundos."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q059",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 59,
    "type": "single",
    "prompt": "Una empresa de medios necesita distribuir archivos de vídeo de gran tamaño y contenido web estático a usuarios globales con la menor latencia posible. ¿Qué servicio de AWS debes colocar delante de Amazon S3?",
    "options": [
      "AWS Global Accelerator únicamente",
      "Amazon CloudFront (CDN)",
      "Application Load Balancer",
      "AWS Direct Connect"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Amazon CloudFront almacena en caché contenido estático y dinámico en cientos de ubicaciones de borde (Edge Locations) en todo el mundo."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q060",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 60,
    "type": "single",
    "prompt": "Una aplicación requiere un sistema de archivos compartido totalmente administrado de alto rendimiento para instancias Windows Server con soporte completo de SMB, NTFS, Active Directory y DFS. ¿Qué servicio debes elegir?",
    "options": [
      "Amazon EFS",
      "Amazon FSx for Windows File Server",
      "Amazon S3",
      "Amazon EBS gp3"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Amazon FSx for Windows File Server ofrece almacenamiento nativo de Windows con SMB, NTFS y unión a Active Directory."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q061",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 61,
    "type": "single",
    "prompt": "Una carga de trabajo de entrenamiento de Machine Learning y simulación HPC necesita un sistema de archivos POSIX de altísimo rendimiento (cientos de GB/s y millones de IOPS) integrado directamente con Amazon S3. ¿Qué servicio debes elegir?",
    "options": [
      "Amazon EFS",
      "Amazon FSx for Lustre",
      "Amazon FSx for Windows",
      "Amazon EBS st1"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Amazon FSx for Lustre está optimizado para HPC y ML con latencias submilisegundo y sincronización nativa con buckets de S3."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q062",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 62,
    "type": "single",
    "prompt": "¿Qué tipo de volumen Amazon EBS proporciona el mayor rendimiento de IOPS (hasta 256.000 IOPS) y una durabilidad del 99,999 % para bases de datos críticas?",
    "options": [
      "gp3",
      "io2 Block Express",
      "st1",
      "sc1"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los volúmenes EBS io2 Block Express están diseñados para las cargas de trabajo más exigentes (SAP HANA, Oracle, SQL Server) con hasta 256.000 IOPS."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q063",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 63,
    "type": "single",
    "prompt": "¿Qué equilibrador de carga de Elastic Load Balancing (ELB) ofrece el mayor rendimiento (millones de solicitudes por segundo con latencias ultrabajas) para tráfico TCP, UDP y TLS?",
    "options": [
      "Application Load Balancer (ALB)",
      "Network Load Balancer (NLB)",
      "Classic Load Balancer (CLB)",
      "Gateway Load Balancer (GWLB)"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El Network Load Balancer (capa 4) maneja millones de solicitudes por segundo con latencia ultrabaja y conserva la IP origen del cliente."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q064",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 64,
    "type": "single",
    "prompt": "Usuarios de todo el mundo suben archivos de varios gigabytes a un único bucket de Amazon S3 en us-east-1 y experimentan velocidades lentas por la distancia. ¿Qué característica de S3 acelera las subidas usando las Edge Locations de CloudFront?",
    "options": [
      "S3 Cross-Region Replication",
      "S3 Transfer Acceleration",
      "S3 Multipart Upload únicamente",
      "S3 Intelligent-Tiering"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "S3 Transfer Acceleration enruta las subidas a través de la ubicación de borde de CloudFront más cercana y luego por la red troncal optimizada de AWS."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q065",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 65,
    "type": "single",
    "prompt": "¿Qué tamaño de archivo recomienda AWS empezar a subir mediante S3 Multipart Upload para mejorar velocidad y resiliencia (y es obligatorio para archivos mayores de 5 GB)?",
    "options": [
      "A partir de 1 MB",
      "A partir de 100 MB (obligatorio por encima de 5 GB)",
      "Solo para archivos mayores de 1 TB",
      "Multipart Upload está obsoleto"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS recomienda Multipart Upload para archivos >= 100 MB y es obligatorio para objetos mayores de 5 GB (hasta 5 TB)."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q066",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 66,
    "type": "single",
    "prompt": "¿Qué motor de Amazon ElastiCache debes elegir si necesitas estructuras de datos avanzadas (sorted sets para tablas de clasificación), persistencia en disco y replicación Multi-AZ con failover automático?",
    "options": [
      "Memcached",
      "Redis (o Valkey)",
      "DynamoDB",
      "Aurora"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "ElastiCache for Redis/Valkey soporta estructuras complejas, persistencia, Pub/Sub y Multi-AZ con conmutación automática; Memcached es multihilo y sin persistencia."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q067",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 67,
    "type": "single",
    "prompt": "Una aplicación necesita ingerir y analizar en tiempo real millones de eventos por segundo de sensores IoT y entregarlos simultáneamente a varios consumidores analíticos. ¿Qué servicio debes usar?",
    "options": [
      "Amazon SQS",
      "Amazon Kinesis Data Streams",
      "AWS Glue",
      "Amazon Athena"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Kinesis Data Streams ingiere flujos de datos en tiempo real a gran escala con baja latencia y soporte para múltiples consumidores simultáneos."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q068",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 68,
    "type": "single",
    "prompt": "Quieres consultar directamente varios terabytes de archivos Parquet almacenados en Amazon S3 usando SQL estándar sin aprovisionar servidores ni cargar los datos en una base de datos. ¿Qué servicio debes usar?",
    "options": [
      "Amazon Redshift",
      "Amazon Athena",
      "Amazon RDS",
      "Amazon EMR"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Amazon Athena es un servicio de consultas SQL interactivas sin servidor directamente sobre datos en Amazon S3 (pagas por TB escaneado)."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q069",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 69,
    "type": "single",
    "prompt": "Necesitas cargar flujos de datos en tiempo real directamente hacia Amazon S3, Amazon Redshift o Amazon OpenSearch Service con transformación opcional y sin administrar fragmentos (shards). ¿Qué servicio debes utilizar?",
    "options": [
      "Amazon Kinesis Data Streams",
      "Amazon Data Firehose (antes Kinesis Data Firehose)",
      "Amazon SQS",
      "AWS DataSync"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Amazon Data Firehose es un servicio totalmente administrado de entrega de streaming que carga datos casi en tiempo real en S3, Redshift, OpenSearch, etc."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q070",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 70,
    "type": "single",
    "prompt": "En AWS Lambda, ¿cómo puedes aumentar la potencia de CPU asignada a una función para acelerar una tarea intensiva en cálculo?",
    "options": [
      "Seleccionando un tipo de CPU en la consola de Lambda",
      "Aumentando la memoria configurada de la función (la CPU se asigna proporcionalmente a la memoria)",
      "Cambiando el tiempo de espera (timeout)",
      "Activando VPC en Lambda"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En AWS Lambda, la capacidad de vCPU escala proporcionalmente con la memoria configurada (a 1.769 MB equivale aproximadamente a 1 vCPU completa)."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q071",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 71,
    "type": "single",
    "prompt": "¿Qué función de AWS Lambda elimina los arranques en frío (cold starts) manteniendo un número específico de entornos de ejecución inicializados y listos para responder en milisegundos?",
    "options": [
      "Reserved Concurrency",
      "Provisioned Concurrency",
      "Lambda Layers",
      "Lambda@Edge"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Provisioned Concurrency mantiene instancias de ejecución precalentadas listas para responder con baja latencia constante."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q072",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 72,
    "type": "single",
    "prompt": "Una empresa necesita un almacén de datos (Data Warehouse) petabyte-scale para ejecutar consultas analíticas complejas OLAP sobre datos históricos de ventas. ¿Qué servicio de AWS es el más apropiado?",
    "options": [
      "Amazon RDS PostgreSQL",
      "Amazon Redshift",
      "Amazon DynamoDB",
      "Amazon ElastiCache"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Amazon Redshift es un Data Warehouse columnar de procesamiento paralelo masivo (MPP) optimizado para análisis OLAP a gran escala."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q073",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 73,
    "type": "single",
    "prompt": "Tienes una aplicación web que necesita ejecutar código ligero para modificar cabeceras HTTP y redirigir usuarios lo más cerca posible del cliente final en las ubicaciones de borde de CloudFront con latencia submilisegundo. ¿Qué debes usar?",
    "options": [
      "AWS Lambda en us-east-1",
      "CloudFront Functions (o Lambda@Edge para lógica más compleja)",
      "EC2 Auto Scaling",
      "API Gateway regional"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "CloudFront Functions ejecuta JavaScript ultraligero en todas las ubicaciones de borde con latencia inferior al milisegundo."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q074",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 74,
    "type": "single",
    "prompt": "¿Qué opción de Amazon Aurora permite escalar automáticamente la capacidad de cómputo (ACUs) hacia arriba o hacia abajo en fracciones de segundo según la demanda intermitente e impredecible de la aplicación?",
    "options": [
      "Aurora Global Database",
      "Aurora Serverless v2",
      "Aurora Multi-Master",
      "RDS Standard"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Aurora Serverless v2 ajusta la capacidad de cómputo de forma instantánea y granular según la carga real."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q075",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 75,
    "type": "single",
    "prompt": "¿Qué característica de red de EC2 debes habilitar (usando ENA) para lograr velocidades de red más altas, más paquetes por segundo (PPS) y menor fluctuación (jitter) en instancias compatibles?",
    "options": [
      "Elastic IP",
      "Enhanced Networking (Redes mejoradas con ENA)",
      "ClassicLink",
      "VPC Flow Logs"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Enhanced Networking utiliza SR-IOV mediante Elastic Network Adapter (ENA) para ofrecer alto rendimiento de red y baja latencia."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q076",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 76,
    "type": "single",
    "prompt": "Una aplicación en contenedores necesita ejecutarse en AWS sin que tu equipo gestione ni parche ningún servidor EC2 subyacente. ¿Qué modo de lanzamiento de Amazon ECS o EKS debes utilizar?",
    "options": [
      "EC2 Launch Type",
      "AWS Fargate",
      "AWS Outposts",
      "ECS Anywhere"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS Fargate es un motor de cómputo sin servidor para contenedores compatibles con ECS y EKS."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q077",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 77,
    "type": "single",
    "prompt": "¿Qué servicio de AWS está diseñado específicamente para motores de búsqueda de texto completo, análisis de registros (logs) en tiempo real y visualizaciones con paneles?",
    "options": [
      "Amazon Athena",
      "Amazon OpenSearch Service",
      "Amazon Redshift",
      "Amazon Neptune"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Amazon OpenSearch Service ofrece búsqueda de texto completo, analítica de logs y dashboards integrados."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q078",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 78,
    "type": "single",
    "prompt": "Tu aplicación necesita almacenar y consultar relaciones altamente conectadas (como una red social o detección de fraude en grafos). ¿Qué base de datos administrada de AWS debes elegir?",
    "options": [
      "Amazon DocumentDB",
      "Amazon Neptune",
      "Amazon Timestream",
      "Amazon Keyspaces"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Amazon Neptune es una base de datos de grafos administrada optimizada para almacenar y consultar relaciones complejas (Gremlin/SPARQL/openCypher)."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q079",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 79,
    "type": "single",
    "prompt": "En un volumen Amazon EBS gp3 frente a gp2, ¿cuál es una ventaja clave de rendimiento y coste?",
    "options": [
      "gp3 requiere aumentar el tamaño del volumen en GB para obtener más IOPS.",
      "gp3 incluye 3.000 IOPS y 125 MB/s base independientemente del tamaño, permite escalar IOPS y throughput por separado y es ~20 % más económico por GB.",
      "gp3 solo se puede usar como disco de datos y no de arranque.",
      "gp2 es siempre más rápido que gp3."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "gp3 desacopla el rendimiento (IOPS/throughput) de la capacidad en GB y ofrece menor precio por GB que gp2."
  },
  {
    "id": "aws saa-c03-arquitecturas-de-alto-rendimiento-q080",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-de-alto-rendimiento",
    "section": "Arquitecturas de alto rendimiento",
    "domain": "Arquitecturas de alto rendimiento",
    "number": 80,
    "type": "single",
    "prompt": "¿Qué servicio gestionado de AWS permite ejecutar cargas de trabajo de Big Data basadas en Apache Spark, Hadoop y Presto con almacenamiento desacoplado en S3?",
    "options": [
      "Amazon Athena",
      "Amazon EMR (Elastic MapReduce)",
      "AWS Glue únicamente",
      "Amazon QuickSight"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Amazon EMR es una plataforma gestionada para ejecutar frameworks de Big Data como Spark, Hadoop, Hive y Presto."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q081",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 81,
    "type": "single",
    "prompt": "Una carga de trabajo de procesamiento por lotes es tolerante a fallos, puede reanudarse desde puntos de control y no tiene una hora de finalización estricta. ¿Qué opción de compra de EC2 ofrece el mayor ahorro (hasta un 90 % sobre On-Demand)?",
    "options": [
      "Instancias bajo demanda (On-Demand)",
      "Instancias Spot (Spot Instances)",
      "Instancias reservadas estándar",
      "Hosts dedicados"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Las instancias Spot aprovechan la capacidad excedente de EC2 con descuentos de hasta el 90 %, ideales para cargas flexibles y tolerantes a interrupciones."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q082",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 82,
    "type": "single",
    "prompt": "Tu empresa tiene un gasto constante y predecible en cómputo durante los próximos 3 años, pero planea migrar parte de sus cargas de EC2 a AWS Fargate y AWS Lambda durante ese periodo. ¿Qué modelo de ahorro ofrece mayor flexibilidad con descuentos significativos?",
    "options": [
      "Standard Reserved Instances para EC2",
      "Compute Savings Plans",
      "EC2 Instance Savings Plans",
      "On-Demand exclusivamente"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Compute Savings Plans aplican descuentos automáticamente a EC2 (cualquier familia/región/SO), AWS Fargate y AWS Lambda."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q083",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 83,
    "type": "single",
    "prompt": "Tienes millones de objetos en Amazon S3 con patrones de acceso desconocidos o cambiantes y quieres optimizar costes automáticamente sin penalización operativa ni cargos por recuperación. ¿Qué clase de almacenamiento debes elegir?",
    "options": [
      "S3 Standard",
      "S3 Intelligent-Tiering",
      "S3 Standard-IA",
      "S3 Glacier Deep Archive"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "S3 Intelligent-Tiering mueve automáticamente los objetos entre niveles frecuentes, infrecuentes y archivo instantáneo según el uso sin costes de recuperación."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q084",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 84,
    "type": "single",
    "prompt": "Debes archivar registros legales en Amazon S3 durante 10 años al coste más bajo posible en AWS, aceptando tiempos de recuperación de hasta 12 horas en el caso improbable de una auditoría. ¿Qué clase de almacenamiento debes elegir?",
    "options": [
      "S3 Standard-IA",
      "S3 Glacier Instant Retrieval",
      "S3 Glacier Flexible Retrieval",
      "S3 Glacier Deep Archive"
    ],
    "correctAnswers": [
      "3"
    ],
    "correctLetters": [
      "D"
    ],
    "explanation": "S3 Glacier Deep Archive es la clase de almacenamiento más económica de AWS (retención mínima de 180 días, recuperación estándar en 12 horas)."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q085",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 85,
    "type": "single",
    "prompt": "¿Qué servicio de AWS analiza el uso histórico de CPU, memoria y red de tus instancias EC2, volúmenes EBS y funciones Lambda para recomendar el tamaño óptimo (right-sizing) y reducir costes?",
    "options": [
      "AWS CloudTrail",
      "AWS Compute Optimizer",
      "AWS Config",
      "AWS Artifact"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS Compute Optimizer utiliza Machine Learning para recomendar tipos de instancia y configuraciones óptimas en coste y rendimiento."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q086",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 86,
    "type": "single",
    "prompt": "En Amazon DynamoDB, una nueva aplicación tiene tráfico muy esporádico e impredecible, con largos períodos de inactividad casi total. ¿Qué modo de capacidad resulta más rentable?",
    "options": [
      "Provisioned capacity con alta capacidad fija",
      "On-Demand capacity mode",
      "Reserved Capacity a 3 años",
      "DAX con 5 nodos"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "El modo On-Demand de DynamoDB cobra únicamente por las lecturas y escrituras realmente realizadas, sin coste por capacidad ociosa."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q087",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 87,
    "type": "single",
    "prompt": "Una empresa nota un alto coste mensual por transferencia de datos en su NAT Gateway porque sus instancias EC2 en subredes privadas descargan terabytes diarios desde Amazon S3 y DynamoDB. ¿Cómo puede eliminar ese coste de forma inmediata?",
    "options": [
      "Cambiar el NAT Gateway por una instancia NAT t3.micro",
      "Crear Gateway VPC Endpoints gratuitos para S3 y DynamoDB y asociarlos a la tabla de rutas privada",
      "Mover las instancias a subredes públicas",
      "Usar AWS Direct Connect"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Los Gateway VPC Endpoints para S3 y DynamoDB no tienen coste horario ni por GB procesado, evitando el tráfico de pago por el NAT Gateway."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q088",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 88,
    "type": "single",
    "prompt": "¿Qué tipo de volumen Amazon EBS es el más económico para almacenar grandes volúmenes de datos secuenciales a los que se accede con poca frecuencia (como logs históricos en disco), sin necesidad de ser volumen de arranque?",
    "options": [
      "gp3",
      "io2",
      "sc1 (Cold HDD)",
      "st1 (Throughput Optimized HDD)"
    ],
    "correctAnswers": [
      "2"
    ],
    "correctLetters": [
      "C"
    ],
    "explanation": "EBS sc1 (Cold HDD) ofrece el menor coste por GB de todos los volúmenes EBS para cargas de acceso poco frecuente y secuencial."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q089",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 89,
    "type": "single",
    "prompt": "¿Qué herramienta de facturación de AWS permite visualizar, filtrar y analizar tus costes históricos y prever el gasto futuro por servicio, cuenta o etiqueta de asignación de costes?",
    "options": [
      "AWS Trusted Advisor únicamente",
      "AWS Cost Explorer",
      "AWS Pricing Calculator",
      "Amazon Inspector"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS Cost Explorer permite analizar patrones de gasto, aplicar filtros por etiquetas y generar pronósticos de costes."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q090",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 90,
    "type": "single",
    "prompt": "Quieres reducir los costes de transferencia de datos entre regiones y el coste de almacenamiento de objetos derivados (miniaturas de imágenes que pueden regenerarse fácilmente si se pierden) en Amazon S3. ¿Qué clase de almacenamiento es la más rentable?",
    "options": [
      "S3 Standard",
      "S3 One Zone-IA",
      "S3 Glacier Deep Archive",
      "S3 Standard-IA"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "S3 One Zone-IA almacena datos en una sola AZ con un ~20 % menos de coste que Standard-IA, ideal para datos secundarios reproducibles."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q091",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 91,
    "type": "single",
    "prompt": "Una empresa desea detener automáticamente sus instancias EC2 y bases de datos RDS de desarrollo y pruebas todos los días a las 19:00 y arrancarlas a las 08:00 de lunes a viernes para ahorrar costes. ¿Qué solución recomendada de AWS puede usar?",
    "options": [
      "AWS Auto Scaling con política de seguimiento de destino",
      "Instance Scheduler on AWS (o EventBridge Scheduler + Lambda/Systems Manager)",
      "AWS Shield",
      "Elastic Load Balancing"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "EventBridge Scheduler combinado con Lambda o la solución AWS Instance Scheduler automatiza el apagado y encendido programado de entornos no productivos."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q092",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 92,
    "type": "single",
    "prompt": "¿Qué política de Amazon S3 debes configurar para limpiar automáticamente las cargas multiparte (Multipart Uploads) incompletas que llevan más de 7 días acumulando costes ocultos?",
    "options": [
      "S3 Bucket Policy",
      "Regla de S3 Lifecycle (AbortIncompleteMultipartUpload)",
      "S3 Object Lock",
      "S3 Versioning"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Una regla de ciclo de vida con 'AbortIncompleteMultipartUpload' elimina fragmentos huérfanos automáticamente evitando costes innecesarios."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q093",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 93,
    "type": "single",
    "prompt": "Al diseñar una arquitectura de red en AWS, ¿qué tipo de transferencia de datos suele ser GRATUITA?",
    "options": [
      "Transferencia de datos saliente desde EC2 hacia Internet",
      "Transferencia de datos entrante (Data Transfer IN) desde Internet hacia AWS",
      "Transferencia entre dos Zonas de Disponibilidad distintas",
      "Transferencia entre regiones de AWS"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "En AWS, la transferencia de datos entrante desde Internet (Data Transfer IN) es generalmente gratuita; se cobra la salida a Internet y el tráfico entre AZs/regiones."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q094",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 94,
    "type": "single",
    "prompt": "Tienes un entorno de desarrollo con Amazon EFS cuyos archivos casi nunca se leen pasados 14 días. ¿Qué opción de EFS reduce hasta un 85-92 % el coste de almacenamiento de forma automática?",
    "options": [
      "Cambiar a modo Max I/O",
      "Habilitar EFS Lifecycle Management para mover archivos a EFS Infrequent Access (IA) o EFS Archive",
      "Deshabilitar el cifrado",
      "Usar EFS One Zone únicamente sin Lifecycle"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "EFS Lifecycle Management traslada automáticamente los archivos no accedidos a las clases EFS IA o Archive con gran ahorro de costes."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q095",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 95,
    "type": "single",
    "prompt": "Una empresa utiliza AWS Organizations con 25 cuentas. ¿Qué ventaja de facturación obtiene automáticamente al activar la facturación consolidada (Consolidated Billing)?",
    "options": [
      "Todas las instancias EC2 pasan a ser gratuitas.",
      "Se combinan los volúmenes de uso de todas las cuentas para acceder antes a descuentos por volumen y se comparten Reserved Instances y Savings Plans entre cuentas.",
      "Se elimina el coste de NAT Gateway.",
      "Se duplican los límites de la capa gratuita indefinidamente."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "Consolidated Billing agrega el uso entre cuentas (volume discounts) y permite compartir beneficios de Savings Plans y Reserved Instances."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q096",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 96,
    "type": "single",
    "prompt": "Quieres estimar el coste mensual de una nueva arquitectura en AWS antes de desplegar ningún recurso. ¿Qué herramienta web oficial debes usar?",
    "options": [
      "AWS Cost Explorer",
      "AWS Pricing Calculator",
      "AWS Budgets",
      "AWS Cost and Usage Report (CUR)"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS Pricing Calculator permite modelar y estimar el coste de arquitecturas antes de implementarlas."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q097",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 97,
    "type": "single",
    "prompt": "En Amazon Athena, tus consultas SQL escanean 1 TB de archivos CSV sin comprimir en S3 cada vez que se ejecutan, generando costes elevados. ¿Qué dos cambios reducen drásticamente tanto el coste como el tiempo de consulta?",
    "options": [
      "Convertir los datos a formato columnar comprimido (como Apache Parquet u ORC) y particionar los datos en S3 (por ejemplo, por año/mes/día)",
      "Aumentar el número de buckets S3",
      "Cambiar los archivos a S3 Glacier Deep Archive",
      "Desactivar el cifrado del bucket"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "Athena cobra por TB escaneado; usar formatos columnares (Parquet/ORC) comprimidos y particionamiento reduce los datos escaneados en más de un 80-90 %."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q098",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 98,
    "type": "single",
    "prompt": "Un equipo ejecuta un script de Python durante 30 segundos una vez cada hora para generar un pequeño informe. Actualmente corre en una instancia EC2 t3.medium encendida 24/7. ¿Cómo puedes minimizar el coste?",
    "options": [
      "Cambiar la EC2 a una Reserved Instance de 3 años.",
      "Migrar el script a una función AWS Lambda disparada por Amazon EventBridge Scheduler.",
      "Mover la EC2 a un Dedicated Host.",
      "Usar Amazon EKS."
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "AWS Lambda cobra solo por los milisegundos de ejecución y las invocaciones (muy por debajo incluso de la capa gratuita en este caso), eliminando el coste 24/7."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q099",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 99,
    "type": "single",
    "prompt": "¿Qué opción de compra de EC2 debes elegir si una aplicación empresarial requiere obligatoriamente licencias de software vinculadas a sockets físicos o núcleos físicos (BYOL, como ciertos acuerdos de Oracle o Windows Server)?",
    "options": [
      "On-Demand compartido",
      "Amazon EC2 Dedicated Hosts",
      "Spot Instances",
      "AWS Fargate"
    ],
    "correctAnswers": [
      "1"
    ],
    "correctLetters": [
      "B"
    ],
    "explanation": "EC2 Dedicated Hosts asigna servidores físicos completos con visibilidad de sockets y núcleos físicos para cumplir requisitos de licenciamiento BYOL."
  },
  {
    "id": "aws saa-c03-arquitecturas-optimizadas-en-costes-q100",
    "exam": "AWS SAA-C03",
    "sectionId": "aws saa-c03-arquitecturas-optimizadas-en-costes",
    "section": "Arquitecturas optimizadas en costes",
    "domain": "Arquitecturas optimizadas en costes",
    "number": 100,
    "type": "single",
    "prompt": "¿Qué servicio de AWS detecta automáticamente picos inusuales e inesperados en tu factura diaria usando Machine Learning y envía alertas antes de que el coste se dispare?",
    "options": [
      "AWS Cost Anomaly Detection",
      "AWS Artifact",
      "AWS CloudTrail",
      "Amazon Macie"
    ],
    "correctAnswers": [
      "0"
    ],
    "correctLetters": [
      "A"
    ],
    "explanation": "AWS Cost Anomaly Detection supervisa continuamente el gasto con ML para detectar y notificar anomalías de coste rápidamente."
  }
];

export const EXTRA_CERT_PRACTICE_SECTIONS: PracticeSectionMeta[] = [
  ...CCNA_PRACTICE_SECTIONS,
  ...AZ900_PRACTICE_SECTIONS,
  ...AZ104_PRACTICE_SECTIONS,
  ...SECPLUS_PRACTICE_SECTIONS,
  ...AWSSAA_PRACTICE_SECTIONS,
];

export const EXTRA_CERT_PRACTICE_QUESTIONS: PracticeQuestion[] = [
  ...CCNA_PRACTICE_QUESTIONS,
  ...AZ900_PRACTICE_QUESTIONS,
  ...AZ104_PRACTICE_QUESTIONS,
  ...SECPLUS_PRACTICE_QUESTIONS,
  ...AWSSAA_PRACTICE_QUESTIONS,
];
