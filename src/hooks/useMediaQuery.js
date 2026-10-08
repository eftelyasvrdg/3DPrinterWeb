import { useEffect, useState } from "react";

// Bir CSS medya sorgusunun o an eşleşip eşleşmediğini döndürür; ekran
// boyutu değişince (ör. telefon döndürülünce) kendiliğinden güncellenir.
// Kullanım: const mobil = useMediaQuery("(max-width: 39.98rem)");
export function useMediaQuery(query) {
  const [eslesiyor, setEslesiyor] = useState(
    () => window.matchMedia(query).matches,
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setEslesiyor(e.matches);
    // Sorgu değiştiyse ilk değeri de yenile
    setEslesiyor(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);

  return eslesiyor;
}
