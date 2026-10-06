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
import fpenFront from "../assets/products/fpen/fpen_front.jpeg";
import fpenSide from "../assets/products/fpen/fpen_side.jpeg";
import fpenBack from "../assets/products/fpen/fpen_back.jpeg";
import coatFront from "../assets/products/coat/coat_front.jpeg";
import coatSide from "../assets/products/coat/coat_side.jpeg";
import coatBack from "../assets/products/coat/coat_back.jpeg";
import fjoystickFront from "../assets/products/fjoystick/fjoystick_front.jpeg";
import fjoystickSide from "../assets/products/fjoystick/fjoystick_side.jpeg";
import fjoystickBack from "../assets/products/fjoystick/fjoystick_back.jpeg";
import fjoystickCloseup from "../assets/products/fjoystick/fjoystick_closeup.jpeg";

// Detay sayfası galerisinde gösterilecek en az kare sayısı — gerçek görsel
// yetmezse kalanlar yer tutucuyla tamamlanır (bkz. ProductDetail).
export const MIN_DETAY_GORSEL = 3;

const GALLERIES = {
  // Deneme: ilk ürün pens görselleriyle üç açıdan gösterilir
  // (hover'da soldan sağa görseller arasında geçiş)
  "f16-scale-148": [kalem1, kalem2, kalem3],
  // src/assets/products altındaki ürün fotoğrafları (ön → yan → arka)
  "f16-cockpit": [fpenFront, fpenSide, fpenBack],
  "f16-desk-metal": [coatFront, coatSide, coatBack],
  "f16-keychain": [fjoystickFront, fjoystickSide, fjoystickBack, fjoystickCloseup],
};

// Bir ürünün görsel listesini döndürür.
// Sıra: id eşlemesi → ürünün kendi image alanı → boş dizi (placeholder gösterilir).
export function getGallery(product) {
  if (!product) return [];
  const mapped = GALLERIES[product.id];
  if (mapped?.length) return mapped;
  return product.image ? [product.image] : [];
}
