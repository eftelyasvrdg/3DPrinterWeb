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
        {/* Üstte hafif karartma — Header (beyaz) okunur kalsın */}
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-black/40 via-transparent to-transparent" />

        <Header />

        {/* Üstte sadece Header'ı geçecek kadar boşluk — panel header'a yakın durur */}
        <div className="h-46" />

        {/* Krem panel — görselin üstüne biner; yanlarında/altında görsel görünür */}
        <motion.div
          className="relative mx-auto max-w-5xl rounded-t-[2.5rem] bg-cream px-6 pt-16 shadow-[0_-24px_60px_-20px_rgba(0,0,0,0.25)] md:rounded-t-[3rem] md:px-16 md:pt-24"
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
          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-4 max-w-xl text-slate-500 md:text-lg"
          >
            Ürünlerimiz hakkında merak edilenler. Aradığınızı bulamazsanız
            iletişim bölümünden bize ulaşabilirsiniz.
          </motion.p>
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
