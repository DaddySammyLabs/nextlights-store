"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { useApp } from "@/context/AppContext";
import { useProducts } from "@/hooks/useProducts";

import type { IProduct } from "@/types/product.types";

import ProductGallery from "@/sections/product/components/ProductGallery";
import ProductInfo from "@/sections/product/components/ProductInfo";
import RelatedProducts from "@/sections/product/components/RelatedProducts";

interface ProductDetailsProps {
  product: IProduct;
}

const translations = {
  ru: {
    back: "Назад в каталог",
    description: "Описание товара",
  },
  uz: {
    back: "Katalogga qaytish",
    description: "Mahsulot tavsifi",
  },
  en: {
    back: "Back to catalog",
    description: "Product description",
  },
};

export default function ProductDetails({ product }: ProductDetailsProps) {
  const { language, addToCart, toggleFavorite, isFavorite } = useApp();

  const [activeImage, setActiveImage] = useState(0);

  const locale = language as "ru" | "uz" | "en";

  const text = translations[locale];

  // Similar products
  const { data: relatedData } = useProducts(
    { categoryId: product.categoryId },
    1,
    5,
  );

  const relatedProducts = relatedData?.products ?? [];

  const favorite = isFavorite(product.id);

  return (
    <main className="min-h-screen bg-gray-50 pb-28 md:pb-12">
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
        {/* Back navigation */}

        <Link
          href="/catalog"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-violet-600"
        >
          <ArrowLeft size={17} />
          {text.back}
        </Link>

        {/* Product main section */}

        <div className="grid items-start gap-8 lg:grid-cols-2">
          <ProductGallery
            product={product}
            activeImage={activeImage}
            onImageChange={setActiveImage}
            favorite={favorite}
            onToggleFavorite={() => toggleFavorite(product)}
          />

          <ProductInfo
            product={product}
            language={locale}
            onAddToCart={(quantity) => addToCart(product, quantity)}
          />
        </div>

        {/* Description */}

        <section className="mt-8 rounded-[28px] border border-gray-100 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900">
            {text.description}
          </h2>

          <p className="mt-4 whitespace-pre-line text-sm leading-7 text-gray-600 sm:text-base">
            {product.description[locale]}
          </p>
        </section>

        {/* Related products */}

        <RelatedProducts
          products={relatedProducts}
          currentProductId={product.id}
        />
      </div>
    </main>
  );
}
