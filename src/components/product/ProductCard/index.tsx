"use client";

import Image from "next/image";
import Link from "next/link";

import { Heart, ShoppingCart, Check } from "lucide-react";

import { useApp } from "@/context/AppContext";
import type { IProduct } from "@/types/product.types";

import ProductPrice from "../ProductPrice";
import ProductRating from "../ProductRating";

// interface ProductCardProps {
//   product: IProduct;
// }

// export default function ProductCard({ product }: ProductCardProps) {

interface ProductCardProps {
  product: IProduct;
  priority?: boolean;
}

export default function ProductCard({
  product,
  priority = false,
}: ProductCardProps) {
  const { language, addToCart, toggleFavorite, isFavorite } = useApp();

  const favorite = isFavorite(product.id);

  const handleAddToCart = () => {
    addToCart(product, 1);
  };

  return (
    <article
      className="
        group relative min-w-0 overflow-hidden
        rounded-2xl border border-gray-100
        bg-white transition-all duration-300
        hover:-translate-y-1
        hover:border-violet-100
        hover:shadow-xl hover:shadow-violet-100/40
      "
    >
      {/* Image */}

      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-gray-50"
      >
        {product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={product.title[language]}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="
              object-contain p-4
              transition-transform duration-500
              group-hover:scale-105
            "
            loading="eager"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-400">
            Нет изображения
          </div>
        )}

        {product.discount > 0 && (
          <span className="absolute left-3 top-3 z-10 rounded-lg bg-rose-500 px-2 py-1 text-xs font-bold text-white">
            -{product.discount}%
          </span>
        )}

        {product.isNew && (
          <span className="absolute bottom-3 left-3 z-10 rounded-lg bg-violet-600 px-2 py-1 text-xs font-semibold text-white">
            NEW
          </span>
        )}
      </Link>

      {/* Favorite */}

      <button
        type="button"
        onClick={() => toggleFavorite(product)}
        aria-label={favorite ? "Удалить из избранного" : "Добавить в избранное"}
        aria-pressed={favorite}
        className="
          absolute right-3 top-3 z-20
          flex h-9 w-9 items-center justify-center
          rounded-full bg-white/90
          shadow-sm backdrop-blur
          transition hover:scale-110
        "
      >
        <Heart
          size={18}
          className={
            favorite
              ? "fill-rose-500 text-rose-500"
              : "text-gray-500 hover:text-rose-500"
          }
        />
      </button>

      {/* Content */}

      <div className="flex flex-col gap-3 p-3 sm:p-4">
        <Link href={`/product/${product.slug}`}>
          <h3
            className="
              line-clamp-2 min-h-10
              text-sm font-medium leading-5
              text-gray-800 transition
              group-hover:text-violet-700
            "
          >
            {product.title[language]}
          </h3>
        </Link>

        <ProductRating
          rating={product.rating}
          reviewsCount={product.reviewsCount}
        />

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
          <ProductPrice price={product.price} oldPrice={product.oldPrice} />

          <button
            type="button"
            onClick={handleAddToCart}
            aria-label="Добавить в корзину"
            disabled={!product.isAvailable || product.stock < 1}
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-xl bg-violet-600
              text-white transition
              hover:bg-violet-700
              disabled:cursor-not-allowed
              disabled:bg-gray-300
            "
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
