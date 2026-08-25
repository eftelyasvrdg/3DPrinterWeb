import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { fadeInUp, staggerContainerTight, viewport } from "../motion";
import kalem1 from "../assets/pens/kalem1.png";

// Kategori kartları — hero'nun hemen altında, dört sütunlu, kenardan
// kenara (full-bleed) galeri. Gerçek ürün fotoğrafı henüz yalnızca
// "Ölçek Modeller" için var (bkz. productGallery.js → kalem1); diğerleri
// gelene dek nötr gri blok (Tailwind gray 400/300 sırayla tekrar eder)
// yeterli, sade bir yer tutucu. `category` değeri products.json'daki
// `category` alanıyla birebir eşleşir (ProductsMegaMenu'deki ?kategori=
// yönlendirmesiyle aynı sözleşme).
const CATEGORIES = [
  { label: "Ölçek Modeller", category: "Ölçek Model", image: kalem1 },
  { label: "Kokpit Replikaları", category: "Replika", tone: "bg-gray-300" },
  { label: "Masaüstü Modeller", category: "Masaüstü", tone: "bg-gray-400" },
  { label: "Aksesuarlar", category: "Aksesuar", tone: "bg-gray-300" },
];

export default function Categories() {
  return (
    <section className="bg-white pt-20 sm:pt-28">
      {/* Sade, tanıtım niteliğinde kısa slogan — kategori galerisinin üstünde */}
      <motion.p
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mx-auto mb-14 max-w-2xl px-6 text-center font-franklin text-sm leading-relaxed text-slate-700 sm:mb-20 sm:text-base"
      >
        Gökyüzünden ilhamla şekillenen çizgiler, masaüstünüzde yeniden hayat
        buluyor — her model, F-16&rsquo;nın ruhunu en ince ayrıntısına kadar
        yansıtır.
      </motion.p>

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
              to={`/urunler?kategori=${encodeURIComponent(category)}`}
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
