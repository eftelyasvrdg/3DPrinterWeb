import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import CartDrawer from "./components/CartDrawer";
import Home from "./pages/Home";
import ProductsPage from "./pages/Products";
import ProductDetailPage from "./pages/ProductDetail";
import CartPage from "./pages/Cart";
import AccountPage from "./pages/Account";
import FaqPage from "./pages/Faq";
import LegalPage from "./pages/Legal";

// Route değişince sayfayı en üste al (SPA gezinmede scroll korunmasın)
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  // reducedMotion="user": "hareket azalt" tercihinde transform/layout
  // animasyonları otomatik olarak devre dışı kalır (erişilebilirlik).
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/urunler" element={<ProductsPage />} />
            <Route path="/urunler/:id" element={<ProductDetailPage />} />
            <Route path="/sepet" element={<CartPage />} />
            <Route path="/hesap" element={<AccountPage />} />
            <Route path="/sss" element={<FaqPage />} />
            <Route path="/yasal/:slug" element={<LegalPage />} />
          </Routes>
          {/* Sepet paneli her sayfanın üzerinde açılabilsin diye kök seviyede */}
          <CartDrawer />
        </BrowserRouter>
      </CartProvider>
    </MotionConfig>
  );
}

export default App;
