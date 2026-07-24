/**
 * 데이터 레이어 — PlanetScale 연결 정보가 없으면 자동으로 가데이터(메모리) 모드로 동작.
 * .dev.vars / 시크릿에 DATABASE_USERNAME이 설정되면 그대로 실DB로 전환된다.
 * ※ 가데이터 모드의 주문/문의는 서버 메모리에만 저장되어 재시작 시 사라진다.
 */

import { getCloudflareContext } from "@opennextjs/cloudflare";
import { query, queryOne, exec } from "./db";
import type { Product, Order, OrderItem, Inquiry } from "./types";
import type { ProductInput } from "./product-validate";
import { SEED_PRODUCTS } from "./seed-products";

export function isMockMode(): boolean {
  try {
    const env = getCloudflareContext().env as CloudflareEnv;
    return !env.DATABASE_USERNAME || env.DATABASE_USERNAME === "REPLACE_ME";
  } catch {
    return true;
  }
}

/* ── 가데이터 저장소 (HMR에도 유지되도록 globalThis에 부착) ── */
interface MockState {
  products: Product[];
  orders: Order[];
  orderItems: OrderItem[];
  inquiries: Inquiry[];
  nextOrderId: number;
  nextItemId: number;
  nextInquiryId: number;
}

function mock(): MockState {
  const g = globalThis as typeof globalThis & { __jstoolMock?: MockState };
  g.__jstoolMock ??= {
    products: SEED_PRODUCTS.map((p) => ({ ...p })),
    orders: [],
    orderItems: [],
    inquiries: [],
    nextOrderId: 1,
    nextItemId: 1,
    nextInquiryId: 1,
  };
  return g.__jstoolMock;
}

function now(): string {
  return new Date().toISOString().slice(0, 19).replace("T", " ");
}

const hasBadge = (p: Product, b: string) =>
  p.badges.split(",").includes(b);

const byCreatedDesc = (a: Product, b: Product) =>
  b.created_at.localeCompare(a.created_at) || a.id.localeCompare(b.id);

/* ════════════════ 상품 ════════════════ */

export async function getBestProducts(limit: number): Promise<Product[]> {
  if (isMockMode()) {
    return mock().products
      .filter((p) => hasBadge(p, "BEST") && p.stock)
      .sort((a, b) => a.sort - b.sort || byCreatedDesc(a, b))
      .slice(0, limit);
  }
  return query<Product>(
    `SELECT * FROM products WHERE FIND_IN_SET('BEST', badges) AND stock = 1 ORDER BY sort, created_at DESC LIMIT ${limit}`,
  );
}

export async function getNewProducts(limit: number): Promise<Product[]> {
  if (isMockMode()) {
    return mock().products
      .filter((p) => hasBadge(p, "NEW") && p.stock)
      .sort((a, b) => a.sort - b.sort || byCreatedDesc(a, b))
      .slice(0, limit);
  }
  return query<Product>(
    `SELECT * FROM products WHERE FIND_IN_SET('NEW', badges) AND stock = 1 ORDER BY sort, created_at DESC LIMIT ${limit}`,
  );
}

export type ProductSort = "popular" | "new" | "low" | "high" | "name";

const SORT_SQL: Record<ProductSort, string> = {
  popular: "FIND_IN_SET('BEST', badges) DESC, sort, created_at DESC",
  new: "FIND_IN_SET('NEW', badges) DESC, created_at DESC",
  low: "price ASC",
  high: "price DESC",
  name: "name ASC",
};

export async function listProducts(opts: {
  cat: string; // 'all' 포함
  q: string;
  sort: ProductSort;
  page: number;
  perPage: number;
}): Promise<{ items: Product[]; total: number }> {
  const { cat, q, sort, page, perPage } = opts;

  if (isMockMode()) {
    let items = [...mock().products];
    if (q) {
      const needle = q.toLowerCase();
      items = items.filter((p) =>
        `${p.name} ${p.brand} ${p.description}`.toLowerCase().includes(needle),
      );
    } else if (cat !== "all") {
      items = items.filter((p) => p.cat === cat);
    }
    const sorters: Record<ProductSort, (a: Product, b: Product) => number> = {
      popular: (a, b) =>
        Number(hasBadge(b, "BEST")) - Number(hasBadge(a, "BEST")) ||
        a.sort - b.sort || byCreatedDesc(a, b),
      new: (a, b) =>
        Number(hasBadge(b, "NEW")) - Number(hasBadge(a, "NEW")) || byCreatedDesc(a, b),
      low: (a, b) => a.price - b.price,
      high: (a, b) => b.price - a.price,
      name: (a, b) => a.name.localeCompare(b.name, "ko"),
    };
    items.sort(sorters[sort]);
    return {
      total: items.length,
      items: items.slice((page - 1) * perPage, page * perPage),
    };
  }

  const where: string[] = [];
  const params: unknown[] = [];
  if (q) {
    where.push("(name LIKE ? OR brand LIKE ? OR description LIKE ?)");
    const like = `%${q}%`;
    params.push(like, like, like);
  } else if (cat !== "all") {
    where.push("cat = ?");
    params.push(cat);
  }
  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";

  const [countRow, items] = await Promise.all([
    query<{ cnt: number }>(`SELECT COUNT(*) AS cnt FROM products ${whereSql}`, params),
    query<Product>(
      `SELECT * FROM products ${whereSql} ORDER BY ${SORT_SQL[sort]} LIMIT ${perPage} OFFSET ${(page - 1) * perPage}`,
      params,
    ),
  ]);
  return { items, total: Number(countRow[0]?.cnt ?? 0) };
}

export async function getProduct(id: string): Promise<Product | null> {
  if (isMockMode()) return mock().products.find((p) => p.id === id) ?? null;
  return queryOne<Product>("SELECT * FROM products WHERE id = ?", [id]);
}

export async function getRelatedProducts(
  cat: string,
  excludeId: string,
  limit: number,
): Promise<Product[]> {
  if (isMockMode()) {
    return mock().products
      .filter((p) => p.cat === cat && p.id !== excludeId && p.stock)
      .sort((a, b) => Number(hasBadge(b, "BEST")) - Number(hasBadge(a, "BEST")) || byCreatedDesc(a, b))
      .slice(0, limit);
  }
  return query<Product>(
    `SELECT * FROM products WHERE cat = ? AND id != ? AND stock = 1
     ORDER BY FIND_IN_SET('BEST', badges) DESC, created_at DESC LIMIT ${limit}`,
    [cat, excludeId],
  );
}

export async function getProductsByIds(ids: string[]): Promise<Product[]> {
  if (ids.length === 0) return [];
  if (isMockMode()) return mock().products.filter((p) => ids.includes(p.id));
  const placeholders = ids.map(() => "?").join(",");
  return query<Product>(`SELECT * FROM products WHERE id IN (${placeholders})`, ids);
}

export async function listAllProducts(): Promise<Product[]> {
  if (isMockMode()) return [...mock().products].sort(byCreatedDesc);
  return query<Product>("SELECT * FROM products ORDER BY created_at DESC, id");
}

export async function productExists(id: string): Promise<boolean> {
  if (isMockMode()) return mock().products.some((p) => p.id === id);
  return !!(await queryOne("SELECT id FROM products WHERE id = ?", [id]));
}

export async function createProduct(p: ProductInput): Promise<void> {
  if (isMockMode()) {
    mock().products.push({ ...p, created_at: now() });
    return;
  }
  await exec(
    `INSERT INTO products (id, cat, brand, name, price, description, image, badges, stock, sort)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [p.id, p.cat, p.brand, p.name, p.price, p.description, p.image, p.badges, p.stock, p.sort],
  );
}

export async function updateProduct(id: string, p: ProductInput): Promise<void> {
  if (isMockMode()) {
    const cur = mock().products.find((x) => x.id === id);
    if (cur) Object.assign(cur, { ...p, id, created_at: cur.created_at });
    return;
  }
  await exec(
    `UPDATE products SET cat = ?, brand = ?, name = ?, price = ?, description = ?, image = ?, badges = ?, stock = ?, sort = ?
     WHERE id = ?`,
    [p.cat, p.brand, p.name, p.price, p.description, p.image, p.badges, p.stock, p.sort, id],
  );
}

export async function deleteProduct(id: string): Promise<void> {
  if (isMockMode()) {
    const m = mock();
    m.products = m.products.filter((p) => p.id !== id);
    return;
  }
  await exec("DELETE FROM products WHERE id = ?", [id]);
}

/* ════════════════ 주문 ════════════════ */

export interface NewOrder {
  oid: string;
  status: string;
  pay_method: string;
  name: string;
  phone: string;
  email: string | null;
  postcode: string | null;
  addr1: string;
  addr2: string | null;
  memo: string | null;
  subtotal: number;
  shipping: number;
  total: number;
}

export interface NewOrderItem {
  product_id: string;
  product_name: string;
  price: number;
  qty: number;
}

export async function createOrder(order: NewOrder, items: NewOrderItem[]): Promise<void> {
  if (isMockMode()) {
    const m = mock();
    const id = m.nextOrderId++;
    m.orders.push({ ...order, id, pg_tid: null, created_at: now() });
    for (const it of items) {
      m.orderItems.push({ ...it, id: m.nextItemId++, order_id: id });
    }
    return;
  }
  const res = await exec(
    `INSERT INTO orders (oid, status, pay_method, name, phone, email, postcode, addr1, addr2, memo, subtotal, shipping, total)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      order.oid, order.status, order.pay_method, order.name, order.phone, order.email,
      order.postcode, order.addr1, order.addr2, order.memo,
      order.subtotal, order.shipping, order.total,
    ],
  );
  const orderId = res.insertId;
  for (const it of items) {
    await exec(
      "INSERT INTO order_items (order_id, product_id, product_name, price, qty) VALUES (?, ?, ?, ?, ?)",
      [orderId, it.product_id, it.product_name, it.price, it.qty],
    );
  }
}

export async function getOrderByOid(oid: string): Promise<Order | null> {
  if (isMockMode()) return mock().orders.find((o) => o.oid === oid) ?? null;
  return queryOne<Order>("SELECT * FROM orders WHERE oid = ?", [oid]);
}

export async function getOrderItems(orderId: number): Promise<OrderItem[]> {
  if (isMockMode()) return mock().orderItems.filter((it) => Number(it.order_id) === orderId);
  return query<OrderItem>("SELECT * FROM order_items WHERE order_id = ?", [orderId]);
}

export async function getOrderItemsForOrders(orderIds: number[]): Promise<OrderItem[]> {
  if (orderIds.length === 0) return [];
  if (isMockMode()) return mock().orderItems.filter((it) => orderIds.includes(Number(it.order_id)));
  return query<OrderItem>(
    `SELECT * FROM order_items WHERE order_id IN (${orderIds.map(() => "?").join(",")})`,
    orderIds,
  );
}

export async function findOrderByOidPhone(oid: string, phoneDigits: string): Promise<Order | null> {
  if (isMockMode()) {
    return (
      mock().orders.find(
        (o) => o.oid === oid && o.phone.replace(/\D/g, "") === phoneDigits,
      ) ?? null
    );
  }
  return queryOne<Order>(
    "SELECT * FROM orders WHERE oid = ? AND REPLACE(REPLACE(phone, '-', ''), ' ', '') = ?",
    [oid, phoneDigits],
  );
}

export async function setOrderPaid(oid: string, tid: string): Promise<void> {
  if (isMockMode()) {
    const o = mock().orders.find((x) => x.oid === oid);
    if (o) {
      o.status = "PAID";
      o.pg_tid = tid;
    }
    return;
  }
  await exec("UPDATE orders SET status = 'PAID', pg_tid = ? WHERE oid = ?", [tid, oid]);
}

export async function updateOrderStatus(id: number, status: string): Promise<void> {
  if (isMockMode()) {
    const o = mock().orders.find((x) => Number(x.id) === id);
    if (o) o.status = status;
    return;
  }
  await exec("UPDATE orders SET status = ? WHERE id = ?", [id, status]);
}

export async function listOrders(
  status: string | null,
  page: number,
  perPage: number,
): Promise<{ orders: Order[]; total: number }> {
  if (isMockMode()) {
    let orders = [...mock().orders].sort((a, b) => Number(b.id) - Number(a.id));
    if (status) orders = orders.filter((o) => o.status === status);
    return {
      total: orders.length,
      orders: orders.slice((page - 1) * perPage, page * perPage),
    };
  }
  const whereSql = status ? "WHERE status = ?" : "";
  const params = status ? [status] : [];
  const [countRow, orders] = await Promise.all([
    query<{ cnt: number }>(`SELECT COUNT(*) AS cnt FROM orders ${whereSql}`, params),
    query<Order>(
      `SELECT * FROM orders ${whereSql} ORDER BY id DESC LIMIT ${perPage} OFFSET ${(page - 1) * perPage}`,
      params,
    ),
  ]);
  return { orders, total: Number(countRow[0]?.cnt ?? 0) };
}

export async function getRecentOrders(limit: number): Promise<Order[]> {
  if (isMockMode()) {
    return [...mock().orders].sort((a, b) => Number(b.id) - Number(a.id)).slice(0, limit);
  }
  return query<Order>(`SELECT * FROM orders ORDER BY id DESC LIMIT ${limit}`);
}

export async function getDashboardCounts(): Promise<{
  products: number;
  orders: number;
  paid: number;
  inquiries: number;
}> {
  if (isMockMode()) {
    const m = mock();
    return {
      products: m.products.length,
      orders: m.orders.length,
      paid: m.orders.filter((o) => o.status === "PAID").length,
      inquiries: m.inquiries.filter((q) => q.status === "NEW").length,
    };
  }
  const rows = await query<{ products: number; orders: number; paid: number; inquiries: number }>(
    `SELECT
      (SELECT COUNT(*) FROM products) AS products,
      (SELECT COUNT(*) FROM orders) AS orders,
      (SELECT COUNT(*) FROM orders WHERE status = 'PAID') AS paid,
      (SELECT COUNT(*) FROM inquiries WHERE status = 'NEW') AS inquiries`,
  );
  const c = rows[0];
  return {
    products: Number(c?.products ?? 0),
    orders: Number(c?.orders ?? 0),
    paid: Number(c?.paid ?? 0),
    inquiries: Number(c?.inquiries ?? 0),
  };
}

/* ════════════════ 문의 ════════════════ */

export async function createInquiry(input: {
  type: string;
  name: string;
  phone: string;
  email: string | null;
  message: string;
}): Promise<void> {
  if (isMockMode()) {
    const m = mock();
    m.inquiries.push({ ...input, id: m.nextInquiryId++, status: "NEW", created_at: now() });
    return;
  }
  await exec(
    "INSERT INTO inquiries (type, name, phone, email, message) VALUES (?, ?, ?, ?, ?)",
    [input.type, input.name, input.phone, input.email, input.message],
  );
}

export async function listInquiries(limit: number): Promise<Inquiry[]> {
  if (isMockMode()) {
    return [...mock().inquiries]
      .sort(
        (a, b) =>
          Number(b.status === "NEW") - Number(a.status === "NEW") ||
          Number(b.id) - Number(a.id),
      )
      .slice(0, limit);
  }
  return query<Inquiry>(
    `SELECT * FROM inquiries ORDER BY (status = 'NEW') DESC, id DESC LIMIT ${limit}`,
  );
}

export async function updateInquiryStatus(id: number, status: string): Promise<void> {
  if (isMockMode()) {
    const q = mock().inquiries.find((x) => Number(x.id) === id);
    if (q) q.status = status;
    return;
  }
  await exec("UPDATE inquiries SET status = ? WHERE id = ?", [status, id]);
}
