// Vercel serverless function handler
// This properly integrates Express routes with Vercel's serverless environment
import type { VercelRequest, VercelResponse } from '@vercel/node';
import express, { type Express } from 'express';
import { registerRoutes } from '../server/routes.js';
import { initializeAdminPassword } from '../server/auth.js';

// Global Express app instance (reused across invocations for better performance)
let appInstance: Express | null = null;

async function getApp(): Promise<Express> {
  if (appInstance) {
    return appInstance;
  }

  const app = express();

  // Middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));

  // Security headers
  app.use((req, res, next) => {
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Initialize admin password
  initializeAdminPassword();

  // Register all routes
  await registerRoutes(app);

  appInstance = app;
  return app;
}

// Vercel serverless function handler
export default async function handler(
  req: VercelRequest,
  res: VercelResponse
): Promise<void> {
  const app = await getApp();

  // Convert Vercel request to Express-compatible format
  const expressReq = {
    method: req.method || 'GET',
    url: req.url || '/',
    path: (req.url || '/').split('?')[0],
    query: req.query || {},
    body: req.body || {},
    headers: req.headers || {},
    get: (name: string) => {
      const header = req.headers[name.toLowerCase()];
      return Array.isArray(header) ? header[0] : header;
    },
    header: (name: string) => {
      const header = req.headers[name.toLowerCase()];
      return Array.isArray(header) ? header[0] : header;
    },
  } as any;

  // Track if response was sent
  let responseSent = false;

  // Convert Vercel response to Express-compatible format
  const expressRes = {
    status: (code: number) => {
      res.status(code);
      return expressRes as any;
    },
    json: (body: any) => {
      if (!responseSent) {
        res.json(body);
        responseSent = true;
      }
      return expressRes as any;
    },
    send: (body: any) => {
      if (!responseSent) {
        res.send(body);
        responseSent = true;
      }
      return expressRes as any;
    },
    setHeader: (name: string, value: string | string[]) => {
      res.setHeader(name, value);
      return expressRes as any;
    },
    getHeader: (name: string) => {
      return res.getHeader(name);
    },
    headersSent: false,
    statusCode: 200,
  } as any;

  // Handle the request with Express
  return new Promise<void>((resolve) => {
    // Override end to resolve promise
    const originalEnd = res.end.bind(res);
    res.end = ((...args: any[]) => {
      if (!responseSent) {
        responseSent = true;
      }
      originalEnd(...args);
      resolve();
    }) as any;

    // Process request through Express
    app(expressReq, expressRes, () => {
      // If Express didn't send a response, send 404
      if (!responseSent) {
        res.status(404).json({ error: 'Route not found' });
        responseSent = true;
        resolve();
      }
    });
  });
}
