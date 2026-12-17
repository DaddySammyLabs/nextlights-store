"use client";

import Image from "next/image";
import Link from "next/link";

import { useState } from "react";

import {
  Heart,
  ShoppingCart,
  Minus,
  Plus,
  ArrowLeft,
  Star,
  CheckCircle2,
} from "lucide-react";

import { useApp } from "@/context/AppContext";
import type { IProduct } from "@/types/product.types";

interface ProductDetailsProps {
  product: IProduct;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const { language, addToCart, toggleFavorite, isFavorite } = useApp();

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const locale = language as "ru" | "uz" | "en";

  const favorite = isFavorite(product.id);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat(
      locale === "ru" ? "ru-RU" : locale === "uz" ? "uz-UZ" : "en-US",
    ).format(price);

  const title = product.title[locale];
  const description = product.description[locale];

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-28 md:pb-12">
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
        <Link
          href="/catalog"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-violet-600"
        >
          <ArrowLeft size={17} />
          {language === "ru"
            ? "Назад в каталог"
            : language === "uz"
              ? "Katalogga qaytish"
              : "Back to catalog"}
        </Link>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Gallery */}

          <section className="min-w-0">
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[28px] border border-gray-100 bg-white p-5">
              {product.images.length > 0 ? (
                <Image
                  src={product.images[activeImage]}
                  alt={title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-6"
                />
              ) : (
                <span className="text-gray-300">Нет изображения</span>
              )}

              {product.discount > 0 && (
                <span className="absolute left-5 top-5 rounded-full bg-rose-500 px-3 py-1.5 text-sm font-bold text-white">
                  -{product.discount}%
                </span>
              )}

              <button
                onClick={() => toggleFavorite(product)}
                aria-label="Добавить в избранное"
                className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110"
              >
                <Heart
                  size={21}
                  className={
                    favorite ? "fill-rose-500 text-rose-500" : "text-gray-500"
                  }
                />
              </button>
            </div>

            {product.images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
                {product.images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    onClick={() => setActiveImage(index)}
                    className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-white ${
                      activeImage === index
                        ? "border-violet-600"
                        : "border-gray-100"
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${title} ${index + 1}`}
                      fill
                      sizes="80px"
                      className="object-contain p-2"
                    />
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Product Information */}

          <section className="rounded-[28px] border border-gray-100 bg-white p-5 sm:p-8">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              {product.isNew && (
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600">
                  NEW
                </span>
              )}

              {product.isFeatured && (
                <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-600">
                  POPULAR
                </span>
              )}
            </div>

            <h1 className="text-2xl font-black leading-tight text-gray-900 sm:text-3xl">
              {title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center gap-1.5 text-amber-500">
                <Star size={17} className="fill-amber-400" />
                <span className="font-bold">{product.rating}</span>
              </div>

              <span className="text-gray-400">
                {product.reviewsCount}{" "}
                {language === "ru"
                  ? "отзывов"
                  : language === "uz"
                    ? "sharh"
                    : "reviews"}
              </span>

              <span className="text-gray-300">|</span>

              <span className="text-gray-500">SKU: {product.id}</span>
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
                  Вы экономите{" "}
                  {formatPrice(
                    (product.oldPrice ?? product.price) - product.price,
                  )}{" "}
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
                  product.isAvailable ? "text-emerald-500" : "text-rose-500"
                }
              />

              <span
                className={`text-sm font-semibold ${
                  product.isAvailable ? "text-emerald-600" : "text-rose-500"
                }`}
              >
                {product.isAvailable
                  ? `В наличии: ${product.stock} шт.`
                  : "Нет в наличии"}
              </span>
            </div>

            {/* Quantity */}

            <div className="mt-7">
              <p className="mb-3 text-sm font-semibold text-gray-700">
                Количество
              </p>

              <div className="inline-flex h-12 items-center rounded-xl border border-gray-200">
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  disabled={quantity <= 1}
                  className="flex h-full w-12 items-center justify-center text-gray-600 disabled:opacity-30"
                >
                  <Minus size={17} />
                </button>

                <span className="w-10 text-center font-bold">{quantity}</span>

                <button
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

            {/* Actions */}

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto]">
              <button
                onClick={handleAddToCart}
                disabled={!product.isAvailable || product.stock < 1}
                className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-violet-600 px-5 font-bold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingCart size={20} />В корзину
              </button>

              <button
                onClick={() => toggleFavorite(product)}
                className="flex h-14 items-center justify-center gap-2 rounded-2xl border border-gray-200 px-5 font-semibold text-gray-700 transition hover:border-violet-300 hover:text-violet-600"
              >
                <Heart
                  size={19}
                  className={favorite ? "fill-rose-500 text-rose-500" : ""}
                />
                <span className="sm:hidden">Избранное</span>
              </button>
            </div>
          </section>
        </div>

        {/* Description */}

        <section className="mt-8 rounded-[28px] border border-gray-100 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900">
            {language === "ru"
              ? "Описание товара"
              : language === "uz"
                ? "Mahsulot tavsifi"
                : "Product description"}
          </h2>

          <p className="mt-4 whitespace-pre-line text-sm leading-7 text-gray-600 sm:text-base">
            {description}
          </p>
        </section>
      </div>
    </main>
  );
}
