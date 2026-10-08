import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import {
  googleHazir,
  googleGirisBaslat,
  googleGirisSayfasiniAc,
  googleDonusunuIsle,
} from "../utils/googleAuth";
import Footer from "../components/Footer";
import { fadeInUp } from "../motion";
import girisGorseli from "../assets/urunler_header1.jpg";

// Profil alanı — backend'de henüz bir hesap/kimlik doğrulama sistemi yok,
// bu yüzden bilgiler bu tarayıcıda localStorage'da tutulur. Java backend
// hazır olduğunda burası gerçek kullanıcı verisine bağlanabilir; arayüz
// (sekmeler, form alanları) aynı kalır.

const PROFIL_KEY = "forge-profil";
const ADRES_KEY = "forge-adresler";
const OTURUM_KEY = "forge-oturum";

const bosProfil = { ad: "", eposta: "", telefon: "" };

function oku(key, varsayilan) {
  if (typeof window === "undefined") return varsayilan;
  try {
    const ham = window.localStorage.getItem(key);
    return ham ? JSON.parse(ham) : varsayilan;
  } catch {
    return varsayilan;
  }
}

const icons = {
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20a8 8 0 0 1 16 0" />
    </>
  ),
  box: (
    <>
      <path d="M21 8 12 3 3 8l9 5 9-5Z" />
      <path d="M3 8v8l9 5 9-5V8" />
      <path d="M12 13v8" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  logout: (
    <>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="M16 17l5-5-5-5" />
      <path d="M21 12H9" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  trash: (
    <>
      <path d="M4 7h16" />
      <path d="M10 11v6M14 11v6" />
      <path d="M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13" />
      <path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  eyeOff: (
    <>
      <path d="M3 3l18 18" />
      <path d="M10.6 10.6a3 3 0 0 0 4.24 4.24" />
      <path d="M9.9 4.24A10.4 10.4 0 0 1 12 4c6.5 0 10 7 10 7a15.7 15.7 0 0 1-4.05 4.9M6.1 6.1A15.6 15.6 0 0 0 2 11s3.5 7 10 7c1.16 0 2.24-.2 3.22-.55" />
    </>
  ),
};

// Google "G" logomarkı — çok renkli olduğu için ortak Icon (tek renk/stroke)
// yardımcısından ayrı, kendi SVG'siyle çizilir.
function GoogleIcon({ className = "h-4.5 w-4.5" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l6-6C34.5 5.1 29.6 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21 21-9.4 21-21c0-1.3-.1-2.7-.4-3.5Z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.5 15.1 18.9 12 24 12c3.1 0 5.8 1.1 8 3l6-6C34.5 5.1 29.6 3 24 3c-7.7 0-14.4 4.3-17.7 10.7Z"
      />
      <path
        fill="#4CAF50"
        d="M24 45c5.2 0 10-2 13.5-5.2l-6.2-5.2C29.3 36.7 26.8 37.5 24 37.5c-5.2 0-9.6-3.3-11.2-8l-6.5 5C9.5 40.6 16.2 45 24 45Z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.2 5.7l6.2 5.2C39.9 36.4 43 30.9 43 24c0-1.3-.1-2.7-.4-3.5Z"
      />
    </svg>
  );
}

function Icon({ name, className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

// Tutarlı, ince çerçeveli form alanı — ürün detayındaki input diliyle aynı.
// Mobilde yazı 16px (text-base): daha küçük olursa iOS Safari odaklanınca
// sayfayı otomatik yakınlaştırır.
function Alan({ label, ...props }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.16em] text-slate-400">
        {label}
      </span>
      <input
        {...props}
        className="mt-2 h-11 w-full border border-slate-200 px-3.5 text-base text-slate-900 outline-none transition-colors focus:border-slate-900 sm:text-sm"
      />
    </label>
  );
}

// Şifre alanı — Alan ile aynı görünüm, sağda göster/gizle ikon butonu var.
function SifreAlani({ label, ...props }) {
  const [goster, setGoster] = useState(false);
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.16em] text-slate-400">
        {label}
      </span>
      <div className="mt-2 flex h-11 items-center border border-slate-200 transition-colors focus-within:border-slate-900">
        <input
          {...props}
          type={goster ? "text" : "password"}
          className="h-full w-full bg-transparent px-3.5 text-base text-slate-900 outline-none sm:text-sm"
        />
        <button
          type="button"
          onClick={() => setGoster((v) => !v)}
          aria-label={goster ? "Şifreyi gizle" : "Şifreyi göster"}
          className="grid h-full w-10 shrink-0 place-items-center text-slate-400 transition-colors hover:text-slate-800"
        >
          <Icon name={goster ? "eyeOff" : "eye"} className="h-4 w-4" />
        </button>
      </div>
    </label>
  );
}

// Oturum açılmamışken gösterilen giriş/kayıt formu. Henüz bir kimlik
// doğrulama backend'i olmadığı için "giriş" burada mock'tur: girilen
// bilgiler kabul edilip yerel profil olarak kaydedilir. Google butonu ve
// "şifremi unuttum" da aynı sebeple bir bilgi notu gösterir — sessizce
// hiçbir şey yapmak yerine durumu açıkça söylerler. Java backend hazır
// olduğunda burası gerçek bir auth isteğine bağlanabilir.
function GirisEkrani({ onGiris, disHata = "" }) {
  const [mod, setMod] = useState("giris"); // "giris" | "kayit"
  const [form, setForm] = useState({ ad: "", eposta: "", sifre: "", sifreTekrar: "" });
  const [sozlesme, setSozlesme] = useState(false);
  const [hata, setHata] = useState("");
  const [not, setNot] = useState("");

  const alan = (key) => ({
    value: form[key],
    onChange: (e) => {
      setHata("");
      setNot("");
      setForm((p) => ({ ...p, [key]: e.target.value }));
    },
  });

  const modDegistir = (id) => {
    setMod(id);
    setHata("");
    setNot("");
  };

  // Kayıt sırasında canlı gösterilen şifre kuralları — kullanıcı gönder'e
  // basmadan neyin eksik olduğunu görür.
  const sifreKurallari = [
    { etiket: "En az 8 karakter", gecerli: form.sifre.length >= 8 },
    { etiket: "En az bir harf", gecerli: /[a-zA-ZçğıöşüÇĞİÖŞÜ]/.test(form.sifre) },
    { etiket: "En az bir rakam", gecerli: /\d/.test(form.sifre) },
  ];
  const sifreGecerli = sifreKurallari.every((k) => k.gecerli);
  const epostaGecerli = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.eposta.trim());
  const sifrelerEsit =
    form.sifreTekrar.length > 0 && form.sifre === form.sifreTekrar;

  const gonder = (e) => {
    e.preventDefault();
    const eposta = form.eposta.trim().toLowerCase();

    if (!epostaGecerli) return setHata("Geçerli bir e-posta adresi gir.");
    if (!form.sifre) return setHata("Şifre gerekli.");

    if (mod === "kayit") {
      if (form.ad.trim().split(/\s+/).length < 2) {
        return setHata("Ad ve soyadını birlikte yaz.");
      }
      if (!sifreGecerli) return setHata("Şifre kurallarını karşılamıyor.");
      if (form.sifre !== form.sifreTekrar) return setHata("Şifreler eşleşmiyor.");
      if (!sozlesme) {
        return setHata("Devam etmek için üyelik sözleşmesini onaylaman gerekiyor.");
      }
    }

    onGiris({ ad: form.ad.trim(), eposta });
  };

  const googleTikla = () => {
    // Client ID tanımlıysa gerçek OAuth akışı: Google hesap seçme ekranına
    // gidilir ve dönüşte hesap bilgisiyle oturum açılır.
    if (googleHazir) {
      googleGirisBaslat();
      return;
    }
    // Tanımlı değilse en azından Google'ın giriş sayfası açılır; hesabın
    // siteye dönebilmesi için client ID gerektiğini not olarak söyler.
    googleGirisSayfasiniAc();
    setNot(
      "Google giriş sayfası yeni sekmede açıldı. Hesabınla doğrudan buraya dönebilmen için .env dosyasına VITE_GOOGLE_CLIENT_ID eklenmeli.",
    );
  };

  return (
    <div className="w-full max-w-sm">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
        {mod === "giris" ? "Tekrar Hoş Geldin" : "Hesap Oluştur"}
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        {mod === "giris"
          ? "Siparişlerini takip etmek için giriş yap."
          : "Hızlı sipariş ve takip için hesabını oluştur."}
      </p>

      {/* Google ile devam et — gerçek Google hesap seçme ekranına yönlendirir */}
      <button
        type="button"
        onClick={googleTikla}
        className="mt-7 flex h-12 w-full items-center justify-center gap-3 rounded-full bg-slate-900/5 text-sm font-medium text-slate-700 ring-1 ring-slate-900/10 transition-colors hover:bg-slate-900/10"
      >
        <GoogleIcon />
        Google ile devam et
      </button>

      <div className="my-6 flex items-center gap-4">
        <span className="h-px w-full bg-slate-200" />
        <span className="shrink-0 text-xs uppercase tracking-wide text-slate-400">
          veya e-posta ile
        </span>
        <span className="h-px w-full bg-slate-200" />
      </div>

      {/* Giriş / Kayıt sekmeleri — ürün detayındaki sekme diliyle aynı */}
      <div className="flex gap-6 border-b border-slate-200">
        {[
          { id: "giris", label: "Giriş Yap" },
          { id: "kayit", label: "Kayıt Ol" },
        ].map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => modDegistir(s.id)}
            className={
              "relative pb-3.5 text-xs sm:text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors " +
              (mod === s.id ? "text-slate-900" : "text-slate-400 hover:text-slate-700")
            }
          >
            {s.label}
            {mod === s.id && (
              <motion.span
                layoutId="giris-sekme-cizgi"
                className="absolute inset-x-0 -bottom-px h-px bg-slate-900"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
          </button>
        ))}
      </div>

      <form onSubmit={gonder} className="mt-6 space-y-5">
        {mod === "kayit" && (
          <Alan
            label="Ad Soyad"
            type="text"
            autoComplete="name"
            placeholder="Adın Soyadın"
            {...alan("ad")}
          />
        )}
        <Alan
          label="E-posta"
          type="email"
          autoComplete="email"
          placeholder="ornek@eposta.com"
          {...alan("eposta")}
        />
        <SifreAlani
          label="Şifre"
          autoComplete={mod === "giris" ? "current-password" : "new-password"}
          placeholder="••••••••"
          {...alan("sifre")}
        />

        {/* Kayıtta şifre kuralları canlı olarak işaretlenir */}
        {mod === "kayit" && form.sifre.length > 0 && (
          <ul className="-mt-2 space-y-1">
            {sifreKurallari.map((k) => (
              <li
                key={k.etiket}
                className={
                  "flex items-center gap-2 text-xs " +
                  (k.gecerli ? "text-slate-600" : "text-slate-400")
                }
              >
                <span
                  className={
                    "h-1.5 w-1.5 rounded-full " +
                    (k.gecerli ? "bg-slate-900" : "bg-slate-300")
                  }
                />
                {k.etiket}
              </li>
            ))}
          </ul>
        )}

        {mod === "kayit" && (
          <div>
            <SifreAlani
              label="Şifre (Tekrar)"
              autoComplete="new-password"
              placeholder="••••••••"
              {...alan("sifreTekrar")}
            />
            {form.sifreTekrar.length > 0 && !sifrelerEsit && (
              <p className="mt-1.5 text-xs text-red-500">Şifreler eşleşmiyor.</p>
            )}
          </div>
        )}

        {/* Üyelik sözleşmesi onayı — kayıt için zorunlu */}
        {mod === "kayit" && (
          <label className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-500">
            <input
              type="checkbox"
              checked={sozlesme}
              onChange={(e) => {
                setHata("");
                setSozlesme(e.target.checked);
              }}
              className="mt-0.5 h-4 w-4 shrink-0 accent-slate-900"
            />
            <span>
              Üyelik sözleşmesini ve kişisel verilerin işlenmesine ilişkin
              aydınlatma metnini okudum, onaylıyorum.
            </span>
          </label>
        )}

        {mod === "giris" && (
          <div className="flex items-center justify-between text-xs text-slate-500">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="h-4 w-4 accent-slate-900" />
              Beni hatırla
            </label>
            <button
              type="button"
              onClick={() =>
                setNot(
                  "Şifre sıfırlama e-postası göndermek için backend hazır olduğunda bu adım aktif olacak.",
                )
              }
              className="font-medium text-slate-600 transition-colors hover:text-slate-900 hover:underline"
            >
              Şifremi unuttum
            </button>
          </div>
        )}

        {(hata || disHata) && (
          <p className="text-xs font-medium text-red-500">{hata || disHata}</p>
        )}
        {not && <p className="text-xs leading-relaxed text-slate-500">{not}</p>}

        <motion.button
          type="submit"
          whileTap={{ scale: 0.985 }}
          className="flex h-11 w-full items-center justify-center bg-slate-900 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-brand"
        >
          {mod === "giris" ? "Giriş Yap" : "Hesap Oluştur"}
        </motion.button>
      </form>
    </div>
  );
}

// Boş durum — sepet sayfasındaki ile aynı görsel dil
function BosDurum({ icon, title, desc, ctaLabel, ctaTo }) {
  return (
    <div className="flex flex-col items-center gap-4 border border-slate-200 px-6 py-16 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-full bg-platinum text-slate-400">
        <Icon name={icon} className="h-7 w-7" />
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-900">{title}</p>
        <p className="mt-1 text-sm text-slate-500">{desc}</p>
      </div>
      {ctaTo && (
        <Link
          to={ctaTo}
          className="mt-1 inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand"
        >
          {ctaLabel}
        </Link>
      )}
    </div>
  );
}

function ProfilBilgileri({ profil, setProfil }) {
  const [taslak, setTaslak] = useState(profil);
  const [kaydedildi, setKaydedildi] = useState(false);

  useEffect(() => setTaslak(profil), [profil]);

  useEffect(() => {
    if (!kaydedildi) return;
    const t = setTimeout(() => setKaydedildi(false), 2000);
    return () => clearTimeout(t);
  }, [kaydedildi]);

  const kaydet = (e) => {
    e.preventDefault();
    setProfil(taslak);
    setKaydedildi(true);
  };

  return (
    <form onSubmit={kaydet} className="border border-slate-200 p-6 sm:p-8">
      <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-800">
        Profil Bilgileri
      </h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Alan
          label="Ad Soyad"
          type="text"
          placeholder="Adın Soyadın"
          value={taslak.ad}
          onChange={(e) => setTaslak((p) => ({ ...p, ad: e.target.value }))}
        />
        <Alan
          label="E-posta"
          type="email"
          placeholder="ornek@eposta.com"
          value={taslak.eposta}
          onChange={(e) => setTaslak((p) => ({ ...p, eposta: e.target.value }))}
        />
        <Alan
          label="Telefon"
          type="tel"
          placeholder="05xx xxx xx xx"
          value={taslak.telefon}
          onChange={(e) => setTaslak((p) => ({ ...p, telefon: e.target.value }))}
        />
      </div>

      <div className="mt-7 flex items-center gap-4">
        <motion.button
          type="submit"
          whileTap={{ scale: 0.985 }}
          className="flex h-11 items-center justify-center gap-2 bg-slate-900 px-7 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-brand"
        >
          Kaydet
        </motion.button>
        {kaydedildi && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand"
          >
            <Icon name="check" className="h-3.5 w-3.5" />
            Bilgilerin kaydedildi
          </motion.span>
        )}
      </div>
    </form>
  );
}

function Siparislerim() {
  return (
    <BosDurum
      icon="box"
      title="Henüz siparişin yok"
      desc="Verdiğin siparişler burada, kargo durumuyla birlikte listelenecek."
      ctaLabel="Ürünlere Göz At"
      ctaTo="/urunler"
    />
  );
}

function Adreslerim() {
  const [adresler, setAdresler] = useState(() => oku(ADRES_KEY, []));
  const [formAcik, setFormAcik] = useState(false);
  const [taslak, setTaslak] = useState({ baslik: "", satir: "", sehir: "", telefon: "" });

  useEffect(() => {
    window.localStorage.setItem(ADRES_KEY, JSON.stringify(adresler));
  }, [adresler]);

  const ekle = (e) => {
    e.preventDefault();
    if (!taslak.baslik.trim() || !taslak.satir.trim()) return;
    setAdresler((prev) => [...prev, { ...taslak, id: crypto.randomUUID() }]);
    setTaslak({ baslik: "", satir: "", sehir: "", telefon: "" });
    setFormAcik(false);
  };

  const sil = (id) => setAdresler((prev) => prev.filter((a) => a.id !== id));

  return (
    <div>
      {adresler.length === 0 && !formAcik ? (
        <BosDurum
          icon="pin"
          title="Kayıtlı adresin yok"
          desc="Hızlı sipariş verebilmen için teslimat adresini ekle."
        />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {adresler.map((a) => (
            <li key={a.id} className="border border-slate-200 p-5">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-800">
                  {a.baslik}
                </p>
                <button
                  type="button"
                  onClick={() => sil(a.id)}
                  aria-label={`${a.baslik} adresini sil`}
                  className="text-slate-300 transition-colors hover:text-slate-700"
                >
                  <Icon name="trash" className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{a.satir}</p>
              {a.sehir && <p className="mt-1 text-sm text-slate-500">{a.sehir}</p>}
              {a.telefon && <p className="mt-1 text-sm text-slate-500">{a.telefon}</p>}
            </li>
          ))}
        </ul>
      )}

      {formAcik ? (
        <form
          onSubmit={ekle}
          className="mt-6 border border-slate-200 p-6 sm:p-8"
        >
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-800">
            Yeni Adres
          </h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Alan
              label="Adres Başlığı"
              type="text"
              placeholder="Ev, İş…"
              value={taslak.baslik}
              onChange={(e) => setTaslak((p) => ({ ...p, baslik: e.target.value }))}
              required
            />
            <Alan
              label="Şehir"
              type="text"
              placeholder="İstanbul"
              value={taslak.sehir}
              onChange={(e) => setTaslak((p) => ({ ...p, sehir: e.target.value }))}
            />
            <label className="block sm:col-span-2">
              <span className="text-xs uppercase tracking-[0.16em] text-slate-400">
                Adres
              </span>
              <textarea
                rows={3}
                placeholder="Mahalle, cadde, sokak, no…"
                value={taslak.satir}
                onChange={(e) => setTaslak((p) => ({ ...p, satir: e.target.value }))}
                required
                className="mt-2 w-full resize-none border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-slate-900"
              />
            </label>
            <Alan
              label="Telefon"
              type="tel"
              placeholder="05xx xxx xx xx"
              value={taslak.telefon}
              onChange={(e) => setTaslak((p) => ({ ...p, telefon: e.target.value }))}
            />
          </div>
          <div className="mt-7 flex items-center gap-3">
            <motion.button
              type="submit"
              whileTap={{ scale: 0.985 }}
              className="flex h-11 items-center justify-center bg-slate-900 px-7 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-brand"
            >
              Adresi Kaydet
            </motion.button>
            <button
              type="button"
              onClick={() => setFormAcik(false)}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 transition-colors hover:text-slate-900"
            >
              Vazgeç
            </button>
          </div>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => setFormAcik(true)}
          className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-900 transition-colors hover:text-brand"
        >
          <Icon name="plus" className="h-3.5 w-3.5" />
          Yeni Adres Ekle
        </button>
      )}
    </div>
  );
}

export default function AccountPage() {
  const [oturum, setOturum] = useState(() => oku(OTURUM_KEY, false));
  const [profil, setProfil] = useState(() => oku(PROFIL_KEY, bosProfil));
  const [sekme, setSekme] = useState("profil");
  const [googleHatasi, setGoogleHatasi] = useState("");

  useEffect(() => {
    window.localStorage.setItem(OTURUM_KEY, JSON.stringify(oturum));
  }, [oturum]);

  useEffect(() => {
    window.localStorage.setItem(PROFIL_KEY, JSON.stringify(profil));
  }, [profil]);

  // Giriş/kayıt mock'u: girilen bilgiler yerel profile işlenir, oturum
  // açık işaretlenir. Giriş ekranı ad'ı boş bırakabildiği için (yalnızca
  // kayıt modunda sorulur) önceki kayıtlı adı boşla ezmiyoruz.
  const girisYap = ({ ad, eposta }) => {
    setProfil((p) => ({ ...p, eposta, ad: ad || p.ad }));
    setOturum(true);
  };

  // Google'dan dönüş: adresin çıpasında jeton varsa profil çekilip oturum
  // açılır. Normal ziyarette (çıpa boş) hiçbir şey yapmaz.
  useEffect(() => {
    let iptal = false;
    googleDonusunuIsle()
      .then((kullanici) => {
        if (kullanici && !iptal) girisYap(kullanici);
      })
      .catch((err) => {
        if (!iptal) setGoogleHatasi(err.message);
      });
    return () => {
      iptal = true;
    };
    // Yalnızca ilk açılışta çalışır
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Çıkış yalnızca oturumu kapatır — profil/adres verisi cihazda kalır,
  // tekrar giriş yapınca aynı bilgiler görünür.
  const cikisYap = () => {
    setOturum(false);
    setSekme("profil");
  };

  if (!oturum) {
    return (
      <div className="min-h-screen bg-white font-franklin">
        {/* Beyaz zeminli header — sayfa onun altından başlar */}
        <Header solid />
        {/* Üst boşluk = header − duyuru şeridi: body zaten şerit kadar
            aşağıdan başlıyor, kalanı burada verilir. */}
        <main className="pt-[calc(var(--header-h)-var(--duyuru-h))]">
          {/* Kapsayıcı/çerçeve olmadan doğrudan sayfada — görsel tam
              genişlikte, sayfanın kendisiymiş gibi akar. */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            className="grid md:min-h-[calc(100svh-var(--header-h))] md:grid-cols-2"
          >
            {/* Sol — marka görseli. md ve üstünde header hariç ekran
                yüksekliğinde SABİT kalır: Giriş Yap / Kayıt Ol arasında form
                uzunluğu değişse de görsel büyüyüp küçülmez. */}
            <div className="relative h-64 sm:h-80 md:h-[calc(100svh-var(--header-h))]">
              <img
                src={girisGorseli}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            {/* Sağ — giriş/kayıt formu */}
            <div className="flex items-center justify-center px-6 py-12 sm:px-10 sm:py-16 md:px-16">
              <GirisEkrani onGiris={girisYap} disHata={googleHatasi} />
            </div>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  const sekmeler = [
    { id: "profil", label: "Profil Bilgileri", icon: "user" },
    { id: "siparisler", label: "Siparişlerim", icon: "box" },
    { id: "adresler", label: "Adreslerim", icon: "pin" },
  ];

  const baslangicHarfi = profil.ad.trim().charAt(0).toUpperCase() || "?";

  return (
    <div className="min-h-screen bg-white font-franklin">
      <Header light />

      <main className="pb-24 pt-28 sm:pt-32">
        <div className="mx-auto max-w-6xl px-6">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            Hesabım
          </h1>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="show"
            className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,260px)_1fr] lg:gap-14"
          >
            {/* SOL — kimlik kartı + sekme menüsü */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="flex items-center gap-3 border border-slate-200 p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-slate-900 text-base font-semibold text-white">
                  {baslangicHarfi}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">
                    {profil.ad || "Misafir Kullanıcı"}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {profil.eposta || "Henüz bilgi eklenmedi"}
                  </p>
                </div>
              </div>

              <nav className="mt-4 flex flex-col gap-1">
                {sekmeler.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSekme(s.id)}
                    aria-current={sekme === s.id}
                    className={
                      "flex items-center gap-3 border-l-2 px-4 py-3 text-left text-sm font-medium transition-colors " +
                      (sekme === s.id
                        ? "border-slate-900 bg-slate-900/3 text-slate-900"
                        : "border-transparent text-slate-500 hover:bg-slate-900/2 hover:text-slate-800")
                    }
                  >
                    <Icon name={s.icon} className="h-4 w-4 shrink-0" />
                    {s.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={cikisYap}
                  className="mt-2 flex items-center gap-3 border-l-2 border-transparent px-4 py-3 text-left text-sm font-medium text-slate-400 transition-colors hover:text-slate-800"
                >
                  <Icon name="logout" className="h-4 w-4 shrink-0" />
                  Çıkış Yap
                </button>
              </nav>
            </aside>

            {/* SAĞ — aktif sekmenin içeriği */}
            <div>
              {sekme === "profil" && (
                <ProfilBilgileri profil={profil} setProfil={setProfil} />
              )}
              {sekme === "siparisler" && <Siparislerim />}
              {sekme === "adresler" && <Adreslerim />}
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
