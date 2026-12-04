import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { fadeInUp, staggerContainerTight, viewport } from "../motion";
import { kategoriUrl } from "../data/filters";
import kalem1 from "../assets/pens/kalem1.png";

// Kategori kartları — hero'nun hemen altında, dört sütunlu, kenardan
// kenara (full-bleed) galeri. Gerçek ürün fotoğrafı henüz yalnızca
// "Talon Kalemleri" için var (bkz. productGallery.js → kalem1); diğerleri
// gelene dek nötr gri blok (Tailwind gray 400/300 sırayla tekrar eder)
// yeterli, sade bir yer tutucu. `category` değeri products.json'daki
// `category` alanıyla birebir eşleşir (ProductsMegaMenu'deki ?kategori=
// yönlendirmesiyle aynı sözleşme).
const CATEGORIES = [
  { label: "Talon Kalemleri", category: "Talon Kalemleri", image: kalem1 },
  { label: "Uçak Modelleri", category: "Uçak Modelleri", tone: "bg-gray-300" },
  { label: "Masaüstü Modeller", category: "Masaüstü", tone: "bg-gray-400" },
  { label: "Aksesuarlar", category: "Aksesuar", tone: "bg-gray-300" },
];

export default function Categories() {
  return (
    <section className="bg-white pt-8 sm:pt-12">
      {/* Galerinin sol üstünde sade, altı çizili bağlantı — tüm ürünler sayfası */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mb-5 px-4 sm:px-6"
      >
        <Link
          to="/urunler"
          className="group inline-block font-franklin text-xs font-semibold uppercase tracking-[0.2em] text-black"
        >
          Tümünü Keşfet
          <span className="mt-1 block h-px w-full bg-black" />
        </Link>
      </motion.div>

      <motion.div
        className="grid grid-cols-2 gap-0.5 bg-white md:grid-cols-4"
        variants={staggerContainerTight}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
      >
        {CATEGORIES.map(({ label, category, image, tone }) => (
          <motion.div key={category} variants={fadeInUp}>
            <Link
              to={kategoriUrl(category)}
              className="block"
            >
              {/* Görsel alanı — gerçek fotoğraf varsa o, yoksa düz renk blok */}
              {image ? (
                <div className="aspect-5/7 w-full overflow-hidden">
                  <img
                    src={image}
                    alt={label}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className={"aspect-5/7 w-full " + tone} />
              )}

              <p className="bg-white py-6 text-center font-franklin text-sm font-normal text-slate-900 sm:text-base">
                {label}
              </p>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
