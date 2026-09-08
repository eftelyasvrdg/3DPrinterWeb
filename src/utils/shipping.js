// Ücretsiz kargo barajı — tek yerden yönetilir. Header'daki duyuru şeridi,
// mini sepet ve sepet sayfası aynı değeri kullanır ki tutarsızlık olmasın.
export const UCRETSIZ_KARGO_LIMITI = 2000;

// Sepet ara toplamına göre kargo durumu.
// kalan: ücretsiz kargoya kaç TL kaldığı (baraj aşıldıysa 0)
// oran: ilerleme çubuğu için 0–1 arası doluluk
export function kargoDurumu(subtotal) {
  const kalan = Math.max(0, UCRETSIZ_KARGO_LIMITI - subtotal);
  return {
    ucretsiz: kalan === 0,
    kalan,
    oran: Math.min(1, subtotal / UCRETSIZ_KARGO_LIMITI),
  };
}
