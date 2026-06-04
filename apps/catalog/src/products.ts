// Provides sample catalog product data and lookup/search helpers.
import type {
  Product,
  ProductSearchInput,
} from "@mini-commerce/contracts/src/product.js";

const SAMPLE: Product[] = [
  { id: "p1", name: "T-shirt", priceJpy: 2000, category: "apparel" },
  { id: "p2", name: "Mug", priceJpy: 1500, category: "kitchen" },
];

export function listProducts(): Product[] {
  return SAMPLE;
}

export function getProduct(id: string): Product | null {
  return SAMPLE.find((p) => p.id === id) ?? null;
}

export function searchProducts(input: ProductSearchInput): Product[] {
  return SAMPLE.filter((p) => {
    if (input.category && p.category !== input.category) return false;
    if (input.priceMin !== undefined && p.priceJpy < input.priceMin) return false;
    if (input.priceMax !== undefined && p.priceJpy > input.priceMax) return false;
    return true;
  });
}
