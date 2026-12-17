"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Heart, ShoppingCart, Star } from "lucide-react";

import { useApp } from "@/context/AppContext";
import type { IProduct } from "@/types/product.types";

interface RelatedProductsProps {
  products: IProduct[];
  currentProductId: string;
}

export default function RelatedProducts({
  products,
  currentProductId,
}: RelatedProductsProps) {
  const { language, addToCart, toggleFavorite, isFavorite } = useApp();

  const locale = language as "ru" | "uz" | "en";

  const translations = {
    ru: {
      title: "Вам также понравится",
      subtitle: "Другие товары, которые могут вас заинтересовать",
      view: "Смотреть",
      add: "В корзину",
    },
    uz: {
      title: "Sizga yoqishi mumkin",
      subtitle: "Sizni qiziqtirishi mumkin bo'lgan boshqa mahsulotlar",
      view: "Ko'rish",
      add: "Savatga",
    },
    en: {
      title: "You may also like",
      subtitle: "Other products you might be interested in",
      view: "View",
      add: "Add to cart",
    },
  };

  const text = translations[locale];

  const filteredProducts = products
    .filter((product) => product.id !== currentProductId)
    .slice(0, 4);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat(
      locale === "ru" ? "ru-RU" : locale === "uz" ? "uz-UZ" : "en-US",
    ).format(price);

  if (filteredProducts.length === 0) return null;

  return (
    <section className="mt-12 pb-8">
      {/* Heading */}

      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-gray-900 sm:text-3xl">
            {text.title}
          </h2>

          <p className="mt-2 text-sm text-gray-500">{text.subtitle}</p>
        </div>

        <Link
          href="/catalog"
          className="hidden items-center gap-2 text-sm font-bold text-violet-600 transition hover:text-violet-800 sm:flex"
        >
          {text.view}
          <ArrowRight size={17} />
        </Link>
      </div>

      {/* Products */}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {filteredProducts.map((product, index) => {
          const favorite = isFavorite(product.id);

          return (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: index * 0.07 }}
              className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Image */}

              <Link
                href={`/product/${encodeURIComponent(product.slug)}`}
                className="relative block aspect-square overflow-hidden bg-gray-50"
              >
                {product.images[0] ? (
                  <Image
                    src={product.images[0]}
                    alt={product.title[locale]}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-contain p-3 transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-gray-400">
                    No image
                  </div>
                )}

                {product.discount > 0 && (
                  <span className="absolute left-2 top-2 rounded-full bg-rose-500 px-2 py-1 text-[10px] font-bold text-white">
                    -{product.discount}%
                  </span>
                )}
              </Link>

              {/* Favorite */}

              <button
                type="button"
                onClick={() => toggleFavorite(product)}
                aria-label="Избранное"
                className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110"
              >
                <Heart
                  size={17}
                  className={
                    favorite ? "fill-rose-500 text-rose-500" : "text-gray-500"
                  }
                />
              </button>

              {/* Info */}

              <div className="p-3 sm:p-4">
                <Link href={`/product/${encodeURIComponent(product.slug)}`}>
                  <h3 className="line-clamp-2 min-h-10 text-sm font-semibold text-gray-800 transition hover:text-violet-600">
                    {product.title[locale]}
                  </h3>
                </Link>

                <div className="mt-2 flex items-center gap-1 text-xs text-amber-500">
                  <Star size={13} className="fill-amber-400" />
                  <span className="font-bold">{product.rating}</span>
                  <span className="text-gray-400">
                    ({product.reviewsCount})
                  </span>
                </div>

                <div className="mt-3">
                  <p className="text-base font-black text-gray-900">
                    {formatPrice(product.price)} UZS
                  </p>

                  {product.oldPrice && (
                    <p className="mt-0.5 text-xs text-gray-400 line-through">
                      {formatPrice(product.oldPrice)} UZS
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  disabled={!product.isAvailable || product.stock < 1}
                  onClick={() => addToCart(product, 1)}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-50 py-2.5 text-xs font-bold text-violet-700 transition hover:bg-violet-600 hover:text-white disabled:opacity-40"
                >
                  <ShoppingCart size={15} />
                  {text.add}
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>

      <Link
        href="/catalog"
        className="mt-5 flex items-center justify-center gap-2 text-sm font-bold text-violet-600 sm:hidden"
      >
        {text.view}
        <ArrowRight size={17} />
      </Link>
    </section>
  );
}
