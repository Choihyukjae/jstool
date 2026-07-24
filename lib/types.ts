export interface Product {
  id: string;
  cat: string;
  brand: string;
  name: string;
  price: number;
  description: string;
  image: string | null;
  badges: string; // "BEST,NEW"
  stock: number;
  sort: number;
  created_at: string;
}

export interface Order {
  id: number;
  oid: string;
  status: string;
  pay_method: string;
  name: string;
  phone: string;
  email: string | null;
  postcode: string | null;
  addr1: string | null;
  addr2: string | null;
  memo: string | null;
  subtotal: number;
  shipping: number;
  total: number;
  pg_tid: string | null;
  created_at: string;
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: string;
  product_name: string;
  price: number;
  qty: number;
}

export interface Inquiry {
  id: number;
  type: string;
  name: string;
  phone: string;
  email: string | null;
  message: string;
  status: string;
  created_at: string;
}

export interface CartItem {
  id: string;
  qty: number;
}
