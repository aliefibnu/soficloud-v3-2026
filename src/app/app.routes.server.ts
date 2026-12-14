import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * Every known page is prerendered to static HTML at build time.
 * Any other URL is rendered on request as the 404 page, with a real 404 status.
 */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'about', renderMode: RenderMode.Prerender },
  { path: 'pricing', renderMode: RenderMode.Prerender },
  { path: 'customers', renderMode: RenderMode.Prerender },
  { path: 'features/*', renderMode: RenderMode.Prerender },
  { path: 'solutions/*', renderMode: RenderMode.Prerender },
  { path: 'resources/*', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Server, status: 404 },
];
