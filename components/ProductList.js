"use client";

import { useState } from "react";

import {
  Search,
  RotateCcw,
  PackageSearch,
} from "lucide-react";

import ProductCard from "./ProductCard";
import { categories } from "../data/products";

export default function ProductList({
  products,
  initialCategory = "all",
}) {

  // Search and filter states
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("default");

  // Filter products
  const filteredProducts = products.filter((product) => {

    const query = search.trim().toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query);

    const matchesCategory =
      category === "all" ||
      product.categorySlug === category;

    return matchesSearch && matchesCategory;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {

    if (sort === "price-asc") {
      return a.price - b.price;
    }

    if (sort === "price-desc") {
      return b.price - a.price;
    }

    if (sort === "rating") {
      return b.rating - a.rating;
    }

    return 0;
  });

  // Reset all filters
  function resetFilters() {
    setSearch("");
    setCategory("all");
    setSort("default");
  }

  return (
    <div>

      {/* SECTION 1 : Search and filters */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 md:p-6 shadow-sm mb-8">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {/* Search */}
          <div>

            <label
              htmlFor="search"
              className="block text-sm font-semibold text-slate-700 mb-2"
            >
              Rechercher un produit
            </label>

            <div className="relative">

              <Search
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                id="search"
                type="search"
                placeholder="Ex : iPhone, Samsung..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

            </div>

          </div>


          {/* Category filter */}
          <div>

            <label
              htmlFor="category"
              className="block text-sm font-semibold text-slate-700 mb-2"
            >
              Catégorie
            </label>

            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >

              <option value="all">
                Toutes les catégories
              </option>

              {categories.map((item) => (
                <option
                  key={item.slug}
                  value={item.slug}
                >
                  {item.name}
                </option>
              ))}

            </select>

          </div>


          {/* Sorting */}
          <div>

            <label
              htmlFor="sort"
              className="block text-sm font-semibold text-slate-700 mb-2"
            >
              Trier par
            </label>

            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >

              <option value="default">
                Par défaut
              </option>

              <option value="price-asc">
                Prix croissant
              </option>

              <option value="price-desc">
                Prix décroissant
              </option>

              <option value="rating">
                Meilleure note
              </option>

            </select>

          </div>

        </div>


        {/* Product counter and reset button */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-6 pt-5 border-t border-gray-200">

          <p className="text-gray-600" aria-live="polite">

            <span className="font-bold text-blue-600">
              {sortedProducts.length}
            </span>

            {" "}produit(s) trouvé(s)

          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-2 border border-gray-300 text-gray-600 hover:bg-gray-100 px-4 py-2 rounded-lg transition-colors"
          >

            <RotateCcw size={17} />
            Réinitialiser

          </button>

        </div>

      </div>


      {/* SECTION 2 : Products */}
      {sortedProducts.length > 0 ? (

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {sortedProducts.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
            />

          ))}

        </div>

      ) : (

        /* Empty results */
        <div className="bg-white border border-gray-200 rounded-2xl text-center py-16 px-4">

          <PackageSearch
            size={70}
            className="text-gray-400 mx-auto mb-5"
          />

          <h2 className="text-2xl font-bold text-slate-900">
            Aucun produit trouvé
          </h2>

          <p className="text-gray-500 mt-3">
            Essayez une autre recherche ou modifiez
            les filtres.
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium"
          >

            Voir tous les produits

          </button>

        </div>

      )}

    </div>
  );
}
