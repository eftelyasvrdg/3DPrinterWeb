import { motion } from "framer-motion";
import { useProducts } from "../hooks/useProducts";
import { fadeInUp, staggerContainerTight, viewport } from "../motion";

// Çok Satanlar — görsel + ürün bilgisi taşıyan, yana kaydırılabilen kartlar.
export default function BestSellers() {
  const { products, loading, error } = useProducts();

  return (
    <section id="urunler" className="bg-linear-to-b from-white to-cream py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Başlık — görünüre girince belirir */}
        <motion.div
          className="mb-10 flex items-end justify-between gap-6"
          variants={staggerContainerTight}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.div variants={fadeInUp}>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-brand">
              Çok Satanlar
            </p>
            <h2 className="text-4xl font-bold uppercase text-slate-900 md:text-5xl">
              Öne Çıkan Modeller
            </h2>
          </motion.div>

          {/* Sağda ince yönlendirme — yana kaydırılabildiğini ima eder */}
          <motion.p
            variants={fadeInUp}
            className="hidden shrink-0 items-center gap-1.5 text-sm font-medium text-slate-400 sm:flex"
          >
            Kaydırarak keşfet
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
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </motion.p>
        </motion.div>

        {loading && <p className="text-slate-500">Yükleniyor…</p>}
        {error && (
          <p className="text-red-500">Ürünler yüklenemedi: {error.message}</p>
        )}

        {/* Şerit — kenarlarda solma (daha fazla ürün olduğunu belli eder) */}
        {!loading && !error && (
          <div className="relative">
            <motion.div
              className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 py-5"
              variants={staggerContainerTight}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
            >
              {products.map((product) => (
                <motion.article
                  key={product.id}
                  variants={fadeInUp}
                  whileHover={{ y: -6, scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="group relative aspect-3/4 w-60 flex-none cursor-pointer snap-start overflow-hidden rounded-2xl bg-linear-to-br from-slate-100 to-slate-200 ring-1 ring-slate-200 transition-shadow duration-300 hover:shadow-xl hover:shadow-slate-900/5 hover:ring-slate-300 sm:w-72 lg:w-80"
                >
                  {/* Kategori rozeti — transparan */}
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white ring-1 ring-white/30 backdrop-blur">
                    {product.category}
                  </span>

                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    // Görsel yoksa temalı placeholder (uçak silüeti)
                    <div className="grid h-full w-full place-items-center">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-16 w-16 text-slate-300"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 2 13 9l8 4-8-1-1 8-1-8-8 1 8-4 1-7Z" />
                      </svg>
                    </div>
                  )}

                  {/* Alt karartma + transparan yazı — görselin üstünde */}
                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 via-black/25 to-transparent p-5 pt-14">
                    <h3 className="font-semibold leading-snug text-white drop-shadow-sm">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm text-white/70">
                      {product.material}
                    </p>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            {/* Sağ kenar solması — arkada kalan kartlar hafifçe kaybolur */}
            <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-16 bg-linear-to-l from-white to-transparent sm:block" />
          </div>
        )}
      </div>
    </section>
  );
}
