---
name: add-product-data
description: Work with product data in this project — the api/products.js → useProducts → components flow. Use when adding/changing product fields, rendering products, or wiring the real (Java) backend.
---

# Product data flow

Product data flows through one path. Keep the seams intact so swapping the
backend later touches only one file.

```
public/products.json  ──fetch──►  src/api/products.js  ──►  src/hooks/useProducts.js  ──►  components
   (static data)                  (single data source)      (loading/error/products)     (render)
```

## The layers

- **[src/api/products.js](../../../src/api/products.js)** — the *only* place that
  knows where data comes from. Currently `fetch("/products.json")`. When the Java
  backend is ready, change `PRODUCTS_URL` to `"/api/products"` — **nothing else
  changes**. Don't fetch product data anywhere else.
- **[src/hooks/useProducts.js](../../../src/hooks/useProducts.js)** — calls
  `getProducts()` and returns `{ products, loading, error }`. Has a cancel guard
  for unmount. Components consume this hook; they never call `getProducts` directly.
- **Components** — render from the hook and always handle all three states
  (`loading`, `error`, list), as in
  [Products.jsx](../../../src/components/Products.jsx) and
  [BestSellers.jsx](../../../src/components/BestSellers.jsx).

## Product shape

A product object (used by [ProductCard.jsx](../../../src/components/ProductCard.jsx)):

```
{ id, name, category, material, description, image }
```

`image` may be empty — components show a themed plane-silhouette placeholder when
it is. Preserve that fallback.

## Rules

- Adding a field: update `public/products.json` and the component(s) that render
  it. The api/hook layers are field-agnostic and usually don't change.
- Keep `getProducts` returning a plain array of products so the hook contract
  stays stable across the backend swap.
- Error/empty states stay user-facing in Turkish, matching existing copy.
