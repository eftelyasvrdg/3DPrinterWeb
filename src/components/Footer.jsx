import { useMemo } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { fadeInUp, staggerContainer, viewport } from "../motion";
import { useProducts } from "../hooks/useProducts";
import { INDIRIM_PARAM, kategoriUrl, uniqueCategories } from "../data/filters";
import { ILETISIM, SOSYAL, emailUrl, haritaUrl, telefonUrl } from "../data/contact";
import { LEGAL_PAGES, legalUrl } from "../data/legal";

// Sosyal medya ikonları (harici kütüphane yok — inline SVG, currentColor ile renk alır)
const socialIcons = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  x: <path d="M4 4l16 16M20 4L4 20" />,
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 17v-7" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
};

function SocialIcon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4.5 w-4.5"
      aria-hidden="true"
    >
      {socialIcons[name]}
    </svg>
  );
}

// Site içi sayfalar (sabit sütun)
const KESFET = [
  { label: "Ana Sayfa", to: "/" },
  { label: "Ürünler", to: "/urunler" },
  { label: "İndirimdekiler", to: `/urunler?${INDIRIM_PARAM}=1` },
  { label: "Sıkça Sorulanlar", to: "/sss" },
  { label: "Hesabım", to: "/hesap" },
];

const ILETISIM_LINKLERI = [
  { label: ILETISIM.email, href: emailUrl },
  { label: ILETISIM.telefon, href: telefonUrl },
  { label: ILETISIM.sehir, href: haritaUrl },
];

const SOSYAL_LINKLER = [
  ...SOSYAL,
  { name: "mail", label: "E-posta", href: emailUrl },
];

const YASAL_LINKLER = LEGAL_PAGES.map((p) => ({
  label: p.title,
  to: legalUrl(p.slug),
}));

const LINK_CLASS = "text-sm text-slate-500 transition-colors hover:text-brand";

// Footer bağlantısı — `to` site içi rota (react-router), `href` dış adres
// (mailto/tel/http). http adresleri yeni sekmede açılır.
// Site içi tıklamada sayfa başa alınır: ScrollToTop yalnızca pathname
// değişince çalışır; aynı sayfada yalnızca sorgu değişirse (ör. Ürünler'de
// kategori linki) kullanıcı footer'da kalıp sonucu görmezdi.
function FooterLink({ to, href, className = LINK_CLASS, children, ...rest }) {
  if (to) {
    return (
      <Link to={to} onClick={() => window.scrollTo(0, 0)} className={className} {...rest}>
        {children}
      </Link>
    );
  }
  const dis = href.startsWith("http");
  return (
    <a
      href={href}
      className={className}
      {...(dis && { target: "_blank", rel: "noopener noreferrer" })}
      {...rest}
    >
      {children}
    </a>
  );
}

export default function Footer() {
  // Kategoriler ürün verisinden türetilir (mega menüyle aynı kaynak)
  const { products } = useProducts();
  const columns = useMemo(
    () => [
      { title: "Keşfet", links: KESFET },
      {
        title: "Kategoriler",
        links: uniqueCategories(products).map((c) => ({
          label: c,
          to: kategoriUrl(c),
        })),
      },
      { title: "İletişim", links: ILETISIM_LINKLERI },
    ],
    [products],
  );

  const year = new Date().getFullYear();

  return (
    <footer id="iletisim" className="border-t border-slate-200/50 bg-white font-franklin text-slate-600">
      <motion.div
        className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-14"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
      >
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Marka */}
          <motion.div variants={fadeInUp} className="lg:col-span-4">
            <FooterLink to="/" className="inline-flex items-center gap-2 text-lg font-bold tracking-wide text-slate-900">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-200/60 text-sm font-semibold text-slate-700 ring-1 ring-slate-300/60 backdrop-blur">
                F16
              </span>
              <span>FORGE</span>
            </FooterLink>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-500">
              <span className="block font-medium text-slate-900">
                Detayları önemseyen üretim.
              </span>
              F-16 Fighting Falcon'a özel, yüksek hassasiyetli 3D baskı çözümleri.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {SOSYAL_LINKLER.map((s) => (
                <motion.div
                  key={s.name}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}
                >
                  <FooterLink
                    href={s.href}
                    aria-label={s.label}
                    className="grid h-9 w-9 place-items-center rounded-lg bg-slate-50 text-slate-500 ring-1 ring-slate-200/80 transition-colors hover:bg-brand hover:text-white hover:ring-brand"
                  >
                    <SocialIcon name={s.name} />
                  </FooterLink>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Bağlantı sütunları */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {columns.map((col) => (
              <motion.div key={col.title} variants={fadeInUp}>
                <h3 className="text-sm font-semibold text-slate-900">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map(({ label, ...link }) => (
                    <li key={label}>
                      <FooterLink {...link}>{label}</FooterLink>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Alt şerit */}
        <motion.div
          variants={fadeInUp}
          className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-6 sm:flex-row sm:items-center"
        >
          <p className="text-sm text-slate-400">
            © {year} FORGE. Tüm hakları saklıdır.
          </p>
          <nav aria-label="Yasal" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {YASAL_LINKLER.map(({ label, ...link }) => (
              <FooterLink key={label} {...link}>
                {label}
              </FooterLink>
            ))}
          </nav>
        </motion.div>
      </motion.div>
    </footer>
  );
}
