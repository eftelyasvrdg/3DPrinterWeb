import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { fadeInUp, staggerContainerTight, viewport } from "../motion";

// Sıkça sorulan sorular — statik içerik. İleride backend'e taşınabilir.
const SORULAR = [
  {
    id: "faq-1",
    soru: "Modeller hangi malzemeden üretiliyor?",
    cevap:
      "Tüm modeller yüksek çözünürlüklü reçine (SLA) baskıyla, 0.05 mm katman hassasiyetinde üretilir. Bu sayede panel hatları ve yüzey detayları birebir ölçekte çıkar.",
  },
  {
    id: "faq-2",
    soru: "Özel ölçü veya model talebi verebilir miyim?",
    cevap:
      "Evet. İletişim formundan istediğiniz ölçek, renk veya özel modeli iletebilirsiniz; ekibimiz uygunluk ve teslim süresi için sizinle iletişime geçer.",
  },
  {
    id: "faq-3",
    soru: "Kargo ne kadar sürede elime ulaşır?",
    cevap:
      "Stoktaki ürünler 1-2 iş günü içinde kargoya verilir ve genellikle 2-4 iş gününde teslim edilir. Özel üretim modellerde süre talebe göre değişir.",
  },
  {
    id: "faq-4",
    soru: "Modeller boyalı mı geliyor?",
    cevap:
      "Modeller elde boyanmış detaylarıyla ve sergileme standıyla birlikte gönderilir. Dilerseniz boyasız (ham) sürüm de talep edebilirsiniz.",
  },
  {
    id: "faq-5",
    soru: "Ürünün bakımını nasıl yapmalıyım?",
    cevap:
      "Tozlanan yüzeyleri yumuşak bir fırça veya mikrofiber bezle temizleyebilirsiniz. Uzun süreli doğrudan güneş ışığından ve yüksek sıcaklıktan uzak tutmanız önerilir.",
  },
  {
    id: "faq-6",
    soru: "İade ve değişim mümkün mü?",
    cevap:
      "Standart ürünlerde teslimattan sonra 14 gün içinde iade ve değişim yapabilirsiniz. Kişiye özel üretilen modeller bu kapsamın dışındadır.",
  },
];

// Tek bir soru satırı — Framer Motion ile yumuşak aç/kapa.
function SoruSatiri({ soru, cevap, acik, onToggle }) {
  return (
    <div className="border-b border-slate-200">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={acik}
        className="flex w-full items-center justify-between gap-4 py-5 text-left transition-opacity duration-200 hover:opacity-60"
      >
        <span className="font-medium text-slate-900 md:text-lg">{soru}</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-5 w-5 shrink-0 text-brand transition-transform duration-300 ${
            acik ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <AnimatePresence initial={false}>
        {acik && (
          <motion.div
            key="cevap"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 pr-8 leading-relaxed text-slate-500 md:text-lg">
              {cevap}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// SSS bölümü — tek seferde bir soru açık (collapsible accordion).
// withHeading=false ise başlık gizlenir (ayrı SSS sayfasında hero/panel kullanılır).
// bare=true ise dış kabuk (arka plan/padding) kaldırılır; krem panel içinde kullanılır.
export default function Faq({ withHeading = true, bare = false }) {
  const [acikId, setAcikId] = useState(null);

  return (
    <section
      id="sss"
      className={bare ? "font-franklin" : "scroll-mt-24 bg-white py-24 font-franklin"}
    >
      <motion.div
        className={bare ? "mx-auto max-w-3xl pb-20" : "mx-auto max-w-3xl px-6"}
        variants={staggerContainerTight}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
      >
        {/* Başlık */}
        {withHeading && (
          <motion.div variants={fadeInUp} className="mb-12 text-center">
            <h2 className="text-4xl font-bold text-slate-900 md:text-5xl">
              Sıkça Sorulan Sorular
            </h2>
            <p className="mt-4 text-slate-500 md:text-lg">
              Ürünlerimiz hakkında merak edilenler. Aradığınızı bulamazsanız
              iletişim bölümünden bize ulaşabilirsiniz.
            </p>
          </motion.div>
        )}

        {/* Akordeon */}
        <motion.div variants={fadeInUp}>
          {SORULAR.map((item) => (
            <SoruSatiri
              key={item.id}
              soru={item.soru}
              cevap={item.cevap}
              acik={acikId === item.id}
              onToggle={() => setAcikId(acikId === item.id ? null : item.id)}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
