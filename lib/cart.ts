"use client";

import type { CartItem } from "./types";

const KEY = "jstool_cart";
const EVENT = "jstool-cart-change";

export function readCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    return (JSON.parse(localStorage.getItem(KEY) ?? "[]") as CartItem[]) || [];
  } catch {
    return [];
  }
}

function writeCart(items: CartItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(EVENT));
}

export function addToCart(id: string, qty = 1) {
  const items = readCart();
  const found = items.find((it) => it.id === id);
  if (found) found.qty += qty;
  else items.push({ id, qty });
  writeCart(items);
}

export function setCartQty(id: string, qty: number) {
  let items = readCart();
  if (qty <= 0) items = items.filter((it) => it.id !== id);
  else {
    const found = items.find((it) => it.id === id);
    if (found) found.qty = qty;
  }
  writeCart(items);
}

export function removeFromCart(id: string) {
  writeCart(readCart().filter((it) => it.id !== id));
}

export function clearCart() {
  writeCart([]);
}

export function cartCount(): number {
  return readCart().reduce((s, it) => s + it.qty, 0);
}

export function onCartChange(cb: () => void): () => void {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}
