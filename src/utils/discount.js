// İndirim hesapları — tek yerden yönetilir.
// Veri sözleşmesi: ürünün `price` alanı DAİMA satış (güncel) fiyatıdır.
// İndirimli ürünlerde ayrıca `oldPrice` (üzeri çizili eski fiyat) bulunur.
// Backend geldiğinde de aynı iki alan gönderilirse arayüz değişmez.

export function isDiscounted(product) {
  return Boolean(product?.oldPrice) && product.oldPrice > product.price;
}

// Yüzde indirim — aşağı yuvarlanır (ör. 1199,90 → 899,90 = %25)
export function discountPercent(product) {
  if (!isDiscounted(product)) return 0;
  return Math.round((1 - product.price / product.oldPrice) * 100);
}
