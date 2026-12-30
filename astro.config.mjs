import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  // Real address for sitemap.xml and robots.txt, supplied by Vercel or Netlify at build time
  site: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.URL
});
