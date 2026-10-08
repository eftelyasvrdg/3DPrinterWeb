import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/price";
import { kargoDurumu } from "../utils/shipping";
import ShippingMeter from "../components/ShippingMeter";
import { fadeInUp } from "../motion";

// Sepet sayfası — solda satır satır ürünler, sağda sabit kalan (sticky) özet.
// Ürün detay sayfasıyla aynı görsel dil: ince çizgiler, majüskül etiketler,
// platinum placeholder zemin.

const icons = {
  minus: <path d="M5 12h14" />,
  plus: <path d="M12 5v14M5 12h14" />,
  trash: (
    <>
      <path d="M4 7h16" />
      <path d="M10 11v6M14 11v6" />
      <path d="M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13" />
      <path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
    </>
  ),
  cart: (
    <>
      <circle cx="9" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2 3h2l1.6 11.6a2 2 0 0 0 2 1.7h9.7a2 2 0 0 0 2-1.6L21 7H5" />
    </>
  ),
  chevronLeft: <path d="m15 6-6 6 6 6" />,
  check: <path d="M20 6 9 17l-5-5" />,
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

function Placeholder({ tint }) {
  return (
    <div
      className="grid h-full w-full place-items-center"
      style={{ background: `linear-gradient(135deg, ${tint}1f, ${tint}08)` }}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-10 w-10 opacity-30"
        style={{ color: tint }}
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 2 13 9l8 4-8-1-1 8-1-8-8 1 8-4 1-7Z" />
      </svg>
    </div>
  );
}

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal } = useCart();
  // Ödeme altyapısı henüz yok — buton tıklanınca bunu açıkça söyleyen bir not gösterilir
  const [odemeNotu, setOdemeNotu] = useState(false);

  const kargo = subtotal > 0 ? 0 : 0; // Kargo bedeli şimdilik ücretsiz/gösterilmiyor
  const toplam = subtotal + kargo;

  return (
    <div className="min-h-screen bg-white font-franklin">
      <Header light />

      <main className="pb-24 pt-28 sm:pt-32">
        <div className="mx-auto max-w-6xl px-6">
          <Link
            to="/urunler"
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-400 transition-colors hover:text-slate-800"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              <Icon name="chevronLeft" className="h-3.5 w-3.5" />
            </span>
            Alışverişe Devam Et
          </Link>

          <h1 className="mt-6 text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            Sepetim
          </h1>

          {items.length === 0 ? (
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="show"
              className="mt-20 flex flex-col items-center gap-4 text-center"
            >
              <div className="grid h-20 w-20 place-items-center rounded-full bg-platinum text-slate-400">
                <Icon name="cart" className="h-9 w-9" />
              </div>
              <div>
                <p className="text-base font-semibold text-slate-900">Sepetin boş</p>
                <p className="mt-1 text-sm text-slate-500">
                  Beğendiğin parçaları sepete ekleyerek başla.
                </p>
              </div>
              <Link
                to="/urunler"
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-brand"
              >
                Ürünlere Göz At
              </Link>
            </motion.div>
          ) : (
            <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-14">
              {/* SOL — ürün satırları */}
              <ul className="divide-y divide-slate-100 border-y border-slate-200">
                {items.map((it) => (
                  <li key={it.lineId} className="flex gap-5 py-6">
                    <div className="h-28 w-24 shrink-0 overflow-hidden bg-platinum">
                      {it.image ? (
                        <img
                          src={it.image}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <Placeholder tint={it.colorHex ?? "#40826d"} />
                      )}
                    </div>

                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs uppercase tracking-[0.16em] text-slate-400">
                            {it.category}
                          </p>
                          <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-slate-800">
                            {it.name}
                          </p>
                          {it.color && (
                            <p className="mt-1 text-xs text-slate-500">Renk · {it.color}</p>
                          )}
                        </div>
                        <p className="whitespace-nowrap text-sm text-slate-900">
                          {formatPrice(it.price)}
                        </p>
                      </div>

                      <div className="mt-auto flex items-center justify-between pt-4">
                        <div className="flex h-10 items-center border border-slate-200">
                          <button
                            type="button"
                            onClick={() => updateQty(it.lineId, it.qty - 1)}
                            aria-label="Adeti azalt"
                            className="grid h-full w-9 place-items-center text-slate-500 transition-colors hover:text-slate-900"
                          >
                            <Icon name="minus" className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-7 text-center text-sm tabular-nums text-slate-900">
                            {it.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(it.lineId, it.qty + 1)}
                            aria-label="Adeti artır"
                            className="grid h-full w-9 place-items-center text-slate-500 transition-colors hover:text-slate-900"
                          >
                            <Icon name="plus" className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(it.lineId)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-slate-400 transition-colors hover:text-slate-800"
                        >
                          <Icon name="trash" className="h-3.5 w-3.5" />
                          Kaldır
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* SAĞ — özet (sabit kalır) */}
              <div className="self-start lg:sticky lg:top-28">
                <div className="border border-slate-200 p-6">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-800">
                    Sipariş Özeti
                  </h2>

                  <div className="mt-5 space-y-3 text-sm">
                    <div className="flex items-baseline justify-between text-slate-600">
                      <span>Ara Toplam</span>
                      <span className="text-slate-900">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex items-baseline justify-between text-slate-600">
                      <span>Kargo</span>
                      <span className="text-slate-900">
                        {kargoDurumu(subtotal).ucretsiz
                          ? "Ücretsiz"
                          : "Ödeme adımında hesaplanır"}
                      </span>
                    </div>
                  </div>

                  {/* Ücretsiz kargo barajı — kalan tutar / doluluk */}
                  <ShippingMeter subtotal={subtotal} className="mt-5" />

                  <div className="mt-5 flex items-baseline justify-between border-t border-slate-200 pt-5">
                    <span className="text-sm font-semibold text-slate-900">Toplam</span>
                    <span className="text-lg font-semibold text-slate-900">
                      {formatPrice(toplam)}
                    </span>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.985 }}
                    onClick={() => setOdemeNotu(true)}
                    className="mt-6 flex h-12 w-full items-center justify-center gap-2 bg-slate-900 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-brand"
                  >
                    Ödemeye Geç
                  </motion.button>

                  {odemeNotu && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-slate-500"
                    >
                      <Icon name="check" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                      Ödeme altyapımız yakında burada aktif olacak. Sepetin
                      kaydedildi, hazır olduğunda seni bilgilendireceğiz.
                    </motion.p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
