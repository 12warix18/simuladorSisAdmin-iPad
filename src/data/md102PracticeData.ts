// Auto-generated from md102Questions.csv via lpicCsvParser.ts
import type { PracticeQuestion, PracticeSectionMeta } from '../types';

export const MD102_PRACTICE_SECTIONS: PracticeSectionMeta[] = [
  {
    "id": "md-102-capitulo-1-implementar-cliente-windows",
    "exam": "MD-102",
    "title": "Capítulo 1: Implementar cliente Windows",
    "questionCount": 15,
    "scenarioCount": 4
  },
  {
    "id": "md-102-capitulo-2-administrar-identidad-y-cumplimiento",
    "exam": "MD-102",
    "title": "Capítulo 2: Administrar identidad y cumplimiento",
    "questionCount": 6,
    "scenarioCount": 2
  },
  {
    "id": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos",
    "exam": "MD-102",
    "title": "Capítulo 3: Administrar, mantener y proteger dispositivos",
    "questionCount": 12,
    "scenarioCount": 4
  },
  {
    "id": "md-102-capitulo-4-administrar-aplicaciones",
    "exam": "MD-102",
    "title": "Capítulo 4: Administrar aplicaciones",
    "questionCount": 6,
    "scenarioCount": 2
  }
];

export const MD102_PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    "id": "md-102-capitulo-1-implementar-cliente-windows-escenario-1-q01",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-1-implementar-cliente-windows",
    "section": "Capítulo 1: Implementar cliente Windows",
    "number": 1,
    "type": "open",
    "prompt": "¿Es una actualización local (in-place upgrade) un método adecuado para implementar Windows 11?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 1",
    "scenarioContext": "Contoso tiene 2.000 estaciones de trabajo que ejecutan actualmente Windows 8.1 Pro. La empresa planea realizar una actualización local (in-place upgrade) a Windows 11 Enterprise. La mayoría de los usuarios trabajan en la sede central, aunque unos 50 empleados trabajan de forma remota. El personal ya utiliza Office 365 ProPlus y la empresa está considerando adquirir una suscripción a Microsoft 365 Enterprise.",
    "modelAnswer": "Sí. La actualización local (in-place upgrade) está soportada y recomendada por Microsoft."
  },
  {
    "id": "md-102-capitulo-1-implementar-cliente-windows-escenario-1-q02",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-1-implementar-cliente-windows",
    "section": "Capítulo 1: Implementar cliente Windows",
    "number": 2,
    "type": "open",
    "prompt": "A tu gerente le preocupa que migrar a la nube sea problemático y suponga costes de compra adicionales y carga de trabajo extra para configurar Azure Active Directory para los usuarios. ¿Cómo deberías aconsejarle?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 1",
    "scenarioContext": "Contoso tiene 2.000 estaciones de trabajo que ejecutan actualmente Windows 8.1 Pro. La empresa planea realizar una actualización local (in-place upgrade) a Windows 11 Enterprise. La mayoría de los usuarios trabajan en la sede central, aunque unos 50 empleados trabajan de forma remota. El personal ya utiliza Office 365 ProPlus y la empresa está considerando adquirir una suscripción a Microsoft 365 Enterprise.",
    "modelAnswer": "Debes informarle de que Contoso ya utiliza Azure Active Directory porque AAD está incluido en Office 365 ProPlus, que ya está implementado. Habrá una carga de trabajo adicional mínima y ningún coste extra más allá del gasto planificado."
  },
  {
    "id": "md-102-capitulo-1-implementar-cliente-windows-escenario-1-q03",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-1-implementar-cliente-windows",
    "section": "Capítulo 1: Implementar cliente Windows",
    "number": 3,
    "type": "open",
    "prompt": "La dirección ha dado luz verde al despliegue de Microsoft 365 Enterprise para todo el personal de Contoso. Quieres asegurarte de que los empleados sigan conservando la configuración de sus aplicaciones tras el despliegue. ¿Qué único recurso puedes usar para migrar la configuración de usuario y de aplicaciones?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 1",
    "scenarioContext": "Contoso tiene 2.000 estaciones de trabajo que ejecutan actualmente Windows 8.1 Pro. La empresa planea realizar una actualización local (in-place upgrade) a Windows 11 Enterprise. La mayoría de los usuarios trabajan en la sede central, aunque unos 50 empleados trabajan de forma remota. El personal ya utiliza Office 365 ProPlus y la empresa está considerando adquirir una suscripción a Microsoft 365 Enterprise.",
    "modelAnswer": "La herramienta User State Migration Tool (USMT), incluida en Windows ADK, proporciona herramientas para migrar la configuración de aplicaciones de línea de negocio. Deberás proporcionar un archivo MigApp.xml personalizado para que ScanState y LoadState definan las configuraciones de aplicaciones que no se migran de forma predeterminada."
  },
  {
    "id": "md-102-capitulo-1-implementar-cliente-windows-escenario-1-q04",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-1-implementar-cliente-windows",
    "section": "Capítulo 1: Implementar cliente Windows",
    "number": 4,
    "type": "open",
    "prompt": "Los dispositivos del laboratorio de I+D requieren acceso a una red inalámbrica segura que se implementará simultáneamente con la actualización. Debes desplegar la configuración Wi-Fi en los dispositivos del equipo de I+D con el mínimo esfuerzo. ¿Cómo la implementarás?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 1",
    "scenarioContext": "Contoso tiene 2.000 estaciones de trabajo que ejecutan actualmente Windows 8.1 Pro. La empresa planea realizar una actualización local (in-place upgrade) a Windows 11 Enterprise. La mayoría de los usuarios trabajan en la sede central, aunque unos 50 empleados trabajan de forma remota. El personal ya utiliza Office 365 ProPlus y la empresa está considerando adquirir una suscripción a Microsoft 365 Enterprise.",
    "modelAnswer": "Creando un paquete de aprovisionamiento (provisioning package) en Windows Configuration Designer, como el asistente integrado 'Aprovisionar dispositivos de escritorio' (Provision Desktop Devices), podrás desplegar la configuración Wi-Fi de forma rápida y sencilla."
  },
  {
    "id": "md-102-capitulo-1-implementar-cliente-windows-escenario-2-q01",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-1-implementar-cliente-windows",
    "section": "Capítulo 1: Implementar cliente Windows",
    "number": 1,
    "type": "open",
    "prompt": "¿Cómo se reconocerá que los dispositivos pertenecen a Contoso si el departamento de TI no los ha configurado previamente?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 2",
    "scenarioContext": "Contoso tiene 50 trabajadores remotos repartidos por todo el país. Estos trabajadores recibirán nuevos dispositivos Surface para reemplazar sus portátiles antiguos. Decides que el proveedor envíe los dispositivos directamente a los usuarios en lugar de que los recojan en su próxima visita a la sede central. Has planificado implementar los dispositivos mediante Windows Autopilot.",
    "modelAnswer": "El proveedor extraerá y registrará el ID de hardware (hardware hash) de los dispositivos directamente en el servicio Windows Autopilot, vinculándolo al inquilino (tenant) de Azure AD de Contoso."
  },
  {
    "id": "md-102-capitulo-1-implementar-cliente-windows-escenario-2-q02",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-1-implementar-cliente-windows",
    "section": "Capítulo 1: Implementar cliente Windows",
    "number": 2,
    "type": "open",
    "prompt": "¿Cómo sabrán los usuarios remotos que pueden confiar en el dispositivo y que pertenece a Contoso si lo envía directamente el proveedor?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 2",
    "scenarioContext": "Contoso tiene 50 trabajadores remotos repartidos por todo el país. Estos trabajadores recibirán nuevos dispositivos Surface para reemplazar sus portátiles antiguos. Decides que el proveedor envíe los dispositivos directamente a los usuarios en lugar de que los recojan en su próxima visita a la sede central. Has planificado implementar los dispositivos mediante Windows Autopilot.",
    "modelAnswer": "Tras el encendido inicial, al usuario remoto se le mostrará una pantalla de inicio de sesión con la imagen corporativa (company branding) de Contoso. Esta personalización de marca (que es obligatoria) se configura en el portal de Azure AD de Contoso."
  },
  {
    "id": "md-102-capitulo-1-implementar-cliente-windows-escenario-2-q03",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-1-implementar-cliente-windows",
    "section": "Capítulo 1: Implementar cliente Windows",
    "number": 3,
    "type": "open",
    "prompt": "¿Cómo sabrá el usuario que la configuración del dispositivo está progresando y puede el usuario omitir dicha configuración?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 2",
    "scenarioContext": "Contoso tiene 50 trabajadores remotos repartidos por todo el país. Estos trabajadores recibirán nuevos dispositivos Surface para reemplazar sus portátiles antiguos. Decides que el proveedor envíe los dispositivos directamente a los usuarios en lugar de que los recojan en su próxima visita a la sede central. Has planificado implementar los dispositivos mediante Windows Autopilot.",
    "modelAnswer": "Se puede configurar la Página de estado de inscripción (Enrollment Status Page, ESP) para que se muestre durante la fase de configuración del dispositivo, permitiendo al usuario ver el progreso visualmente. Puedes impedir que se use el dispositivo durante esa fase activando la opción 'Bloquear el uso del dispositivo hasta que se instalen todas las aplicaciones y perfiles' en la configuración de la ESP."
  },
  {
    "id": "md-102-capitulo-1-implementar-cliente-windows-escenario-2-q04",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-1-implementar-cliente-windows",
    "section": "Capítulo 1: Implementar cliente Windows",
    "number": 4,
    "type": "open",
    "prompt": "¿Cómo se asegurará el dispositivo según las políticas corporativas de seguridad y cumplimiento de Contoso?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 2",
    "scenarioContext": "Contoso tiene 50 trabajadores remotos repartidos por todo el país. Estos trabajadores recibirán nuevos dispositivos Surface para reemplazar sus portátiles antiguos. Decides que el proveedor envíe los dispositivos directamente a los usuarios en lugar de que los recojan en su próxima visita a la sede central. Has planificado implementar los dispositivos mediante Windows Autopilot.",
    "modelAnswer": "El dispositivo se unirá automáticamente a Azure AD una vez que el usuario remoto introduzca sus credenciales de Azure AD. A continuación, se inscribirá automáticamente en Microsoft Intune y todas las directivas de Contoso se configurarán y aplicarán de forma automática."
  },
  {
    "id": "md-102-capitulo-1-implementar-cliente-windows-escenario-3-q01",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-1-implementar-cliente-windows",
    "section": "Capítulo 1: Implementar cliente Windows",
    "number": 1,
    "type": "open",
    "prompt": "Algunos dispositivos se adquirieron con Windows 11 en modo S. ¿Cómo puede la empresa actualizar los dispositivos con Windows 11 en modo S a Windows 11 Pro?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 3",
    "scenarioContext": "Tu organización está creciendo y utiliza una mezcla de sistemas operativos en sus dispositivos, incluidos Windows 7 y Windows 10 Pro. La empresa quiere que todos los dispositivos funcionen con un único sistema operativo común: Windows 11 Pro.",
    "modelAnswer": "Los dispositivos se pueden actualizar individualmente mediante Microsoft Store o la aplicación Configuración. Si la empresa utiliza Microsoft Intune, también se puede usar para configurar un grupo de dispositivos siempre que estén registrados o unidos a Azure AD."
  },
  {
    "id": "md-102-capitulo-1-implementar-cliente-windows-escenario-3-q02",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-1-implementar-cliente-windows",
    "section": "Capítulo 1: Implementar cliente Windows",
    "number": 2,
    "type": "open",
    "prompt": "Tu gerente pregunta si los dispositivos con Windows 7 pueden actualizarse directamente a Windows 11 Pro o si deben reemplazarse.",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 3",
    "scenarioContext": "Tu organización está creciendo y utiliza una mezcla de sistemas operativos en sus dispositivos, incluidos Windows 7 y Windows 10 Pro. La empresa quiere que todos los dispositivos funcionen con un único sistema operativo común: Windows 11 Pro.",
    "modelAnswer": "Los dispositivos con Windows 7 no pueden actualizarse directamente a Windows 11. No obstante, si el PC con Windows 7 cumple los requisitos de hardware de Windows 11, puedes realizar una instalación limpia o actualizar de Windows 7 a Windows 10 y luego a Windows 11. Es posible que el hardware sea incompatible y debas reemplazar el dispositivo."
  },
  {
    "id": "md-102-capitulo-1-implementar-cliente-windows-escenario-3-q03",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-1-implementar-cliente-windows",
    "section": "Capítulo 1: Implementar cliente Windows",
    "number": 3,
    "type": "open",
    "prompt": "Quieres reducir el impacto en los usuarios durante el despliegue de Windows 11 Pro. ¿Qué enfoque de implementación recomendarías para conservar toda la configuración de usuario y aplicaciones siempre que sea posible y minimizar el tiempo de inactividad?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 3",
    "scenarioContext": "Tu organización está creciendo y utiliza una mezcla de sistemas operativos en sus dispositivos, incluidos Windows 7 y Windows 10 Pro. La empresa quiere que todos los dispositivos funcionen con un único sistema operativo común: Windows 11 Pro.",
    "modelAnswer": "Debes recomendar una actualización local (in-place upgrade) de Windows 10 a Windows 11 Pro, ya que conservará todos los ajustes de usuario y aplicaciones. Una alternativa empresarial sería usar USMT para respaldar y restaurar el estado del usuario, pero llevaría más tiempo y resulta innecesaria porque con la actualización local el usuario mantiene el mismo equipo y Windows 10 se actualiza directamente a Windows 11 Pro."
  },
  {
    "id": "md-102-capitulo-1-implementar-cliente-windows-escenario-4-q01",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-1-implementar-cliente-windows",
    "section": "Capítulo 1: Implementar cliente Windows",
    "number": 1,
    "type": "open",
    "prompt": "Uno de tus usuarios llama al servicio de asistencia técnica pidiendo ayuda con una aplicación: necesita saber cómo realizar una revisión gramatical en Microsoft Word, tiene poca experiencia y sigue confundido tras tu explicación. ¿Qué herramienta de administración remota deberías considerar en esta situación?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 4",
    "scenarioContext": "Adatum Corporation ha implementado Microsoft 365 y Microsoft Intune. Muchos de tus usuarios trabajan en pequeñas sucursales y algunos trabajan desde casa con portátiles corporativos. Es importante poder administrar los ordenadores de estos usuarios de forma remota.",
    "modelAnswer": "Como Adatum dispone de Microsoft Intune, puedes usar Asistencia remota (Remote Help). Con esta herramienta puedes mostrarle cómo hacer la revisión gramatical e incluso tomar el control remoto del equipo del usuario para enseñarle el procedimiento."
  },
  {
    "id": "md-102-capitulo-1-implementar-cliente-windows-escenario-4-q02",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-1-implementar-cliente-windows",
    "section": "Capítulo 1: Implementar cliente Windows",
    "number": 2,
    "type": "open",
    "prompt": "Otro usuario llama al soporte porque ha perdido un archivo y necesita que lo localices y restaures en su escritorio. Va a salir de la oficina a una conferencia esta tarde y te dice que ese es el mejor momento para resolverlo. ¿Qué herramienta de administración remota usarías?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 4",
    "scenarioContext": "Adatum Corporation ha implementado Microsoft 365 y Microsoft Intune. Muchos de tus usuarios trabajan en pequeñas sucursales y algunos trabajan desde casa con portátiles corporativos. Es importante poder administrar los ordenadores de estos usuarios de forma remota.",
    "modelAnswer": "Escritorio remoto (Remote Desktop) es la herramienta más adecuada, ya que no requiere invitaciones ni que el usuario remoto esté presente para asistirte en la conexión. Solo debes pedirle que deje el ordenador encendido."
  },
  {
    "id": "md-102-capitulo-1-implementar-cliente-windows-escenario-4-q03",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-1-implementar-cliente-windows",
    "section": "Capítulo 1: Implementar cliente Windows",
    "number": 3,
    "type": "open",
    "prompt": "Intentas conectarte al ordenador de ese usuario más tarde por la tarde pero, a pesar de saber que la configuración necesaria del Firewall de Windows está aplicada, no puedes conectarte. ¿Por qué?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 4",
    "scenarioContext": "Adatum Corporation ha implementado Microsoft 365 y Microsoft Intune. Muchos de tus usuarios trabajan en pequeñas sucursales y algunos trabajan desde casa con portátiles corporativos. Es importante poder administrar los ordenadores de estos usuarios de forma remota.",
    "modelAnswer": "Lo más probable es que no puedas conectarte porque a los usuarios de Escritorio remoto se les debe conceder acceso explícitamente a RDP, además de configurar el Firewall de Windows y dejar el equipo encendido."
  },
  {
    "id": "md-102-capitulo-1-implementar-cliente-windows-escenario-4-q04",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-1-implementar-cliente-windows",
    "section": "Capítulo 1: Implementar cliente Windows",
    "number": 4,
    "type": "open",
    "prompt": "Quieres usar Windows PowerShell Remoting, pero al intentar conectarte a un equipo remoto no lo consigues. ¿Qué pasos debes realizar en el equipo remoto antes de que funcione Windows PowerShell Remoting?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 4",
    "scenarioContext": "Adatum Corporation ha implementado Microsoft 365 y Microsoft Intune. Muchos de tus usuarios trabajan en pequeñas sucursales y algunos trabajan desde casa con portátiles corporativos. Es importante poder administrar los ordenadores de estos usuarios de forma remota.",
    "modelAnswer": "Debes iniciar el servicio Administración remota de Windows (WinRM), reconfigurar el Firewall de Windows y habilitar Windows PowerShell Remoting. Puedes realizar estos pasos ejecutando winrm quickconfig o Enable-PSRemoting."
  },
  {
    "id": "md-102-capitulo-2-administrar-identidad-y-cumplimiento-escenario-1-q01",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-2-administrar-identidad-y-cumplimiento",
    "section": "Capítulo 2: Administrar identidad y cumplimiento",
    "number": 1,
    "type": "open",
    "prompt": "¿Cómo puede el personal de TI habilitar la unión híbrida (hybrid join) de los ordenadores existentes? ¿Qué tendría que hacer?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 1",
    "scenarioContext": "Contoso cuenta con una importante infraestructura local (on-premises), pero su departamento de TI está planificando la migración a la nube de Microsoft. Durante un periodo prolongado, los equipos de Contoso necesitarán estar unidos de forma híbrida (hybrid-joined).",
    "modelAnswer": "El personal de TI tiene dos opciones: implementar Azure AD Cloud Sync o Azure AD Connect Sync. Con Azure AD Cloud Sync se instala un agente en un servidor local y los ajustes de sincronización se configuran y administran en la nube (Intune/Entra). Con Azure AD Connect Sync se descarga e instala el programa Azure AD Connect en un servidor local y la sincronización se configura y gestiona desde dicha aplicación local."
  },
  {
    "id": "md-102-capitulo-2-administrar-identidad-y-cumplimiento-escenario-1-q02",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-2-administrar-identidad-y-cumplimiento",
    "section": "Capítulo 2: Administrar identidad y cumplimiento",
    "number": 2,
    "type": "open",
    "prompt": "¿Cómo pueden unirse de forma híbrida los ordenadores recién adquiridos? ¿Qué necesitaría hacer el personal de TI?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 1",
    "scenarioContext": "Contoso cuenta con una importante infraestructura local (on-premises), pero su departamento de TI está planificando la migración a la nube de Microsoft. Durante un periodo prolongado, los equipos de Contoso necesitarán estar unidos de forma híbrida (hybrid-joined).",
    "modelAnswer": "Los ordenadores nuevos pueden unirse de forma híbrida mediante Windows Autopilot. El personal de TI debe crear un perfil de Autopilot con la configuración 'Unido a Azure AD híbrido' (Hybrid Azure AD joined) y después implementar y configurar el Conector de Intune para Active Directory (Intune Connector for Active Directory)."
  },
  {
    "id": "md-102-capitulo-2-administrar-identidad-y-cumplimiento-escenario-2-q01",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-2-administrar-identidad-y-cumplimiento",
    "section": "Capítulo 2: Administrar identidad y cumplimiento",
    "number": 1,
    "type": "open",
    "prompt": "¿Qué normativas debe revisar Contoso para garantizar el cumplimiento?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 2",
    "scenarioContext": "Contoso opera en un sector altamente regulado, trabaja con clientes internacionales y tiene oficinas en todo el mundo, incluida Europa. Contoso utiliza licencias de Microsoft 365 Enterprise E5 en todos sus dispositivos.",
    "modelAnswer": "Contoso debe revisar las siguientes normativas: HIPAA (Health Insurance Portability and Accountability Act de 1996), la Ley Sarbanes-Oxley, la Ley Gramm-Leach-Bliley y el RGPD/GDPR (Reglamento General de Protección de Datos)."
  },
  {
    "id": "md-102-capitulo-2-administrar-identidad-y-cumplimiento-escenario-2-q02",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-2-administrar-identidad-y-cumplimiento",
    "section": "Capítulo 2: Administrar identidad y cumplimiento",
    "number": 2,
    "type": "open",
    "prompt": "¿Qué mecanismos debe implementar Contoso en los dispositivos inscritos para garantizar que los datos estén siempre protegidos?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 2",
    "scenarioContext": "Contoso opera en un sector altamente regulado, trabaja con clientes internacionales y tiene oficinas en todo el mundo, incluida Europa. Contoso utiliza licencias de Microsoft 365 Enterprise E5 en todos sus dispositivos.",
    "modelAnswer": "Las respuestas pueden variar. El control de los dispositivos puede implementarse mediante Directivas de cumplimiento de dispositivos (Device Compliance Policies) para controlar los equipos y restringir su uso al acceder a datos corporativos, incluyendo políticas específicas como el cifrado del dispositivo."
  },
  {
    "id": "md-102-capitulo-2-administrar-identidad-y-cumplimiento-escenario-2-q03",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-2-administrar-identidad-y-cumplimiento",
    "section": "Capítulo 2: Administrar identidad y cumplimiento",
    "number": 3,
    "type": "open",
    "prompt": "¿De qué medidas dispone Contoso si un usuario intenta acceder a recursos corporativos desde un dispositivo no compatible (noncompliant)?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 2",
    "scenarioContext": "Contoso opera en un sector altamente regulado, trabaja con clientes internacionales y tiene oficinas en todo el mundo, incluida Europa. Contoso utiliza licencias de Microsoft 365 Enterprise E5 en todos sus dispositivos.",
    "modelAnswer": "TI debe configurar notificaciones por correo electrónico enviadas al usuario para informarle de que intenta acceder desde un dispositivo no compatible, con instrucciones sobre cómo corregirlo. También puede implementar directivas de Acceso Condicional (Conditional Access) que exijan cumplimiento para bloquear el acceso desde dispositivos no compatibles."
  },
  {
    "id": "md-102-capitulo-2-administrar-identidad-y-cumplimiento-escenario-2-q04",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-2-administrar-identidad-y-cumplimiento",
    "section": "Capítulo 2: Administrar identidad y cumplimiento",
    "number": 4,
    "type": "open",
    "prompt": "La dirección quiere que el personal de contabilidad acceda a las nóminas y otra información financiera confidencial únicamente desde el departamento físico de contabilidad. ¿Cómo deberías implementar este requisito?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 2",
    "scenarioContext": "Contoso opera en un sector altamente regulado, trabaja con clientes internacionales y tiene oficinas en todo el mundo, incluida Europa. Contoso utiliza licencias de Microsoft 365 Enterprise E5 en todos sus dispositivos.",
    "modelAnswer": "TI puede configurar una directiva de cumplimiento o acceso condicional basada en la ubicación de red para garantizar que los dispositivos de contabilidad solo puedan acceder a los datos corporativos desde direcciones IP de red específicas."
  },
  {
    "id": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos-escenario-1-q01",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos",
    "section": "Capítulo 3: Administrar, mantener y proteger dispositivos",
    "number": 1,
    "type": "open",
    "prompt": "¿Qué tecnología deberías utilizar para administrar los dispositivos?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 1",
    "scenarioContext": "Tu organización tiene 500 empleados y ha implementado una estrategia BYOD (trae tu propio dispositivo) que permite a los usuarios utilizar sus teléfonos móviles y tabletas personales para fines corporativos siempre que cumplan la política de seguridad y gestión de la empresa. Tras una encuesta, descubres que los usuarios tienen dispositivos iOS, Android o Windows 11.",
    "modelAnswer": "Microsoft Intune con la administración de dispositivos móviles (MDM) habilitada."
  },
  {
    "id": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos-escenario-1-q02",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos",
    "section": "Capítulo 3: Administrar, mantener y proteger dispositivos",
    "number": 2,
    "type": "open",
    "prompt": "Quieres simplificar la inscripción para los usuarios de dispositivos Windows. ¿Qué debes hacer?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 1",
    "scenarioContext": "Tu organización tiene 500 empleados y ha implementado una estrategia BYOD (trae tu propio dispositivo) que permite a los usuarios utilizar sus teléfonos móviles y tabletas personales para fines corporativos siempre que cumplan la política de seguridad y gestión de la empresa. Tras una encuesta, descubres que los usuarios tienen dispositivos iOS, Android o Windows 11.",
    "modelAnswer": "Habilitar y configurar la inscripción automática de Windows (Windows Autoenrollment)."
  },
  {
    "id": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos-escenario-1-q03",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos",
    "section": "Capítulo 3: Administrar, mantener y proteger dispositivos",
    "number": 3,
    "type": "open",
    "prompt": "Para dar soporte a tus dispositivos iOS, ¿qué paso adicional es necesario para habilitar MDM?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 1",
    "scenarioContext": "Tu organización tiene 500 empleados y ha implementado una estrategia BYOD (trae tu propio dispositivo) que permite a los usuarios utilizar sus teléfonos móviles y tabletas personales para fines corporativos siempre que cumplan la política de seguridad y gestión de la empresa. Tras una encuesta, descubres que los usuarios tienen dispositivos iOS, Android o Windows 11.",
    "modelAnswer": "Necesitas configurar un certificado push de MDM de Apple (Apple MDM Push Certificate) para tu organización."
  },
  {
    "id": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos-escenario-2-q01",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos",
    "section": "Capítulo 3: Administrar, mantener y proteger dispositivos",
    "number": 1,
    "type": "open",
    "prompt": "¿Qué función de Intune podrías utilizar para verificar el estado actual de Microsoft Defender en los dispositivos Windows 11 de tus usuarios?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 2",
    "scenarioContext": "Como en muchas grandes organizaciones, la seguridad es una gran preocupación en Contoso. Decides implementar MDM con Microsoft Intune para ayudar a gestionar y proteger los dispositivos de tus usuarios.",
    "modelAnswer": "Puedes supervisar el Estado del agente de amenazas (Threat Agent Status) para determinar el estado actual de Microsoft Defender en los dispositivos Windows inscritos."
  },
  {
    "id": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos-escenario-2-q02",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos",
    "section": "Capítulo 3: Administrar, mantener y proteger dispositivos",
    "number": 2,
    "type": "open",
    "prompt": "Quieres poder configurar los ajustes de Microsoft Defender Application Guard para los dispositivos Windows 11 inscritos. ¿Cómo puedes lograrlo en Intune?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 2",
    "scenarioContext": "Como en muchas grandes organizaciones, la seguridad es una gran preocupación en Contoso. Decides implementar MDM con Microsoft Intune para ayudar a gestionar y proteger los dispositivos de tus usuarios.",
    "modelAnswer": "Puedes usar el centro de administración de Microsoft Intune para crear un Perfil de protección de endpoints (Endpoint Protection Profile) que contenga la configuración necesaria de Microsoft Defender Application Guard y asignarlo a los grupos de dispositivos correspondientes."
  },
  {
    "id": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos-escenario-2-q03",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos",
    "section": "Capítulo 3: Administrar, mantener y proteger dispositivos",
    "number": 3,
    "type": "open",
    "prompt": "No quieres que los usuarios con dispositivos Android puedan inscribirlos. ¿Cómo podrías aplicar esta restricción?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 2",
    "scenarioContext": "Como en muchas grandes organizaciones, la seguridad es una gran preocupación en Contoso. Decides implementar MDM con Microsoft Intune para ayudar a gestionar y proteger los dispositivos de tus usuarios.",
    "modelAnswer": "En el centro de administración de Microsoft Intune, crea una Restricción de inscripción de dispositivos (Device Enrollment Restriction) y define una Restricción de plataforma (Platform Restriction) que impida la inscripción de dispositivos Android."
  },
  {
    "id": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos-escenario-3-q01",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos",
    "section": "Capítulo 3: Administrar, mantener y proteger dispositivos",
    "number": 1,
    "type": "open",
    "prompt": "Dos oficinas remotas están en una zona con poco ancho de banda de Internet y el equipo de TI teme que sea difícil mantener la operatividad. ¿Qué medida podrías implementar en los dispositivos remotos para reducir el consumo de ancho de banda de las actualizaciones de Windows?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 3",
    "scenarioContext": "Adatum Corporation utiliza Microsoft 365 y ha implementado Windows 11 Enterprise en todos sus dispositivos. Configuras Windows Update e implementas anillos de actualización (update rings) mediante Microsoft Intune.",
    "modelAnswer": "Debes configurar Optimización de distribución (Delivery Optimization) y seleccionar que las actualizaciones se descarguen desde dispositivos de la red local en todos los equipos, excepto en uno que las recibirá del servicio de actualizaciones de Microsoft."
  },
  {
    "id": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos-escenario-3-q02",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos",
    "section": "Capítulo 3: Administrar, mantener y proteger dispositivos",
    "number": 2,
    "type": "open",
    "prompt": "Las actualizaciones de Windows en la sede central consumen demasiado ancho de banda y los usuarios informan de lentitud en Internet. ¿Qué ajustes puedes configurar en Microsoft Intune para aliviar la congestión?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 3",
    "scenarioContext": "Adatum Corporation utiliza Microsoft 365 y ha implementado Windows 11 Enterprise en todos sus dispositivos. Configuras Windows Update e implementas anillos de actualización (update rings) mediante Microsoft Intune.",
    "modelAnswer": "Puedes implementar Optimización de distribución (Delivery Optimization) para que los equipos de la sede central obtengan actualizaciones de otros equipos de la red local, y además configurar límites de ancho de banda que restrinjan el consumo de las actualizaciones durante el horario laboral."
  },
  {
    "id": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos-escenario-3-q03",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos",
    "section": "Capítulo 3: Administrar, mantener y proteger dispositivos",
    "number": 3,
    "type": "open",
    "prompt": "El responsable de cumplimiento confirma que el organismo regulador ha aprobado Windows 11 Enterprise versión 22H2 y necesitas asegurar que todos los dispositivos usen únicamente esta versión hasta que se apruebe una nueva. ¿Cómo procederás?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 3",
    "scenarioContext": "Adatum Corporation utiliza Microsoft 365 y ha implementado Windows 11 Enterprise en todos sus dispositivos. Configuras Windows Update e implementas anillos de actualización (update rings) mediante Microsoft Intune.",
    "modelAnswer": "Debes instalar Windows 11 Enterprise versión 22H2 (Canal de disponibilidad general / General Availability Channel) e implementar una directiva mediante Windows Update para aplazar las actualizaciones de características (Feature Updates) durante el máximo permitido de 365 días."
  },
  {
    "id": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos-escenario-3-q04",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos",
    "section": "Capítulo 3: Administrar, mantener y proteger dispositivos",
    "number": 4,
    "type": "open",
    "prompt": "Necesitas colaborar con el responsable de cumplimiento para asegurar que futuras versiones de Windows 11 Enterprise obtengan la aprobación regulatoria antes de que la versión actual quede sin soporte. ¿Qué harás para evaluar proactivamente la compatibilidad?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 3",
    "scenarioContext": "Adatum Corporation utiliza Microsoft 365 y ha implementado Windows 11 Enterprise en todos sus dispositivos. Configuras Windows Update e implementas anillos de actualización (update rings) mediante Microsoft Intune.",
    "modelAnswer": "Inscribirte en el programa Windows Insider e instalar compilaciones preliminares (preview builds) de Windows 11 para probar problemas de compatibilidad. Así estarás listo para validar la siguiente versión del Canal de disponibilidad general y obtener la aprobación de cumplimiento."
  },
  {
    "id": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos-escenario-4-q01",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos",
    "section": "Capítulo 3: Administrar, mantener y proteger dispositivos",
    "number": 1,
    "type": "open",
    "prompt": "¿Cómo podrías facilitar el acceso a la aplicación de base de datos local para tus usuarios de Android e iOS?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 4",
    "scenarioContext": "Tus usuarios utilizan tanto dispositivos Android como iOS. Últimamente necesitan acceder a una aplicación de base de datos que se ejecuta en un servidor local (on-premises). Intune administra los dispositivos de tus usuarios.",
    "modelAnswer": "Podrías implementar Microsoft Tunnel para Intune, que proporciona una puerta de enlace VPN para que los dispositivos Android e iOS de tu organización accedan a recursos locales (on-premises)."
  },
  {
    "id": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos-escenario-4-q02",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-3-administrar-mantener-y-proteger-dispositivos",
    "section": "Capítulo 3: Administrar, mantener y proteger dispositivos",
    "number": 2,
    "type": "open",
    "prompt": "¿Qué pasos de alto nivel son necesarios para implementar esta solución?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 4",
    "scenarioContext": "Tus usuarios utilizan tanto dispositivos Android como iOS. Últimamente necesitan acceder a una aplicación de base de datos que se ejecuta en un servidor local (on-premises). Intune administra los dispositivos de tus usuarios.",
    "modelAnswer": "1) Crear una configuración de servidor en Intune; 2) Crear un sitio en Intune; 3) Instalar Microsoft Tunnel Gateway en un servidor Linux en el entorno local (mediante un script de Intune); 4) Implementar la aplicación cliente de Microsoft Tunnel en los dispositivos iOS y Android; 5) Crear e implementar perfiles VPN en los dispositivos iOS y Android."
  },
  {
    "id": "md-102-capitulo-4-administrar-aplicaciones-escenario-1-q01",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-4-administrar-aplicaciones",
    "section": "Capítulo 4: Administrar aplicaciones",
    "number": 1,
    "type": "open",
    "prompt": "¿Cómo podrías usar Microsoft Store para Empresas (Microsoft Store for Business) para cumplir este requisito?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 1",
    "scenarioContext": "En Adatum quieres ofrecer a tus usuarios varias aplicaciones disponibles en Microsoft Store, pero solo deseas que puedan ver e instalar aplicaciones específicas. Tu organización dispone de una suscripción a Microsoft 365.",
    "modelAnswer": "Podrías adquirir las aplicaciones en Microsoft Store y publicarlas en una Tienda privada (Private Store) dentro de Microsoft Store para Empresas, de modo que los usuarios puedan explorar la Tienda privada y acceder solo a las aplicaciones deseadas."
  },
  {
    "id": "md-102-capitulo-4-administrar-aplicaciones-escenario-1-q02",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-4-administrar-aplicaciones",
    "section": "Capítulo 4: Administrar aplicaciones",
    "number": 2,
    "type": "open",
    "prompt": "¿Cómo podrías usar Intune para aportar un control adicional sobre esta solución?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 1",
    "scenarioContext": "En Adatum quieres ofrecer a tus usuarios varias aplicaciones disponibles en Microsoft Store, pero solo deseas que puedan ver e instalar aplicaciones específicas. Tu organización dispone de una suscripción a Microsoft 365.",
    "modelAnswer": "Puedes usar Intune para asignar las aplicaciones adquiridas sincronizando Microsoft Store para Empresas con Intune. Las aplicaciones sincronizadas aparecerán en la lista de Aplicaciones del centro de administración de Intune y podrás asignarlas a grupos específicos de usuarios o dispositivos sin que necesiten usar la aplicación de la Tienda."
  },
  {
    "id": "md-102-capitulo-4-administrar-aplicaciones-escenario-1-q03",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-4-administrar-aplicaciones",
    "section": "Capítulo 4: Administrar aplicaciones",
    "number": 3,
    "type": "open",
    "prompt": "Quieres distribuir las aplicaciones mediante Intune, pero las aplicaciones no se sincronizan desde Microsoft Store para Empresas hacia Intune. ¿Qué deberías comprobar?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 1",
    "scenarioContext": "En Adatum quieres ofrecer a tus usuarios varias aplicaciones disponibles en Microsoft Store, pero solo deseas que puedan ver e instalar aplicaciones específicas. Tu organización dispone de una suscripción a Microsoft 365.",
    "modelAnswer": "Debes asegurarte de que Microsoft Store para Empresas esté configurada para usar Microsoft Intune y que su estado sea 'Activado'. También debes comprobar que el conector de Microsoft Store para Empresas en Intune esté habilitado."
  },
  {
    "id": "md-102-capitulo-4-administrar-aplicaciones-escenario-2-q01",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-4-administrar-aplicaciones",
    "section": "Capítulo 4: Administrar aplicaciones",
    "number": 1,
    "type": "open",
    "prompt": "¿Cómo podrías revisar si Intune puede implementar la funcionalidad proporcionada por las configuraciones de GPO existentes?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 2",
    "scenarioContext": "En Adatum estás planificando migrar la gestión de aplicaciones de Directivas de Grupo (GPO) a la gestión en la nube mediante Microsoft Intune. Adatum debe mantener el mismo nivel de seguridad para los datos a los que acceden los usuarios. Tu organización dispone de una suscripción a Microsoft 365.",
    "modelAnswer": "Puedes usar la herramienta de análisis de directivas de grupo (Group Policy Analytics / analyzer tool) en Intune para revisar las GPO existentes y determinar qué configuraciones equivalentes pueden implementarse en Intune."
  },
  {
    "id": "md-102-capitulo-4-administrar-aplicaciones-escenario-2-q02",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-4-administrar-aplicaciones",
    "section": "Capítulo 4: Administrar aplicaciones",
    "number": 2,
    "type": "open",
    "prompt": "Implementas varias configuraciones de protección de aplicaciones en Intune, pero ningún usuario las recibe. ¿Cómo solucionarías el problema?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 2",
    "scenarioContext": "En Adatum estás planificando migrar la gestión de aplicaciones de Directivas de Grupo (GPO) a la gestión en la nube mediante Microsoft Intune. Adatum debe mantener el mismo nivel de seguridad para los datos a los que acceden los usuarios. Tu organización dispone de una suscripción a Microsoft 365.",
    "modelAnswer": "Comprueba: 1) Que los usuarios tengan asignada una licencia de Intune; 2) Que la asignación de las directivas a los grupos de usuarios sea correcta; 3) Que las aplicaciones admitan directivas de protección de aplicaciones de Intune (MDM/MAM); 4) Que haya transcurrido tiempo suficiente para que las directivas se sincronicen; y 5) Que el usuario haya iniciado la aplicación al menos una vez desde que se habilitaron las directivas."
  },
  {
    "id": "md-102-capitulo-4-administrar-aplicaciones-escenario-2-q03",
    "exam": "MD-102",
    "sectionId": "md-102-capitulo-4-administrar-aplicaciones",
    "section": "Capítulo 4: Administrar aplicaciones",
    "number": 3,
    "type": "open",
    "prompt": "Los usuarios solo deben acceder al correo corporativo utilizando la aplicación Outlook. ¿Cómo lo implementarás?",
    "options": [],
    "correctAnswers": [
      "self-correct"
    ],
    "correctLetters": [],
    "scenarioTitle": "Escenario 2",
    "scenarioContext": "En Adatum estás planificando migrar la gestión de aplicaciones de Directivas de Grupo (GPO) a la gestión en la nube mediante Microsoft Intune. Adatum debe mantener el mismo nivel de seguridad para los datos a los que acceden los usuarios. Tu organización dispone de una suscripción a Microsoft 365.",
    "modelAnswer": "Configurando una directiva de protección de aplicaciones junto con una regla de Acceso Condicional (Conditional Access) que añada Outlook a la lista de aplicaciones cliente aprobadas para acceder al correo corporativo, lo que denegará implícitamente el acceso desde cualquier otro cliente de correo, y asignando la directiva a todos los usuarios."
  }
];
