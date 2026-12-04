import { useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { useCart } from "../context/CartContext";
import { fadeInUp, staggerContainerTight, viewport } from "../motion";
import { getGallery } from "../data/productGallery";
import { formatPrice } from "../utils/price";
import { isDiscounted, discountPercent } from "../utils/discount";
import HoverScrubImage from "./HoverScrubImage";

// Öne çıkan ürünler — en fazla 5 tanesi, bu sırayla gösterilir.
// Buradaki id'ler products.json ile eşleşir; sırayı/ürünleri değiştirmek
// için bu listeyi güncellemek yeterli.
const FEATURED_IDS = [
  "f16-desk-metal", // Pilot Ceketi Kalemlik
  "aim120-amraam", // AIM-120 AMRAAM Füze Modeli
  "f16-cockpit", // Füze Kalem ve Kuyruk Standı (fpen)
  "hellfire-agm114", // AGM-114 Hellfire Füze Modeli
  "f16-keychain", // F-16 Uçuş Kumandası Replikası (joystick)
];

// Çok Satanlar — görsel + ürün bilgisi taşıyan, yana kaydırılabilen kartlar.
export default function BestSellers() {
  const { products, loading, error } = useProducts();
  const { addItem } = useCart();

  // Yalnızca öne çıkan ürünler, FEATURED_IDS sırasıyla (en fazla 5).
  const featured = FEATURED_IDS.map((id) =>
    products.find((p) => p.id === id),
  )
    .filter(Boolean)
    .slice(0, 5);

  // Şeridin referansı — ok butonları bununla yatay kaydırır
  const stripRef = useRef(null);

  // Tek bir ürün kartı kadar (kart genişliği + boşluk) yumuşakça kaydır.
  // Sona gelince başa, başta geriye basılınca sona döner (döngü).
  const kaydir = (yon) => {
    const strip = stripRef.current;
    if (!strip) return;
    const kart = strip.querySelector("article");
    const gap = 20; // gap-5 = 1.25rem
    const adim = kart ? kart.offsetWidth + gap : strip.clientWidth * 0.8;
    const maxKaydirma = strip.scrollWidth - strip.clientWidth;
    const esik = 2; // yuvarlama payı

    if (yon > 0 && strip.scrollLeft >= maxKaydirma - esik) {
      strip.scrollTo({ left: 0, behavior: "smooth" });
    } else if (yon < 0 && strip.scrollLeft <= esik) {
      strip.scrollTo({ left: maxKaydirma, behavior: "smooth" });
    } else {
      strip.scrollBy({ left: yon * adim, behavior: "smooth" });
    }
  };

  return (
    <section id="urunler" className="bg-linear-to-b from-white to-cream py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Başlık — görünüre girince belirir */}
        <motion.div
          className="mb-4 flex items-end justify-between gap-6"
          variants={staggerContainerTight}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.div variants={fadeInUp}>
            <h2 className="text-4xl font-bold uppercase text-slate-900 md:text-5xl">
              Öne Çıkan Modeller
            </h2>
          </motion.div>

          {/* Sağda ince yönlendirme + kaydırma okları */}
          <motion.div
            variants={fadeInUp}
            className="hidden shrink-0 flex-col items-end gap-3 sm:flex"
          >
            {/* Sol/sağ ok butonları — tek tek kaydırır */}
            <div className="flex items-center gap-2">
              {[
                { yon: -1, label: "Önceki ürün", path: "M19 12H5M11 6l-6 6 6 6" },
                { yon: 1, label: "Sonraki ürün", path: "M5 12h14M13 6l6 6-6 6" },
              ].map(({ yon, label, path }) => (
                <motion.button
                  key={label}
                  type="button"
                  onClick={() => kaydir(yon)}
                  aria-label={label}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  className="grid size-11 cursor-pointer place-items-center rounded-full bg-white text-slate-800 shadow-lg shadow-slate-900/10 ring-1 ring-slate-900/10 transition-colors duration-300 hover:bg-slate-50 hover:text-slate-900 hover:ring-slate-900/20"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d={path} />
                  </svg>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {loading && <p className="text-slate-500">Yükleniyor…</p>}
        {error && (
          <p className="text-red-500">Ürünler yüklenemedi: {error.message}</p>
        )}

        {/* Şerit — kenarlarda solma (daha fazla ürün olduğunu belli eder) */}
        {!loading && !error && (
          <div className="relative">
            <motion.div
              ref={stripRef}
              className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 py-5 sm:scroll-px-1 sm:px-1"
              variants={staggerContainerTight}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
            >
              {featured.map((product) => {
                // Renk noktalarında en fazla 3 tanesini göster, kalanı "+N renk" olarak yaz
                const colors = product.colors ?? [];
                const shown = colors.slice(0, 3);
                const rest = colors.length - shown.length;
                const tint = colors[0]?.hex ?? "#40826d";
                // Ürünün tüm galerisi — fareyle sağa doğru gidildikçe görsel değişir
                const gallery = getGallery(product);

                return (
                  <motion.div
                    key={product.id}
                    variants={fadeInUp}
                    className="w-60 flex-none snap-start sm:w-72 lg:w-80"
                  >
                    {/* Ürünler sayfasındaki kart düzeniyle aynı: keskin köşe,
                        portre görsel + altta ad/fiyat/renk (bkz. ProductGridCard) */}
                    <Link to={`/urunler/${product.id}`} className="group block">
                      <article>
                        <div className="relative aspect-2/3 overflow-hidden bg-platinum">
                          {gallery.length > 0 ? (
                            <HoverScrubImage
                              images={gallery}
                              alt={product.name}
                              className="h-full w-full object-cover"
                              touchScrub={false}
                            />
                          ) : (
                            // Görsel yoksa ilk renge göre tonlanmış silüet
                            <div
                              className="grid h-full w-full place-items-center"
                              style={{
                                background: `linear-gradient(135deg, ${tint}1f, ${tint}08)`,
                              }}
                            >
                              <svg
                                viewBox="0 0 24 24"
                                className="h-16 w-16 opacity-30"
                                style={{ color: tint }}
                                fill="currentColor"
                                aria-hidden="true"
                              >
                                <path d="M12 2 13 9l8 4-8-1-1 8-1-8-8 1 8-4 1-7Z" />
                              </svg>
                            </div>
                          )}

                          {product.isNew && (
                            <span className="absolute left-3 top-3 rounded-md border border-slate-300 bg-white/90 px-2.5 py-1 text-xs sm:text-[11px] font-semibold uppercase tracking-wide text-slate-700 backdrop-blur">
                              Yeni
                            </span>
                          )}

                          {isDiscounted(product) && (
                            <span className="absolute right-3 top-3 rounded-md bg-slate-900 px-2.5 py-1 text-xs sm:text-[11px] font-semibold uppercase tracking-wide text-white">
                              %{discountPercent(product)}
                            </span>
                          )}

                          {/* Görselin üstünde beliren sepete ekle — kart Link
                              içinde olduğu için tıklama gezinmeyi tetiklemesin
                              diye preventDefault ile durduruluyor. Dokunmatik
                              ekranda hover olmadığından hep görünür. */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              addItem(product, {
                                color: colors[0],
                                image: gallery[0],
                              });
                            }}
                            className="absolute inset-x-0 bottom-0 cursor-pointer bg-white py-3 text-xs font-semibold uppercase tracking-[0.15em] text-black opacity-0 transition-opacity duration-300 pointer-events-none focus-visible:pointer-events-auto focus-visible:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 pointer-coarse:pointer-events-auto pointer-coarse:opacity-100"
                          >
                            Sepete Ekle
                          </button>
                        </div>

                        <div className="mt-3 px-0.5">
                          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-800">
                            {product.name}
                          </h3>
                          <p className="mt-1 flex items-baseline gap-2 text-sm">
                            <span
                              className={
                                isDiscounted(product)
                                  ? "font-semibold text-slate-900"
                                  : "text-slate-600"
                              }
                            >
                              {formatPrice(product.price)}
                            </span>
                            {isDiscounted(product) && (
                              <span className="text-xs text-slate-400 line-through">
                                {formatPrice(product.oldPrice)}
                              </span>
                            )}
                          </p>

                          {colors.length > 0 && (
                            <div className="mt-2.5 flex items-center gap-1.5">
                              {shown.map((c) => (
                                <span
                                  key={c.name}
                                  title={c.name}
                                  className="size-4 rounded-full ring-1 ring-black/10"
                                  style={{ backgroundColor: c.hex }}
                                />
                              ))}
                              {rest > 0 && (
                                <span className="ml-1 text-xs text-slate-400">
                                  +{rest} renk
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </article>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
