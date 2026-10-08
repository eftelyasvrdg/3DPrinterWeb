// Ürünler sayfası kartı — referans (Oysho/lululemon tarzı) temiz foto-kart:
//   • Üstte tam kaplayan görsel (yoksa temalı, ilk renge göre tonlanmış silüet)
//   • Sol üstte "YENİ" rozeti (isNew), sağ üstte indirim oranı rozeti
//   • Altta: ürün adı (majüskül), fiyat ve renk noktaları
// Kartın tamamı ürün detay sayfasına (/urunler/:id) götüren bir bağlantıdır.
// Ana sayfadaki koyu temalı ProductCard'dan ayrıdır; bu daha sade/açık zeminlidir.
import { Link } from "react-router-dom";
import { getGallery } from "../data/productGallery";
import { formatPrice } from "../utils/price";
import { isDiscounted, discountPercent } from "../utils/discount";
import HoverScrubImage from "./HoverScrubImage";

// touchScrub: yatay kayan şeritlerde false verilir — parmakla yana sürükleme
// görsel değiştirmek yerine şeridi kaydırsın (bkz. HoverScrubImage).
export default function ProductGridCard({ product, touchScrub = true }) {
  const colors = product.colors ?? [];
  // Renk noktalarında en fazla 3 tanesini göster, kalanı "+N renk" olarak yaz
  const shown = colors.slice(0, 3);
  const rest = colors.length - shown.length;
  // Görsel yoksa placeholder tonu için ilk rengi kullan (yoksa marka yeşili)
  const tint = colors[0]?.hex ?? "#40826d";
  // Ürünün tüm galerisi — fareyle sağa doğru gidildikçe görsel değişir
  const gallery = getGallery(product);
  // İndirim: fiyatın yanında eski fiyat üzeri çizili, görselde oran rozeti
  const indirimli = isDiscounted(product);

  return (
    <Link to={`/urunler/${product.id}`} className="group block">
      <article>
        {/* Görsel alanı — keskin köşeli, kenardan kenara portre görsel */}
        <div className="relative aspect-2/3 overflow-hidden bg-platinum">
          {gallery.length > 0 ? (
            <HoverScrubImage
              images={gallery}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              touchScrub={touchScrub}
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
            <span className="absolute left-3 top-3 rounded-md border border-slate-300 bg-white/90 px-2.5 py-1 text-xs sm:text-[11px] font-semibold uppercase tracking-wide text-slate-700 backdrop-blur">
              Yeni
            </span>
          )}

          {/* İndirim rozeti — koyu dolgu, sağ üstte */}
          {indirimli && (
            <span className="absolute right-3 top-3 rounded-md bg-slate-900 px-2.5 py-1 text-xs sm:text-[11px] font-semibold uppercase tracking-wide text-white">
              %{discountPercent(product)}
            </span>
          )}
        </div>

        {/* İçerik */}
        <div className="mt-3 px-0.5">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-800">
            {product.name}
          </h3>
          <p className="mt-1 flex items-baseline gap-2 text-sm">
            <span className={indirimli ? "font-semibold text-slate-900" : "text-slate-600"}>
              {formatPrice(product.price)}
            </span>
            {indirimli && (
              <span className="text-xs text-slate-400 line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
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
    </Link>
  );
}
