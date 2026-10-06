import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { kategoriUrl, uniqueCategories } from "../data/filters";
import urunlerHeader2 from "../assets/urunler_header2.jpg";

// Header'daki "Ürünler" sekmesinin üzerine gelince açılan geniş menü.
// Kategoriler ve renkler ürün verisinden türetilir; backend gerçek veriyi
// döndürmeye başlayınca menü kendiliğinden güncel kalır.

// Bir menü sütunu — küçük başlık + bağlantı listesi.
// Başlık stili sitedeki diğer küçük başlıklarla aynı (bkz. ProductDetail.jsx
// özellik başlıkları): font-semibold, uppercase, geniş harf aralığı.
function MenuColumn({ title, children }) {
  return (
    <div>
      <p className="font-franklin text-xs font-semibold uppercase tracking-[0.18em] text-slate-900">
        {title}
      </p>
      <ul className="mt-6 space-y-3.5">{children}</ul>
    </div>
  );
}

// Tek bir menü bağlantısı — solda isteğe bağlı renk noktası.
// Site genelinde küçük etiketler için kullanılan uppercase + geniş tracking
// düzenine uyar (bkz. ProductCard, ProductDetail sekme/etiket stilleri).
function MenuLink({ to, label, dot, onNavigate }) {
  return (
    <li>
      <Link
        to={to}
        onClick={onNavigate}
        className="font-franklin inline-flex items-center gap-2.5 text-[13px] font-medium uppercase tracking-widest text-slate-500 transition-colors hover:text-brand"
      >
        {dot && (
          <span
            className="h-2.5 w-2.5 rounded-full ring-1 ring-slate-900/15"
            style={{ backgroundColor: dot }}
            aria-hidden="true"
          />
        )}
        {label}
      </Link>
    </li>
  );
}

export default function ProductsMegaMenu({ open, onNavigate }) {
  const { products } = useProducts();

  // Kategoriler — veri sırasını koruyarak tekilleştir
  const categories = useMemo(() => uniqueCategories(products), [products]);

  // Renkler — ad → hex eşlemesi (ilk görülen hex kullanılır)
  const colors = useMemo(() => {
    const m = new Map();
    products.forEach((p) =>
      (p.colors ?? []).forEach((c) => {
        if (!m.has(c.name)) m.set(c.name, c.hex);
      }),
    );
    return [...m].map(([name, hex]) => ({ name, hex }));
  }, [products]);

  const q = (key, value) => `/urunler?${key}=${encodeURIComponent(value)}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mega"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-full hidden overflow-hidden border-t border-slate-200 bg-white shadow-[0_28px_56px_-36px_rgba(15,23,42,0.45)] md:block"
        >
          {/* Panel yüksekliği sabit — görsel dikey (2808×4992) olduğu için
              object-cover'a bırakılırsa satır boyu görsele göre şişip
              aşırı uzardı. */}
          <div className="flex h-96">
            {/* Metin sütunları — kendi iç boşluğunu korur */}
            <div className="grid flex-1 grid-cols-2 gap-10 px-8 pb-12 pt-6 lg:px-10">
              <MenuColumn title="Tüm Kategoriler">
                <MenuLink
                  to="/urunler"
                  label="Tüm Ürünler"
                  onNavigate={onNavigate}
                />
                {categories.map((c) => (
                  <MenuLink
                    key={c}
                    to={kategoriUrl(c)}
                    label={c}
                    onNavigate={onNavigate}
                  />
                ))}
              </MenuColumn>

              <MenuColumn title="Renklere Göre">
                {colors.map((c) => (
                  <MenuLink
                    key={c.name}
                    to={q("renk", c.name)}
                    label={c.name}
                    dot={c.hex}
                    onNavigate={onNavigate}
                  />
                ))}
              </MenuColumn>
            </div>

            {/* Görsel — üstten, alttan ve sağdan panele yapışık */}
            <div className="relative hidden shrink-0 basis-[38%] lg:block">
              <img
                src={urunlerHeader2}
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-[50%_36%]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
