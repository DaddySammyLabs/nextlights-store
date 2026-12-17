// "use client";

// import { useCallback, useEffect, useState } from "react";

// import { texts, type Language } from "@/i18n";

// const LANGUAGE_KEY = "marketplace-language";

// export function useAppState() {
//   const [language, setLanguageState] = useState<Language>("ru");

//   const [isHydrated, setIsHydrated] = useState(false);

//   useEffect(() => {
//     const savedLanguage = localStorage.getItem(LANGUAGE_KEY);

//     if (savedLanguage && Object.hasOwn(texts, savedLanguage)) {
//       setLanguageState(savedLanguage as Language);
//     }

//     setIsHydrated(true);
//   }, []);

//   const setLanguage = useCallback((nextLanguage: Language) => {
//     setLanguageState(nextLanguage);

//     localStorage.setItem(LANGUAGE_KEY, nextLanguage);
//   }, []);

//   return {
//     language,
//     setLanguage,
//     t: texts[language],
//     isHydrated,
//   };
// }

"use client";

import { useCallback, useEffect, useState } from "react";

import { texts, type Language } from "@/i18n";

import { useCart } from "@/hooks/useCart";
import { useFavorites } from "@/hooks/useFavorites";

const LANGUAGE_KEY = "marketplace-language";

export function useAppState() {
  const [language, setLanguageState] = useState<Language>("ru");
  const [isHydrated, setIsHydrated] = useState(false);

  const cart = useCart();
  const favorites = useFavorites();

  useEffect(() => {
    const savedLanguage = localStorage.getItem(LANGUAGE_KEY);

    if (savedLanguage && Object.hasOwn(texts, savedLanguage)) {
      setLanguageState(savedLanguage as Language);
    }

    setIsHydrated(true);
  }, []);

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    localStorage.setItem(LANGUAGE_KEY, nextLanguage);
  }, []);

  return {
    // Language
    language,
    setLanguage,
    t: texts[language],
    isHydrated,

    // Cart
    cartItems: cart.items,
    cartCount: cart.cartCount,
    cartTotal: cart.cartTotal,
    isCartHydrated: cart.isHydrated,
    addToCart: cart.addToCart,
    removeFromCart: cart.removeFromCart,
    updateQuantity: cart.updateQuantity,
    clearCart: cart.clearCart,

    // Favorites
    favoriteItems: favorites.items,
    favoritesCount: favorites.favoritesCount,
    isFavoritesHydrated: favorites.isHydrated,
    addToFavorites: favorites.addToFavorites,
    removeFromFavorites: favorites.removeFromFavorites,
    toggleFavorite: favorites.toggleFavorite,
    isFavorite: favorites.isFavorite,
    clearFavorites: favorites.clearFavorites,
  };
}
