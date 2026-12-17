"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ShoppingCart,
  Minus,
  Plus,
  Star,
  CheckCircle2,
  Package,
  Truck,
  ShieldCheck,
} from "lucide-react";

import type { IProduct } from "@/types/product.types";

interface ProductInfoProps {
  product: IProduct;
  language: "ru" | "uz" | "en";
  onAddToCart: (quantity: number) => void;
}

const translations = {
  ru: {
    popular: "Популярный товар",
    new: "Новинка",
    reviews: "отзывов",
    available: "В наличии",
    unavailable: "Нет в наличии",
    quantity: "Количество",
    addToCart: "Добавить в корзину",
    added: "Товар добавлен в корзину!",
    saving: "Вы экономите",
    delivery: "Удобная доставка",
    quality: "Гарантия качества",
    stock: "шт.",
  },
  uz: {
    popular: "Mashhur mahsulot",
    new: "Yangi",
    reviews: "sharh",
    available: "Mavjud",
    unavailable: "Mavjud emas",
    quantity: "Miqdor",
    addToCart: "Savatga qo'shish",
    added: "Mahsulot savatga qo'shildi!",
    saving: "Siz tejaysiz",
    delivery: "Qulay yetkazib berish",
    quality: "Sifat kafolati",
    stock: "dona",
  },
  en: {
    popular: "Popular product",
    new: "New arrival",
    reviews: "reviews",
    available: "In stock",
    unavailable: "Out of stock",
    quantity: "Quantity",
    addToCart: "Add to cart",
    added: "Product added to cart!",
    saving: "You save",
    delivery: "Convenient delivery",
    quality: "Quality guarantee",
    stock: "pcs.",
  },
};

export default function ProductInfo({
  product,
  language,
  onAddToCart,
}: ProductInfoProps) {
  const [quantity, setQuantity] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  const text = translations[language];

  const formatPrice = (price: number) =>
    new Intl.NumberFormat(
      language === "ru" ? "ru-RU" : language === "uz" ? "uz-UZ" : "en-US",
    ).format(price);

  const handleAddToCart = () => {
    if (!product.isAvailable || product.stock < 1) return;

    onAddToCart(quantity);
    setShowSuccess(true);

    // Уведомление скрывается при следующем действии пользователя.
  };

  return (
    <section className="relative rounded-[28px] border border-gray-100 bg-white p-5 sm:p-8">
      {/* Badges */}

      <div className="mb-5 flex flex-wrap gap-2">
        {product.isNew && (
          <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-600">
            {text.new}
          </span>
        )}

        {product.isFeatured && (
          <span className="rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-600">
            {text.popular}
          </span>
        )}
      </div>

      {/* Title */}

      <h1 className="text-2xl font-black leading-tight tracking-tight text-gray-900 sm:text-3xl">
        {product.title[language]}
      </h1>

      {/* Rating */}

      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
        <div className="flex items-center gap-1.5 text-amber-500">
          <Star size={17} className="fill-amber-400" />
          <span className="font-bold">{product.rating}</span>
        </div>

        <span className="text-gray-400">
          {product.reviewsCount} {text.reviews}
        </span>
      </div>

      <div className="my-7 h-px bg-gray-100" />

      {/* Price */}

      <div>
        <div className="flex flex-wrap items-baseline gap-3">
          <span className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
            {formatPrice(product.price)} UZS
          </span>

          {product.oldPrice && (
            <span className="text-lg text-gray-400 line-through">
              {formatPrice(product.oldPrice)} UZS
            </span>
          )}
        </div>

        {product.discount > 0 && (
          <p className="mt-2 text-sm font-semibold text-emerald-600">
            {text.saving}{" "}
            {formatPrice((product.oldPrice ?? product.price) - product.price)}{" "}
            UZS
          </p>
        )}
      </div>

      <div className="my-7 h-px bg-gray-100" />

      {/* Availability */}

      <div className="flex items-center gap-2">
        <CheckCircle2
          size={19}
          className={
            product.isAvailable && product.stock > 0
              ? "text-emerald-500"
              : "text-rose-500"
          }
        />

        <span
          className={`text-sm font-semibold ${
            product.isAvailable && product.stock > 0
              ? "text-emerald-600"
              : "text-rose-500"
          }`}
        >
          {product.isAvailable && product.stock > 0
            ? `${text.available}: ${product.stock} ${text.stock}`
            : text.unavailable}
        </span>
      </div>

      {/* Quantity */}

      <div className="mt-7">
        <p className="mb-3 text-sm font-semibold text-gray-700">
          {text.quantity}
        </p>

        <div className="inline-flex h-12 items-center rounded-xl border border-gray-200">
          <button
            type="button"
            onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
            disabled={quantity <= 1}
            className="flex h-full w-12 items-center justify-center text-gray-600 disabled:opacity-30"
          >
            <Minus size={17} />
          </button>

          <span className="w-10 text-center font-bold">{quantity}</span>

          <button
            type="button"
            onClick={() =>
              setQuantity((prev) => Math.min(product.stock, prev + 1))
            }
            disabled={quantity >= product.stock}
            className="flex h-full w-12 items-center justify-center text-gray-600 disabled:opacity-30"
          >
            <Plus size={17} />
          </button>
        </div>
      </div>

      {/* Add to cart */}

      <button
        type="button"
        onClick={handleAddToCart}
        disabled={!product.isAvailable || product.stock < 1}
        className="mt-7 flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-violet-600 px-5 font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
      >
        <ShoppingCart size={20} />
        {text.addToCart}
      </button>

      {/* Success notification */}

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-700"
          >
            <CheckCircle2 size={18} />
            {text.added}

            <button
              type="button"
              onClick={() => setShowSuccess(false)}
              className="ml-auto text-emerald-700"
              aria-label="Закрыть уведомление"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Benefits */}

      <div className="mt-7 space-y-4 border-t border-gray-100 pt-6">
        <div className="flex items-center gap-3 text-sm text-gray-600">
          <Truck size={20} className="shrink-0 text-violet-600" />
          {text.delivery}
        </div>

        <div className="flex items-center gap-3 text-sm text-gray-600">
          <ShieldCheck size={20} className="shrink-0 text-violet-600" />
          {text.quality}
        </div>

        <div className="flex items-center gap-3 text-sm text-gray-600">
          <Package size={20} className="shrink-0 text-violet-600" />
          {text.available}
        </div>
      </div>
    </section>
  );
}
