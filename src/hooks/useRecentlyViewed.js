import { useEffect, useState } from "react";

// Son görüntülenen ürünler — CartContext gibi localStorage'da tutulur ki
// sayfa yenilense de liste kaybolmasın. Sadece ürün id'leri saklanır;
// isim/fiyat gibi alanlar her zaman güncel veriden okunur.
const STORAGE_KEY = "forge-son-gezilen";
// Listede tutulacak en fazla ürün (en yeni en başta)
const LIMIT = 8;

function oku() {
  if (typeof window === "undefined") return [];
  try {
    const ham = window.localStorage.getItem(STORAGE_KEY);
    const liste = ham ? JSON.parse(ham) : [];
    return Array.isArray(liste) ? liste.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function yaz(liste) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(liste));
  } catch {
    // localStorage kapalıysa (gizli sekme vb.) sessizce yok say
  }
}

// productId verilirse o ürün listenin başına eklenir (tekrar varsa öne taşınır).
// Dönen `recentIds` her zaman kaydın o anki hali — açılan ürünün kendisi de
// içinde olabilir, ayıklama çağıran tarafta yapılır.
export function useRecentlyViewed(productId) {
  const [recentIds, setRecentIds] = useState(oku);

  useEffect(() => {
    if (!productId) return;
    // Gösterilen liste, bu ürüne girilmeden ÖNCEKİ kayıttır: böylece bir
    // üründen diğerine geçildiğinde önceki ürün listede görünür, açık olan
    // ürün ise (kayda yazılsa da) kendi bölümünde çıkmaz.
    const onceki = oku();
    setRecentIds(onceki);
    yaz([productId, ...onceki.filter((id) => id !== productId)].slice(0, LIMIT));
  }, [productId]);

  return recentIds;
}
