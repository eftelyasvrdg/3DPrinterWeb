import { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import ProductsMegaMenu from "./ProductsMegaMenu";
import MobileMenu from "./MobileMenu";
import { useCart } from "../context/CartContext";
import { UCRETSIZ_KARGO_LIMITI } from "../utils/shipping";
// Ürünler sayfasındaki "İndirimli" filtresini açan sorgu anahtarı
import { INDIRIM_PARAM } from "../data/filters";
// Ana logo — assets/logos altındaki yüksek çözünürlüklü PNG (saydam).
// Açık (beyaz) header zemininde koyu varyant kullanılır ki okunur kalsın.
import talonLogo from "../assets/logos/Talon_main_logo.png";
import talonLogoKoyu from "../assets/logos/Talon_logo_koyu.png";

// motion + react-router Link — animasyonlu, SPA içi gezinen bağlantı
const MotionLink = motion.create(Link);

// Sepet ve profil ikonları şimdilik gizli; tekrar açmak için true yap.
const SEPET_PROFIL_GOSTER = false;

// İkonlar (harici kütüphane yok — inline SVG, currentColor ile renk alır).
// Menü öğelerinin (Ana Sayfa, Ürünler, …) artık ikonu yok, sade metin;
// sağdaki sepet/profil ikonları kalıyor.
const icons = {
  shop: (
    <>
      <circle cx="9" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2 3h2l1.6 11.6a2 2 0 0 0 2 1.7h9.7a2 2 0 0 0 2-1.6L21 7H5" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20a8 8 0 0 1 16 0" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
};

// Header'ın en üstündeki ince beyaz şeritte sırayla dönen duyurular.
// Her seferinde tek satır görünür; süre dolunca çapraz geçişle değişir.
const DUYURULAR = [
  `${UCRETSIZ_KARGO_LIMITI} TL üzeri siparişlerde kargo ücretsiz`,
  "ILKSIPARİS kodu ile ilk siparişinizde %10 indirim",
];
const DUYURU_SURESI = 4500; // ms

function DuyuruSeridi() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setI((n) => (n + 1) % DUYURULAR.length),
      DUYURU_SURESI,
    );
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative h-8 overflow-hidden bg-white">
      {/* aria-live: metin değişince ekran okuyucu da yeni duyuruyu okur */}
      <AnimatePresence mode="wait">
        <motion.p
          key={i}
          aria-live="polite"
          // Sağdan hızla girip sola doğru çıkar (kayan şerit hissi)
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -80 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 grid place-items-center px-4 text-center text-xs font-medium tracking-wide text-slate-900"
        >
          {DUYURULAR[i]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function NavIcon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

export default function Header({ light = false, solid = false }) {
  // light=true: açık zeminli iç sayfalar — yazılar koyu, altta ince çizgi.
  // solid=true: arkasında görsel olan ama beyaz header istenen sayfalar
  // (ör. SSS) — header'a dolu beyaz zemin verilir.
  // `to` → SPA içi route (react-router Link); `href` → bölüm çapası (anchor).
  // Çapa linkleri "/#..." ile başlar; başka sayfadan da ana sayfaya gidip kayar.
  const nav = [
    { label: "Ana Sayfa", to: "/" },
    // mega: true → üzerine gelince geniş ürün menüsü açılır
    { label: "Ürünler", to: "/urunler", mega: true },
    // İndirim de Ürünler sayfasına gider; tek farkı ?indirim=1 sorgusuyla
    // sayfanın "İndirimli" filtresini açık başlatması.
    { label: "İndirim", to: `/urunler?${INDIRIM_PARAM}=1` },
    { label: "SSS", to: "/sss" },
  ];

  const { pathname, hash, search } = useLocation();
  const { count, toggleCart } = useCart();

  // Bir route'un hangi nav sekmesine denk geldiğini bulur. Önce çapa
  // linkleri (href, ör. "/#hakkimizda") tam adresle karşılaştırılır;
  // sonra route'lar: "/" yalnızca tam eşleşince (yoksa her sayfa Ana
  // Sayfa'ya eşleşirdi), diğerleri alt rotaları da kapsar (ör.
  // /urunler/f16-scale-148 → Ürünler). Eşleşme yoksa -1 döner (Sepet/Hesap
  // gibi nav'da olmayan sayfalarda hiçbir sekme yanlışlıkla seçili
  // görünmesin diye).
  const routeIndex = (path, currentHash, currentSearch) => {
    if (currentHash) {
      const i = nav.findIndex((n) => n.href === `${path}${currentHash}`);
      if (i !== -1) return i;
    }
    // /urunler adresini iki sekme paylaşıyor: sorguda indirim=1 varsa
    // "İndirim", yoksa "Ürünler" seçili olsun.
    const indirimli =
      new URLSearchParams(currentSearch).get(INDIRIM_PARAM) === "1";
    return nav.findIndex((n) => {
      if (!n.to) return false;
      const [to, query] = n.to.split("?");
      if (Boolean(query?.includes(`${INDIRIM_PARAM}=1`)) !== indirimli) return false;
      return to === "/" ? path === "/" : path === to || path.startsWith(to + "/");
    });
  };

  const [active, setActive] = useState(() => routeIndex(pathname, hash, search));

  // Route değişince aktif sekme yeniden hesaplanır — aksi halde ör.
  // profile gidince "Ana Sayfa" pill'i seçili görünmeye devam ederdi.
  useEffect(() => {
    setActive(routeIndex(pathname, hash, search));
  }, [pathname, hash, search]);

  // Mega menü (Ürünler) açık mı? mounted: ilk açılıştan sonra bileşen bağlı
  // kalsın ki ürün verisi her hover'da yeniden çekilmesin.
  const [megaOpen, setMegaOpen] = useState(false);
  const [megaMounted, setMegaMounted] = useState(false);

  // Mobil menü (hamburger) paneli açık mı?
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  // Sayfa değişince menüler kapansın
  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname, search]);

  // Esc ile kapat
  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMegaOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  // Aşağı scroll'da gizlen, yukarı scroll'da görün
  const [hidden, setHidden] = useState(false);
  // Sayfanın en üstünde değilken header'a blurlu arka plan gelsin
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      // Sayfanın en üstündeyken her zaman görünür kalsın
      if (currentY < 10) {
        setHidden(false);
      } else if (currentY > lastScrollY.current) {
        setHidden(true); // aşağı scroll → gizle
        setMegaOpen(false); // header kaybolurken mega menü açık kalmasın
      } else {
        setHidden(false); // yukarı scroll → göster
      }
      setScrolled(currentY > 10);
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll'da header her yerde açık/beyaz olur ve yazılar koyulaşır (koyu
  // transparan görünüm kaldırıldı). Koyu hero'lu sayfalarda yalnızca en
  // üstteyken (transparan) yazılar beyaz kalır. light=true sayfalarda ise
  // en üstte de yazılar koyu, altta ince açık gri çerçeve olur.
  // Mega menü açıkken header beyaz panelin devamı gibi görünsün.
  const onLight = light || solid || scrolled || megaOpen;
  const headerBg = megaOpen
    ? "bg-white"
    : scrolled
      ? "bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm"
      : solid
        ? "bg-white"
        : light
          ? "bg-transparent border-b border-slate-200"
          : "bg-transparent";
  const navInactive = onLight
    ? "text-slate-700 hover:text-slate-900"
    : "text-white/90 drop-shadow hover:text-white";
  // Aktif (tıklanan) sekme: pill yerine metnin altında ince çizgi.
  const navActive = onLight ? "text-slate-900" : "text-white drop-shadow";
  // Çizgi rengi: koyu hero üstünde beyaz; açık/scroll'lu beyaz header'da ise
  // koyu (beyaz çizgi beyaz zeminde görünmezdi).
  const navUnderline = onLight ? "bg-slate-900" : "bg-white";
  // Sepet/profil butonları her zaman aynı, tek başına okunaklı stilde:
  // koyu hero görselinin üstünde de, açık/beyaz zeminde de (ör. sağı beyaz
  // panel olan giriş sayfası) aynı kontrastı korusun diye arka plana göre
  // değişmez — dolgu beyaz, ikon koyu, ince gölge çeperi tanımlar.
  const iconBtn =
    "bg-white text-slate-900 shadow-sm ring-1 ring-slate-900/10 hover:bg-slate-50";
  // O anki sayfaya karşılık gelen ikon (Sepet→/sepet, Profil→/hesap) koyu
  // dolgulu görünür ki "buradasın" göstergesi olsun.
  const iconBtnActive = "bg-slate-900 text-white shadow-sm ring-1 ring-slate-900/10";

  return (
    <>
      <motion.header
        className={
          "fixed inset-x-0 top-0 z-20 font-franklin transition-colors duration-300 " +
          headerBg
        }
        // Aşağı scroll'da yukarı kayarak gizlen, yukarı scroll'da geri gel
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
        // Fare header + açılan panel alanından çıkınca mega menü kapanır
        onMouseLeave={() => setMegaOpen(false)}
      >
        {/* En üstte ince beyaz duyuru şeridi */}
        <DuyuruSeridi />

        {/* Tam genişlik: menü en solda, logo ekranın tam ortasında, ikonlar en sağda.
            Mobilde dikey boşluk daha az (py-3) — yükseklik index.css'teki
            --header-h ile eşleşmeli. */}
        <div className="relative flex w-full items-center justify-between py-3 pl-2 pr-2 sm:py-5 sm:pl-3 sm:pr-3">
          {/* Logo — absolute ile başlıkta tam ortada durur (sol menü / sağ
              ikonlar farklı genişlikte olduğu için akışta ortalanamıyor) */}
          <Link
            to="/"
            aria-label="Ana sayfa"
            className="absolute left-1/2 -translate-x-1/2 translate-y-3 flex items-center sm:translate-y-1.5"
          >
            {/* Yüksek çözünürlüklü kare logo; object-contain ile bozulmadan ölçeklenir.
                Açık zeminde (scroll/iç sayfa) koyu logo, koyu hero üstünde ana logo. */}
            <img
              src={onLight ? talonLogoKoyu : talonLogo}
              alt="Talon"
              className="h-32 w-auto select-none sm:h-32"
              draggable={false}
            />
          </Link>

          {/* Mobil menü butonu — md altında sol menünün yerini alır */}
          <motion.button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Menüyü aç"
            aria-expanded={mobileOpen}
            aria-controls="mobil-menu"
            className={
              "ml-2 grid h-10 w-10 place-items-center rounded-full transition-colors md:hidden " +
              iconBtn
            }
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
          >
            <NavIcon name="menu" />
          </motion.button>

          {/* Sol menü — tıklanan öğenin altı çizili olur */}
          <nav className="hidden items-center gap-1.5 md:flex">
            {nav.map((item, i) => {
              const isActive = active === i;
              const className =
                "relative px-3 py-2 text-sm font-semibold transition-colors " +
                (isActive ? navActive : navInactive);
              // Alt çizgi: layoutId sayesinde sekmeler arasında kayarak geçer
              const underline = isActive && (
                <motion.span
                  layoutId="nav-underline"
                  className={
                    "absolute inset-x-3 bottom-1 h-0.5 rounded-full " + navUnderline
                  }
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              );
              const motionProps = {
                onClick: () => setActive(i),
                // Ürünler'e gelince mega menü açılır, diğer sekmelerde kapanır
                onMouseEnter: () => {
                  if (item.mega) setMegaMounted(true);
                  setMegaOpen(Boolean(item.mega));
                },
                onFocus: () => {
                  if (item.mega) setMegaMounted(true);
                  setMegaOpen(Boolean(item.mega));
                },
                "aria-expanded": item.mega ? megaOpen : undefined,
                whileHover: { y: -2 },
                whileTap: { scale: 0.95 },
                transition: { type: "spring", stiffness: 400, damping: 22 },
                className,
              };

              // Route bağlantısı (Link) mi, bölüm çapası (a) mı?
              return item.to ? (
                <MotionLink key={item.label} to={item.to} {...motionProps}>
                  {item.label}
                  {underline}
                </MotionLink>
              ) : (
                <motion.a key={item.label} href={item.href} {...motionProps}>
                  {item.label}
                  {underline}
                </motion.a>
              );
            })}
          </nav>

          {/* Sağ taraf — sepet ve profil (menü gizliyken de sağda kalsın diye ml-auto).
              Şimdilik gizli: tekrar göstermek için SEPET_PROFIL_GOSTER=true yap. */}
          {SEPET_PROFIL_GOSTER && (
          <div className="ml-auto mr-2 flex items-center gap-2 sm:mr-3">
            <motion.button
              type="button"
              onClick={toggleCart}
              aria-label={count > 0 ? `Sepet, ${count} ürün` : "Sepet"}
              aria-current={pathname === "/sepet"}
              className={
                "relative grid h-10 w-10 place-items-center rounded-full transition-colors " +
                (pathname === "/sepet" ? iconBtnActive : iconBtn)
              }
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
            >
              <NavIcon name="shop" />
              {/* Adet rozeti — sepette ürün varken görünür */}
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-brand px-1 text-[10px] font-bold leading-none text-white ring-2 ring-white">
                  {count > 99 ? "99+" : count}
                </span>
              )}
            </motion.button>
            <MotionLink
              to="/hesap"
              aria-label="Profil"
              aria-current={pathname === "/hesap"}
              className={
                "grid h-10 w-10 place-items-center rounded-full transition-colors " +
                (pathname === "/hesap" ? iconBtnActive : iconBtn)
              }
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
            >
              <NavIcon name="user" />
            </MotionLink>
          </div>
          )}
        </div>

        {/* Ürünler mega menüsü — header'ın hemen altında, tam genişlikte açılır */}
        {megaMounted && (
          <ProductsMegaMenu
            open={megaOpen}
            onNavigate={() => setMegaOpen(false)}
          />
        )}
      </motion.header>

      {/* Header'ın dışında: motion.header transform aldığı için içindeki
          fixed panel ekrana değil header'a göre konumlanırdı. */}
      <MobileMenu
        open={mobileOpen}
        onClose={closeMobile}
        nav={nav}
        active={active}
      />
    </>
  );
}
