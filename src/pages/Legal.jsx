import { motion } from "framer-motion";
import { Navigate, useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { fadeInUp, staggerContainer } from "../motion";
import { LEGAL_PAGES } from "../data/legal";

// Yasal metin sayfası — /yasal/:slug. İçerik data/legal.js'ten gelir;
// bilinmeyen bir adres ana sayfaya yönlendirilir.
export default function LegalPage() {
  const { slug } = useParams();
  const page = LEGAL_PAGES.find((p) => p.slug === slug);
  if (!page) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-white font-franklin">
      <Header light />

      <motion.main
        // slug değişince (footer'dan başka bir yasal sayfaya geçiş) animasyon yeniden oynar
        key={slug}
        className="mx-auto max-w-3xl px-6 pb-24 pt-28 sm:pt-32"
        variants={staggerContainer}
        initial="hidden"
        animate="show"
      >
        <motion.h1
          variants={fadeInUp}
          className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl"
        >
          {page.title}
        </motion.h1>

        {page.sections.map((s) => (
          <motion.section key={s.heading} variants={fadeInUp} className="mt-10">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-900">
              {s.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.body}</p>
          </motion.section>
        ))}
      </motion.main>

      <Footer />
    </div>
  );
}
