import { useProducts } from "../hooks/useProducts";
import ProductCard from "./ProductCard";

// Ürünler bölümü — hero'nun altında, koyu havacılık teması.
export default function Products() {
  const { products, loading, error } = useProducts();

  return (
    <section id="urunler" className="bg-[#E5E4E2] py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Başlık */}
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-brand">
            Ürünler
          </p>
          <h2 className="text-4xl font-bold text-slate-900 md:text-5xl">
            F-16'ya Özel 3D Baskılar
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Ölçek modellerden kişiye özel filo replikalarına — her parça yüksek
            detayla üretilir.
          </p>
        </div>

        {/* Durumlar */}
        {loading && (
          <p className="mt-16 text-center text-slate-500">Ürünler yükleniyor…</p>
        )}
        {error && (
          <p className="mt-16 text-center text-red-400">
            Ürünler yüklenemedi: {error.message}
          </p>
        )}

        {/* Grid */}
        {!loading && !error && (
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
