import { useRef, useState } from "react";

// Fare görsel üzerinde soldan sağa hareket ettikçe ürünün galerisindeki
// görseller arasında geçiş yapan "hover scrub" görseli. Tek görselli
// ürünlerde sabit görsel gösterir; galeri boşsa hiçbir şey render etmez
// (çağıran taraf placeholder'ı kendi gösterir).
//
// Dokunmatik ekranda hover olmadığı için parmakla yatay sürükleyince aynı
// geçiş yapılır (touchScrub). Dikey hareket sayfayı kaydırmaya devam eder.
// Yatay kayan şeritlerde (ör. BestSellers) sürükleme şeridi kaydırmalı;
// orada touchScrub={false} verilir.
export default function HoverScrubImage({
  images,
  alt,
  className,
  touchScrub = true,
}) {
  const [index, setIndex] = useState(0);
  // Dokunuşun başladığı nokta + yatay sürüklemeye karar verildi mi?
  const dokunus = useRef(null);
  // Sürükleme sonrası parmak kalkınca gelen tıklama, kartın Link'ini
  // tetikleyip sayfayı değiştirmesin diye işaretlenir.
  const surukledi = useRef(false);

  if (!images.length) return null;

  const cokluGorsel = images.length > 1;
  const dokunmatikAktif = touchScrub && cokluGorsel;

  const scrub = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    const next = Math.min(
      images.length - 1,
      Math.max(0, Math.floor(ratio * images.length)),
    );
    setIndex(next);
  };

  const handlePointerDown = (e) => {
    if (e.pointerType === "mouse") return;
    dokunus.current = { x: e.clientX, y: e.clientY, yatay: false };
    surukledi.current = false;
  };

  const handlePointerMove = (e) => {
    if (!cokluGorsel) return;
    if (e.pointerType === "mouse") {
      scrub(e);
      return;
    }
    const d = dokunus.current;
    if (!dokunmatikAktif || !d) return;
    // Hareket belirgin şekilde yataysa sürükleme say; dikey ise sayfa kaysın
    if (!d.yatay) {
      const dx = Math.abs(e.clientX - d.x);
      const dy = Math.abs(e.clientY - d.y);
      if (dx < 8 || dx < dy) return;
      d.yatay = true;
      surukledi.current = true;
    }
    scrub(e);
  };

  const bitir = () => {
    dokunus.current = null;
  };

  return (
    <img
      src={images[index]}
      alt={alt}
      className={(className ?? "") + (dokunmatikAktif ? " touch-pan-y" : "")}
      loading="lazy"
      draggable={false}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={bitir}
      onPointerCancel={bitir}
      // Fare çıkınca ilk görsele dön; dokunuşta son seçilen görsel kalsın
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setIndex(0);
      }}
      onClick={(e) => {
        if (surukledi.current) {
          e.preventDefault();
          surukledi.current = false;
        }
      }}
    />
  );
}
