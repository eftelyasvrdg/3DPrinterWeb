import { useState } from "react";
import { motion } from "framer-motion";
import { fadeInLeft, fadeInRight, staggerContainer, viewport } from "../motion";
import kalem1 from "../assets/pens/kalem1.png";
import kalem2 from "../assets/pens/kalem2.png";
import kalem3 from "../assets/pens/kalem3.png";

// Aynı ürünün üç farklı açısı. Sol görsel alanı yatayda üçe bölünür;
// kullanıcı hangi bölgeye gelirse o açının görseli yumuşakça belirir.
const ACILAR = [
  { src: kalem1, alt: "Ürün — ön açı" },
  { src: kalem2, alt: "Ürün — yan açı" },
  { src: kalem3, alt: "Ürün — üst açı" },
];

// Öne çıkan ürün bölümü — sol görsel (3 açı hover ile değişir), sağ premium metin.
// Not: Marka renkleri/ProductCard kaplama özelliği projede korunur; bu bölümde
// bilinçli olarak kullanılmaz (sakin, doğal kozmetik estetiği).
export default function FeaturedMissile() {
  const [aktif, setAktif] = useState(0);

  return (
    <section
      id="fuze-urun"
      className="scroll-mt-24 bg-[#444446]"
    >
      <motion.div
        className="grid min-h-[480px] overflow-hidden md:grid-cols-2"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
      >
        {/* SOL — görsel: sütunu tamamen dolduran object-cover, 3 açı arası geçiş */}
        <motion.div
          variants={fadeInLeft}
          className="relative min-h-[360px] overflow-hidden bg-[#2b2e2b] md:min-h-[480px]"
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

        {/* SAĞ — dikey + yatay ortalanmış, ortalı premium metin */}
        <motion.div
          variants={fadeInRight}
          className="flex flex-col items-start justify-center text-left font-montserrat [padding:clamp(3rem,7vw,5rem)_clamp(2rem,6vw,5rem)]"
        >
          <h2 className="max-w-[420px] font-franklin text-[clamp(1.75rem,3vw,2.75rem)] font-semibold leading-[1.2] text-[#f2efe9]">
            Panel hatlarına kadar{" "}
            <em className="font-playfair font-normal italic">birebir</em> ölçek
          </h2>

          <ul className="mt-6 max-w-[400px] space-y-3">
            {[
              "Yüksek çözünürlüklü reçine baskı · 0.05 mm katman hassasiyeti",
              "Elde zımparalanıp cilalanmış, pürüzsüz mat yüzey",
              "Dengeli ağırlık dağılımı — uzun kullanımda bile yormaz",
              "Her açıdan zarif hatlar, koleksiyonluk bir detay",
            ].map((ozellik) => (
              <li
                key={ozellik}
                className="flex items-start gap-3 text-[clamp(0.9rem,1vw,1rem)] leading-[1.6] text-[#c4c8c1]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-1 h-4 w-4 shrink-0 text-[#c8a96e]"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {ozellik}
              </li>
            ))}
          </ul>

          {/* CTA — altı çizili bağlantı + chevron; hover'da renk + gap büyür */}
          <a
            href="#"
            className="group mt-8 inline-flex items-center gap-[0.4rem] text-sm text-[#f2efe9] underline decoration-1 underline-offset-4 transition-all duration-300 hover:gap-[0.65rem] hover:text-[#c8a96e]"
          >
            Ürünü incele
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="m9 6 6 6-6 6" />
            </svg>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
