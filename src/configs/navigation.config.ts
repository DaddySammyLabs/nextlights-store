import {
  Home,
  LayoutGrid,
  Heart,
  ShoppingCart,
  UserRound,
  Package,
} from "lucide-react";

import { PAGES } from "./pages.config";

export const DESKTOP_NAV = [
  {
    key: "home",
    href: PAGES.HOME,
  },
  {
    key: "catalog",
    href: PAGES.CATALOG,
  },
] as const;

export const USER_NAV = [
  {
    key: "profile",
    href: PAGES.PROFILE,
    icon: UserRound,
  },
  {
    key: "orders",
    href: PAGES.ORDERS,
    icon: Package,
  },
  {
    key: "favorites",
    href: PAGES.FAVORITES,
    icon: Heart,
  },
  {
    key: "cart",
    href: PAGES.CART,
    icon: ShoppingCart,
  },
] as const;

export const MOBILE_NAV = [
  {
    key: "home",
    href: PAGES.HOME,
    icon: Home,
  },
  {
    key: "catalog",
    href: PAGES.CATALOG,
    icon: LayoutGrid,
  },
  {
    key: "favorites",
    href: PAGES.FAVORITES,
    icon: Heart,
  },
  {
    key: "cart",
    href: PAGES.CART,
    icon: ShoppingCart,
  },
  {
    key: "profile",
    href: PAGES.PROFILE,
    icon: UserRound,
  },
] as const;
