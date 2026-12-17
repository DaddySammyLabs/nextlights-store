"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { useApp } from "@/context/AppContext";
import { useFeaturedProducts } from "@/hooks/useProducts";

import ProductGrid from "@/components/product/ProductGrid";

export default function PopularProducts() {
  const { t } = useApp();

  const { data, isLoading, isError } = useFeaturedProducts();

  return (
    <section className="py-10 sm:py-14">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h2
            className="
            text-xl font-bold tracking-tight
            text-gray-950 sm:text-2xl
          "
          >
            {t.home.popular}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Выбирайте лучшие предложения Violet
          </p>
        </div>

        <Link
          href="/catalog"
          className="
            flex shrink-0 items-center gap-1
            text-sm font-semibold text-violet-600
            transition hover:text-violet-800
          "
        >
          Все товары
          <ArrowRight size={16} />
        </Link>
      </div>

      {isLoading && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="aspect-[3/4] animate-pulse rounded-2xl bg-gray-100"
            />
          ))}
        </div>
      )}

      {isError && (
        <p className="py-10 text-center text-sm text-rose-500">
          Не удалось загрузить товары.
        </p>
      )}

      {/* {data && <ProductGrid products={data.slice(0, 8)} />} */}
      {data && <ProductGrid products={data.slice(0, 8)} priorityFirst />}
    </section>
  );
}
