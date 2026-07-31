import { motion } from "framer-motion";
import { testimonials } from "../data/testimonials";
import { fadeInUp, staggerContainerTight, viewport } from "../motion";

// Tek grubun geniş ekranları da doldurması için listeyi çoğaltıyoruz.
// Grup viewport'tan dar kalırsa döngü sonunda sağda boşluk oluşur; bu onu önler.
const serit = [...testimonials, ...testimonials];

// Tek bir yorum kartı — avatar + isim/etiket + metin.
// Radix'e gerek yok; avatar sade bir <img>, görsel yüklenmezse baş harf düşer.
function YorumKarti({ author, text, href }) {
  const Sarmalayici = href ? "a" : "div";
  const bagHref = href ? { href, target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <Sarmalayici
      {...bagHref}
      className="flex w-75 flex-none flex-col rounded-2xl border-t border-white/60 bg-linear-to-b from-white to-cream p-6 text-start ring-1 ring-slate-200/70 transition-colors duration-300 hover:from-white hover:to-white sm:w-85"
    >
      <div className="flex items-center gap-3">
        <span className="grid size-12 flex-none place-items-center overflow-hidden rounded-full bg-sage/15 text-sm font-semibold text-sage-dark ring-1 ring-slate-200">
          {author.avatar ? (
            <img
              src={author.avatar}
              alt={author.name}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            author.name.charAt(0)
          )}
        </span>
        <div className="flex flex-col items-start">
          <h3 className="font-semibold leading-none text-slate-900">
            {author.name}
          </h3>
          <p className="mt-1 text-sm text-slate-500">{author.handle}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-slate-600">{text}</p>
    </Sarmalayici>
  );
}

// Müşteri Yorumları — sonsuz yatayda kayan (marquee) sosyal kanıt bölümü.
// FeaturedMissile ile Footer arasında, satın alma kararına yakın yerde durur.
export default function Testimonials() {
  return (
    <section
      id="yorumlar"
      className="scroll-mt-24 bg-cream py-24 font-franklin"
    >
      {/* Başlık — görünüre girince aşağıdan belirir (BestSellers ile aynı ritim) */}
      <motion.div
        className="mx-auto mb-6 flex max-w-3xl flex-col items-center gap-4 px-6 text-center"
        variants={staggerContainerTight}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
      >
        <motion.h2
          variants={fadeInUp}
          className="box-decoration-clone bg-[#D3D3D3] px-3 py-1 text-4xl font-bold text-slate-900 md:text-5xl"
        >
          Uzmanların Tercih Ettiği Kalite
        </motion.h2>
        <motion.p
          variants={fadeInUp}
          className="max-w-xl text-slate-500"
        >
          Havacılık tutkunlarından mühendislere; yüzlerce baskının ardından
          gelen gerçek deneyimler.
        </motion.p>
      </motion.div>

      {/* Kayan şerit — kenarlarda cream'e solar, üzerine gelince durur */}
      <div className="relative flex w-full flex-col items-center overflow-hidden">
        <div className="group flex overflow-hidden p-2 [--duration:60s] [--gap:1rem] gap-(--gap)">
          {/* İki özdeş grup: biri kayıp giderken diğeri yerini alır (dikişsiz döngü) */}
          {[0, 1].map((grup) => (
            <div
              key={grup}
              aria-hidden={grup === 1}
              className="flex shrink-0 animate-marquee gap-(--gap) group-hover:[animation-play-state:paused]"
            >
              {serit.map((yorum, i) => (
                <YorumKarti key={`${grup}-${i}`} {...yorum} />
              ))}
            </div>
          ))}
        </div>

        {/* Kenar solmaları — daha fazla yorum olduğunu belli eder */}
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/4 bg-linear-to-r from-cream sm:block" />
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/4 bg-linear-to-l from-cream sm:block" />
      </div>
    </section>
  );
}
