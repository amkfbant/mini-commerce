import type {
  CreateOrderInput,
  Order,
} from "@mini-commerce/contracts/src/order.js";
import { sumJpy } from "@mini-commerce/shared/src/money.js";

let counter = 0;
const STORE: Order[] = [];

export function createOrder(
  input: CreateOrderInput,
  priceLookup: (id: string) => number,
): Order {
  counter += 1;
  const order: Order = {
    id: `o${counter}`,
    userId: input.userId,
    items: input.items,
    totalJpy: sumJpy(
      input.items.map((it) => priceLookup(it.productId) * it.quantity),
    ),
    createdAt: new Date().toISOString(),
  };
  STORE.push(order);
  return order;
}

export function getOrder(id: string): Order | null {
  return STORE.find((o) => o.id === id) ?? null;
}

export function validateDiscount(rate: number): boolean {
  // TODO: implement
  return false;
}
