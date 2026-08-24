// Fiyat biçimlendirme — tek yerden yönetilir (ör. 1.299,90 TL).
const formatter = new Intl.NumberFormat("tr-TR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatPrice(value) {
  return `${formatter.format(value)} TL`;
}
