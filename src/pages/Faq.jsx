import { motion } from "framer-motion";
import Header from "../components/Header";
import FaqSection from "../components/Faq";
import Footer from "../components/Footer";
import { fadeInUp, staggerContainer } from "../motion";
import skyFacs from "../assets/sky_facsPage.jpg";

// SSS sayfası — tam ekran HD gökyüzü görseli + üstüne binen krem panel (başlık +
// akordeon), en altta footer. Panel görseli katmanlı, profesyonel bir şekilde böler.
export default function FaqPage() {
  return (
    <div className="bg-cream">
      {/* Görsel en üstten footer'a kadar tüm alanı kaplar; krem panel üstüne yüzer */}
      <div className="relative isolate font-franklin">
        {/* Arka plan görseli — panelin arkası + yanları dahil tüm alanı örter */}
        <img
          src={skyFacs}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
          fetchpriority="high"
        />
        {/* Header beyaz zeminli (solid) — ürünler sayfasındaki gibi */}
        <Header solid />

        {/* Üstte sadece Header'ı geçecek kadar boşluk — panel header'a yakın durur */}
        <div className="h-28" />

        {/* Krem panel — görselin üstüne biner; yanlarında/altında görsel görünür */}
        <motion.div
          // Dolu krem yerine yarı saydam beyaz + blur: arkadaki gökyüzü
          // görseli panelin altından hafifçe sezilir, yazılar okunur kalır.
          className="relative mx-auto max-w-5xl rounded-t-[2.5rem] bg-white/75 px-6 pt-16 shadow-[0_-24px_60px_-20px_rgba(0,0,0,0.25)] backdrop-blur-xl md:rounded-t-[3rem] md:px-16 md:pt-24"
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
        {/* Başlık */}
        <div className="text-center">
          <motion.h1
            variants={fadeInUp}
            className="text-4xl font-bold text-slate-900 md:text-5xl"
          >
            Sıkça Sorulan Sorular
          </motion.h1>
        </div>

        {/* Akordeon — panel içinde çıplak (bare) modda */}
        <div className="mt-12">
          <FaqSection withHeading={false} bare />
        </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
