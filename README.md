# week9-pagination-shop

Week 9 Day 4 classwork: three ways to browse the same DummyJSON products.

## Run it
```bash
npm install
npm run dev
```

## Stack
React 19 · Vite · Tailwind v4 · Axios · TanStack Query v5 · DummyJSON API

## Structure
```
src/
  api/                  client.js, products.js (limit + skip)
  features/products/    queries.js (key factory, useProductsPage, useInfiniteProducts)
  hooks/                usePageParam.js, useInView.js
  components/           Pagination, ProductGrid, Skeleton, ErrorState
  pages/                NumberedPage, LoadMorePage, InfiniteScrollPage
NOTES.md                phone-size comparison
```
