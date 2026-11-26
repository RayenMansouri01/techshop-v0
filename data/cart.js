
"use client";

import { useSyncExternalStore } from "react";

const CART_KEY = "techshop-cart";
const DELIVERY_PRICE = 8;

// Read LocalStorage
function getCartSnapshot() {
  if (typeof window === "undefined") {
    return "[]";
  }

  try {
    return localStorage.getItem(CART_KEY) || "[]";
  } catch {
    return "[]";
  }
}

// Server snapshot
function getServerSnapshot() {
  return "[]";
}

// Parse JSON
function parseCart(value) {
  try {
    const cart = JSON.parse(value);
    return Array.isArray(cart) ? cart : [];
  } catch {
    return [];
  }
}

// Get shopping cart
export function getCart() {
  return parseCart(getCartSnapshot());
}

// Listen for changes
function subscribeCart(callback) {
  window.addEventListener("cartUpdated", callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener("cartUpdated", callback);
    window.removeEventListener("storage", callback);
  };
}

// Custom React Hook
export function useCart() {
  const snapshot = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getServerSnapshot
  );

  return parseCart(snapshot);
}

// Save cart
export function saveCart(cart) {
  localStorage.setItem(
    CART_KEY,
    JSON.stringify(cart)
  );

  window.dispatchEvent(new Event("cartUpdated"));
}

// Add product
export function addToCart(product, quantity = 1) {
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new Error("Quantité invalide.");
  }

  const cart = getCart();

  const existingProduct = cart.find(
    (item) => item.id === product.id
  );

  const currentQuantity = existingProduct
    ? existingProduct.quantity
    : 0;

  const newQuantity = currentQuantity + quantity;

  if (newQuantity > product.stock) {
    throw new Error("Stock disponible insuffisant.");
  }

  if (existingProduct) {
    existingProduct.quantity = newQuantity;
    existingProduct.stock = product.stock;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      stock: product.stock,
      quantity: quantity,
    });
  }

  saveCart(cart);

  return cart;
}

// Update quantity
export function updateQuantity(id, quantity) {
  const cart = getCart();

  const product = cart.find(
    (item) => item.id === id
  );

  if (!product) {
    return cart;
  }

  if (
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > product.stock
  ) {
    throw new Error(
      "Quantité invalide ou stock insuffisant."
    );
  }

  const updatedCart = cart.map((item) =>
    item.id === id
      ? { ...item, quantity }
      : item
  );

  saveCart(updatedCart);

  return updatedCart;
}

// Remove product
export function removeFromCart(id) {
  const updatedCart = getCart().filter(
    (item) => item.id !== id
  );

  saveCart(updatedCart);

  return updatedCart;
}

// Empty cart
export function clearCart() {
  saveCart([]);
}

// Count articles
export function getCartCount(cart = getCart()) {
  return cart.reduce(
    (total, item) => total + item.quantity,
    0
  );
}

// Calculate subtotal
export function getSubtotal(cart = getCart()) {
  return cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );
}

// Calculate delivery
export function getDelivery(cart = getCart()) {
  return cart.length > 0 ? DELIVERY_PRICE : 0;
}

// Calculate total
export function getTotal(cart = getCart()) {
  return getSubtotal(cart) + getDelivery(cart);
}
