# VOLUMÉ — Architecture Studio
Personal concept landing page by Zakaryae Rouane, 2027. English-language fictional brand; not a real architecture practice.

Static Astro site using TypeScript, native CSS and locally served Inter and Cormorant Garamond. Tested with Node 24.16 and npm 12.

Run `npm ci` then `npm run dev` for local development. Run `npm run check`, `npm run build` and `npm test` for QA. Playwright uses installed Chrome and writes screenshots under `tmp/screens/`. Run `npm run preview` to inspect the static build at http://localhost:4321/.

For manual Vercel deployment use the repository root, Astro preset, Node 24.x, `npm ci`, `npm run build` and output directory `dist`. Set `SITE_URL` to the final HTTPS origin or expose `VERCEL_PROJECT_PRODUCTION_URL` through Vercel system variables. Rebuild after domain changes. Builds without an origin omit canonical URLs and sitemap.xml. Check both and the social preview after deployment.

Preserve the approved references and original concept imagery. Publish only the static build. All projects are fictional.

### Dependency audit

The V1.0 audit flags five packages (two high, three moderate) in Astro 7.5.3’s SVGO dependency chain. Selector handling in css-what and tree traversal in domutils can cause injection or resource exhaustion with crafted input. Only trusted repository assets are built. These parsers are absent from the static client and there is no upload endpoint. Review new SVG sources before building. Recheck `npm audit` when Astro or SVGO updates and retest a compatible patch. The suggested downgrade to Astro 5 is a breaking change.
