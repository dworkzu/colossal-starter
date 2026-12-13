# Colossal Studios starter

The base for every Colossal Studios client website. It's secure, fast and SEO-ready out of the box. Every custom design is built on top of it.

**Stack:** Astro (static site), Decap CMS (self-hosted, content stored in Git), Netlify (hosting and forms).

## What's built in

| Area | What it does | Where |
|---|---|---|
| SEO | Title/description per page, canonical URL, Open Graph, LocalBusiness structured data, sitemap, robots.txt | `src/components/SEO.astro`, `astro.config.mjs`, `src/pages/robots.txt.ts` |
| Security | Strict Content-Security-Policy, HSTS, nosniff, clickjacking protection, Referrer and Permissions policy | `src/layouts/Base.astro`, `netlify.toml` |
| Forms | Netlify Forms, with a honeypot and Netlify's spam filter. No database to secure | `src/components/ContactForm.astro` |
| Privacy (AVG) | No tracking by default, so no cookie banner is needed. If analytics are switched on, a consent banner appears and the script only loads after the visitor accepts | `src/components/CookieConsent.astro` |
| CMS | The client edits text at `/admin/`. Every change is saved as a draft first and goes live only when they click Publish | `public/admin/` |
| Quality gate | Every push runs a dependency audit, a type check, the build, and Lighthouse. The check fails below 90 for performance or below 95 for accessibility, best practices or SEO | `.github/workflows/quality.yml`, `lighthouserc.json` |
| Updates | Dependabot opens a pull request each week when a dependency has an update | `.github/dependabot.yml` |
| Accessibility | Skip link, focus styles, reduced-motion support, semantic HTML | `src/styles/global.css` |

Baseline score of the starter: Lighthouse 100 / 100 / 100 / 100 (home and contact pages).

## New client site: checklist

1. **Create the repo.** On GitHub, click "Use this template", name it `client-<name>` and set it to **Private**.
2. **Fill in `src/site.config.ts`**: name, URL, business details, KvK number, nav, socials.
3. **Set the CMS repo.** Set `backend.repo` in `public/admin/config.yml` to `owner/client-<name>`.
4. **Apply the brand.** Change the colour and font tokens at the top of `src/styles/global.css`, replace `public/favicon.svg`, and add a 1200x630 `public/images/og-default.jpg`.
5. **Build the custom design and pages** on top of `Base.astro`. Add any new editable fields to both `src/content.config.ts` and `public/admin/config.yml`.
6. **External services** (maps, video, booking widget, fonts): add their domain to the CSP in `Base.astro`. Without that, the browser blocks them on purpose.
7. **Deploy on Netlify.** In the Colossal Studios team, go to Add new project, choose Import from Git, and pick the repo. The build settings come from `netlify.toml`.
8. **Set up CMS login (once per site).** In Netlify, go to Project configuration > Access & security > OAuth and install GitHub as the provider, using a GitHub OAuth App with the callback `https://api.netlify.com/auth/done`. Each editor then needs a GitHub account with write access to the repo.
9. **Set up form notifications.** In Netlify, go to Forms > Notifications and add the client's email address.
10. **Before go-live:**
   - [ ] The client has delivered their own privacy statement (`src/content/pages/privacy.md`)
   - [ ] The custom domain is connected and HTTPS is active
   - [ ] The site scores A or A+ on [securityheaders.com](https://securityheaders.com)
   - [ ] A test submission of the form arrives at the client
   - [ ] The site is added to Google Search Console and the sitemap is submitted
   - [ ] The quality checks on GitHub are green

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build in dist/
npm run lhci     # Lighthouse check on the build (needs Chrome)
```

The CSP is only active in the production build, so it doesn't interfere with local development.

## Updating Decap CMS

Decap is self-hosted in `public/admin/decap/`, so no third-party CDN is involved. The installed version is in `VERSION`. To update:

```bash
npm pack decap-cms@<version> && tar xzf decap-cms-<version>.tgz
rm public/admin/decap/*.js public/admin/decap/*.wasm
cp package/dist/decap-cms.js package/dist/[0-9]*.decap-cms.js package/dist/*.wasm package/dist/decap-cms.js.LICENSE.txt public/admin/decap/
echo <version> > public/admin/decap/VERSION
```

## Known notes

- `npm audit` reports 4 moderate issues in `svgo`, which only runs at build time (via Astro). They don't affect the live site. The CI check only blocks high and critical issues.
- Netlify's free plan pauses sites when the monthly credits run out. Run live client sites on Pro.
