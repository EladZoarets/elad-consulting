# Implementation plan

Date: 2026-12-22
Branch: `cursor/seo-geo-optimization-a99f`

## Approach

Keep the current Next.js App Router site, visual system and copy architecture. Add a shared entity, metadata, routing and content layer, then improve existing pages and add only the pages that cover distinct search intent.

## Phases

1. Repository discovery and baseline audit.
2. Architecture and this plan.
3. Technical SEO and crawler access: robots, sitemap dates, root redirect, language switching, verification hooks, IndexNow, `llms.txt`.
4. JSON-LD entity graph with stable `@id` values.
5. Homepage identity, About biography, lecture facts, search-intent pages, FAQ.
6. Knowledge hub, article pages, case study, internal links and breadcrumbs.
7. Privacy-conscious referral classification on top of existing analytics.
8. `npm run audit:seo`, typecheck, CI.
9. Lint, typecheck, build, browser checks, documentation, pull request.

## New routes

Hebrew and English twins:

- `/ai-speaker`
- `/ai-transformation`
- `/ai-consultant`
- `/agentic-sdlc`
- `/ai-for-executives`
- `/agentic-engineering`
- `/software-factory`
- `/future-of-work`
- `/faq`
- `/case-studies`
- `/case-studies/agentic-sdlc`
- `/perspectives/[slug]` for catalogued articles with a confirmed source

Existing pages stay. Topic pages complement talks, advisory and programs. They do not replace those commercial pages.

## Content sources

- Existing site copy.
- Public Medium articles listed on https://medium.com/@eladzoarets and the public RSS feed.
- Facts already published on the site: software background, team leadership, engineering group leadership without headcount, AI Guild, Agentic SDLC built in an R&D organization of about 300 developers.

## Out of scope without Elad

- Production deploy and merge to `main`.
- Search Console / Bing verification tokens.
- IndexNow key creation.
- Publishing the draft lecture.
- Paid tools.
