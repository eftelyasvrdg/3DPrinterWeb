import { useState } from "react";
import { motion } from "framer-motion";
import { fadeInLeft, viewport } from "../motion";
import kalem1 from "../assets/pens/kalem1.png";
import kalem2 from "../assets/pens/kalem2.png";
import kalem3 from "../assets/pens/kalem3.png";

// Aynı ürünün üç farklı açısı. Görsel alanı yatayda üçe bölünür;
// kullanıcı hangi bölgeye gelirse o açının görseli yumuşakça belirir.
const ACILAR = [
  { src: kalem1, alt: "Ürün — ön açı" },
  { src: kalem2, alt: "Ürün — yan açı" },
  { src: kalem3, alt: "Ürün — üst açı" },
];

// Öne çıkan ürün bölümü — tam genişlik görsel galerisi (3 açı hover ile değişir).
export default function FeaturedMissile() {
  const [aktif, setAktif] = useState(0);

  return (
    <section
      id="fuze-urun"
      className="scroll-mt-24 bg-[#444446]"
    >
      {/* Görsel: tam genişlik, object-cover, 3 açı arası geçiş */}
      <motion.div
        variants={fadeInLeft}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="relative min-h-[480px] overflow-hidden bg-[#2b2e2b] md:min-h-[600px]"
      >
        {/* Üç görsel üst üste; aktif olan opacity ile öne çıkar (crossfade) */}
        {ACILAR.map((aci, i) => (
          <motion.img
            key={i}
            src={aci.src}
            alt={aci.alt}
            className="absolute inset-0 h-full w-full object-cover"
            initial={false}
            animate={{ opacity: aktif === i ? 1 : 0, scale: aktif === i ? 1 : 1.03 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            loading={i === 0 ? "eager" : "lazy"}
            draggable={false}
          />
        ))}

        {/* Üç görünmez hover bölgesi — soldan sağa ilgili açıyı tetikler */}
        <div className="absolute inset-0 flex">
          {ACILAR.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${i + 1}. açıyı göster`}
              onMouseEnter={() => setAktif(i)}
              onFocus={() => setAktif(i)}
              onClick={() => setAktif(i)}
              className="h-full flex-1 cursor-pointer focus:outline-none"
            />
          ))}
        </div>

        {/* Açı göstergesi — alt ortada ince çizgiler */}
        <div className="pointer-events-none absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
          {ACILAR.map((_, i) => (
            <span
              key={i}
              className={`h-0.5 rounded-full transition-all duration-500 ${
                aktif === i ? "w-8 bg-white" : "w-4 bg-white/30"
              }`}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
