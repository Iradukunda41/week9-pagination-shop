import { getErrorMessage } from "../api/client"

export function ErrorState({ error, onRetry }) {
  return (
    <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-800">
      <p className="font-medium">We could not load the products.</p>
      <p className="mt-1 text-sm">{getErrorMessage(error)}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-3 rounded-lg bg-red-700 px-3 py-1.5 text-sm text-white hover:bg-red-800"
        >
          Try again
        </button>
      )}
    </div>
  )
}
