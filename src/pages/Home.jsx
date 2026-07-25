import Header from "../components/Header";
import BestSellers from "../components/BestSellers";
import Footer from "../components/Footer";
import f16Main from "../assets/f16_main1.jpg";
import fuze from "../assets/fuze_arkaplansiz.png";

export default function Home() {
  return (
    <div className="bg-slate-900">
      {/* HERO — ilk ekranı tamamen kaplar (yükseklik sabit = tam ekran) */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Arka plan görseli: genişliği tam sığar, object-cover ile net */}
        <img
          src={f16Main}
          alt="F-16 Fighting Falcon"
          className="absolute inset-0 h-full w-full object-cover object-center"
          fetchpriority="high"
        />

        {/* Okunabilirlik için hafif karartma (altta daha koyu) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />

        {/* Header hero'nun üstünde */}
        <Header />

        {/* Sağ üst — füze görseli (header'ın altında) */}
        <img
          src={fuze}
          alt="Füze"
          className="absolute right-6 top-24 z-10 w-56 drop-shadow-2xl md:right-12 md:w-72"
        />

        {/* Hero başlık — sol alt */}
        <div className="absolute bottom-14 left-6 z-10 max-w-4xl md:left-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-white/70">
            F-16'ya Özel 3D Baskı
          </p>
          <h1 className="text-6xl font-bold leading-[0.95] text-white md:text-8xl">
            F-16
            <br />
            <span className="text-white/60">FIGHTING FALCON</span>
          </h1>
        </div>
      </section>

      {/* Çok Satanlar */}
      <BestSellers />

      {/* Alt bilgi */}
      <Footer />
    </div>
  );
}
