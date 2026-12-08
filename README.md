# Dental Point — Bilqas

A one-page site for a dental clinic in Bilqas, Egypt. Arabic, RTL, mobile-first.

Static demo build: no framework, no build step, no external requests. Everything the page needs (fonts, map, icons) ships in this folder, so it renders the same offline and loads fast on a slow phone.

## Structure

```
index.html              the whole page
assets/css/style.css    one stylesheet, mobile-first, palette in CSS variables
assets/js/site.js       ~90 lines: sticky header, scroll reveals, "open now" state
assets/fonts/           Cairo (variable) + IBM Plex Sans Arabic, self-hosted woff2
assets/map-bilqas.jpg   static OpenStreetMap render, credited in the page
assets/favicon.svg
```

## Run locally

```bash
python3 -m http.server 8000
```

Or just open `index.html` — no server needed.

## Deploy

GitHub Pages: branch `main`, folder `/` (root). No Actions, no build output.

## Notes on the implementation

- **Type.** Arabic webfonts are subset to Arabic + Latin and self-hosted, so there is no Google Fonts request and no layout shift from a late font swap.
- **Hours.** `site.js` reads the clinic's hours and computes an open/closed state in `Africa/Cairo`, then highlights today's row. Without JS the badge stays hidden and the table still reads fine.
- **Map.** Google's `output=embed` endpoint returns a 301 and refuses framing, so the map is a static OpenStreetMap render with the required attribution, plus a button that opens the exact address in Google Maps.
- **Indexing.** This is an independent demo: `noindex` is set and no structured data is included.
- **No stock imagery.** No photos, no testimonials, no invented numbers. The service icons are inline SVG drawn for this page.

## Editing content

| What | Where |
| --- | --- |
| Phone number | `tel:+201023344750` and `https://wa.me/201023344750` links in `index.html` |
| Opening hours | hours table in `#visit`, plus the `HOURS` map at the top of `assets/js/site.js` |
| Seasonal offer | `#offer` section — an empty, clearly marked placeholder box |
| Address | hero facts strip, `#about`, `#visit`, footer, and the JSON-LD block |
| Map | `assets/map-bilqas.jpg`, or repoint the Google Maps button |

Tested at 320, 360, 390, 414 and 1440 px wide.
