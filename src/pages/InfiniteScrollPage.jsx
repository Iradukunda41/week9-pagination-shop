import { useEffect, useRef, useState } from "react"
import { useInfiniteProducts } from "../features/products/queries"
import { useInView } from "../hooks/useInView"
import { ProductGrid } from "../components/ProductGrid"
import { ProductGridSkeleton } from "../components/Skeleton"
import { ErrorState } from "../components/ErrorState"

// Defined outside the component so it is not a new object every render.
const OBSERVER_OPTIONS = { rootMargin: "400px" } // start loading before the very bottom

export default function InfiniteScrollPage() {
  const { data, status, error, refetch, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteProducts()

  const [sentinelRef, inView] = useInView(OBSERVER_OPTIONS)
  const [announcement, setAnnouncement] = useState("")
  const prevCount = useRef(0)

  const products = data ? data.pages.flatMap((p) => p.products) : []
  const total = data?.pages[0].total ?? 0

  // Load the next page when the sentinel is visible.
  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) fetchNextPage()
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage])

  // Live region: tell screen reader users when new items arrive.
  useEffect(() => {
    const count = products.length
    if (count > prevCount.current && prevCount.current > 0) {
      setAnnouncement(`${count - prevCount.current} more products loaded. ${count} of ${total} shown.`)
    }
    prevCount.current = count
  }, [products.length, total])

  if (status === "pending") return <ProductGridSkeleton />
  if (status === "error") return <ErrorState error={error} onRetry={refetch} />

  return (
    <section>
      <h2 className="text-lg font-semibold">
        Showing {products.length} of {total}
      </h2>

      <div className="mt-4">
        <ProductGrid products={products} />
      </div>

      {/* Invisible sentinel: when it scrolls into view, the next page loads */}
      <div ref={sentinelRef} aria-hidden="true" />

      <div className="mt-6 text-center">
        {isFetchingNextPage && <p className="text-stone-600">Loading more products…</p>}

        {/* Fallback button for keyboard users */}
        {hasNextPage && !isFetchingNextPage && (
          <button
            onClick={() => fetchNextPage()}
            className="rounded-lg border border-stone-300 bg-white px-5 py-2 hover:bg-stone-100"
          >
            Load more
          </button>
        )}

        {!hasNextPage && <p className="text-stone-600">That is everything: {products.length} products.</p>}
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </section>
  )
}
