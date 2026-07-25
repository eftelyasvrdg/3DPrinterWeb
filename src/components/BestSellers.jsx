import { useProducts } from "../hooks/useProducts";

// Çok Satanlar — yalnızca görselin olduğu, yana kaydırılabilen kartlar.
export default function BestSellers() {
  const { products, loading, error } = useProducts();

  return (
    <section id="urunler" className="bg-[#E5E4E2] py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Başlık */}
        <div className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-brand">
            Çok Satanlar
          </p>
          <h2 className="text-4xl font-bold uppercase text-slate-900 md:text-5xl">
            Öne Çıkan Modeller
          </h2>
        </div>

        {loading && <p className="text-slate-500">Yükleniyor…</p>}
        {error && (
          <p className="text-red-500">Ürünler yüklenemedi: {error.message}</p>
        )}

        {/* Kaydırılabilir şerit */}
        {!loading && !error && (
          <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2">
            {products.map((product) => (
              <div
                key={product.id}
                className="w-60 flex-none snap-start sm:w-72 lg:w-80"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 ring-1 ring-slate-200 transition-transform duration-300 hover:scale-[1.03]">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    // Görsel yoksa temalı placeholder (uçak silüeti)
                    <div className="grid h-full w-full place-items-center">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-14 w-14 text-slate-300"
                        fill="currentColor"
                      >
                        <path d="M12 2 13 9l8 4-8-1-1 8-1-8-8 1 8-4 1-7Z" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
