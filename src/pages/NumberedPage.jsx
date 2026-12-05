import { useEffect, useRef } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { PAGE_SIZE, pageQuery, useProductsPage } from "../features/products/queries"
import { usePageParam } from "../hooks/usePageParam"
import { ProductGrid } from "../components/ProductGrid"
import { ProductGridSkeleton } from "../components/Skeleton"
import { ErrorState } from "../components/ErrorState"
import { Pagination } from "../components/Pagination"

export default function NumberedPage() {
  const [page, setPage] = usePageParam()
  const queryClient = useQueryClient()
  const headingRef = useRef(null)
  const prevPage = useRef(page)

  const { data, isPending, isError, error, isFetching, isPlaceholderData, refetch } =
    useProductsPage(page)

  const total = data?.total ?? 0
  const totalPages = Math.ceil(total / PAGE_SIZE)

  // Prefetch the next page so "Next" feels instant.
  useEffect(() => {
    if (page < totalPages) queryClient.prefetchQuery(pageQuery(page + 1))
  }, [page, totalPages, queryClient])

  // On page change: scroll to the top and move focus to the heading (accessibility).
  useEffect(() => {
    if (prevPage.current !== page) {
      prevPage.current = page
      window.scrollTo({ top: 0, behavior: "smooth" })
      headingRef.current?.focus()
    }
  }, [page])

  if (isPending) return <ProductGridSkeleton count={PAGE_SIZE} />
  if (isError) return <ErrorState error={error} onRetry={refetch} />

  const start = (page - 1) * PAGE_SIZE + 1
  const end = Math.min(page * PAGE_SIZE, total)

  return (
    <section aria-busy={isFetching}>
      <h2 ref={headingRef} tabIndex={-1} className="text-lg font-semibold outline-none">
        Showing {start}–{end} of {total} products
      </h2>

      <div className={`mt-4 transition-opacity ${isPlaceholderData ? "opacity-60" : ""}`}>
        <ProductGrid products={data.products} />
      </div>

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} disabled={isPlaceholderData} />
    </section>
  )
}
