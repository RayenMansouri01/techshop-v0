
import Link from "next/link";
import Image from "next/image";

import {
  ArrowRight,
  Laptop,
  Smartphone,
  Headphones,
  Tablet,
  Truck,
  ShieldCheck,
  Headset,
  AlertCircle,
} from "lucide-react";

import ProductCard from "../components/ProductCard";

import {
  getProducts,
  categories,
} from "../data/products";

// Category icons
const categoryIcons = {
  laptops: Laptop,
  smartphones: Smartphone,
  "mobile-accessories": Headphones,
  tablets: Tablet,
};

// Homepage
export default async function Home() {

  const { products, isFallback } = await getProducts();

  // Select one product from each category
  const featuredProducts = categories
    .map((category) =>
      products.find(
        (product) =>
          product.categorySlug === category.slug
      )
    )
    .filter(Boolean);

  // Select the hero image
  const heroProduct = products.find(
    (product) => product.categorySlug === "laptops"
  );

  return (
    <div>

      {/* API error message */}
      {isFallback && (
        <div className="bg-yellow-50 text-yellow-800 px-4 py-3 text-sm">
          <div className="max-w-7xl mx-auto flex items-center gap-2">
            <AlertCircle size={20} className="shrink-0" />
            API temporairement indisponible.
            Affichage des produits de démonstration.
          </div>
        </div>
      )}

      {/* SECTION 1 : Hero */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

            {/* Text */}
            <div>

              <span className="inline-block bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
                Boutique technologique
              </span>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">

                La technologie

                <span className="block text-blue-400">
                  à votre portée.
                </span>

              </h1>

              <p className="mt-6 text-gray-300 text-lg leading-relaxed">
                Découvrez notre sélection d'ordinateurs,
                smartphones, tablettes et accessoires.
                Trouvez les produits adaptés à vos besoins.
              </p>

              <div className="flex flex-wrap gap-4 mt-8">

                <Link
                  href="/produits"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl font-semibold transition-colors"
                >
                  Voir les produits
                  <ArrowRight size={20} />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center border border-slate-500 hover:bg-white/10 px-6 py-4 rounded-xl font-medium transition-colors"
                >
                  Contactez-nous
                </Link>

              </div>

              {/* Statistics */}
              <div className="flex gap-8 mt-10">

                <div>
                  <p className="text-3xl font-bold text-blue-400">
                    {products.length}
                  </p>
                  <p className="text-sm text-gray-400">
                    Produits
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-blue-400">
                    {categories.length}
                  </p>
                  <p className="text-sm text-gray-400">
                    Catégories
                  </p>
                </div>

              </div>

            </div>

            {/* Hero image */}
            <div className="relative h-64 sm:h-80 lg:h-96 bg-blue-500/10 border border-white/10 rounded-3xl overflow-hidden">

              {heroProduct?.image ? (
                <Image
                  src={heroProduct.image}
                  alt={heroProduct.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  className="object-contain p-8"
                />
              ) : (
                <div className="h-full flex items-center justify-center">
                  <Laptop size={140} className="text-blue-400" />
                </div>
              )}

            </div>

          </div>
        </div>
      </section>


      {/* SECTION 2 : Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        <div className="text-center mb-10">

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Nos catégories
          </h2>

          <p className="text-gray-500 mt-3">
            Explorez notre catalogue technologique.
          </p>

        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">

          {categories.map((category) => {

            const Icon = categoryIcons[category.slug];

            const count = products.filter(
              (product) =>
                product.categorySlug === category.slug
            ).length;

            return (

              <Link
                key={category.slug}
                href={`/produits?categorie=${category.slug}`}
                className="bg-white border border-gray-200 rounded-2xl p-4 md:p-8 text-center hover:border-blue-500 hover:shadow-lg transition-all"
              >

                <div className="bg-blue-50 text-blue-600 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon size={30} />
                </div>

                <h3 className="text-sm md:text-lg font-bold text-slate-900">
                  {category.name}
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  {count} produits
                </p>

              </Link>

            );
          })}

        </div>

      </section>


      {/* SECTION 3 : Featured products */}
      <section className="bg-slate-100 py-16">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-10">

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Produits à découvrir
            </h2>

            <p className="text-gray-500 mt-3">
              Une sélection de nos produits technologiques.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

          <div className="text-center mt-10">

            <Link
              href="/produits"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold"
            >
              Voir tous les produits
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>

      </section>


      {/* SECTION 4 : Services */}
      <section className="bg-white border-t border-gray-200">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            <div className="text-center">

              <Truck
                size={40}
                className="text-blue-600 mx-auto mb-4"
              />

              <h3 className="text-lg font-bold text-slate-900">
                Livraison rapide
              </h3>

              <p className="text-gray-500 mt-2">
                Livraison partout en Tunisie.
              </p>

            </div>

            <div className="text-center">

              <ShieldCheck
                size={40}
                className="text-blue-600 mx-auto mb-4"
              />

              <h3 className="text-lg font-bold text-slate-900">
                Qualité garantie
              </h3>

              <p className="text-gray-500 mt-2">
                Des produits fiables et performants.
              </p>

            </div>

            <div className="text-center">

              <Headset
                size={40}
                className="text-blue-600 mx-auto mb-4"
              />

              <h3 className="text-lg font-bold text-slate-900">
                Assistance client
              </h3>

              <p className="text-gray-500 mt-2">
                Une équipe à votre écoute.
              </p>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}
