"use client";

import Image from "next/image";
import Link from "next/link";

import { Minus, Plus, Trash2 } from "lucide-react";

import type { ICartItem } from "@/hooks/useCart";

interface CartItemProps {
  item: ICartItem;
  language: "ru" | "uz" | "en";
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
}

const translations = {
  ru: {
    remove: "Удалить",
    available: "В наличии",
    unavailable: "Нет в наличии",
  },
  uz: {
    remove: "O'chirish",
    available: "Mavjud",
    unavailable: "Mavjud emas",
  },
  en: {
    remove: "Remove",
    available: "In stock",
    unavailable: "Out of stock",
  },
};

export default function CartItem({
  item,
  language,
  onUpdateQuantity,
  onRemove,
}: CartItemProps) {
  const { product, quantity } = item;
  const t = translations[language];

  const title = product.title[language];

  const formatPrice = (price: number) =>
    new Intl.NumberFormat(
      language === "ru" ? "ru-RU" : language === "uz" ? "uz-UZ" : "en-US",
    ).format(price);

  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-4 sm:flex-row sm:items-center sm:p-5">
      {/* Product image */}

      <Link
        href={`/product/${product.slug}`}
        className="relative h-28 w-full shrink-0 overflow-hidden rounded-xl bg-gray-50 sm:h-28 sm:w-28"
      >
        {product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={title}
            fill
            sizes="112px"
            className="object-contain p-2"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-gray-400">
            No image
          </div>
        )}
      </Link>

      {/* Product information */}

      <div className="min-w-0 flex-1">
        <Link
          href={`/product/${product.slug}`}
          className="line-clamp-2 font-semibold text-gray-900 transition hover:text-violet-600"
        >
          {title}
        </Link>

        <p
          className={`mt-2 text-xs font-medium ${
            product.isAvailable ? "text-emerald-600" : "text-rose-500"
          }`}
        >
          {product.isAvailable ? t.available : t.unavailable}
        </p>

        <p className="mt-2 text-sm font-bold text-violet-600">
          {formatPrice(product.price)} UZS
        </p>
      </div>

      {/* Quantity and total */}

      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
        <div className="flex h-10 items-center rounded-xl border border-gray-200">
          <button
            type="button"
            onClick={() => onUpdateQuantity(product.id, quantity - 1)}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
            className="flex h-full w-9 items-center justify-center text-gray-600 transition hover:text-violet-600 disabled:opacity-30"
          >
            <Minus size={15} />
          </button>

          <span className="w-8 text-center text-sm font-bold">{quantity}</span>

          <button
            type="button"
            onClick={() => onUpdateQuantity(product.id, quantity + 1)}
            disabled={!product.isAvailable || quantity >= product.stock}
            aria-label="Increase quantity"
            className="flex h-full w-9 items-center justify-center text-gray-600 transition hover:text-violet-600 disabled:opacity-30"
          >
            <Plus size={15} />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-bold text-gray-900">
            {formatPrice(product.price * quantity)} UZS
          </span>

          <button
            type="button"
            onClick={() => onRemove(product.id)}
            aria-label={t.remove}
            title={t.remove}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-gray-400 transition hover:bg-rose-50 hover:text-rose-500"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
