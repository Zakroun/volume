import type { APIRoute } from 'astro';
import { origin } from '../origin';

// A local build without a production origin should not publish a localhost sitemap.
export const getStaticPaths = () => origin ? [{params: {map: 'sitemap'}}] : [];

export const GET: APIRoute = () => new Response(
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${origin}</loc></url>
</urlset>`,
  {headers: {'Content-Type': 'application/xml'}}
);
