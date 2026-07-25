import { useEffect, useState } from "react";
import { getProducts } from "../api/products";

// Ürünleri yükleyen hook. Backend gelince sadece api/products.js değişir.
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let iptal = false;
    getProducts()
      .then((data) => {
        if (!iptal) setProducts(data);
      })
      .catch((err) => {
        if (!iptal) setError(err);
      })
      .finally(() => {
        if (!iptal) setLoading(false);
      });
    return () => {
      iptal = true;
    };
  }, []);

  return { products, loading, error };
}
