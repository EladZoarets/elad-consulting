# Structured data

## Stable identifiers

- Person: `https://elad-consulting.com/#person`
- WebSite: `https://elad-consulting.com/#website`

## Coverage

| Page type | Schema |
| --- | --- |
| All locale pages | Person, WebSite |
| Homepage | WebPage, FAQPage excerpt |
| About | AboutPage, ProfilePage |
| Contact | ContactPage |
| Topic pages | WebPage, Service, FAQPage, BreadcrumbList |
| Talk pages | WebPage, Service, BreadcrumbList |
| Knowledge hub | CollectionPage, ItemList |
| Article pages | Article, BreadcrumbList |
| FAQ | FAQPage |
| Case studies | CollectionPage / WebPage |

## Rules followed

- No invented Organization, employer or legal entity.
- Lectures are Services, not Events.
- Article schema uses real publication dates from the public Medium feed.
- Structured data matches visible page content.

## Validation

JSON-LD is server-rendered. `npm run audit:seo` checks that the Hebrew homepage includes JSON-LD when `AUDIT_BASE_URL` is set. Rich Results Test remains a manual step after deploy.
