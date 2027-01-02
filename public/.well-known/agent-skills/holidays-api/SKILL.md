# Spanish Holidays API

Get the list of national holidays in Spain for any year.

## Endpoint

```
GET https://www.numerosemanas.es/api/v1/festivos?year={YYYY}
```

## Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| year | integer | Yes | Year between 2020 and 2035 |

## Response

```json
{
  "year": 2027,
  "festivos": [
    {
      "date": "2027-01-01",
      "name": "Año Nuevo",
      "scope": "national",
      "type": "day_off"
    },
    {
      "date": "2027-01-06",
      "name": "Epifanía del Señor",
      "scope": "national",
      "type": "day_off"
    }
  ]
}
```

## Fields

- **year**: The requested year
- **festivos**: Array of holidays
  - **date**: Holiday date in ISO 8601 format
  - **name**: Holiday name in Spanish
  - **scope**: "national", "regional", or "local"
  - **type**: "day_off" or "observance"

## Example

```bash
curl "https://www.numerosemanas.es/api/v1/festivos?year=2027"
```

## Notes

- Returns official Spanish national holidays from BOE publications
- Years 2027+ use projected dates based on fixed and Easter-dependent rules
- Regional holidays are available via the website pages
