# Technical SEO

## Rendering

The site uses Next.js App Router. Public pages are server-rendered. Important copy is present in the initial HTML.

## Canonicals and locales

- Canonical URLs are locale-prefixed: `/he/...` and `/en/...`.
- Query strings such as `/he/contact?service=talk` keep the clean canonical `/he/contact`.
- hreflang includes `he`, `en` and `x-default` pointing to Hebrew.
- Locale-less public paths 308-redirect to Hebrew.
- `/` now uses a 308 redirect. Search crawlers are sent to `/he`. People still get cookie or `Accept-Language` handling.

## Robots

`robots.txt` allows public pages, names the main search crawlers, disallows `/api/`, and points to the sitemap.

Training crawlers such as GPTBot and ClaudeBot were not given new disallow rules. Search discovery and model training were treated as separate concerns.

## Sitemap

The sitemap is generated from `lib/routes.ts`. It includes canonical public pages only. Draft lecture content is excluded. `lastmod` comes from content dates, not from the build clock.

## Language switching

The language switcher now builds the target URL from the current path and query string, so switching language keeps the page context even before the older client script runs.

## Headers and hosting

No authentication is required for public pages. Preview deployments on Vercel use deployment protection. The custom domain is public.

See `docs/seo/external-actions.md` for Search Console, Bing and IndexNow steps.
