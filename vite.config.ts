import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function walkFiles(dir: string, baseDir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkFiles(full, baseDir));
    } else if (entry.isFile() && entry.name !== 'sw.js') {
      const rel = path.relative(baseDir, full).replace(/\\/g, '/');
      files.push(`./${rel}`);
    }
  }
  return files;
}

function offlinePwaPlugin(): Plugin {
  return {
    name: 'offline-pwa-precache',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      if (!fs.existsSync(distDir)) return;
      const assets = ['./', ...walkFiles(distDir, distDir)];
      const cacheName = `sysadmin-sim-offline-${Date.now()}`;
      const swContent = `const CACHE_NAME = ${JSON.stringify(cacheName)};
const PRECACHE_URLS = ${JSON.stringify(assets, null, 2)};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => {
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return new Response('Offline', { status: 503, statusText: 'Offline' });
      });
    })
  );
});
`;
      fs.writeFileSync(path.join(distDir, 'sw.js'), swContent, 'utf8');
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), offlinePwaPlugin()],
  server: {
    port: 5173,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('@xterm/')) return 'vendor-xterm';
          if (id.includes('@codemirror/') || id.includes('@uiw/')) return 'vendor-codemirror';
          if (id.includes('lucide-react')) return 'vendor-icons';
          if (id.includes('certPracticeData')) {
            return 'data-certs';
          }
          if (
            id.includes('lpicPracticeData') ||
            id.includes('lpic3PracticeData') ||
            id.includes('md102PracticeData')
          ) {
            return 'data-practice';
          }
          if (
            id.includes('labsLinux') ||
            id.includes('labsExtra') ||
            id.includes('labsDevOps') ||
            id.includes('labsLpic3') ||
            id.includes('labsCloudCerts') ||
            id.includes('labsWindows') ||
            id.includes('labsWindowsExtra')
          ) {
            return 'data-labs';
          }
          return undefined;
        },
      },
    },
  },
});
