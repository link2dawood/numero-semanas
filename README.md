# NumeroSemanas

Next.js website for ISO week numbers, Spanish calendars, holidays, printable planners, and date tools.

## Local development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Production verification

```bash
npm run lint
npm test
npm run build
```

The project targets Node.js 22.x, matching the runtime used for the verified local build and available on Vercel.

## Deploy to Vercel

### Recommended: Vercel dashboard and Git

1. Put this directory in a GitHub, GitLab, or Bitbucket repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep the detected framework as **Next.js**.
4. Keep the project root as the repository root.
5. Keep the standard commands detected from `package.json` (`npm ci`/install and `npm run build`). No `vercel.json` override is required.
6. Add the environment variables described below.
7. Deploy a Preview first and verify it.
8. Add `numerosemanas.es` and `www.numerosemanas.es` under **Project → Settings → Domains**. Make the apex domain primary and redirect `www` to it.
9. Enable production indexing only when the custom domain is ready, then redeploy Production.

Vercel automatically creates deployments from the production branch and preview deployments from other branches.

### Alternative: Vercel CLI

The CLI requires an interactive Vercel login:

```bash
npm install --global vercel
vercel login
vercel link
vercel
```

The first `vercel` deployment is a Preview. After configuring and checking the project, deploy Production with:

```bash
vercel --prod
```

## Environment variables

Configure values under **Vercel Project → Settings → Environment Variables**. Environment changes apply only to new deployments, so redeploy afterward.

### Recommended for protected previews

| Variable | Production | Preview | Purpose |
|---|---|---|---|
| `STAGING_BASIC_AUTH` | Leave empty | `username:strong-password` | Adds HTTP Basic Auth to publicly reachable previews |

### Required for the contact form

| Variable | Example/purpose |
|---|---|
| `RESEND_API_KEY` | Secret API key from Resend |
| `CONTACT_TO_EMAIL` | Address that receives contact messages |
| `RESEND_FROM_EMAIL` | Verified sender, for example `NumeroSemanas <web@numerosemanas.es>` |

Without these values the site still deploys, but the contact form cannot send messages.

### Optional analytics and social profiles

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_GA_ID` | GA4 measurement ID such as `G-XXXXXXXXXX` |
| `NEXT_PUBLIC_CLARITY_ID` | Microsoft Clarity project ID |
| `NEXT_PUBLIC_SOCIAL_FACEBOOK` | Full official Facebook profile URL |
| `NEXT_PUBLIC_SOCIAL_PINTEREST` | Full official Pinterest profile URL |
| `NEXT_PUBLIC_SOCIAL_BLUESKY` | Full official Bluesky profile URL |

GA4 and Clarity load only after analytics consent. Variables prefixed with `NEXT_PUBLIC_` are intentionally visible to the browser and must not contain secrets.

## Domain and SEO launch checklist

After the custom domain is connected, verify:

```text
https://numerosemanas.es/
https://numerosemanas.es/robots.txt
https://numerosemanas.es/sitemap.xml
https://www.numerosemanas.es/
```

Expected behavior:

- The homepage returns HTTP 200.
- `robots.txt` contains `Allow: /` and the production sitemap URL.
- The sitemap contains canonical `https://numerosemanas.es/...` URLs.
- `www` redirects to `https://numerosemanas.es` in one permanent hop.
- Preview deployments that should not be public are protected with `STAGING_BASIC_AUTH`.

Then add `https://numerosemanas.es/sitemap.xml` in Google Search Console and test the homepage, one week-list page, one calendar page, and one city page with URL Inspection.

## Post-deployment checks

Run the repository audits against the live domain:

```bash
BASE_URL=https://numerosemanas.es npm run check:seo
BASE_URL=https://numerosemanas.es npm run check:crawl
BASE_URL=https://numerosemanas.es npm run check:depth
BASE_URL=https://numerosemanas.es npm run check:links
BASE_URL=https://numerosemanas.es npm run check:images
```

Also verify the contact form, PDF/iCalendar downloads, cookie consent, GA4 Realtime/DebugView, and mobile/desktop PageSpeed Insights.

## Related websites and task rules

These projects share the week-number, calendar, and date-tool niche. Before defining or carrying out a task, identify the target project and use its language. Similar features must still use each site's own calendar data, holidays, branding, and URLs.

| Project | Website | WSL project path | Required website language |
| --- | --- | --- | --- |
| Weeknr.date | [weeknr.date](https://weeknr.date) | `/home/link2dawood/projects/weeknr-date` | Dutch only (`nl`) |
| NumeroSemanas | [numerosemanas.es](https://numerosemanas.es) | `/home/link2dawood/projects/numero-semanas` | Spanish only (`es`) |
| Viikkonro / Viikko Nro | [viikkonro.fi](https://viikkonro.fi) | `/home/link2dawood/projects/Viikkonro` | Finnish only (`fi`) |

Windows paths for the same projects:

```text
Weeknr.date:   \\wsl.localhost\Ubuntu-24.04\home\link2dawood\projects\weeknr-date
NumeroSemanas: \\wsl.localhost\Ubuntu-24.04\home\link2dawood\projects\numero-semanas
Viikkonro:     \\wsl.localhost\Ubuntu-24.04\home\link2dawood\projects\Viikkonro
```

The matching machine-readable project registry and task record are in [`config.env`](config.env). This is a non-secret reference file for contributors and agents; Vite does not load it automatically. Runtime environment values still belong in `.env.local` or the deployment environment.

## Shared pending-work workflow

The project-wide instructions are in [`AGENTS.md`](AGENTS.md). For every task, inspect the equivalent work in **all three websites** and their relevant files. Record evidence of whether each is pending, completed, not applicable, blocked, or not checked. Complete the work in every applicable project where it is pending; if all three are pending, complete it in all three. This is the standing authorization unless the user explicitly limits a task's scope.

Use Weeknr.date's Dutch, NumeroSemanas' Spanish, and Viikkonro's Finnish. Update each affected project's relevant files and validate its implementation. Append matching task records to that project's README and `config.env`. Every final report must state each site's starting/final status, files checked or changed, validation results, and remaining work or blockers. See [`AGENTS.md`](AGENTS.md) for the full rule and the report template.

### Shared workflow task log

| Task ID | Date | Target project | Website language | Scope | Status | Validation / outcome |
| --- | --- | --- | --- | --- | --- | --- |
| CROSS_PROJECT_PENDING_20261224 | 2026-12-24 | NumeroSemanas | es | Define and synchronize the pending-work check, completion rule, and per-project reporting across all three websites. | Complete | Policy copies, instruction links, language mapping, matching task records, and diff whitespace checked in all three projects; documentation-only changes. |
| CLAUDE_RULE_20261224 | 2026-12-24 | NumeroSemanas | es | Put the full mandatory cross-project pending-work rule, language mapping, paths, and reporting requirements at the top of CLAUDE.md in all three projects. | Complete | Identical full rule verified at CLAUDE.md line 3 in all three projects; language mapping, task-record consistency, config syntax, and diff whitespace checks passed. |
| WEEK_HOLIDAY_LINKS_20261224 | 2026-12-24 | NumeroSemanas | es | Enlazar los festivos de las paginas semanales con su propia pagina. | complete | Corrected 2026-12-26: the earlier not_applicable status was wrong, because per-holiday pages exist for 2025 to 2028. Merged as PR 3 on 2026-12-26: week pages link each national holiday to its page, and pages for Sunday holidays name the substitute Monday. 136 tests and CI passed; live weeks 1, 12 and 33 of 2027 and week 45 of 2026 checked. |
| LOW_CTR_TITLES_20261224 | 2026-12-24 | NumeroSemanas | es | Reescribir titulos y descripciones de las paginas de semanas en un anio, dias laborables y Carnaval. | blocked | Not checked for low CTR: the Search Console plan covers only viikkonro.fi and no property swap is available before 2026-12-28. The weeks-in-year and working-days pages exist; there is no Carnaval page; titles were not changed without performance data. |
| MOON_PAGES_10Y_20261226 | 2026-12-26 | NumeroSemanas | es | Paginas de fases lunares para los proximos diez anios, con contenido, enlaces internos y schema, sin noindex en paginas de contenido. | complete | Starting status pending. Pages for 2027 to 2036 merged as PR 1 on 2026-12-26 and live in the sitemap. Wrong quarter moon times were corrected in PR 2 (see MOON_ACCURACY_20261226). Owner decision: the noindex on old-year pages stays. |
| WEEK_OBSERVANCE_LINKS_20261226 | 2026-12-26 | NumeroSemanas | es | Incluir las conmemoraciones con pagina propia en las paginas semanales. | not_applicable | There are no per-observance pages. No code changed. |
| NEW_YEAR_HORIZON_20261224 | 2026-12-24 | NumeroSemanas | es | Cambio de año: comprobar pruebas y rango de años desde el 1 de enero de 2027. | complete | Starting status pending. Passed on 2026-12-26 with the clock at 2027-01-01 and 2027-01-04: 136 tests and the production build, home page on week 53 and then week 1, 2029 pages load, 529 sitemap URLs checked with no noindex. Two redirecting sitemap URLs were found (see FONTS_SITEMAP_20261226). |
| LOPPIAINEN_2027_20261224 | 2026-12-24 | NumeroSemanas | es | Reyes 2027: título y días libres. | not_checked | /festivos/2027/reyes exists; its title and content were not reviewed. The Search Console plan covers only viikkonro.fi until a property swap is available on 2026-12-28. |
| FLAG_DAYS_20261224 | 2026-12-24 | NumeroSemanas | es | Días de bandera: horarios, contexto y próximo día. | not_applicable | No flag-day page in the live sitemap. |
| GSC_REVIEW_20261226 | 2026-12-26 | NumeroSemanas | es | Revisión de Search Console y tareas de fin de año. | blocked | The Search Console plan covers only viikkonro.fi until a property swap is available on 2026-12-28. |
| LEAVE_LINKS_20261226 | 2026-12-26 | NumeroSemanas | es | Enlaces internos a /calculadora-vacaciones desde calendarios, años y semanas de verano. | complete | Starting status pending. Merged as PR 3 on 2026-12-26. Links go to /planificador-vacaciones, because /calculadora-vacaciones is a text page without a calculator. Live /calendario/2027 and weeks 30 and 33 of 2027 link to it; week 40 does not, as intended. |
| MOON_ACCURACY_20261226 | 2026-12-26 | NumeroSemanas | es | Corregir las fechas de los cuartos lunares y las horas de las fases (PR 2). | complete | Starting status pending. Merged as PR 2 on 2026-12-26. Quarter moons used the new-moon terms and were up to about 5.5 hours off: 34 of 247 quarter dates in 2027 to 2036 and 3 in 2026 were wrong. 133 tests and CI passed; tests compare 12 phases with NASA. All 494 live times for 2027 to 2036 match the corrected calculation. |
| BREADCRUMB_SCHEMA_20261226 | 2026-12-26 | NumeroSemanas | es | Schema de migas de pan en las páginas generadas. | not_applicable | No change needed: live week, calendar, year, holiday and moon pages for 2027 carry BreadcrumbList. |
| FONTS_SITEMAP_20261226 | 2026-12-26 | NumeroSemanas | es | Fuentes alojadas en el repositorio y sitemap sin direcciones que redirigen. | complete | Starting status pending. Merged as PR 5 on 2026-12-26: the fonts moved into src/app/fonts, because downloading them made CI builds fail at random; /festivos-2026 and /festivos-2027 left the sitemap; eight internal links now go straight to /festivos/{year}. 139 tests, build and CI passed; fonts and page heights match the live site. |
| YEAR_PAGES_2035_20261226 | 2026-12-26 | NumeroSemanas | es | Festivos, puentes, cambio de hora, días laborables, semanas y calendarios de cada año hasta 2035. | complete | Starting status pending. National holiday, week, week-list and calendar pages now run to 2035, and bridge days, clock changes and working days have one page per year from 2027 to 2035. The sitemap goes from 473 to 953 URLs. Years the BOE has not published are marked as calculated. Regional calendars stop at 2028, because each community sets its days every year. Mondays that are a holiday only in some communities no longer reduce national working days. Tests and the build passed. Merged as PR 6 on 2026-12-26 and live with 953 sitemap URLs. A follow-up pull request corrects week pages, the calendar count and two planners, which still counted those Mondays. |
| LAYOUT_SHIFT_20261226 | 2026-12-27 | NumeroSemanas | es | Saltos de diseño (CLS) durante la carga, sobre todo en el calendario de escritorio. | complete | Starting status pending: /calendario/2027 scored up to 0.14 on desktop, because late web fonts re-wrapped the toolbar above the calendar. Fixed on 2026-12-27: both fonts use display optional. On a throttled profile with ads blocked, the largest shift on six page types is 0.000. 146 tests and the build passed. |
| MARKDOWN_FOR_AGENTS_20270101 | 2027-01-01 | NumeroSemanas | es | Markdown for Agents: devolver respuestas en markdown cuando los agentes lo soliciten con Accept: text/markdown. | complete | Requests with Accept: text/markdown are rewritten to /api/markdown/[...path] which converts HTML to markdown with YAML frontmatter. Response uses Content-Type: text/markdown; charset=utf-8 and Vary: Accept. Build and lint passed. Weeknr.date and Viikkonro not accessible from current environment. |
| SEARCH_FOR_AGENTS_20270101 | 2027-01-01 | NumeroSemanas | es | Search for Agents: endpoint de búsqueda en /.well-known/search?q={query} que devuelve resultados en markdown. | complete | Added /.well-known/search endpoint returning markdown with Accept-Query header. Search index covers 400+ pages. Agent discovery meta tags added to layout and markdown frontmatter. Build and lint passed. Weeknr.date and Viikkonro not accessible. |
| API_CATALOG_20270101 | 2027-01-01 | NumeroSemanas | es | API Catalog RFC 9727: endpoint /.well-known/api-catalog con linkset+json para descubrimiento automático de APIs. | complete | Added /.well-known/api-catalog returning application/linkset+json per RFC 9727. Created OpenAPI 3.1 specs for semana and festivos APIs at /.well-known/openapi/. Build passed. Weeknr.date and Viikkonro not accessible. |
| OAUTH_DISCOVERY_20270101 | 2027-01-01 | NumeroSemanas | es | OAuth/OIDC discovery metadata para autenticación de agentes en APIs protegidas. | not_applicable | All site APIs are public and open (semana, festivos, pdf, ics, search). No protected APIs require authentication. OAuth discovery is for sites with protected APIs. |
| OAUTH_PROTECTED_RESOURCE_20270101 | 2027-01-01 | NumeroSemanas | es | OAuth Protected Resource Metadata para que agentes descubran cómo autenticarse. | not_applicable | All site APIs are public and open. No protected resources exist. RFC 9728 metadata is for protected APIs requiring authentication. |
| AUTH_MD_20270101 | 2027-01-01 | NumeroSemanas | es | Auth.md metadata para registro de agentes y autenticación. | not_applicable | Auth.md requires OAuth endpoints for agent registration. All site APIs are public and open with no authentication. |
| MCP_SERVER_CARD_20270101 | 2027-01-01 | NumeroSemanas | es | MCP Server Card (SEP-2127) para descubrimiento de servidores MCP por agentes. | not_applicable | Site has REST APIs (JSON over HTTP), not MCP servers. No MCP protocol implementation exists. |
| AGENT_SKILLS_INDEX_20270101 | 2027-01-01 | NumeroSemanas | es | Agent Skills discovery index (RFC v0.2.0) en /.well-known/agent-skills/index.json. | complete | Created index.json with $schema and 3 skills: week-number-api, holidays-api, site-search. Each has SKILL.md with SHA-256 digest. Build passed. |
| WEBMCP_20270101 | 2027-01-01 | NumeroSemanas | es | WebMCP: exponer herramientas del sitio a agentes AI via browser toolManager/modelContext. | complete | Created WebMCPTools client component registering 3 tools: getWeekNumber, getHolidays, searchSite. Uses AbortController for cleanup. Build passed. |
| ARD_MANIFEST_20270101 | 2027-01-01 | NumeroSemanas | es | ARD (Agentic Resource Discovery) manifest en /.well-known/ai-catalog.json. | complete | Created dynamic route with specVersion, host, 7 entries with URN identifiers and representativeQueries. CORS and Link header. Build passed. |
| POPPY_20270101 | 2027-01-01 | NumeroSemanas | es | Personal Agent Protocol (Poppy) discovery manifest en /.well-known/poppy.json. | complete | Created poppy.json with protocol_version 1.0, organization, apis (3 endpoints), and web sections. Signed-out session. Build passed. |
