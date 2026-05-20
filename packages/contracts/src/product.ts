export interface Product {
  id: string;
  name: string;
  priceJpy: number;
  category: string;
}

export interface ProductSearchInput {
  q?: string;
  category?: string;
  priceMin?: number;
  priceMax?: number;
}
