// Ürün görselleri — id → görsel dizisi eşlemesi.
//
// Neden burada? public/products.json içindeki `image` alanı bir URL bekler;
// bu görseller ise src/assets altında ve Vite tarafından paketlenir (hash'li
// dosya adı). Bu yüzden paketlenen görseller kodda import edilip ürün id'sine
// bağlanır. Backend gerçek görsel URL'leri döndürmeye başlayınca bu dosya
// boşaltılabilir; getGallery zaten ürünün kendi `image` alanına düşer.
import kalem1 from "../assets/pens/kalem1.png";
import kalem2 from "../assets/pens/kalem2.png";
import kalem3 from "../assets/pens/kalem3.png";

// Detay sayfası galerisinde gösterilecek en az kare sayısı — gerçek görsel
// yetmezse kalanlar yer tutucuyla tamamlanır (bkz. ProductDetail).
export const MIN_DETAY_GORSEL = 3;

const GALLERIES = {
  // Deneme: ilk ürün pens görselleriyle üç açıdan gösterilir
  // (hover'da soldan sağa görseller arasında geçiş)
  "f16-scale-148": [kalem1, kalem2, kalem3],
};

// Bir ürünün görsel listesini döndürür.
// Sıra: id eşlemesi → ürünün kendi image alanı → boş dizi (placeholder gösterilir).
export function getGallery(product) {
  if (!product) return [];
  const mapped = GALLERIES[product.id];
  if (mapped?.length) return mapped;
  return product.image ? [product.image] : [];
}
