// Ürün görselleri — id → görsel dizisi eşlemesi.
//
// Neden burada? public/products.json içindeki `image` alanı bir URL bekler;
// bu görseller ise src/assets altında ve Vite tarafından paketlenir (hash'li
// dosya adı). Bu yüzden paketlenen görseller kodda import edilip ürün id'sine
// bağlanır. Backend gerçek görsel URL'leri döndürmeye başlayınca bu dosya
// boşaltılabilir; getGallery zaten ürünün kendi `image` alanına düşer.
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
import aim120_1 from "../assets/products/aim120/aim120_1.jpeg";
import aim120_2 from "../assets/products/aim120/aim120_2.jpeg";
import aim120_3 from "../assets/products/aim120/aim120_3.jpeg";
import aim120_4 from "../assets/products/aim120/aim120_4.jpeg";
import hellfire_1 from "../assets/products/hellfire/hellfire_1.jpeg";
import hellfire_2 from "../assets/products/hellfire/hellfire_2.jpeg";
import hellfire_3 from "../assets/products/hellfire/hellfire_3.jpeg";
import hellfire_4 from "../assets/products/hellfire/hellfire_4.jpeg";
import oturanPilot_1 from "../assets/products/oturan_pilot/oturan_pilot_1.jpeg";
import oturanPilot_2 from "../assets/products/oturan_pilot/oturan_pilot_2.jpeg";
import pilot_1 from "../assets/products/pilot/pilot_1.jpeg";
import pilot_2 from "../assets/products/pilot/pilot_2.jpeg";
import pilot_3 from "../assets/products/pilot/pilot_3.jpeg";
import pilotBust_1 from "../assets/products/pilot_bust/pilot_bust_1.jpeg";
import pilotBust_2 from "../assets/products/pilot_bust/pilot_bust_2.jpeg";
import pilotBust_3 from "../assets/products/pilot_bust/pilot_bust_3.jpeg";
import pilotBust_4 from "../assets/products/pilot_bust/pilot_bust_4.jpeg";

// Detay sayfası galerisinde gösterilecek en az kare sayısı — gerçek görsel
// yetmezse kalanlar yer tutucuyla tamamlanır (bkz. ProductDetail).
export const MIN_DETAY_GORSEL = 2;

const GALLERIES = {
  // src/assets/products altındaki ürün fotoğrafları (ön → yan → arka)
  "f16-cockpit": [fpenFront, fpenSide, fpenBack],
  "f16-desk-metal": [coatFront, coatSide, coatBack],
  "f16-keychain": [fjoystickFront, fjoystickSide, fjoystickBack, fjoystickCloseup],
  "aim120-amraam": [aim120_4, aim120_1, aim120_2, aim120_3],
  "hellfire-agm114": [hellfire_3, hellfire_1, hellfire_2, hellfire_4],
  "oturan-pilot": [oturanPilot_1, oturanPilot_2],
  "pilot-bust": [pilot_1, pilot_2, pilot_3],
  "pilot-bust-klasik": [pilotBust_1, pilotBust_2, pilotBust_3, pilotBust_4],
};

// Bir ürünün görsel listesini döndürür.
// Sıra: id eşlemesi → ürünün kendi image alanı → boş dizi (placeholder gösterilir).
export function getGallery(product) {
  if (!product) return [];
  const mapped = GALLERIES[product.id];
  if (mapped?.length) return mapped;
  return product.image ? [product.image] : [];
}
