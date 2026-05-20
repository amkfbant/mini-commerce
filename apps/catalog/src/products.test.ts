import { listProducts, getProduct } from "./products.js";

// Tiny smoke checks (no test runner required for harness validation).
if (listProducts().length === 0) throw new Error("no products");
if (getProduct("p1")?.name !== "T-shirt") throw new Error("missing p1");
