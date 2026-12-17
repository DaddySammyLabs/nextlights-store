"use client";

import { AnimatePresence, motion } from "framer-motion";

import type { ICartItem } from "@/hooks/useCart";

import CartItem from "@/components/cart/CartItem";

interface CartItemsProps {
  items: ICartItem[];
  language: "ru" | "uz" | "en";
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

const translations = {
  ru: "Товары в корзине",
  uz: "Savatdagi mahsulotlar",
  en: "Shopping cart items",
};

export default function CartItems({
  items,
  language,
  onUpdateQuantity,
  onRemove,
}: CartItemsProps) {
  return (
    <section className="min-w-0">
      <h2 className="mb-5 text-lg font-bold text-gray-900">
        {translations[language]}
        <span className="ml-2 text-sm font-medium text-gray-400">
          ({items.length})
        </span>
      </h2>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <motion.div
              key={item.product.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.2 }}
            >
              <CartItem
                item={item}
                language={language}
                onUpdateQuantity={onUpdateQuantity}
                onRemove={onRemove}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
