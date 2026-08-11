import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import type { Plugin } from 'vite';

function workerApiPlugin(): Plugin {
  return {
    name: 'worker-api-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url && req.url.startsWith('/api')) {
          try {
            const worker = (await import('./worker/index.ts')).default;
            const url = new URL(req.url, `http://${req.headers.host || '127.0.0.1:5173'}`);
            
            let body: string | undefined = undefined;
            if (req.method === 'POST' || req.method === 'PUT') {
              const chunks: any[] = [];
              for await (const chunk of req) {
                chunks.push(chunk);
              }
              body = Buffer.concat(chunks).toString('utf-8');
            }

            const workerHeaders = new Headers();
            for (const [key, value] of Object.entries(req.headers)) {
              if (value) {
                if (Array.isArray(value)) {
                  value.forEach(v => workerHeaders.append(key, v));
                } else {
                  workerHeaders.set(key, value);
                }
              }
            }

            const workerReq = new Request(url.toString(), {
              method: req.method,
              headers: workerHeaders,
              body: body ? body : undefined,
            });

            const workerRes = await worker.fetch(workerReq, {});
            res.statusCode = workerRes.status;
            workerRes.headers.forEach((v, k) => res.setHeader(k, v));
            const text = await workerRes.text();
            res.end(text);
          } catch (err: any) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, error: { code: 'INTERNAL_ERROR', message: err?.message || 'Server error' } }));
          }
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    workerApiPlugin(),
  ],
});
