"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, ChevronLeft, ChevronRight } from "lucide-react";

interface ProductGalleryProps {
  images: string[];
  title: string;
  discount?: number;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export default function ProductGallery({
  images,
  title,
  discount = 0,
  isFavorite,
  onToggleFavorite,
}: ProductGalleryProps) {
  const [activeImage, setActiveImage] = useState(0);

  const hasImages = images.length > 0;
  const currentImage = images[activeImage];

  const nextImage = () => {
    setActiveImage((prev) => (prev + 1) % images.length);
  };

  const previousImage = () => {
    setActiveImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section className="min-w-0">
      {/* Main image */}

      <div className="group relative aspect-square overflow-hidden rounded-[28px] border border-gray-100 bg-white">
        {hasImages ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImage}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0"
            >
              <Image
                src={currentImage}
                alt={title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-6 sm:p-10"
              />
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="flex h-full items-center justify-center text-gray-400">
            Нет изображения
          </div>
        )}

        {/* Discount */}

        {discount > 0 && (
          <div className="absolute left-5 top-5 z-10 rounded-full bg-rose-500 px-4 py-2 text-sm font-bold text-white shadow-lg">
            -{discount}%
          </div>
        )}

        {/* Favorite */}

        <button
          type="button"
          onClick={onToggleFavorite}
          aria-label="Добавить в избранное"
          aria-pressed={isFavorite}
          className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110"
        >
          <Heart
            size={21}
            className={
              isFavorite ? "fill-rose-500 text-rose-500" : "text-gray-500"
            }
          />
        </button>

        {/* Image navigation */}

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={previousImage}
              aria-label="Предыдущее изображение"
              className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 opacity-0 shadow-md transition hover:bg-white group-hover:opacity-100"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={nextImage}
              aria-label="Следующее изображение"
              className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 opacity-0 shadow-md transition hover:bg-white group-hover:opacity-100"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}

      {images.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveImage(index)}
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
                alt={`${title} ${index + 1}`}
                fill
                sizes="80px"
                className="object-contain p-2"
              />
            </button>
          ))}
        </div>
      )}

      {images.length > 1 && (
        <p className="mt-2 text-center text-xs text-gray-400">
          {activeImage + 1} / {images.length}
        </p>
      )}
    </section>
  );
}
