# Simulador SysAdmin (Versión iPadOS Offline / PWA)

Simulador interactivo 100 % cliente para practicar administración de sistemas, redes, ciberseguridad, cloud y scripting directamente desde **iPadOS**, **iOS** o cualquier navegador, **sin servidor ni conexión a internet** una vez instalado.

## Qué incluye
- **Terminales interactivas simuladas en el navegador**: Linux Bash (`xterm.js` + sistema de archivos virtual, tuberías, redirecciones, permisos y autocompletado con `Tab`) y Windows PowerShell.
- **Laboratorios guiados y escenarios de averías**: LPIC-1, LPIC-2, LPIC-3, RHCSA, Linux avanzado/servidores, Kali Linux formativo, Windows/MD-102, Docker/Kubernetes, Terraform/Ansible y programación (Bash, PowerShell, Python).
- **Entrenamiento de certificaciones**: bancos de preguntas, exámenes cronometrados, flashcards SM-2, PBQs, tickets de incidencias (`INC-101`..`INC-108`) y modo avería aleatoria.
- **Adaptado para iPadOS**:
  - **PWA Offline**: `manifest.webmanifest` + Service Worker (`sw.js`) que precachea todos los recursos de `dist/` para funcionar en modo avión.
  - **Barra táctil `Teclado iPad`** en la terminal con `Tab`, `↑`, `↓`, `Ctrl+C`, `Ctrl+L`, `Enter`, `/`, `-`, `|`, `>`, `~`, `&`, `*`, `"` y `⌫`, sin cerrar el teclado virtual al tocarla.
  - **Altura dinámica (`100dvh`) y `visualViewport`** para que el teclado virtual del iPad no oculte la línea de comandos.

## Cómo instalarlo en el iPad (sin internet)

1. Asegúrate de tener **GitHub Pages** activado en **Settings → Pages → Source: GitHub Actions**.
2. Abre **Safari** en tu iPad y entra una sola vez en:
   `https://12warix18.github.io/simuladorSisAdmin-iPad/`
3. Espera unos segundos a que termine de cargar y pulsa **Compartir → Añadir a pantalla de inicio**.
4. Ábrelo desde el icono **SysAdmin Sim**: se ejecutará a pantalla completa y funcionará **100 % sin conexión**.

## Desarrollo local

```bash
npm install
npm run dev      # Servidor de desarrollo en http://localhost:5173
npm test         # Ejecuta la batería de tests (tsx --test tests/*.test.ts)
npm run build    # Compila TypeScript, Vite y genera dist/sw.js para uso offline
```

## Créditos
- **Desarrollador:** Héctor Sierra ([GitHub](https://github.com/12warix18))
- **Tecnologías:** React, TypeScript, Tailwind CSS, xterm.js, CodeMirror, Vite y Service Worker PWA.
