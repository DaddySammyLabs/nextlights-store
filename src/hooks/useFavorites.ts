"use client";

import { useCallback, useEffect, useState } from "react";

import type { IProduct } from "@/types/product.types";

const FAVORITES_KEY = "violet-marketplace-favorites";

export function useFavorites() {
  const [items, setItems] = useState<IProduct[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);

      if (saved) {
        setItems(JSON.parse(saved) as IProduct[]);
      }
    } catch {
      localStorage.removeItem(FAVORITES_KEY);
    }

    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(items));
    }
  }, [items, isHydrated]);

  const addToFavorites = useCallback((product: IProduct) => {
    setItems((prev) => {
      if (prev.some((item) => item.id === product.id)) {
        return prev;
      }

      return [...prev, product];
    });
  }, []);

  const removeFromFavorites = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const toggleFavorite = useCallback((product: IProduct) => {
    setItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);

      return exists
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, product];
    });
  }, []);

  const isFavorite = useCallback(
    (productId: string) => items.some((item) => item.id === productId),
    [items],
  );

  const clearFavorites = useCallback(() => {
    setItems([]);
  }, []);

  return {
    items,
    favoritesCount: items.length,
    isHydrated,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    isFavorite,
    clearFavorites,
  };
}
