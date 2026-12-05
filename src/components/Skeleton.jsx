export function ProductGridSkeleton({ count = 12 }) {
  return (
    <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-busy="true" aria-label="Loading products">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="animate-pulse rounded-xl border border-stone-200 bg-white p-3">
          <div className="aspect-square rounded-lg bg-stone-200" />
          <div className="mt-3 h-4 w-3/4 rounded bg-stone-200" />
          <div className="mt-2 h-4 w-1/3 rounded bg-stone-200" />
        </li>
      ))}
    </ul>
  )
}
