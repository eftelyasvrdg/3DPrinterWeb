import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useProducts } from "../hooks/useProducts";
import { getGallery } from "../data/productGallery";
import { formatPrice } from "../utils/price";
import { isDiscounted } from "../utils/discount";
import ShippingMeter from "./ShippingMeter";

// Header'daki sepet ikonundan açılan, sağdan kayan mini sepet paneli.
// Tam sepet incelemesi/ödeme adımı için /sepet sayfasına yönlendirir.

const icons = {
  close: <path d="M18 6 6 18M6 6l12 12" />,
  cart: (
    <>
      <circle cx="9" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2 3h2l1.6 11.6a2 2 0 0 0 2 1.7h9.7a2 2 0 0 0 2-1.6L21 7H5" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  trash: (
    <>
      <path d="M4 7h16" />
      <path d="M10 11v6M14 11v6" />
      <path d="M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13" />
      <path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
    </>
  ),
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

// Görsel yoksa ürünün rengine göre tonlanmış silüet — ProductGridCard/ProductDetail
// ile aynı görsel dil.
function MiniPlaceholder({ tint }) {
  return (
    <div
      className="grid h-full w-full place-items-center"
      style={{ background: `linear-gradient(135deg, ${tint}1f, ${tint}08)` }}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-8 w-8 opacity-30"
        style={{ color: tint }}
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 2 13 9l8 4-8-1-1 8-1-8-8 1 8-4 1-7Z" />
      </svg>
    </div>
  );
}

// Sepet boşken: kısa bilgi, "Tüm Ürünler" bağlantısı ve altında yatay
// kaydırmalı öneri şeridi — panel boş bir ekran olarak kalmasın.
function BosSepet({ onNavigate }) {
  const { products } = useProducts();
  const { addItem } = useCart();
  const stripRef = useRef(null);

  // Bir kart genişliği kadar kaydır (BestSellers'daki şeritle aynı davranış)
  const kaydir = (yon) => {
    const strip = stripRef.current;
    if (!strip) return;
    const kart = strip.querySelector("a");
    const adim = kart ? kart.offsetWidth + 12 : strip.clientWidth * 0.8;
    strip.scrollBy({ left: yon * adim, behavior: "smooth" });
  };

  const oneriler = products.slice(0, 6);

  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      {/* Üst blok — boş sepet mesajı ve tüm ürünlere bağlantı */}
      <div className="flex flex-col items-center justify-center gap-5 px-6 py-16 text-center">
        <p className="text-sm text-slate-900">Sepetiniz boş</p>
        <Link
          to="/urunler"
          onClick={onNavigate}
          className="w-full border border-slate-900 py-3.5 text-sm text-slate-900 transition-colors hover:bg-slate-900 hover:text-white"
        >
          Tüm Ürünler
        </Link>
      </div>

      {/* Öneri şeridi */}
      {oneriler.length > 0 && (
        <div className="mt-auto pb-6">
          <div className="mb-3 flex items-center justify-between px-6">
            <h3 className="text-sm text-slate-900">Size Özel Ürünler</h3>
            <div className="flex items-center gap-3 text-slate-400">
              {[
                { yon: -1, label: "Önceki", path: "M19 12H5M11 6l-6 6 6 6" },
                { yon: 1, label: "Sonraki", path: "M5 12h14M13 6l6 6-6 6" },
              ].map(({ yon, label, path }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => kaydir(yon)}
                  aria-label={`${label} ürün`}
                  className="transition-colors hover:text-slate-900"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d={path} />
                  </svg>
                </button>
              ))}
            </div>
          </div>

          <div
            ref={stripRef}
            className="no-scrollbar flex gap-3 overflow-x-auto scroll-smooth px-6"
          >
            {oneriler.map((p) => {
              const gallery = getGallery(p);
              return (
                <Link
                  key={p.id}
                  to={`/urunler/${p.id}`}
                  onClick={onNavigate}
                  className="group w-32 flex-none"
                >
                  <div className="relative aspect-2/3 w-full overflow-hidden bg-platinum">
                    {gallery[0] ? (
                      <img
                        src={gallery[0]}
                        alt=""
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <MiniPlaceholder tint={p.colors?.[0]?.hex ?? "#40826d"} />
                    )}

                    {/* Görselin üstünde beliren sepete ekle — kart Link
                        içinde olduğu için tıklama gezinmeyi tetiklemesin.
                        Dokunmatik ekranda hover olmadığından hep görünür. */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        // Link'in onClick'i (paneli kapatan onNavigate)
                        // tetiklenmesin — panel açık kalsın
                        e.stopPropagation();
                        addItem(p, {
                          color: p.colors?.[0],
                          image: gallery[0],
                        });
                      }}
                      className="pointer-events-none absolute inset-x-0 bottom-0 cursor-pointer bg-white py-2 text-xs font-semibold sm:text-[10px] uppercase tracking-[0.12em] text-black opacity-0 transition-opacity duration-300 focus-visible:pointer-events-auto focus-visible:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 pointer-coarse:pointer-events-auto pointer-coarse:opacity-100"
                    >
                      Sepete Ekle
                    </button>
                  </div>
                  <p className="mt-2 text-xs uppercase tracking-wide text-slate-800">
                    {p.name}
                  </p>
                  <p className="mt-0.5 flex items-baseline gap-1.5 text-xs">
                    <span
                      className={
                        isDiscounted(p) ? "font-semibold text-slate-900" : "text-slate-500"
                      }
                    >
                      {formatPrice(p.price)}
                    </span>
                    {isDiscounted(p) && (
                      <span className="text-slate-400 line-through">
                        {formatPrice(p.oldPrice)}
                      </span>
                    )}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, removeItem, subtotal, count } =
    useCart();

  // Esc ile kapat — mega menüdeki aynı davranış
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCart}
          />
          <motion.aside
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label="Sepet"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white font-franklin shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 40 }}
          >
            {/* Başlık */}
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-900">
                Sepetim{count > 0 && <span className="text-slate-400"> ({count})</span>}
              </h2>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Sepeti kapat"
                className="grid h-9 w-9 place-items-center rounded-full text-slate-500 transition-colors hover:bg-slate-900/5 hover:text-slate-900"
              >
                <Icon name="close" />
              </button>
            </div>

            {items.length === 0 ? (
              <BosSepet onNavigate={closeCart} />
            ) : (
              <>
                {/* Ürün listesi */}
                <ul className="flex-1 divide-y divide-slate-100 overflow-y-auto px-6">
                  {items.map((it) => (
                    <li key={it.lineId} className="flex gap-4 py-5">
                      {/* Görsel — küçük küçük resim yerine geniş, portre oranlı
                          (2/3) blok; ürün detayı ilk bakışta seçilsin */}
                      <div className="aspect-2/3 w-28 shrink-0 overflow-hidden bg-platinum">
                        {it.image ? (
                          <img
                            src={it.image}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <MiniPlaceholder tint={it.colorHex ?? "#40826d"} />
                        )}
                      </div>
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-semibold uppercase tracking-wide text-slate-800">
                              {it.name}
                            </p>
                            {it.color && (
                              <p className="mt-0.5 text-xs text-slate-400">{it.color}</p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(it.lineId)}
                            aria-label={`${it.name} ürününü sepetten kaldır`}
                            className="text-slate-300 transition-colors hover:text-slate-700"
                          >
                            <Icon name="trash" className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex h-8 items-center border border-slate-200">
                            <button
                              type="button"
                              onClick={() => updateQty(it.lineId, it.qty - 1)}
                              aria-label="Adeti azalt"
                              className="grid h-full w-7 place-items-center text-slate-500 transition-colors hover:text-slate-900"
                            >
                              <Icon name="minus" className="h-3 w-3" />
                            </button>
                            <span className="w-6 text-center text-xs tabular-nums text-slate-900">
                              {it.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(it.lineId, it.qty + 1)}
                              aria-label="Adeti artır"
                              className="grid h-full w-7 place-items-center text-slate-500 transition-colors hover:text-slate-900"
                            >
                              <Icon name="plus" className="h-3 w-3" />
                            </button>
                          </div>
                          <p className="text-sm text-slate-900">
                            {formatPrice(it.price * it.qty)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Özet + devam */}
                <div className="border-t border-slate-200 px-6 py-6">
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="text-slate-500">Ara Toplam</span>
                    <span className="text-base font-semibold text-slate-900">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">KDV dahildir.</p>

                  {/* Ücretsiz kargo barajı — kalan tutar / doluluk */}
                  <ShippingMeter subtotal={subtotal} className="mt-4" />
                  <Link
                    to="/sepet"
                    onClick={closeCart}
                    className="mt-4 flex h-12 items-center justify-center bg-slate-900 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-brand"
                  >
                    Sepete Git
                  </Link>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="mt-3 w-full text-center text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 transition-colors hover:text-slate-900"
                  >
                    Alışverişe Devam Et
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
