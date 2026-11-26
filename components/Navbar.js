
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  ShoppingCart,
  Menu,
  X,
  Monitor,
} from "lucide-react";

import {
  useCart,
  getCartCount,
} from "../data/cart";


const links = [
  { name: "Accueil", href: "/" },
  { name: "Produits", href: "/produits" },
  { name: "Contact", href: "/contact" },
];


export default function Navbar() {

  const [isOpen, setIsOpen] = useState(false);

  const pathname = usePathname();

  // Retrieve the shopping cart
  const cart = useCart();

  // Calculate the number of articles
  const cartCount = getCartCount(cart);


  // Detect the current page
  function isActive(href) {
    return href === "/"
      ? pathname === "/"
      : pathname === href ||
        pathname.startsWith(href + "/");
  }


  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">

      <nav className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2"
          >

            <div className="bg-blue-600 text-white p-2 rounded-lg">

              <Monitor size={24} />

            </div>

            <span className="text-xl sm:text-2xl font-bold text-slate-900">

              Tech<span className="text-blue-600">Shop</span>

            </span>

          </Link>


          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-8">

            {links.map((link) => (

              <Link
                key={link.href}
                href={link.href}
                className={`font-medium transition-colors ${
                  isActive(link.href)
                    ? "text-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                {link.name}
              </Link>

            ))}

          </div>


          {/* Right side */}
          <div className="flex items-center gap-2 sm:gap-4">

            {/* Shopping cart button */}
            <Link
              href="/panier"
              aria-label={`Mon panier : ${cartCount} articles`}
              onClick={() => setIsOpen(false)}
              className="relative flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-2 rounded-lg transition-colors"
            >

              <ShoppingCart size={20} />

              <span className="hidden sm:inline">
                Panier
              </span>


              {/* Cart counter */}
              {cartCount > 0 && (

                <span className="bg-white text-blue-600 min-w-6 h-6 px-1 rounded-full flex items-center justify-center text-xs font-bold">
                  {cartCount}
                </span>

              )}

            </Link>


            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-slate-800 p-2"
              aria-label={
                isOpen
                  ? "Fermer le menu"
                  : "Ouvrir le menu"
              }
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >

              {isOpen
                ? <X size={26} />
                : <Menu size={26} />
              }

            </button>

          </div>

        </div>


        {/* Mobile navigation */}
        {isOpen && (

          <div
            id="mobile-menu"
            className="md:hidden border-t border-gray-200 py-4 space-y-2"
          >

            {links.map((link) => (

              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg font-medium ${
                  isActive(link.href)
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >

                {link.name}

              </Link>

            ))}

          </div>

        )}

      </nav>

    </header>
  );
}
