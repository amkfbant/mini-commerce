export interface OrderItem {
  productId: string;
  quantity: number;
}

export interface CreateOrderInput {
  userId: string;
  items: OrderItem[];
}

export interface Order extends CreateOrderInput {
  id: string;
  totalJpy: number;
  createdAt: string;
}
