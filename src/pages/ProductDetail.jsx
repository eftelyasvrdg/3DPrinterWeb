import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductGridCard from "../components/ProductGridCard";
import { useProducts } from "../hooks/useProducts";
import { useRecentlyViewed } from "../hooks/useRecentlyViewed";
import { getGallery, MIN_DETAY_GORSEL } from "../data/productGallery";
import { formatPrice } from "../utils/price";
import { isDiscounted, discountPercent } from "../utils/discount";
import { fadeInLeft, fadeInRight } from "../motion";
import { useCart } from "../context/CartContext";

const easeOut = [0.22, 1, 0.36, 1];

// Küçük inline ikonlar (projede ikon kütüphanesi yok)
const icons = {
  chevronLeft: <path d="m15 6-6 6 6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  check: <path d="M20 6 9 17l-5-5" />,
  heart: (
    <path d="M12 20.5 4.2 12.9a4.6 4.6 0 0 1 6.5-6.5l1.3 1.3 1.3-1.3a4.6 4.6 0 1 1 6.5 6.5L12 20.5Z" />
  ),
  cart: (
    <>
      <circle cx="9" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2 3h2l1.6 11.6a2 2 0 0 0 2 1.7h9.7a2 2 0 0 0 2-1.6L21 7H5" />
    </>
  ),
};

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

// "Benzer Ürünler" / "Son Görüntülenenler" listesi. Telefonda ve tablette
// yana kayan şerit (alt alta uzun bir ızgara yerine): kartlar ekran kenarına
// kadar taşar, bir sonraki kartın bir kısmı görünür ve kaydırılabildiği
// anlaşılır. lg ve üstünde 4'lü ızgara.
function UrunSeridi({ urunler }) {
  return (
    <div className="no-scrollbar -mx-6 mt-6 flex snap-x snap-mandatory gap-x-1 overflow-x-auto scroll-px-6 px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-y-8 lg:overflow-visible lg:px-0">
      {urunler.map((p) => (
        <div
          key={p.id}
          className="w-[44%] flex-none snap-start sm:w-[30%] lg:w-auto"
        >
          <ProductGridCard product={p} touchScrub={false} />
        </div>
      ))}
    </div>
  );
}

// Ürün bilgisi sekmeleri.
// Açılır/kapanır bölüm yerine sekme kullanılır: bütün paneller aynı grid
// hücresinde üst üste durduğu için kapsayıcının yüksekliği EN UZUN panele göre
// sabitlenir. Sekme değiştirmek sayfa yüksekliğini değiştirmez — ne yukarıdaki
// sepet alanı ne de aşağıdaki bölümler yerinden oynar.
function DetaySekmeleri({ sekmeler }) {
  const [aktif, setAktif] = useState(sekmeler[0].id);

  return (
    <div className="mt-10">
      {/* Sekme başlıkları — altta kayan ince gösterge çizgisi */}
      <div className="flex justify-between gap-3 border-b border-slate-200 sm:justify-start sm:gap-7" role="tablist">
        {sekmeler.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={aktif === s.id}
            onClick={() => setAktif(s.id)}
            className={
              "relative whitespace-nowrap py-3.5 text-xs font-semibold uppercase tracking-[0.06em] transition-colors sm:text-[11px] sm:tracking-[0.14em] " +
              (aktif === s.id
                ? "text-slate-900"
                : "text-slate-400 hover:text-slate-700")
            }
          >
            {s.label}
            {aktif === s.id && (
              <motion.span
                layoutId="detay-sekme-cizgi"
                className="absolute inset-x-0 -bottom-px h-px bg-slate-900"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Paneller — hepsi aynı hücrede, yalnızca opaklık değişir */}
      <div className="grid pt-5 text-sm leading-relaxed text-slate-600">
        {sekmeler.map((s) => (
          <motion.div
            key={s.id}
            role="tabpanel"
            aria-hidden={aktif !== s.id}
            initial={false}
            animate={{ opacity: aktif === s.id ? 1 : 0 }}
            transition={{ duration: 0.28, ease: easeOut }}
            className={
              "col-start-1 row-start-1 " +
              (aktif === s.id ? "" : "pointer-events-none")
            }
          >
            {s.content}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Görsel yokken gösterilen, ürünün ilk rengine göre tonlanmış uçak silüeti
function Placeholder({ tint, aci = 0, className = "h-28 w-28" }) {
  return (
    <div
      className="grid h-full w-full place-items-center"
      style={{ background: `linear-gradient(135deg, ${tint}1f, ${tint}08)` }}
    >
      <svg
        viewBox="0 0 24 24"
        className={className + " opacity-30"}
        style={{ color: tint, transform: `rotate(${aci}deg)` }}
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 2 13 9l8 4-8-1-1 8-1-8-8 1 8-4 1-7Z" />
      </svg>
    </div>
  );
}

// Ürün detay sayfası — solda görsel galerisi, sağda sabit kalan (sticky) bilgi
// sütunu. Açık zeminli, minimal: çizgiler ince, tipografi öne çıkar.
export default function ProductDetailPage() {
  const { id } = useParams();
  const { products, loading, error } = useProducts();
  const { addItem } = useCart();

  const product = useMemo(
    () => products.find((p) => p.id === id),
    [products, id],
  );

  // Son görüntülenenler — kayıttaki id'ler, sıralarını koruyarak ürüne
  // dönüştürülür. Açık olan ürün ve artık veride olmayan id'ler ayıklanır.
  const recentIds = useRecentlyViewed(id);
  const sonGezilen = useMemo(
    () =>
      recentIds
        .filter((rid) => rid !== id)
        .map((rid) => products.find((p) => p.id === rid))
        .filter(Boolean)
        .slice(0, 4),
    [recentIds, products, id],
  );

  // Aynı kategoriden diğer ürünler; yoksa kalan ürünlerden ilk dördü
  const benzer = useMemo(() => {
    if (!product) return [];
    const digerleri = products.filter((p) => p.id !== product.id);
    const ayniKategori = digerleri.filter((p) => p.category === product.category);
    return (ayniKategori.length ? ayniKategori : digerleri).slice(0, 4);
  }, [products, product]);

  const gallery = getGallery(product);
  const colors = product?.colors ?? [];
  const tint = colors[0]?.hex ?? "#40826d";

  // Detay galerisi her ürün için en az MIN_DETAY_GORSEL kare gösterir:
  // gerçek görseller yetmezse kalanlar (src: null) yer tutucuyla çizilir.
  // Böylece küçük görsel şeridi her üründe aynı düzende durur.
  const kareler = [
    ...gallery.map((src) => ({ src })),
    ...Array.from(
      { length: Math.max(MIN_DETAY_GORSEL - gallery.length, 0) },
      () => ({ src: null }),
    ),
  ];

  const [aktifGorsel, setAktifGorsel] = useState(0);
  const [aktifRenk, setAktifRenk] = useState(0);
  const [adet, setAdet] = useState(1);
  const [favori, setFavori] = useState(false);
  // Sepete ekleme onayı — buton kısa süre "Sepete Eklendi" durumunda kalır
  const [eklendi, setEklendi] = useState(false);

  // Başka bir ürüne geçildiğinde (benzer ürün kartı) seçimler sıfırlansın
  useEffect(() => {
    setAktifGorsel(0);
    setAktifRenk(0);
    setAdet(1);
    setFavori(false);
    setEklendi(false);
  }, [id]);

  // Onay durumu 2 saniye sonra kendiliğinden geri döner
  useEffect(() => {
    if (!eklendi) return;
    const zamanlayici = setTimeout(() => setEklendi(false), 2000);
    return () => clearTimeout(zamanlayici);
  }, [eklendi]);

  // Veri henüz gelmemişken indeks taşmasın diye galeri sınırına kırp
  const gorselIndex = Math.min(aktifGorsel, kareler.length - 1);

  return (
    <div className="min-h-screen bg-white font-franklin">
      <Header light />

      <main className="pb-24 pt-28 sm:pt-32">
        {loading && (
          <p className="mt-24 text-center text-slate-500">Ürün yükleniyor…</p>
        )}
        {error && (
          <p className="mt-24 text-center text-red-500">
            Ürün yüklenemedi: {error.message}
          </p>
        )}

        {!loading && !error && !product && (
          <div className="mt-24 text-center">
            <p className="text-slate-500">Böyle bir ürün bulunamadı.</p>
            <Link
              to="/urunler"
              className="mt-4 inline-block text-sm font-semibold text-brand hover:underline"
            >
              Tüm ürünlere dön
            </Link>
          </div>
        )}

        {!loading && !error && product && (
          <div className="mx-auto max-w-7xl px-6">
            {/* Geri dönüş — kırıntı yolu yerine tek, sade bağlantı */}
            <Link
              to="/urunler"
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-400 transition-colors hover:text-slate-800"
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">
                <Icon name="chevronLeft" className="h-3.5 w-3.5" />
              </span>
              Ürünler
            </Link>

            <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
              {/* SOL — galeri */}
              <motion.div variants={fadeInLeft} initial="hidden" animate="show">
                <div className="flex gap-4">
                  {/* Küçük görseller — masaüstünde solda dikey şerit */}
                  {kareler.length > 1 && (
                    <div className="hidden w-20 shrink-0 flex-col gap-3 md:flex">
                      {kareler.map((kare, i) => (
                        <button
                          key={kare.src ?? `bos-${i}`}
                          type="button"
                          onMouseEnter={() => setAktifGorsel(i)}
                          onClick={() => setAktifGorsel(i)}
                          aria-label={`${i + 1}. görseli göster`}
                          className={
                            "aspect-square overflow-hidden bg-platinum transition-all duration-300 " +
                            (gorselIndex === i
                              ? "opacity-100 ring-1 ring-slate-900"
                              : "opacity-60 hover:opacity-100")
                          }
                        >
                          {kare.src ? (
                            <img
                              src={kare.src}
                              alt=""
                              className="h-full w-full object-cover"
                              loading="lazy"
                              draggable={false}
                            />
                          ) : (
                            <Placeholder tint={tint} aci={i * 20} className="h-8 w-8" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Ana görsel — açılar üst üste, opacity ile yumuşak geçiş.
                      Dokunmatik ekranda sola/sağa kaydırınca görsel değişir;
                      touch-pan-y sayesinde dikey kaydırma sayfayı kaydırır. */}
                  <motion.div
                    className="relative aspect-4/5 flex-1 touch-pan-y overflow-hidden bg-platinum"
                    onPanEnd={(_, info) => {
                      const { x, y } = info.offset;
                      if (Math.abs(x) < 50 || Math.abs(x) < Math.abs(y)) return;
                      const n = kareler.length;
                      setAktifGorsel((gorselIndex + (x < 0 ? 1 : -1) + n) % n);
                    }}
                  >
                    {kareler.map((kare, i) => {
                      const gorunur = gorselIndex === i;
                      const ortak = {
                        className: "absolute inset-0 h-full w-full",
                        initial: false,
                        animate: { opacity: gorunur ? 1 : 0, scale: gorunur ? 1 : 1.03 },
                        transition: { duration: 0.6, ease: easeOut },
                      };
                      return kare.src ? (
                        <motion.img
                          key={kare.src}
                          src={kare.src}
                          alt={product.name}
                          {...ortak}
                          className={ortak.className + " object-cover"}
                          loading={i === 0 ? "eager" : "lazy"}
                          draggable={false}
                        />
                      ) : (
                        <motion.div key={`bos-${i}`} {...ortak}>
                          <Placeholder tint={tint} aci={i * 20} />
                        </motion.div>
                      );
                    })}

                    {product.isNew && (
                      <span className="absolute left-4 top-4 rounded-md border border-slate-300 bg-white/90 px-2.5 py-1 text-xs sm:text-[11px] font-semibold uppercase tracking-wide text-slate-700 backdrop-blur">
                        Yeni
                      </span>
                    )}
                  </motion.div>
                </div>

                {/* Mobilde küçük görseller ana görselin altında yatay şerit olur */}
                {kareler.length > 1 && (
                  <div className="mt-3 flex gap-3 md:hidden">
                    {kareler.map((kare, i) => (
                      <button
                        key={kare.src ?? `bos-${i}`}
                        type="button"
                        onClick={() => setAktifGorsel(i)}
                        aria-label={`${i + 1}. görseli göster`}
                        className={
                          "h-20 w-20 overflow-hidden bg-platinum transition-all duration-300 " +
                          (gorselIndex === i
                            ? "opacity-100 ring-1 ring-slate-900"
                            : "opacity-60")
                        }
                      >
                        {kare.src ? (
                          <img
                            src={kare.src}
                            alt=""
                            className="h-full w-full object-cover"
                            loading="lazy"
                            draggable={false}
                          />
                        ) : (
                          <Placeholder tint={tint} aci={i * 20} className="h-8 w-8" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>

              {/* SAĞ — bilgi sütunu, masaüstünde scroll'da sabit kalır */}
              <motion.div
                variants={fadeInRight}
                initial="hidden"
                animate="show"
                className="self-start lg:sticky lg:top-28"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  {product.category}
                </p>

                <h1 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-slate-900 md:text-3xl">
                  {product.name}
                </h1>

                {/* Fiyat — indirimliyse eski fiyat üzeri çizili ve oran rozeti */}
                <div className="mt-4 flex flex-wrap items-baseline gap-3">
                  <p className="text-xl text-slate-900">
                    {formatPrice(product.price)}
                  </p>
                  {isDiscounted(product) && (
                    <>
                      <p className="text-sm text-slate-400 line-through">
                        {formatPrice(product.oldPrice)}
                      </p>
                      <span className="rounded-md bg-slate-900 px-2 py-0.5 text-xs sm:text-[11px] font-semibold uppercase tracking-wide text-white">
                        %{discountPercent(product)} indirim
                      </span>
                    </>
                  )}
                </div>

                <p className="mt-6 max-w-prose text-sm leading-relaxed text-slate-600">
                  {product.description}
                </p>

                {/* Renk seçimi */}
                {colors.length > 0 && (
                  <div className="mt-8">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs uppercase tracking-[0.18em] text-slate-400">
                        Renk
                      </span>
                      <span className="text-sm text-slate-700">
                        {colors[aktifRenk]?.name}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      {colors.map((c, i) => (
                        <button
                          key={c.name}
                          type="button"
                          title={c.name}
                          aria-label={c.name}
                          aria-pressed={aktifRenk === i}
                          onClick={() => setAktifRenk(i)}
                          className={
                            "size-8 rounded-full transition-all duration-300 " +
                            (aktifRenk === i
                              ? "ring-1 ring-slate-900 ring-offset-2"
                              : "ring-1 ring-black/10 hover:ring-slate-400")
                          }
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Renk seçeneği olmayan ürünlerde renk düz metin olarak yazılır */}
                {colors.length === 0 && product.renk && (
                  <div className="mt-8">
                    <span className="text-xs uppercase tracking-[0.18em] text-slate-400">
                      Renk
                    </span>
                    <p className="mt-2 text-sm text-slate-700">{product.renk}</p>
                  </div>
                )}

                {/* Adet + sepete ekle */}
                <div className="mt-8 flex items-stretch gap-2">
                  {/* Adet seçici — sadece ince çerçeve, etiket yok */}
                  <div className="flex h-12 items-center border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setAdet((n) => Math.max(1, n - 1))}
                      aria-label="Adeti azalt"
                      className="grid h-full w-10 place-items-center text-slate-500 transition-colors hover:text-slate-900 disabled:cursor-not-allowed disabled:text-slate-300"
                      disabled={adet <= 1}
                    >
                      <Icon name="minus" />
                    </button>
                    {/* Sabit genişlik + tabular sayı — rakam değişince buton kaymaz */}
                    <span className="w-7 text-center text-sm tabular-nums text-slate-900">
                      {adet}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAdet((n) => Math.min(99, n + 1))}
                      aria-label="Adeti artır"
                      className="grid h-full w-10 place-items-center text-slate-500 transition-colors hover:text-slate-900 disabled:cursor-not-allowed disabled:text-slate-300"
                      disabled={adet >= 99}
                    >
                      <Icon name="plus" />
                    </button>
                  </div>

                  {/* Sepete ekle — yalnızca metin; tıklayınca kısa onay durumu */}
                  <motion.button
                    type="button"
                    onClick={() => {
                      addItem(product, {
                        qty: adet,
                        color: colors[aktifRenk],
                        image: gallery[gorselIndex] ?? gallery[0],
                      });
                      setEklendi(true);
                    }}
                    whileTap={{ scale: 0.985 }}
                    className={
                      "flex h-12 flex-1 items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 " +
                      (eklendi ? "bg-brand" : "bg-slate-900 hover:bg-brand")
                    }
                  >
                    {eklendi && <Icon name="check" className="h-4 w-4 shrink-0" />}
                    {eklendi ? "Sepete Eklendi" : "Sepete Ekle"}
                  </motion.button>

                  {/* Favori — sade ikon butonu */}
                  <button
                    type="button"
                    onClick={() => setFavori((v) => !v)}
                    aria-pressed={favori}
                    aria-label="Favorilere ekle"
                    className={
                      "grid h-12 w-12 place-items-center border transition-colors " +
                      (favori
                        ? "border-slate-900 text-slate-900"
                        : "border-slate-200 text-slate-400 hover:border-slate-400 hover:text-slate-700")
                    }
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill={favori ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4.5 w-4.5"
                      aria-hidden="true"
                    >
                      {icons.heart}
                    </svg>
                  </button>
                </div>

                {/* Ürün bilgisi — sekmeler (yükseklik sabit, hiçbir şey kaymaz) */}
                <DetaySekmeleri
                  sekmeler={[
                    {
                      id: "detay",
                      label: "Detaylar",
                      content: (
                        <ul className="space-y-1.5">
                          <li>
                            <span className="text-slate-400">Malzeme · </span>
                            {product.material}
                          </li>
                          <li>
                            <span className="text-slate-400">Kategori · </span>
                            {product.category}
                          </li>
                          {colors.length > 0 && (
                            <li>
                              <span className="text-slate-400">Renk seçeneği · </span>
                              {colors.length}
                            </li>
                          )}
                          {colors.length === 0 && product.renk && (
                            <li>
                              <span className="text-slate-400">Renk · </span>
                              {product.renk}
                            </li>
                          )}
                          {product.ekstraDetay && (
                            <li>
                              <span className="text-slate-400">Ekstra Detay · </span>
                              {product.ekstraDetay}
                            </li>
                          )}
                        </ul>
                      ),
                    },
                    {
                      id: "uretim",
                      label: "Bakım",
                      content: (
                        <p>
                          {product.bakim ??
                            "Nemli bir bezle silmen yeterlidir; çözücü içeren temizleyicilerden ve yüksek ısıdan kaçın."}
                        </p>
                      ),
                    },
                    {
                      id: "kargo",
                      label: "Kargo & İade",
                      content: (
                        <p>
                          Üretim süresi 2–4 iş günü, kargo 1–3 iş günüdür. Kişiye özel
                          ürünler dışında 14 gün içinde koşulsuz iade hakkın var.
                        </p>
                      ),
                    },
                  ]}
                />
              </motion.div>
            </div>

            {/* Benzer ürünler */}
            {benzer.length > 0 && (
              <section className="mt-24">
                <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-800">
                  Benzer Ürünler
                </h2>
                <UrunSeridi urunler={benzer} />
              </section>
            )}

            {/* Son görüntülenenler — daha önce açtığın ürünler (tarayıcıda
                saklanır, ilk ziyarette boş olduğu için bölüm hiç çizilmez) */}
            {sonGezilen.length > 0 && (
              <section className="mt-24">
                <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-800">
                  Son Görüntülenenler
                </h2>
                <UrunSeridi urunler={sonGezilen} />
              </section>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
