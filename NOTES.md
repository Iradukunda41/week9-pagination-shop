# Week 9 Day 4 — Three ways to browse 194 products

## What I built
- **Numbered:** 12 per page, `keepPreviousData`, Pagination with ellipses, "Showing X–Y of Z", page in the URL, scroll to top, prefetch next page
- **Load more:** `useInfiniteQuery` + button, "Loaded 36 of 194"
- **Infinite scroll:** `useInView` sentinel, live region, fallback "Load more" button

## Devtools check
- Numbered: after visiting pages 1, 2, 3 I see ___ cache entries under `["products", "list", { page }]`
- Prefetch: when I click Next, the next page appears ___ (instantly / after loading)

## Compare (test each one on a phone-sized screen)
| Pattern | One advantage I noticed | One problem I noticed |
|---|---|---|
| Numbered | ___ | ___ |
| Load more | ___ | ___ |
| Infinite scroll | ___ | ___ |

## Which would I choose for a real shop, and why? (2–3 sentences)
___
