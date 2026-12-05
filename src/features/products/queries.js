import { keepPreviousData, queryOptions, useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { fetchProducts } from "../../api/products"

export const PAGE_SIZE = 12

export const productKeys = {
  all: ["products"],
  lists: () => [...productKeys.all, "list"],
  page: (page) => [...productKeys.lists(), { page }], // numbered: one cache entry per page
  infinite: () => [...productKeys.all, "infinite"], // load more + infinite scroll
}

// Shared options so useQuery and prefetchQuery use exactly the same key + fn.
export const pageQuery = (page) =>
  queryOptions({
    queryKey: productKeys.page(page),
    queryFn: ({ signal }) => fetchProducts({ limit: PAGE_SIZE, skip: (page - 1) * PAGE_SIZE, signal }),
  })

// 1) Numbered pagination. Keep the old page visible while the new one loads.
export const useProductsPage = (page) =>
  useQuery({ ...pageQuery(page), placeholderData: keepPreviousData })

// 2) + 3) Load more / infinite scroll
export const useInfiniteProducts = () =>
  useInfiniteQuery({
    queryKey: productKeys.infinite(),
    queryFn: ({ pageParam, signal }) => fetchProducts({ limit: PAGE_SIZE, skip: pageParam, signal }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const next = lastPage.skip + lastPage.limit
      return next < lastPage.total ? next : undefined // undefined = no more pages
    },
  })
