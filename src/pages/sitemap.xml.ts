import type { APIRoute } from 'astro';
import {destinations,variants,itineraries,guides,routes} from '../data/content';
export const GET: APIRoute = ({site}) => {
 const base=import.meta.env.SITE || 'https://example.vercel.app';
 const paths=['/','/how-it-works/','/about/','/get-quotes/','/disclosure/','/privacy/','/terms/','/safaris/','/itineraries/','/guides/','/kilimanjaro/','/gorilla-trekking/','/tools/','/tools/safari-cost-estimator/','/tools/migration-month-finder/',...destinations.map(x=>`/safaris/${x.slug}/`),...variants.map(x=>`/safaris/${x.parent}/${x.slug}/`),...itineraries.map(x=>`/itineraries/${x.slug}/`),...guides.map(x=>`/guides/${x.slug}/`),...routes.map(x=>`/kilimanjaro/${x.slug}/`),'/gorilla-trekking/uganda/','/gorilla-trekking/rwanda/'];
 const body=`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(p=>`<url><loc>${base}${p}</loc></url>`).join('')}</urlset>`;
 return new Response(body,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
};
