"use client";

import { useCallback, useEffect, useState } from "react";

import type { IProduct } from "@/types/product.types";

export interface ICartItem {
  product: IProduct;
  quantity: number;
}

const CART_KEY = "violet-marketplace-cart";

export function useCart() {
  const [items, setItems] = useState<ICartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);

      if (saved) {
        setItems(JSON.parse(saved) as ICartItem[]);
      }
    } catch {
      localStorage.removeItem(CART_KEY);
    }

    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    }
  }, [items, isHydrated]);

  const addToCart = useCallback((product: IProduct, quantity = 1) => {
    if (!product.isAvailable || quantity < 1) return;

    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: Math.min(item.quantity + quantity, product.stock),
              }
            : item,
        );
      }

      return [
        ...prev,
        {
          product,
          quantity: Math.min(quantity, product.stock),
        },
      ];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? {
              ...item,
              quantity: Math.min(Math.max(1, quantity), item.product.stock),
            }
          : item,
      ),
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  return {
    items,
    cartCount,
    cartTotal,
    isHydrated,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };
}
