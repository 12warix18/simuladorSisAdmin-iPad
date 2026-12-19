# Simulador SysAdmin · Versión iPadOS Offline (PWA + GitHub Pages)

Esta copia está preparada para instalarse en tu **iPad** como aplicación a pantalla completa y funcionar **100 % sin internet**.

## Cómo publicarlo desde GitHub (gratis, sin Mac y con HTTPS)

1. Crea un repositorio en GitHub (por ejemplo `simulador-sysadmin-ipad`) y sube **todo el contenido** de esta carpeta (`simuladorSisAdmin-iPad`), incluyendo la carpeta `.github/`.
2. En tu repositorio de GitHub ve a **Settings → Pages**.
3. En **Build and deployment → Source**, elige **GitHub Actions**.
4. Cada vez que hagas `git push` a `main`, el workflow `.github/workflows/deploy-pages.yml` compilará automáticamente la app y la publicará en `https://<tu-usuario>.github.io/<tu-repo>/`.

## Cómo instalarlo en el iPad (para usarlo sin internet)

1. Abre **Safari** en el iPad y entra **una sola vez** a tu URL de GitHub Pages (`https://<tu-usuario>.github.io/<tu-repo>/`).
2. Espera 2-3 segundos a que termine de cargar (el Service Worker `sw.js` descargará todos los archivos al almacenamiento del iPad).
3. Pulsa el botón **Compartir** (cuadrado con flecha hacia arriba) → **Añadir a pantalla de inicio**.
4. Abre el nuevo icono **SysAdmin Sim** desde la pantalla de inicio del iPad: funcionará a pantalla completa y **sin necesidad de internet** (incluso en modo avión).

## Mejoras incluidas para iPadOS
- **Teclado Táctil en Terminal (`Teclado iPad`)**: barra rápida con `Tab`, `↑`, `↓`, `Ctrl+C`, `Ctrl+L`, `Enter`, `/`, `-`, `|`, `>`, `~`, `&`, `*`, `"`, `⌫` que no oculta el teclado virtual al tocarla.
- **Altura dinámica (`100dvh`) y `visualViewport`**: la terminal se reajusta al abrir/cerrar el teclado del iPad.
- **Caché 100 % offline (`sw.js`)**: precachea todos los módulos JS, CSS, laboratorios, preguntas e iconos en `dist/`.
