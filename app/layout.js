
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "TechShop | Boutique technologique",
  description:
    "Découvrez notre catalogue de smartphones, ordinateurs portables, tablettes et accessoires technologiques en Tunisie.",
  applicationName: "TechShop",
  keywords: [
    "TechShop",
    "Technologie",
    "Smartphones",
    "Ordinateurs",
    "Accessoires",
    "Tunisie",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">

        <Navbar />

        <main className="flex-1">
          {children}
        </main>

        <Footer />

      </body>
    </html>
  );
}
