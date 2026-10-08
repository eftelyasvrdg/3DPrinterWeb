import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { kategoriUrl, uniqueCategories } from "../data/filters";

// Mobilde (md altı) header'daki hamburger butonundan soldan açılan menü paneli.
// Masaüstündeki nav + mega menünün yerini tutar: ana sekmeler ve Ürünler'in
// altında açılıp kapanan kategori listesi. Sepet paneliyle (CartDrawer) aynı
// görsel dil: arka planda bulanık örtü, yay (spring) ile kayan panel.

const icons = {
  close: <path d="M18 6 6 18M6 6l12 12" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
};

function Icon({ name, className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

export default function MobileMenu({ open, onClose, nav, active }) {
  const { products } = useProducts();
  const categories = useMemo(() => uniqueCategories(products), [products]);
  // Ürünler altındaki kategori listesi açık mı?
  const [kategorilerAcik, setKategorilerAcik] = useState(false);

  // Esc ile kapat + panel açıkken arkadaki sayfa kaymasın
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const eskiOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = eskiOverflow;
    };
  }, [open, onClose]);

  // Ekran md ve üstüne genişlerse (ör. tablet döndürülünce) panel kapansın;
  // masaüstü nav'ı zaten görünür olur.
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia("(min-width: 48rem)");
    const onChange = (e) => {
      if (e.matches) onClose();
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />
          <motion.aside
            key="panel"
            id="mobil-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menü"
            className="fixed inset-y-0 left-0 z-50 flex w-full max-w-sm flex-col bg-white font-franklin shadow-2xl md:hidden"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 40 }}
          >
            {/* Başlık — logo + kapat */}
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <Link
                to="/"
                onClick={onClose}
                className="flex items-center gap-2 text-lg font-bold tracking-wide text-slate-900"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-slate-900/5 text-sm ring-1 ring-slate-900/10">
                  F16
                </span>
                <span>FORGE</span>
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Menüyü kapat"
                className="grid h-11 w-11 place-items-center rounded-full text-slate-500 transition-colors hover:bg-slate-900/5 hover:text-slate-900"
              >
                <Icon name="close" className="h-5 w-5" />
              </button>
            </div>

            {/* Bağlantılar — her satır en az 56px, parmakla rahat dokunulur */}
            <nav className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="divide-y divide-slate-100">
                {nav.map((item, i) => {
                  const isActive = active === i;
                  const linkClass =
                    "flex min-h-14 flex-1 items-center text-base font-semibold uppercase tracking-[0.12em] transition-colors " +
                    (isActive ? "text-slate-900" : "text-slate-500 hover:text-slate-900");

                  return (
                    <li key={item.label}>
                      <div className="flex items-center">
                        <Link
                          to={item.to}
                          onClick={onClose}
                          aria-current={isActive ? "page" : undefined}
                          className={linkClass}
                        >
                          {item.label}
                          {/* Aktif sekme işareti — masaüstündeki alt çizginin karşılığı */}
                          {isActive && (
                            <span className="ml-3 h-1.5 w-1.5 rounded-full bg-brand" />
                          )}
                        </Link>
                        {/* Ürünler satırında kategori listesini açan ok */}
                        {item.mega && categories.length > 0 && (
                          <button
                            type="button"
                            onClick={() => setKategorilerAcik((v) => !v)}
                            aria-expanded={kategorilerAcik}
                            aria-label="Kategorileri göster"
                            className="grid h-11 w-11 place-items-center text-slate-500 transition-colors hover:text-slate-900"
                          >
                            <Icon
                              name="chevronDown"
                              className={
                                "h-5 w-5 transition-transform duration-200 " +
                                (kategorilerAcik ? "rotate-180" : "")
                              }
                            />
                          </button>
                        )}
                      </div>

                      {item.mega && (
                        <AnimatePresence initial={false}>
                          {kategorilerAcik && (
                            <motion.ul
                              key="kategoriler"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              {[{ label: "Tüm Ürünler", to: "/urunler" }]
                                .concat(categories.map((c) => ({ label: c, to: kategoriUrl(c) })))
                                .map((k) => (
                                  <li key={k.label}>
                                    <Link
                                      to={k.to}
                                      onClick={onClose}
                                      className="flex min-h-11 items-center pl-4 text-sm uppercase tracking-widest text-slate-500 transition-colors hover:text-brand"
                                    >
                                      {k.label}
                                    </Link>
                                  </li>
                                ))}
                              <li className="h-3" aria-hidden="true" />
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Alt kısım — hesap bağlantısı */}
            <div className="border-t border-slate-200 px-6 py-5">
              <Link
                to="/hesap"
                onClick={onClose}
                className="flex min-h-11 items-center justify-center border border-slate-900 text-sm font-semibold uppercase tracking-[0.15em] text-slate-900 transition-colors hover:bg-slate-900 hover:text-white"
              >
                Hesabım
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
