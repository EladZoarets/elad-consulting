# Validation report

Date: 2026-12-22
Environment: local production build on `http://127.0.0.1:3000`

## Commands executed

```bash
npm run lint
npm run typecheck
npm run build
npm run audit:seo
AUDIT_BASE_URL=http://127.0.0.1:3000 npm run audit:seo
npm run audit:browser
npx lighthouse http://127.0.0.1:3000/he --only-categories=seo,accessibility,best-practices,performance
npx lighthouse http://127.0.0.1:3000/en --only-categories=seo,accessibility,best-practices,performance
```

## Results

| Check | Result |
| --- | --- |
| `npm run lint` | Passed. No ESLint warnings or errors. |
| `npm run typecheck` | Passed. |
| `npm run build` | Passed. 80 static pages generated. |
| `npm run audit:seo` static | Passed. |
| `npm run audit:seo` HTTP | Passed against the local production server. |
| `npm run audit:browser` | Passed. Hebrew RTL, English LTR, language switch path, contact query, form validation, knowledge-hub search, mobile menu, topic and FAQ pages. |
| Lighthouse `/he` | Performance 97, Accessibility 100, Best Practices 96, SEO 100. |
| Lighthouse `/en` | Performance 97, Accessibility 100, Best Practices 96, SEO 100. |
| Browser walkthrough | Passed for homepage identity, language switch, topic pages, knowledge hub, contact validation, and mobile menu. |

## Notes from executed checks

- Contact query URL `/he/contact?service=talk` keeps canonical `/he/contact`.
- Googlebot request to `/` returns 308 to `/he`.
- `/llms.txt`, `/robots.txt` and `/sitemap.xml` return 200.
- Local Lighthouse Best Practices is 96 because `/_vercel/insights/script.js` 404s outside Vercel. That is expected in local `next start`.
- Contact form success against Resend was not executed, because that would send a real email. Client validation was executed.
- Search Console, Bing and IndexNow were not submitted. Tokens are not in this environment.

## Remaining limitations

- Production indexing and rich-result validation require deploy and account access.
- Rankings, citations and inquiry volume cannot be validated from the repository.
- The draft Agentic SDLC lecture is not published.
