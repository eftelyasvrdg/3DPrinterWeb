// Google ile giriş — gerçek yönlendirme (OAuth 2.0 implicit akışı).
//
// Backend olmadığı için token doğrudan tarayıcıda alınır: kullanıcı Google
// hesap seçme ekranına gider, dönüşte adresin çıpasında (#access_token=…)
// gelen jetonla profil bilgisi çekilir. Java backend hazır olduğunda burası
// "code" akışına (jetonu sunucunun alması) çevrilmelidir.
//
// Client ID projeye .env dosyasından verilir:
//   VITE_GOOGLE_CLIENT_ID=xxxxx.apps.googleusercontent.com
// Google Cloud Console'da "Yetkili yönlendirme URI'leri" listesine bu
// sayfanın adresi (ör. http://localhost:5173/hesap) eklenmiş olmalı.

const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const STATE_KEY = "google_oauth_state";

// Client ID tanımlı değilse buton kullanıcıya durumu açıkça söyler.
export const googleHazir = Boolean(CLIENT_ID);

function donusAdresi() {
  return `${window.location.origin}/hesap`;
}

// Client ID yokken: Google'ın kendi giriş sayfası yeni sekmede açılır.
// Kullanıcı Google'a girer ama siteye kimlik bilgisiyle DÖNMEZ — bunun için
// aşağıdaki gerçek OAuth akışı (client ID) gerekir.
export function googleGirisSayfasiniAc() {
  window.open(
    "https://accounts.google.com/signin",
    "_blank",
    "noopener,noreferrer",
  );
}

// Kullanıcıyı Google'ın hesap seçme ekranına gönderir.
export function googleGirisBaslat() {
  // state: dönüşte yanıtın bizim başlattığımız istekten geldiğini doğrular
  const state = crypto.randomUUID();
  window.sessionStorage.setItem(STATE_KEY, state);

  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    redirect_uri: donusAdresi(),
    response_type: "token",
    scope: "openid email profile",
    state,
    prompt: "select_account",
  });

  window.location.assign(
    `https://accounts.google.com/o/oauth2/v2/auth?${params}`,
  );
}

// Google'dan dönüşte çağrılır. Çıpada jeton yoksa null döner (normal ziyaret).
// Jeton varsa profil bilgisi çekilip { ad, eposta } olarak verilir.
export async function googleDonusunuIsle() {
  const cipa = window.location.hash.slice(1);
  if (!cipa) return null;

  const params = new URLSearchParams(cipa);
  const token = params.get("access_token");
  const hata = params.get("error");
  if (!token && !hata) return null;

  // Jeton adres çubuğunda kalmasın
  window.history.replaceState(
    null,
    "",
    window.location.pathname + window.location.search,
  );

  const beklenenState = window.sessionStorage.getItem(STATE_KEY);
  window.sessionStorage.removeItem(STATE_KEY);

  if (hata) throw new Error("Google girişi tamamlanmadı.");
  if (!beklenenState || params.get("state") !== beklenenState) {
    throw new Error("Google yanıtı doğrulanamadı, lütfen tekrar dene.");
  }

  const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Google profil bilgisi alınamadı.");

  const kullanici = await res.json();
  return { ad: kullanici.name ?? "", eposta: kullanici.email ?? "" };
}
