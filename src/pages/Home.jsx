import { motion } from "framer-motion";
import Header from "../components/Header";
import BestSellers from "../components/BestSellers";
import FeaturedMissile from "../components/FeaturedMissile";
import Footer from "../components/Footer";
import { fadeInUp, fadeInRight, staggerContainer } from "../motion";
import f16Main from "../assets/f16_main1.jpg";
import fuze from "../assets/fuze_arkaplansiz.png";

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
      {/* HERO — ilk ekranı tamamen kaplar (yükseklik sabit = tam ekran) */}
      <section className="relative h-screen w-full overflow-hidden">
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
          className="absolute right-6 top-24 z-10 cursor-pointer md:right-12"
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
            F-16'ya Özel 3D Baskı
          </motion.p>
          <motion.h1
            variants={fadeInUp}
            className="text-6xl font-bold leading-[0.95] text-white md:text-8xl"
          >
            F-16
            <br />
            <span className="text-white/60">FIGHTING FALCON</span>
          </motion.h1>

          {/* Birincil CTA — koleksiyona (ürünler bölümüne) yumuşak kaydırır */}
          <motion.button
            type="button"
            variants={fadeInUp}
            onClick={() => smoothScrollToId("urunler")}
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 shadow-lg ring-1 ring-black/5 transition-colors duration-300 hover:bg-white/90"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            Koleksiyonu Keşfet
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

      {/* Çok Satanlar */}
      <BestSellers />

      {/* Füze ürün bölümü */}
      <FeaturedMissile />

      {/* Alt bilgi */}
      <Footer />
    </div>
  );
}
