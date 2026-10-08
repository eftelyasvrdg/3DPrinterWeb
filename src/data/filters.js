// Ürün filtrelerinin ortak tanımları.
// Hem Ürünler sayfası hem de Header'daki mega menü aynı listeyi kullanır ki
// menüden gelen linkler (?fiyat=500-1500) sayfadaki filtreyle birebir eşleşsin.

// Fiyat aralıkları — çoklu seçim (min/max sınırları TL)
export const PRICE_RANGES = [
  { id: "0-500", label: "0 – 500 TL", min: null, max: 500 },
  { id: "500-1500", label: "500 – 1.500 TL", min: 500, max: 1500 },
  { id: "1500-3000", label: "1.500 – 3.000 TL", min: 1500, max: 3000 },
  { id: "3000+", label: "3.000 TL ve üzeri", min: 3000, max: null },
];

// Header'daki "İndirim" sekmesi ve Ürünler sayfası bu sorgu anahtarını
// paylaşır: /urunler?indirim=1 → "İndirimli" filtresi açık gelir.
export const INDIRIM_PARAM = "indirim";

// Kategori sorgu anahtarı: /urunler?kategori=… → o kategori filtresi açık gelir.
// Kategori kartları, mega menü ve footer aynı adresi buradan üretir.
export const KATEGORI_PARAM = "kategori";
export const kategoriUrl = (category) =>
  `/urunler?${KATEGORI_PARAM}=${encodeURIComponent(category)}`;

// Ürün listesindeki kategoriler — veri sırası korunarak tekilleştirilir
export const uniqueCategories = (products) => [
  ...new Set(products.map((p) => p.category)),
];

// Sıralama seçenekleri
export const SORT_OPTIONS = [
  { id: "onerilen", label: "Önerilen" },
  { id: "fiyat-artan", label: "Fiyat: Artan" },
  { id: "fiyat-azalan", label: "Fiyat: Azalan" },
  { id: "yeniler", label: "Yeniler önce" },
  { id: "indirim", label: "İndirim oranı" },
];
