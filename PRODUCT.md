# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary visitor: a senior buyer, typically a CTO, VP of R&D, or a conference organizer, deciding within a few seconds whether Elad Zoarets is a serious, top-tier practitioner to book. Secondary visitors are engineering managers, tech leads, and product people choosing a talk, a workshop, or a team program.

The two product choices left open by the brief were decided in this session because the run is headless: the product record below is taken from the brief and the repository, and the explorations are built code-first. Neither choice is stored as a tool default.

## Product Purpose

elad-consulting.com introduces Elad and lets a buyer understand and request his talks, his workshop, and his team enablement program. Success is that a senior buyer believes he knows how to put AI to work inside a real engineering organization, and can find the right format and ask for it.

## Positioning

Elad leads agentic engineering in an R&D organization of about 300 developers. He teaches the human role in that work: defining the work, designing the execution, and verifying the outcome. The useful difference is field practice, including adoption and measurement, not a tour of tools.

## Operating Context

Hebrew is the default. English is a full twin. Visitors compare formats (lecture, four-hour workshop, four- or eight-week program) and book a conversation through the existing booking form. Three visual directions are private previews under `/lab` and are not the live site.

## Capabilities and Constraints

- Live homepage, existing routes, `app/api/contact/route.ts`, and the booking form logic stay as they are.
- Preview routes: `/he/lab/a`, `/he/lab/b`, `/he/lab/c`, the English twins, and one talk detail page per direction. They are `noindex` and absent from the sitemap.
- No prices. No employer, client, or military-unit names, and no named product or tool brands.
- No invented testimonials, quotes from other people, client logos, or results numbers.
- Lab portraits, all under `public/` and served with `next/image`: `elad-portrait-wall.jpg` (hero, every direction), `elad-outdoor.jpg` (bio), `elad-on-stage.jpg` (small stage frame; the burned-in caption was cropped out of the file). The live homepage still uses `public/elad-photo.jpg`. Lab routes do not.

## Brand Commitments

The name is Elad Zoarets, אלעד זוארץ. Voice can be first person. The live visual identity is unchanged by this exploration. The owner rejected the previous live concept as childish; the previews must not repeat boxed icon rows, a pipeline repeated down the page, initials standing in for the portrait, visitor-facing internal labels, clutter, or English fragments dropped into Hebrew sentences.

## Evidence on Hand

Lecture and workshop source documents supplied for this exploration. Lab portraits: `public/elad-portrait-wall.jpg`, `public/elad-outdoor.jpg`, `public/elad-on-stage.jpg`. There are no approved testimonials, client logos, or case-study metrics. Do not fabricate them.

## Product Principles

- The catalog of talks, the workshop, and the program is the core of the future site.
- Show the work: one live interaction that demonstrates judgment about agents, not decoration.
- Hebrew is written as Hebrew. A technical term stays only when it is the name of the thing.
- Serious buyers should recognize a top-tier practitioner immediately.

## Accessibility & Inclusion

WCAG AA contrast. Respect `prefers-reduced-motion`. Correct RTL, with Latin terms isolated so they render in order. Visible keyboard focus. Text alternatives on the portrait.
