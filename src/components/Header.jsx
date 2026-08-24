import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import ProductsMegaMenu from "./ProductsMegaMenu";
import { useCart } from "../context/CartContext";

// motion + react-router Link — animasyonlu, SPA içi gezinen bağlantı
const MotionLink = motion.create(Link);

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
};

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

export default function Header({ light = false }) {
  // solid=true: açık zeminli iç sayfalarda Header kalıcı arka plan alır
  // (aksi halde beyaz yazı beyaz zeminde okunmaz).
  // `to` → SPA içi route (react-router Link); `href` → bölüm çapası (anchor).
  // Çapa linkleri "/#..." ile başlar; başka sayfadan da ana sayfaya gidip kayar.
  const nav = [
    { label: "Ana Sayfa", to: "/" },
    // mega: true → üzerine gelince geniş ürün menüsü açılır
    { label: "Ürünler", to: "/urunler", mega: true },
    { label: "Hakkımızda", href: "/#hakkimizda" },
    { label: "SSS", to: "/sss" },
  ];

  const { pathname, hash } = useLocation();
  const { count, toggleCart } = useCart();

  // Bir route'un hangi nav sekmesine denk geldiğini bulur. Önce çapa
  // linkleri (href, ör. "/#hakkimizda") tam adresle karşılaştırılır;
  // sonra route'lar: "/" yalnızca tam eşleşince (yoksa her sayfa Ana
  // Sayfa'ya eşleşirdi), diğerleri alt rotaları da kapsar (ör.
  // /urunler/f16-scale-148 → Ürünler). Eşleşme yoksa -1 döner (Sepet/Hesap
  // gibi nav'da olmayan sayfalarda hiçbir sekme yanlışlıkla seçili
  // görünmesin diye).
  const routeIndex = (path, currentHash) => {
    if (currentHash) {
      const i = nav.findIndex((n) => n.href === `${path}${currentHash}`);
      if (i !== -1) return i;
    }
    return nav.findIndex((n) => {
      if (!n.to) return false;
      return n.to === "/" ? path === "/" : path === n.to || path.startsWith(n.to + "/");
    });
  };

  const [active, setActive] = useState(() => routeIndex(pathname, hash));

  // Route değişince aktif sekme yeniden hesaplanır — aksi halde ör.
  // profile gidince "Ana Sayfa" pill'i seçili görünmeye devam ederdi.
  useEffect(() => {
    setActive(routeIndex(pathname, hash));
  }, [pathname, hash]);

  // Mega menü (Ürünler) açık mı? mounted: ilk açılıştan sonra bileşen bağlı
  // kalsın ki ürün verisi her hover'da yeniden çekilmesin.
  const [megaOpen, setMegaOpen] = useState(false);
  const [megaMounted, setMegaMounted] = useState(false);

  // Sayfa değişince menü kapansın
  useEffect(() => {
    setMegaOpen(false);
  }, [pathname]);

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
  const onLight = light || scrolled || megaOpen;
  const headerBg = megaOpen
    ? "bg-white"
    : scrolled
      ? "bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm"
      : light
        ? "bg-transparent border-b border-slate-200"
        : "bg-transparent";
  const logoText = onLight ? "text-slate-900" : "text-white drop-shadow";
  const logoBadge = onLight
    ? "bg-slate-900/5 text-slate-900 ring-1 ring-slate-900/10"
    : "bg-white/15 text-white ring-1 ring-white/25 backdrop-blur";
  const navInactive = onLight
    ? "text-slate-700 hover:bg-slate-900/5"
    : "text-white/90 drop-shadow hover:bg-white/10";
  // Aktif (tıklanan) sekme her zaman beyaz pill kalır — ana sayfadaki gibi.
  const navActive = "bg-white text-slate-900 shadow-lg";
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
      {/* Tam genişlik: menü en solda, logo ekranın tam ortasında, ikonlar en sağda */}
      <div className="relative flex w-full items-center justify-between py-5 pl-2 pr-2 sm:pl-3 sm:pr-3">
        {/* Logo — absolute ile başlıkta tam ortada durur (sol menü / sağ
            ikonlar farklı genişlikte olduğu için akışta ortalanamıyor) */}
        <Link
          to="/"
          className={
            "absolute left-1/2 -translate-x-1/2 flex items-center gap-2 text-xl font-bold tracking-wide " +
            logoText
          }
        >
          <span className={"grid h-9 w-9 place-items-center rounded-lg " + logoBadge}>
            F16
          </span>
          <span>FORGE</span>
        </Link>

        {/* Sol menü — tıklanan öğe beyaz pill olur */}
        <nav className="hidden items-center gap-1.5 md:flex">
          {nav.map((item, i) => {
            const isActive = active === i;
            const className =
              "rounded-full px-4 py-2 text-sm font-semibold transition-colors " +
              (isActive ? navActive : navInactive);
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
              </MotionLink>
            ) : (
              <motion.a key={item.label} href={item.href} {...motionProps}>
                {item.label}
              </motion.a>
            );
          })}
        </nav>

        {/* Sağ taraf — sepet ve profil (menü gizliyken de sağda kalsın diye ml-auto) */}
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
      </div>

      {/* Ürünler mega menüsü — header'ın hemen altında, tam genişlikte açılır */}
      {megaMounted && (
        <ProductsMegaMenu
          open={megaOpen}
          onNavigate={() => setMegaOpen(false)}
        />
      )}
    </motion.header>
  );
}
