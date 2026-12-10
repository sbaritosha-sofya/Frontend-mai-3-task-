export interface OrderCustomer {
  name: string;
  email?: string;
  phone: string;
  city?: string;
  address?: string;
  comment: string;
}

export interface OrderItem {
  bookId: string;
  title: string;
  author: string;
  unitPrice: number;
  quantity: number;
}

export interface Order {
  id: string;
  createdAt: string;
  customer: OrderCustomer;
  delivery: { type: string; label: string; cost: number };
  payment: { type: string; label: string };
  items: OrderItem[];
  subtotal: number;
  deliveryCost: number;
  total: number;
  status: string;
}
