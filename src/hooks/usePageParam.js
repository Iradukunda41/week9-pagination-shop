import { useEffect, useState } from "react"

const readPage = () => Math.max(1, Number(new URLSearchParams(location.search).get("page")) || 1)

// Keeps ?page=N in the URL so Back, refresh and shared links work.
export function usePageParam() {
  const [page, setPageState] = useState(readPage)

  const setPage = (p) => {
    setPageState(p)
    const url = new URL(location.href)
    url.searchParams.set("page", p)
    history.pushState(null, "", url) // pushState: the Back button returns to the previous page
  }

  useEffect(() => {
    const onPop = () => setPageState(readPage())
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [])

  return [page, setPage]
}
