
import { AlertCircle, ShoppingBag } from "lucide-react";

import ProductList from "../../components/ProductList";

import {
  getProducts,
  categories,
} from "../../data/products";

export const metadata = {
  title: "Nos produits | TechShop",
  description: "Découvrez notre catalogue technologique.",
};

export default async function Produits({ searchParams }) {

  // Retrieve products from the API
  const { products, isFallback } = await getProducts();

  // Retrieve category from the URL
  const params = await searchParams;

  const selectedCategory = categories.some(
    (category) => category.slug === params?.categorie
  )
    ? params.categorie
    : "all";

  return (
    <div>

      {/* Page banner */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 text-center">

          <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm mb-5">

            <ShoppingBag size={17} />

            Catalogue TechShop

          </div>

          <h1 className="text-4xl md:text-5xl font-bold">
            Nos produits
          </h1>

          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Découvrez notre sélection de smartphones,
            ordinateurs portables, tablettes et
            accessoires technologiques.
          </p>

        </div>

      </section>


      {/* Catalogue */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">

        {/* API error message */}
        {isFallback && (

          <div className="flex items-center gap-3 bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-xl p-4 mb-6">

            <AlertCircle
              size={22}
              className="shrink-0"
            />

            <p className="text-sm">
              API temporairement indisponible.
              Affichage des produits de démonstration.
            </p>

          </div>

        )}


        {/* Interactive product list */}
        <ProductList
          key={selectedCategory}
          products={products}
          initialCategory={selectedCategory}
        />

      </section>

    </div>
  );
}
