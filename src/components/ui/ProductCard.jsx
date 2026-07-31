import { useState } from "react";
import { motion } from "framer-motion";

// Etkileşimli ürün kartı — referans "product-card" bileşeninin bu projeye
// (JSX + framer-motion + marka tokenları) uyarlanmış hâli.
//   • Alt kısımda renk seçici noktalar; seçili olanın etrafında yumuşak,
//     layout animasyonlu bir halka (framer-motion `layoutId`) kayar.
//   • Görselin üzerine gelince ürün hafifçe kalkar/döner (hover durumu).
// Tek füze görseli, her "renk" için CSS filtresiyle farklı kaplamaya boyanır.

// Halka için yaylı geçiş (referanstaki springTransition ile aynı his)
const springTransition = { type: "spring", stiffness: 500, damping: 50, mass: 1 };

// Kart id'si benzersiz olsun ki birden fazla kart aynı sayfada çakışmasın
export default function ProductCard({
  id = "urun",
  image,
  colors,
  className = "",
}) {
  const [activeColor, setActiveColor] = useState(0);
  const secili = colors[activeColor];

  return (
    <div className={`relative ${className}`}>
      {/* Görsel alanı — sabit en/boy oranı (referanstaki aspect-video) */}
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl">
        <motion.img
          key={secili.name}
          src={image}
          alt={`Füze modeli — ${secili.name} kaplama`}
          className="absolute inset-0 h-full w-full cursor-pointer object-contain p-6 drop-shadow-lg"
          style={{ filter: secili.filter }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          whileHover={{ y: -8, rotate: -2, scale: 1.05 }}
        />
      </div>

      {/* Renk seçici — noktaların üzerine gelince kaplama değişir */}
      <div className="mt-4 flex items-center gap-3 px-1">
        {colors.map((renk, index) => (
          <button
            key={renk.name}
            type="button"
            aria-label={`${renk.name} kaplamayı göster`}
            aria-pressed={index === activeColor}
            title={renk.name}
            onMouseEnter={() => setActiveColor(index)}
            onFocus={() => setActiveColor(index)}
            onClick={() => setActiveColor(index)}
            className="relative size-5 cursor-pointer appearance-none rounded-full border border-black/10"
            style={{ backgroundColor: renk.thumb }}
          >
            {index === activeColor && (
              <motion.span
                layoutId={`${id}-secili-halka`}
                className="absolute -left-0.75 -top-0.75 size-5.5 rounded-full border-2 border-sage"
                transition={springTransition}
              />
            )}
          </button>
        ))}

        {/* Seçili kaplamanın adı — küçük etiket */}
        <span className="ml-2 text-sm font-medium text-slate-500">
          {secili.name}
        </span>
      </div>
    </div>
  );
}
