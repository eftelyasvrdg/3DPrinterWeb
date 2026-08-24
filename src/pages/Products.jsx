import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductFilterBar from "../components/ProductFilterBar";
import ProductGridCard from "../components/ProductGridCard";
import { useProducts } from "../hooks/useProducts";
// Fiyat aralıkları ve sıralama seçenekleri — Header'daki mega menü de aynı
// listeyi kullandığı için ortak dosyada duruyor.
import { PRICE_RANGES, SORT_OPTIONS } from "../data/filters";

const INITIAL_FILTERS = { cats: [], colors: [], priceId: null, sort: "onerilen" };

// Ürünler sayfası — açık zeminli, üstte sabit filtre çubuğu + temiz kart ızgarası.
export default function ProductsPage() {
  const { products, loading, error } = useProducts();
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  // Görünüm yoğunluğu: "comfortable" (4'lü) veya "compact" (8'li)
  const [view, setView] = useState("comfortable");

  // Header'daki mega menüden gelen linkler (?kategori=… &renk=… &fiyat=…
  // &sirala=…) sayfaya açılırken filtrelere uygulanır.
  const [searchParams] = useSearchParams();
  useEffect(() => {
    const kategori = searchParams.get("kategori");
    const renk = searchParams.get("renk");
    const fiyat = searchParams.get("fiyat");
    const sirala = searchParams.get("sirala");
    setFilters({
      cats: kategori ? [kategori] : [],
      colors: renk ? [renk] : [],
      priceId: PRICE_RANGES.some((r) => r.id === fiyat) ? fiyat : null,
      sort: SORT_OPTIONS.some((s) => s.id === sirala) ? sirala : "onerilen",
    });
  }, [searchParams]);

  // Filtre seçenekleri veriden türetilir (backend değişse de otomatik güncel)
  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category))],
    [products],
  );
  const colorOptions = useMemo(() => {
    const m = new Map();
    products.forEach((p) =>
      (p.colors ?? []).forEach((c) => {
        if (!m.has(c.name)) m.set(c.name, c.hex);
      }),
    );
    return [...m].map(([name, hex]) => ({ name, hex }));
  }, [products]);

  // Filtreleme + sıralama
  const filtered = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === filters.priceId);
    let list = products.filter((p) => {
      if (filters.cats.length && !filters.cats.includes(p.category)) return false;
      if (
        filters.colors.length &&
        !(p.colors ?? []).some((c) => filters.colors.includes(c.name))
      )
        return false;
      if (range) {
        if (range.min != null && p.price < range.min) return false;
        if (range.max != null && p.price > range.max) return false;
      }
      return true;
    });

    switch (filters.sort) {
      case "fiyat-artan":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "fiyat-azalan":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "yeniler":
        list = [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        break;
    }
    return list;
  }, [products, filters]);

  return (
    <div className="min-h-screen bg-white font-franklin">
      {/* Açık (beyaz) zemin → Header yazıları siyah (light varyant) */}
      <Header light />

      <main className="pb-24 pt-32">
        {/* Başlık + filtre — hizalı iç kapsayıcı */}
        <div className="mx-auto max-w-7xl px-6">
          {/* Minimal başlık — sadece büyük harflerle ÜRÜNLER */}
          <h1 className="text-3xl font-bold uppercase tracking-tight text-slate-900 md:text-4xl">
            Ürünler
          </h1>

          {/* Filtre çubuğu — sabit (sticky), çizgisiz */}
          <div className="sticky top-4 z-10 mt-6 bg-white/95 backdrop-blur">
            {!loading && !error && (
              <ProductFilterBar
                filters={filters}
                onChange={setFilters}
                categories={categories}
                colorOptions={colorOptions}
                priceRanges={PRICE_RANGES}
                sortOptions={SORT_OPTIONS}
                resultCount={filtered.length}
                view={view}
                onViewChange={setView}
              />
            )}
          </div>
        </div>

        {/* Durumlar */}
        {loading && (
          <p className="mt-24 text-center text-slate-500">Ürünler yükleniyor…</p>
        )}
        {error && (
          <p className="mt-24 text-center text-red-500">
            Ürünler yüklenemedi: {error.message}
          </p>
        )}

        {/* Boş sonuç */}
        {!loading && !error && filtered.length === 0 && (
          <div className="mt-24 text-center">
            <p className="text-slate-500">
              Seçtiğin filtrelere uygun ürün bulunamadı.
            </p>
            <button
              type="button"
              onClick={() => setFilters(INITIAL_FILTERS)}
              className="mt-4 text-sm font-semibold text-brand hover:underline"
            >
              Filtreleri temizle
            </button>
          </div>
        )}

        {/* Izgara — kenardan kenara, keskin, minimal boşluklu */}
        {!loading && !error && filtered.length > 0 && (
          <motion.div
            layout
            className={
              "mt-6 grid gap-x-1 gap-y-8 " +
              (view === "compact"
                ? "grid-cols-3 lg:grid-cols-8"
                : "grid-cols-2 lg:grid-cols-4")
            }
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProductGridCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}
