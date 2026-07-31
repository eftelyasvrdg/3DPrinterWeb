import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

// Menü ikonları (harici kütüphane yok — inline SVG, currentColor ile renk alır)
const icons = {
  home: (
    <path d="M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5" />
  ),
  cube: (
    <path d="M12 3 3 7.5v9L12 21l9-4.5v-9L12 3Zm0 0v18M3 7.5l9 4.5 9-4.5" />
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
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

export default function Header() {
  const nav = [
    { label: "Ana Sayfa", href: "#", icon: "home" },
    { label: "Ürünler", href: "#urunler", icon: "cube" },
    { label: "Hakkımızda", href: "#hakkimizda", icon: "info" },
    { label: "İletişim", href: "#iletisim", icon: "mail" },
  ];

  // Tıklanan öğe aktif olur (varsayılan: ilk öğe)
  const [active, setActive] = useState(0);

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
      } else {
        setHidden(false); // yukarı scroll → göster
      }
      setScrolled(currentY > 10);
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className={
        "fixed inset-x-0 top-0 z-20 font-franklin transition-colors duration-300 " +
        (scrolled
          ? "bg-slate-900/30 backdrop-blur-md ring-1 ring-white/10 shadow-lg"
          : "bg-transparent")
      }
      // Aşağı scroll'da yukarı kayarak gizlen, yukarı scroll'da geri gel
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ type: "spring", stiffness: 400, damping: 40 }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between py-5 pl-6 pr-2 sm:pr-3">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 text-xl font-bold tracking-wide text-white drop-shadow">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/15 backdrop-blur ring-1 ring-white/25">
            F16
          </span>
          <span>FORGE</span>
        </a>

        {/* Orta menü — tıklanan öğe beyaz pill olur */}
        <nav className="hidden items-center gap-2 md:flex">
          {nav.map((item, i) => {
            const isActive = active === i;
            return (
              <motion.a
                key={item.label}
                href={item.href}
                onClick={() => setActive(i)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className={
                  "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors " +
                  (isActive
                    ? "bg-white text-slate-900 shadow-lg"
                    : "text-white/90 drop-shadow hover:bg-white/10")
                }
              >
                {/* headerdaki beyaz alanın ordaki renk*/}
                <span className={isActive ? "text-[#40826D]" : "text-current"}>
                  <NavIcon name={item.icon} />
                </span>
                {item.label}
              </motion.a>
            );
          })}
        </nav>

        {/* Sağ taraf — sepet ve profil */}
        <div className="flex items-center gap-2">
          <motion.a
            href="#sepet"
            aria-label="Sepet"
            className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur transition-colors hover:bg-white/25"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
          >
            <NavIcon name="shop" />
          </motion.a>
          <motion.a
            href="#profil"
            aria-label="Profil"
            className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur transition-colors hover:bg-white/25"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
          >
            <NavIcon name="user" />
          </motion.a>
        </div>
      </div>
    </motion.header>
  );
}
