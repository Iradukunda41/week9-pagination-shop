import { useInfiniteProducts } from "../features/products/queries"
import { ProductGrid } from "../components/ProductGrid"
import { ProductGridSkeleton } from "../components/Skeleton"
import { ErrorState } from "../components/ErrorState"

export default function LoadMorePage() {
  const { data, status, error, refetch, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteProducts()

  if (status === "pending") return <ProductGridSkeleton />
  if (status === "error") return <ErrorState error={error} onRetry={refetch} />

  const products = data.pages.flatMap((p) => p.products) // pages -> one flat list
  const total = data.pages[0].total

  return (
    <section>
      <h2 className="text-lg font-semibold">
        Loaded {products.length} of {total}
      </h2>

      <div className="mt-4">
        <ProductGrid products={products} />
      </div>

      <div className="mt-6 text-center">
        {hasNextPage ? (
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="rounded-lg bg-emerald-700 px-5 py-2 text-white hover:bg-emerald-800 disabled:opacity-60"
          >
            {isFetchingNextPage ? "Loading…" : "Load more"}
          </button>
        ) : (
          <p className="text-stone-600">You have seen all {products.length} products.</p>
        )}
      </div>
    </section>
  )
}
