# External actions

These steps need Elad's accounts or a production deploy. They were not performed in this branch.

## Google Search Console

1. Open Google Search Console for `https://elad-consulting.com`.
2. Choose the HTML tag verification method.
3. Copy the token into the Vercel environment variable `GOOGLE_SITE_VERIFICATION`.
4. Redeploy.
5. Submit `https://elad-consulting.com/sitemap.xml`.

## Bing Webmaster Tools

1. Add the site in Bing Webmaster Tools.
2. Copy the `msvalidate.01` token into `BING_SITE_VERIFICATION`.
3. Redeploy.
4. Submit the sitemap.

## IndexNow

1. Generate an IndexNow key.
2. Set `INDEXNOW_KEY` in Vercel.
3. Optionally set `INDEXNOW_SUBMIT_SECRET`.
4. After deploy, confirm `https://elad-consulting.com/{INDEXNOW_KEY}.txt` returns the key.
5. POST to `/api/indexnow` with header `x-indexnow-secret` if the secret is set.

## Hosting checks

- Confirm Vercel Firewall or bot protection is not challenging Googlebot, Bingbot, OAI-SearchBot, PerplexityBot or Claude-SearchBot on the custom domain.
- Preview URLs stay protected. That is expected.
- Do not add paid SEO tools on the Hobby plan without approval.

## After merge and deploy

- Request indexing for the homepage, About, talks, topic pages and sitemap.
- Run Google Rich Results Test on the homepage, About, a talk, a topic page and an article.
- Check Search Console coverage after a few days.

## Authority building, recommended later

- Keep publishing on Medium and LinkedIn and link those pieces to the matching site pages.
- Add the site URL on public profiles.
- Offer the approved talks to conference organizers.
- Do not buy links or invent reviews.
