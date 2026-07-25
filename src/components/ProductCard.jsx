// Tek ürün kartı — koyu havacılık teması, brand vurgu.
// Ürün fotoğrafı henüz yoksa temalı bir placeholder gösterir.
export default function ProductCard({ product }) {
  return (
    <article className="group overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:ring-brand/40">
      {/* Görsel alanı */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          // Placeholder — uçak silüeti
          <div className="grid h-full w-full place-items-center">
            <svg viewBox="0 0 24 24" className="h-16 w-16 text-slate-300" fill="currentColor">
              <path d="M12 2 13 9l8 4-8-1-1 8-1-8-8 1 8-4 1-7Z" />
            </svg>
          </div>
        )}
        {/* Kategori rozeti */}
        <span className="absolute left-3 top-3 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
          {product.category}
        </span>
      </div>

      {/* İçerik */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-slate-900">{product.name}</h3>
        <p className="mt-1 text-xs font-medium uppercase tracking-wide text-brand">
          {product.material}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          {product.description}
        </p>
        <button
          type="button"
          className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-slate-900 transition-colors hover:text-brand"
        >
          İncele
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}
