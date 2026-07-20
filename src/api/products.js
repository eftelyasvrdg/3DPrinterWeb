// Ürün verisine erişimin TEK noktası.
// Şu an statik JSON'dan okuyoruz. Java backend hazır olunca
// yalnızca aşağıdaki URL'yi "/api/products" yapman yeterli —
// arayüz kodunun hiçbir yerini değiştirmezsin.
const PRODUCTS_URL = "/products.json";

export async function getProducts() {
  const res = await fetch(PRODUCTS_URL);
  if (!res.ok) {
    throw new Error(`Ürünler yüklenemedi (HTTP ${res.status})`);
  }
  return res.json();
}
