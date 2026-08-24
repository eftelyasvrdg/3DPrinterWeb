import { useState } from "react";

// Fare görsel üzerinde soldan sağa hareket ettikçe ürünün galerisindeki
// görseller arasında geçiş yapan "hover scrub" görseli. Tek görselli
// ürünlerde sabit görsel gösterir; galeri boşsa hiçbir şey render etmez
// (çağıran taraf placeholder'ı kendi gösterir).
export default function HoverScrubImage({ images, alt, className }) {
  const [index, setIndex] = useState(0);

  if (!images.length) return null;

  const handleMove = (e) => {
    if (images.length <= 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    const next = Math.min(
      images.length - 1,
      Math.max(0, Math.floor(ratio * images.length)),
    );
    setIndex(next);
  };

  return (
    <img
      src={images[index]}
      alt={alt}
      className={className}
      loading="lazy"
      onMouseMove={handleMove}
      onMouseLeave={() => setIndex(0)}
    />
  );
}
