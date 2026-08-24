import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import ProductsPage from "./pages/Products";
import ProductDetailPage from "./pages/ProductDetail";
import FaqPage from "./pages/Faq";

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
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/urunler" element={<ProductsPage />} />
          <Route path="/urunler/:id" element={<ProductDetailPage />} />
          <Route path="/sss" element={<FaqPage />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
