import { motion } from "framer-motion";
import { formatPrice } from "../utils/price";
import { kargoDurumu } from "../utils/shipping";

// Ücretsiz kargo göstergesi — sepette "kargom bedava mı, değilse ne kadar
// kaldı" sorusunu tek bakışta yanıtlar. Mini sepet panelinde ve sepet
// sayfasında aynı bileşen kullanılır.
export default function ShippingMeter({ subtotal, className = "" }) {
  const { ucretsiz, kalan, oran } = kargoDurumu(subtotal);

  return (
    <div className={className}>
      <p className="text-xs text-slate-600">
        {ucretsiz ? (
          <span className="font-semibold text-slate-900">
            Kargonuz ücretsiz!
          </span>
        ) : (
          <>
            Ücretsiz kargoya{" "}
            <span className="font-semibold text-slate-900">
              {formatPrice(kalan)}
            </span>{" "}
            kaldı.
          </>
        )}
      </p>

      {/* İnce ilerleme çubuğu — doluluk animasyonla değişir */}
      <div className="mt-2 h-0.5 w-full overflow-hidden bg-slate-200">
        <motion.div
          className="h-full bg-slate-900"
          initial={false}
          animate={{ width: `${oran * 100}%` }}
          transition={{ type: "spring", stiffness: 200, damping: 30 }}
        />
      </div>
    </div>
  );
}
