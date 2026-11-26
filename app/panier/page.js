
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ShoppingCart,
  ShoppingBag,
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  Trash2,
  Package,
  CheckCircle,
  Truck,
  AlertCircle,
} from "lucide-react";

import {
  useCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  getCartCount,
  getSubtotal,
  getDelivery,
  getTotal,
} from "../../data/cart";

import { formatPrice } from "../../data/products";


export default function Panier() {

  const cart = useCart();

  const [orderSuccess, setOrderSuccess] = useState(false);
  const [error, setError] = useState("");


  // Calculate cart information
  const count = getCartCount(cart);
  const subtotal = getSubtotal(cart);
  const delivery = getDelivery(cart);
  const total = getTotal(cart);


  // Change product quantity
  function handleQuantity(id, quantity) {
    try {
      updateQuantity(id, quantity);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }


  // Remove one product
  function handleRemove(id) {
    try {
      removeFromCart(id);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }


  // Empty shopping cart
  function handleClearCart() {

    const confirmed = window.confirm(
      "Voulez-vous vraiment vider votre panier ?"
    );

    if (confirmed) {
      try {
        clearCart();
        setError("");
      } catch (err) {
        setError(err.message);
      }
    }
  }


  // Simulate an order
  function handleOrder() {

    if (cart.length === 0) {
      return;
    }

    try {
      clearCart();
      setOrderSuccess(true);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }


  // Successful order interface
  if (orderSuccess && cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">

        <div className="max-w-xl mx-auto bg-white border border-gray-200 rounded-2xl p-8 md:p-12 text-center shadow-sm">

          <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">

            <CheckCircle
              size={50}
              className="text-green-600"
            />

          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Commande confirmée !
          </h1>

          <p className="text-gray-600 mt-4 leading-relaxed">
            Merci pour votre commande de démonstration.
            Votre panier a été vidé avec succès.
          </p>

          <p className="text-sm text-gray-500 mt-3">
            Aucun paiement réel n'a été effectué.
          </p>

          <Link
            href="/produits"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold mt-8"
          >
            Continuer mes achats
            <ArrowRight size={20} />
          </Link>

        </div>

      </div>
    );
  }


  return (
    <div>

      {/* SECTION 1 : Page banner */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 text-center">

          <ShoppingCart
            size={42}
            className="mx-auto text-blue-400 mb-4"
          />

          <h1 className="text-4xl md:text-5xl font-bold">
            Mon panier
          </h1>

          <p
            className="text-gray-300 mt-4"
            aria-live="polite"
          >
            {count} article(s) dans votre panier
          </p>

        </div>

      </section>


      {/* SECTION 2 : Shopping cart */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">

        <Link
          href="/produits"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium mb-8"
        >
          <ArrowLeft size={20} />
          Continuer mes achats
        </Link>


        {/* Error message */}
        {error && (
          <div
            role="alert"
            className="flex items-center gap-2 bg-red-50 text-red-700 border border-red-200 rounded-xl p-4 mb-6"
          >
            <AlertCircle size={20} />
            {error}
          </div>
        )}


        {cart.length === 0 ? (

          /* Empty cart */
          <div className="bg-white border border-gray-200 rounded-2xl text-center px-5 py-16">

            <div className="w-24 h-24 bg-blue-50 rounded-full mx-auto flex items-center justify-center mb-6">

              <ShoppingBag
                size={48}
                className="text-blue-600"
              />

            </div>

            <h2 className="text-3xl font-bold text-slate-900">
              Votre panier est vide
            </h2>

            <p className="text-gray-500 mt-4">
              Découvrez nos produits et ajoutez vos
              articles préférés au panier.
            </p>

            <Link
              href="/produits"
              className="inline-flex items-center gap-2 mt-8 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold"
            >
              Découvrir les produits
              <ArrowRight size={20} />
            </Link>

          </div>

        ) : (

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

            {/* Products list */}
            <div className="lg:col-span-2 space-y-5">

              <div className="flex flex-wrap items-center justify-between gap-3">

                <h2 className="text-2xl font-bold text-slate-900">
                  Mes articles
                </h2>

                <button
                  type="button"
                  onClick={handleClearCart}
                  className="inline-flex items-center gap-2 text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors"
                >
                  <Trash2 size={18} />
                  Vider le panier
                </button>

              </div>


              {cart.map((product) => (

                <article
                  key={product.id}
                  className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 shadow-sm"
                >

                  <div className="flex flex-col sm:flex-row gap-5">

                    {/* Product image */}
                    <div className="relative w-full sm:w-36 h-44 sm:h-36 shrink-0 bg-slate-100 rounded-xl overflow-hidden">

                      {product.image ? (

                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 100vw, 144px"
                          className="object-contain p-3"
                        />

                      ) : (

                        <div className="h-full flex items-center justify-center">

                          <Package
                            size={55}
                            className="text-gray-400"
                          />

                        </div>

                      )}

                    </div>


                    {/* Product information */}
                    <div className="flex-1 min-w-0">

                      <div className="flex items-start justify-between gap-3">

                        <div className="min-w-0">

                          <p className="text-sm text-blue-600 font-medium">
                            {product.category}
                          </p>

                          <Link
                            href={`/produits/${product.id}`}
                            className="block text-lg font-bold text-slate-900 hover:text-blue-600 mt-1 break-words"
                          >
                            {product.name}
                          </Link>

                          <p className="text-blue-600 font-bold mt-2">
                            {formatPrice(product.price)}
                          </p>

                        </div>


                        {/* Remove button */}
                        <button
                          type="button"
                          onClick={() => handleRemove(product.id)}
                          aria-label={`Supprimer ${product.name}`}
                          className="shrink-0 text-red-500 hover:bg-red-50 p-2 rounded-lg"
                        >
                          <Trash2 size={21} />
                        </button>

                      </div>


                      {/* Quantity and price */}
                      <div className="flex flex-wrap items-center justify-between gap-4 mt-5">

                        <div className="flex items-center gap-3">

                          <button
                            type="button"
                            aria-label={`Diminuer la quantité de ${product.name}`}
                            onClick={() =>
                              handleQuantity(
                                product.id,
                                product.quantity - 1
                              )
                            }
                            disabled={product.quantity <= 1}
                            className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            <Minus size={18} />
                          </button>

                          <span className="font-bold min-w-6 text-center">
                            {product.quantity}
                          </span>

                          <button
                            type="button"
                            aria-label={`Augmenter la quantité de ${product.name}`}
                            onClick={() =>
                              handleQuantity(
                                product.id,
                                product.quantity + 1
                              )
                            }
                            disabled={product.quantity >= product.stock}
                            className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            <Plus size={18} />
                          </button>

                        </div>


                        <div className="text-right">

                          <p className="text-xs text-gray-500">
                            Sous-total
                          </p>

                          <p className="font-bold text-slate-900">
                            {formatPrice(
                              product.price * product.quantity
                            )}
                          </p>

                        </div>

                      </div>

                    </div>

                  </div>

                </article>

              ))}

            </div>


            {/* SECTION 3 : Order summary */}
            <aside className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm lg:sticky lg:top-24">

              <h2 className="text-xl font-bold text-slate-900 mb-6">
                Résumé de la commande
              </h2>


              <div className="space-y-4">

                <div className="flex justify-between gap-3 text-gray-600">

                  <span>Articles</span>

                  <span className="font-medium">
                    {count}
                  </span>

                </div>


                <div className="flex justify-between gap-3 text-gray-600">

                  <span>Sous-total</span>

                  <span className="font-medium text-right">
                    {formatPrice(subtotal)}
                  </span>

                </div>


                <div className="flex justify-between gap-3 text-gray-600">

                  <span>Livraison</span>

                  <span className="font-medium">
                    {formatPrice(delivery)}
                  </span>

                </div>

              </div>


              {/* Total price */}
              <div className="border-t border-gray-200 mt-6 pt-6 flex flex-wrap items-center justify-between gap-2">

                <span className="text-lg font-bold text-slate-900">
                  Total
                </span>

                <span className="text-2xl font-bold text-blue-600">
                  {formatPrice(total)}
                </span>

              </div>


              {/* Delivery information */}
              <div className="flex items-center gap-3 bg-blue-50 text-blue-700 p-4 rounded-xl mt-6">

                <Truck size={24} className="shrink-0" />

                <p className="text-sm">
                  Livraison partout en Tunisie.
                </p>

              </div>


              {/* Confirm order button */}
              <button
                type="button"
                onClick={handleOrder}
                className="w-full flex items-center justify-center gap-2 mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-3 rounded-xl transition-colors"
              >
                Confirmer la commande
                <ArrowRight size={20} className="shrink-0" />
              </button>


              <p className="text-xs text-center text-gray-500 mt-4">
                Commande de démonstration.
                Aucun paiement réel.
              </p>

            </aside>

          </div>

        )}

      </section>

    </div>
  );
}
