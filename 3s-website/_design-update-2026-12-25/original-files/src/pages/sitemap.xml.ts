import type { APIRoute } from 'astro';
import { systems } from '../data/systems.js';
import { locations } from '../data/locations.js';
import { projects } from '../data/projects.js';
import posts from '../data/posts.json';

// Static routes worth indexing, plus every generated system, area, project and blog page.
const staticPaths = [
  '/',
  '/about/',
  '/blog/',
  '/solar-installation/',
  '/manufacturing/',
  '/projects/',
  '/calculator/',
  '/solar-report/',
  '/guides/pm-surya-ghar-checklist/',
  '/dealers/',
  '/trade/',
];

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://3ssol.in');
  const paths = [
    ...staticPaths,
    ...systems.map((s) => `/solar-systems/${s.slug}/`),
    ...locations.map((l) => `/solar-installation/${l.slug}/`),
    ...projects.map((p) => `/projects/${p.slug}/`),
    ...posts.map((p) => `/blog/${p.slug}/`),
  ];

  const urls = paths.map((path) => {
    const priority = path === '/' ? '1.0' : path.split('/').filter(Boolean).length > 1 ? '0.7' : '0.9';
    return `  <url>\n    <loc>${new URL(path, origin).href}</loc>\n    <priority>${priority}</priority>\n  </url>`;
  });

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
