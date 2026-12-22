# Initial SEO, GEO and AI Search audit

Date: 2026-12-22
Site: https://elad-consulting.com
Repository: EladZoarets/elad-consulting
Production stack: Next.js 14 App Router on Vercel

## Scope

This audit records the live site and repository state before the optimization work. Findings come from the repository, live HTTP responses, and public profiles. No ranking, citation, or inquiry outcome is claimed.

## Architecture snapshot

- Next.js 14.2.5, React 18, TypeScript, Tailwind.
- Hebrew default at `/he` (RTL) and English twin at `/en` (LTR).
- Locale-less public paths 308-redirect to the Hebrew equivalent.
- `/` 307-redirects using the `locale` cookie, then `Accept-Language`.
- Contact form posts to `/api/contact` and sends mail through Resend.
- Vercel Analytics is already installed.
- Content lives mainly in `lib/site-copy.ts`.
- No CI workflow existed in the repository.

## What already worked

- Pages are server-rendered. Meaningful copy is present in the initial HTML.
- Navigation uses real anchor links.
- Canonical URLs, hreflang (`he`, `en`, `x-default` to Hebrew) and Open Graph tags exist.
- `/he/contact?service=talk` already canonicalizes to `/he/contact`.
- `robots.txt` allows all crawlers and points to the sitemap.
- Sitemap lists the then-current public locale URLs with hreflang alternates.
- Existing redirects for retired talk, workshop and program slugs are in place.
- Contact query routing (`?service=talk|workshop|advisory|program`) works.
- HTTPS, HSTS and public access without login are in place.
- Custom domain is not behind Vercel SSO. Preview deployments use Vercel Authentication.

## Issues discovered

### Technical SEO

- Root `/` used a temporary 307 redirect. Crawler handling depended on `Accept-Language`.
- Language switcher HTML pointed at the locale homepage. Path preservation depended on client JavaScript.
- No JSON-LD / schema.org entity graph.
- No `llms.txt`.
- Sitemap `lastmod` was a single shared date (`2026-12-11`) for every URL.
- `robots.txt` did not name search crawlers and did not disallow `/api/`.
- No Search Console, Bing Webmaster or IndexNow wiring.
- Contact page is `force-dynamic` because it reads `service`. Canonical handling was already correct.
- Locale layout metadata and page metadata both exist; page-level `pageMeta` is the source used by inner pages.

### Entity and content

- Homepage H1 is the marketing line, which should stay. Professional identity was not stated as a clear extractable line near the top.
- About pages used first-person narrative only. The requested third-person biography was missing.
- No dedicated search-intent pages for speaker, transformation, consultant, Agentic SDLC, executives, agentic engineering, software factory, or future of work as topic pages.
- Lecture pages kept creative titles. Descriptive topic subtitles and speaker/booking facts were thinner than the brief.
- Perspectives listed articles, mostly as outbound Medium or LinkedIn links. Several published Medium articles were missing from the catalog. One Hebrew article had no confirmed URL.
- No on-site knowledge-hub article pages, so articles could not be cited as first-party URLs.
- No dedicated case-study page for the Agentic SDLC work already described on the homepage.
- No FAQ blocks written as direct answers.
- Internal linking existed, but topic pillars were not connected as a graph.

### GEO / AI search

- Facts about who Elad is, what he offers, and how to book were present, but scattered.
- No stable Person `@id`.
- No experimental `llms.txt`.
- AI referral classification was limited to raw referrer hostname capture.

### Analytics

- UTM parameters and referrer hostname were stored in `sessionStorage` and sent with the contact form.
- Vercel Analytics tracked some CTA and form events.
- ChatGPT, Perplexity, Gemini, Claude, Bing/Copilot and Google organic were not classified.
- Lecture and consulting page views were only partly covered (`talk_view` existed).

### Validation

- No `lint` companion typecheck script.
- No SEO audit command.
- No Playwright or Lighthouse scripts in `package.json`.

## Live checks recorded on 2026-12-22

| Check | Result |
| --- | --- |
| `GET /robots.txt` | 200, `Allow: /`, sitemap declared |
| `GET /sitemap.xml` | 200, locale pairs with hreflang |
| `GET /` | 307 to `/he` without a language preference |
| `GET /he` | 200, canonical `https://elad-consulting.com/he` |
| `GET /he/contact?service=talk` | 200, canonical `/he/contact` |
| `GET /about` | 308 to `/he/about` |
| `GET /llms.txt` | 404 |
| `GET /he/does-not-exist` | 404 |
| Googlebot `GET /` | 307 to `/he` |

## Constraints carried into implementation

- Preserve visual identity, contact form, Resend integration and existing redirects.
- Do not invent customers, metrics, testimonials, employers or speaking events.
- Do not publish the proposed Agentic SDLC lecture as a live offering.
- Do not deploy or merge without approval.
- Hobby plan: no paid SEO services.
