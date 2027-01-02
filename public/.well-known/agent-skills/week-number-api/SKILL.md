# Week Number API

Get the ISO 8601 week number for any date.

## Endpoint

```
GET https://www.numerosemanas.es/api/v1/semana?fecha={YYYY-MM-DD}
```

## Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| fecha | string | Yes | Date in ISO 8601 format (YYYY-MM-DD) |

## Response

```json
{
  "fecha": "2027-01-01",
  "semana": 53,
  "anio": 2026,
  "sistema": "ISO 8601"
}
```

## Fields

- **fecha**: The input date
- **semana**: ISO 8601 week number (1-53)
- **anio**: ISO week year (may differ from calendar year)
- **sistema**: Week numbering system used

## Example

```bash
curl "https://www.numerosemanas.es/api/v1/semana?fecha=2027-01-01"
```

## Notes

- Week 1 is the week containing the first Thursday of the year
- Dates in early January may belong to week 52/53 of the previous year
- Dates in late December may belong to week 1 of the next year
