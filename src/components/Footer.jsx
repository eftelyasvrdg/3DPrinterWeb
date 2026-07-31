import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, viewport } from "../motion";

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

export default function Footer() {
  const columns = [
    {
      title: "Keşfet",
      links: [
        { label: "Ana Sayfa", href: "#" },
        { label: "Ürünler", href: "#urunler" },
        { label: "Hakkımızda", href: "#hakkimizda" },
        { label: "Sıkça Sorulanlar", href: "#sss" },
      ],
    },
    {
      title: "Hizmetler",
      links: [
        { label: "3D Baskı", href: "#urunler" },
        { label: "Özel Tasarım", href: "#urunler" },
        { label: "Prototipleme", href: "#urunler" },
      ],
    },
    {
      title: "İletişim",
      links: [
        { label: "info@forge3d.com", href: "mailto:info@forge3d.com" },
        { label: "+90 000 000 00 00", href: "tel:+900000000000" },
        { label: "İstanbul, Türkiye", href: "#iletisim" },
      ],
    },
  ];

  const socials = [
    { name: "instagram", href: "#", label: "Instagram" },
    { name: "linkedin", href: "#", label: "LinkedIn" },
    { name: "x", href: "#", label: "X" },
    { name: "mail", href: "mailto:info@forge3d.com", label: "E-posta" },
  ];

  const legal = [
    { label: "Gizlilik Politikası", href: "#" },
    { label: "Kullanım Şartları", href: "#" },
    { label: "Çerez Tercihleri", href: "#" },
  ];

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
            <a href="#" className="inline-flex items-center gap-2 text-lg font-bold tracking-wide text-slate-900">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-200/60 text-sm font-semibold text-slate-700 ring-1 ring-slate-300/60 backdrop-blur">
                F16
              </span>
              <span>FORGE</span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-500">
              <span className="block font-medium text-slate-900">
                Detayları önemseyen üretim.
              </span>
              F-16 Fighting Falcon'a özel, yüksek hassasiyetli 3D baskı çözümleri.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {socials.map((s) => (
                <motion.a
                  key={s.name}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-lg bg-slate-50 text-slate-500 ring-1 ring-slate-200/80 transition-colors hover:bg-brand hover:text-white hover:ring-brand"
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}
                >
                  <SocialIcon name={s.name} />
                </motion.a>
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
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-slate-500 transition-colors hover:text-brand"
                      >
                        {link.label}
                      </a>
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
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legal.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-slate-500 transition-colors hover:text-brand"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </motion.div>
      </motion.div>
    </footer>
  );
}
