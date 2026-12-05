export function ProductGrid({ products }) {
  return (
    <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {products.map((p) => (
        <li key={p.id} className="rounded-xl border border-stone-200 bg-white p-3">
          <img
            src={p.thumbnail}
            alt=""
            loading="lazy"
            className="aspect-square w-full rounded-lg bg-stone-100 object-contain"
          />
          <h3 className="mt-3 line-clamp-1 font-medium">{p.title}</h3>
          <p className="text-sm text-stone-600">
            ${p.price} · {p.category}
          </p>
        </li>
      ))}
    </ul>
  )
}
