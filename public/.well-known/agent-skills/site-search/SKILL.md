# Site Search

Search for content across the entire NumeroSemanas website.

## Endpoint

```
GET https://www.numerosemanas.es/.well-known/search?q={query}
```

## Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| q | string | Yes | URL-encoded search query |

## Response

Returns `text/markdown` with search results including:
- Title and link to each matching page
- Description of the content
- Category and relevance score

## Response Headers

- `Content-Type: text/markdown; charset=utf-8`
- `Accept-Query: q`

## Example

```bash
curl "https://www.numerosemanas.es/.well-known/search?q=festivos%202027"
```

## Searchable Content

- Week pages (semana 1-53 for years 2020-2035)
- Calendar pages for each year
- National and regional holiday pages
- Working days, bridge days, clock changes
- Moon phases calendars
- Date calculators and planners
- Countdown pages

## Notes

- Results are sorted by relevance score
- Returns up to 15 results per query
- Supports year-specific queries (e.g., "festivos 2027")
- Supports week number queries (e.g., "semana 12")
