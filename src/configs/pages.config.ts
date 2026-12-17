export const PAGES = {
  HOME: "/",
  CATALOG: "/catalog",
  SEARCH: "/search",

  LOGIN: "/login",
  PROFILE: "/profile",

  ORDERS: "/orders",
  FAVORITES: "/favorites",
  CART: "/cart",

  PRODUCT_DETAILS: (slug: string) => `/product/${slug}`,
  CATEGORY: (slug: string) => `/category/${slug}`,
} as const;
