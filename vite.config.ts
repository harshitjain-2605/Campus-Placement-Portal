import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { handleApiRequest } from './server/server.js'

// Career Connect - Vite Config with Embedded Direct SQLite API Middleware
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'career-connect-api-middleware',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (req.url && (req.url.startsWith('/api/') || req.url === '/api')) {
            try {
              await handleApiRequest(req, res);
            } catch (err: any) {
              console.error('[API Middleware Error]', err);
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Internal API Server Error', message: err?.message }));
            }
          } else {
            next();
          }
        });
      }
    }
  ],
  server: {
    port: 5173,
    host: true,
  }
})
