import Link from "next/link";

import {
  Monitor,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* About TechShop */}
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 mb-4"
            >
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <Monitor size={24} />
              </div>

              <span className="text-2xl font-bold text-white">
                Tech<span className="text-blue-400">Shop</span>
              </span>
            </Link>

            <p className="text-gray-400 leading-relaxed">
              Votre boutique en ligne de produits
              technologiques et accessoires gaming.
              Découvrez la technologie au meilleur prix.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Navigation
            </h3>

            <div className="flex flex-col gap-3">

              <Link href="/" className="hover:text-blue-400">
                Accueil
              </Link>

              <Link href="/produits" className="hover:text-blue-400">
                Nos produits
              </Link>

              <Link href="/panier" className="hover:text-blue-400">
                Mon panier
              </Link>

              <Link href="/contact" className="hover:text-blue-400">
                Contact
              </Link>

            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Contact
            </h3>

            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <Mail size={18} className="text-blue-400" />
                <span>rayen.mansouri@issatm.ucar.tn</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} className="text-blue-400" />
                <span>+216 92 794 644 </span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-blue-400" />
                <span>Tunis, Tunisie</span>
              </div>

            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-slate-700 mt-10 pt-6 text-center text-sm text-gray-400">

          <p>
            © {new Date().getFullYear()} TechShop.
            Tous droits réservés.
          </p>

          <p className="mt-2">
            Projet académique réalisé avec Next.js et Tailwind CSS.
          </p>

        </div>

      </div>
    </footer>
  );
}