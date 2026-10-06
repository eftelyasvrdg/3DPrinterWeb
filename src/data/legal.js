import { ILETISIM } from "./contact";

// Yasal sayfalar — /yasal/:slug rotası bu listeden beslenir; footer'daki
// bağlantılar da aynı listeden üretilir (başlık/adres tek yerde).
// Metinler demo amaçlı özet; yayına almadan önce hukuki olarak gözden geçirilmeli.
export const LEGAL_PAGES = [
  {
    slug: "gizlilik",
    title: "Gizlilik Politikası",
    sections: [
      {
        heading: "Topladığımız bilgiler",
        body: "Sipariş ve hesap işlemleri için ad, e-posta, teslimat adresi ve telefon numarası gibi bilgileri paylaştığın ölçüde işleriz.",
      },
      {
        heading: "Bilgileri nasıl kullanıyoruz",
        body: "Bilgilerin yalnızca siparişini hazırlamak, teslim etmek ve seninle iletişim kurmak için kullanılır; üçüncü taraflara satılmaz.",
      },
      {
        heading: "Haklarınız",
        body: `Verilerine erişmek, düzeltmek ya da silinmesini istemek için ${ILETISIM.email} adresine yazabilirsin.`,
      },
    ],
  },
  {
    slug: "kullanim-sartlari",
    title: "Kullanım Şartları",
    sections: [
      {
        heading: "Ürünler ve fiyatlar",
        body: "Ürün görselleri temsilidir; 3D baskı doğası gereği her parçada küçük doku farkları olabilir. Fiyatlar KDV dahildir ve önceden haber verilmeksizin değişebilir.",
      },
      {
        heading: "Sipariş ve iade",
        body: "Kişiye özel üretilen ürünler dışındaki siparişler, teslimden itibaren 14 gün içinde kullanılmamış olarak iade edilebilir.",
      },
      {
        heading: "Fikri mülkiyet",
        body: "Sitedeki tasarım, görsel ve metinlerin izinsiz kopyalanması ve ticari amaçla kullanılması yasaktır.",
      },
    ],
  },
  {
    slug: "cerezler",
    title: "Çerez Tercihleri",
    sections: [
      {
        heading: "Kullandığımız depolama",
        body: "Site izleme veya reklam çerezi kullanmaz. Sepetin, son görüntülediğin ürünler ve hesap bilgilerin yalnızca tarayıcının yerel depolamasında tutulur.",
      },
      {
        heading: "Tercihlerini yönetmek",
        body: "Bu verileri tarayıcı ayarlarından site verilerini temizleyerek istediğin zaman silebilirsin; bu durumda sepetin ve oturumun sıfırlanır.",
      },
    ],
  },
];

export const legalUrl = (slug) => `/yasal/${slug}`;
