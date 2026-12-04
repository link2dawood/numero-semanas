# NumeroSemanas Indexing Repair Prompt

Act as a senior technical SEO engineer and Next.js developer. Audit and fix the indexing problems for `https://www.numerosemanas.es` in the current repository.

## Google Search Console findings

Current Page Indexing report:

- 23 pages indexed
- Approximately 1,280 pages not indexed
- 1,247: “Discovered – currently not indexed”
- 9: “Redirect error”
- 5: “Server error (5xx)”
- 9: “Crawled – currently not indexed”
- 9: “Page with redirect”
- 1: “Alternate page with proper canonical tag”

The sitemap currently contains approximately 1,269 URLs. It includes large groups of programmatically generated pages, including:

- Weekly URLs such as `/semana/{week}/{year}`
- Historical weekly pages beginning around 2020
- Future weekly pages through at least 2029
- Utility, calculator and sunrise/sunset pages

Google has not crawled most of these URLs. Search Console reports `N/A` under “Last crawled” for the 1,247 discovered URLs.

Examples include:

- `/amanecer-atardecer/a-coruna`
- `/amanecer-atardecer/alicante`
- `/amanecer-atardecer/palma`
- `/amanecer-atardecer/santa-cruz-de-tenerife`
- `/amanecer-atardecer/vigo`
- `/amanecer-atardecer/zaragoza`
- `/calculadora-edad`
- `/calculadora-horas-trabajo`
- `/app-android`
- `/aviso-legal`

Redirect errors include:

- `https://numerosemanas.es/amanecer-atardecer`
- `https://numerosemanas.es/amanecer-atardecer/madrid`
- `https://numerosemanas.es/amanecer-atardecer/barcelona`
- `https://numerosemanas.es/amanecer-atardecer/valencia`
- `https://numerosemanas.es/amanecer-atardecer/malaga`
- `https://numerosemanas.es/amanecer-atardecer/bilbao`
- `https://numerosemanas.es/amanecer-atardecer/las-palmas`
- `https://numerosemanas.es/amanecer-atardecer/sevilla`
- `https://numerosemanas.es/calculadora-dias-entre-fechas`

Server-error examples include:

- `/api/pdf/semanas/2035`
- `/api/pdf/semanas/2022`
- `/api/pdf/semanas/2021`
- `/api/pdf/semanas/2026`
- `/api/pdf/semanas-2027`

The “Crawled – currently not indexed” group mostly contains non-HTML resources:

- `/api/ics/festivos-2021.ics`
- `/api/ics/festivos-2022.ics`
- `/api/ics/festivos-2026.ics`
- `/_next/static/media/*.woff2`
- `/opengraph-image`
- `/opengraph-image?...`
- `/twitter-image?...`

These assets do not need to appear in Google Search.

## Objectives

Fix the underlying crawlability, redirect, sitemap, canonical, internal-linking and server-error problems. Do not try to force all generated URLs into Google’s index. Prioritize a smaller collection of useful, unique and reliable landing pages.

## Before changing code

1. Inspect the complete repository and determine:
   - Next.js version and whether it uses the App Router or Pages Router.
   - Hosting platform and redirect configuration.
   - How `sitemap.xml` and `robots.txt` are generated.
   - How canonical URLs and metadata are produced.
   - Where weekly, city, calculator, PDF and ICS routes are implemented.
   - Whether pages are statically generated, server rendered or rendered only in the browser.
   - Whether middleware, hosting configuration or application code handles `www` redirects.
2. Run the existing tests and build before making changes.
3. Preserve unrelated user changes.
4. Do not introduce speculative SEO changes without verifying the current behavior.

## Required fixes

### 1. Establish one canonical hostname

Use this as the canonical origin everywhere:

`https://www.numerosemanas.es`

Ensure:

- HTTP redirects to HTTPS.
- Non-`www` redirects directly to `https://www.numerosemanas.es`.
- Each redirect completes in one permanent `301` or `308` hop.
- No redirect loops or chains occur.
- Paths and query parameters are preserved when appropriate.
- Application, middleware and hosting redirects do not conflict.
- Sitemap URLs, canonical tags, Open Graph URLs and structured data use the same `www` origin.

Test the redirect behavior for all Search Console examples listed above.

### 2. Redesign the sitemap

Replace the oversized, undifferentiated sitemap with a deliberate indexing strategy.

Include only URLs that:

- Return HTTP 200.
- Render meaningful HTML without requiring client-side interaction.
- Are canonical to themselves.
- Are indexable.
- Provide unique search value.
- Are intended to appear in search results.

Exclude:

- API endpoints.
- PDF-generation endpoints.
- ICS files.
- Font and static asset URLs.
- Open Graph and Twitter image endpoints.
- Redirecting URLs.
- Error URLs.
- Parameterized duplicates.
- Invalid ISO week combinations.
- Legal or utility pages that are intentionally `noindex`.
- Thin or near-duplicate generated pages.
- Distant future weekly pages.

Weekly-page policy:

- Do not include all years indefinitely.
- At minimum, remove years after the currently relevant planning window.
- Use a clearly documented window, such as the previous year, current year and next year, only if those pages have sufficient standalone value.
- Never include invalid week 53 pages for years that contain only 52 ISO weeks.
- Never publish future `lastmod` dates.
- Set `lastmod` to the date content genuinely changed, not merely January 1 of the URL’s year.
- Do not change `lastmod` on every request or deployment unless the page changed.

If the final sitemap still contains many URLs, create a sitemap index with logical child sitemaps, for example:

- Core pages and calculators
- Weekly pages by relevant year
- High-quality sunrise/sunset city pages

Do not split sitemaps merely to hide low-quality URLs. Exclude URLs that should not be indexed.

### 3. Improve programmatic weekly pages

Review `/semana/{week}/{year}` pages.

For every indexable weekly page:

- Return a real 404 for invalid week/year combinations.
- Provide a unique title, description, H1 and canonical URL.
- Render useful week-specific content in initial HTML.
- Include the exact start and end dates.
- Include the year and ISO week number.
- Provide useful navigation to the previous week, next week and parent year.
- Add contextual internal links from relevant calendar/year pages.
- Avoid boilerplate-only pages where only the numbers change.
- Add structured data only when valid and useful.
- Ensure the page is not a soft 404.

If older or distant future pages cannot provide meaningful standalone value, remove them from the sitemap and consider `noindex,follow` or consolidation into strong yearly calendar pages. Do not use `robots.txt` to block pages that need Google to see a `noindex` directive.

### 4. Review sunrise/sunset city pages

Audit `/amanecer-atardecer/{city}`.

Ensure:

- Every supported city returns HTTP 200.
- Each page has a self-referencing canonical using the `www` hostname.
- Metadata and rendered content are unique to the city.
- The city name, timezone and relevant data are rendered in the initial HTML.
- Unsupported city slugs return a real 404.
- No city route redirects through multiple locations.
- The main sunrise/sunset page links to the most important city pages.
- City pages link back to the main hub and relevant related cities.
- Only strong city pages are included in the sitemap.

### 5. Fix calculator and core landing pages

Review calculators and other important pages, including:

- `/calculadora-edad`
- `/calculadora-horas-trabajo`
- `/calculadora-dias-entre-fechas`
- `/app-android`
- `/aviso-legal`

For pages intended for indexing:

- Ensure HTTP 200.
- Ensure server-rendered descriptive content.
- Add unique metadata, H1 and self-referencing canonical.
- Add meaningful internal links.
- Make the page useful before the user enters data.
- Avoid thin, tool-only screens with no explanatory content.

For pages not intended to rank:

- Remove them from the sitemap.
- Apply an intentional indexing policy where appropriate.
- Do not accidentally block essential resources.

### 6. Fix PDF server errors

Investigate all PDF routes, especially:

- `/api/pdf/semanas/2035`
- `/api/pdf/semanas/2022`
- `/api/pdf/semanas/2021`
- `/api/pdf/semanas/2026`
- `/api/pdf/semanas-2027`

Requirements:

- Valid requests must return a successful response with the correct PDF content type.
- Invalid or unsupported years must return a controlled 404 or 400, not 500.
- Handle generation failures without unhandled exceptions.
- Validate route parameters before generating a PDF.
- Add appropriate caching headers when safe.
- Do not include PDF-generation API endpoints in the XML sitemap.
- Avoid linking to broken PDF endpoints.
- Add tests for supported, unsupported and malformed years.

If both `/api/pdf/semanas/{year}` and `/api/pdf/semanas-{year}` exist, select one format as canonical for internal use. Remove or permanently redirect the obsolete format without creating a chain.

### 7. Handle ICS and non-HTML assets correctly

ICS files, fonts and generated social images generally do not need indexing.

Ensure:

- ICS routes return the appropriate calendar MIME type.
- Missing or invalid ICS years return a controlled response, not 500.
- Fonts and Next.js static assets remain crawlable when needed for rendering.
- Do not add static assets to the sitemap.
- Generated Open Graph and Twitter images are excluded from the sitemap.
- Do not rely on unnecessary blanket robots rules that could prevent page rendering.
- Use `X-Robots-Tag: noindex` for downloadable or non-HTML responses where appropriate and supported.
- Confirm these rules do not affect ordinary HTML pages.

### 8. Canonical and metadata consistency

Create or centralize a reliable absolute-URL helper using:

`https://www.numerosemanas.es`

Verify every indexable page has:

- Exactly one canonical URL.
- A canonical that returns 200.
- A canonical that does not redirect.
- No canonical pointing to the non-`www` host.
- Consistent Open Graph and Twitter URLs.
- Unique, descriptive titles and meta descriptions.
- Correct robots metadata.

Remove conflicting canonical tags, duplicate metadata implementations and environment-dependent production URLs.

### 9. Robots.txt

Create or correct `robots.txt`.

It should:

- Reference the canonical sitemap URL.
- Allow crawling of indexable HTML pages.
- Avoid blocking CSS, JavaScript, fonts or images required for rendering.
- Avoid using robots blocking as a substitute for `noindex`.
- Prevent crawl waste on private or purely internal API routes only when doing so will not interfere with Google observing required status codes or directives.

Document every disallow rule and why it is necessary.

### 10. Internal linking and crawl prioritization

Improve internal discovery:

- Link prominently to the most important calculators and current calendar pages.
- Add year hubs for relevant weekly pages.
- Ensure important pages are reachable through normal `<a href>` links.
- Avoid links that exist only after JavaScript interaction.
- Remove or reduce sitewide links to low-value generated URLs.
- Prevent orphan pages.
- Keep crawl depth low for priority pages.
- Add breadcrumbs where useful and ensure the existing breadcrumb structured data remains valid.

### 11. Error and status-code correctness

Audit representative routes for:

- 200 responses
- Redirects
- 404 responses
- Soft 404s
- 5xx errors
- Canonical behavior

Ensure:

- Missing pages return a real 404.
- Invalid week, year and city parameters return 404.
- Server failures do not masquerade as HTTP 200.
- Redirect destinations return 200.
- There are no redirect loops.
- Error pages are not included in the sitemap.

### 12. Tests and automated SEO validation

Add automated tests that verify:

- Canonical hostname behavior.
- One-hop HTTP and non-`www` redirects.
- Sitemap contains only canonical HTTP-200 URLs.
- Sitemap contains no API, ICS, PDF, asset or social-image endpoints.
- Sitemap contains no invalid ISO week URLs.
- Sitemap contains no inappropriate distant-future URLs.
- Sitemap has no duplicate URLs.
- Sitemap `lastmod` values are valid and not in the future.
- Representative pages have one correct canonical.
- Invalid city, week and year routes return 404.
- Valid PDF and ICS routes do not return 500.
- Metadata is present on key landing pages.
- `robots.txt` points to the correct sitemap.

Where practical, create an audit script that:

1. Reads every sitemap URL.
2. Requests it without following redirects initially.
3. Reports status code, redirect target, canonical, robots directive and content type.
4. Fails when a sitemap URL redirects, errors, is non-HTML, is `noindex`, or canonicalizes elsewhere.

### 13. Verification

After implementing:

- Run linting.
- Run type checking.
- Run all tests.
- Run the production build.
- Start the production server locally.
- Test representative routes with HTTP requests.
- Run the sitemap audit script.
- Inspect rendered HTML for canonical tags, metadata and server-rendered content.
- Report any issue that cannot be verified locally.

## Deliverables

Provide:

1. A concise root-cause summary.
2. A list of files changed.
3. The final sitemap inclusion policy.
4. The final redirect and canonical policy.
5. Tests added.
6. Commands run and their results.
7. Before-and-after URL counts in the sitemap.
8. A table of representative URLs showing:
   - Status code
   - Redirect target
   - Canonical
   - Robots directive
   - Sitemap inclusion
9. Any remaining risks or recommended content improvements.
10. Exact post-deployment steps for Google Search Console.

Post-deployment Search Console steps should include:

- Confirm the new sitemap is publicly accessible.
- Resubmit the canonical sitemap.
- Inspect a small selection of priority URLs.
- Request indexing only for the most important corrected pages.
- Start validation for redirect and server-error groups after confirming the deployment.
- Monitor “Discovered – currently not indexed” over several weeks.
- Do not mass-submit all generated URLs.

## Important constraints

- Do not add fake or keyword-stuffed content.
- Do not generate doorway pages.
- Do not assume every URL deserves indexing.
- Do not use canonical tags to conceal broken redirects.
- Do not use `robots.txt` to hide errors.
- Do not change public URL structures unnecessarily.
- Do not introduce redirect chains.
- Do not remove useful pages without documenting the decision.
- Do not modify Search Console settings automatically.
- Preserve unrelated changes in the repository.
- Prefer maintainable, tested fixes over temporary workarounds.

Begin by inspecting the repository and presenting a short implementation plan. Then implement the changes, test them thoroughly, and provide the full verification report.
