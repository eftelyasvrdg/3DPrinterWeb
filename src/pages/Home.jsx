import { motion } from "framer-motion";
import Header from "../components/Header";
import Categories from "../components/Categories";
import BestSellers from "../components/BestSellers";
import FeaturedMissile from "../components/FeaturedMissile";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import { fadeInUp, fadeInRight, staggerContainer } from "../motion";
import f16Main from "../assets/MainBackground/f16_main2.jpeg";
import fuze from "../assets/fuze_arkaplansiz.png";
import joystick1 from "../assets/joysticks/joystick1.jpeg";
import joystick2 from "../assets/joysticks/joystick2.jpeg";
import joystick3 from "../assets/joysticks/joystick3.jpeg";

// İkinci öne çıkan ürün (joystick) galerisinin açıları
const IKINCI_URUN_ACILARI = [
  { src: joystick1, alt: "Joystick — ön açı" },
  { src: joystick2, alt: "Joystick — yan açı" },
  { src: joystick3, alt: "Joystick — üst açı" },
];

// Kontrollü, eased (yumuşak) kaydırma — CSS smooth-scroll ile çakışmaması için
// animasyon süresince geçici olarak devre dışı bırakılır.
function smoothScrollToId(id, duration = 950) {
  const el = document.getElementById(id);
  if (!el) return;

  // Hareket azaltma tercihinde anında git
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.scrollIntoView();
    return;
  }

  const root = document.documentElement;
  const prevBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";

  const start = window.scrollY;
  const target = Math.round(el.getBoundingClientRect().top + start);
  const startTime = performance.now();
  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    window.scrollTo(0, start + (target - start) * easeInOutCubic(progress));
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      root.style.scrollBehavior = prevBehavior;
    }
  }
  requestAnimationFrame(step);
}

export default function Home() {
  return (
    <div className="bg-white">
      {/* HERO — ilk ekranı tamamen kaplar (yükseklik sabit = tam ekran).
          svh: mobilde adres çubuğu açıkken de ekrana tam sığar. */}
      <section className="relative h-[calc(100svh-var(--duyuru-h))] w-full overflow-hidden">
        {/* Arka plan görseli: genişliği tam sığar, object-cover ile net */}
        <img
          src={f16Main}
          alt="F-16 Fighting Falcon"
          className="absolute inset-0 h-full w-full object-cover object-center"
          fetchpriority="high"
        />

        {/* Okunabilirlik için hafif karartma (altta daha koyu) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />

        {/* Header hero'nun üstünde */}
        <Header />

        {/* Sağ üst — tıklanabilir füze görseli (füze ürün bölümüne kaydırır) */}
        <motion.button
          type="button"
          onClick={() => smoothScrollToId("fuze-urun")}
          aria-label="Füze ürününü keşfet"
          title="Füze ürününü keşfet"
          className="absolute right-6 top-24 z-10 hidden cursor-pointer md:right-12"
          variants={fadeInRight}
          initial="hidden"
          animate="show"
          whileHover={{ y: -6, scale: 1.05 }}
          whileTap={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <img
            src={fuze}
            alt="Füze"
            className="w-56 drop-shadow-2xl transition-[filter] duration-300 hover:drop-shadow-[0_0_30px_rgba(127,179,160,0.55)] md:w-72"
          />
        </motion.button>

        {/* Hero başlık — sol alt (satır satır staggered belirir) */}
        <motion.div
          className="absolute bottom-14 left-6 z-10 max-w-4xl md:left-12"
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          <motion.p
            variants={fadeInUp}
            className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-white/70"
          >
            Gökyüzünü evine taşı
          </motion.p>
          <motion.h1
            variants={fadeInUp}
            className="text-7xl font-bold leading-[0.95] text-white md:text-9xl"
          >
            UÇUŞA
            <br />
            <span className="text-white/60">HAZIR</span>
          </motion.h1>

        </motion.div>

        {/* Aşağı kaydır göstergesi — alt ortada, hafifçe zıplar */}
        <motion.button
          type="button"
          onClick={() => smoothScrollToId("urunler")}
          aria-label="Aşağı kaydır"
          className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 cursor-pointer text-white/70 transition-colors hover:text-white md:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{
            opacity: { delay: 1, duration: 0.6 },
            y: { delay: 1, duration: 1.8, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-7 w-7"
            aria-hidden="true"
          >
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </motion.button>
      </section>

      {/* Kategoriler — hero'nun hemen altında, kenardan kenara 4'lü galeri */}
      <Categories />

      {/* Çok Satanlar */}
      <BestSellers />

      {/* Füze ürün bölümü */}
      <FeaturedMissile />

      {/* İkinci öne çıkan ürün — aynı galeri, farklı görseller; boşluksuz hemen altta */}
      <FeaturedMissile
        id="ikinci-urun"
        acilar={IKINCI_URUN_ACILARI}
        urunUrl="/urunler/f16-keychain"
      />

      {/* Müşteri yorumları — şimdilik gizli; tekrar açmak için `hidden` kaldırılmalı */}
      <div hidden>
        <Testimonials />
      </div>

      {/* Alt bilgi */}
      <Footer />
    </div>
  );
}
