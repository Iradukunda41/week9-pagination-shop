// Returns e.g. [1, "…", 4, 5, 6, "…", 17]
export function getPageNumbers(current, total) {
  const pages = new Set([1, total, current - 1, current, current + 1])
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b)
  const result = []
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) result.push("…")
    result.push(p)
  })
  return result
}

function PageButton({ className = "", ...props }) {
  return (
    <button
      {...props}
      className={`min-w-10 rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${className}`}
    />
  )
}

export function Pagination({ page, totalPages, onPageChange, disabled }) {
  if (totalPages <= 1) return null

  return (
    <nav aria-label="Pagination" className="mt-6 flex flex-wrap items-center justify-center gap-1">
      <PageButton
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1 || disabled}
        aria-label="Previous page"
      >
        ‹
      </PageButton>

      {getPageNumbers(page, totalPages).map((p, i) =>
        p === "…" ? (
          <span key={`gap-${i}`} className="px-2 text-stone-400">
            …
          </span>
        ) : (
          <PageButton
            key={p}
            onClick={() => onPageChange(p)}
            disabled={disabled}
            aria-current={p === page ? "page" : undefined}
            aria-label={`Page ${p}`}
            className={p === page ? "!border-emerald-700 !bg-emerald-700 text-white hover:!bg-emerald-700" : ""}
          >
            {p}
          </PageButton>
        ),
      )}

      <PageButton
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages || disabled}
        aria-label="Next page"
      >
        ›
      </PageButton>
    </nav>
  )
}
