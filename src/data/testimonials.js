// Müşteri yorumları — şimdilik statik (mock) veri.
// İleride gerçek backend'e bağlanınca useProducts gibi bir useReviews
// hook'una taşınabilir; component'in beklediği alan yapısı aynı kalır:
//   { author: { name, handle, avatar }, text, href? }
export const testimonials = [
  {
    author: {
      name: "Kaan Demirci",
      handle: "Model Uçak Kol+eksiyoncusu",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    },
    text: "F-16 baskısının panel çizgileri ve hava alıkları inanılmaz keskin çıktı. Vitrinimin en çok sorulan parçası oldu.",
  },
  {
    author: {
      name: "Elif Yıldırım",
      handle: "Havacılık Mühendisi",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    },
    text: "Ölçek doğruluğu bir eğitim maketinde beklediğimin çok üstünde. Malzeme kalitesi ve yüzey işçiliği kusursuz.",
  },
  {
    author: {
      name: "Mert Aksoy",
      handle: "Koleksiyoner",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    text: "Füze modelini hediye olarak aldım, kutusundan detaylı çıktı. Kargolama da bir o kadar özenliydi.",
  },
  {
    author: {
      name: "Zeynep Kara",
      handle: "Mimar",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    text: "Özel ölçü talebimi hızlıca karşıladılar. Baskı çözünürlüğü o kadar iyi ki katman izi neredeyse görünmüyor.",
  },
  {
    author: {
      name: "Burak Şahin",
      handle: "Öğretmen",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    text: "Öğrencilerim için sipariş ettiğim maketler dersi bambaşka bir yere taşıdı. Dayanıklılığı da cabası.",
  },
  {
    author: {
      name: "Selin Arslan",
      handle: "Ürün Tasarımcısı",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    },
    text: "Prototip baskıda renk ve doku sadakati harika. Aynı ekiple çalışmaya devam edeceğiz, kesinlikle tavsiye ederim.",
  },
];
