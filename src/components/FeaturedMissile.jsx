import { motion } from "framer-motion";
import { fadeInLeft, fadeInRight, staggerContainer, viewport } from "../motion";
import ProductCard from "./ui/ProductCard";
import fuze from "../assets/fuze_arkaplansiz.png";

// Füze kaplama seçenekleri — her biri aynı görseli CSS filtresiyle farklı
// renge boyar. Müşteriye "renk seçimi" etkileşimini göstermek için.
const KAPLAMALAR = [
  {
    name: "Asker Yeşili",
    thumb: "#5f8575",
    filter: "sepia(1) hue-rotate(75deg) saturate(1.5) brightness(0.95)",
  },
  {
    name: "Silah Grisi",
    thumb: "#6b7280",
    filter: "grayscale(1) brightness(0.92) contrast(1.1)",
  },
  {
    name: "Çöl Kumu",
    thumb: "#c9a978",
    filter: "sepia(0.75) hue-rotate(-12deg) saturate(1.25) brightness(1.08)",
  },
];

// Füze ürün bölümü — sol görsel, sağ açıklama.
// Görünüre girince içerik yumuşak bir fade-in + kayma ile, sırayla belirir.
export default function FeaturedMissile() {
  return (
    <section
      id="fuze-urun"
      className="scroll-mt-24 bg-linear-to-b from-cream via-white to-white font-franklin"
    >
      <motion.div
        className="grid md:grid-cols-2"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
      >
        {/* SOL — etkileşimli ürün kartı: kaplama seçici + hover animasyonu */}
        <motion.div
          variants={fadeInLeft}
          className="relative flex min-h-[60vh] items-center justify-center overflow-hidden bg-linear-to-b from-cream via-white to-almond/50 p-10 md:min-h-[80vh] md:p-16"
        >
          <ProductCard
            id="fuze-karti"
            image={fuze}
            colors={KAPLAMALAR}
            className="w-full max-w-md md:max-w-lg"
          />
        </motion.div>

        {/* SAĞ — krem metin paneli */}
        <motion.div
          variants={fadeInRight}
          className="flex items-center bg-transparent px-8 py-16 md:px-16 md:py-24"
        >
          <div className="max-w-md">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-sage">
              Öne Çıkan Ürün
            </p>
            <h2 className="text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
              AIM-120 Füze Modeli
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              F-16'nın hava-hava görev yüküne özel, yüksek hassasiyetli 3D baskı
              füze modeli. Gerçek oranları ve yüzey detaylarını birebir yansıtan,
              koleksiyon ve sergileme için üretilmiş özel bir parça.
            </p>

            {/* Özellik listesi — ürünü somutlaştırır */}
            <ul className="mt-7 space-y-3">
              {[
                "Reçine baskı · 0.05 mm katman hassasiyeti",
                "Birebir ölçekli hava-hava füze geometrisi",
                "Elde boyanmış detaylar ve sergileme standı",
              ].map((ozellik) => (
                <li
                  key={ozellik}
                  className="flex items-start gap-3 text-sm text-slate-600"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-0.5 h-5 w-5 shrink-0 text-sage"
                    aria-hidden="true"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {ozellik}
                </li>
              ))}
            </ul>

            {/* Ürünü Keşfet — şimdilik placeholder (bir yere gitmiyor) */}
            <motion.button
              type="button"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-sage px-6 py-3 text-sm font-semibold text-white ring-1 ring-black/5 transition-colors duration-300 hover:bg-sage-dark hover:shadow-lg hover:shadow-sage/30"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              Ürünü Keşfet
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
