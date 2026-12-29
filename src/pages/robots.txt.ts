import type { APIRoute } from 'astro';
export const GET: APIRoute = () => new Response(`User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /thank-you/\nSitemap: ${(import.meta.env.SITE || 'https://example.vercel.app')}/sitemap.xml\n`,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
