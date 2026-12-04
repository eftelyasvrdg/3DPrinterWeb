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

// Ürünler sayfasındaki kategori filtreleri — sabit liste ve sıra.
// value: products.json'daki `category` alanıyla birebir eşleşir (filtreleme).
// label: kullanıcıya gösterilen ad.
export const CATEGORY_FILTERS = [
  { value: "Uçak Modelleri", label: "Uçak Modelleri" },
  { value: "Masaüstü", label: "Masaüstü Modeller" },
  { value: "Talon Kalemleri", label: "Talon Kalemleri" },
  { value: "Aksesuar", label: "Aksesuarlar" },
];

// Renk filtreleri — ürünlerin özel renk adları (ör. "Olive Yeşil", "Füze
// Grisi", "Deri Kahve", "Antrasit") burada geniş renk ailelerine toplanır.
// keywords: renk adında geçince o aileye sayılır (küçük harf, Türkçe).
export const COLOR_FAMILIES = [
  { name: "Yeşil", hex: "#4a5d3a", keywords: ["yeşil", "haki", "olive", "camo"] },
  {
    name: "Gri",
    hex: "#9a9ea2",
    keywords: ["gri", "gümüş", "antrasit", "titanyum", "platin"],
  },
  { name: "Kahverengi", hex: "#94664a", keywords: ["kahve", "deri", "bronz"] },
  { name: "Siyah", hex: "#1a1a1a", keywords: ["siyah"] },
  { name: "Mavi", hex: "#2b4a8f", keywords: ["mavi", "lacivert"] },
];

// Bir ürün renginin (ör. "Olive Yeşil") hangi renk ailesine düştüğünü bulur.
export const renkAilesi = (colorName = "") => {
  const ad = colorName.toLocaleLowerCase("tr");
  return (
    COLOR_FAMILIES.find((f) => f.keywords.some((k) => ad.includes(k)))?.name ??
    null
  );
};

// Ürün, seçili renk ailelerinden en az birine uyuyor mu?
// Renk dairesi olmayan ürünler, isteğe bağlı `renkAileleri` alanıyla
// doğrudan bir/birkaç aileye atanabilir (ör. AIM-9X → ["Gri"]).
export const urunRenkAilesindeMi = (product, families) => {
  const acik = product.renkAileleri ?? [];
  if (acik.some((f) => families.includes(f))) return true;
  return (product.colors ?? []).some((c) => families.includes(renkAilesi(c.name)));
};

// Sıralama seçenekleri
export const SORT_OPTIONS = [
  { id: "onerilen", label: "Önerilen" },
  { id: "fiyat-artan", label: "Fiyat: Artan" },
  { id: "fiyat-azalan", label: "Fiyat: Azalan" },
  { id: "yeniler", label: "Yeniler önce" },
  { id: "indirim", label: "İndirim oranı" },
];
