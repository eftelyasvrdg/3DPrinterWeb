// İletişim bilgileri — footer ve yasal metinler aynı kaynaktan okur ki
// e-posta/telefon değişince tek yer güncellensin.
export const ILETISIM = {
  email: "info@forge3d.com",
  telefon: "+90 000 000 00 00",
  sehir: "İstanbul, Türkiye",
};

// "tel:" bağlantısı için boşluksuz numara
export const telefonUrl = `tel:${ILETISIM.telefon.replace(/\s/g, "")}`;
export const emailUrl = `mailto:${ILETISIM.email}`;
export const haritaUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ILETISIM.sehir)}`;

// Sosyal medya — şimdilik platformların ana sayfaları; marka hesapları
// açılınca yalnızca bu adresler güncellenir.
export const SOSYAL = [
  { name: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
  { name: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" },
  { name: "x", label: "X", href: "https://x.com/" },
];
