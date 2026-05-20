import type { AppError } from "@mini-commerce/contracts/src/error.js";
import type { ProductSearchInput } from "@mini-commerce/contracts/src/product.js";
import { err, ok, type Result } from "@mini-commerce/shared/src/result.js";

export function validateSearch(
  input: ProductSearchInput,
): Result<ProductSearchInput, AppError> {
  // priceMin / priceMax validation goes here later.
  return ok(input);
}
