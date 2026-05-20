import type { AppError } from "@mini-commerce/contracts/src/error.js";
import type { CreateOrderInput } from "@mini-commerce/contracts/src/order.js";
import { err, ok, type Result } from "@mini-commerce/shared/src/result.js";

export function validateCreateOrder(
  input: CreateOrderInput,
): Result<CreateOrderInput, AppError> {
  // quantity >= 1 validation goes here later.
  return ok(input);
}
