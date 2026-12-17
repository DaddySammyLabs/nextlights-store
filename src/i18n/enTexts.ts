import type ruTexts from "./ruTexts";

const enTexts = {
  common: {
    search: "Search products",
    catalog: "Catalog",
    cart: "Cart",
    favorites: "Favorites",
    profile: "Profile",
    orders: "Orders",
    login: "Sign in",
    logout: "Sign out",
    addToCart: "Add to cart",
    buyNow: "Buy now",
    viewAll: "View all",
    loading: "Loading...",
    checkout: "Proceed to checkout",
  },

  navigation: {
    home: "Home",
    catalog: "Catalog",
    favorites: "Favorites",
    cart: "Cart",
    profile: "Profile",
  },

  home: {
    greeting: "Welcome!",
    title: "Everything you need in one place",
    subtitle: "Discover new possibilities for shopping.",
    popular: "Popular products",
    newArrivals: "New arrivals",
    promotions: "Special offers",
    categories: "Popular categories",
    recommendations: "Recommended for you",
  },

  language: {
    title: "Choose language",
    description: "Interface language",
    ru: "Русский",
    uz: "O'zbekcha",
    en: "English",
  },

  errors: {
    general: "Something went wrong",
    notFound: "Page not found",
    tryAgain: "Try again",
  },
  checkout: "Proceed to checkout",
} satisfies typeof ruTexts;

export default enTexts;
