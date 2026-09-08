import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Minimal filtre çubuğu — referans görseldeki gibi sade "etiket + ok" dropdown'ları:
//   Kategori · Renk · Fiyat · Sırala
// Kategori ve Renk çoklu seçim, Fiyat ve Sırala tekli seçimdir.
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

// Tek bir dropdown — kendi açık/kapalı durumu + dışa tıklayınca kapanma
function Dropdown({ label, count = 0, align = "left", children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onDown(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    if (open) document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 py-1 text-sm font-medium text-slate-700 transition-colors hover:text-brand"
      >
        {label}
        {count > 0 && (
          <span className="grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[11px] font-semibold text-white">
            {count}
          </span>
        )}
        <Chevron open={open} />
      </button>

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
            {children}
          </motion.div>
        )}
      </AnimatePresence>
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
    <label className="flex cursor-pointer items-center gap-2.5 py-1.5 text-sm text-slate-700">
      <span
        className={`grid h-4 w-4 place-items-center rounded border transition-colors ${
          checked ? "border-brand bg-brand text-white" : "border-slate-300 bg-white"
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

  const activeCount =
    filters.cats.length + filters.colors.length + (filters.priceId ? 1 : 0);

  // onlyDiscount bir filtre çubuğu seçeneği değil, sayfanın kipidir
  // (Header'daki "İndirim" sekmesi açar) — "Temizle" onu sıfırlamaz.
  const clearAll = () =>
    onChange((f) => ({
      cats: [],
      colors: [],
      priceId: null,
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
              key={c}
              label={c}
              checked={filters.cats.includes(c)}
              onChange={() => toggleCat(c)}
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
                className={`flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors ${
                  checked ? "bg-brand/10 text-brand" : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span
                  className={`size-5 rounded-full ring-1 ${
                    checked ? "ring-2 ring-brand" : "ring-black/10"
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
      <Dropdown label="Fiyat" count={filters.priceId ? 1 : 0}>
        <div className="flex flex-col">
          {priceRanges.map((r) => (
            <label
              key={r.id}
              className="flex cursor-pointer items-center gap-2.5 py-1.5 text-sm text-slate-700"
            >
              <input
                type="radio"
                name="price"
                className="h-4 w-4 accent-brand"
                checked={filters.priceId === r.id}
                onChange={() => onChange((f) => ({ ...f, priceId: r.id }))}
              />
              {r.label}
            </label>
          ))}
          {filters.priceId && (
            <button
              type="button"
              onClick={() => onChange((f) => ({ ...f, priceId: null }))}
              className="mt-2 text-left text-xs text-slate-400 hover:text-brand"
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
            className="text-sm text-slate-400 transition-colors hover:text-brand"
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
                className="flex cursor-pointer items-center gap-2.5 py-1.5 text-sm text-slate-700"
              >
                <input
                  type="radio"
                  name="sort"
                  className="h-4 w-4 accent-brand"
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
