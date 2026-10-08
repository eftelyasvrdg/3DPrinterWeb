import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { fadeInLeft, viewport } from "../motion";
import kalem1 from "../assets/pens/kalem1.png";
import kalem2 from "../assets/pens/kalem2.png";
import kalem3 from "../assets/pens/kalem3.png";

// Aynı ürünün üç farklı açısı. Görsel alanı yatayda üçe bölünür;
// kullanıcı hangi bölgeye gelirse o açının görseli yumuşakça belirir.
// Bu galerinin ait olduğu ürünün detay sayfası
const URUN_URL = "/urunler/f16-scale-148";

const ACILAR = [
  { src: kalem1, alt: "Ürün — ön açı" },
  { src: kalem2, alt: "Ürün — yan açı" },
  { src: kalem3, alt: "Ürün — üst açı" },
];

// Öne çıkan ürün bölümü — tam genişlik görsel galerisi (3 açı hover ile değişir).
// Farklı görsellerle tekrar kullanılabilir: id, acilar ve urunUrl dışarıdan verilebilir.
export default function FeaturedMissile({
  id = "fuze-urun",
  acilar = ACILAR,
  urunUrl = URUN_URL,
}) {
  const [aktif, setAktif] = useState(0);

  // Dokunmatik ekranda (hover yok) bölgelerin üzerine gelinemez; açılar
  // kendiliğinden sırayla döner. "Hareket azalt" tercihinde dönmez.
  useEffect(() => {
    const hoverYok = window.matchMedia("(hover: none)").matches;
    const azalt = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hoverYok || azalt || acilar.length < 2) return;
    const t = setInterval(() => setAktif((n) => (n + 1) % acilar.length), 3000);
    return () => clearInterval(t);
  }, [acilar.length]);

  return (
    <section
      id={id}
      className="scroll-mt-24 bg-[#444446]"
    >
      {/* Görsel: tam genişlik, object-cover, 3 açı arası geçiş */}
      <motion.div
        variants={fadeInLeft}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        // Ekranı header hariç baştan sona kaplasın: 100svh eksi header
        // yüksekliği (--header-h, bkz. index.css). svh sayesinde mobilde
        // tarayıcı çubuğu açıkken de taşma olmaz; çok kısa ekranlarda 480px
        // taban korunur.
        className="relative h-[calc(100svh-var(--header-h))] min-h-120 overflow-hidden bg-[#2b2e2b]"
      >
        {/* Üç görsel üst üste; aktif olan opacity ile öne çıkar (crossfade) */}
        {acilar.map((aci, i) => (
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

        {/* Üç görünmez bölge — üzerine gelince ilgili açıyı gösterir,
            tıklanınca ürün detayına gider (görselin tamamı tıklanabilir) */}
        <div className="absolute inset-0 flex">
          {acilar.map((_, i) => (
            <Link
              key={i}
              to={urunUrl}
              aria-label={`Ürünü keşfet — ${i + 1}. açı`}
              onMouseEnter={() => setAktif(i)}
              onFocus={() => setAktif(i)}
              className="h-full flex-1 cursor-pointer focus:outline-none"
            />
          ))}
        </div>

        {/* Üst ortada sade metin bağlantı — ürün detayına gider.
            Hover bölgelerinin üstünde kalsın diye z-10. */}
        <Link
          to={urunUrl}
          className="group absolute left-1/2 top-8 z-10 -translate-x-1/2 text-sm font-semibold uppercase tracking-[0.2em] text-white/90 drop-shadow transition-colors hover:text-white"
        >
          Ürünü keşfet
          {/* Altta hep duran ince çizgi — hover'da tam opak olur */}
          <span className="mt-1.5 block h-px w-full bg-white/70 transition-colors duration-300 group-hover:bg-white" />
        </Link>

        {/* Açı göstergesi — alt ortada ince çizgiler */}
        <div className="pointer-events-none absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
          {acilar.map((_, i) => (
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
