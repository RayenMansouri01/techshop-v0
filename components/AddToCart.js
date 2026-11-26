
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Minus,
  Plus,
  ShoppingCart,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { addToCart } from "../data/cart";
import { formatPrice } from "../data/products";

export default function AddToCart({ product }) {

  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Decrease quantity
  function decreaseQuantity() {
    if (quantity > 1) {
      setQuantity(quantity - 1);
      setMessage("");
      setError("");
    }
  }

  // Increase quantity
  function increaseQuantity() {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
      setMessage("");
      setError("");
    }
  }

  // Add product to shopping cart
  function handleAddToCart() {
    try {

      addToCart(product, quantity);

      setMessage("Produit ajouté au panier !");
      setError("");

    } catch (err) {

      setError(err.message);
      setMessage("");

    }
  }

  // Calculate total price
  const total = product.price * quantity;

  // Check stock availability
  if (product.stock <= 0) {
    return (
      <div className="bg-red-50 text-red-700 border border-red-200 rounded-xl p-4">
        Ce produit est actuellement indisponible.
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-5">

      {/* Quantity selector */}
      <div>

        <p className="font-semibold text-slate-900 mb-3">
          Quantité
        </p>

        <div className="flex items-center gap-4">

          <button
            type="button"
            aria-label="Diminuer la quantité"
            onClick={decreaseQuantity}
            disabled={quantity <= 1}
            className="w-11 h-11 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Minus size={20} />
          </button>

          <span className="text-xl font-bold min-w-8 text-center">
            {quantity}
          </span>

          <button
            type="button"
            aria-label="Augmenter la quantité"
            onClick={increaseQuantity}
            disabled={quantity >= product.stock}
            className="w-11 h-11 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Plus size={20} />
          </button>

        </div>

      </div>


      {/* Total price */}
      <div className="bg-blue-50 rounded-xl p-4 flex flex-wrap items-center justify-between gap-2">

        <span className="font-medium text-slate-700">
          Prix total
        </span>

        <span className="text-2xl font-bold text-blue-600">
          {formatPrice(total)}
        </span>

      </div>


      {/* Add to cart button */}
      <button
        type="button"
        onClick={handleAddToCart}
        className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white py-4 px-5 rounded-xl font-semibold transition-colors"
      >
        <ShoppingCart size={22} />
        Ajouter au panier
      </button>


      {/* Success message */}
      {message && (

        <div
          role="status"
          className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-700 rounded-xl p-4"
        >
          <CheckCircle size={22} className="shrink-0" />
          {message}
        </div>

      )}


      {/* Error message */}
      {error && (

        <div
          role="alert"
          className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4"
        >
          <AlertCircle size={22} className="shrink-0" />
          {error}
        </div>

      )}


      {/* Shopping cart link */}
      {message && (

        <Link
          href="/panier"
          className="block text-center border border-blue-600 text-blue-600 hover:bg-blue-50 rounded-xl py-3 font-semibold transition-colors"
        >
          Voir mon panier
        </Link>

      )}

    </div>
  );
}
