
import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  Star,
  Package,
} from "lucide-react";

import { formatPrice } from "../data/products";

export default function ProductCard({ product }) {
  return (
    <article className="group bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow flex flex-col">

      {/* Product image */}
      <div className="relative h-56 bg-slate-100 overflow-hidden">

        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-5 group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="h-full flex items-center justify-center">
            <Package size={70} className="text-gray-400" />
          </div>
        )}

        {/* Stock status */}
        <span
          className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${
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

      {/* Product information */}
      <div className="p-5 flex flex-col flex-1">

        <p className="text-sm text-blue-600 font-medium">
          {product.category}
        </p>

        <h3 className="text-lg font-bold text-slate-900 mt-2">
          {product.name}
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          {product.brand}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-3">

          <Star
            size={17}
            className="fill-yellow-400 text-yellow-400"
          />

          <span className="text-sm text-gray-600">
            {product.rating.toFixed(1)} / 5
          </span>

        </div>

        {/* Price and button */}
        <div className="mt-auto pt-4">

          <p className="text-2xl font-bold text-blue-600">
            {formatPrice(product.price)}
          </p>

          <Link
            href={`/produits/${product.id}`}
            className="mt-4 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors"
          >
            Voir détails
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>

    </article>
  );
}
