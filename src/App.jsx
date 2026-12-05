import { useState } from "react"
import NumberedPage from "./pages/NumberedPage"
import LoadMorePage from "./pages/LoadMorePage"
import InfiniteScrollPage from "./pages/InfiniteScrollPage"

const TABS = [
  { id: "numbered", label: "Numbered", Component: NumberedPage },
  { id: "load-more", label: "Load more", Component: LoadMorePage },
  { id: "infinite", label: "Infinite scroll", Component: InfiniteScrollPage },
]

export default function App() {
  const [active, setActive] = useState("numbered")
  const { Component } = TABS.find((t) => t.id === active)

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-semibold">Three ways to browse 194 products</h1>

      <div role="tablist" aria-label="Browsing pattern" className="mt-4 flex gap-2 border-b border-stone-200">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={active === t.id}
            aria-controls="panel"
            onClick={() => setActive(t.id)}
            className={`-mb-px border-b-2 px-4 py-2 text-sm ${
              active === t.id
                ? "border-emerald-700 font-medium text-emerald-800"
                : "border-transparent text-stone-600 hover:text-stone-900"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div id="panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-6">
        <Component />
      </div>
    </main>
  )
}
