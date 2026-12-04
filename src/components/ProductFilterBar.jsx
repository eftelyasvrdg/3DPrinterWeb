import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useMediaQuery } from "../hooks/useMediaQuery";

// Minimal filtre çubuğu — referans görseldeki gibi sade "etiket + ok" dropdown'ları:
//   Kategori · Renk · Fiyat · Sırala
// Kategori, Renk ve Fiyat çoklu seçim, Sırala tekli seçimdir.
// Kontrollü bileşen: durumu Products sayfası tutar (filters + onChange).

// Aşağı bakan ok — açıkken 180° döner
function Chevron({ open }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

// Mobilde (sm altı) açılır menü küçük bir kutu yerine alttan kayan tam
// genişlik panel (bottom sheet) olur — dar ekranda taşmaz, parmakla rahat
// seçilir. Satırlardaki "py-3 sm:py-1.5" gibi sınıflar bu yüzden: sheet
// yalnızca mobilde, kutu yalnızca sm ve üstünde görünür.
const MOBIL_SORGU = "(max-width: 39.98rem)";

// Uzun listeler (ör. çok sayıda renk) belli bir yükseklikten sonra kendi
// içinde kayar. Yükseklik (className'deki max-h) ~yarım satır fazlasıyla
// seçildi: alttaki satırın yarısı görünür. Aşağıda daha fazla satır varken
// alt kenar beyaza solar; sona gelince solma kaybolur — ikisi birlikte
// "kaydırılabilir" ipucu verir.
// Masaüstü satırı ~32px → 7,5 satır; mobil panel satırı ~52px → ~6,6 satır.
// overscroll-contain: liste sonuna gelince kaydırma arkadaki sayfaya geçmez.
function KaydirmaliListe({ className = "", children }) {
  const ref = useRef(null);
  const [altVar, setAltVar] = useState(false);

  const guncelle = () => {
    const el = ref.current;
    if (!el) return;
    setAltVar(el.scrollHeight - el.scrollTop - el.clientHeight > 4);
  };

  // Her render sonrası (ör. liste içeriği değişince) yeniden ölç; değer
  // aynıysa React yeniden render etmez.
  useEffect(guncelle);

  return (
    <div className="relative min-h-0">
      <div
        ref={ref}
        onScroll={guncelle}
        className={`overflow-y-auto overscroll-contain ${className}`}
      >
        {children}
      </div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-linear-to-t from-white to-transparent"
        initial={false}
        animate={{ opacity: altVar ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      />
    </div>
  );
}

// Tek bir dropdown — kendi açık/kapalı durumu + dışa tıklayınca kapanma
function Dropdown({ label, count = 0, align = "left", children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  // Mobil panel body'ye portal ile basılır (filtre çubuğunun backdrop-blur'lu
  // sticky kapsayıcısı fixed konumu bozardı); dışa tıklama kontrolü onu da
  // "içeri" saymalı.
  const sheetRef = useRef(null);
  const mobil = useMediaQuery(MOBIL_SORGU);

  useEffect(() => {
    function onDown(e) {
      if (ref.current?.contains(e.target) || sheetRef.current?.contains(e.target)) return;
      setOpen(false);
    }
    if (open) document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  // Mobil panel açıkken: Esc ile kapat + arkadaki sayfa kaymasın
  useEffect(() => {
    if (!open || !mobil) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const eskiOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = eskiOverflow;
    };
  }, [open, mobil]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex min-h-11 items-center gap-1.5 py-1 text-sm font-medium text-slate-700 transition-colors hover:text-highlight sm:min-h-0"
      >
        {label}
        {count > 0 && (
          <span className="grid h-5 min-w-5 place-items-center rounded-full bg-highlight px-1 text-[11px] font-semibold text-white">
            {count}
          </span>
        )}
        <Chevron open={open} />
      </button>

      {mobil ? (
        createPortal(
          <AnimatePresence>
            {open && (
              <>
                <motion.div
                  key="backdrop"
                  className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                />
                <motion.div
                  key="sheet"
                  ref={sheetRef}
                  role="dialog"
                  aria-modal="true"
                  aria-label={label}
                  className="fixed inset-x-0 bottom-0 z-50 flex max-h-[75svh] flex-col rounded-t-2xl bg-white font-franklin shadow-2xl"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={{ type: "spring", stiffness: 380, damping: 40 }}
                >
                  <div className="flex items-center justify-between border-b border-slate-200 py-2 pl-6 pr-3">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-900">
                      {label}
                    </p>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Kapat"
                      className="grid h-11 w-11 place-items-center rounded-full text-slate-500 transition-colors hover:bg-slate-900/5 hover:text-slate-900"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                        aria-hidden="true"
                      >
                        <path d="M18 6 6 18M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <KaydirmaliListe className="max-h-88 px-6 py-2">{children}</KaydirmaliListe>
                  <div className="border-t border-slate-200 px-6 py-4">
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="min-h-12 w-full bg-slate-900 text-sm font-semibold uppercase tracking-[0.15em] text-white"
                    >
                      Tamam
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body,
        )
      ) : (
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              className={`absolute z-30 mt-3 min-w-56 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-200 ${
                align === "right" ? "right-0" : "left-0"
              }`}
            >
              <KaydirmaliListe className="max-h-60">{children}</KaydirmaliListe>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}

// Görünüm (yoğunluk) geçişi — normal (4'lü) ↔ sık (8'li) ızgara
function ViewToggle({ view, onViewChange }) {
  // İki ikon: az/büyük kart (2x2) ve çok/küçük kart (3x3)
  const base =
    "grid h-8 w-8 place-items-center rounded-lg transition-colors";
  return (
    <div className="hidden items-center gap-1 sm:flex">
      <button
        type="button"
        aria-label="Normal görünüm"
        aria-pressed={view === "comfortable"}
        onClick={() => onViewChange("comfortable")}
        className={`${base} ${
          view === "comfortable"
            ? "text-slate-900"
            : "text-slate-400 hover:text-slate-700"
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <rect x="3" y="3" width="8" height="8" rx="1" />
          <rect x="13" y="3" width="8" height="8" rx="1" />
          <rect x="3" y="13" width="8" height="8" rx="1" />
          <rect x="13" y="13" width="8" height="8" rx="1" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Sık görünüm (8'li)"
        aria-pressed={view === "compact"}
        onClick={() => onViewChange("compact")}
        className={`${base} ${
          view === "compact"
            ? "text-slate-900"
            : "text-slate-400 hover:text-slate-700"
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          {[3, 9.5, 16].map((y) =>
            [3, 9.5, 16].map((x) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="5" height="5" rx="0.8" />
            )),
          )}
        </svg>
      </button>
    </div>
  );
}

// Özel onay kutusu satırı (kategori listesi)
function CheckRow({ label, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-3 text-base text-slate-700 sm:py-1.5 sm:text-sm">
      <span
        className={`grid h-4 w-4 place-items-center rounded border transition-colors ${
          checked ? "border-highlight bg-highlight text-white" : "border-slate-300 bg-white"
        }`}
      >
        {checked && (
          <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        )}
      </span>
      <input type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
      {label}
    </label>
  );
}

export default function ProductFilterBar({
  filters,
  onChange,
  categories,
  colorOptions,
  priceRanges,
  sortOptions,
  resultCount,
  view,
  onViewChange,
}) {
  // Yardımcı toggle'lar — çoklu seçim dizilerini günceller
  const toggleCat = (c) =>
    onChange((f) => ({
      ...f,
      cats: f.cats.includes(c) ? f.cats.filter((x) => x !== c) : [...f.cats, c],
    }));

  const toggleColor = (name) =>
    onChange((f) => ({
      ...f,
      colors: f.colors.includes(name)
        ? f.colors.filter((x) => x !== name)
        : [...f.colors, name],
    }));

  const togglePrice = (id) =>
    onChange((f) => ({
      ...f,
      priceIds: f.priceIds.includes(id)
        ? f.priceIds.filter((x) => x !== id)
        : [...f.priceIds, id],
    }));

  const activeCount =
    filters.cats.length + filters.colors.length + filters.priceIds.length;

  // onlyDiscount bir filtre çubuğu seçeneği değil, sayfanın kipidir
  // (Header'daki "İndirim" sekmesi açar) — "Temizle" onu sıfırlamaz.
  const clearAll = () =>
    onChange((f) => ({
      cats: [],
      colors: [],
      priceIds: [],
      onlyDiscount: f.onlyDiscount,
      sort: f.sort,
    }));

  const activeSort =
    sortOptions.find((s) => s.id === filters.sort)?.label ?? "Sırala";

  return (
    <div className="flex flex-wrap items-center gap-x-7 gap-y-3 py-3">
      {/* Kategori */}
      <Dropdown label="Kategori" count={filters.cats.length}>
        <div className="flex flex-col">
          {categories.map((c) => (
            <CheckRow
              key={c.value}
              label={c.label}
              checked={filters.cats.includes(c.value)}
              onChange={() => toggleCat(c.value)}
            />
          ))}
        </div>
      </Dropdown>

      {/* Renk */}
      <Dropdown label="Renk" count={filters.colors.length}>
        <div className="grid grid-cols-1 gap-1">
          {colorOptions.map((c) => {
            const checked = filters.colors.includes(c.name);
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => toggleColor(c.name)}
                className={`flex items-center gap-2.5 rounded-lg px-2 py-3 text-base transition-colors sm:py-1.5 sm:text-sm ${
                  checked ? "bg-highlight-light font-medium text-slate-900" : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span
                  className={`size-5 rounded-full ring-1 ${
                    checked ? "ring-2 ring-highlight" : "ring-black/10"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
                {c.name}
              </button>
            );
          })}
        </div>
      </Dropdown>

      {/* Fiyat */}
      {/* Fiyat — çoklu seçim: seçilen aralıklardan herhangi birine uyan ürünler */}
      <Dropdown label="Fiyat" count={filters.priceIds.length}>
        <div className="flex flex-col">
          {priceRanges.map((r) => (
            <CheckRow
              key={r.id}
              label={r.label}
              checked={filters.priceIds.includes(r.id)}
              onChange={() => togglePrice(r.id)}
            />
          ))}
          {filters.priceIds.length > 0 && (
            <button
              type="button"
              onClick={() => onChange((f) => ({ ...f, priceIds: [] }))}
              className="mt-2 min-h-11 text-left text-sm text-slate-400 hover:text-highlight sm:min-h-0 sm:text-xs"
            >
              Fiyat filtresini temizle
            </button>
          )}
        </div>
      </Dropdown>

      {/* Sırala — sağa yaslı, tekli seçim, seçince kapanır */}
      <div className="ml-auto flex items-center gap-4">
        <ViewToggle view={view} onViewChange={onViewChange} />
        {activeCount > 0 && (
          <button
            type="button"
            onClick={clearAll}
            className="min-h-11 text-sm text-slate-400 transition-colors hover:text-highlight sm:min-h-0"
          >
            Temizle
          </button>
        )}
        <span className="hidden text-sm text-slate-400 sm:inline">
          {resultCount} ürün
        </span>
        <Dropdown label={activeSort} align="right">
          <div className="flex flex-col">
            {sortOptions.map((s) => (
              <label
                key={s.id}
                className="flex cursor-pointer items-center gap-2.5 py-3 text-base text-slate-700 sm:py-1.5 sm:text-sm"
              >
                <input
                  type="radio"
                  name="sort"
                  className="h-4 w-4 accent-highlight"
                  checked={filters.sort === s.id}
                  onChange={() => onChange((f) => ({ ...f, sort: s.id }))}
                />
                {s.label}
              </label>
            ))}
          </div>
        </Dropdown>
      </div>
    </div>
  );
}
