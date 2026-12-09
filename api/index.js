import app from '../server-build/server/index.js';

export default function handler(request, response) {
  const forwardedPath = request.query?.__expressPath;
  const routePath = Array.isArray(forwardedPath) ? forwardedPath[0] : forwardedPath;
  if (typeof routePath !== 'string' || !routePath) {
    response.status(404).json({ error: 'API route not found.' });
    return;
  }

  const url = new URL(request.url ?? '/', 'http://vercel.local');
  url.searchParams.delete('__expressPath');
  request.url = `/api/${routePath.replace(/^\/+/, '')}${url.search}`;
  app(request, response);
}