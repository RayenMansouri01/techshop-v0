
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowLeft,
  Star,
  Package,
  Truck,
  ShieldCheck,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";

import {
  getProducts,
  formatPrice,
} from "../../../data/products";

import AddToCart from "../../../components/AddToCart";

export const metadata = {
  title: "Détails du produit | TechShop",
};

export default async function ProduitDetails({ params }) {

  // Retrieve product ID from the URL
  const { id } = await params;

  // Retrieve products from DummyJSON
  const { products, isFallback } = await getProducts();

  // Find the selected product
  const product = products.find(
    (item) => item.id === Number(id)
  );

  // API unavailable and product not in fallback data
  if (!product && isFallback) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">

        <AlertCircle
          size={60}
          className="mx-auto text-yellow-500 mb-5"
        />

        <h1 className="text-2xl font-bold">
          Produit temporairement indisponible
        </h1>

        <p className="text-gray-500 mt-3">
          Impossible de récupérer les données de l'API.
        </p>

        <Link
          href="/produits"
          className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Retour aux produits
        </Link>

      </div>
    );
  }

  // Product does not exist
  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">

      {/* Return button */}
      <Link
        href="/produits"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium mb-8"
      >
        <ArrowLeft size={20} />
        Retour aux produits
      </Link>


      {/* Fallback warning */}
      {isFallback && (
        <p className="bg-yellow-50 text-yellow-800 rounded-lg p-4 mb-6">
          API indisponible : produit de démonstration.
        </p>
      )}


      {/* Main product section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">


        {/* SECTION 1 : Product image */}
        <div className="relative bg-white border border-gray-200 rounded-2xl h-80 sm:h-96 lg:h-[500px] overflow-hidden">

          {product.image ? (

            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-8"
              priority
            />

          ) : (

            <div className="h-full flex items-center justify-center">

              <Package
                size={120}
                className="text-gray-400"
              />

            </div>

          )}

          {/* Availability */}
          <span
            className={`absolute top-4 left-4 px-4 py-2 rounded-full text-sm font-semibold ${
              product.stock > 0
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {product.stock > 0
              ? "En stock"
              : "Rupture de stock"}
          </span>

        </div>


        {/* SECTION 2 : Product information */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8">

          {/* Category */}
          <span className="inline-block bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-medium">
            {product.category}
          </span>


          {/* Product name */}
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4">
            {product.name}
          </h1>


          {/* Brand */}
          <p className="text-gray-500 mt-3">
            Marque :{" "}
            <span className="font-semibold text-slate-700">
              {product.brand}
            </span>
          </p>


          {/* Rating */}
          <div className="flex items-center gap-2 mt-4">

            <Star
              size={22}
              className="fill-yellow-400 text-yellow-400"
            />

            <span className="font-semibold text-slate-700">
              {product.rating.toFixed(1)} / 5
            </span>

          </div>


          {/* Price */}
          <p className="text-3xl md:text-4xl font-bold text-blue-600 mt-6">
            {formatPrice(product.price)}
          </p>


          {/* Description */}
          <div className="border-t border-gray-200 mt-6 pt-6">

            <h2 className="text-xl font-bold text-slate-900">
              Description
            </h2>

            <p className="text-gray-600 leading-relaxed mt-3">
              {product.description}
            </p>

          </div>


          {/* Stock information */}
          <div className="mt-6">

            {product.stock > 0 ? (

              <div className="flex items-center gap-2 text-green-600">

                <CheckCircle size={20} />

                <span className="font-medium">
                  {product.stock} articles disponibles
                </span>

              </div>

            ) : (

              <div className="flex items-center gap-2 text-red-600">

                <XCircle size={20} />

                <span className="font-medium">
                  Produit indisponible
                </span>

              </div>

            )}

          </div>


          {/* Quantity and shopping cart */}
          <AddToCart
            key={product.id}
            product={product}
          />

        </div>

      </div>


      {/* SECTION 3 : Product characteristics */}
      <section className="mt-12 bg-white border border-gray-200 rounded-2xl p-6 md:p-8">

        <h2 className="text-2xl font-bold text-slate-900 mb-6">
          Caractéristiques du produit
        </h2>

        <div className="divide-y divide-gray-200">

          {[
            ["Nom du produit", product.name],
            ["Référence", product.id],
            ["Marque", product.brand],
            ["Catégorie", product.category],
            ["Prix", formatPrice(product.price)],
            ["Note", `${product.rating.toFixed(1)} / 5`],
            ["Stock", `${product.stock} articles`],
          ].map(([label, value]) => (

            <div
              key={label}
              className="grid grid-cols-1 sm:grid-cols-2 gap-2 py-4"
            >

              <span className="font-semibold text-slate-700">
                {label}
              </span>

              <span className="text-gray-600">
                {value}
              </span>

            </div>

          ))}

        </div>

      </section>


      {/* SECTION 4 : Services */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

        <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">

          <Truck
            size={32}
            className="text-blue-600 mx-auto mb-3"
          />

          <h3 className="font-bold text-slate-900">
            Livraison rapide
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            Partout en Tunisie
          </p>

        </div>


        <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">

          <ShieldCheck
            size={32}
            className="text-blue-600 mx-auto mb-3"
          />

          <h3 className="font-bold text-slate-900">
            Qualité garantie
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            Des produits fiables
          </p>

        </div>


        <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">

          <Package
            size={32}
            className="text-blue-600 mx-auto mb-3"
          />

          <h3 className="font-bold text-slate-900">
            Commande simple
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            Achetez en quelques clics
          </p>

        </div>

      </section>

    </div>
  );
}
