"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, ChevronLeft, ChevronRight } from "lucide-react";

import type { IProduct } from "@/types/product.types";

interface ProductGalleryProps {
  product: IProduct;
  activeImage: number;
  onImageChange: (index: number) => void;
  favorite: boolean;
  onToggleFavorite: () => void;
}

export default function ProductGallery({
  product,
  activeImage,
  onImageChange,
  favorite,
  onToggleFavorite,
}: ProductGalleryProps) {
  const images = product.images ?? [];

  const currentImage = images[activeImage] ?? images[0];

  const changeImage = (direction: number) => {
    if (images.length < 2) return;

    onImageChange((activeImage + direction + images.length) % images.length);
  };

  return (
    <section className="min-w-0">
      <div className="relative aspect-square overflow-hidden rounded-[28px] border border-gray-100 bg-white">
        <AnimatePresence mode="wait">
          {currentImage ? (
            <motion.div
              key={currentImage}
              initial={{ opacity: 0.3, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.3 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0"
            >
              <Image
                src={currentImage}
                alt={product.title.ru}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-6 sm:p-10"
              />
            </motion.div>
          ) : (
            <div className="flex h-full items-center justify-center text-gray-400">
              Нет изображения
            </div>
          )}
        </AnimatePresence>

        {product.discount > 0 && (
          <span className="absolute left-5 top-5 rounded-full bg-rose-500 px-3 py-1.5 text-sm font-bold text-white">
            -{product.discount}%
          </span>
        )}

        <button
          type="button"
          onClick={onToggleFavorite}
          aria-label="Добавить в избранное"
          className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110"
        >
          <Heart
            size={21}
            className={
              favorite ? "fill-rose-500 text-rose-500" : "text-gray-500"
            }
          />
        </button>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => changeImage(-1)}
              aria-label="Предыдущее изображение"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-md"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() => changeImage(1)}
              aria-label="Следующее изображение"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-md"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => onImageChange(index)}
              aria-label={`Изображение ${index + 1}`}
              aria-pressed={activeImage === index}
              className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-white transition ${
                activeImage === index
                  ? "border-violet-600"
                  : "border-gray-100 hover:border-violet-300"
              }`}
            >
              <Image
                src={image}
                alt={`${product.title.ru} ${index + 1}`}
                fill
                sizes="80px"
                className="object-contain p-2"
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
