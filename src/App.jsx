import { MotionConfig } from "framer-motion";
import Home from "./pages/Home";

function App() {
  // reducedMotion="user": "hareket azalt" tercihinde transform/layout
  // animasyonları otomatik olarak devre dışı kalır (erişilebilirlik).
  return (
    <MotionConfig reducedMotion="user">
      <Home />
    </MotionConfig>
  );
}

export default App;
