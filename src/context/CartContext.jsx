import { createContext, useContext, useEffect, useMemo, useState } from "react";

// Sepet durumu — tüm uygulamada tek kaynak. localStorage'a yazılır ki
// sayfa yenilense/sekme kapansa bile sepet kaybolmasın.
const CartContext = createContext(null);
const STORAGE_KEY = "forge-sepet";

function oku() {
  if (typeof window === "undefined") return [];
  try {
    const ham = window.localStorage.getItem(STORAGE_KEY);
    return ham ? JSON.parse(ham) : [];
  } catch {
    return [];
  }
}

// Aynı ürün + aynı renk tek satırda birikir; renk farklıysa ayrı satır olur.
function satirId(productId, renkAdi) {
  return renkAdi ? `${productId}::${renkAdi}` : productId;
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(oku);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // localStorage kapalıysa (gizli sekme vb.) sessizce yok say
    }
  }, [items]);

  const addItem = (product, { qty = 1, color, image } = {}) => {
    const id = satirId(product.id, color?.name);
    setItems((prev) => {
      const mevcut = prev.find((it) => it.lineId === id);
      if (mevcut) {
        return prev.map((it) =>
          it.lineId === id ? { ...it, qty: Math.min(99, it.qty + qty) } : it,
        );
      }
      return [
        ...prev,
        {
          lineId: id,
          productId: product.id,
          name: product.name,
          price: product.price,
          image: image ?? product.image ?? null,
          category: product.category,
          color: color?.name ?? null,
          colorHex: color?.hex ?? null,
          qty: Math.min(99, qty),
        },
      ];
    });
    setOpen(true);
  };

  const removeItem = (lineId) =>
    setItems((prev) => prev.filter((it) => it.lineId !== lineId));

  const updateQty = (lineId, qty) =>
    setItems((prev) =>
      qty <= 0
        ? prev.filter((it) => it.lineId !== lineId)
        : prev.map((it) =>
            it.lineId === lineId ? { ...it, qty: Math.min(99, qty) } : it,
          ),
    );

  const clear = () => setItems([]);

  const count = useMemo(() => items.reduce((sum, it) => sum + it.qty, 0), [items]);
  const subtotal = useMemo(
    () => items.reduce((sum, it) => sum + it.qty * it.price, 0),
    [items],
  );

  const value = {
    items,
    addItem,
    removeItem,
    updateQty,
    clear,
    count,
    subtotal,
    isOpen: open,
    openCart: () => setOpen(true),
    closeCart: () => setOpen(false),
    toggleCart: () => setOpen((v) => !v),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart, CartProvider içinde kullanılmalı");
  return ctx;
}
