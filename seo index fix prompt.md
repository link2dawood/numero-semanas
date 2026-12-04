# SEO indexing repair prompt for numerosemanas.es

Act as a senior technical SEO engineer and Next.js 15 App Router developer. Work directly in this repository and implement a durable indexing repair for `https://www.numerosemanas.es`. Do not merely write recommendations: inspect the code, establish a baseline, make the fixes, add automated checks, and verify the production build locally. Preserve unrelated user changes.

## Search Console evidence (report updated November 30, 2026)

The Page indexing report currently shows:

- 23 indexed URLs.
- Approximately 1,280 not-indexed URLs across six reasons.
- 1,247 `Discovered - currently not indexed`.
- 9 `Redirect error`.
- 5 `Server error (5xx)`.
- 9 `Crawled - currently not indexed`.
- 9 `Page with redirect`.
- 1 `Alternate page with proper canonical tag`.
- Validation is already marked as started for the issue groups; do not treat that as proof that the deployed fixes work.

### Redirect errors

Search Console lists these nine non-`www` URLs:

- `https://numerosemanas.es/amanecer-atardecer`
- `https://numerosemanas.es/amanecer-atardecer/madrid`
- `https://numerosemanas.es/amanecer-atardecer/barcelona`
- `https://numerosemanas.es/amanecer-atardecer/valencia`
- `https://numerosemanas.es/amanecer-atardecer/malaga`
- `https://numerosemanas.es/amanecer-atardecer/bilbao`
- `https://numerosemanas.es/amanecer-atardecer/las-palmas`
- `https://numerosemanas.es/amanecer-atardecer/sevilla`
- `https://numerosemanas.es/calculadora-dias-entre-fechas`

Determine the actual live redirect response for HTTP/HTTPS and apex/`www`. Fix loops, conflicting Vercel/middleware rules, chains, malformed `Location` headers, or redirects whose destination does not return 200. Every variant must resolve in one permanent 301/308 hop to the canonical `https://www.numerosemanas.es/...` URL, preserving the path and appropriate query string.

### Pages with redirects

Search Console lists:

- `https://numerosemanas.es/calendario-laboral`
- `https://numerosemanas.es/duracion-del-dia`
- `http://numerosemanas.es/`
- `https://numerosemanas.es/`
- `https://numerosemanas.es/calendario/2026`
- `https://numerosemanas.es/calendario/2022`
- `https://numerosemanas.es/widget?size=medium&theme=olive&lang=es`
- `https://numerosemanas.es/numeros-de-semana`
- `https://numerosemanas.es/semanas-2026`

This status is harmless only when the redirect is intentional, one-hop, permanent, and all internal links, canonicals, structured data and sitemap entries point directly to the final URL. Remove redirecting URLs from the sitemap and update internal links. The parameterized widget is an embed/utility URL and must not be indexed.

### Server errors

Search Console lists five PDF endpoints:

- `https://www.numerosemanas.es/api/pdf/semanas/2035`
- `https://www.numerosemanas.es/api/pdf/semanas/2022`
- `https://www.numerosemanas.es/api/pdf/semanas/2021`
- `https://www.numerosemanas.es/api/pdf/semanas/2026`
- `https://www.numerosemanas.es/api/pdf/semanas-2027`

Trace and reproduce each failure. Valid PDF requests must return 200 with `application/pdf`; unsupported or malformed requests must return a controlled 400/404, never 500. Add parameter validation, error handling, safe caching headers and tests. Choose one internal PDF URL format, update links to it, and retire the obsolete format without a chain. API/download URLs must not appear in the XML sitemap. Add `X-Robots-Tag: noindex` to non-HTML downloadable responses where appropriate.

### Crawled but not indexed

The nine examples are non-HTML resources, not landing pages:

- `/api/ics/festivos-2035.ics`
- `/api/ics/festivos-2022.ics`
- `/api/ics/festivos-2021.ics`
- `/api/ics/festivos-2026.ics`
- `/_next/static/media/*.woff2` (two font URLs)
- `/opengraph-image`
- `/opengraph-image?...`
- `/twitter-image?...`

Do not try to index these. Ensure ICS routes use the correct calendar content type and controlled 400/404 responses. Keep render-critical fonts crawlable. Exclude API, ICS, generated social images, fonts and static assets from the sitemap. Prefer response-level `X-Robots-Tag: noindex` for generated downloads/images where safe; do not blanket-block resources needed to render pages.

### Discovered but not indexed: primary root cause

Google knows about 1,247 URLs but has not crawled them (`Last crawled: N/A`). Search Console exposes only 1,000 examples. The sample is dominated by large programmatic matrices:

- `/semana/{week}/{year}` across many week/year combinations, including historical and distant-future years.
- `/festivos/{year}/{holiday}` across many years.
- `/festivos/{territory}/{year}` across every autonomous community and many years.
- Year pages such as `/calendario/{year}`.
- A smaller number of city, calculator, legal and utility pages.

Examples include `/amanecer-atardecer/a-coruna`, `/calculadora-edad`, `/calculadora-horas-trabajo`, `/calendario/2020`, `/festivos/2020/asuncion`, `/festivos/andalucia/2021`, `/semana/1/2034`, `/app-android`, `/aviso-legal`, `/politica-de-privacidad` and `/preguntas-frecuentes`.

The repository's `src/app/sitemap.ts` is the key source of index bloat: it emits week/year, holiday/year, territory/year and other generated collections across a broad 2020-to-future window. Google is therefore being asked to crawl far more repetitive URLs than the site's authority, internal-link structure and content uniqueness support. The 23 indexed versus 1,247 never-crawled ratio is a crawl-prioritization and content-quality signal, not a request-indexing problem.

## Required implementation

### 1. Establish a strict indexability policy

Classify every route family as one of:

1. `index`: unique, useful HTML landing pages that return 200 and self-canonicalize.
2. `noindex,follow`: useful navigation/tool pages that should not rank but whose links may be followed.
3. `redirect`: obsolete aliases that permanently resolve in one hop.
4. `404/410`: invalid or retired URLs with no appropriate replacement.
5. `non-HTML noindex`: PDF, ICS, social images and other downloadable/generated resources.

Document the policy in code comments and the final report. Do not try to make all 1,247 URLs indexable.

### 2. Radically reduce and validate the sitemap

Rework `src/app/sitemap.ts` so it contains only canonical, indexable, meaningful HTML URLs that return 200. Exclude redirects, `noindex` pages, APIs, PDFs, ICS, assets, parameterized URLs, invalid ISO weeks, thin duplicates and distant-future pages.

Use a narrow relevance window for programmatic content. Start with current-year and next-year hubs and only include individual weekly/holiday/territory URLs when they have real standalone search value and sufficiently unique server-rendered content. Historical pages should remain in the sitemap only with evidence of value. Do not use a broad range merely because routes can be generated.

Never publish a future `lastmod`. Use the actual content/data update date, not the URL year's January 1 or the current request time. Remove duplicates. If the curated set still justifies multiple files, use a sitemap index organized by route family; splitting must not be used to conceal low-value URLs.

Add a sitemap audit that fetches every entry without following redirects first and fails if an entry is not HTML, redirects, errors, is `noindex`, has a non-self canonical, duplicates another URL, contains an invalid week, or has a future `lastmod`.

### 3. Improve or consolidate generated HTML

For every retained `/semana/{week}/{year}`, `/festivos/...`, `/calendario/{year}` and city URL:

- Return a real 404 for invalid parameters.
- Render meaningful content in initial HTML.
- Use a unique title, description and H1.
- Use exactly one self-referencing canonical on the `www` origin.
- Include route-specific facts, dates and context rather than boilerplate with token substitutions.
- Link to a strong parent hub plus relevant previous/next or related pages.
- Keep priority pages within a low click depth through ordinary `<a href>` links.
- Avoid soft 404s and doorway-page patterns.

Consolidate, `noindex`, or remove from the sitemap any matrix whose pages cannot meet that standard. Do not block a page in `robots.txt` when Google needs to crawl it to observe `noindex`.

### 4. Canonical, hostname and metadata consistency

Use `https://www.numerosemanas.es` everywhere: sitemap, canonical tags, Open Graph URLs, structured data, feeds and internal absolute links. Verify that each canonical returns 200 without redirecting. Reconcile `vercel.json`, `src/middleware.ts`, Next.js redirects and hosting-level domain settings so only one layer owns each redirect and combined apex/trailing-slash/alias cases still take one hop.

### 5. Important static pages

Audit calculators, sunrise/sunset pages and other important landings, including `/calculadora-dias-entre-fechas`, `/calculadora-horas-trabajo`, `/amanecer-atardecer/{city}`, `/app-android`, legal pages and FAQ pages. Index only pages with useful server-rendered content, unique metadata, correct canonicals and meaningful internal links. Remove intentional utility/legal `noindex` pages from the sitemap.

### 6. Robots and non-HTML behavior

Keep CSS, JavaScript, fonts and images required for rendering crawlable. Reference only the canonical sitemap. Document each disallow rule. Do not use `robots.txt` as a substitute for correct redirects, 404s, canonicals or `noindex`. Ensure `/widget` and parameterized widget variants have an intentional non-indexing policy.

### 7. Verification and tests

Before editing, record baseline results from lint, type checking, tests and build. After editing:

- Run lint, tests, TypeScript checking and a production build.
- Start the production server and crawl the complete sitemap.
- Test representative valid/invalid URLs from every dynamic route family.
- Test all Search Console redirect-error and 5xx examples.
- Confirm HTTP, HTTPS, apex, `www`, trailing-slash and alias variants.
- Inspect final HTML for title, description, H1, robots and canonical.
- Confirm invalid parameters return real 404s.
- Confirm valid PDF/ICS responses do not return 500.
- Confirm no sitemap URL redirects, errors, is non-HTML or canonicalizes elsewhere.
- Report before/after sitemap URL totals by route family.

Do not overwrite unrelated work or use destructive Git commands.

## Final deliverables

Return:

1. Root causes ranked by impact.
2. Files changed and why.
3. The final index/noindex/redirect/404 policy by route family.
4. Before-and-after sitemap counts by family.
5. A representative URL verification table with status, content type, redirect target, canonical, robots directive and sitemap inclusion.
6. Tests and commands run with results.
7. Remaining risks, especially thin or near-duplicate programmatic content.
8. Exact post-deployment Search Console steps.

Post-deployment steps must say to verify the canonical sitemap publicly, submit only that sitemap, inspect a small set of priority URLs, request indexing only for the most important corrected pages, then restart validation for redirect and server-error groups after the fixes are live. Monitor the discovered backlog over several weeks; do not mass-submit generated URLs.

Begin by inspecting the repository and producing a concise implementation plan. Then implement, test and report the verified result.
