import { createOrder, getOrder } from "./orders.js";

const lookup = () => 1000;
const o = createOrder(
  { userId: "u1", items: [{ productId: "p1", quantity: 2 }] },
  lookup,
);
if (o.totalJpy !== 2000) throw new Error(`total: ${o.totalJpy}`);
if (getOrder(o.id) === null) throw new Error("order not stored");
