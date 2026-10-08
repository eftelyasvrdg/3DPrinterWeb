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
import {
  PRICE_RANGES,
  SORT_OPTIONS,
  INDIRIM_PARAM,
  KATEGORI_PARAM,
  uniqueCategories,
} from "../data/filters";
import { isDiscounted, discountPercent } from "../utils/discount";
import urunlerHeader from "../assets/urunler_anasayfa.jpeg";
import indirimHeader from "../assets/indirim.jpeg";

const INITIAL_FILTERS = {
  cats: [],
  colors: [],
  priceIds: [],
  // onlyDiscount: yalnızca indirimli (oldPrice'ı olan) ürünleri göster
  onlyDiscount: false,
  sort: "onerilen",
};

// Ürünler sayfası — açık zeminli, üstte sabit filtre çubuğu + temiz kart ızgarası.
export default function ProductsPage() {
  const { products, loading, error } = useProducts();
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  // Görünüm yoğunluğu: "comfortable" (4'lü) veya "compact" (8'li)
  const [view, setView] = useState("comfortable");

  // Header'daki mega menüden ve "İndirim" sekmesinden gelen linkler
  // (?kategori=… &renk=… &fiyat=… &sirala=… &indirim=1) sayfaya açılırken
  // filtrelere uygulanır.
  const [searchParams] = useSearchParams();
  const indirimliMod = searchParams.get(INDIRIM_PARAM) === "1";
  useEffect(() => {
    const kategori = searchParams.get(KATEGORI_PARAM);
    const renk = searchParams.get("renk");
    // fiyat birden fazla aralık alabilir: ?fiyat=0-500,500-1500
    const fiyatlar = (searchParams.get("fiyat") ?? "")
      .split(",")
      .filter((id) => PRICE_RANGES.some((r) => r.id === id));
    const sirala = searchParams.get("sirala");
    const indirim = searchParams.get(INDIRIM_PARAM) === "1";
    setFilters({
      cats: kategori ? [kategori] : [],
      colors: renk ? [renk] : [],
      priceIds: fiyatlar,
      onlyDiscount: indirim,
      // İndirim sekmesinden gelindiğinde varsayılan sıralama indirim oranı
      sort: SORT_OPTIONS.some((s) => s.id === sirala)
        ? sirala
        : indirim
          ? "indirim"
          : "onerilen",
    });
  }, [searchParams]);

  // Filtre seçenekleri veriden türetilir (backend değişse de otomatik güncel)
  const categories = useMemo(() => uniqueCategories(products), [products]);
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
    const ranges = PRICE_RANGES.filter((r) => filters.priceIds.includes(r.id));
    const inRange = (price, r) =>
      (r.min == null || price >= r.min) && (r.max == null || price <= r.max);
    let list = products.filter((p) => {
      if (filters.cats.length && !filters.cats.includes(p.category)) return false;
      if (
        filters.colors.length &&
        !(p.colors ?? []).some((c) => filters.colors.includes(c.name))
      )
        return false;
      // Seçilen fiyat aralıklarından en az birine uymalı
      if (ranges.length && !ranges.some((r) => inRange(p.price, r))) return false;
      if (filters.onlyDiscount && !isDiscounted(p)) return false;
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
      case "indirim":
        // En yüksek indirim oranı önce
        list = [...list].sort((a, b) => discountPercent(b) - discountPercent(a));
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

      {/* Üst boşluk = header − duyuru şeridi: body zaten şerit kadar aşağıdan
          başladığı için kalanı verilir — görsel header'a bitişik durur. */}
      <main className="pb-24 pt-[calc(var(--header-h)-var(--duyuru-h))]">
        {/* Tam genişlik tanıtım görseli — ana sayfadaki kalem bölümüyle aynı
            ölçü; sabit tek görsel, hover'da değişmez. */}
        <section className="relative h-[calc(100svh-var(--header-h))] min-h-120 w-full overflow-hidden bg-platinum">
          <img
            src={indirimliMod ? indirimHeader : urunlerHeader}
            alt={
              indirimliMod
                ? "İndirimdeki F-16 temalı 3D baskı ürünleri"
                : "F-16 temalı 3D baskı ürünleri"
            }
            className="h-full w-full object-cover"
            fetchpriority="high"
          />
          {/* Başlık görselin üstünde, altta ortada — okunurluk için görselin
              alt kısmına hafif karartma */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-black/50 to-transparent" />
          <h1 className="absolute inset-x-0 bottom-10 text-center text-3xl font-bold uppercase tracking-tight text-white drop-shadow md:text-4xl">
            {indirimliMod ? "İndirim" : "Ürünler"}
          </h1>
        </section>

        {/* Başlık + filtre — hizalı iç kapsayıcı */}
        <div className="mx-auto mt-12 max-w-7xl px-6">
          {/* Filtre çubuğu — sabit (sticky), çizgisiz */}
          <div className="sticky top-4 z-10 bg-white/95 backdrop-blur">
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
              {filters.onlyDiscount
                ? "Şu an bu filtrelere uygun indirimli ürün yok."
                : "Seçtiğin filtrelere uygun ürün bulunamadı."}
            </p>
            <button
              type="button"
              onClick={() =>
                setFilters((f) => ({
                  ...INITIAL_FILTERS,
                  // İndirim sayfasındaysak indirim kipi korunur
                  onlyDiscount: f.onlyDiscount,
                  sort: f.sort,
                }))
              }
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
                ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-8"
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
