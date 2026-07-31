// Ürünler sayfası kartı — referans (Oysho/lululemon tarzı) temiz foto-kart:
//   • Üstte tam kaplayan görsel (yoksa temalı, ilk renge göre tonlanmış silüet)
//   • Sol üstte "YENİ" rozeti (isNew)
//   • Altta: ürün adı (majüskül), fiyat ve renk noktaları
// Ana sayfadaki koyu temalı ProductCard'dan ayrıdır; bu daha sade/açık zeminlidir.

// Fiyatı Türk biçiminde göster: 1.299,90 TL
const priceFormatter = new Intl.NumberFormat("tr-TR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export default function ProductGridCard({ product }) {
  const colors = product.colors ?? [];
  // Renk noktalarında en fazla 3 tanesini göster, kalanı "+N renk" olarak yaz
  const shown = colors.slice(0, 3);
  const rest = colors.length - shown.length;
  // Görsel yoksa placeholder tonu için ilk rengi kullan (yoksa marka yeşili)
  const tint = colors[0]?.hex ?? "#40826d";

  return (
    <article className="group cursor-pointer">
      {/* Görsel alanı — keskin köşeli, kenardan kenara portre görsel */}
      <div className="relative aspect-[2/3] overflow-hidden bg-platinum">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            loading="lazy"
          />
        ) : (
          // Placeholder — ilk renge göre hafif tonlanmış uçak silüeti
          <div
            className="grid h-full w-full place-items-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            style={{
              background: `linear-gradient(135deg, ${tint}1f, ${tint}08)`,
            }}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-20 w-20 opacity-30"
              style={{ color: tint }}
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2 13 9l8 4-8-1-1 8-1-8-8 1 8-4 1-7Z" />
            </svg>
          </div>
        )}

        {/* YENİ rozeti — ince çerçeveli beyaz pill */}
        {product.isNew && (
          <span className="absolute left-3 top-3 rounded-md border border-slate-300 bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-700 backdrop-blur">
            Yeni
          </span>
        )}
      </div>

      {/* İçerik */}
      <div className="mt-3 px-0.5">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-800 transition-colors group-hover:text-brand">
          {product.name}
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          {priceFormatter.format(product.price)} TL
        </p>

        {/* Renk noktaları */}
        {colors.length > 0 && (
          <div className="mt-2.5 flex items-center gap-1.5">
            {shown.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="size-4 rounded-full ring-1 ring-black/10"
                style={{ backgroundColor: c.hex }}
              />
            ))}
            {rest > 0 && (
              <span className="ml-1 text-xs text-slate-400">+{rest} renk</span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
