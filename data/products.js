const API_URL = "https://dummyjson.com/products";
const USD_TO_TND = 3;

// Technology categories
export const categories = [
  {
    slug: "laptops",
    name: "Ordinateurs portables",
  },
  {
    slug: "smartphones",
    name: "Smartphones",
  },
  {
    slug: "mobile-accessories",
    name: "Accessoires",
  },
  {
    slug: "tablets",
    name: "Tablettes",
  },
];

// Convert USD to TND
export function convertToTND(price) {
  return Number((price * USD_TO_TND).toFixed(3));
}

// Format prices
export function formatPrice(price) {
  return `${Number(price).toFixed(3)} TND`;
}

// Local fallback products
const fallbackProducts = [
  {
    id: 9001,
    name: "Ordinateur portable",
    category: "Ordinateurs portables",
    categorySlug: "laptops",
    price: 1899,
    image: null,
    description: "Ordinateur portable de démonstration.",
    rating: 4.5,
    stock: 10,
    brand: "TechShop",
  },
  {
    id: 9002,
    name: "Smartphone",
    category: "Smartphones",
    categorySlug: "smartphones",
    price: 899,
    image: null,
    description: "Smartphone de démonstration.",
    rating: 4.2,
    stock: 15,
    brand: "TechShop",
  },
  {
    id: 9003,
    name: "Casque sans fil",
    category: "Accessoires",
    categorySlug: "mobile-accessories",
    price: 149,
    image: null,
    description: "Casque audio de démonstration.",
    rating: 4.7,
    stock: 20,
    brand: "TechShop",
  },
  {
    id: 9004,
    name: "Tablette",
    category: "Tablettes",
    categorySlug: "tablets",
    price: 599,
    image: null,
    description: "Tablette de démonstration.",
    rating: 4.3,
    stock: 8,
    brand: "TechShop",
  },
];

// Transform API data
function normalizeProduct(product) {
  const category = categories.find(
    (item) => item.slug === product.category
  );

  return {
    id: product.id,
    name: product.title,
    category: category?.name || product.category,
    categorySlug: product.category,
    price: convertToTND(product.price),
    image: product.thumbnail,
    description: product.description,
    rating: product.rating,
    stock: product.stock,
    brand: product.brand || "Non spécifiée",
  };
}

// Retrieve products
export async function getProducts() {
  try {
    const response = await fetch(
      `${API_URL}?limit=0`,
      {
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      }
    );

    if (!response.ok) {
      throw new Error("Erreur API");
    }

    const data = await response.json();

    const products = data.products
      .filter((product) =>
        categories.some(
          (category) => category.slug === product.category
        )
      )
      .map(normalizeProduct);

    if (products.length === 0) {
      throw new Error("Aucun produit disponible");
    }

    return {
      products,
      isFallback: false,
    };
  } catch (error) {
    console.error("DummyJSON:", error.message);

    return {
      products: fallbackProducts,
      isFallback: true,
    };
  }
}

// Retrieve one product by ID
export async function getProductById(id) {
  const { products } = await getProducts();

  return products.find(
    (product) => product.id === Number(id)
  );
}