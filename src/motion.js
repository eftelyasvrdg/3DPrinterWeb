// Ortak Framer Motion animasyon varyantları.
// Tüm bölümler aynı ritmi paylaşsın diye tek yerde tanımlıdır.
// Erişilebilirlik: App, <MotionConfig reducedMotion="user"> ile sarılıdır;
// kullanıcı "hareket azalt" derse transform'lar otomatik devre dışı kalır.

// Yumuşak, doğal easing (ease-out benzeri)
const easeOut = [0.22, 1, 0.36, 1];

// Görünüre girince aşağıdan yukarı beliren temel öğe
export const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

// Soldan beliren öğe (yan yana yerleşimlerde)
export const fadeInLeft = {
  hidden: { opacity: 0, x: -32 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

// Sağdan beliren öğe
export const fadeInRight = {
  hidden: { opacity: 0, x: 32 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

// Çocukları sırayla (staggered) açan kapsayıcı
export const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

// Daha sık aralıklı stagger (kart ızgaraları/şeritler için)
export const staggerContainerTight = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

// whileInView için ortak görüntü ayarları — bir kez, biraz erken tetikle
export const viewport = { once: true, amount: 0.25, margin: "0px 0px -80px 0px" };
